# Autokoulu Ajokaista

Autokoulu Ajokaistan verkkosivusto Alajärvelle (Web-ohjelmoinnin perusteet -kurssiprojekti).

- **Julkaistu sivusto:** https://juhoraina.github.io/web-kurssi/

## Asiakkaan muutospyyntö (täydet kurssit)

Täydet kurssit (0 vapaata paikkaa) näkyvät edelleen sivustolla merkittyinä täysiksi, eikä niitä voi valita:

- **Kurssilistaus (`listing.html`, `app.js`, `style.css`):** 0-paikkaiset kurssit pysyvät näkyvissä listalla punaisella korostusreunalla ja tekstillä *"Täynnä – tälle kurssille ei voi ilmoittautua."* Ilmoittautumislinkkiä ei näytetä täysille kursseille.
- **Ilmoittautumislomake (`contact.html`, `app.js`):** Kurssivalikkoon (`<select id="course">`) ladataan rajapinnan kurssit, ja täysille kursseille asetetaan `disabled`-attribuutti sekä *"– Täynnä"* -merkintä, jotta ne näkyvät mutta eivät ole valittavissa.
