import React, { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Carousel from "../components/carousel";
import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../services/api/moviesApi";

const DevPage = () => {
  const [movies1, setMovies1] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    rating: "",
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const data = await getMovies();
      setMovies1(data);
    } catch (error) {
      console.error(error);
    }
  };
  console.log(process.env);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddMovie = async () => {
    if (!formData.title || !formData.image || !formData.rating) {
      alert("Semua field wajib diisi!");
      return;
    }

    try {
      const newMovie = {
        title: formData.title,
        image: formData.image,
        rating: parseFloat(formData.rating),
      };
      const added = await addMovie(newMovie);
      setMovies1((prev) => [...prev, added]);
      setFormData({ title: "", image: "", rating: "" }); // reset form
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateMovie = async (id) => {
    try {
      const updated = await updateMovie(id, { title: "Judul Diupdate" });
      setMovies1((prev) => prev.map((m) => (m.id === id ? updated : m)));
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      await deleteMovie(id);
      setMovies1((prev) => prev.filter((m) => m.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />

      <main className="mt-4 p-4 space-y-4">
        {/* Form Input */}
        <div className="bg-gray-800 p-4 rounded-xl shadow-md space-y-2">
          <h2 className="text-lg font-semibold">Tambah Film Baru</h2>
          <input
            type="text"
            name="title"
            placeholder="Judul Film"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2 rounded text-black"
          />
          <input
            type="text"
            name="image"
            placeholder="Link Gambar (misal: Type=11.png)"
            value={formData.image}
            onChange={handleChange}
            className="w-full p-2 rounded text-black"
          />
          <input
            type="number"
            name="rating"
            placeholder="Rating (0-5)"
            step="0.1"
            value={formData.rating}
            onChange={handleChange}
            className="w-full p-2 rounded text-black"
          />
          <button
            onClick={handleAddMovie}
            className="bg-green-500 px-3 py-2 rounded w-full"
          >
            Tambah Film
          </button>
        </div>

        {/* Tombol Update & Delete */}
        {movies1.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={() => handleUpdateMovie(movies1[0].id)}
              className="bg-yellow-500 px-3 py-2 rounded"
            >
              Update Film Pertama
            </button>
            <button
              onClick={() => handleDeleteMovie(movies1[0].id)}
              className="bg-red-500 px-3 py-2 rounded"
            >
              Hapus Film Pertama
            </button>
          </div>
        )}

        {/* Carousel */}
        <Carousel
          title="Melanjutkan Tonton Film"
          movies={movies1}
          id="carousel1"
          showTitle={true}
          showRating={true}
        />
      </main>

      <Footer />
    </div>
  );
};

export default DevPage;
