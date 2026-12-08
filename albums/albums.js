const albumsSource = document.currentScript?.dataset.src || "albums.json";

// Logos from Simple Icons (CC0): https://simpleicons.org
const streamingServices = [
  {
    key: "Link",
    name: "Apple Music",
    icon: "M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z",
  },
  {
    key: "Spotify",
    name: "Spotify",
    icon: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z",
  },
  {
    key: "YouTubeMusic",
    name: "YouTube Music",
    icon: "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z",
  },
  {
    key: "Tidal",
    name: "TIDAL",
    icon: "M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L12.012 12l4.004-4.004-4.004-4.004zM16.042 7.996l3.979-3.979L24 7.996l-3.979 3.979z",
  },
];

function streamingLinksHTML(album) {
  const links = streamingServices
    .filter((service) => album[service.key])
    .map(
      (service) => `
        <a href="${escapeHTML(album[service.key])}" class="streaming-link" target="_blank" rel="noopener noreferrer" aria-label="Listen on ${service.name}" title="${service.name}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${service.icon}"/></svg>
        </a>`
    )
    .join("");
  return links || `<p class="streaming-none">No streaming links yet</p>`;
}

function albumToHTML(album) {
  const cover = `background-image: url('assets/${escapeHTML(album.Image)}');`;
  const label = `${album.Recording} by ${album.Artist}`;
  return `
    <div class="album-card">
      <div class="album-cover">
        <div class="album-flip">
          <button type="button" class="album-face album-front" style="${cover}" aria-expanded="false" aria-label="Show streaming links for ${escapeHTML(label)}"></button>
          <div class="album-face album-back" style="${cover}" tabindex="-1">
            <div class="streaming-links">${streamingLinksHTML(album)}</div>
          </div>
        </div>
      </div>
      <p class="album-title">${escapeHTML(album.Recording)}</p>
      <p class="album-artist">${escapeHTML(album.Artist)}</p>
      <p class="album-notes">${escapeHTML(album.Notes)}</p>
      <div class="album-details">
        <div class="album-genre">${escapeHTML(album.Genre)}</div>
        <div class="album-year">${escapeHTML(album.Year)}</div>
      </div>
    </div>
  `.trim();
}

function setFlipped(card, flipped) {
  card.classList.toggle("flipped", flipped);
  card.querySelector(".album-front").setAttribute("aria-expanded", flipped);
  card.querySelector(".album-back").inert = !flipped;
  card.querySelector(".album-front").inert = flipped;
}

function setupFlipping(container) {
  container.addEventListener("click", (event) => {
    if (event.target.closest(".streaming-link")) return;
    const face = event.target.closest(".album-front, .album-back");
    if (!face) return;
    const card = face.closest(".album-card");
    const flipped = !card.classList.contains("flipped");
    setFlipped(card, flipped);
    // Focus the first streaming link (or the back itself when there are none);
    // clicking the back or pressing Escape flips the card over again.
    const target = flipped
      ? card.querySelector(".streaming-link") || card.querySelector(".album-back")
      : card.querySelector(".album-front");
    target.focus({ preventScroll: true });
  });
  container.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const card = event.target.closest(".album-card.flipped");
    if (!card) return;
    setFlipped(card, false);
    card.querySelector(".album-front").focus({ preventScroll: true });
  });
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
  const genres = Object.keys(counts).sort((a, b) => a.localeCompare(b));

  const nav = document.createElement("nav");
  nav.className = "genre-filter";
  nav.innerHTML = `
    <label for="genre-select">Genre</label>
    <select id="genre-select">
      <option value="">All genres (${albums.length})</option>
      ${genres
        .map(
          (genre) =>
            `<option value="${escapeHTML(genre)}">${escapeHTML(genre)} (${counts[genre]})</option>`
        )
        .join("")}
    </select>`;
  container.before(nav);
  const select = nav.querySelector("select");

  function show() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const genre = counts[hash] ? hash : "";
    const shown = genre ? albums.filter((album) => album.Genre === genre) : albums;
    container.innerHTML = albumsToHTML(shown);
    container.querySelectorAll(".album-back").forEach((back) => (back.inert = true));
    select.value = genre;
  }

  select.addEventListener("change", () => {
    const genre = select.value;
    history.replaceState(null, "", genre ? `#${encodeURIComponent(genre)}` : location.pathname);
    show();
    // If the first album has scrolled up behind the header/filter, jump back to it.
    const header = document.querySelector(".heading");
    const coveredTo = Math.max(
      nav.getBoundingClientRect().bottom,
      header ? header.getBoundingClientRect().bottom : 0
    );
    if (container.getBoundingClientRect().top < coveredTo) {
      container.scrollIntoView({ block: "start" });
    }
  });
  window.addEventListener("hashchange", show);
  show();
}

const container = document.getElementById("albums-container");
setupFlipping(container);
loadAlbums()
  .then((albums) => setupGenreFilter(albums, container))
  .catch((error) => {
    console.error("Error loading albums:", error);
    container.innerHTML = `<p class="error">Failed to load albums: ${escapeHTML(error.message)}</p>`;
  });
