"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type WishlistContextType = {
  wishlist: string[];
  addToWishlist: (item: string) => void;
  removeFromWishlist: (item: string) => void;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToWishlist = (item: string) => {
    setWishlist((prev) => [...prev, item]);
  };

  const removeFromWishlist = (item: string) => {
    setWishlist((prev) => prev.filter((i) => i !== item));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
