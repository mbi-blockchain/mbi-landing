"use client";

import { useEffect } from "react";

// mount() is idempotent per element and the browser loads the module once per document (its first
// import also mounts the whole page), so this can run on every page that renders the loader
const MOUNT = 'import { mount } from "/assets/moments/moments.js";document.querySelectorAll("[data-moment]").forEach((el) => mount(el));';

/**
 * Starts the skill's moments (public/assets/moments) once React has hydrated: the moments split words,
 * add layers and move pictures inside server-rendered sections, which must not happen before hydration
 * has matched the server HTML. It runs on every page that renders it, so a page reached by client
 * navigation mounts its own moments too (the loader's own first pass only sees the page it loaded on).
 */
export function MomentsLoader() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.textContent = MOUNT;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}
