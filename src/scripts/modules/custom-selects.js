import SlimSelect from 'slim-select';

const selects = document.querySelectorAll('.custom-select');

const initCustomSelects = () => {
  if (!selects.length) {
    return;
  }

  selects.forEach((select) => {
    new SlimSelect({
      select,
      settings: {
        placeholderText: '',
        showSearch: false,
      },
    });
  });
};

export { initCustomSelects };
