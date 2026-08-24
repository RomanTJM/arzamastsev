if (typeof jQuery === 'undefined') {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = '/jscripts/jquery-3.4.1.min.js'; // Или локальный путь

    script.async = true;
    document.head.appendChild(script);

}

jQuery(document).ready(function($) {

    jQuery('.bottom_review').click ( function() { window.location= '../review/'; });
    jQuery('.bottom_review_city').click ( function() { window.location= 'review/'; });
    jQuery('.bottom_rating').click ( function() { window.location= '../rating/'; });
    jQuery('.bottom_rating_city').click ( function() { window.location= 'rating/'; });
    jQuery('.bottom_price-up').click ( function() { window.location= '../price-up/'; });
    jQuery('.bottom_price').click ( function() { window.location= '../price/'; });
    jQuery('.bottom_price_city').click ( function() { window.location= 'price/'; });

    $('.bottom_article').click ( function() {window.location= '/hrclub/stati/';});
    $('.bottom_school').click ( function() {window.location= '/hrclub/shkola-soiskatelej/';});
    $('.bottom_qna').click ( function() {window.location= '/hrclub/voprosy-i-otvety/';});
    $('.bottom_cases').click ( function() {window.location= '/hrclub/testy-igry/'; });
    $('.bottom_spetsnaz').click ( function() { window.location= '/acontents.php?aid=33'; });

    document.querySelectorAll('.nav-link--footer-link').forEach(function(element) {
        element.addEventListener('click', function() {
            var page = this.getAttribute('data-page');
            var custValue = this.getAttribute('data-cust');
            if (custValue) {
                window.location.href = '/' + page + '/?cust=' + custValue;
            } else {
                window.location.href = '/' + page + '/';
            }
        });
    });

});

var fired = false;
window.addEventListener('scroll', () => {
    if (fired === false) {
        fired = true;
        setTimeout(() => {
            // jQuery('.bottom_article').click ( function() {window.location= '/hrclub_search.php?sid=8';});
            // jQuery('.bottom_school').click ( function() {window.location= '/hrclub_search.php?sid=12';});
            // jQuery('.bottom_qna').click ( function() {window.location= '/hrclub_search.php?sid=5';});
            // jQuery('.bottom_cases').click ( function() {window.location= '/hrclub_search.php?sid=15'; });
            // jQuery('.bottom_spetsnaz').click ( function() { window.location= '/acontents.php?aid=33'; });
        }, 1000);
    }
    if (typeof lazy === 'function') {
        $('.lazy').lazy();
    }
    if (typeof load_user_benefits_data === 'function') {
        load_user_benefits_data();
    }

},{passive: true});

    (function() {
        var materialID = $('#ordermark_article:not(.phoenix-card #ordermark_article)').attr('orderid');
        // console.log('materil', materialID)
        var reading = 0;
        if (materialID && reading == 0) {
            $(window).scroll(function(){
                var wt = $(window).scrollTop();
                var wh = $(window).height();
                var et = $('.article_info_bottom').offset().top;
                var eh = $('.article_info_bottom').outerHeight();
                var dh = $(document).height();
                if ((wt + wh >= et || wh + wt == dh || eh + et < wh) && reading == 0 ){
                            reading = reading + 1;
                    jQuery.ajax({
                        url: "/ajax_update_reading.php",
                        type: "POST",
                        data: ({orderid:materialID}),
                        success: function(data){
                            // console.log(data);
                        }
                    })
                }
            });
        }
    })();
// Флаг: загружена ли уже капча
var captchaLoaded = false;
// 1. Событие: скролл страницы
$(window).on('scroll', function() {
    loadCaptcha();
});

// 2. Событие: движение мыши внутри ЛЮБОЙ формы
$('form').on('mousemove', function(e) {
    loadCaptcha();
});

// Опционально: также сработает при фокусе на поле формы (ещё надёжнее)
$('form').on('focusin', function() {
    loadCaptcha();
});

function loadCaptcha() {
    if (captchaLoaded) return;
    captchaLoaded = true;
    if ( $(`script[src^="/captcha.php?f=`).length == 0 ) {
        let script1 = document.createElement('script');
        if ($('#under_usluga').length == 1) {
            // script1.src = "/captcha.php?f=inline_form_zapros_usluga";
        } else if ($('.question-form').length == 1) {
            script1.src = "/captcha.php?f=inline_form_zapros_usluga-pro";
        } else if ($('#inline_form_zapros').length == 1) {
            script1.src = "/captcha.php?f=inline_form_zapros";
        }
        document.head.append(script1);
    }
}

/**
 * Функция для отображения уведомления
 * @param {string} message - Текст уведомления
 * @param {string} type - Тип уведомления: 'success', 'info', 'warning', 'error'. По умолчанию 'info'.
 * @param {number} duration - Время показа в миллисекундах. 0 - не исчезает автоматически. По умолчанию 5000.
 */
function showNotification(message, type = 'info', duration = 5000) {
    // Проверяем, существует ли контейнер, и если нет - создаём его
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        // Устанавливаем стили
        container.style.position = 'fixed';
        container.style.top = '20px';
        container.style.right = '20px';
        container.style.zIndex = '10000';
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.gap = '10px';

        // Вставляем контейнер в начало body
        // (можно также использовать document.body.prepend(container);)
        document.body.insertBefore(container, document.body.firstChild);
    }

    // Создаём элемент уведомления
    const notificationEl = document.createElement('div');
    notificationEl.className = `notification ${type}`; // Применяем базовый класс и тип

    // Создаём HTML-разметку уведомления
    notificationEl.innerHTML = `
    <div class="notification-content">${message}</div>
    <button class="notification-close">&times;</button>
  `;

    // Добавляем уведомление в контейнер
    container.appendChild(notificationEl);

    // Добавляем класс для анимации появления
    setTimeout(() => {
        notificationEl.classList.add('show');
    }, 10); // Небольшая задержка, чтобы браузер успел добавить элемент перед анимацией


    // Функция для закрытия уведомления
    function closeNotification() {
        // Удаляем обработчики, чтобы избежать утечек памяти
        const closeBtn = notificationEl.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.removeEventListener('click', closeNotification);
        }

        // Добавляем класс для анимации исчезновения
        notificationEl.classList.remove('show');
        notificationEl.classList.add('hide');

        // Удаляем элемент из DOM после завершения анимации
        notificationEl.addEventListener('animationend', function onAnimationEnd() {
            if (this.classList.contains('hide')) {
                this.removeEventListener('animationend', onAnimationEnd);
                if (this.parentNode) {
                    this.parentNode.removeChild(this);
                }
            }
        });
    }

    // Назначаем обработчик клика на крестик
    const closeBtn = notificationEl.querySelector('.notification-close');
    const errorCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('error_message='));
    if (errorCookie ) {
        document.cookie = 'error_message=; Max-Age=-1;';
    }
    closeBtn.addEventListener('click', closeNotification);

    // Автоматическое закрытие (если duration > 0)
    if (duration > 0) {
        setTimeout(closeNotification, duration);
    }
}

// --- Примеры использования ---
// showNotification('Операция выполнена успешно!', 'success');
// showNotification('Это информационное сообщение.', 'info');
// showNotification('Внимание! Что-то может пойти не так.', 'warning');
// showNotification('Произошла ошибка!', 'error', 0); // Не исчезает автоматически

