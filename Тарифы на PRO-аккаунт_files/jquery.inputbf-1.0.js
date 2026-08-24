/*!
 * jQuery Input Blur-Focus 1.0
 *
 * Copyright 2012, Alexander CSR <www.verstka.pro>
 * Dual licensed under the MIT or GPL Version 2 licenses.
 * http://jquery.org/license
 *
 * http://verstka.pro/notes/plagin-dlya-jquery-input-blur-focus.html
 */
(function($){
	
	var methods = {
		// Основной метод плагина
		init : function(options) {

			// Настройки
			settings = {
				FocusClass : 'focus', // Класс, который будет добавлен при фокусе
				PassVisible : false // Видимость пароля
			}

			if (options)
				$.extend(settings, options);
			
			return this.each(function(){
				
				var $this = $(this),
						$data = $this.data();
			
			  // Определяем видимость пароля в зависимости от настроек
		  	$data.visible = ($data.visible == undefined) ? settings.PassVisible : $data.visible;
				
				// Отключаем автозаполнение воизбежание неприятностей
				$this.attr('autocomplete', 'off');
				
				// Обрабатываем поле с паролем только если для него установлена настройка видимости текста
				if ($this.attr('type') == 'password' && $data.visible == true) {
					
					var InputClass = ($this.attr('class') == undefined) ? '' : $this.attr('class')+' ',
							ValueDefault = $this.val();
							
					// В поле-клон копируем классы (на всякий случай) и текст оригинала,
					// вставляем клон после оригинала
					$('<input type="text" value="'+ValueDefault+'" class="'+InputClass+'clone" />').insertAfter($this);
					
					// Прячем оригинал
					$this.hide().addClass(settings.FocusClass);
					
					// При фокусе на клон прячем его,
					// убираем текст оригинала, показываем его и ставим фокус
					$('.clone').focus(function(){
						$(this).hide()
									 .prev().val('')
									 				.show()
													.focus();
					});
					// Если фокус уходит с оригинала, и пользователь ничего не ввёл, показываем опять клон
					// Иначе оставляем пароль закрытым
					$this.blur(function(){
						if ($this.val() == '')
					  	$this.hide()
									 .next().show();
					});
				}
				
				// Обрабатываем все остальные поля
				else {
					$this.focus(function(){
						// Если это первый фокус, записываем значение по умлочанию
						if ($data.ValueDefault == undefined)
							$data.ValueDefault = $this.val();
						// Удаляем значение, если это первый фокус,
						// или если пользователь ничего не ввёл (ввёл значение по умолчанию)
						if ($data.ValueBlured == undefined || $data.ValueBlured == $data.ValueDefault)
							$this.val('').addClass(settings.FocusClass);
					}).blur(function(){
						// Если пользователь ничего не ввёл, возвращаем всё как было
						var cache = $this.val();
						if (cache == '')
							$this.val($data.ValueDefault)
									 .removeClass(settings.FocusClass)
									 .removeData('ValueBlured');
						// Иначе запоминаем введённый текст для сравнение с умолчанием при следующем фокусе
						else
							$data.ValueBlured = cache;
					});
				}
				
			});
			
		}
		
	};
	
	// Инициализируем
	$.fn.inputBF = function(method) {

		if ( methods[method] ) {
			return methods[method].apply(this, Array.prototype.slice.call(arguments, 1));
		} else if (typeof method === 'object' || !method) {
			return methods.init.apply(this, arguments);
		}   

	};

})(jQuery);