export default function MapEmbed({ className = "h-72 w-full" }: { className?: string }) {
  const query = encodeURIComponent("MWN Niefern Maschinenfabrik GmbH, Bahnhofstraße 51-53, 75223 Niefern-Öschelbronn");
  return (
    <iframe
      title="Standort MWN Niefern Maschinenfabrik – Google Maps"
      src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
      className={className}
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
