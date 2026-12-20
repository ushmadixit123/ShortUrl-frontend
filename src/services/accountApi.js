// Adjust API_URL (or set REACT_APP_API_URL in .env) and the two paths below to match your backend routes
const API_URL = (process.env.REACT_APP_API_URL || "https://miniurl-backend.onrender.com").replace(/\/$/, "");

async function request(path, { method, body }) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    /* empty or non-JSON response */
  }

  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong. Please try again.");
    error.status = res.status;
    throw error;
  }
  return data;
}

export const changePassword = ({ currentPassword, newPassword }) =>
  request("/auth/change-password", { method: "PUT", body: { currentPassword, newPassword } });

export const deleteAccount = ({ password }) =>
  request("/api/auth/account", { method: "DELETE", body: { password } });