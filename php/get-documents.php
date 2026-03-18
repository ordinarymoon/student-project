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

// fetchAll → retourne TOUS les documents du stagiaire
$stmt = $conn->prepare("SELECT id, id_student, type_document, etat, raison, date_creation FROM document WHERE id_student = ? ORDER BY date_creation DESC");
$stmt->execute([$id_student]);
$documents = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    "success"   => true,
    "documents" => $documents
]);