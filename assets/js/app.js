(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const toast = document.getElementById("downloadToast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (theme === "dark") {
      iconSun.classList.add("hidden");
      iconMoon.classList.remove("hidden");
    } else {
      iconSun.classList.remove("hidden");
      iconMoon.classList.add("hidden");
    }
    try {
      localStorage.setItem("bd-theme", theme);
    } catch (_) {}
  }

  // Initialize theme
  const savedTheme = (() => {
    try {
      return localStorage.getItem("bd-theme");
    } catch (_) {
      return null;
    }
  })();

  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  // Download feedback
  document.querySelectorAll(".download-trigger").forEach((link) => {
    link.addEventListener("click", () => {
      const fileName = link.getAttribute("data-filename") || "file.zip";
      showToast(`Mengunduh ${fileName}...`);
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const text = targetEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        showToast("Kode berhasil disalin ke clipboard.");
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch (_) {
        showToast("Gagal menyalin. Silakan salin manual.");
      }
    });
  });

  // Display actual zip sizes if served over HTTP/HTTPS
  function updateZipSize(elId, url) {
    const el = document.getElementById(elId);
    if (!el || !window.location.protocol.startsWith("http")) return;
    fetch(url, { method: "HEAD" })
      .then((res) => {
        const bytes = Number(res.headers.get("content-length"));
        if (bytes > 0) {
          const label = bytes >= 1024 * 1024
            ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
            : `${(bytes / 1024).toFixed(1)} KB`;
          el.innerHTML = `Ukuran: <strong>${label}</strong>`;
        }
      })
      .catch(() => {});
  }

  updateZipSize("customZipSize", "downloads/bootstrap.zip");
  updateZipSize("distSize", "downloads/bootstrap-5.3.3-dist.zip");
})();
