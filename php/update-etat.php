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

$data  = json_decode(file_get_contents("php://input"), true);
$id    = $data["id"];
$etat  = $data["etat"];
// isset vérifie si raison existe dans le JSON — sinon null
$raison = isset($data["raison"]) ? $data["raison"] : null;

$stmt = $conn->prepare("UPDATE document SET etat = ?, raison = ? WHERE id = ?");
$stmt->execute([$etat, $raison, $id]);

echo json_encode(["success" => true]);