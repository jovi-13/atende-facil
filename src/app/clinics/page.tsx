import ClinicList from "@/components/ClinicList";
import { getClinics } from "@/services/clinics";

export default async function ClinicsPage() {
  const clinics = await getClinics();

  return (
    <main>
      <h1>Clinicas Cadastradas</h1>
      <ClinicList clinics={clinics ?? []} />
    </main>
  );
}
