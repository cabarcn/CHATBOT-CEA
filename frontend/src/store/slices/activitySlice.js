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

export const fetchCategories = createAsyncThunk("activities/fetchCategories", async (_, { rejectWithValue }) => {
  try {
    return await activityService.getCategories();
  } catch (error) {
    return rejectWithValue(error.response?.data);
  }
});

const initialState = {
  items: [],
  count: 0,
  categories: [],
  status: "idle",
  error: null,
};

const activitySlice = createSlice({
  name: "activities",
  initialState,
  reducers: {},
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
      })
      .addCase(fetchActivities.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload.results || action.payload;
      });
  },
});

export default activitySlice.reducer;
