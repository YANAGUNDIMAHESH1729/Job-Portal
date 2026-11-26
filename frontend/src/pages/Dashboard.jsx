import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Alert, Button, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { deleteJob, fetchJobs } from "../features/jobs/jobSlice";
import API from "../services/api";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, loading, error } = useSelector((state) => state.jobs);
  const [applications, setApplications] = useState([]);
  useEffect(() => { dispatch(fetchJobs()); }, [dispatch]);
  useEffect(() => {
    if (user?.role === "jobseeker") API.get("/jobs/applications/mine").then(({ data }) => setApplications(data.applications)).catch(() => {});
  }, [user]);
  const mine = items.filter((job) => {
    const owner = job.postedBy?._id || job.postedBy;
    return owner && owner.toString() === (user?.id || user?._id)?.toString();
  });
  const remove = async (id) => {
    if (window.confirm("Delete this job posting? This cannot be undone.")) dispatch(deleteJob(id));
  };

  return <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
    <Typography color="primary" fontWeight={700} variant="overline">Your workspace</Typography>
    <Typography variant="h3" fontWeight={800} color="#142b45" sx={{ letterSpacing: "-1px" }}>Welcome, {user?.name?.split(" ")[0] || "there"}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1 }}>Manage your account and explore what Workly has to offer.</Typography>
    {error && <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>}
    {user?.role === "recruiter" ? <>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} sx={{ mt: 5, mb: 2 }}><Typography variant="h5" fontWeight={750}>Your job postings</Typography><Button component={Link} to="/post-job" variant="contained" startIcon={<AddRoundedIcon />}>Post a job</Button></Stack>
      {loading && !items.length ? <Typography color="text.secondary">Loading your jobs…</Typography> : mine.length ? <Stack spacing={1.5}>{mine.map((job) => <Paper key={job._id} variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={2}><div><Typography component={Link} to={`/jobs/${job._id}`} variant="h6" fontWeight={750} sx={{ textDecoration: "none", color: "#142b45" }}>{job.title}</Typography><Typography color="text.secondary">{job.company} · {job.location}</Typography></div><Stack direction="row" spacing={1} alignItems="center"><Chip label={job.jobType} size="small" /><Button component={Link} to={`/post-job?edit=${job._id}`}>Edit</Button><Button color="error" startIcon={<DeleteOutlineRoundedIcon />} onClick={() => remove(job._id)}>Delete</Button></Stack></Stack></Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 5, textAlign: "center", borderRadius: 3 }}><Typography variant="h6" fontWeight={700}>No postings yet</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Create your first listing and start meeting candidates.</Typography><Button component={Link} to="/post-job" variant="contained" sx={{ mt: 2 }}>Create a job posting</Button></Paper>}
    </> : <>
      <Paper variant="outlined" sx={{ mt: 4, p: { xs: 3, md: 4 }, borderRadius: 3 }}><Typography variant="h5" fontWeight={750}>Ready for your next move?</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Browse current opportunities and find a role that fits your skills.</Typography><Button component={Link} to="/jobs" variant="contained" sx={{ mt: 2 }}>Explore jobs</Button></Paper>
      <Typography variant="h5" fontWeight={750} sx={{ mt: 5, mb: 2 }}>Your applications</Typography>
      {applications.length ? <Stack spacing={1.5}>{applications.map((application) => <Paper key={application._id} variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={2}><div><Typography component={Link} to={`/jobs/${application.job?._id}`} variant="h6" fontWeight={750} sx={{ textDecoration: "none", color: "#142b45" }}>{application.job?.title || "Job no longer available"}</Typography>{application.job && <Typography color="text.secondary">{application.job.company} · {application.job.location}</Typography>}</div><Chip label={application.status} color="primary" variant="outlined" /></Stack></Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderRadius: 3 }}><Typography color="text.secondary">You haven’t applied to any roles yet.</Typography><Button component={Link} to="/jobs" sx={{ mt: 1 }}>Browse jobs</Button></Paper>}
    </>}
  </Container>;
}
