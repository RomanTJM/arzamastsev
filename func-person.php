<?php
/**
 * Файл-заглушка для тестового задания
 * Содержит пустые функции-эмуляции для работы без БД
 * 
 * Инструкция:
 * 1. Подключите этот файл в начале index.php:
 *    require_once 'func-person.php';
 * 2. Все функции будут работать без ошибок, возвращая заглушки
 */

// ============================================================
// 1. ФУНКЦИИ РАБОТЫ С БАЗОЙ ДАННЫХ (эмуляция)
// ============================================================

/**
 * Эмуляция sqlsrv_connect
 */
function sqlsrv_connect($serverName, $connectionOptions) {
    // Возвращаем ресурс-заглушку
    return true;
}

/**
 * Эмуляция sqlsrv_query
 */
function sqlsrv_query($conn, $sql, $params = []) {
    // Возвращаем ресурс-заглушку
    return true;
}

/**
 * Эмуляция sqlsrv_fetch_array
 */
function sqlsrv_fetch_array($stmt, $fetchType = null) {
    static $counter = 0;
    $counter++;
    
    // На 1-й итерации возвращаем тестовые данные
    if ($counter <= 5) {
        return [
            'TarifActionID' => 1,
            'TarifRate' => 1.0,
            'DaysFromRegistry' => 10,
            'AccountID' => 1001,
            'NovichokTarifActionID' => 2,
            'Skidka' => 10,
            'Procent' => 5,
            'CountGoodComments' => 3,
            'PassByScladForDiscount' => 2
        ];
    }
    
    // На 6-й итерации возвращаем false (как оригинальная функция)
    if ($counter == 6) {
        return false;
    }
    
    return false;
}

/**
 * Эмуляция sqlsrv_close
 */
function sqlsrv_close($conn) {
    return true;
}

/**
 * Эмуляция sqlsrv_errors
 */
function sqlsrv_errors() {
    return [];
}

/**
 * Эмуляция sqlsrv_num_rows
 */
function sqlsrv_num_rows($stmt) {
    return 5;
}

/**
 * Эмуляция sqlsrv_fetch
 */
function sqlsrv_fetch($stmt) {
    static $fetchCounter = 0;
    $fetchCounter++;
    return $fetchCounter <= 3;
}

/**
 * Эмуляция sqlsrv_fetch_object
 */
function sqlsrv_fetch_object($stmt) {
    static $objCounter = 0;
    $objCounter++;
    if ($objCounter <= 3) {
        $obj = new stdClass();
        $obj->TarifActionID = 1;
        $obj->TarifRate = 1.0;
        $obj->DaysFromRegistry = 10;
        return $obj;
    }
    return false;
}

/**
 * Эмуляция sqlsrv_free_stmt
 */
function sqlsrv_free_stmt($stmt) {
    return true;
}

/**
 * Эмуляция sqlsrv_prepare
 */
function sqlsrv_prepare($conn, $sql, $params) {
    return true;
}

/**
 * Эмуляция sqlsrv_execute
 */
function sqlsrv_execute($stmt) {
    return true;
}

// ============================================================
// 2. КЛАСС DB (эмуляция статического класса)
// ============================================================

class DB {
    /**
     * Эмуляция DB::getValue
     */
    public static function getValue($sql, $params = []) {
        // Анализируем SQL для разных запросов
        if (strpos($sql, 'SELECT COUNT(*)') !== false) {
            return 0; // Нет тестовых аккаунтов
        }
        if (strpos($sql, 'SELECT TOP 1 CustomerDiscountID') !== false) {
            return null; // Нет скидки от менеджера
        }
        if (strpos($sql, 'SELECT Customer_ID FROM Customers') !== false) {
            return 'TEST-CUSTOMER-ID-12345';
        }
        return null;
    }
    
    /**
     * Эмуляция DB::getRow
     */
    public static function getRow($sql, $params = []) {
        // Проверяем тип запроса
        if (strpos($sql, 'pCheckTarifActionByCustomer_ID') !== false) {
            return [
                'TarifActionID' => 42,
                'TarifAction' => 'Тестовая акция'
            ];
        }
        if (strpos($sql, 'pCheckCustomerDiscount') !== false) {
            return [
                'Skidka' => 15
            ];
        }
        if (strpos($sql, 'Select top 1 * from TarifActions') !== false) {
            return [
                'TarifActionID' => 100,
                'TarifAction' => 'Глобальная акция'
            ];
        }
        if (strpos($sql, 'pCheckInfoForPagePRO') !== false) {
            return [
                'TarifRate' => 1.0,
                'DaysFromRegistry' => 10,
                'AccountID' => 1001,
                'NovichokTarifActionID' => 2
            ];
        }
        if (strpos($sql, 'pInsertAccount') !== false) {
            global $result_tarifs;
            preg_match('/@inTarifID=(\d+)/', $sql, $mTarif);
            preg_match('/@inDiscount=([\d.]+)/', $sql, $mDiscount);
            $tarifID = $mTarif[1] ?? null;
            $discount = isset($mDiscount[1]) ? (float)$mDiscount[1] : 0;
            $price = 0;
            foreach ($result_tarifs as $tarif) {
                if (isset($tarif['TarifID']) && $tarif['TarifID'] == $tarifID) {
                    $price = (float)$tarif['Price'];
                    break;
                }
            }
            if ($discount > 0) {
                $price = round($price * (1 - $discount / 100));
            }
            return [
                'AccountID' => random_int(100000, 999999),
                'AccountSumma' => $price,
            ];
        }
        return null;
    }
    
    /**
     * Эмуляция DB::getAll
     */
    public static function getAll($sql, $params = []) {
        // Эмулируем выборку тарифов
        $tarifs = [];
        
        // Группа 1 (30 контактов)
        $tarifIDs = [30, 46, 50, 31, 39, 32];
        foreach ($tarifIDs as $id) {
            $tarifs[] = [
                'TarifID' => $id,
                'TarifGroupID' => 1,
                'Price' => $id == 30 ? 990 : 1490,
                'Skidka' => 0,
                'TarifAction' => null,
                'Tarif' => 'Тариф ' . $id,
                'Slogan' => 'Тестовый слоган',
                'TheBest' => $id == 32 ? 1 : 0
            ];
        }
        
        // Группа 2 (120 контактов)
        $tarifIDs2 = [33, 47, 51, 34, 40, 35];
        foreach ($tarifIDs2 as $id) {
            $tarifs[] = [
                'TarifID' => $id,
                'TarifGroupID' => 2,
                'Price' => $id == 33 ? 2990 : 3490,
                'Skidka' => 0,
                'TarifAction' => null,
                'Tarif' => 'Тариф ' . $id,
                'Slogan' => 'Тестовый слоган',
                'TheBest' => $id == 35 ? 1 : 0
            ];
        }
        
        // Группа 3 (300 контактов)
        $tarifIDs3 = [42, 48, 52, 43, 44, 45];
        foreach ($tarifIDs3 as $id) {
            $tarifs[] = [
                'TarifID' => $id,
                'TarifGroupID' => 3,
                'Price' => $id == 42 ? 4990 : 5990,
                'Skidka' => 0,
                'TarifAction' => null,
                'Tarif' => 'Тариф ' . $id,
                'Slogan' => 'Тестовый слоган',
                'TheBest' => $id == 45 ? 1 : 0
            ];
        }
        
        return $tarifs;
    }
}

// ============================================================
// 3. ФУНКЦИИ ОТОБРАЖЕНИЯ
// ============================================================



/**
 * Функция отображения цены (адаптирована для тестов)
 */
function showPrice($price, $skidka = 0) {
    global $curTarifRate;
     if (!empty($curTarifRate)) $price=round($curTarifRate*$price,-1);
    if ($skidka > 0) {
        $discounted = round($price * (1 - $skidka / 100));
        echo '<span class="new_price">' . number_format($discounted, 0, '', ' ') . ' ₽</span>';
        echo '<span class="old_price">' . number_format($price, 0, '', ' ') . ' ₽</span> ';
    } else {
        echo number_format($price, 0, '', ' ') . ' ₽';
    }
}

/**
 * Считает цену (с учетом персонального коэффициента) и цену со скидкой,
 * не выводя HTML - для data-price/data-oldprice атрибутов у радио-кнопок тарифов
 */
function calcTarifPrices($price, $skidka = 0) {
    global $curTarifRate;
    if (!empty($curTarifRate)) $price = round($curTarifRate * $price, -1);
    $discounted = $skidka > 0 ? round($price * (1 - $skidka / 100)) : $price;
    return [$price, $discounted];
}

/**
 * Один пункт "допов" в промо-карточке тарифа (радио + цена в столбик)
 */
function RenderPromoTariffOption($tarifId, $label, $Tarifs, $radioGroup, $checked = false) {
    $skidka = !empty($Tarifs[$tarifId]["Skidka"]) ? $Tarifs[$tarifId]["Skidka"] : 0;
    list($op, $dp) = calcTarifPrices($Tarifs[$tarifId]["Price"] ?? 0, $skidka);
    ?>
    <div class="form-check hr-rates__option-row">
        <input class="form-check-input tariff-radio" type="radio" name="tarif-<?= $radioGroup ?>"
               id="promoRadios<?= $tarifId ?>" value="<?= $tarifId ?>"
               data-tarif-id="<?= $tarifId ?>" data-price="<?= $dp ?>" data-oldprice="<?= $op ?>"
               data-discount="<?= $skidka ?>" <?= $checked ? 'checked' : '' ?>>
        <label class="form-check-label hr-rates__form-label" for="promoRadios<?= $tarifId ?>"><?= $label ?></label>
        <p class="p-0 hr-rates__price hr-rates__price--stacked" data-tarif-id="<?= $tarifId ?>">
            <?php ShowPrice($Tarifs[$tarifId]["Price"] ?? 0, $skidka); ?>
        </p>
    </div>
    <?php
}


// ============================================================
// 4. УТИЛИТЫ
// ============================================================

/**
 * Эмуляция hrtimeDump (отладочная функция)
 */
function hrtimeDump($var, $params = null) {
    // Просто игнорируем или выводим в консоль для отладки
    if (defined('DEBUG_MODE') && DEBUG_MODE === true) {
        echo '<pre>';
        var_dump($var);
        if ($params !== null) {
            var_dump($params);
        }
        echo '</pre>';
    }
}

/**
 * Проверка существования константы ROOT_PATH
 */
if (!defined('ROOT_PATH')) {
    define('ROOT_PATH', __DIR__);
}

// ============================================================
// 5. ИНИЦИАЛИЗАЦИЯ СЕССИИ (если не запущена)
// ============================================================

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Устанавливаем тестовые данные сессии, если их нет
// (?guest=1 — проверка страницы для неавторизованного пользователя, см. auth.php)
if (!isset($_SESSION['CustomerID']) && empty($_GET['guest'])) {
    $_SESSION['CustomerID'] = 6815;
    $_SESSION['CustomerName'] = 'Тестовый Пользователь';
    $_SESSION['CustomerStatusID'] = 2;
    $_SESSION['Customer_ID'] = 'E1828410-7C33-47B9-81D2-5AE375A5330F';
    $_SESSION['PRO'] = 1;
    $_SESSION['TarifID'] = 32;
    $_SESSION['CustomerEmail'] = 'test@example.com';
    $_SESSION['CustomerPhone'] = '+7 (999) 123-45-67';
}

// ============================================================
// 6. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ (для совместимости)
// ============================================================

$conn = true; // Ресурс подключения
$curTarifActionID = null;
$Discount = null;
$CustomerDiscount = null;
$DiscountTypeID = null;
$curTarifRate = 1.0;

// ============================================================
// 7. ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ РАБОТЫ С БД (если нужны)
// ============================================================

/**
 * Эмуляция выборки деталей тарифов
 */
function pSelectTarifDetails($conn, $sql) {
    // Возвращаем ресурс с тестовыми данными
    return true;
}

/**
 * Эмуляция выборки свойств тарифов
 */
function pSelectTarifProperties($conn, $sql) {
    static $propCounter = 0;
    $properties = [
        ['TarifPropertyID' => 1, 'TarifProperty' => 'Количество откликов'],
        ['TarifPropertyID' => 2, 'TarifProperty' => 'Количество контактов'],
        ['TarifPropertyID' => 3, 'TarifProperty' => 'VIP-профиль'],
        ['TarifPropertyID' => 4, 'TarifProperty' => 'Поддержка 24/7']
    ];
    
    if ($propCounter < count($properties)) {
        $result = $properties[$propCounter];
        $propCounter++;
        return $result;
    }
    
    return false;
}

// ============================================================
// 8. АВТОМАТИЧЕСКАЯ ЭМУЛЯЦИЯ ДАННЫХ ДЛЯ ТАРИФОВ
// ============================================================

// Глобальные переменные для тестов
$Tarifs = [];
$Details = [];

// Создаем тестовые тарифы
$testTarifs = [
    30 => ['TarifID' => 30, 'TarifGroupID' => 1, 'Price' => 990, 'Skidka' => 0],
    46 => ['TarifID' => 46, 'TarifGroupID' => 1, 'Price' => 1490, 'Skidka' => 0],
    50 => ['TarifID' => 50, 'TarifGroupID' => 1, 'Price' => 1490, 'Skidka' => 0],
    31 => ['TarifID' => 31, 'TarifGroupID' => 1, 'Price' => 1490, 'Skidka' => 0],
    39 => ['TarifID' => 39, 'TarifGroupID' => 1, 'Price' => 1490, 'Skidka' => 0],
    32 => ['TarifID' => 32, 'TarifGroupID' => 1, 'Price' => 1490, 'Skidka' => 0],
    
    33 => ['TarifID' => 33, 'TarifGroupID' => 2, 'Price' => 2990, 'Skidka' => 0],
    47 => ['TarifID' => 47, 'TarifGroupID' => 2, 'Price' => 3490, 'Skidka' => 0],
    51 => ['TarifID' => 51, 'TarifGroupID' => 2, 'Price' => 3490, 'Skidka' => 0],
    34 => ['TarifID' => 34, 'TarifGroupID' => 2, 'Price' => 3490, 'Skidka' => 0],
    40 => ['TarifID' => 40, 'TarifGroupID' => 2, 'Price' => 3490, 'Skidka' => 0],
    35 => ['TarifID' => 35, 'TarifGroupID' => 2, 'Price' => 3490, 'Skidka' => 0],
    
    42 => ['TarifID' => 42, 'TarifGroupID' => 3, 'Price' => 4990, 'Skidka' => 0],
    48 => ['TarifID' => 48, 'TarifGroupID' => 3, 'Price' => 5990, 'Skidka' => 0],
    52 => ['TarifID' => 52, 'TarifGroupID' => 3, 'Price' => 5990, 'Skidka' => 0],
    43 => ['TarifID' => 43, 'TarifGroupID' => 3, 'Price' => 5990, 'Skidka' => 0],
    44 => ['TarifID' => 44, 'TarifGroupID' => 3, 'Price' => 5990, 'Skidka' => 0],
    45 => ['TarifID' => 45, 'TarifGroupID' => 3, 'Price' => 5990, 'Skidka' => 0]
];

foreach ($testTarifs as $id => $data) {
    $Tarifs[$id] = $data;
}

// ============================================================
// 9. ОБРАБОТКА AJAX-ЗАПРОСОВ ДЛЯ СОЗДАНИЯ ЗАКАЗА
// ============================================================

// Если это AJAX-запрос на создание заказа
if (isset($_POST['tarif_id']) && isset($_POST['price'])) {
    $response = [
        'success' => true,
        'order_id' => rand(10000, 99999),
        'tarif' => 'Тариф «30 контактов»',
        'merchUrl' => 'https://example.com/pay/order_' . rand(1000, 9999)
    ];
    header('Content-Type: application/json');
    echo json_encode($response);
    exit;
}

$result_tarifs = [
    0 => [
        "TarifID" => "17",
        "Tarif" => "Обычный аккаунт",
        "CountMonth" => null,
        "Price" => null,
        "Sorting" => null,
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "1",
        "IsActive" => "0",
        "TheBest" => "0",
        "CountViewContacts" => null,
        "CountActions" => null,
        "CountClaims" => null,
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    1 => [
        "TarifID" => "49",
        "Tarif" => "Услуга по сбору внешних отзывов и добавление в профиль",
        "CountMonth" => null,
        "Price" => "10000.0",
        "Sorting" => null,
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "0",
        "TheBest" => "0",
        "CountViewContacts" => null,
        "CountActions" => null,
        "CountClaims" => null,
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    2 => [
        "TarifID" => "30",
        "Tarif" => "30 контактов. Трудоустройство",
        "CountMonth" => "30",
        "Price" => "6990.0",
        "Sorting" => "1",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => "14",
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    3 => [
        "TarifID" => "46",
        "Tarif" => "30 контактов. Только кадровое делопроизводство",
        "CountMonth" => "30",
        "Price" => "7990.0",
        "Sorting" => "2",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => "12",
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    4 => [
        "TarifID" => "31",
        "Tarif" => "30 контактов. Трудоустройство + подбор персонала + КДП",
        "CountMonth" => "30",
        "Price" => "11990.0",
        "Sorting" => "3",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    5 => [
        "TarifID" => "50",
        "Tarif" => "30 контактов. Только подбор персонала",
        "CountMonth" => "30",
        "Price" => "10990.0",
        "Sorting" => "3",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => "7",
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    6 => [
        "TarifID" => "39",
        "Tarif" => "30 контактов. Тренинги и консалтинг",
        "CountMonth" => "30",
        "Price" => "11990.0",
        "Sorting" => "4",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    7 => [
        "TarifID" => "32",
        "Tarif" => "30 контактов. Все профразделы",
        "CountMonth" => "30",
        "Price" => "13990.0",
        "Sorting" => "5",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "100",
        "ProfSections" => null,
        "TarifGroupID" => "1",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    8 => [
        "TarifID" => "33",
        "Tarif" => "120 контактов. Трудоустройство",
        "CountMonth" => "92",
        "Price" => "17990.0",
        "Sorting" => "6",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => "14",
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    9 => [
        "TarifID" => "47",
        "Tarif" => "120 контактов. Только кадровое делопроизводство",
        "CountMonth" => "92",
        "Price" => "20990.0",
        "Sorting" => "7",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => "12",
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    10 => [
        "TarifID" => "34",
        "Tarif" => "120 контактов. Трудоустройство + подбор персонала + КДП",
        "CountMonth" => "92",
        "Price" => "32990.0",
        "Sorting" => "8",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    11 => [
        "TarifID" => "51",
        "Tarif" => "120 контактов. Только подбор персонала",
        "CountMonth" => "92",
        "Price" => "29990.0",
        "Sorting" => "8",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => "7",
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    12 => [
        "TarifID" => "40",
        "Tarif" => "120 контактов. Тренинги и консалтинг",
        "CountMonth" => "92",
        "Price" => "32990.0",
        "Sorting" => "9",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    13 => [
        "TarifID" => "35",
        "Tarif" => "120 контактов. Все профразделы",
        "CountMonth" => "92",
        "Price" => "37990.0",
        "Sorting" => "10",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "60",
        "CountActions" => "60",
        "CountClaims" => null,
        "CountReplys" => "400",
        "ProfSections" => null,
        "TarifGroupID" => "2",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    14 => [
        "TarifID" => "42",
        "Tarif" => "300 контактов. Трудоустройство",
        "CountMonth" => "183",
        "Price" => "30990.0",
        "Sorting" => "11",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => "14",
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    15 => [
        "TarifID" => "48",
        "Tarif" => "300 контактов. Только кадровое делопроизводство",
        "CountMonth" => "183",
        "Price" => "37990.0",
        "Sorting" => "12",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => "12",
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    16 => [
        "TarifID" => "43",
        "Tarif" => "300 контактов. Трудоустройство + подбор персонала + КДП",
        "CountMonth" => "183",
        "Price" => "61990.0",
        "Sorting" => "13",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    17 => [
        "TarifID" => "52",
        "Tarif" => "300 контактов. Только подбор персонала",
        "CountMonth" => "183",
        "Price" => "55990.0",
        "Sorting" => "13",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => "7",
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    18 => [
        "TarifID" => "44",
        "Tarif" => "300 контактов. Тренинги и консалтинг",
        "CountMonth" => "183",
        "Price" => "61990.0",
        "Sorting" => "14",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    19 => [
        "TarifID" => "45",
        "Tarif" => "300 контактов. Все профразделы",
        "CountMonth" => "183",
        "Price" => "71990.0",
        "Sorting" => "15",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "150",
        "CountActions" => "150",
        "CountClaims" => null,
        "CountReplys" => "750",
        "ProfSections" => null,
        "TarifGroupID" => "4",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    20 => [
        "TarifID" => "23",
        "Tarif" => "На 2 недели",
        "CountMonth" => "14",
        "Price" => "17900.0",
        "Sorting" => "20",
        "UserComment" => null,
        "Slogan" => "Экономичный для новичков",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "20",
        "CountActions" => "20",
        "CountClaims" => null,
        "CountReplys" => "50",
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    21 => [
        "TarifID" => "71",
        "Tarif" => "На 2 недели (по акции)",
        "CountMonth" => "14",
        "Price" => null,
        "Sorting" => "20",
        "UserComment" => null,
        "Slogan" => "Подарок за участие в акциях",
        "CustomerStatusID" => "2",
        "IsActive" => "0",
        "TheBest" => "0",
        "CountViewContacts" => "20",
        "CountActions" => "20",
        "CountClaims" => null,
        "CountReplys" => "50",
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    22 => [
        "TarifID" => "36",
        "Tarif" => "400 контактов. Трудоустройство",
        "CountMonth" => "365",
        "Price" => "19990.0",
        "Sorting" => "40",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "200",
        "CountActions" => "200",
        "CountClaims" => null,
        "CountReplys" => "1500",
        "ProfSections" => "14",
        "TarifGroupID" => "3",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    23 => [
        "TarifID" => "37",
        "Tarif" => "400 контактов. Трудоустройство + подбор персонала + КДП",
        "CountMonth" => "365",
        "Price" => "24990.0",
        "Sorting" => "41",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "200",
        "CountActions" => "200",
        "CountClaims" => null,
        "CountReplys" => "1500",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => "3",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    24 => [
        "TarifID" => "41",
        "Tarif" => "400 контактов. Тренинги и консалтинг",
        "CountMonth" => "365",
        "Price" => "34990.0",
        "Sorting" => "43",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "200",
        "CountActions" => "200",
        "CountClaims" => null,
        "CountReplys" => "1500",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => "3",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    25 => [
        "TarifID" => "38",
        "Tarif" => "400 контактов. Все профразделы",
        "CountMonth" => "365",
        "Price" => "39990.0",
        "Sorting" => "44",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "200",
        "CountActions" => "200",
        "CountClaims" => null,
        "CountReplys" => "1500",
        "ProfSections" => null,
        "TarifGroupID" => "3",
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    26 => [
        "TarifID" => "12",
        "Tarif" => "Обычный аккаунт",
        "CountMonth" => null,
        "Price" => null,
        "Sorting" => "50",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => null,
        "CountActions" => null,
        "CountClaims" => null,
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    27 => [
        "TarifID" => "24",
        "Tarif" => "Пакет «5 заказов»",
        "CountMonth" => "90",
        "Price" => "29900.0",
        "Sorting" => "220",
        "UserComment" => null,
        "Slogan" => "5 приглашений на проекты или прямых обращений от клиента + 100%-ая замена*",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "5",
        "CountClaims" => "5",
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    28 => [
        "TarifID" => "25",
        "Tarif" => "Пакет «10 заказов»",
        "CountMonth" => "180",
        "Price" => "55900.0",
        "Sorting" => "230",
        "UserComment" => null,
        "Slogan" => "10 приглашений на проекты или прямых обращений от клиента  + 100%-ая замена*",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "25",
        "CountActions" => "10",
        "CountClaims" => "10",
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    29 => [
        "TarifID" => "26",
        "Tarif" => "Пакет «20 заказов»",
        "CountMonth" => "180",
        "Price" => "99900.0",
        "Sorting" => "240",
        "UserComment" => null,
        "Slogan" => "20 приглашений на проекты или прямых обращений от клиента + 100%-ая замена*",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "1",
        "CountViewContacts" => "75",
        "CountActions" => "20",
        "CountClaims" => "20",
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    30 => [
        "TarifID" => "27",
        "Tarif" => "Пакет «40 заказов»",
        "CountMonth" => "365",
        "Price" => "159900.0",
        "Sorting" => "250",
        "UserComment" => null,
        "Slogan" => "40 приглашений на проекты или прямых обращений от клиента + 100%-ая замена*",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "100",
        "CountActions" => "40",
        "CountClaims" => "40",
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    31 => [
        "TarifID" => "28",
        "Tarif" => "Пакет «80 заказов»",
        "CountMonth" => "365",
        "Price" => "259900.0",
        "Sorting" => "260",
        "UserComment" => null,
        "Slogan" => "80 приглашений на проекты или прямых обращений от клиента + 100%-ая замена*",
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "300",
        "CountActions" => "80",
        "CountClaims" => "80",
        "CountReplys" => null,
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "0",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    32 => [
        "TarifID" => "53",
        "Tarif" => "10 контактов. Карьерное консультирование",
        "CountMonth" => "7",
        "Price" => "990.0",
        "Sorting" => "261",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => "20",
        "ProfSections" => "14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    33 => [
        "TarifID" => "54",
        "Tarif" => "10 контактов. КДП",
        "CountMonth" => "7",
        "Price" => "1090.0",
        "Sorting" => "262",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => "20",
        "ProfSections" => "12",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    34 => [
        "TarifID" => "55",
        "Tarif" => "10 контактов. Только подбор персонала",
        "CountMonth" => "7",
        "Price" => "1190.0",
        "Sorting" => "263",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => "20",
        "ProfSections" => "7",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    35 => [
        "TarifID" => "56",
        "Tarif" => "10 контактов. Карьерное консультирование + подбор персонала + КДП",
        "CountMonth" => "7",
        "Price" => "1290.0",
        "Sorting" => "264",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => null,
        "ProfSections" => "7,12,14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    36 => [
        "TarifID" => "57",
        "Tarif" => "10 контактов. Тренинги + консалтинг",
        "CountMonth" => "10",
        "Price" => "1390.0",
        "Sorting" => "265",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => "20",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    37 => [
        "TarifID" => "58",
        "Tarif" => "10 контактов. Все разделы",
        "CountMonth" => "7",
        "Price" => "1490.0",
        "Sorting" => "266",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "5",
        "CountActions" => "5",
        "CountClaims" => null,
        "CountReplys" => "20",
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    38 => [
        "TarifID" => "59",
        "Tarif" => "20 контактов. Карьерное консультирование",
        "CountMonth" => "7",
        "Price" => "1990.0",
        "Sorting" => "267",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => "14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    39 => [
        "TarifID" => "60",
        "Tarif" => "20 контактов. Только КДП",
        "CountMonth" => "7",
        "Price" => "2099.0",
        "Sorting" => "268",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => "12",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    40 => [
        "TarifID" => "61",
        "Tarif" => "20 контактов. Только подбор персонала",
        "CountMonth" => "7",
        "Price" => "2190.0",
        "Sorting" => "269",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => "7",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    41 => [
        "TarifID" => "62",
        "Tarif" => "20 контактов. Карьерное консультирование + подбор + КДП",
        "CountMonth" => "7",
        "Price" => "2290.0",
        "Sorting" => "270",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    42 => [
        "TarifID" => "63",
        "Tarif" => "20 контактов. Тренинги и консалтинг",
        "CountMonth" => "7",
        "Price" => "2390.0",
        "Sorting" => "271",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    43 => [
        "TarifID" => "64",
        "Tarif" => "20 контактов. Все разделы",
        "CountMonth" => "7",
        "Price" => "2490.0",
        "Sorting" => "272",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "10",
        "CountActions" => "10",
        "CountClaims" => null,
        "CountReplys" => "40",
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    44 => [
        "TarifID" => "65",
        "Tarif" => "30 контактов. Карьерное консультирование",
        "CountMonth" => "7",
        "Price" => "2990.0",
        "Sorting" => "273",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => "14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    45 => [
        "TarifID" => "66",
        "Tarif" => "30 контактов. Только КДП",
        "CountMonth" => "7",
        "Price" => "3090.0",
        "Sorting" => "274",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => "12",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    46 => [
        "TarifID" => "67",
        "Tarif" => "30 контактов. Только подбор",
        "CountMonth" => "7",
        "Price" => "3190.0",
        "Sorting" => "275",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => "7",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    47 => [
        "TarifID" => "68",
        "Tarif" => "30 контактов. Карьерное консультирование + подбор + КДП",
        "CountMonth" => "7",
        "Price" => "3290.0",
        "Sorting" => "276",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => "7,12,14",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    48 => [
        "TarifID" => "69",
        "Tarif" => "30 контактов. Только тренинги и консалтинг",
        "CountMonth" => "7",
        "Price" => "3390.0",
        "Sorting" => "277",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => "8,9,10,11,15",
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ],
    49 => [
        "TarifID" => "70",
        "Tarif" => "30 контактов. Все разделы",
        "CountMonth" => "7",
        "Price" => "3490.0",
        "Sorting" => "278",
        "UserComment" => null,
        "Slogan" => null,
        "CustomerStatusID" => "2",
        "IsActive" => "1",
        "TheBest" => "0",
        "CountViewContacts" => "15",
        "CountActions" => "15",
        "CountClaims" => null,
        "CountReplys" => "60",
        "ProfSections" => null,
        "TarifGroupID" => null,
        "Promo" => "1",
        "TarifAction" => null,
        "Skidka" => null,
        "TarifActionID" => "185"
    ]
];

// Скидка по акции "Базовые тарифы / Акция / Персональные" (по макету Figma - скидка ~65%
// на карточки "Спецпредложение для новичков", применяется по кнопке "Акция")
const ACTION_DISCOUNT_PERCENT = 65;

/**
 * Базовая цена тарифа из $result_tarifs по TarifID
 */
function GetTariffBaseData($tarifId) {
    global $result_tarifs;
    foreach ($result_tarifs as $row) {
        if ((string)$row['TarifID'] === (string)$tarifId) {
            return ['price' => (float)$row['Price'], 'tarif' => $row['Tarif']];
        }
    }
    return null;
}

?>