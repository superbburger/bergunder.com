// Fill each year card with the artwork of 4 random albums from that year's list.

function pickRandom(items, count) {
  const pool = items.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

async function fillYearCard(card) {
  try {
    const response = await fetch(card.dataset.src);
    if (!response.ok) throw new Error(`${response.status}`);
    const albums = await response.json();

    const art = card.querySelector(".year-art");
    pickRandom(
      albums.filter((album) => album.Image),
      4
    ).forEach((album) => {
      const tile = document.createElement("div");
      tile.className = "year-art-tile";
      tile.style.backgroundImage = `url("assets/${encodeURI(album.Image)}")`;
      art.append(tile);
    });

    card.querySelector(".year-count").textContent = `${albums.length} albums`;
  } catch (error) {
    // The card still works as a plain link without the artwork.
    console.error(`Error loading ${card.dataset.src}:`, error);
  }
}

document.querySelectorAll(".year-card").forEach(fillYearCard);
