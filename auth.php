<?php
/**
 * Эмуляция авторизации для тестового задания
 * Устанавливает сессионные данные пользователя
 */

// Всегда запускаем сессию
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
/**
 * Эмулируем вход пользователя (заглушка)
 */
function emulateUserLogin() {
    // Проверяем, не авторизован ли уже пользователь
    // if (!isset($_SESSION)) {
        // Устанавливаем тестовые данные пользователя
        $_SESSION = [
            'EnterPage' => '/',
            'HTTP_REFERER' => 'https://hrtime.ru/',
            'CustomerID' => 6815,
            'CustomerName' => 'Андрей Анатольевич',
            'CustomerNick' => 'Андрей Анатольевич',
            'CustomerEmail' => 'arzamastsev@hrtime.ru',
            'CustomerPhone' => '+7 (916) 524-23-85',
            'CustomerShowContacts' => '0',
            'ProfileProcent' => '93',
            'CustomerStatusID' => '2',
            'CustomerLevel' => '<img src="../images/star5.png">',
            'CustomerLevelID' => '5',
            'TarifID' => 70,
            'Spetsnaz' => '0',
            'HrClub' => '0',
            'Checked' => '0',
            'CustomerTotalRating' => '10500',
            'LinkCustomerID' => '97967',
            'CustomerPic' => '/pictures/customer_logo/6815/1781790690.jpg',
            'CustomerPicSmall' => '/pictures/customer_logo/6815/1781790690.jpg',
            'NeedCheckPhone' => '0',
            'PayCountAccount' => '3',
            'OnboardLessons' => '0',
            'Customer_ID' => 'E1828410-7C33-47B9-81D2-5AE375A5330F',
            'TotalRating' => '10500',
            'RegistryDate' => '2014-07-20 09:10:09.973000',
            'TarifName' => '30 контактов. Все разделы',
            'CustomerLastDate' => '19.08.2026 05:23:11',
            'DublicateByPhone' => 1,
            'Country' => 'Russian Federation',
            'CountUslugInPodbor' => '3',
            'ExecutorReplys' => [
                0 => '61499',
                1 => '61624',
                2 => '61585',
                3 => null,
                4 => '65880',
                5 => '67786',
                6 => '172451'
            ],
            'PRO' => 1,
            'PRO_razdels' => 'в. Все разделы',
            'PRO_profsection' => null,
            'LastViewLenta' => '19.08.2026 05:23:11'
        ];
        
    // }
}

// Запускаем эмуляцию при подключении файла
// ?guest=1 позволяет проверить страницу с пустой сессией (неавторизованный пользователь)
if (empty($_GET['guest'])) {
    emulateUserLogin();
}

// Утилитарные функции для работы с сессией
function isAdmin() {
    return isset($_SESSION['user']['role']) && $_SESSION['user']['role'] === 'admin';
}

function getCurrentUser() {
    return $_SESSION['CustomerID'] ?? null;
}

function logout() {
    session_destroy();
    session_start(); // пересоздаем для чистой сессии
}

