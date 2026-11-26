export default function About() {
  return (
    <>
      <div className="hero"><h1>About CareBook</h1></div>
      <div className="card">
        <p>CareBook is a demo for finding doctors and practising the booking flow. Doctor listings come from the public US National Provider Identifier registry (CMS), served by the US National Library of Medicine. Health tips come from MyHealthfinder (US Office of Disease Prevention and Health Promotion).</p>
        <p>Appointment times are generated for the demo and bookings are stored only in this browser. No clinic is contacted, so this should not be used to arrange real care. In an emergency, call your local emergency number.</p>
      </div>
    </>
  );
}
