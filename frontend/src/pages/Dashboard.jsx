import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Alert, Button, Chip, Container, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { deleteJob, fetchJobs } from "../features/jobs/jobSlice";
import API from "../services/api";

const statuses = ["Submitted", "Reviewed", "Shortlisted", "Rejected"];

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, loading, error } = useSelector((state) => state.jobs);
  const [applications, setApplications] = useState([]);
  const [applicationError, setApplicationError] = useState("");
  const [updating, setUpdating] = useState("");

  useEffect(() => { dispatch(fetchJobs()); }, [dispatch]);
  useEffect(() => {
    if (!user) return;
    const endpoint = user.role === "jobseeker" ? "/jobs/applications/mine" : "/jobs/applications/received";
    API.get(endpoint)
      .then(({ data }) => setApplications(data.applications))
      .catch((err) => setApplicationError(err.response?.data?.message || "Could not load applications"));
  }, [user]);

  const mine = items.filter((job) => {
    const owner = job.postedBy?._id || job.postedBy;
    return owner && owner.toString() === (user?.id || user?._id)?.toString();
  });
  const remove = (id) => {
    if (window.confirm("Delete this job posting? This cannot be undone.")) dispatch(deleteJob(id));
  };
  const changeStatus = async (id, status) => {
    setUpdating(id);
    setApplicationError("");
    try {
      const { data } = await API.patch(`/jobs/applications/${id}/status`, { status });
      setApplications((current) => current.map((application) => application._id === id ? { ...application, status: data.application.status } : application));
    } catch (err) {
      setApplicationError(err.response?.data?.message || "Could not update application");
    } finally { setUpdating(""); }
  };

  return <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
    <Typography color="primary" fontWeight={700} variant="overline">Your workspace</Typography>
    <Typography variant="h3" fontWeight={800} color="#142b45" sx={{ letterSpacing: "-1px", fontSize: { xs: "2.2rem", sm: "3rem" } }}>Welcome, {user?.name?.split(" ")[0] || "there"}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1 }}>Manage your account and explore what Workly has to offer.</Typography>
    {(error || applicationError) && <Alert severity="error" sx={{ mt: 3 }}>{applicationError || error}</Alert>}

    {user?.role === "recruiter" ? <>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={2} sx={{ mt: 5, mb: 2 }}>
        <Typography variant="h5" fontWeight={750}>Your job postings</Typography>
        <Button component={Link} to="/post-job" variant="contained" startIcon={<AddRoundedIcon />} sx={{ ml: { sm: "auto" }, flexShrink: 0 }}>Post a job</Button>
      </Stack>
      {loading && !items.length ? <Typography color="text.secondary">Loading your jobs…</Typography> : mine.length ? <Stack spacing={1.5}>{mine.map((job) => <Paper key={job._id} variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={2}>
          <Stack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
            <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1}>
              <Typography component={Link} to={`/jobs/${job._id}`} variant="h6" fontWeight={750} sx={{ textDecoration: "none", color: "#142b45", overflowWrap: "anywhere" }}>{job.title}</Typography>
              <Chip label={job.jobType} size="small" />
            </Stack>
            <Typography color="text.secondary">{job.company} · {job.location}</Typography>
            <Typography variant="body2" color="primary">{applications.filter((application) => application.job?._id === job._id).length} applicants</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} alignItems="center" flexShrink={0}>
            <Button component={Link} to={`/post-job?edit=${job._id}`}>Edit</Button>
            <Button color="error" startIcon={<DeleteOutlineRoundedIcon />} onClick={() => remove(job._id)}>Delete</Button>
          </Stack>
        </Stack>
      </Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 5, textAlign: "center", borderRadius: 3 }}><Typography variant="h6" fontWeight={700}>No postings yet</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Create your first listing and start meeting candidates.</Typography><Button component={Link} to="/post-job" variant="contained" sx={{ mt: 2 }}>Create a job posting</Button></Paper>}

      <Typography variant="h5" fontWeight={750} sx={{ mt: 5, mb: 2 }}>Applicants</Typography>
      {applications.length ? <Stack spacing={1.5}>{applications.map((application) => <Paper key={application._id} variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "flex-start" }} gap={2}>
          <div><Typography variant="h6" fontWeight={750}>{application.applicant?.name || "Candidate"}</Typography><Typography color="text.secondary">{application.applicant?.email} · Applied for {application.job?.title || "Job"}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .5 }}>{application.job?.company} · {application.job?.location}</Typography>{application.coverLetter && <Typography sx={{ mt: 1.5, whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{application.coverLetter}</Typography>}</div>
          <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1.5} sx={{ flexShrink: 0 }}><Chip label={application.status} color={application.status === "Shortlisted" ? "success" : application.status === "Rejected" ? "error" : "primary"} variant="outlined" /><TextField select size="small" label="Update status" value={application.status} disabled={updating === application._id} onChange={(event) => changeStatus(application._id, event.target.value)} sx={{ minWidth: 170 }}>{statuses.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}</TextField></Stack>
        </Stack>
      </Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderRadius: 3 }}><Typography color="text.secondary">No applications yet. New candidates will appear here.</Typography></Paper>}
    </> : <>
      <Paper variant="outlined" sx={{ mt: 4, p: { xs: 3, md: 4 }, borderRadius: 3 }}><Typography variant="h5" fontWeight={750}>Ready for your next move?</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Browse current opportunities and find a role that fits your skills.</Typography><Button component={Link} to="/jobs" variant="contained" sx={{ mt: 2 }}>Explore jobs</Button></Paper>
      <Typography variant="h5" fontWeight={750} sx={{ mt: 5, mb: 2 }}>Your applications</Typography>
      {applications.length ? <Stack spacing={1.5}>{applications.map((application) => <Paper key={application._id} variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={2}><div><Typography component={Link} to={`/jobs/${application.job?._id}`} variant="h6" fontWeight={750} sx={{ textDecoration: "none", color: "#142b45" }}>{application.job?.title || "Job no longer available"}</Typography>{application.job && <Typography color="text.secondary">{application.job.company} · {application.job.location}</Typography>}</div><Chip label={application.status} color="primary" variant="outlined" /></Stack></Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderRadius: 3 }}><Typography color="text.secondary">You haven’t applied to any roles yet.</Typography><Button component={Link} to="/jobs" sx={{ mt: 1 }}>Browse jobs</Button></Paper>}
    </>}
  </Container>;
}
