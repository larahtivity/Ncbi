<?php
// login.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require_once 'db_connect.php';

// Get POST data
$data = json_decode(file_get_contents("php://input"));

if(isset($data->email) && isset($data->password) && isset($data->role)) {
    $email = $data->email;
    $password = $data->password;
    $role = $data->role;

    // Check if user exists
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND role = ?");
    $stmt->execute([$email, $role]);
    $user = $stmt->fetch();

    if($user) {
        // Verify password
        if(password_verify($password, $user['password_hash'])) {
            // Success
            // Remove password from response
            unset($user['password_hash']);
            
            http_response_code(200);
            echo json_encode([
                "status" => "success",
                "message" => "Login successful",
                "user" => $user
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["status" => "error", "message" => "Incorrect password"]);
        }
    } else {
        http_response_code(404);
        echo json_encode(["status" => "error", "message" => "Account not found for this role"]);
    }
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Incomplete data provided"]);
}
?>