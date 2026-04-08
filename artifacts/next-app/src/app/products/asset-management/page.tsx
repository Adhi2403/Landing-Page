"use client";

import dynamic from "next/dynamic";

const AssetManagement = dynamic(
  () => import("@solidsuite/pages/products/AssetManagement"),
  { ssr: false },
);

export default function AssetManagementPage() {
  return <AssetManagement />;
}
