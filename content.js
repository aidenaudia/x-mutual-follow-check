const FOLLOWING_BUTTON_SELECTOR = [
  'button[data-testid$="-unfollow"]',
  'button[aria-label*="Following"]',
  'button[aria-label*="Unfollow"]',
  'button[aria-label*="\u6b63\u5728\u5173\u6ce8"]',
  'button[aria-label*="\u53d6\u6d88\u5173\u6ce8"]'
].join(", ");
const FOLLOWS_YOU_SELECTOR = '[data-testid="userFollowIndicator"]';
const SCAN_INTERVAL_MS = 250;
const OVERLAY_ROOT_ID = "mutual-check-root";
const OVERLAY_CLASS = "mutual-check-overlay";
const BADGE_CLASS = "mutual-check-badge";

let scanScheduled = false;
const overlayMap = new Map();

function scheduleScan() {
  if (scanScheduled) {
    return;
  }

  scanScheduled = true;
  window.requestAnimationFrame(() => {
    scanScheduled = false;
    scanPage();
  });
}

function scanPage() {
  const activeCards = new Map();
  const followButtons = document.querySelectorAll(FOLLOWING_BUTTON_SELECTOR);

  followButtons.forEach((button) => {
    if (!(button instanceof HTMLElement)) {
      return;
    }

    const card = findCardFromButton(button);
    if (!card) {
      return;
    }

    const followsYou = Boolean(card.querySelector(FOLLOWS_YOU_SELECTOR));
    activeCards.set(card, followsYou ? "mutual" : "one-way");
  });

  syncOverlays(activeCards);
}

function findCardFromButton(button) {
  const userCell = button.closest('[data-testid="UserCell"]');
  const cellInnerDiv = button.closest('[data-testid="cellInnerDiv"]');
  const stableParent = userCell || cellInnerDiv;

  if (stableParent instanceof HTMLElement) {
    return stableParent;
  }

  let current = button.parentElement;
  let bestMatch = null;

  while (current && current !== document.body) {
    const buttonCount = current.querySelectorAll(FOLLOWING_BUTTON_SELECTOR).length;
    const profileLinkCount = current.querySelectorAll('a[href^="/"]').length;

    if (buttonCount === 1 && profileLinkCount >= 1) {
      bestMatch = current;
    }

    if (buttonCount > 1) {
      break;
    }

    current = current.parentElement;
  }

  return bestMatch;
}

function syncOverlays(activeCards) {
  const root = ensureOverlayRoot();

  activeCards.forEach((state, card) => {
    const overlay = ensureOverlay(card, root);
    updateOverlay(overlay, card, state);
  });

  overlayMap.forEach((overlay, card) => {
    if (activeCards.has(card) && document.contains(card)) {
      return;
    }

    overlay.remove();
    overlayMap.delete(card);
  });
}

function ensureOverlayRoot() {
  let root = document.getElementById(OVERLAY_ROOT_ID);
  if (root) {
    return root;
  }

  root = document.createElement("div");
  root.id = OVERLAY_ROOT_ID;
  document.body.appendChild(root);
  return root;
}

function ensureOverlay(card, root) {
  let overlay = overlayMap.get(card);
  if (overlay) {
    return overlay;
  }

  overlay = document.createElement("div");
  overlay.className = OVERLAY_CLASS;

  const badge = document.createElement("div");
  badge.className = BADGE_CLASS;
  overlay.appendChild(badge);

  root.appendChild(overlay);
  overlayMap.set(card, overlay);
  return overlay;
}

function updateOverlay(overlay, card, state) {
  if (!(overlay instanceof HTMLElement) || !(card instanceof HTMLElement)) {
    return;
  }

  const rect = card.getBoundingClientRect();
  const visible = rect.width > 0 && rect.height > 0;

  overlay.style.display = visible ? "block" : "none";
  if (!visible) {
    return;
  }

  overlay.dataset.state = state;
  overlay.style.left = `${rect.left}px`;
  overlay.style.top = `${rect.top}px`;
  overlay.style.width = `${rect.width}px`;
  overlay.style.height = `${rect.height}px`;

  const badge = overlay.querySelector(`:scope > .${BADGE_CLASS}`);
  if (badge instanceof HTMLElement) {
    badge.textContent = state === "mutual" ? "MUTUAL" : "ONE-WAY";
  }
}

function observePage() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList" && (mutation.addedNodes.length || mutation.removedNodes.length)) {
        scheduleScan();
        return;
      }

      if (mutation.type === "attributes") {
        scheduleScan();
        return;
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-testid", "aria-label", "class", "style"]
  });
}

function init() {
  if (!window.location.hostname.includes("x.com")) {
    return;
  }

  scanPage();
  observePage();
  document.addEventListener("mouseover", handlePointerActivity, true);
  document.addEventListener("focusin", handlePointerActivity, true);
  window.addEventListener("scroll", scheduleScan, true);
  window.addEventListener("resize", scheduleScan);
  window.addEventListener("load", scheduleScan, { once: true });
  setInterval(scheduleScan, SCAN_INTERVAL_MS);
}

function handlePointerActivity(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (
    target.closest(FOLLOWING_BUTTON_SELECTOR) ||
    target.closest('[data-testid="UserCell"]') ||
    target.closest('[data-testid="cellInnerDiv"]')
  ) {
    scheduleScan();
    window.setTimeout(scheduleScan, 50);
    window.setTimeout(scheduleScan, 150);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
