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

$data          = json_decode(file_get_contents("php://input"), true);
$id_student    = $data["id_student"];
$type_document = $data["type_document"];

// etat et date_creation sont automatiques (DEFAULT dans la table)
$stmt = $conn->prepare("INSERT INTO document (id_student, type_document) VALUES (?, ?)");
$stmt->execute([$id_student, $type_document]);

echo json_encode(["success" => true]);