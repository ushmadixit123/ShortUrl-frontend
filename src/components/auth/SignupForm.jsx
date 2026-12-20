import { useState } from "react";
import {
  Alert, Box, Button, Card, IconButton, InputAdornment, Link, Snackbar, TextField, Typography,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { signupUser } from "../../redux/slices/authSlice";
import Brand from "../Brand";

const SignupForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState({ open: false, message: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await dispatch(signupUser({ name, email, password })).unwrap();
      navigate("/dashboard");
    } catch (err) {
      setToast({ open: true, message: err?.message || "We could not create your account. Try again." });
    }
  };

  return (
    <>
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={() => setToast({ ...toast, open: false })} severity="error" variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>

      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 2, py: 6 }}>
        <Card sx={{ width: "100%", maxWidth: 420, p: { xs: 3, sm: 4 } }}>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2.5 }}>
            <Brand />
          </Box>
          <Typography variant="h5" component="h1" align="center" sx={{ mb: 0.5 }}>Create your account</Typography>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
            Start shortening and tracking links.
          </Typography>

          <Box component="form" onSubmit={handleSignup} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth required label="Name" autoComplete="name"
              value={name} onChange={(e) => setName(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon fontSize="small" /></InputAdornment> }}
            />
            <TextField
              fullWidth required label="Email" type="email" autoComplete="email"
              value={email} onChange={(e) => setEmail(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlinedIcon fontSize="small" /></InputAdornment> }}
            />
            <TextField
              fullWidth required label="Password" autoComplete="new-password"
              type={showPassword ? "text" : "password"}
              value={password} onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      edge="end"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((s) => !s)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ mt: 1 }}>
              {loading ? "Creating account..." : "Sign up"}
            </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Already have an account?{" "}
            <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 600 }}>Log in</Link>
          </Typography>
        </Card>
      </Box>
    </>
  );
};

export default SignupForm;