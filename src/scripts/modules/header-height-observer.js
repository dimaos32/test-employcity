const BASE_FONT_SIZE = 16; // px

const header = document.querySelector('.header');

const initHeaderHeightObserver = () => {
  if (!header) {
    return;
  }

  const updateHeaderHeight = () =>
    document.documentElement.style.setProperty(
      '--header-height',
      `${header.clientHeight / BASE_FONT_SIZE}rem`,
    );

  updateHeaderHeight();
  header.style.position = 'fixed';

  window.addEventListener('resize', updateHeaderHeight);
};

export { initHeaderHeightObserver };
