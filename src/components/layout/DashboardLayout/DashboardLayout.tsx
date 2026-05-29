import {Sidebar} from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import { Header } from "../Header/Header";

export const DashboardLayout = () => {
  return (
    <div className="h-screen flex">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
      < Header />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
};
