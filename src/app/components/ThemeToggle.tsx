import { useTheme } from "next-themes";
import { useMounted } from "./useMounted";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return <div className="size-11 shrink-0 rounded-full bg-card animate-pulse" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2 size-11 shrink-0 flex items-center justify-center rounded-full bg-card border border-primary/20 hover:border-primary/50 hover:bg-primary/10 motion-safe:transition-[opacity,transform] focus:outline-none focus:ring-2 focus:ring-primary overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className={`absolute motion-safe:transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
        <Moon className="w-5 h-5 text-primary" />
      </div>
      <div className={`absolute motion-safe:transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${!isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}>
        <Sun className="w-5 h-5 text-[#ffa500]" />
      </div>
    </button>
  );
}
