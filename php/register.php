<?php
require __DIR__ . '/db.php';

function back(string $code): void {
    header('Location: ../register.html?status=' . $code);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    back('error');
}

$first   = trim($_POST['firstName'] ?? '');
$last    = trim($_POST['lastName'] ?? '');
$reg     = strtoupper(trim($_POST['admission'] ?? ''));
$user    = trim($_POST['username'] ?? '');
$email   = trim($_POST['email'] ?? '');
$pass    = $_POST['password'] ?? '';
$confirm = $_POST['confirm'] ?? '';

if ($first === '' || $last === '' || $reg === '' || $user === '' || $email === '' || $pass === '') {
    back('missing');
}
if (strlen($first) > 50 || strlen($last) > 50 || strlen($reg) > 30 || strlen($email) > 100) {
    back('missing');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    back('email');
}
if (!preg_match('/^[A-Za-z0-9_.-]{3,30}$/', $user)) {
    back('username');
}
if (strlen($pass) < 8) {
    back('short');
}
if ($pass !== $confirm) {
    back('mismatch');
}

try {
    $stmt = $pdo->prepare(
        'INSERT INTO students (first_name, last_name, username, reg_number, password_hash, recovery_email)
         VALUES (?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$first, $last, $user, $reg, password_hash($pass, PASSWORD_DEFAULT), $email]);
} catch (PDOException $e) {
    if (($e->errorInfo[1] ?? 0) == 1062) {
        back(str_contains($e->getMessage(), 'reg_number') ? 'dupreg' : 'dupuser');
    }
    back('error');
}

header('Location: ../login.html?registered=1');
exit;
