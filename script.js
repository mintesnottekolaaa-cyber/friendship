@Minte:
const photoFiles = [
"IMG_20230105_082806_617.jpg",
"IMG_20230105_083309_741.jpg",
"IMG_20230118_125903_480.jpg",
"IMG_20230328_101532_245.jpg",
"IMG_20230329_101754_994.jpg",
"IMG_20240402_102803_834.jpg",
"Snapchat-233779864.jpg",
"Snapchat-1025624832.jpg",
"Snapchat-1377818056.jpg"
];

const galleryGrid = document.getElementById("galleryGrid3d");
const carouselRing = document.getElementById("carouselRing3d");
const prev3dBtn = document.getElementById("prev3dBtn");
const next3dBtn = document.getElementById("next3dBtn");
const spinAllBtn = document.getElementById("spinAllBtn");

const lightbox = document.getElementById("lightbox3d");
const lightboxStage = document.getElementById("lightboxStage3d");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");

function openLightbox(filePath, fileName, index) {
lightboxImg.src = filePath;
lightboxImg.alt = የጓደኝነት ፎቶ ${index + 1} - ${fileName};
lightboxTitle.textContent = ትዝታ #${index + 1} • ${fileName};
lightbox.classList.add("open");
}

function closeLightbox() {
lightbox.classList.remove("open");
lightboxStage.style.transform = "";
}

// Build 3D Carousel Ring + 3D Card Grid
const totalPhotos = photoFiles.length;
const angleStep = 360 / totalPhotos;
const ringRadius = 430;
let currentRingAngle = 0;

function updateRingTransform() {
carouselRing.style.transform = translateZ(-${ringRadius}px) rotateY(${currentRingAngle}deg);
}

photoFiles.forEach((fileName, idx) => {
const fullPath = friendship-gift/${fileName};

// 1) 3D Ring item
const ringItem = document.createElement("div");
ringItem.className = "ring-item-3d";
const itemAngle = idx * angleStep;
ringItem.style.transform = rotateY(${itemAngle}deg) translateZ(${ringRadius}px);

const ringImg = document.createElement("img");
ringImg.src = fullPath;
ringImg.alt = fileName;
ringImg.loading = "lazy";

const ringLabel = document.createElement("div");
ringLabel.className = "ring-label-3d";
ringLabel.textContent = #${idx + 1} ${fileName};

ringItem.appendChild(ringImg);
ringItem.appendChild(ringLabel);
ringItem.addEventListener("click", () => openLightbox(fullPath, fileName, idx));
carouselRing.appendChild(ringItem);

// 2) 3D Card item
const wrap = document.createElement("div");
wrap.className = "photo-card-3d-wrap";

const card = document.createElement("div");
card.className = "photo-card-3d";
card.dataset.tilt = "20";
card.tabIndex = 0;

const frame = document.createElement("div");
frame.className = "photo-frame-3d";

const img = document.createElement("img");
img.src = fullPath;
img.alt = የጓደኝነት ፎቶ ${idx + 1} (${fileName});
img.loading = "lazy";
img.addEventListener("error", () => {
img.style.background = "linear-gradient(135deg, #2d224f, #5c1f5c)";
});

const caption = document.createElement("div");
caption.className = "photo-caption-3d";

const nameEl = document.createElement("div");
nameEl.className = "photo-name";
nameEl.textContent = fileName;

const badgeEl = document.createElement("span");
badgeEl.className = "photo-badge";
badgeEl.textContent = 3D #${idx + 1};

frame.appendChild(img);
caption.appendChild(nameEl);
caption.appendChild(badgeEl);
card.appendChild(frame);
card.appendChild(caption);
wrap.appendChild(card);
galleryGrid.appendChild(wrap);

card.addEventListener("click", () => openLightbox(fullPath, fileName, idx));
card.addEventListener("keydown", (e) => {
if (e.key === "Enter" || e.key === " ") {
e.preventDefault();
openLightbox(fullPath, fileName, idx);
}
});
});

updateRingTransform();

prev3dBtn.addEventListener("click", () => {
currentRingAngle += angleStep;
updateRingTransform();
});

next3dBtn.addEventListener("click", () => {
currentRingAngle -= angleStep;
updateRingTransform();
});

spinAllBtn.addEventListener("click", () => {
currentRingAngle -= 360;
updateRingTransform();
});

@Minte:
closeLightboxBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
if (e.key === "Escape" && lightbox.classList.contains("open")) {
closeLightbox();
}
});

// Strong 3D Tilt on hover
function attach3DTilt(el) {
const maxDeg = parseFloat(el.dataset.tilt || "16");

el.addEventListener("mousemove", (e) => {
const rect = el.getBoundingClientRect();
const x = (e.clientX - rect.left) / rect.width - 0.5;
const y = (e.clientY - rect.top) / rect.height - 0.5;
const rotateY = x * maxDeg * 2;
const rotateX = -y * maxDeg * 2;
el.style.transform = rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(24px);
});

el.addEventListener("mouseleave", () => {
el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
});
}

document.querySelectorAll("[data-tilt]").forEach(attach3DTilt);

lightboxStage.addEventListener("mousemove", (e) => {
const rect = lightboxStage.getBoundingClientRect();
const x = (e.clientX - rect.left) / rect.width - 0.5;
const y = (e.clientY - rect.top) / rect.height - 0.5;
lightboxStage.style.transform = rotateX(${(-y * 18).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg);
});

lightboxStage.addEventListener("mouseleave", () => {
lightboxStage.style.transform = "rotateX(0deg) rotateY(0deg)";
});

document.getElementById("resetTiltBtn").addEventListener("click", () => {
currentRingAngle = 0;
updateRingTransform();
document.querySelectorAll("[data-tilt]").forEach((el) => {
el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
});
});

// 3D Music Player (samrawi.mp3 + Web Audio ambient fallback)
const audio = document.getElementById("giftAudio");
const musicCard = document.getElementById("musicCard");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");
const musicStatus = document.getElementById("musicStatus");

let isPlaying = false;
let fallbackCtx = null;
let fallbackInterval = null;
let usingFallback = false;

function startFallbackChord() {
const AudioCtx = window.AudioContext || window.webkitAudioContext;
if (!AudioCtx) return;
if (!fallbackCtx) fallbackCtx = new AudioCtx();
if (fallbackCtx.state === "suspended") fallbackCtx.resume();

const notes = [261.63, 329.63, 392.0, 493.88];
let idx = 0;

const playTone = () => {
if (!isPlaying  !usingFallback  !fallbackCtx) return;
const osc = fallbackCtx.createOscillator();
const gain = fallbackCtx.createGain();
osc.type = "sine";
osc.frequency.setValueAtTime(notes[idx % notes.length], fallbackCtx.currentTime);
gain.gain.setValueAtTime(0.001, fallbackCtx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.035, fallbackCtx.currentTime + 0.35);
gain.gain.exponentialRampToValueAtTime(0.0008, fallbackCtx.currentTime + 2.3);
osc.connect(gain);
gain.connect(fallbackCtx.destination);
osc.start();
osc.stop(fallbackCtx.currentTime + 2.4);
idx++;
};

playTone();
fallbackInterval = setInterval(playTone, 1900);
}

function stopFallbackChord() {
if (fallbackInterval) {
clearInterval(fallbackInterval);
fallbackInterval = null;
}
usingFallback = false;
}

toggleMusicBtn.addEventListener("click", async () => {
if (!isPlaying) {
try {
usingFallback = false;
await audio.play();
isPlaying = true;
musicCard.classList.add("playing");
toggleMusicBtn.textContent = "❚❚ ሙዚቃ አቁም";
musicStatus.textContent = "እየተጫወተ ነው፦ friendship-gift/samrawi.mp3 (3D)";
} catch (err) {
usingFallback = true;
isPlaying = true;
musicCard.classList.add("playing");
toggleMusicBtn.textContent = "❚❚ ሙዚቃ አቁም";

@Minte:
musicStatus.textContent = "samrawi.mp3 ሲኖር በቀጥታ ይሰማል (አሁን ረጋ ያለ ድምጽ እየተጫወተ ነው)";
startFallbackChord();
}
} else {
isPlaying = false;
audio.pause();
stopFallbackChord();
musicCard.classList.remove("playing");
toggleMusicBtn.textContent = "▶ ሙዚቃ አጫውት";
musicStatus.textContent = "ሙዚቃው ቆሟል";
}
});

audio.addEventListener("error", () => {
if (isPlaying && !usingFallback) {
usingFallback = true;
musicStatus.textContent = "samrawi.mp3 ሲኖር በቀጥታ ይሰማል (አሁን ረጋ ያለ ድምጽ እየተጫወተ ነው)";
startFallbackChord();
}
});