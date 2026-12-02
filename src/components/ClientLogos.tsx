const platforms = [
  { name: "Meta Ads & CAPI", detail: "Instagram · Facebook" },
  { name: "Google Ads", detail: "Search · Shopping · YouTube" },
  { name: "Shopify Plus", detail: "DTC Storefronts & CRO" },
  { name: "HubSpot CRM", detail: "Pipeline & Attribution" },
  { name: "WhatsApp Business", detail: "Automated Lead Nurture" },
  { name: "GA4 & Tag Manager", detail: "Server-Side Events" },
  { name: "Next.js & React", detail: "High-Speed Web Apps" },
];

const ClientLogos = () => {
  const marqueeItems = [...platforms, ...platforms];

  return (
    <section
      id="client-logos"
      className="py-10 sm:py-12 border-b border-border bg-card/30 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="studio-eyebrow">
          Platforms & Ad Infrastructure We Manage Daily
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          150+ Brand Accounts Across India
        </span>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="mx-3 px-5 py-3 rounded-xl border border-border bg-card flex items-center gap-3 min-w-[210px]"
            >
              <span className="w-2 h-2 rounded-full bg-primary/80 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-foreground">{item.name}</p>
                <p className="text-[11px] text-muted-foreground">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
