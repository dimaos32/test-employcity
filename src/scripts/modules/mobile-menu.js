import { lockFocus, unlockFocus } from '../utils/';
import { enablePageScroll, disablePageScroll } from 'scroll-lock';

const breakpoint = window.matchMedia('(min-width: 1024px)');

const nav = document.querySelector('.nav');

const initMobileMenu = () => {
  if (!nav) {
    return;
  }

  const overlay = nav.querySelector('.nav__overlay');
  const inner = nav.querySelector('.nav__inner');
  const toggle = nav.querySelector('.nav__menu-toggle');

  if (!overlay || !inner || !toggle) {
    return;
  }

  const onOverlayClick = () => {
    closeMenu();
  };

  const onEscPress = (evt) => {
    if (evt.key === 'Escape' || evt.key === 'Esc') {
      evt.preventDefault();
      closeMenu();
    }
  };

  const openMenu = () => {
    nav.classList.add('is-opened');
    lockFocus(nav);
    disablePageScroll(inner);

    overlay.addEventListener('click', onOverlayClick);
    document.addEventListener('keydown', onEscPress);
  };

  const closeMenu = () => {
    nav.classList.remove('is-opened');
    unlockFocus();
    enablePageScroll(inner);

    overlay.removeEventListener('click', onOverlayClick);
    document.removeEventListener('keydown', onEscPress);
  };

  const toggleMenu = () => {
    if (nav.classList.contains('is-opened')) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const breakpointChecker = () => {
    if (breakpoint.matches) {
      if (nav.classList.contains('is-opened')) {
        closeMenu();
      }
    } else {
      overlay.style.transition = 'none';
      inner.style.transition = 'none';

      setTimeout(() => {
        if (overlay) {
          overlay.style.transition = '';
        }

        if (inner) {
          inner.style.transition = '';
        }
      }, 10);
    }
  };

  breakpointChecker();
  breakpoint.addEventListener('change', breakpointChecker);

  toggle.addEventListener('click', toggleMenu);
};

export { initMobileMenu };
