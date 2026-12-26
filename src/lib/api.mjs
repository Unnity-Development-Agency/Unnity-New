const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export async function apiRequest(path, options = {}) {
  const response = await fetch(base.replace(/\/$/, "") + "/" + path.replace(/^\//, ""), {
    cache: "no-store",
    ...options,
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    throw Object.assign(new Error(data?.error || "API request failed"), { status: response.status });
  }
  return data;
}
