const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const BASE_URL = `${API_URL.replace(/\/$/, "")}/api`;

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = (data && data.message) || "Request failed";
    return { ok: false, error: message };
  }

  return { ok: true, data };
};

export const getSlots = () => request("/slots");

export const addSlot = (payload) =>
  request("/slots", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const parkVehicle = (payload) =>
  request("/parking/park", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const unparkVehicle = (payload) =>
  request("/parking/unpark", {
    method: "POST",
    body: JSON.stringify(payload),
  });
