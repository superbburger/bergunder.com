const albumsSource = document.currentScript?.dataset.src || "albums.json";

function albumToHTML(album) {
  return `
    <div class="album-card">
    <a href="${escapeHTML(
      album.Link
    )}" class="album-link" target="_blank" rel="noopener noreferrer" style="background-image: url('assets/${
    album.Image
  }');">
    
  </a>
      <p class="album-title">${escapeHTML(album.Recording)}</p>
        <p class="album-artist">${escapeHTML(album.Artist)}</p>
        <p class="album-notes">${escapeHTML(album.Notes)}</p>


      <div class="album-details">
        <div class="album-genre">${escapeHTML(album.Genre)}</div>
        <div class="album-year">${escapeHTML(album.Year)}</div>
      </div>
      <div class="glare"></div>
    </div>
  `.trim();
}

function albumsToHTML(albums) {
  return albums.map((album) => albumToHTML(album)).join("\n");
}

function escapeHTML(str) {
  if (str == null) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

async function loadAlbums() {
  const response = await fetch(albumsSource);
  if (!response.ok) {
    throw new Error(`Failed to load ${albumsSource}: ${response.status}`);
  }
  return response.json();
}

function setupGenreFilter(albums, container) {
  const counts = {};
  albums.forEach((album) => {
    counts[album.Genre] = (counts[album.Genre] || 0) + 1;
  });
  const genres = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  const nav = document.createElement("nav");
  nav.className = "genre-filter";
  nav.innerHTML = [`<button data-genre="">All (${albums.length})</button>`]
    .concat(
      genres.map(
        (genre) =>
          `<button data-genre="${escapeHTML(genre)}">${escapeHTML(genre)} (${counts[genre]})</button>`
      )
    )
    .join("");
  container.before(nav);

  function show() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const genre = counts[hash] ? hash : "";
    const shown = genre ? albums.filter((album) => album.Genre === genre) : albums;
    container.innerHTML = albumsToHTML(shown);
    nav.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.genre === genre);
    });
  }

  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const genre = button.dataset.genre;
    history.replaceState(null, "", genre ? `#${encodeURIComponent(genre)}` : location.pathname);
    show();
  });
  window.addEventListener("hashchange", show);
  show();
}

const container = document.getElementById("albums-container");
loadAlbums()
  .then((albums) => setupGenreFilter(albums, container))
  .catch((error) => {
    console.error("Error loading albums:", error);
    container.innerHTML = `<p class="error">Failed to load albums: ${escapeHTML(error.message)}</p>`;
  });
