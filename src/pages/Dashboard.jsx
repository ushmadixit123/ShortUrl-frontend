import { useEffect, useMemo, useState } from "react";
import { Box, Button, Card, IconButton, Tooltip, Typography } from "@mui/material";
import LinkRounded from "@mui/icons-material/LinkRounded";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";
import EmojiEventsOutlined from "@mui/icons-material/EmojiEventsOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import UrlForm from "../components/UrlForm";
import { getUserURLs } from "../redux/slices/urlSlice";
import { displayLink, shortLink } from "../utils/links";

const StatCard = ({ icon, label, value, hint }) => (
  <Card sx={{ p: 2.5, display: "flex", alignItems: "center", gap: 2 }}>
    <Box sx={{ width: 44, height: 44, flexShrink: 0, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "action.selected", color: "primary.main" }}>
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="h4" component="p" sx={{ fontSize: 28, lineHeight: 1.2 }}>{value}</Typography>
      {hint && <Typography variant="caption" color="text.secondary" noWrap component="p">{hint}</Typography>}
    </Box>
  </Card>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { urls } = useSelector((state) => state.url);
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    dispatch(getUserURLs());
  }, [dispatch]);

  const { total, clicks, top, recent } = useMemo(() => {
    const list = urls || [];
    return {
      total: list.length,
      clicks: list.reduce((sum, u) => sum + (u.clicks || 0), 0),
      top: list.reduce((best, u) => ((u.clicks || 0) > (best?.clicks || 0) ? u : best), null),
      recent: [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4),
    };
  }, [urls]);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(shortLink(code));
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box>
        <Typography variant="h5" component="h1">Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">Here is how your links are doing.</Typography>
      </Box>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" } }}>
        <StatCard icon={<LinkRounded />} label="Total links" value={total} />
        <StatCard icon={<TrendingUpRounded />} label="Total clicks" value={clicks} />
        <StatCard
          icon={<EmojiEventsOutlined />}
          label="Top link"
          value={top ? `${top.clicks || 0} clicks` : "None yet"}
          hint={top ? displayLink(top.shortCode) : undefined}
        />
      </Box>

      <UrlForm compact />

      <Card sx={{ pt: 2.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2.5, pb: 1.5 }}>
          <Typography variant="h6" component="h2">Recent links</Typography>
          <Button component={RouterLink} to="/urls" size="small">View all</Button>
        </Box>
        {recent.length === 0 ? (
          <Typography color="text.secondary" sx={{ px: 2.5, pb: 3 }}>No links yet. Shorten your first one above.</Typography>
        ) : (
          recent.map((u) => (
            <Box key={u._id} sx={{ display: "flex", alignItems: "center", gap: 2, px: 2.5, height: 60, borderTop: 1, borderColor: "divider" }}>
              <Typography noWrap sx={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 14, color: "primary.main" }}>
                {displayLink(u.shortCode)}
              </Typography>
              <Typography noWrap variant="body2" color="text.secondary" sx={{ flex: 1, minWidth: 0, display: { xs: "none", sm: "block" } }}>
                {u.longUrl}
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: "nowrap" }}>{u.clicks ?? 0} clicks</Typography>
              <Tooltip title="Copy link">
                <IconButton aria-label="Copy link" onClick={() => handleCopy(u.shortCode)}>
                  {copiedCode === u.shortCode ? <CheckIcon fontSize="small" color="success" /> : <ContentCopyIcon fontSize="small" />}
                </IconButton>
              </Tooltip>
            </Box>
          ))
        )}
      </Card>
    </Box>
  );
};

export default Dashboard;