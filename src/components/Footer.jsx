import { Box, Typography } from "@mui/material";

const Footer = () => (
  <Box
    component="footer"
    sx={{ py: 3, textAlign: "center", bgcolor: "background.paper", borderTop: 1, borderColor: "divider" }}
  >
    <Typography variant="body2" color="text.secondary">
      Made by <Box component="strong" sx={{ color: "text.primary" }}>Ushma Dixit</Box>
    </Typography>
  </Box>
);

export default Footer;