import { useState } from "react";
import {
  Alert, Box, Button, Card, CircularProgress, InputAdornment, TextField, Typography,
} from "@mui/material";
import LinkIcon from "@mui/icons-material/Link";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { useDispatch, useSelector } from "react-redux";
import { createURL } from "../redux/slices/urlSlice";

// compact = false: home page hero. compact = true: card used inside the dashboard.
const UrlForm = ({ compact = false }) => {
  const { loading } = useSelector((state) => state.url);
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCopied(false);
    setError("");

    const result = await dispatch(createURL(longUrl));

    if (createURL.fulfilled.match(result)) {
      setShortUrl(result.payload.shortUrl); // adjust according to API response
    } else {
      setShortUrl("");
      setError(
        typeof result.payload === "string"
          ? result.payload
          : "We could not shorten that link. Check the URL and try again."
      );
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copy failed. Select the link and copy it manually.");
    }
  };

  const form = (
    <Box sx={{ width: "100%" }}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", gap: 1.5, flexDirection: { xs: "column", sm: "row" } }}
      >
        <TextField
          fullWidth
          required
          type="url"
          placeholder="Paste your long URL here"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          disabled={loading}
          inputProps={{ "aria-label": "Long URL" }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LinkIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Button type="submit" variant="contained" disabled={loading} sx={{ flexShrink: 0, minWidth: 140 }}>
          {loading ? <CircularProgress size={20} color="inherit" /> : "Shorten"}
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

      {shortUrl && (
        <Box
          sx={{
            mt: 2, p: 1.5, pl: 2, display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 2,
            border: 1, borderColor: "divider", borderRadius: 1,
          }}
        >
          <Typography
            component="a"
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            sx={{ fontWeight: 700, color: "primary.main", textDecoration: "none", wordBreak: "break-all", textAlign: "left" }}
          >
            {shortUrl}
          </Typography>
          <Button
            variant="outlined"
            onClick={handleCopy}
            startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
            sx={{ flexShrink: 0 }}
          >
            {copied ? "Copied" : "Copy"}
          </Button>
        </Box>
      )}
    </Box>
  );

  if (compact) {
    return (
      <Card sx={{ p: 2.5 }}>
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>Shorten a link</Typography>
        {form}
      </Card>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        bgcolor: "action.selected", px: 2, py: { xs: 6, md: 10 },
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 2.5,
      }}
    >
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontSize: { xs: 34, md: 52 }, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 760 }}
      >
        Short links that show you what works
      </Typography>
      <Typography color="text.secondary" sx={{ fontSize: { xs: 16, md: 18 }, maxWidth: 560 }}>
        Shorten, share and track every link and QR code from one place.
      </Typography>
      <Card sx={{ width: "100%", maxWidth: 720, p: 1.5, mt: 2, textAlign: "left" }}>{form}</Card>
    </Box>
  );
};

export default UrlForm;