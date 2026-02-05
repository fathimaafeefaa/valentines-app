document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const questionCard = document.getElementById("question-card");
  const celebrationScreen = document.getElementById("celebration-screen");
  const heartContainer = document.getElementById("heart-container");

  // Function to move the No button away
  const moveButton = (mouseX, mouseY) => {
    const btnRect = noBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Vector from cursor/touch to button center
    let dx = btnCenterX - mouseX;
    let dy = btnCenterY - mouseY;

    const distance = Math.hypot(dx, dy);

    // If mouse is too close, push it away
    if (distance === 0) {
      dx = Math.random() - 0.5;
      dy = Math.random() - 0.5;
    } else {
      dx /= distance;
      dy /= distance;
    }

    // Move distance: smaller for mobile to stay reachable-ish but elusive
    const moveDistance = window.innerWidth < 768 ? 40 : 60;
    let newX = btnRect.left + dx * moveDistance;
    let newY = btnRect.top + dy * moveDistance;

    // Boundary checks to keep it within the viewport
    const padding = 20;
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    let finalX = Math.max(padding, Math.min(maxX, newX));
    let finalY = Math.max(padding, Math.min(maxY, newY));

    // If the button is pinned against a corner/wall and can't move away from the cursor, teleport it
    const isStuckX =
      (newX < padding && btnRect.left <= padding + 5) ||
      (newX > maxX && btnRect.left >= maxX - 5);
    const isStuckY =
      (newY < padding && btnRect.top <= padding + 5) ||
      (newY > maxY && btnRect.top >= maxY - 5);

    if (isStuckX || isStuckY) {
      finalX =
        Math.random() * (window.innerWidth - btnRect.width - padding * 2) +
        padding;
      finalY =
        Math.random() * (window.innerHeight - btnRect.height - padding * 2) +
        padding;
      noBtn.style.transition = "none"; // Instant jump when trapped
    } else {
      noBtn.style.transition = "all 0.15s ease-out";
    }

    if (noBtn.style.position !== "fixed") {
      // Create a placeholder to keep the Yes button in place
      const placeholder = noBtn.cloneNode(true);
      placeholder.id = "no-btn-placeholder";
      placeholder.style.visibility = "hidden";
      placeholder.style.pointerEvents = "none";
      placeholder.setAttribute("aria-hidden", "true");
      noBtn.parentNode.insertBefore(placeholder, noBtn);

      noBtn.style.position = "fixed";
      noBtn.style.zIndex = "1000";
    }

    noBtn.style.left = `${finalX}px`;
    noBtn.style.top = `${finalY}px`;
  };

  // Desktop: Chasing effect
  document.addEventListener("mousemove", (e) => {
    const btnRect = noBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    if (distance < 100) {
      moveButton(e.clientX, e.clientY);
    }
  });

  // Mobile: Move button if touch is close
  document.addEventListener(
    "touchstart",
    (e) => {
      const touch = e.touches[0];
      const btnRect = noBtn.getBoundingClientRect();
      const btnCenterX = btnRect.left + btnRect.width / 2;
      const btnCenterY = btnRect.top + btnRect.height / 2;
      const distance = Math.hypot(
        touch.clientX - btnCenterX,
        touch.clientY - btnCenterY,
      );

      if (distance < 80) {
        moveButton(touch.clientX, touch.clientY);
      }
    },
    { passive: true },
  );

  // Move on click/tap jump
  noBtn.addEventListener("click", (e) => {
    moveButton(
      e.clientX || e.touches?.[0].clientX,
      e.clientY || e.touches?.[0].clientY,
    );
  });

  // Show celebration on Yes click
  yesBtn.addEventListener("click", () => {
    questionCard.classList.add("hidden");
    celebrationScreen.classList.remove("hidden");
    startCelebration();
  });

  const startCelebration = () => {
    // Initial burst
    for (let i = 0; i < 20; i++) {
      createHeart();
    }

    // Continuous flow
    setInterval(createHeart, 200);
  };

  const createHeart = () => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    const hearts = ["❤️", "💖", "💝", "💕", "💗"];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 2 + "s";
    heart.style.fontSize = Math.random() * 15 + 15 + "px";
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    heartContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  };
});
