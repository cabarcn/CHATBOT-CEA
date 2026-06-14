import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import * as activityService from "../../services/activityService";

export const fetchActivities = createAsyncThunk(
  "activities/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      return await activityService.getActivities(params);
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudieron cargar las actividades." });
    }
  }
);

export const fetchActivity = createAsyncThunk("activities/fetchOne", async (id, { rejectWithValue }) => {
  try {
    return await activityService.getActivity(id);
  } catch (error) {
    return rejectWithValue(error.response?.data || { detail: "No se pudo cargar la actividad." });
  }
});

const initialState = {
  items: [],
  count: 0,
  next: null,
  previous: null,
  current: null,
  status: "idle",
  currentStatus: "idle",
  error: null,
};

const activitySlice = createSlice({
  name: "activities",
  initialState,
  reducers: {
    clearCurrentActivity(state) {
      state.current = null;
      state.currentStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivities.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchActivities.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.results;
        state.count = action.payload.count;
        state.next = action.payload.next;
        state.previous = action.payload.previous;
      })
      .addCase(fetchActivities.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchActivity.pending, (state) => {
        state.currentStatus = "loading";
        state.error = null;
      })
      .addCase(fetchActivity.fulfilled, (state, action) => {
        state.currentStatus = "succeeded";
        state.current = action.payload;
      })
      .addCase(fetchActivity.rejected, (state, action) => {
        state.currentStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearCurrentActivity } = activitySlice.actions;
export default activitySlice.reducer;
