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

// récupère tous les documents d'un étudiant par son ID
$stmt = $conn->prepare("
    SELECT d.id, d.type_document, d.etat, d.date_creation,
           s.id_student, s.nom, s.prenom, s.niveau
    FROM document d
    JOIN student s ON d.id_student = s.id_student
    WHERE s.id_student = ?
    ORDER BY d.date_creation DESC
");
$stmt->execute([$id_student]);
$documents = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "documents" => $documents]);