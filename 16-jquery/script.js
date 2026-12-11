$(function () {
  console.log('jQuery подключена, версия:', $.fn.jquery);

  var textChanged = false;
  var panelVisible = true;
  var styleApplied = false;
  var isEnlarged = false;
  var favoriteClicks = 0;

  $('#btn-change-text').on('click', function () {
    if (!textChanged) {
      $('#book-summary').text('Доступна осенняя подборка классических романов и повестей.');
      $('#book-meta').html('Обновление раздела: <strong>добавлены издания с примечаниями</strong>.');
      textChanged = true;
    } else {
      $('#book-summary').text('В каталоге 142 книги русской и зарубежной классики.');
      $('#book-meta').html('Новые поступления добавляются по понедельникам.');
      textChanged = false;
    }
  });

  $('#btn-toggle-visibility').on('click', function () {
    if (panelVisible) {
      $('#content-panel').hide();
      panelVisible = false;
    } else {
      $('#content-panel').show();
      panelVisible = true;
    }
  });

  $('#btn-toggle-style').on('click', function () {
    $('#content-panel').toggleClass('styled-highlight');
    styleApplied = !styleApplied;
    $('#book-summary').css('font-weight', styleApplied ? '600' : '400');
  });

  $('#btn-add-item').on('click', function () {
    var title = $.trim($('#note-input').val());
    if (!title) {
      $('#note-input').css('border-color', '#b91c1c').focus();
      return;
    }
    $('#note-input').css('border-color', '#e5e7eb');

    var li = $('<li></li>');
    li.append($('<span></span>').text(title));
    li.append('<button type="button" class="btn btn-danger btn-small btn-remove-item">Удалить</button>');
    $('#reading-list').append(li);
    $('#note-input').val('');
  });

  $('#reading-list').on('click', '.btn-remove-item', function () {
    $(this).closest('li').remove();
  });

  $('#btn-move-right').click(function () {
    $('#book-emblem').stop(true, false).animate({ left: '220px' }, 400);
  });

  $('#btn-move-left').click(function () {
    $('#book-emblem').stop(true, false).animate({ left: '0px' }, 400);
  });

  $('#btn-resize').click(function () {
    if (!isEnlarged) {
      $('#book-emblem').stop(true, false).animate({ width: '116px', height: '116px' }, 350);
    } else {
      $('#book-emblem').stop(true, false).animate({ width: '80px', height: '80px' }, 350);
    }
    isEnlarged = !isEnlarged;
  });

  $('#btn-fade-out').click(function () {
    $('#book-emblem').fadeOut(350);
  });

  $('#btn-fade-in').click(function () {
    $('#book-emblem').fadeIn(350);
  });

  $('#btn-fade-toggle').click(function () {
    $('#book-emblem').fadeToggle(350);
  });

  $('#book-card')
    .mouseenter(function () {
      $(this).addClass('card-hovered');
    })
    .mouseleave(function () {
      $(this).removeClass('card-hovered');
    });

  $('#btn-details').click(function () {
    var details = $('#book-details');
    if (details.is(':visible')) {
      details.hide();
      $(this).text('Подробнее');
    } else {
      details.show();
      $(this).text('Скрыть');
    }
  });

  $('#btn-favorite').on('click', function () {
    favoriteClicks += 1;
    $('#fav-counter').text(favoriteClicks);

    var btn = $(this);
    if (btn.hasClass('btn-favorited')) {
      btn.removeClass('btn-favorited').text('Добавить в избранное');
      $('#fav-notice').text('Книга убрана из избранного.').show();
    } else {
      btn.addClass('btn-favorited').text('В избранном');
      $('#fav-notice').text('Книга добавлена в избранное.').show();
    }
  });

  if (typeof Swiper !== 'undefined') {
    new Swiper('.books-swiper', {
      loop: true,
      speed: 500,
      spaceBetween: 16,
      slidesPerView: 1,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        900: { slidesPerView: 3 }
      }
    });
  }
});
