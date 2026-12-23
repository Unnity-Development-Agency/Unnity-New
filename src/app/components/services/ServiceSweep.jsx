export default function ServiceSweep() {
  return (
    <div className="svc-hero-wipe" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <span key={index} style={{ "--row": index }} />
      ))}
    </div>
  );
}
