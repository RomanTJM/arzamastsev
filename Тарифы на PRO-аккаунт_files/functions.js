var $ = jQuery.noConflict();
jQuery(document).ready(function() {

    var ActiveBlog = 1;
    // hamburger menu
    var forEach = function (t, o, r) {
        if ("[object Object]" === Object.prototype.toString.call(t))
            for (var c in t) Object.prototype.hasOwnProperty.call(t, c) && o.call(r, t[c], c, t);
        else
            for (var e = 0, l = t.length; l > e; e++) o.call(r, t[e], e, t)
    };

    var hamburgers = document.querySelectorAll(".hamburger");
    if (hamburgers.length > 0) {
        forEach(hamburgers, function (hamburger) {
            hamburger.addEventListener("click", function () {
                this.classList.toggle("is-active");
            });
        });
    }
    // nav mobile
    jQuery(".nav_mobile").click(function () {
        jQuery(".head_line_inner").toggleClass("head_line_inner_act");
        jQuery(".hl_menu").slideToggle(300);
        jQuery("body").toggleClass("overflow");
        return false;
    });
    // accordion ysl
    jQuery(".cml_block li > a").click(function () {
        jQuery(this).parent("li").find(".cml_href").slideToggle(320);
        jQuery(this).parent("li").toggleClass('cml_act');
        return false;
    });
    // tab
    jQuery(".iom_list").not(":first").hide();
    jQuery(".index_otz_mobile .tab").click(function () {
        jQuery(".index_otz_mobile .tab").removeClass("iom_act").eq(jQuery(this).index()).addClass("iom_act");
        jQuery(".iom_list").hide().eq(jQuery(this).index()).fadeIn()
    }).eq(0).addClass("iom_act");

    /*        
    var content_width=jQuery('#main_content').width();
    var scroll_width=jQuery('.shapka').width()-content_width;
    var was_fixed=0;
    jQuery('.shapka').width(content_width);
    //jQuery('.shapka').css('padding-left',scroll_width);
    if (jQuery('.how_to_start').length>0){
     var how_to_start_y =(jQuery('.how_to_start').offset().top-80); 
     }
    jQuery('.body').scroll(function(){
      console.log("IN");  
      var top = jQuery(this).scrollTop();
      if (top>75){
        jQuery('.shapka').show();
        jQuery('#profile_menu_mobile').hide();
        } else {
        jQuery('.shapka').hide();    
        }
      
      if (jQuery('.how_to_start').length>0){
      if (top>how_to_start_y){
        jQuery('.how_to_start').addClass("right_fixed");
        was_fixed =1;        
        } 
      if (top<how_to_start_y){
        if (was_fixed==1){
        jQuery('.how_to_start').removeClass("right_fixed"); 
        }   
            }
        }
        
      });
    */
    jQuery(window).scroll(function () {
        var top = jQuery(this).scrollTop();
        if (top > 75) {
            if (window.location.pathname !== '/add_service.php') {
                jQuery('.shapka').show();
            }
            // jQuery('.shapka').show();
        } else {
            jQuery('.shapka').hide();
        }
    });

    //    jQuery('.all a').on('click', function (){
    //                    jQuery(this).parent('li').siblings('li').toggleClass('d-none');
    //                    return false;
    //                });

    jQuery('.accordion-button').click(function (e) {
        e.preventDefault();
        jQuery(this).next('ul').slideToggle(320);

    });

    jQuery('.catalog_promo-pict-wrap').click(function (e) {
        e.preventDefault();
        var custid = jQuery(this).attr("custid");
        document.location.href = '/profile/' + custid + '/';
    });

    jQuery('#city_id').click(function () {
        cur_city = jQuery(this).val();
        if (cur_city == 0) {
            jQuery.ajax({
                url: "/ajax_show_cities_in_form.php",
                success: function (data) {
                    jQuery('#city_id').html(data);
                }
            });
        }
    });
    jQuery('#uslugi_cityid').click(function () {
        var alias = jQuery(this).attr("param");
        var curcity = jQuery(this).attr("curcity");
        var taggroupid = jQuery(this).attr("taggroupid");
        console.log(alias, taggroupid);
        jQuery.ajax({
            url: "/ajax_show_cities_for_uslugi.php",
            type: "POST",
            data: "alias=" + alias + "&curcity=" + curcity + "&taggroupid=" + taggroupid,
            success: function (data) {
                jQuery('#uslugi_cityid').html(data);
            }
        });
    });
    jQuery('.town-page #select_cities').click(function (e) {
        var alias = jQuery(this).attr("param");
        var curcity = jQuery(this).attr("curcity");
        var taggroupid = jQuery(this).attr("taggroupid");
        var dropDownList = jQuery('.dropdown-menu', this);
        console.log(jQuery('.dropdown-menu', this).html('<div>321</div>'));
        // console.log(alias, taggroupid);
        jQuery.ajax({
            url: "/ajax_show_cities_for_uslugi.php",
            type: "POST",
            data: "alias=" + alias + "&curcity=" + curcity + "&taggroupid=" + taggroupid + "&newcity=newcity",
            success: function (data) {
                console.log(jQuery('.dropdown-menu', this), data);
                dropDownList.html(data)
            }
        });
    });
    jQuery('#next_button').click(function () {
        OldActiveBlog = ActiveBlog;
        ActiveBlog = ActiveBlog + 1;
        var sql_params = jQuery('input[name=conditions]').val();
        var template = jQuery('input[name=template_type]').val();
        var count_orders_in_select = jQuery('input[name=count_orders_in_select]').val();
        var cust_array = jQuery('input[name=customers_array]').val();
        //console.log("cust_array="+cust_array);
        // jQuery("#content" + OldActiveBlog).html('<center><img src="/images/preloader.gif" width="40" height="40"></center>');
        $('#content' + ActiveBlog).after('<center><img src="/images/preloader.gif" width="40" height="40"></center>')
        jQuery.ajax({
            url: "/ajax_show_next_orders.php?template=" + template + "&count=" + count_orders_in_select + "&params=" + sql_params + "&p=" + ActiveBlog + "&cust_array=" + cust_array,
            cache: false,
            success: function (html) {
                // jQuery("#content" + OldActiveBlog).html(html);
                $('#content' + OldActiveBlog).after(html);
            }
        });
        window.setTimeout(function () {
            load_user_benefits_data();
            // $('.lazy').lazy();
        }, 500);
        $('.lazy').lazy();
    });

    jQuery('.icon_pro').click(function () {
        window.location = "/pro.php";
    });
    $('.review_link').click(function (e) {
        // var link = e.target.dataset.reviewLink
        var link = $(this).data('reviewLink')
        // console.log(e.target, "/profile/"+link+"#review_block");
        window.location = "/profile/" + link + "/#reviews_block";
    });
    // $('.top_item_user_name').click(function (e) {
    $(document).on('click', '.top_item_user_name', function (e) {
        console.log(e.target.dataset)
        var link = e.target.dataset.profileLink;
        if (link) {
            if (link.includes('reviews_block')) {
                window.location = "/profile/" + link;
            } else {
                window.location = "/profile/" + link + "/";
            }
        }
    });
    $('.new-orders-person-name').click(function (e) {
        var link = e.target.dataset.profileLink;
        if (link) {
            if (link.includes('reviews_block')) {
                window.location = "/profile/" + link;
            } else {
                window.location = "/profile/" + link + "/";
            }
        }
    });
    $('.top_promo_user_name').click(function (e) {
        var link = e.target.dataset.profileLink;
        if (link) {
            window.location = "/profile/" + link + "/";
        }
    });
    $('.top_item_user_name-link').click(function (e) {
        var link = e.target.dataset.profileLink;
        if (link) {
            window.location = "/profile/" + link + "/";
        }
    });
    $('.js-user-name').click(function (e) {
        var link = e.target.dataset.profileLink;
        console.log(e.target)
        if (link) {
            if (link.includes('reviews_block')) {
                window.location = "/profile/" + link;
            } else {
                window.location = "/profile/" + link + "/";
            }
        }
    });
    $('.js-user-name-review').click(function (e) {
        var link = e.target.dataset.profileLink;
        console.log(e.target.dataset)
        if (link) {
            window.location = "/profile/" + link + "/";
        }
    });
    $('.discuss_block_user_name').click(function (e) {
        var link = e.target.dataset.profileLink;
        if (link) {
            window.location = "/profile/" + link + "/";
        }
    });
    $('.js-usluga-order-top').click(function (e) {
        console.log(e.target.dataset);
        var link = e.target.dataset.ordertopLink;
        if (link) {
            window.location = "/" + link + "/";
        }
    });
    $('.usluga-order-top').click(function (e) {
        console.log(e.target.dataset);
        var link = e.target.dataset.ordertopLink;
        if (link) {
            window.location = "/" + link + "/";
        }
    });
    jQuery('.icon-top100').click(function () {
        window.location = "/top100.php";
    });

    jQuery('.icon_hr_club').click(function () {
        window.location = "/hrclub/";
    });

    jQuery('.icon_hrtop30').click(function () {
        window.location = "/hrclub_top30.php";
    });

    jQuery('.icon_spetsnaz').click(function () {
        window.location = "/acontents.php?aid=33";
    });

    /*  jQuery('.button-slide-white').click ( function() {
          ShowModal('zakaz', 'Отправьте Ваш запрос');
          });
   */
    jQuery('input[type=text],input[type=password], textarea').inputBF({
        FocusClass: 'focus',
        PassVisible: true
    });

    jQuery('td[name=index_plashka]').click(function () {
        var link = jQuery(this).children('a').attr('href');
        window.location = link;
    });
    jQuery('td[name=order_plashka]').click(function () {
        window.location = "/add_tender.php";
    });

    jQuery('td[name=usluga_plashka]').click(function () {
        var aid = jQuery(this).attr('aid');
        if (aid) {
            window.location = "/acontents.php?aid=" + aid;
        } else {
            window.location = "/in_agensy.php";
        }

    });

    jQuery('.shapka_search_btn_mobile').click(function (e) {
        e.preventDefault();
        var search = jQuery('#livesearch').val();
        if (search !== '') {
            window.location = "/uslugi/?ps=0&search=" + search;
        }
    });

    jQuery('#count_reviews').click(function () {
        window.location = "#reviews";
    });


    jQuery('.filter_list-open').on('click', function (e) {
        e.preventDefault();
        jQuery(this).toggleClass('active');
        jQuery('.filter_list-area').slideToggle('fast');
    });
    jQuery('.catalog_result_sort-item i').on('click', function (e) {
        e.preventDefault();
        jQuery(this).toggleClass('active');
        jQuery('.catalog_result_sort-item-list').slideToggle('fast');
    });
    /*jQuery('.filter_list-area a').on('click', function (e) {
        e.preventDefault();
        let activeSection = jQuery(this).text();
        jQuery('.filter_list-open').text(activeSection);
        jQuery(this).parent().slideUp('fast');
    });
    */
    jQuery('.catalog_result_sort-item-list a').on('click', function (e) {
        e.preventDefault();
        let activeSort = jQuery(this).text();
        jQuery('.catalog_result_sort-item i').text(activeSort);
        jQuery(this).parent().slideUp('fast');
    });

    jQuery('#show_all_uslugi').click(function (e) {
        e.preventDefault();
        jQuery('#all_uslugi').show();
        jQuery(this).hide();
        jQuery('#button_add').hide();
        jQuery('#button_add_2').show();
    });

    jQuery('#show_all_services').click(function (e) {
        e.preventDefault();
        jQuery('#other_services').show();
        jQuery(this).hide();
    });

    jQuery('[id^=show_all_services]').click(function (e) {
        e.preventDefault();
        var id = $(this).attr("id");
        var cifra = id.replace('show_all_services', '');
        jQuery('#other_services' + cifra).show();
        jQuery(this).hide();
    });

    jQuery('#show_all_hide_services').click(function (e) {
        e.preventDefault();
        jQuery('#hide_services').show();
        jQuery(this).hide();
    });

    jQuery('#show_catalog_hide_services, #show_catalog_dop_hide_services').click(function (e) {
        if ($(this).html().includes('Еще услуги') || $(this).html() == 'Еще' ) {
            $(this).parent().find('.right_subgroups').toggle();
            jQuery(this).html('Свернуть');
        } else {
            $(this).parent().find('.right_subgroups').toggle();
            jQuery(this).html('Еще услуги');
        }
    });

    jQuery('#show_all_materials').click(function (e) {
        e.preventDefault();
        jQuery('#other_materials').show();
        jQuery(this).hide();
    });
    jQuery('#show_all_stati').click(function (e) {
        e.preventDefault();
        jQuery('#other_stati').show();
        jQuery(this).hide();
    });
    jQuery('[id^=show_all_stati]').click(function (e) {
        e.preventDefault();
        var id = $(this).attr("id");
        var cifra = id.replace('show_all_stati', '');
        jQuery('#other_stati' + cifra).show();
        jQuery(this).hide();
    });

    jQuery('#add_review_button').click(function (e) {
        e.preventDefault()
        jQuery(this).tab('show');
        dn = jQuery('#add_review_form').offset().top - 100;
        jQuery('html, body').animate({scrollTop: dn}, 1000);
    });
    /*
    jQuery('a[name=modal]').click( function(e) {
            e.preventDefault();
            var type = jQuery(this).attr('param');
            var zagolovok = jQuery(this).attr('zagolovok');
            var order_id = jQuery(this).attr('data-order');
            var rct = jQuery(this).attr('data-rct');

            ShowModal(type, zagolovok, order_id, rct);
        });
    */

    jQuery('.pf-left,.pf-left-active').click(function (e) {
        e.preventDefault();
        //jQuery('a[class^=pf-left]').removeClass("pf-left-active").addClass("pf-left");
        //jQuery(this).removeClass("pf-left").addClass("pf-left-active");
        jQuery('[id^=pf-left-]').hide();
        var href = jQuery(this).attr('href');
        pf_id = href.replace('#', '');
        jQuery('#pf-left-' + pf_id).show();
    });


    // Событие клик, происходит при нажатии кнопки с классом .button
    jQuery("a[name=modal],button[name=modal]").click(function () {
        var type = jQuery(this).attr('data-param');
        var zagolovok = jQuery(this).attr('data-zagolovok');
        //var type = jQuery(this).attr('param');
        //var zagolovok = jQuery(this).attr('zagolovok');
        var order_id = jQuery(this).attr('data-order');
        var rct = jQuery(this).attr('data-rct');
        var stroka_get = jQuery(this).attr('data-get');

        /*
        if(jQuery(".modal_window").css("display")=='block')
        {
          jQuery(".modal_window").fadeOut();
          jQuery("#mask").fadeOut();
             jQuery(".body").css("overflow", "auto");
        }
        */
        // ShowModal(type, zagolovok, order_id, rct, stroka_get);
        ShowModal(type, zagolovok,buttonName=zagolovok, order_id, rct, stroka_get);

    });
    /*
    jQuery(".modal_window,.close").click(function(){
                jQuery(".modal_window").fadeOut();
                jQuery("#mask").fadeOut();
                jQuery(".window").hide();
                   jQuery(".body").css("overflow", "auto");
    });
    */

    jQuery(".infog").click(function (event) {
        event.stopPropagation();

    });

    jQuery('input[name=faceid]').click(function () {
        var faceid = jQuery(this).val();
        //console.log(faceid);
        if (faceid == 2) {
            jQuery('#profile_company_block').show();
            jQuery('#profile_education_block').hide();
        } else {
            jQuery('#profile_company_block').hide();
            jQuery('#profile_education_block').show();
        }
        jQuery('#FrazaRezume').html(FrazaRezume[faceid]);
        jQuery('#FrazaStrong').html(FrazaStrong[faceid]);
        jQuery('#FrazaTask').html(FrazaTask[faceid]);
        jQuery('#FrazaKtoVy').html(FrazaKtoVy[faceid]);
    });


    //accordion $
    /*
    jQuery(".ql_name").click(function(){
        jQuery(this).next(".ql_content").slideToggle(320);
        return false;
    });
    */
    /*
       jQuery('.close').click( function (e) {
           e.preventDefault();
           jQuery('#mask').hide();
           jQuery('.window').hide();
           document.body.style.overflow="auto";

       });
   */
    jQuery('#button_get_info').click(function (e) {
        e.preventDefault();
        jQuery('#message4').hide();
        email = jQuery('input[name=email10]').val();
        isclub = jQuery('input[name=isclub]').val();

        if (!isValidEmailAddress(email)) {
            jQuery('#message4').show();
            jQuery('#message4').html('Укажите корректный e-mail');

        } else {
            tagid = "";
            bonus = "";
            jQuery('input[name=more_info]:checked').each(function () {
                if (tagid == "") {
                    tagid = jQuery(this).val();
                } else {
                    tagid = tagid + "," + jQuery(this).val();
                }
            });
            jQuery('input[name=bonus]:checked').each(function () {
                if (bonus == "") {
                    bonus = jQuery(this).val();
                } else {
                    bonus = bonus + "," + jQuery(this).val();
                }
            });
            jQuery('#forma-more-info').html('<img src="/images/preloader.gif" width="40" height="40">');

    //console.log(isclub+ " | " + tagid+" | "+bonus);
            jQuery.ajax({
                url: '/ajax_more_info.php',
                type: "POST",
                data: "isclub=" + isclub + "&email=" + email + "&taggroupsid=" + tagid + "&bonus=" + bonus,
                success: function (data) {
                    jQuery('#forma-more-info').html(data);
                }

            });
            //console.log("taggroupsid="+tagid+"&bonus"+bonus);
        }
    });

    jQuery('.zapros_pro').click(function (e) {
        e.preventDefault();
        var parentid = jQuery(this).parent().attr('id');
        var cifra = jQuery(this).attr('cifra');
        console.log(parentid + ' ' + cifra);
        jQuery('#' + parentid).html("Подождите...");

        jQuery.ajax({
            url: '/ajax_zapros_na_pro.php',
            type: "POST",
            data: "cifra=" + cifra,
            success: function (data) {
                jQuery('#' + parentid).html(data);
            }
        });

    });

    jQuery('.zapros_pro_sclad').click(function (e) {
        e.preventDefault();
        var parentid = jQuery(this).parent().attr('id');
        var cifra = jQuery(this).attr('cifra');
        jQuery('#' + parentid).html("Подождите...");

        jQuery.ajax({
            url: '/ajax_zapros_na_pro_3.php',
            type: "POST",
            data: "cifra=" + cifra,
            success: function (data) {
                jQuery('#' + parentid).html(data);
            }
        });

    });

    jQuery('.a_zapros_pro a').click(function (e) {
        e.preventDefault();

        jQuery(".a_zapros_pro").html("[Подождите...]");
        jQuery.ajax({
            url: '/ajax_zapros_na_pro_2.php',
            type: "POST",
            data: "cifra=1",
            success: function (data) {
                jQuery(".a_zapros_pro").html("[" + data + "]");
            }
        });

    });

    jQuery('.lenta_item').click(function (e) {
        e.preventDefault();
        jQuery('.lenta_active_item').removeClass("lenta_active_item").addClass("lenta_item");
        jQuery(this).removeClass("lenta_item").addClass("lenta_active_item");
        var filtr = jQuery(this).attr('filtr');
        //alert(filtr);
        if (window.location.pathname == '/person/') {
            jQuery.ajax({
                url: '/front/ajax_lenta.php',
                data: "filtr=" + filtr,
                success: function (data) {
                    jQuery('#lenta').html(data);
                }
            });
        }
    });

    jQuery('#mask').click(function () {
        jQuery(this).hide();
        jQuery('.window').hide();
        document.body.style.overflow = "auto";
    });


    jQuery('#new_events').hover(function () {
        // jQuery('#event_content').html('<img src="/images/preloader.gif" width="40" height="40" vspace="20">');
        jQuery('#event_window').show();
        jQuery.ajax({
            url: '/ajax_change_lastviewlenta.php'
        });

    }, function () {
        jQuery('#event_window').hide();
    });

    jQuery('.last_event').click(function () {
        window.location = "/person/";
    });


    jQuery('#ask').click(function () {
        ShowModal('question', 'Задайте свой вопрос');
    });

    jQuery('.claim').click(function () {
        var chid = jQuery(this).attr("chid");
        ShowModal('claim', 'Отказ от заказа', '', '', 'chid=' + chid);
    });

    jQuery('#review').click(function () {
        ShowModal('review', 'Оставьте свой отзыв');
    });


    jQuery('#errmsg').click(function () {
        ShowModal('errmsg', 'Сообщение об ошибке');
    });
    jQuery('#addtender').click(function () {
        window.location = "/add_tender.php";
    });

    jQuery('#arrow_down').hover(function () {
        jQuery('#profile_menu').show();
        //console.log('asdff');
    }, function () {
        jQuery('#profile_menu').hide();
    });

    jQuery('#arrow_down2').click(function () {

        if (jQuery("#profile_menu_mobile").css("display") == 'none') {
            var parentPos = jQuery(this).offset();
            var Profile_menu = jQuery('#profile_menu_mobile').offset();
            var MenuContent = jQuery('#profile_menu').html();
            jQuery('#profile_menu_mobile').html(MenuContent);
            //console.log(Profile_menu.left+'|'+Profile_menu.top);
            //jQuery('#profile_menu').css({display:'block !important',position:'absolute',left:200, top:30});
            jQuery('#profile_menu_mobile').show();
        } else {
            jQuery('#profile_menu_mobile').hide();
            console.log("HIDE");
        }
        console.log(jQuery("#profile_menu_mobile").css("display"));
    });

    jQuery('a.menu_act').click(function (e) {
        e.preventDefault();
    });


    

    jQuery('.agentstvo-submenu').hover(function () {
        var nomer = jQuery(this).attr("data-nomer");
        jQuery('#acontents_menu_' + nomer).show();
    }, function () {
        var nomer = jQuery(this).attr("data-nomer");

        window.setTimeout(function () {
            if (jQuery('#acontents_menu_' + nomer + ':hover').length == 0) {
                jQuery('#acontents_menu_' + nomer).hide();
            }
        }, 100);
    });

    //////////////  Отзывы на главной /////////////////////

    jQuery("#executants").click(function () {
        jQuery("#executants_reviews").show();
        jQuery("#customers_reviews").hide();

        jQuery("#executants").removeClass("lenta_item_index");
        jQuery("#executants").addClass("lenta_active_item_index");

        jQuery("#customers").removeClass("lenta_active_item_index");
        jQuery("#customers").addClass("lenta_item_index");

    });
    jQuery("#customers").click(function () {
        jQuery("#executants_reviews").hide();
        jQuery("#customers_reviews").show();

        jQuery("#customers").removeClass("lenta_item_index");
        jQuery("#customers").addClass("lenta_active_item_index");

        jQuery("#executants").removeClass("lenta_active_item_index");
        jQuery("#executants").addClass("lenta_item_index");

    });


    /////////// Список заказов на главной /////////////////////////
    /*
    jQuery("div.new-orders.white.white-bb, div.new-orders.white.new-orders-pro").mouseover(function(){
        //console.log(jQuery(this).hasClass("is-send"));

        if(jQuery(this).hasClass("is-send")==false){
       jQuery(this).removeClass("white").addClass("orange");
       jQuery("span.new-orders-respond",this).addClass("not-show");
       jQuery("span.new-orders-button",this).removeClass("not-show");
       }
       }).mouseout(function(){
          jQuery(this).removeClass("orange").addClass("white");
          jQuery("span.new-orders-respond",this).removeClass("not-show");
          jQuery("span.new-orders-button",this).addClass("not-show");
    });
    */

    /////////// Список услуг в результатах поиска /////////////////////////
    /*
    jQuery("div.new-orders-search.white.white-bb,div.new-orders-search.white.new-orders-pro").mouseover(function(){
       jQuery(this).removeClass("white").addClass("orange");
        jQuery("span.new-orders-respond",this).addClass("not-show");
       jQuery("span.new-orders-button",this).removeClass("not-show");
       }).mouseout(function(){
          jQuery(this).removeClass("orange").addClass("white");
          jQuery("span.new-orders-respond",this).removeClass("not-show");
          jQuery("span.new-orders-button",this).addClass("not-show");
    });
    */
    ///////////// поиск ///////////////////////

    jQuery('.search-ul li').click(function () {
        var ot = jQuery(this).attr("ot");
        /*
                jQuery(".search-ul li").each(function (i) {
                    jQuery(this).removeClass("search-li-active");
                    //jQuery(this).addClass("search-li-active");
                });
                jQuery(this).addClass("search-li-active");
                ;

        */
        jQuery("#seachform input[name=ot]").val(ot)
        if (ot == 3) {
            jQuery("#seachform").attr("action", "hrclub_search.php");
        }
        var word = jQuery("#seachform input[name=w]").val();
        if (word == 'Например, тренинг персонала') {
            jQuery("#seachform input[name=w]").val('');
        }
        jQuery("#seachform").submit();

    });

    jQuery('#advanced_search').click(function () {
        //alert(jQuery(this).css("display"));
        if (jQuery("#advanced_search_div").css("display") == 'none') {
            jQuery("#advanced_search_div").show();
            jQuery('#advanced_search').html('<span>Скрыть дополнительные параметры</span>');
            jQuery('#advanced_search').css("background", "url(images/blue_arrow_down.png) no-repeat 100% 50%");
        } else {
            jQuery("#advanced_search_div").hide();
            jQuery('#advanced_search').html('<span>Расширенный поиск</span>');
            jQuery('#advanced_search').css("background", "url(images/blue_arrow_right.png) no-repeat 100% 50%");
        }
    });

    jQuery('.mobile_blog_menu').click(function () {
        //alert(jQuery(this).css("display"));
        if (jQuery(".blog_menu").css("display") == 'none') {
            jQuery(".blog_menu").show();
            jQuery('.mobile_blog_menu').html('Скрыть подразделы');
            jQuery('.mobile_blog_menu').css("background", "url(images/arrow_up_small_2.png) no-repeat 90% 50%");
        } else {
            jQuery(".blog_menu").hide();
            jQuery('.mobile_blog_menu').html('Открыть подразделы');
            jQuery('.mobile_blog_menu').css("background", "url(images/arrow_down_small_2.png) no-repeat 90% 50%");
        }
    });


    jQuery('#search-order-button').click(function () {
        if (jQuery(this).css("cursor") == "pointer") {
            var csid = jQuery('#search-order-button').attr("data-csid");
            if (csid == 0) {
                window.location = "/add_tender.php";
            } else if (csid == 2) {
                ShowModal('registry', 'Регистрация', '', 1);
            } else if (csid == 1) {
                //if(jQuery('input[type=checkbox]:checked').length>7)
                //{
                //  ShowModalFree('Обычный аккаунт дает право оправить не более 7 приглашений!<p align="center"><a href="pro.php">Включить PRO</a></p>', 'Отправить приглашение');
                //       }else{
                ShowModal('send_invitation', 'Отправить приглашение');
                //}
            } else if (csid == 111111) {
                ShowModal('send_invitation', 'Отправить приглашение');
            }

        } else {
            ShowModalFree('Выберите услугу!', 'Отправить приглашение');
        }
    });

    var count = 0;
    jQuery('input:checkbox.checkbox-search').change(function (e, a) {
        if (this.checked) {
            count += a ? -1 : 1;
        } else {
            count += a ? 1 : -1;
        }
        var csid = jQuery('#search-order-button').attr("data-csid");
        if (csid == 0) {
            //window.location = "add_tender.php";
        } else if (csid == 2) {
            ShowModal('registry', 'Регистрация', '', 1);
        } else if (csid == 1) {
            //if(count>7)
            //{
            //  ShowModalFree('Обычный аккаунт дает право оправить не более 7 приглашений!<p align="center"><a href="pro.php">Включить PRO</a></p>', 'Отправить приглашение');
            //}
        }
    });

    jQuery('#checkall').change(function () {
        if (jQuery(this).prop('checked')) {
            jQuery('input[type="checkbox"]').prop('checked', true);
        } else {
            jQuery('input[type="checkbox"]').prop('checked', false);
        }
    });

    jQuery('.dop_option').change(function () {
        var url = jQuery(location).attr('href');
        var qstring = jQuery(location).attr('search');
        var v_args = location.search.substring(1).split("&");
        var hvost = "";
        var name = jQuery(this).attr('name');
        //console.log(name);
        if (jQuery(this).prop('checked')) {

            if (qstring) {
                if (qstring.indexOf("fraza") > 0) {
                    url = url.replace(qstring, "");
                    hvost = '?' + name + '=1';
                } else {
                    hvost = '&' + name + '=1';
                }
            } else {
                hvost = '?' + name + '=1';
            }

        } else {
            url = url.replace(qstring, "");
            //console.log(url);
            if (v_args.length > 1) {
                hvost = qstring.replace(name + '=1', '');
                hvost = hvost.replace('&&', '&');
                hvost = hvost.replace('?&', '?');

            }

        }
        //console.log (url+hvost);
        window.location = url + hvost;
    });

    jQuery("div.new-orders-search input:checkbox").change(function () {
    //var count_all = jQuery('input[type="checkbox"]').length;
        var count_checked = jQuery('input[type="checkbox"]:checked').length;
    //alert(count_all+' = '+count_checked);
        if (count_checked > 0) {
            jQuery('#search-order-button').css("background", "url(images/button_order.png) no-repeat");
            jQuery('#search-order-button').css("cursor", "pointer");
        } else {
            jQuery('#search-order-button').css("background", "url(images/button_order_grey.png) no-repeat");
            jQuery('#search-order-button').css("cursor", "default");
        }
    });

    jQuery('.cities,.cities_select').change(function () {
        var url = jQuery(':selected', this).val();
        window.location = url;
    });

    jQuery('#select_sort').change(function () {
        var sort = jQuery(this).val();
        var curlink = jQuery(this).attr("data-link");
        var sorted = jQuery(this).attr("data-sorted");
        var page = jQuery(this).attr("data-page");

        if (curlink.substr(-1) == "?") {
            var link = curlink + 'sort=' + sort;
        } else {
            var link = curlink + '&sort=' + sort;
        }
        if (sorted) {
            link = link + '&sorted=' + sorted;
        }
        if (page) {
            link = link + '&page=' + page;
        }
        window.location = link;
        //alert(link);

    });


    jQuery('#select_ps').change(function () {
        var ps_id = jQuery(this).val();
        jQuery.ajax({
            url: '/ajax_taggroups.php',
            data: "psid=" + ps_id,
            success: function (data) {
                jQuery('#select_tg').html(data);
                jQuery('#select_subtg').html("<option value='0'>Все подкатегории</option>");
            }
        });

    });

    jQuery('#select_tg').change(function () {
        var tg_id = jQuery(this).val();

        jQuery.ajax({
            url: '/ajax_taggroups.php',
            data: "tgid=" + tg_id,
            success: function (data) {
                jQuery('#select_subtg').html(data);
            }
        });

    });

    jQuery("#seachform input[name=w]").click(function () {
        jQuery(this).val('');
    });

    jQuery("#seachform select[name=ot]").change(function () {
        var ot = jQuery(this).val();
        if (ot == 1) {
            jQuery('#select_tg').hide();
            jQuery('#select_subtg').hide();
            jQuery('.podskaz').hide();
        } else {
            jQuery('#select_tg').show();
            jQuery('#select_subtg').show();
            jQuery('.podskaz').show();
        }
    });

    jQuery('#index_search').click(function () {
        var word = jQuery("#seachform input[name=w]").val();
        var ot = jQuery("#seachform select[name=ot]").val();
        if (word == 'Например, тренинг персонала' || word == 'Точная фраза для поиска (необязательно)') {
            jQuery("#seachform input[name=w]").val('');
        }
        if (ot == 1) {
            jQuery("#seachform select[name=tg]").val('0');
            jQuery("#seachform select[name=subtg]").val('0');
        }
        jQuery("#seachform").submit();
    });

    jQuery('#index_search_new').click(function () {
        var word = jQuery("#seachform input[name=search]").val();
        var path = "/uslugi/";
        var path2 = jQuery(':selected', '#select_ps_index').data('attr');
        if (path2) {
            path = path + path2 + '/';
        }
        if (word != '') {
            jQuery("#seachform").submit();
        } else {
            window.location = path;
        }

        //
    });
    jQuery("#seachform input[name=search]").on('keydown', function(e) {
        if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            jQuery('#index_search_new').click();
        }
    });
    jQuery(".livesearch").on('keydown', function(e) {
        if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            var word = jQuery("#livesearch").val();
            var path = "/uslugi/?search=";
            console.log(word.length)
            if (word.length > 5) {
                window.location = path+word;
            }
        }
    });

    jQuery('.button-lupa').click(function () {
        var word = jQuery("#seachword input[name=w]").val();
        if (word == 'Поиск по всем заказам') {
            //ShowModalFree('Вы не ввели посковое слово!', 'Поиск');
            jQuery("#seachword input[name=w]").val('');
            //}else{

        }
        jQuery("#seachform_small").submit();
    });

    jQuery('.subtopics_div').mouseover(function () {
        jQuery(this).children('.alert_budget').show();
    })
        .mouseout(function () {
            jQuery(this).children('.alert_budget').hide();
        });

    jQuery('#nextpart').click(function (e) {
        e.preventDefault();
        jQuery(this).hide();
        jQuery(this).next('span').show();
    });


//// форма поиска на hrclub
    /*jQuery('#hr-club-search td').click( function() {
        var serv_id=jQuery(this).attr("data-serv");

        jQuery("#hr-club-search td").each(function(){
            jQuery(this).removeClass("hr-club-search-active").addClass("hr-club-search");
            jQuery(this).find('div').css("visibility","hidden");
        });
        jQuery(this).removeClass("hr-club-search").addClass("hr-club-search-active");
        jQuery(this).find('div').css("visibility","visible");
       if(serv_id!=11 && serv_id!=14)
       {
         jQuery("#select_city option[value='0']").prop("selected", true);
         jQuery('#form_city').hide();
         jQuery('#form_text').width('90%');
       }else{
         jQuery('#form_city').show();
         jQuery('#form_text').width('60%');
       }
    });


    jQuery('#hr-club-search td').hover( function() {
        var serv_id=jQuery(this).attr("data-serv");

        jQuery("#hr-club-search td").each(function(){
            jQuery(this).removeClass("hr-club-search-active").addClass("hr-club-search");
            jQuery(this).find('div').css("visibility","hidden");
        });
        jQuery(this).removeClass("hr-club-search").addClass("hr-club-search-active");
        jQuery(this).find('div').css("visibility","visible");

    });

    */
    jQuery('#hrclub_serach_button').click(function () {
        var serv_id = 0;
        jQuery("#hr-club-search td").each(function () {
            if (jQuery(this).hasClass("hr-club-search-active")) {
                serv_id = jQuery(this).attr("data-serv");
            }

        });
        jQuery("input[name=sid]").val(serv_id);

        var word = jQuery("input[name=w]").val();
        if (word == 'Например, подбор менеджеров по продажам') {
            jQuery("input[name=w]").val('');
            //ShowModalFree('Вы не ввели посковое слово!', 'Поиск');
            //}else{

        }
        jQuery("#seachform").submit();
    });

    jQuery('.div-close').click(function (e) {
        jQuery('.thank-reg').hide();
    });


    //// Обратный звонок
    jQuery('#callback').click(function () {
        var phone = jQuery("#phonenum input[name=phone]").val();
        if (phone.length == 0) {
            ShowModalFree('Укажите телефон!', 'Обратный звонок');
            //alert('Укажите телефон!');
            jQuery("#phonenum input[name=phone]").focus();
            return false;
        } else {
            jQuery("#phonenum input[name=phone]").val('');

            jQuery.post("/ajax_call_me.php", {action: "call_phone", n: phone}, function (data) {
                //alert(data);
                if (data.indexOf('done') + 1) {
                    ShowModalFree('Ваша заявка принята!', 'Обратный звонок');
                    //alert("Ваша заявка принята!");
                } else {
                    ShowModalFree('Проблема с отправкой!', 'Обратный звонок');
                    //alert("Проблема с отправкой!");

                }
                //return error;
            });
            //if(error==1)
            //{
            //return false;
            //}else{
            //return true;
            //}     		    
            return true;
        }
    });

    // Заявка - Мне нравится
    jQuery('#ordermark').click(function () {
        var cust = jQuery(this).attr("data-cust");
        var countlike = jQuery(this).attr("data-count");
        if (cust == "no") {
            //alert("Надо авторизоваться!");
            jQuery('#modal_window').modal('show');
            ShowModal('enter', 'Вход');
        } else if (cust == "liked" || cust == "send") {
            jQuery('#modal_window').modal('show');
            ShowModalFree('Вы уже оценили заявку', 'Оценка заявки');
        } else if (cust == "author") {
            jQuery('#modal_window').modal('show');
            ShowModalFree('Вы автор заявки', 'Оценка заявки');
        } else {
            orderid = jQuery(this).attr("orderid");
            jQuery('#ordermark').html('<img src="/images/preloader20x20.gif" width="20" height="20" hspace="45">');
            jQuery.ajax({
                url: "/ordermark_ajax.php",
                type: "POST",
                data: ({action: "ordermark", orderid: orderid}),
                dataType: "json",
                success: function (data) {

                    //console.log(data["StopByLimit"]);
                    //ShowModalFree(data["LIKE"], 'Оценка заявки');
                    if (data["StopByLimit"] == 1) {
                        jQuery('#ordermark').html('Превышен лимит оценок в сутки');
                    } else {
                        countlike++;

                        jQuery('#liketext').html('<img src="/images/preloader20x20.gif" width="20" height="20" hspace="45">');
                        jQuery('.order-liked-content').html(data["USER"]);
                        jQuery('.order-liked-top').html("Понравилось " + countlike + " пользователям");
                        jQuery('#ordermark').attr("data-cust", "send");
                        jQuery('#ordermark').attr("data-count", countlike);
                        jQuery('#ordermark').html('Мне <span id=\"liketext\"></span> <img src=\"images/icon-like.png\" border=\"0\" width=\"13\" height=\"11\" /> <span id=\"countlike\">' + countlike + '</span>');
                        jQuery('#liketext').html('понравилась');
                        jQuery('#countlike').html(countlike);
                    }

                }
            });

        }
    });


    jQuery('#ordermark').hover(function () {


        var input = jQuery("#ordermark");
        var offset = input.offset();

        var x = offset.left + 15;
        var y = offset.top - jQuery('#order_liked').height() + 20;

        //alert(jQuery('#order_liked').height());
        jQuery('#order_liked').show();
        jQuery("#order_liked").offset({
            left: x,
            top: y
        });

    }, function () {
        jQuery('#order_liked').hide();

    });

    // материал - Мне нравится
    jQuery('.ordermark_article').click(function () {
        var cust = jQuery(this).attr("data-cust");
        var countlike = jQuery(this).attr("data-count");

        var phoenic_card = $(this).closest('.phoenix-card');



        if (cust == "no") {
            jQuery('#modal_window').modal('show');
            showNotification('Войдите на сайт, чтобы поставить оценку.', 'warning');
            ShowModal('enter', 'Вход');
        } else if (cust == "liked" || cust == "send") {
            showNotification('Вы уже оценили этот материал.', 'warning');
            // jQuery('#modal_window').modal('show');
            // ShowModalFree('Вы уже оценили заявку', 'Оценка заявки');
        } else if (cust == "author") {
            showNotification('Вы автор этого материала.', 'warning');
            // jQuery('#modal_window').modal('show');
            // ShowModalFree('Вы автор заявки', 'Оценка заявки');
        } else {
            orderid = jQuery(this).attr("orderid");
            // jQuery('.ordermark_article').html("...");
            $(this).html("...");

            jQuery.ajax({
                url: "/ordermark_ajax.php",
                type: "POST",
                data: ({action: "ordermark", orderid: orderid}),
                dataType: "json",
                success: function (data) {
                    if (data["StopByLimit"] == 1) {
                        jQuery('.ordermark_article').html('Превышен лимит оценок в сутки');
                    } else {
                            countlike++;
                        if (phoenic_card.length > 0) {
                            $(this).html('<img src="/images/article_num_like-click_ico.png">')
                            $(this).closest('.article_num_like.article_dop_info_text').html(countlike)
                        } else {
                            jQuery('.ordermark_article').attr("data-cust", "send");
                            jQuery('.ordermark_article').attr("data-count", countlike);
                            jQuery('.ordermark_article').html(countlike);
                            jQuery('.ordermark_article').css({"background-image": 'url("/images/article_num_like-click_ico.png")'});
                        }
                    }
                }
            });
        }
    });

    // Заявка - Закладки
    jQuery('td#selectedorder').click(function () {
        var cust = jQuery(this).attr("cust");
        var countselected = jQuery(this).attr("count");

        if (cust == "no") {
            jQuery('#modal_window').modal('show');
            ShowModal('enter', 'Вход');
        } else if (cust == "liked") {
            orderid = jQuery(this).attr("orderid");
            jQuery.post("/selected_ajax.php", {action: "del", orderid: orderid}, function (mess) {

                jQuery('#selectedtext').html('В закладки');
                countselected--;
                jQuery('#countselected').html(countselected);
                jQuery("td#selectedorder").attr("cust", "yes");
                jQuery("td#selectedorder").attr("count", countselected);
                //ShowModalFree(mess, 'Закладки');
            });
        } else {
            orderid = jQuery(this).attr("orderid");
            jQuery.post("/selected_ajax.php", {action: "add", orderid: orderid}, function (mess) {

                jQuery('#selectedtext').html('Убрать из закладок');
                countselected++;
                jQuery('#countselected').html(countselected);
                jQuery("td#selectedorder").attr('cust', 'liked');
                jQuery("td#selectedorder").attr('count', countselected);
                //ShowModalFree(mess, 'Закладки');
            });
        }

    });

    // для страницы материалов
    jQuery('#selectedorder1').click(function () {
        var cust = jQuery(this).attr("cust");
        var countselected = jQuery(this).attr("count");

        if (cust == "no") {
            jQuery('#modal_window').modal('show');
            ShowModal('enter', 'Вход');
        } else if (cust == "liked") {
            orderid = jQuery(this).attr("orderid");
            jQuery.post("/selected_ajax.php", {action: "del", orderid: orderid}, function (mess) {
                countselected--;
                jQuery('#countselected').html(countselected);
                jQuery('#selectedorder1').css({"background-image": 'url("/images/article_num_favorite.png")'});
                jQuery("#selectedorder1").attr("cust", "yes");
                jQuery("#selectedorder1").attr("count", countselected);
            });
        } else {
            orderid = jQuery(this).attr("orderid");
            jQuery.post("/selected_ajax.php", {action: "add", orderid: orderid}, function (mess) {
                countselected++;
                jQuery('#countselected').html(countselected);
                jQuery('#selectedorder1').css({"background-image": 'url("/images/article_num_favorite_click.png")'});
                jQuery("#selectedorder1").attr('cust', 'liked');
                jQuery("#selectedorder1").attr('count', countselected);
            });
        }

    });


    // Комментарий - полезно
    jQuery('.isgood').click(function () {
        var countlike = jQuery(this).attr("data-count");
        var id = this.id;
        var commentid = id.replace('comment', '');

        jQuery(this).html('<img src="/images/preloader56x18.gif" width="56" height="18">');

        jQuery.ajax({
            url: "/ajax_good_comment.php",
            type: "POST",
            data: ({commentid: commentid}),
            success: function (data) {
                console.log(data);
                if (data.indexOf('YES') + 1) {
                    countlike++;
                    jQuery('#comment' + commentid).hide();
                    jQuery('#countgoods_' + commentid).html(countlike);
                    //if (countlike==1) {
                    //    jQuery('#countgoods_'+commentid).html("1 считает ответ полезным");
                    //     }else{
                    // jQuery('#countgoods_'+commentid).html(countlike+" считают ответ полезным");
                    // }

                } else {
                    jQuery('#comment' + commentid).html('Оценка уже была');

                }


            }
        });
    });
    // Комментарий - полезно4
    jQuery('.isgood4').click(function () {
        var countlike = jQuery(this).attr("data-count");
        var id = this.id;
        var commentid = id.replace('commentLike', '');
        var serviceid = $('.nav-scroller__items .nav-scroller__item_active').data('serv');
        jQuery(this).html('<img src="/images/preloader56x18.gif" width="20" height="18">');
        jQuery.ajax({
            url: "/ajax_good_comment.php",
            type: "POST",
            data: ({commentid: commentid, serviceid: serviceid}),
            success: function (data) {
                console.log(data);
                if (data.indexOf('YES') + 1) {
                    countlike++;
                    if ($('.article-wrap')) {
                        jQuery('#commentLike' + commentid).css({"background-image": 'url("/images/article_num_like-click_ico.svg")'});
                    } else {
                        jQuery('#commentLike' + commentid).css({"background-image": 'url("/images/article_num_like-click_ico.png")'});
                    }
                    jQuery('#commentLike' + commentid).html(countlike);
                } else {
                    showNotification('Вы ранее уже поставили лайк.', 'warning');
                    // jQuery('#commentLike' + commentid).html('Вы уже поставили лайк');
                }
            }
        });
    });

    // Порядок сортировки услуг
    jQuery('.order_sorting').focusout(function () {
        var name = jQuery(this).attr("name");
        var orderid = name.replace('order_sorting_', '');
        var sorting = jQuery(this).val();
        jQuery(this).parent().html('<img src="/images/preloader20x20.gif" width="20" height="20">');

        jQuery.ajax({
            url: "/ajax_set_order_sorting.php",
            type: "POST",
            data: ({orderid: orderid, sorting: sorting}),
            success: function (data) {
                //console.log(data);
                jQuery('#order_sorting_' + orderid).html(data);
            }
        });
    });

    // Сервис - полное описание
    jQuery('.service-full').click(function () {
        jQuery('#service-full').show();
        jQuery('#service-anounce').hide();
        jQuery(this).css("cursor", "default");
        jQuery(this).css("border-bottom", "2px solid #74bf75");
        jQuery(".service-anounce").css("cursor", "pointer");
        jQuery(".service-anounce").css("border-bottom", "2px solid #ebecee");
    });

    // Сервис - анонс
    jQuery('.service-anounce').click(function () {
        jQuery('#service-anounce').show();
        jQuery('#service-full').hide();
        jQuery(this).css("cursor", "default");
        jQuery(this).css("border-bottom", "2px solid #74bf75");
        jQuery(".service-full").css("cursor", "pointer");
        jQuery(".service-full").css("border-bottom", "2px solid #ebecee");
    });

    //jQuery('tr.top100').click( function() { 
    //var iserid=jQuery(this).attr("data-user");
    //document.location.href='profile.php?userid='+iserid;

    //}); 

    jQuery('input,textarea').focus(function () {
        jQuery(this).data('placeholder', jQuery(this).attr('placeholder'))
        jQuery(this).attr('placeholder', '');
    });
    jQuery('input,textarea').blur(function () {
        jQuery(this).attr('placeholder', jQuery(this).data('placeholder'));
    });
        
    jQuery(".search_result").hover(function(){
        jQuery(".livesearch").blur(); //Убираем фокус с input
    });
    
    jQuery("#krestik").click(function(){
        jQuery(this).hide();
        jQuery("#podskazki_top").fadeOut();
        });
    jQuery("#krestik_catalog").click(function(){
        jQuery(this).hide();
        jQuery("#podskazki").fadeOut();
        });  

    jQuery("button[id^='personMessageIn_']").click(function(){
        var linkID = this.id; 
        var messageID =linkID.replace('personMessageIn_',''); 
        
        if(messageID){
            jQuery.ajax({  
                    url: "/ajax_message_add.php" ,
                    type: "POST",  
                    data: {'mid':messageID},
                    success: function(data){  
                        //console.log(data);
                        if (parseInt(data)>0) {                            
                            jQuery("#knopki_"+messageID).hide();
                            jQuery("#contacts_"+messageID).show();
                        } else {
                            jQuery("[id^=knopki_]").hide();
                            jQuery("#knopki_"+messageID).html("<i>Вы исчерпали лимит контактов</i>");
                            jQuery("#knopki_"+messageID).show();
                            jQuery("#contacts_"+messageID).show();
                            }
                    } 
            }); 
        }
    }); 

    
    jQuery("a[id^='take_light_']").click(function(){
        var linkID = this.id; 
        var messagescladID =linkID.replace('take_light_',''); 
        jQuery('#knopki_'+messagescladID).html("<div class='alert-warning p-2'>Подключите pro на месяц и больше, чтобы брать эти заказы</div>");
        jQuery('#his_contacts_'+messagescladID).hide();
    });
    
    jQuery('#expertsButtom').click( function() {        
        jQuery("#expertsToggle").slideToggle();
        if (jQuery("#expertsToggle").css('display') == 'none')
        {
           jQuery('#expertsButtom').show();
        }else{
            jQuery('#expertsButtom').hide(); 
        }
    });
    jQuery('.experts-close').click( function() {        
        jQuery("#expertsToggle").slideToggle();        
        if (jQuery("#expertsToggle").css('display') == 'none')
        {
           jQuery('#expertsButtom').hide();
        }else{
            jQuery('#expertsButtom').show(); 
        }
    });
    jQuery('#expertsSub').click( function() { 
        var revews = jQuery("input#exp_with_revews:checked").val();
        var experience = jQuery("input#exp_experience:checked").val();
        var city_id = jQuery("#exp_city_id option:selected").val();
        var budjet_id = jQuery("#exp_budjet_id option:selected").val();
        var email = jQuery("input#exp_email").val();
        var phone = jQuery("input#exp_phone").val();
        var group_id = jQuery("input#exp_group_id").val();
        var error = 0;
        jQuery(".experts-input").css("border-color", "#cdcdcd");
        if(!isValidEmailAddress(email)){
              error = 1;     
              jQuery("input#exp_email").css("border-color", "#a94442");
        }
        if (typeof(revews) == "undefined") { 
          revews=0;  
        } 
        if (typeof(experience) == "undefined") { 
          experience=0;  
        }   
        if(error == 0){
            jQuery("#expertsSub").html('<img src="/images/preloader.gif" width="40" height="40">');
            jQuery.ajax({  
                    url: "/ajax_experts.php",  
                    type: "POST",
                    data: "revews="+revews +"&experience="+experience +"&city_id="+city_id +"&budjet_id="+budjet_id +"&email="+email +"&phone="+phone+"&group_id="+group_id,
                    success: function(data){                       
                      console.log(data);
                      //jQuery(".experts-fix").hide();
                      jQuery("#expertsToggle").hide();
                      jQuery(".experts-fix-line-content-right").hide();                      
                      jQuery(".experts-fix-line-content-left").html("Ваш запрос принят!");
                    } 
             }); 
        }    
    }); 
    
    /*    
    jQuery.datepicker.regional['ru'] = { 
            closeText: 'Закрыть', 
            prevText: '&#x3c;Пред', 
            nextText: 'След&#x3e;', 
            currentText: 'Сегодня', 
            monthNames: ['Январь','Февраль','Март','Апрель','Май','Июнь', 'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'], 
            monthNamesShort: ['Янв','Фев','Мар','Апр','Май','Июн', 'Июл','Авг','Сен','Окт','Ноя','Дек'], 
            dayNames: ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'], 
            dayNamesShort: ['вск','пнд','втр','срд','чтв','птн','сбт'], 
            dayNamesMin: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], 
            dateFormat: 'dd.mm.yy', 
            firstDay: 1, 
            isRTL: false
    }; 

    jQuery.datepicker.setDefaults(jQuery.datepicker.regional['ru']);
        jQuery("#datepicker").datepicker({
            showOn: "both",
            buttonImage:"/images/icon_calendar.png",
            buttonImageOnly: true,
            buttonText: "Выберите дату",
            onSelect: function() {
            jQuery('#ui-datepicker-div').hide();
            }
            }); 
            
    */
    jQuery('input#is_done').change(function(){
    var phone_is_checked=jQuery('input[name=phone_is_checked]').val();
    
        if(jQuery(this).is(':checked') && phone_is_checked==1)
    //if(jQuery(this).is(':checked'))
    {
            jQuery('#button_zapros').attr("disabled", false);  
            jQuery('#button_zapros').removeClass("disable"); 
    } else {
            jQuery('#button_zapros').attr("disabled", true);
            jQuery('#button_zapros').addClass("disable");   
    }
            
    }); 
 
 
    jQuery('.send_contact').click(function(e){
            e.preventDefault();
            reply_id=jQuery(this).attr("orderreplyid");
            //console.log(reply_id);
            var ParentDiv=jQuery(this).parent().get(0);
            jQuery(ParentDiv).html('<span class=\"after_action\">Отправляются...</span>');
            jQuery.ajax({
                url:'/ajax_send_inv.php',
                type:"POST",
                data:'action=send_inv&reply_id='+reply_id,
                success:function(data){
                    
                    if (data.indexOf('done') + 1 ) {				        
                        jQuery('#rplid_'+reply_id).html('<span class=\"after_action\">Контакты отправлены</span>');
                        return true;                        
                        }else if(data.indexOf('duble') + 1 ){                         
                        jQuery('#rplid_'+reply_id).html('<span class=\"after_action\">Возможно, Вы уже отправляли приглашение на эту услугу!</span>');                         
                        return false;                     
                        }else{
                        jQuery('#rplid_'+reply_id).html('<span class=\"after_action\">'+data+'</span>');    
                        return false;          
                        }               
                    } 
            }); 
    });   
 
    jQuery('#add_service [id ^= slidetext]').focus( function() {   
            // jQuery(this).val(' ');
            var id=jQuery(this).attr('id');
            var nomer=id.replace('slidetext','');
            // var editorNum = 'editor'+nomer;
            // var editorNew =  new Jodit(document.getElementById(id));
                var editorNew =  Jodit.make(document.getElementById(id), {
                
                "spellcheck": true,
                // "triggerChangeEvent": true,
                "imageDefaultWidth": "100%",
                "uploader": {
                    "insertImageAsBase64URI": false,
                    // "insertImageAsBase64URI": true,
                    "link": false,
                    "imagesExtensions": ["jpg", "png", "jpeg", "svg", "webp"],
                    "format": "json",
                    "method": "POST",
                    "url" : "/upload_img2.php",
                    "defaultHandlerSuccess": function (data, resp) {
                        var i,
                            field = 'files';
                        // if (data['sources'][field] && data['sources'][field].length) {
                        console.log('insertImage', data.sources.baseurl, data['sources'][field].length)
                        // for (i = 0; i < data['sources'][field].length; i += 1) {
                        this.s.insertImage(data.sources.baseurl + data['sources'][field]['file']);
                        // }
                        // }
                    },
                    "getMessage": function (resp) {
                        // console.log('resp.msg', resp, resp.data.sources.msg)
                        alert('Можно размещать только файлы jpg, png, svg весом не более 2 Мб. Рекомендуем использовать в названии латиницу без пробелов.')
                        // return resp.msg;
                    },
                },
                
                "askBeforePasteFromWord": false,
                "processPasteFromWord": false,
                "defaultActionOnPasteFromWord": 'insert_clear_html',

                "askBeforePasteHTML": true,
                "memorizeChoiceWhenPasteFragment": true,
                "processPasteHTML": true,
                "nl2brInPlainText": true,
                "pasteExcludeStripTags": Jodit.atom(['br', 'p', 'ul', 'li', 'b', 'u', 'i', 'b', 'em', 'u']),
                "pasteHTMLActionList": Jodit.atom([
                    // { value: Jodit.constants.INSERT_AS_HTML, text: 'Keep' },
                    // { value: Jodit.constants.INSERT_AS_TEXT, text: 'Insert as Text' },
                    { value: Jodit.constants.INSERT_ONLY_TEXT, text: 'Insert only Text' }
                ]),
                
                "disablePlugins": "powered-by-jodit,class-span,ai-assistant,add-new-line,clipboard,color,delete-command,dtd,enter,file,focus,font,fullsize,hotkeys,iframe,indent,inline-popup,media,mobile,paste-storage,preview,print,search,video,wrap-nodes,xpath,symbols,speech-recognize,select,select-cells,key-arrow-outside,about,link, source",
                "events": {
                    afterInsertImage: function(ev){
                    // console.log(ev);
                        // Jodit.modules.resize_small_img(ev, "editor");
                    },
                },
        });
    //         //var theClass = jQuery(this).attr('class');
    //         //var nomer = theClass.replace('person_resume','');
    //         //nomer = nomer.replace(' form-control','');
    //         //nomer = nomer.replace(' focus','');
    //         ShowTiny (id);
    //         // myArray[nomer]=1;
        // console.log('editor', editorNew); 
    });

    jQuery('.popup-gallery').each(function() {    	
            jQuery(this).magnificPopup({
            type: 'image',
            delegate: 'div',
            closeOnContentClick: true,
            closeBtnInside: false,
            fixedContentPos: true,
            mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
            gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0,1] // Will preload 0 - before current, and 1 after the current image
            },
            image: {
            verticalFit: true
            },
            zoom: {
            enabled: true,
            duration: 300 // don't foget to change the duration also in CSS
            }
        });
    });
  
    jQuery('.diplom-gallery').each(function() {    	
            jQuery(this).magnificPopup({
            type: 'ajax',
            delegate: 'a',
            closeOnContentClick: true,
            closeBtnInside: false,
            fixedContentPos: true,
            mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
            gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0,1] // Will preload 0 - before current, and 1 after the current image
            },
            
        });
    });
  
  jQuery('.hr-rates__btn').click(function(){
    var nomer=jQuery(this).attr("param");
    var tarifid=jQuery('input[name=tarif-'+nomer+']:checked').val();
    var newTariffs = $('.discount-buttons').length;
    if (jQuery('input[name=person]').val()) {
        dobavka="&id="+jQuery('input[name=person]').val();
        } else if (nomer==1 && jQuery('input[name=discount]').val()) {
        dobavka="&discount="+jQuery('input[name=discount]').val();
        } else if (nomer==1 && jQuery('input[name=discount_sclad]').val()) {
        dobavka="&discount_sclad="+jQuery('input[name=discount_sclad]').val();
        }else if ( jQuery('input[name=discount_reward]').val()) {
        dobavka="&discount_reward="+jQuery('input[name=discount_reward]').val();
        }else if ( jQuery('input[name=discount_crm]').val()) {
        dobavka="&discount_crm="+jQuery('input[name=discount_crm]').val();
        }else if ( jQuery('input[name=discount_person]').val()) {
        dobavka="&discount_person="+jQuery('input[name=discount_person]').val();
        } else {
        dobavka="";    
            }
    
    const hasTest = window.location.search.indexOf('test=');
    
    if (hasTest == 1 || newTariffs == 1) {
        // Параметр test есть в URL
        console.log("/buy.php?tarif="+tarifid+dobavka, hasTest);
    } else {
        window.location= "/buy.php?tarif="+tarifid+dobavka;
    }
  });
  
    jQuery('.packets__btn').click(function(){
    var nomer=jQuery(this).attr("param");
    var tarifid=jQuery('input[name=tarif-'+nomer+']:checked').val();
    if (jQuery('input[name=person]').val()) {
        dobavka="&id="+jQuery('input[name=person]').val();
        } else if (nomer==1 && jQuery('input[name=discount]').val()) {
        dobavka="&discount="+jQuery('input[name=discount]').val();
        } else {
        dobavka="";    
            }
    window.location= "/invoice.php?service="+tarifid+dobavka;
  });
 
  jQuery('.service__btn').click(function(){
    var nomer=jQuery(this).attr("param");
    //console.log(nomer);
    var paidserviceid=jQuery('input[name=service-'+nomer+']:checked').val();
    //console.log(paidserviceid);
    if (jQuery('input[name=person]').val()) {
        dobavka="&id="+jQuery('input[name=person]').val();
        } else {
        dobavka="";    
            }
    //console.log("/buy.php?tarif="+tarifid+dobavka);
    if (paidserviceid!=undefined){
    window.location= "/person_popular.php?service="+paidserviceid+dobavka;
    }
  });
  
  jQuery('.ss').click(function(){
    var id=jQuery(this).attr("for");
    if(jQuery('#'+id).is(':disabled')){
        var y = jQuery(this).offset().top;
        var x = jQuery(this).offset().left;
        //console.log(x+"|"+y);
        jQuery("#short_info").offset({top: y, left: x});
        jQuery("#short_info").show();
        }
    });
  
  
  jQuery('input[name=choose]').click(function(){
    var limit =jQuery('input[name=limit]').val();
    var chk = jQuery(':checkbox:checked').length;
    var id = jQuery(this).attr("id");
    //console.log(limit +"|"+chk);
    if (limit==0 || chk>limit) {
        //jQuery(this).removeAttr("checked");
        jQuery(this).prop('checked', false);
        jQuery(this).parent().append("<div class='tooltip' id='tooltip_"+id+"'>Подключите <a href='/pro.php'>PRO-аккаунт</a>, чтобы отправлять письма экспертам без ограничений</div>");
       // jQuery('.tooltip').css({left:jQuery(this).pageX+15, top:jQuery(this).pageY+15});
        jQuery('.tooltip').css({opacity:0.8, display:"none"}).fadeIn(400);
    } else {
        jQuery('#select_experts').html(chk);
        jQuery('#plashka_obsudit').show();
        jQuery('.tooltip').remove();
    }

   }); 
   
   /* check phone */
  
   jQuery('#get_code').click(function(){
    jQuery('#div_message').hide();
    var phone=jQuery("input[name=check_phone]").val();

    if (!isValidPhone(phone) ) {
            jQuery("input[name=check_phone]").val('');
            jQuery("input[name=check_phone]").attr('placeholder',"Укажите ваш телефон");
        } else {
            $('#phone_form p').hide();
            jQuery('#div_preloader').show();
            jQuery('#div_preloader_dop').show();
            // jQuery('#div_preloader').before('<div>Дозваниваемся</div>');
            jQuery.ajax({
                    url: "/ajax_send_sms.php",  
                    type: "POST",
                    data: "phone="+phone ,
                    success: function(data){
                        console.log('|код отправлен |'+ data.length);
                        // if (data.length<6){
                        if (data.length<100 && data !== 'Мы не смогли дозвониться по указанному номеру') {
                            jQuery('#div_preloader').hide();
                            jQuery('input[name=for_code]').val(data);
                            jQuery('#div_code').show();
                        } else if (data.length>100 ) {
                            jQuery('#div_preloader').hide();
                            jQuery('#div_preloader_dop').hide();
                            $('#phone_form p').show();
                            jQuery('#div_message').show();
                            jQuery('#div_message').html(data);
                        } else {
                            jQuery('#div_preloader').hide();
                            jQuery('#div_preloader_dop').hide();
                            $('#phone_form p').show();
                            jQuery('#div_message').show();
                            jQuery('#div_message').html(data);
                        }

                        if ($('#button_zapros').length > 0) {
                            jQuery('#button_zapros').val(' Отправить ');

                            // disable before phone approve
                            $('#button_zapros').removeClass("disable");
                            $('#button_zapros').attr("disabled", false);
                        }
                    }
            
            });
            }
   
    
    });
    
    jQuery('#send_code').click(function(){
        jQuery('#div_preloader_dop').hide();
         jQuery('#div_message').hide();
        var phone=jQuery("input[name=check_phone]").val();
        var check_code=jQuery("input[name=check_code]").val();
        var code=jQuery('input[name=for_code]').val();
        //console.log(code +'|'+check_code);
        // if (check_code==code){
            jQuery('#div_preloader').show();
            jQuery('#div_code').hide();
            jQuery('#phone_block').hide();
            jQuery.ajax({ 
            url:"/ajax_phone_checked.php",
            type: "POST",
            data:{phone:phone,code:check_code},
            success: function(data){
               // console.log(data);
                if (data.indexOf('done') + 1) {                    
                    jQuery('#phone_form').hide();
                    jQuery('#under_form').show();
                    jQuery('input[name=phone_is_checked]').val('1');
                    jQuery('#div_preloader').hide();
                    
                    jQuery('#button_zapros').attr("disabled", false);  
                    jQuery('#button_zapros').removeClass("disable"); 
                } else {
                    jQuery('#div_preloader').hide();
                    jQuery('#div_message').show();
                    jQuery('#div_message').html(data);
                    jQuery('#div_code').show();  
                    jQuery('#phone_block').show();
                    }
                }
            });
             
            // }else{
            //   jQuery('#div_message').show();
            //   jQuery('#div_message').html('Введенный код неверный');
            //     }
   
    });
    
    
     jQuery('#not_check').click(function(){
        jQuery.ajax({ 
            url:"/ajax_not_check_phone.php",
            type: "POST",
            data: "nocheck=1" ,
            success: function(data){
                //console.log(data);
                document.location.href="/person/";
                }
            });
    });
    /* end check phone */
    
    jQuery('.icon_info,.icon_info2').hover(function () {
		jQuery(this).next().show(); 
        //console.log(jQuery(this).next("div").attr("id"));       
	}, function () {
               jQuery(this).next().hide();
        });
     
    var checked_groups=0;   
    
    jQuery('.bez_pro').click(function () {
        
    var top = $(this).offset().top;
    var left = $(this).offset().left;
    var ispro=$('input[name=ispro]').val();
    if (ispro==1) {
    jQuery('#sovet').html("Для заказа рекламы<br>необходимо приобрести PRO<br>на более длительный срок");
    } else {
    jQuery('#sovet').html("Выбор рекламы доступен<br>только для экспертов с PRO");
    }
       jQuery('#sovet').show();
       jQuery('#sovet').offset({top: top +5, left: left -240});
    });
    
     
    jQuery('.form-check_el-input').click(function () {
    var top = $(this).offset().top;
    var left = $(this).offset().left;
    var limit_groups=jQuery('input[name=limit_groups]').val();
    //console.log("!"+limit_groups);
    var service=jQuery('input[name=service]').val();
    var tg='';
             if (this.checked) {
                if (limit_groups>checked_groups) {
                    checked_groups=checked_groups+1;
                } else {
                    this.checked = false;
                    }
                }else {
                checked_groups=checked_groups-1;    
                }
       jQuery('#checked_groups').html(checked_groups+" из " +limit_groups);  
       
       if (checked_groups<limit_groups){       
       ostatok=limit_groups-checked_groups;
       //console.log(checked_groups+"|top="+top+"|left="+left);
       jQuery('#sovet').html("Вы можете выбрать еще "+ostatok+"  раздел(а).<br />Увеличить количество разделов можно под таблицей, изменив срок рекламы.");
       jQuery('#sovet').show();
       jQuery('#sovet').offset({top: top +5, left: left -240});
        } else {
        jQuery('#sovet').hide();    
            }
       //console.log(service); 
     //если еще не выбран тариф
     if (service==''){
        var days=jQuery('input[name=days]').val();
        var PF=[];
           jQuery('input[name=tg]:checked').each(function () {
            if (PF.indexOf(jQuery(this).attr("param")) == -1) {
             PF.push(jQuery(this).attr("param"));
             }
            });
        //console.log(days+"|"+PF);
        jQuery.ajax({  
             url: "/ajax_get_paidservice.php",  
             type: "POST",
             data: "days="+days+"&pf="+PF ,
             success: function(data){ 
                //console.log(data);
                Param=data.split("|");
                jQuery('#price').html(Param[2]);
                jQuery('input[name=temp_service]').val(Param[1]);

                    } 
            
            });
        
        
        }
          
        });  
        
    jQuery('input[name=oferta_agree]').change(function() {

        if(this.checked){
            jQuery('#go_to_pay').attr("disabled", false);
            }else{
            jQuery('#go_to_pay').attr("disabled", true);
            }
        });
    
    jQuery('#go_to_pay').click(function () {
        var service=jQuery('input[name=service]').val();
        var temp_service=jQuery('input[name=temp_service]').val();
        if (temp_service) {
            service=temp_service;
            }
        var tg='';
        jQuery('input[name=tg]:checked').each(function () {
            if (tg!='') {
                tg=tg+',';
                }
            tg=tg+jQuery(this).val();
            });
        //console.log(tg);
        window.location= "/invoice.php?service="+service+"&tg="+tg;
        });
        
        
        jQuery('.reclama_contact').click (function(){
            var ispid=jQuery(this).attr("isp");
            jQuery(this).hide();
            jQuery(this).next('div').show();
         
        jQuery.ajax({  
                                        url: "/ajax_show_isp_contact.php",  
                                        type: "POST",
                                        data: ({ispid:ispid,contact_type:"Phone-Email"}),
                                         success: function(data){
                                            console.log(data);
                                            }
        })

        });
  $('.article_user_info').on('click', function(){
      let posY = $('.expert_block').offset().top;
      $('html,body').scrollTop(posY-100);
    });
    loadDragScrollIfRequired();
    $(document).on('submit', '#subscribeFormBottom, #subscribeFormMaterial, #subscribeFormMaterialModal', handleSubscribeFormSubmit);
    initDropdowns();

    // Находим все элементы с классом hide внутри .row
    const $hiddenElements = $('.row .hide');
    const $button = $('.toggle-hidden-btn');
    
    // Скрываем элементы с классом hide
    // $hiddenElements.hide();
    
    // Обработчик клика по кнопке
    $button.on('click', function() {
        const isHidden = $hiddenElements.is(':hidden');
        
        if (isHidden) {
            // Показываем скрытые элементы
            $hiddenElements.slideDown(300);
            $(this).text('Скрыть дополнительные материалы');
            $(this).addClass('active');
        } else {
            // Скрываем элементы
            $hiddenElements.slideUp(300);
            $(this).text('Показать все материалы');
            $(this).removeClass('active');
        }
    });

});
//Живой поиск
// jQuery('.livesearch').on("change keyup input click", function () {});
jQuery('.livesearch').on("change keyup input click", livesearch);






function livesearch() {
    console.log($(this).val())
    if (jQuery('select[name=ps]').length > 0) {
        var pf_id = jQuery('select[name=ps]').val();
    } else {
        var pf_id = 0;
    }
    var thisform = jQuery(this).attr('param');
    console.log(pf_id);
    //var tg_id=jQuery('select[name=tg]').val();
    //var subtg_id=jQuery('select[name=subtg]').val();
    if (this.value.length >= 3) {

        jQuery.ajax({
            type: 'post',
            url: "/ajax_searchword.php",
            data: {'referal': this.value, 'pf_id': pf_id},
            response: 'text',
            success: function (data) {
                if (thisform == "forma_top") {
                    jQuery("#podskazki_top").html(data).fadeIn();
                    jQuery("#krestik").show();
                } else {
                    jQuery("#podskazki").html(data).fadeIn();
                    if (jQuery("#krestik_catalog").length > 0) {
                        jQuery("#krestik_catalog").show();
                    }
                }
            }
        })
    }
    // });
};


 function simple_tooltip(target_items, class_name, text){
    //console.log(target_items);
 jQuery(target_items).each(function(i){
 jQuery("body").append("<div class='"+class_name+"' id='"+class_name+i+"'><p>"+text+"</p></div>");
 jQuery(this).mouseover(function(){
 my_tooltip.css({opacity:0.8, display:"none"}).fadeIn(400);
 }).mousemove(function(kmouse){
 my_tooltip.css({left:kmouse.pageX+15, top:kmouse.pageY+15});
 }).mouseout(function(){
 my_tooltip.fadeOut(400);
 });
  
 });
}

function ZaprosCenyCareer(buttonName){
    ShowModal('zapros_ceny', 'Опишите вашу ситуацию', buttonName);
}
function ZaprosCeny(buttonName){
    ShowModal('zapros_ceny', 'Опишите задание', buttonName);
    }
function ZaprosCenyCatalogInformer(buttonName, titleText){
    ShowModal('zapros_ceny', titleText, buttonName);
    }
    
function Vopros(buttonName){
    ShowModal('vopros', 'Задать вопрос экспертам клуба', buttonName);
    }
    
function AgentstvoOrder(pfid){
    ShowModal('zapros_ceny', 'Что нужно сделать?');
    // if (pfid){
        // ShowModal('agentstvo_order', 'Онлайн-заявка','','','pfid='+pfid+'');
        // }else{
        // ShowModal('agentstvo_order', 'Онлайн-заявка');    
        // }
    }
    function OtkazForReply(OrderReplyID) {
        ShowModal('otkaz_for_reply', 'Почему отказываете?', '', '','',OrderReplyID);
    }

function AgentstvoQuestion(pfid){
    if (pfid){
        ShowModal('agentstvo_question', 'Задать вопрос','','','pfid='+pfid+'');
        }else{
        ShowModal('agentstvo_question', 'Задать вопрос');    
        }
    }

function SendInfoMail(){
    jQuery.ajax({  url: "/func_send_info_mail.php"}); 
    }

function HideModal(){
		 //jQuery(".modal_window").fadeOut();
		 //jQuery("#mask").fadeOut();
         //jQuery('.window').hide();
   		 //jQuery(".body").css("overflow", "auto");   
         jQuery('#modal_window').modal('hide')
    }


function isValidEmailAddress(emailAddress) {
        // var pattern = new RegExp(/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i);
        // var pattern = new RegExp([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$);
        var pattern = new RegExp(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
        return pattern.test(emailAddress);
    }
function isCheckEmailAddress(emailAddress) {

    function ajaxCheckEmail(emailAddress) {
        return $.ajax({
            url: "/616a61785f6765745f636f6e746163742e706870/",
            type: 'POST',
            data: {'email': emailAddress, 'checkCustomerStatusID': 2},
            dataType: "html",
            async: !1,
        });
    }
    var checkEmail = ajaxCheckEmail(emailAddress)
    return checkEmail.responseText;
}
function ShowModalNew(type, zagolovok, order_id, reg_customer_type, stroka_get) {
                  
        var url ='/inc_'+type+'.php';          
        if(stroka_get){
            url = url + "?" + stroka_get;
        }        
        var rct="";
        var orders = [];
        var users = [];
        if(jQuery('.checkbox-search:checkbox:checked'))
        {           
            var count=0;
            jQuery('.checkbox-search:checkbox:checked').each(function(){                 
                orders.push(this.value);
                count++;
            });             
        }
        if(jQuery('.checkbox:checkbox:checked'))
        {             
            var count=0;
            jQuery('.checkbox:checkbox:checked').each(function(){                 
                users.push(this.value);
                count++;
            });
        } 
        if(order_id)
        {
           orders.push(order_id); 
        }
        if(reg_customer_type)
        {
           rct = reg_customer_type; 
        }
                
        jQuery.ajax({  
                    url: url ,
                    type: "POST",  
                    data: {'orders[]':orders, 'rct':rct, 'users[]':users, 'zagolovok': zagolovok},
                    dataType: "html",
                    cache: false,                   
                    success: function(mess){  
                     console.log("@@@@@@@");   
                       jQuery('#window_content').html(mess); 
                        jQuery('.window_top_name').html(zagolovok);
                        if (type == 'zapros_ceny' ) {
                            // $('.modal-title.window_top_name').after('<span class="header_dop_text"></span>');
                            $('span.header_dop_text').html('Это бесплатно. Первые отклики поступят в течение часа')
                        } else  {
                            $('span.header_dop_text').html('')
                        }
                       if (jQuery('.start_registry')){
                           var width_window = jQuery('.window_top').width();
                           jQuery('.start_registry').width(width_window);
                       }       
                      
                        
                       jQuery("#window_content a").click(function(){                        
                         document.location.href=jQuery(this).attr("href");             
                       });
            } 
       });    
	       
    } 
    
 
function ShowModal(type, zagolovok, buttonName='btnnoname', order_id, reg_customer_type, stroka_get) {
    var visitorCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('visitor='));
    if (typeof loadVisitor === 'function' && !visitorCookie) {
        loadVisitor();
    }
     console.log("modal", type, zagolovok, buttonName, order_id, reg_customer_type, stroka_get)
        if (typeof yaCounter9648022 != 'undefined' && type == 'zapros_ceny' && buttonName !== 'btnnoname'){
            yaCounter9648022.reachGoal(buttonName);
        }
        console.log(type);
        if (type == 'download_review') {
            var url = '/front/inc_download_review.php';
        }else if (type == 'subscribeModal') {
            var url ='/front/inc_subscribe_modal.php';
        }else if (type == 'zapros_ceny_CatalogInlineForm_test1') {
            var url='/front/inc_zapros_ceny_CatalogInlineForm_test1.php'
        } else {
            var url ='/inc_'+type+'.php';
        }
        let dop_param = '';
        if(stroka_get){
            if (type == 'zapros_ceny_CatalogInlineForm_test1') {
                // добавить строкой переденный массив params
                dop_param = `Задача: ${stroka_get.TagGroupID}, Сектор: ${stroka_get.SectorID}, ${stroka_get.BudgetID}`;
            } else {
                url = url + "?" + stroka_get;
            }
            console.log(stroka_get);
        }
        var rct="";
        var orders = [];
        var users = [];
        if(jQuery('.checkbox-search:checkbox:checked'))
        {           
            var count=0;
            jQuery('.checkbox-search:checkbox:checked').each(function(){                 
                orders.push(this.value);
                count++;
            });             
        }
        if(jQuery('.checkbox:checkbox:checked'))
        {             
            var count=0;
            jQuery('.checkbox:checkbox:checked').each(function(){                 
                users.push(this.value);
                count++;
            });            
            
        } 
        if(order_id)
        {
           orders.push(order_id); 
        }
        if(reg_customer_type)
        {
           rct = reg_customer_type; 
        }
        /*console.log(zagolovok);
         if (zagolovok=="Найти исполнителя"){
            zagolovok="Найти исполнителя<div class='s16'>Опубликуйте ваше задание бесплатно и получите отклики в течение 24 часов</div>"
            }
            */

        let data = {
            'orders[]': orders,
            'rct': rct,
            'users[]': users,
            'buttonName': buttonName
        };
        
        // Добавляем params, если он существует и не пустой
        if (dop_param && dop_param !== '') {
            data.dop_param = dop_param;
        }

        jQuery.ajax({
                    url: url ,
                    type: "POST",  
                    // data: {'orders[]':orders, 'rct':rct, 'users[]':users, 'buttonName': buttonName},
                    data: data,
                    dataType: "html",
                    cache: false,                   
                    success: function(mess){  

                       jQuery('#window_content').html(mess); 
                        jQuery('.window_top_name').html(zagolovok);
                        if (type == 'zapros_ceny' ) {
                            // $('.modal-title.window_top_name').after('<span class="header_dop_text"></span>');
                            if (buttonName == 'btnInfCatalog') {
                                $('span.header_dop_text').html('Это бесплатно.')
                            } else if (type == 'subscribeModal') {
                                $('span.header_dop_text').html('+ 5 писем по теме, которая вам наиболее интересна')
                            }else if (type == 'zapros_ceny_CatalogInlineForm_test1') {
                                $('#modal_window_content').addClass('dark')
                            } else {
                                $('span.header_dop_text').html('Это бесплатно. Первые отклики поступят в течение часа')
                            }
                        } else  {
                            $('span.header_dop_text').html('')
                        }
                       //jQuery(".modal_window").fadeIn(700);  
                       //var popupleftmargin = (jQuery(".modal_window").width()/2)-(jQuery(".infog").width()/2);
                       /*
                       jQuery(".infog").css({             
                          'left' : popupleftmargin,
                          'min-width' : jQuery(".infog").width()
                          //'min-height' : jQuery(".infog").height()
                       });  
                       
                       if (jQuery('.start_registry')){
                           var width_window = jQuery('.window_top').width();
                           jQuery('.start_registry').width(width_window);
                       }          
                      */
                        
                       jQuery("#window_content a").click(function(){                        
                         // document.location.href=jQuery(this).attr("href");
                         console.log(jQuery(this).attr("href"))
                       });            
                       
                       //jQuery("#window_content input:checkbox").change(function() { 
                         
                         //if(jQuery(this).is(':checked'))
                         //{
                           //jQuery(this).removeAttr('checked');
                         //}else{
                          // jQuery(this).attr('checked','checked');
                         //}                                        
                      //});
                if (window.currentMaterial && buttonName == 'btnMaterialAuthor ') {
                    $('#m_message').height(120)
                    $('#m_message').attr('placeholder', window.currentMaterial.AddText);
                }
            } 
       });    
                
// Измеряем высоту всего документа, чтобы закрыть его полностью туманом
   		    //jQuery("#mask").css("height", jQuery(document).height());
// Отображаем скрытый div с классом .fog, который является туманом
 		    //jQuery("#mask").fadeIn(100);            
                             
		       
    }

function ShowModalFree(text, zagolovok) {
    console.log(text, zagolovok);
        jQuery(".body").css("overflow", "hidden");
        jQuery('#window_content').html(text); 
        jQuery('.window_top_name').html(zagolovok);
        jQuery(".modal_window").fadeIn(700);  
        var popupleftmargin = (jQuery(".modal_window").width()/2)-(jQuery(".infog").width()/2);
                       
        jQuery(".infog").css({             
                          'left' : popupleftmargin
        });
    
        jQuery("#window_content a").click(function(){                        
              document.location.href=jQuery(this).attr("href");             
        });
        jQuery("#mask").css("height", jQuery(document).height());
        jQuery("#mask").fadeIn(100); 
    
    }


function ShowCities (text){
    jQuery('#cities').html(text);    
    }

function ShowData (count_orders,min_budjet){
    jQuery('#count_orders').show();
    jQuery('#count_orders').html(count_orders);
    //jQuery('#min_budjet').html(min_budjet);     
    }

function PostFormUnderUslugiList(){   
    if (typeof yaCounter9648022 != 'undefined'){
        yaCounter9648022.reachGoal('post_form_under_uslugi');
        }
    var pf_id=0;
    var code_r=0;
    var get_from_service=0;

    var message=jQuery("textarea[name=m_message2]").val();
    var name=jQuery("input[name=m_login2]").val();
    var email=jQuery("input[name=m_mail2]").val();
    var phone=jQuery("input[name=m_phone2]").val();
    var city = jQuery('select[name=m_city2] :selected').val();
    var contact_form=jQuery("input[name=contact_form]:checked").val();    
    
    var code_r = jQuery("#under_uslugi input[name=checkcode]").val();
    var code_r = jQuery.trim(code_r);
    var parametr_r = jQuery("#under_uslugi input[name=parametr]").val();
 
   if (code_r!=parametr_r) {
            jQuery("#message11").show();
            jQuery("#message11").html('Код подтверждения ['+code_r+'] неверный! Введите ['+parametr_r+']');
            jQuery("#under_uslugi input[name=checkcode]").focus();
            return false;
     }  else if (message=='') {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не указали описание проекта");
        jQuery("textarea[name=m_message2]").focus();
        return false;
    }  else  if (name=='') {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не указали Ваше имя");
        jQuery("input[name=m_login2]").focus();
        return false;
    }  else  if (!isValidEmailAddress(email)) {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не указали Ваш e-mail");
        jQuery("input[name=m_mail2]").focus();
        return false;
    }  else {
        
           var td_button =jQuery("#td_button2").html();
           params="code="+code_r+"&post="+message+"&phone="+phone+"&name="+name+"&mail="+email+"&city="+city+"&get_from_freelance=1&contact_form="+contact_form+"&get_from_service="+get_from_service;
           //console.log(params);
           jQuery("#td_button2").html("<center><img src='/images/preloader.gif'></center>");
             jQuery.ajax({  
                    url: "/ajax_post_zapros_ceny.php",  
                    type: "POST",
                    data: params,
                    success: function(data){  
                        //console.log(data);
                   if (data.indexOf('done') + 1){
                        jQuery('#form_under_usluga').html('<center><span class="pt21">Спасибо за обращение! </span><br /><br />Ваша заявка передана модератору!<br /><br /><a href="/uslugi/" class="button">Перейти в каталог услуг</a></center>');
                      if (typeof yaCounter9648022 != 'undefined'){
                        yaCounter9648022.reachGoal('send_form_under_uslugi');
                        }
                    } else{
                        jQuery("#message11").show();
                        jQuery("#message11").html(data);
                        jQuery("#td_button2").html(td_button);
                    } 
                         
                    } 
                });     
    
    }
}

function PostFormUnderUsluga()
{   
    if (typeof yaCounter9648022 != 'undefined'){
        yaCounter9648022.reachGoal('post_form_under_usluga');
        }
    var message=jQuery("textarea[name=m_message2]").val();
    var name=jQuery("input[name=m_login2]").val();
    var email=jQuery("input[name=m_mail2]").val();
    var orderid=jQuery("input[name=ordid]").val();
     var code_r = jQuery("#under_usluga input[name=checkcode]").val();
    var code_r = jQuery.trim(code_r);
    var parametr_r = jQuery("#under_usluga input[name=parametr]").val();
    var get_from_fr =0;
    if(jQuery('input[name=get_from_fr2]').is(':checked'))        
        {
            get_from_fr=jQuery("input[name=get_from_fr2]").val();;
        } 
   if (code_r!=parametr_r) {
            jQuery("#message11").show();
            jQuery("#message11").html('Код подтверждения ['+code_r+'] неверный! Введите ['+parametr_r+']');
            jQuery("#under_usluga input[name=checkcode]").focus();
            return false;
     }  else if (message=='') {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не написали сообщение");
        jQuery("textarea[name=m_message2]").focus();
        return false;
    }  else  if (name=='') {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не указали Ваше имя");
        jQuery("input[name=m_login2]").focus();
        return false;
    }  else  if (!isValidEmailAddress(email)) {
        jQuery("#message11").show();
        jQuery("#message11").html("Вы не указали Ваш e-mail");
        jQuery("input[name=m_mail2]").focus();
        return false;
    }  else {
        
           var td_button =jQuery("#td_button2").html();
           params="formtype=under_usluga&post="+message+"&name="+name+"&mail="+email+"&get_from_fr="+get_from_fr+"&orderid="+orderid+"&code="+code_r;
           //console.log(params);
           jQuery("#td_button2").html("<center><img src='/images/preloader.gif'></center>");
             jQuery.ajax({  
                    url: "/ajax_post_message.php",  
                    type: "POST",
                    data: params,
                    success: function(data){  
                        //console.log(data);
                   if (data.indexOf('done') + 1){
                        jQuery('#form_under_usluga').html('<center><span class="pt21">Чтобы ожидание ответа было полезным, рекомендуем</span><br /><br /><a href="/uslugi/\" class="big_button">Перейти в каталог</a><span style="margin: 0 20px;"> или </span><a href="#" onclick="ZaprosCeny();return false;" class="big_button">Опубликовать проект</a></center>');
                      if (typeof yaCounter9648022 != 'undefined'){
                        yaCounter9648022.reachGoal('send_form_under_usluga');
                        }
                    } else{
                        jQuery("#message11").show();
                        jQuery("#message11").html(data);
                        jQuery("#td_button2").html(td_button);
                    } 
                         
                    } 
                });     
    
    }
}

function DublicateCities(){
     var div_content =jQuery("#select_cities").html();
     jQuery("#select_cities_mobile").html(div_content);
     
    }

function ChangeBal (bal){
     if (bal==1){
        jQuery('input[name=bal]').val(1);
        jQuery('.good').removeClass("good").addClass("good_active");
        jQuery('.bad_active').removeClass("bad_active").addClass("bad");
        }
     if (bal==-1){
        jQuery('input[name=bal]').val(-1);
        jQuery('.bad').removeClass("bad").addClass("bad_active");
        jQuery('.good_active').removeClass("good_active").addClass("good");
        }
    }

function SendRec(orderid, orderTop)
{   
    
    var review_text=jQuery("textarea[name=review_text]").val();
    review_text = review_text.replaceAll('&', '?');
    var bal = jQuery("input[name=bal]").val();
    var project = jQuery("input[name=project]").val();
    //var txtDate = jQuery("input[name=txtDate]").val();
    var top = orderTop;   
    
    if (review_text=='' || review_text=='Напишите свой отзыв') {
        jQuery("#message3").show();
        jQuery("#message3").html("Вы не успели написать отзыв!");
        jQuery("textarea[name=review_text]").focus();
        return false;
    } else if(project==''){
        jQuery("#message3").show();
        jQuery("#message3").html("Вы не написали название проекта!");
        jQuery("textarea[name=project]").focus();
   /* } else if(txtDate=='' || txtDate=='Укажите дату'){
        jQuery("#message3").show();
        jQuery("#message3").html("Вы не успели написать дату окончание проекта!");
        jQuery("textarea[name=txtDate]").focus();        
    */    
    }  else {
        
            var td_button =jQuery("#td_button").html();
           jQuery("#td_button").html("<img src='/images/preloader.gif'>");
             jQuery.ajax({  
                    url: "/ajax_send_recom.php",  
                    type: "POST",
                    data: "orderid="+orderid+"&bal="+bal+"&text="+review_text+"&project="+project+"&top="+top,
                    success: function(data){  
                    if (data.indexOf('done') + 1){
                      jQuery('#window_content').html('<center><span class="s30 bold">Ваш отзыв отправлен!<br /><br />Ожидает проверки администратора.<br /><br /><input type="button" onclick="HideModal();" value="Закрыть окно"></center>');
                    } else{
                        jQuery("#message3").show();
                        jQuery("#message3").html(data);
                        jQuery("#td_button").html(td_button);
                    } 
                         
                    } 
                });     
    
    }
    
}

function SendRec2(statusID)
                    {   
                        
                        var review_text=jQuery("textarea[name=review_text]").val();
                        review_text = review_text.replaceAll('&', '?');
                            // обработка эмоджи
                        const withEmojis = /\p{Extended_Pictographic}/ug;
                        replace_text = review_text.replaceAll(withEmojis,'?');
                            // console.log('replace_text', replace_text);
                            // console.log('OHOHOHO', review_text.match(withEmojis));
                            // console.log('review_text', review_text);
                        var bal = jQuery("input[name=bal]").val();    
                        var txtDate = jQuery("input[name=txtDate]").val();
                        var orderid = jQuery("#servicetop option:selected").val();
                        var top = jQuery("#servicetop option:selected").attr("top");
                        var completeorderid="";
                        
                        if (jQuery("input[name=completeorderid]").length>0){
                            completeorderid=jQuery("input[name=completeorderid]").val();
                            }
                        
                        if(statusID==1){
                            var project = jQuery("input[name=project]").val();
                        } 
                        if(statusID==2){
                            var project = top;
                        } 
                        
                        //console.log("id = "+orderid);
                        //console.log("top = "+top);
                        
                        
                        if (review_text=='' || review_text=='Напишите свой отзыв') {
                            jQuery("#message3").show();
                            jQuery("#message3").html("Вы не успели написать отзыв!");
                            jQuery("textarea[name=review_text]").focus();
                            return false;
                        } else if(orderid==''){
                            jQuery("#message3").show();
                            jQuery("#message3").html("Вы не указали проект!");
                            jQuery("textarea[name=project]").focus();
                        } else if(txtDate=='Укажите дату'){
                            jQuery("#message3").show();
                            jQuery("#message3").html("Вы не указали дату окончания проекта!");
                            jQuery("input[name=txtDate]").focus();        
                            
                        }  else {
                            
                                var td_button =jQuery("#td_button").html();
                               jQuery("#td_button").html("<center><img src='/images/preloader.gif'></center>");
                                 jQuery.ajax({  
                                        url: "/ajax_send_recom.php",  
                                        type: "POST",
                                        data: "orderid="+orderid+"&bal="+bal+"&text="+review_text+"&replace_text="+replace_text+"&project="+project+"&txtDate="+txtDate+"&top="+top+"&completeorderid="+completeorderid,
                                        success: function(data){  
                                        if (data.indexOf('отправлен') + 1){
                                           jQuery("#message3").show();
                                            jQuery("#message3").html(data);
                                             jQuery("#td_button").html(" ");
                                        } else{
                                            jQuery("#message3").show();
                                            jQuery("#message3").html(data);
                                            jQuery("#td_button").html(td_button);
                                        } 
                                             
                                        } 
                                    });     
                        
                        }
                        
                    }

function SendComment(clickedButton)
{
    var comment = jQuery("textarea[name=post]").val();
    if (window.location.pathname.includes('/person/')) {
        var $clickedButton = $(clickedButton);
        var $parentDiv = $clickedButton.parent();
        var $targetForm = $clickedButton.closest('form[name="add_comment"]');
    }
    // console.log('Comment button click', $(clickedButton))
    if (comment == '' || comment == 'Ваш комментарий' || comment == 'Ваш ответ на вопрос') {
        jQuery("#message3").show();
        jQuery("#message3").html("Вы не успели написать комментарий!");
        if (!window.location.pathname.includes('/person/')) {
            jQuery("textarea[name=post]").focus();
        } else {
            $targetForm.find("textarea[name=post]").focus();
        }
        return false;
    } else {
        // Получаем orderid для GET-параметра
        var orderid = jQuery("input[name='orderid']").val();

        // Собираем все данные формы
        var formData = jQuery("#add_comment").serialize();
        var MessageText = $('textarea[name=post]').val();

        if ($('.blog_content').length > 0) {
            var url = "/front/ajax_add_content_comment.php"
        } else {
            var url = "/ajax_add_comment.php?orderid=" + orderid;
        }
        if (window.location.pathname.includes('/person/')) {
            $parentDiv.hide()
            $targetForm.find("textarea[name=post]").hide();
        } else {
            // $('#comm_button').hide();
            // $('#comm_button').find('button').prop('disabled', true);
             $(clickedButton).prop('disabled', true);
             jQuery("#message3").show();
            jQuery("#message3").html("<center><img src='/images/preloader.gif'></center>");
        }
        jQuery.ajax({
            url: url,
            type: "POST",
            data: formData,
            success: function(data){

                // if (window.location.pathname.includes('/person/')) {
                //     $parentDiv.hide()
                //     $targetForm.find("textarea[name=post]").hide();
                // } else {
                //     $('#comm_button').hide();
                // }

                // $('#comm_button').html('')
                    
                // jQuery("textarea[name=post]").val("");
                if (data.indexOf('com') + 1 && !window.location.pathname.includes('/person/')) {
                    jQuery("#message3").show();
                    
                    jQuery("#message3").css("color", "green");
                    jQuery("#message3").html("Комментарий успешно отправлен!");

                    var cleanData = data.trim();
                    var CustomerPic = $('.log-top__img').find('img').attr('src');
                    // $('.article_dop_block_head').after();
                    $('<div class="article_dop_block_wrap --mr-top" style="border: 2px solid #74BF75;" id="'+cleanData+'"><div class="comment_block"><div class="d-flex flex-row"><div class="comment_block_l-col"><div class="comment_user_foto"><img class="img-fluid" src="'+CustomerPic+'" style=""></div><div class="comment_info d-flex flex-row justify-content-center"></div></div><div class="comment_block_r-col"><div class="comment_user_info" ><div class="service-replays-name"><b>Вы</b></div></div><div class="comment_text" itemprop="text">'+MessageText+'</div><div class="comment_info"><span class="comment_date">только что</span></div></div></div></div></div>').prependTo('.comment-thread.top-level');
                    if ($('.comment-thread').length > 0) {
                        $('html, body').animate({
                            scrollTop: $('#'+cleanData).offset().top - 200
                        }, 1000); // 1000 мс = 1 секунда анимации
                    }
                } else {
                    jQuery("#message3").show();
                    jQuery("#message3").html("Ошибка при отправке комментария!");
                    jQuery("#message3").css("color", "red");
                }
            },
            error: function(xhr, status, error) {
                
                // $('#comm_button').find('button').prop('disabled', false);
                // console.error(error);
                jQuery("#message3").show();
                jQuery("#message3").html("Ошибка при отправке комментария! Cкопируйте текст и обновите страницу");
                jQuery("#message3").css("color", "red");

                $('button[type="Button"][value=" Отправить "]').prop('disabled', false);
                $(clickedButton).prop('disabled', false);
            },

        });
    }
}

function ReCalculateOrders(count_orders_in_select){
 var cur_count_orders=count_orders_in_select+parseInt(jQuery('input[name=count_orders_in_select]').val());
 jQuery('input[name=count_orders_in_select]').val(cur_count_orders);
 //console.log(jQuery('input[name=count_orders_in_select]').val());
}                        

function ShowIspContact(ispid,type){
        jQuery('.profile-content-person-blocks-contacts').show();
        jQuery('.js-stars').show();
        
        jQuery("#show_isp_contact").hide();
        jQuery(".preview_contact").hide();
        jQuery(".executor__link-eye").hide();
        if (jQuery("input[name=referer]").length>0){
            var referer=jQuery("input[name=referer]").val();
        } else {
            var refer='';          
          }
        
        jQuery.ajax({  
                                        url: "/ajax_show_isp_contact.php",  
                                        type: "POST",
                                        data: ({ispid:ispid,contact_type:type,referer:referer}),
                                         success: function(data){
                                            console.log(data);
                                            }
        })

}



function ShowExecutorReviews (){
    jQuery("#executants_reviews").show(); 
  jQuery("#customers_reviews").hide();
  
  jQuery("#executants").removeClass("lenta_item_index");
  jQuery("#executants").addClass("lenta_active_item_index"); 
   
  jQuery("#customers").removeClass("lenta_active_item_index");
  jQuery("#customers").addClass("lenta_item_index");    
}

   function isValidPhone(phone) {
        // var pattern = new RegExp(/^((8|\+7)[\- ]?)?(\(?\d{3,4}\)?[\- ]?)?[\d\- ]{5,10}$/i);
        // var pattern = new RegExp(/^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){10,14}(\s*)?$/);
       const digits = phone.replace(/\D/g, '');
       if (digits.length !== 11) {
           return false;
       }
       if (digits[1] !== '9') {
           return false;
       }
       const body = digits.slice(2); // последние 10 цифр
       if (/00000+$/.test(body) ) {
           return false;
       }
       // var pattern = new RegExp(/^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){11}(\s*)?$/);
       // const pattern = /^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?)\d{10}(\s*)?$/;
       const pattern = /^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){11}(\s*)?$/;

       return pattern.test(phone);
    }
//        catalog menu
    if ($('.container.breadcrumbs').length>0 ) {
    $(function() {
            $.ajax({
                    type: "POST",
                    data: {
                      inTagGroupID:'<?= $inTagGroupID ?>',
                      curParentTagGroupID: '<?=$curParentTagGroupID ?>'
                    },
                    url: "/front/menuCatalogHandler.php",
                    dataType: "html",
                    async: false,
                    success: function(data) {
                        // var data = '<h1>Это новое содержимое</h1>';
                        $('.main-content-left').html(data);
                    }
              });
        const body = document.querySelector('body');
        const html = document.querySelector('html');
        const menuTopCatalog = document.querySelector('.container.breadcrumbs');
        const menuTopCatalogItem = document.querySelector('.breadcrumbs__item');
        const mainContentLeft = document.querySelector('.main-content-left');

        const menuDropdownBlock = Array.from(document.querySelectorAll('.menuDropdown'));
        const menuDropdown = Array.from(document.querySelectorAll('.menuDropdownShow'));

        const menuLeftItem = Array.from(document.querySelectorAll('.menuLeftItem'));
        const menuLeftLink = Array.from(document.querySelectorAll('.menuLeftLink'));

        const submenuLeftItem = Array.from(document.querySelectorAll('.menuDropdownItem'));
        const submenuLeftDropdown = Array.from(document.querySelectorAll('.submenuDropdown'));
        // const submenuLeftLink = Array.from(document.querySelectorAll('.menuLeftLink'));

        // console.log(window.innerWidth);
        if (window.innerWidth < 991) {
                   $(document).on("click", ".mobile_menu", function(e) {
            e.preventDefault();
            $(".main-content-left").addClass("loaded");
            $(".mobile_menu_overlay").fadeIn();
            $(".shapka").css({'z-index': '240'});
            // console.log("click.mobile_menu")
        });
            // const menuCatalogMobileButton = document.querySelector('.dropdown-item.menu_container');
            $(document).on("click", ".menuLeft .menuLeftItem", function(e) {
                e.preventDefault();
                $(".menuDropdown.activity.loaded").removeClass("activity", "loaded");
                $(this).find(".menuDropdown").addClass("loaded").addClass("activity");
                // $(this).find(".menuDropdown").css({'display':'flex'});
            });
            $(document).on("click", ".main-content-left .back", function(e) {
                // e.preventDefault();
                e.stopImmediatePropagation();
                var menuDropdownParent = $(this).closest('.menuDropdown');
                menuDropdownParent.removeClass("activity");
                menuDropdownParent.removeClass("activity").removeClass("loaded");
                // console.log(menuDropdownParent.removeClass("activity"))
            });
            $(document).on("click", ".main-content-left .submenuBack", function(e) {
                // e.preventDefault();
                e.stopImmediatePropagation();
                var menuDropdown = $(this).closest('.submenuDropdown');
                menuDropdown.removeClass("activity");
                menuDropdown.removeClass("activity").removeClass("loaded");
                // var menuDropdownParent = $(this).closest('.menuDropdown');
                // console.log(menuDropdownParent.removeClass("activity"))
            });

            $(document).on("click", ".menuLeft .menuDropdownTitle_href", function(e) {
                    e.target.classList == menuDropdownTitle_href

            });
            $(document).on("click", ".menuLeft .menuDropdownItemParent", function(e) {
                if (e.target.classList[0] !== 'menuDropdownTitle_href') {

                    $(this).find(".submenuDropdown").addClass("loaded").addClass("activity");
                    $(this).closest(".menuDropdown.loaded.activity").css({'overflow-y': 'hidden'});
                    // console.log(e.target.classList[0] == 'menuDropdownTitle_href')  
                } else {
                    e.target.classList == menuDropdownTitle_href
                }

            });
            $(document).on("click", ".dropdown-item.menu_container", function(e) {
                e.preventDefault();
                $(".mobile_menu_container").addClass("loaded");
                $(".mobile_menu_overlay").fadeIn();
            });
            $(document).on("click", ".mobile_menu_overlay", function(e) {
                e.preventDefault();
                $(".main-content-left").removeClass("loaded");
                $(this).fadeOut(function() {
                    $(".main-content-left .loaded").removeClass("loaded");
                    $(".main-content-left .activity").removeClass("activity");
                });
            });


            // menuCatalogMobileButton.click(){
            //     console.log('OHOHO');
            // }
        } else {

            let timerMenuLeftItemMouseenter = null;
            let timerMenuLeftItemMouseleave = null;

            let timerSubMenuLeftItemMouseenter = null;
            let timerSubMenuLeftItemMouseleave = null;

            menuLeftItem.forEach((el) => {
                // console.log('222', el)
                el.addEventListener('mouseenter', (e) => {
                clearTimeout(timerMenuLeftItemMouseenter);
                clearTimeout(timerMenuLeftItemMouseleave);

                timerMenuLeftItemMouseenter = setTimeout((ob) => {
                    // console.log('OHOHO222', ob)
                        menuLeftItem.forEach((el) => {
                        el.classList.remove('active');
                    });
                        ob.classList.add('active');
                    }, 350, e.target);

                    html.style.overflow = 'hidden';
                    html.style.paddingRight = '17px';
                });

                el.addEventListener('mouseleave', (e) => {
                    menuDropdownBlock.forEach((el) => {
                        el.scrollTop = 0;
                    });
                    timerMenuLeftItemMouseleave = setTimeout((ob) => {
                        ob.classList.remove('active');
                    }, 350, e.target);

                    html.style.overflow = 'auto';
                    html.style.paddingRight = '0';

                    });
                });
    // СУБМЕНЮ!!!!
            submenuLeftItem.forEach((el) => {
                el.addEventListener('mouseenter', (e) => {
                    el.classList.add('active');
                clearTimeout(timerSubMenuLeftItemMouseenter);
                clearTimeout(timerSubMenuLeftItemMouseleave);

                timerSubMenuLeftItemMouseenter = setTimeout((ob) => {
                        submenuLeftItem.forEach((el) => {
                        el.classList.remove('active');
                    });
                        ob.classList.add('active');
                    }, 350, e.target);

                    html.style.overflow = 'hidden';
                    html.style.paddingRight = '17px';
                });

                el.addEventListener('mouseleave', (e) => {
                    menuDropdownBlock.forEach((el) => {
                        el.scrollTop = 0;
                    });
                    timerSubMenuLeftItemMouseleave = setTimeout((ob) => {
                        ob.classList.remove('active');
                    }, 350, e.target);

                    html.style.overflow = 'auto';
                    html.style.paddingRight = '0';

                    });
                });

                    menuLeftLink.forEach((el) => {
                        el.addEventListener('mouseover', (e) => {
                    menuTopCatalog.style.zIndex = 230;
                });
            });

            menuDropdown.forEach((el) => {
                el.addEventListener('mouseleave', (e) => {
                e.target.classList.add('visually-hidden')
        })
        });
            let timerMainContentLeft = null;
            let isMenuHovered = false;

            const mouseOverListener = (e) => {
                if (!isMenuHovered) {
                    isMenuHovered = true;
                    clearTimeout(timerMainContentLeft);
                    timerMainContentLeft = null;

                    menuTopCatalog.style.zIndex = 230;

                    menuDropdownBlock.forEach((el) => {
                        el.scrollTop = 0;
                });

                    mainContentLeft.classList.add('active');
                // console.log(menuTopCatalogItem);
                }
            }

            const mouseLeaveListener = () => {
                isMenuHovered = false;

                timerMainContentLeft = setTimeout(function () {
                    if (!isMenuHovered) {
                        menuTopCatalog.style.zIndex = 30;
                        mainContentLeft.classList.remove('active');

                        menuLeftItem.forEach((el) => {
                            el.classList.remove('active');
                    });
                    }
                }, 350);
            }

            menuTopCatalog.addEventListener('mouseenter', mouseOverListener);
            menuTopCatalog.addEventListener('mouseleave', mouseLeaveListener);

            mainContentLeft.addEventListener('mouseenter', mouseOverListener);
            mainContentLeft.addEventListener('mouseleave', mouseLeaveListener);


            menuLeftLink.forEach((el) => {
                el.addEventListener('mouseover', (e) => {
                    $('.container_menu').addClass('active');
                // console.log($(this))
                });
            });
        }

    })
}
//        catalog hide description
$(function() {
    // const array = Array.from($('.top_item_user_benefits_data'));
    // const array = Array.from(document.getElementsByClassName('top_item_user_benefits_data'));
    var fired = false;
    window.addEventListener('scroll', () => {
        if (fired === false ) {
            fired = true;
            load_user_benefits_data();
            // $('.lazy').lazy();
        }
    },{passive: true});
    $('.lazy').lazy();
});
    function load_user_benefits_data() {
        const array = Array.from(document.getElementsByClassName('top_item_user_benefits_data'));
        array.forEach((el) => {

            var newDiv = document.createElement("div");
            var data = '';
            data += '<ul class="list-unstyled">';
            // if (el.dataset.catalogReviews) data += '<li> 100% положительных отзывов </li>';
            if (el.dataset.catalogReg) data += '<li> Hа сайте с '+el.dataset.catalogReg+' года</li>';
            if (el.dataset.catalogSert) data += '<li> Сертификация пройдена</li>';
            if (el.dataset.catalogTop100) data += '<li> Входит в топ 100</li>';
            if (el.dataset.catalogGoodcomments) data += '<li> Оценки за «полезный ответ» ('+el.dataset.catalogGoodcomments+')</li>';
            if (el.dataset.catalogOrders) data += '<li> Услуг: '+el.dataset.catalogOrders+'</li>';
            if (el.dataset.catalogArticles) data += '<li> Статей ('+el.dataset.catalogArticles+')</li>';
            if (el.dataset.catalogMaterials) data += '<li> Материалов: '+el.dataset.catalogMaterials+'</li>';
            if (el.dataset.catalogAwards) data += '<li> Награды в конкурсах ('+el.dataset.catalogAwards+')</li>';
            if (el.dataset.catalogDistance) data += '<li> Работает удаленно</li>';
            data +='</ul>';
            if (el.children[0].length == 0) {
            }
                el.innerHTML = data;

        })
    };
  // $(function() {
  //   if ($('.lazy').length > 0) {
  //       $('.lazy').lazy({
  //           delay: 500
  //       });
  //   }
  //   });
  // $('.lazyYT').lazyYT();
  $('#dropdownMenuButton2').on("click",function(ev){
    var menu = $('.dropdown-menu');
    var showMenu = menu.hasClass('show');
    if (showMenu) {
        menu.removeClass('show');
    } else {
    menu.addClass('show');
    menu.css('position', 'fixed');
    menu.css('top', '64px');
    }
})
$(".js-konkurs-career-track").on("click",function(ev){
    window.open('/contents/marafon-karernyy-trek-hr-eksperta/', '_blank');
})

$(document).ready(function() {
    // if ($('.executor__bottom ,soc').length > 0  || $('.executor__link').length > 0  ) {
    //     $('.simple-ajax-popup-profile').magnificPopup({
    //         type: 'ajax',
    //         closeOnContentClick: true
    //     });
    // }
    $('.rating-authors').hover(
        function() {
            $(this).find('.rating-authors-alias').show();
            $(this).find('.rating-up-ref').css('height', '100%');

        },
        function() {
            $(this).find('.rating-authors-alias').hide();
            $(this).find('.rating-up-ref').css('height', '20px');
        }
    );
});

function loadDragScrollIfRequired() {
    if ($('.nav-scroller')) {
        var script = document.createElement('script');
        script.src = '/jscripts/dragscroll.js';
        script.async = true;
        document.body.appendChild(script); // Вариант 2: в конец body (часто предпочтительнее)
    }
}
function handleSubscribeFormSubmit(event) {
    // 1. ПРЕДОТВРАТИТЬ стандартное поведение (отправку формы и перезагрузку)
    event.preventDefault();

    // 2. Получить элемент формы, на которой произошло событие
    var $submittedForm = $(event.currentTarget); // event.target также может подойти, но currentTarget указывает на элемент, на котором висит обработчик (форма)

    // 3. Выполнить логику подписки, передав форму как аргумент
    processSubscription($submittedForm);

}
// Запускаем проверку при загрузке DOM
// document.addEventListener('DOMContentLoaded', loadDragScrollIfRequired());
/**
 * Функция, содержащая логику обработки данных формы и AJAX-запроса
 * @param {jQuery Object} $form - jQuery-объект формы
 */
function processSubscription($form) {

    var customerCookie = getCookie('customer');
    var subscribeCookie = getCookie('subscribe');
    var messagesCookie = getCookie('messages_cookies');
    var mailElement = $form.find('input[name="email_for_sub"]');
    var mail = mailElement.val();
    var interestID = $('input[name="radio_list"]:checked').data('interest')
    var shablonID = $('input[name="radio_list"]:checked').data('shablon')
    var td_button = $form.find('button');
    var stroka = '';
    // $form.find('input[name=more_info]').each(function () {
    //     stroka = stroka + this.value + ",";
    // });
    var currentPageUrl = window.location.href;  // Получаем URL страницы
    var enterPageCookie = getCookie('EnterPage');
    if (typeof enterPageCookie === 'undefined') {
        enterPageCookie = '';
    }
    if (customerCookie || subscribeCookie) {
        showNotification('Вы уже подписаны на наши рассылки', 'warning');
        return false;
    } else if (!messagesCookie) {
        showNotification('Вам нужно подтвердить согласие с использованием Cookie', 'warning');
        return false;
    } else if (!interestID) {
        showNotification('Выберите тему рассылки', 'warning');
        return false;
    }else if(!isValidEmailAddress(mail)){
        showNotification('Введите корректный EMAIL', 'warning');
        mailElement.focus();
        return false;
    } else  {


        var td_button =jQuery("#td_button").html();
        params="mail="+mail;
        if (stroka && stroka.trim() !== "") {
            params += "&subs=" + stroka;
        }
        if (window.myGlobalVisitorId) {
            params += "&visitorID=" + window.myGlobalVisitorId;
        }
        if (interestID) {
            params += "&interestID="+interestID;
        }
        if (shablonID) {
            params += "&shablonID="+shablonID;
        }
        var subscribe_message = '';
        // jQuery("#td_button").html("<center><img src='/images/preloader.gif'></center>");
        jQuery.ajax({
            url: "/ajax_subscribe.php",
            cache: false,
            type: "POST",
            data: params ,


            success: function(data){
                if (data.indexOf('done') + 1)  {
                    // jQuery("#message").hide();
                    // jQuery('#td_button').html('<center><strong>Вы успешно подписаны на рассылки!</strong></center>');
                    // jQuery('#td_button2').html('<input type="button" onclick="HideModal();" value="Закрыть окно">');
                    showNotification('Вы подписаны.<br>Осталось подтвердить почту. <br>Если письма нет, проверьте «Спам»', 'success');
                    // showNotification('Вы подписаны на наши рассылки', 'success');
                    setCookie('subscribe', 'subscribe', 30);
                    subscribe_message = 'Вы подписаны.<br>Осталось подтвердить почту. <br>Если письма нет, проверьте «Спам»';
                } else if (data.indexOf('update') + 1) {
                    showNotification('Вы успешно подписаны на новую рассылку.', 'success');
                    setCookie('subscribe', 'subscribe', 30);
                    subscribe_message = 'Вы успешно подписаны на новую рассылку.';
                } else {
                    // jQuery("#message").show();
                    // jQuery("#message").html("<center>"+data+"</center>");
                    $('.subscribe_form_new').html(data)
                    showNotification(data, 'warning');
                    subscribe_message = data;
                    // jQuery("#td_button").html(td_button);
                }
                if ($('#subscribeFormMaterialModal')) {
                    $('.subscribe_form_new').html(subscribe_message)
                }
                if (typeof yaCounter9648022 != 'undefined' ){
                    yaCounter9648022.reachGoal('subscribers');
                }
            }
        });

    }
}
// function getCookie(name) {
//     // Экранируем специальные символы в префиксе имени для использования в регулярном выражении
//     const escapedNamePrefix = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
//
//     // Паттерн: ищет начало строки или ;, затем пробелы, затем префикс имени,
//     // за которым могут следовать любые символы (например, [ID]), затем =, затем значение.
//     // ([^;]*) - захватывает значение до следующей точки с запятой.
//     const regex = new RegExp(`(?:^|;)\\s*${escapedNamePrefix}(?:[^=;]*)=([^;]+)`, 'i'); // 'i' для нечувствительности к регистру
//
//     const matches = document.cookie.match(regex);
//
//     // Если совпадение найдено, возвращаем декодированное значение
//     return matches ? decodeURIComponent(matches[1].trim()) : undefined;
// }
// Функция для получения куки по имени
function getCookie(name) {
    const escapedNamePrefix = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?:^|;)\\s*${escapedNamePrefix}(?:[^=;]*)=([^;]+)`, 'i');
    const matches = document.cookie.match(regex);
    return matches ? decodeURIComponent(matches[1].trim()) : undefined;
}

// Функция для установки куки (сроком на days дней)
function setCookie(name, value, days) {
    var expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = name + '=' + encodeURIComponent(value) +
        ';expires=' + expires.toUTCString() +
        ';path=/'; // доступна на всём сайте
    console.log('Set cookie '+ name);
}

// Универсальная функция для работы с выпадающими меню (jQuery версия)
function initDropdowns() {
    $('li[data-dropdown-section]').each(function() {
        const $this = $(this);
        const sectionName = $this.data('dropdown-section');
        const $dropdownMenu = $(`[data-dropdown-item="${sectionName}"]`);
        
        if (!$dropdownMenu.length) return;
        
        $this.hover(
            function() {
                const parentPos = $this.position();
                $dropdownMenu.css({
                    left: parentPos.left - 10,
                    top: parentPos.top + 20,
                    display: 'block'
                });
            },
            function() {
                $dropdownMenu.hide();
            }
        );
        
        // Чтобы меню не исчезало при наведении на само меню
        $dropdownMenu.hover(
            function() {
                $(this).show();
            },
            function() {
                $(this).hide();
            }
        );
    });
}
function loadVkVideo(container, videoSrc) {
    // Создаем iframe
    const iframe = document.createElement('iframe');
    iframe.src = videoSrc + '&autoplay=1'; // Запуск сразу после клика
    iframe.allow = "autoplay; fullscreen; encrypted-media";
    iframe.width = "100%"; // Задайте нужные размеры
    iframe.height = "100%";
    iframe.frameBorder = "0";

    // Очищаем контейнер и вставляем плеер
    container.innerHTML = '';
    container.appendChild(iframe);
}
