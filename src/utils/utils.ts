import { type ClassValue, clsx } from "clsx";
import { LayoutDashboard, LogOut, Search } from "lucide-react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sections = [
  {
    title: "MAIN",
    items: [
      {
        name: "Home",
        icon: LayoutDashboard,
        path: "/dashboard",
      },
      {
        name: "Logs",
        icon: Search,
        path: "/dashboard/explorer",
      },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      {
        name: "Sign out",
        icon: LogOut,
        path: "/login",
      },
    ],
  },
];