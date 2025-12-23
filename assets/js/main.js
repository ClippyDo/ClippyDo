/**
 * Tiny helper so you only need to edit one file when you know your final links.
 * Replace the placeholders below when ready.
 */
const CONFIG = {
  downloadUrl: "#",            // e.g. https://github.com/<org>/<repo>/releases/latest
  issuesUrl: "#",              // e.g. https://github.com/<org>/<tracker-repo>/issues/new/choose
  featureUrl: "#",             // can be same as issuesUrl
  docsUrl: "#",                // optional
  versionText: "Early preview"
};

function applyConfig() {
  const setHref = (id, href) => {
    const el = document.getElementById(id);
    if (el && href) el.href = href;
  };
  setHref("downloadLink", CONFIG.downloadUrl);
  setHref("downloadLink2", CONFIG.downloadUrl);
  setHref("issuesLink", CONFIG.issuesUrl);
  setHref("issuesLink2", CONFIG.issuesUrl);
  setHref("featureLink", CONFIG.featureUrl || CONFIG.issuesUrl);
  setHref("docsLink", CONFIG.docsUrl);

  const ver = document.getElementById("versionText");
  if (ver) ver.textContent = CONFIG.versionText;
}

document.addEventListener("DOMContentLoaded", applyConfig);
