import { apiClient } from '@/services/api/axiosConfig';
import { DashboardStats, ChartData } from '../types/dashboard.types';

interface DashboardDataResponse {
  stats: DashboardStats;
  chartData: ChartData[];
}

export const DashboardAPI = {
  getDashboardData: (params: { startDate: string; endDate: string }) =>
    apiClient.get<DashboardDataResponse>('/dashboard', { params }),
  updateChartData: (data: ChartData) =>
    apiClient.put<ChartData>(`/dashboard/chart/${data.id}`, data)
};
