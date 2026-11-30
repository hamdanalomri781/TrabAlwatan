
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const startButton = document.getElementById("startButton");
const introAudio = document.getElementById("introAudio");

startButton.addEventListener("click", async () => {
  startButton.disabled = true;
  startButton.textContent = "تبدأ الحكاية...";

  intro.classList.add("cinema-start");

  const finishIntro = () => {
    intro.classList.add("hidden");
    mainContent.classList.remove("hidden");
    mainContent.classList.add("cinema-reveal");
    window.scrollTo(0, 0);
  };

  introAudio.addEventListener("ended", finishIntro, { once: true });

  try {
    await introAudio.play();
  } catch (error) {
    console.log("تعذر تشغيل الصوت:", error);
    finishIntro();
  }
});

// الأمنيات
const wishButton = document.getElementById("wishButton");
const wishInput = document.getElementById("wish");
const wishMessage = document.getElementById("wishMessage");

wishButton.addEventListener("click", () => {
  const wish = wishInput.value.trim();

  if (!wish) {
    wishMessage.textContent = "اكتب أمنيتك أولاً ❤️";
    return;
  }

  wishMessage.textContent =
    "شكراً لك، نتمنى لسوريا مستقبلاً جميلاً 🇸🇾";

  wishInput.value = "";
});

// ظهور الأقسام تدريجياً
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 900,
          fill: "forwards",
          easing: "ease-out"
        }
      );

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(
  ".story, .cities, .wishes, footer"
).forEach((section) => {
  observer.observe(section);
});
