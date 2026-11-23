import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Box, Button, Container, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import { createJob, fetchJobById } from "../features/jobs/jobSlice";
import API from "../services/api";

const emptyForm = { title: "", company: "", description: "", location: "", salary: "", skills: "", jobType: "Full-time" };

export default function PostJob() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const editId = params.get("edit");
  const { saving, error } = useSelector((state) => state.jobs);
  const [form, setForm] = useState(emptyForm);
  const [pageError, setPageError] = useState("");
  const formValues = form;
  const loadingJob = Boolean(editId && form._id !== editId && !pageError);

  useEffect(() => {
    if (!editId) return;
    let active = true;
    API.get(`/jobs/${editId}`).then(({ data }) => {
      if (active) setForm({ ...data, salary: data.salary ?? "", skills: (data.skills || []).join(", ") });
    }).catch((err) => { if (active) setPageError(err.response?.data?.message || "Could not load this job"); });
    return () => { active = false; };
  }, [editId]);

  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault(); setPageError("");
    const payload = { ...formValues, salary: formValues.salary === "" ? undefined : Number(formValues.salary), skills: formValues.skills.split(",").map((skill) => skill.trim()).filter(Boolean) };
    try {
      let job;
      if (editId) {
        const { data } = await API.put(`/jobs/${editId}`, payload); job = data.job;
      } else job = await dispatch(createJob(payload)).unwrap();
      dispatch(fetchJobById(job._id));
      navigate(`/jobs/${job._id}`);
    } catch (err) { setPageError(typeof err === "string" ? err : err.response?.data?.message || "Could not save this job"); }
  };

  return <Container maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
    <Typography color="primary" fontWeight={700} variant="overline">Reach the right people</Typography>
    <Typography variant="h3" fontWeight={800} color="#142b45" sx={{ letterSpacing: "-1px" }}>{editId ? "Edit your job" : "Post a job"}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>Add clear details so candidates can understand the opportunity.</Typography>
    <Paper component="form" onSubmit={handleSubmit} variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 4 }}>
      {(pageError || error) && <Alert severity="error" sx={{ mb: 2 }}>{pageError || error}</Alert>}
      {loadingJob ? <Typography>Loading job…</Typography> : <Stack spacing={2}>
        <TextField label="Job title" name="title" value={formValues.title} onChange={handleChange} required fullWidth />
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}><TextField label="Company" name="company" value={formValues.company} onChange={handleChange} required fullWidth /><TextField label="Location" name="location" value={formValues.location} onChange={handleChange} required fullWidth /></Stack>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}><TextField select label="Job type" name="jobType" value={formValues.jobType} onChange={handleChange} fullWidth required>{["Full-time", "Part-time", "Internship", "Contract"].map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}</TextField><TextField label="Salary (optional)" name="salary" type="number" value={formValues.salary} onChange={handleChange} inputProps={{ min: 0 }} fullWidth /></Stack>
        <TextField label="Skills" name="skills" value={formValues.skills} onChange={handleChange} helperText="Separate skills with commas" required fullWidth />
        <TextField label="Job description" name="description" value={formValues.description} onChange={handleChange} multiline minRows={7} required fullWidth />
        <Box><Button type="submit" variant="contained" size="large" disabled={saving || loadingJob}>{saving ? "Saving…" : editId ? "Save changes" : "Publish job"}</Button><Button onClick={() => navigate(-1)} sx={{ ml: 1.5 }}>Cancel</Button></Box>
      </Stack>}
    </Paper>
  </Container>;
}
