"use client";
import { useEffect } from "react";
import { clamp, progress, prefersReducedMotion } from "@/lib/motion";
import { getContent } from "@/data";

// One requestAnimationFrame loop drives every pinned scene, writing CSS variables only,
// so React never re-renders while you scroll.
export default function ScrollScenes({ lang }) {
  useEffect(() => {
    const caps = getContent(lang).ui.mirror.caps;
    // Right-to-left pages run the sideways scenes the other way.
    const DIR = lang === "ar" ? -1 : 1;
    const $ = (id) => document.getElementById(id);
    const RM = prefersReducedMotion();
    const root = document.documentElement;
    const bar = $("bar");
    const mir = $("mirror"), flip = $("flip"), cap = $("cap"), stage = mir.querySelector(".stage");
    const hs = $("work"), track = $("track"), count = $("hsCount"), hsBar = $("hsBar");
    const ce = $("certs"), deck = $("deck"), certs = [...deck.children];
    const ring = $("process"), wheel = ring.querySelector(".wheel svg"), arc = $("arc"), stepN = $("stepN");
    const stepEls = [...$("steps").children], dotEls = [...$("dots").children];
    const panels = [...track.children];
    const START = certs.map((_, i) => [(i % 2 ? 1 : -1) * (4 + i * 3), (i - 2.5) * 2]);

    // The gallery section is as tall as the sideways distance it has to travel.
    const sizeGallery = () => {
      if (RM) return;
      hs.style.height = `${track.scrollWidth - innerWidth + innerHeight * 1.3}px`;
    };

    const fanOK = () => !RM && innerWidth > 760;
    function fan(p) {
      if (!fanOK()) {
        certs.forEach((c) => ["--x", "--y", "--r", "--sc"].forEach((v) => c.style.removeProperty(v)));
        return;
      }
      const n = certs.length, cw = certs[0].offsetWidth, W = deck.clientWidth;
      const sp = Math.min(cw * 1.04, (W - cw - 20) / (n - 1));
      const e = 1 - Math.pow(1 - clamp(p / 0.65), 3);
      certs.forEach((c, i) => {
        const o = i - (n - 1) / 2;
        c.style.setProperty("--x", `${DIR * o * sp * e}px`);
        c.style.setProperty("--y", `${START[i][1] * (1 - e) + Math.abs(o) * Math.abs(o) * 10 * e}px`);
        c.style.setProperty("--r", `${START[i][0] * (1 - e) + o * 4 * e}deg`);
        c.style.setProperty("--sc", (0.86 + 0.14 * e).toFixed(3));
      });
    }

    let lastY = scrollY, vel = 0, sk = 0, lastIdx = -1, raf;
    function frame() {
      const y = scrollY;
      bar.style.setProperty("--p", (y / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
      vel = vel * 0.85 + (y - lastY) * 0.15;
      lastY = y;
      if (!RM) {
        // Mirror: words slide in, the card flips from English to Arabic.
        const p = progress(mir);
        stage.style.setProperty("--a", clamp(p * 3));
        // The page's own language slides in first, the other one follows.
        const first = clamp(p * 2.4) - clamp((p - 0.6) * 2.5), second = clamp((p - 0.15) * 2.4) - clamp((p - 0.7) * 3);
        stage.style.setProperty("--lx", `${-100 + (DIR > 0 ? first : second) * 100}vw`);
        stage.style.setProperty("--rx", `${100 - (DIR > 0 ? second : first) * 100}vw`);
        const f = clamp((p - 0.15) / 0.65), fe = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
        flip.style.setProperty("--ry", `${fe * 180}deg`);
        flip.style.setProperty("--rx2", `${Math.sin(f * Math.PI) * 12}deg`);
        cap.textContent = fe > 0.5 ? caps[1] : caps[0];

        // Gallery: slides sideways and leans with scroll speed.
        const hp = progress(hs), dist = track.scrollWidth - innerWidth;
        track.style.setProperty("--tx", `${-DIR * hp * dist}px`);
        hsBar.style.setProperty("--p", hp.toFixed(4));
        sk += (clamp(DIR * vel * 0.07, -7, 7) - sk) * 0.18;
        track.style.setProperty("--sk", `${sk.toFixed(2)}deg`);
        panels.forEach((pn, i) => {
          const media = pn.querySelector(".pv").firstElementChild;
          media.style.setProperty("--px", `${(hp * (panels.length - 1) - i) * (media.tagName === "IMG" ? -24 : -50) * DIR}px`);
        });
        count.textContent = `${String(Math.round(hp * (panels.length - 1)) + 1).padStart(2, "0")} / ${String(panels.length).padStart(2, "0")}`;

        fan(progress(ce));

        // Process ring.
        const rp = progress(ring), idx = Math.min(3, Math.floor(rp * 4));
        wheel.style.setProperty("--rot", `${-rp * 270}deg`);
        arc.style.strokeDashoffset = 1068 * (1 - rp);
        if (idx !== lastIdx) {
          lastIdx = idx;
          stepN.textContent = idx + 1;
          stepEls.forEach((d, i) => d.classList.toggle("on", i === idx));
          dotEls.forEach((d, i) => d.classList.toggle("on", i <= idx));
        }
      }
      raf = requestAnimationFrame(frame);
    }

    const onResize = () => {
      sizeGallery();
      fan(progress(ce));
    };
    addEventListener("resize", onResize);
    // Re-measure once images have loaded and changed the gallery's width.
    const imgs = [...track.querySelectorAll("img")];
    imgs.forEach((im) => im.addEventListener("load", sizeGallery, { once: true }));
    sizeGallery();
    fan(RM ? 1 : 0);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
    };
  }, [lang]);

  return null;
}
