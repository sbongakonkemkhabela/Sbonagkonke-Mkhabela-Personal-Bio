(function () {
    'use strict';


    var y = document.getelementbyid('year');
    if (y)  y.textcontent = new date().getfullyear(); 

    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    function setMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle ('is-open', open);
        toggle.querySelector('.menu-toggle__label').textContext = open ? 'Close' : 'Menu';

    }
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            setMenu(toggle.getAttribute('aria-expanded') !== 'true');
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') 
                {
        setMenu(false);
        toggle.focus();
                }               
        });
    }

  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

var form = document.getElementById('contact-form');
var note = document.getElementById('form-note');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            note.textContent = 'Please fill in all required fields.';
            var bad = form.querySelector(':invalid');
            if (bad) bad.focus();
            return;
        }

        var d = new FormData(form);
       var body = d.get('message') + '\n\n' + d.get('name') + ' (' + d.get('email') + ')';
       window.location.href = 'mailto:mkhabelafefe@gmail.com'
       + '?subject=' + encodeURIComponent(d.get('subject')) 
       + '&body=' + encodeURIComponent(body);
       note.textContent = 'Thank you for your message. Your email client should open shortly.';
    });
}

})();
