var slideWrapper = $(".main-slider"),
    iframes = slideWrapper.find('.embed-player'),
    lazyImages = slideWrapper.find('.slide-image'),
    lazyCounter = 0;

// POST commands to YouTube or Vimeo API
function postMessageToPlayer(player, command) {
    if (player == null || command == null) return;
    player.contentWindow.postMessage(JSON.stringify(command), "*");
}

// When the slide is changing
function playPauseVideo(slick, control) {
    var currentSlide, slideType, startTime, player, video;

    currentSlide = slick.find(".slick-current");
    slideType = currentSlide.attr("class").split(" ")[1];
    player = currentSlide.find("iframe").get(0);
    startTime = currentSlide.data("video-start");

    if (slideType === "vimeo") {
        switch (control) {
            case "play":
                if ((startTime != null && startTime > 0) && !currentSlide.hasClass('started')) {
                    currentSlide.addClass('started');
                    postMessageToPlayer(player, {
                        "method": "setCurrentTime",
                        "value": startTime
                    });
                }
                postMessageToPlayer(player, {
                    "method": "play",
                    "value": 1
                });
                break;
            case "pause":
                postMessageToPlayer(player, {
                    "method": "pause",
                    "value": 1
                });
                break;
        }
    } else if (slideType === "youtube") {
        switch (control) {
            case "play":
                postMessageToPlayer(player, {
                    "event": "command",
                    "func": "mute"
                });
                postMessageToPlayer(player, {
                    "event": "command",
                    "func": "playVideo"
                });
                break;
            case "pause":
                postMessageToPlayer(player, {
                    "event": "command",
                    "func": "pauseVideo"
                });
                break;
        }
    } else if (slideType === "video") {
        video = currentSlide.children("video").get(0);
        if (video != null) {
            if (control === "play") {
                video.play();
            } else {
                video.pause();
            }
        }
    }
}

// Resize player
function resizePlayer(iframes, ratio) {
    if (!iframes[0]) return;
    var win = $(".main-slider"),
        width = win.width(),
        playerWidth,
        height = win.height(),
        playerHeight,
        ratio = ratio || 16 / 9;

    iframes.each(function () {
        var current = $(this);
        if (width / ratio < height) {
            playerWidth = Math.ceil(height * ratio);
            current.width(playerWidth).height(height).css({
                left: (width - playerWidth) / 2,
                top: 0
            });
        } else {
            playerHeight = Math.ceil(width / ratio);
            current.width(width).height(playerHeight).css({
                left: 0,
                top: (height - playerHeight) / 2
            });
        }
    });
}

// DOM Ready
$(function () {
    // Initialize
    slideWrapper.on("init", function (slick) {
        slick = $(slick.currentTarget);
        setTimeout(function () {
            playPauseVideo(slick, "play");
        }, 1000);
        resizePlayer(iframes, 16 / 9);
    });
    slideWrapper.on("beforeChange", function (event, slick) {
        slick = $(slick.$slider);
        playPauseVideo(slick, "pause");
    });
    slideWrapper.on("afterChange", function (event, slick) {
        slick = $(slick.$slider);
        playPauseVideo(slick, "play");
    });
    slideWrapper.on("lazyLoaded", function (event, slick, image, imageSource) {
        lazyCounter++;
        if (lazyCounter === lazyImages.length) {
            lazyImages.addClass('show');
            // slideWrapper.slick("slickPlay");
        }
    });

    //start the slider
    slideWrapper.slick({
        fade: true,
        autoplay: true,
        autoplaySpeed: 4000,
        lazyLoad: "progressive",
        speed: 600,
        arrows: false,
        dots: true,
        cssEase: "cubic-bezier(0.87, 0.03, 0.41, 0.9)"
    });
});

// Resize event
$(window).on("resize.slickVideoPlayer", function () {
    resizePlayer(iframes, 16 / 9);
});

(function($) {
  "use strict";

  /*------------------------------------
		Preloader
	--------------------------------------*/
  $(window).on("load", function() {
    $("#preloader")
      .delay(350)
      .fadeOut("slow");
    $("body")
      .delay(350)
      .css({ overflow: "visible" });
  });

  /*------------------------------------
		Mobile Menu
	--------------------------------------*/

  $("#mobile-menu-active").metisMenu();

  $("#mobile-menu-active .has-dropdown > a").on("click", function(e) {
    e.preventDefault();
  });

  $(".hamburger-menu > a").on("click", function(e) {
    e.preventDefault();
    $(".slide-bar").toggleClass("show");
    $("body").addClass("on-side");
    $(".body-overlay").addClass("active");
    $(this).addClass("active");
  });

  $(".close-mobile-menu > a").on("click", function(e) {
    e.preventDefault();
    $(".slide-bar").removeClass("show");
    $("body").removeClass("on-side");
    $(".body-overlay").removeClass("active");
    $(".hamburger-menu > a").removeClass("active");
  });

  $(".body-overlay").on("click", function() {
    $(this).removeClass("active");
    $(".slide-bar").removeClass("show");
    $("body").removeClass("on-side");
    $(".hamburger-menu > a").removeClass("active");
  });

  /* Search
	-------------------------------------------------------*/
  var $searchWrap = $(".search-wrap");
  var $navSearch = $(".nav-search");
  var $searchClose = $("#search-close");

  $(".search-trigger").on("click", function(e) {
    e.preventDefault();
    $searchWrap.animate({ opacity: "toggle" }, 500);
    $navSearch.add($searchClose).addClass("open");
  });

  $(".search-close").on("click", function(e) {
    e.preventDefault();
    $searchWrap.animate({ opacity: "toggle" }, 500);
    $navSearch.add($searchClose).removeClass("open");
  });

  function closeSearch() {
    $searchWrap.fadeOut(200);
    $navSearch.add($searchClose).removeClass("open");
  }

  $(document.body).on("click", function(e) {
    closeSearch();
  });

  $(".search-trigger, .main-search-input").on("click", function(e) {
    e.stopPropagation();
  });

  //extra_btn
  $(".extra_btn").click(function() {
    $(".extra_info").addClass("info-open");
  });
  $(".close_icon").click(function() {
    $(".extra_info").removeClass("info-open");
  });

  //sticky-menu
  $(window).on("scroll", function() {
    var scroll = $(window).scrollTop();
    if (scroll < 200) {
      $(".main-header-area").removeClass("sticky");
    } else {
      $(".main-header-area").addClass("sticky");
    }
  });

  // -------------------------- scroll animate
  var links = $("a.scroll-target");
  links.on("click", function() {
    if (
      location.pathname.replace(/^\//, "") ==
        this.pathname.replace(/^\//, "") ||
      location.hostname == this.hostname
    ) {
      var target = $(this.hash);
      target = target.length ? target : $("[name=" + this.hash.slice(1) + "]");
      if (target.length) {
        $("html,body").animate(
          {
            scrollTop: target.offset().top - 75,
          },
          1000
        );
        return false;
      }
    }
  });

  // mainSlider
  function mainSlider() {
    var BasicSlider = $(".slider-active");
    BasicSlider.on("init", function(e, slick) {
      var $firstAnimatingElements = $(".single-slider:first-child").find(
        "[data-animation]"
      );
      doAnimations($firstAnimatingElements);
    });
    BasicSlider.on("beforeChange", function(e, slick, currentSlide, nextSlide) {
      var $animatingElements = $(
        '.single-slider[data-slick-index="' + nextSlide + '"]'
      ).find("[data-animation]");
      doAnimations($animatingElements);
    });
    BasicSlider.slick({
      autoplay: true,
      autoplaySpeed: 5000,
      dots: false,
      fade: true,
      speed: 1000,
      arrows: true,
      cssEase: "linear",
      prevArrow:
        '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
      nextArrow:
        '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
      responsive: [
        { breakpoint: 1250, settings: { dots: false, arrows: false } },
        { breakpoint: 850, settings: { dots: false, arrows: false } },
      ],
    });

    function doAnimations(elements) {
      var animationEndEvents =
        "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend";
      elements.each(function() {
        var $this = $(this);
        var $animationDelay = $this.data("delay");
        var $animationType = "animated " + $this.data("animation");
        $this.css({
          "animation-delay": $animationDelay,
          "-webkit-animation-delay": $animationDelay,
        });
        $this.addClass($animationType).one(animationEndEvents, function() {
          $this.removeClass($animationType);
        });
      });
    }
  }
  mainSlider();

  //project-slider
  $(".testimonial-active").slick({
    infinite: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 2,
    slidesToScroll: 2,
    prevArrow:
      '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 960,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });

  //project-slider
  $(".testimonial-active-02").slick({
    infinite: false,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow:
      '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  });
  //project-slider
  $(".testimonial-active-04").slick({
    infinite: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow:
      '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1050,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 760,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
  //project-slider
  $(".testimonial-active-05").slick({
    infinite: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    prevArrow:
      '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1800,
        settings: {
          arrows: false,
        },
      },
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 4,
          arrows: false,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          arrows: false,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  });
  //project-slider
  $(".testtimonial-item-active").slick({
    infinite: true,
    arrows: false,
    dots: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 2,
    slidesToScroll: 1,
    prevArrow:
      '<button type="button" class="slick-prev"><i class="far fa-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="far fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  });

  //tbrand-active
  $(".brand-active").slick({
    infinite: true,
    arrows: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1250,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });

  // owlCarousel
  $(".owlcarousel").owlCarousel({
    loop: true,
    margin: 0,
    items: 2,
    navText: [
      '<i class="fa fa-angle-left"></i>',
      '<i class="fa fa-angle-right"></i>',
    ],
    nav: true,
    dots: false,
    responsive: {
      0: {
        items: 1,
      },
      767: {
        items: 2,
      },
      992: {
        items: 2,
      },
    },
  });

  // //parallax
  // var scene = document.getElementsById('scene');
  // var parallaxInstance = new Parallax(scene, {
  //   relativeInput: true
  // });

  /* magnificPopup img view */
  $(".popup-image").magnificPopup({
    type: "image",
    gallery: {
      enabled: true,
    },
  });

  /* magnificPopup video view */
  $(".popup-video").magnificPopup({
    type: "iframe",
  });

  // active-class
  $(".features").on("mouseenter", function() {
    $(this)
      .addClass("active")
      .parent()
      .siblings()
      .find(".features")
      .removeClass("active");
  });

  var langDirection = $("body").attr("class");
  if (langDirection == "rtl") {
    var isotopDrirection = false;
  } else {
    var isotopDrirection = true;
  }

  // isotop
  $(".grid").imagesLoaded(function() {
    // init Isotope
    var $grid = $(".grid").isotope({
      itemSelector: ".grid-item",
      percentPosition: true,
      originLeft: isotopDrirection,
      masonry: {
        // use outer width of grid-sizer for columnWidth
        columnWidth: 1,
        gutter: 0,
      },
    });
    // filter items on button click
    $(".portfolio-menu").on("click", "button", function() {
      var filterValue = $(this).attr("data-filter");
      $grid.isotope({ filter: filterValue });
    });
  });

  //for menu active class
  $(".portfolio-menu button").on("click", function(event) {
    $(this)
      .siblings(".active")
      .removeClass("active");
    $(this).addClass("active");
    event.preventDefault();
  });

  //counter
  $(".counter").counterUp({
    delay: 10,
    time: 3000,
  });

  // scrollToTop
  $.scrollUp({
    scrollName: "scrollUp", // Element ID
    topDistance: "300", // Distance from top before showing element (px)
    topSpeed: 500, // Speed back to top (ms)
    animation: "fade", // Fade, slide, none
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
      mobile: true,
    }).init();
  }
  wowAnimation();
  // wow animation - end
  // -
  // // WOW active
  // new WOW().init();
  //progress-bar
  $(".chart").easyPieChart({
    barColor: "#fff",
    trackColor: "#ebe7e7",
    lineWidth: 10,
    lineCap: "square",
    scaleColor: 0,
    scaleLength: 0,
    size: 120,
    animate: {
      duration: 2000,
      enabled: true,
    },
  });
  //progress-bar
  $(".chart2").easyPieChart({
    barColor: "#f15b43",
    trackColor: "#e3e3e3",
    lineWidth: 7,
    lineCap: "square",
    scaleColor: 0,
    scaleLength: 0,
    size: 120,
    animate: {
      duration: 2000,
      enabled: true,
    },
  });

  //nice-select
  // $(document).ready(function() {
  //   $("select").niceSelect();
  // });
})(jQuery);

var langDirection = $("body").attr("class");
if (langDirection == "rtl") {
  var rtlVal = true;
} else {
  var rtlVal = false;
}

//for donation active class
$(".cont_btn").on("click", function(event) {
  $(this)
    .siblings(".active")
    .removeClass("active");
  $(this).addClass("active");
  event.preventDefault();
});

$(".home-cases-carousel").owlCarousel({
  loop: true,
  autoplay: true,
  autoplayTimeout: 5000,
  autoplayHoverPause: true,
  margin: 20,
  nav: true,
  rtl: rtlVal,
  touchDrag: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left"></i>',
    '<i class="fa fa-angle-right"></i>',
  ],
  responsive: {
    0: {
      items: 1,
    },
    767: {
      items: 2,
    },
    1000: {
      items: 3,
    },
  },
});

$(".home-blog-carousel").owlCarousel({
  loop: true,
  autoplay: true,
  autoplayTimeout: 5000,
  autoplayHoverPause: true,
  margin: 20,
  nav: true,
  rtl: rtlVal,
  touchDrag: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left"></i>',
    '<i class="fa fa-angle-right"></i>',
  ],
  responsive: {
    0: {
      items: 1,
    },
    767: {
      items: 2,
    },
    1000: {
      items: 3,
    },
  },
});

$(".home-main-carousel").owlCarousel({
  loop: true,
  autoplay: true,
  autoplayTimeout: 7000,
  autoplayHoverPause: false,
  margin: 20,
  nav: true,
  rtl: rtlVal,
  touchDrag: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left"></i>',
    '<i class="fa fa-angle-right"></i>',
  ],
  responsive: {
    0: {
      items: 1,
    },
    767: {
      items: 1,
    },
    1000: {
      items: 1,
    },
  },
});

$(".case-slider").owlCarousel({
  loop: true,
  autoplay: true,
  autoplayTimeout: 7000,
  autoplayHoverPause: false,
  margin: 20,
  nav: true,
  rtl: rtlVal,
  touchDrag: true,
  dots: false,
  navText:
    this.locale == "ar"
      ? [
          '<i class="fa fa-angle-left"></i>',
          '<i class="fa fa-angle-right"></i>',
        ]
      : [
          '<i class="fa fa-angle-right"></i>',
          '<i class="fa fa-angle-left"></i>',
        ],
  responsive: {
    0: {
      items: 1,
    },
    767: {
      items: 1,
    },
    1000: {
      items: 1,
    },
  },
});

$(function() {
  $('[data-toggle="tooltip"]').tooltip();
});

$(".zakat-calc-btn").click(function() {
  var value = $(".zakat-calc-field").val();
  var x = (value * 2.5) / 100;
  $(".zakat-calc-result span").text(x);
  $(".zakat-calc-result").show();
});