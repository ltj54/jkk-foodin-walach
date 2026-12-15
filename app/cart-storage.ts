const storageKey = "jkk-foodin-cart";
const changeEvent = "jkk-foodin-cart-change";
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
