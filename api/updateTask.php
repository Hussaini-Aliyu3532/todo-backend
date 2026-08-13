<?php

require '../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if(!$data || !isset($data['id'])){
    echo json_encode(['error' => 'Invalid data']);
    exit;
}

$id = $data['id'];

$text = $data['text'] ?? null;
$completed = $data['completed'] ?? null;

if(isset($text)){

    $sql = 'UPDATE tasks SET text = ? WHERE id = ?';

    $stmt = $conn->prepare($sql);

    $stmt->bind_param('si', $text, $id);

    if($stmt->execute()){
        echo json_encode(['success' => true]);
    }

}

if(isset($completed)){

    $sql = 'UPDATE tasks SET completed = ? WHERE id = ?';

    $stmt = $conn->prepare($sql);

    $stmt->bind_param('ii', $completed, $id);

    if($stmt->execute()){
        echo json_encode(['success' => true]);
    }

}

// without edit text;
/* $id = $data['id'];
$compledted = $data['completed'];

$sql = 'UPDATE tasks SET completed = ? WHERE id = ?';
$stmt = $conn->prepare($sql);
$stmt->bind_param('ii', $compledted, $id);

if($stmt->execute()){
    echo json_encode(['success' => true]);
} 

else {
    echo json_encode(['error' => 'update failed']);
} */
?>