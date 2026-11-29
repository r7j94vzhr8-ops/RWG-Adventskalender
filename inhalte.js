/* Trainings-Adventskalender 2026
 * Quelle: Trainingsadventskalender_2026.xlsx (aktuelle Fassung).
 * Mindestzahlen am 22.12.: Blatt "Wettbewerb 22.12." (vom Nutzer bestaetigt).
 * 90 Sekunden Wettkampfpause: Beschreibung im Blatt "Trainingskalender".
 * Pflegen: Tag suchen, unter texte.de Titel und HTML-Inhalt bearbeiten.
 * Texte in Deutsch (de), Englisch (en) und Schwedisch (sv) vollstaendig gepflegt.
 * null bedeutet: Uebersetzung fehlt, Deutsch als Rueckfall verwenden.
 * Bilder sind gemeinsam; Bildunterschriften und Alternativtexte stehen im jeweiligen HTML.
 * Tage 23/24 bleiben leer. Zum Befuellen frei:false setzen und texte ergaenzen.
 */
window.KALENDER = { jahr: 2026, bild: 'kalenderbild.png', sprache: 'de' };
window.KALENDER_SPRACHEN = ['de', 'en', 'sv'];
window.KALENDERTAGE = [
  {
    tag: 1,
    frei: false,
    texte: {
      de: {
        kategorie: "Einführung",
        titel: "Gemeinsam fit bis zum 22. Dezember",
        dauer: "Einführung und Technik · ohne Belastungsserie",
        material: "",
        inhalt: `
      <p>Willkommen zu unserem Trainings-Adventskalender! Du trainierst in kleinen Einheiten Kraft, Körperspannung und saubere Bewegungen. Die Übungen werden an deine Altersklasse angepasst. Gemeinsam bereiten wir uns auf den Wettbewerb am 22. Dezember vor.</p>
      <h3>Unser Ziel am 22. Dezember</h3>
      <p>Du zeigst Liegestütze, Kniebeugen und Klappmesser: jede Übung einmal für 30 Sekunden. Gezählt werden nur vollständige, saubere Wiederholungen in deiner vorher festgelegten Altersklassen-Variante. Zwischen den Übungen sind nach dem Trainingskalender 90 Sekunden Pause vorgesehen.</p>
      <table class="training-table">
      <caption>Mindestzahlen am 22. Dezember – jeweils in 30 Sekunden<br><span style="font-weight:normal">Wenn du mehr schaffst, super!</span></caption>
      <thead>
      <tr>
      <th scope="col">Übung</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Liegestütze</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Kniebeugen</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">Klappmesser</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>So funktioniert der Kalender</h3>
      <p>Bei dynamischen Übungen startet alle 30 Sekunden eine neue Runde. Mache die Anzahl für deine Altersklasse und pausiere die Restzeit. 10 Runden ergeben 5 Minuten.</p>
      <p>Bei den 20/20-Einheiten wechseln sich 20 Sekunden Übung und 20 Sekunden Pause ab: 8 Arbeitsphasen und 7 Pausen ergeben ebenfalls 5 Minuten. Nach der letzten Arbeitsphase bist du fertig.</p>
      <h3>Kennenlernen und ausprobieren</h3>
      <p>Im Vereinstraining werden wir die Übungen für die Tage bis zum nächsten Training durchgehen und verkürzt üben, damit ihr sie kennt und wisst worauf zu achten ist.</p>
      <blockquote>Nur saubere Wiederholungen zählen. Erzwinge keine Wiederholung. Bei Unsicherheit einfacher statt schneller.</blockquote>
        `
      },
      en: {
        kategorie: "Introduction",
        titel: "Getting fit together for 22 December",
        dauer: "Introduction and technique · no training sets",
        material: "",
        inhalt: `
      <p>Welcome to our training Advent calendar! Short sessions help you develop strength, body tension and good movement technique. The exercises are adapted to your age group. Together, we are preparing for the competition on 22 December.</p>
      <h3>Our goal for 22 December</h3>
      <p>You will perform push-ups, squats and V-ups: one 30-second attempt per exercise. Only complete repetitions with good technique count, using the variation agreed in advance for your age group. The training plan provides for 90 seconds of rest between exercises.</p>
      <table class="training-table">
      <caption>Minimum repetitions on 22 December – in 30 seconds per exercise<br><span style="font-weight:normal">If you can do more, great!</span></caption>
      <thead>
      <tr>
      <th scope="col">Exercise</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Push-ups</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Squats</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">V-ups</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>How the calendar works</h3>
      <p>For dynamic exercises, a new round starts every 30 seconds. Complete the number of repetitions for your age group, then rest for the remaining time. 10 rounds take 5 minutes.</p>
      <p>In the 20/20 sessions, alternate 20 seconds of exercise with 20 seconds of rest: 8 work intervals and 7 rest intervals also take 5 minutes. You are finished after the last work interval.</p>
      <h3>Learn and try things out</h3>
      <p>At club training, we will go through the exercises for the days until the next training session and practise shortened versions, so you know the exercises and what to pay attention to.</p>
      <blockquote>Only repetitions with good technique count. Never force a repetition. If unsure, choose an easier variation rather than going faster.</blockquote>
        `
      },
      sv: {
        kategorie: "Introduktion",
        titel: "Tillsammans i form till den 22 december",
        dauer: "Introduktion och teknik · inga träningsset",
        material: "",
        inhalt: `
      <p>Välkommen till vår träningsjulkalender! Med korta pass tränar du styrka, kroppsspänning och god rörelseteknik. Övningarna anpassas till din åldersklass. Tillsammans förbereder vi oss inför tävlingen den 22 december.</p>
      <h3>Vårt mål den 22 december</h3>
      <p>Du ska göra armhävningar, knäböj och fällkniven: ett försök på 30 sekunder per övning. Bara fullständiga repetitioner med god teknik räknas, i den variant som bestämts i förväg för din åldersklass. Enligt träningsplanen ska du vila 90 sekunder mellan övningarna.</p>
      <table class="training-table">
      <caption>Minsta antal repetitioner den 22 december – på 30 sekunder per övning<br><span style="font-weight:normal">Om du klarar fler, toppen!</span></caption>
      <thead>
      <tr>
      <th scope="col">Övning</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Armhävningar</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Knäböj</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">Fällkniven</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>Så fungerar kalendern</h3>
      <p>Vid dynamiska övningar börjar en ny omgång var 30:e sekund. Gör antalet repetitioner för din åldersklass och vila sedan resten av tiden. 10 omgångar tar 5 minuter.</p>
      <p>I 20/20-passen växlar du mellan 20 sekunders övning och 20 sekunders vila: 8 arbetsintervaller och 7 vilointervaller tar också 5 minuter. Du är klar efter det sista arbetsintervallet.</p>
      <h3>Lär känna övningarna och prova</h3>
      <p>På klubbträningen går vi igenom övningarna för dagarna fram till nästa träning och provar dem i förkortad form, så att ni känner till dem och vet vad ni ska tänka på.</p>
      <blockquote>Bara repetitioner med god teknik räknas. Tvinga aldrig fram en repetition. Välj en enklare variant i stället för att öka tempot om du är osäker.</blockquote>
        `
      }
    }
  },
  {
    tag: 2,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "Unterarmplank",
        dauer: "5 Minuten · 8 Arbeitsphasen",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>20 Sekunden Übung, danach 20 Sekunden Pause. Wiederhole das für 8 Arbeitsphasen mit 7 Pausen dazwischen. Nach der achten Arbeitsphase bist du fertig: insgesamt 5 Minuten.</p>
      <table class="training-table">
      <caption>Arbeitszeit pro Arbeitsphase</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Zeit</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Unterarme unter den Schultern aufsetzen, Beine nach hinten strecken und Körper von Kopf bis Ferse stabil halten. Bauch und Gesäß anspannen; Hüfte weder absenken noch hochschieben. Kopf, Schultern, Hüfte und Füße bilden eine Linie</p>
      <figure class="uebungsbild">
      <img src="Unterarmplank.png" alt="Unterarmplank – Halteposition" loading="lazy">
      <figcaption>Unterarmplank – Halteposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knie absetzen erlaubt</li>
      <li>
      <strong>U12 / U14:</strong> Füße enger; U14 optional Fuß kurz heben</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Seitenlinie stabil, Hüfte nicht absinken lassen</p>
      <p>Vereinfache die Position oder beende die Arbeitsphase früher, wenn du die Technik nicht halten kannst.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Forearm plank",
        dauer: "5 minutes · 8 work intervals",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Exercise for 20 seconds, then rest for 20 seconds. Complete 8 work intervals with 7 rest intervals between them. You are finished after the eighth work interval: 5 minutes in total.</p>
      <table class="training-table">
      <caption>Work time per interval</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Time</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your forearms under your shoulders, extend your legs behind you and keep your body stable from head to heels. Tighten your abdomen and glutes; do not let your hips sag or lift them too high. Your head, shoulders, hips and feet form a straight line.</p>
      <figure class="uebungsbild">
      <img src="Unterarmplank.png" alt="Forearm plank – Hold position" loading="lazy">
      <figcaption>Forearm plank – Hold position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> You may rest your knees on the floor</li>
      <li>
      <strong>U12 / U14:</strong> Feet closer together; U14 may briefly lift one foot</li>
      </ul>
      <h3>What matters</h3>
      <p>Keep your body aligned; do not let your hips sag</p>
      <p>Choose an easier position or end the work interval early if you cannot maintain good technique.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Underarmsplanka",
        dauer: "5 minuter · 8 arbetsintervaller",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Gör övningen i 20 sekunder och vila sedan i 20 sekunder. Gör 8 arbetsintervaller med 7 vilointervaller däremellan. Du är klar efter det åttonde arbetsintervallet: totalt 5 minuter.</p>
      <table class="training-table">
      <caption>Arbetstid per intervall</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Tid</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera underarmarna under axlarna, sträck benen bakåt och håll kroppen stabil från huvud till hälar. Spänn mage och säte. Låt inte höften sjunka eller skjutas upp. Huvud, axlar, höfter och fötter bildar en rak linje.</p>
      <figure class="uebungsbild">
      <img src="Unterarmplank.png" alt="Underarmsplanka – Hållposition" loading="lazy">
      <figcaption>Underarmsplanka – Hållposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Du får ha knäna i golvet</li>
      <li>
      <strong>U12 / U14:</strong> Fötterna närmare varandra; U14 kan kort lyfta en fot</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Håll kroppen i en rak linje och låt inte höften sjunka</p>
      <p>Välj en enklare position eller avsluta arbetsintervallet tidigare om du inte kan behålla god teknik.</p>
        `
      }
    }
  },
  {
    tag: 3,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "Rückwärtiger Stütz mit Armbeugen",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Hände hinter dem Körper aufsetzen, Brustbein anheben und Ellenbogen nach hinten beugen. Schultern tief halten; Bewegung kontrolliert und nur so tief ausführen, wie die Schulter stabil bleibt.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Rückwärtiger Stütz mit Armbeugen – 1. Startposition" loading="lazy">
      <figcaption>Rückwärtiger Stütz mit Armbeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Rückwärtiger Stütz mit Armbeugen – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Rückwärtiger Stütz mit Armbeugen – 2. Bewegung / Endposition</figcaption>
      </figure>
      <p>Die Bilder zeigen eine Variante am Stuhl. Für dieses Training gilt die Vorgabe: bevorzugt am Boden und ohne losen Stuhl ausführen.</p>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Gesäß am Boden oder nur leicht anheben</li>
      <li>
      <strong>U12 / U14:</strong> Beine weiter nach vorn; kontrolliert tiefer</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Ohne losen Stuhl; bevorzugt am Boden</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Reverse support dips",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your hands behind your body, lift your chest and bend your elbows backwards. Keep your shoulders down. Move with control and only lower yourself as far as you can while keeping your shoulders stable.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Reverse support dips – 1. Starting position" loading="lazy">
      <figcaption>Reverse support dips – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Reverse support dips – 2. Movement / end position" loading="lazy">
      <figcaption>Reverse support dips – 2. Movement / end position</figcaption>
      </figure>
      <p>The pictures show a chair variation. For this session, follow the instruction to work preferably on the floor and not use an unsecured chair.</p>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Keep your bottom on the floor or lift it only slightly</li>
      <li>
      <strong>U12 / U14:</strong> Extend your legs further forwards; lower yourself further with control</li>
      </ul>
      <h3>What matters</h3>
      <p>Do not use an unsecured chair; preferably work on the floor</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Omvända armhävningar",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera händerna bakom kroppen, lyft bröstet och böj armbågarna bakåt. Håll axlarna sänkta. Gör rörelsen kontrollerat och gå bara så djupt att axlarna fortfarande är stabila.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Omvända armhävningar – 1. Startposition" loading="lazy">
      <figcaption>Omvända armhävningar – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Omvända armhävningar – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Omvända armhävningar – 2. Rörelse / slutposition</figcaption>
      </figure>
      <p>Bilderna visar en variant med stol. För det här passet gäller instruktionen att helst göra övningen på golvet och inte använda en stol som kan glida eller välta.</p>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Ha sätet i golvet eller lyft det bara lite</li>
      <li>
      <strong>U12 / U14:</strong> Placera benen längre fram och gå djupare med kontroll</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Använd ingen stol som kan glida eller välta; gör helst övningen på golvet</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 4,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "Rückwärtige Ausfallschritte",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Aus dem aufrechten Stand einen Fuß nach hinten setzen und beide Knie beugen. Vorderes Knie in Richtung Fußspitze führen, Oberkörper aufrecht halten und Seiten abwechseln.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Rückwärtige Ausfallschritte – 1. Startposition" loading="lazy">
      <figcaption>Rückwärtige Ausfallschritte – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Rückwärtige Ausfallschritte – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Rückwärtige Ausfallschritte – 2. Bewegung / Endposition</figcaption>
      </figure>
      <p>Kehre in den Stand zurück und führe den nächsten Ausfallschritt mit dem anderen Bein aus.</p>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Bei Bedarf festhalten; kleine Schrittlänge</li>
      <li>
      <strong>U12 / U14:</strong> Kontrolliert tiefer; Seiten abwechseln</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Trainingstag: Übungen für 05.–08.12. üben</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Reverse lunges",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>From an upright stance, step one foot backwards and bend both knees. Keep the front knee pointing in the direction of your toes, keep your upper body upright and alternate sides.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Reverse lunges – 1. Starting position" loading="lazy">
      <figcaption>Reverse lunges – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Reverse lunges – 2. Movement / end position" loading="lazy">
      <figcaption>Reverse lunges – 2. Movement / end position</figcaption>
      </figure>
      <p>Return to standing and perform the next lunge with the other leg.</p>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Hold on for support if needed; take a short step</li>
      <li>
      <strong>U12 / U14:</strong> Lower yourself further with control; alternate sides</li>
      </ul>
      <h3>What matters</h3>
      <p>Training day: practise the exercises for 5–8 December</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Utfallssteg bakåt",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Stå upprätt, ta ett steg bakåt med ena foten och böj båda knäna. Låt det främre knät peka i samma riktning som tårna, håll överkroppen upprätt och växla sida.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Utfallssteg bakåt – 1. Startposition" loading="lazy">
      <figcaption>Utfallssteg bakåt – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Utfallssteg bakåt – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Utfallssteg bakåt – 2. Rörelse / slutposition</figcaption>
      </figure>
      <p>Återgå till stående och gör nästa utfallssteg med det andra benet.</p>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Håll i ett stöd vid behov och ta ett kort steg</li>
      <li>
      <strong>U12 / U14:</strong> Gå djupare med kontroll och växla sida</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Träningsdag: öva på övningarna för den 5–8 december</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 5,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "Seitlicher Plank",
        dauer: "5 Minuten · 8 Arbeitsphasen",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>20 Sekunden Übung, danach 20 Sekunden Pause. Wiederhole das für 8 Arbeitsphasen mit 7 Pausen dazwischen. Nach der achten Arbeitsphase bist du fertig: insgesamt 5 Minuten.</p>
      <table class="training-table">
      <caption>Arbeitszeit pro Arbeitsphase</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Zeit</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Unterarm unter der Schulter platzieren und Hüfte anheben. Kopf, Rumpf und Beine bilden eine Linie; nicht in der Schulter einsinken. Arbeitsseite nach jeder Runde wechseln.</p>
      <figure class="uebungsbild">
      <img src="Seitlicher Plank Halteposition.png" alt="Seitlicher Plank – Halteposition" loading="lazy">
      <figcaption>Seitlicher Plank – Halteposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Unteres Knie am Boden; Seite je Runde wechseln</li>
      <li>
      <strong>U12 / U14:</strong> Beine gestreckt; Seite je Runde wechseln</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Körper bildet eine gerade Linie</p>
      <p>Vereinfache die Position oder beende die Arbeitsphase früher, wenn du die Technik nicht halten kannst.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Side plank",
        dauer: "5 minutes · 8 work intervals",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Exercise for 20 seconds, then rest for 20 seconds. Complete 8 work intervals with 7 rest intervals between them. You are finished after the eighth work interval: 5 minutes in total.</p>
      <table class="training-table">
      <caption>Work time per interval</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Time</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your forearm under your shoulder and lift your hips. Your head, torso and legs form a straight line; do not sink into your shoulder. Switch working sides after each round.</p>
      <figure class="uebungsbild">
      <img src="Seitlicher Plank Halteposition.png" alt="Side plank – Hold position" loading="lazy">
      <figcaption>Side plank – Hold position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Lower knee on the floor; switch sides each round</li>
      <li>
      <strong>U12 / U14:</strong> Legs straight; switch sides each round</li>
      </ul>
      <h3>What matters</h3>
      <p>Your body forms a straight line</p>
      <p>Choose an easier position or end the work interval early if you cannot maintain good technique.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Sidoplanka",
        dauer: "5 minuter · 8 arbetsintervaller",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Gör övningen i 20 sekunder och vila sedan i 20 sekunder. Gör 8 arbetsintervaller med 7 vilointervaller däremellan. Du är klar efter det åttonde arbetsintervallet: totalt 5 minuter.</p>
      <table class="training-table">
      <caption>Arbetstid per intervall</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Tid</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera underarmen under axeln och lyft höften. Huvud, bål och ben bildar en rak linje. Sjunk inte ner i axeln. Byt arbetssida efter varje omgång.</p>
      <figure class="uebungsbild">
      <img src="Seitlicher Plank Halteposition.png" alt="Sidoplanka – Hållposition" loading="lazy">
      <figcaption>Sidoplanka – Hållposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Nedre knät i golvet; byt sida varje omgång</li>
      <li>
      <strong>U12 / U14:</strong> Raka ben; byt sida varje omgång</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Kroppen bildar en rak linje</p>
      <p>Välj en enklare position eller avsluta arbetsintervallet tidigare om du inte kan behålla god teknik.</p>
        `
      }
    }
  },
  {
    tag: 6,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "lateral jumps",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Seitlich von Bein zu Bein springen. Auf einem Bein weich und stabil landen, das andere Bein bleibt in der Luft. Knie kontrolliert beugen und anschließend zur Gegenseite abspringen.</p>
      <figure class="uebungsbild">
      <img src="Lateral Jumps start.png" alt="lateral jumps – 1. Startposition" loading="lazy">
      <figcaption>lateral jumps – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Lateral Jumps ende.png" alt="lateral jumps – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>lateral jumps – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Seitliche Schritte statt Sprünge</li>
      <li>
      <strong>U12 / U14:</strong> Kontrollierte seitliche Sprünge</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Jeder Schritt oder Sprung zählt</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Lateral jumps",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Jump sideways from one leg to the other. Land softly and steadily on one leg while the other stays in the air. Bend your knee with control, then push off towards the other side.</p>
      <figure class="uebungsbild">
      <img src="Lateral Jumps start.png" alt="Lateral jumps – 1. Starting position" loading="lazy">
      <figcaption>Lateral jumps – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Lateral Jumps ende.png" alt="Lateral jumps – 2. Movement / end position" loading="lazy">
      <figcaption>Lateral jumps – 2. Movement / end position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Side steps instead of jumps</li>
      <li>
      <strong>U12 / U14:</strong> Controlled sideways jumps</li>
      </ul>
      <h3>What matters</h3>
      <p>Each step or jump counts</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Sidohopp",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Hoppa i sidled från det ena benet till det andra. Landa mjukt och stabilt på ett ben medan det andra är i luften. Böj knät kontrollerat och hoppa sedan åt andra hållet.</p>
      <figure class="uebungsbild">
      <img src="Lateral Jumps start.png" alt="Sidohopp – 1. Startposition" loading="lazy">
      <figcaption>Sidohopp – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Lateral Jumps ende.png" alt="Sidohopp – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Sidohopp – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Sidosteg i stället för hopp</li>
      <li>
      <strong>U12 / U14:</strong> Kontrollerade hopp i sidled</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Varje steg eller hopp räknas</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 7,
    frei: false,
    texte: {
      de: {
        kategorie: "Grundlagen",
        titel: "Plank Up-and-down",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>In der hohen Plank-/Liegestützposition starten. Nacheinander einen Unterarm und dann den zweiten Unterarm ablegen. Anschließend Hand für Hand wieder in die hohe Plankposition hochdrücken. Bauch und Gesäß anspannen und das Becken möglichst ruhig halten.</p>
      <figure class="uebungsbild">
      <img src="Plank up and down start.png" alt="Plank Up-and-down – 1. Startposition" loading="lazy">
      <figcaption>Plank Up-and-down – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank up and donw ende.png" alt="Plank Up-and-down – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Plank Up-and-down – 2. Bewegung / Endposition</figcaption>
      </figure>
      <p>Drücke dich Hand für Hand wieder hoch. Absenken auf beide Unterarme und Hochdrücken zählen zusammen als eine Wiederholung. Wechsle den Startarm nach jeder Runde.</p>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Auf den Knien ausführen und die Füße weiter auseinanderstellen.</li>
      <li>
      <strong>U12 / U14:</strong> Mit gestreckten Beinen ausführen; Füße für eine höhere Schwierigkeit enger zusammenstellen.</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Eine Wiederholung umfasst das vollständige Absenken auf beide Unterarme und das Hochdrücken auf beide Hände. Den Startarm nach jeder Runde wechseln.</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Fundamentals",
        titel: "Up-and-down plank",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Start in a high plank / push-up position. Lower one forearm and then the other to the floor. Then push back up to a high plank, one hand at a time. Tighten your abdomen and glutes and keep your pelvis as still as possible.</p>
      <figure class="uebungsbild">
      <img src="Plank up and down start.png" alt="Up-and-down plank – 1. Starting position" loading="lazy">
      <figcaption>Up-and-down plank – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank up and donw ende.png" alt="Up-and-down plank – 2. Movement / end position" loading="lazy">
      <figcaption>Up-and-down plank – 2. Movement / end position</figcaption>
      </figure>
      <p>Push yourself back up one hand at a time. Lowering onto both forearms and pushing back up together count as one repetition. Change your leading arm after each round.</p>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Perform the exercise on your knees and place your feet wider apart.</li>
      <li>
      <strong>U12 / U14:</strong> Perform the exercise with straight legs; bring your feet closer together to make it harder.</li>
      </ul>
      <h3>What matters</h3>
      <p>One repetition consists of lowering all the way onto both forearms and pushing back up onto both hands. Change your leading arm after each round.</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Grunder",
        titel: "Planka upp och ner",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Börja i hög planka, som i en armhävningsposition. Sätt ner först den ena underarmen och sedan den andra. Tryck dig därefter upp till hög planka igen, en hand i taget. Spänn mage och säte och håll bäckenet så stilla som möjligt.</p>
      <figure class="uebungsbild">
      <img src="Plank up and down start.png" alt="Planka upp och ner – 1. Startposition" loading="lazy">
      <figcaption>Planka upp och ner – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank up and donw ende.png" alt="Planka upp och ner – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Planka upp och ner – 2. Rörelse / slutposition</figcaption>
      </figure>
      <p>Tryck dig upp igen, en hand i taget. Att gå ner på båda underarmarna och sedan upp igen räknas tillsammans som en repetition. Byt startarm efter varje omgång.</p>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Gör övningen på knä och placera fötterna bredare isär.</li>
      <li>
      <strong>U12 / U14:</strong> Gör övningen med raka ben. Placera fötterna närmare varandra för att göra den svårare.</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>En repetition består av att gå hela vägen ner på båda underarmarna och trycka sig upp på båda händerna igen. Byt startarm efter varje omgång.</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 8,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Wall Sit",
        dauer: "5 Minuten · 8 Arbeitsphasen",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>20 Sekunden Übung, danach 20 Sekunden Pause. Wiederhole das für 8 Arbeitsphasen mit 7 Pausen dazwischen. Nach der achten Arbeitsphase bist du fertig: insgesamt 5 Minuten.</p>
      <table class="training-table">
      <caption>Arbeitszeit pro Arbeitsphase</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Zeit</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Rücken an die Wand lehnen und in eine stabile Sitzposition absenken. Knie über den Füßen halten, Rücken an der Wand lassen und nicht mit den Händen auf den Oberschenkeln abstützen.</p>
      <figure class="uebungsbild">
      <img src="Wall Sit.png" alt="Wall Sit – Halteposition" loading="lazy">
      <figcaption>Wall Sit – Halteposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Etwas höher sitzen</li>
      <li>
      <strong>U12 / U14:</strong> Oberschenkel annähernd waagerecht; U14 Arme vor</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Trainingstag: Übungen für 09.–11.12. üben</p>
      <p>Vereinfache die Position oder beende die Arbeitsphase früher, wenn du die Technik nicht halten kannst.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Wall sit",
        dauer: "5 minutes · 8 work intervals",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Exercise for 20 seconds, then rest for 20 seconds. Complete 8 work intervals with 7 rest intervals between them. You are finished after the eighth work interval: 5 minutes in total.</p>
      <table class="training-table">
      <caption>Work time per interval</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Time</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Lean your back against a wall and lower yourself into a stable sitting position. Keep your knees above your feet and your back against the wall. Do not support yourself with your hands on your thighs.</p>
      <figure class="uebungsbild">
      <img src="Wall Sit.png" alt="Wall sit – Hold position" loading="lazy">
      <figcaption>Wall sit – Hold position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Sit slightly higher</li>
      <li>
      <strong>U12 / U14:</strong> Thighs nearly horizontal; U14 holds arms forwards</li>
      </ul>
      <h3>What matters</h3>
      <p>Training day: practise the exercises for 9–11 December</p>
      <p>Choose an easier position or end the work interval early if you cannot maintain good technique.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Jägarvila",
        dauer: "5 minuter · 8 arbetsintervaller",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Gör övningen i 20 sekunder och vila sedan i 20 sekunder. Gör 8 arbetsintervaller med 7 vilointervaller däremellan. Du är klar efter det åttonde arbetsintervallet: totalt 5 minuter.</p>
      <table class="training-table">
      <caption>Arbetstid per intervall</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Tid</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Luta ryggen mot en vägg och sjunk ner till en stabil sittposition. Håll knäna över fötterna och ryggen mot väggen. Stöd dig inte med händerna på låren.</p>
      <figure class="uebungsbild">
      <img src="Wall Sit.png" alt="Jägarvila – Hållposition" loading="lazy">
      <figcaption>Jägarvila – Hållposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Sitt lite högre</li>
      <li>
      <strong>U12 / U14:</strong> Låren nästan vågräta; U14 håller armarna framåt</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Träningsdag: öva på övningarna för den 9–11 december</p>
      <p>Välj en enklare position eller avsluta arbetsintervallet tidigare om du inte kan behålla god teknik.</p>
        `
      }
    }
  },
  {
    tag: 9,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Butterfly Sit-ups",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>In Rückenlage Fußsohlen zusammenlegen und Knie nach außen fallen lassen. Mit der Bauchmuskulatur aufrichten, Hände nach vorn zu Knien, Unterschenkeln oder Füßen führen und kontrolliert abrollen.</p>
      <figure class="uebungsbild">
      <img src="Butterfly sit up start.png" alt="Butterfly Sit-ups – 1. Startposition" loading="lazy">
      <figcaption>Butterfly Sit-ups – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Butterfly sit up Ende.png" alt="Butterfly Sit-ups – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Butterfly Sit-ups – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Hände berühren Knie oder Unterschenkel</li>
      <li>
      <strong>U12 / U14:</strong> Hände berühren Füße</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Fußsohlen zusammen, Knie nach außen</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Butterfly sit-ups",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Lie on your back with the soles of your feet together and your knees falling outwards. Use your abdominal muscles to sit up, reach your hands towards your knees, shins or feet, and roll back down with control.</p>
      <figure class="uebungsbild">
      <img src="Butterfly sit up start.png" alt="Butterfly sit-ups – 1. Starting position" loading="lazy">
      <figcaption>Butterfly sit-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Butterfly sit up Ende.png" alt="Butterfly sit-ups – 2. Movement / end position" loading="lazy">
      <figcaption>Butterfly sit-ups – 2. Movement / end position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Touch your knees or shins with your hands</li>
      <li>
      <strong>U12 / U14:</strong> Touch your feet with your hands</li>
      </ul>
      <h3>What matters</h3>
      <p>Soles of the feet together, knees outwards</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Situps med fotsulorna ihop",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Ligg på rygg med fotsulorna ihop och låt knäna falla ut åt sidorna. Res överkroppen med hjälp av magmusklerna, för händerna framåt mot knäna, underbenen eller fötterna och rulla kontrollerat ner igen.</p>
      <figure class="uebungsbild">
      <img src="Butterfly sit up start.png" alt="Situps med fotsulorna ihop – 1. Startposition" loading="lazy">
      <figcaption>Situps med fotsulorna ihop – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Butterfly sit up Ende.png" alt="Situps med fotsulorna ihop – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Situps med fotsulorna ihop – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Rör vid knäna eller underbenen med händerna</li>
      <li>
      <strong>U12 / U14:</strong> Rör vid fötterna med händerna</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Fotsulorna ihop, knäna ut åt sidorna</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 10,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Rückwärtiger Stütz mit Armbeugen",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>7</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Hände hinter dem Körper aufsetzen, Brustbein anheben und Ellenbogen nach hinten beugen. Schultern tief halten; Bewegung kontrolliert und nur so tief ausführen, wie die Schulter stabil bleibt.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Rückwärtiger Stütz mit Armbeugen – 1. Startposition" loading="lazy">
      <figcaption>Rückwärtiger Stütz mit Armbeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Rückwärtiger Stütz mit Armbeugen – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Rückwärtiger Stütz mit Armbeugen – 2. Bewegung / Endposition</figcaption>
      </figure>
      <p>Die Bilder zeigen eine Variante am Stuhl. Für dieses Training gilt die Vorgabe: bevorzugt am Boden und ohne losen Stuhl ausführen.</p>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Gesäß am Boden oder leicht angehoben</li>
      <li>
      <strong>U12 / U14:</strong> Beine weiter vor; kontrollierte Armbeugung</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Schultern weg von den Ohren</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Reverse support dips",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>7</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your hands behind your body, lift your chest and bend your elbows backwards. Keep your shoulders down. Move with control and only lower yourself as far as you can while keeping your shoulders stable.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Reverse support dips – 1. Starting position" loading="lazy">
      <figcaption>Reverse support dips – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Reverse support dips – 2. Movement / end position" loading="lazy">
      <figcaption>Reverse support dips – 2. Movement / end position</figcaption>
      </figure>
      <p>The pictures show a chair variation. For this session, follow the instruction to work preferably on the floor and not use an unsecured chair.</p>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Bottom on the floor or slightly lifted</li>
      <li>
      <strong>U12 / U14:</strong> Legs further forwards; bend your arms with control</li>
      </ul>
      <h3>What matters</h3>
      <p>Keep your shoulders away from your ears</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Omvända armhävningar",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>7</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera händerna bakom kroppen, lyft bröstet och böj armbågarna bakåt. Håll axlarna sänkta. Gör rörelsen kontrollerat och gå bara så djupt att axlarna fortfarande är stabila.</p>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz Start.png" alt="Omvända armhävningar – 1. Startposition" loading="lazy">
      <figcaption>Omvända armhävningar – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Stütz ende.png" alt="Omvända armhävningar – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Omvända armhävningar – 2. Rörelse / slutposition</figcaption>
      </figure>
      <p>Bilderna visar en variant med stol. För det här passet gäller instruktionen att helst göra övningen på golvet och inte använda en stol som kan glida eller välta.</p>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Sätet i golvet eller lätt lyft</li>
      <li>
      <strong>U12 / U14:</strong> Benen längre fram; böj armarna kontrollerat</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Håll axlarna borta från öronen</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 11,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Kosaken-Kniebeugen",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Breiter Stand, Gewicht auf eine Seite verlagern und das belastete Knie beugen; das andere Bein bleibt lang. Ferse am Boden halten, Knie und Fußspitze zeigen in dieselbe Richtung, Seiten wechseln.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Kosaken-Kniebeugen – 1. Startposition" loading="lazy">
      <figcaption>Kosaken-Kniebeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Ende rechtes Bein.png" alt="Kosaken-Kniebeugen – 2. Erste Seite" loading="lazy">
      <figcaption>Kosaken-Kniebeugen – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Kosaken-Kniebeugen – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Kosaken-Kniebeugen – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken kniebeuge Ende Linkes Bein.png" alt="Kosaken-Kniebeugen – 4. Zweite Seite" loading="lazy">
      <figcaption>Kosaken-Kniebeugen – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Seitliche Gewichtsverlagerung, geringe Tiefe</li>
      <li>
      <strong>U12 / U14:</strong> Größere Tiefe; Ferse bleibt am Boden</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Trainingstag: Übungen für 12.–15.12. üben</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Cossack squats",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Take a wide stance, shift your weight to one side and bend the supporting knee while the other leg stays straight. Keep your heel on the floor and your knee pointing in the same direction as your toes. Alternate sides.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Cossack squats – 1. Starting position" loading="lazy">
      <figcaption>Cossack squats – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Ende rechtes Bein.png" alt="Cossack squats – 2. First side" loading="lazy">
      <figcaption>Cossack squats – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Cossack squats – 3. Return to the starting position" loading="lazy">
      <figcaption>Cossack squats – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken kniebeuge Ende Linkes Bein.png" alt="Cossack squats – 4. Second side" loading="lazy">
      <figcaption>Cossack squats – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Shift your weight sideways with a shallow bend</li>
      <li>
      <strong>U12 / U14:</strong> Go deeper; keep your heel on the floor</li>
      </ul>
      <h3>What matters</h3>
      <p>Training day: practise the exercises for 12–15 December</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Kosackknäböj",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Stå brett, flytta vikten åt ena sidan och böj knät på det belastade benet medan det andra benet är rakt. Håll hälen i golvet och låt knät och tårna peka åt samma håll. Växla sida.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Kosackknäböj – 1. Startposition" loading="lazy">
      <figcaption>Kosackknäböj – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Ende rechtes Bein.png" alt="Kosackknäböj – 2. Första sidan" loading="lazy">
      <figcaption>Kosackknäböj – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Kosaken Kniebeuge Start.png" alt="Kosackknäböj – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Kosackknäböj – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kosaken kniebeuge Ende Linkes Bein.png" alt="Kosackknäböj – 4. Andra sidan" loading="lazy">
      <figcaption>Kosackknäböj – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Flytta vikten åt sidan och böj bara lite</li>
      <li>
      <strong>U12 / U14:</strong> Gå djupare och håll hälen i golvet</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Träningsdag: öva på övningarna för den 12–15 december</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 12,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Mountain Climbers",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>18</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Im hohen Stütz abwechselnd ein Knie nach vorn führen. Hände unter den Schultern, Bauch fest und Becken ruhig halten; jedes nach vorn geführte Knie zählt.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Mountain Climbers – 1. Startposition" loading="lazy">
      <figcaption>Mountain Climbers – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Ende rechtes Bein.png" alt="Mountain Climbers – 2. Erste Seite" loading="lazy">
      <figcaption>Mountain Climbers – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Mountain Climbers – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Mountain Climbers – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers ende linkes Bein.png" alt="Mountain Climbers – 4. Zweite Seite" loading="lazy">
      <figcaption>Mountain Climbers – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Langsam und kontrolliert</li>
      <li>
      <strong>U12 / U14:</strong> Zügig, Hüfte bleibt stabil</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Jedes nach vorn geführte Knie zählt</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Mountain climbers",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>18</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>From a high plank, bring one knee forwards at a time. Keep your hands under your shoulders, abdomen tight and pelvis still. Each knee brought forwards counts.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Mountain climbers – 1. Starting position" loading="lazy">
      <figcaption>Mountain climbers – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Ende rechtes Bein.png" alt="Mountain climbers – 2. First side" loading="lazy">
      <figcaption>Mountain climbers – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Mountain climbers – 3. Return to the starting position" loading="lazy">
      <figcaption>Mountain climbers – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers ende linkes Bein.png" alt="Mountain climbers – 4. Second side" loading="lazy">
      <figcaption>Mountain climbers – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Slow and controlled</li>
      <li>
      <strong>U12 / U14:</strong> Brisk pace, hips stay stable</li>
      </ul>
      <h3>What matters</h3>
      <p>Each knee brought forwards counts</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Bergsklättraren",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>18</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Utgå från hög planka och för fram ett knä i taget. Håll händerna under axlarna, magen spänd och bäckenet stilla. Varje knä som förs fram räknas.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Bergsklättraren – 1. Startposition" loading="lazy">
      <figcaption>Bergsklättraren – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Ende rechtes Bein.png" alt="Bergsklättraren – 2. Första sidan" loading="lazy">
      <figcaption>Bergsklättraren – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Mounten Climbers Start.png" alt="Bergsklättraren – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Bergsklättraren – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Mounten Climbers ende linkes Bein.png" alt="Bergsklättraren – 4. Andra sidan" loading="lazy">
      <figcaption>Bergsklättraren – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Långsamt och kontrollerat</li>
      <li>
      <strong>U12 / U14:</strong> Raskt tempo med stabil höft</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Varje knä som förs fram räknas</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 13,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Glute Bridge mit Beinheben",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Rückenlage, Knie gebeugt und beide Füße aufstellen. Hüfte anheben und stabil oben halten. Abwechselnd ein Bein anheben, bis Hüfte und Knie etwa 90° gebeugt sind. Becken dabei gerade und oben halten, nicht zur Seite kippen.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Glute Bridge mit Beinheben – 1. Startposition" loading="lazy">
      <figcaption>Glute Bridge mit Beinheben – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende rechtes Bein.png" alt="Glute Bridge mit Beinheben – 2. Erste Seite" loading="lazy">
      <figcaption>Glute Bridge mit Beinheben – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Glute Bridge mit Beinheben – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Glute Bridge mit Beinheben – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende linkes Bein.png" alt="Glute Bridge mit Beinheben – 4. Zweite Seite" loading="lazy">
      <figcaption>Glute Bridge mit Beinheben – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Langsam wechseln; bei Bedarf Hüfte zwischen den Wiederholungen kurz absetzen.</li>
      <li>
      <strong>U12 / U14:</strong> Hüfte während der gesamten Runde oben halten; Beinwechsel ohne Absetzen.</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Jeder Beinheber zählt als 1 Wiederholung. Seiten abwechseln.</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Glute bridge with alternating leg lifts",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Lie on your back with your knees bent and both feet on the floor. Lift your hips and hold them steady. Lift one leg at a time until the hip and knee are bent to about 90°. Keep your pelvis level and raised without tilting sideways.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Glute bridge with alternating leg lifts – 1. Starting position" loading="lazy">
      <figcaption>Glute bridge with alternating leg lifts – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende rechtes Bein.png" alt="Glute bridge with alternating leg lifts – 2. First side" loading="lazy">
      <figcaption>Glute bridge with alternating leg lifts – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Glute bridge with alternating leg lifts – 3. Return to the starting position" loading="lazy">
      <figcaption>Glute bridge with alternating leg lifts – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende linkes Bein.png" alt="Glute bridge with alternating leg lifts – 4. Second side" loading="lazy">
      <figcaption>Glute bridge with alternating leg lifts – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Alternate slowly; if needed, briefly lower your hips between repetitions.</li>
      <li>
      <strong>U12 / U14:</strong> Keep your hips raised throughout the round; change legs without lowering them.</li>
      </ul>
      <h3>What matters</h3>
      <p>Each leg lift counts as 1 repetition. Alternate sides.</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Höftlyft med växelvisa benlyft",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Ligg på rygg med böjda knän och båda fötterna i golvet. Lyft höften och håll den stabilt uppe. Lyft ett ben i taget tills höften och knät är böjda ungefär 90°. Håll bäckenet rakt och högt utan att tippa åt sidan.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Höftlyft med växelvisa benlyft – 1. Startposition" loading="lazy">
      <figcaption>Höftlyft med växelvisa benlyft – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende rechtes Bein.png" alt="Höftlyft med växelvisa benlyft – 2. Första sidan" loading="lazy">
      <figcaption>Höftlyft med växelvisa benlyft – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben Start.png" alt="Höftlyft med växelvisa benlyft – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Höftlyft med växelvisa benlyft – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Glut bridge mit beinheben ende linkes Bein.png" alt="Höftlyft med växelvisa benlyft – 4. Andra sidan" loading="lazy">
      <figcaption>Höftlyft med växelvisa benlyft – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Växla långsamt. Sänk vid behov höften kort mellan repetitionerna.</li>
      <li>
      <strong>U12 / U14:</strong> Håll höften uppe under hela omgången och byt ben utan att sänka höften.</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Varje benlyft räknas som 1 repetition. Växla sida.</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 14,
    frei: false,
    texte: {
      de: {
        kategorie: "Stabilität",
        titel: "Ellenbogen und Knie zusammenführen",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Aufrecht stehen und abwechselnd Knie und gegenüberliegenden Ellenbogen vor dem Körper zusammenführen. Standbein stabil halten und die Drehung kontrolliert aus dem Rumpf ausführen.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Ellenbogen und Knie zusammenführen – 1. Startposition" loading="lazy">
      <figcaption>Ellenbogen und Knie zusammenführen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Ende linker arm rechtes Bein.png" alt="Ellenbogen und Knie zusammenführen – 2. Erste Seite" loading="lazy">
      <figcaption>Ellenbogen und Knie zusammenführen – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Ellenbogen und Knie zusammenführen – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Ellenbogen und Knie zusammenführen – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen knie Ende rechter arm linkes Bein.png" alt="Ellenbogen und Knie zusammenführen – 4. Zweite Seite" loading="lazy">
      <figcaption>Ellenbogen und Knie zusammenführen – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Hand zum Knie oder ohne starke Drehung</li>
      <li>
      <strong>U12 / U14:</strong> Ellenbogen zum gegenüberliegenden Knie</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Gesamtzahl, Seiten abwechseln</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Stability",
        titel: "Standing elbow-to-knee crunches",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Stand upright and alternately bring a knee and the opposite elbow together in front of your body. Keep your supporting leg stable and rotate your torso with control.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Standing elbow-to-knee crunches – 1. Starting position" loading="lazy">
      <figcaption>Standing elbow-to-knee crunches – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Ende linker arm rechtes Bein.png" alt="Standing elbow-to-knee crunches – 2. First side" loading="lazy">
      <figcaption>Standing elbow-to-knee crunches – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Standing elbow-to-knee crunches – 3. Return to the starting position" loading="lazy">
      <figcaption>Standing elbow-to-knee crunches – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen knie Ende rechter arm linkes Bein.png" alt="Standing elbow-to-knee crunches – 4. Second side" loading="lazy">
      <figcaption>Standing elbow-to-knee crunches – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Bring your hand to your knee, or reduce the rotation</li>
      <li>
      <strong>U12 / U14:</strong> Bring your elbow to the opposite knee</li>
      </ul>
      <h3>What matters</h3>
      <p>Total repetitions, alternating sides</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Stabilitet",
        titel: "Stående armbåge mot knä",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>10</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>12</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Stå upprätt och för växelvis ihop ett knä och motsatt armbåge framför kroppen. Håll stödbenet stabilt och vrid bålen kontrollerat.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Stående armbåge mot knä – 1. Startposition" loading="lazy">
      <figcaption>Stående armbåge mot knä – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Ende linker arm rechtes Bein.png" alt="Stående armbåge mot knä – 2. Första sidan" loading="lazy">
      <figcaption>Stående armbåge mot knä – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Ellenbogen Knie Start.png" alt="Stående armbåge mot knä – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Stående armbåge mot knä – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ellenbogen knie Ende rechter arm linkes Bein.png" alt="Stående armbåge mot knä – 4. Andra sidan" loading="lazy">
      <figcaption>Stående armbåge mot knä – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> För handen mot knät eller vrid mindre</li>
      <li>
      <strong>U12 / U14:</strong> För armbågen mot motsatt knä</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Totalt antal repetitioner, växla sida</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 15,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Plank Shoulder Taps",
        dauer: "5 Minuten · 8 Arbeitsphasen",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>20 Sekunden Übung, danach 20 Sekunden Pause. Wiederhole das für 8 Arbeitsphasen mit 7 Pausen dazwischen. Nach der achten Arbeitsphase bist du fertig: insgesamt 5 Minuten.</p>
      <table class="training-table">
      <caption>Arbeitszeit pro Arbeitsphase</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Zeit</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>In der hohen Plank-/Liegestützposition starten. Abwechselnd mit einer Hand die diagonal gegenüberliegende Schulter berühren. Bauch und Gesäß anspannen, Becken möglichst ruhig und parallel zum Boden halten. Füße bleiben am Boden.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Plank Shoulder Taps – 1. Startposition" loading="lazy">
      <figcaption>Plank Shoulder Taps – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps ende rechter Arm.png" alt="Plank Shoulder Taps – 2. Erste Seite" loading="lazy">
      <figcaption>Plank Shoulder Taps – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Plank Shoulder Taps – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Plank Shoulder Taps – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank shoulder Tabs ende linker arm.png" alt="Plank Shoulder Taps – 4. Zweite Seite" loading="lazy">
      <figcaption>Plank Shoulder Taps – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Füße weiter auseinander für mehr Stabilität; bei Bedarf auf den Knien.</li>
      <li>
      <strong>U12 / U14:</strong> Füße zunehmend enger zusammenstellen, ohne dass das Becken beim Schulterkontakt rotiert.</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Langsam und kontrolliert wechseln. Qualität und ruhiges Becken sind wichtiger als die Anzahl der Shoulder Taps.</p>
      <p>Vereinfache die Position oder beende die Arbeitsphase früher, wenn du die Technik nicht halten kannst.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "Plank shoulder taps",
        dauer: "5 minutes · 8 work intervals",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Exercise for 20 seconds, then rest for 20 seconds. Complete 8 work intervals with 7 rest intervals between them. You are finished after the eighth work interval: 5 minutes in total.</p>
      <table class="training-table">
      <caption>Work time per interval</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Time</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Start in a high plank / push-up position. Alternately touch the opposite shoulder with one hand. Tighten your abdomen and glutes, keeping your pelvis as still and parallel to the floor as possible. Your feet stay on the floor.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Plank shoulder taps – 1. Starting position" loading="lazy">
      <figcaption>Plank shoulder taps – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps ende rechter Arm.png" alt="Plank shoulder taps – 2. First side" loading="lazy">
      <figcaption>Plank shoulder taps – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Plank shoulder taps – 3. Return to the starting position" loading="lazy">
      <figcaption>Plank shoulder taps – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank shoulder Tabs ende linker arm.png" alt="Plank shoulder taps – 4. Second side" loading="lazy">
      <figcaption>Plank shoulder taps – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Place your feet wider apart for stability; use your knees if needed.</li>
      <li>
      <strong>U12 / U14:</strong> Gradually bring your feet closer together without rotating your pelvis when touching your shoulder.</li>
      </ul>
      <h3>What matters</h3>
      <p>Alternate slowly and with control. Good technique and a still pelvis matter more than the number of shoulder taps.</p>
      <p>Choose an easier position or end the work interval early if you cannot maintain good technique.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Planka med axelklapp",
        dauer: "5 minuter · 8 arbetsintervaller",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Gör övningen i 20 sekunder och vila sedan i 20 sekunder. Gör 8 arbetsintervaller med 7 vilointervaller däremellan. Du är klar efter det åttonde arbetsintervallet: totalt 5 minuter.</p>
      <table class="training-table">
      <caption>Arbetstid per intervall</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Tid</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Börja i hög planka, som i en armhävningsposition. Rör växelvis vid motsatt axel med ena handen. Spänn mage och säte och håll bäckenet så stilla och parallellt med golvet som möjligt. Fötterna stannar i golvet.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Planka med axelklapp – 1. Startposition" loading="lazy">
      <figcaption>Planka med axelklapp – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps ende rechter Arm.png" alt="Planka med axelklapp – 2. Första sidan" loading="lazy">
      <figcaption>Planka med axelklapp – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Plank Shoulder Taps start.png" alt="Planka med axelklapp – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Planka med axelklapp – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank shoulder Tabs ende linker arm.png" alt="Planka med axelklapp – 4. Andra sidan" loading="lazy">
      <figcaption>Planka med axelklapp – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Placera fötterna bredare isär för bättre stabilitet. Gör övningen på knä vid behov.</li>
      <li>
      <strong>U12 / U14:</strong> Placera fötterna gradvis närmare varandra utan att bäckenet roterar när du rör vid axeln.</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Växla långsamt och kontrollerat. God teknik och ett stilla bäcken är viktigare än antalet axelklappar.</p>
      <p>Välj en enklare position eller avsluta arbetsintervallet tidigare om du inte kan behålla god teknik.</p>
        `
      }
    }
  },
  {
    tag: 16,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Kniebeugen",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Füße etwa schulterbreit stellen, Hüfte nach hinten unten führen und Knie in Richtung Fußspitzen bewegen. Fersen am Boden, Brust aufrecht und Rücken neutral halten.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Kniebeugen – 1. Startposition" loading="lazy">
      <figcaption>Kniebeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Kniebeugen – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Kniebeugen – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Moderate Tiefe, Arme nach vorn</li>
      <li>
      <strong>U12 / U14:</strong> Tiefe kontrollieren; U14 kurze Pause unten</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Zielübung: Qualität vor Tiefe und Tempo</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "Squats",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your feet about shoulder-width apart, move your hips back and down, and let your knees follow the direction of your toes. Keep your heels on the floor, chest upright and back neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Squats – 1. Starting position" loading="lazy">
      <figcaption>Squats – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Squats – 2. Movement / end position" loading="lazy">
      <figcaption>Squats – 2. Movement / end position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Moderate depth, arms forwards</li>
      <li>
      <strong>U12 / U14:</strong> Control the depth; U14 briefly pauses at the bottom</li>
      </ul>
      <h3>What matters</h3>
      <p>Competition exercise: technique before depth and speed</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Knäböj",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera fötterna ungefär axelbrett, för höften bakåt och nedåt och låt knäna följa tårnas riktning. Håll hälarna i golvet, bröstet upprätt och ryggen neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Knäböj – 1. Startposition" loading="lazy">
      <figcaption>Knäböj – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Knäböj – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Knäböj – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Måttligt djup, armarna framåt</li>
      <li>
      <strong>U12 / U14:</strong> Kontrollera djupet; U14 gör en kort paus i bottenläget</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Tävlingsövning: teknik före djup och tempo</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 17,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Plank mit abwechselndem Beinheben",
        dauer: "5 Minuten · 8 Arbeitsphasen",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>20 Sekunden Übung, danach 20 Sekunden Pause. Wiederhole das für 8 Arbeitsphasen mit 7 Pausen dazwischen. Nach der achten Arbeitsphase bist du fertig: insgesamt 5 Minuten.</p>
      <table class="training-table">
      <caption>Arbeitszeit pro Arbeitsphase</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Zeit</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Im Unterarmplank abwechselnd ein gestrecktes Bein leicht anheben. Becken parallel zum Boden halten, Bauch und Gesäß anspannen und nicht ins Hohlkreuz ausweichen.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Plank mit abwechselndem Beinheben – 1. Startposition" loading="lazy">
      <figcaption>Plank mit abwechselndem Beinheben – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit Beinheben ende rechtes BEin.png" alt="Plank mit abwechselndem Beinheben – 2. Erste Seite" loading="lazy">
      <figcaption>Plank mit abwechselndem Beinheben – 2. Erste Seite</figcaption>
      </figure>
      <p>Kehre kontrolliert in die Startposition zurück. Danach folgt die andere Seite.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Plank mit abwechselndem Beinheben – 3. Zurück in die Startposition" loading="lazy">
      <figcaption>Plank mit abwechselndem Beinheben – 3. Zurück in die Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit BEinheben ende linkes Bein.png" alt="Plank mit abwechselndem Beinheben – 4. Zweite Seite" loading="lazy">
      <figcaption>Plank mit abwechselndem Beinheben – 4. Zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knie am Boden, Bein nach hinten strecken</li>
      <li>
      <strong>U12 / U14:</strong> Beine gestreckt; Füße bei U14 enger</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Langsam wechseln, Becken bleibt ruhig</p>
      <p>Vereinfache die Position oder beende die Arbeitsphase früher, wenn du die Technik nicht halten kannst.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "Plank with alternating leg lifts",
        dauer: "5 minutes · 8 work intervals",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Exercise for 20 seconds, then rest for 20 seconds. Complete 8 work intervals with 7 rest intervals between them. You are finished after the eighth work interval: 5 minutes in total.</p>
      <table class="training-table">
      <caption>Work time per interval</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Time</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>From a forearm plank, slightly lift one straight leg at a time. Keep your pelvis parallel to the floor, tighten your abdomen and glutes, and avoid arching your lower back.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Plank with alternating leg lifts – 1. Starting position" loading="lazy">
      <figcaption>Plank with alternating leg lifts – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit Beinheben ende rechtes BEin.png" alt="Plank with alternating leg lifts – 2. First side" loading="lazy">
      <figcaption>Plank with alternating leg lifts – 2. First side</figcaption>
      </figure>
      <p>Return to the starting position with control. Then repeat on the other side.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Plank with alternating leg lifts – 3. Return to the starting position" loading="lazy">
      <figcaption>Plank with alternating leg lifts – 3. Return to the starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit BEinheben ende linkes Bein.png" alt="Plank with alternating leg lifts – 4. Second side" loading="lazy">
      <figcaption>Plank with alternating leg lifts – 4. Second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knees on the floor, extend a leg backwards</li>
      <li>
      <strong>U12 / U14:</strong> Legs straight; U14 brings feet closer together</li>
      </ul>
      <h3>What matters</h3>
      <p>Alternate slowly, keeping your pelvis still</p>
      <p>Choose an easier position or end the work interval early if you cannot maintain good technique.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Planka med växelvisa benlyft",
        dauer: "5 minuter · 8 arbetsintervaller",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Gör övningen i 20 sekunder och vila sedan i 20 sekunder. Gör 8 arbetsintervaller med 7 vilointervaller däremellan. Du är klar efter det åttonde arbetsintervallet: totalt 5 minuter.</p>
      <table class="training-table">
      <caption>Arbetstid per intervall</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Tid</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>20 s</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>20 s</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Utgå från underarmsplanka och lyft växelvis ett rakt ben lite grann. Håll bäckenet parallellt med golvet, spänn mage och säte och undvik att svanka.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Planka med växelvisa benlyft – 1. Startposition" loading="lazy">
      <figcaption>Planka med växelvisa benlyft – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit Beinheben ende rechtes BEin.png" alt="Planka med växelvisa benlyft – 2. Första sidan" loading="lazy">
      <figcaption>Planka med växelvisa benlyft – 2. Första sidan</figcaption>
      </figure>
      <p>Återgå kontrollerat till startpositionen. Gör sedan samma sak på andra sidan.</p>
      <figure class="uebungsbild">
      <img src="Plank mit beinheben Start.png" alt="Planka med växelvisa benlyft – 3. Tillbaka till startpositionen" loading="lazy">
      <figcaption>Planka med växelvisa benlyft – 3. Tillbaka till startpositionen</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Plank mit BEinheben ende linkes Bein.png" alt="Planka med växelvisa benlyft – 4. Andra sidan" loading="lazy">
      <figcaption>Planka med växelvisa benlyft – 4. Andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knäna i golvet, sträck ett ben bakåt</li>
      <li>
      <strong>U12 / U14:</strong> Raka ben; U14 placerar fötterna närmare varandra</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Växla långsamt och håll bäckenet stilla</p>
      <p>Välj en enklare position eller avsluta arbetsintervallet tidigare om du inte kan behålla god teknik.</p>
        `
      }
    }
  },
  {
    tag: 18,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Klappmesser",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>In Rückenlage Arme und Beine möglichst gestreckt anheben, bis Hände und Füße sich über dem Körper nähern oder berühren. Bewegung aus der Rumpfmitte führen, nicht schwingen und kontrolliert absenken.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Klappmesser – 1. Startposition" loading="lazy">
      <figcaption>Klappmesser – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Klappmesser – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Klappmesser – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knie angewinkelt, Hände zu den Knien</li>
      <li>
      <strong>U12 / U14:</strong> U12 möglichst gestreckt; U14 Arme und Beine gestreckt</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Trainingstag: Übungen 19.–21.12. und Wettbewerb üben</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "V-ups",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Lie on your back and raise your arms and legs, keeping them as straight as possible, until your hands and feet approach or touch above your body. Move from your core, without swinging, and lower yourself with control.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="V-ups – 1. Starting position" loading="lazy">
      <figcaption>V-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="V-ups – 2. Movement / end position" loading="lazy">
      <figcaption>V-ups – 2. Movement / end position</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Knees bent, hands towards knees</li>
      <li>
      <strong>U12 / U14:</strong> U12 as straight as possible; U14 with straight arms and legs</li>
      </ul>
      <h3>What matters</h3>
      <p>Training day: practise the exercises for 19–21 December and the competition</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Fällkniven",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>5</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Ligg på rygg och lyft armar och ben så raka som möjligt tills händer och fötter närmar sig eller rör vid varandra ovanför kroppen. Låt rörelsen komma från bålen, undvik att svinga och sänk kontrollerat.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Fällkniven – 1. Startposition" loading="lazy">
      <figcaption>Fällkniven – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Fällkniven – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Fällkniven – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Böjda knän, händerna mot knäna</li>
      <li>
      <strong>U12 / U14:</strong> U12 så raka som möjligt; U14 med raka armar och ben</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Träningsdag: öva på övningarna för den 19–21 december och inför tävlingen</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 19,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Ausfallschritte / Sprungausfallschritte",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Aus dem Stand abwechselnd in den Ausfallschritt gehen. Bei der Sprungvariante Beine in der Luft wechseln und weich landen; Knie stabil halten und nur springen, wenn die normale Variante sicher ist.</p>
      <h3>Normale Variante</h3>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Rückwärtige Ausfallschritte – 1. Startposition" loading="lazy">
      <figcaption>Rückwärtige Ausfallschritte – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Rückwärtige Ausfallschritte – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Rückwärtige Ausfallschritte – 2. Bewegung / Endposition</figcaption>
      </figure>
      <p>Kehre in den Stand zurück und führe den nächsten Ausfallschritt mit dem anderen Bein aus.</p>
      <h3>Sprungvariante für U14</h3>
      <p>Nur bei sicherer Technik: Wechsle die Beine in der Luft und lande weich.</p>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Start.png" alt="Sprungausfallschritt – erste Seite" loading="lazy">
      <figcaption>Sprungausfallschritt – erste Seite</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Ende.png" alt="Sprungausfallschritt – zweite Seite" loading="lazy">
      <figcaption>Sprungausfallschritt – zweite Seite</figcaption>
      </figure>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Normale rückwärtige Ausfallschritte</li>
      <li>
      <strong>U12 / U14:</strong> U12 normal; U14 gesprungen nur bei sicherer Technik</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Gesamtzahl, Seiten abwechseln</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "Lunges / jumping lunges",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>From standing, alternate lunges. In the jumping variation, switch legs in the air and land softly. Keep your knees stable and only jump if you can perform the regular variation with good control.</p>
      <h3>Regular variation</h3>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Reverse lunges – 1. Starting position" loading="lazy">
      <figcaption>Reverse lunges – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Reverse lunges – 2. Movement / end position" loading="lazy">
      <figcaption>Reverse lunges – 2. Movement / end position</figcaption>
      </figure>
      <p>Return to standing and perform the next lunge with the other leg.</p>
      <h3>Jumping variation for U14</h3>
      <p>Only with good control: switch legs in the air and land softly.</p>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Start.png" alt="Jumping lunge – first side" loading="lazy">
      <figcaption>Jumping lunge – first side</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Ende.png" alt="Jumping lunge – second side" loading="lazy">
      <figcaption>Jumping lunge – second side</figcaption>
      </figure>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Regular reverse lunges</li>
      <li>
      <strong>U12 / U14:</strong> U12 regular; U14 jumping only with good technique</li>
      </ul>
      <h3>What matters</h3>
      <p>Total repetitions, alternating sides</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Utfallssteg / utfallshopp",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>6</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>8</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>10</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Gör växelvisa utfallssteg från stående. I hoppvarianten byter du ben i luften och landar mjukt. Håll knäna stabila och hoppa bara om du behärskar den vanliga varianten med god kontroll.</p>
      <h3>Vanlig variant</h3>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Start.png" alt="Utfallssteg bakåt – 1. Startposition" loading="lazy">
      <figcaption>Utfallssteg bakåt – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Rückwärtiger Ausfallschritt Ende.png" alt="Utfallssteg bakåt – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Utfallssteg bakåt – 2. Rörelse / slutposition</figcaption>
      </figure>
      <p>Återgå till stående och gör nästa utfallssteg med det andra benet.</p>
      <h3>Hoppvariant för U14</h3>
      <p>Bara med god kontroll: byt ben i luften och landa mjukt.</p>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Start.png" alt="Utfallshopp – första sidan" loading="lazy">
      <figcaption>Utfallshopp – första sidan</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Ausfallschritt Ende.png" alt="Utfallshopp – andra sidan" loading="lazy">
      <figcaption>Utfallshopp – andra sidan</figcaption>
      </figure>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> Vanliga utfallssteg bakåt</li>
      <li>
      <strong>U12 / U14:</strong> U12 vanlig variant; U14 med hopp bara vid säker teknik</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Totalt antal repetitioner, växla sida</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 20,
    frei: false,
    texte: {
      de: {
        kategorie: "Zielvorbereitung",
        titel: "Liegestütze",
        dauer: "5 Minuten · 10 Runden",
        material: "",
        inhalt: `
      <h3>Vor dem Start</h3>
      <p>Optional, aber empfohlen: Wärme dich zusätzlich 1–2 Minuten auf. Laufe locker auf der Stelle, kreise die Arme und mobilisiere Hüfte, Knie und Sprunggelenke. Das Aufwärmen zählt nicht zu den 5 Minuten Training.</p>
      <h3>Dein Ablauf</h3>
      <p>Starte alle 30 Sekunden eine neue Runde. Mache die Wiederholungen für deine Altersklasse; die Restzeit bis zur nächsten Runde ist Pause. Insgesamt machst du 10 Runden in 5 Minuten.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Anzahl</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>So geht die Übung</h3>
      <p>Hände etwas breiter als schulterbreit aufsetzen und Körper als Linie halten. Brust kontrolliert absenken, Ellenbogen schräg nach hinten führen bis die Brust vollständig den Boden berührt. Hände kurz vom Boden abheben, wieder aufsetzen und den gesamten Körper mit Körperspannung zurück in die Liegestützposition drücken. Hüfte und Oberkörper bewegen sich dabei als Einheit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Liegestütze – 1. Startposition" loading="lazy">
      <figcaption>Liegestütze – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen" loading="lazy">
      <figcaption>Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen</figcaption>
      </figure>
      <p>Setze die Hände wieder auf und drücke den gesamten Körper mit Körperspannung zurück in die Startposition. Hüfte und Oberkörper bewegen sich als Einheit.</p>
      <h3>Deine Variante</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> U8 erhöht/Knie; U10 Knie oder normal</li>
      <li>
      <strong>U12 / U14:</strong> Normale Liegestütze; bei Technikverlust vereinfachen</li>
      </ul>
      <h3>Darauf kommt es an</h3>
      <p>Zielübung, keine erzwungenen Wiederholungen</p>
      <p>Bei Technikverlust wähle eine leichtere Variante oder setze notfalls eine Runde aus. Die Wiederholungszahl soll über alle 10 Runden sauber möglich sein.</p>
        `
      },
      en: {
        kategorie: "Preparing for the goal",
        titel: "Push-ups",
        dauer: "5 minutes · 10 rounds",
        material: "",
        inhalt: `
      <h3>Before you start</h3>
      <p>Optional but recommended: add a 1–2-minute warm-up. Jog gently on the spot, circle your arms and mobilise your hips, knees and ankles. The warm-up is not included in the 5 minutes of training.</p>
      <h3>Your session</h3>
      <p>Start a new round every 30 seconds. Complete the repetitions for your age group, then rest until the next round starts. Complete 10 rounds in 5 minutes.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Repetitions</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>How to do the exercise</h3>
      <p>Place your hands slightly wider than shoulder-width apart and keep your body in a straight line. Lower your chest with control, bending your elbows diagonally backwards until your chest fully touches the floor. Briefly lift your hands off the floor, put them back down and push your whole body back to the push-up position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Push-ups – 1. Starting position" loading="lazy">
      <figcaption>Push-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Push-ups – 2. Lower your chest to the floor and briefly lift your hands" loading="lazy">
      <figcaption>Push-ups – 2. Lower your chest to the floor and briefly lift your hands</figcaption>
      </figure>
      <p>Put your hands back down and push your whole body back to the starting position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <h3>Your variation</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> U8 with hands elevated or on knees; U10 on knees or regular</li>
      <li>
      <strong>U12 / U14:</strong> Regular push-ups; use an easier variation if technique deteriorates</li>
      </ul>
      <h3>What matters</h3>
      <p>Competition exercise, no forced repetitions</p>
      <p>If your technique deteriorates, choose an easier variation or skip a round if necessary. You should be able to complete the repetitions with good technique throughout all 10 rounds.</p>
        `
      },
      sv: {
        kategorie: "Förberedelse inför målet",
        titel: "Armhävningar",
        dauer: "5 minuter · 10 omgångar",
        material: "",
        inhalt: `
      <h3>Innan du börjar</h3>
      <p>Frivilligt men rekommenderat: värm upp i ytterligare 1–2 minuter. Jogga lugnt på stället, gör armcirklar och mjuka upp höfter, knän och fotleder. Uppvärmningen ingår inte i de 5 minuternas träning.</p>
      <h3>Ditt pass</h3>
      <p>Börja en ny omgång var 30:e sekund. Gör repetitionerna för din åldersklass och vila sedan tills nästa omgång börjar. Gör totalt 10 omgångar på 5 minuter.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Antal</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>3</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>4</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>5</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>6</td>
      </tr>
      </tbody>
      </table>
      <h3>Så gör du övningen</h3>
      <p>Placera händerna lite bredare än axelbrett och håll kroppen i en rak linje. Sänk bröstet kontrollerat och för armbågarna snett bakåt tills bröstet helt nuddar golvet. Lyft händerna kort från golvet, sätt ner dem igen och tryck hela kroppen tillbaka till armhävningspositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Armhävningar – 1. Startposition" loading="lazy">
      <figcaption>Armhävningar – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet" loading="lazy">
      <figcaption>Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet</figcaption>
      </figure>
      <p>Sätt ner händerna igen och tryck hela kroppen tillbaka till startpositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <h3>Din variant</h3>
      <ul>
      <li>
      <strong>U8 / U10:</strong> U8 med händerna på en upphöjning eller på knä; U10 på knä eller vanlig variant</li>
      <li>
      <strong>U12 / U14:</strong> Vanliga armhävningar; välj en enklare variant om tekniken försämras</li>
      </ul>
      <h3>Att tänka på</h3>
      <p>Tävlingsövning, inga framtvingade repetitioner</p>
      <p>Om tekniken försämras, välj en enklare variant eller hoppa över en omgång vid behov. Du ska kunna göra repetitionerna med god teknik under alla 10 omgångar.</p>
        `
      }
    }
  },
  {
    tag: 21,
    frei: false,
    texte: {
      de: {
        kategorie: "Entlastung",
        titel: "Leichter Technikdurchlauf",
        dauer: "Technik · je Übung 2 Runden à 30 Sekunden",
        material: "",
        inhalt: `
      <p>Je zwei lockere Runden Liegestütze, Kniebeugen und Klappmesser mit Pausen. Nur Bewegungsablauf und Wettkampfvariante prüfen; keine Erschöpfung und keine Maximalversuche.</p>
      <h3>Dein Ablauf</h3>
      <p>Je Übung zwei lockere Runden: 30 Sekunden Arbeitsphase, danach 30 Sekunden Pause. Es geht um den Bewegungsablauf, nicht um möglichst viele Wiederholungen.</p>
      <table class="training-table">
      <caption>Wiederholungen pro Runde</caption>
      <thead>
      <tr>
      <th scope="col">Altersklasse</th>
      <th scope="col">Liegestütze</th>
      <th scope="col">Kniebeugen</th>
      <th scope="col">Klappmesser</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>1</td>
      <td>3</td>
      <td>1</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>2</td>
      <td>3</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>2</td>
      <td>4</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>3</td>
      <td>5</td>
      <td>3</td>
      </tr>
      </tbody>
      </table>
      <h3>Liegestütze</h3>
      <p>Hände etwas breiter als schulterbreit aufsetzen und Körper als Linie halten. Brust kontrolliert absenken, Ellenbogen schräg nach hinten führen bis die Brust vollständig den Boden berührt. Hände kurz vom Boden abheben, wieder aufsetzen und den gesamten Körper mit Körperspannung zurück in die Liegestützposition drücken. Hüfte und Oberkörper bewegen sich dabei als Einheit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Liegestütze – 1. Startposition" loading="lazy">
      <figcaption>Liegestütze – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen" loading="lazy">
      <figcaption>Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen</figcaption>
      </figure>
      <p>Setze die Hände wieder auf und drücke den gesamten Körper mit Körperspannung zurück in die Startposition. Hüfte und Oberkörper bewegen sich als Einheit.</p>
      <h3>Kniebeugen</h3>
      <p>Füße etwa schulterbreit stellen, Hüfte nach hinten unten führen und Knie in Richtung Fußspitzen bewegen. Fersen am Boden, Brust aufrecht und Rücken neutral halten.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Kniebeugen – 1. Startposition" loading="lazy">
      <figcaption>Kniebeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Kniebeugen – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Kniebeugen – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Klappmesser</h3>
      <p>In Rückenlage Arme und Beine möglichst gestreckt anheben, bis Hände und Füße sich über dem Körper nähern oder berühren. Bewegung aus der Rumpfmitte führen, nicht schwingen und kontrolliert absenken.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Klappmesser – 1. Startposition" loading="lazy">
      <figcaption>Klappmesser – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Klappmesser – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Klappmesser – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Heute bewusst locker</h3>
      <p>Wähle die leichteste technisch saubere Variante. Keine Erschöpfung, keine Maximalversuche und keine Maximalbelastung. Prüfe deine Variante für den morgigen Wettbewerb.</p>
        `
      },
      en: {
        kategorie: "Recovery",
        titel: "Light technique session",
        dauer: "Technique · 2 rounds of 30 seconds per exercise",
        material: "",
        inhalt: `
      <p>Two easy rounds each of push-ups, squats and V-ups, with rests. Only check the movement pattern and competition variation; no exhaustion and no maximal attempts.</p>
      <h3>Your session</h3>
      <p>Two easy rounds per exercise: 30 seconds of work followed by 30 seconds of rest. Focus on the movement pattern, not on doing as many repetitions as possible.</p>
      <table class="training-table">
      <caption>Repetitions per round</caption>
      <thead>
      <tr>
      <th scope="col">Age group</th>
      <th scope="col">Push-ups</th>
      <th scope="col">Squats</th>
      <th scope="col">V-ups</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>1</td>
      <td>3</td>
      <td>1</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>2</td>
      <td>3</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>2</td>
      <td>4</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>3</td>
      <td>5</td>
      <td>3</td>
      </tr>
      </tbody>
      </table>
      <h3>Push-ups</h3>
      <p>Place your hands slightly wider than shoulder-width apart and keep your body in a straight line. Lower your chest with control, bending your elbows diagonally backwards until your chest fully touches the floor. Briefly lift your hands off the floor, put them back down and push your whole body back to the push-up position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Push-ups – 1. Starting position" loading="lazy">
      <figcaption>Push-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Push-ups – 2. Lower your chest to the floor and briefly lift your hands" loading="lazy">
      <figcaption>Push-ups – 2. Lower your chest to the floor and briefly lift your hands</figcaption>
      </figure>
      <p>Put your hands back down and push your whole body back to the starting position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <h3>Squats</h3>
      <p>Place your feet about shoulder-width apart, move your hips back and down, and let your knees follow the direction of your toes. Keep your heels on the floor, chest upright and back neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Squats – 1. Starting position" loading="lazy">
      <figcaption>Squats – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Squats – 2. Movement / end position" loading="lazy">
      <figcaption>Squats – 2. Movement / end position</figcaption>
      </figure>
      <h3>V-ups</h3>
      <p>Lie on your back and raise your arms and legs, keeping them as straight as possible, until your hands and feet approach or touch above your body. Move from your core, without swinging, and lower yourself with control.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="V-ups – 1. Starting position" loading="lazy">
      <figcaption>V-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="V-ups – 2. Movement / end position" loading="lazy">
      <figcaption>V-ups – 2. Movement / end position</figcaption>
      </figure>
      <h3>Keep it easy today</h3>
      <p>Choose the easiest variation you can perform with good technique. No exhaustion, maximal attempts or maximal effort. Check your variation for tomorrow's competition.</p>
        `
      },
      sv: {
        kategorie: "Återhämtning",
        titel: "Lätt teknikpass",
        dauer: "Teknik · 2 omgångar på 30 sekunder per övning",
        material: "",
        inhalt: `
      <p>Två lugna omgångar vardera av armhävningar, knäböj och fällkniven, med pauser. Kontrollera bara rörelsen och tävlingsvarianten. Ingen utmattning och inga maxförsök.</p>
      <h3>Ditt pass</h3>
      <p>Två lugna omgångar per övning: 30 sekunders arbete följt av 30 sekunders vila. Fokusera på rörelsen, inte på att göra så många repetitioner som möjligt.</p>
      <table class="training-table">
      <caption>Repetitioner per omgång</caption>
      <thead>
      <tr>
      <th scope="col">Åldersklass</th>
      <th scope="col">Armhävningar</th>
      <th scope="col">Knäböj</th>
      <th scope="col">Fällkniven</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">U8</th>
      <td>1</td>
      <td>3</td>
      <td>1</td>
      </tr>
      <tr>
      <th scope="row">U10</th>
      <td>2</td>
      <td>3</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U12</th>
      <td>2</td>
      <td>4</td>
      <td>2</td>
      </tr>
      <tr>
      <th scope="row">U14</th>
      <td>3</td>
      <td>5</td>
      <td>3</td>
      </tr>
      </tbody>
      </table>
      <h3>Armhävningar</h3>
      <p>Placera händerna lite bredare än axelbrett och håll kroppen i en rak linje. Sänk bröstet kontrollerat och för armbågarna snett bakåt tills bröstet helt nuddar golvet. Lyft händerna kort från golvet, sätt ner dem igen och tryck hela kroppen tillbaka till armhävningspositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Armhävningar – 1. Startposition" loading="lazy">
      <figcaption>Armhävningar – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet" loading="lazy">
      <figcaption>Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet</figcaption>
      </figure>
      <p>Sätt ner händerna igen och tryck hela kroppen tillbaka till startpositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <h3>Knäböj</h3>
      <p>Placera fötterna ungefär axelbrett, för höften bakåt och nedåt och låt knäna följa tårnas riktning. Håll hälarna i golvet, bröstet upprätt och ryggen neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Knäböj – 1. Startposition" loading="lazy">
      <figcaption>Knäböj – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Knäböj – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Knäböj – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Fällkniven</h3>
      <p>Ligg på rygg och lyft armar och ben så raka som möjligt tills händer och fötter närmar sig eller rör vid varandra ovanför kroppen. Låt rörelsen komma från bålen, undvik att svinga och sänk kontrollerat.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Fällkniven – 1. Startposition" loading="lazy">
      <figcaption>Fällkniven – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Fällkniven – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Fällkniven – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Ta det lugnt idag</h3>
      <p>Välj den lättaste varianten som du kan göra med god teknik. Ingen utmattning, inga maxförsök och ingen maximal belastning. Kontrollera din variant inför morgondagens tävling.</p>
        `
      }
    }
  },
  {
    tag: 22,
    frei: false,
    texte: {
      de: {
        kategorie: "Wettbewerb",
        titel: "Heute ist unser Wettbewerb!",
        dauer: "3 Übungen · jeweils 30 Sekunden",
        material: "",
        inhalt: `
      <p>Heute zeigst du, was du geübt hast: Liegestütze, Kniebeugen und Klappmesser. Verwende die vorher festgelegte Variante für deine Altersklasse. Nur vollständige, saubere Wiederholungen zählen.</p>
      <h3>Der Ablauf</h3>
      <p>Wärme dich 1–2 Minuten auf. Danach folgen 30 Sekunden Liegestütze, 90 Sekunden Pause, 30 Sekunden Kniebeugen, 90 Sekunden Pause und 30 Sekunden Klappmesser. Jede Übung wird einmal durchgeführt.</p>
      <table class="training-table">
      <caption>Mindestzahlen am 22. Dezember – jeweils in 30 Sekunden</caption>
      <thead>
      <tr>
      <th scope="col">Übung</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Liegestütze</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Kniebeugen</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">Klappmesser</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>Liegestütze</h3>
      <p>Hände etwas breiter als schulterbreit aufsetzen und Körper als Linie halten. Brust kontrolliert absenken, Ellenbogen schräg nach hinten führen bis die Brust vollständig den Boden berührt. Hände kurz vom Boden abheben, wieder aufsetzen und den gesamten Körper mit Körperspannung zurück in die Liegestützposition drücken. Hüfte und Oberkörper bewegen sich dabei als Einheit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Liegestütze – 1. Startposition" loading="lazy">
      <figcaption>Liegestütze – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen" loading="lazy">
      <figcaption>Liegestütze – 2. Brust ablegen und Hände kurz vom Boden lösen</figcaption>
      </figure>
      <p>Setze die Hände wieder auf und drücke den gesamten Körper mit Körperspannung zurück in die Startposition. Hüfte und Oberkörper bewegen sich als Einheit.</p>
      <h3>Kniebeugen</h3>
      <p>Füße etwa schulterbreit stellen, Hüfte nach hinten unten führen und Knie in Richtung Fußspitzen bewegen. Fersen am Boden, Brust aufrecht und Rücken neutral halten.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Kniebeugen – 1. Startposition" loading="lazy">
      <figcaption>Kniebeugen – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Kniebeugen – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Kniebeugen – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Klappmesser</h3>
      <p>In Rückenlage Arme und Beine möglichst gestreckt anheben, bis Hände und Füße sich über dem Körper nähern oder berühren. Bewegung aus der Rumpfmitte führen, nicht schwingen und kontrolliert absenken.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Klappmesser – 1. Startposition" loading="lazy">
      <figcaption>Klappmesser – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Klappmesser – 2. Bewegung / Endposition" loading="lazy">
      <figcaption>Klappmesser – 2. Bewegung / Endposition</figcaption>
      </figure>
      <h3>Zählen und auswerten</h3>
      <p>Zählt nur vollständige Wiederholungen in der vorher festgelegten Variante. Die Gesamtwertung wird vor dem Wettbewerb gemeinsam festgelegt.</p>
        `
      },
      en: {
        kategorie: "Competition",
        titel: "Today is competition day!",
        dauer: "3 exercises · 30 seconds each",
        material: "",
        inhalt: `
      <p>Today you will show what you have practised: push-ups, squats and V-ups. Use the variation agreed in advance for your age group. Only complete repetitions with good technique count.</p>
      <h3>The schedule</h3>
      <p>Warm up for 1–2 minutes. Then do 30 seconds of push-ups, rest for 90 seconds, do 30 seconds of squats, rest for 90 seconds, and do 30 seconds of V-ups. Each exercise is performed once.</p>
      <table class="training-table">
      <caption>Minimum repetitions on 22 December – in 30 seconds per exercise</caption>
      <thead>
      <tr>
      <th scope="col">Exercise</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Push-ups</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Squats</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">V-ups</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>Push-ups</h3>
      <p>Place your hands slightly wider than shoulder-width apart and keep your body in a straight line. Lower your chest with control, bending your elbows diagonally backwards until your chest fully touches the floor. Briefly lift your hands off the floor, put them back down and push your whole body back to the push-up position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Push-ups – 1. Starting position" loading="lazy">
      <figcaption>Push-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Push-ups – 2. Lower your chest to the floor and briefly lift your hands" loading="lazy">
      <figcaption>Push-ups – 2. Lower your chest to the floor and briefly lift your hands</figcaption>
      </figure>
      <p>Put your hands back down and push your whole body back to the starting position while maintaining body tension. Your hips and upper body move as one unit.</p>
      <h3>Squats</h3>
      <p>Place your feet about shoulder-width apart, move your hips back and down, and let your knees follow the direction of your toes. Keep your heels on the floor, chest upright and back neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Squats – 1. Starting position" loading="lazy">
      <figcaption>Squats – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Squats – 2. Movement / end position" loading="lazy">
      <figcaption>Squats – 2. Movement / end position</figcaption>
      </figure>
      <h3>V-ups</h3>
      <p>Lie on your back and raise your arms and legs, keeping them as straight as possible, until your hands and feet approach or touch above your body. Move from your core, without swinging, and lower yourself with control.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="V-ups – 1. Starting position" loading="lazy">
      <figcaption>V-ups – 1. Starting position</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="V-ups – 2. Movement / end position" loading="lazy">
      <figcaption>V-ups – 2. Movement / end position</figcaption>
      </figure>
      <h3>Counting and scoring</h3>
      <p>Count only complete repetitions in the variation agreed in advance. Agree on the overall scoring method together before the competition.</p>
        `
      },
      sv: {
        kategorie: "Tävling",
        titel: "Idag är det tävling!",
        dauer: "3 övningar · 30 sekunder vardera",
        material: "",
        inhalt: `
      <p>Idag visar du vad du har övat på: armhävningar, knäböj och fällkniven. Använd den variant som bestämts i förväg för din åldersklass. Bara fullständiga repetitioner med god teknik räknas.</p>
      <h3>Upplägget</h3>
      <p>Värm upp i 1–2 minuter. Gör sedan armhävningar i 30 sekunder, vila i 90 sekunder, gör knäböj i 30 sekunder, vila i 90 sekunder och gör fällkniven i 30 sekunder. Varje övning genomförs en gång.</p>
      <table class="training-table">
      <caption>Minsta antal repetitioner den 22 december – på 30 sekunder per övning</caption>
      <thead>
      <tr>
      <th scope="col">Övning</th>
      <th scope="col">U8</th>
      <th scope="col">U10</th>
      <th scope="col">U12</th>
      <th scope="col">U14</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row">Armhävningar</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      <tr>
      <th scope="row">Knäböj</th>
      <td>8</td>
      <td>10</td>
      <td>12</td>
      <td>14</td>
      </tr>
      <tr>
      <th scope="row">Fällkniven</th>
      <td>3</td>
      <td>5</td>
      <td>7</td>
      <td>9</td>
      </tr>
      </tbody>
      </table>
      <h3>Armhävningar</h3>
      <p>Placera händerna lite bredare än axelbrett och håll kroppen i en rak linje. Sänk bröstet kontrollerat och för armbågarna snett bakåt tills bröstet helt nuddar golvet. Lyft händerna kort från golvet, sätt ner dem igen och tryck hela kroppen tillbaka till armhävningspositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <figure class="uebungsbild">
      <img src="liegestuetz-start.png" alt="Armhävningar – 1. Startposition" loading="lazy">
      <figcaption>Armhävningar – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="liegestuetz-ende.png" alt="Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet" loading="lazy">
      <figcaption>Armhävningar – 2. Lägg ner bröstet och lyft händerna kort från golvet</figcaption>
      </figure>
      <p>Sätt ner händerna igen och tryck hela kroppen tillbaka till startpositionen med bibehållen kroppsspänning. Höft och överkropp rör sig som en enhet.</p>
      <h3>Knäböj</h3>
      <p>Placera fötterna ungefär axelbrett, för höften bakåt och nedåt och låt knäna följa tårnas riktning. Håll hälarna i golvet, bröstet upprätt och ryggen neutral.</p>
      <figure class="uebungsbild">
      <img src="Kniebeuge Start.png" alt="Knäböj – 1. Startposition" loading="lazy">
      <figcaption>Knäböj – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Kniebeuge ende.png" alt="Knäböj – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Knäböj – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Fällkniven</h3>
      <p>Ligg på rygg och lyft armar och ben så raka som möjligt tills händer och fötter närmar sig eller rör vid varandra ovanför kroppen. Låt rörelsen komma från bålen, undvik att svinga och sänk kontrollerat.</p>
      <figure class="uebungsbild">
      <img src="klappmesser start.png" alt="Fällkniven – 1. Startposition" loading="lazy">
      <figcaption>Fällkniven – 1. Startposition</figcaption>
      </figure>
      <figure class="uebungsbild">
      <img src="Klappmesser ende.png" alt="Fällkniven – 2. Rörelse / slutposition" loading="lazy">
      <figcaption>Fällkniven – 2. Rörelse / slutposition</figcaption>
      </figure>
      <h3>Räkning och bedömning</h3>
      <p>Räkna bara fullständiga repetitioner i den variant som bestämts i förväg. Bestäm gemensamt före tävlingen hur den sammanlagda poängen ska räknas.</p>
        `
      }
    }
  },
  {
    tag: 23,
    frei: true,
    texte: {
      de: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      },
      en: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      },
      sv: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      }
    }
  },
  {
    tag: 24,
    frei: true,
    texte: {
      de: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      },
      en: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      },
      sv: {
        kategorie: "",
        titel: "",
        dauer: "",
        material: "",
        inhalt: `
      
        `
      }
    }
  }
];

// API fuer die Sprachauswahl auf der Hauptseite.
window.getTagesinhalt = function(tag, sprache = window.KALENDER.sprache) {
  const day = window.KALENDERTAGE.find(entry => entry.tag === tag);
  if (!day) return undefined;
  const language = window.KALENDER_SPRACHEN.includes(sprache) ? sprache : 'de';
  const selected = day.texte[language] || day.texte.de;
  return { tag: day.tag, frei: day.frei, ...selected,
    sprache: day.texte[language] ? language : 'de' };
};
// Kompatibilitaet mit bisherigen Versionen des Kalenders.
window.TAGESINHALTE = window.KALENDERTAGE.map(day => window.getTagesinhalt(day.tag));
