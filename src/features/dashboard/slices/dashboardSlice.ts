import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DashboardAPI } from '../services/dashboardAPI';
import { DashboardStats, ChartData } from '../types/dashboard.types';

interface DashboardState {
  stats: DashboardStats | null;
  chartData: ChartData[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: DashboardState = {
  stats: null,
  chartData: [],
  loading: false,
  error: null,
  lastUpdated: null
};

export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (params: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await DashboardAPI.getDashboardData(params);
      return response.data;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch dashboard data';
      return rejectWithValue(message);
    }
  }
);

export const updateChartData = createAsyncThunk(
  'dashboard/updateChart',
  async (newData: ChartData, { dispatch, rejectWithValue }) => {
    const previous = newData;
    dispatch(dashboardSlice.actions.optimisticUpdate(newData));
    try {
      const response = await DashboardAPI.updateChartData(newData);
      return response.data;
    } catch (error) {
      dispatch(dashboardSlice.actions.revertUpdate(previous.id));
      const message = error instanceof Error ? error.message : 'Failed to update chart data';
      return rejectWithValue(message);
    }
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    optimisticUpdate: (state, action: PayloadAction<ChartData>) => {
      const index = state.chartData.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.chartData[index] = action.payload;
      } else {
        state.chartData.push(action.payload);
      }
    },
    revertUpdate: (state, action: PayloadAction<string>) => {
      state.chartData = state.chartData.filter((item) => item.id !== action.payload);
    },
    setRealTimeData: (state, action: PayloadAction<ChartData>) => {
      state.chartData.push(action.payload);
      state.lastUpdated = new Date().toISOString();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats;
        state.chartData = action.payload.chartData;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateChartData.fulfilled, (state) => {
        state.lastUpdated = new Date().toISOString();
      });
  }
});

export const { optimisticUpdate, revertUpdate, setRealTimeData } = dashboardSlice.actions;
export default dashboardSlice.reducer;
