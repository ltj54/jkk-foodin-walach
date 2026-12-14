"use client";

import { useEffect } from "react";
import { clearConfirmedCart } from "./cart-storage";

export function ClearConfirmedCart() {
  useEffect(clearConfirmedCart, []);
  return null;
}
