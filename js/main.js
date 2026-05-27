document.addEventListener('DOMContentLoaded', () => {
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
    let startTop = 0, startLeft = 0;
    let endTop = 0, endLeft = 0;
    let animStart = 0, animEnd = 0;

    function isBankVisible() {
      return bank.offsetParent !== null;
    }

    function clearBankInlineStyles() {
      bank.style.position = '';
      bank.style.top = '';
      bank.style.left = '';
      bank.style.transform = '';
      bank.style.zIndex = '';
    }

    function calcParams() {
      if (!isBankVisible()) {
        clearBankInlineStyles();
        return;
      }
      const bankRect = bank.getBoundingClientRect();
      const bankW = bank.offsetWidth;
      const bankH = bank.offsetHeight;
      const scrollY = window.scrollY;
      const scrollX = window.scrollX;

      startTop = bankRect.top + scrollY;
      startLeft = bankRect.left + scrollX;

      const tRect = banksInner.getBoundingClientRect();
      const tBottomY = tRect.top + scrollY + tRect.height;
      const tCenterX = tRect.left + scrollX + tRect.width / 2;

      endTop = tBottomY - bankH;
      endLeft = tCenterX - bankW / 2;

      animStart = startTop;
      animEnd = tBottomY - window.innerHeight;

      if (animStart > animEnd) animStart = animEnd;
    }

    function updateBank() {
      if (!isBankVisible()) {
        clearBankInlineStyles();
        return;
      }
      const scrollY = window.scrollY;
      const scrollX = window.scrollX;

      if (scrollY < animStart) {
        clearBankInlineStyles();
        return;
      }

      bank.style.transform = 'none';

      if (scrollY >= animEnd) {
        bank.style.position = 'fixed';
        bank.style.top = (endTop - scrollY) + 'px';
        bank.style.left = (endLeft - scrollX) + 'px';
        bank.style.zIndex = '10';
        return;
      }

      const progress = (scrollY - animStart) / (animEnd - animStart);
      const curY = startTop + (endTop - startTop) * progress;
      const curX = startLeft + (endLeft - startLeft) * progress;

      bank.style.position = 'fixed';
      bank.style.top = (curY - scrollY) + 'px';
      bank.style.left = (curX - scrollX) + 'px';
      bank.style.zIndex = '10';
    }

    calcParams();
    updateBank();
    window.addEventListener('scroll', updateBank);
    window.addEventListener('resize', () => {
      calcParams();
      updateBank();
    });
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
      b.addEventListener('mouseenter', () => {
        const distance = b.offsetWidth + i.offsetWidth;
        i.style.transform = `translateX(${dir * distance}px)`;
      });
      b.addEventListener('mouseleave', () => {
        i.style.transform = 'translateX(0)';
      });
    }
  });
});
