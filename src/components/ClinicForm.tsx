"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ClinicForm() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [hours, setHours] = useState("");
  const [services, setServices] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.from("clinics").insert({
      name,
      whatsapp,
      address,
      hours,
      services,
    });

    setLoading(false);

    if (error) {
      alert("Erro ao salvar.");
      console.error(error);
      return;
    }

    alert("Clínica cadastrada com sucesso!");

    setName("");
    setWhatsapp("");
    setAddress("");
    setHours("");
    setServices("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto flex flex-col gap-4"
    >
      <input
        className="border p-2 rounded"
        placeholder="Nome da clínica"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        placeholder="WhatsApp"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        placeholder="Endereço"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        placeholder="Horário de funcionamento"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />

      <textarea
        className="border p-2 rounded"
        placeholder="Serviços oferecidos"
        value={services}
        onChange={(e) => setServices(e.target.value)}
      />

      <button
        type="submit"
        disabled={loading}
        className="border rounded p-2"
      >
        {loading ? "Salvando..." : "Cadastrar Clínica"}
      </button>
    </form>
  );
}