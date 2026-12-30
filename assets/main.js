// ✨ SiteWebPerso-Client v1.0.0
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const annee = document.querySelector("[data-annee]");
  if (annee) {
    annee.textContent = String(new Date().getFullYear());
  }
});
