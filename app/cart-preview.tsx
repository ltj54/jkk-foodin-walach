"use client";

import { createContext, useContext, useMemo, useRef, useSyncExternalStore, type ReactNode } from "react";
import { pageAnchors } from "./anchors";
import { emptyCart, parseCart, readCart, subscribeToCart, updateCart } from "./cart-storage";
import { RequestForm } from "./request-form";

type Product = Readonly<{ slug: string; name: string; vippsPrice: number }>;
type Quantities = Partial<Record<string, number>>;
type CartLine = Product & Readonly<{ quantity: number }>;
type CartState = Readonly<{ quantities: Quantities; lines: readonly CartLine[]; changeQuantity: (slug: string, change: number) => void }>;

const CartContext = createContext<CartState | null>(null);
const currency = new Intl.NumberFormat("nb-NO");
const orderSubject = "Bestillingsforespørsel – JKK FoodIn";

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Handlekurven må ligge i CartProvider.");
  return cart;
}

export function CartProvider({ children, products }: Readonly<{ children: ReactNode; products: readonly Product[] }>) {
  const snapshot = useSyncExternalStore(subscribeToCart, readCart, emptyCart);
  const value = useMemo<CartState>(() => {
    const quantities = parseCart(snapshot, products);
    const lines = products.map((product) => ({ ...product, quantity: quantities[product.slug] ?? 0 }))
      .filter(({ quantity }) => quantity > 0);

    function changeQuantity(slug: string, change: number) {
      const current = parseCart(readCart(), products);
      const quantity = (current[slug] ?? 0) + change;
      if (quantity > 0) current[slug] = quantity;
      else delete current[slug];
      updateCart(current);
    }

    return { quantities, lines, changeQuantity };
  }, [products, snapshot]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function AddCoffee({ product }: Readonly<{ product: Product }>) {
  const { quantities, changeQuantity } = useCart();
  const quantity = quantities[product.slug] ?? 0;

  return (
    <div className="coffee-order">
      <button className="action" type="button" aria-label={`Legg til én pose ${product.name}`} onClick={() => changeQuantity(product.slug, 1)}>
        Legg til <span aria-hidden="true">+</span>
      </button>
      <span className="coffee-order-count" aria-live="polite">{quantity > 0 && `${quantity} i kurven`}</span>
    </div>
  );
}

export function Cart({ formId, formUrl }: Readonly<{ formId?: string; formUrl?: string }>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { lines, changeQuantity } = useCart();
  const totalBags = lines.reduce((total, { quantity }) => total + quantity, 0);
  const subtotal = lines.reduce((total, { quantity, vippsPrice }) => total + quantity * vippsPrice, 0);
  const shipping = totalBags > 6 ? "Fri frakt" : "Maks 200 kr, bekreftes av JKK";
  const orderSummary = [
    ...lines.map(({ name, quantity, vippsPrice }) => `${quantity} × ${name} (1 kg) – ${currency.format(quantity * vippsPrice)} kr`),
    `Varesum: ${currency.format(subtotal)} kr`,
    `Frakt i Norge: ${shipping}`,
  ].join("\r\n");

  return (
    <div className="cart">
      <button
        className="cart-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls="handlekurv"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="bag-icon" aria-hidden="true" />
        <span>Handlekurv</span>
        <span className="cart-count" aria-label={`${totalBags} poser`}>{totalBags}</span>
      </button>
      <dialog className="cart-drawer" id="handlekurv" ref={dialog} aria-labelledby="cart-title">
        <div className="cart-panel">
          <div className="cart-header">
            <h2 id="cart-title">Handlekurv</h2>
            <button className="cart-close" type="button" aria-label="Lukk handlekurven" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </div>
          {lines.length === 0 ? (
            <div className="cart-empty">
              <span className="bag-icon" aria-hidden="true" />
              <p className="cart-status">Handlekurven er tom</p>
              <a className="action" href={`#${pageAnchors.coffee}`} onClick={() => dialog.current?.close()}>Se kaffeutvalget</a>
            </div>
          ) : (
            <div className="cart-content">
              <ul className="cart-lines">
                {lines.map(({ slug, name, quantity, vippsPrice }) => (
                  <li className="cart-line" key={slug}>
                    <div><strong>{name}</strong><span>1 kg per pose</span></div>
                    <strong>{currency.format(vippsPrice * quantity)} kr</strong>
                    <div className="cart-quantity">
                      <button type="button" aria-label={`Fjern én pose ${name}`} onClick={() => changeQuantity(slug, -1)}>−</button>
                      <span aria-live="polite">{quantity}</span>
                      <button type="button" aria-label={`Legg til én pose ${name}`} onClick={() => changeQuantity(slug, 1)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <dl className="cart-summary">
                <div><dt>Varesum ({totalBags} kg)</dt><dd>{currency.format(subtotal)} kr</dd></div>
                <div><dt>Frakt i Norge</dt><dd aria-live="polite">{shipping}</dd></div>
              </dl>
              <RequestForm className="cart-request" formId={formId} formUrl={formUrl} subject={orderSubject}>
                <h3>Bestillingsforespørsel</h3>
                <p>JKK bekrefter totalprisen og sender en betalingslenke fra Vipps. Du kan betale med Vipps eller kort.</p>
                <input type="hidden" name="Ordre" value={orderSummary} />
                <label>
                  <span>Navn</span>
                  <input name="Navn" autoComplete="name" required />
                </label>
                <label>
                  <span>E-post</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Mobilnummer (valgfritt)</span>
                  <input name="Mobilnummer" type="tel" autoComplete="tel" />
                </label>
                <label>
                  <span>Gateadresse</span>
                  <input name="Gateadresse" autoComplete="shipping address-line1" required />
                </label>
                <label>
                  <span>Postnummer</span>
                  <input
                    name="Postnummer"
                    autoComplete="shipping postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{4}"
                    maxLength={4}
                    required
                  />
                </label>
                <label>
                  <span>Poststed</span>
                  <input name="Poststed" autoComplete="shipping address-level2" required />
                </label>
              </RequestForm>
            </div>
          )}
        </div>
        <button className="cart-backdrop" type="button" tabIndex={-1} aria-label="Lukk handlekurven fra bakgrunnen" onClick={() => dialog.current?.close()} />
      </dialog>
    </div>
  );
}
