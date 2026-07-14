export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
  conversionRate: number;
}

export interface ChartData {
  id: string;
  label: string;
  value: number;
  timestamp: string;
}
