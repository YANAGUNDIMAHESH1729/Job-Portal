
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";

import {
    Box,
    TextField,
    Button,
    Typography,
    Paper
} from "@mui/material";

function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await dispatch(loginUser(formData)).unwrap();
            navigate(result.user.role === "recruiter" ? "/dashboard" : "/jobs", { replace: true });
        } catch { /* The slice exposes the server message below. */ }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "80vh"
            }}
        >
            <Paper
                elevation={3}
                sx={{ padding: 4, width: "min(100%, 410px)", borderRadius: 4 }}
            >
                <Typography variant="h5" sx={{ textAlign: "center", mb: 3 }}>
                    Login
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>

                    <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        margin="normal"
                        required
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        margin="normal"
                        required
                    />

                    {error && (
                        <Typography color="error" mt={1}>
                            {error}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </Button>

                    <Typography sx={{ textAlign: "center", mt: 3 }} color="text.secondary">
                        New to Workly? <Link to="/register">Create an account</Link>
                    </Typography>

                </Box>
            </Paper>
        </Box>
    );
}

export default Login;
