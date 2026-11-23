
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

function ProtectedRoute({ children, allowedRoles }) {

    const { user, authInitialized } = useSelector(
        (state) => state.auth
    );

    // Wait until authentication check completes
    if (!authInitialized) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 10
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    // Check whether user is logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check user role
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}

export default ProtectedRoute;
