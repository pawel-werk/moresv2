<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    $data = $_POST;
}

// Prosty honeypot anty-spam (jeśli bot wypełni ukryte pole, udajemy sukces)
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$name    = trim((string)($data['name'] ?? ''));
$phone   = trim((string)($data['phone'] ?? ''));
$email   = trim((string)($data['email'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $phone === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Uzupełnij wszystkie wymagane pola.']);
    exit;
}

// Zabezpieczenie przed wstrzykiwaniem nagłówków
$cleanHeader = function ($str) {
    return str_replace(["\r", "\n", "%0a", "%0d"], '', $str);
};

$to      = 'info@mores.pl';
$subject = '=?UTF-8?B?' . base64_encode('Nowe zapytanie ze strony mores.pl — ' . $cleanHeader($name)) . '?=';

$body  = "Nowe zapytanie z formularza na stronie mores.pl\n";
$body .= "==================================================\n\n";
$body .= "Imię i nazwisko / Firma: {$name}\n";
$body .= "Telefon kontaktowy: {$phone}\n";
if ($email !== '') {
    $body .= "E-mail: {$email}\n";
}
$body .= "\nSzczegóły zlecenia:\n{$message}\n";

// home.pl wymaga, aby nagłówek From był adresem w domenie hostingu
$headers  = "From: Formularz mores.pl <info@mores.pl>\r\n";
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers .= "Reply-To: " . $cleanHeader($email) . "\r\n";
}
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

$sent = mail($to, $subject, $body, $headers, '-finfo@mores.pl');

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na info@mores.pl.']);
}