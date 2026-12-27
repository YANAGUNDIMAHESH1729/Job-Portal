import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Alert, Box, Button, Chip, Container, Grid, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { fetchJobs } from "../features/jobs/jobSlice";

export default function Jobs() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.jobs);
  const user = useSelector((state) => state.auth.user);
  const isRecruiter = user?.role === "recruiter";
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");

  useEffect(() => { dispatch(fetchJobs()); }, [dispatch]);
  const jobs = useMemo(() => items.filter((job) => {
    const text = `${job.title} ${job.company} ${job.location} ${(job.skills || []).join(" ")}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (type === "All types" || job.jobType === type);
  }), [items, query, type]);

  return <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
    <Typography color="primary" fontWeight={700} variant="overline">{isRecruiter ? "Your hiring workspace" : "Find your next opportunity"}</Typography>
    <Typography variant="h3" fontWeight={800} color="#142b45" sx={{ letterSpacing: "-1px" }}>{isRecruiter ? "Explore job listings" : "Explore jobs"}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1 }}>{isRecruiter ? "Review open roles and keep track of opportunities across the platform." : "Search roles and find the right fit for your next step."}</Typography>
    <Paper variant="outlined" sx={{ p: 2, mt: 4, borderRadius: 3 }}><Grid container spacing={1.5}>
      <Grid size={{ xs: 12, md: 8 }}><TextField fullWidth value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Role, company, location or skill" InputProps={{ startAdornment: <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} /> }} /></Grid>
      <Grid size={{ xs: 12, md: 4 }}><TextField select fullWidth value={type} onChange={(event) => setType(event.target.value)}>{["All types", "Full-time", "Part-time", "Internship", "Contract"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField></Grid>
    </Grid></Paper>
    <Stack direction="row" justifyContent="space-between" sx={{ mt: 4, mb: 2 }}><Typography fontWeight={700}>{jobs.length} {jobs.length === 1 ? "position" : "positions"}</Typography></Stack>
    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
    {loading && !items.length ? <Typography color="text.secondary">Loading opportunities…</Typography> : jobs.length ? <Stack spacing={1.5}>{jobs.map((job) => <Paper key={job._id} variant="outlined" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, transition: ".2s", "&:hover": { borderColor: "primary.main", boxShadow: "0 8px 24px #1e3a5f12" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) auto" }, alignItems: "start", gap: 2 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography component={Link} to={`/jobs/${job._id}`} variant="h6" fontWeight={750} sx={{ display: "block", color: "#142b45", textDecoration: "none", overflowWrap: "anywhere", "&:hover": { color: "primary.main" } }}>{job.title}</Typography>
          <Typography fontWeight={600} color="text.secondary" sx={{ mt: .5 }}>{job.company}</Typography>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 1.25, color: "text.secondary" }}>
            <Stack direction="row" spacing={.5} alignItems="center"><LocationOnOutlinedIcon fontSize="small" /><Typography variant="body2">{job.location}</Typography></Stack>
            {job.salary != null && <Typography variant="body2">· {Number(job.salary).toLocaleString()}</Typography>}
            <Chip label={job.jobType} size="small" />
          </Stack>
        </Box>
        <Button component={Link} to={`/jobs/${job._id}`} variant="outlined" sx={{ justifySelf: { xs: "start", sm: "end" }, minHeight: 42, whiteSpace: "nowrap" }}>View role</Button>
      </Box>
      {job.skills?.length > 0 && <Stack direction="row" spacing={.75} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>{job.skills.slice(0, 5).map((skill) => <Chip key={skill} label={skill} size="small" variant="outlined" />)}</Stack>}
    </Paper>)}</Stack> : <Paper variant="outlined" sx={{ p: 6, textAlign: "center", borderRadius: 3 }}><Typography variant="h6" fontWeight={700}>No matching jobs found</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Try another search, or check back when new roles are posted.</Typography><Button onClick={() => { setQuery(""); setType("All types"); }} sx={{ mt: 2 }}>Clear filters</Button></Paper>}
  </Container>;
}
