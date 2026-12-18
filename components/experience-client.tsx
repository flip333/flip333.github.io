"use client";

import dynamic from "next/dynamic";

const Experience = dynamic(() => import("@/components/experience"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-ink" />,
});

export default function ExperienceClient() {
  return <Experience />;
}
