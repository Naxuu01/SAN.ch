const ITEMS = [
  "Emails traités",
  "Devis envoyés",
  "RDV planifiés",
  "Leads relancés",
  "CRM mis à jour",
  "Rappels envoyés",
  "Factures suivies",
  "Notes créées",
  "Rapports générés",
  "Prospects qualifiés",
];

function TickerItem({ text }: { text: string }) {
  return (
    <span className="ticker-item">
      {text}
      <span className="ticker-dot" aria-hidden>·</span>
    </span>
  );
}

export default function TickerBanner() {
  return (
    <div className="ticker-banner" aria-hidden="true">
      <div className="ticker-track">
        {/* Duplicated for seamless loop */}
        {ITEMS.map((item, i) => (
          <TickerItem key={`a-${i}`} text={item} />
        ))}
        {ITEMS.map((item, i) => (
          <TickerItem key={`b-${i}`} text={item} />
        ))}
      </div>
    </div>
  );
}
