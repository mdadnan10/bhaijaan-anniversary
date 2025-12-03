// Target date – 16 Feb 2026
const ANNIVERSARY_DATE = new Date("2026-02-16T00:00:00");

// CONTENT MAP – you just replace text, image paths & URLs
// Key = data-id of card
const SURPRISE_CONTENT = {
  // WEEKLY
  "week-1": {
    title: "Bachpan & Roots",
    dateLabel: "30 Nov 2025 (Sunday)",
    shayari:
      "“Bachpan ki yaadon ka ek tukda tum ho, Ghar ke har pal ka ek rang tum ho, Aaj bhi jab tum muskurate ho na—To lagta hai Ammi ki duaon ka rang tum ho.”",
    photos: [
      "assets/images/week1/1.jpg",
      "assets/images/week1/2.jpg",
      "assets/images/week1/3.jpg"
    ],
    songs: [
      { title: "Dil hai chota sa ", url: "https://open.spotify.com/track/3GwWKghhOH4Kj8J4Es2sem?si=97d5dce45595454c" }
    ]
  },
  "week-2": {
    title: "Teenage & Shaitaaniyan",
    dateLabel: "7 Dec 2025",
    shayari: "Jyada to kuch hain nahi kun shaant insaan kahaan kuch saitaniyan karte hain lekin kuch hai jo shanti se bhi aata hai jaise ki wo raat main chor ka aana aur ham dono ka dar ke chillana... Wo pehli baar Ram Doli main beth kar kasam khana apne bachon tak ko bhi nahi bithayenge 🤣 Kuch pal shitaniyon se us paar 😉",
    photos: [
        "assets/images/week2/1.jpg",
        "assets/images/week2/2.jpg",
        "assets/images/week2/3.jpg"
    ],
    songs: [
        { title: "Yaadon Ka Safar", url: "https://open.spotify.com/track/5cgKosPPj5Cs9a2JQufUc1?si=c92dde2923e149db" }
    ]
  },
  "week-3": {
    title: "Shaadi Ki Taiyaari",
    dateLabel: "14 Dec 2025",
    shayari: "Kaise Bayan main karoon wo waqt Mera shopping se jyada chinta to ghar kaise ready hoga uspe tha phir safar 2000KM Bhabs ko lane Jane.... Uffffffffff 🥵",
    photos: [
        "assets/images/week3/1.jpg",
        "assets/images/week3/2.jpg",
        "assets/images/week3/3.jpg"
    ],
    songs: [
        { title: "Taiyaari Ke Sur", url: "https://open.spotify.com/track/2qJAzSE6uC94oH2NRoPrGl?si=8db0aa2cd6404687" }
    ]
  },
  "week-4": {
    title: "Shaadi Ki Yaadein",
    dateLabel: "21 Dec 2025",
    shayari: "Baraat, varmala, nigaahon ka milna – sab yahan aayega.",
    photos: [],
    songs: []
  },
  "week-5": {
    title: "Trips & Adventures",
    dateLabel: "28 Dec 2025",
    shayari: "Safar jo tum dono ne saath tay kiya – literal bhi, emotional bhi.",
    photos: [],
    songs: []
  },
  "week-6": {
    title: "Family Functions",
    dateLabel: "4 Jan 2026",
    shayari: "Shaadi ke baad ke sab functions – rasmein, masti aur taang khinchai.",
    photos: [],
    songs: []
  },
  "week-7": {
    title: "What We Learnt From You",
    dateLabel: "11 Jan 2026",
    shayari: "Tum dono ko dekh ke jo seekha hai – patience, pyaar aur partnership.",
    photos: [],
    songs: []
  },
  "week-8": {
    title: "Dil Se – Family Wishes",
    dateLabel: "18 Jan 2026",
    shayari: "Dono gharon ki taraf se duaayein aur blessings.",
    photos: [],
    songs: []
  },
  "week-9": {
    title: "Build-up to 16 Feb",
    dateLabel: "25 Jan 2026",
    shayari: "Bas thoda sa waqt aur… big day is coming. ❤️",
    photos: [],
    songs: []
  },

  // DAILY (1–16 Feb)
  "day-1": {
    title: "Countdown Begins",
    dateLabel: "1 Feb 2026",
    shayari: "Aaj se shuru hota hai 16 din ka pyaara sa countdown.",
    photos: [],
    songs: []
  },
  "day-2": {
    title: "First Little Memory",
    dateLabel: "2 Feb 2026",
    shayari: "Ek chhoti si yaad jo sirf tum dono ke beech ki hai.",
    photos: [],
    songs: []
  },
  "day-3": {
    title: "Smile Throwback",
    dateLabel: "3 Feb 2026",
    shayari: "Woh candid smile wali photo jo sabko pasand hai.",
    photos: [],
    songs: []
  },
  "day-4": {
    title: "Family Moment",
    dateLabel: "4 Feb 2026",
    shayari: "Dono families ek frame mein – sabse best combo.",
    photos: [],
    songs: []
  },
  "day-5": {
    title: "Candid Laughter",
    dateLabel: "5 Feb 2026",
    shayari: "Jab hasi control se bahar ho jaati hai.",
    photos: [],
    songs: []
  },
  "day-6": {
    title: "Little Gesture",
    dateLabel: "6 Feb 2026",
    shayari: "Chhote chhote gestures, jo pyaar ko bada banate hain.",
    photos: [],
    songs: []
  },
  "day-7": {
    title: "Inside Joke",
    dateLabel: "7 Feb 2026",
    shayari: "Yeh joke sirf tum dono aur thode log hi samjhenge. 😜",
    photos: [],
    songs: []
  },
  "day-8": {
    title: "Throwback Click",
    dateLabel: "8 Feb 2026",
    shayari: "Purani photo, lekin feel bilkul fresh.",
    photos: [],
    songs: []
  },
  "day-9": {
    title: "Sweet Note",
    dateLabel: "9 Feb 2026",
    shayari: "Kuch lafz jo shayad kabhi zubaan se nahi bole gaye.",
    photos: [],
    songs: []
  },
  "day-10": {
    title: "Another Memory",
    dateLabel: "10 Feb 2026",
    shayari: "Ek aur pal jo sirf tum dono ka hai.",
    photos: [],
    songs: []
  },
  "day-11": {
    title: "Trip Throwback",
    dateLabel: "11 Feb 2026",
    shayari: "Wo trip jahan sabse zyada photos aur sabse zyada yaadein bani.",
    photos: [],
    songs: []
  },
  "day-12": {
    title: "Random Selfie",
    dateLabel: "12 Feb 2026",
    shayari: "Random selfie, lekin favourite photo.",
    photos: [],
    songs: []
  },
  "day-13": {
    title: "Little Appreciation",
    dateLabel: "13 Feb 2026",
    shayari: "Aaj ke din bas ek doosre ki tareef – bina sharmaaye. 😌",
    photos: [],
    songs: []
  },
  "day-14": {
    title: "Valentine Vibes",
    dateLabel: "14 Feb 2026",
    shayari: "Valentine ka din, lekin tum dono ke liye toh har din hi valentine hai.",
    photos: [],
    songs: []
  },
  "day-15": {
    title: "Almost There",
    dateLabel: "15 Feb 2026",
    shayari: "Kal big day hai – aaj sirf gratitude aur excitement.",
    photos: [],
    songs: []
  },
  "day-16": {
    title: "Anniversary Surprise",
    dateLabel: "16 Feb 2026",
    shayari:
      "Happy Anniversary! Aaj ke din ke liye special surprise… Flipkart pe kuch chhota sa gift bhi wait kar raha hai.",
    photos: [],
    songs: [
      // { title: "Their Special Song", url: "https://..." }
    ],
    flipkartUrl: "https://www.flipkart.com/" // <-- replace with your actual order link
  },

  // HASI MAJAK – always unlocked
  "fun-1": {
    title: "Who Eats More?",
    dateLabel: "Hasi Majak",
    shayari:
      "Sach toh yeh hai… jiski plate mein sabse zyada hota hai, wahi sabse zyada pyar karta hai khaane se! 😄🍽️",
    photos: [
        "assets/images/fun/1.jpg",
        "assets/images/fun/2.jpg"
    ],
    songs: [
        { title: "Bhookh Wala Track", url: "https://open.spotify.com/track/4KABShjsbFfRhnWtE1SBRv?si=bc3230b4ab114c43" }
    ]
  },
  "fun-2": {
    title: "First Fight Story",
    dateLabel: "Hasi Majak",
    shayari:
      "Yun to mujhe kuch yaad aata nahi lekin in baat pe bhi jhagad sakte ho tum kunke mujhe pata hi nahi kun ke tum ne kabhi jhagda nahi... 😉 Aesa to lagta nahi 😁",
    photos: [
        "assets/images/fun/3.jpg",
        "assets/images/fun/4.jpg",
    ],
    songs: [
        { title: "Fight Ke Baad Wale Gaane", url: "https://open.spotify.com/track/4fyR24BKznXBLNkK8LwWla?si=1abe2c468d3d4087" }
    ]
  },
  "fun-3": {
    title: "Secret Nicknames",
    dateLabel: "Hasi Majak",
    shayari:
      "Nargu bas itna ki kaafi hai 🤣",
    photos: [
        "assets/images/fun/5.jpg",
    ],
    songs: []
  }
};

// Countdown elements
const cdDays = document.getElementById("cd-days");
const cdHours = document.getElementById("cd-hours");
const cdMinutes = document.getElementById("cd-minutes");
const cdSeconds = document.getElementById("cd-seconds");

// Build modal in JS so HTML stays clean
const modalBackdrop = document.createElement("div");
modalBackdrop.className = "modal-backdrop";
modalBackdrop.innerHTML = `
  <div class="modal">
    <button class="modal-close" aria-label="Close">&times;</button>
    <h3 class="modal-title"></h3>
    <div class="modal-meta"></div>

    <div class="modal-block">
      <strong>Photos</strong>
      <div class="modal-photos"></div>
    </div>

    <div class="modal-block">
      <strong>Shayari / Message</strong>
      <div class="modal-text"></div>
    </div>

    <div class="modal-block">
      <strong>Music</strong>
      <div class="modal-songs"></div>
    </div>

    <div class="modal-block modal-cta"></div>
  </div>
`;
document.body.appendChild(modalBackdrop);

const modalEl = modalBackdrop.querySelector(".modal");
const modalCloseBtn = modalBackdrop.querySelector(".modal-close");
const modalTitleEl = modalBackdrop.querySelector(".modal-title");
const modalMetaEl = modalBackdrop.querySelector(".modal-meta");
const modalPhotosEl = modalBackdrop.querySelector(".modal-photos");
const modalTextEl = modalBackdrop.querySelector(".modal-text");
const modalSongsEl = modalBackdrop.querySelector(".modal-songs");
const modalCtaEl = modalBackdrop.querySelector(".modal-cta");

function updateCountdown() {
  const now = new Date();
  const diff = ANNIVERSARY_DATE - now;

  if (diff <= 0) {
    cdDays.textContent = "0";
    cdHours.textContent = "0";
    cdMinutes.textContent = "0";
    cdSeconds.textContent = "0";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  cdDays.textContent = String(days);
  cdHours.textContent = String(hours).padStart(2, "0");
  cdMinutes.textContent = String(minutes).padStart(2, "0");
  cdSeconds.textContent = String(seconds).padStart(2, "0");
}

function initCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Unlock logic for weekly & daily; fun cards are always unlocked
function initUnlocks() {
  const now = new Date();
  const cards = document.querySelectorAll(".surprise-card");

  cards.forEach((card) => {
    const id = card.getAttribute("data-id");
    const isFun = (card.classList.contains("fun-card") || (card.getAttribute("data-type") || "").toLowerCase() === "fun");

    // Fun cards: always clickable
    if (isFun) {
      card.classList.add("unlocked");
      card.addEventListener("click", () => openCardModal(card));
      return;
    }

    const unlockStr = card.getAttribute("data-unlock");
    if (!unlockStr) return;

    const unlockDate = new Date(unlockStr + "T00:00:00");
    const statusEl = card.querySelector(".card-status");

    if (now >= unlockDate) {
      card.classList.remove("locked");
      card.classList.add("unlocked");
      if (statusEl) {
        statusEl.textContent = "✅ Unlocked";
      }
      card.addEventListener("click", () => openCardModal(card));
    } else {
      card.classList.add("locked");
      if (statusEl) {
        const meta = card.querySelector(".card-meta");
        const label = meta ? meta.textContent.trim() : unlockStr;
        statusEl.textContent = `🔒 Locked – ${label}`;
      }
    }
  });

  // Final section card
  const finalSection = document.getElementById("final");
  if (finalSection) {
    const unlockStr = finalSection.getAttribute("data-unlock");
    if (unlockStr) {
      const unlockDate = new Date(unlockStr + "T00:00:00");
      if (now < unlockDate) {
        finalSection.style.opacity = "0.6";
      } else {
        finalSection.style.opacity = "1";
        finalSection.classList.add("final-unlocked");
      }
    }
  }
}

// Modal helpers
function openCardModal(card) {
  const id = card.getAttribute("data-id");
  const type = card.getAttribute("data-type") || "";
  const titleEl = card.querySelector(".card-title");
  const metaEl = card.querySelector(".card-meta");

  const fallbackTitle = titleEl ? titleEl.textContent.trim() : "Surprise";
  const fallbackMeta = metaEl ? metaEl.textContent.trim() : "";

  const content = SURPRISE_CONTENT[id] || {};
  const title = content.title || fallbackTitle;
  const dateLabel = content.dateLabel || fallbackMeta || type;
  const shayari =
    content.shayari || "Is surprise ke liye content abhi add karna baaki hai. 🙂";
  const photos = content.photos || [];
  const songs = content.songs || [];
  const flipkartUrl = content.flipkartUrl;

  modalTitleEl.textContent = title;
  modalMetaEl.textContent = `${type} • ${dateLabel}`;

  // Photos
  modalPhotosEl.innerHTML = "";
  if (photos.length) {
    photos.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Memory photo";
      modalPhotosEl.appendChild(img);
    });
  } else {
    modalPhotosEl.innerHTML =
      '<p style="font-size:0.82rem;color:#888;">Yahan is surprise ke photos aayenge (aap image paths add karoge).</p>';
  }

  // Text / shayari
  modalTextEl.textContent = "";
  modalTextEl.textContent = shayari;

  // Songs
  modalSongsEl.innerHTML = "";
  if (songs.length) {
    songs.forEach((song) => {
      const a = document.createElement("a");
      a.href = song.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = song.title || song.url;
      modalSongsEl.appendChild(a);
    });
  } else {
    modalSongsEl.innerHTML =
      '<p style="font-size:0.82rem;color:#888;">Yahan gaane ke links add kar sakte ho – YouTube, Spotify, etc.</p>';
  }

  // CTA (Flipkart) – only for final day or any card where you set flipkartUrl
  modalCtaEl.innerHTML = "";
  if (flipkartUrl) {
    const a = document.createElement("a");
    a.href = flipkartUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "flipkart-btn";
    a.innerHTML = `Go to Flipkart Surprise`;
    modalCtaEl.appendChild(a);
  }

  modalBackdrop.classList.add("active");
  // Force reflow for animation
  void modalEl.offsetWidth;
  modalEl.classList.add("show");
}

function closeModal() {
  modalEl.classList.remove("show");
  setTimeout(() => {
    modalBackdrop.classList.remove("active");
  }, 180);
}

// Smooth scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const el = document.querySelector(targetId);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initVoiceNote() {
  const audio = document.getElementById("ibrahim-audio");
  const btn = document.getElementById("ibrahim-audio-btn");
  const wrapper = document.getElementById("ibrahim-voice-note");

  if (!audio || !btn || !wrapper) return;

  audio.loop = false; // make sure it doesn't loop

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    btn.classList.add("playing");
    wrapper.classList.add("playing");
    const icon = btn.querySelector(".voice-note-icon");
    if (icon) icon.textContent = "⏸";
  });

  audio.addEventListener("pause", () => {
    btn.classList.remove("playing");
    wrapper.classList.remove("playing");
    const icon = btn.querySelector(".voice-note-icon");
    if (icon) icon.textContent = "▶";
  });

  audio.addEventListener("ended", () => {
    btn.classList.remove("playing");
    wrapper.classList.remove("playing");
    const icon = btn.querySelector(".voice-note-icon");
    if (icon) icon.textContent = "▶";
    audio.currentTime = 0; // back to start
  });
}

// PHOTO GALLERY CONFIG – sirf paths aur captions change karna hai
const GALLERY_PHOTOS = [
  {
    src: "assets/images/gallery/family-1.jpg",
    caption: "Pure family wala frame – dono ghar ek saath.",
    tag: "Family"
  },
  {
    src: "assets/images/gallery/couple-1.jpg",
    caption: "Bhaijaan & Bhabhi – candid smile moment.",
    tag: "Couple"
  },
  {
    src: "assets/images/gallery/brothers-1.jpg",
    caption: "Teen bhai, ek hi team.",
    tag: "Brothers"
  },
  {
    src: "assets/images/gallery/trip-1.jpg",
    caption: "Trip wali yaad – thodi thakan, zyada khushi.",
    tag: "Trip"
  },
  {
    src: "assets/images/gallery/function-1.jpg",
    caption: "Shaadi / function ki masti.",
    tag: "Function"
  },
  {
    src: "assets/images/gallery/random-1.jpg",
    caption: "Random click, par favourite photo.",
    tag: "Moment"
  }
  // jitne chahe aur add kar sakte ho
];

// === GALLERY LIGHTBOX ===
const galleryLightboxBackdrop = document.createElement("div");
galleryLightboxBackdrop.className = "gallery-lightbox-backdrop";
galleryLightboxBackdrop.innerHTML = `
  <div class="gallery-lightbox">
    <button class="gallery-lightbox-close" aria-label="Close">&times;</button>
    <img src="" alt="Gallery photo" />
    <div class="gallery-lightbox-caption"></div>
  </div>
`;
document.body.appendChild(galleryLightboxBackdrop);

const galleryLightboxImg = galleryLightboxBackdrop.querySelector("img");
const galleryLightboxCaption = galleryLightboxBackdrop.querySelector(
  ".gallery-lightbox-caption"
);
const galleryLightboxCloseBtn = galleryLightboxBackdrop.querySelector(
  ".gallery-lightbox-close"
);

function openGalleryLightbox(photo) {
  galleryLightboxImg.src = photo.src;
  galleryLightboxImg.alt = photo.caption || "Gallery photo";
  galleryLightboxCaption.textContent = photo.caption || "";
  galleryLightboxBackdrop.classList.add("active");
}

function closeGalleryLightbox() {
  galleryLightboxBackdrop.classList.remove("active");
}

galleryLightboxCloseBtn.addEventListener("click", closeGalleryLightbox);
galleryLightboxBackdrop.addEventListener("click", (e) => {
  if (e.target === galleryLightboxBackdrop) {
    closeGalleryLightbox();
  }
});

function initGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid || !Array.isArray(GALLERY_PHOTOS)) return;

  grid.innerHTML = "";

  GALLERY_PHOTOS.forEach((photo, index) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.dataset.index = index;

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || "Gallery photo";

    const overlay = document.createElement("div");
    overlay.className = "gallery-item-overlay";

    const captionSpan = document.createElement("span");
    captionSpan.textContent = photo.caption || "Memory";

    const tagSpan = document.createElement("span");
    tagSpan.className = "gallery-item-tag";
    tagSpan.textContent = photo.tag || "Moment";

    overlay.appendChild(captionSpan);
    overlay.appendChild(tagSpan);

    item.appendChild(img);
    item.appendChild(overlay);

    item.addEventListener("click", () => {
      openGalleryLightbox(photo);
    });

    grid.appendChild(item);
  });
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initUnlocks();
  initSmoothScroll();
  initVoiceNote();
  initGallery();
  initGallery();
});

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});
