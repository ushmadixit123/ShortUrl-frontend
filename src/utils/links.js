// Change the base in one place (or set REACT_APP_SHORT_URL_BASE in .env) when you get a custom domain
const BASE = (process.env.REACT_APP_SHORT_URL_BASE || "https://miniurl-backend.onrender.com/url").replace(/\/$/, "");

export const shortLink = (code) => `${BASE}/${code}`;
export const displayLink = (code) => shortLink(code).replace(/^https?:\/\//, "");