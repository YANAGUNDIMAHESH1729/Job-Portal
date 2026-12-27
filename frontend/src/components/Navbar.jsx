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
    <Container maxWidth="lg"><Toolbar disableGutters sx={{ minHeight: { xs: 62, sm: 72 }, gap: { xs: 0.25, sm: 1 }, flexWrap: "wrap", py: { xs: 0.75, sm: 0 } }}>
      <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center", gap: 1, color: "#142b45", textDecoration: "none", mr: "auto", flexShrink: 0 }}>
        <WorkOutlineRoundedIcon sx={{ color: "#2563eb", fontSize: 29 }} />
        <Typography fontSize={21} fontWeight={800} letterSpacing="-.6px">Work<span style={{ color: "#2563eb" }}>ly</span></Typography>
      </Box>
      <Button component={Link} to="/jobs" color="inherit" sx={{ whiteSpace: "nowrap", minWidth: { xs: "auto", sm: 64 }, px: { xs: 1, sm: 2 } }}>Find jobs</Button>
      {user?.role === "recruiter" && <Button component={Link} to="/post-job" color="inherit" sx={{ px: { xs: 1, sm: 2 } }}>Post a job</Button>}
      {user ? <>
        <Button component={Link} to="/dashboard" color="inherit" sx={{ px: { xs: 1, sm: 2 } }}>Dashboard</Button>
        <Button onClick={signOut} variant="outlined" sx={{ borderRadius: 2, px: { xs: 1.25, sm: 2 } }}>Sign out</Button>
      </> : <>
        <Button component={Link} to="/login" color="inherit">Sign in</Button>
        <Button component={Link} to="/register" variant="contained" sx={{ borderRadius: 2, px: { xs: 1.5, sm: 2.2 } }}>Get started</Button>
      </>}
    </Toolbar></Container>
  </AppBar>;
}
