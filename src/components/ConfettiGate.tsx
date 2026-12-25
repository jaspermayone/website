"use client";

import { hasConfettiParam } from "@/lib/confetti";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// The confetti code loads only for a visit that asks for it (/?wit=true and
// the like). Every other visit to the home page downloads none of it.
const ConfettiWrapper = dynamic(() => import("@/components/ConfettiWrapper"), {
  ssr: false,
});

const subscribe = () => () => {};
const wantsConfetti = () => hasConfettiParam(window.location.search);
const never = () => false;

export default function ConfettiGate() {
  const show = useSyncExternalStore(subscribe, wantsConfetti, never);
  return show ? <ConfettiWrapper /> : null;
}
