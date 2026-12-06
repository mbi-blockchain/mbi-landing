"use client";

import { useEffect } from "react";

/**
 * Starts the skill's moment loader (public/assets/moments) once React has hydrated: the moments
 * split words and add layers inside server-rendered sections, which must not happen before
 * hydration has matched the server HTML. The loader mounts every [data-moment] on the page.
 */
export function MomentsLoader() {
  useEffect(() => {
    if (document.querySelector("script[data-moments-loader]")) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/assets/moments/moments.js";
    script.dataset.momentsLoader = "";
    document.body.appendChild(script);
  }, []);
  return null;
}
