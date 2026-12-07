class Publication {
    constructor(title, category, text) {
        this.title = title;
        this.category = category;
        this.text = text;
    }

    print() {
        console.log(`Статья: ${this.title}\nРубрика: ${this.category}\nТекст:\n${this.text}`);
    }
}

const form = document.querySelector('.publication-form');
const submitButton = form.querySelector('button');
const statusMessage = form.querySelector('.publication-form__status');
const fields = [form.elements.title, form.elements.category, form.elements.text];
const errorMessages = {
    title: 'Введите заголовок статьи.',
    category: 'Выберите рубрику.',
    text: 'Введите текст статьи.'
};

function validateField(field) {
    const valid = field.value.trim() !== '';
    const hint = document.getElementById(field.name + '-error');
    hint.textContent = '';
    if (!valid) {
        hint.textContent = errorMessages[field.name];
    }
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
}

for (const field of fields) {
    field.addEventListener('input', () => validateField(field));
}

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (submitButton.disabled) return;

    statusMessage.textContent = '';
    let formIsValid = true;
    for (const field of fields) {
        if (!validateField(field)) {
            formIsValid = false;
        }
    }
    if (!formIsValid) return;

    const publication = new Publication(
        form.elements.title.value.trim(),
        form.elements.category.value,
        form.elements.text.value.trim()
    );

    submitButton.disabled = true;
    statusMessage.textContent = 'Отправляем статью…';
    try {
        const response = await fetch('http://127.0.0.1:8000/publications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(publication),
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);

        publication.print();
        statusMessage.textContent = 'Статья отправлена на сервер.';
    } catch (error) {
        console.error(error);
        statusMessage.textContent = 'Не удалось отправить статью. Проверьте, запущен ли сервер, и попробуйте снова.';
    } finally {
        submitButton.disabled = false;
    }
});
