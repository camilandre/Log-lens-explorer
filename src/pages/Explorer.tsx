import { LogViewer } from '../features/logs/components/LogViewer';
import { useLogStream } from '../features/logs/hooks/useLogStream';

export const Explorer = () => {

  useLogStream();

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
      <header className="h-16 border-b border-slate-800 flex items-center px-6 justify-between">
        <h1 className="font-bold text-lg tracking-tight">Log-lens Explorer</h1>
        <div className="text-xs text-slate-500 font-mono">LIVE STREAMING...</div>
      </header>


      <main className="flex-1 p-6 overflow-hidden">
        <LogViewer />
      </main>
    </div>
  );
};