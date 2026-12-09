"use client";

import { useRef, type ReactNode } from "react";
import { pageAnchors } from "./anchors";

export function CartPreview({ children }: Readonly<{ children?: ReactNode }>) {
  const dialog = useRef<HTMLDialogElement>(null);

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
      </button>
      <dialog className="cart-drawer" id="handlekurv" ref={dialog} aria-labelledby="cart-title">
        <div className="cart-header">
          <h2 id="cart-title">Handlekurv</h2>
          <button
            className="cart-close"
            type="button"
            aria-label="Lukk handlekurven"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {children || (
          <div className="cart-empty">
            <span className="bag-icon" aria-hidden="true" />
            <p className="cart-status">Handlekurven er tom</p>
            <p>Handlekurven er kun til visning i denne skissen.</p>
            <a className="action" href={`#${pageAnchors.coffee}`} onClick={() => dialog.current?.close()}>
              Se kaffeutvalget
            </a>
          </div>
        )}
      </dialog>
    </div>
  );
}
