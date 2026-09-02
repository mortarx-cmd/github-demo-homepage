# Mötesloggen

Källkoden för en Claude Artifact-dashboard som visar dina Fireflies-möten i
datumordning, med kort sammanfattning per möte och möjlighet att skapa
uppgifter (todos) direkt från mötets åtgärdspunkter.

Publicerad artifact: https://claude.ai/code/artifact/f08a82bf-527c-49c4-a353-9b38528c9927

## Vad den gör

- Hämtar dina möten live via Fireflies-anslutningen (`mcp`-kapaciteten,
  verktyget `fireflies_get_transcripts`) — ingen API-nyckel lagras i sidan.
- Listar mötena i datumordning med tid, längd, sammanfattning och nyckelord.
- Bryter ut mötets åtgärdspunkter per ansvarig och låter dig bocka för vilka
  som ska bli uppgifter, eller skriva en egen uppgift kopplad till mötet.
- Uppgifterna sparas i artifactens `db`-kapacitet (persisterar mellan
  besök) i en sidopanel, med bock-av/på och borttagning.

## Köra/redigera

`index.html` är en fristående sida byggd för Claude-artifact-runtiden
(`window.claude.use("mcp" | "db")`). Den körs bara som avsett när den är
publicerad som en Claude Artifact — öppnas filen direkt i en vanlig
webbläsare visas gränssnittet, men mötesdata och uppgifter går inte att
hämta eller spara eftersom de kapaciteterna inte finns där.

För att uppdatera artifacten: redigera `index.html` och publicera om samma
fil i en Claude Code-session.
