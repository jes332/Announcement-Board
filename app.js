// ============================================================
//  ANNOUNCEMENT POSTER — app.js
//  Handles: posting, validation, char counter, timestamps
// ============================================================

// ── DOM References ──
const input = document.getElementById("messageInput");
const outputBox = document.getElementById("outputBox");
const charCounter = document.getElementById("charCounter");
const postBtn = document.getElementById("postBtn");

const MAX_LENGTH = 200;

// ── Character Counter ──
// Updates the counter and warns when approaching the limit
input.addEventListener("input", () => {
  const len = input.value.length;
  charCounter.textContent = `${len} / ${MAX_LENGTH}`;

  // Warn when 90% of the limit is reached
  if (len >= MAX_LENGTH * 0.9) {
    charCounter.classList.add("warn");
  } else {
    charCounter.classList.remove("warn");
  }
});

// ── Allow posting with Enter key ──
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") postAnnouncement();
});

// ── Main: Post Announcement ──
function postAnnouncement() {
  const message = input.value.trim();

  // Guard: empty input
  if (!message) {
    showError("Please enter a message before posting.");
    shakeInput();
    return;
  }

  // Display the announcement
  showMessage(message);

  // Reset input field and counter
  input.value = "";
  charCounter.textContent = "0 / 200";
  charCounter.classList.remove("warn");

  // Brief button feedback
  flashButton();
}

// ── Display a posted message ──
function showMessage(text) {
  // Clear error state if any
  outputBox.classList.remove("error");
  outputBox.classList.add("has-message");

  // Build the message element with a timestamp
  outputBox.innerHTML = `
    <p class="output-message">${escapeHTML(text)}</p>
    <time class="output-timestamp">${getTimestamp()}</time>
  `;
}

// ── Display an error message ──
function showError(text) {
  outputBox.classList.remove("has-message");
  outputBox.classList.add("error");

  outputBox.innerHTML = `
    <p class="error-message">⚠ ${text}</p>
  `;

  // Auto-clear error after 3 seconds
  setTimeout(() => {
    if (outputBox.classList.contains("error")) {
      outputBox.classList.remove("error");
      outputBox.innerHTML =
        '<p class="placeholder-text">Your announcement will appear here…</p>';
    }
  }, 3000);
}

// ── Shake animation for empty input ──
function shakeInput() {
  input.style.animation = "none";

  // Inline keyframe shake via transform
  let start = null;
  const DURATION = 380;
  const SHAKES = [0, -6, 6, -5, 5, -3, 3, 0];

  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / DURATION, 1);
    const idx = Math.floor(progress * (SHAKES.length - 1));
    input.style.transform = `translateX(${SHAKES[idx]}px)`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      input.style.transform = "";
    }
  }

  requestAnimationFrame(step);
  input.focus();
}

// ── Brief button pulse feedback on success ──
function flashButton() {
  postBtn.textContent = "✓ Posted!";
  postBtn.style.background = "#4ade80";
  postBtn.style.color = "#0e0e12";
  postBtn.disabled = true;

  setTimeout(() => {
    // Restore original button content
    postBtn.innerHTML =
      '<span class="btn-text">Post Announcement</span><span class="btn-icon" aria-hidden="true">↗</span>';
    postBtn.style.background = "";
    postBtn.style.color = "";
    postBtn.disabled = false;
  }, 1400);
}

// ── Utility: Escape HTML to prevent XSS ──
function escapeHTML(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── Utility: Format current time as readable timestamp ──
function getTimestamp() {
  const now = new Date();
  return (
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }) +
    " · " +
    now.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  );
}
