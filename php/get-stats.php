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

// 1. stats par état
$stmt = $conn->prepare("SELECT etat, COUNT(*) as total FROM document GROUP BY etat");
$stmt->execute();
$parEtat = $stmt->fetchAll(PDO::FETCH_ASSOC);

// 2. stats par type
$stmt = $conn->prepare("SELECT type_document, COUNT(*) as total FROM document GROUP BY type_document");
$stmt->execute();
$parType = $stmt->fetchAll(PDO::FETCH_ASSOC);

// 3. stats par niveau
$stmt = $conn->prepare("
    SELECT s.niveau, COUNT(*) as total
    FROM document d
    JOIN student s ON d.id_student = s.id_student
    GROUP BY s.niveau
");
$stmt->execute();
$parNiveau = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    "success"   => true,
    "parEtat"   => $parEtat,
    "parType"   => $parType,
    "parNiveau" => $parNiveau
]);