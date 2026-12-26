const $ = id => document.getElementById(id);

const TEST_MODE = false;

const giftData = typeof GIFT !== "undefined" ? GIFT : {};

const unlockTime = TEST_MODE
  ? 0
  : new Date(giftData.unlockAt).getTime();

let playing = false;

function show(id) {
  const element = $(id);
  if (element) element.classList.remove("hidden");
}

function hide(id) {
  const element = $(id);
  if (element) element.classList.add("hidden");
}
function updateCountdown() {
  const remaining = unlockTime - Date.now();
  if (remaining <= 0) {
    hide("gate");
    show("password-screen");
    return;
  }
  $("days").textContent = String(Math.floor(remaining / 86400000)).padStart(2, "0");
  $("hours").textContent = String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");
  $("minutes").textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
  $("seconds").textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
}
function makeMediaCard(type, item, className) {
  const card = document.createElement("article");
  card.className = className;

  const media = document.createElement(type);
  media.src = item.src;

  if (type === "img") {
    media.alt = item.caption || "A memory";
    media.loading = "lazy";
  }

  if (type === "video") {
    media.controls = true;
    media.preload = "auto";
    media.playsInline = true;
    media.setAttribute("playsinline", "");
    media.setAttribute("webkit-playsinline", "");
    media.setAttribute("controls", "");
  }

  card.appendChild(media);

  if (item.caption) {
    const caption = document.createElement("p");
    caption.textContent = item.caption;
    caption.dir = "auto";
    card.appendChild(caption);
  }

  return card;
}
function renderGift() {
  $("final-message").textContent = GIFT.finalMessage || "";
  $("signature").textContent = GIFT.signature || "";
  $("song-title").textContent = GIFT.songTitle || "Our song";

  const photos = $("photo-gallery");
  GIFT.photos.forEach(item => photos.appendChild(makeMediaCard("img", item, "photo-card")));
  if (!GIFT.photos.length) photos.innerHTML = '<p class="empty-note">Add your photos in content.js · ضيف صوركم في ملف content.js</p>';

  const videos = $("video-gallery");
  GIFT.videos.forEach(item => videos.appendChild(makeMediaCard("video", item, "video-card")));
  if (!GIFT.videos.length) videos.innerHTML = '<p class="empty-note">Add your videos in content.js · ضيف فيديوهاتكم في ملف content.js</p>';

  GIFT.messages.forEach(message => {
    const card = document.createElement("article");
    card.className = "message";
    card.textContent = message;
    card.dir = "auto";
    $("message-list").appendChild(card);
  });

  GIFT.timeline.forEach(item => {
    const event = document.createElement("article");
    event.className = "event";
    const date = document.createElement("small"); date.textContent = item.date || "";
    const title = document.createElement("h3"); title.textContent = item.title || "";
    const body = document.createElement("p"); body.textContent = item.text || ""; body.dir = "auto";
    event.append(date, title, body);
    $("timeline-list").appendChild(event);
  });
  if (!GIFT.timeline.length) $("timeline-list").innerHTML = '<p class="empty-note">Add your dates and memories in content.js · ضيفوا تواريخ وذكرياتكم</p>';

  if (GIFT.music) $("background-audio").src = GIFT.music;
}

$("password-form").addEventListener("submit", event => {
  event.preventDefault();
  const entered = $("password-input").value;
  if (entered === GIFT.giftPassword) {
    hide("password-screen");
    show("website");
    $("password-error").classList.add("hidden");
    window.scrollTo(0, 0);
  } else {
    show("password-error");
    $("password-input").value = "";
    $("password-input").focus();
  }
});

async function toggleMusic() {
  const audio = $("background-audio");
  if (!audio.src) { alert("Add an MP3 file and set its path in content.js first. ضيف ملف الأغنية الأول."); return; }
  try {
    if (playing) { audio.pause(); playing = false; }
    else { await audio.play(); playing = true; }
    $("music-toggle").textContent = playing ? "Ⅱ Pause · إيقاف" : "♫ Music · موسيقى";
    $("music-toggle-2").textContent = playing ? "Ⅱ Pause · إيقاف" : "Play · تشغيل ♫";
  } catch { alert("Tap play again to start the music. اضغطي تشغيل مرة تانية."); }
}
$("music-toggle").addEventListener("click", toggleMusic);
$("music-toggle-2").addEventListener("click", toggleMusic);
$("surprise-button").addEventListener("click", () => $("surprise-text").classList.toggle("hidden"));

renderGift();
updateCountdown();
setInterval(updateCountdown, 1000);
