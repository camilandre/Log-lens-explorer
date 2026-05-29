import { Logs, ChevronDownIcon } from "lucide-react";

export const Header = () => {
  return (
    <header className="app-header glass">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
          <Logs className="w-4 h-4 text-white" />
        </div>
        <h1 className="text-lg font-medium header-text-main">Log Lens</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 pl-4 border-l border-(--border)">
          <div className="text-right hidden sm:block">
            <p className="text-s font-medium header-text-main">Camila</p>
            <p className="text-sm header-text-subtle">csanchez@gmail.com</p>
          </div>
          <ChevronDownIcon className="w-4 h-4 header-text-subtle cursor-pointer" />
        </div>
      </div>
    </header>
  );
};