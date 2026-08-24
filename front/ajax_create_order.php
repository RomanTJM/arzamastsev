<?php
// ajax_create_order.php - создание заказа через AJAX
header('Content-Type: application/json; charset=utf-8');
$sitepath = dirname(__DIR__, 1);
include($sitepath . "/func-person.php"); // эмуляция DB/sqlsrv_* и сессии вместо connect.php + func.php
// var_dump($sitepath); die();


if (empty($_SESSION["CustomerID"])) {
    echo json_encode(['success' => false, 'message' => 'Необходимо авторизоваться']);
    exit();
}

$tarifId = isset($_POST['tarif_id']) ? (int)$_POST['tarif_id'] : 0;
$price = isset($_POST['price']) ? (float)$_POST['price'] : 0;
$discount = isset($_POST['discount']) ? (float)$_POST['discount'] : 0;
$discountName = isset($_POST['discount_name']) ? $_POST['discount_name'] : '';
$curTarifActionID = isset($_POST['curTarifActionID']) ? $_POST['curTarifActionID'] : null;

if ($tarifId <= 0) {
    echo json_encode(['success' => false, 'message' => 'Неверный ID тарифа']);
    exit();
}




try {
    // Получаем информацию о тарифе
    $sql = "SELECT Tarif, CountMonth, CustomerStatusID FROM Tarifs WHERE TarifID = ? AND IsActive = 1";
    $tarif = DB::getRow($sql, [$tarifId]);
    if (!isset($tarif)) {
        $tarif = [
            "Tarif" => "120 контактов. Трудоустройство",
            "CountMonth"=> "92",
            "CustomerStatusID" => "2",
        ];
    }
    if (!$tarif) {
        echo json_encode(['success' => false, 'message' => 'Тариф не найден или неактивен']);
        exit();
    }
    
    // Получаем TarifActionID
    // $curTarifActionID = null;

    // $sql_check = "pCheckTarifActionByCustomer_ID @inCustomerID=" . intval($_SESSION["CustomerID"]);
    // $row_check = DB::getRow($sql_check);
    // if ($row_check) {
    //     $curTarifActionID = $row_check["TarifActionID"];
    // }
    
    // Проверяем скидку новичка
    $sql2 = "pCheckInfoForPagePRO @inCustomerID=" . intval($_SESSION["CustomerID"]);
    $row2 = DB::getRow($sql2);
    if ($row2 && !empty($row2["NovichokTarifActionID"])) {
        $curTarifActionID = $row2["NovichokTarifActionID"];
    }
    
    // Создаем заказ
    hrtimeDump(", @inTarifActionID=" . $curTarifActionID);
    $query_insert = "pInsertAccount @inTarifID=" . $tarifId . ", @inCustomerID=" . $_SESSION['CustomerID'];
    if (!empty($curTarifActionID)) {
        $query_insert .= ", @inTarifActionID=" . $curTarifActionID;
    }
    // hrtimeDump($discount , !empty($discountName));
    // Если есть скидка, используем процедуру со скидкой
    if ($discount > 0 && !empty($discountName)) {
        // Определяем ActionID для скидки
       if ( $discountName == 'discount' ){
            $SkidkaText = "Скидка за полезные ответы $discount%";
            $ActionID=26;
        }elseif ($discountName == 'discount_sclad' ){
            $SkidkaText = "Скидка за Складчину $discount%";
            $ActionID=112;
        }elseif ($discountName == 'discount_reward'){
            $SkidkaText = "Скидка за победы в рейтингах $discount%";
            $ActionID=149;
        }elseif ($discountName == 'discount_crm') {
            $SkidkaText = "Скидка за ведение CRM $discount%";
            $ActionID=156;
        }elseif ($discountName == 'discount_person'){
            $SkidkaText = "Персональная скидка от менеджера $discount%";
            $ActionID=185;
        }

        
        if ($ActionID > 0) {
            $query_insert = "pInsertAccountWithDiscount @inActionID=" . ($ActionID ?? NULL ) . 
                           ", @inTarifID=" . $tarifId . 
                           ", @inCustomerID=" . $_SESSION['CustomerID'] . 
                           ", @inDiscount=" . $discount;

            // $query_insert = "pInsertAccountWithDiscount @inActionID=?, @inTarifID=?, @inCustomerID=?, @inDiscount=?";
        }
    }
    $row_insert = DB::getRow($query_insert);
    // hrtimeDump($query_insert);
    if ($row_insert ) {
        $accountID = $row_insert["AccountID"];
        $accountSumma = $row_insert["AccountSumma"];
        
        // касса
        // для ИП
        $mrh_login = "test";
        $mrh_pass1 = "test";
        // описание заказа 
        $inv_desc = "Счет ".$accountID.": оплата тарифа ".str_replace("+","",$tarif["Tarif"])." для cust_".$_SESSION['CustomerID']; 

        // сумма заказа 
        $out_summ = (int)$accountSumma; 

        // Формирование чека (правильный JSON)
        $receipt_items = [
            "items" => [
                [
                    "name" => "Неискл. права доступ к сайту HRTime " . $tarif["Tarif"],
                    "quantity" => 1,
                    "sum" => $out_summ,
                    "tax" => "none"
                ]
            ]
        ];
        $receipt = json_encode($receipt_items, JSON_UNESCAPED_UNICODE);


        $receipt_before =  "{\"items\":[{\"name\":\"Неискл. права доступ к сайту HRTime "
        .$tarif["Tarif"].
        "'\",\"quantity\":1,\"sum\":\"".$out_summ."\",\"tax\":\"none\"}]}";
        $receipt = urlencode($receipt_before);

        // Формирование подписи (ВАЖНО: без пробелов после двоеточия!)
        $crc = md5($mrh_login . ":" . $out_summ . ":" . $accountID . ":" . $receipt . ":" . $mrh_pass1);
        $signature = md5("$mrh_login:(int)$accountSumma:$accountID:$receipt:$mrh_pass1");

        // Формирование URL (правильный порядок параметров)
        $merchUrl = "https://auth.robokassa.ru/Merchant/Index.aspx?" . http_build_query([
            'MrchLogin' => $mrh_login,
            'OutSum' => $out_summ,
            'InvId' => $accountID,
            'Receipt' => $receipt,
            'SignatureValue' => $crc
        ]);
        // hrtimeDump($out_summ, $merchUrl ); 
        echo json_encode([
            'success' => true,
            'order_id' => $accountID,
            'price' => $accountSumma,
            'message' => 'Заказ успешно создан',
            'tarif' => $tarif["Tarif"],
            'merchUrl' => $merchUrl,
            // 'signature' => $signature
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Ошибка создания заказа']);
    }
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Ошибка: ' . $e->getMessage()]);
}
?>