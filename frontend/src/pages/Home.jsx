import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Box, Button, Chip, Container, Grid, Paper, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { fetchJobs } from "../features/jobs/jobSlice";

export default function Home() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.jobs);
  useEffect(() => { if (!items.length) dispatch(fetchJobs()); }, [dispatch, items.length]);

  return <>
    <Box sx={{ bgcolor: "#f4f8ff", overflow: "hidden" }}><Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
      <Grid container spacing={5} alignItems="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Chip label="Your next chapter starts here" sx={{ mb: 2, bgcolor: "#e1ebff", color: "#2459bc", fontWeight: 700 }} />
          <Typography variant="h1" sx={{ fontSize: { xs: 44, md: 66 }, lineHeight: 1.06, letterSpacing: "-2.8px", fontWeight: 800, color: "#142b45", maxWidth: 720 }}>Find work that <Box component="span" sx={{ color: "#2563eb" }}>moves you forward.</Box></Typography>
          <Typography sx={{ mt: 2.5, color: "#64748b", fontSize: 18, maxWidth: 570, lineHeight: 1.7 }}>Explore opportunities from teams that are building what comes next. Your skills belong somewhere great.</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
            <Button component={Link} to="/jobs" variant="contained" size="large" endIcon={<SearchRoundedIcon />} sx={{ py: 1.5, px: 2.5, borderRadius: 2 }}>Explore open jobs</Button>
            <Button component={Link} to="/register" variant="outlined" size="large" sx={{ py: 1.5, px: 2.5, borderRadius: 2, bgcolor: "white" }}>Create your profile</Button>
          </Stack>
          <Typography sx={{ mt: 3, color: "#8492a6", fontSize: 14 }}>{items.length || "New"} opportunities to explore · Free for job seekers</Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}><Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 5, bgcolor: "white", border: "1px solid #e8edf5", transform: { md: "rotate(2deg)" } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center"><Chip label="Featured opportunity" size="small" color="primary" /><Typography color="text.secondary" fontSize={13}>Just added</Typography></Stack>
          <Typography variant="h5" fontWeight={800} color="#142b45" sx={{ mt: 3 }}>The right role can change everything.</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>Find a team where your work has room to grow.</Typography>
          <Stack spacing={1.5} sx={{ mt: 3 }}>{["Thoughtful teams", "Roles across industries", "A simpler way to search"].map((label, i) => <Stack key={label} direction="row" alignItems="center" spacing={1.5}><Box sx={{ width: 34, height: 34, borderRadius: 2, display: "grid", placeItems: "center", bgcolor: "#eff5ff", color: "#2563eb", fontWeight: 800 }}>0{i + 1}</Box><Typography fontWeight={600}>{label}</Typography></Stack>)}</Stack>
          <Button component={Link} to="/jobs" endIcon={<ArrowForwardRoundedIcon />} sx={{ mt: 3 }}>Browse open positions</Button>
        </Paper></Grid>
      </Grid>
    </Container></Box>
    <Container maxWidth="lg" sx={{ py: 8 }}><Stack direction="row" alignItems="end" justifyContent="space-between" sx={{ mb: 3 }}><Box><Typography color="primary" fontWeight={700} variant="overline">A good place to start</Typography><Typography variant="h4" fontWeight={800} color="#142b45">Latest opportunities</Typography></Box><Button component={Link} to="/jobs" endIcon={<ArrowForwardRoundedIcon />}>See all jobs</Button></Stack>
      {!items.length ? <Paper variant="outlined" sx={{ p: 4, borderRadius: 3, textAlign: "center", color: "text.secondary" }}>No jobs have been posted yet. Check back soon.</Paper> : <Grid container spacing={2}>{items.slice(0, 3).map((job) => <Grid key={job._id} size={{ xs: 12, md: 4 }}><Paper component={Link} to={`/jobs/${job._id}`} variant="outlined" sx={{ p: 3, height: "100%", borderRadius: 3, textDecoration: "none", color: "inherit", transition: ".2s", "&:hover": { borderColor: "primary.main", transform: "translateY(-3px)" } }}><Typography variant="h6" fontWeight={750}>{job.title}</Typography><Typography color="text.secondary" sx={{ mt: .5 }}>{job.company} · {job.location}</Typography><Chip size="small" label={job.jobType} sx={{ mt: 2 }} /></Paper></Grid>)}</Grid>}
    </Container>
  </>;
}
