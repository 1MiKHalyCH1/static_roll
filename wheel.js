(() => {
  "use strict";

  const wheel = document.querySelector("#wheel");
  const button = document.querySelector("#spin-button");
  const result = document.querySelector("#result");
  if (!wheel || !button || !result) return;

  const options = wheel.querySelectorAll("[data-option]");
  if (options.length !== 2) return;

  const images = [options[0].querySelector("img"), options[1].querySelector("img")];
  if (!images[0] || !images[1]) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rotate = (degrees) => `rotate(${degrees}deg)`;
  const fullTurn = 360;
  // Right and left start at 90 and 270 degrees clockwise from the pointer.
  const landingAngles = [270, 90];
  let angle = 0;
  let spinning = false;

  button.addEventListener("click", async () => {
    if (spinning) return;

    spinning = true;
    button.disabled = true;
    result.textContent = "Колесо крутится...";

    try {
      const selected = Math.random() < 0.99 ? 0 : 1;
      const landing = landingAngles[selected];
      let animation;

      if (!reducedMotion.matches) {
        const forward = (landing - angle + fullTurn) % fullTurn;
        const end = angle + 5 * fullTurn + forward;
        animation = wheel.animate(
          [{ transform: rotate(angle) }, { transform: rotate(end) }],
          { duration: 3600, easing: "cubic-bezier(0.15, 0.75, 0.25, 1)", fill: "forwards" },
        );
        await animation.finished;
      }

      // Persist the equivalent angle before removing the animation's fill.
      wheel.style.transform = rotate(landing);
      angle = landing;
      if (animation) animation.cancel();
      result.textContent = `Выпало: ${images[selected].alt}`;
    } catch {
      result.textContent = "Не удалось завершить вращение. Попробуйте ещё раз.";
    } finally {
      spinning = false;
      button.disabled = false;
    }
  });
})();
