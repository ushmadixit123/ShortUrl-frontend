import { AppBar, Box, Button, Toolbar } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const token = localStorage.getItem("token");

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: { xs: 60, md: 68 }, px: { xs: 2, md: 6 } }}>
        <Brand to="/" />
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ThemeToggle />
          {token ? (
            <Button component={RouterLink} to="/dashboard" variant="contained">
              Open dashboard
            </Button>
          ) : (
            <>
              <Button component={RouterLink} to="/login" color="inherit">
                Log in
              </Button>
              <Button component={RouterLink} to="/signup" variant="contained">
                Sign up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;