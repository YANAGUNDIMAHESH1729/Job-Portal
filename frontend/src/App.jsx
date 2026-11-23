import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { Alert, Box, Button, CircularProgress, Container, Typography } from "@mui/material";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import PostJob from "./pages/PostJob";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { getProfile, setAuthInitialized } from "./features/auth/authSlice";

function Unauthorized() {
  return <Container sx={{ py: 10, textAlign: "center" }}><Typography variant="h3" fontWeight={800}>Access denied</Typography><Typography color="text.secondary" sx={{ my: 2 }}>This page is for a different account role.</Typography><Button component={Link} to="/dashboard" variant="contained">Go to dashboard</Button></Container>;
}

export default function App() {
  const dispatch = useDispatch();
  const { token, authInitialized, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) dispatch(getProfile());
    else dispatch(setAuthInitialized());
  }, [dispatch, token]);

  if (!authInitialized && loading) return <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center" }}><CircularProgress /></Box>;

  return <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/post-job" element={<ProtectedRoute allowedRoles={["recruiter"]}><PostJob /></ProtectedRoute>} />
      <Route path="/recruiter" element={<Navigate to="/post-job" replace />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<Container sx={{ py: 10 }}><Alert severity="info">Page not found. <Link to="/">Return home</Link></Alert></Container>} />
    </Routes>
  </>;
}
