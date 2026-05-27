document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.header__menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('mobile-nav--open');
      document.body.classList.toggle('mobile-nav-open', !isOpen);
      mobileNav.classList.toggle('mobile-nav--open');
      menuBtn.classList.toggle('hamburger--active');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        document.body.classList.remove('mobile-nav-open');
        mobileNav.classList.remove('mobile-nav--open');
        menuBtn.classList.remove('hamburger--active');
      });
    });
  }

  const prevBtn = document.querySelector('.audience-slider__btn--prev');
  const nextBtn = document.querySelector('.audience-slider__btn--next');
  const cards = document.querySelectorAll('.audience-slider__card');
  const titleEl = document.getElementById('audienceTitle');
  const total = cards.length;
  let activeIndex = 0;

  function updateCards() {
    cards.forEach((card, i) => {
      card.style.display = 'flex';
      card.classList.toggle('audience-slider__card--active', i === activeIndex);
    });
    if (titleEl && cards[activeIndex]) {
      titleEl.textContent = cards[activeIndex].dataset.title;
    }
  }

  function goTo(index) {
    activeIndex = (index + total) % total;
    updateCards();
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', () => goTo(i));
  });

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
    nextBtn.addEventListener('click', () => goTo(activeIndex + 1));
  }

  updateCards();

  const header = document.querySelector('.header');
  const heroTitle = document.querySelector('.hero__title');

  if (header && heroTitle) {
    window.addEventListener('scroll', () => {
      const rect = heroTitle.getBoundingClientRect();
      if (rect.bottom < 0) {
        header.classList.add('header--hidden');
      } else {
        header.classList.remove('header--hidden');
      }
    });
  }

  const bank = document.querySelector('.benefits__bank');
  const banksInner = document.querySelector('.banks-section__inner');

  if (bank && banksInner) {
    let startDoc = { x: 0, y: 0 }, endDoc = { x: 0, y: 0 };
    let animStart = 0, animEnd = 0;

    function capturePositions() {
      const scrollY = window.scrollY;
      const r = bank.getBoundingClientRect();
      const bankW = bank.offsetWidth;
      const bankH = bank.offsetHeight;

      startDoc.x = r.left + scrollY;
      startDoc.y = r.top + scrollY;

      const tr = banksInner.getBoundingClientRect();
      endDoc.x = tr.left + scrollY + (tr.width - bankW) / 2;
      endDoc.y = tr.top + scrollY + tr.height - bankH;

      animStart = startDoc.y;
      animEnd = endDoc.y - window.innerHeight;
      if (animStart > animEnd) animStart = animEnd;
    }

    function updateBank() {
      const scrollY = window.scrollY;
      const progress = Math.min(Math.max((scrollY - animStart) / (animEnd - animStart), 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const dx = (endDoc.x - startDoc.x) * eased;
      const dy = (endDoc.y - startDoc.y) * eased;

      bank.style.transform = `translateX(-50%) translate(${dx}px, ${dy}px)`;
    }

    capturePositions();
    updateBank();
    window.addEventListener('scroll', updateBank, { passive: true });
    window.addEventListener('resize', () => { capturePositions(); updateBank(); });
  }

  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const isOpen = item.classList.contains('faq__item--active');
      document.querySelectorAll('.faq__item--active').forEach(open => {
        open.classList.remove('faq__item--active');
      });
      if (!isOpen) {
        item.classList.add('faq__item--active');
      }
    });
  });

  const phoneInput = document.querySelector('input[type="tel"]');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      let digits = phoneInput.value.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (!digits.startsWith('7')) digits = '7' + digits;
      const d = digits.slice(1, 11);
      let formatted = '+7';
      if (d.length > 0) formatted += ' (' + d.slice(0, 3);
      if (d.length > 3) formatted += ') ' + d.slice(3, 6);
      if (d.length > 6) formatted += '-' + d.slice(6, 8);
      if (d.length > 8) formatted += '-' + d.slice(8, 10);
      phoneInput.value = formatted;
    });
  }

  const pairs = [
    { container: '.header__right', btn: '.btn--outline', icon: '.header__arrow-link', dir: -1 },
    { container: '.hero__action', btn: '.hero__btn', icon: '.hero__btn-icon', dir: -1 },
    { container: '.composition__row--action', btn: '.about__btn', icon: '.about__btn-icon', dir: -1 },
    { container: '.comparison__action', btn: '.about__btn', icon: '.about__btn-icon', dir: -1 },
    { container: '.about__action', btn: '.about__btn', icon: '.about__btn-icon', dir: 1 },
    { container: '.banks-section__action', btn: '.about__btn', icon: '.about__btn-icon', dir: 1 },
    { container: '.contact__action', btn: '.contact__btn', icon: '.contact__action-arrow', dir: 1 },
    { container: '.promo-product__action', btn: '.promo-product__btn', icon: '.promo-product__btn-icon', dir: -1 },
  ];

  pairs.forEach(({ container, btn, icon, dir }) => {
    const c = document.querySelector(container);
    const b = c?.querySelector(btn);
    const i = c?.querySelector(icon);
    if (b && i) {
      const iconW = i.offsetWidth;
      b.addEventListener('mouseenter', () => {
        i.style.opacity = '0';
        b.style.transform = `translateX(${-dir * iconW}px)`;
      });
      b.addEventListener('mouseleave', () => {
        i.style.opacity = '1';
        b.style.transform = 'translateX(0)';
      });
    }
  });

  const form = document.querySelector('.contact__form');
  const feedback = document.querySelector('.contact__feedback');
  const submitBtn = form?.querySelector('.contact__btn');

  function validateField(field) {
    const error = field.closest('.contact__field, .contact__checkbox')?.querySelector('.contact__field-error');
    if (!error) return;
    if (!field.validity.valid || (field.type === 'checkbox' && !field.checked)) {
      field.classList.add('contact__input--error');
      error.style.display = 'block';
    } else {
      field.classList.remove('contact__input--error');
      error.style.display = 'none';
    }
  }

  function clearAllErrors() {
    form.querySelectorAll('.contact__input--error').forEach(el => el.classList.remove('contact__input--error'));
    form.querySelectorAll('.contact__field-error').forEach(el => el.style.display = 'none');
  }

  form.querySelectorAll('.contact__input, .contact__checkbox-input').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('contact__input--error')) validateField(field);
    });
    field.addEventListener('change', () => {
      if (field.type === 'checkbox') validateField(field);
    });
  });

  if (form && feedback) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAllErrors();

      form.querySelectorAll('.contact__input, .contact__checkbox-input').forEach(f => validateField(f));
      if (!form.checkValidity()) {
        const firstError = form.querySelector('.contact__input--error, .contact__field-error[style*="block"]');
        firstError?.closest('.contact__field, .contact__checkbox')?.querySelector('.contact__input, .contact__checkbox-input')?.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';

      const data = new FormData(form);

      try {
        const res = await fetch('/wp-admin/admin-ajax.php', {
          method: 'POST',
          body: data,
        });
        const json = await res.json();

        feedback.style.display = 'block';
        if (json.success) {
          feedback.className = 'contact__feedback contact__feedback--success';
          feedback.textContent = json.data.message;
          form.reset();
          clearAllErrors();
        } else {
          feedback.className = 'contact__feedback contact__feedback--error';
          feedback.textContent = json.data?.message || 'Ошибка отправки';
        }
      } catch {
        feedback.style.display = 'block';
        feedback.className = 'contact__feedback contact__feedback--error';
        feedback.textContent = 'Ошибка соединения. Попробуйте позже.';
      }

      submitBtn.disabled = false;
      submitBtn.textContent = 'Оставить заявку';
    });
  }
});
