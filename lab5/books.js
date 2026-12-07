const tableBody = document.getElementById('books-table');
const booksStatus = document.getElementById('books-status');

async function loadBooks() {
    try {
        const response = await fetch('http://127.0.0.1:8000/books', {
            cache: 'no-store',
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();
        const books = result.data;

        const rows = [];
        for (const book of books) {
            const row = document.createElement('tr');

            const titleCell = row.insertCell();
            titleCell.className = 'table__cell table__cell_left';
            titleCell.textContent = book.title;

            const pagesCell = row.insertCell();
            pagesCell.className = 'table__cell table__cell_center';
            pagesCell.textContent = book.pages;

            const statusCell = row.insertCell();
            statusCell.className = 'table__cell table__cell_right';
            statusCell.textContent = book.status;

            rows.push(row);
        }
        tableBody.replaceChildren(...rows);
        booksStatus.textContent = '';
        if (books.length === 0) {
            booksStatus.textContent = 'Список книг пуст.';
        }
    } catch (error) {
        console.error(error);
        booksStatus.textContent = 'Не удалось загрузить список книг. Следующая попытка через 5 минут.';
    }
}

loadBooks();
setInterval(loadBooks, 5 * 60 * 1000);
