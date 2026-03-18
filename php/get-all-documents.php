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

// on joint les deux tables pour avoir le niveau du stagiaire avec chaque document
$stmt = $conn->prepare("
    SELECT d.id, d.id_student, d.type_document, d.raison, d.etat, d.date_creation,
    s.nom, s.prenom, s.niveau
    FROM document d
    JOIN student s ON d.id_student = s.id_student
    ORDER BY s.niveau, d.date_creation DESC
");
$stmt->execute();
$documents = $stmt->fetchAll(PDO::FETCH_ASSOC);

// on groupe les documents par niveau
// exemple: ["1er année licence" => [...], "2ème année licence" => [...]]
$grouped = [];
foreach ($documents as $doc) {
    $niveau = $doc["niveau"];
    // si ce niveau n'existe pas encore dans grouped → on crée un tableau vide
    if (!isset($grouped[$niveau])) {
        $grouped[$niveau] = [];
    }
    // on ajoute le document dans le bon groupe
    $grouped[$niveau][] = $doc;
}

echo json_encode(["success" => true, "grouped" => $grouped]);