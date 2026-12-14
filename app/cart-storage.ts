const storageKey = "jkk-foodin-cart";
const changeEvent = "jkk-foodin-cart-change";
const pendingOrderKey = "jkk-foodin-pending-cart";
const confirmationParam = "cart-request";
let memoryCart: string | undefined;

export function readCart() {
  if (memoryCart !== undefined) return memoryCart;
  try {
    return localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

export function emptyCart() {
  return "";
}

export function subscribeToCart(onChange: () => void) {
  function storageChanged(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener("storage", storageChanged);
  window.addEventListener("pageshow", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener("pageshow", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

export function parseCart(snapshot: string, products: readonly { slug: string }[]): Record<string, number> {
  if (!snapshot) return {};
  try {
    const saved: unknown = JSON.parse(snapshot);
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(products.flatMap(({ slug }) => {
      const quantity = (saved as Record<string, unknown>)[slug];
      return typeof quantity === "number" && Number.isSafeInteger(quantity) && quantity > 0 ? [[slug, quantity]] : [];
    }));
  } catch {
    return {};
  }
}

export function updateCart(quantities: Record<string, number>) {
  const snapshot = JSON.stringify(quantities);
  try {
    localStorage.setItem(storageKey, snapshot);
    memoryCart = undefined;
  } catch {
    memoryCart = snapshot;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function cartConfirmationUrl(confirmationUrl: string) {
  const url = new URL(confirmationUrl);
  if (url.origin !== window.location.origin) return confirmationUrl;

  try {
    const requestId = crypto.randomUUID();
    sessionStorage.setItem(pendingOrderKey, JSON.stringify([requestId, readCart()]));
    url.searchParams.set(confirmationParam, requestId);
    return url.href;
  } catch {
    return confirmationUrl;
  }
}

export function clearConfirmedCart() {
  const requestId = new URLSearchParams(window.location.search).get(confirmationParam);
  if (!requestId) return;

  try {
    const pending = sessionStorage.getItem(pendingOrderKey);
    if (!pending) return;

    const [pendingId, submittedCart] = JSON.parse(pending);
    if (requestId !== pendingId) return;

    sessionStorage.removeItem(pendingOrderKey);
    if (readCart() === submittedCart) updateCart({});
  } catch {
    // Keep the cart if the browser cannot verify the submission.
  }
}
