
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";
import { Link } from "react-router-dom";

import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    MenuItem
} from "@mui/material";

function Register() {

    const dispatch = useDispatch();

    const { loading, error, success } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "jobseeker"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(registerUser(formData));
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
                sx={{ padding: 4, width: "min(100%, 430px)", borderRadius: 4 }}
            >
                <Typography variant="h5" textAlign="center" mb={3}>
                    Create Account
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>

                    <TextField
                        fullWidth
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        margin="normal"
                        required
                    />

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

                    <TextField
                        select
                        fullWidth
                        label="Select Role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        margin="normal"
                    >
                        <MenuItem value="jobseeker">
                            Job Seeker
                        </MenuItem>

                        <MenuItem value="recruiter">
                            Recruiter
                        </MenuItem>
                    </TextField>

                    {error && (
                        <Typography color="error" mt={2}>
                            {error}
                        </Typography>
                    )}

                    {success && (
                        <Typography color="success.main" mt={2}>
                            {success}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </Button>

                    <Typography textAlign="center" mt={2}>
                        Already have an account?{" "}
                        <Link to="/login">
                            Login
                        </Link>
                    </Typography>

                </Box>
            </Paper>
        </Box>
    );
}

export default Register;
