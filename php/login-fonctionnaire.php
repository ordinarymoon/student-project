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

$data      = json_decode(file_get_contents("php://input"), true);
$matricule = $data["matricule"];
$password  = $data["password"];

$stmt = $conn->prepare("SELECT id_fonctionnaire, nom, prenom FROM fonctionnaire WHERE matricule = ? AND password = ?");
$stmt->execute([$matricule, $password]);
$fonctionnaire = $stmt->fetch(PDO::FETCH_ASSOC);

if ($fonctionnaire) {
    echo json_encode([
        "success"          => true,
        "id_fonctionnaire" => $fonctionnaire["id_fonctionnaire"],
        "nom"              => $fonctionnaire["nom"],
        "prenom"           => $fonctionnaire["prenom"]
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Matricule ou mot de passe incorrect."
    ]);
}