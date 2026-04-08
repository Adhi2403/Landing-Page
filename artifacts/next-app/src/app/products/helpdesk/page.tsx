"use client";

import dynamic from "next/dynamic";

const Helpdesk = dynamic(() => import("@solidsuite/pages/products/Helpdesk"), {
  ssr: false,
});

export default function HelpdeskPage() {
  return <Helpdesk />;
}
