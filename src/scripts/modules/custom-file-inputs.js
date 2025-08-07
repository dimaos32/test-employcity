const DEFAULT_FILE_LABEL_TEXT = 'Прикрепить файл';

const initCustomFileInputs = () => {
  const lastFileNameMap = new WeakMap();

  const updateFileLabel = (input) => {
    const labelText = input
      .closest('.form-element')
      ?.querySelector('.form-element__file-label-text');

    if (!labelText) { return input; }

    if (input.files.length === 0 || input.value === '') {
      labelText.textContent = DEFAULT_FILE_LABEL_TEXT;
      lastFileNameMap.delete(input);
    } else {
      const fileName = input.files[0].name;
      labelText.textContent = fileName;
      lastFileNameMap.set(input, fileName);
    }

    return input;
  };

  document.body.addEventListener('change', (event) => {
    const input = event.target.closest('.form-element input[type="file"]');
    if (!input) { return; }

    if (input.value === '') {
      const lastFileName = lastFileNameMap.get(input);
      if (lastFileName) {
        const labelText = input
          .closest('.form-element')
          ?.querySelector('.form-element__file-label-text');
        if (labelText) { labelText.textContent = lastFileName; }

        return;
      }
    }

    updateFileLabel(input);
  });
};

export { initCustomFileInputs };
