jQuery.noConflict();
jQuery(document).ready(function ($) {

  //HEADER
  // if ($(window).length) {
  //   $(window).on("scroll", function () {
  //     if ($(window).scrollTop()) {
  //       $("header").addClass("shadow");
  //     } else {
  //       $("header").removeClass("shadow");
  //     }
  //   });
  // }

  window.onscroll = function () {
    let header = document.querySelector('header');
    let imgDiv = document.querySelector('.top-header .img');

    if (window.pageYOffset > 100) { // Adjust the value as needed
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };




  // NAV MENU
  // if ($("#nav-mobile").length) {
  //   $('#nav-mobile').hcOffcanvasNav({
  //     maxWidth: 1041,
  //     insertBack: true
  //   });
  // }

  document.querySelector('.menu-icon').addEventListener('click', function () {
    document.querySelector('.sidebar').classList.toggle('sidebar-open');
  });

  document.querySelector('.close-icon').addEventListener('click', function () {
    document.querySelector('.sidebar').classList.remove('sidebar-open');
  });


  if ($(".slider-trust .slider-1").length) {
    $('.slider-trust .slider-1').slick({
      infinite: true,
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 5000,
      cssEase: 'linear',
      arrows: false,
      pauseOnHover: false,
      pauseOnFocus: false,
      responsive: [
        {
          breakpoint: 1040,
          settings: {
            slidesToShow: 5,
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 3,
          }
        }
      ]
    });
  }

  if ($(".ref-hero-slider .ref-slide").length) {
    $('.ref-hero-slider .ref-slide').slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 3000,
    });
  }

  if ($(".ref-scroll .img-slide .img").length) {
    $('.ref-scroll .img-slide .img').slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 3000,
    });
  }


  // $(".accordeon .link").hover(function () {
  //   $(".accordeon .link").removeClass("hovered");
  //   $(this).addClass("hovered");
  // });

  $(".accordeon .link").hover(function () {
    $(".accordeon .link").removeClass("hovered");
    $(this).addClass("hovered");
  });

  // Keep the first item open initially
  $(document).ready(function () {
    $(".accordeon .link-1").addClass("hovered");
  });


  /* document.querySelectorAll('.team-link').forEach(function (link) {
     link.addEventListener('click', function (e) {
       e.preventDefault();
       const hiddenContent = this.querySelector('.hide');
 
       if (hiddenContent.style.opacity === '1') {
         hiddenContent.style.opacity = '0';
         hiddenContent.style.height = '0';
       } else {
         hiddenContent.style.opacity = '1';
         hiddenContent.style.height = 'auto';
       }
     });
   });*/





})



document.addEventListener('DOMContentLoaded', function () {
  const cols = document.querySelectorAll('.team-category .col');

  cols.forEach(function (col) {
    col.addEventListener('click', function (e) {
      e.preventDefault();
      // Toggle 'active' class
      this.classList.toggle('active');
    });
  });
});




