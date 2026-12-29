"use client";

import { useEffect, useRef } from "react";
import { useRickRoll } from "@/components/providers/RickRollProvider";

const RICKROLL_VIDEO_ID = "dQw4w9WgXcQ";

const RickRoll: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { activate } = useRickRoll();

  // Take over the page: drop the nav pill, scroll progress, back-to-top and
  // footer as soon as we mount.
  useEffect(() => {
    activate();
  }, [activate]);

  // Browsers only allow autoplay with sound when the origin has enough media
  // engagement (watching YouTube on this browser usually earns it), so the
  // embed asks for sound up front. If the browser refuses, the first
  // interaction anywhere on the page unlocks playback with audio.
  useEffect(() => {
    const send = (func: string) => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*",
      );
    };

    const unlock = () => {
      send("playVideo");
      send("unMute");
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("wheel", unlock);
    };

    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock);
    window.addEventListener("wheel", unlock, { passive: true });

    // No-op when autoplay already succeeded; nudges playback otherwise.
    const nudge = window.setTimeout(() => send("playVideo"), 1500);

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("wheel", unlock);
      window.clearTimeout(nudge);
    };
  }, []);

  const embedSrc = [
    `https://www.youtube.com/embed/${RICKROLL_VIDEO_ID}`,
    "?autoplay=1",
    "&mute=1",
    "&enablejsapi=1",
    "&playsinline=1",
    "&loop=1",
    `&playlist=${RICKROLL_VIDEO_ID}`,
    "&controls=1",
    "&rel=0",
    "&modestbranding=1",
  ].join("");

  return (
    <section data-rickroll className="w-full h-screen bg-black">
      <iframe
        ref={iframeRef}
        src={embedSrc}
        title="Rick Astley - Never Gonna Give You Up"
        className="w-full h-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </section>
  );
};

export default RickRoll;
