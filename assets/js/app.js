/* Stratford Day School — jQuery interactions shared by every page. */
$(function () {
  'use strict';

  var page = $('body').data('page') || 'home';
  var navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'academics', label: 'Academics', href: 'academics.html' },
    { id: 'facilities', label: 'Facilities', href: 'facilities.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  var navMarkup = navItems.map(function (item) {
    var active = item.id === page ? ' is-active' : '';
    var current = item.id === page ? ' aria-current="page"' : '';
    return '<a class="' + active.trim() + '" data-page="' + item.id + '" href="' + item.href + '"' + current + '>' + item.label + '</a>';
  }).join('');
  var schoolPages = ['about', 'management', 'secretary', 'principal'];
  var lifePages = ['activities', 'gallery', 'calendar', 'notices'];
  var schoolActive = schoolPages.indexOf(page) !== -1;
  var lifeActive = lifePages.indexOf(page) !== -1;

  $('#site-header').html(
    '<div class="site-topline"><div class="container site-topline__inner">' +
      '<div class="site-topline__contact"><a href="tel:03216235161"><i class="bi bi-telephone"></i> 03216-235161</a><a href="mailto:sds.habra@gmail.com"><i class="bi bi-envelope"></i> sds.habra@gmail.com</a></div>' +
      '<span class="site-topline__note">Affiliated to CISCE · WB 339</span>' +
    '</div></div>' +
    '<header class="site-header"><div class="container site-nav">' +
      '<a class="site-brand" href="index.html" aria-label="Stratford Day School home"><img src="assets/images/logo.png" alt=""><span>STRATFORD<br>DAY SCHOOL<small>Habra · ICSE &amp; ISC</small></span></a>' +
      '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-menu"><i class="bi bi-list"></i></button>' +
      '<nav class="site-menu" id="site-menu" aria-label="Main navigation">' +
        '<div class="nav-dropdown' + (schoolActive ? ' is-active' : '') + '"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">Our school <i class="bi bi-chevron-down"></i></button><div class="nav-dropdown__menu"><a data-page="about" href="about.html">School foundation</a><a data-page="management" href="management.html">Management</a><a data-page="secretary" href="secretary.html">Secretary’s desk</a><a data-page="principal" href="principal.html">Principal’s desk</a></div></div>' +
        navMarkup +
        '<div class="nav-dropdown' + (lifeActive ? ' is-active' : '') + '"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">School life <i class="bi bi-chevron-down"></i></button><div class="nav-dropdown__menu"><a data-page="activities" href="activities.html">Curricular activities</a><a data-page="gallery" href="gallery.html">Gallery</a><a data-page="calendar" href="calendar.html">School calendar</a><a data-page="notices" href="notices.html">Notices</a></div></div>' +
        '<a class="nav-apply" href="admission.html">Admission enquiry <i class="bi bi-arrow-up-right"></i></a></nav>' +
    '</div></header>'
  );

  $('#site-footer').html(
    '<footer class="site-footer"><div class="container footer-main">' +
      '<div class="footer-brand"><a href="index.html" aria-label="Stratford Day School home"><img src="assets/images/logo.png" alt="Stratford Day School"></a><p>Learning, friendship and discovery in Habra. Stratford Day School is affiliated to the Council for the Indian School Certificate Examinations.</p><a class="button button--gold" href="admission.html">Explore admissions <i class="bi bi-arrow-up-right"></i></a></div>' +
      '<div><h2 class="footer-title">Explore</h2><div class="footer-links"><a href="about.html">School foundation</a><a href="management.html">Management</a><a href="secretary.html">Secretary’s desk</a><a href="principal.html">Principal’s desk</a><a href="academics.html">Academics</a><a href="facilities.html">Facilities</a><a href="activities.html">Activities</a><a href="gallery.html">Gallery</a><a href="calendar.html">Calendar</a><a href="notices.html">Notices</a><a href="contact.html">Contact</a></div></div>' +
      '<div><h2 class="footer-title">Visit &amp; connect</h2><div class="footer-contact"><a href="https://maps.google.com/?q=Stratford+Day+School+Habra" target="_blank" rel="noopener"><i class="bi bi-geo-alt"></i><span>Kamarthuba, Habra, North 24 Parganas, West Bengal 743263</span></a><a href="tel:03216235161"><i class="bi bi-telephone"></i><span>03216-235161 · +91 87683 25533</span></a><a href="mailto:sds.habra@gmail.com"><i class="bi bi-envelope"></i><span>sds.habra@gmail.com</span></a><span><i class="bi bi-clock"></i> Monday–Friday · 10:30 am–3:00 pm</span></div></div>' +
    '</div><div class="footer-bottom"><div class="container footer-bottom__inner"><span>© <span class="js-year"></span> Stratford Day School · Portfolio recreation</span><a href="notices.html">School notices</a></div></div></footer>'
  );

  $('.site-menu [data-page="' + page + '"]').addClass('is-active').attr('aria-current', 'page');

  $('.js-year').text(new Date().getFullYear());

  $('.menu-toggle').on('click', function () {
    var isOpen = $(this).attr('aria-expanded') === 'true';
    $(this).attr({ 'aria-expanded': String(!isOpen), 'aria-label': isOpen ? 'Open navigation' : 'Close navigation' });
    $(this).find('i').toggleClass('bi-list', isOpen).toggleClass('bi-x-lg', !isOpen);
    $('#site-menu').toggleClass('is-open', !isOpen);
    $('body').toggleClass('menu-open', !isOpen);
  });

  $('.site-menu a').on('click', function () {
    $('.menu-toggle').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation' }).find('i').removeClass('bi-x-lg').addClass('bi-list');
    $('#site-menu').removeClass('is-open');
    $('body').removeClass('menu-open');
  });

  $('.nav-dropdown__toggle').on('click', function () {
    var $button = $(this);
    var open = $button.attr('aria-expanded') === 'true';
    $('.nav-dropdown__toggle').not(this).attr('aria-expanded', 'false').next('.nav-dropdown__menu').removeClass('is-open');
    $button.attr('aria-expanded', String(!open)).next('.nav-dropdown__menu').toggleClass('is-open', !open);
  });

  $('.nav-dropdown__menu a').on('click', function () {
    $('.nav-dropdown__toggle').attr('aria-expanded', 'false');
    $('.nav-dropdown__menu').removeClass('is-open');
    $('.site-menu').removeClass('is-open');
    $('.menu-toggle').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation' }).find('i').removeClass('bi-x-lg').addClass('bi-list');
    $('body').removeClass('menu-open');
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') {
      $('.menu-toggle').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation' }).find('i').removeClass('bi-x-lg').addClass('bi-list');
      $('#site-menu').removeClass('is-open');
      $('body').removeClass('menu-open');
      closeLightbox();
    }
  });

  function updateHeader() {
    $('.site-header').toggleClass('is-scrolled', $(window).scrollTop() > 12);
  }
  updateHeader();
  $(window).on('scroll', updateHeader);

  $('.gallery-filters').on('click', '.filter-button', function () {
    var filter = $(this).data('filter');
    $('.filter-button').removeClass('is-active').attr('aria-pressed', 'false');
    $(this).addClass('is-active').attr('aria-pressed', 'true');
    $('.gallery-tile').each(function () {
      var show = filter === 'all' || $(this).data('category') === filter;
      $(this).toggleClass('is-hidden', !show).attr('aria-hidden', String(!show));
    });
  });
  $('.filter-button').attr('aria-pressed', function () { return $(this).hasClass('is-active') ? 'true' : 'false'; });

  var $lightbox = $('<div class="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image"><figure class="lightbox__figure"><button class="lightbox__close" type="button" aria-label="Close image"><i class="bi bi-x-lg"></i></button><img src="" alt=""><figcaption></figcaption></figure></div>');
  $('body').append($lightbox);
  function closeLightbox() {
    $lightbox.removeClass('is-open');
    $('body').removeClass('lightbox-open');
  }
  $('.gallery-grid').on('click', '.gallery-tile', function () {
    var $tile = $(this);
    $lightbox.find('img').attr({ src: $tile.data('image'), alt: $tile.find('img').attr('alt') });
    $lightbox.find('figcaption').text($tile.data('caption'));
    $lightbox.addClass('is-open');
    $('body').addClass('lightbox-open');
    $lightbox.find('.lightbox__close').trigger('focus');
  });
  $lightbox.on('click', '.lightbox__close', closeLightbox);
  $lightbox.on('click', function (event) { if (event.target === this) closeLightbox(); });

  $('.js-mail-form').on('submit', function (event) {
    event.preventDefault();
    var form = this;
    var $form = $(form);
    var $feedback = $form.find('.form-feedback');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var fields = [];
    $form.serializeArray().forEach(function (field) {
      fields.push(field.name + ': ' + field.value);
    });
    var subject = encodeURIComponent($form.data('subject') || 'Website enquiry — Stratford Day School');
    var body = encodeURIComponent(fields.join('\n'));
    $feedback.text('Opening your email app with the enquiry prepared…');
    window.location.href = 'mailto:sds.habra@gmail.com?subject=' + subject + '&body=' + body;
  });
});
