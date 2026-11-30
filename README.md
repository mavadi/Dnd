# D&D 2024 Karaktermaker

Een zelfstandige webtool om D&D 5.5e (2024 Player's Handbook) karakters te maken.

## Gebruik
Download of clone deze repository en open `index.html` in je browser. Geen server of installatie nodig — alles wordt lokaal in je browser berekend en opgeslagen.

## Functionaliteit
- 8-staps wizard: Start → Ras → Klasse & Level → Achtergrond → Ability Scores → Spells → Uitrusting → Karakterblad
- 10 rassen, 12 klassen (features t/m level 20, subclasses op level 3), 16 backgrounds, 39 feats, Epic Boons
- Ability scores via Point Buy (27 punten), Standaard Array of handmatig
- 287 spells met zoekfunctie; automatische telling van cantrips en prepared spells
- Wapens met 2024-mastery-eigenschappen, armor met AC-berekening, startpakketten per klas
- Automatische berekening van HP, AC, initiative, saves, skills, spell DC en aanvalstabel
- JSON export/import, print/PDF-weergave

## Bestanden
| Bestand | Inhoud |
|---|---|
| `index.html` | Layout en stylesheet |
| `data-races-bg.js` | Rassen, backgrounds, feats |
| `data-classes.js` | Klassen, features, subclasses, slotentabellen |
| `data-spells-equip.js` | Spells, wapens, armor, uitrusting |
| `engine.js` | Reken-engine |
| `app.js` | Wizard-logica |
