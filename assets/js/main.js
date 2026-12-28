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

    const heading = banner.querySelector(".page-banner-heading");
    const subtitle = banner.querySelector(".page-banner-subheading");

    // Mouse-following glow
    banner.addEventListener("mousemove", function (e) {
        const rect = banner.getBoundingClientRect();

        banner.style.setProperty(
            "--glow-x",
            `${e.clientX - rect.left}px`
        );

        banner.style.setProperty(
            "--glow-y",
            `${e.clientY - rect.top}px`
        );
    });

    // Heading subtle movement
    if (heading) {
        banner.addEventListener("mousemove", function (e) {
            const rect = banner.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            heading.style.transform =
                `translate(${x * 5}px, ${y * 5}px)`;
        });

        banner.addEventListener("mouseleave", function () {
            heading.style.transform = "translate(0, 0)";
        });
    }

    // Scroll fade
    window.addEventListener("scroll", function () {
        const opacity = Math.max(0, 1 - window.scrollY / 450);

        if (heading) heading.style.opacity = opacity;
        if (subtitle) subtitle.style.opacity = opacity;
    }, { passive: true });
});




document.addEventListener("DOMContentLoaded", function () {
    const banner = document.querySelector(
        "body.page-home .page-banner"
    );

    if (!banner) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Remove previous canvas if present
    const previous = banner.querySelector("#literary-particles");
    if (previous) previous.remove();

    const canvas = document.createElement("canvas");
    canvas.id = "literary-particles";
    banner.prepend(canvas);

    const ctx = canvas.getContext("2d");

    const literaryWords = [
        "문학", "돌봄", "소설", "시", "인물",
        "젠더", "읽기", "쓰기", "질문", "언어",
        "사건", "광장", "기록", "여성", "연결",
        "균열", "세계", "노동", "사회", "독해",
        "비평", "텍스트", "작가", "장애", "정치"
    ];

    const mouse = {
        x: -1000,
        y: -1000,
        active: false
    };

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame;

    const PARTICLE_COUNT = 38;
    const CONNECTION_DISTANCE = 190;
    const MOUSE_RADIUS = 170;

    function createParticle() {
        const word = literaryWords[
            Math.floor(Math.random() * literaryWords.length)
        ];

        return {
            word: word,
            x: Math.random() * width,
            y: Math.random() * height,

            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,

            size: Math.random() * 10 + 9,
            opacity: Math.random() * 0.30 + 0.35,

            rotation: (Math.random() - 0.5) * 0.25,
            rotationSpeed: (Math.random() - 0.5) * 0.0008,

            phase: Math.random() * Math.PI * 2
        };
    }

    function resize() {
        const rect = banner.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from(
            { length: PARTICLE_COUNT },
            createParticle
        );
    }

    function updateParticle(p, time) {
        // Gentle floating motion
        p.vx += Math.sin(time * 0.0004 + p.phase) * 0.001;
        p.vy += Math.cos(time * 0.00035 + p.phase) * 0.001;

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (mouse.active && distance < MOUSE_RADIUS && distance > 0) {
            const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS;

            p.vx += (dx / distance) * force * 0.045;
            p.vy += (dy / distance) * force * 0.045;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Natural friction
        p.vx *= 0.992;
        p.vy *= 0.992;

        // Rotation
        p.rotation += p.rotationSpeed;

        // Keep particles inside the banner
        const margin = 60;

        if (p.x < margin) p.vx += 0.003;
        if (p.x > width - margin) p.vx -= 0.003;
        if (p.y < margin) p.vy += 0.003;
        if (p.y > height - margin) p.vy -= 0.003;
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];

                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < CONNECTION_DISTANCE) {
                    const opacity =
                        (1 - distance / CONNECTION_DISTANCE) * 0.25;

                    // Curved flowing lines
                    const mx = (a.x + b.x) / 2;
                    const my = (a.y + b.y) / 2;

                    const bend = Math.sin(
                        performance.now() * 0.0005 + i
                    ) * 13;

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.quadraticCurveTo(
                        mx + bend,
                        my - bend,
                        b.x,
                        b.y
                    );

                    ctx.strokeStyle =
                        `rgba(40,40,40,${opacity})`;

                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
    }

    function drawParticles(time) {
        particles.forEach(p => {
            ctx.save();

            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);

            ctx.font =
                `300 ${p.size}px "Noto Serif KR", Georgia, serif`;

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const opacity =
                p.opacity +
                Math.sin(time * 0.001 + p.phase) * 0.035;

            ctx.fillStyle =
                `rgba(25,25,25,${Math.max(0, opacity)})`;

            ctx.fillText(p.word, 0, 0);

            ctx.restore();
        });
    }

    function animate(time) {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => updateParticle(p, time));

        drawConnections();
        drawParticles(time);

        animationFrame = requestAnimationFrame(animate);
    }

    // Mouse interaction
    banner.addEventListener("mousemove", function (e) {
        const rect = banner.getBoundingClientRect();

        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
    });

    banner.addEventListener("mouseleave", function () {
        mouse.active = false;
        mouse.x = -1000;
        mouse.y = -1000;
    });

    // Touch interaction
    banner.addEventListener("touchmove", function (e) {
        const rect = banner.getBoundingClientRect();
        const touch = e.touches[0];

        mouse.x = touch.clientX - rect.left;
        mouse.y = touch.clientY - rect.top;
        mouse.active = true;
    }, { passive: true });

    banner.addEventListener("touchend", function () {
        mouse.active = false;
    });

    // Pause when page is hidden
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            cancelAnimationFrame(animationFrame);
        } else {
            animationFrame = requestAnimationFrame(animate);
        }
    });

    resize();
    animate(0);

    window.addEventListener("resize", resize);
});


