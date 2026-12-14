(() => {
  // Use source-specific visible scenes on PC, tablet and mobile; never stretch the video.
  const profiles = [
    { selector: ".hero-video", top: 118 / 720, bottom: 119 / 720 },
    { selector: ".about-hero-video", top: 0, bottom: 0 },
    { selector: ".brand-banner video", top: 72 / 720, bottom: 72 / 720 },
    { selector: ".site-footer > .footer-cat", top: 80 / 720, bottom: 81 / 720 }
  ];
  const mobile = matchMedia("(max-width: 600px)");
  profiles.forEach(profile => {
    document.querySelectorAll(profile.selector).forEach(video => {
      const viewport = video.parentElement;
      const isMainPage = document.body.classList.contains("page-main");
      const update = () => {
        const sourceWidth = video.videoWidth;
        const sourceHeight = video.videoHeight;
        if (!sourceWidth || !sourceHeight || !viewport.clientWidth || !viewport.clientHeight) return;
        // One source pixel of overscan avoids compressed dark edge lines.
        const cropTop = sourceHeight * profile.top + 1;
        const sceneHeight = sourceHeight * (1 - profile.top - profile.bottom) - 2;
        const scale = Math.max(viewport.clientWidth / sourceWidth, viewport.clientHeight / sceneHeight);
        const focusX = profile.selector.includes("footer") && mobile.matches ? 0.7 : 0.5;
        video.classList.add("is-scene-framed");
        video.style.width = `${sourceWidth * scale}px`;
        video.style.height = `${sourceHeight * scale}px`;
        video.style.left = isMainPage ? "50%" : `${(viewport.clientWidth - sourceWidth * scale) * focusX}px`;
        video.style.top = `${(viewport.clientHeight - sceneHeight * scale) / 2 - cropTop * scale}px`;
      };
      video.addEventListener("loadedmetadata", update);
      if (window.ResizeObserver) new ResizeObserver(update).observe(viewport);
      else window.addEventListener("resize", update, { passive: true });
      mobile.addEventListener("change", update);
      update();
    });
  });
})();
