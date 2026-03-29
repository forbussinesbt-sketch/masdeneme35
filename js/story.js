/* ===========================
   STORY SYSTEM (FINAL)
=========================== */

const container = document.getElementById("story-container");

function getStoryId() {
  return parseInt(new URLSearchParams(window.location.search).get("id")) || 1;
}

const storyId = getStoryId();

if (!window.STORIES) {
  document.body.innerHTML = "Veri yüklenemedi.";
  throw new Error("STORIES not found");
}

const story = window.STORIES.find(s => s.id === storyId);

if (!story) {
  document.body.innerHTML = "Hikaye bulunamadı.";
  throw new Error("Story not found");
}

/* ===========================
   RENDER
=========================== */

function renderStory() {

  story.scenes.forEach((scene, index) => {
    const section = document.createElement("section");

    // mood
    if (scene.mood) section.dataset.mood = scene.mood;

    // vibration
    if (scene.vibrate) section.dataset.vibrate = "true";

    if (scene.type === "text") {
      section.innerHTML = `<p class="txt-box">${scene.content}</p>`;
    }

    if (scene.type === "image") {
      section.innerHTML = `
        <div class="img-box">
          <img src="${scene.src}">
        </div>
        ${scene.content ? `<p class="txt-box">${scene.content}</p>` : ""}
      `;
    }

    container.appendChild(section);
  });

  renderLock();
  container.scrollTo({ top: 0 });
}

/* ===========================
   LOCK SCREEN
=========================== */

function renderLock() {
  const section = document.createElement("section");

  section.innerHTML = `
    <div class="lock-box">
      <p class="lock-title">Son kelimeyi hatırlıyor musun?</p>
      <input id="codeInput" class="code-input-line" type="text">
      <p id="lockError" class="lock-error"></p>
    </div>
  `;

  container.appendChild(section);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkPassword();
  });
}

/* ===========================
   PASSWORD
=========================== */

function checkPassword() {
  const input = document.getElementById("codeInput");
  if (!input) return;

  const val = input.value
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/\s/g, "");

  if (val === story.password) {

    // 📳 success vibration
    if (navigator.vibrate) navigator.vibrate([120, 50, 120]);

    // 📊 log
    sendLog();

    // ➜ redirect
    setTimeout(() => {
      window.location.href = `letters.html?id=${storyId}`;
    }, 400);

  } else {
    const err = document.getElementById("lockError");
    err.textContent = "Hatırlayamadın.";

    if (navigator.vibrate) navigator.vibrate(100);

    setTimeout(() => err.textContent = "", 2000);
  }
}

/* ===========================
   MOOD SYSTEM
=========================== */

function applyMood(mood) {

  const colors = {
    love: "#f7e6ea",
    sad: "#e6eef7",
    calm: "#e8f5ef",
    dark: "#e0e0e0",
    dream: "#eee9fb",
    neutral: "#fdfbf7"
  };

  document.body.style.background = colors[mood] || colors.neutral;
}

/* ===========================
   SCROLL SYSTEM
=========================== */

let lastVibrate = null;

container.addEventListener("scroll", () => {

  let active = null;

  document.querySelectorAll("section").forEach(sec => {
    const rect = sec.getBoundingClientRect();

    if (rect.top > -window.innerHeight / 2 && rect.top < window.innerHeight / 2) {
      active = sec;
    }
  });

  if (!active) return;

  // 🎨 mood
  const mood = active.dataset.mood;
  if (mood) applyMood(mood);

  // 📳 vibration (scene based)
  if (active.dataset.vibrate === "true") {
    if (lastVibrate !== active) {
      if (navigator.vibrate) navigator.vibrate(150);
      lastVibrate = active;
    }
  }

});

/* ===========================
   LOG SYSTEM
=========================== */

function sendLog() {

  fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {

      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://docs.google.com/forms/d/e/1FAIpQLSfqyueS5CJ2wCN3ti6GlV3DwwJDD3da9MmRKVCM3ZIjPR5QRg/formResponse";
      form.target = "hidden_iframe";

      function add(name, value) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      }

      add("entry.2034524481", storyId);
      add("entry.1521940541", new Date().toISOString());
      add("entry.1104190859", navigator.userAgent);
      add("entry.361148297", data.city || "?");
      add("entry.653197458", data.country_name || "?");

      document.body.appendChild(form);

      // iframe oluştur (sayfa gitmesin diye)
      let iframe = document.getElementById("hidden_iframe");
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.name = "hidden_iframe";
        iframe.style.display = "none";
        iframe.id = "hidden_iframe";
        document.body.appendChild(iframe);
      }

      form.submit();

      setTimeout(() => form.remove(), 1000);

    });
}
/* ===========================
   START
=========================== */

renderStory();