import { Box, Card, Typography } from "@mui/material";
import SpeedIcon from "@mui/icons-material/Speed";
import SecurityIcon from "@mui/icons-material/Security";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import UpdateIcon from "@mui/icons-material/Update";

const FEATURES = [
  { icon: <SpeedIcon />, title: "Super fast", desc: "High-speed infrastructure for instant redirects." },
  { icon: <SecurityIcon />, title: "Safe and secure", desc: "Every link is served over HTTPS." },
  { icon: <AutoFixHighIcon />, title: "Smart suggestions", desc: "Readable, unique aliases generated for you." },
  { icon: <UpdateIcon />, title: "Link history", desc: "Track and manage every short URL anytime." },
];

const STEPS = ["Paste your link", "Get a short URL", "Share it and track clicks"];

const Features = () => (
  <Box component="section" sx={{ maxWidth: 1100, mx: "auto", width: "100%", px: { xs: 2, md: 4 }, py: { xs: 6, md: 9 } }}>
    <Typography variant="h4" component="h2" align="center" sx={{ mb: 4, fontSize: { xs: 24, md: 30 } }}>
      Why choose URLMinify?
    </Typography>
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" } }}>
      {FEATURES.map(({ icon, title, desc }) => (
        <Card key={title} sx={{ p: 3 }}>
          <Box
            sx={{
              width: 44, height: 44, borderRadius: "12px", mb: 2,
              display: "flex", alignItems: "center", justifyContent: "center",
              bgcolor: "action.selected", color: "primary.main",
            }}
          >
            {icon}
          </Box>
          <Typography component="h3" sx={{ fontWeight: 700, mb: 0.5 }}>{title}</Typography>
          <Typography variant="body2" color="text.secondary">{desc}</Typography>
        </Card>
      ))}
    </Box>

    <Typography variant="h4" component="h2" align="center" sx={{ mt: 9, mb: 4, fontSize: { xs: 24, md: 30 } }}>
      How it works
    </Typography>
    <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, textAlign: "center" }}>
      {STEPS.map((step, i) => (
        <Box key={step}>
          <Box
            sx={{
              width: 44, height: 44, borderRadius: "50%", mx: "auto", mb: 1.5,
              display: "flex", alignItems: "center", justifyContent: "center",
              bgcolor: "primary.main", color: "primary.contrastText", fontWeight: 700,
            }}
          >
            {i + 1}
          </Box>
          <Typography sx={{ fontWeight: 600 }}>{step}</Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

export default Features;