// Server-only helper: the actual legal content for PixelFabrik24.
// Kept out of the client bundle (filename matches *.server.*).

import type { LegalDocument } from "./legal.types";

const COMPANY = {
  name: "PixelFabrik24",
  tagline: "Digitale Lösungen & Webentwicklung",
  owner: "Max Mustermann",
  street: "Musterstraße 12",
  zip: "10115",
  city: "Berlin",
  country: "Deutschland",
  email: "kontakt@pixelfabrik24.de",
  phone: "+49 (0)30 1234567",
  vatId: "DE123456789",
  register: "Amtsgericht Berlin-Charlottenburg",
  registerNo: "HRB 123456",
  responsible: "Max Mustermann",
};

export function getImpressum(): LegalDocument {
  return {
    slug: "impressum",
    title: "Impressum",
    lastUpdated: "8. November 2026",
    intro:
      "Angaben gemäß § 5 der Telemediengesetz (TMG) sowie § 18 Abs. 2 Medienstaatsvertrag (MStV).",
    sections: [
      {
        id: "anbieter",
        heading: "Diensteanbieter",
        blocks: [
          {
            kind: "definition",
            rows: [
              { term: "Unternehmen", detail: COMPANY.name },
              { term: "Inhaber", detail: COMPANY.owner },
              {
                term: "Anschrift",
                detail: `${COMPANY.street}, ${COMPANY.zip} ${COMPANY.city}, ${COMPANY.country}`,
              },
            ],
          },
        ],
      },
      {
        id: "kontakt",
        heading: "Kontakt",
        blocks: [
          {
            kind: "definition",
            rows: [
              { term: "Telefon", detail: COMPANY.phone },
              { term: "E-Mail", detail: COMPANY.email },
            ],
          },
        ],
      },
      {
        id: "register",
        heading: "Registereintrag",
        blocks: [
          {
            kind: "definition",
            rows: [
              { term: "Registergericht", detail: COMPANY.register },
              { term: "Registernummer", detail: COMPANY.registerNo },
            ],
          },
        ],
      },
      {
        id: "umsatzsteuer",
        heading: "Umsatzsteuer-ID",
        blocks: [
          {
            kind: "paragraph",
            text: `Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${COMPANY.vatId}`,
          },
        ],
      },
      {
        id: "verantwortlich",
        heading: "Redaktionell verantwortlich",
        blocks: [
          {
            kind: "paragraph",
            text: `Verantwortlich für den Inhalt dieser Website im Sinne des § 18 Abs. 2 MStV: ${COMPANY.responsible}, ${COMPANY.street}, ${COMPANY.zip} ${COMPANY.city}.`,
          },
        ],
      },
      {
        id: "streitschlichtung",
        heading: "Hinweis zur Online-Streitbeilegung",
        blocks: [
          {
            kind: "paragraph",
            text: "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit, die Sie unter https://ec.europa.eu/consumers/odr/ finden. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
          },
        ],
      },
    ],
  };
}

export function getDatenschutz(): LegalDocument {
  return {
    slug: "datenschutz",
    title: "Datenschutzerklärung",
    lastUpdated: "8. November 2026",
    intro:
      "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst und behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.",
    sections: [
      {
        id: "verantwortlicher",
        heading: "1. Verantwortlicher",
        blocks: [
          {
            kind: "paragraph",
            text: `Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:`,
          },
          {
            kind: "definition",
            rows: [
              { term: "Unternehmen", detail: COMPANY.name },
              { term: "Anschrift", detail: `${COMPANY.street}, ${COMPANY.zip} ${COMPANY.city}` },
              { term: "E-Mail", detail: COMPANY.email },
              { term: "Telefon", detail: COMPANY.phone },
            ],
          },
        ],
      },
      {
        id: "hosting",
        heading: "2. Hosting & Server-Logfiles",
        blocks: [
          {
            kind: "paragraph",
            text: "Beim Aufruf dieser Website erhebt unser Hostinganbieter automatisch Informationen, die Ihr Browser automatisch übermittelt. Diese sind:",
          },
          {
            kind: "list",
            items: [
              "Browsertyp und verwendete Version",
              "Datum und Uhrzeit des Zugriffs",
              "IP-Adresse des zugreifenden Rechners",
              "Referrer-URL",
            ],
          },
          {
            kind: "paragraph",
            text: "Diese Daten werden zur Gewährleistung eines reibungslosen Verbindungsaufbaus und der technischen Sicherheit der Website verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.",
          },
        ],
      },
      {
        id: "cookies",
        heading: "3. Cookies",
        blocks: [
          {
            kind: "paragraph",
            text: "Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden und bestimmte Einstellungen speichern. Sie können die Speicherung von Cookies jederzeit durch eine entsprechende Einstellung Ihres Browsers verhindern.",
          },
        ],
      },
      {
        id: "rechte",
        heading: "4. Ihre Rechte",
        blocks: [
          {
            kind: "paragraph",
            text: "Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch sowie auf Datenübertragbarkeit:",
          },
          {
            kind: "list",
            items: [
              "Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)",
              "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
              "Löschung Ihrer Daten (Art. 17 DSGVO)",
              "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
              "Datenübertragbarkeit (Art. 20 DSGVO)",
              "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
            ],
          },
        ],
      },
      {
        id: "kontakt",
        heading: "5. Kontaktformular",
        blocks: [
          {
            kind: "paragraph",
            text: "Wenn Sie uns über das Kontaktformular oder per E-Mail kontaktieren, werden Ihre Angaben zwecks Bearbeitung der Anfrage gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Daten werden nach abschließender Bearbeitung gelöscht.",
          },
        ],
      },
      {
        id: "beschwerde",
        heading: "6. Beschwerderecht bei der Aufsichtsbehörde",
        blocks: [
          {
            kind: "paragraph",
            text: "Ihnen steht ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu. Die zuständige Behörde ist der Berliner Beauftragte für Datenschutz und Informationsfreiheit.",
          },
        ],
      },
    ],
  };
}
