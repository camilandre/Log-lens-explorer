import { LogViewer } from "../../features/logs/components/LogViewer";
import { useLogStream } from "../../features/logs/hooks/useLogStream";

export const Explorer = () => {
  useLogStream();

  return (
    <main className="flex-1">
      <LogViewer />
    </main>
  );
};
