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

// table chef avec id_chef, matricule, nom, prenom, password
$stmt = $conn->prepare("SELECT id_chef, nom, prenom FROM chef WHERE matricule = ? AND password = ?");
$stmt->execute([$matricule, $password]);
$chef = $stmt->fetch(PDO::FETCH_ASSOC);

if ($chef) {
    echo json_encode([
        "success"  => true,
        "id_chef"  => $chef["id_chef"],
        "nom"      => $chef["nom"],
        "prenom"   => $chef["prenom"]
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Matricule ou mot de passe incorrect."
    ]);
}