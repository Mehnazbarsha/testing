// ============================================================
//  OUTFIT LOG
//  The outfit builder saves your pick as "currentOutfit".
//  Saved logs live in "outfitLog" in your browser's storage,
//  so they stay there after you close the page.
// ============================================================

const ratings = [
  { value: 1, emoji: "😞", label: "Didn't like it" },
  { value: 2, emoji: "🙁", label: "Not great" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Liked it" },
  { value: 5, emoji: "😄", label: "Loved it" },
];

let currentOutfit = loadJSON("currentOutfit", null);
let photoData = null;     // the resized photo
let chosenRating = null;

const logForm = document.getElementById("log-form");
const noOutfit = document.getElementById("no-outfit");
const chosenItems = document.getElementById("chosen-items");
const photoInput = document.getElementById("photo-input");
const photoPreview = document.getElementById("photo-preview");
const photoPlaceholder = document.getElementById("photo-placeholder");
const ratingBox = document.getElementById("rating");
const notes = document.getElementById("notes");
const saveBtn = document.getElementById("save-btn");
const saveMessage = document.getElementById("save-message");
const logList = document.getElementById("log-list");

// Stops typed notes from being read as HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Storage helpers ----------
function loadJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- The outfit you picked ----------
function showChosenOutfit() {
  if (!currentOutfit || !currentOutfit.top || !currentOutfit.bottom) {
    noOutfit.hidden = false;
    return;
  }

  logForm.hidden = false;
  chosenItems.innerHTML = [currentOutfit.top, currentOutfit.bottom]
    .map((item) => `
      <figure>
        <img src="${item.image}" alt="${item.name}">
        <figcaption>${item.name}</figcaption>
      </figure>
    `)
    .join("");
}

// ---------- Photo ----------
// Phone photos are huge, so we shrink them before saving.
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxSize = 700;
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

      photoData = canvas.toDataURL("image/jpeg", 0.8);
      photoPreview.src = photoData;
      photoPreview.hidden = false;
      photoPlaceholder.hidden = true;
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

// ---------- Smiley rating ----------
function renderRating() {
  ratingBox.innerHTML = "";

  ratings.forEach((r) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = r.emoji;
    btn.title = r.label;
    btn.setAttribute("aria-label", r.label);
    if (chosenRating === r.value) btn.classList.add("active");

    btn.addEventListener("click", () => {
      chosenRating = r.value;
      saveBtn.disabled = false;   // a rating is all you need to save
      renderRating();
    });

    ratingBox.appendChild(btn);
  });
}

// ---------- Save ----------
saveBtn.addEventListener("click", () => {
  const entry = {
    id: Date.now(),
    date: new Date().toISOString(),
    top: currentOutfit.top,
    bottom: currentOutfit.bottom,
    photo: photoData,
    rating: chosenRating,
    notes: notes.value.trim(),
  };

  const log = loadJSON("outfitLog", []);
  log.unshift(entry);   // newest first

  try {
    saveJSON("outfitLog", log);
  } catch (e) {
    saveMessage.textContent = "Storage is full — delete an old outfit and try again.";
    return;
  }

  localStorage.removeItem("currentOutfit");
  currentOutfit = null;
  logForm.hidden = true;
  saveMessage.textContent = "";
  renderLog();
  noOutfit.hidden = false;
  noOutfit.querySelector("p").textContent = "Saved! 🎉 Want to build another?";
});

// ---------- Past outfits ----------
function renderLog() {
  const log = loadJSON("outfitLog", []);
  logList.innerHTML = "";

  if (log.length === 0) {
    logList.innerHTML = '<p class="empty-message">No outfits logged yet.</p>';
    return;
  }

  log.forEach((entry) => {
    const rating = ratings.find((r) => r.value === entry.rating);
    const date = new Date(entry.date).toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric",
    });

    const card = document.createElement("article");
    card.className = "log-entry";
    card.innerHTML = `
      ${entry.photo
        ? `<img class="entry-photo" src="${entry.photo}" alt="Outfit photo">`
        : `<div class="no-photo">No photo</div>`}
      <span class="entry-rating" title="${rating.label}">${rating.emoji}</span>
      <p><strong>${entry.top.name}</strong> + <strong>${entry.bottom.name}</strong></p>
      ${entry.notes ? `<p class="entry-notes">${escapeHTML(entry.notes)}</p>` : ""}
      <p class="entry-date">${date}</p>
    `;

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      const updated = loadJSON("outfitLog", []).filter((e) => e.id !== entry.id);
      saveJSON("outfitLog", updated);
      renderLog();
    });
    card.appendChild(del);

    logList.appendChild(card);
  });
}

// Start the page
showChosenOutfit();
renderRating();
renderLog();