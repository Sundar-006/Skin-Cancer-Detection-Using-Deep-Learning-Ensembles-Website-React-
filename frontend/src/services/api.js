// services/api.js
export async function uploadImage(formData) {
  const res = await fetch("/api/predict", {
    method: "POST",
    body: formData
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Server error: ${res.status} - ${txt}`);
  }
  const data = await res.json();
  return data;
}
