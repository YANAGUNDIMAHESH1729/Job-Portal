import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const signOut = () => { dispatch(logout()); navigate("/"); };

  return <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #e8edf3", bgcolor: "rgba(255,255,255,.94)" }}>
    <Container maxWidth="lg"><Toolbar disableGutters sx={{ minHeight: 72, gap: { xs: 0.5, sm: 2 }, flexWrap: { xs: "wrap", sm: "nowrap" }, py: { xs: 1, sm: 0 } }}>
      <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center", gap: 1, color: "#142b45", textDecoration: "none", mr: "auto" }}>
        <WorkOutlineRoundedIcon sx={{ color: "#2563eb", fontSize: 29 }} />
        <Typography fontSize={21} fontWeight={800} letterSpacing="-.6px">Work<span style={{ color: "#2563eb" }}>ly</span></Typography>
      </Box>
      <Button component={Link} to="/jobs" color="inherit" sx={{ whiteSpace: "nowrap" }}>Find jobs</Button>
      {user?.role === "recruiter" && <Button component={Link} to="/post-job" color="inherit">Post a job</Button>}
      {user ? <>
        <Button component={Link} to="/dashboard" color="inherit">Dashboard</Button>
        <Button onClick={signOut} variant="outlined" sx={{ borderRadius: 2 }}>Sign out</Button>
      </> : <>
        <Button component={Link} to="/login" color="inherit">Sign in</Button>
        <Button component={Link} to="/register" variant="contained" sx={{ borderRadius: 2, px: 2.2 }}>Get started</Button>
      </>}
    </Toolbar></Container>
  </AppBar>;
}
