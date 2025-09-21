// src/services/api/moviesApi.js
const API_URL = process.env.REACT_APP_API_BASE_URL + "/movies";

export async function getMovies() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Gagal mengambil data");
  return res.json();
}

export async function addMovie(movie) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  if (!res.ok) throw new Error("Gagal menambahkan movie");
  return res.json();
}

export async function updateMovie(id, updatedData) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  if (!res.ok) throw new Error("Gagal mengupdate movie");
  return res.json();
}

export async function deleteMovie(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Gagal menghapus movie");
  return true;
}
