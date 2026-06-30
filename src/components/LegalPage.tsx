import React from "react";
import { Shield, FileText, ArrowLeft } from "lucide-react";

interface LegalPageProps {
  type: "impressum" | "datenschutz";
  onBack: () => void;
}

export default function LegalPage({ type, onBack }: LegalPageProps) {
  return (
    <div className="bg-[#080808] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-xs font-mono tracking-widest text-white/50 transition-colors hover:text-gold-300 focus:outline-none"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>ZURÜCK ZUR STARTSEITE</span>
        </button>

        {/* Content Box */}
        <div className="mt-8 rounded-3xl border border-white/5 bg-[#151515] p-8 md:p-12 shadow-xl">
          
          {type === "impressum" ? (
            <article className="prose prose-invert max-w-none space-y-6">
              <div className="flex items-center gap-3 border-b border-white/5 pb-6">
                <FileText className="h-6 w-6 text-gold-400" />
                <h1 className="font-serif text-3xl font-normal text-white">Impressum</h1>
              </div>

              <div className="space-y-4 font-sans text-xs font-light text-white/70 leading-relaxed">
                <h2 className="font-serif text-lg text-white font-medium">Angaben gemäß § 5 TMG</h2>
                <p>
                  Healthy Weg GbR<br />
                  Musterstraße 42<br />
                  80331 München<br />
                  Deutschland
                </p>

                <h2 className="font-serif text-lg text-white font-medium mt-6">Vertreten durch</h2>
                <p>
                  Kerwin James<br />
                  Maximilian Wegner
                </p>

                <h2 className="font-serif text-lg text-white font-medium mt-6">Kontakt</h2>
                <p>
                  Telefon: +49 (0) 89 12345678<br />
                  E-Mail: support@healthyweg.de
                </p>

                <h2 className="font-serif text-lg text-white font-medium mt-6">Umsatzsteuer-ID</h2>
                <p>
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                  DE 123 456 789
                </p>

                <h2 className="font-serif text-lg text-white font-medium mt-6">EU-Streitschlichtung</h2>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
                  <a
                    href="https://ec.europa.eu/consumers/odr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-400 underline hover:text-gold-300"
                  >
                    https://ec.europa.eu/consumers/odr/
                  </a>
                  .<br />
                  Unsere E-Mail-Adresse finden Sie oben im Impressum.
                </p>

                <h2 className="font-serif text-lg text-white font-medium mt-6">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
                <p>
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>
            </article>
          ) : (
            <article className="prose prose-invert max-w-none space-y-6">
              <div className="flex items-center gap-3 border-b border-white/5 pb-6">
                <Shield className="h-6 w-6 text-gold-400" />
                <h1 className="font-serif text-3xl font-normal text-white">Datenschutzerklärung</h1>
              </div>

              <div className="space-y-6 font-sans text-xs font-light text-white/70 leading-relaxed">
                <div>
                  <h2 className="font-serif text-lg text-white font-medium">1. Datenschutz auf einen Blick</h2>
                  <p className="mt-2">
                    Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-lg text-white font-medium">2. Datenerfassung auf unserer Website</h2>
                  <h3 className="font-medium text-white/90 mt-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
                  <p className="mt-1">
                    Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                  </p>
                  
                  <h3 className="font-medium text-white/90 mt-4">Wie erfassen wir Ihre Daten?</h3>
                  <p className="mt-1">
                    Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in unser Kontaktformular eingeben. Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-lg text-white font-medium">3. Zahlungsabwicklung über Drittanbieter</h2>
                  <p className="mt-2">
                    Für die Bestellabwicklung und Auslieferung unseres Ebooks arbeiten wir mit dem externen Zahlungsdienstleister <strong className="font-medium text-white">Gumroad, Inc.</strong> zusammen. Wenn Sie auf einen Kauf-Button klicken, werden Sie auf die Website von Gumroad weitergeleitet.
                  </p>
                  <p className="mt-2">
                    Bei der Zahlung werden Ihre Zahlungs- und Kontaktdaten (Name, E-Mail-Adresse, Kreditkartendetails etc.) direkt von Gumroad erfasst. Es gelten hierfür die Datenschutzbestimmungen von Gumroad, welche Sie unter{" "}
                    <a
                      href="https://gumroad.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-400 underline hover:text-gold-300"
                    >
                      https://gumroad.com/privacy
                    </a>{" "}
                    einsehen können.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-lg text-white font-medium">4. Ihre Rechte bezüglich Ihrer Daten</h2>
                  <p className="mt-2">
                    Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
                  </p>
                </div>
              </div>
            </article>
          )}

        </div>

      </div>
    </div>
  );
}
