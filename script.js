
  const input = document.getElementById('bookmarkInput');
  const addBtn = document.getElementById('addBookmarkBtn');
  const list = document.getElementById('bookmarkList');

  // Завантаження закладок з localStorage
  let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

  // Функція рендеру списку
  function render() {
    list.innerHTML = '';
    bookmarks.forEach((url, i) => {
      const li = document.createElement('li');

      const a = document.createElement('a');
      a.href = url;
      a.textContent = url;
      a.target = '_blank';

      const editBtn = document.createElement('button');
      editBtn.textContent = 'Редагувати';
      editBtn.addEventListener('click', () => {
        const newUrl = prompt('Введіть новий URL:', bookmarks[i]);
        if (newUrl) {
          bookmarks[i] = newUrl;
          localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
          render();
        }
      });

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Видалити';
      delBtn.className = 'delete';
      delBtn.addEventListener('click', () => {
        bookmarks.splice(i, 1);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        render();
      });

      li.appendChild(a);
      li.appendChild(editBtn);
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  }

  // Додавання нової закладки
  addBtn.addEventListener('click', () => {
    const url = input.value.trim();
    if (url) {
      bookmarks.push(url);
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      render();
      input.value = '';
    }
  });

  // Початковий рендер
  render();
