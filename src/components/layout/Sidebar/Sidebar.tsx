import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { SidebarItem } from "./SidebarItem";
import { cn, sections } from "../../../utils/utils";

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "min-h-screen bg-sidebar text-sidebar-foreground border-r border-border flex flex-col px-4 py-6 transition-all duration-300",
        isCollapsed ? "w-sidebar-collapsed" : "w-sidebar",
      )}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="self-end mb-8 p-2 hover:bg-sidebar-item-hover rounded-md transition-transform"
      >
        <ChevronLeft
          className={cn("transition-transform", isCollapsed && "rotate-180")}
        />
      </button>

      <nav className="flex flex-col gap-8 flex-1">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2">
            {!isCollapsed && (
              <h4 className="px-2 text-xs text-muted-foreground font-semibold">
                {section.title}
              </h4>
            )}
            {section.items.map((item) => (
              <SidebarItem
                key={item.name}
                item={item}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
};
