import React from "react";

const entry = `${process.env.PUBLIC_URL || ""}/game/index.html`;

export default function WebGLGame() {
  return (
    <main className="min-h-screen bg-[#160f23] text-white">
      <iframe
        title="March3 — три в ряд"
        src={entry}
        allow="fullscreen"
        allowFullScreen
        className="block h-[calc(100dvh-4rem)] min-h-[420px] w-full border-0"
      />
      <div className="p-3 text-center">
        <a href={entry} className="underline underline-offset-4">Открыть игру отдельно</a>
      </div>
    </main>
  );
}
