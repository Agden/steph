<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Connexion DB
$host = 'mysql-ctx-nettoyage.alwaysdata.net';
$db   = 'ctx-nettoyage_contact';
$user = 'ctx-nettoyage';
$pass = 'CTX10200217@';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        $user,
        $pass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    echo json_encode(["error" => "Connexion à la base impossible"]);
    exit;
}

// Lecture JSON
$data = json_decode(file_get_contents("php://input"), true);

// Champs requis
$required = ['nom', 'email', 'service'];
foreach ($required as $field) {
    if (empty($data[$field])) {
        echo json_encode(["error" => "Champ manquant : $field"]);
        exit;
    }
}

// Insertion
try {
    $stmt = $pdo->prepare("
        INSERT INTO contact (nom, email, service, message)
        VALUES (?, ?, ?, ?)
    ");

    $stmt->execute([
        $data['nom'],
        $data['email'],
        $data['service'],
        $data['message'] ?? null
    ]);

    echo json_encode(["success" => true]);
    exit;

} catch (PDOException $e) {
    echo json_encode(["error" => "Erreur lors de l’enregistrement"]);
    exit;
}