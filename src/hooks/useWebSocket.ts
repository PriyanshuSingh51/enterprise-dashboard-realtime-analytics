import { useEffect, useRef, useCallback } from 'react';
import { useAppDispatch } from '@app/hooks';
import { setRealTimeData } from '@features/dashboard/slices/dashboardSlice';
import WebSocketService from '@services/websocket/WebSocketService';
import { ChartData } from '@features/dashboard/types/dashboard.types';

export const useWebSocket = (url: string) => {
  const dispatch = useAppDispatch();
  const wsService = useRef<WebSocketService | null>(null);

  const handleMessage = useCallback(
    (data: unknown) => {
      dispatch(setRealTimeData(data as ChartData));
    },
    [dispatch]
  );

  useEffect(() => {
    wsService.current = new WebSocketService(url, handleMessage);
    wsService.current.connect();

    return () => {
      wsService.current?.disconnect();
    };
  }, [url, handleMessage]);

  const send = useCallback((data: unknown) => {
    wsService.current?.send(data);
  }, []);

  return { send };
};
