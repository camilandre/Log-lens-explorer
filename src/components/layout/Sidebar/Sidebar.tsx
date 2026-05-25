import { NavLink } from "react-router-dom";
import { LayoutDashboard, Search, LogOut } from "lucide-react";

const sections = [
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

export const Sidebar = () => {
  return (
    <aside
      className="
        w-sidebar
        min-h-screen
        bg-sidebar
        text-sidebar-foreground
        border-r
        border-border
        flex
        flex-col
        px-4
        py-6
      "
    >
      <div className="flex items-end justify-end mb-8 px-2">
        <button
          className="
            text-muted-foreground
            transition-colors
            hover:text-sidebar-foreground
          "
        >
          ❮❮
        </button>
      </div>

      <div className="flex flex-col gap-8 flex-1 justify-between">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2">
            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `
                      flex
                      items-center
                      gap-3
                      rounded-sm
                      border
                      px-4
                      py-3
                      transition-all
                      duration-200
                     

                      ${
                        isActive
                          ? `
                            border-sidebar-item-active-border
                            bg-(image:--sidebar-item-active)
                            text-sidebar-foreground
                            shadow-soft
                          `
                          : `
                            border-transparent
                            text-muted-foreground
                            hover:bg-sidebar-item-hover
                            hover:text-sidebar-foreground
                          `
                      }
                    `
                  }
                >
                  <Icon size={20} />

                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}
