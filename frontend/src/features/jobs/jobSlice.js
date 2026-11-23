import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../../services/api";

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get("/jobs");
    return data.jobs;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Could not load jobs");
  }
});

export const fetchJobById = createAsyncThunk("jobs/fetchJobById", async (id, { rejectWithValue }) => {
  try {
    const { data } = await API.get(`/jobs/${id}`);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Could not load this job");
  }
});

export const createJob = createAsyncThunk("jobs/createJob", async (job, { rejectWithValue }) => {
  try {
    const { data } = await API.post("/jobs", job);
    return data.job;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Could not post job");
  }
});

export const deleteJob = createAsyncThunk("jobs/deleteJob", async (id, { rejectWithValue }) => {
  try {
    await API.delete(`/jobs/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Could not delete job");
  }
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: { items: [], current: null, loading: false, error: null, saving: false },
  reducers: { clearJobError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchJobs.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchJobs.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchJobById.pending, (state) => { state.loading = true; state.current = null; state.error = null; })
      .addCase(fetchJobById.fulfilled, (state, action) => { state.loading = false; state.current = action.payload; })
      .addCase(fetchJobById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createJob.pending, (state) => { state.saving = true; state.error = null; })
      .addCase(createJob.fulfilled, (state, action) => { state.saving = false; state.items.unshift(action.payload); })
      .addCase(createJob.rejected, (state, action) => { state.saving = false; state.error = action.payload; })
      .addCase(deleteJob.fulfilled, (state, action) => { state.items = state.items.filter((job) => job._id !== action.payload); })
      .addCase(deleteJob.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearJobError } = jobsSlice.actions;
export default jobsSlice.reducer;
