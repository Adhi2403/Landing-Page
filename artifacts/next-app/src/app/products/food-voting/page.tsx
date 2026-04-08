"use client";

import dynamic from "next/dynamic";

const FoodVoting = dynamic(() => import("@solidsuite/pages/products/FoodVoting"), {
  ssr: false,
});

export default function FoodVotingPage() {
  return <FoodVoting />;
}
