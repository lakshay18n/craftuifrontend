const API_URL = import.meta.env.VITE_API_URL;

export const generateCodeFromBackend = async ({ prompt, framework }) => {
  const res = await fetch(`${API_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, framework }),
  });

  const data = await res.json();
  return data.code;
};
