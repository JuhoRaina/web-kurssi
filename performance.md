# Suorituskykymittaus (E5)

Mitattu osoitteesta `https://juhoraina.github.io/web-kurssi/` yksityisessä selainikkunassa (välimuisti pois käytöstä) sekä PageSpeed Insightsin mobiilitestillä (emuloitu Moto G Power, hidas 4G).
- **Ennen:** 2.12.2026 (Safari yksityinen ikkuna + PageSpeed Insights)
- **Jälkeen:** 6.12.2026 (Edge InPrivate + PageSpeed Insights)

## Etusivu (index.html)

| Mittari | Ennen | Jälkeen |
| --- | --- | --- |
| Siirretty | 1,99 kt | 3,7 kt |
| Pyynnöt | 2 | 3 |
| Lighthouse perf. (mobiili) | 100 | 100 |
| LCP | 0,8 s | 0,8 s |
| CLS | 0 | 0 |
| Lighthouse SEO (mobiili) | 90 | 100 |

*(Jälkeen-mittauksessa myös Esteettömyys 100 ja Parhaat käytännöt 100.)*

## Mitä muutin
* Lisäsin kaikille sivuille yksilölliset `<meta name="description">`-kuvaukset, Open Graph -metatagit, `favicon.svg`-kuvakkeen, `robots.txt`- ja `sitemap.xml`-tiedostot sekä `404.html`-virhesivun. Näistä suurin vaikutus mittareihin oli `meta description`- ja `robots.txt`-lisäyksillä, jotka nostivat SEO-pisteet 90:stä 100:aan.
* Lisäsin `listing.html`- ja `contact.html`-sivuille varasisällöt ja `<noscript>`-ohjeet, jotta sisältö ja navigaatio toimivat myös ilman JavaScriptiä, sekä `prefers-reduced-motion`-tuen `style.css`-tiedostoon.
* Siirretty tietomäärä kasvoi hieman (1,99 kt → 3,7 kt) ja pyyntöjen määrä nousi kahdesta kolmeen, koska uusi `favicon.svg` (712 t) ja lisätyt metatagit sekä tyylit latautuvat nyt mukana. Sivusto käyttää järjestelmäfontteja eikä etusivulla ole raskaita kuvia, joten latausaika (LCP 0,8 s), vakaus (CLS 0) ja tehokkuus (100) pysyivät huipputasolla ja koko reilusti alle 1 Mt:n rajan.