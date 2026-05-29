import { NavLink } from "react-router-dom";
import { cn } from "../../../utils/utils";

export const SidebarItem = ({
  item,
  isCollapsed,
}: {
  item: any;
  isCollapsed: boolean;
}) => {
  return (
    <NavLink
      to={item.path}
      end
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-sm border px-4 py-3 transition-all duration-200",
          isCollapsed ? "justify-center" : "justify-start",
          isActive
            ? "border-sidebar-item-active-border bg-sidebar-active text-sidebar-foreground shadow-soft"
            : "border-transparent text-muted-foreground hover:bg-sidebar-item-hover hover:text-sidebar-foreground",
        )
      }
    >
      <item.icon size={20} />
      <span
        className={cn(
          "text-sm font-medium transition-opacity",
          isCollapsed && "opacity-0 hidden",
        )}
      >
        {item.name}
      </span>
    </NavLink>
  );
};
