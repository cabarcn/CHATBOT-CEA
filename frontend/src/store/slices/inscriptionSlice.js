import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import * as inscriptionService from "../../services/inscriptionService";

export const fetchInscriptions = createAsyncThunk(
  "inscriptions/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      return await inscriptionService.getMyInscriptions(params);
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudieron cargar tus inscripciones." });
    }
  }
);

export const createInscription = createAsyncThunk(
  "inscriptions/create",
  async (activityId, { rejectWithValue }) => {
    try {
      return await inscriptionService.createInscription(activityId);
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudo completar la inscripción." });
    }
  }
);

export const cancelInscription = createAsyncThunk(
  "inscriptions/cancel",
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      return await inscriptionService.cancelInscription(id, reason);
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudo cancelar la inscripción." });
    }
  }
);

const initialState = {
  items: [],
  count: 0,
  status: "idle",
  createStatus: "idle",
  error: null,
  lastCreated: null,
};

const inscriptionSlice = createSlice({
  name: "inscriptions",
  initialState,
  reducers: {
    clearLastCreated(state) {
      state.lastCreated = null;
      state.createStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInscriptions.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchInscriptions.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.results || action.payload;
        state.count = action.payload.count ?? state.items.length;
      })
      .addCase(fetchInscriptions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createInscription.pending, (state) => {
        state.createStatus = "loading";
        state.error = null;
      })
      .addCase(createInscription.fulfilled, (state, action) => {
        state.createStatus = "succeeded";
        state.lastCreated = action.payload;
      })
      .addCase(createInscription.rejected, (state, action) => {
        state.createStatus = "failed";
        state.error = action.payload;
      })
      .addCase(cancelInscription.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload };
        }
      });
  },
});

export const { clearLastCreated } = inscriptionSlice.actions;
export default inscriptionSlice.reducer;
