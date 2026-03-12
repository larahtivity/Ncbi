<?php
// get_student_data.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Content-Type: application/json; charset=UTF-8");

require_once 'db_connect.php';

if(isset($_GET['student_id'])) {
    $student_id = $_GET['student_id'];
    
    // Get profile
    $profStmt = $pdo->prepare("SELECT * FROM student_profiles WHERE user_id = ?");
    $profStmt->execute([$student_id]);
    $profile = $profStmt->fetch();
    
    // Get grades
    $gradeStmt = $pdo->prepare("SELECT * FROM grades WHERE student_id = ?");
    $gradeStmt->execute([$student_id]);
    $grades = $gradeStmt->fetchAll();
    
    // Get attendance
    $attStmt = $pdo->prepare("SELECT * FROM attendance WHERE student_id = ?");
    $attStmt->execute([$student_id]);
    $attendance = $attStmt->fetchAll();
    
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "data" => [
            "profile" => $profile,
            "grades" => $grades,
            "attendance" => $attendance
        ]
    ]);
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Student ID not provided"]);
}
?>