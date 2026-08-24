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


var curorderid=0;
var curstatusid=0;

document.addEventListener('DOMContentLoaded', function(){
  

});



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
$(document).ready(function() {
    // Инициализация
    var tariffManager = {
        init: function() {
            this.bindEvents();
        },
        

        
        bindEvents: function() {
            // Клик по кнопкам скидок
            $('.container-tarifs .discount-btn').on('click', function() {
                var $btn = $(this);
                var discountType = $btn.data('discount-type') || '';
                var userId = parseInt($btn.data('user-id')) || 0;
                var btnActionID = parseInt($btn.data('tarif-action-id')) || 0;
                 $('#tarif-action-id').val(btnActionID);
                $('.discount-btn').removeClass('active');
                $btn.addClass('active');
                
                // Обновляем цены
                tariffManager.updatePrices(discountType, userId, btnActionID);
            });
            
            // При изменении радио-кнопки тарифа
            $('.tariff-radio').on('change', function() {
                
                // console.log('Выбран тариф ID:', $(this).val());
            });
        },
        
        updatePrices: function(discountType, userId, btnActionID) {
            // var tarifActionId = $('#tarif-action-id').val();
            var tarifActionId = btnActionID;
            // Показываем загрузку
            $('.container-tarifs .hr-rates__price').each(function() {
                var $price = $(this);
                $price.data('original-html', $price.html());
                $price.html('<span style="color: #999;">Загрузка...</span>');
            });
            
            // Формируем URL
            var params = new URLSearchParams();
            if (userId > 0) params.append('user_id', userId);
            // if (discountType && discountType !== 'default') params.append('discount_type', discountType);
            params.append('discount_type', discountType);
            if (tarifActionId) params.append('tarif_action_id', tarifActionId);
            
            // Выполняем AJAX-запрос
            $.ajax({
                url: '/ajax_tariffs.php?' + params.toString(),
                type: 'GET',
                dataType: 'json',
                success: function(data) {
                    if (data.success) {
                        tariffManager.applyPrices(data);
                        tariffManager.showDiscountNotice(data.discount_text);
                    } else {
                        tariffManager.showError('Ошибка загрузки цен');
                    }
                },
                error: function() {
                    tariffManager.showError('Не удалось загрузить цены');
                    // Восстанавливаем старые цены
                    $('.container-tarifs .hr-rates__price').each(function() {
                        var original = $(this).data('original-html');
                        if (original) {
                            $(this).html(original);
                            $(this).removeData('original-html');
                        }
                    });
                }
            });
        },
        
        applyPrices: function(data) {
            var discount = data.discount;
            var tariffs = data.tariffs;
            var discount_name = data.discount_name ?? '';
            
            // Обновляем цены
            $('.container-tarifs .hr-rates__price').each(function() {
                var $price = $(this);
                var tarifId = $price.data('tarif-id');
                
                if (tarifId && tariffs[tarifId]) {
                    var tariff = tariffs[tarifId];
                    var price = tariff.price;
                    var skidka = tariff.skidka;
                    var discounted = tariff.discounted;
                    // console.log('tariff '+ tariffs[tarifId], price, discounted, skidka)
                    // Обновляем HTML цены
                    if (discounted) {
                    var html = '';
                    if (skidka > 0) {
                        html = '<span class="new_price">' + (typeof discounted === 'number' ? discounted.toLocaleString('ru-RU') : discounted)  + ' ₽</span>' +
                        '<span class="old_price">' + (typeof price === 'number' ? price.toLocaleString('ru-RU') : price) + ' ₽</span> ';
                    } else {
                        html = (typeof discounted === 'number' ? discounted.toLocaleString('ru-RU') : discounted) + ' ₽';
                    }
                    $price.html(html);
                    }
                    
                    // Обновляем data-атрибуты у элемента price
                    $price.data('discount', skidka);
                    $price.data('price', discounted);
                    $price.attr('data-discount', skidka);
                    $price.attr('data-price', discounted);
                    
                    // Обновляем data-атрибуты у радио-кнопки
                    var $radio = $price.closest('.form-check').find('.tariff-radio');
                    if ($radio.length) {
                        $radio.data('price', discounted);
                        $radio.data('discount', skidka);
                        $radio.attr('data-price', discounted);
                        $radio.attr('data-discount', skidka);
                        $radio.attr('data-oldprice', price);
                        // Обновляем value если нужно
                        // $radio.val(tarifId);
                    }
                    
                    // Обновляем цену в label (если есть отдельный элемент)
                    var $label = $price.closest('.hr-rates__form-label');
                    if ($label.length) {
                        // Можно добавить дополнительную логику
                    }
                }
            });
            
            // Обновляем кнопки "Купить"
            $('.hr-rates__btn').not('.hr-rates__btn-free').each(function() {
                var $btn = $(this);
                var groupKey = $btn.attr('param');
                
                // Находим максимальную скидку для этой группы
                var maxSkidka = 0;
                var $item = $btn.closest('.hr-rates__item');
                
                $item.find('.container-tarifs .hr-rates__price').each(function() {
                    var skidka = $(this).data('discount') || 0;
                    if (skidka > maxSkidka) maxSkidka = skidka;
                });
                
                // Также проверяем радио-кнопки
                $item.find('.tariff-radio').each(function() {
                    var skidka = $(this).data('discount') || 0;
                    if (skidka > maxSkidka) maxSkidka = skidka;
                });
                
                var text = 'Купить';
                if (maxSkidka > 0) {
                    text += ' со скидкой ' + maxSkidka + '%';
                }
                $btn.text(text);
            });
            
            // Обновляем скрытое поле с текущей скидкой
            if ($('#current-discount').length) {
                $('#current-discount').val(discount);
                if (discount_name) {
                    $('#current-discount').attr('name', discount_name);
                }
            }
        },
        
        showDiscountNotice: function(text) {
            
            if (text) {
                var $notice = $('<div class="discount-notice" >' + text + '</div>');
                $('#discount-notice').html($notice);
                showNotification('Применена скидка ' + text, 'info');
            } else {
                $('#discount-notice').html('');
            }
        },
        
        showError: function(message) {
            var $error = $('<div class="error-message" style="display: none; color: #dc2626; padding: 12px; background: #fee2e2; border-radius: 8px; margin: 10px auto; max-width: 600px; text-align: center;">' + message + '</div>');
            $('.container').prepend($error);
            $error.slideDown();
            
            setTimeout(function() {
                $error.slideUp(function() {
                    $(this).remove();
                });
            }, 5000);
        }
    };
    
    // Инициализация
    tariffManager.init();
    
    // Делаем доступным глобально
    window.tariffManager = tariffManager;
});