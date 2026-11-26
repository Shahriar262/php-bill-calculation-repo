<?php

// header("Content-Type: application/json");

$method = $_SERVER["REQUEST_METHOD"];

if ($method === "POST") {
    $rawData = file_get_contents("php://input");

    $requestData = json_decode($rawData, true);

    echo json_encode($requestData);
    exit;
}


?>

<button id="send-data">Send JSON</button>

<script src="practice.js"></script>