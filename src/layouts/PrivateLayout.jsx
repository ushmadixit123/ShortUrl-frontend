import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Brand from "../components/Brand";
import {
  AppBar, Avatar, Box, Button, Drawer, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Tooltip, Typography, useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import LinkRounded from "@mui/icons-material/LinkRounded";
import BarChartRounded from "@mui/icons-material/BarChartRounded";
import QrCode2Rounded from "@mui/icons-material/QrCode2Rounded";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import { useColorMode } from "../theme/ColorModeProvider";

const SIDEBAR_WIDTH = 232;

const NAV_ITEMS = [
  { label: "Dashboard", to: "/dashboard", icon: <DashboardOutlined /> },
  { label: "My links", to: "/urls", icon: <LinkRounded /> },
  { label: "Analytics", to: "/analytics", icon: <BarChartRounded /> },
  { label: "QR codes", to: "/qrcodes", icon: <QrCode2Rounded /> },
  { label: "Settings", to: "/settings", icon: <SettingsOutlined /> },
];

function Sidebar({ onNavigate, onLogout }) {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        p: 1.75,
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      <Box sx={{ px: 1.25, pt: 0.5, pb: 2.5 }}>
  <Brand to="/dashboard" />
</Box>

      <List component="nav" aria-label="Main" sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        {NAV_ITEMS.map(({ label, to, icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            onClick={onNavigate}
            sx={{
              borderRadius: "10px",
              minHeight: 44,
              color: "text.secondary",
              "& .MuiListItemIcon-root": { color: "inherit", minWidth: 36 },
              "&.active": {
                bgcolor: "action.selected",
                color: "primary.main",
                "& .MuiListItemText-primary": { fontWeight: 600 },
              },
            }}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }} />
          </ListItemButton>
        ))}
      </List>

      <ListItemButton
        onClick={onLogout}
        sx={{ mt: "auto", flexGrow: 0, borderRadius: "10px", minHeight: 44, color: "error.main" }}
      >
        <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}><LogoutRounded /></ListItemIcon>
        <ListItemText primary="Log out" primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }} />
      </ListItemButton>
    </Box>
  );
}

export default function PrivateLayout() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const { mode, toggleColorMode } = useColorMode();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      {isDesktop ? (
        <Box
          component="aside"
          sx={{
            width: SIDEBAR_WIDTH, flexShrink: 0, position: "sticky", top: 0, height: "100vh",
            display: "flex", flexDirection: "column",
            bgcolor: "background.paper", borderRight: 1, borderColor: "divider",
          }}
        >
          <Sidebar onLogout={handleLogout} />
        </Box>
      ) : (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { width: SIDEBAR_WIDTH } }}
        >
          <Sidebar onNavigate={() => setDrawerOpen(false)} onLogout={handleLogout} />
        </Drawer>
      )}

      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider" }}
        >
          <Toolbar sx={{ gap: 1.5, minHeight: { xs: 60, md: 68 } }}>
            {!isDesktop && (
              <IconButton aria-label="Open menu" edge="start" onClick={() => setDrawerOpen(true)}>
                <MenuRounded />
              </IconButton>
            )}
            <Box sx={{ flex: 1 }} />
            <Button variant="contained" startIcon={<AddRounded />} onClick={() => navigate("/dashboard")}>
              New link
            </Button>
            <Tooltip title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
              <IconButton
                aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                onClick={toggleColorMode}
              >
                {mode === "dark" ? <LightModeOutlined /> : <DarkModeOutlined />}
              </IconButton>
            </Tooltip>
            {/* Replace "UD" with the logged-in user's initials from your redux store */}
            <Avatar sx={{ width: 40, height: 40, bgcolor: "action.selected", color: "primary.main", fontSize: 14, fontWeight: 700 }}>
              UD
            </Avatar>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flex: 1, p: { xs: 2, md: 3.5 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}