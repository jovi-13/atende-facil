type Clinic = {
  id: string;
  name: string;
  whatsapp: string;
  address: string;
  hours: string;
  services: string;
};

export default function ClinicList({
  clinics,
}: {
  clinics: Clinic[];
}) {
  return (
    <div>
      {clinics.map((clinic) => (
        <div key={clinic.id}>
          <h2>{clinic.name}</h2>
          <p>{clinic.whatsapp}</p>
          <p>{clinic.address}</p>
          <p>{clinic.hours}</p>
          <p>{clinic.services}</p>
        </div>
      ))}
    </div>
  );
}
