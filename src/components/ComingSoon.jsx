import { Box, Card, Chip, Typography } from "@mui/material";

const ComingSoon = ({ icon, title, text }) => (
  <Card sx={{ maxWidth: 440, mx: "auto", mt: { xs: 2, md: 8 }, p: 5, textAlign: "center" }}>
    <Box sx={{ width: 56, height: 56, borderRadius: "50%", mx: "auto", mb: 2, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "action.selected", color: "primary.main" }}>
      {icon}
    </Box>
    <Typography variant="h5" component="h1">{title}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>{text}</Typography>
    <Chip label="In development" color="primary" variant="outlined" />
  </Card>
);

export default ComingSoon;