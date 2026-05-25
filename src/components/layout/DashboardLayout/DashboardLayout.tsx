import {Sidebar} from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export const DashboardLayout = () => {
  return (
    <div className="h-screen flex bg-neutral-50">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="h-14 flex items-center px-6 border-b">
          LOG LENSE EXPLORER
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-red-600">
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
};
