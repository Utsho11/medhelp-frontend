"use client";

import React from "react";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { Toaster } from "sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <Toaster position="top-right" richColors closeButton />
      {children}
    </Provider>
  );
}
