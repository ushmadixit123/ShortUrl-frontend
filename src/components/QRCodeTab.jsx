import { useRef, useState } from "react";
import {
  Box, Button, Card, CircularProgress, Snackbar, Stack, TextField, Typography,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import QrCode2Rounded from "@mui/icons-material/QrCode2Rounded";
import { QRCodeCanvas } from "qrcode.react";
import { useDispatch, useSelector } from "react-redux";
import { createQR } from "../redux/slices/urlSlice";

const QRCodeTab = () => {
  const dispatch = useDispatch();
  const { QR, loading } = useSelector((state) => state.url);
  const [longUrl, setLongUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState("");
  const qrRef = useRef(null);

  // Only show a code after the person has asked for one in this visit
  const url = submitted && !loading ? QR : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!longUrl.trim()) return;
    setSubmitted(true);
    dispatch(createQR(longUrl));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setToast("Link copied");
    } catch {
      setToast("Copy failed");
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Check this link", text: "Here is the shortened link:", url });
      } catch {
        /* share cancelled */
      }
    } else {
      handleCopy();
    }
  };

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box>
      <Typography variant="h5" component="h1">QR codes</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Turn any link into a QR code you can download or share.
      </Typography>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "start" }}>
        <Card sx={{ p: 2.5 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>Create a QR code</Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Long URL"
                placeholder="https://"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
              />
              <Button type="submit" variant="contained" disabled={loading}>
                {loading ? <CircularProgress size={22} color="inherit" /> : "Generate QR code"}
              </Button>
            </Stack>
          </Box>
        </Card>

        <Card sx={{ p: 2.5, minHeight: 320, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          {url ? (
            <>
              {/* Keep the QR dark on white in both themes so phones can scan it */}
              <Box ref={qrRef} sx={{ bgcolor: "#FFFFFF", p: 1.5, borderRadius: 1.4, lineHeight: 0 }}>
                <QRCodeCanvas value={url} size={200} level="H" includeMargin fgColor="#0B1B3A" bgColor="#FFFFFF" />
              </Box>
              <Typography variant="body2" sx={{ wordBreak: "break-all", textAlign: "center", fontWeight: 600 }}>{url}</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" useFlexGap>
                <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleDownload}>Download</Button>
                <Button variant="outlined" startIcon={<ContentCopyIcon />} onClick={handleCopy}>Copy</Button>
                <Button variant="outlined" startIcon={<ShareIcon />} onClick={handleShare}>Share</Button>
              </Stack>
            </>
          ) : (
            <>
              <Box sx={{ width: 56, height: 56, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "action.selected", color: "primary.main" }}>
                <QrCode2Rounded />
              </Box>
              <Typography color="text.secondary" align="center">Your QR code will appear here.</Typography>
            </>
          )}
        </Card>
      </Box>

      <Snackbar open={!!toast} autoHideDuration={2000} onClose={() => setToast("")} message={toast} />
    </Box>
  );
};

export default QRCodeTab;