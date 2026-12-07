import htmlRaw from "./professors.html?raw";
import agotaCoaching from "../assets/agota-coaching-certificate.jpg.asset.json?raw";
import agotaLifeCoach from "../assets/agota-life-coach-certificate.jpg.asset.json?raw";
import agotaTrauma from "../assets/agota-trauma-informed-coach.jpg.asset.json?raw";
import agotaBasicDna from "../assets/agota-thetahealing-basic-dna.jpg.asset.json?raw";
import agotaAdvancedDna from "../assets/agota-thetahealing-advanced-dna.jpg.asset.json?raw";
import agotaDigDeeper from "../assets/agota-thetahealing-dig-deeper.jpg.asset.json?raw";
import agotaYouAndTheCreator from "../assets/agota-thetahealing-you-and-the-creator.jpg.asset.json?raw";
import carlTefl from "../assets/carl-tefl-certificate.jpg.asset.json?raw";

// Certificate image URLs come from the CDN asset pointers in src/assets,
// so the HTML below only carries tokens and never a hand-written URL.
// Use the public origin so embedded previews do not have to proxy the images.
function certificateUrl(pointerJson: string): string {
  const parsed = JSON.parse(pointerJson) as { url?: unknown };
  if (typeof parsed.url !== "string" || !parsed.url) return "";
  const url = new URL(parsed.url, "https://cheerful-choices-app.lovable.app");
  // Avoid reusing failed image responses cached before the public-origin fix.
  url.searchParams.set("v", "2");
  return url.href;
}

const replacements: Record<string, string> = {
  "{{CERT_AGOTA_COACHING}}": certificateUrl(agotaCoaching),
  "{{CERT_AGOTA_LIFE_COACH}}": certificateUrl(agotaLifeCoach),
  "{{CERT_AGOTA_TRAUMA}}": certificateUrl(agotaTrauma),
  "{{CERT_AGOTA_BASIC_DNA}}": certificateUrl(agotaBasicDna),
  "{{CERT_AGOTA_ADVANCED_DNA}}": certificateUrl(agotaAdvancedDna),
  "{{CERT_AGOTA_DIG_DEEPER}}": certificateUrl(agotaDigDeeper),
  "{{CERT_AGOTA_YOU_AND_THE_CREATOR}}": certificateUrl(agotaYouAndTheCreator),
  "{{CERT_CARL_TEFL}}": certificateUrl(carlTefl),
};

export const professorsHtml = Object.keys(replacements).reduce(
  (html, token) => html.replaceAll(token, replacements[token] ?? ""),
  htmlRaw,
);
