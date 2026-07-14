import ClinicForm from "@/components/ClinicForm";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Atende Fácil
      </h1>

      <ClinicForm />
    </main>
  );
}