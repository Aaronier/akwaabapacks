<?php
// ===== SETTINGS — change these =====
$to   = 'info@akwaabapacks.com';      // PLACEHOLDER: where enquiries are delivered
$from = 'no-reply@akwaabapacks.com';  // must be a mailbox/domain on your Hostinger account
// ===================================

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['ok' => false, 'message' => 'Invalid request.']); exit;
}
// Honeypot: bots fill the hidden "website" field
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you!']); exit;
}

$clean = fn($v) => trim(str_replace(["\r", "\n"], ' ', strip_tags($v ?? '')));
$name     = $clean($_POST['name'] ?? '');
$phone    = $clean($_POST['phone'] ?? '');
$email    = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$type     = $clean($_POST['type'] ?? '');
$location = $clean($_POST['location'] ?? '');
$message  = trim(strip_tags($_POST['message'] ?? ''));

if (!$name || !$email || !$message) {
    echo json_encode(['ok' => false, 'message' => 'Please fill in your name, a valid email and a message.']); exit;
}
if (mb_strlen($message) > 5000) {
    echo json_encode(['ok' => false, 'message' => 'Your message is too long. Please shorten it.']); exit;
}

$subject = "New Akwaaba Packs enquiry from $name";
$body = "Name: $name\nEmail: $email\nPhone/WhatsApp: $phone\nEnquiry type: $type\nLocation: $location\n\nMessage:\n$message\n";
$headers = "From: Akwaaba Packs Website <$from>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";

$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['ok' => true, 'message' => "Medaase, $safeName! We'll get back to you shortly."]);
} else {
    echo json_encode(['ok' => false, 'message' => 'Message could not be sent. Please message us on WhatsApp instead.']);
}
