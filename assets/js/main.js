console.log("MY MAIN.JS IS RUNNING");
// Fix DOM matches function
if (!Element.prototype.matches) {
  Element.prototype.matches =
    Element.prototype.matchesSelector ||
    Element.prototype.mozMatchesSelector ||
    Element.prototype.msMatchesSelector ||
    Element.prototype.oMatchesSelector ||
    Element.prototype.webkitMatchesSelector ||
    function(s) {
      var matches = (this.document || this.ownerDocument).querySelectorAll(s),
        i = matches.length;
      while (--i >= 0 && matches.item(i) !== this) {}
      return i > -1;
    };
}

// Get Scroll position
function getScrollPos() {
  var supportPageOffset = window.pageXOffset !== undefined;
  var isCSS1Compat = ((document.compatMode || "") === "CSS1Compat");

  var x = supportPageOffset ? window.pageXOffset : isCSS1Compat ? document.documentElement.scrollLeft : document.body.scrollLeft;
  var y = supportPageOffset ? window.pageYOffset : isCSS1Compat ? document.documentElement.scrollTop : document.body.scrollTop;

  return { x: x, y: y };
}

var _scrollTimer = [];

// Smooth scroll
function smoothScrollTo(y, time) {
  time = time == undefined ? 500 : time;

  var scrollPos = getScrollPos();
  var count = 60;
  var length = (y - scrollPos.y);

  function easeInOut(k) {
    return .5 * (Math.sin((k - .5) * Math.PI) + 1);
  }

  for (var i = _scrollTimer.length - 1; i >= 0; i--) {
    clearTimeout(_scrollTimer[i]);
  }

  for (var i = 0; i <= count; i++) {
    (function() {
      var cur = i;
      _scrollTimer[cur] = setTimeout(function() {
        window.scrollTo(
          scrollPos.x,
          scrollPos.y + length * easeInOut(cur/count)
        );
      }, (time / count) * cur);
    })();
  }
}


$(document).ready(function () {
  var $button = $('.btn-search');
  var $wrapper = $('.search-wrapper');
  var $form = $('.search-form');
  var $field = $('.search-field');

  // Open search
  $button.off('click.search').on('click.search', function (e) {
    e.preventDefault();

    console.log('Opening search');

    $('body').addClass('search-overlay');
    $wrapper.stop(true, true).show();

    setTimeout(function () {
      $form.addClass('active');
      $field.trigger('focus');
    }, 20);
  });

  // Close search
  $wrapper.find('.btn-close').off('click.search').on('click.search', function (e) {
    e.preventDefault();

    $('body').removeClass('search-overlay');
    $form.removeClass('active');

    setTimeout(function () {
      $wrapper.hide();
    }, 300);
  });

  // Initialize search
  if ($field.length && typeof $.fn.simpleJekyllSearch === 'function') {
    $field.simpleJekyllSearch({
  jsonFile: '/search.json',
  searchResults: '.search-wrapper .results',
  searchResultsTitle: '<h4>검색 결과</h4>',
  noResults: '<p>검색 결과가 없습니다.<br/><small>다른 검색어로 다시 시도해 보세요.</small></p>',
  limit: 10
    });
  }
});


(function ($) {
  function initSearchOverlay() {
    var $button = $('.btn-search');
    var $wrapper = $('.search-wrapper');
    var $form = $('.search-form');
    var $field = $('.search-field');

    if (!$button.length || !$wrapper.length || !$form.length) {
      return;
    }

    // Prevent duplicate event registration
    $button.off('click.searchOverlay');

    $button.on('click.searchOverlay', function (e) {
      e.preventDefault();

      $('body').addClass('search-overlay');
      $wrapper.stop(true, true).show();

      setTimeout(function () {
        $form.addClass('active');
        $field.trigger('focus');
      }, 20);
    });

    $wrapper.find('.btn-close')
      .off('click.searchOverlay')
      .on('click.searchOverlay', function (e) {
        e.preventDefault();

        $('body').removeClass('search-overlay');
        $form.removeClass('active');

        setTimeout(function () {
          $wrapper.hide();
        }, 300);
      });

    $(document)
      .off('keydown.searchOverlay')
      .on('keydown.searchOverlay', function (e) {
        if (e.key === 'Escape') {
          $('body').removeClass('search-overlay');
          $form.removeClass('active');

          setTimeout(function () {
            $wrapper.hide();
          }, 300);
        }
      });

    if (
      $field.length &&
      typeof $.fn.simpleJekyllSearch === 'function' &&
      !$field.data('searchInitialized')
    ) {
      $field.simpleJekyllSearch({
  jsonFile: '/search.json',
  searchResults: '.search-wrapper .results',
  searchResultsTitle: '<h4>검색 결과</h4>',
  noResults: '<p>검색 결과가 없습니다.<br/><small>다른 검색어로 다시 시도해 보세요.</small></p>',
  limit: 10
});

      $field.data('searchInitialized', true);
    }
  }

  $(initSearchOverlay);
})(jQuery);

document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.btn-search');
  var wrapper = document.querySelector('.search-wrapper');
  var form = document.querySelector('.search-form');

  console.log('SEARCH INIT:', !!btn, !!wrapper, !!form);

  if (!btn || !wrapper || !form) return;

  btn.addEventListener('click', function () {
    console.log('SEARCH CLICKED');

    document.body.classList.add('search-overlay');
    wrapper.style.display = 'block';

    setTimeout(function () {
      form.classList.add('active');
    }, 20);
  });
});

console.log("MY MAIN.JS FINISHED");




document.addEventListener("DOMContentLoaded", function () {
    const banner = document.querySelector(
        "body.page-home .page-banner"
    );

    if (!banner) return;

    const heading = banner.querySelector(
        ".page-banner-heading"
    );

    const subtitle = banner.querySelector(
        ".page-banner-subheading"
    );

    // Mouse-following glow
    banner.addEventListener("mousemove", function (e) {
        const rect = banner.getBoundingClientRect();

        banner.style.setProperty(
            "--glow-x",
            (e.clientX - rect.left) + "px"
        );

        banner.style.setProperty(
            "--glow-y",
            (e.clientY - rect.top) + "px"
        );
    });

    // Hover interaction for READ · THINK · WRITE
    if (subtitle) {
        const words = subtitle.querySelectorAll("span");

        words.forEach(function (word) {
            word.style.transition =
                "opacity .35s ease, transform .35s ease";

            word.addEventListener("mouseenter", function () {
                words.forEach(function (other) {
                    other.style.opacity =
                        other === word ? "1" : ".35";
                });

                word.style.transform = "translateY(-3px)";
            });

            word.addEventListener("mouseleave", function () {
                words.forEach(function (other) {
                    other.style.opacity = "1";
                    other.style.transform = "translateY(0)";
                });
            });
        });
    }

    // Fade banner text on scroll
    window.addEventListener("scroll", function () {
        const fade = Math.max(
            0,
            1 - window.scrollY / 400
        );

        if (heading) {
            heading.style.opacity = fade;
        }

        if (subtitle) {
            subtitle.style.opacity = fade;
        }
    }, { passive: true });
});

