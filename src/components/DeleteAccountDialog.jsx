import { useState } from "react";
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, TextField,
} from "@mui/material";
import { deleteAccount } from "../services/accountApi";

const CONFIRM_WORD = "DELETE";

const DeleteAccountDialog = ({ open, onClose, onDeleted }) => {
  const [password, setPassword] = useState("");
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = password && typed === CONFIRM_WORD && !loading;

  const reset = () => {
    setPassword(""); setTyped(""); setError(""); setLoading(false);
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
      await deleteAccount({ password });
      reset();
      onDeleted();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>Delete your account?</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <DialogContentText>
            This permanently deletes your account and all your short links. Anyone using those links will
            get an error. This cannot be undone.
          </DialogContentText>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Your password" type="password" autoComplete="current-password" required autoFocus
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            label={`Type ${CONFIRM_WORD} to confirm`} autoComplete="off" required
            value={typed} onChange={(e) => setTyped(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={handleClose} color="inherit" disabled={loading}>Cancel</Button>
          <Button type="submit" variant="contained" color="error" disabled={!canSubmit}>
            {loading ? <CircularProgress size={20} color="inherit" /> : "Delete account"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default DeleteAccountDialog;