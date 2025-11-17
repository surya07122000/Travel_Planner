import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import tripService from '../services/tripService';

// ---- THUNKS ----
export const fetchUserTrips = createAsyncThunk(
  'trips/fetchUserTrips',
  async ({ userId, page = 0, size = 10 }) => {
    return tripService.userTrips(userId, page, size);
  }
);

export const searchTrips = createAsyncThunk(
  'trips/search',
  async (q) => tripService.searchTrips(q)
);

export const createTrip = createAsyncThunk(
  'trips/createTrip',
  async (tripData) => tripService.createTrip(tripData)
);

export const deleteTrip = createAsyncThunk(
  'trips/deleteTrip',
  async (tripId) => {
    await tripService.deleteTrip(tripId);
    return tripId;
  }
);

// ---- SLICE ----
const slice = createSlice({
  name: 'trips',
  initialState: {
    list: [],
    totalPages: 1,
    totalElements: 0,
    current: null,
    status: 'idle',
    error: null
  },

  reducers: {},

  extraReducers: (b) => {
    // FETCH USER TRIPS
    b.addCase(fetchUserTrips.pending, (s) => {
      s.status = 'loading';
    });

    b.addCase(fetchUserTrips.fulfilled, (s, a) => {
      s.status = 'succeeded';

      const payload = a.payload || {};

      s.list = payload.content || [];
      s.totalPages = payload.totalPages || 1;
      s.totalElements = payload.totalElements || 0;
    });

    b.addCase(fetchUserTrips.rejected, (s, a) => {
      s.status = 'failed';
      s.error = a.error.message;
    });

   // FIX: backend returns ARRAY, so store it directly
b.addCase(searchTrips.fulfilled, (s, a) => {
  s.status = "succeeded";
  s.list = Array.isArray(a.payload)
    ? a.payload
    : (a.payload?.content || []);
});


    // CREATE TRIP
    b.addCase(createTrip.fulfilled, (s, a) => {
      s.list.unshift(a.payload);
    });

    // DELETE TRIP
    b.addCase(deleteTrip.fulfilled, (s, a) => {
      s.list = s.list.filter(
        (t) => (t.tripId || t.id) !== a.payload
      );
    });
  }
});

export default slice.reducer;
