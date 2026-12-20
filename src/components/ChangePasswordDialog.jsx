import { useState } from "react";
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, IconButton, InputAdornment, TextField,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { changePassword } from "../services/accountApi";

const MIN_LENGTH = 8;

const ChangePasswordDialog = ({ open, onClose, onSuccess }) => {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const tooShort = next.length > 0 && next.length < MIN_LENGTH;
  const sameAsOld = next.length > 0 && next === current;
  const mismatch = confirm.length > 0 && confirm !== next;
  const canSubmit = current && next.length >= MIN_LENGTH && !sameAsOld && confirm === next && !loading;

  const reset = () => {
    setCurrent(""); setNext(""); setConfirm(""); setShow(false); setError(""); setLoading(false);
  };

  const handleClose = () => {
    if (loading) return;
    reset();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError("");
    try {
      await changePassword({ currentPassword: current, newPassword: next });
      reset();
      onSuccess();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const toggle = (
    <InputAdornment position="end">
      <IconButton edge="end" aria-label={show ? "Hide passwords" : "Show passwords"} onClick={() => setShow((s) => !s)}>
        {show ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  );

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>Change password</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <DialogContentText>Enter your current password, then choose a new one.</DialogContentText>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Current password" autoComplete="current-password" required autoFocus
            type={show ? "text" : "password"} value={current}
            onChange={(e) => setCurrent(e.target.value)}
            InputProps={{ endAdornment: toggle }}
          />
          <TextField
            label="New password" autoComplete="new-password" required
            type={show ? "text" : "password"} value={next}
            onChange={(e) => setNext(e.target.value)}
            error={tooShort || sameAsOld}
            helperText={
              sameAsOld ? "Choose a password different from your current one."
              : tooShort ? `Use at least ${MIN_LENGTH} characters.`
              : `At least ${MIN_LENGTH} characters.`
            }
          />
          <TextField
            label="Confirm new password" autoComplete="new-password" required
            type={show ? "text" : "password"} value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={mismatch}
            helperText={mismatch ? "Passwords do not match." : " "}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={handleClose} color="inherit" disabled={loading}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!canSubmit}>
            {loading ? <CircularProgress size={20} color="inherit" /> : "Update password"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default ChangePasswordDialog;