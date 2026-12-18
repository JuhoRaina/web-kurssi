# Luovutus: Autokoulu Ajokaistan verkkosivusto

Hei Tiina!

Autokoulu Ajokaistan verkkosivusto on nyt valmis ja julkaistu osoitteessa https://juhoraina.github.io/web-kurssi/. Alta löydät yhteenvedon siitä, miten lopputulos poikkeaa alkuperäisestä suunnitelmasta, mitä käyttäjätesteissä selvisi sekä mitkä asiat kannattaa hoitaa seuraavaksi.

## Mikä muuttui suunnitelmasta (`plan.md`)

Alkuperäisessä suunnitelmassa (`plan.md`) tavoitteena oli kevyt ja selkeä sivusto, joka esittelee B-, A- ja T-korttikurssit, huomioi englanninkielisen opetuksen sekä helpottaa ilmoittautumista nuorille, huoltajille ja aikuisille — raskaampia valtakunnallisia ketjusivustoja kevyempänä. Perusrakenne ja tavoitteet toteutuivat suunnitellusti, mutta matkan varrella tehtiin useita parannuksia:

* **Rajapintadata ja suodatus:** Kurssit, vapaat paikat ja yhteystiedot haetaan nyt suoraan rajapinnasta (`listing.html`, `contact.html`), ja kursseja voi suodattaa korttiluokan mukaan. Sivustolle lisättiin myös toimiva varasisältö siltä varalta, että JavaScript ei ole käytössä.
* **Täydet kurssit (jatkopyyntönne):** Täydet 0 paikan kurssit pysyvät näkyvissä listauksessa ja lomakkeen kurssivalikossa selkeästi merkittyinä täysiksi, mutta niihin ei voi ilmoittautua eikä niitä voi valita (`25ddd03`).
* **Asiakasarvostelut etusivulle:** Etusivulle lisättiin rajapinnasta ladattavat asiakasarvostelut sekä valinta näyttää vain 4–5 tähden arviot (`528f295`), mikä tuo etusivulle konkreettista luottamusta kevyesti.
* **Saavutettavuus, tumma tila ja murresävy:** Sivustolle lisättiin automaattinen tumma tila, ohituslinkki pääsisältöön ja ruudunlukijaparannuksia (`42222bc`, `67d6153`, `953c886`, tarkemmin tiedostossa `a11y.md`). Etusivun ja valikoiden esittelyteksteihin tuotiin paikallista eteläpohjalaista murresävyä Alajärven hengen mukaisesti, mutta lomakkeen ohjeet ja virhetekstit pidettiin selkeänä yleiskielenä.

## Mitä käyttäjätesti näytti

Kaksi kurssikaveria testasi sivuston aiempaa E4-versiota (ennen varasisältöjä, etusivun arvosteluja ja saavutettavuuskatselmusta). Tärkeimmät havainnot ja toimenpiteet:

* **Yhteystiedot ja aukioloajat jäivät piiloon lomakkeen alle (molemmat raportit):** Korjattu siirtämällä *Yhteystiedot ja aukioloajat* -osio `contact.html`-sivulla ilmoittautumislomakkeen yläpuolelle sekä lisäämällä osoite ja aukioloajat kaikkien sivujen alatunnisteeseen (`033f6a3`).
* **Tulevaisuuden syntymäaika (esim. vuosi 2027) meni lomakkeesta läpi (raportti 1):** Korjattu asettamalla syntymäaikakentälle maksimipäiväksi kuluva päivä ja näyttämällä selkeä virheilmoitus tulevaisuuden päivämäärästä (`033f6a3`).
* **Etusivu tuntui liian tyhjältä (raportti 1):** Korjattu jo ennen lopullista luovutusta lisäämällä etusivulle asiakasarvostelut ja suodatin (`528f295`), jolloin etusivu tarjoaa heti hyödyllistä sisältöä pysyen silti nopeana ja kevyenä.
* **Kurssihinnat näyttivät liian korkeilta ja lataustekstit näkyivät ilman JavaScriptiä (raportit 1 ja 2):** Kurssihintojen virheellinen kerroin, sivutusbugi ja puuttuvat staattiset varasisällöt korjattiin E5-vaiheessa (`e39cbfe`).
* **Puuttuvat puhelinnumero ja sähköpostiosoite (raportti 1):** Ei keksitty sivustolle keksittyjä yhteystietoja, koska rajapinnan `/customer`-tiedoissa on vain osoite, yhteyshenkilö ja aukioloajat. Kirjattu jatkoaskeleeksi alla, jotta voitte lisätä oikeat yhteystiedot.
* **Navigaatiolinkkien alleviivaus painikkeiden sijaan (raportti 1, pieni löydös):** Jätetty tarkoituksella linkeiksi (suuremmalla klikkausalueella ja `aria-current="page"` -merkinnällä, `42222bc`, `67d6153`). Perustelu: alleviivatut tekstilinkit ovat saavutettavuusstandardin mukainen tapa erottaa sivujen välinen navigointi selvästi toimintopainikkeista (kuten kurssisuodattimista ja lomakkeen lähetyksestä).
* **Ilmoittautumisen lopputuloksen selkeys (raportti 2):** Lomakkeen yläpuolella kerrotaan selkeästi, että lomake tarkistaa tiedot sivulla ja paikka vahvistetaan puhelimitse, ja onnistuneen tarkistuksen jälkeen näytetään ruudunlukijallekin luettava yhteenveto hakijan nimestä, valitusta kurssista ja puhelinnumerosta.

## Tunnetut ongelmat ja jatko

* **Ilmoittautumislomakkeen kytkentä taustajärjestelmään:** Kuten toimeksiannossa sovittiin, lomake tarkistaa tiedot ja tallentaa luonnoksen selaimeen, mutta ei vielä lähetä tietoja sähköpostiin tai kurssijärjestelmään. Seuraava askel on IT-kumppaninne rajapinnan liittäminen lomakkeeseen.
* **Puhelinnumero ja sähköpostiosoite:** Kun virallinen toimiston puhelinnumero ja sähköpostiosoite ovat saatavilla, ne kannattaa lisätä rajapintaan ja klikattaviksi linkeiksi (`tel:` ja `mailto:`) yhteystieto-osioon ja alatunnisteeseen.
* **Omat valokuvat:** Sivusto on nyt tekstipainotteinen ja erittäin kevyt (mukana on vain luotu jakokuva ja ikoni). Seuraavaksi `about.html`- ja etusivulle kannattaa lisätä aitoja, pakattuja kuvia Alajärven toimistosta, opettajista ja opetuskalustosta.
* **Oma verkkotunnus ja englanninkielinen tiivistelmä:** Sivusto on nyt GitHub Pages -osoitteessa; tuotantokäyttöä varten kannattaa yhdistää oma verkkotunnus (esim. `ajokaista.fi`). Koska teoriakursseja tarjotaan myös englanniksi, jatkossa sivustolle voi harkita erillistä englanninkielistä infosivua.
