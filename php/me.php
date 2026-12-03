<?php
session_start();
require __DIR__ . '/db.php';
header('Content-Type: application/json');

if (empty($_SESSION['student_id'])) {
    http_response_code(401);
    echo json_encode(['loggedIn' => false]);
    exit;
}

$stmt = $pdo->prepare(
    'SELECT first_name, last_name, username, reg_number, recovery_email, created_at
     FROM students WHERE id = ?'
);
$stmt->execute([$_SESSION['student_id']]);
$student = $stmt->fetch();

echo json_encode(['loggedIn' => (bool) $student, 'student' => $student]);
