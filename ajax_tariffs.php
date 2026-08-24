<?php
// ajax_tariffs.php - обработчик AJAX-запросов для получения цен со скидками

// session_start();
// include($sitepath . "/connect.php"); // Подключение к БД
include("func-person.php"); 

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// Получаем параметры
$userId = isset($_GET['user_id']) ? (int)$_GET['user_id'] : 0;
$discountType = isset($_GET['discount_type']) ? $_GET['discount_type'] : '';
$discountPercent = 0;
$customer_ID = isset($_GET['user_id']) ? (int)$_GET['user_id'] : 0;
$curTarifActionID = isset($_GET['tarif_action_id']) ? (int)$_GET['tarif_action_id'] : NULL;

$discount_text = NULL;
$discount_name = NULL;
// Проверяем скидку пользователя
if (!empty($_SESSION["CustomerID"]) && $discountType !== 'default') {
    $customerID = (int)$_SESSION["CustomerID"];
    
    // $datarow = DB::getRow("pCheckInfoForPagePRO @inCustomerID=?", [intval($_SESSION["CustomerID"])]);
    $datarow = [
        "DaysFromRegistry" => "937",
        "AccountID" => "18234",
        "NovichokTarifActionID" => "0",
        "TarifRate" => "1.1000000000000001",
        "CustomerOrders" => "10"
    ];

        if (isset($datarow)) { 
            $curTarifRate =$datarow["TarifRate"] ;
            $DaysFromRegistry =$datarow["DaysFromRegistry"];
            $AccountIDvPodarok =$datarow["AccountID"];
            $NovichokTarifActionID =$datarow["NovichokTarifActionID"];
        }
    


    // 1. Проверяем персональную скидку (person)
    if ($discountType == 'person') {
        $sql = "pCheckCustomerDiscount @inDiscountTypeID=4, @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        if (!empty($row["Skidka"])) {
            $discountPercent = (int)$row["Skidka"];
            $discount_name = 'discount_person';
            switch ($curTarifActionID) {
                case 50:
                case 185:
                    $discount_text = 'Персональная скидка от менеджера';
                    break;    
            }
            /*
            if ($curTarifActionID == 50) {
                $discount_text = 'Персональная скидка от менеджера';
            }
            */
        }
    }
    /*
    // 2. Проверяем скидку за рейтинги
    if ($discountType == 'rewards' || empty($discountPercent)) {
        $sql = "pCheckCustomerDiscount @inDiscountTypeID=1, @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        
        if (!empty($row["Skidka"]) && $row["Skidka"] > $discountPercent) {
            $discountPercent = (int)$row["Skidka"];
            $discount_text = 'Скидка за победы в рейтингах ' . $discountPercent . '%!';
            $discount_name = 'discount_reward';
        }
    }
    
    // 3. Проверяем скидку за CRM
    if ($discountType == 'crm' || empty($discountPercent)) {
        $sql = "pCheckCustomerDiscount @inDiscountTypeID=3, @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        if (!empty($row["Skidka"]) && $row["Skidka"] > $discountPercent) {
            $discountPercent = (int)$row["Skidka"];
             $discount_text = 'Скидка за ведение CRM ' . $discountPercent . '%!';
             $discount_name = 'discount_crm';
        }
    }
    
    // 4. Проверяем скидку за полезные ответы
    if ($discountType == 'answers' || empty($discountPercent)) {
        $sql = "pSelectCommentsForProByExpert_new @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        if (!empty($row["Procent"])) {
            $dSkidka = $row["Procent"] * $row["CountGoodComments"];
            if ($dSkidka > 75) $dSkidka = 75;
            if ($dSkidka > $discountPercent) {
                $discountPercent = (int)$dSkidka;
                $discount_text = 'Скидка за полезные ответы ' . $discountPercent . '%!';
                $discount_name = 'discount';
            }
        }
    }
    
    // 5. Проверяем скидку за складчину
    if ($discountType == 'sclad' || empty($discountPercent)) {
        $sql = "pSelectMessageScladDiscount @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        if (!empty($row["Procent"])) {
            $dSkidka = $row["Procent"] * $row["PassByScladForDiscount"];
            if ($dSkidka > 80) $dSkidka = 80;
            if ($dSkidka > $discountPercent) {
                $discountPercent = (int)$dSkidka;
                $discount_text = 'Скидка за передачу писем в Складчину ' . $discountPercent . '%!';
                $discount_name = 'discount_sclad';
            }
        }
    }
    
    // 6. Проверяем скидку новичка
    if (empty($discountPercent)) {
        $sql = "pCheckInfoForPagePRO @inCustomerID=?";
        $row = DB::getRow($sql, [$customerID]);
        if (!empty($row["NovichokTarifActionID"])) {
            // Для новичков может быть специальная скидка
            $sql2 = "SELECT Skidka FROM Tarifs WHERE TarifID IN (SELECT TarifID FROM TarifActions WHERE TarifActionID=?)";
            $row2 = DB::getRow($sql2, [$row["NovichokTarifActionID"]]);
            if (!empty($row2["Skidka"]) && $row2["Skidka"] > $discountPercent) {
                $discountPercent = (int)$row2["Skidka"];
            }
        }
    }
    */
}

// Если передан конкретный процент скидки (для тестирования)
if (!empty($_GET['discount']) && is_numeric($_GET['discount'])) {
    $discountPercent = (int)$_GET['discount'];
}

// Тарифы по группам "30/120/300 контактов" (те же ID, что и в разметке index.php)
$TARIF_GROUP_300 = [42, 48, 52, 43, 44, 45];
$ALL_TARIF_IDS = [30, 46, 50, 31, 39, 32, 33, 47, 51, 34, 40, 35, 42, 48, 52, 43, 44, 45];

if ($discountType === 'person' && empty($discountPercent)) {
    $discount_text = 'Нет доступных персональных скидок';
}

$tariffs = [];
foreach ($ALL_TARIF_IDS as $tarifID) {
    $base = GetTariffBaseData($tarifID);
    $price = $base ? $base['price'] : 0;

    if ($discountType === 'action') {
        // По макету "Спецпредложение для новичков" скидка по акции действует на все тарифы,
        // включая (согласно ТЗ) тарифы "300 контактов"
        $skidka = ACTION_DISCOUNT_PERCENT;
    } elseif ($discountType === 'person') {
        $skidka = $discountPercent;
    } else { // 'default' и любое неизвестное значение — без скидок
        $skidka = 0;
    }

    $discountedPrice = round($price * (1 - $skidka / 100), -1);

    $tariffs[$tarifID] = [
        'price' => $price,
        'skidka' => $skidka,
        'discounted' => $discountedPrice,
        'saving' => $price - $discountedPrice
    ];
}

if ($discountType === 'action' && empty($discount_text)) {
    $discount_text = 'Скидка ' . ACTION_DISCOUNT_PERCENT . '% на все тарифы, включая "300 контактов"';
    $discount_name = 'discount_action';
    $discountPercent = ACTION_DISCOUNT_PERCENT;
}

// Формируем ответ
$response = [
    'success' => true,
    'discount_name' => $discount_name,
    'discount' => $discountPercent,
    // 'discount_text' => $discountPercent > 0 ? "Скидка {$discountPercent}%" : '',
    'discount_text' => $discount_text ?? NULL,
    'tariffs' => $tariffs
];


echo json_encode($response, JSON_UNESCAPED_UNICODE);
?>