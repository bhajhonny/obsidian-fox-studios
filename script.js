(function () {
  const cfg = window.STUDIO_CONFIG;
  if (!cfg) return;

  // Only accept a plain hex colour so a bad config value cannot break the CSS.
  if (typeof cfg.accentColor === "string" && /^#[0-9a-fA-F]{3,8}$/.test(cfg.accentColor)) {
    document.documentElement.style.setProperty("--accent", cfg.accentColor);
  }

  // Only allow web-safe link schemes; anything else (e.g. javascript:) is dropped.
  function safeUrl(url) {
    try {
      const parsed = new URL(url, window.location.href);
      return ["http:", "https:", "mailto:"].includes(parsed.protocol) ? parsed.href : "#";
    } catch {
      return "#";
    }
  }

  const studioName = cfg.studioName || "Obsidian Fox Studios";
  document.title = `${studioName} — Official Links`;
  document.getElementById("avatar").textContent = cfg.avatarEmoji || "🦊";
  document.getElementById("studio-name").textContent = studioName;
  document.getElementById("studio-handle").textContent = cfg.handle || "";
  document.getElementById("studio-tagline").textContent = cfg.tagline || "";

  const badge = document.getElementById("verified-badge");
  if (!cfg.verified) badge.style.display = "none";

  const nowPlaying = document.getElementById("now-playing");
  if (cfg.nowPlaying) {
    nowPlaying.textContent = cfg.nowPlaying;
  } else {
    nowPlaying.style.display = "none";
  }

  const iconLabels = { yt: "YT", ig: "IG", tt: "TT", pt: "PT" };
  const socialRow = document.getElementById("social-row");
  (Array.isArray(cfg.socials) ? cfg.socials : []).forEach((s) => {
    if (!s || !s.url) return;
    const name = s.name || "Link";
    const a = document.createElement("a");
    a.className = "social-btn";
    a.href = safeUrl(s.url);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = name;
    a.setAttribute("aria-label", name);
    a.textContent = iconLabels[s.icon] || name.slice(0, 2).toUpperCase();
    socialRow.appendChild(a);
  });

  // Build nodes with textContent instead of innerHTML so config text
  // containing <, > or quotes cannot break markup or inject HTML.
  const featuredEl = document.getElementById("featured-card");
  if (cfg.featured && cfg.featured.title) {
    if (cfg.featured.badge) {
      const badgeEl = document.createElement("span");
      badgeEl.className = "featured-badge";
      badgeEl.textContent = cfg.featured.badge;
      featuredEl.appendChild(badgeEl);
    }
    const heading = document.createElement("h2");
    heading.textContent = cfg.featured.title;
    featuredEl.appendChild(heading);
    if (cfg.featured.description) {
      const desc = document.createElement("p");
      desc.textContent = cfg.featured.description;
      featuredEl.appendChild(desc);
    }
    if (cfg.featured.url) {
      const cta = document.createElement("a");
      cta.className = "featured-cta";
      cta.href = safeUrl(cfg.featured.url);
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.textContent = cfg.featured.cta || "Watch Now";
      featuredEl.appendChild(cta);
    }
  } else {
    featuredEl.style.display = "none";
  }

  const toast = document.getElementById("toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  const linksList = document.getElementById("links-list");
  (Array.isArray(cfg.links) ? cfg.links : []).forEach((item) => {
    if (!item || !item.title || !item.url) return;
    const url = safeUrl(item.url);
    const card = document.createElement("div");
    card.className = "link-card" + (item.highlight ? " highlight" : "");

    const main = document.createElement("a");
    main.className = "link-main";
    main.href = url;
    main.target = "_blank";
    main.rel = "noopener noreferrer";

    const titleRow = document.createElement("span");
    titleRow.className = "link-title-row";
    const title = document.createElement("span");
    title.className = "link-title";
    title.textContent = item.title;
    titleRow.appendChild(title);
    if (item.badge) {
      const linkBadge = document.createElement("span");
      linkBadge.className = "link-badge";
      linkBadge.textContent = item.badge;
      titleRow.appendChild(linkBadge);
    }
    main.appendChild(titleRow);
    if (item.subtitle) {
      const sub = document.createElement("div");
      sub.className = "link-sub";
      sub.textContent = item.subtitle;
      main.appendChild(sub);
    }
    card.appendChild(main);

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.title = "Copy link";
    copyBtn.setAttribute("aria-label", `Copy link: ${item.title}`);
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link copied!");
      } catch {
        showToast(url);
      }
    });
    card.appendChild(copyBtn);

    linksList.appendChild(card);
  });


  // What's new + repo catalog, built with textContent like the rest.
  const newsGrid = document.getElementById("whats-new");
  (Array.isArray(cfg.whatsNew) ? cfg.whatsNew : []).forEach((item) => {
    if (!item || !item.title) return;
    const card = document.createElement("article");
    card.className = "news-card";
    const h = document.createElement("h3");
    h.textContent = item.title;
    card.appendChild(h);
    if (item.text) {
      const p = document.createElement("p");
      p.textContent = item.text;
      card.appendChild(p);
    }
    newsGrid.appendChild(card);
  });

  const repoGrid = document.getElementById("repo-grid");
  (Array.isArray(cfg.repos) ? cfg.repos : []).forEach((repo) => {
    if (!repo || !repo.name) return;
    const card = document.createElement("article");
    card.className = "repo-card";
    if (repo.badge) {
      const b = document.createElement("span");
      b.className = "repo-badge";
      b.textContent = repo.badge;
      card.appendChild(b);
    }
    const h = document.createElement("h3");
    h.textContent = repo.name;
    card.appendChild(h);
    if (repo.generates) {
      const p = document.createElement("p");
      p.textContent = repo.generates;
      card.appendChild(p);
    }
    if (repo.format) {
      const f = document.createElement("p");
      f.className = "repo-format";
      f.textContent = repo.format;
      card.appendChild(f);
    }
    if (repo.url) {
      const a = document.createElement("a");
      a.className = "repo-link";
      a.href = safeUrl(repo.url);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "View repo →";
      card.appendChild(a);
    }
    repoGrid.appendChild(card);
  });

  document.getElementById("share-page-btn").addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: studioName, url });
        return;
      } catch (err) {
        // User dismissed the share sheet: don't fall through to copying.
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Studio page URL copied!");
    } catch {
      showToast(url);
    }
  });
})();
