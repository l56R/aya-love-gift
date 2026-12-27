
const $ = id => document.getElementById(id);

// TEST_MODE = true: يفتح الموقع مباشرة بدون انتظار العداد
// لما تحب تفعّل العداد الحقيقي، غيّرها إلى false
const TEST_MODE = false;

const giftData = typeof GIFT !== "undefined" ? GIFT : {};

const unlockTime = TEST_MODE
  ? 0
  : new Date(giftData.unlockAt).getTime();

let playing = false;


// SHOW / HIDE
function show(id) {
  const element = $(id);
  if (element) element.classList.remove("hidden");
}

function hide(id) {
  const element = $(id);
  if (element) element.classList.add("hidden");
}


// COUNTDOWN
function updateCountdown() {
  if (TEST_MODE || !Number.isFinite(unlockTime)) {
    hide("gate");
    show("password-screen");
    return;
  }

  const remaining = unlockTime - Date.now();

  if (remaining <= 0) {
    hide("gate");
    show("password-screen");
    return;
  }

  const days = $("days");
  const hours = $("hours");
  const minutes = $("minutes");
  const seconds = $("seconds");

  if (days) {
    days.textContent = String(
      Math.floor(remaining / 86400000)
    ).padStart(2, "0");
  }

  if (hours) {
    hours.textContent = String(
      Math.floor((remaining % 86400000) / 3600000)
    ).padStart(2, "0");
  }

  if (minutes) {
    minutes.textContent = String(
      Math.floor((remaining % 3600000) / 60000)
    ).padStart(2, "0");
  }

  if (seconds) {
    seconds.textContent = String(
      Math.floor((remaining % 60000) / 1000)
    ).padStart(2, "0");
  }
}


// PHOTOS AND VIDEOS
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
    media.preload = "metadata";
    media.playsInline = true;
    media.setAttribute("playsinline", "");
    media.setAttribute("webkit-playsinline", "");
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


// RENDER WEBSITE CONTENT
function renderGift() {

  const photos = $("photo-gallery");

  if (photos) {
    const photoItems = giftData.photos || [];

    photoItems.forEach(item => {
      photos.appendChild(
        makeMediaCard("img", item, "photo-card")
      );
    });

    if (!photoItems.length) {
      photos.innerHTML =
        '<p class="empty-note">Add your photos in content.js · ضيف صوركم في ملف content.js</p>';
    }
  }


  const videos = $("video-gallery");

  if (videos) {
    const videoItems = giftData.videos || [];

    videoItems.forEach(item => {
      videos.appendChild(
        makeMediaCard("video", item, "video-card")
      );
    });

    if (!videoItems.length) {
      videos.innerHTML =
        '<p class="empty-note">Add your videos in content.js · ضيف فيديوهاتكم في ملف content.js</p>';
    }
  }


  const messageList = $("message-list");

  if (messageList) {
    const messages = giftData.messages || [];

    messages.forEach(message => {
      const card = document.createElement("article");
      card.className = "message";
      card.textContent = message;
      card.dir = "auto";

      messageList.appendChild(card);
    });
  }


  const timelineList = $("timeline-list");

  if (timelineList) {
    const timeline = giftData.timeline || [];

    timeline.forEach(item => {
      const event = document.createElement("article");
      event.className = "event";

      const date = document.createElement("small");
      date.textContent = item.date || "";

      const title = document.createElement("h3");
      title.textContent = item.title || "";

      const body = document.createElement("p");
      body.textContent = item.text || "";
      body.dir = "auto";

      event.append(date, title, body);
      timelineList.appendChild(event);
    });

    if (!timeline.length) {
      timelineList.innerHTML =
        '<p class="empty-note">Add your dates and memories in content.js · ضيفوا تواريخ وذكرياتكم</p>';
    }
  }


  const songTitle = $("song-title");

  if (songTitle) {
    songTitle.textContent = giftData.songTitle || "Our song";
  }


  const audio = $("background-audio");

  if (audio && giftData.music) {
    audio.src = giftData.music;
  }
}


// PASSWORD
const passwordForm = $("password-form");

if (passwordForm) {
  passwordForm.addEventListener("submit", event => {
    event.preventDefault();

    const passwordInput = $("password-input");

    if (!passwordInput) return;

    const entered = passwordInput.value;

    if (entered === giftData.giftPassword) {
      hide("password-screen");
      show("website");
      hide("password-error");

      window.scrollTo(0, 0);
    } else {
      show("password-error");

      passwordInput.value = "";
      passwordInput.focus();
    }
  });
}


// MUSIC
async function toggleMusic() {
  const audio = $("background-audio");

  if (!audio || !audio.src) return;

  try {
    if (audio.paused) {
      await audio.play();
      playing = true;
    } else {
      audio.pause();
      playing = false;
    }

    updateMusicButtons();
  } catch (error) {
    console.log("Music playback was blocked.");
  }
}

function updateMusicButtons() {
  const button1 = $("music-toggle");
  const button2 = $("music-toggle-2");

  if (button1) {
    button1.textContent = playing
      ? "Ⅱ Pause · إيقاف"
      : "♫ Music · موسيقى";
  }

  if (button2) {
    button2.textContent = playing
      ? "Ⅱ Pause · إيقاف"
      : "Play · تشغيل ♫";
  }
}

const musicButton1 = $("music-toggle");
const musicButton2 = $("music-toggle-2");

if (musicButton1) {
  musicButton1.addEventListener("click", toggleMusic);
}

if (musicButton2) {
  musicButton2.addEventListener("click", toggleMusic);
}

// Try autoplay when the page opens
const backgroundAudio = $("background-audio");

if (backgroundAudio) {
  backgroundAudio.play()
    .then(() => {
      playing = true;
      updateMusicButtons();
    })
    .catch(() => {
      console.log("Waiting for the first user interaction.");
    });
}

// Start music on the first interaction if autoplay was blocked
document.addEventListener("click", function startMusicOnce() {
  if (backgroundAudio && backgroundAudio.paused) {
    backgroundAudio.play()
      .then(() => {
        playing = true;
        updateMusicButtons();
      })
      .catch(() => {});
  }

  if (backgroundAudio && !backgroundAudio.paused) {
    document.removeEventListener("click", startMusicOnce);
  }
});

// FINAL QUESTION ❤️
const yesButton = $("yes-btn");
const noButton = $("no-btn");
const finalAnswer = $("final-answer");

if (yesButton && noButton && finalAnswer) {

  let noClicks = 0;

  const noMessages = [
    "Are you sure? 🥺",
    "There's no other option 😂",
    "Don't be silly now 😭❤️",
    "Girl, read the question again 😂",
    "Are you clicking the wrong button? 💀",
    "Nope. I'm not accepting that answer 😭",
    "Aya, please behave 😂",
    "Are we really doing this? 🥹",
    "Okay, enough. Just press YES 😂❤️"
  ];


  // NO BUTTON
  noButton.addEventListener("click", () => {

    if (noClicks >= noMessages.length) return;

    noButton.textContent = noMessages[noClicks];

    noClicks++;

    const scale = Math.max(
      0.35,
      Math.pow(0.88, noClicks)
    );

    noButton.style.transform = `scale(${scale})`;

    noButton.style.opacity = String(
      Math.max(0.2, 1 - noClicks * 0.09)
    );

    if (noClicks >= noMessages.length) {
      noButton.style.display = "none";
    }

  });


  // YES BUTTON
  yesButton.addEventListener("click", () => {

    finalAnswer.classList.add("show");

    yesButton.textContent = "I LOVE YOU FOREVER ❤️";

    noButton.style.display = "none";

    finalAnswer.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });

}


// START WEBSITE
renderGift();

updateCountdown();

setInterval(updateCountdown, 1000);
