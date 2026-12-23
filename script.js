(() => {
  const cfg = window.ORVEX_CONFIG || {};
  const download = document.getElementById("downloadButton");
  const version = cfg.version || "Coming soon";
  document.getElementById("versionText").textContent = version;
  document.getElementById("updateVersion").textContent = version;
  document.getElementById("updateDate").textContent = cfg.releaseDate || "—";
  document.getElementById("updateTitle").textContent = cfg.updateTitle || "Release information";
  document.getElementById("updateNotes").textContent = cfg.updateNotes || "";
  document.getElementById("year").textContent = new Date().getFullYear();

  if (cfg.apkUrl && /^https:\/\/.+/i.test(cfg.apkUrl)) {
    download.href = cfg.apkUrl;
    download.target = "_blank";
    download.rel = "noopener";
    download.removeAttribute("aria-disabled");
  } else {
    download.addEventListener("click", event => {
      event.preventDefault();
      alert("The ORVEX APK download link has not been added yet.");
    });
  }

  if (cfg.contactEmail) {
    const link = document.getElementById("contactLink");
    link.href = "mailto:" + cfg.contactEmail;
  }
})();
