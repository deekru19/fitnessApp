import { useState } from "react";
import Header from "../Header";

export default function HeaderExample() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log("Refresh triggered");
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleToggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    console.log("Theme toggled to:", theme === "light" ? "dark" : "light");
  };

  return (
    <Header
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      theme={theme}
      onToggleTheme={handleToggleTheme}
    />
  );
}
