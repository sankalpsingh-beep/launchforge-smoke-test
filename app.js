"use strict";

const healthTitle = document.querySelector("#health-title");
const healthCopy = document.querySelector("#health-copy");
const hostValue = document.querySelector("#host-value");
const copyButton = document.querySelector("#copy-url");
const copyFeedback = document.querySelector("#copy-feedback");

if (healthTitle && healthCopy) {
  healthTitle.textContent = "Page scripts healthy";
  healthCopy.textContent = "The HTML, stylesheet, and sample JavaScript loaded in this browser.";
}

if (hostValue) {
  hostValue.textContent = window.location.host || "Local file preview";
}

copyButton?.addEventListener("click", async () => {
  if (!copyFeedback) return;

  try {
    await navigator.clipboard.writeText(window.location.href);
    copyFeedback.textContent = "Page URL copied";
  } catch {
    copyFeedback.textContent = "Clipboard unavailable in this browser";
  }
});
