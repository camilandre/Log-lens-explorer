import { useEffect } from 'react';
import { MockLogAdapter } from '../../services/mock/MockLogAdapter';
import { useLogStore } from '../logs/store/useLogStore'

const adapter = new MockLogAdapter();

export const useLogStream = () => {
  const addLog = useLogStore((state) => state.addLog);

  useEffect(() => {
    adapter.startStreaming((log) => {
      addLog(log);
    });

    return () => adapter.stopStreaming();
  }, [addLog]);
};