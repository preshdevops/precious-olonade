"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });

export default function StatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="mt-20 flex flex-wrap justify-between gap-2 border-t border-line bg-white px-5 pb-40 pt-4 text-sm md:fixed md:inset-x-0 md:bottom-0 md:z-30 md:mt-0 md:px-9 md:py-4">
      <span className="font-semibold">Precious Olonade</span>
      <span className="flex gap-6 text-soft">
        <span>Osun, NG</span>
        <span className="tabular-nums">{time} WAT</span>
        <span>© 2026</span>
      </span>
    </footer>
  );
}
