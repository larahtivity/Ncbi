<?php
// signup.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require_once 'db_connect.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->name) && isset($data->email) && isset($data->password) && isset($data->role)) {
    
    // Check if email already exists
    $checkStmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $checkStmt->execute([$data->email]);
    
    if($checkStmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(["status" => "error", "message" => "Email already exists"]);
        exit();
    }

    // Hash the password securely
    $hashed_password = password_hash($data->password, PASSWORD_DEFAULT);

    // Insert new user
    $sql = "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)";
    $stmt = $pdo->prepare($sql);
    
    try {
        $stmt->execute([$data->name, $data->email, $hashed_password, $data->role]);
        $new_user_id = $pdo->lastInsertId();
        
        // Optionally create an empty profile row depending on role
        if ($data->role === 'student') {
            $pdo->prepare("INSERT INTO student_profiles (user_id) VALUES (?)")->execute([$new_user_id]);
        } else if ($data->role === 'teacher') {
            $pdo->prepare("INSERT INTO teacher_profiles (user_id) VALUES (?)")->execute([$new_user_id]);
        }

        http_response_code(201);
        echo json_encode(["status" => "success", "message" => "Account created successfully"]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Incomplete data provided"]);
}
?>