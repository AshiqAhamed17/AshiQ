"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { setSkin } from "@/components/skin-picker";
import { EVENTS, copyText, emit, on } from "@/lib/site-events";
import { SKINS, isSkin, shareLinkPath } from "@/lib/skins";
import { siteConfig } from "@/site.config";

interface Command {
  label: string;
  group: string;
  run: () => void;
}

/** ⌘K / Ctrl+K or "/" opens it. Jump to sections, switch skins, copy email, open links. */
export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<Element | null>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => {
      if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      else router.push(`/#${id}`);
    };
    const external = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    const { contact, socials, projects } = siteConfig;

    return [
      { label: "projects", group: "jump", run: go("projects") },
      ...projects.map((p) => ({ label: p.title.toLowerCase(), group: "project", run: go(`project-${p.slug}`) })),
      ...projects.map((p) => ({ label: `${p.title.toLowerCase()} deep dive`, group: "page", run: () => router.push(`/work/${p.slug}`) })),
      { label: "findings", group: "jump", run: go("findings") },
      { label: "experience", group: "jump", run: go("experience") },
      { label: "contact", group: "jump", run: go("contact") },
      { label: "writeups", group: "page", run: () => router.push("/writeups") },
      { label: "writing", group: "page", run: () => router.push("/writing") },
      { label: "problem solving", group: "page", run: () => router.push("/problems") },
      { label: "advent of code", group: "page", run: () => router.push("/aoc") },
      { label: "log", group: "page", run: () => router.push("/log") },
      { label: "rss feed", group: "open", run: external("/feed.xml") },
      ...SKINS.map((s) => ({ label: `theme ${s.label}`, group: "skin", run: () => setSkin(s.id) })),
      {
        label: "copy link in this theme",
        group: "share",
        run: () => {
          const current = document.documentElement.dataset.skin;
          copyText(`${window.location.origin}${shareLinkPath(isSkin(current) ? current : "dark")}`);
        },
      },
      {
        label: "prove latest day",
        group: "merkle",
        run: () => {
          if (pathname !== "/") router.push("/#top");
          setTimeout(() => emit(EVENTS.merklePin, -1), pathname === "/" ? 0 : 400);
        },
      },
      { label: "copy email", group: "action", run: () => copyText(contact.email) },
      { label: "resume", group: "open", run: external(contact.resumeUrl) },
      ...socials.map((s) => ({ label: s.label, group: "open", run: external(s.url) })),
    ];
  }, [pathname, router]);

  const shown = useMemo(() => {
    const q = query.toLowerCase().trim();
    return commands.filter((c) => c.label.includes(q) || c.group.includes(q));
  }, [commands, query]);

  const show = () => {
    returnFocus.current = document.activeElement;
    setQuery("");
    setCursor(0);
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    (returnFocus.current as HTMLElement | null)?.focus?.();
  };
  const run = (c: Command | undefined) => {
    if (!c) return;
    hide();
    c.run();
  };

  useEffect(() => on(EVENTS.palette, show), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            returnFocus.current = document.activeElement;
            setQuery("");
            setCursor(0);
          }
          return !o;
        });
        return;
      }
      const typing = /^(input|textarea|select)$/i.test((e.target as HTMLElement)?.tagName ?? "");
      if (!open && e.key === "/" && !typing) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-start justify-center bg-background/70 px-4 pt-[14vh] backdrop-blur-[3px]"
      onMouseDown={(e) => e.target === e.currentTarget && hide()}
    >
      <div role="dialog" aria-modal="true" aria-label="Command palette" className="w-[min(560px,100%)] border border-line bg-panel shadow-[0_20px_60px_rgba(0,0,0,.35)]">
        <input
          ref={inputRef}
          id="command-palette-input"
          type="text"
          autoComplete="off"
          placeholder="type a command… (projects, theme redbull, email)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") hide();
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setCursor((c) => Math.min(shown.length - 1, c + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setCursor((c) => Math.max(0, c - 1));
            }
            if (e.key === "Enter") run(shown[cursor]);
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-list"
          aria-activedescendant={shown[cursor] ? `cmd-${cursor}` : undefined}
          className="w-full border-b border-line bg-transparent px-4 py-3.5 text-sm text-foreground outline-none placeholder:text-dim"
        />
        <ul id="command-palette-list" role="listbox" className="max-h-80 overflow-auto p-1.5">
          {shown.length === 0 && <li className="px-2.5 py-2 text-dim">no match</li>}
          {shown.map((c, i) => (
            <li
              key={`${c.group}-${c.label}`}
              id={`cmd-${i}`}
              role="option"
              aria-selected={i === cursor}
              onMouseEnter={() => setCursor(i)}
              onClick={() => run(c)}
              className="flex cursor-pointer justify-between px-2.5 py-2 text-soft aria-selected:bg-inv aria-selected:text-inv-foreground"
            >
              {c.label}
              <span className="opacity-60">{c.group}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
