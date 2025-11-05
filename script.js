fetch('books.xml')
  .then(response => response.text())
  .then(data => {
    const parser = new DOMParser();
    const xml = parser.parseFromString(data, 'application/xml');
    const books = xml.getElementsByTagName('book');
    const bookList = document.getElementById('book-list');
    bookList.innerHTML = '';

    for (let i = 0; i < books.length; i++) {
      const title = books[i].getElementsByTagName('title')[0].textContent;
      const author = books[i].getElementsByTagName('author')[0].textContent;
      const year = books[i].getElementsByTagName('year')[0].textContent;

      const bookDiv = document.createElement('div');
      bookDiv.className = 'book';
      bookDiv.innerHTML = `<strong>${title}</strong><br>by ${author} (${year})`;
      bookList.appendChild(bookDiv);
    }
  })
  .catch(error => {
    document.getElementById('book-list').textContent = 'Failed to load books.';
    console.error('Error loading XML:', error);
  });
