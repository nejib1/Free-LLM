// ===============================================
// Architect Inference - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://architect.co/inference/
// ===============================================

<?php

$apiKey = 'YOUR_API_KEY';
$endpoint = 'https://router.inference.ai.exchange/v1';

$data = [
    'model' => 'gpt-oss-120b',
    'messages' => [
        ['role' => 'user', 'content' => 'Hello, how are you?']
    ]
];

$ch = curl_init($endpoint . '/chat/completions');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $apiKey
]);

$response = curl_exec($ch);
curl_close($ch);

$result = json_decode($response, true);
echo $result['choices'][0]['message']['content'];
