"use client";

import dynamic from "next/dynamic";

const NotFound = dynamic(() => import("@solidsuite/pages/not-found"), { ssr: false });

export default function NotFoundPage() {
  return <NotFound />;
}
