const ranges = document.querySelectorAll('.form-element__range');

const activateRanges = () => {
  if (!ranges.length) {
    return;
  }

  ranges.forEach((range) => {
    const element = range.closest('.form-element');
    const output = element?.querySelector('[data-value]');

    if (!output) {
      return;
    }

    output.textContent = range.value;

    range.addEventListener('input', () => {
      output.textContent = range.value;
    });
  });
};

export { activateRanges };
