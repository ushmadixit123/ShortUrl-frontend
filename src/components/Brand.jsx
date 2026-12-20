import { Box, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const Brand = ({ to, size = 34, fontSize = 19 }) => {
  const content = (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <Box
        component="img"
        src={`${process.env.PUBLIC_URL}/logo.png`}
        alt=""
        sx={{ width: size, height: size, borderRadius: "10px" }}
      />
      <Typography component="span" sx={{ fontFamily: "inherit", fontWeight: 800, fontSize, color: "text.primary" }}>
        URL<Box component="span" sx={{ color: "success.main" }}>Minify</Box>
      </Typography>
    </Box>
  );
  if (!to) return content;
  return (
    <Box component={RouterLink} to={to} aria-label="URLMinify home" sx={{ textDecoration: "none", display: "inline-flex" }}>
      {content}
    </Box>
  );
};

export default Brand;