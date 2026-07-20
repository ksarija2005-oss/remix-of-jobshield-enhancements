import { useEffect, useMemo, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: string[];
  onChange: (skills: string[]) => void;
  options: string[];
  quickAdd?: string[];
  placeholder?: string;
};

export function SkillsInput({ value, onChange, options, quickAdd = [], placeholder }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const selectedSet = useMemo(() => new Set(value.map((s) => s.toLowerCase())), [value]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return options
      .filter((o) => o.toLowerCase().includes(q) && !selectedSet.has(o.toLowerCase()))
      .slice(0, 8);
  }, [query, options, selectedSet]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function add(skill: string) {
    const clean = skill.trim();
    if (!clean) return;
    if (selectedSet.has(clean.toLowerCase())) return;
    onChange([...value, clean]);
    setQuery("");
    setHighlight(0);
  }

  function remove(skill: string) {
    onChange(value.filter((s) => s !== skill));
  }

  return (
    <div className="space-y-3">
      <div ref={wrapRef} className="relative">
        <Input
          value={query}
          placeholder={placeholder ?? "Search skills or type a custom one…"}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (open && suggestions.length > 0) add(suggestions[highlight]);
              else if (query.trim()) add(query);
            } else if (e.key === "ArrowDown" && suggestions.length) {
              e.preventDefault(); setHighlight((h) => (h + 1) % suggestions.length);
            } else if (e.key === "ArrowUp" && suggestions.length) {
              e.preventDefault(); setHighlight((h) => (h - 1 + suggestions.length) % suggestions.length);
            } else if (e.key === "Backspace" && !query && value.length) {
              remove(value[value.length - 1]);
            } else if (e.key === "Escape") setOpen(false);
          }}
          autoComplete="off"
        />
        {open && suggestions.length > 0 && (
          <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md">
            <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
              {suggestions.map((s, i) => (
                <li
                  key={s}
                  role="option"
                  aria-selected={i === highlight}
                  onMouseDown={(e) => { e.preventDefault(); add(s); }}
                  onMouseEnter={() => setHighlight(i)}
                  className={cn(
                    "cursor-pointer px-3 py-2 text-sm",
                    i === highlight ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((s) => (
            <Badge key={s} variant="secondary" className="gap-1 pl-2 pr-1 py-1">
              <span>{s}</span>
              <button
                type="button"
                onClick={() => remove(s)}
                className="ml-1 rounded-sm p-0.5 hover:bg-muted-foreground/20"
                aria-label={`Remove ${s}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {quickAdd.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Quick add
          </p>
          <div className="flex flex-wrap gap-2">
            {quickAdd.map((s) => {
              const isSel = selectedSet.has(s.toLowerCase());
              return (
                <Button
                  key={s}
                  type="button"
                  variant={isSel ? "secondary" : "outline"}
                  size="sm"
                  disabled={isSel}
                  onClick={() => add(s)}
                >
                  + {s}
                </Button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
