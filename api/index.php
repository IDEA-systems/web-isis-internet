<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function normalizeOrigin(string $origin): ?string
{
    $parts = parse_url($origin);
    
    if (
        $parts === false
        || !isset($parts['scheme'], $parts['host'])
        || array_intersect(['user', 'pass', 'path', 'query', 'fragment'], array_keys($parts)) !== []
    ) {
        return null;
    }

    $scheme = strtolower($parts['scheme']);
    $host = strtolower(rtrim($parts['host'], '.'));
    $port = $parts['port'] ?? null;

    if (!in_array($scheme, ['http', 'https'], true) || $host === '') {
        return null;
    }

    if (($scheme === 'http' && $port === 80) || ($scheme === 'https' && $port === 443)) {
        $port = null;
    }

    return $scheme . '://' . $host . ($port === null ? '' : ':' . $port);
}

function consumeRateLimit(string $ip): ?array
{
    $directory = sys_get_temp_dir() . '/web-isis-internet-rate-limit';

    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
        return null;
    }

    $path = $directory . '/' . hash('sha256', $ip) . '.json';
    $handle = @fopen($path, 'c+');

    if ($handle === false) {
        return null;
    }

    try {
        if (!flock($handle, LOCK_EX)) {
            return null;
        }

        rewind($handle);
        $contents = stream_get_contents($handle);

        if ($contents === false) {
            return null;
        }

        $timestamps = $contents === '' ? [] : json_decode($contents, true);

        if (!is_array($timestamps)) {
            return null;
        }

        $now = time();

        $timestamps = array_values(array_filter(
            $timestamps,
            static fn ($timestamp): bool => is_int($timestamp) && $timestamp > $now - 60 && $timestamp <= $now
        ));

        if (count($timestamps) >= 5) {
            return ['allowed' => false, 'retryAfter' => max(1, $timestamps[0] + 60 - $now)];
        }

        $timestamps[] = $now;
        $encoded = json_encode($timestamps);

        if ($encoded === false || !ftruncate($handle, 0) || !rewind($handle)) {
            return null;
        }

        $written = fwrite($handle, $encoded);

        if ($written !== strlen($encoded) || !fflush($handle)) {
            return null;
        }

        return ['allowed' => true, 'retryAfter' => 0];
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

function field(array $payload, string $key, int $maxLength, int $minLength = 1): ?string
{
    $value = $payload[$key] ?? null;
    if (!is_string($value)) {
        return null;
    }

    $value = trim($value);
    $value = preg_replace('/[\r\n\t]+/u', ' ', $value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value);

    if ($value === null || strlen($value) < $minLength || strlen($value) > $maxLength) {
        return null;
    }

    return $value;
}

function isGoogleMapsLocation(string $location): bool
{
    $looksLikeUrl = preg_match(
        '/^(https?:\/\/|www\.|([a-z0-9-]+\.)+[a-z]{2,}(?:[\/:]|$))/i',
        $location
    ) === 1;

    if (!$looksLikeUrl) {
        return true;
    }

    $url = preg_match('/^https?:\/\//i', $location) === 1
        ? $location
        : 'https://' . $location;
    $parts = parse_url($url);

    if ($parts === false || !isset($parts['host'])) {
        return false;
    }

    $host = strtolower($parts['host']);
    $path = strtolower($parts['path'] ?? '');

    if ($host === 'maps.app.goo.gl') {
        return true;
    }

    if ($host === 'goo.gl') {
        return str_starts_with($path, '/maps');
    }

    return preg_match('/(^|\.)google\.[a-z.]+$/i', $host) === 1
        && (str_starts_with($host, 'maps.google') || str_starts_with($path, '/maps'));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Método no permitido.']);
}

$requestScheme = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'
    ? 'https'
    : strtolower($_SERVER['REQUEST_SCHEME'] ?? 'http');
$requestHost = $_SERVER['HTTP_HOST'] ?? '';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (
    !in_array($requestScheme, ['http', 'https'], true)
    || $requestHost === ''
    || $origin === ''
    || normalizeOrigin($origin) === null
    || normalizeOrigin($origin) !== normalizeOrigin($requestScheme . '://' . $requestHost)
    || (isset($_SERVER['HTTP_SEC_FETCH_SITE']) && $_SERVER['HTTP_SEC_FETCH_SITE'] !== 'same-origin')
) {
    respond(403, ['error' => 'Origen no permitido.']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '';

if (filter_var($ip, FILTER_VALIDATE_IP) === false) {
    respond(400, ['error' => 'No se pudo validar la dirección de origen.']);
}

$rateLimit = consumeRateLimit($ip);

if ($rateLimit === null) {
    error_log('No se pudo acceder al almacenamiento del límite de solicitudes.');
    respond(503, ['error' => 'El servicio no está disponible temporalmente.']);
}

if (!$rateLimit['allowed']) {
    header('Retry-After: ' . $rateLimit['retryAfter']);
    respond(429, ['error' => 'Se alcanzó el límite de solicitudes. Intenta de nuevo en un minuto.']);
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));

if ($contentType !== 'application/json') {
    respond(415, ['error' => 'Se esperaba una solicitud JSON.']);
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);

if ($contentLength > 16384) {
    respond(413, ['error' => 'La solicitud es demasiado grande.']);
}

$rawBody = file_get_contents('php://input', false, null, 0, 16385);

if ($rawBody === false || strlen($rawBody) > 16384) {
    respond(413, ['error' => 'La solicitud es demasiado grande.']);
}

$payload = json_decode($rawBody, true);

if (!is_array($payload)) {
    respond(400, ['error' => 'El contenido de la solicitud no es válido.']);
}

$type = $payload['type'] ?? null;

if (!is_string($type)) {
    respond(400, ['error' => 'El tipo de solicitud no es válido.']);
}

if ($type === 'call') {
    $phone = field($payload, 'phone', 20);
    if ($phone === null || preg_match('/^[+0-9()\s-]{8,20}$/D', $phone) !== 1) {
        respond(422, ['error' => 'El número de teléfono no es válido.']);
    }
    $message = 'Solicitud de contacto desde Web ISIS Internet: ' . $phone;
} elseif ($type === 'hire') {
    $fullName = field($payload, 'fullName', 120, 3);
    $email = field($payload, 'email', 254);
    $phone = field($payload, 'phone', 20);
    $plan = field($payload, 'plan', 160);
    $ubicacion = field($payload, 'ubicacion', 120);
    $address = field($payload, 'address', 500, 8);

    if (
        $fullName === null
        || $email === null
        || filter_var($email, FILTER_VALIDATE_EMAIL) === false
        || $phone === null
        || preg_match('/^[+0-9()\s-]{8,20}$/D', $phone) !== 1
        || $plan === null
        || $ubicacion === null
        || !isGoogleMapsLocation($ubicacion)
        || $address === null
    ) {
        respond(422, ['error' => 'Revisa los datos de la solicitud de contratación.']);
    }

    $message = implode("\n", [
        'Solicitud de instalación desde Web ISIS Internet',
        'Cliente: ' . $fullName,
        'Teléfono: ' . $phone,
        'Email: ' . $email,
        'Plan: ' . $plan,
        'Ubicación: ' . $ubicacion,
        'Dirección: ' . $address,
    ]);
} else {
    respond(400, ['error' => 'El tipo de solicitud no es válido.']);
}

$configPath = __DIR__ . '/config.ini';
$config = is_file($configPath) ? parse_ini_file($configPath, false, INI_SCANNER_RAW) : false;
$telegramUrl = is_array($config) ? ($config['TELEGRAM_URL'] ?? null) : null;
$telegramUser = is_array($config) ? ($config['TELEGRAM_USER'] ?? null) : null;
$telegramParts = is_string($telegramUrl) ? parse_url($telegramUrl) : false;

if (
    !is_string($telegramUrl)
    || !is_string($telegramUser)
    || $telegramUser === ''
    || $telegramParts === false
    || ($telegramParts['scheme'] ?? '') !== 'https'
    || ($telegramParts['host'] ?? '') !== 'api.telegram.org'
    || !preg_match('~^/bot[^/]+/sendMessage$~', $telegramParts['path'] ?? '')
) {
    error_log('La configuración de Telegram no es válida.');
    respond(500, ['error' => 'El servicio no está configurado correctamente.']);
}

if (!function_exists('curl_init')) {
    error_log('La extensión cURL de PHP no está disponible.');
    respond(500, ['error' => 'El servicio no está configurado correctamente.']);
}

$telegramPayload = json_encode([
    'chat_id' => $telegramUser,
    'text' => $message,
], JSON_UNESCAPED_UNICODE);

if ($telegramPayload === false) {
    error_log('No se pudo preparar el mensaje para Telegram.');
    respond(500, ['error' => 'No se pudo enviar la solicitud.']);
}

$curl = curl_init($telegramUrl);

if ($curl === false) {
    error_log('No se pudo inicializar la conexión con Telegram.');
    respond(502, ['error' => 'No se pudo enviar la solicitud.']);
}

curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $telegramPayload,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
]);

$telegramResponse = curl_exec($curl);
$telegramStatus = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$curlError = curl_error($curl);
curl_close($curl);

$telegramResult = is_string($telegramResponse) ? json_decode($telegramResponse, true) : null;

if (
    $telegramResponse === false || 
    $telegramStatus < 200 || 
    $telegramStatus >= 300 || 
    ($telegramResult['ok'] ?? false) !== true
) {
    error_log('Falló el envío a Telegram. HTTP ' . $telegramStatus . ($curlError === '' ? '' : ': ' . $curlError));
    respond(502, ['error' => 'No se pudo enviar la solicitud.']);
}

respond(200, ['success' => true]);
