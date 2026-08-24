// error-logger.js
class ErrorLogger {
    constructor() {
        this.endpoint = '/back/log-error.php'; // Ваш endpoint для логирования
        this.init();
    }

    init() {
        // Ловим глобальные ошибки JavaScript
        window.addEventListener('error', (event) => {
            this.logError({
                type: 'unhandled_error',
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                stack: event.error?.stack,
                url: window.location.href,
                userAgent: navigator.userAgent
            });
        });

        // Ловим необработанные промисы
        window.addEventListener('unhandledrejection', (event) => {
            this.logError({
                type: 'unhandled_rejection',
                reason: event.reason?.message || event.reason,
                stack: event.reason?.stack,
                url: window.location.href
            });
        });

        // Ловим ошибки AJAX (jQuery)
        if (window.jQuery) {
            $(document).ajaxError((event, jqxhr, settings, error) => {
                this.logError({
                    type: 'ajax_error',
                    url: settings.url,
                    method: settings.type,
                    status: jqxhr.status,
                    error: error,
                    response: jqxhr.responseText?.substring(0, 500),
                    requestData: settings.data
                });
            });
        }
    }

    logError(errorData) {
        // Добавляем метаданные
        const logEntry = {
            ...errorData,
            timestamp: new Date().toISOString(),
            // userId: this.getUserId(), // если есть
            userId: window.currentUser, // если есть
            sessionId: sessionStorage.getItem('sessionId') || this.generateSessionId()
        };

        // Отправляем на сервер
        this.sendToServer(logEntry);

        // Можно также сохранять в localStorage для офлайн-логирования
        this.saveToLocalStorage(logEntry);

        if (typeof showNotification === 'function') {
            // showNotification('Произошла ошибка при загрузке страницы. Перезагрузите страницу.', 'error', 0);
        }
    }

    sendToServer(data) {
        // Используем navigator.sendBeacon для надежной отправки
        const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });

        if (navigator.sendBeacon) {
            navigator.sendBeacon(this.endpoint, blob);
        } else {
            // Fallback - обычный fetch
            fetch(this.endpoint, {
                method: 'POST',
                body: blob,
                keepalive: true // важно - не блокирует закрытие страницы
            }).catch(() => {
                // Если сеть недоступна, сохраняем для последующей отправки
                this.queueForRetry(data);
            });
        }
    }

    saveToLocalStorage(data) {
        const logs = JSON.parse(localStorage.getItem('errorLogs') || '[]');
        logs.push(data);
        if (logs.length > 100) logs.shift(); // лимит
        localStorage.setItem('errorLogs', JSON.stringify(logs));
    }

    generateSessionId() {
        const id = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('sessionId', id);
        return id;
    }

    getUserId() {

        window.currentUser = document.cookie
            .split('; ')
            .find(row => row.startsWith('customer'));
        window.currnetVisitor = document.cookie
            .split('; ')
            .find(row => row.startsWith('visitor='));
        // return window.currentUser?.id || null;
        return window.currentUser || window.currnetVisitor;
    }
}
window.currentUser = document.cookie
    .split('; ')
    .find(row => row.startsWith('customer'));
window.currnetVisitor = document.cookie
    .split('; ')
    .find(row => row.startsWith('visitor='));
// return window.currentUser?.id || null;
// console.log(window.currentUser||window.currnetVisitor)
// Инициализация
window.errorLogger = new ErrorLogger();