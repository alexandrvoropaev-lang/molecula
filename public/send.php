<?php
/**
 * send.php — отправка заявок через SMTP Яндекса (без внешних библиотек).
 * PHP 7.0+
 */

mb_internal_encoding('UTF-8');
date_default_timezone_set('Europe/Moscow');

/* ============================================================
   НАСТРОЙКИ
   ============================================================ */

$CFG = array(
    'smtp_host'  => 'smtp.yandex.ru',
    'smtp_port'  => 465,
    'smtp_user'  => 'clinicamolekula@yandex.ru',
    'smtp_pass'  => 'monhrizkfdtyvpvw',

    'from_email' => 'clinicamolekula@yandex.ru',
    'from_name'  => 'Сайт Молекула',                 // жёстко, из POST не берём
    'subject'    => 'Новая заявка с сайта Молекула', // жёстко, из POST не берём

    'recipients' => array(
        array('email' => 'daryasumina@yandex.ru',     'name' => 'Гл. врач'),
        array('email' => 'klinikamolekula@yandex.ru', 'name' => 'Клиника'),
       array('email' => 'tandem-web@yandex.ru',      'name' => 'QA/DevOps'),
    ),

    'min_fill_ms'   => 2000,
    'max_field_len' => 2000,
    'max_fields'    => 40,
);

/* Названия форм. Ключ — значение атрибута data-form в разметке.
   Всё, чего нет в этом списке, в тему письма не попадёт. */
$FORM_TITLES = array(
    'appointment' => 'основная форма',
    'callback'    => 'заказать звонок',
    'contact'     => 'форма на странице контактов',
    'booking'     => 'форма внизу страницы',
    'online'      => 'мобильная форма',
);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

/* ============================================================
   БАЗОВЫЕ ФУНКЦИИ
   ============================================================ */

function reply($ok, $msg, $code = 200)
{
    http_response_code($code);
    echo json_encode(array('success' => (bool) $ok, 'message' => $msg), JSON_UNESCAPED_UNICODE);
    exit;
}

function clientIp()
{
    $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '0.0.0.0';
}

function clean($v)
{
    return trim(str_replace(array("\r", "\n", "%0a", "%0d"), ' ', (string) $v));
}

function looksLikePayload($value)
{
    $patterns = array(
        '/\b(pg_sleep|sleep|benchmark|load_file|pg_read_file|extractvalue)\s*\(/i',
        '/\bunion\s+(all\s+)?select\b/i',
        '/\b(?:or|and)\s+\d+\s*=\s*\d+/i',
        '/(\|\||&&)\s*\w+\s*\(/',
        '/<\s*\/?\s*(script|iframe|object|embed|svg)\b/i',
        '/\b(onerror|onload|onclick|onmouseover)\s*=/i',
        '/\$\{jndi:/i',
        '/[\x00-\x08\x0B\x0C\x0E-\x1F]/',
        '/[\x{202A}-\x{202E}\x{2066}-\x{2069}]/u',
    );
    foreach ($patterns as $p) {
        if (preg_match($p, $value)) {
            return true;
        }
    }
    return false;
}

/* ============================================================
   ТОЛЬКО POST + ХОНЕПОТ
   ============================================================ */

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(false, 'Method Not Allowed', 405);
}

if (!empty($_POST['botcheck'])) {
    reply(true, 'Заявка отправлена.');
}

$ip = clientIp();

/* Метка времени из формы. Пока поле в формы не добавлено,
   проверка пропускается — сайт не ломается. */
$tsMs = isset($_POST['_t']) ? (int) $_POST['_t'] : 0;

if ($tsMs > 0) {
    $elapsed = (int) (microtime(true) * 1000) - $tsMs;
    if ($elapsed < $CFG['min_fill_ms'] || $elapsed > 2 * 3600 * 1000) {
        error_log('[send.php] timing-drop ' . $ip . ' (' . $elapsed . 'ms)');
        reply(true, 'Заявка отправлена.');
    }
}

/* ============================================================
   СБОР ПОЛЕЙ (чёрный список — ничего не теряем)
   ============================================================ */

$labels = array(
    'name'       => 'Имя',
    'phone'      => 'Телефон',
    'email'      => 'Email',
    'message'    => 'Сообщение',
    'messages'   => 'Сообщение',
    'service'    => 'Услуга',
    'promo_name' => 'Акция / комплекс',
    'gender'     => 'Пол',
    'page'       => 'Страница',
);

$skip = array('botcheck', 'consent', 'subject', 'from_name', '_t', 'form_type');

$rows = array();
$seen = 0;

foreach ($_POST as $key => $val) {
    if (!is_string($val)) {
        continue;
    }
    if (in_array($key, $skip, true)) {
        continue;
    }
    if (++$seen > $CFG['max_fields']) {
        break;
    }

    $val = clean($val);
    if ($val === '') {
        continue;
    }

    $label = isset($labels[$key]) ? $labels[$key] : $key;

    if (mb_strlen($val, 'UTF-8') > $CFG['max_field_len']) {
        reply(false, 'Слишком длинное значение в поле «' . $label . '».', 400);
    }

    if (looksLikePayload($val)) {
        error_log('[send.php] payload-drop ' . $ip . ' field=' . $key);
        reply(true, 'Заявка отправлена.');
    }

    $rows[$label] = $val;
}

/* ============================================================
   НАЗВАНИЕ ФОРМЫ (только из словаря)
   ============================================================ */

$formType = isset($_POST['form_type']) ? (string) $_POST['form_type'] : '';
$formType = preg_match('/^[a-z_]{1,32}$/', $formType) ? $formType : '';
$formTitle = isset($FORM_TITLES[$formType]) ? $FORM_TITLES[$formType] : '';

$subject = $CFG['subject'] . ($formTitle !== '' ? ' — ' . $formTitle : '');

if ($formTitle !== '') {
    $rows['Форма'] = $formTitle;
}

/* ============================================================
   ВАЛИДАЦИЯ
   ============================================================ */

$name  = isset($rows['Имя']) ? $rows['Имя'] : '';
$phone = isset($rows['Телефон']) ? $rows['Телефон'] : '';
$email = isset($rows['Email']) ? $rows['Email'] : '';

if ($name === '' || $phone === '') {
    reply(false, 'Заполните обязательные поля: имя и телефон.', 400);
}

if (!preg_match('/^[\p{Cyrillic}\p{Latin}\d\s\'\-\.]{2,60}$/u', $name)) {
    reply(false, 'Пожалуйста, укажите корректное имя.', 400);
}

$digits = preg_replace('/\D+/', '', $phone);
if (strlen($digits) < 11 || strlen($digits) > 15) {
    reply(false, 'Пожалуйста, укажите корректный телефон.', 400);
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, 'Пожалуйста, укажите корректный e-mail.', 400);
}

if (count($rows) === 0) {
    reply(false, 'Пустая заявка.', 400);
}

$rows['IP-адрес'] = $ip;

/* ============================================================
   ПИСЬМО
   ============================================================ */

$fromName    = $CFG['from_name'];
$currentDate = date('d.m.Y H:i');

$rowsHtml = '';
foreach ($rows as $label => $val) {
    $rowsHtml .= '
    <tr>
        <td style="padding: 14px 20px; border-bottom: 1px solid #eef2f5;">
            <div style="font-family: Arial, sans-serif; font-size: 11px; color: #8898aa; text-transform: uppercase; font-weight: bold; margin-bottom: 6px; letter-spacing: 0.5px;">'
                . htmlspecialchars($label, ENT_QUOTES, 'UTF-8') . '</div>
            <div style="font-family: Arial, sans-serif; font-size: 16px; color: #2c3e50; line-height: 1.5;">'
                . nl2br(htmlspecialchars($val, ENT_QUOTES, 'UTF-8')) . '</div>
        </td>
    </tr>';
}

$bodyHtml = '<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>'
    . htmlspecialchars($subject, ENT_QUOTES, 'UTF-8') . '</title></head>
<body style="margin:0;padding:0;background-color:#f4f6f9;-webkit-font-smoothing:antialiased;">
<table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:30px 10px;"><tr><td align="center">
<table width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.05);border:1px solid #eef2f5;">
<tr><td style="background-color:#a0b9e4;padding:24px 20px;text-align:center;">
<h1 style="margin:0;font-family:Arial,sans-serif;font-size:20px;color:#ffffff;font-weight:600;">'
    . htmlspecialchars($subject, ENT_QUOTES, 'UTF-8') . '</h1></td></tr>
<tr><td style="padding:0;"><table width="100%" border="0" cellpadding="0" cellspacing="0">' . $rowsHtml . '</table></td></tr>
<tr><td style="padding:16px 20px;text-align:center;background-color:#f8fafc;border-top:1px solid #eef2f5;">
<p style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#8898aa;">Отправлено с сайта клиники «Молекула»'
    . ($formTitle !== '' ? '<br><span style="font-size:11px;">' . htmlspecialchars($formTitle, ENT_QUOTES, 'UTF-8') . '</span>' : '')
    . '<br><span style="font-size:11px;">' . $currentDate . '</span></p></td></tr>
</table></td></tr></table></body></html>';

$bodyText = $subject . "\r\n\r\n";
foreach ($rows as $label => $val) {
    $bodyText .= $label . ': ' . $val . "\r\n";
}
$bodyText .= 'Отправлено: ' . date('Y-m-d H:i:s') . "\r\n";

/* ============================================================
   SMTP
   ============================================================ */

function smtpSend($CFG, $subject, $textBody, $htmlBody, $replyEmail, $replyName)
{
    $boundary = 'b' . md5(uniqid('', true));

    $headers  = 'From: =?UTF-8?B?' . base64_encode($CFG['from_name']) . '?= <' . $CFG['from_email'] . ">\r\n";

    $toParts = array();
    foreach ($CFG['recipients'] as $r) {
        $toParts[] = '=?UTF-8?B?' . base64_encode($r['name']) . '?= <' . $r['email'] . '>';
    }
    $headers .= 'To: ' . implode(', ', $toParts) . "\r\n";

    if ($replyEmail !== '') {
        $headers .= 'Reply-To: =?UTF-8?B?' . base64_encode(mb_substr($replyName, 0, 60)) . '?= <' . $replyEmail . ">\r\n";
    }

    $headers .= 'Subject: =?UTF-8?B?' . base64_encode($subject) . "?=\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= 'Content-Type: multipart/alternative; boundary="' . $boundary . "\"\r\n";
    $headers .= 'Date: ' . date('r') . "\r\n";
    $headers .= 'Message-ID: <' . sha1(uniqid('', true)) . '@'
        . (isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : 'localhost') . ">\r\n";

    $body  = '--' . $boundary . "\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($textBody), 76, "\r\n");
    $body .= '--' . $boundary . "\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($htmlBody), 76, "\r\n");
    $body .= '--' . $boundary . "--\r\n";

    /* CA-бандл ищем в стандартных путях. Нет бандла — проверку сертификата
       не включаем, иначе на таком хостинге соединение рвётся. */
    $caFile = '';
    foreach (array(
        '/etc/ssl/certs/ca-certificates.crt',
        '/etc/pki/tls/certs/ca-bundle.crt',
        '/usr/local/ssl/cert.pem',
        '/etc/ssl/cert.pem',
    ) as $ca) {
        if (is_file($ca) && is_readable($ca)) {
            $caFile = $ca;
            break;
        }
    }

    $errno  = 0;
    $errstr = '';

    if ($caFile !== '') {
        $fp = @stream_socket_client(
            'ssl://' . $CFG['smtp_host'] . ':' . $CFG['smtp_port'],
            $errno, $errstr, 15, STREAM_CLIENT_CONNECT,
            stream_context_create(array('ssl' => array(
                'verify_peer'      => true,
                'verify_peer_name' => true,
                'SNI_enabled'      => true,
                'cafile'           => $caFile,
            )))
        );
    } else {
        $fp = @stream_socket_client(
            'ssl://' . $CFG['smtp_host'] . ':' . $CFG['smtp_port'],
            $errno, $errstr, 15
        );
    }

    if (!$fp) {
        throw new Exception('connect: ' . $errstr . ' (' . $errno . ')');
    }
    stream_set_timeout($fp, 15);

    $read = function () use ($fp) {
        $line = fgets($fp, 4096);
        return ($line === false) ? '' : $line;
    };
    $cmd = function ($s) use ($fp) {
        fwrite($fp, $s . "\r\n");
    };
    $expect = function ($code) use ($read) {
        $resp = '';
        do {
            $line = $read();
            if ($line === '') {
                break;
            }
            $resp = $line;
        } while (isset($line[3]) && $line[3] === '-');
        if (strpos($resp, (string) $code) !== 0) {
            throw new Exception('expected ' . $code . ', got: ' . trim($resp));
        }
        return $resp;
    };

    try {
        $expect(220);

        $cmd('EHLO ' . (isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : 'localhost'));
        $resp = '';
        do {
            $line = $read();
            if ($line === '') {
                break;
            }
            $resp = $line;
        } while (isset($line[3]) && $line[3] === '-');
        if (strpos($resp, '250') !== 0) {
            throw new Exception('EHLO failed: ' . trim($resp));
        }

        $cmd('AUTH LOGIN');
        $expect(334);
        $cmd(base64_encode($CFG['smtp_user']));
        $expect(334);
        $cmd(base64_encode($CFG['smtp_pass']));
        $expect(235);

        $cmd('MAIL FROM:<' . $CFG['from_email'] . '>');
        $expect(250);

        /* Отказ одного получателя не должен срывать отправку остальным */
        $accepted = 0;
        foreach ($CFG['recipients'] as $r) {
            $cmd('RCPT TO:<' . $r['email'] . '>');
            $resp = $read();
            if (strpos($resp, '250') === 0 || strpos($resp, '251') === 0) {
                $accepted++;
            } else {
                error_log('[send.php] RCPT skip ' . $r['email'] . ': ' . trim($resp));
            }
        }

        if ($accepted === 0) {
            throw new Exception('all recipients rejected');
        }

        $cmd('DATA');
        $expect(354);
        fwrite($fp, $headers . "\r\n" . $body . ".\r\n");
        $expect(250);

        $cmd('QUIT');
        $read();
        @fclose($fp);
        return true;
    } catch (Exception $e) {
        @fclose($fp);
        throw $e;
    }
}

try {
    smtpSend($CFG, $subject, $bodyText, $bodyHtml, $email, $name);
    reply(true, 'Заявка отправлена.');
} catch (Exception $e) {
    error_log('[send.php] ' . $e->getMessage());
    reply(false, 'Ошибка отправки. Попробуйте позже.', 500);
}