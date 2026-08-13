<?php
require '../config/db.php';

// get data from frontend
$data = json_decode(file_get_contents('php://input'), true);

// prevent crash
if(!$data || !isset($data['text'])){
    echo json_encode(["error" => "Invalid data received"]);
    exit;
}

$text = $data['text'];
$completed = $data['completed'] ?? 0;

// simple validation
if(trim($text) === ''){
    echo json_encode(['error' => 'Text is required']);
    exit;
}

// insert into database
$sql = "INSERT INTO tasks (text, completed) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $text, $completed);

if($stmt->execute()){
    echo json_encode([
        "id" => $stmt->insert_id,
        "text" => $text,
        "completed" => $completed
    ]);
}else{
    echo json_encode(["error" => "insert failed"]);
}
?>