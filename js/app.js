(() => {
  "use strict";

  const D = window.PORTFOLIO;
  if (!D) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- Static copy ---------- */
  $("#course-title").textContent = D.course.title;
  $("#course-text").innerHTML = D.course.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#focus-list").innerHTML = D.course.focus
    .map((f) => `<li><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></li>`)
    .join("");

  $("#reflection-title").textContent = D.overall.title;
  $("#reflection-text").textContent = D.overall.text;

  $("#about-greeting").textContent = D.about.greeting;
  $("#about-paragraphs").innerHTML = D.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#facts").innerHTML = D.about.facts.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join("");
  $("#quote-text").textContent = `\u201C${D.about.quote}\u201D`;
  $("#quote-note").textContent = D.about.quoteNote;

  /* ---------- Activity grid ---------- */
  const grid = $("#grid");
  const countEl = $("#count");
  let filter = "all";
  let visible = [...D.activities];

  function cardMedia(a) {
    if (a.thumb) return `<div class="card-media"><img src="${esc(a.thumb)}" alt="" loading="lazy" decoding="async"></div>`;
    if (a.pending) {
      return `<div class="card-media"><div class="plate plate--pending"><span class="plate-no">${a.id}</span><span class="plate-label">To be followed</span></div></div>`;
    }
    return `<div class="card-media"><div class="plate"><span class="plate-no">${a.id}</span><span class="plate-label">${esc(a.groupLabel)}</span></div></div>`;
  }

  function renderGrid() {
    visible = filter === "all" ? [...D.activities] : D.activities.filter((a) => a.group === filter);
    grid.innerHTML = visible
      .map(
        (a) => `
      <button class="card" type="button" data-id="${a.id}" aria-label="Open activity ${a.id}: ${esc(a.title)}">
        ${cardMedia(a)}
        <span class="card-body">
          <span class="card-meta"><span>Activity ${a.id}</span><span>${esc(a.groupLabel)}</span></span>
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.excerpt)}</p>
          <span class="card-open" aria-hidden="true">Open activity &rarr;</span>
        </span>
      </button>`
      )
      .join("");
    countEl.textContent = `Showing ${visible.length} of ${D.activities.length}`;
  }

  $("#filters").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    filter = chip.dataset.filter;
    $$(".chip").forEach((c) => c.classList.toggle("is-on", c === chip));
    renderGrid();
  });

  renderGrid();

  /* ---------- Inline Activity Detail & Description/Reflection Tabs ---------- */
  const listWrap = $("#activities-list");
  const detailWrap = $("#activity-detail");
  const actMeta = $("#act-meta");
  const actTitle = $("#act-title");
  const actMedia = $("#act-media");
  const actTabs = $("#act-tabs");
  const tabDesc = $("#tab-desc");
  const tabRef = $("#tab-ref");
  const panelDesc = $("#panel-desc");
  const panelRef = $("#panel-ref");
  let currentId = null;

  function lessonPlanHtml(m) {
    const p = m.plan;
    const rows = (arr) => arr.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td><strong>${esc(c)}</strong></td>` : `<td>${esc(c)}</td>`)).join("")}</tr>`).join("");
    return `
    <div class="lp">
      <div class="lp-actions"><a class="btn btn--maroon btn--small" href="${esc(m.download.href)}" download>${esc(m.download.label)}</a></div>
      <h3 class="lp-title">${esc(p.header)}</h3>
      <p class="lp-sub">${esc(p.sub)}</p>
      <dl class="lp-meta">${p.meta.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>

      <div class="lp-sec">
        <h4>I. Learning objectives</h4>
        <p>${esc(p.objectivesIntro)}</p>
        <div class="table-scroll" style="margin-top:12px"><table><thead><tr><th>Domain</th><th>Specific, measurable learning outcome</th></tr></thead><tbody>${rows(p.objectives)}</tbody></table></div>
      </div>

      <div class="lp-sec">
        <h4>II. Subject matter</h4>
        <dl class="lp-dl">${p.subject.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
      </div>

      <div class="lp-sec">
        <h4>III. Learning procedures (the 4 A's)</h4>
        ${p.procedures
          .map(
            (ph) => `<div class="lp-phase"><h5>${esc(ph.phase)}<small>${esc(ph.time)}</small></h5><ul class="lp-list">${ph.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`
          )
          .join("")}
        <div class="table-scroll" style="margin-top:16px"><table><thead><tr><th>Classification</th><th>Key examples</th><th>Function and care note</th></tr></thead><tbody>${rows(p.taxonomy)}</tbody></table></div>
      </div>

      <div class="lp-sec">
        <h4>IV. Evaluation</h4>
        <p>${esc(p.evaluationIntro)}</p>
        <div class="table-scroll" style="margin-top:12px"><table><thead><tr><th>Item</th><th>Question</th><th>Correct answer</th></tr></thead><tbody>${rows(p.quiz)}</tbody></table></div>
      </div>

      <div class="lp-sec">
        <h4>V. Assignment and extension</h4>
        <ul class="lp-list">${p.assignment.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>

      <div class="lp-sec">
        <h4>VI. References</h4>
        <ul class="lp-list">${p.references.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
    </div>`;
  }

  function mediaHtml(a) {
    const m = a.media;
    switch (m.type) {
      case "lesson-plan":
        return lessonPlanHtml(m);
      case "pdf":
        return `<div class="pdf-wrap">
          <div class="pdf-head">
            <span class="pdf-title">${esc(m.label || "Document (PDF)")}</span>
            <div class="pdf-actions">
              <a class="pdf-link" href="${esc(m.src)}" target="_blank" rel="noopener noreferrer">Open Fullscreen</a>
              <a class="btn btn--line btn--small" href="${esc(m.src)}" download>Download PDF</a>
              ${m.downloadDocx ? `<a class="btn btn--maroon btn--small" href="${esc(m.downloadDocx.href)}" download>${esc(m.downloadDocx.label)}</a>` : ""}
            </div>
          </div>
          <iframe class="pdf-frame" src="${esc(m.src)}#view=FitH" title="${esc(a.title)} PDF preview" loading="lazy"></iframe>
        </div>`;
      case "before-after":
        return `<div class="pair">
          <figure><img src="${esc(m.before.src)}" alt="${esc(m.before.alt)}"><figcaption>${esc(m.before.label)}</figcaption></figure>
          <figure><img src="${esc(m.after.src)}" alt="${esc(m.after.alt)}"><figcaption>${esc(m.after.label)}</figcaption></figure>
        </div>`;
      case "images":
        return m.items.map((i) => `<div class="shot${m.contain ? " shot--contain" : ""}"><img src="${esc(i.src)}" alt="${esc(i.alt)}"></div>`).join("");
      case "google-slides":
        return `<div class="embed">
          <iframe src="${esc(m.embed)}" title="${esc(a.title)} slides" allowfullscreen loading="lazy"></iframe>
          <div class="embed-bar"><span>Google Slides</span>
            <div class="embed-actions">
              <a class="btn btn--maroon btn--small" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Open in Google Slides</a>
              <a class="btn btn--line btn--small" href="${esc(m.download.href)}" download>${esc(m.download.label)}</a>
            </div></div></div>`;
      case "drive-video":
        return `<div class="embed">
          <iframe src="${esc(m.embed)}" title="${esc(a.title)} video" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>
          <div class="embed-bar"><span>Video</span>
            <div class="embed-actions"><a class="btn btn--maroon btn--small" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Open in Google Drive</a></div></div></div>`;
      case "web-app":
        return `<div class="embed">
          <iframe src="${esc(m.url)}" title="${esc(a.title)}" loading="lazy"></iframe>
          <div class="embed-bar"><span>${esc(m.label || "Web Application")}</span>
            <div class="embed-actions"><a class="btn btn--maroon btn--small" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Open Application</a></div></div></div>`;
      case "pending":
        return `<div class="pending-note"><p>To be followed</p></div>`;
      default:
        return "";
    }
  }

  function setInnerTab(panel) {
    const isDesc = panel !== "ref";
    tabDesc.classList.toggle("is-active", isDesc);
    tabRef.classList.toggle("is-active", !isDesc);
    tabDesc.setAttribute("aria-selected", String(isDesc));
    tabRef.setAttribute("aria-selected", String(!isDesc));
    panelDesc.hidden = !isDesc;
    panelRef.hidden = isDesc;
  }

  tabDesc.addEventListener("click", () => setInnerTab("desc"));
  tabRef.addEventListener("click", () => setInnerTab("ref"));

  [tabDesc, tabRef].forEach((btn) => {
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = btn === tabDesc ? "ref" : "desc";
        setInnerTab(next);
        (next === "desc" ? tabDesc : tabRef).focus();
      }
    });
  });

  function openActivity(id, { push = true, scroll = true } = {}) {
    const a = D.activities.find((x) => x.id === id);
    if (!a) return;
    currentId = id;

    actMeta.textContent = `Activity ${a.id} of ${D.activities.length} \u00B7 ${a.groupLabel}`;
    actTitle.textContent = a.title;
    actMedia.innerHTML = mediaHtml(a);

    if (a.pending) {
      actTabs.hidden = true;
      panelDesc.innerHTML = "";
      panelRef.innerHTML = "";
    } else {
      panelDesc.innerHTML = `<p>${esc(a.context)}</p>`;
      panelRef.innerHTML = `<p>${esc(a.reflection)}</p>`;
      actTabs.hidden = false;
      setInnerTab("desc");
    }

    // Music would compete with the campaign video; pause it when that activity opens.
    if (a.media.type === "drive-video") setAudio(false);

    listWrap.hidden = true;
    detailWrap.hidden = false;

    if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
    if (push) history.replaceState(null, "", `#activities/${a.id}`);
  }

  function closeActivity({ push = false, scroll = true } = {}) {
    currentId = null;
    detailWrap.hidden = true;
    listWrap.hidden = false;
    actMedia.innerHTML = "";
    if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
    if (push) history.replaceState(null, "", "#activities");
  }

  function stepActivity(dir) {
    const list = visible.length ? visible : D.activities;
    const idx = list.findIndex((a) => a.id === currentId);
    const base = idx === -1 ? 0 : idx;
    openActivity(list[(base + dir + list.length) % list.length].id, { push: true, scroll: true });
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openActivity(card.dataset.id, { push: true, scroll: true });
  });

  $("#act-back").addEventListener("click", () => closeActivity({ push: true, scroll: true }));
  $("#prev").addEventListener("click", () => stepActivity(-1));
  $("#next").addEventListener("click", () => stepActivity(1));

  /* ---------- About Coverflow Gallery ---------- */
  const cfWrap = $("#coverflow");
  const cfStage = $("#cf-stage");
  const cfDots = $("#cf-dots");
  const cfCounter = $("#cf-counter");
  const cfCaption = $("#cf-caption");
  const cfPrev = $("#cf-prev");
  const cfNext = $("#cf-next");
  const gallery = D.about.gallery || [];
  let cfIndex = 0;

  if (cfStage && gallery.length) {
    cfStage.innerHTML = gallery
      .map(
        (item, idx) => `
      <button class="cf-card" type="button" data-idx="${idx}" aria-label="View photo ${idx + 1}: ${esc(item.caption)}">
        <img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy" decoding="async">
      </button>`
      )
      .join("");

    cfDots.innerHTML = gallery
      .map(
        (item, idx) =>
          `<button class="cf-dot" type="button" role="tab" data-idx="${idx}" aria-label="Photo ${idx + 1}: ${esc(item.caption)}"></button>`
      )
      .join("");

    const cards = $$(".cf-card", cfStage);
    const dots = $$(".cf-dot", cfDots);

    function renderCoverflow(nextIdx) {
      const n = gallery.length;
      cfIndex = ((nextIdx % n) + n) % n;

      cards.forEach((card, i) => {
        let diff = (i - cfIndex + n) % n;
        if (diff > n / 2) diff -= n;
        card.dataset.pos = String(diff);
        card.setAttribute("aria-current", String(diff === 0));
      });

      dots.forEach((dot, i) => {
        const on = i === cfIndex;
        dot.classList.toggle("is-on", on);
        dot.setAttribute("aria-selected", String(on));
      });

      cfCounter.textContent = `${cfIndex + 1} / ${n}`;
      cfCaption.textContent = gallery[cfIndex].caption;
    }

    cfPrev.addEventListener("click", () => renderCoverflow(cfIndex - 1));
    cfNext.addEventListener("click", () => renderCoverflow(cfIndex + 1));

    cfStage.addEventListener("click", (e) => {
      const card = e.target.closest(".cf-card");
      if (!card) return;
      const idx = Number(card.dataset.idx);
      if (idx !== cfIndex) renderCoverflow(idx);
    });

    cfDots.addEventListener("click", (e) => {
      const dot = e.target.closest(".cf-dot");
      if (dot) renderCoverflow(Number(dot.dataset.idx));
    });

    cfWrap.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        renderCoverflow(cfIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        renderCoverflow(cfIndex + 1);
      }
    });

    renderCoverflow(0);
  }

  /* ---------- Music ---------- */
  const audio = $("#bg-audio");
  const headBtn = $("#audio-toggle");
  const headLabel = $("#audio-label");
  const heroBtn = $("#hero-audio");
  const heroLabel = $("#hero-audio-label");

  function paint(on) {
    headBtn.setAttribute("aria-pressed", String(on));
    heroBtn.setAttribute("aria-pressed", String(on));
    headLabel.textContent = on ? "Pause Maroon" : "Play Maroon";
    heroLabel.textContent = on ? "Pause Maroon" : "Play Maroon";
  }

  async function setAudio(on) {
    if (!audio) return;
    if (on) {
      try {
        audio.volume = 0.5;
        await audio.play();
        paint(true);
      } catch (_) {
        paint(false);
      }
    } else {
      audio.pause();
      paint(false);
    }
  }

  const toggle = () => setAudio(audio.paused);
  headBtn.addEventListener("click", toggle);
  heroBtn.addEventListener("click", toggle);
  audio.addEventListener("pause", () => paint(false));
  audio.addEventListener("play", () => paint(true));

  /* ---------- Tab routing (strict per-tab views) ---------- */
  const tabLinks = $$("[data-tab]");
  const views = $$(".view");
  const validTabs = new Set(views.map((v) => v.id));

  function parseRoute(raw) {
    const clean = String(raw || "").replace(/^#/, "").trim();
    if (clean.startsWith("activities/")) {
      const actId = clean.slice("activities/".length);
      if (D.activities.some((a) => a.id === actId)) return { tab: "activities", actId };
    }
    return { tab: validTabs.has(clean) ? clean : "home", actId: null };
  }

  function activateTab(raw, { push = false, scroll = true } = {}) {
    const { tab: target, actId } = parseRoute(raw);

    if (!actId) closeActivity({ push: false, scroll: false });

    views.forEach((v) => {
      const show = v.id === target;
      v.hidden = !show;
      v.classList.remove("is-entering");
      if (show && target !== "home") {
        void v.offsetWidth;
        v.classList.add("is-entering");
      }
    });

    tabLinks.forEach((l) => {
      const active = l.dataset.tab === target;
      l.classList.toggle("is-active", active);
      if (active) l.setAttribute("aria-current", "page");
      else l.removeAttribute("aria-current");
    });

    if (actId) {
      openActivity(actId, { push: false, scroll });
    } else if (scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    if (push) history.replaceState(null, "", actId ? `#activities/${actId}` : `#${target}`);
  }

  tabLinks.forEach((l) => {
    l.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(l.dataset.tab, { push: true, scroll: true });
    });
  });

  const brand = $(".brand");
  if (brand) {
    brand.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab("home", { push: true, scroll: true });
    });
  }

  $$('a[href^="#"]').forEach((a) => {
    if (a.matches("[data-tab]") || a.classList.contains("brand")) return;
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (href === "#main") return;
      const dest = href.slice(1);
      if (validTabs.has(dest)) {
        e.preventDefault();
        activateTab(dest, { push: true, scroll: true });
      }
    });
  });

  window.addEventListener("hashchange", () => {
    activateTab(location.hash, { push: false, scroll: true });
  });

  activateTab(location.hash, { push: false, scroll: false });
})();
