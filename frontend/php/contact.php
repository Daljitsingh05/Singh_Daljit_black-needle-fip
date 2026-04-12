<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    if (!$name || !$email || !$message) {
        echo "All fields required";
        exit;
    }

    // Demo response (real mail later)
    echo "Message sent successfully!";
}