/* El pequeño universo de Anita. El contenido se edita en surprise.json. */
(() => {
  "use strict";
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const positions = [[18, 24], [72, 18], [79, 72], [22, 78]];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(className, text, action) {
    const node = el("button", className, text);
    node.type = "button";
    if (action) node.addEventListener("click", action);
    return node;
  }

  async function init() {
    const response = await fetch("private-assets/surprise.json", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    const slot = document.querySelector("#local-surprise-slot");
    if (!slot) return;
    const stars = data.journey?.stars?.slice(0, 4) || [];
    const letter = (data.journey?.letter || [data.message, "Con amor,\nAlejandro"]).join("\n\n");
    const seen = new Set();
    let stageIndex = 0;
    let animation = 0;
    let timer = 0;
    let returnFocus;
    let letterOpened = false;
    let letterComplete = false;

    const trigger = button("secret-love-trigger", `💙 ${data.name}`, open);
    trigger.dataset.loveEntry = "";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "anita-dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", `Abrir sorpresa para ${data.name}`);
    slot.append(trigger);

    const dialog = el("dialog", "anita-dialog");
    dialog.id = "anita-dialog";
    dialog.setAttribute("aria-labelledby", "anita-dialog-title");
    const shell = el("div", "anita-shell");
    const sky = el("div", "anita-sky");
    sky.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 34; i += 1) {
      const speck = el("i");
      speck.style.setProperty("--sx", `${(i * 37 + 7) % 100}%`);
      speck.style.setProperty("--sy", `${(i * 23 + 11) % 100}%`);
      speck.style.setProperty("--sd", `${i % 5}s`);
      sky.append(speck);
    }
    const header = el("header", "anita-header");
    const identity = el("div", "anita-identity");
    identity.append(el("span", "anita-status-dot"), el("span", "", "AM/SYS · HEART PROTOCOL"));
    const close = button("anita-close", "×", () => dialog.close());
    close.setAttribute("aria-label", "Cerrar sorpresa");
    header.append(identity, close);
    const dialogTitle = el("h2", "anita-sr-only", `Un pequeño universo para ${data.name}`);
    dialogTitle.id = "anita-dialog-title";
    const nav = el("nav", "anita-steps");
    nav.setAttribute("aria-label", "Etapas de la sorpresa");
    const labels = ["La misión", "Nuestro universo", "Tu carta", "Lo que viene"];
    const navButtons = labels.map((label, index) => {
      const entry = button("anita-step", "", () => show(index));
      entry.append(el("span", "", `0${index + 1}`), el("b", "", label));
      nav.append(entry);
      return entry;
    });
    const main = el("div", "anita-stage");
    const footer = el("footer", "anita-footer");
    footer.append(el("span", "", "HECHO CON CÓDIGO. Y CON TODO MI AMOR."), el("span", "", "A + A ♡"));
    shell.append(sky, header, dialogTitle, nav, main, footer);
    dialog.append(shell);
    document.body.append(dialog);

    const pages = labels.map(() => el("section", "anita-page"));
    pages.forEach((page) => { page.hidden = true; main.append(page); });

    // 01 · La misión. La entrada siempre está disponible, sin esperas obligatorias.
    const mission = pages[0];
    mission.classList.add("anita-mission");
    const orbit = el("div", "anita-orbit");
    orbit.setAttribute("aria-hidden", "true");
    orbit.append(el("i"), el("i"), el("span", "", "♡"), el("b", "", "A + A"));
    const missionCopy = el("div", "anita-mission-copy");
    missionCopy.append(el("p", "anita-eyebrow", "// MISIÓN ESPECIAL · SOLO PARA TI"));
    const missionTitle = el("h3", "anita-heading", "Anita, este universo es para ti.");
    const missionAccent = el("p", "anita-subtitle", "De todas las coincidencias del mundo, tú sigues siendo mi favorita.");
    const logs = el("div", "anita-access-log");
    ["Identidad detectada: Anita.", "Acceso al corazón de Alejandro concedido.", "Destino: nuestro pequeño universo."].forEach((line, index) => {
      const row = el("p", "", "");
      row.style.setProperty("--row", index);
      row.append(el("span", "", "✓"), document.createTextNode(line));
      logs.append(row);
    });
    const enter = button("anita-primary", "Entrar a nuestro universo ↗", () => show(1));
    missionCopy.append(missionTitle, missionAccent, logs, enter);
    mission.append(orbit, missionCopy);

    // 02 · Constelación. Cada estrella es accesible con teclado y con tacto.
    const universe = pages[1];
    const universeHead = el("div", "anita-section-head");
    universeHead.append(el("p", "anita-eyebrow", "// COORDENADAS: TÚ Y YO"), el("h3", "anita-heading", "Cada estrella tiene algo que decirte."), el("p", "anita-subtitle", "Toca las estrellas y explora este pequeño rincón nuestro."));
    const galaxyLayout = el("div", "anita-galaxy-layout");
    const galaxy = el("div", "anita-galaxy");
    galaxy.setAttribute("role", "group");
    galaxy.setAttribute("aria-label", "Constelación de cuatro mensajes para Anita");
    const lines = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    lines.setAttribute("viewBox", "0 0 1000 600");
    lines.setAttribute("preserveAspectRatio", "none");
    lines.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M180 144 L720 108 L790 432 L220 468 Z M180 144 L500 300 L790 432 M720 108 L500 300 L220 468");
    lines.append(path);
    const core = el("div", "anita-galaxy-core");
    core.setAttribute("aria-hidden", "true");
    core.append(el("span", "", "♡"), el("b", "", "NUESTRO UNIVERSO"));
    galaxy.append(lines, core);
    const detail = el("article", "anita-star-detail");
    detail.id = "anita-star-detail";
    detail.setAttribute("aria-live", "polite");
    detail.setAttribute("aria-atomic", "true");
    const detailCount = el("p", "anita-eyebrow");
    const detailTitle = el("h4");
    const detailMessage = el("p", "anita-star-message");
    const detailImage = el("img", "anita-memory-photo");
    detailImage.alt = `Fotografía de ${data.name}`;
    detailImage.hidden = true;
    const visited = el("span", "anita-discovered");
    visited.setAttribute("role", "status");
    detail.append(detailCount, detailTitle, detailMessage, detailImage, visited);
    const starButtons = stars.map((star, index) => {
      const point = button("anita-star", "", () => selectStar(index));
      point.style.setProperty("--x", `${positions[index][0]}%`);
      point.style.setProperty("--y", `${positions[index][1]}%`);
      point.setAttribute("aria-controls", detail.id);
      point.setAttribute("aria-pressed", "false");
      point.append(el("span", "anita-star-light", "✦"), el("span", "anita-star-label", star.label));
      galaxy.append(point);
      return point;
    });
    galaxyLayout.append(galaxy, detail);
    const universeActions = el("div", "anita-actions");
    universeActions.append(button("anita-secondary", "← La misión", () => show(0)), button("anita-primary", "Abrir tu carta →", () => show(2)));
    universe.append(universeHead, galaxyLayout, universeActions);

    function selectStar(index) {
      const star = stars[index];
      if (!star) return;
      seen.add(index);
      starButtons.forEach((point, pointIndex) => {
        point.setAttribute("aria-pressed", String(pointIndex === index));
        point.classList.toggle("is-seen", seen.has(pointIndex));
      });
      detailCount.textContent = `ESTRELLA 0${index + 1} / 0${stars.length}`;
      detailTitle.textContent = star.title;
      detailMessage.textContent = star.message;
      detailImage.hidden = !star.image;
      if (star.image) detailImage.src = star.image;
      else detailImage.removeAttribute("src");
      visited.textContent = `${seen.size} de ${stars.length} estrellas descubiertas${seen.size === stars.length ? " · Nuestro cielo está completo ♡" : ""}`;
      detail.classList.remove("is-revealed");
      // Reinicia únicamente la transición de esta tarjeta.
      requestAnimationFrame(() => detail.classList.add("is-revealed"));
    }

    // 03 · El sobre y una carta que se escribe despacio; se puede mostrar completa.
    const letterPage = pages[2];
    letterPage.classList.add("anita-letter-page");
    const envelopeView = el("div", "anita-envelope-view");
    envelopeView.append(el("p", "anita-eyebrow", "// UN MENSAJE QUE NO CABE EN UN ALGORITMO"), el("h3", "anita-heading", "Hay cosas que quería decirte."));
    const envelope = button("anita-envelope", "", openLetter);
    envelope.setAttribute("aria-label", "Abrir mi carta para Anita");
    envelope.append(el("span", "anita-envelope-flap"), el("span", "anita-envelope-seal", "♡"), el("span", "anita-envelope-to", "PARA ANITA · DE ALEJANDRO"));
    envelopeView.append(envelope, button("anita-primary", "Abrir mi carta ♡", openLetter));
    const letterView = el("div", "anita-letter-view");
    letterView.hidden = true;
    const paper = el("article", "anita-paper");
    const paperHead = el("div", "anita-paper-head");
    paperHead.append(el("span", "", "UNA CARTA PARA TI"), el("span", "", "♡"));
    const letterTitle = el("h3", "anita-heading", "De mi mundo al tuyo.");
    const letterText = el("p", "anita-letter-text");
    letterText.setAttribute("aria-hidden", "true");
    const accessibleLetter = el("p", "anita-sr-only", letter);
    const revealLetter = button("anita-text-button", "Mostrar carta completa", completeLetter);
    paper.append(paperHead, letterTitle, letterText, accessibleLetter, revealLetter);
    const letterActions = el("div", "anita-actions");
    letterActions.append(button("anita-secondary", "← Nuestro universo", () => show(1)), button("anita-primary", "Hay algo más… →", () => show(3)));
    letterView.append(paper, letterActions);
    letterPage.append(envelopeView, letterView);

    function completeLetter() {
      cancelAnimationFrame(animation);
      letterText.textContent = letter;
      letterComplete = true;
      if (document.activeElement === revealLetter) {
        letterTitle.tabIndex = -1;
        letterTitle.focus({ preventScroll: true });
      }
      revealLetter.hidden = true;
    }
    function writeLetter() {
      if (letterComplete || motion.matches) { completeLetter(); return; }
      revealLetter.hidden = false;
      const characters = Array.from(letter);
      const started = performance.now();
      function tick(now) {
        const count = Math.min(characters.length, Math.floor((now - started) / 15) + 1);
        letterText.textContent = characters.slice(0, count).join("");
        if (count < characters.length) animation = requestAnimationFrame(tick);
        else completeLetter();
      }
      animation = requestAnimationFrame(tick);
    }
    function openLetter() {
      letterOpened = true;
      envelopeView.hidden = true;
      letterView.hidden = false;
      writeLetter();
      letterTitle.tabIndex = -1;
      letterTitle.focus({ preventScroll: true });
    }

    // 04 · Un pequeño prólogo de cine, la pregunta y el cielo de celebración.
    const finalPage = pages[3];
    finalPage.classList.add("anita-final-page");
    const cinema = el("div", "anita-cinema");
    const cinemaPhoto = el("img", "anita-cinema-photo");
    cinemaPhoto.src = data.image;
    cinemaPhoto.alt = "";
    cinemaPhoto.setAttribute("aria-hidden", "true");
    const cinemaLine = el("h3", "anita-heading");
    cinemaLine.setAttribute("role", "status");
    const skip = button("anita-secondary", "Ver la pregunta →", revealQuestion);
    cinema.append(cinemaPhoto, el("p", "anita-eyebrow", "// EL SIGUIENTE CAPÍTULO"), cinemaLine, skip);
    const question = el("div", "anita-question");
    question.hidden = true;
    const ring = el("span", "anita-ring", "💍");
    ring.setAttribute("aria-hidden", "true");
    const questionTitle = el("h3", "anita-heading", "Anita, ¿quieres casarte conmigo?");
    const answers = el("div", "anita-answers");
    const yes = button("anita-primary", "Sí, acepto 💙", celebrate);
    const later = button("anita-secondary", "Déjame pensarlo", () => {
      pauseMessage.hidden = false;
      pauseMessage.focus({ preventScroll: true });
    });
    const pauseMessage = el("p", "anita-pause-message", "Tómate todo el tiempo que quieras. Lo más bonito es seguir a nuestro ritmo. 💙");
    pauseMessage.hidden = true;
    pauseMessage.tabIndex = -1;
    pauseMessage.setAttribute("role", "status");
    answers.append(yes, later);
    question.append(el("p", "anita-eyebrow", "// CONTIGO, LO QUE VIENE"), ring, questionTitle, el("p", "anita-subtitle", "De todas las historias posibles, quiero seguir escribiendo la nuestra."), answers, pauseMessage, button("anita-text-button", "← Volver a tu carta", () => show(2)));
    const result = el("div", "anita-result");
    result.hidden = true;
    const resultTitle = el("h3", "anita-heading", "Mi mejor coincidencia. Mi siguiente capítulo.");
    const resultHeart = el("span", "anita-result-heart", "💙");
    resultHeart.setAttribute("aria-hidden", "true");
    result.append(el("p", "anita-eyebrow", "// EL UNIVERSO ACABA DE HACERSE MÁS BONITO"), resultHeart, resultTitle, el("p", "anita-subtitle", "Que este sea el comienzo de todas las estrellas que nos quedan por descubrir. Te amo, Anita."), button("anita-primary", "Volver a nuestro universo ✦", () => show(1)), button("anita-text-button", "Repetir este momento", startCinema));
    finalPage.append(cinema, question, result);

    function stopAnimations() {
      cancelAnimationFrame(animation);
      window.clearTimeout(timer);
      finalPage.querySelectorAll(".anita-confetti").forEach((particle) => particle.remove());
    }
    function revealQuestion() {
      window.clearTimeout(timer);
      cinema.hidden = true;
      question.hidden = false;
      result.hidden = true;
      pauseMessage.hidden = true;
      questionTitle.tabIndex = -1;
      questionTitle.focus({ preventScroll: true });
    }
    function startCinema() {
      stopAnimations();
      cinema.hidden = false;
      question.hidden = true;
      result.hidden = true;
      if (motion.matches) { revealQuestion(); return; }
      const phrases = ["Entre tantas posibilidades…", "Te sigo eligiendo a ti.", "Y hay algo que quiero preguntarte."];
      let frame = 0;
      cinemaLine.textContent = phrases[frame];
      cinemaLine.tabIndex = -1;
      cinemaLine.focus({ preventScroll: true });
      function next() {
        frame += 1;
        if (frame >= phrases.length) { revealQuestion(); return; }
        cinemaLine.textContent = phrases[frame];
        timer = window.setTimeout(next, 1700);
      }
      timer = window.setTimeout(next, 1700);
    }
    function celebrate() {
      question.hidden = true;
      result.hidden = false;
      resultTitle.tabIndex = -1;
      resultTitle.focus({ preventScroll: true });
      if (motion.matches) return;
      for (let i = 0; i < 28; i += 1) {
        const particle = el("span", "anita-confetti", ["♡", "✦", "💙"][i % 3]);
        particle.setAttribute("aria-hidden", "true");
        particle.style.setProperty("--x", `${Math.random() * 100}%`);
        particle.style.setProperty("--delay", `${Math.random() * 0.7}s`);
        particle.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
        particle.addEventListener("animationend", () => particle.remove(), { once: true });
        finalPage.append(particle);
      }
    }

    function show(index) {
      stopAnimations();
      stageIndex = index;
      pages.forEach((page, i) => { page.hidden = i !== index; });
      navButtons.forEach((entry, i) => {
        if (i === index) entry.setAttribute("aria-current", "step");
        else entry.removeAttribute("aria-current");
      });
      shell.dataset.stage = index;
      main.scrollTop = 0;
      if (index === 1 && !seen.size) selectStar(0);
      if (index === 2 && letterOpened) completeLetter();
      if (index === 3) { startCinema(); return; }
      const heading = pages[index].querySelector("h3");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    function open() {
      if (dialog.open) return;
      returnFocus = document.activeElement;
      dialog.showModal();
      document.body.classList.add("love-open");
      trigger.setAttribute("aria-expanded", "true");
      show(0);
      if (typeof awardAchievement === "function") awardAchievement("anita");
    }
    dialog.addEventListener("close", () => {
      stopAnimations();
      document.body.classList.remove("love-open");
      trigger.setAttribute("aria-expanded", "false");
      const target = returnFocus instanceof HTMLElement && returnFocus.getClientRects().length ? returnFocus : trigger;
      target.focus({ preventScroll: true });
    });
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    // Los atajos del portafolio no abren otros diálogos mientras ella explora.
    dialog.addEventListener("keydown", (event) => event.stopPropagation());
    motion.addEventListener("change", () => {
      if (!dialog.open || !motion.matches) return;
      if (stageIndex === 2 && letterOpened) completeLetter();
      if (stageIndex === 3 && !cinema.hidden) revealQuestion();
    });
    applyLoveSurpriseVisibility(data.visible === true);
  }

  init().catch(() => {
    // Una sorpresa que no carga no interrumpe el portafolio.
  });
})();
