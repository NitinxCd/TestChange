"use client";

import { useEffect, useState } from "react";
import NFTCard from "@/components/NFTCard";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(stored);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          No NFTs in wishlist.{" "}
          <Link href="/market" className="text-teal underline">
            Browse Market
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {wishlist.map((nft) => (
            <NFTCard key={nft._id} nft={nft} />
          ))}
        </div>
      )}
    </div>
  );
}
