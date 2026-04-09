"use client";

import { useThemeStore } from "@/features/ui/store/themeStore";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const { theme, toggleTheme } = useThemeStore();
  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <header className="grid grid-cols-5 w-fill items-center justify-between p-4 bg-zinc-800 shadow-md sticky top-0 z-10">
      <h1 className="col-span-1 text-2xl font-bold text-zinc-100">TaskFlow</h1>
      <div className="col-span-3 flex items-center gap-8">
        {/* <Link className="text-xl  font-bold text-zinc-100 " href={"/"}>
          Задачи
        </Link>
        <Link className="text-xl  font-bold text-zinc-100 " href={"#"}>
          Ссылка2
        </Link>
        <Link className="text-xl  font-bold text-zinc-100 " href={"#"}>
          Ссылка3
        </Link>
        <Link className="text-xl  font-bold text-zinc-100 " href={"#"}>
          Ссылка4
        </Link> */}
      </div>

      <div className="flex justify-end items-center gap-3">
        <button
          onClick={toggleTheme}
          className="text-zinc-100 bg-zinc-700 hover:bg-zinc-600 px-3 py-2 rounded-md transition w-10 h-10 flex items-center justify-center"
        >
          {mounted ? (theme === "dark" ? "🌙" : "☀️") : "\u00A0"}
        </button>
      </div>
    </header>
  );
}
