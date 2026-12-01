"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
// minute-bucket keeps the snapshot stable between ticks; null on the server avoids a hydration mismatch
const snapshot = () => Math.floor(Date.now() / 60_000);

export default function LocalTime() {
  const minute = useSyncExternalStore(subscribe, snapshot, () => null);
  if (minute === null) return null;

  const now = new Date(minute * 60_000);
  const time = now.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23" }).format(now));
  // 10:00–23:00 IST overlaps UK/EU working hours and the US morning
  const online = hour >= 10 && hour < 23;

  return (
    <p className="flex items-center gap-2 text-sm text-muted">
      <span className={`h-2 w-2 rounded-full ${online ? "bg-brand-gradient" : "bg-white/30"}`} />
      It&apos;s {time} in India · {online ? "I'm online now" : "I'll reply first thing in my morning"}
    </p>
  );
}
