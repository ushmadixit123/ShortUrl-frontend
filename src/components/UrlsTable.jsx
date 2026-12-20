import { useEffect, useMemo, useState } from "react";
import usePreference from "../hooks/usePreference";
import {
  Alert, Box, Button, Card, IconButton, InputAdornment, Skeleton, Snackbar, Table, TableBody,
  TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Tooltip, Typography,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/EditOutlined";
import SearchIcon from "@mui/icons-material/Search";
import LinkRounded from "@mui/icons-material/LinkRounded";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserURLs } from "../redux/slices/urlSlice";
import { displayLink, shortLink } from "../utils/links";

const UrlsTable = ({ onDelete, onEdit }) => {
  const dispatch = useDispatch();
  const [ROWS] = usePreference("rows-per-page", 10);
  const { urls, error, loading } = useSelector((state) => state.url);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    dispatch(getUserURLs());
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = urls || [];
    if (!q) return list;
    return list.filter(
      (u) => u.shortCode?.toLowerCase().includes(q) || u.longUrl?.toLowerCase().includes(q)
    );
  }, [urls, query]);

  const visible = filtered.slice(page * ROWS, page * ROWS + ROWS);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(shortLink(code));
      setCopied(true);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography variant="h5" component="h1">My links</Typography>
          <Typography variant="body2" color="text.secondary">
            {urls?.length || 0} {urls?.length === 1 ? "link" : "links"} in total
          </Typography>
        </Box>
        <TextField
          placeholder="Search links"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(0); }}
          inputProps={{ "aria-label": "Search links" }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
          sx={{ width: { xs: "100%", sm: 320 } }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{typeof error === "string" ? error : "Could not load your links."}</Alert>}

      {loading ? (
        <Card sx={{ p: 2.5 }}>
          {[...Array(5)].map((_, i) => <Skeleton key={i} height={48} />)}
        </Card>
      ) : !filtered.length ? (
        <Card sx={{ p: 6, textAlign: "center" }}>
          <Box sx={{ width: 56, height: 56, borderRadius: "50%", mx: "auto", mb: 2, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "action.selected", color: "primary.main" }}>
            <LinkRounded />
          </Box>
          <Typography variant="h6" component="h2">{query ? "No links match your search" : "No links yet"}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
            {query ? "Try a different word." : "Create your first short link to start tracking clicks."}
          </Typography>
          {!query && <Button component={RouterLink} to="/dashboard" variant="contained">Create a link</Button>}
        </Card>
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Short link</TableCell>
                  <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>Original URL</TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>Created</TableCell>
                  <TableCell>Clicks</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visible.map((url) => (
                  <TableRow key={url._id} hover>
                    <TableCell>
                      <Typography
                        component="a"
                        href={shortLink(url.shortCode)}
                        target="_blank"
                        rel="noreferrer"
                        sx={{ color: "primary.main", fontWeight: 600, fontSize: 14, textDecoration: "none" }}
                      >
                        {displayLink(url.shortCode)}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ display: { xs: "none", sm: "table-cell" }, maxWidth: 260 }}>
                      <Tooltip title={url.longUrl}>
                        <Typography variant="body2" color="text.secondary" noWrap>{url.longUrl}</Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell sx={{ display: { xs: "none", md: "table-cell" }, whiteSpace: "nowrap" }}>
                      {new Date(url.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{url.clicks}</TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      <Tooltip title="Copy link">
                        <IconButton aria-label="Copy link" onClick={() => handleCopy(url.shortCode)}>
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      {onEdit && (
                        <Tooltip title="Edit">
                          <IconButton aria-label="Edit link" color="primary" onClick={() => onEdit(url)}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {onDelete && (
                        <Tooltip title="Delete">
                          <IconButton aria-label="Delete link" color="error" onClick={() => onDelete(url._id)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={filtered.length}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={ROWS}
            rowsPerPageOptions={[]}
          />
        </Card>
      )}

      <Snackbar open={copied} autoHideDuration={2000} onClose={() => setCopied(false)} message="Link copied" />
    </Box>
  );
};

export default UrlsTable;