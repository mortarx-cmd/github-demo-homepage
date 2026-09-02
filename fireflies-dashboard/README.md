# Mötesloggen

Källkoden för en Claude Artifact-dashboard som visar dina Fireflies-möten i
datumordning, med kort sammanfattning per möte och möjlighet att skapa
uppgifter (todos) direkt från mötets åtgärdspunkter.

Publicerad artifact: https://claude.ai/code/artifact/f08a82bf-527c-49c4-a353-9b38528c9927

## Vad den gör

- Hämtar dina möten live via Fireflies-anslutningen (`mcp`-kapaciteten,
  verktygen `fireflies_get_transcripts` och `fireflies_get_transcript`) —
  ingen API-nyckel lagras i sidan.
- Listar mötena i datumordning, grupperade per månad, med tid, längd,
  sammanfattning och nyckelord. Statistikrutor högst upp visar möten och
  mötestid denna vecka samt veckans vanligaste ämne.
- Sök/filtrera möten på nyckelord och datumintervall; "Ladda fler möten"
  hämtar äldre sidor bortom de senaste 50.
- Bryter ut mötets åtgärdspunkter per ansvarig och låter dig bocka för vilka
  som ska bli uppgifter, eller skriva en egen uppgift kopplad till mötet.
- Fullständig transkription med tidsstämplade djuplänkar till Fireflies kan
  visas per möte (hämtas först vid klick).
- "Kopiera sammanfattning" och en badge för möten utan identifierade
  åtgärdspunkter.
- Uppgifterna sparas i artifactens `db`-kapacitet (persisterar mellan
  besök) i en sidopanel: filtrera per möte, sätt förfallodatum/prioritet,
  redigera text inline, och boka en uppföljning direkt i Google Kalender
  via `mcp`-anropet `create_event`.

**Obs:** Google Kalender-integrationen (`create_event`) kunde inte
testköras innan publicering eftersom ett testanrop skulle skapa en riktig
kalenderhändelse. Verifiera gärna första bokningen manuellt.

## Köra/redigera

`index.html` är en fristående sida byggd för Claude-artifact-runtiden
(`window.claude.use("mcp" | "db")`). Den körs bara som avsett när den är
publicerad som en Claude Artifact — öppnas filen direkt i en vanlig
webbläsare visas gränssnittet, men mötesdata och uppgifter går inte att
hämta eller spara eftersom de kapaciteterna inte finns där.

För att uppdatera artifacten: redigera `index.html` och publicera om samma
fil i en Claude Code-session.
