<?php
ob_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require 'ldb.php';
ob_clean();

$data       = json_decode(file_get_contents("php://input"), true);
$id_student = $data["id_student"];

$stmt = $conn->prepare("SELECT id_student, nom, prenom, niveau FROM student WHERE id_student = ?");
$stmt->execute([$id_student]);
$student = $stmt->fetch(PDO::FETCH_ASSOC);

if ($student) {
    echo json_encode(["success" => true, "student" => $student]);
} else {
    echo json_encode(["success" => false, "message" => "Étudiant introuvable."]);
}