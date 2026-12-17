// ============================================================
//  YOUR CLOSET
//  To add a new item, copy one of these blocks and change it.
//  type:    "top" or "bottom"
//  seasons: any of "spring", "summer", "fall", "winter"
// ============================================================
const closet = [
  {
    id: "brownhenly",
    name: "Brown henley",
    type: "top",
    image: "brownhenly.avif",
    color: "brown",
    seasons: ["fall", "winter"],
  },
    {
    id: "lightbluecreamstripes",
    name: "Light blue & cream striped top",
    type: "top",
    image: "lightbluecreamstripes.avif",
    color: "light blue",
    seasons: ["spring", "summer"],
  },
  {
    id: "ribbedlilac",
    name: "Ribbed lilac top",
    type: "top",
    image: "ribbedlilac.avif",
    color: "lilac",
    seasons: ["spring", "fall"],
  },
  {
    id: "plaidpink",
    name: "Plaid light pink t-shirt",
    type: "top",
    image: "plaidlightpink.avif",
    color: "pink",
    seasons: ["spring", "summer"],
  },
  {
    id: "navypolkadot",
    name: "Navy polka dot top",
    type: "top",
    image: "navypolkadot.jpeg",
    color: "blue",
    seasons: ["fall", "winter"],
  },
  {
    id: "pinkstripes",
    name: "Pink striped top",
    type: "top",
    image: "pinkstripes.avif",
    color: "pink",
    seasons: ["spring", "fall"],
  },
   {
    id: "yellowpolosweater",
    name: "Yellow polo sweater",
    type: "top",
    image: "yellowpolosweater.avif",
    color: "yellow",
    seasons: ["winter", "fall"],
  },
  {
    id: "bluestripes",
    name: "Blue stripe top",
    type: "top",
    image: "bluestripes.jpg",
    color: "blue",
    seasons: ["fall"],
  },
  {
    id: "tanpants",
    name: "Tan pants",
    type: "bottom",
    image: "tanpants.avif",
    color: "tan",
    seasons: ["fall","spring", "summer"],
  },
  {
    id: "washeddenimshorts",
    name: "Washed denim shorts",
    type: "bottom",
    image: "washeddenimshorts.avif",
    color: "blue",
    seasons: ["summer"]
  },
  {
    id: "whitetank",
    name: "White tank top",
    type: "top",
    image: "whitetank.avif",
    color: "white",
    seasons: ["spring", "summer"],
  },
  {
    id: "straightjean",
    name: "Straight-leg jeans",
    type: "bottom",
    image: "straightjean.jpeg",
    color: "blue",
    seasons: ["spring", "summer", "fall", "winter"],
  },
  {
    id: "polkadotskirt",
    name: "Polka dot skirt",
    type: "bottom",
    image: "polkadotskirt.avif",
    color: "black",
    seasons: ["spring", "summer"],
  },
];

const seasons = ["all", "spring", "summer", "fall", "winter"];

// What's currently picked
let currentSeason = "all";
let outfit = { top: null, bottom: null };

// Grab the parts of the page we need
const seasonFilter = document.getElementById("season-filter");
const topsGrid = document.getElementById("tops-grid");
const bottomsGrid = document.getElementById("bottoms-grid");
const topSlot = document.getElementById("top-slot");
const bottomSlot = document.getElementById("bottom-slot");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const feedback = document.getElementById("feedback");
const wearBtn = document.getElementById("wear-btn");

// ---------- Season filter buttons ----------
// Icon pictures for each season (files in your project folder)
const seasonIcons = {
  spring: "cherry-blossom.png",
  summer: "sun.png",
  fall: "oak-leaf.png",
  winter: "snowman.png",
};

function renderSeasonButtons() {
  seasonFilter.innerHTML = "";

  seasons.forEach((season) => {
    const label = season[0].toUpperCase() + season.slice(1);
    const btn = document.createElement("button");

    if (season === "all") {
      btn.className = "all-btn";
      btn.textContent = "All";
    } else {
      btn.className = "season-btn";
      btn.innerHTML = `<img src="${seasonIcons[season]}" alt=""><span>${label}</span>`;
    }

    if (season === currentSeason) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentSeason = season;
      feedback.textContent = "";
      renderSeasonButtons();
      renderCloset();
    });

    seasonFilter.appendChild(btn);
  });
}

// ---------- Clothing grids ----------
function renderCloset() {
  // Only show items that match the chosen season
  const visible = closet.filter(
    (item) => currentSeason === "all" || item.seasons.includes(currentSeason)
  );

  fillGrid(topsGrid, visible.filter((item) => item.type === "top"));
  fillGrid(bottomsGrid, visible.filter((item) => item.type === "bottom"));
}

function fillGrid(grid, items) {
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = '<p class="empty-message">Nothing for this season yet.</p>';
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("button");
    card.className = "clothing-card";
    if (outfit[item.type] && outfit[item.type].id === item.id) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <span>${item.name}</span>
    `;

    card.addEventListener("click", () => selectItem(item));
    grid.appendChild(card);
  });
}

// ---------- Picking an item ----------
function selectItem(item) {
  // Clicking the item that's already picked takes it off
  if (outfit[item.type] && outfit[item.type].id === item.id) {
    outfit[item.type] = null;
  } else {
    outfit[item.type] = item;
  }

  feedback.textContent = "";
  renderCloset();
  renderOutfit();
}

// ---------- The outfit panel on the right ----------
function renderOutfit() {
  fillSlot(topSlot, outfit.top, "Pick a top");
  fillSlot(bottomSlot, outfit.bottom, "Pick a bottom");

  // Only allow the check once there's a full outfit
  checkBtn.disabled = !(outfit.top && outfit.bottom);
  wearBtn.disabled = !(outfit.top && outfit.bottom);
}

function fillSlot(slot, item, emptyText) {
  if (item) {
    slot.innerHTML = `<img src="${item.image}" alt="${item.name}">`;
    slot.classList.add("filled");
  } else {
    slot.innerHTML = `<p class="slot-empty">${emptyText}</p>`;
    slot.classList.remove("filled");
  }
}

// ---------- Buttons ----------
clearBtn.addEventListener("click", () => {
  outfit = { top: null, bottom: null };
  feedback.textContent = "";
  renderCloset();
  renderOutfit();
});

checkBtn.addEventListener("click", () => {
  feedback.textContent = checkOutfit(outfit.top, outfit.bottom);
});

wearBtn.addEventListener("click", () => {
  localStorage.setItem("currentOutfit", JSON.stringify(outfit));
  window.location.href = "document.html";
});

// ============================================================
//  OUTFIT CHECK — placeholder for the AI
//  Later, replace the inside of this function with a call to
//  an AI. It already receives both items with their name,
//  color and seasons, which is what the AI will need.
// ============================================================
function checkOutfit(top, bottom) {
  const sharedSeasons = top.seasons.filter((s) => bottom.seasons.includes(s));

  if (sharedSeasons.length === 0) {
    return `Hmm, the ${top.name.toLowerCase()} and ${bottom.name.toLowerCase()} are meant for different seasons.`;
  }

  return `Nice! This works for ${sharedSeasons.join(", ")}. (AI feedback coming soon ✨)`;
}

// Start the page
renderSeasonButtons();
renderCloset();
renderOutfit();