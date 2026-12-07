(() => {
  const canvas = document.querySelector("#cloud-canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  const poster = document.querySelector("#poster");
  const controls = document.querySelector(".player");
  const play = document.querySelector("#play");
  const scrubber = document.querySelector("#scrubber");
  const readout = document.querySelector("#frame-number");
  const action = document.querySelector("#action");
  const atlas = new Image();
  const frameCount = 150;
  // Inclusive end frames from the HOI4D train_001057 action annotations.
  const phases = [
    [11, "Rest"], [22, "Reach out"], [25, "Grasp"], [30, "Pick up"],
    [47, "Open"], [61, "Close"], [69, "Put down"], [79, "Stop"],
    [86, "Rest"], [95, "Reach out"], [98, "Grasp"], [101, "Pick up"],
    [115, "Open"], [130, "Close"], [135, "Put down"], [145, "Stop"], [150, "Rest"]
  ];
  let frame = Number(scrubber.value);
  let timer = null;

  function draw(nextFrame) {
    frame = nextFrame;
    const index = frame - 1;
    const label = phases.find(([last]) => frame <= last)[1];
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(atlas, (index % 10) * 320, Math.floor(index / 10) * 192, 320, 192, 0, 0, 320, 192);
    scrubber.value = String(frame);
    scrubber.style.setProperty("--playhead", (100 * index / (frameCount - 1)) + "%");
    scrubber.setAttribute("aria-valuetext", "Frame " + frame + " of " + frameCount + ", " + label);
    readout.textContent = String(frame).padStart(3, "0");
    action.textContent = label;
  }

  function pause() {
    window.clearInterval(timer);
    timer = null;
    play.classList.remove("playing");
    play.setAttribute("aria-label", "Play sequence");
  }

  play.addEventListener("click", () => {
    if (timer !== null) {
      pause();
      return;
    }
    if (frame === frameCount) draw(1);
    play.classList.add("playing");
    play.setAttribute("aria-label", "Pause sequence");
    timer = window.setInterval(() => {
      draw(frame + 1);
      if (frame === frameCount) pause();
    }, 100);
  });
  scrubber.addEventListener("input", () => {
    pause();
    draw(Number(scrubber.value));
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  atlas.addEventListener("load", () => {
    if (atlas.naturalWidth !== 3200 || atlas.naturalHeight !== 2880) return;
    draw(frame);
    poster.hidden = true;
    canvas.hidden = false;
    controls.hidden = false;
  });
  atlas.src = "assets/hero-sequence.webp";
})();
