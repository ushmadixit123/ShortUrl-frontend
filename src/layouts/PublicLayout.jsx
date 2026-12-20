import { Outlet, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Features from "../components/Features";

const PublicLayout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
      <Header />
      <Box component="main" sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Outlet />
        {isHome && <Features />}
      </Box>
      <Footer />
    </Box>
  );
};

export default PublicLayout;