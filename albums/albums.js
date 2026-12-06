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

async function loadAndConvertAlbums() {
  try {
    const response = await fetch(albumsSource);
    if (!response.ok) {
      throw new Error(`Failed to load ${albumsSource}: ${response.status}`);
    }
    const albums = await response.json();
    return albumsToHTML(albums);
  } catch (error) {
    console.error("Error loading albums:", error);
    return `<p class="error">Failed to load albums: ${error.message}</p>`;
  }
}

loadAndConvertAlbums().then((html) => {
  console.log(html);
  document.getElementById("albums-container").innerHTML = html;
});
