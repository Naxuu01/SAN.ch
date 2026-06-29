import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import IntegrationLogo from "@/components/IntegrationLogo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Intégrations — Connecté à vos outils",
  description:
    "Gmail, HubSpot, Odoo, Notion, Bexio, Shopify et plus. Connectez votre agent IA à vos outils en moins de 5 minutes.",
};

type Status = "available" | "soon";

interface Integration {
  name: string;
  desc: string;
  status: Status;
  logo: string | null;
  initials: string;
  color: string;
}

interface Category {
  name: string;
  items: Integration[];
}

const CATEGORIES: Category[] = [
  {
    name: "Email",
    items: [
      {
        name: "Gmail",
        desc: "Lecture, envoi et classification automatique",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg",
        initials: "G",
        color: "#EA4335",
      },
      {
        name: "Outlook",
        desc: "Microsoft 365 et Outlook.com",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg",
        initials: "O",
        color: "#0078D4",
      },
      {
        name: "IMAP custom",
        desc: "Tout serveur email compatible IMAP",
        status: "available",
        logo: null,
        initials: "✉",
        color: "#6b6b6b",
      },
    ],
  },
  {
    name: "Calendrier",
    items: [
      {
        name: "Google Calendar",
        desc: "Prise de RDV et gestion d'agenda automatique",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg",
        initials: "GC",
        color: "#4285F4",
      },
      {
        name: "Calendly",
        desc: "Planification automatique de meetings",
        status: "available",
        logo: null,
        initials: "Ca",
        color: "#006BFF",
      },
    ],
  },
  {
    name: "CRM",
    items: [
      {
        name: "HubSpot",
        desc: "Contacts, deals et pipelines commerciaux",
        status: "available",
        logo: null,
        initials: "H",
        color: "#FF7A59",
      },
      {
        name: "Odoo",
        desc: "CRM, devis, factures et inventaire",
        status: "available",
        logo: null,
        initials: "O",
        color: "#714B67",
      },
      {
        name: "Salesforce",
        desc: "CRM enterprise, leads et opportunities",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
        initials: "SF",
        color: "#00A1E0",
      },
      {
        name: "Pipedrive",
        desc: "Pipeline visuel et activités commerciales",
        status: "soon",
        logo: null,
        initials: "P",
        color: "#1F9D55",
      },
      {
        name: "Zoho CRM",
        desc: "CRM complet, automatisation des ventes",
        status: "soon",
        logo: null,
        initials: "Z",
        color: "#E42527",
      },
    ],
  },
  {
    name: "Productivité Google",
    items: [
      {
        name: "Google Drive",
        desc: "Stockage, lecture et partage de fichiers",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg",
        initials: "GD",
        color: "#4285F4",
      },
      {
        name: "Google Docs",
        desc: "Création et édition de documents",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg",
        initials: "D",
        color: "#4285F4",
      },
      {
        name: "Google Sheets",
        desc: "Tableaux, exports et analyses de données",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Google_Sheets_2020_Logo.svg",
        initials: "GS",
        color: "#34A853",
      },
    ],
  },
  {
    name: "Microsoft 365",
    items: [
      {
        name: "Word",
        desc: "Lecture et génération de documents Word",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Microsoft_Office_Word_%282019%E2%80%93present%29.svg",
        initials: "W",
        color: "#2B579A",
      },
      {
        name: "Excel",
        desc: "Tableaux, rapports et exports automatisés",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg",
        initials: "X",
        color: "#217346",
      },
      {
        name: "OneDrive",
        desc: "Stockage cloud Microsoft, gestion de fichiers",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Microsoft_OneDrive_%282019%E2%80%93present%29.svg",
        initials: "OD",
        color: "#0078D4",
      },
    ],
  },
  {
    name: "Communication",
    items: [
      {
        name: "Telegram",
        desc: "Notifications, commandes et briefs quotidiens",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg",
        initials: "TG",
        color: "#26A5E4",
      },
      {
        name: "Discord",
        desc: "Notifications équipe et bots personnalisés",
        status: "available",
        logo: null,
        initials: "D",
        color: "#5865F2",
      },
      {
        name: "Slack",
        desc: "Alertes équipe et résumés journaliers",
        status: "soon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
        initials: "S",
        color: "#E01E5A",
      },
      {
        name: "WhatsApp",
        desc: "Messages clients et réponses automatisées",
        status: "soon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
        initials: "WA",
        color: "#25D366",
      },
    ],
  },
  {
    name: "Comptabilité",
    items: [
      {
        name: "Bexio",
        desc: "Facturation et comptabilité suisse",
        status: "soon",
        logo: null,
        initials: "B",
        color: "#00A0E3",
      },
      {
        name: "Abacus",
        desc: "ERP comptable suisse, fiches de salaire",
        status: "soon",
        logo: null,
        initials: "A",
        color: "#E30613",
      },
    ],
  },
  {
    name: "E-commerce",
    items: [
      {
        name: "Shopify",
        desc: "Commandes, clients et inventaire boutique",
        status: "soon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg",
        initials: "SH",
        color: "#96BF48",
      },
      {
        name: "WooCommerce",
        desc: "E-commerce WordPress, gestion des ventes",
        status: "soon",
        logo: null,
        initials: "WC",
        color: "#7F54B3",
      },
    ],
  },
  {
    name: "Productivité",
    items: [
      {
        name: "Notion",
        desc: "Bases de données, notes et wikis d'équipe",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
        initials: "N",
        color: "#ffffff",
      },
    ],
  },
  {
    name: "Base de données",
    items: [
      {
        name: "PostgreSQL",
        desc: "Requêtes, lectures et écritures directes",
        status: "available",
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
        initials: "PG",
        color: "#336791",
      },
      {
        name: "MySQL",
        desc: "Base de données relationnelle",
        status: "soon",
        logo: null,
        initials: "MY",
        color: "#4479A1",
      },
      {
        name: "REST API",
        desc: "N'importe quelle API REST personnalisée",
        status: "available",
        logo: null,
        initials: "{}",
        color: "#D63F5E",
      },
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="font-(family-name:--font-space-mono) text-xs text-[#D63F5E] uppercase tracking-widest font-bold">
              Intégrations
            </span>
            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl font-bold text-[#111827] mt-4 mb-6 leading-tight max-w-2xl">
              Connecté à tout ce que vous utilisez déjà.
            </h1>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg max-w-xl leading-relaxed">
              Connexion OAuth en quelques clics. Pas de code, pas de configuration complexe.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* GRID PAR CATÉGORIE */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {CATEGORIES.map((cat, ci) => (
            <ScrollReveal key={cat.name} delay={ci * 0.04}>
              <div>
                <h2 className="font-(family-name:--font-space-mono) text-xs font-bold uppercase tracking-widest text-[#D63F5E] mb-6">
                  {cat.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        background: "#0F0F0F",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 12,
                        padding: 24,
                        transition: "border-color 0.2s",
                      }}
                      className="group hover:border-[rgba(255,255,255,0.15)] flex flex-col gap-3"
                    >
                      {/* Logo + badge row */}
                      <div className="flex items-start justify-between gap-2">
                        <IntegrationLogo
                          name={item.name}
                          logoUrl={item.logo}
                          initials={item.initials}
                          color={item.color}
                        />
                        <span
                          style={
                            item.status === "available"
                              ? {
                                  background: "rgba(0,255,133,0.08)",
                                  color: "#00FF85",
                                  border: "1px solid rgba(0,255,133,0.2)",
                                  borderRadius: 100,
                                  padding: "3px 10px",
                                  fontSize: 11,
                                  fontFamily: "var(--font-space-mono)",
                                  whiteSpace: "nowrap",
                                  flexShrink: 0,
                                }
                              : {
                                  background: "rgba(255,255,255,0.04)",
                                  color: "#666",
                                  border: "1px solid rgba(255,255,255,0.08)",
                                  borderRadius: 100,
                                  padding: "3px 10px",
                                  fontSize: 11,
                                  fontFamily: "var(--font-space-mono)",
                                  whiteSpace: "nowrap",
                                  flexShrink: 0,
                                }
                          }
                        >
                          {item.status === "available" ? "Disponible" : "Bientôt"}
                        </span>
                      </div>

                      {/* Name + description */}
                      <div>
                        <h3 className="font-(family-name:--font-space-mono) text-[#111827] font-bold text-sm mb-1">
                          {item.name}
                        </h3>
                        <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-(family-name:--font-space-mono) text-2xl font-bold text-[#111827] mb-2">
              Votre outil n&apos;est pas là ?
            </h2>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm">
              Contactez-nous. On l&apos;intègre sur demande via API REST.
            </p>
          </div>
          <Link
            href="/contact"
            className="font-(family-name:--font-dm-sans) border border-[#2a2a2a] text-[#111827] px-6 py-3 text-sm font-medium hover:border-[#D63F5E] hover:text-[#D63F5E] transition-colors shrink-0"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  );
}
