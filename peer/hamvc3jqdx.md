# Käytettävyystesti: hamvc3jqdx

* **Päivä:** 13.12.2026
* **Laite:** MacBook (macOS) ja puhelin tehtävässä 5
* **Selain:** Safari

## Tehtävä 1: Ensivilkaisu (10 sekuntia)

Sivusto näyttää kuuluvan lapualaiselle salibandyseuralle.

## Tehtävät 2–5

### Tehtävä 2: Käytännöt (missä, milloin, miten ottaa yhteyttä)
* **Tulos:** Tehty vaikeuksin
* **Aika:** n. 20 s
* **Mitä tapahtui:** En löytänyt osoitetta enkä aukioloaikoja heti ensimmäisillä klikkauksilla. Vasta noin 20 sekunnin selailun jälkeen ne löytyivät Harjoitukset-sivulta. Ajatus testin aikana: "Mistään ei meinaa yhtäkkiä löytyä osoitetta eikä aukioloaikoja."

### Tehtävä 3: Valitse (tuote/palvelu ja hinta tai saatavuus)
* **Tulos:** Tehty vaikeuksin
* **Aika:** [esim. 15 s]
* **Mitä tapahtui:** Katsoin tulevia otteluita ja suodattimet toimivat hyvin. Ottelutiedot kuitenkin aukesivat sivun alaosaan hieman huomaamattomasti, joten ne olisi voinut näyttää selkeämmin.

### Tehtävä 4: Kysy (lomakkeen lähetys + yksi aito virhe matkalla)
* **Tulos:** Tehty
* **Aika:** n. 4 s
* **Mitä tapahtui:** Syötin lomakkeeseen tahallisesti virheellisen sähköpostiosoitteen, ja sivusto antoi siitä selkeän virheilmoituksen. Korjaamisen jälkeen lomakkeen lähetys onnistui nopeasti.

### Tehtävä 5: Puhelimella (Tehtävä 2 uudelleen puhelimella)
* **Tulos:** Tehty vaikeuksin
* **Aika:** [esim. 20 s]
* **Mitä tapahtui:** Yhteystietojen löytäminen toimi puhelimella samalla tavalla kuin tietokoneella. Testasin puhelimella myös Ottelut-osiota, jossa asettelu ei toiminut kunnolla: sivua joutui vierittämään sivusuunnassa, jotta otteluiden "Näytä tiedot" -painikkeet näkyivät kokonaan.

## Löydökset (vakavin ensin)

1. **Ottelut-osion asettelu aiheuttaa vaakavieritystä puhelimella (vakavuus 3/4, heuristiikka 8 – Esteettinen ja minimalistinen suunnittelu).** Tehtävässä 5 puhelimella katsottuna Ottelut-osio ei mahtunut ruudun leveydelle, vaan sivua joutui vierittämään vaakasuunnassa nähdäkseen otteluiden "Näytä tiedot" -painikkeet kokonaan. *Ehdotus:* Muuta ottelulistan asettelu kapeilla näytöillä pinoutumaan yhteen sarakkeeseen (tai korteiksi), jotta kaikki tekstit ja painikkeet mahtuvat näytölle ilman vaakavieritystä.

2. **Osoite ja aukioloajat löytyvät vasta Harjoitukset-sivulta etsimisen jälkeen (vakavuus 3/4, heuristiikka 10 – Ohjeet ja dokumentaatio).** Tehtävässä 2 osoitteen ja aukioloaikojen etsimiseen kului noin 20 sekuntia, koska ne eivät olleet heti löydettävissä etusivulta tai yhteystietojen kohdalta vaan Harjoitukset-sivun kautta. *Ehdotus:* Tuo osoite, aukioloajat ja keskeiset yhteystiedot selkeästi omalle Yhteystiedot-sivulle sekä sivuston alatunnisteeseen.

3. **Otteluiden tietojen avautuminen sivun alaosaan on huomaamatonta (vakavuus 2/4, heuristiikka 1 – Järjestelmän tilan näkyvyys).** Tehtävässä 3 ottelusuodattimet toimivat hyvin, mutta tulokset/tiedot avautuivat sivun alaosaan tavalla, jota ei huomannut heti selkeästi. *Ehdotus:* Näytä ottelutiedot suoraan kyseisen ottelun tai suodattimien yhteydessä (esim. avautuvana korttina tai selkeästi rajattuna osiona) ilman, että käyttäjän tarvitsee etsiä muutosta sivun alareunasta.

## Mikä toimi

* **Selkeä ensivaikutelma:** 10 sekunnin vilkaisulla kävi heti selväksi, että kyseessä on lapualainen salibandyseura.
* **Lomakkeen virheentarkistus:** Väärä sähköpostiosoite tunnistettiin heti selkeällä virheilmoituksella ja lähetys onnistui nopeasti korjauksen jälkeen.
* **Toimivat ottelusuodattimet:** Tulevien otteluiden suodattaminen toimi luotettavasti.
