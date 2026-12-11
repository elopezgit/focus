/* ================================================================
   Configuración única de Focus Fitness (sin perfiles individuales).
   La web tiene dos acciones: dejar la reseña y pagar con alias.
   ================================================================ */
const SITE = {
  reviewUrl: "https://share.google/HAegUnw1rmNI2N9YA",
  reviewHint: "Google Reviews · Focus Fitness",
  thanks: "¡Gracias por entrenar con Focus!",
  aliases: [
    {
      label: "Mercado Pago · pago",
      value: "focus.26.cp",
      kind: "alias",
      brand: "mp",
      tint: "#e7fff8",
      ink: "#04332a"
    }
  ]
};

/* Palabras según el tipo de dato copiado */
const KIND_WORDS = {
  alias: { unit: "alias", action: "Alias copiado" },
  cvu: { unit: "CVU", action: "CVU copiado" }
};
const word = (kind, key) => (KIND_WORDS[kind] || KIND_WORDS.alias)[key];

/* Logotipos de proveedores (SVG inline, sin dependencias externas) */
const LOGOS = {
  mp: `
    <svg viewBox="0 0 48 48" role="img" aria-label="Mercado Pago">
      <circle cx="24" cy="24" r="22" fill="#009EE3"/>
      <path d="M18.2 17.6c.5-2.2 2.4-3.6 4.6-3.6 2.5 0 4.5 1.9 4.7 4.3 2.6.2 4.5 2 4.5 4.3 0 2.5-2.3 4.4-5.6 4.4h-6.2l-1.2 4.6h6.6c.9 0 1.6.6 1.6 1.5 0 .8-.7 1.5-1.6 1.5h-7.7c-1.2 0-2-.8-1.7-1.9l2.6-10.2c-1.3-.8-2-2.4-1.6-4.1l.2-.6Zm4.7-1c-.8 0-1.4.5-1.6 1.2l-.4 1.6 3.4-.9c.1-.9-.6-1.9-1.4-1.9Z" fill="#fff"/>
    </svg>`,
  nequi: `
    <svg viewBox="0 0 48 48" role="img" aria-label="Nequi">
      <defs><linearGradient id="nq" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F26A21"/><stop offset="1" stop-color="#9B2D9E"/>
      </linearGradient></defs>
      <path d="M10 36V12h5.6l16.8 15.4V12H38v24h-5.5L15.7 20.8V36H10Z" fill="url(#nq)"/>
    </svg>`,
  astropay: `
    <svg viewBox="0 0 48 48" role="img" aria-label="Astropay">
      <defs><linearGradient id="ap" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#00C853"/><stop offset="1" stop-color="#00BFA5"/>
      </linearGradient></defs>
      <circle cx="24" cy="24" r="22" fill="url(#ap)"/>
      <text x="24" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="-0.5" fill="#fff">AP</text>
    </svg>`,
  generic: `
    <svg viewBox="0 0 48 48" role="img" aria-label="Transferencia">
      <circle cx="24" cy="24" r="21" fill="#4C6FFF"/>
      <path d="M15 24h18m-6-6 6 6-6 6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
};

const ICONS = {
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>`
};

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function render() {
  const review = $("reviewBtn");
  review.href = SITE.reviewUrl;
  $("reviewHint").textContent = SITE.reviewHint;
  $("thanksText").textContent = SITE.thanks;
  document.title = "Focus Fitness · Reseñas y pagos";

  const list = $("aliases");
  list.replaceChildren();
  SITE.aliases.forEach((alias) => {
    const unit = word(alias.kind, "unit");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "alias";
    btn.style.setProperty("--tint", alias.tint || "#e7fff8");
    btn.style.setProperty("--tint-ink", alias.ink || "#04332a");
    btn.setAttribute("aria-label", `Copiar ${unit} de ${alias.label}`);
    btn.innerHTML = `
      <span class="alias__logo">${LOGOS[alias.brand] || LOGOS.generic}</span>
      <span class="alias__info">
        <span class="alias__label">${escapeHtml(alias.label)}</span>
        <span class="alias__value">${escapeHtml(alias.value).replace(".", ".<wbr>")}</span>
      </span>
      <span class="alias__copy" data-copy>${ICONS.copy}</span>`;
    btn.addEventListener("click", () => copyAlias(alias, btn));
    list.appendChild(btn);
  });
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) { /* se usa el método alternativo */ }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
  textarea.remove();
  return ok;
}

function selectAliasText(button) {
  const node = button.querySelector(".alias__value");
  if (!node || !window.getSelection) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

let toastTimer;
function showToast(message) {
  const toast = $("toast");
  toast.innerHTML = `${ICONS.check}<span>${escapeHtml(message)}</span>`;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyAlias(alias, button) {
  const unit = word(alias.kind, "unit");
  const ok = await copyText(alias.value);
  if (!ok) {
    selectAliasText(button);
    showToast(`Seleccioná y copiá el ${unit}`);
    return;
  }

  try {
    if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
  } catch (_) { /* algunos navegadores bloquean la vibración */ }

  const iconSlot = button.querySelector("[data-copy]");
  iconSlot.innerHTML = ICONS.check;
  button.classList.add("is-copied");
  showCopiedModal(alias.value, alias.kind);
  setTimeout(() => {
    iconSlot.innerHTML = ICONS.copy;
    button.classList.remove("is-copied");
  }, 1800);
}

let copiedTimer;
function showCopiedModal(value, kind) {
  const modal = $("copiedModal");
  $("copiedTitle").textContent = `¡${word(kind, "action")}!`;
  $("copiedValue").textContent = value;
  modal.classList.add("is-visible");
  modal.removeAttribute("aria-hidden");
  const ok = $("copiedOk");
  if (ok) ok.focus({ preventScroll: true });
  clearTimeout(copiedTimer);
  copiedTimer = setTimeout(hideCopiedModal, 2800);
}

function hideCopiedModal() {
  const modal = $("copiedModal");
  clearTimeout(copiedTimer);
  modal.classList.remove("is-visible");
  modal.setAttribute("aria-hidden", "true");
}

function initCopiedModal() {
  const modal = $("copiedModal");
  if (!modal) return;
  const ok = $("copiedOk");
  if (ok) ok.addEventListener("click", hideCopiedModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideCopiedModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-visible")) {
      hideCopiedModal();
    }
  });
}

function initSplash() {
  const splash = $("splash");
  if (!splash) return;

  const skip = $("splashSkip");

  let closed = false;
  let timer;

  const closeSplash = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    splash.classList.add("is-leaving");
    splash.setAttribute("aria-hidden", "true");
    setTimeout(() => splash.classList.add("is-gone"), 750);
  };

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  timer = setTimeout(closeSplash, reduced ? 900 : 2600);

  splash.addEventListener("click", closeSplash);
  if (skip) {
    skip.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSplash();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!closed && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
      closeSplash();
    }
  }, { once: true });
}

render();
initSplash();
initCopiedModal();
