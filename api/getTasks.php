<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

require '../config/db.php';

$sql = "SELECT * FROM tasks";
$result = $conn->query($sql);

$tasks = [];

while($row = $result->fetch_assoc()){
    $tasks[] = $row;
}
echo json_encode($tasks);
?>