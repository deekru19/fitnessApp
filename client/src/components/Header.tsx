import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Footprints, Moon, Sun } from "lucide-react";

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function Header({ onRefresh, isRefreshing = false, theme, onToggleTheme }: HeaderProps) {
  return (
    <header 
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
            <Footprints className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-lg leading-tight" data-testid="text-app-title">StepUp</span>
            <span className="text-xs text-muted-foreground hidden sm:block">Company Step Challenge</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={onToggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
          <Button
            variant="outline"
            size="default"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="gap-2"
            data-testid="button-refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh Now</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
