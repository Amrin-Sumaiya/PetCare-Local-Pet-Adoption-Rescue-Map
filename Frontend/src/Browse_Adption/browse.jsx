import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function Browse() {
  const [pets, setPets] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 4;

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/pets")
      .then((res) => res.json())
      .then((data) => setPets(data));
  }, []);

  const handleNext = () => {
    if (currentIndex + visibleCount < pets.length) {
      setCurrentIndex(currentIndex + visibleCount);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - visibleCount);
    }
  };

  const handleAdoptClick = (pet) => {
    navigate("/adopt");
  };

  useEffect(() => {
    if (pets.length > 0) {
      const map = L.map("map").setView(pets[0].coordinates, 13);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      L.marker(pets[0].coordinates).addTo(map).bindPopup(pets[0].name).openPopup();

      // Remove loading overlay after map initializes
      document.getElementById("map-loading").style.display = "none";

      return () => {
        map.remove();
      };
    }
  }, [pets]);

  return (
    <div className="min-h-[80vh] bg-blue-50 py-14 px-6 text-center">
      <div className="flex justify-end mb-6">
        <button onClick={() => navigate('/rescue')} className="bg-indigo-300 flex items-center gap-2 px-4 py-2 border-2 border-white rounded-full text-blue-900 hover:bg-white/30 transition-all font-semibold">
          + Add Pet
        </button>
      </div>

      <h1 className="text-4xl font-bold text-blue-900 mb-4">Browse Adoptable Pets</h1>
      <p className="text-gray-700 text-lg max-w-xl mx-auto mb-8">
        Click the arrows to view available pets in batches of 4 for adoption.
      </p>

      <div className="relative max-w-7xl mx-auto mb-16 flex items-center gap-4">
        <button
          onClick={handlePrev}
          className="bg-blue-200 text-black font-bold rounded-md p-3 hover:bg-blue-300 transition"
        >
          {"<"}
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 flex-1">
          {pets.slice(currentIndex, currentIndex + visibleCount).map((pet) => (
            <div
              key={pet.id}
              className="bg-purple-50 rounded-xl shadow p-4 flex flex-col items-center"
            >
              <img
                src={pet.image}
                alt={pet.name}
                className="rounded-lg w-full h-60 object-cover mb-4"
              />
              <h3 className="text-xl font-semibold">{pet.name}</h3>
              <p className="text-gray-600">
                {pet.age} | {pet.breed}
              </p>
              <p className="text-gray-500 mb-4">{pet.location}</p>
              <button
                onClick={() => handleAdoptClick(pet)}
                className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Apply to Adopt
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-blue-200 text-black font-bold rounded-md p-3 hover:bg-blue-300 transition"
        >
          {">"}
        </button>
      </div>

      <section className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold mb-4 text-left text-[#471396]">
          Find Your Pet Location
        </h3>

        <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-lg border-2 border-gray-200">
          <div
            id="map-loading"
            className="absolute inset-0 bg-gray-100 flex items-center justify-center z-20"
          >
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#B13BFF] mx-auto mb-2"></div>
              <p className="text-gray-600 text-sm">Loading map...</p>
            </div>
          </div>

          <div id="map" className="w-full h-full z-10" />

          {pets.length > 0 && (
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg z-30">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-bold text-[#471396] mb-1">
                    {pets[0].name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-1">
                    {pets[0].age} • {pets[0].breed}
                  </p>
                  <div className="text-xs text-gray-500">
                    {pets[0].location}
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${pets[0].coordinates[0]},${pets[0].coordinates[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-[#B13BFF] text-white px-3 py-2 rounded-lg hover:bg-[#471396] font-semibold text-sm transition-colors shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3"
                    />
                  </svg>
                  Get Directions
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Browse;
