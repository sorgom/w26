<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false]);
    exit;
}

$name = trim($_POST['name'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

$phoneValid = $phone === '' || preg_match('/^\+?\d+(?: \d+)*$/', $phone);
$emailValid = $email === '' || filter_var($email, FILTER_VALIDATE_EMAIL);

if ($name === '' || $message === '' || ($phone === '' && $email === '') || !$phoneValid || !$emailValid) {
    http_response_code(422);
    echo json_encode(['ok' => false]);
    exit;
}

// Prevent header injection and keep the mail body predictable.
$name = str_replace(["\r", "\n"], ' ', $name);
$phone = str_replace(["\r", "\n"], ' ', $phone);
$email = str_replace(["\r", "\n"], '', $email);

$to = 'Karl.Schlonz@web.de';
$subject = 'Kontaktanfrage über sorgo.de';
$body = "Name: {$name}\nTelefon: {$phone}\nE-Mail: {$email}\n\nNachricht:\n{$message}\n";
$headers = [
    'Content-Type: text/plain; charset=UTF-8',
    'From: Website <noreply@sorgo.de>'
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$ok = @mail($to, $subject, $body, implode("\r\n", $headers));
if (!$ok) {
    http_response_code(500);
}
echo json_encode(['ok' => $ok]);
