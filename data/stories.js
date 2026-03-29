window.STORIES = [
  {
    id: 1,
    title: "Gecenin Şarkısı",
    cover: "assets/images/lohead.png",

    // 🔐 şifre
    password: "elveda",

    // 🎬 sahneler
    scenes: [
      {
        type: "image",
        src: "assets/images/lohead.png",
        content: "Her şey bir gece başladı...",
        mood: "dream"
      },
      {
        type: "text",
        content: "Sessizlik bazen en yüksek sestir.",
        mood: "calm"
      },
      {
        type: "text",
        content: "Ve bazı şeyler insanı acıtır...",
        mood: "sad",
        vibrate: true // 🔥 burada titreşim var
      },
      {
        type: "text",
        content: "Ama bazı hisler... kalır.",
        mood: "love"
      }
    ],

    // 💌 mektuplar
    letters: [
      {
        text: "Sana söyleyemediğim her şeyi bu kağıtlara hapsettim...",
        type: "normal"
      },
      {
        text: "Mars ve Venüs arasındaki o uçurum...",
        type: "pain"
      },
      {
        text: "Son kelime, son veda...",
        type: "pain"
      },
      {
        text: "elveda",
        type: "normal"
      }
    ]
  }
];