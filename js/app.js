 // intro kontrolü
const intro = document.getElementById("intro");
const closeBtn = document.getElementById("closeBtn");

// daha önce kapatıldıysa gösterme
if (localStorage.getItem("introDisabled") === "true") {
  intro.style.display = "none";
}

// 🔥 HER YERE TIKLAYINCA KAPANIR + FADE
intro.addEventListener("click", function() {
  intro.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
  }, 400);
});

// ❌ çarpıya basınca kalıcı kapat
closeBtn.addEventListener("click", function(e) {
  e.stopPropagation();
  localStorage.setItem("introDisabled", "true");

  intro.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
  }, 400);
});

// yönlendirme
function goToStory(id) {
  window.location.href = `story.html?id=${id}`;
}