import { useState, useEffect } from "react";
import api from "../utils/api";

function Home() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    api.get("/pets").then((response) => {
      setPets(response.data.pets);
    });
  }, []);

  return (
    <section>
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Amigos esperando um lar
          </h1>
          <p className="text-gray-500 mt-2">
            Encontre o companheiro perfeito para a sua família.
          </p>
        </div>
        <span className="flex items-center gap-2 bg-orange-50 text-[#e67e51] px-5 py-2 rounded-full text-sm font-bold border border-orange-100 shadow-sm shadow-orange-200/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e67e51]"></span>
          </span>
          {pets.length} pets esperando por você
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {pets.length > 0 ? (
          pets.map((pet) => (
            <div
              key={pet._id}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-orange-200/40 hover:shadow-2xl hover:shadow-orange-300/50 transition-all duration-300 border border-white"
            >
              <div
                className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${pet.image})` }}
              ></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 capitalize">
                  {pet.name}
                </h3>
                <div className="flex gap-3 mb-6">
                  <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-600 font-medium">
                    🎂 {pet.age} anos
                  </span>
                  <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-600 font-medium">
                    🎨 {pet.color}
                  </span>
                </div>
                <button className="w-full bg-[#e67e51] text-white py-3 rounded-2xl font-bold hover:bg-[#d46d42] transition-colors shadow-lg shadow-orange-200/50">
                  Conhecer {pet.name}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">
              Ainda não temos pets por aqui... 🦴
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Home;
