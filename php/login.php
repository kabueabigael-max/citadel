<?php
session_start();
require __DIR__ . '/db.php';

function back(string $code): void {
    header('Location: ../login.html?error=' . $code);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    back('error');
}

$reg  = strtoupper(trim($_POST['admission'] ?? ''));
$pass = $_POST['password'] ?? '';

if ($reg === '' || $pass === '') {
    back('missing');
}

$stmt = $pdo->prepare('SELECT id, password_hash FROM students WHERE reg_number = ?');
$stmt->execute([$reg]);
$student = $stmt->fetch();

if (!$student || !password_verify($pass, $student['password_hash'])) {
    back('invalid');
}

session_regenerate_id(true);
$_SESSION['student_id'] = (int) $student['id'];

header('Location: ../dashboard.html');
exit;
