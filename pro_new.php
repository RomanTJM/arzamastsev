<?php
// 2022-04-19 показываем страницу только авторизованным пользователям
// 2022-08-18 заказчикам показываем без авторизации
//    if (!isset($_SESSION['CustomerStatusID']) and empty($_GET["status"])) {
    if (!isset($_SESSION['CustomerStatusID']) and (empty($_GET["status"]) || @$_GET["status"] == 2)  ) {
        echo '<h1 class="center">Тарифы</h1>';
         echo "<div class=\"after_post mt-5\">Для получения информации по тарифам и персональным скидкам, пожалуйста, <a href=\"#\" data-toggle=\"modal\" data-target=\"#modal_window\" name=\"modal\" data-param=\"enter\" data-zagolovok=\"Вход\">авторизуйтесь</a> !</div>";
         include ("bottom.php");
        exit();
    } 
?>

<div class="container mt-5">
<?php
if (!empty($_SESSION['CustomerStatusID'])){
    $curCustomerStatusID=$_SESSION['CustomerStatusID'];
    /*
    echo "<div class=\"row flex-wrap justify-content-center no-gutters\">\n";
        echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
          echo "<a href=\"#bezlimit\" class=\"whom\">Тарифы для профи<br><span class=\"s18\">оплата за время доступа</span></a>\n";
        echo "</div>\n";
        echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
          echo "<div class=\"whom_active s18 border-bottom\">Тарифы для новичков<br /><span class=\"s18\">оплата за заказы</span></div>\n";
          echo "<div class=\"arrow_down_big\"></div>\n";          
        echo "</div>\n";
    echo "</div>\n"; 
    */
} else {
    if (!empty($_GET["status"])){
        $curCustomerStatusID= intval($_GET["status"]);
    } else {
        $curCustomerStatusID=2; 
    } 
    if ($curCustomerStatusID==2){
        echo "<div class=\"row flex-wrap justify-content-center no-gutters\">\n";
            echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
              echo "<a href=\"pro.php?status=1\" class=\"whom\">Для заказчиков</a>\n";
            echo "</div>\n";
            echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
              echo "<div class=\"whom_active border-bottom\">Для исполнителей</div>\n";
              echo "<div class=\"arrow_down_big\"></div>\n";
            echo "</div>\n";
        echo "</div>\n";     
        

    } else {
        echo "<div class=\"row flex-wrap justify-content-center no-gutters\">\n";
            echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
              echo "<div class=\"whom_active border-bottom\">Для заказчиков</div>\n";
              echo "<div class=\"arrow_down_big\"></div>\n";
            echo "</div>\n";
            // echo "<div class=\"col-12 col-md-4 col-lg-3\">\n";
            //   echo "<a href=\"pro.php\" class=\"whom\">Для исполнителей</a>\n";              
            // echo "</div>\n";
        echo "</div>\n";    
    }   
}    

//для персональных скидок
if (!empty($_GET["id"]) and empty($_SESSION["CustomerID"])){
    
 echo "<div class=\"after_post mt-5\">Для получения персональной скидки, пожалуйста, <a href=\"#\" data-toggle=\"modal\" data-target=\"#modal_window\" name=\"modal\" data-param=\"enter\" data-zagolovok=\"Вход\">авторизуйтесь</a> !</div>";
    }
    

     
        


// var_dump($curTarifActionID);


if ($curCustomerStatusID==2){
    
    if (!empty($_SESSION["CustomerID"]) ) {
        
        $discount_name = '';
     // aa@2023-06-10 проверяем скидки без параметра
    // если есть персональная скидка - выводим ее.
        $sql_check="pCheckTarifActionByCustomer_ID @inCustomerID=".intval($_SESSION["CustomerID"]);
//        echo $sql_check;
        $result_check=sqlsrv_query($conn,$sql_check);
//        var_dump(intval($_SESSION["CustomerID"]));
//        if ($row_check=sqlsrv_fetch_array($result_check)){
        if ($row_check=DB::getRow($sql_check)){
//            var_dump(__LINE__, $row_check);
            $curTarifActionID=$row_check["TarifActionID"];
            $discount_name = 'person';
//            setcookie('tarif_discount', date('Y-m-d'));
            // 27-06-2023 фиксируем просмотр страницы тарифов СО СКИДКОЙ (неважно как сюда попал)            
                $sql_click="Insert into Clicks (CustomerID, TarifActionID) values (".intval($_SESSION["CustomerID"]).",".$curTarifActionID.")";
                sqlsrv_query($conn,$sql_click);
        }      



    //22.02.2021 - проверяем персональный коэффициент 
    // 05.04.2023 - и скидку Новичку в течение 45 дней
    $sql="pCheckInfoForPagePRO @inCustomerID=".intval($_SESSION["CustomerID"]);
//    echo $sql;
    $result=sqlsrv_query($conn,$sql);
    if ($row=sqlsrv_fetch_array($result)) { 
        $curTarifRate =$row["TarifRate"];
        $DaysFromRegistry =$row["DaysFromRegistry"];
        $AccountIDvPodarok =$row["AccountID"];
        $NovichokTarifActionID =$row["NovichokTarifActionID"];
        if (!empty($NovichokTarifActionID)) $curTarifActionID=$NovichokTarifActionID;

        
        // 04.09.2023 - если новичок, у которого не было подарочного ПРО, то закрываем доступ
        if ($DaysFromRegistry<30 and empty($AccountIDvPodarok) && !isset($_SESSION["DontApprovePhone"]) && !isset($_SESSION["DublicateByPhone"]) && !isset($_COOKIE["previd"]) ) {
             echo "<div class=\"after_post lead mt-5\">Для вас  - PRO в подарок при добавлении первой услуги!<br /><a href=\"/add_service.php\">Добавьте услугу</a> и получите подарок!</div>";
            }  
        }
    }
    ?>
    <div class="center mt-3 mb-2 tarif-main-title">Попробуйте PRO-аккаунт</div>
    <div class="center mb-3 tarif-main-text" >Для профессиональной работы с сервисом и заработка.<br />Выбирайте тариф и тематику заказов.</div>
    <?php 
        // скидка за рейтинги      
        if (!empty($_GET["discount_rewards"])) { 
            
        $sql_check2="pCheckCustomerDiscount @inDiscountTypeID=1,@inCustomerID=".intval($_SESSION["CustomerID"]);
         $result_check2=sqlsrv_query($conn,$sql_check2);
        if ($row_check2=sqlsrv_fetch_array($result_check2)){
            $CustomerDiscount=$row_check2["Skidka"]; 
            if (!empty($CustomerDiscount)) {   

                echo "<div class=\"alert alert-success text-center my-4\" role=\"alert\">Скидка за победы в рейтингах $CustomerDiscount%!</div>";
                $discount_name = 'discount_reward';
                // <input type=\"hidden\" name=\"discount_reward\" value=\"$CustomerDiscount\">";
                } else {
          echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";  
            }
            }
        }
    // скидка за CRM      
        if (!empty($_GET["discount_crm"])) { 
            $DiscountTypeID = 3;
            // На случай старых скидок за CRM
            if (isset($_GET["old"]))  $DiscountTypeID = 2;
        $sql_check2="pCheckCustomerDiscount @inDiscountTypeID=$DiscountTypeID, @inCustomerID=".intval($_SESSION["CustomerID"]);
         $result_check2=sqlsrv_query($conn,$sql_check2);
        if ($row_check2=sqlsrv_fetch_array($result_check2)){
            $CustomerDiscount=$row_check2["Skidka"]; 
            if (!empty($CustomerDiscount)) {   
                echo "<div class=\"alert alert-success text-center my-4\" role=\"alert\">Скидка за ведение CRM!</div>";
                $discount_name = 'discount_crm';
                // <input type=\"hidden\" name=\"discount_crm\" value=\"$CustomerDiscount\">";
                } else {
          echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";  
            }
            }
        }
    // для скидок за полезные ответы
    if (!empty($_GET["discount"])){
    
    // проверяем, доступна ли эта скидка
     $sql1="pSelectCommentsForProByExpert_new @inCustomerID=".$_SESSION['CustomerID'];
        $result1=sqlsrv_query($conn,$sql1);
        if ($row1=sqlsrv_fetch_array($result1)){
        $Procent=$row1["Procent"];
        $dSkidka=$row1["Procent"]*$row1["CountGoodComments"];
    
        if ($dSkidka>75) $dSkidka=75;
            if($dSkidka>=intval($_GET["discount"])){
                $Discount=intval($_GET["discount"]);
                echo "<div class=\"alert alert-success text-center my-4\" role=\"alert\">Скидка за полезные ответы $Discount%!</div>";
                $discount_name = 'discount';
                // <input type=\"hidden\" name=\"discount\" value=\"$Discount\">";
                } else {
                echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";    
                }
        
        
        } else {
          echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";  
            }
    } // конец скидок за полезные ответы
    
    // для скидок за складчину
    if (!empty($_GET["discount_sclad"])){
    
    // проверяем, доступна ли эта скидка
     $sql1="pSelectMessageScladDiscount @inCustomerID=".$_SESSION['CustomerID'];
        $result1=sqlsrv_query($conn,$sql1);
        if ($row1=sqlsrv_fetch_array($result1)){
        $Procent=$row1["Procent"];
        $dSkidka=$row1["Procent"]*$row1["PassByScladForDiscount"];
    
        if ($dSkidka>80) $dSkidka=80;
            if($dSkidka>=intval($_GET["discount_sclad"])){
                $Discount=intval($_GET["discount_sclad"]);
                echo "<div class=\"alert alert-success text-center my-4\" role=\"alert\">Скидка за передачу писем в Складчину $Discount%!</div>";
                $discount_name = 'discount_sclad';
                // <input type=\"hidden\" name=\"discount_sclad\" value=\"$Discount\">";
                } else {
                echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";    
                }
        
        
        } else {
          echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";  
            }
    } // конец скидок за складчину
    // aa@20260605 персональная скидка от менеджера
    if (!empty($_GET["person"])){
        //aa@20260718 обнуляем текущую акцию
        $curTarifActionID = NULL;    
    
        $DiscountTypeID = 4;

            
        $sql_check2="pCheckCustomerDiscount @inDiscountTypeID=?, @inCustomerID=?";
        //  $result_check2=sqlsrv_query($conn,$sql_check2);
        if ($row_check2=DB::getRow($sql_check2, [$DiscountTypeID, intval($_SESSION["CustomerID"])])){
            $CustomerDiscount=$row_check2["Skidka"]; 
            if (!empty($CustomerDiscount)) {   
                echo "<div class=\"alert alert-success text-center my-4\" role=\"alert\">Персональная скидка от менеджера</div>";
                $discount_name = 'discount_person';
                // <input type=\"hidden\" name=\"discount_person\" value=\"$CustomerDiscount\">";
                } else {
          echo "<div class=\"alert alert-success text-center my-4\">Вам не доступна указанная скидка!</div>";  
            }
        }
        
    }
// hrtimeDump($_SESSION["Customer_ID"]);
      ShowIspTarifs_new ();
      
      // для рекламы ставим ограничение для персонального коэффициента: не более 1,5
      if (!empty($curTarifRate) and $curTarifRate>1.5) $curTarifRate=1.5;
      ShowReclama_new();
        
}else {
// 2021-05-19 добавлено условие отображение текста для заказчиков по сложным проектам по ссылкам из писем
    if (!empty($_GET["page"]) and $_GET["page"]=="1") {
        echo "<div class=\"center s27 bold mt-3 mb-2\">Оплатить доступ к базе рекрутеров</div>
<div class=\"s18 center margin-bottom20\">Более 5 000 исполнителей сайта работает с массовым подбором.<br />Опубликовать проект и отправить рассылку с вашей вакансией.<br />Рекрутеры свяжутся с вами напрямую по указанным контактам.<br />На все время действия тарифа вам открыты контакты всех исполнителей.</div>";
    } else {
    echo "<h1 class=\"center s27 bold mt-3 mb-2\">Тарифы на PRO-аккаунт</h1>
<div class=\"s18 center margin-bottom20\">Дополнительные функции для активных пользователей.<br />
Удобно, быстро, доступно.</div>";
    }

    ShowTarifs_new (1,0);
}

echo "<p align=\"center\">Остались вопросы? <a href=\"#\" data-toggle=\"modal\" data-target=\"#modal_window\" name=\"modal\" data-param=\"question\" data-zagolovok=\"Задать вопрос\">Напишите нам!</a></p>";
//<br /><br />
//Нажимая кнопку «КУПИТЬ» вы принимаете условия <a href=\"/contents/prilozhenie-1-k-polzovatelskomu-soglasheniiu/\" target=\"_blank\">Приложения №1 к Пользовательскому соглашению</a>
//</p>";

echo "</div>\n";


function ShowIspTarifs_new() {
    global $conn;
    global $curTarifActionID;
    global $Discount;
    global $CustomerDiscount;
    global $DiscountTypeID;
    global $discount_name;
    global $curTarifRate;
    
    $ByActions = 1;
    $curCustomerStatusID = 2;
    
    // Получаем тарифы из БД
    /*
    $sql_tarifs = "pSelectTarifs @inCustomerStatusID=" . $curCustomerStatusID . ",@inByActions=" . $ByActions;
    if (!empty($curTarifActionID)) {
        $sql_tarifs .= ", @inTarifActionID=" . $curTarifActionID;
        }
    */  
    $sql_tarifs = "pSelectTarifs @inCustomerStatusID=?, @inByActions=?, @inTarifActionID=?, @inWhithoutActions=?";
    // $sql_tarifs = "pSelectTarifs @inCustomerStatusID=?, @inByActions=?, @inTarifActionID=?";
    $sql_tarifs_param = [
        $curCustomerStatusID ?? 2,
        $ByActions ?? NULL,
        $curTarifActionID ?? NULL,
        NULL
    ];
    // $result_tarifs = sqlsrv_query($conn, $sql_tarifs);
    $result_tarifs = DB::getAll($sql_tarifs, $sql_tarifs_param);
    
    $counter_tarifs = 0;
    $MaxSkidka = array(0,0,0,0,0);
    $Tarifs = [];
    
    // while ($row_tarifs = sqlsrv_fetch_array($result_tarifs)) {
    foreach ($result_tarifs as $row_tarifs ) {
        $TarifAction = $row_tarifs["TarifAction"] ?? NULL;
        $counter_tarifs++;
        $curSkidka = 0;
        $curTarifID = $row_tarifs["TarifID"];
        $curTarifGroupID = $row_tarifs["TarifGroupID"];
        
        if (!empty($row_tarifs["Skidka"])) {
            $curSkidka = $row_tarifs["Skidka"];
        } elseif (!empty($CustomerDiscount)) {
            $curSkidka = $CustomerDiscount;
        }
        
        if (!empty($Discount) && $curTarifGroupID == 1) {
            $curSkidka = $Discount;
            $row_tarifs["Skidka"] = $Discount;
        }
        if (!empty($curSkidka) && isset($curTarifGroupID) && $curSkidka > $MaxSkidka[$curTarifGroupID]) {
            $MaxSkidka[$curTarifGroupID] = $curSkidka;
        }
        
        // Персональная скидка
        if (!empty($CustomerDiscount)) {
            if ($DiscountTypeID == 4) {
                switch ($row_tarifs["TarifID"]) {
                    case 33:
                    case 34:
                    case 35:
                    case 40:
                    case 47:
                    case 51:
                        $row_tarifs["Skidka"] = $CustomerDiscount;
                        $MaxSkidka[$curTarifGroupID] = 50;
                        break;
                    default:
                        $row_tarifs["Skidka"] = 0;
                        $MaxSkidka[$curTarifGroupID] = 0;
                }
            } else {
                $row_tarifs["Skidka"] = $CustomerDiscount;
            }
        }
        
        foreach($row_tarifs as $key => $record) {
            $Tarifs[$curTarifID][$key] = $record;
        }
    }
    
    // Выводим HTML с тарифами и добавляем data-атрибуты для AJAX
    ?>
    <div class="container container-tarifs">
        <div class="discount-buttons-wr">
            <div class="discount-buttons-title">Доступные скидки и акции</div>
            <div class="discount-buttons">
                <?php  // продумать как проверять наличие акции для всех
                    $global_discount = DB::getRow('Select top 1 * from TarifActions ta  join TarifActionDates tad on ta.TarifActionID = tad.TarifActionID  where CustomerStatusID=2 and IsActive=1  and tad.FinishDate >GETDATE()  and tad.StartDate <GETDATE() AND TarifActionTypeID = 3') ?? NULL;
                    /*TODO: добавить проверку на скидку от менеджера 
                    pCheckCustomerDiscount @inDiscountTypeID=4, @inCustomerID=14598
                    
                    */
                    // $check_action= DB::getValue('select dbo.fCheckTarifActionByCustomerID('.intval($_SESSION["CustomerID"]).',1)') ?? NULL; 
                    $check_action = NULL;
                    $check_action_row = DB::getRow('pCheckTarifActionByCustomer_ID @inCustomerID=?', [intval($_SESSION["CustomerID"])]) ?? NULL; 
                    if (isset($check_action_row["TarifActionID"])) {
                        $check_action = $check_action_row["TarifActionID"];
                    }
                    // персональная скидка от менеджера
                    $dateLimit = date('Y-m-d', strtotime('-5 days'));
                    $person_manager_action = DB::getValue("SELECT TOP 1 CustomerDiscountID FROM CustomerDiscounts where CustomerID = ? AND AddDate > ?", [intval($_SESSION["CustomerID"]), $dateLimit]);
                    //hrtimeDump("SELECT TOP 1 CustomerDiscountID FROM CustomerDiscounts where CustomerID = ? AND AddDate > '2026-08-11'", [intval($_SESSION["CustomerID"])]);
                    //hrtimeDump($person_manager_action);
                    ?>

                    <?php  //hrtimeDump($curTarifActionID, isset($global_discount["TarifActionID"]), $global_discount["TarifActionID"], $check_action); ?>
                    
                    <button class="discount-btn <?= !is_array($global_discount) && !isset($check_action) ? 'active' : '' ?>" data-tarif-action-id="NULL" data-discount-type="default" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>">Базовые тарифы</button>
                    <?php  //hrtimeDump($global_discount) ?>
                    <?php  if (is_array($global_discount)) { ?>
                        <?php  $curTarifActionID = isset($global_discount["TarifActionID"]) ? $global_discount["TarifActionID"] : NULL ?>
                        <button class="discount-btn <?= ((isset($global_discount["TarifActionID"]) && !isset($check_action)) ) ? 'active' : '' ?>" data-tarif-action-id="<?= $global_discount['TarifActionID'] ?>" data-discount-type="action" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>" title="скидка на тариф">Акция</button>
                    <?php  } ?>
                    <?php  //hrtimeDump($check_action) ?>
                    <?php  if (isset($check_action) && $check_action !== $global_discount["TarifActionID"]) { ?>
                    
                        
                        <button class="discount-btn <?= $check_action && $curTarifActionID ? ' active' : '' ?>" data-tarif-action-id="<?= $check_action ?>" data-discount-type="person" data-user-id="<?= $_SESSION["Customer_ID"] ?? 0; ?>" title="скидка на тариф" >Персональная скидка</button>
                        
                    <?php  } ?>
                    <?php  if (isset($person_manager_action) ) { ?>
                        <button class="discount-btn" data-tarif-action-id="185" data-discount-type="person" data-user-id="<?= $_SESSION["Customer_ID"] ?? 0; ?>" title="скидка на тариф" >Скидка от менеджера</button>
                        <?php  $curTarifActionID = 185 ?>
                    <?php  } ?>
                    <?php 
                    // проверка накопительных скидок
                    /*
                    $row_backs=DB::getRow("pSelectStatisticForCustomerID @inCustomerID=?", [$_SESSION["CustomerID"]]);
                    
                    if (isset($row_backs["Skidka_rewards"]) && $row_backs["Skidka_rewards"] > 0) {?>
                        <button class="discount-btn" data-discount-type="rewards" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>" >
                        ⭐ За рейтинги
                    </button>
                    <?php  } ?>
                    <?php  if (isset($row_backs["Skidka_crm"]) && $row_backs["Skidka_crm"] > 0) {?>
                        <button class="discount-btn" data-discount-type="crm" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>" >
                        📊 За CRM
                    </button>
                    <?php  } ?>
                    <?php  if (isset($row_backs["Skidka_crm"]) && $row_backs["Skidka_crm"] > 0) {?>
                        <button class="discount-btn" data-discount-type="answers" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>" >
                        💡 За ответы
                    </button>
                    <?php  } ?>
                    <?php  if (isset($row_backs["Skidka_sclad"]) && $row_backs["Skidka_sclad"] > 0) {?>
                        <button class="discount-btn" data-discount-type="sclad" data-user-id="<?= $_SESSION['CustomerID'] ?? 0; ?>" >
                        📦 За складчину
                    </button>
                    <?php  } ?>
                    <?php  */ ?>
            </div>
        </div>
        <div id="discount-notice">
            <?php  if (isset($TarifAction)) { ?>
            <div class="discount-notice">«<?= $TarifAction ?? NULL ?>»</div>
            <?php  } ?>
        </div>
        <div class="row">
            <?php
            // Группируем тарифы по группам (30, 120, 300 контактов)
            $tarifGroups = [
                1 => ['id' => 'tarif-1', 'group' => 1],
                2 => ['id' => 'tarif-2', 'group' => 2],
                3 => ['id' => 'tarif-3', 'group' => 3]
            ];
            
            $tarifIDs = [
                1 => [30, 46, 50, 31, 39, 32],
                2 => [33, 47, 51, 34, 40, 35],
                3 => [42, 48, 52, 43, 44, 45]
            ];
            
            $tarifLabels = [
                1 => [
                    'Только карьерное консультирование',
                    'Только кадровое делопроизводство',
                    'Только подбор',
                    'Подбор персонала + КДП + Карьерное консультирование',
                    'Тренинги + СОТ + Оценка + Консалтинг',
                    'Все разделы сайта'
                ],
                2 => [
                    'Только карьерное консультирование',
                    'Только кадровое делопроизводство',
                    'Только подбор',
                    'Подбор персонала + КДП + карьерное консультирование',
                    'Тренинги + СОТ + Оценка + Консалтинг',
                    'Все разделы сайта'
                ],
                3 => [
                    'Только карьерное консультирование',
                    'Только кадровое делопроизводство',
                    'Только подбор',
                    'Подбор персонала + КДП + карьерное консультирование',
                    'Тренинги + СОТ + Оценка + Консалтинг',
                    'Все разделы сайта'
                ]
            ];
            
            $tarifNames = [
                1 => 'Тариф<br>«30 контактов»',
                2 => 'Тариф<br>«120 контактов»',
                3 => 'Тариф<br>«300 контактов»'
            ];
            
            $tarifSubtitles = [
                1 => 'Подходит новичкам и сомневающимся',
                2 => 'Оптимальный тариф для любых экспертов',
                3 => 'Подходит активным профи и агентствам'
            ];
            
            $tarifPeriods = [
                1 => 'На 1 месяц',
                2 => 'На 3 месяца',
                3 => 'На 6 месяцев'
            ];
            
            $tarifSpecs = [
                1 => ['responses' => 100, 'contacts' => 30],
                2 => ['responses' => 400, 'contacts' => 120],
                3 => ['responses' => 750, 'contacts' => 300]
            ];
            
            foreach ($tarifGroups as $groupKey => $group) {
                $groupID = $group['id'];
                ?>
                <div class="col-lg-4 col-md-6 col-12 mr-30">
                    <div class="hr-rates__item tarif-wrapper">
                        <div class="hr-rates__title-block">
                            <p class="p-0 hr-rates__main-title">
                                <?php echo $tarifNames[$groupKey]; ?>
                            </p>
                            <p class="p-0 hr-rates__title-text">
                                <?php echo $tarifSubtitles[$groupKey]; ?>
                            </p>
                            <p class="p-0 hr-rates__mounts">
                                <?php echo $tarifPeriods[$groupKey]; ?>
                            </p>
                        </div>
                        
                        <div class="hr-rates__parameters-block">
                            <p class="p-0 hr-rates__parameters-icon"><?php echo $tarifSpecs[$groupKey]['responses']; ?></p>
                            <div class="hr-rates__parameters">
                                <div class="p-0 hr-rates__parameters-title">
                                    Откликов<div class="icon_info"></div>
                                    <div class="help_text" style="display: none;">
                                        Тариф заканчивает свое действие при наступлении любого из условий:<br>
                                        - Заканчивается срок действия с момента оплаты,<br>
                                        - Заканчивается количество откликов,<br>
                                        - Заканчивается количество контактов.
                                    </div>
                                </div>
                                <p class="p-0 hr-rates__parameters-text">
                                    на проекты выбранных разделов
                                </p>
                            </div>
                        </div>
                        
                        <div class="hr-rates__parameters-block">
                            <p class="p-0 hr-rates__parameters-icon"><?php echo $tarifSpecs[$groupKey]['contacts']; ?></p>
                            <div class="hr-rates__parameters">
                                <div class="p-0 hr-rates__parameters-title">
                                    Контактов <div class="icon_info"></div>
                                    <div class="help_text" style="display: none;">
                                        <strong>Контактов в приглашениях и письмах</strong><br>
                                        отправленных вам клиентом<br>
                                        и<br>
                                        <strong>Контактов после отклика на проект</strong><br>
                                        для обращения к клиенту напрямую
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <?php
                        // VIP-профиль
                        ?>
                        <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                            <p class="p-0 hr-rates__parameters-icon">+</p>
                            <div class="hr-rates__parameters">
                                <div class="p-0 hr-rates__parameters-title">
                                    VIP-профиль <div class="icon_info"></div>
                                    <div class="help_text" style="display: none;">
                                        <ul class="p-0 hr-rates__lists">
                                            <li class="hr-rates__list">VIP-профиль (ссылки на мессенджеры, социальные сети и персональный сайт)</li>
                                            <li class="hr-rates__list">3 000 баллов в профиль</li>
                                            <li class="hr-rates__list">Оформление отклика «рамкой»</li>
                                            <li class="hr-rates__list">Сопроводительное письмо</li>
                                            <li class="hr-rates__list">Добавление внешних отзывов</li>
                                            <li class="hr-rates__list">Статистика просмотров профиля</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <?php
                        // Дополнительные опции для 120 и 300 контактов
                        if ($groupKey >= 2) {
                            ?>
                            <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                                <p class="p-0 hr-rates__parameters-icon">+</p>
                                <div class="hr-rates__parameters">
                                    <div class="p-0 hr-rates__parameters-title">
                                        Статус "Проверенный исполнитель" <div class="icon_info"></div>
                                        <div class="help_text" style="display: none;">
                                            Прохождение аккредитации дает возможность получить значок «проверенный исполнитель», 2&nbsp;000 баллов к рейтингу и получать еще больше обращений
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <?php
                        }
                        
                        // Дополнительные опции только для 300 контактов
                        if ($groupKey == 3) {
                            $extraOptions = [
                                'Реклама' => 'Возможность рекламировать свои мероприятия на сайте',
                                'Обучение <a href="/start/" target="_blank" class="hr-rates__parameters-title">«Умный старт»</a>' => 'Возможность пройти обучение по продвижению услуг',
                                'Статус <a href="/acontents.php?aid=33" target="_blank" class="hr-rates__parameters-title">"Спецназ"</a>' => 'Значок "Спецназ" в профиле, дающий возможность получать самые дорогие заказы.<br>При выполнении условий подключения.',
                                'Арбитраж' => 'Отрицательные отзывы проходят проверку и арбитраж, что позволяет урегулировать конфликтные ситуации и не допустить снижения рейтинга'
                            ];
                            foreach ($extraOptions as $title => $help) {
                                ?>
                                <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                                    <p class="p-0 hr-rates__parameters-icon">+</p>
                                    <div class="hr-rates__parameters">
                                        <div class="p-0 hr-rates__parameters-title">
                                            <?php echo $title; ?> <div class="icon_info"></div>
                                            <div class="help_text" style="display: none;">
                                                <?php echo $help; ?>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <?php
                            }
                        }
                        ?>
                        
                        <?php
                        // Выводим варианты тарифов
                        $tarifList = $tarifIDs[$groupKey];
                        $labelList = $tarifLabels[$groupKey];
                        $checked = true;
                        
                        foreach ($tarifList as $index => $tarifID) {
                            $price = isset($Tarifs[$tarifID]['Price']) ? $Tarifs[$tarifID]['Price'] : 0;
                            $skidka = isset($Tarifs[$tarifID]['Skidka']) ? $Tarifs[$tarifID]['Skidka'] : 0;
                            $newprice = isset($curTarifRate) ? round($curTarifRate*$price,-1) : $price;
                            // if (!empty($curTarifRate)) $newprice=round($curTarifRate*$price,-1);
                            $discounted = $skidka > 0 ? round($newprice * (1 - $skidka / 100)) : $newprice;
                            ?>
                            <div class="form-check">
                                <input class="form-check-input tariff-radio" type="radio" 
                                       name="<?php echo $groupID; ?>" 
                                       id="ratesRadios<?php echo $index + 1; ?>" 
                                       value="<?php echo $tarifID; ?>"
                                       data-tarif-id="<?php echo $tarifID; ?>"
                                       data-price="<?= $discounted ?>"
                                       data-discount="<?php echo $skidka; ?>"
                                       <?php echo $checked ? 'checked' : ''; ?>>
                                <label class="form-check-label hr-rates__form-label" 
                                       for="ratesRadios<?php echo $index + 1; ?>">
                                    <?php echo $labelList[$index]; ?>
                                    <p class="p-0 hr-rates__price" data-tarif-id="<?php echo $tarifID; ?>">
                                        <?php ShowPrice($price, $skidka); ?>
                                    </p>
                                </label>
                            </div>
                            <?php
                            $checked = false;
                        }
                        ?>
                        
                        <button class="hr-rates__btn" param="<?php echo $groupKey; ?>">
                            Купить
                            <?php if (!empty($MaxSkidka[$groupKey])) echo " со скидкой " . $MaxSkidka[$groupKey] . "%"; ?>
                        </button>
                    </div>
                </div>
                <?php
            }
            ?>
        </div>
    </div>
    <input type="hidden" id="tarif-action-id" value="<?= !empty($curTarifActionID) ? $curTarifActionID : ''; ?>">
    <?php /*
    <!-- Скрытые данные для AJAX -->
    <input type="hidden" id="tarif-action-id" value="<?php echo !empty($curTarifActionID) ? $curTarifActionID : ''; ?>">
    <input type="hidden" id="current-discount" name="<?= $discount_name ?>" value="<?= !empty($CustomerDiscount) ? $CustomerDiscount : 0; ?>">
    */
    //<!-- Модальное окно оплаты -->
    ?>
<div class="modal fade" id="paymentModal" tabindex="-1" role="dialog" aria-labelledby="paymentModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="paymentModalLabel">Оплата PRO-аккаунта</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                </button>
            </div>
            <div class="modal-body">
                <!-- Информация о тарифе -->
                <div id="payment-tariff-info" class="mb-3">
                    <div class="buy-description" style="font-family: 'PT Sans',Helvetica, sans-serif; font-size: 21px; margin-bottom: 1em; color: #435065; font-weight: bold;">
                        тариф исполнителя "<span id="tariff-name-display">Тариф «30 контактов»</span>"
                    </div>
                    <div style="font-size: 18px; margin-bottom: 20px;">
                        Вам будут доступны заказы в разделах: <span id="tariff-sections-display">Только Трудоустройство и Карьерное консультирование.</span>
                    </div>
                </div>

                <!-- Информация о сумме -->
                <div class="buy-wrapper" style="display: flex; justify-content: space-between; flex-direction: row; margin-bottom: 20px;">
                    <div class="buy-wrapper-block1" style="display: block; width: 30%;">
                        <div style="font-weight: bold;">Номер заказа</div>
                        <div class="buy-wrapper-block-inner" style="border: 2px solid #a7a9af; border-radius: 4px; line-height: 2; padding-left: 10px;" id="order-id-display">---</div>
                    </div>
                    <div class="buy-wrapper-block1" style="display: block; width: 30%;">
                        <div style="font-weight: bold;">Срок действия</div>
                        <div class="buy-wrapper-block-inner" style="border: 2px solid #a7a9af; border-radius: 4px; line-height: 2; padding-left: 10px;" id="period-display">---</div>
                    </div>
                    <div class="buy-wrapper-block1" style="display: block; width: 30%;">
                        <div style="font-weight: bold;">Сумма</div>
                        <div class="buy-wrapper-block-inner" style="border: 2px solid #a7a9af; border-radius: 4px; line-height: 2; padding-left: 10px;" id="price-display">---</div>
                    </div>
                </div>

                <!-- Способы оплаты -->
                <div class="buy-wrapper-block2" style="padding-top: 25px; font-size: 20px;">
                    <b>Выберите способ оплаты</b>
                    
                    <!-- Банковская карта -->
                    <input type="hidden" id="merchUrl" value="">
                    <div id="cardPayment" style="border: 2px solid #a7a9af; border-radius: 4px; box-sizing: border-box; padding: 14px 0; display: flex; -webkit-box-align: center; align-items: center; cursor: pointer; min-height: 73px; height: 100%; margin: 20px 0;">
                        <div style="width:50px; padding-left: 10px;">
                            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M0 2C0 0.89543 0.895431 0 2 0H18C19.1046 0 20 0.895431 20 2V4H0V2ZM0 6H20V12C20 13.1046 19.1046 14 18 14H2C0.895431 14 0 13.1046 0 12V6ZM3 9C2.44772 9 2 9.44771 2 10V11C2 11.5523 2.44772 12 3 12H5C5.55228 12 6 11.5523 6 11V10C6 9.44772 5.55228 9 5 9H3Z" fill="black"/>
                            </svg>
                        </div>
                        <div>
                            <div style="font-size: 20px;">Банковская карта</div>
                            <div style="color: #9198a0; font-size: 18px;">Mastercard, Maestro, Visa, МИР</div>
                        </div>
                    </div>

                    <!-- Безналичный расчет -->
                    <a href="#" id="cashlessPayment" style="text-decoration: none; display: block;">
                        <div style="border: 2px solid #a7a9af; border-radius: 4px; box-sizing: border-box; padding: 14px 0; display: flex; -webkit-box-align: center; align-items: center; cursor: pointer; min-height: 73px; height: 100%; margin: 20px 0;">
                            <div style="width:50px; padding-left: 10px;">
                                <svg width="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.5714 5.28571H4.85714C4 5.28571 3.42857 4.71429 3.42857 3.85714C3.42857 3 4 2.42857 4.85714 2.42857H20.5714C21 2.42857 21.2857 2.14286 21.2857 1.71429C21.2857 1.28571 21 1 20.5714 1H4.85714C3.28571 1 2 2.28571 2 3.85714V21C2 21.8571 2.57143 22.4286 3.42857 22.4286H20.5714C21.4286 22.4286 22 21.8571 22 21V6.71429C22 5.85714 21.4286 5.28571 20.5714 5.28571ZM17.7143 15.2857C16.8571 15.2857 16.2857 14.7143 16.2857 13.8571C16.2857 13 16.8571 12.4286 17.7143 12.4286C18.5714 12.4286 19.1429 13 19.1429 13.8571C19.1429 14.7143 18.5714 15.2857 17.7143 15.2857Z" fill="#E30613"/>
                                </svg>
                            </div>
                            <div>
                                <div style="font-size: 20px; color:#212529;">Безналичный расчет</div>
                                <div style="color: #9198a0; font-size: 18px;">(только для юридических лиц и ИП)</div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Закрыть</button>
            </div>
        </div>
    </div>
</div>

<!-- Скрытые данные для AJAX -->
<input type="hidden" id="tarif-action-id" value="<?php echo !empty($curTarifActionID) ? $curTarifActionID : ''; ?>">
<input type="hidden" id="current-discount" name="<?= $discount_name ?>" value="<?= !empty($CustomerDiscount) ? $CustomerDiscount : 0; ?>">
<input type="hidden" id="selected-tarif-id" value="">
<input type="hidden" id="selected-tarif-price" value="">
<input type="hidden" id="selected-tarif-count-month" value="">
<input type="hidden" id="selected-tarif-sections" value="">

<?php

} // Конец функции ShowIspTarifs()

function ShowReclama_new() {
global $conn;  
global $_SESSION;
global $curPaidServiceActionID; 
//global $curTarifRate;

$curCustomerStatusID=2; 
if(!empty($_SESSION["CustomerID"])) {
    $curCustomerID=$_SESSION["CustomerID"];
    } else {
     $curCustomerID=1; // не существующий пользователь   
        }
// формируем массив услуг
$sql_tarifs="pSelectPaidServicesForReclama @inCustomerID=".$curCustomerID;
if (!empty($curPaidServiceActionID)){
   $sql_tarifs.=", @inPaidServiceActionID=".$curPaidServiceActionID; 
    }

    $result_tarifs = sqlsrv_query($conn,$sql_tarifs);
//echo $sql_tarifs;
$counter_tarifs = 0;
$MaxSkidka=array(0,0,0,0);
while ($row_tarifs = sqlsrv_fetch_array($result_tarifs)){
    $counter_tarifs++;
    $curPaidServiceID=$row_tarifs["PaidServiceID"] ?? null;
    $curPaidServiceTypeID=$row_tarifs["PaidServiceTypeID"] ?? null;
    if (!empty($row_tarifs["Skidka"])) $curSkidka=$row_tarifs["Skidka"];
    if (!empty($row_tarifs["PaidServiceAction"])) $curPaidServiceAction=$row_tarifs["PaidServiceAction"];

    if (!empty($curSkidka) and $curPaidServiceTypeID !== null and $curSkidka>$MaxSkidka[$curPaidServiceTypeID]) $MaxSkidka[$curPaidServiceTypeID]=$curSkidka;

    if ($curPaidServiceID !== null) {
        foreach($row_tarifs as $key=>$record){
            $Tarifs[$curPaidServiceID][$key]=$record;
        }
    }

    }
    // pSelectPaidServicesForReclama emulation may not return rows for every additional
    // service shown below - fill in defaults so they render as "0" instead of warning
    foreach ([26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,47,48,49] as $defaultServiceID) {
        $Tarifs[$defaultServiceID] = ($Tarifs[$defaultServiceID] ?? []) + ["Price"=>0, "Skidka"=>0, "StopByDate"=>null, "StopByProfSections"=>null];
    }

//    echo "<pre>";
//    print_r($Tarifs);
//    echo "</pre>";
 $dobavka="disabled";
 $dobavka2="<br /><small>Только для тех, кто с PRO</small>";
 if (!empty($_SESSION["PRO"])) {
     $dobavka="";
     $dobavka2="";
    }
 ?>   
 <h2 class="s27 center">Реклама на сайте – ваши услуги в ТОПе лучших разделов каталога!</h2>   
<div class="center s18 margin-bottom20">Для профессиональной работы с сервисом и заработка.<br />
Выбирайте тариф и тематику заказов.</div>
<?php
	if (!empty($curPaidServiceAction)) echo "<div class=\"center s20 c_74bf75 bold mt-3 mb-3\">".$curPaidServiceAction."</div>";
?>
<div class="help_text" style="display: none;" id="short_info">для выбора данного типа рекламы вам нужен соответствующий тариф PRO, включающий данные разделы</div>
<div class="container container-reclama">
        <div class="row">
            <div class="col-lg-4 col-md-6 col-12 mr-30">
                <div class="hr-rates__item">
                    <div class="hr-rates__title-block">
                        <div class="p-0 hr-rates__main-title">
                        3 раздела в ТОПе <div class="icon_info mb-1"></div>
                                <div class="help_text" id="temp" style="display: none;">
                                    Ваша услуга будет в рамке и выше остальных 
                                    в выбранном вами разделе каталога, 
                                    в ней будет больше информации о вас 
                                    и ваши контакты для клиента
                                </div>
                    </div>
                    <p class="p-0 hr-rates__title-text">
                        Для новичка
                    </p>
                    <p class="p-0 hr-rates__mounts">
                        На 10 дней
                    </p>
                    <div class="mt-3 hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                PRO+ вместо PRO                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваш отклик всегда выше других                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                выделение отклика рамкой                               
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваши контакты в самом отклике                               
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                безлимит откликов и контактов                               
                            </div>
                        </div>
                    </div>
                    
                    </div>                   

                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios1" value="26" <?php
                            if (!empty($Tarifs[26]["StopByDate"]) or !empty($Tarifs[26]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios1">
                                Карьерное консультирование
                                <p class="p-0 hr-rates__price">
 <?php 

 ShowPrice($Tarifs[26]["Price"],(!empty($Tarifs[26]["Skidka"]))?$Tarifs[26]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios13" value="27" <?php  
                            if (!empty($Tarifs[27]["StopByDate"]) or !empty($Tarifs[27]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios13">
                                КДП
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[27]["Price"],(!empty($Tarifs[27]["Skidka"]))?$Tarifs[27]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios47" value="47" <?php  
                            if (!empty($Tarifs[47]["StopByDate"]) or !empty($Tarifs[47]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios47">
                                Подбор
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[47]["Price"],(!empty($Tarifs[47]["Skidka"]))?$Tarifs[47]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios2" value="28" <?php  
                            if (!empty($Tarifs[28]["StopByDate"]) or !empty($Tarifs[28]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios2">
                                Подбор + КДП + КК
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[28]["Price"],(!empty($Tarifs[28]["Skidka"]))?$Tarifs[28]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios3" value="29" <?php  
                            if (!empty($Tarifs[29]["StopByDate"]) or !empty($Tarifs[29]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios3">
                                Обучение + Консалтинг 
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[29]["Price"],(!empty($Tarifs[29]["Skidka"]))?$Tarifs[29]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-1" id="recRadios4" value="30"  <?php  
                            if (!empty($Tarifs[30]["StopByDate"]) or !empty($Tarifs[30]["StopByProfSections"]) or empty($_SESSION["PRO"])) {
                                echo "disabled ";
                                } else {
                                echo "checked ";
                                    }
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios4">
                                Любые разделы сайта 
                                <p class="p-0 hr-rates__price">
  <?php ShowPrice($Tarifs[30]["Price"],(!empty($Tarifs[30]["Skidka"]))?$Tarifs[30]["Skidka"]:0);?>                                
                                </p>
                            </label>
                        </div>
                        <button class="service__btn"  param="1" <?php echo $dobavka;?>>
                            Выбрать разделы
                         <?php if (!empty($MaxSkidka[1])) echo " со скидкой ".$MaxSkidka[1]."%";?>   
                        </button>
                        <?php echo $dobavka2;?>

                </div>
            </div>

            <div class="col-lg-4 col-md-6 col-12 mr-30">
                <div class="hr-rates__item">
                    <div class="hr-rates__title-block">
                        <div class="p-0 hr-rates__main-title">
                        5 разделов в ТОПе <div class="icon_info mb-1"></div>
                                <div class="help_text" id="temp" style="display: none;">
                                    Ваша услуга будет в рамке и выше остальных 
                                    в выбранном вами разделе каталога, 
                                    в ней будет больше информации о вас 
                                    и ваши контакты для клиента
                                </div>
                    </div>
                    <p class="p-0 hr-rates__title-text">
                        Для профи
                    </p>
                    <p class="p-0 hr-rates__mounts">
                        На 20 дней
                    </p>
                    
                    <div class="mt-3 hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                PRO+ вместо PRO                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваш отклик всегда выше других                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                выделение отклика рамкой                               
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваши контакты в самом отклике                               
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                безлимит откликов и контактов                               
                            </div>
                        </div>
                    </div>
                    
                    </div>
                                       
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios5" value="31" <?php
                            if (!empty($Tarifs[31]["StopByDate"]) or !empty($Tarifs[31]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios5">
                                Карьерное консультирование
                                <p class="p-0 hr-rates__price">
<?php ShowPrice($Tarifs[31]["Price"],(!empty($Tarifs[31]["Skidka"]))?$Tarifs[31]["Skidka"]:0);?> 
                               </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios14" value="32" <?php
                            if (!empty($Tarifs[32]["StopByDate"]) or !empty($Tarifs[32]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios14">
                                КДП
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[32]["Price"],(!empty($Tarifs[32]["Skidka"]))?$Tarifs[32]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios48" value="48" <?php
                            if (!empty($Tarifs[48]["StopByDate"]) or !empty($Tarifs[48]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios48">
                                Подбор
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[48]["Price"],(!empty($Tarifs[48]["Skidka"]))?$Tarifs[48]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios6" value="33" <?php
                            if (!empty($Tarifs[33]["StopByDate"]) or !empty($Tarifs[33]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios6">
                                Подбор + КДП + КК
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[33]["Price"],(!empty($Tarifs[33]["Skidka"]))?$Tarifs[33]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios7" value="34" <?php
                            if (!empty($Tarifs[34]["StopByDate"]) or !empty($Tarifs[34]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios7">
                                Обучение + Консалтинг 
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[34]["Price"],(!empty($Tarifs[34]["Skidka"]))?$Tarifs[34]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check disabled">
                            <input class="form-check-input" type="radio" name="service-2" id="recRadios8" value="35"  <?php
                            if (!empty($Tarifs[35]["StopByDate"]) or !empty($Tarifs[35]["StopByProfSections"]) or empty($_SESSION["PRO"])) {
                                echo "disabled ";
                                } else {
                                echo "checked ";
                                    };
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios8">
                                Любые разделы сайта 
                                <p class="p-0 hr-rates__price">
<?php ShowPrice($Tarifs[35]["Price"],(!empty($Tarifs[35]["Skidka"]))?$Tarifs[35]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <button class="service__btn"  param="2" <?php echo $dobavka;?>>
                            Выбрать разделы
                            <?php if (!empty($MaxSkidka[2])) echo " со скидкой ".$MaxSkidka[2]."%";?>
                        </button>
                        <?php echo $dobavka2;?>
                </div>
            </div>

            <div class="col-lg-4 col-md-12 col-12  mr-30">
                <div class="hr-rates__item ">
                    <div class="hr-rates__title-block">
                        <div class="p-0 hr-rates__main-title">
                        10 разделов в ТОПе <div class="icon_info mb-1"></div>
                                <div class="help_text" id="temp" style="display: none;">
                                    Ваша услуга будет в рамке и выше остальных 
                                    в выбранном вами разделе каталога, 
                                    в ней будет больше информации о вас 
                                    и ваши контакты для клиента
                                </div>
                    </div>
                    <p class="p-0 hr-rates__title-text">
                        Для компаний
                    </p>
                    <p class="p-0 hr-rates__mounts">
                        На 30 дней
                    </p>
                    
                  <div class="mt-3 hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                PRO+ вместо PRO                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваш отклик всегда выше других                                
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                выделение отклика рамкой                               
                            </div>
                        </div>
                    </div>
                    <div class="mt-2 hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                ваши контакты в самом отклике                               
                            </div>
                        </div>
                    </div>
                    <div class="hr-rates__parameters-block hr-rates__parameters-block--plus">
                        <p class="w20 p-0 hr-rates__parameters-icon">+</p>
                        <div class="hr-rates__parameters">
                            <div class="p-0 hr-rates__parameters-title">
                                безлимит откликов и контактов                               
                            </div>
                        </div>
                    </div>
                    
                    </div>
                                       
                        <div class="form-check">
                            <input class="form-check-input service-input" type="radio" name="service-3" id="recRadios9" value="36" <?php
                            if (!empty($Tarifs[36]["StopByDate"]) or !empty($Tarifs[36]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios9">
                                Карьерное консультирование 
                                <p class="p-0 hr-rates__price">
<?php ShowPrice($Tarifs[36]["Price"],(!empty($Tarifs[36]["Skidka"]))?$Tarifs[36]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input service-input" type="radio" name="service-3" id="recRadios15" value="37" <?php
                            if (!empty($Tarifs[37]["StopByDate"]) or !empty($Tarifs[37]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios15">
                                КДП
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[37]["Price"],(!empty($Tarifs[37]["Skidka"]))?$Tarifs[37]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input service-input" type="radio" name="service-3" id="recRadios49" value="49" <?php
                            if (!empty($Tarifs[49]["StopByDate"]) or !empty($Tarifs[49]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios49">
                                Подбор
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[49]["Price"],(!empty($Tarifs[49]["Skidka"]))?$Tarifs[49]["Skidka"]:0);?>                               
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input service-input" type="radio" name="service-3" id="recRadios10" value="38" <?php
                            if (!empty($Tarifs[38]["StopByDate"]) or !empty($Tarifs[38]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios10">
                                Подбор + КДП + КК
                                <p class="p-0 hr-rates__price">
<?php ShowPrice($Tarifs[38]["Price"],(!empty($Tarifs[38]["Skidka"]))?$Tarifs[38]["Skidka"]:0);?>                                
                                </p>
                            </label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input service-input" type="radio" name="service-3" id="recRadios11" value="39" <?php
                            if (!empty($Tarifs[39]["StopByDate"]) or !empty($Tarifs[39]["StopByProfSections"])) echo "disabled";
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios11">
                                Обучение + Консалтинг 
                                <p class="p-0 hr-rates__price">
 <?php ShowPrice($Tarifs[39]["Price"],(!empty($Tarifs[39]["Skidka"]))?$Tarifs[39]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <div class="form-check ">
                            <input class="form-check-input ss" type="radio" name="service-3" id="recRadios12" value="40"  <?php
                            if (!empty($Tarifs[40]["StopByDate"]) or !empty($Tarifs[40]["StopByProfSections"]) or empty($_SESSION["PRO"])) {
                                echo "disabled ";
                                } else {
                                echo "checked ";
                                    };
                             echo $dobavka;?>>
                            <label class="form-check-label hr-rates__form-label ss" for="recRadios12">
                                Любые разделы сайта
                                <p class="p-0 hr-rates__price">
<?php ShowPrice($Tarifs[40]["Price"],(!empty($Tarifs[40]["Skidka"]))?$Tarifs[40]["Skidka"]:0);?>                                 
                                </p>
                            </label>
                        </div>
                        <button class="service__btn" param="3"  <?php echo $dobavka;?>>
                            Выбрать разделы
                            <?php if (!empty($MaxSkidka[3])) echo " со скидкой ".$MaxSkidka[3]."%";?>
                        </button>
                        <?php echo $dobavka2;?>

                </div>
            </div>
        </div>

    </div>
<?php    
    }

function ShowTarifs_new ($curCustomerStatusID,$ByActions) {
global $conn;  
global $curTarifActionID; 
global $_GET; 
    
// формируем массив тарифов
$sql_tarifs = "pSelectTarifs @inCustomerStatusID=?, @inByActions=?, @inTarifActionID=?, @inWhithoutActions=?";
$sql_tarifs_param = [
    $curCustomerStatusID ?? 2,
    $ByActions ?? NULL,
    $curTarifActionID ?? NULL,
    NULL
];
hrtimeDump($sql_tarifs);
 $result_tarifs = DB::getAll($sql_tarifs, $sql_tarifs_param);

$counter_tarifs = 0;
  foreach ($result_tarifs as $row_tarifs ) {
    $counter_tarifs++;
    foreach($row_tarifs as $key=>$record){
    $Tarifs[$counter_tarifs][$key]=$record;
    }
    if (!empty($row_tarifs["TarifAction"])) $curTarifAction=$row_tarifs["TarifAction"];
    }
    
// формируем массив доступа
$result_details = sqlsrv_query($conn,"pSelectTarifDetails @inCustomerStatusID=".$curCustomerStatusID.",@inByActions=".$ByActions);
while ($row_details=sqlsrv_fetch_array($result_details)){
    $TarifID=$row_details["TarifID"];
    $TarifPropertyID=$row_details["TarifPropertyID"];
    $Details[$TarifID][$TarifPropertyID]["IsAllow"] = $row_details["IsAllow"];
    $Details[$TarifID][$TarifPropertyID]["TarifDetail"] = $row_details["TarifDetail"];
    }

//echo "<pre>";
//print_r ($Details);
//echo "</pre>";
if (!empty($curTarifAction)) echo "<div class=\"center s20 c_74bf75 bold mt-3 mb-3\">".$curTarifAction."</div>";

echo "<div class=\"table-responsive-lg\">\n<table style=\"background-color:#dededf;\" class=\"table table-bordered\">\n";
//echo "<table cellpadding=\"19\" cellspacing=\"1\" width=\"100%\" border=\"0\" bgcolor=\"#dededf\">";
echo "<tr class=\"bg-white\"><td style=\"width: 16%;\">&nbsp;</td>\n";

for ($i=1;$i<=$counter_tarifs; $i++){
    echo "<td class=\"s14 c_435065 text-center\" style=\"width: 14%; text-transform: uppercase;\"><b>".$Tarifs[$i]["Tarif"]."</b>";
    if (!empty($Tarifs[$i]["Slogan"])){
        echo "<div class=\"mt-2\">".$Tarifs[$i]["Slogan"]."</div>";
        }

    if (!empty($_SESSION["TarifID"]) and $_SESSION["TarifID"]==$Tarifs[$i]["TarifID"]){
        echo "<div class=\"current\">текущий план</div>";
        
        }
    echo "</td>\n";
    }   
    
echo "</tr>\n<tr style=\"background-color:#dae9db;\">\n<td style=\"border-bottom:solid 1px #b0c6b0\">&nbsp;</td>\n";
for ($i=1;$i<=$counter_tarifs; $i++){
    echo "<td class=\"text-center align-bottom bold c_435065\" style=\"border-bottom:solid 1px #b0c6b0;";
    if ($Tarifs[$i]["TheBest"]==1)  {
        echo "background:#f4f8f4;";
        }
    echo "\">";
    if (!empty($Tarifs[$i]["Price"])){
        $this_price=$Tarifs[$i]["Price"];
        if (!empty($Tarifs[$i]["Skidka"])){
            $old_price=$this_price;
            $this_price=intval($this_price*(100-$Tarifs[$i]["Skidka"])/100);
            echo "<div style=\"text-decoration: line-through;\">".$old_price." руб.</div>";
            echo "<div class=\"c_f96d5a bold\">Скидка: ".$Tarifs[$i]["Skidka"]."%</div>";
            }
        

        echo $this_price." руб.";
        echo "<br /><a href=\"/buy.php?tarif=".$Tarifs[$i]["TarifID"];
        if (!empty($_GET["id"])) echo "&id=".$_GET["id"];
        // 2021-05-19 добавлено условие для заказчиков по сложным проектам
        if (isset($_GET["page"]) && $_GET["page"]=="1") echo "&page=1";
        echo "\" class=\"buy\">Купить</a>";     
        } else {
         echo "Бесплатно";
         if (empty($_SESSION['CustomerStatusID'])){
         echo "<br /><a href=\"#\" data-toggle=\"modal\" data-target=\"#modal_window\" name=\"modal\" data-param=\"registry\" data-zagolovok=\"Регистрация\" class=\"buy\">Попробовать</a>";  
         } 
        }        
    echo "</td>\n";
    }   

echo "</tr>\n";

// выводим свойства тарифов
$result_properties = sqlsrv_query($conn,"pSelectTarifProperties @inCustomerStatusID=".$curCustomerStatusID.",@inByActions=".$ByActions);

while ($row_pr = sqlsrv_fetch_array($result_properties)){
    $TarifPropertyID=$row_pr["TarifPropertyID"];
    echo "<tr style=\"background-color:#f5f5f5;\">\n<td class=\"s15 c_435065 align-middle\">".$row_pr["TarifProperty"]."</td>";
    for ($i=1;$i<=$counter_tarifs; $i++){
        $curTarifID=$Tarifs[$i]["TarifID"];
    echo "<td class=\"text-center align-middle\"";
        if ($Tarifs[$i]["TheBest"]==1)  {
        echo " style=\"background-color:#fcfcfc;\"";
        }
    echo ">";
    if (!empty($Details[$curTarifID][$TarifPropertyID]["IsAllow"])) {
        echo "<img src=\"/images/check.png\" alt=\"\" width=\"22\" height=\"22\"><br />";
        }
    if (!empty($Details[$curTarifID][$TarifPropertyID]["TarifDetail"])) { 
        echo $Details[$curTarifID][$TarifPropertyID]["TarifDetail"];
        }
    if (empty($Details[$curTarifID][$TarifPropertyID]["IsAllow"])  and empty($Details[$curTarifID][$TarifPropertyID]["TarifDetail"])) {
        echo "<img src=\"/images/krest.png\" alt=\"\" width=\"22\" height=\"22\">";
        }    
    echo "</td>\n";
    } 
    echo "</tr>\n";
    } 

echo "<tr style=\"background-color:#dae9db;\">\n<td style=\"border-bottom:solid 1px #b0c6b0\">&nbsp;</td>\n";
for ($i=1;$i<=$counter_tarifs; $i++){
    echo "<td class=\"text-center align-top bold c_435065\" style=\"border-bottom:solid 1px #b0c6b0;";
    if ($Tarifs[$i]["TheBest"]==1)  {
        echo "background:#f4f8f4;";
        }
    echo "\">";
    if (!empty($Tarifs[$i]["Price"])){
        $this_price=$Tarifs[$i]["Price"];
        if (!empty($Tarifs[$i]["Skidka"])){
            $old_price=$this_price;
            $this_price=intval($this_price*(100-$Tarifs[$i]["Skidka"])/100);
            echo "<div style=\"text-decoration: line-through;\">".$old_price." руб.</div>";
            echo "<div class=\"c_f96d5a bold\">Скидка: ".$Tarifs[$i]["Skidka"]."%</div>";
            }
        echo $this_price." руб.";
        echo "<br /><a href=\"https://hrtime.ru/buy.php?tarif=".$Tarifs[$i]["TarifID"];
        if (!empty($_GET["id"])) echo "&id=".$_GET["id"];
        // 2021-05-19 добавлено условие для заказчиков по сложным проектам
        if (isset($_GET["page"]) && $_GET["page"]=="1") echo "&page=1";
        echo "\" class=\"buy\">Купить</a>";     
        } else {
         echo "Бесплатно";
         if (empty($_SESSION['CustomerStatusID'])){
         echo "<br /><a href=\"#\" data-toggle=\"modal\" data-target=\"#modal_window\" name=\"modal\" data-param=\"registry\" data-zagolovok=\"Регистрация\" class=\"buy\">Попробовать</a>";  
         } 
        }        
    echo "</td>\n";
    }   

echo "</tr>\n";

echo "</table>\n</div>\n";

}
?>
<?php include ("bottom.php"); ?>
<script>
$(document).ready(function() {
    // Обработчик клика по кнопке "Купить"
    $('.hr-rates__btn').on('click', function(e) {
        e.preventDefault();
        
        var $card = $(this).closest('.hr-rates__item');
        var $selectedRadio = $card.find('.tariff-radio:checked');
        var $formCheck = $selectedRadio.closest('.form-check');
        var tarifId = $selectedRadio.val();
        // var price = $selectedRadio.data('price');
        var price = $selectedRadio.data('oldprice') ;
        var discount = $selectedRadio.data('discount');
        var discountedPrice = $selectedRadio.data('price');
        var $oldPrice = $formCheck.find('.old_price');
        var oldPriceText = $oldPrice.text().trim(); 
        
        // Применяем скидку если есть
        // if (discount > 0) {
        //     discountedPrice = Math.round(price * (1 - discount / 100));
        // }
        
        // Получаем название тарифа
        var tariffName = $card.find('.hr-rates__main-title').text().trim();
        
        // Получаем срок действия
        var periodText = $card.find('.hr-rates__mounts').text().trim();
        var countMonth = 1;
        if (periodText.indexOf('3') !== -1) countMonth = 3;
        if (periodText.indexOf('6') !== -1) countMonth = 6;
        
        // Получаем разделы (из текста радио-кнопки)
        var sections = $selectedRadio.closest('.form-check').find('.hr-rates__form-label').text().trim();
        sections = sections.replace(/\d+[\s\S]*$/, '').trim();
        
        // Заполняем скрытые поля
        $('#selected-tarif-id').val(tarifId);
        $('#selected-tarif-price').val(discountedPrice);
        $('#selected-tarif-count-month').val(countMonth);
        $('#selected-tarif-sections').val(sections);
        
        // Заполняем модальное окно
        $('#tariff-name-display').text(tariffName);
        $('#tariff-sections-display').text(sections);
        $('#order-id-display').text('---');
        $('#period-display').text(countMonth + ' ' + getMonthWord(countMonth));
        
        // Формируем цену со скидкой
        console.log(oldPriceText );
        var priceDisplay = '';
        if ( oldPriceText ) {
            priceDisplay = '<span style="text-decoration:line-through; color:#999;">' +  oldPriceText + ' </span> ' +  (typeof discountedPrice === 'number' ? discountedPrice.toLocaleString('ru-RU') : discountedPrice) + ' руб.';
        } else {
            priceDisplay =  (typeof discountedPrice === 'number' ?  discountedPrice.toLocaleString('ru-RU') : discountedPrice) + ' руб.';
        }
        $('#price-display').html(priceDisplay);
        
        // Открываем модальное окно
        $('#paymentModal').modal('show');
        
        // Создаем заказ через AJAX
        createOrder(tarifId, discountedPrice);
    });
    
    // Функция создания заказа
    function createOrder(tarifId, price) {
        var discount = $('#current-discount').val() || 0;
        var discountName = $('#current-discount').attr('name') || '';
        var curTarifActionID = $('#tarif-action-id').val() || null

        $.ajax({
            url: '/front/ajax_create_order.php',
            type: 'POST',
            data: {
                tarif_id: tarifId,
                price: price,
                discount: discount,
                discount_name: discountName,
                curTarifActionID: curTarifActionID
            },
            dataType: 'json',
            success: function(response) {
                if (response.success) {
                    $('#order-id-display').text(response.order_id);
                    $('#tariff-name-display').text(response.tarif)
                    $('#paymentModal').data('order-id', response.order_id);
                    
                        var formHtml = '<script>cardPayment.onclick = function() { window.location.href="' + response.merchUrl + '"; } <\/script>';
                        $('#cardPayment').after(formHtml);
                } else {
                    alert('Ошибка создания заказа: ' + response.message);
                }
            },
            error: function() {
                alert('Ошибка соединения с сервером');
            }
        });
    }
    
    
    // Обработчик безналичного расчета
    $('#cashlessPayment').on('click', function(e) {
        e.preventDefault();
        var orderId = $('#paymentModal').data('order-id');
        var tarifId = $('#selected-tarif-id').val();
        
        if (!orderId || orderId === '---') {
            alert('Заказ еще не создан. Пожалуйста, подождите.');
            return;
        }
        
        // Открываем страницу счета
        window.open('/account.php?id=' + orderId, '_blank');
    });
    
    // Вспомогательная функция для склонения месяцев
    function getMonthWord(count) {
        var cases = [2, 0, 1, 1, 1, 2];
        var titles = ['месяц', 'месяца', 'месяцев'];
        return titles[(count % 100 > 4 && count % 100 < 20) ? 2 : cases[(count % 10 < 5) ? count % 10 : 5]];
    }
});
</script>

<?php
?>


