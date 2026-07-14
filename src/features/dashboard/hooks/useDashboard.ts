import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { fetchDashboardData } from '../slices/dashboardSlice';

export const useDashboard = (startDate: string, endDate: string) => {
  const dispatch = useAppDispatch();
  const { stats, chartData, loading, error, lastUpdated } = useAppSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(fetchDashboardData({ startDate, endDate }));
  }, [dispatch, startDate, endDate]);

  return { stats, chartData, loading, error, lastUpdated };
};
