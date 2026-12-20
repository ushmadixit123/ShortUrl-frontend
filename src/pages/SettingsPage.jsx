import { useEffect, useState } from "react";
import {
  Box, Button, Card, Divider, FormControl, InputLabel, MenuItem, Select, Snackbar,
  ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useColorMode } from "../theme/ColorModeProvider";
import usePreference from "../hooks/usePreference";
import { getUserURLs } from "../redux/slices/urlSlice";
import { shortLink } from "../utils/links";
import ChangePasswordDialog from "../components/ChangePasswordDialog";
import DeleteAccountDialog from "../components/DeleteAccountDialog";

const Row = ({ title, description, children }) => (
  <Box
    sx={{
      py: 2, display: "flex", gap: 1.5, justifyContent: "space-between",
      flexDirection: { xs: "column", sm: "row" }, alignItems: { sm: "center" },
    }}
  >
    <Box>
      <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{description}</Typography>
    </Box>
    <Box sx={{ flexShrink: 0 }}>{children}</Box>
  </Box>
);

const Section = ({ title, children }) => (
  <Card sx={{ px: 2.5, pt: 2.5, pb: 0.5 }}>
    <Typography variant="h6" component="h2">{title}</Typography>
    {children}
  </Card>
);

// Stops spreadsheet apps from running a cell that starts with = + - or @ as a formula
const csvCell = (value) => {
  const text = String(value ?? "");
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};

const SettingsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { preference, setPreference } = useColorMode();
  const { urls } = useSelector((state) => state.url);
  const [rowsPerPage, setRowsPerPage] = usePreference("rows-per-page", 10);
  const [toast, setToast] = useState("");
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    dispatch(getUserURLs());
  }, [dispatch]);

  const handleExport = () => {
    const rows = [
      ["Short link", "Original URL", "Created", "Clicks"],
      ...(urls || []).map((u) => [
        shortLink(u.shortCode), u.longUrl, new Date(u.createdAt).toISOString(), u.clicks ?? 0,
      ]),
    ];
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "urlminify-links.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToast("Links exported");
  };

  const handleReset = () => {
    setPreference("system");
    setRowsPerPage(10);
    setToast("Preferences reset");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box sx={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box>
        <Typography variant="h5" component="h1">Settings</Typography>
        <Typography variant="body2" color="text.secondary">Manage how URLMinify looks and works for you.</Typography>
      </Box>

      <Section title="Appearance">
        <Row title="Theme" description="Choose light, dark, or follow your device. Saved on this device.">
          <ToggleButtonGroup
            exclusive
            size="small"
            value={preference}
            onChange={(_, value) => value && setPreference(value)}
            aria-label="Theme"
          >
            <ToggleButton value="light" sx={{ px: 2 }}>Light</ToggleButton>
            <ToggleButton value="dark" sx={{ px: 2 }}>Dark</ToggleButton>
            <ToggleButton value="system" sx={{ px: 2 }}>System</ToggleButton>
          </ToggleButtonGroup>
        </Row>
      </Section>

      <Section title="Preferences">
        <Row title="Links per page" description="How many links My links shows at a time.">
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel id="rows-label">Per page</InputLabel>
            <Select
              labelId="rows-label"
              label="Per page"
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
            >
              {[5, 10, 20, 50].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </Select>
          </FormControl>
        </Row>
        <Divider />
        <Row title="Reset preferences" description="Return theme and links per page to their defaults.">
          <Button variant="outlined" onClick={handleReset}>Reset</Button>
        </Row>
      </Section>

      <Section title="Your data">
        <Row title="Export your links" description="Download all your short links, original URLs and click counts as a CSV file.">
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExport}
            disabled={!urls?.length}
          >
            Export CSV
          </Button>
        </Row>
      </Section>

      <Section title="Account">
        <Row title="Change password" description="Update the password you use to log in.">
          <Button variant="outlined" onClick={() => setPasswordOpen(true)}>Change password</Button>
        </Row>
        <Divider />
        <Row title="Delete account" description="Permanently remove your account and all your links.">
          <Button variant="outlined" color="error" onClick={() => setDeleteOpen(true)}>Delete account</Button>
        </Row>
        <Divider />
        <Row title="Log out" description="Sign out of URLMinify on this device.">
          <Button variant="outlined" color="error" startIcon={<LogoutRounded />} onClick={handleLogout}>
            Log out
          </Button>
        </Row>
      </Section>

      <ChangePasswordDialog
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
        onSuccess={() => { setPasswordOpen(false); setToast("Password updated"); }}
      />
      <DeleteAccountDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDeleted={() => {
          localStorage.removeItem("token");
          window.location.replace("/"); // full reload also clears the redux store
        }}
      />

      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast("")} message={toast} />
    </Box>
  );
};

export default SettingsPage;