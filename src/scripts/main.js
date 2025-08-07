import 'virtual:svg-icons-register';

import {
  initHeaderHeightObserver,
  initMobileMenu,
  activateRanges,
  initCustomSelects,
  initCustomFileInputs,
  initRequestFormValidation,
} from './modules';

document.addEventListener(
  'DOMContentLoaded',
  () => {
    initHeaderHeightObserver();
    initMobileMenu();
    activateRanges();
    initCustomSelects();
    initCustomFileInputs();
    initRequestFormValidation();
  },
  true,
);
