import React, { useEffect, useMemo, useState } from "react";
import {
  Box, Card, CircularProgress, Divider, List, ListItem, ListItemText,
  ToggleButton, ToggleButtonGroup, Tooltip, Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer,
  Tooltip as RechartTooltip, XAxis, YAxis,
} from "recharts";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalytics } from "../redux/slices/analyticSlice.js";
import { displayLink } from "../utils/links";

const Empty = ({ text }) => (
  <Box sx={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Typography color="text.secondary">{text}</Typography>
  </Box>
);

const Kpi = ({ label, value }) => (
  <Card sx={{ p: 2.5 }}>
    <Typography variant="body2" color="text.secondary">{label}</Typography>
    <Typography variant="h4" component="p" sx={{ fontSize: 28, mt: 0.5 }}>{value}</Typography>
  </Card>
);

const AnalyticsPage = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { clickTrend, topLinks, recentActivity, mostClickedLink, loading } = useSelector((state) => state.analytics);
  const [view, setView] = useState("daily");

  useEffect(() => {
    dispatch(fetchAnalytics());
  }, [dispatch]);

  const series = useMemo(() => clickTrend?.[view] || [], [clickTrend, view]);
  const totalClicks = series.reduce((sum, p) => sum + (p.clicks || 0), 0);
  const bestPoint = series.reduce((best, p) => ((p.clicks || 0) > (best?.clicks || 0) ? p : best), null);

  const axis = { tick: { fill: theme.palette.text.secondary, fontSize: 12 }, stroke: theme.palette.divider };
  const tooltipStyle = {
    contentStyle: { background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 8 },
    labelStyle: { color: theme.palette.text.primary },
    itemStyle: { color: theme.palette.text.primary },
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <CircularProgress aria-label="Loading analytics" />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box>
        <Typography variant="h5" component="h1">Analytics</Typography>
        <Typography variant="body2" color="text.secondary">See which links bring in clicks.</Typography>
      </Box>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" } }}>
        <Kpi label={`Clicks (${view})`} value={totalClicks} />
        <Kpi label="Best period" value={bestPoint ? `${bestPoint.clicks} on ${bestPoint.date}` : "No data"} />
        <Kpi label="Top link clicks" value={mostClickedLink?.clicks ?? 0} />
      </Box>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
        <Card sx={{ p: 2.5 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" component="h2">Click trend</Typography>
            <ToggleButtonGroup value={view} exclusive size="small" onChange={(_, v) => v && setView(v)} aria-label="Trend period">
              <ToggleButton value="daily">Daily</ToggleButton>
              <ToggleButton value="weekly">Weekly</ToggleButton>
            </ToggleButtonGroup>
          </Box>
          {series.length === 0 ? (
            <Empty text="No clicks yet" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={series}>
                <CartesianGrid stroke={theme.palette.divider} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" {...axis} />
                <YAxis allowDecimals={false} {...axis} />
                <RechartTooltip {...tooltipStyle} />
                <Line type="monotone" dataKey="clicks" stroke={theme.palette.primary.main} strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card sx={{ p: 2.5 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>Top links</Typography>
          {!topLinks?.length ? (
            <Empty text="No links yet" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topLinks} layout="vertical" margin={{ left: 8 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="shortUrl" width={80} {...axis} />
                <RechartTooltip {...tooltipStyle} cursor={{ fill: theme.palette.action.selected }} />
                <Bar dataKey="clicks" fill={theme.palette.primary.main} radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </Box>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
        <Card sx={{ p: 2.5 }}>
          <Typography variant="h6" component="h2">Recent activity</Typography>
          {!recentActivity?.length ? (
            <Empty text="No clicks yet" />
          ) : (
            <List disablePadding>
              {recentActivity.slice(0, 4).map((activity, index, arr) => (
                <React.Fragment key={index}>
                  <ListItem disableGutters>
                    <ListItemText
                      primary={displayLink(activity.shortUrl)}
                      secondary={new Date(activity.timestamp).toLocaleString()}
                      primaryTypographyProps={{ sx: { fontWeight: 600, color: "primary.main", fontSize: 14 } }}
                    />
                  </ListItem>
                  {index !== arr.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Card>

        <Card sx={{ p: 2.5 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>Most clicked link</Typography>
          {mostClickedLink ? (
            <>
              <Typography sx={{ fontWeight: 600, color: "primary.main", wordBreak: "break-all", fontSize: 14 }}>
                {displayLink(mostClickedLink.shortUrl)}
              </Typography>
              <Tooltip title={mostClickedLink.longUrl} arrow>
                <Typography variant="body2" color="text.secondary" noWrap sx={{ mt: 0.5 }}>
                  {mostClickedLink.longUrl}
                </Typography>
              </Tooltip>
              <Typography variant="h4" component="p" sx={{ mt: 2 }}>{mostClickedLink.clicks} clicks</Typography>
            </>
          ) : (
            <Empty text="No clicks yet" />
          )}
        </Card>
      </Box>
    </Box>
  );
};

export default AnalyticsPage;