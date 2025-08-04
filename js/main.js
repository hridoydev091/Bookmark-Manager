let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function addBookmark() {
  const name = document.getElementById('siteName').value.trim();
  const url = document.getElementById('siteURL').value.trim();

  if (!name || !url) {
    alert("Please fill out both fields.");
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

  document.getElementById('siteName').value = '';
  document.getElementById('siteURL').value = '';
  renderBookmarks();
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  list.innerHTML = '';

  bookmarks.forEach((bookmark, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${bookmark.name}</span>
      <div>
        <a href="${bookmark.url}" target="_blank">Visit</a>
        <button onclick="deleteBookmark(${index})">X</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  renderBookmarks();
}

renderBookmarks();
