window.onload = function () {

	$('select:not(.xxx)').niceSelect();
	//nice-select




	/*------------------------------------
			Preloader
		--------------------------------------*/
	$('#preloader').delay(350).fadeOut('slow');
	$('body').delay(350).css({ 'overflow': 'visible' });

	/*------------------------------------
		Mobile Menu
	--------------------------------------*/

	$('#mobile-menu-active').metisMenu();

	$('#mobile-menu-active .has-dropdown > a').on('click', function (e) {
		e.preventDefault();
	});

	$(".hamburger-menu > a").on("click", function (e) {
		e.preventDefault();
		$(".slide-bar").toggleClass("show");
		$("body").addClass("on-side");
		$('.body-overlay').addClass('active');
		$(this).addClass('active');
	});

	$(".close-mobile-menu > a").on("click", function (e) {
		e.preventDefault();
		$(".slide-bar").removeClass("show");
		$("body").removeClass("on-side");
		$('.body-overlay').removeClass('active');
		$('.hamburger-menu > a').removeClass('active');
	});

	$('.body-overlay').on('click', function () {
		$(this).removeClass('active');
		$(".slide-bar").removeClass("show");
		$("body").removeClass("on-side");
		$('.hamburger-menu > a').removeClass('active');
	});

	/* Search
		-------------------------------------------------------*/
	var $searchWrap = $('.search-wrap');
	var $navSearch = $('.nav-search');
	var $searchClose = $('#search-close');

	$('.search-trigger').on('click', function (e) {
		e.preventDefault();
		$searchWrap.animate({ opacity: 'toggle' }, 500);
		$navSearch.add($searchClose).addClass("open");
	});

	$('.search-close').on('click', function (e) {
		e.preventDefault();
		$searchWrap.animate({ opacity: 'toggle' }, 500);
		$navSearch.add($searchClose).removeClass("open");
	});

	function closeSearch() {
		$searchWrap.fadeOut(200);
		$navSearch.add($searchClose).removeClass("open");
	}

	$(document.body).on('click', function (e) {
		closeSearch();
	});

	$(".search-trigger, .main-search-input").on('click', function (e) {
		e.stopPropagation();
	});


	//extra_btn
	$('.extra_btn').click(function () {
		$('.extra_info').addClass('info-open');
	});
	$('.close_icon').click(function () {
		$('.extra_info').removeClass('info-open');
	});

	//sticky-menu
	$(window).on('scroll', function () {
		var scroll = $(window).scrollTop();
		if (scroll < 200) {
			$(".main-header-area").removeClass("sticky");
			$(".logo").css({ top: "59px" });
		} else {
			$(".main-header-area").addClass("sticky");
			$(".logo").css({ top: "0px" });
		}
	});

	// -------------------------- scroll animate
	var links = $('a.scroll-target');
	links.on('click', function () {
		if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') || location.hostname == this.hostname) {
			var target = $(this.hash);
			target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
			if (target.length) {
				$('html,body').animate({
					scrollTop: target.offset().top - 75,
				}, 1000);
				return false;
			}
		}
	});


	// //parallax
	// var scene = document.getElementsById('scene');
	// var parallaxInstance = new Parallax(scene, {
	//   relativeInput: true
	// });

	/* magnificPopup img view */
	$('.popup-image').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true
		}
	});

	/* magnificPopup video view */
	$('.popup-video').magnificPopup({
		type: 'iframe'
	});

	// active-class
	$('.features').on('mouseenter', function () {
		$(this).addClass('active').parent().siblings().find('.features').removeClass('active');
	})

	var langDirection = $('body').attr('class');
	if (langDirection == 'rtl') {
		var isotopDrirection = false
	}
	else {
		var isotopDrirection = true
	}

	// isotop
	$('.grid').imagesLoaded(function () {
		// init Isotope
		var $grid = $('.grid').isotope({
			itemSelector: '.grid-item',
			percentPosition: true,
			originLeft: isotopDrirection,
			masonry: {
				// use outer width of grid-sizer for columnWidth
				columnWidth: 1,
				gutter: 0

			}
		});
		// filter items on button click
		$('.portfolio-menu').on('click', 'button', function () {
			var filterValue = $(this).attr('data-filter');
			$grid.isotope({ filter: filterValue });
		});
	});

	//for menu active class
	$('.portfolio-menu button').on('click', function (event) {
		$(this).siblings('.active').removeClass('active');
		$(this).addClass('active');
		event.preventDefault();
	});

	//counter
	$('.counter').counterUp({
		delay: 10,
		time: 3000
	});



	// scrollToTop
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 500, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 300, // Animation in speed (ms)
		animationOutSpeed: 300, // Animation out speed (ms)
		scrollText: '<i class="fas fa-chevron-double-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});
	// wow animation - start
	// --------------------------------------------------
	function wowAnimation() {
		new WOW({
			offset: 100,
			mobile: true
		}).init()
	}
	wowAnimation();
	// wow animation - end
	// -
	// // WOW active
	// new WOW().init();
	//progress-bar
	$('.chart').easyPieChart({
		barColor: '#fff',
		trackColor: '#ebe7e7',
		lineWidth: 10,
		lineCap: 'square',
		scaleColor: 0,
		scaleLength: 0,
		size: 120,
		animate: {
			duration: 2000,
			enabled: true,
		},
	});
	//progress-bar
	$('.chart2').easyPieChart({
		barColor: '#f15b43',
		trackColor: '#e3e3e3',
		lineWidth: 7,
		lineCap: 'square',
		scaleColor: 0,
		scaleLength: 0,
		size: 120,
		animate: {
			duration: 2000,
			enabled: true,
		},
	});



	var langDirection = $('body').attr('class');
	if (langDirection == 'rtl') {
		var rtlVal = true
	}
	else {
		var rtlVal = false
	}




	//for donation active class
	$('.cont_btn').on('click', function (event) {
		$(this).siblings('.active').removeClass('active');
		$(this).addClass('active');
		event.preventDefault();
	});







	// $('.home-cases-carousel').owlCarousel({
	// 	loop:true,
	// 	autoplay:true,
	// 	autoplayTimeout:5000,
	// 	autoplayHoverPause:true,
	// 	margin:20,
	// 	nav:true,
	// 	rtl:rtlVal,
	// 	touchDrag:true,
	// 	dots:false,
	// 	navText:['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>'],
	// 	responsive:{
	// 		0:{
	// 			items:1
	// 		},
	// 		767:{
	// 			items:2
	// 		},
	// 		1000:{
	// 			items:3
	// 		}
	// 	}    
	// });

	// $('.home-blog-carousel').owlCarousel({
	// 	loop:true,
	// 	autoplay:true,
	// 	autoplayTimeout:5000,
	// 	autoplayHoverPause:true,
	// 	margin:20,
	// 	nav:true,
	// 	rtl:rtlVal,
	// 	touchDrag:true,
	// 	dots:false,
	// 	navText:['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>'],
	// 	responsive:{
	// 		0:{
	// 			items:1
	// 		},
	// 		767:{
	// 			items:2
	// 		},
	// 		1000:{
	// 			items:3
	// 		}
	// 	}    
	// });


	// $('.home-main-carousel').owlCarousel({
	// 	loop:true,
	// 	autoplay:true,
	// 	autoplayTimeout:7000,
	// 	autoplayHoverPause:false,
	// 	margin:20,
	// 	nav:true,
	// 	rtl:rtlVal,
	// 	touchDrag:true,
	// 	dots:false,
	// 	navText:['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>'],
	// 	responsive:{
	// 		0:{
	// 			items:1
	// 		},
	// 		767:{
	// 			items:1
	// 		},
	// 		1000:{
	// 			items:1
	// 		}
	// 	}    
	// });




	// $('.case-slider').owlCarousel({
	// 	loop:true,
	// 	autoplay:true,
	// 	autoplayTimeout:7000,
	// 	autoplayHoverPause:false,
	// 	margin:20,
	// 	nav:true,
	// 	rtl:rtlVal,
	// 	touchDrag:true,
	// 	dots:false,
	// 	navText:['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>'],
	// 	responsive:{
	// 		0:{
	// 			items:1
	// 		},
	// 		767:{
	// 			items:1
	// 		},
	// 		1000:{
	// 			items:1
	// 		}
	// 	}    
	// });



	$(function () {
		$('[data-toggle="tooltip"]').tooltip()
	})

	$(".zakat-calc-btn").click(function () {
		var value = $(".zakat-calc-field").val()
		var x = value * 2.5 / 100
		$('.zakat-calc-result span').text(x)
		$('.zakat-calc-result').show()
	});

}