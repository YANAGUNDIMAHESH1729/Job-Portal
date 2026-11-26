import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Box, Button, Chip, CircularProgress, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import { fetchJobById } from "../features/jobs/jobSlice";
import API from "../services/api";

export default function JobDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current: job, loading, error } = useSelector((state) => state.jobs);
  const user = useSelector((state) => state.auth.user);
  const [application, setApplication] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState("");
  useEffect(() => { dispatch(fetchJobById(id)); }, [dispatch, id]);
  useEffect(() => {
    if (user?.role !== "jobseeker") { setApplication(null); return; }
    let active = true;
    API.get("/jobs/applications/mine").then(({ data }) => {
      const existing = data.applications.find((item) => item.job?._id === id);
      if (active) setApplication(existing || null);
    }).catch(() => {});
    return () => { active = false; };
  }, [id, user]);

  if (loading && !job) return <Box sx={{ minHeight: 400, display: "grid", placeItems: "center" }}><CircularProgress /></Box>;
  if (error || !job) return <Container maxWidth="md" sx={{ py: 8 }}><Alert severity="error" action={<Button component={Link} to="/jobs">Browse jobs</Button>}>{error || "Job not found"}</Alert></Container>;
  const owner = user && job.postedBy && (job.postedBy._id === user.id || job.postedBy._id === user._id);
  const apply = async () => {
    setApplying(true);
    setApplyError("");
    try {
      const { data } = await API.post(`/jobs/${id}/apply`, { coverLetter });
      setApplication(data.application);
    } catch (err) {
      if (err.response?.status === 409) setApplication({ status: "Submitted" });
      else setApplyError(err.response?.data?.message || "Could not submit your application. Please try again.");
    } finally { setApplying(false); }
  };
  return <Container maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
    <Button component={Link} to="/jobs" sx={{ mb: 2, px: 0 }}>← All jobs</Button>
    <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={2}>
        <Box><Chip label={job.jobType} color="primary" variant="outlined" /><Typography variant="h3" fontWeight={800} color="#142b45" sx={{ mt: 2, letterSpacing: "-1px" }}>{job.title}</Typography><Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>{job.company}</Typography></Box>
        {owner && <Button variant="outlined" onClick={() => navigate(`/post-job?edit=${job._id}`)}>Edit job</Button>}
      </Stack>
      <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap sx={{ mt: 3, color: "text.secondary" }}><Stack direction="row" alignItems="center" spacing={.7}><LocationOnOutlinedIcon fontSize="small" /><Typography>{job.location}</Typography></Stack>{job.salary != null && <Typography>Salary: {Number(job.salary).toLocaleString()}</Typography>}<Stack direction="row" alignItems="center" spacing={.7}><BusinessCenterOutlinedIcon fontSize="small" /><Typography>{job.jobType}</Typography></Stack></Stack>
      <Box sx={{ borderTop: "1px solid #e8edf3", mt: 4, pt: 3 }}><Typography variant="h6" fontWeight={750}>About the role</Typography><Typography sx={{ mt: 1.5, whiteSpace: "pre-wrap", lineHeight: 1.8, color: "#526174" }}>{job.description}</Typography></Box>
      {job.skills?.length > 0 && <Box sx={{ mt: 4 }}><Typography variant="h6" fontWeight={750}>Skills</Typography><Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1.5 }}>{job.skills.map((skill) => <Chip key={skill} label={skill} />)}</Stack></Box>}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>Posted by {job.postedBy?.name || "Employer"}</Typography>
      {user?.role === "jobseeker" && !owner && <Box sx={{ borderTop: "1px solid #e8edf3", mt: 4, pt: 3 }}>
        <Typography variant="h6" fontWeight={750}>Apply for this role</Typography>
        {application ? <Alert severity="success" sx={{ mt: 2 }}>Your application has been submitted.</Alert> : <>
          <TextField fullWidth multiline minRows={4} label="Cover letter (optional)" value={coverLetter} onChange={(event) => setCoverLetter(event.target.value)} sx={{ mt: 2 }} />
          {applyError && <Alert severity="error" sx={{ mt: 2 }}>{applyError}</Alert>}
          <Button variant="contained" size="large" onClick={apply} disabled={applying} sx={{ mt: 2 }}>{applying ? "Submitting…" : "Apply now"}</Button>
        </>}
      </Box>}
      {!user && <Alert severity="info" sx={{ mt: 4 }} action={<Button component={Link} to="/login" size="small">Sign in</Button>}>Sign in as a job seeker to apply.</Alert>}
    </Paper>
  </Container>;
}
