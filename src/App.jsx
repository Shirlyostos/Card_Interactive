import React, { useState } from "react";

export default function App() {
  const [cards, setCards] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // 👈 Modal

  // Crear tarjeta
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !imageUrl) {
      alert("Por favor llena todos los campos.");
      return;
    }

    const newCard = { title, description, imageUrl };
    setCards([...cards, newCard]);

    // limpiar campos
    setTitle("");
    setDescription("");
    setImageUrl("");
  };

  // Eliminar tarjeta
  const handleDelete = (index) => {
    const updatedCards = cards.filter((_, i) => i !== index);
    setCards(updatedCards);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">Galería de Imágenes</h1>

      {/* Formulario */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md mb-10">
        <h2 className="text-xl font-semibold mb-4">Crear Tarjeta</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Título:</label>
            <input
              type="text"
              placeholder="Título"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <div>
            <label className="block font-medium">Descripción:</label>
            <textarea
              placeholder="Descripción"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <div>
            <label className="block font-medium">URL de la imagen:</label>
            <input
              type="text"
              placeholder="https://ejemplo.com/imagen.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Publicar
          </button>
        </form>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden relative"
          >
            {/* Imagen con click para modal */}
            <img
              src={card.imageUrl}
              alt={card.title}
              onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/400x200?text=Imagen+no+disponible")
              }
              onClick={() => setSelectedImage(card.imageUrl)}
              className="w-full h-40 object-cover cursor-pointer hover:opacity-80"
            />

            {/* Botón eliminar */}
            <button
              onClick={() => handleDelete(index)}
              className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
            >
              Eliminar
            </button>

            {/* Texto */}
            <div className="p-4">
              <h3 className="font-bold text-lg">{card.title}</h3>
              <p className="text-gray-600">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal pequeño con fondo gris claro */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-gray-300 bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white p-4 rounded-lg shadow-lg max-w-sm relative"
            onClick={(e) => e.stopPropagation()} // 👈 evita cerrar al dar clic dentro
          >
            {/* Botón X */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
            >
              ✖
            </button>

            <img
              src={selectedImage}
              alt="Vista ampliada"
              className="w-full h-auto rounded-md"
            />
          </div>
        </div>
      )}
    </div>
  );
}
