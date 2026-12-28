import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CONTACT_EMAIL } from "../components/Footer";

const link = "font-bold text-brand-deep underline underline-offset-2";

export default function Privacy() {
  return (
    <div className="bg-surface pb-20 pt-[108px] lg:pt-[132px]">
      <main className="container-x">
        <article className="mx-auto max-w-[760px]">
          <Link to="/" className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-deep hover:text-ink">
            <ArrowLeft size={18} aria-hidden="true" />
            Retour à l'accueil
          </Link>
          <h1 className="mt-6 text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[44px]">
            Politique de confidentialité — AGBLEFIA
          </h1>
          <p className="mt-4 text-[15px] text-body">
            Dernière mise à jour : 6 décembre 2026 · Éditeur : Glorious Conception · Application Android :{" "}
            <code className="rounded bg-white px-[6px] py-[2px] text-[14px]">com.gloriousconception.agblefia</code>
          </p>

          <div className="mt-8 space-y-4 text-[16px] leading-relaxed text-body [&_h2]:text-[20px] [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-2 [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>1. Qui nous sommes</h2>
              <p className="mt-3">
                AGBLEFIA est une application mobile destinée aux agriculteurs (météo locale, conseils agricoles, suivi de
                campagnes, conseiller vocal). Contact :{" "}
                <a className={link} href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>2. Données collectées</h2>
              <p className="mt-3">Selon l'usage de l'application, nous pouvons traiter :</p>
              <ul>
                <li>
                  <strong>Compte</strong> : nom, prénom, numéro de téléphone, localité, cultures déclarées, mot de passe
                  (stocké de façon sécurisée côté serveur).
                </li>
                <li>
                  <strong>Localisation</strong> : position GPS ou ville choisie, uniquement pour afficher la météo et les
                  conseils liés à votre lieu.
                </li>
                <li>
                  <strong>Contenu métier</strong> : campagnes agricoles, notes, préférences de langue du conseiller.
                </li>
                <li>
                  <strong>Technique</strong> : jeton d'authentification stocké de façon sécurisée sur l'appareil ;
                  journaux serveur nécessaires au fonctionnement de l'API.
                </li>
                <li>
                  <strong>Audio (optionnel)</strong> : le micro peut être utilisé pour dicter une question au conseiller.
                  L'audio est traité sur l'appareil (reconnaissance vocale système) ; nous ne revendons pas vos
                  enregistrements.
                </li>
              </ul>
              <p className="mt-3">
                AGBLEFIA <strong>ne propose pas d'achats in-app</strong> et ne revend pas vos données à des annonceurs.
              </p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>3. Finalités</h2>
              <ul>
                <li>Créer et sécuriser votre compte (SMS OTP).</li>
                <li>Fournir la météo, les alertes et les conseils agricoles.</li>
                <li>Assurer le suivi de vos campagnes et le fonctionnement du conseiller.</li>
                <li>Améliorer la stabilité du service (diagnostic technique).</li>
              </ul>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>4. Bases et conservation</h2>
              <p className="mt-3">
                Les données sont traitées pour exécuter le service que vous demandez. Elles sont conservées tant que votre
                compte est actif, puis supprimées ou anonymisées sur demande dans un délai raisonnable, sauf obligation
                légale contraire.
              </p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>5. Partage avec des tiers</h2>
              <ul>
                <li>
                  <strong>API AGBLEFIA</strong> (hébergement cloud) pour le compte, la météo agrégée et les contenus.
                </li>
                <li>
                  <strong>Fournisseur météo</strong> (OpenWeather via notre API) : coordonnées approximatives pour les
                  prévisions.
                </li>
                <li>
                  <strong>SMS OTP</strong> : votre numéro pour l'envoi du code de vérification.
                </li>
              </ul>
              <p className="mt-3">Nous ne vendons pas vos données personnelles.</p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>6. Sécurité</h2>
              <p className="mt-3">
                Communication HTTPS, jeton d'accès, stockage sécurisé sur l'appareil. Aucune sécurité n'est absolue ;
                signalez tout incident à l'adresse de contact ci-dessus.
              </p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>7. Vos droits</h2>
              <p className="mt-3">
                Vous pouvez demander l'accès, la rectification ou la suppression de vos données (depuis le profil ou par
                e-mail). Vous pouvez retirer les permissions localisation / micro / notifications dans les réglages
                Android.
              </p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>8. Enfants</h2>
              <p className="mt-3">L'application n'est pas destinée aux enfants de moins de 13 ans.</p>
            </section>

            <section className="rounded-[16px] border border-line bg-white p-6">
              <h2>9. Modifications</h2>
              <p className="mt-3">
                Cette politique peut être mise à jour. La date en tête de page sera alors actualisée. L'usage continu de
                l'application après publication vaut prise de connaissance.
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
