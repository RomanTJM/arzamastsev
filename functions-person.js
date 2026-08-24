// console.log('OHOHOHO')

// var $ = jQuery.noConflict();
$(document).ready(function() {
    $(document).on('click', '.add_order_review', function () {
        // ShowModalFree('текст', 'заголовок');
        var fullId = $(this).attr('id');
        var orderID = fullId.replace(/^add_new_review_/i, '');
        var CustomerID = $(this).data('customerid');
        var orderUrl = $(this).data('url');
        console.log('orderUrl', orderUrl);

        ShowModalDownloadReview('download_review', 'Добавление отзыва', CustomerID, orderID, orderUrl);return false;
    });
    jQuery("#answer").on('click',function(){
        //var answer=jQuery("textarea[name=text_answer]").val();
        var answer=$('#slidetext1').val();
        // console.log("!!!"+answer+"!!!");
        jQuery("#alert_answer").hide();
        if (answer.length>10){
            var lessonid= jQuery(this).attr("data-lessonid");
            // jQuery("#answer").hide();
            $('#answer_button').html("<center><img src='/images/preloader.gif'></center>");
            jQuery.ajax({
                url:"/ajax_post_answer.php",
                type:"POST",
                data:{'lid':lessonid,'answer':answer},
                success:function(data){
                    console.log(data);
                    if (data.indexOf('id=') + 1) {

                        jQuery("#answer_button").html('Ваш ответ принят! <a href="/person_lesson.php?'+data.replace(' ','')+'">Перейти к следующему уроку</a>');
                        jQuery("#answer_pole").html("<div style=\"background:#f5f5f5;padding:15px;\">"+answer+"</div>");
                    }else if (data.indexOf('done') + 1) {
                        jQuery("#answer_button").html('Ваш ответ принят!');
                        jQuery("#answer_pole").html("<div style=\"background:#f5f5f5;padding:15px;\">"+answer+"</div>");
                    } else {
                        jQuery("#alert_answer").html('Ошибка при сохранении ответа! Попробуйте сохранить ответ чуть позже!');
                        jQuery("#alert_answer").show();
                        jQuery("#answer").show();
                    }
                }
            });

        } else {
            jQuery("#alert_answer").show();
            return false;
        }
    });
    const errorCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('error_message='));
    if (errorCookie == 'error_message=enabled%20vpn') {
        showNotification('Возможности тестового PRO ограничены.<br>Возможно включен VPN', 'error', 0);
    }

    jQuery("button[id^='personMessageOut_']").click(function(){
        var linkID = this.id;
        var messageID =linkID.replace('personMessageOut_','');
        console.log(messageID);
        ShowModal('message_out', 'Отказ','','','','mid='+messageID+'');
    });

    jQuery("a[id^='send_to_sclad_']").click(function(){
        var linkID = this.id;
        var messageID =linkID.replace('send_to_sclad_','');
        console.log(messageID);
        ShowModal('send_to_sclad', 'Передать другим', 'send_to_sclad','','','mid='+messageID+'');
    });

    jQuery("a[id^='take_from_sclad_']").click(function(){
        var linkID = this.id;
        console.log(linkID);
        var messagescladID =linkID.replace('take_from_sclad_','');
        if(messagescladID){
            jQuery.ajax({
                url: "/ajax_take_from_sclad.php" ,
                type: "POST",
                data: {'msid':messagescladID},
                success: function(data){
                    if (data.indexOf('ok') + 1) {
                        showNotification('Письмо перемещено в <a href="/person_messages/">"Письма от клиентов"</a> ', 'success');
                        // window.location= "/person_messages.php";
                    } else {
                        showNotification(data, 'error', 0);
                        jQuery('#knopki_'+messagescladID).html(data);
                    }
                }
            });
        }
    });
    jQuery('#not_check').click(function(){
        jQuery.ajax({
            url:"/ajax_not_check_phone.php",
            type: "POST",
            data: "nocheck=1" ,
            success: function(data){
                jQuery('#phone_form').hide();
                jQuery('#div_preloader').hide();
                jQuery('#under_form2').show();
            }
        });
    });
    jQuery(".cabinet__menu-item-row .person-new-page").on('click',function(){
        var text = $(this).text();
        var mainPage = $('.container.cabinet').find('.col-12.col-lg-8.mt-3.mt-lg-0')
        mainPage.html('<div><h1>Страница "'+text+'" в разработке</h1></div>');
        $('html, body').animate({ scrollTop: 0 }, 'slow');
    })
        jQuery('#sclad-filter-btn').on('click', applyScladFilter);

    jQuery('.sclad-category-link').on('click', function(e) {
        e.preventDefault();
        jQuery('#sclad-filter-section').val(String(jQuery(this).data('section-id')));
        applyScladFilter();
    });
     // Используем делегирование для динамически добавленных карточек
   $(document).on('click', '.replies-card', function(e) {
    // Если клик был по элементу с классом replies-contacts или его потомкам - игнорируем
    if ($(e.target).closest('.replies-order-meta, .replies-offer-block, .replies-more, .replies-proj').length > 0) {
        return;
    }
    
    var $card = $(this);
    var $order = $card.find('.replies-order');
    var isOpen = !$order.hasClass('hide');
    
    // Закрываем все открытые
    $('.replies-order:not(.hide)').each(function() {
        var $otherOrder = $(this);
        var $parentCard = $otherOrder.closest('.replies-card');
        $parentCard.removeClass('active');
        
        $otherOrder.slideUp(300, function() {
            $otherOrder.addClass('hide').css('display', '');
        });
    });
    
    // Открываем текущую
    if (!isOpen) {
        $order.removeClass('hide').hide().slideDown(300, function() {
            $card.addClass('active');
        });
    }
    });

    
});

function ShowContact (orderid,zakazchikid){
    jQuery.ajax({
        url: "/ajax_show_contact.php",
        type: "POST",
        data: ({zakazchikid : zakazchikid, orderid:orderid}),
        success: function(data){
            // console.log('OHOHHO', data, data.trim() == "NeedCheckPhone")
            if (data.trim() == "NeedCheckPhone") {
                showNotification('Чтобы открыть контакт вам нужно <a href="/person_phone/">подтвердить номер телефона</a>.', 'error', 0);

            } else {

                jQuery('#contact_button_'+orderid).addClass("not-show");
                jQuery('#new_contact_button_'+orderid).removeClass("not-show");
                jQuery('#new_contact_button_'+orderid).html(data);
            }

        }
    });
}

function ShowModalDownloadReview(type, zagolovok, CustomerID, orderID, orderUrl) {
    // jQuery(".body").css("overflow", "hidden");
    // $('.')
    // Генерация HTML-кода формы
    var text = `
    <div id="uploadForm">
        
        <form id="reviewForm" enctype="multipart/form-data">
            <div class="form-section">
                <div>
                    <div>
                        Загружая скан отзыва в файле (png, jpg, jpeg, pdf) вы подтверждаете, что отзыв соответствует всем требованиям:
                    </div>
                    <div>
                        <span>* отзыв от юридического лица организации - клиента Исполнителя на сайте,</span><br>
                        <span>* оформлен на бланке организации, содержит реквизиты организации (Название, ИНН, адрес)</span><br>
                        <span>* отзыв содержит информацию о оказанных услугах (четко описано какие именно услуги были оказаны),</span><br>  
                        <span>* отзыв напечатан, содержит подпись руководителя организации и печать организации.</span><br>
                    </div>
                    <input type="file" name="review_file" id="review_file" accept=".png,.jpg,.jpeg,.pdf" required>
                    <button class="btn full-green--btn mw-100 mt-3" type="submit" name="action" value="upload">Загрузить файл</button>
                </div>
            </div>
        </form>
        <div class="form-section mt-4">
            <h3>Или отправить ссылку заказчику</h3>
            <div class="center">
                <!-- <button id="copyLinkBtn">Скопировать ссылку на услугу</button> -->
                <div>
                    <b>https://hrtime.ru/`+orderUrl+`/#add_review</b>
                </div>
                <div class="mt-2">
                    Скопируйте и отправьте эту ссылку вашему заказчику.</br>
                    После регистрации по ссылке откроется окно для добавления отзыва.
                </div>
            </div>
        </div>
    </div>
    <div id="message"></div>
    `;
    jQuery('#window_content').html(text);
    jQuery('.window_top_name').html(zagolovok);
    jQuery(".modal_window").fadeIn(500);
    var popupleftmargin = (jQuery(".modal_window").width()/2)-(jQuery(".infog").width()/2);

    jQuery(".infog").css({
        'left' : popupleftmargin
    });

    jQuery("#window_content a").click(function(){
        document.location.href=jQuery(this).attr("href");
    });
    jQuery("#mask").css("height", jQuery(document).height());
    jQuery("#mask").fadeIn(100);


// Измеряем высоту всего документа, чтобы закрыть его полностью туманом
    jQuery("#mask").css("height", jQuery(document).height());
// Отображаем скрытый div с классом .fog, который является туманом
    jQuery("#mask").fadeIn(100);
    bindFormHandlers(CustomerID, orderID);
    $('#copyLinkBtn').click(function(e) {
        var currentUrl = 'https://hrtime.ru/'+orderUrl+'/';
        var urlWithoutHash = currentUrl.split('#')[0];
        var linkWithHash = urlWithoutHash + '#add_review';
        //copyToClipboard(linkWithHash);
    })

}


// Функция для привязки обработчиков событий к формам
function bindFormHandlers(CustomerID, orderID) {
    // Обработка формы загрузки файла
    $('#reviewForm').on('submit', function(e) {
        e.preventDefault();

        var formData = new FormData(this);
        formData.append('action', 'upload');
        formData.append('CustomerID', CustomerID);
        formData.append('OrderID', orderID);

        $.ajax({
            url: '/front/ajax_upload_review.php', // Обновленный путь к файлу
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                $('#uploadForm').html('')
                $('#message').removeClass('error').addClass('success').text(response).show();
            },
            error: function() {
                $('#uploadForm').html('')
                $('#message').removeClass('success').addClass('error').text('Ошибка при загрузке файла.').show();
            }
        });
    });

    // Обработка формы отправки инструкции
    $('#instructionForm').on('submit', function(e) {
        e.preventDefault();

        var email = $('#customer_email').val();
        var formData = {
            customer_email: email,
            action: 'send_instruction'
        };

        $.post('/front/ajax_upload_review.php', formData, function(response) { // Обновленный путь к файлу
            $('#message').removeClass('error').addClass('success').text(response).show();
        }).fail(function() {
            $('#message').removeClass('success').addClass('error').text('Ошибка при отправке инструкции.').show();
        });
    });
}


function copyToClipboard(text) {
    console.log(text)
    // Проверяем, доступен ли современный API Clipboard
    if (navigator.clipboard && window.isSecureContext) {
        // Используем Async Clipboard API (предпочтительно)
        navigator.clipboard.writeText(text).then(function() {
            console.log('Ссылка скопирована в буфер обмена: ', text);
            alert('Ссылка скопирована в буфер обмена!');
        }).catch(function(err) {
            console.error('Ошибка копирования: ', err);
            alert('Ошибка при копировании ссылки.');
        });
    } else {
        // Резервный метод для старых браузеров или не-https
        var textArea = document.createElement("textarea");
        textArea.value = text;
        // Стили, чтобы textarea был невидим, но доступен для выделения
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            var successful = document.execCommand('copy');
            if (successful) {
                console.log('Ссылка скопирована в буфер обмена: ', text);
                alert('Ссылка скопирована в буфер обмена!');
            } else {
                console.error('Не удалось выполнить команду copy');
                alert('Ошибка при копировании ссылки.');
            }
        } catch (err) {
            console.error('Исключение при попытке копирования: ', err);
            alert('Ошибка при копировании ссылки.');
        }
        document.body.removeChild(textArea); // Удаляем временный элемент
    }
}
jQuery('#add_service select[name=profsectionid]').change(function(){
    var tgid = jQuery(this).val();
    let selectGroup = $(this).attr('id');
    //console.log(tgid);
    console.log(jQuery(this).attr('id'))
    if (tgid==293){
        jQuery('#program').show();
    } else {
        jQuery('#program').hide();
    }
    jQuery.ajax({
        url: "/ajax_select_taggroup.php",
        cache: false,
        type: "POST",
        data: "tgid="+tgid ,
        success: function(data){
            jQuery('#TagGroups').html(data);
            jQuery('#taggroups').show();

        }
    });
});


jQuery('#add_service select[name=taggroupid]').change(function(){
    var tgid = jQuery(this).val();
    //console.log(pfid);
    jQuery.ajax({
        url: "ajax_select_taggroup.php",
        cache: false,
        type: "POST",
        data: "tgid="+tgid ,
        success: function(data){
            jQuery('#TagSubGroups').html(data);

            if (data.indexOf('NO') + 1){
            } else {
                jQuery('#tagsubgroups').show();
            }
        }
    });

});
// скролл до конца ленты
$(function loadLasEvents() {
    // var lenta_div = document.getElementById("lenta");

    if ($('#lenta').length > 0) {

        function throttle(timeout) {
            let timer = null

            return function perform(...args) {
                if (timer) return

                timer = setTimeout(() => {
                    callee(...args)

                    clearTimeout(timer)
                    timer = null
                }, timeout)
            }
        }

        // var blockTop = $('#lenta').offset().top;
        // $window.on('load scroll', function() {
        var flag = 0;
        document.addEventListener("scroll", function () {
            // ппоследний элемент
            // var last_event = $('#lenta').children('a[name*="event"]').last().attr("name");
            var last_event = $('#lenta').find('div a[name*="event"]').last().attr("name");
            // let last_event_id = $('#lenta').find('div a[name*="event"]').last().attr("name").replace(/event/g, '');
            if (last_event !== undefined && last_event !== null) {
                var last_event_id = last_event.replace(/event/g, '');
            }

            throttle(250);
            // console.log('last_event_id', last_event, last_event_id)
            var filtr = $('.lenta_active_item').attr('filtr');
            // alert('lenta scroll');
            var $window = $(window);
            var scroll = $window.scrollTop();
            var height = $('#lenta').height();
            // считаем сколько есть на странице новостей
            var events_count = $('a[name*="event"]').length;
            // if (top + height >= blockTop && CountUpFlag == 0) {


            if ((height - scroll <= 500) && flag == 0 && (last_event_id || last_event_id !== undefined )) {
                flag = flag + 1;
                var params =  "last_event_id=" + last_event_id;
                if (filtr) {
                    params += "&filtr=" + filtr;
                }
                jQuery.ajax({
                    url: '/front/ajax_lenta_dop.php',
                    // data: "filtr=" + filtr + "&last_event_id=" + last_event_id,
                    data: params,
                    success: function (data) {
                        $('#lenta').append(data);
                        flag = 0;
                    }
                });
                // console.log('height', height, 'last_event', last_event, last_event_id);
            }
        });
    }
});
function ChangeOrderStatus(order_id, status_id) {
    curorderid=order_id;
    curstatusid=status_id;
    jQuery.ajax({
        url: "/ajax_close_order.php",
        cache: false,
        type: "POST",
        data: "order_id="+order_id+"&status_id="+status_id ,
        success: function(data){
            if (curstatusid==1) {

                $('#statusLable'+order_id).text('Открыта');
                showNotification('Заявка '+ order_id +' переведена в статус "Открыта". Заявка опубликована и Исполнители могут направлять свои отклклики.', 'info');
            }else if(curstatusid==2){
                jQuery('#order_'+order_id).html('<span class="open_order" onClick="ChangeOrderStatus('+order_id+',4)">Открыть</span>');
                jQuery('#lock_'+order_id).html('<img src="images/icon_lock.png" style="padding-right:5px;"> ');
                $('#statusLable'+order_id).text('Закрыта');
                showNotification('Заявка '+ order_id +' переведена в статус "Закрыта". Прием откликов остановлен. Вы можете направлять приглашения Исполнителям.', 'info');
            } else if(curstatusid==4) {
                jQuery('#order_'+order_id).html('<span class="с_b91e09 s14">На модерации</span>');
                $('#statusLable'+order_id).text('На модерации');
                showNotification('Заявка '+ order_id +' переведена в статус "Опубликовать повторно". Ваша заявка направлена на модерацию.', 'info');
            }else if(curstatusid==6){
                jQuery('#order_'+order_id).html('<span class="open_order" onClick="ChangeOrderStatus('+order_id+',1)">Открыть</span>');
                jQuery('#lock_'+order_id).html('<img src="images/icon_lock.png" style="padding-right:5px;"> ');
                $('#statusLable'+order_id).text('На паузе');
                showNotification('Заявка '+ order_id +' переведена в статус "Пауза". Прием откликов остановлен. Вы можете направлять приглашения Исполнителям.', 'info');
            }

        }
    });
}
function SelectPF(tgid){
    jQuery.ajax({
        url: "/ajax_select_taggroup.php",
        cache: false,
        type: "POST",
        data: "tgid="+tgid ,
        success: function(data){
            jQuery('#TagGroups').html(data);
            jQuery('#taggroups').show();

        }
    });

}
function ShowInvitations(order_id){
    // console.log(order_id);
    if (jQuery('#inv_'+order_id).hasClass("zakl")){
        jQuery('#recom_'+order_id).removeClass("zakl_active").addClass("zakl");
        jQuery('#inv_'+order_id).removeClass("zakl").addClass("zakl_active");
        jQuery.ajax({
            url: "/ajax_show_invitations.php",
            data: "id="+  order_id,
            success: function(data){
                jQuery('#details_'+order_id).html(data);

            }

        });
    } else {
        jQuery('#inv_'+order_id).removeClass("zakl_active").addClass("zakl");
        jQuery('#details_'+order_id).html('');
    }
}
function ShowRecommendations(order_id){
    // console.log(order_id);
    if (jQuery('#recom_'+order_id).hasClass("zakl")){
        jQuery('#inv_'+order_id).removeClass("zakl_active").addClass("zakl");
        jQuery('#recom_'+order_id).removeClass("zakl").addClass("zakl_active");
        jQuery.ajax({
            url: "/ajax_show_recommendations.php",
            data: "id="+  order_id,
            success: function(data){
                jQuery('#details_'+order_id).html(data);

            }

        });
    } else {
        jQuery('#recom_'+order_id).removeClass("zakl_active").addClass("zakl");
        jQuery('#details_'+order_id).html('');
    }
}
var curorderid=0;
var curstatusid=0;

document.addEventListener('DOMContentLoaded', function(){
    jQuery(document).on('change', '.select_usluga, .select_checklist, .select_shablon, .select_test', function () {
        var id= jQuery(this).attr('id');
        var material_id=id.replace('material_','');
        var usluga_id = jQuery(this).val();
        var select = $(this);
        // var checklist_id = jQuery('#material_' + material_id + '.select_checklist').val() || null;
        // var shablon_id = jQuery('#material_' + material_id + '.select_shablon').val() || null;
        // var test_id = jQuery('#material_' + material_id + '.select_test').val() || null;
        // ************
        // Определяем тип текущего селекта
        var currentSelectType = '';
        if (jQuery(this).hasClass('select_usluga')) {
            currentSelectType = 'usluga';
        } else if (jQuery(this).hasClass('select_checklist')) {
            currentSelectType = 'checklist';
        } else if (jQuery(this).hasClass('select_shablon')) {
            currentSelectType = 'shablon';
        } else if (jQuery(this).hasClass('select_test')) {
            currentSelectType = 'test';
        }
        // Получаем значение текущего селекта
        var currentValue = jQuery(this).val() || null;
        // Подготовим объект параметров, изначально все null
        var params = {
            material_id: material_id,
            // usluga_id: null,
            // checklist_id: null,
            // shablon_id: null,
            // test_id: null
        };

        // Установим значение только для того параметра, который изменился
        switch(currentSelectType) {
            case 'usluga':
                params.usluga_id = currentValue;
                break;
            case 'checklist':
                params.checklist_id = currentValue;
                break;
            case 'shablon':
                params.shablon_id = currentValue;
                break;
            case 'test':
                params.test_id = currentValue;
                break;
        }
        // Лог для отладки
        console.log('Material:', material_id, 'Changed:', currentSelectType, '=', currentValue);
        //console.log('Sending params:', params);
        // ************


        console.log(material_id+"/"+usluga_id);
        jQuery.ajax({
            url: '/front/ajax_usluga_for_material.php' ,
            type: "POST",
            data: params,
            // data: ({
            //     material_id: material_id,
            //     usluga_id: usluga_id,
            //     checklist_id: checklist_id,
            //     shablon_id: shablon_id,
            //     test_id: test_id
            // }),
            success: function(data){
                // jQuery('#span_material_'+material_id).html(data);
                jQuery('#select_'+currentSelectType+'_'+material_id).html(data);
                select.css('border', '2px solid green');
                showNotification('Данные обновлены.', 'success');
            },
            error: function(xhr, status, error) {
                showNotification('Ошибка при сохранении.', 'error');
            }
        });

    });

});

function ShowOrders (param){
    if (param=="opened"){
        jQuery("div[title='1']").show();
        jQuery("div[title='2']").hide();
        jQuery("div[title='4']").hide();
    } else if (param=="locked"){
        jQuery("div[title='1']").hide();
        jQuery("div[title='2']").show();
        jQuery("div[title='4']").hide();

    } else if (param=="moder"){
        jQuery("div[title='1']").hide();
        jQuery("div[title='2']").hide();
        jQuery("div[title='4']").show();
    } else {
        jQuery("div[title='1']").show();
        jQuery("div[title='2']").show();
        jQuery("div[title='4']").show();
    }

}

function OpenCabinetTabs() {
    var isPro = $('#user-data').data('pro');

    if (isPro === false) {
        $('.cabinet__menu-body').slideDown(200)
        $('.cabinet__menu-group').addClass('cabinet__menu-group--open')
    }
}
// Функция для отправки запроса
function sendNotReceivedCallEmail() {
    // Блокируем кнопку, чтобы избежать повторных нажатий
    const button = document.getElementById('phone_code_helper');
    
    if (button.disabled) {
        return; // Если кнопка уже заблокирована, выходим
    }
    
    // Сохраняем исходный текст кнопки
    const originalText = button.innerHTML;
    
    // Меняем текст и блокируем кнопку
    button.innerHTML = 'Отправка...';
    button.disabled = true;
    
    // Собираем данные для отправки (опционально)
    const data = {
        phone: document.querySelector('input[name="phone"]')?.value || 'не указан',
        user_id: document.querySelector('input[name="user_id"]')?.value || 'не указан',
        page_url: window.location.href,
        user_agent: navigator.userAgent,
        timestamp: new Date().toISOString()
    };
    
    // Отправляем запрос на сервер
    fetch('/back/send_not_received_call.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            // Успешная отправка
            button.innerHTML = '? Заявка отправлена';
            button.style.backgroundColor = '#53A351';
            button.style.color = 'white';
            
            // Показываем уведомление пользователю
            showNotification('Заявка отправлена. Оператор свяжется с вами c 9.00 до 18.00 (МСК).', 'success');
            
            // Возвращаем исходное состояние через 3 секунды
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.backgroundColor = '';
                button.style.color = '';
            }, 3000);
        } else {
            throw new Error(result.error || 'Ошибка отправки');
        }
    })
    .catch(error => {
        console.error('Ошибка:', error);
        button.innerHTML = '? Ошибка. Попробуйте еще раз';
        
        // Возвращаем исходное состояние через 3 секунды
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 3000);
        showNotification('Не удалось отправить заявку. Попробуйте позже.', 'warning');
    });
}
function applyScladFilter() {
    var section = jQuery('#sclad-filter-section').val();
    var type = jQuery('#sclad-filter-type').val();
    var visible = 0;
    jQuery('.sclad-card').each(function() {
        var cardSection = String(jQuery(this).data('section'));
        var cardStatus = jQuery(this).data('status');
        var show = (section === '' || cardSection === section) &&
                    (type === '' || cardStatus === type);
        jQuery(this).toggle(show);
        if (show) visible++;
    });
    var $noResults = jQuery('.sclad-cards .sclad-no-filter-results');
    if (visible === 0) {
        if ($noResults.length === 0) {
            jQuery('.sclad-cards').append('<div class="sclad-no-filter-results mt-3">Нет заявок по выбранным фильтрам</div>');
        } else {
            $noResults.show();
        }
    } else {
        $noResults.hide();
    }
}

// Функция загрузки данных по кнопке
$(function loadReplys() {
    if ($('.person_replies').length > 0) {
        let isLoading = false;
        let hasMoreData = true;
        let currentPage = 1;
        const rowsPerPage = 10;
        let isSearch = false;

        function loadMore() {
            var $btn = $('#uploadReplys');
            var $btnTop = $('#uploadReplysTop');
            var isSearchRequest = $btnTop.data('search-trigger') === true;
            
            if (isSearchRequest) {
                hasMoreData = true;
                $btnTop.data('search-trigger', false);
            }

            if (!isSearchRequest && (!hasMoreData || isLoading)) return;
            if (isLoading) return;
            
            $btn.hide();
            $('#loader').show();

            // Затеняем блок replies-body
            $('.replies-body').css({
                'opacity': '0.5',
                'pointer-events': 'none',
                'transition': 'opacity 0.3s ease'
            });

            var customerID = $('.cabinet__profile-link').data('customerid');
            if (!customerID) {
                console.error('CustomerID not found');
                $btn.hide();
                $('#loader').hide();
                $('.replies-body').css({
                    'opacity': '1',
                    'pointer-events': 'auto'
                });
                return;
            }

            isLoading = true;

            var params = {
                customerID: customerID,
                rowsPerPage: rowsPerPage
            };

            var $sourceBtn = isSearchRequest ? $btnTop : $btn;
            var dataAttrs = $sourceBtn[0].dataset;

            var paramMap = {
                'searchReplytype': 'replytype',
                'searchProektstatus': 'proektstatus',
                'searchPeriod': 'period',
                'searchProfessionalsection': 'professionalsection',
                'searchPfsid': 'pfsid'
            };

            $.each(paramMap, function(dataAttr, paramName) {
                var value = dataAttrs[dataAttr];
                params[paramName] = (value !== undefined && value !== '') ? value : null;
            });

            if (isSearchRequest) {
                params.page = 1;
                $btn.data('replys-page', 1);
                isSearch = true;
            } else {
                params.page = parseInt($btn.data('replys-page')) || 1;
            }

            currentPage = params.page;

            $.ajax({
                url: '/front/ajax_replies_load.php',
                type: 'GET',
                data: params,
                dataType: 'html',
                success: function(html) {
                    var htmlTrimmed = html.trim();
                    
                    if (isSearchRequest || isSearch) {
                        $('.replies-cards').empty();
                        
                        if (htmlTrimmed === '' || htmlTrimmed === '[]' || htmlTrimmed === 'null' || htmlTrimmed.length < 50) {
                            $('#replys-load-btn').html('<div class="replies-empty-message">Нет откликов по установленным параметрам</div>');
                            $('#uploadReplys').hide();
                            hasMoreData = false;
                        } else {
                            $('.replies-cards').html(html);
                            hasMoreData = true;
                            $('#replys-load-btn').html('<div class="btn full-green--btn" id="uploadReplys" data-replys-page="2">Показать еще</div>');
                            $('#uploadReplys').on('click', function() {
                                $('#uploadReplysTop').data('search-trigger', false);
                                loadMore();
                            });
                            $('#uploadReplys').show();
                        }
                        
                        isSearch = false;
                        
                    } else {
                        if (htmlTrimmed === '' || htmlTrimmed === '[]' || htmlTrimmed === 'null' || htmlTrimmed.length < 50) {
                            hasMoreData = false;
                            $('#replys-load-btn').html('<div style="cursor:default;">Показаны все отклики</div>');
                            $('#uploadReplys').hide();
                        } else {
                            $('.replies-cards').append(html);
                            var nextPage = parseInt($btn.data('replys-page')) + 1;
                            $btn.data('replys-page', nextPage);
                            $('#uploadReplys').show();
                        }
                    }

                    $('#loader').hide();
                    
                    // Убираем затенение
                    $('.replies-body').css({
                        'opacity': '1',
                        'pointer-events': 'auto'
                    });
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error:', error);
                    console.log('Params:', params);
                    $('#uploadReplys').show();
                    $('#loader').hide();
                    isSearch = false;
                    
                    // Убираем затенение при ошибке
                    $('.replies-body').css({
                        'opacity': '1',
                        'pointer-events': 'auto'
                    });
                },
                complete: function() {
                    isLoading = false;
                    $('#loader').hide();
                }
            });
        }

        $(document).on('click', '#uploadReplys', function() {
            $('#uploadReplysTop').data('search-trigger', false);
            loadMore();
        });

        $('#uploadReplysTop').on('click', function() {
            $(this).data('search-trigger', true);
            hasMoreData = true;
            isLoading = false;
            loadMore();
        });
    }
});

$('#professionalSection, #periodSelect, #proektstatusSelect, #replytypeSelect').on('change', function() {
    var attrName = $(this).attr('id').replace('Select', '');
    var attrData = 'data-search-' + attrName.toLowerCase();
    var selectedValue = $(this).val();
    $('#uploadReplys, #uploadReplysTop').attr(attrData, selectedValue);
    $('#uploadReplysTop').data('search-trigger', true);
});
$(document).on('click', '.replies-more', function () {
// $('.replies-section').on('click', '.replies-more', function () {
        var $offer = $(this).closest('.replies-offer');
        $offer.toggleClass('is-open');
        $(this).text($offer.hasClass('is-open') ? 'Свернуть' : 'Подробнее');
    });

/*PRO PAGE*/    
