(function () {
  const cfg = window.STUDIO_CONFIG;
  if (!cfg) return;

  if (cfg.accentColor) {
    document.documentElement.style.setProperty("--accent", cfg.accentColor);
  }

  document.title = `${cfg.studioName} — Official Links`;
  document.getElementById("avatar").textContent = cfg.avatarEmoji || "🎬";
  document.getElementById("studio-name").textContent = cfg.studioName;
  document.getElementById("studio-handle").textContent = cfg.handle;
  document.getElementById("studio-tagline").textContent = cfg.tagline;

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
  (cfg.socials || []).forEach((s) => {
    const a = document.createElement("a");
    a.className = "social-btn";
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = s.name;
    a.textContent = iconLabels[s.icon] || s.name.slice(0, 2).toUpperCase();
    socialRow.appendChild(a);
  });

  const featuredEl = document.getElementById("featured-card");
  if (cfg.featured) {
    featuredEl.innerHTML = `
      <span class="featured-badge">${cfg.featured.badge}</span>
      <h2>${cfg.featured.title}</h2>
      <p>${cfg.featured.description}</p>
      <a class="featured-cta" href="${cfg.featured.url}" target="_blank" rel="noopener noreferrer">${cfg.featured.cta}</a>
    `;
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
  (cfg.links || []).forEach((item) => {
    const card = document.createElement("div");
    card.className = "link-card" + (item.highlight ? " highlight" : "");

    const badgeHtml = item.badge ? `<span class="link-badge">${item.badge}</span>` : "";
    card.innerHTML = `
      <a class="link-main" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <div class="link-title-row">
          <span class="link-title">${item.title}</span>
          ${badgeHtml}
        </div>
        ${item.subtitle ? `<div class="link-sub">${item.subtitle}</div>` : ""}
      </a>
      <button class="copy-btn" type="button" title="Copy link">Copy</button>
    `;

    card.querySelector(".copy-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(item.url);
        showToast("Link copied!");
      } catch {
        showToast(item.url);
      }
    });

    linksList.appendChild(card);
  });

  document.getElementById("share-page-btn").addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: cfg.studioName, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Studio page URL copied!");
    } catch {
      showToast(url);
    }
  });
})();
