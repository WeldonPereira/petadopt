import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-hot-toast";

function AddPet() {
  const navigate = useNavigate();

  const [pet, setPet] = useState({
    name: "",
    age: "",
    color: "",
    image: "",
    available: true,
  });

  function handleChange(e) {
    setPet({ ...pet, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const loadingToast = toast.loading("Salvando pet...");
    try {
      await api.post("/pets/create", pet);
      toast.success("Pet cadastrado com sucesso!", { id: loadingToast });

      setPet({ name: "", age: "", color: "", image: "", available: true });
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      toast.error("Ops! Erro ao cadastrar pet.", { id: loadingToast });
    }
  }

  return (
    <section className="h-[calc(100vh-140px)] flex items-center justify-center overflow-hidden">
      <div className="bg-white/90 backdrop-blur-sm p-8 md:p-10 rounded-[3rem] shadow-2xl shadow-orange-200/50 w-full max-w-lg border-4 border-white mx-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Novo Candidato</h2>
          <p className="text-gray-500">Preencha os dados do pequeno amigo.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">
              Nome do Pet
            </label>
            <input
              type="text"
              name="name"
              value={pet.name}
              placeholder="Ex: Luke, Mel..."
              onChange={handleChange}
              className="w-full px-5 py-2.5 bg-orange-50/30 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-[#e67e51] focus:bg-white outline-none transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">
                Idade
              </label>
              <input
                type="number"
                name="age"
                value={pet.age}
                placeholder="Anos"
                onChange={handleChange}
                className="w-full px-5 py-2.5 bg-orange-50/30 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-[#e67e51] outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">
                Cor
              </label>
              <input
                type="text"
                name="color"
                value={pet.color}
                placeholder="Ex: Malhado"
                onChange={handleChange}
                className="w-full px-5 py-2.5 bg-orange-50/30 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-[#e67e51] outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">
              Foto (Link)
            </label>
            <input
              type="text"
              name="image"
              value={pet.image}
              placeholder="Cole a URL da foto aqui"
              onChange={handleChange}
              className="w-full px-5 py-2.5 bg-orange-50/30 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-[#e67e51] outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#436d58] hover:bg-[#345343] text-white font-bold py-3.5 rounded-2xl shadow-lg transform transition active:scale-95 mt-2"
          >
            Salvar e Publicar
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddPet;
