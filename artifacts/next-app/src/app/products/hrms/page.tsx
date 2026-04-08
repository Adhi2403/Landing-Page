"use client";

import dynamic from "next/dynamic";

const HRMS = dynamic(() => import("@solidsuite/pages/products/HRMS"), {
  ssr: false,
});

export default function HRMSPage() {
  return <HRMS />;
}
