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

$data     = json_decode(file_get_contents("php://input"), true);
$id       = $data["id"];
$password = $data["password"];

// id_student est la clé primaire de ta table student
$stmt = $conn->prepare("SELECT id_student, nom, prenom, niveau FROM student WHERE id_student = ? AND password = ?");
$stmt->execute([$id, $password]);
$stagiaire = $stmt->fetch(PDO::FETCH_ASSOC);

if ($stagiaire) {
    echo json_encode([
        "success"    => true,
        "id_student" => $stagiaire["id_student"],
        "nom"        => $stagiaire["nom"],
        "prenom"     => $stagiaire["prenom"],
        "niveau"     => $stagiaire["niveau"]
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "id ou mot de passe incorrect."
    ]);
}