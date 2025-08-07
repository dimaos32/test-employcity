import Pristine from 'pristinejs';

const Config = {
  DEFAULT: {
    classTo: 'form-element',
    errorClass: 'form-element--error',
    successClass: 'form-element--success',
    errorTextParent: 'form-element',
    errorTextTag: 'div',
    errorTextClass: 'form-element__error-message',
  },
};

function initRequestFormValidation() {
  const forms = document.querySelectorAll('form[data-need-validation]');

  if (!forms.length) {
    return;
  }

  forms.forEach((form) => {
    const pristine = new Pristine(form, Config.DEFAULT, false);

    form.addEventListener('submit', (e) => {
      const valid = pristine.validate();

      if (!valid) {
        e.preventDefault();
      }
    });

    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach((input) => {
      const removeError = () => {
        const parent = input.closest(`.${Config.DEFAULT.errorTextParent}`);

        if (!parent) {
          return;
        }

        parent.classList.remove(Config.DEFAULT.errorClass);

        const errorEl = parent.querySelector(
          `.${Config.DEFAULT.errorTextClass}`,
        );

        if (errorEl) {
          errorEl.textContent = '';
        }
      };

      input.addEventListener('input', removeError);
      input.addEventListener('change', removeError);
    });
  });
}

export { initRequestFormValidation };
