// Rezeptdatenbank – Mittagessen für 2 Personen (Suppen: 4 Portionen = 2 Tage)
// kcal / fat = Richtwerte PRO PORTION (pro Person). Ziel ca. 700 kcal, Obergrenze 800 kcal, Fett ≤ 20 g.
// Ausgeschlossen: Fisch, Paprika, Aubergine, Kürbis.
// Zutat: [Name, Menge, Einheit, Bereich]
// Bereiche: F=Fleisch & Wurst, G=Obst & Gemüse, M=Milch, Eier & Kühlregal, K=Tiefkühl,
//           T=Nudeln, Reis & Trockenware, D=Dosen & Gläser, B=Brot & Backwaren, W=Vorrat (Öl, Gewürze, Brühe)

export const SECTIONS = {
  F: 'Fleisch & Wurst', G: 'Obst & Gemüse', M: 'Milch, Eier & Kühlregal', K: 'Tiefkühl',
  T: 'Nudeln, Reis & Trockenware', D: 'Dosen & Gläser', B: 'Brot & Backwaren', W: 'Vorrat prüfen (Öl, Gewürze, Brühe)'
};

export const CATS = {
  gefluegel: 'Geflügel', rind: 'Rind', schwein: 'Schwein', wild: 'Wild',
  suppe: 'Suppe / Eintopf', auflauf: 'Auflauf', veg: 'Vegetarisch'
};

const r = (id, name, cat, base, time, kcal, fat, ing, steps, extra = {}) =>
  ({ id, name, cat, base, time, kcal, fat, ing, steps, veg: cat === 'veg', soup: cat === 'suppe', portions: cat === 'suppe' ? 4 : 2, ...extra });

export const RECIPES = [
  // ───────── Geflügel ─────────
  r('r01', 'Hähnchen-Geschnetzeltes mit Lauch & Reis', 'gefluegel', 'reis', 30, 710, 14, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Lauch', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Reis', 190, 'g', 'T'], ['Gemüsebrühe', 150, 'ml', 'W'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen. Fleisch in Streifen schneiden, im Öl scharf anbraten und herausnehmen. Zwiebel und Lauchringe 4 Min. anbraten, mit Brühe und Kochsahne ablöschen, kurz köcheln. Fleisch zurückgeben, salzen, pfeffern, Petersilie darüber.'),
  r('r02', 'Putenschnitzel mit Kartoffelpüree & Erbsen-Möhren', 'gefluegel', 'kartoffel', 35, 710, 12, [
    ['Putenschnitzel', 350, 'g', 'F'], ['Kartoffeln, mehligkochend', 800, 'g', 'G'], ['Möhren', 250, 'g', 'G'], ['Erbsen', 200, 'g', 'K'],
    ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Rapsöl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, mit warmer Milch, Butter und Muskat zu Püree stampfen. Möhren in Scheiben 8 Min. garen, Erbsen 3 Min. mitgaren. Schnitzel im Öl je Seite 3 Min. braten, salzen, pfeffern.'),
  r('r03', 'Ofen-Hähnchen mit Blumenkohl & Rosmarinkartoffeln', 'gefluegel', 'kartoffel', 45, 680, 11, [
    ['Hähnchenbrust', 370, 'g', 'F'], ['Kartoffeln, festkochend', 950, 'g', 'G'], ['Blumenkohl', 500, 'g', 'G'], ['Knoblauch', 2, 'Zehe', 'G'],
    ['Zitrone', 1, 'Stk', 'G'], ['Olivenöl', 1.5, 'EL', 'W'], ['Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, mit 1 EL Öl, Rosmarin und Salz 20 Min. backen. Hähnchen mit Zitrone, Knoblauch und restlichem Öl würzen, mit den Blumenkohlröschen dazulegen und weitere 20–25 Min. garen.'),
  r('r04', 'Hähnchen-Curry mit Möhren, Erbsen & Reis', 'gefluegel', 'reis', 30, 705, 12, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Kokosmilch light', 200, 'ml', 'D'], ['Reis', 170, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'],
    ['Kurkuma', null, '', 'W'], ['Kreuzkümmel', null, '', 'W'], ['Koriander, gemahlen', null, '', 'W']],
    'Reis kochen. Zwiebel und Ingwer im Öl andünsten, je 1 TL Kurkuma, Kreuzkümmel und Koriander kurz mitrösten (kein Currypulver, oft mit Paprika). Fleischwürfel anbraten, Möhrenscheiben und Kokosmilch dazu, 10 Min. köcheln, Erbsen 3 Min. mitgaren.'),
  r('r05', 'Puten-Frikassee mit Reis', 'gefluegel', 'reis', 35, 695, 8, [
    ['Putenbrust', 350, 'g', 'F'], ['Blumenkohl', 200, 'g', 'G'], ['Möhren', 150, 'g', 'G'], ['Zitrone', 0.5, 'Stk', 'G'],
    ['Erbsen', 100, 'g', 'K'], ['Milch 1,5 %', 200, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Reis', 180, 'g', 'T'],
    ['Mehl', 1, 'EL', 'W'], ['Hühnerbrühe', 250, 'ml', 'W']],
    'Pute in Brühe 15 Min. gar ziehen lassen, herausnehmen, würfeln. Butter schmelzen, Mehl anschwitzen, mit Brühe und Milch glatt rühren. Möhren, Blumenkohlröschen und Erbsen darin 8 Min. garen, Fleisch zurück, mit Zitrone, Salz und Pfeffer abschmecken. Dazu Reis.'),
  r('r06', 'Hähnchen-Nudelpfanne mit Spinat & Tomaten', 'gefluegel', 'nudeln', 25, 695, 16, [
    ['Hähnchenbrust', 310, 'g', 'F'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Kirschtomaten', 250, 'g', 'G'], ['Knoblauch', 2, 'Zehe', 'G'],
    ['Kochsahne 15 %', 50, 'ml', 'M'], ['Parmesan', 20, 'g', 'M'], ['Vollkornnudeln', 200, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W']],
    'Nudeln kochen. Hähnchenstreifen im Öl anbraten, Knoblauch und halbierte Tomaten 3 Min. mitbraten. Spinat zusammenfallen lassen, Kochsahne und etwas Nudelwasser dazu, Nudeln untermischen, Parmesan darüber.'),
  r('r07', 'Putenröllchen mit Rahmkohlrabi & Kartoffeln', 'gefluegel', 'kartoffel', 50, 705, 10, [
    ['Putenschnitzel, dünn', 350, 'g', 'F'], ['Kochschinken, mager', 4, 'Scheiben', 'F'], ['Kohlrabi', 2, 'Stk', 'G'], ['Kartoffeln, festkochend', 850, 'g', 'G'],
    ['Milch 1,5 %', 150, 'ml', 'M'], ['Senf', 1, 'EL', 'W'], ['Mehl', 1, 'EL', 'W'], ['Rapsöl', 1, 'EL', 'W'],
    ['Muskat', null, '', 'W']],
    'Schnitzel mit Senf bestreichen, mit Schinken belegen, aufrollen, feststecken und im Öl rundum anbraten, zugedeckt 15 Min. garen. Kohlrabi würfeln, in wenig Wasser 10 Min. garen, mit Mehl-Milch binden, mit Muskat würzen. Dazu Salzkartoffeln.'),
  r('r08', 'Ofen-Hähnchen mit Wurzelgemüse & Kräuterjoghurt', 'gefluegel', 'kartoffel', 55, 695, 14, [
    ['Hähnchenbrust', 370, 'g', 'F'], ['Möhren', 300, 'g', 'G'], ['Pastinaken', 200, 'g', 'G'], ['Kartoffeln, festkochend', 600, 'g', 'G'],
    ['Rote Zwiebel', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Olivenöl', 2, 'EL', 'W'], ['Thymian', null, '', 'W']],
    'Ofen auf 200 °C. Gemüse und Kartoffeln in Stücke schneiden, mit Öl, Thymian und Salz 25 Min. backen. Hähnchen würzen, dazulegen und 20 Min. mitgaren. Joghurt mit Kräutern und Salz verrühren und dazu reichen.'),
  r('r09', 'Putenhackbällchen in Tomatensoße mit Spaghetti', 'gefluegel', 'nudeln', 35, 710, 16, [
    ['Putenhack', 250, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Ei', 1, 'Stk', 'M'],
    ['Parmesan', 15, 'g', 'M'], ['Spaghetti', 190, 'g', 'T'], ['Semmelbrösel', 2, 'EL', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Oregano', null, '', 'W']],
    'Hack mit Ei, Bröseln, Salz und Pfeffer verkneten, kleine Bällchen formen. Zwiebel und Knoblauch andünsten, Tomaten und Oregano dazu, Bällchen hineinlegen und 15 Min. zugedeckt köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r10', 'Puten-Gyros mit Tzatziki & Reis', 'gefluegel', 'reis', 30, 695, 9, [
    ['Putenbrust', 350, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'],
    ['Knoblauch', 2, 'Zehe', 'G'], ['Joghurt 1,5 %', 250, 'g', 'M'], ['Reis', 190, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W'],
    ['Oregano', null, '', 'W'], ['Kreuzkümmel', null, '', 'W']],
    'Pute in Streifen schneiden, mit Öl, Oregano, Kreuzkümmel, 1 Zehe Knoblauch und Salz würzen (ohne Gyrosgewürz, enthält Paprika). Mit Zwiebelringen kräftig anbraten. Gurke raspeln, ausdrücken, mit Joghurt und Knoblauch zu Tzatziki rühren. Dazu Reis und Tomaten.'),
  r('r11', 'Hähnchen-Wraps mit Salat & Joghurtdip', 'gefluegel', 'brot', 25, 735, 16, [
    ['Hähnchenbrust', 310, 'g', 'F'], ['Eisbergsalat', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'],
    ['Weizentortillas', 5, 'Stk', 'B'], ['Mais', 1, 'kl. Dose', 'D'], ['Rapsöl', 1, 'TL', 'W'], ['Kreuzkümmel', null, '', 'W']],
    'Hähnchen in Streifen mit Kreuzkümmel, Salz und Pfeffer im Öl braten. Tortillas kurz in der Pfanne erwärmen. Mit Salat, Tomaten, Mais und Hähnchen füllen, Joghurt mit Salz und Kräutern als Dip darauf, einrollen.'),
  r('r61', 'Cornflakes-Hähnchen auf Salat mit Ofenkartoffeln', 'gefluegel', 'kartoffel', 40, 710, 15, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Kartoffeln, festkochend', 550, 'g', 'G'], ['Blattsalat', 1, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'],
    ['Tomaten', 2, 'Stk', 'G'], ['Möhren', 1, 'Stk', 'G'], ['Ei', 1, 'Stk', 'M'], ['Feta light', 60, 'g', 'M'],
    ['Cornflakes (ungezuckert)', 60, 'g', 'T'], ['Senf', 1, 'TL', 'W'], ['Honig', 1, 'TL', 'W'], ['Balsamico', 2, 'EL', 'W'],
    ['Olivenöl', 1, 'EL', 'W'], ['Rapsöl', 1, 'TL', 'W']],
    'Ofen auf 200 °C. Kartoffelspalten mit 1 TL Öl und Salz 30 Min. backen. Hähnchen in Stücke schneiden, trocken tupfen, durch das verquirlte Ei ziehen und in zerdrückten Cornflakes wälzen. Nach 12 Min. mit aufs Blech legen und 15–18 Min. knusprig backen. Salat mit Gurke, Möhre und Tomaten mischen, mit Senf, Honig, Balsamico und Olivenöl anmachen, Feta darüberbröseln.'),
  r('r65', 'Hähnchen-Masala mit Blumenkohl-Reis', 'gefluegel', 'reis', 30, 690, 9, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Blumenkohl', 400, 'g', 'G'], ['Kirschtomaten', 150, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Reis', 170, 'g', 'T'],
    ['Passierte Tomaten', 200, 'g', 'D'], ['Tomatenmark', 2, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Garam Masala, Kurkuma', null, '', 'W']],
    'Reis kochen. Blumenkohl fein hacken oder raspeln, in einer Pfanne 5 Min. dünsten und unter den Reis mischen. Hähnchenwürfel im Öl anbraten, Frühlingszwiebeln, Knoblauch und Ingwer dazu, je 1 TL Garam Masala und Kurkuma kurz mitrösten. Tomatenmark, passierte Tomaten und Kirschtomaten dazu, 10 Min. köcheln, vom Herd nehmen und Joghurt einrühren.'),
  r('r66', 'Kartoffel-Spinat-Rolle mit Zitronen-Hähnchen & Kräuterquark', 'gefluegel', 'kartoffel', 60, 740, 14, [
    ['Hähnchenbrust', 250, 'g', 'F'], ['Kartoffeln, mehligkochend', 600, 'g', 'G'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Zitrone', 1, 'Stk', 'G'], ['Kräuter (Dill, Schnittlauch)', 1, 'Bund', 'G'], ['Eier', 2, 'Stk', 'M'], ['Parmesan', 30, 'g', 'M'],
    ['Magerquark', 200, 'g', 'M'], ['Dinkelmehl', 80, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, pellen und stampfen, mit Mehl, Eiern, Parmesan, Salz und Muskat zu einem Teig verkneten. Auf Backpapier zu einem Rechteck streichen, mit Spinat belegen, mithilfe des Papiers aufrollen und bei 200 °C 25 Min. backen. Hähnchen mit Zitrone und Knoblauch würzen und im Öl braten. Rolle in Scheiben schneiden, mit Hähnchen und Kräuterquark servieren.'),
  r('r75', 'Linsennudeln Aglio e Olio mit Zitronen-Hähnchen', 'gefluegel', 'nudeln', 25, 700, 12, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Kirschtomaten', 400, 'g', 'G'], ['Knoblauch', 3, 'Zehe', 'G'], ['Zitrone', 1, 'Stk', 'G'],
    ['Petersilie', 1, 'Bund', 'G'], ['Parmesan', 20, 'g', 'M'], ['Linsennudeln', 240, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W']],
    'Nudeln kochen. Hähnchen mit Zitronensaft, Salz und Pfeffer würzen und braten, in Scheiben schneiden. Knoblauch in Scheiben im Olivenöl sanft anbraten, halbierte Tomaten dazu und 5 Min. schmoren. Nudeln mit etwas Nudelwasser untermischen, Petersilie und Parmesan darüber, Hähnchen obenauf.'),
  r('r77', 'Gebratener Reis mit Hähnchen, Ei & Gemüse', 'gefluegel', 'reis', 30, 700, 13, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Spitzkohl', 200, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Erbsen', 100, 'g', 'K'], ['Eier', 2, 'Stk', 'M'],
    ['Reis', 160, 'g', 'T'], ['Sojasoße', 3, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen, am besten schon am Vortag, und abkühlen lassen. Hähnchenwürfel im Öl anbraten und herausnehmen. Möhrenstifte, Spitzkohlstreifen, Erbsen und Knoblauch 5 Min. braten. Reis dazu und kräftig anbraten. Eier verquirlen, in die Pfanne geben, stocken lassen und unterrühren. Hähnchen und Frühlingszwiebeln dazu, mit Sojasoße und Zitrone abschmecken.'),
  r('r78', 'Hähnchenspieße mit Kräuter-Feta-Reis', 'gefluegel', 'reis', 25, 685, 12, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Kirschtomaten', 300, 'g', 'G'], ['Limette', 1, 'Stk', 'G'], ['Minze & Petersilie', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Feta light', 80, 'g', 'M'], ['Reis', 200, 'g', 'T'], ['Holzspieße', 4, 'Stk', 'W'],
    ['Olivenöl', 1, 'EL', 'W'], ['Oregano', null, '', 'W']],
    'Reis kochen. Hähnchen würfeln, auf Spieße stecken, mit Oregano, Salz und Pfeffer würzen und in der Grillpfanne oder auf dem Grill rundum braten. Reis mit Olivenöl, Limettensaft, Knoblauch, gehackten Kräutern, gewürfelten Tomaten und zerbröseltem Feta mischen. Mit den Spießen servieren.'),
  r('r80', 'Spargel-Spinat-Spirelli mit Hähnchen', 'gefluegel', 'nudeln', 30, 700, 11, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Schinkenwürfel, mager', 50, 'g', 'F'], ['Grüner Spargel (oder Brokkoli)', 500, 'g', 'G'], ['Blattspinat, frisch', 150, 'g', 'G'],
    ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Kräuterfrischkäse light', 100, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 180, 'g', 'T'], ['Olivenöl', 1, 'TL', 'W'], ['Gemüsebrühe', 150, 'ml', 'W'], ['Italienische Kräuter', null, '', 'W']],
    'Nudeln kochen. Spargel schräg in Stücke schneiden und in der Pfanne 5 Min. braten, herausnehmen. Hähnchenstreifen im Öl anbraten, Schinken, Zwiebel und Knoblauch dazu. Tomaten und Spinat zugeben, mit Brühe ablöschen, Frischkäse und Kräuter einrühren. Mit Spargel und Nudeln mischen. Außerhalb der Spargelzeit Brokkoli nehmen.'),
  r('r82', 'Hähnchen in Spinat-Frischkäse-Soße mit Reis', 'gefluegel', 'reis', 30, 690, 13, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 3, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Frischkäse light', 150, 'g', 'M'], ['Milch 1,5 %', 150, 'ml', 'M'],
    ['Reis', 160, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Italienische Kräuter', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Reis kochen. Hähnchen mit Zitrone, Salz und Pfeffer würzen und im Öl braten, warm stellen. Zwiebel und Knoblauch andünsten, Frischkäse und Milch einrühren, Spinat darin zusammenfallen lassen, mit Kräutern und Muskat abschmecken. Tomaten halbieren und kurz mit erwärmen. Hähnchen in die Soße legen.'),
  r('r83', 'Hähnchen-Reis-Salat mit Avocado-Hüttenkäse-Creme', 'gefluegel', 'reis', 20, 685, 17, [
    ['Hähnchenbrust', 250, 'g', 'F'], ['Kirschtomaten', 200, 'g', 'G'], ['Avocado', 0.5, 'Stk', 'G'], ['Rote Zwiebel', 1, 'Stk', 'G'],
    ['Zitrone', 0.5, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Eier', 2, 'Stk', 'M'], ['Hüttenkäse', 200, 'g', 'M'],
    ['Reis', 150, 'g', 'T']],
    'Reis kochen und abkühlen lassen. Eier 8 Min. kochen. Hähnchen braten und würfeln. Avocado mit Hüttenkäse, Zitronensaft, Petersilie, Salz und Pfeffer zerdrücken. Reis, Hähnchen, Tomaten, gewürfelte Zwiebel und Eier mit der Creme mischen. Lässt sich gut am Vortag vorbereiten.'),
  r('r84', 'Puten-Reissalat mit Gewürzgurken & Joghurtdressing', 'gefluegel', 'reis', 20, 695, 8, [
    ['Putenbrust', 300, 'g', 'F'], ['Rote Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Erbsen', 150, 'g', 'K'],
    ['Joghurt 1,5 %', 150, 'g', 'M'], ['Reis', 200, 'g', 'T'], ['Gewürzgurken', 150, 'g', 'D'], ['Salatcreme light', 2, 'EL', 'D'],
    ['Rapsöl', 1, 'TL', 'W']],
    'Reis kochen und abkühlen lassen, Erbsen kurz mitgaren. Putenbrust in Streifen im Öl braten. Gurken und Zwiebel fein würfeln. Joghurt mit Salatcreme, etwas Gurkenwasser, Salz und Pfeffer verrühren. Alles mit Petersilie mischen und kurz durchziehen lassen.'),

  // ───────── Rind ─────────
  r('r12', 'Spaghetti Bolognese', 'rind', 'nudeln', 45, 705, 16, [
    ['Rinderhack, mager (5 %)', 275, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Parmesan', 15, 'g', 'M'], ['Spaghetti', 200, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Olivenöl', 1, 'EL', 'W'], ['Oregano', null, '', 'W']],
    'Zwiebel, Möhre und Sellerie fein würfeln, im Öl andünsten. Hack krümelig braten, Tomatenmark kurz mitrösten. Tomaten und Oregano dazu, 25 Min. leise köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r13', 'Rinderrouladen mit Rotkohl & Salzkartoffeln', 'rind', 'kartoffel', 120, 710, 12, [
    ['Rinderrouladen (Oberschale)', 2, 'Stk (ca. 360 g)', 'F'], ['Kochschinken, mager', 2, 'Scheiben', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Kartoffeln, festkochend', 600, 'g', 'G'],
    ['Gewürzgurken', 2, 'Stk', 'D'], ['Rotkohl', 1, 'Glas (350 g)', 'D'], ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein (oder Brühe)', 100, 'ml', 'D'],
    ['Senf', 1, 'EL', 'W'], ['Rapsöl', 1, 'EL', 'W'], ['Speisestärke', 1, 'EL', 'W'], ['Rinderbrühe', 400, 'ml', 'W']],
    'Rouladen mit Senf bestreichen, mit Schinken, Zwiebelstreifen und Gurke belegen, aufrollen und feststecken. Im Öl rundum anbraten, Tomatenmark mitrösten, mit Wein und Brühe ablöschen, zugedeckt 90 Min. schmoren. Soße mit Stärke binden. Dazu Rotkohl und Salzkartoffeln.'),
  r('r14', 'Tafelspitz mit Meerrettichsoße & Salzkartoffeln', 'rind', 'kartoffel', 150, 705, 17, [
    ['Tafelspitz', 400, 'g', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Kartoffeln, festkochend', 750, 'g', 'G'], ['Milch 1,5 %', 150, 'ml', 'M'],
    ['Butter', 10, 'g', 'M'], ['Meerrettich (Glas)', 2, 'EL', 'D'], ['Mehl', 1, 'EL', 'W'], ['Lorbeer', null, '', 'W']],
    'Tafelspitz mit Suppengrün und Lorbeer in Salzwasser 2–2,5 Std. leise sieden. Butter schmelzen, Mehl anschwitzen, mit 150 ml Brühe und Milch aufkochen, Meerrettich einrühren. Fleisch in Scheiben mit Gemüse, Soße und Salzkartoffeln servieren. Restbrühe einfrieren.'),
  r('r15', 'Königsberger Klopse mit Salzkartoffeln & Roter Bete', 'rind', 'kartoffel', 50, 700, 17, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Kartoffeln, festkochend', 650, 'g', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Kochsahne 15 %', 75, 'ml', 'M'], ['Brötchen vom Vortag', 1, 'Stk', 'B'], ['Kapern', 2, 'EL', 'D'],
    ['Rote Bete (Glas)', 200, 'g', 'D'], ['Mehl', 1, 'EL', 'W'], ['Rinderbrühe', 500, 'ml', 'W']],
    'Brötchen einweichen, ausdrücken, mit Hack, Ei, Zwiebelwürfeln, Salz und Pfeffer verkneten, 8 Klopse formen. In siedender Brühe 15 Min. ziehen lassen. Mehl mit etwas Wasser verrühren, Brühe damit binden, Kochsahne, Kapern und Zitronensaft dazu. Mit Kartoffeln und Roter Bete servieren.'),
  r('r16', 'Frikadellen mit Kartoffelsalat (Essig & Öl)', 'rind', 'kartoffel', 50, 710, 19, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Schnittlauch', 1, 'Bund', 'G'],
    ['Kartoffeln, festkochend', 900, 'g', 'G'], ['Ei', 1, 'Stk', 'M'], ['Brötchen vom Vortag', 0.5, 'Stk', 'B'], ['Senf', 1, 'TL', 'W'],
    ['Rapsöl', 1.5, 'EL', 'W'], ['Essig', 3, 'EL', 'W'], ['Gemüsebrühe', 150, 'ml', 'W']],
    'Pellkartoffeln kochen, pellen, in Scheiben schneiden. Warme Brühe mit Essig, 1 EL Öl, Zwiebelwürfeln, Salz und Pfeffer darüber gießen, mit Gurke und Schnittlauch mischen, ziehen lassen. Hack mit eingeweichtem Brötchen, Ei, Senf und Zwiebel verkneten, 4 Frikadellen in restlichem Öl braten.'),
  r('r17', 'Rinderhüftsteak mit Bohnen & Petersilienkartoffeln', 'rind', 'kartoffel', 30, 695, 13, [
    ['Rinderhüftsteak', 350, 'g', 'F'], ['Grüne Bohnen', 400, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kartoffeln, festkochend', 950, 'g', 'G'], ['Butter', 10, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Bohnenkraut', null, '', 'W']],
    'Kartoffeln kochen, mit Butter und Petersilie schwenken. Bohnen mit Bohnenkraut 10 Min. garen, mit angedünsteter Zwiebel mischen. Steaks im Öl je Seite 3–4 Min. braten, 3 Min. ruhen lassen, salzen, pfeffern.'),
  r('r18', 'Kohlrouladen mit Salzkartoffeln', 'rind', 'kartoffel', 75, 695, 17, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Weißkohl', 1, 'kl. Kopf', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 700, 'g', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Reis', 40, 'g', 'T'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Rinderbrühe', 300, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    '8 Kohlblätter 3 Min. blanchieren. Reis vorkochen, mit Hack, Ei, Zwiebel, Salz und Pfeffer mischen. Auf die Blätter verteilen, einrollen, binden. Im Öl anbraten, Tomatenmark, Brühe und Kümmel dazu, zugedeckt 40 Min. schmoren. Dazu Salzkartoffeln.'),
  r('r19', 'Sauerbraten mit Rotkohl & Klößen', 'rind', 'kloesse', 180, 735, 16, [
    ['Rinderschmorbraten (Schulter)', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Rotkohl', 1, 'Glas (350 g)', 'D'],
    ['Kartoffelklöße (Halb & Halb)', 4, 'Stk', 'T'], ['Rosinen', 20, 'g', 'T'], ['Rotwein', 250, 'ml', 'D'], ['Rotweinessig', 250, 'ml', 'W'],
    ['Rapsöl', 1, 'EL', 'W'], ['Lorbeer, Wacholder, Nelken', null, '', 'W']],
    'ACHTUNG: 3 Tage vorher einlegen! Wein, Essig, 250 ml Wasser, Zwiebel, Möhre und Gewürze aufkochen, abkühlen lassen, Fleisch darin 3 Tage kühl marinieren. Fleisch trocken tupfen, im Öl anbraten, mit der Hälfte der Beize 2 Std. schmoren. Soße mit Rosinen einkochen. Dazu Rotkohl und Klöße.'),
  r('r20', 'Weißkohl-Hack-Pfanne mit Kartoffeln', 'rind', 'kartoffel', 35, 685, 14, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Weißkohl', 500, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 950, 'g', 'G'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Gemüsebrühe', 150, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    'Kartoffeln würfeln und vorkochen. Hack im Öl krümelig braten, Zwiebel und Tomatenmark dazu. Kohl in Streifen schneiden, mit Kümmel und Brühe dazugeben, 12 Min. zugedeckt dünsten. Kartoffeln untermischen und anbraten.'),
  r('r63', 'Gefüllte Ofenkartoffeln mit Hack, Schafskäse & Kräuterdip', 'rind', 'kartoffel', 60, 715, 14, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Kartoffeln, mehligkochend (groß)', 900, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Lauch', 1, 'Stange', 'G'],
    ['Schnittlauch & Petersilie', 1, 'Bund', 'G'], ['Feta light', 60, 'g', 'M'], ['Magerquark', 250, 'g', 'M'], ['Kräuterfrischkäse light', 50, 'g', 'M'],
    ['Rapsöl', 1, 'TL', 'W']],
    'Kartoffeln 20 Min. vorkochen, dann bei 200 °C 25 Min. backen. Hack mit Zwiebel und Lauchringen im Öl braten, Feta hineinbröseln. Kartoffeln längs einschneiden, aufdrücken, mit der Hackmischung füllen und 5 Min. weiterbacken. Quark, Frischkäse und Kräuter mit Salz und Pfeffer zum Dip verrühren.'),
  r('r64', 'Cowboy-Bowl mit Ofenkartoffeln & Hacksoße', 'rind', 'kartoffel', 45, 695, 12, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Kartoffeln, festkochend', 950, 'g', 'G'], ['Möhren', 300, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Tomatenmark', 3, 'EL', 'D'], ['Gemüsebrühe', 100, 'ml', 'W'], ['Rapsöl', 1, 'TL', 'W'],
    ['Oregano, Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, Möhren in Stücke schneiden, mit Öl, Oregano, Rosmarin und Salz 25–30 Min. backen, zwischendurch wenden. Hack scharf anbraten, Zwiebel dazu. In der Pfannenmitte Tomatenmark anrösten, alles mischen, Tomaten und Brühe dazu und einköcheln lassen. Mit dem Ofengemüse anrichten.'),
  r('r67', 'Burrito-Bowl mit Rinderhack, Bohnen & Mais', 'rind', 'reis', 30, 710, 13, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Limette', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Reibekäse light', 40, 'g', 'M'], ['Reis', 150, 'g', 'T'],
    ['Kidneybohnen', 1, 'kl. Dose', 'D'], ['Mais', 1, 'kl. Dose', 'D'], ['Kreuzkümmel, Oregano', null, '', 'W']],
    'Reis kochen. Hack mit Zwiebel und Knoblauch krümelig braten, mit Kreuzkümmel, Oregano, Salz und Pfeffer würzen, abgespülte Bohnen und Mais kurz mit erwärmen. Tomaten würfeln. Reis in Schüsseln geben, Hackmischung und Tomaten darauf, mit Käse bestreuen. Joghurt mit Limettensaft und Salz als Soße darüber.'),
  r('r71', 'Feta-Hackbällchen in Tomatensoße mit Reis', 'rind', 'reis', 30, 675, 17, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Kirschtomaten', 300, 'g', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Feta light', 80, 'g', 'M'], ['Reis', 150, 'g', 'T'], ['Passierte Tomaten', 300, 'g', 'D'],
    ['Tomatenmark', 2, 'EL', 'D'], ['Olivenöl', 1, 'TL', 'W'], ['Oregano', null, '', 'W']],
    'Reis kochen. Hack mit Ei, der halben gehackten Zwiebel, der Hälfte des Fetas, Oregano, Salz und Pfeffer verkneten und kleine Bällchen formen. Im Öl rundum anbraten, restliche Zwiebel kurz mitbraten. Tomatenmark, passierte und halbierte Tomaten dazu, 10 Min. köcheln. Restlichen Feta und Basilikum darüber.'),
  r('r73', 'Burger-Bowl mit Ofenkartoffeln', 'rind', 'kartoffel', 40, 690, 15, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Schinkenwürfel, mager', 50, 'g', 'F'], ['Kartoffeln, festkochend', 800, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Eisbergsalat', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Joghurt 1,5 %', 100, 'g', 'M'], ['Reibekäse light', 40, 'g', 'M'],
    ['Gewürzgurken', 100, 'g', 'D'], ['Ketchup light', 2, 'EL', 'D'], ['Senf', 1, 'EL', 'W'], ['Rapsöl', 1, 'TL', 'W'],
    ['Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, mit Öl, Rosmarin und Salz 25 Min. backen. Hack mit Schinkenwürfeln und Zwiebel braten, Käse darüber schmelzen lassen. Joghurt, Senf, Ketchup und etwas gehackte Gewürzgurke zur Burgersoße rühren. Salat in Schüsseln, Kartoffeln, Hack, Tomaten und Gurken darauf, Soße darüber.'),
  r('r74', 'Fitness-Döner mit Joghurtsoße', 'rind', 'brot', 75, 685, 16, [
    ['Rinderhack, mager (5 %)', 400, 'g', 'F'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Eisbergsalat', 0.25, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Joghurt 1,5 %', 250, 'g', 'M'],
    ['Feta light', 50, 'g', 'M'], ['Fladenbrot / Pita', 3, 'Stk', 'B'], ['Oregano, Thymian, Kreuzkümmel', null, '', 'W']],
    'Hack mit je 1 TL Oregano, Thymian und Kreuzkümmel, Salz und Pfeffer verkneten (ohne Paprikapulver), fest in eine kleine Form drücken, abdecken und bei 160 °C 60 Min. garen. Joghurt mit Knoblauch, Petersilie und Salz verrühren. Fleisch in dünne Scheiben schneiden, Pita aufbacken und mit Fleisch, Salat, Gurke, Tomaten, Zwiebel, Feta und Soße füllen.'),
  r('r81', 'Hack-Bohnen-Reispfanne', 'rind', 'reis', 20, 680, 12, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhren', 150, 'g', 'G'], ['Grüne Bohnen', 300, 'g', 'K'],
    ['Reis', 200, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 400, 'ml', 'W'], ['Oregano', null, '', 'W']],
    'Reis in der Brühe garen. Hack im Öl krümelig braten, Zwiebel und Möhrenwürfel dazu. Bohnen in Stücken zugeben und 6–8 Min. mitbraten, mit Oregano, Salz und Pfeffer würzen. Reis untermischen.'),

  // ───────── Schwein ─────────
  r('r21', 'Schweinefilet in Rahmsoße mit Möhren & Spätzle', 'schwein', 'spaetzle', 30, 715, 18, [
    ['Schweinefilet', 350, 'g', 'F'], ['Möhren', 250, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 75, 'ml', 'M'], ['Spätzle (Kühlregal)', 400, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 100, 'ml', 'W']],
    'Filet in Medaillons schneiden, im Öl je Seite 3 Min. braten, warm stellen. Zwiebel und Möhrenscheiben 6 Min. anbraten, Brühe und Kochsahne dazu, einkochen lassen. Fleisch zurück in die Soße. Spätzle in der Pfanne erwärmen. Mit Petersilie bestreuen.'),
  r('r22', 'Kasseler mit Sauerkraut & Kartoffelpüree', 'schwein', 'kartoffel', 40, 710, 15, [
    ['Kasseler (ohne Knochen)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 1000, 'g', 'G'], ['Milch 1,5 %', 150, 'ml', 'M'],
    ['Butter', 10, 'g', 'M'], ['Sauerkraut', 500, 'g', 'D'], ['Lorbeer', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Sauerkraut mit Zwiebel, Lorbeer und etwas Wasser 20 Min. köcheln, Kasseler-Scheiben die letzten 10 Min. darauf erwärmen. Kartoffeln kochen, mit Milch, Butter und Muskat zu Püree stampfen.'),
  r('r23', 'Schnitzel natur mit Rahmspinat & Salzkartoffeln', 'schwein', 'kartoffel', 35, 690, 13, [
    ['Schweineschnitzel (Oberschale)', 350, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Kartoffeln, festkochend', 950, 'g', 'G'],
    ['Blattspinat', 450, 'g', 'K'], ['Kochsahne 15 %', 50, 'ml', 'M'], ['Rapsöl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen. Zwiebel und Knoblauch andünsten, aufgetauten Spinat dazu, mit Kochsahne, Salz und Muskat 5 Min. köcheln. Schnitzel dünn klopfen, im Öl je Seite 2–3 Min. braten, salzen und pfeffern.'),
  r('r24', 'Geschnetzeltes Zürcher Art mit Bandnudeln', 'schwein', 'nudeln', 30, 750, 16, [
    ['Schweineschnitzel (Oberschale)', 350, 'g', 'F'], ['Erbsen', 150, 'g', 'K'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bandnudeln', 200, 'g', 'T'], ['Weißwein (oder Brühe)', 50, 'ml', 'D'], ['Rapsöl', 1, 'TL', 'W'],
    ['Gemüsebrühe', 100, 'ml', 'W']],
    'Nudeln kochen. Fleisch in feine Streifen schneiden, portionsweise scharf anbraten, herausnehmen. Zwiebel glasig braten, mit Wein ablöschen, Brühe und Kochsahne dazu, cremig einkochen, Erbsen 3 Min. mitgaren. Fleisch zurück, abschmecken, Petersilie darüber.'),
  r('r25', 'Schweinemedaillons mit Rosenkohl & Kartoffelpüree', 'schwein', 'kartoffel', 40, 695, 14, [
    ['Schweinefilet', 370, 'g', 'F'], ['Rosenkohl', 400, 'g', 'G'], ['Kartoffeln, mehligkochend', 850, 'g', 'G'], ['Milch 1,5 %', 150, 'ml', 'M'],
    ['Butter', 15, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, mit Milch, 10 g Butter und Muskat stampfen. Rosenkohl putzen, 10 Min. garen, in 5 g Butter schwenken. Filet in Medaillons schneiden, im Öl je Seite 3 Min. braten.'),
  r('r26', 'Schweinebraten mit Rahmwirsing & Klößen', 'schwein', 'kloesse', 120, 685, 12, [
    ['Schweinebraten (Nuss/Oberschale)', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Wirsing', 500, 'g', 'G'],
    ['Milch 1,5 %', 100, 'ml', 'M'], ['Kartoffelklöße (Halb & Halb)', 5, 'Stk', 'T'], ['Rapsöl', 1, 'EL', 'W'], ['Speisestärke', 1, 'EL', 'W'],
    ['Rinderbrühe', 400, 'ml', 'W'], ['Kümmel', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 180 °C. Braten mit Salz und Kümmel einreiben, im Bräter anbraten, Zwiebeln und Möhre dazu, Brühe angießen, 90 Min. im Ofen garen. Soße mit Stärke binden. Wirsing in Streifen 8 Min. dünsten, mit Milch und Muskat cremig einkochen. Dazu Klöße.'),
  r('r27', 'Schweinefilet-Pfanne mit Möhren, Erbsen & Reis', 'schwein', 'reis', 25, 700, 10, [
    ['Schweinefilet', 350, 'g', 'F'], ['Möhren', 250, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Reis', 190, 'g', 'T'], ['Sojasoße', 2, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen. Filet in Streifen im heißen Öl anbraten, herausnehmen. Zwiebel, Ingwer und Möhrenstifte 5 Min. braten, Erbsen 2 Min. mit. Fleisch zurück, mit Sojasoße und 3 EL Wasser ablöschen.'),
  r('r69', 'Gyros-Pfanne vom Schwein mit Reis & Tzatziki', 'schwein', 'reis', 25, 680, 12, [
    ['Schweineschnitzel (Oberschale)', 350, 'g', 'F'], ['Frühlingszwiebeln', 1, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhren', 200, 'g', 'G'],
    ['Salatgurke', 0.5, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Joghurt 1,5 %', 200, 'g', 'M'],
    ['Crème légère', 50, 'g', 'M'], ['Reis', 170, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Oregano, Thymian, Kreuzkümmel', null, '', 'W']],
    'Reis kochen. Fleisch in feine Streifen schneiden, mit Oregano, Thymian, Kreuzkümmel, Salz und Pfeffer würzen (ohne Gyrosgewürz, enthält Paprika) und im Öl scharf anbraten. Zwiebel, Möhrenstifte und Frühlingszwiebeln 5 Min. mitbraten. Gurke raspeln, ausdrücken, mit Joghurt, Crème légère, Knoblauch und Zitrone zu Tzatziki rühren.'),
  r('r79', 'Pulled-Pork-Pfanne mit Möhren & Reis', 'schwein', 'reis', 150, 680, 12, [
    ['Schweinegulasch (aus der Keule, mager)', 400, 'g', 'F'], ['Möhren', 400, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Reis', 150, 'g', 'T'],
    ['Tomatenmark', 4, 'EL', 'D'], ['Senf', 1, 'TL', 'W'], ['Honig', 1, 'TL', 'W'], ['Olivenöl', 1, 'TL', 'W'],
    ['Gemüsebrühe', 500, 'ml', 'W'], ['Kreuzkümmel, Thymian, Knoblauchpulver', null, '', 'W']],
    'Gulasch im Öl kräftig anbraten, eine gehackte Zwiebel dazu. Tomatenmark, Senf, Honig und Gewürze (statt Grillgewürz, das enthält Paprika) einrühren, nach und nach Brühe angießen und zugedeckt 2 Std. schmoren, bis das Fleisch zerfällt. Mit zwei Gabeln zerzupfen. Möhren mit der zweiten Zwiebel und etwas Brühe weich dünsten. Mit Reis servieren.'),

  // ───────── Wild ─────────
  r('r28', 'Rehgulasch mit Spätzle & Rotkohl', 'wild', 'spaetzle', 120, 740, 13, [
    ['Rehgulasch', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Spätzle (Kühlregal)', 250, 'g', 'M'],
    ['Rotkohl', 250, 'g', 'D'], ['Preiselbeeren (Glas)', 1, 'EL', 'D'], ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein', 100, 'ml', 'D'],
    ['Wildfond', 300, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Speisestärke', 1, 'EL', 'W'], ['Wacholder, Lorbeer', null, '', 'W']],
    'Fleisch portionsweise im Öl anbraten. Zwiebeln und Möhre dazu, Tomatenmark mitrösten. Mit Rotwein und Fond ablöschen, Wacholder und Lorbeer dazu, zugedeckt 90 Min. schmoren. Mit Preiselbeeren abschmecken, mit Stärke binden. Dazu Spätzle und Rotkohl.'),
  r('r29', 'Rehkeulenbraten mit Rosenkohl & Kartoffeln', 'wild', 'kartoffel', 120, 700, 13, [
    ['Rehkeule (ohne Knochen)', 400, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Knollensellerie', 100, 'g', 'G'],
    ['Rosenkohl', 400, 'g', 'G'], ['Kartoffeln, festkochend', 500, 'g', 'G'], ['Kochsahne 15 %', 50, 'ml', 'M'], ['Preiselbeeren (Glas)', 2, 'EL', 'D'],
    ['Rotwein', 100, 'ml', 'D'], ['Wildfond', 300, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Wacholder, Thymian', null, '', 'W']],
    'Ofen auf 160 °C. Keule würzen, im Öl rundum anbraten. Gemüse mitrösten, mit Rotwein und Fond ablöschen, Wacholder und Thymian dazu, 80–90 Min. im Ofen schmoren. Soße passieren, mit Kochsahne und Preiselbeeren verfeinern. Dazu Rosenkohl und Kartoffeln.'),
  r('r30', 'Wildschweinbraten mit Rotkohl & Klößen', 'wild', 'kloesse', 150, 740, 14, [
    ['Wildschweinkeule (ohne Knochen)', 400, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Suppengrün', 1, 'Bund', 'G'], ['Kartoffelklöße (Halb & Halb)', 4, 'Stk', 'T'],
    ['Rotkohl', 300, 'g', 'D'], ['Rotwein', 150, 'ml', 'D'], ['Wildfond', 300, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Speisestärke', 1, 'EL', 'W'], ['Wacholder, Lorbeer, Piment', null, '', 'W']],
    'Ofen auf 160 °C. Keule würzen, im Öl anbraten. Suppengrün und Zwiebel mitrösten, mit Wein und Fond ablöschen, Gewürze dazu, 2 Std. zugedeckt im Ofen schmoren. Soße passieren und binden. Dazu Rotkohl und Klöße.'),
  r('r31', 'Wildschwein-Ragout mit Möhren & Bandnudeln', 'wild', 'nudeln', 100, 715, 15, [
    ['Wildschwein-Gulasch', 350, 'g', 'F'], ['Möhren', 250, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Bandnudeln', 160, 'g', 'T'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein', 100, 'ml', 'D'], ['Wildfond', 250, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Thymian, Wacholder', null, '', 'W']],
    'Fleisch im Öl portionsweise anbraten. Zwiebeln und Tomatenmark dazu, mit Wein und Fond ablöschen, Gewürze dazu, 70 Min. schmoren. Möhren in Scheiben die letzten 25 Min. mitschmoren. Mit Bandnudeln servieren.'),
  r('r32', 'Wildhack-Bolognese mit Spaghetti', 'wild', 'nudeln', 50, 705, 13, [
    ['Wildhack (Reh oder Wildschwein)', 275, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Spaghetti', 200, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'], ['Rotwein', 50, 'ml', 'D'],
    ['Olivenöl', 1, 'EL', 'W'], ['Rosmarin, Wacholder', null, '', 'W']],
    'Gemüse fein würfeln und im Öl andünsten. Wildhack krümelig braten, mit Rotwein ablöschen. Tomaten, Rosmarin und 2 zerdrückte Wacholderbeeren dazu, 30 Min. köcheln. Mit Spaghetti servieren.'),

  // ───────── Suppen & Eintöpfe (4 Portionen = 2 Tage, inkl. Brot) ─────────
  r('r33', 'Kartoffelsuppe mit Geflügelwürstchen', 'suppe', 'eintopf', 45, 690, 17, [
    ['Geflügel-Wiener', 4, 'Stk', 'F'], ['Kartoffeln, mehligkochend', 1200, 'g', 'G'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bauernbrot', 10, 'Scheiben', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Gemüsebrühe', 1500, 'ml', 'W'],
    ['Majoran', null, '', 'W']],
    'Zwiebeln, Suppengrün und Kartoffeln würfeln, im Öl andünsten. Brühe und Majoran dazu, 20 Min. kochen. Teilweise pürieren, Kochsahne einrühren. Würstchen in Scheiben darin erwärmen. Mit Brot servieren. Hälfte für Tag 2 kühl stellen.'),
  r('r34', 'Erbseneintopf mit Kasseler', 'suppe', 'eintopf', 75, 695, 8, [
    ['Kasseler (ohne Knochen)', 300, 'g', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 400, 'g', 'G'],
    ['Bauernbrot', 5, 'Scheiben', 'B'], ['Getrocknete Schälerbsen', 400, 'g', 'T'], ['Gemüsebrühe', 2000, 'ml', 'W'], ['Majoran', null, '', 'W']],
    'Erbsen mit Brühe aufkochen und 30 Min. köcheln. Gewürfeltes Suppengrün, Zwiebeln und Kartoffeln dazu, weitere 25 Min. kochen. Kasseler gewürfelt 10 Min. darin ziehen lassen, mit Majoran abschmecken. Mit Brot servieren.'),
  r('r35', 'Linseneintopf mit Geflügelwürstchen', 'suppe', 'eintopf', 60, 695, 13, [
    ['Geflügel-Wiener', 4, 'Stk', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 400, 'g', 'G'],
    ['Bauernbrot', 8, 'Scheiben', 'B'], ['Tellerlinsen', 300, 'g', 'T'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Essig', 2, 'EL', 'W'], ['Gemüsebrühe', 1500, 'ml', 'W']],
    'Zwiebel und Suppengrün im Öl andünsten, Tomatenmark kurz mitrösten. Linsen, Kartoffelwürfel und Brühe dazu, 35 Min. köcheln. Würstchen in Scheiben darin erwärmen, mit Essig, Salz und Pfeffer abschmecken. Mit Brot servieren.'),
  r('r36', 'Hühnersuppe mit Nudeln & Gemüse', 'suppe', 'eintopf', 60, 695, 6, [
    ['Hähnchenbrust', 600, 'g', 'F'], ['Suppengrün', 2, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Bauernbrot', 8, 'Scheiben', 'B'], ['Suppennudeln', 260, 'g', 'T'], ['Hühnerbrühe', 2000, 'ml', 'W']],
    'Hähnchen mit Zwiebel in der Brühe 20 Min. sieden, herausnehmen und zerzupfen. Suppengrün würfeln, 10 Min. in der Brühe garen. Nudeln und Erbsen nach Packungsangabe mitkochen, Fleisch zurück, Petersilie darüber. Mit Brot servieren.'),
  r('r37', 'Rindfleisch-Gemüse-Eintopf mit Blumenkohl', 'suppe', 'eintopf', 120, 705, 9, [
    ['Suppenfleisch vom Rind (mager)', 600, 'g', 'F'], ['Suppengrün', 2, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 1000, 'g', 'G'],
    ['Blumenkohl', 400, 'g', 'G'], ['Grüne Bohnen', 200, 'g', 'G'], ['Erbsen', 150, 'g', 'K'], ['Bauernbrot', 8, 'Scheiben', 'B'],
    ['Lorbeer', null, '', 'W']],
    'Fleisch mit Zwiebel und Lorbeer in 2 l Salzwasser 75 Min. leise kochen, herausnehmen und würfeln. Gewürfeltes Gemüse und Kartoffeln in der Brühe 20 Min. garen, Erbsen und Fleisch dazu. Abschmecken und mit Brot servieren.'),
  r('r38', 'Weißkohleintopf mit Rinderhack', 'suppe', 'eintopf', 50, 705, 12, [
    ['Rinderhack, mager (5 %)', 500, 'g', 'F'], ['Weißkohl', 800, 'g', 'G'], ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Möhren', 2, 'Stk', 'G'], ['Bauernbrot', 12, 'Scheiben', 'B'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Gemüsebrühe', 1500, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    'Hack im Öl krümelig braten, Zwiebeln und Tomatenmark mitrösten. Kohl in Streifen, Kartoffeln und Möhren in Würfeln dazu, mit Brühe auffüllen, Kümmel dazu, 30 Min. köcheln. Mit Brot servieren.'),
  r('r39', 'Grüne-Bohnen-Eintopf mit Rindfleisch', 'suppe', 'eintopf', 90, 695, 10, [
    ['Rindergulasch (Keule)', 600, 'g', 'F'], ['Grüne Bohnen', 800, 'g', 'G'], ['Kartoffeln, festkochend', 1000, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Bauernbrot', 8, 'Scheiben', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Rinderbrühe', 1500, 'ml', 'W'], ['Bohnenkraut', null, '', 'W']],
    'Fleisch im Öl anbraten, Zwiebeln dazu, mit Brühe auffüllen und 50 Min. köcheln. Bohnen in Stücken, Kartoffelwürfel und Bohnenkraut dazu, 25 Min. weiterkochen. Abschmecken, mit Brot servieren.'),
  r('r40', 'Steckrübeneintopf mit Kasseler', 'suppe', 'eintopf', 70, 655, 9, [
    ['Kasseler (ohne Knochen)', 400, 'g', 'F'], ['Steckrübe', 1000, 'g', 'G'], ['Kartoffeln, mehligkochend', 800, 'g', 'G'], ['Möhren', 400, 'g', 'G'],
    ['Zwiebeln', 2, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Bauernbrot', 8, 'Scheiben', 'B'], ['Gemüsebrühe', 1500, 'ml', 'W']],
    'Steckrübe, Kartoffeln, Möhren und Zwiebeln würfeln, mit Brühe 30 Min. kochen. Kasseler gewürfelt dazu, 10 Min. ziehen lassen. Grob stampfen oder stückig lassen, Petersilie darüber. Mit Brot servieren.'),
  r('r41', 'Hack-Lauch-Suppe mit Kräuterkäse (light)', 'suppe', 'eintopf', 40, 720, 14, [
    ['Rinderhack, mager (5 %)', 500, 'g', 'F'], ['Lauch', 3, 'Stangen', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhren', 250, 'g', 'G'],
    ['Kräuterfrischkäse light', 200, 'g', 'M'], ['Baguette', 2.5, 'Stk', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Gemüsebrühe', 1200, 'ml', 'W']],
    'Hack im Öl krümelig braten, Zwiebel, Lauchringe und Möhrenwürfel dazu, 5 Min. dünsten. Brühe angießen, 15 Min. köcheln. Frischkäse einrühren, bis er geschmolzen ist. Mit Baguette servieren.'),
  r('r42', 'Tomatensuppe mit Hackbällchen & Reis', 'suppe', 'eintopf', 50, 705, 13, [
    ['Rinderhack, mager (5 %)', 450, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Knoblauch', 2, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bauernbrot', 8, 'Scheiben', 'B'], ['Reis', 170, 'g', 'T'],
    ['Semmelbrösel', 30, 'g', 'T'], ['Passierte Tomaten', 1000, 'g', 'D'], ['Stückige Tomaten', 400, 'g', 'D'], ['Gemüsebrühe', 750, 'ml', 'W']],
    'Hack mit Ei, Bröseln, Salz und Pfeffer zu kleinen Bällchen formen. Zwiebeln und Knoblauch andünsten, Tomaten und Brühe dazu, aufkochen. Bällchen und Reis hineingeben, 20 Min. leise köcheln. Kochsahne und Basilikum einrühren. Mit Brot servieren.'),

  // ───────── Aufläufe ─────────
  r('r43', 'Nudelauflauf mit Schinken & Brokkoli', 'auflauf', 'nudeln', 45, 700, 14, [
    ['Kochschinken, mager', 150, 'g', 'F'], ['Brokkoli', 400, 'g', 'G'], ['Milch 1,5 %', 300, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'],
    ['Reibekäse light', 60, 'g', 'M'], ['Penne', 190, 'g', 'T'], ['Mehl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Nudeln 2 Min. kürzer kochen, Brokkoli die letzten 3 Min. mitgaren. Mit Schinkenwürfeln in eine Form geben. Milch, Ei, Mehl, Salz und Muskat verquirlen, darüber gießen, Käse darauf, 25 Min. backen.'),
  r('r44', 'Kartoffel-Hack-Auflauf mit Lauch', 'auflauf', 'kartoffel', 60, 700, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Kartoffeln, festkochend', 800, 'g', 'G'], ['Lauch', 2, 'Stangen', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Milch 1,5 %', 200, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln in dünnen Scheiben 5 Min. vorkochen. Hack mit Zwiebel und Tomatenmark braten, Lauchringe 3 Min. mitdünsten. Abwechselnd mit Kartoffeln in die Form schichten. Milch, Ei, Salz und Muskat verquirlen, darüber gießen, Käse darauf, 35 Min. backen.'),
  r('r45', 'Hähnchen-Kartoffel-Gratin mit Brokkoli', 'auflauf', 'kartoffel', 60, 710, 12, [
    ['Hähnchenbrust', 330, 'g', 'F'], ['Kartoffeln, festkochend', 850, 'g', 'G'], ['Brokkoli', 300, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 250, 'ml', 'M'], ['Kochsahne 15 %', 50, 'ml', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Muskat', null, '', 'W']],
    'Ofen auf 190 °C. Kartoffeln in dünne Scheiben schneiden, mit Brokkoliröschen und Hähnchenwürfeln in die Form geben. Milch, Kochsahne, Knoblauch, Salz und Muskat verrühren, darüber gießen. Zugedeckt 25 Min., dann mit Käse offen 15 Min. backen.'),
  r('r46', 'Lasagne (light)', 'auflauf', 'nudeln', 90, 750, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 400, 'ml', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Lasagneplatten', 150, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Speisestärke', 2, 'EL', 'W'], ['Oregano', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Hack mit Zwiebel, Möhre und Knoblauch braten, Tomaten und Oregano dazu, 15 Min. köcheln. Milch mit Stärke, Salz und Muskat unter Rühren aufkochen (Béchamel ohne Butter). Abwechselnd Platten, Hacksoße und Béchamel schichten, Käse darauf, bei 180 °C 40 Min. backen.'),
  r('r47', 'Wirsing-Hack-Auflauf', 'auflauf', 'kartoffel', 60, 705, 18, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Wirsing', 600, 'g', 'G'], ['Kartoffeln, festkochend', 750, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Kochsahne 15 %', 75, 'ml', 'M'], ['Reibekäse light', 40, 'g', 'M'], ['Gemüsebrühe', 200, 'ml', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln in Scheiben vorkochen. Hack mit Zwiebel braten. Wirsing in Streifen 5 Min. in der Brühe dünsten. Alles in eine Form schichten, Kochsahne mit Muskat darüber, Käse darauf, 30 Min. backen.'),
  r('r48', 'Shepherd\'s Pie mit Rinderhack', 'auflauf', 'kartoffel', 60, 705, 15, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 850, 'g', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Rinderbrühe', 200, 'ml', 'W'], ['Thymian', null, '', 'W']],
    'Kartoffeln kochen und mit Milch und Butter zu Püree stampfen. Hack mit Zwiebel und Möhrenwürfeln braten, Tomatenmark, Thymian und Brühe dazu, 10 Min. einkochen, Erbsen untermischen. In eine Form geben, Püree darauf verstreichen, bei 200 °C 25 Min. goldbraun backen.'),
  r('r49', 'Puten-Gnocchi-Auflauf mit Spinat & Tomate', 'auflauf', 'gnocchi', 35, 725, 11, [
    ['Putenbrust', 250, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Blattspinat', 300, 'g', 'K'],
    ['Gnocchi (Kühlregal)', 500, 'g', 'M'], ['Mozzarella light', 125, 'g', 'M'], ['Stückige Tomaten', 400, 'g', 'D'], ['Olivenöl', 1, 'TL', 'W'],
    ['Oregano', null, '', 'W']],
    'Ofen auf 200 °C. Putenwürfel im Öl anbraten, Zwiebel und Knoblauch dazu. Tomaten, aufgetauten Spinat und Oregano einrühren, 5 Min. köcheln. Mit den rohen Gnocchi in eine Form geben, Mozzarella darauf, 20 Min. backen.'),
  r('r50', 'Cannelloni mit Rinderhack & Spinat', 'auflauf', 'nudeln', 70, 710, 13, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Blattspinat', 300, 'g', 'K'],
    ['Magerquark', 100, 'g', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Cannelloni', 14, 'Stk', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Oregano', null, '', 'W']],
    'Ofen auf 180 °C. Hack mit Zwiebel und Knoblauch braten, ausgedrückten Spinat und Quark untermischen, würzen. In die Cannelloni füllen. Hälfte der Tomaten in die Form, Röhren darauf, mit restlichen Tomaten (mit Oregano gewürzt) bedecken, Käse darauf, 35 Min. backen.'),
  r('r62', 'Kartoffel-Hack-Auflauf mit Blumenkohl & Kräuterfrischkäse', 'auflauf', 'kartoffel', 50, 690, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Kartoffeln, festkochend', 750, 'g', 'G'], ['Blumenkohl', 400, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Kräuterfrischkäse light', 100, 'g', 'M'], ['Reibekäse light', 60, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Italienische Kräuter', null, '', 'W']],
    'Kartoffeln in Scheiben 10 Min. vorkochen, Blumenkohlröschen die letzten 5 Min. mitgaren. Hack mit Zwiebel krümelig braten, Tomatenmark, halbierte Tomaten, Kräuter und Frischkäse einrühren. Kartoffeln, Blumenkohl und Hack in eine Form schichten, Käse darüber, bei 180 °C 20 Min. backen.'),
  r('r76', 'Gemüse-Bolognese-Nudelauflauf', 'auflauf', 'nudeln', 45, 710, 15, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Lauch', 1, 'Stange', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Erbsen', 150, 'g', 'K'], ['Reibekäse light', 50, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 160, 'g', 'T'], ['Tomatenmark', 3, 'EL', 'D'], ['Olivenöl', 1, 'TL', 'W'], ['Gemüsebrühe', 300, 'ml', 'W'],
    ['Oregano', null, '', 'W']],
    'Nudeln 2 Min. kürzer kochen. Hack im Öl anbraten, Zwiebel, Knoblauch, Möhrenwürfel und Lauchringe dazu. Tomatenmark anrösten, Brühe, Tomaten und Oregano dazu, 10 Min. köcheln, Erbsen untermischen. Mit den Nudeln in eine Form geben, Käse darüber, bei 180 °C 15 Min. backen.'),

  // ───────── Vegetarisch ─────────
  r('r51', 'Pellkartoffeln mit Kräuterquark & Gurkensalat', 'veg', 'kartoffel', 30, 705, 7, [
    ['Kartoffeln, festkochend', 1250, 'g', 'G'], ['Salatgurke', 1, 'Stk', 'G'], ['Radieschen', 1, 'Bund', 'G'], ['Schnittlauch & Dill', 1, 'Bund', 'G'],
    ['Zwiebel', 0.5, 'Stk', 'G'], ['Magerquark', 400, 'g', 'M'], ['Milch 1,5 %', 50, 'ml', 'M'], ['Joghurt 1,5 %', 100, 'g', 'M'],
    ['Leinöl', 1, 'EL', 'W'], ['Essig', 1, 'EL', 'W']],
    'Kartoffeln mit Schale kochen. Quark mit Milch, Leinöl, gehackten Kräutern, Radieschen, Salz und Pfeffer glatt rühren. Gurke hobeln, mit Joghurt, Essig, Dill und Zwiebel anmachen.'),
  r('r52', 'Spätzle mit Rahm-Lauch, Erbsen & Salat', 'veg', 'spaetzle', 30, 785, 19, [
    ['Lauch', 2, 'Stange', 'G'], ['Erbsen', 150, 'g', 'K'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Blattsalat', 1, 'Stk', 'G'], ['Spätzle (Kühlregal)', 550, 'g', 'M'], ['Kochsahne 15 %', 100, 'ml', 'M'], ['Rapsöl', 1, 'TL', 'W'],
    ['Gemüsebrühe', 100, 'ml', 'W'], ['Essig', 1, 'EL', 'W']],
    'Lauch in Ringen mit Zwiebel im Öl 5 Min. andünsten, Erbsen dazu. Brühe und Kochsahne dazu, cremig einkochen, mit Petersilie abschmecken. Spätzle in der Pfanne erwärmen. Salat mit Essig, Salz und etwas Wasser anmachen.'),
  r('r53', 'Gemüse-Reis-Pfanne mit Ei', 'veg', 'reis', 25, 705, 14, [
    ['Möhren', 200, 'g', 'G'], ['Lauch', 1, 'Stange', 'G'], ['Blumenkohl', 250, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Eier', 3, 'Stk', 'M'], ['Reis', 210, 'g', 'T'], ['Sojasoße', 2, 'EL', 'D'],
    ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen (am besten vom Vortag). Gemüse klein schneiden, im Öl 5 Min. braten. Reis dazu und anbraten. Eier verquirlen, in die Pfanne geben und stocken lassen, alles mischen, mit Sojasoße abschmecken.'),
  r('r54', 'Spaghetti mit Tomatensoße & Parmesan', 'veg', 'nudeln', 25, 700, 13, [
    ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 2, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'], ['Parmesan', 30, 'g', 'M'],
    ['Spaghetti', 280, 'g', 'T'], ['Stückige Tomaten', 800, 'g', 'D'], ['Olivenöl', 1, 'EL', 'W']],
    'Zwiebel und Knoblauch im Öl andünsten, Tomaten dazu, 20 Min. einkochen, salzen, pfeffern. Spaghetti kochen, mit Soße mischen, Basilikum und Parmesan darüber.'),
  r('r55', 'Ofen-Kartoffelpuffer mit Apfelmus', 'veg', 'kartoffel', 45, 700, 13, [
    ['Kartoffeln, mehligkochend', 1050, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Eier', 2, 'Stk', 'M'], ['Apfelmus', 300, 'g', 'D'],
    ['Mehl', 3, 'EL', 'W'], ['Rapsöl', 1.5, 'EL', 'W']],
    'Ofen auf 220 °C. Kartoffeln und Zwiebel reiben, gut ausdrücken, mit Eiern, Mehl und Salz mischen. Blech mit Backpapier mit der Hälfte des Öls bepinseln, flache Puffer setzen, mit restlichem Öl bepinseln, 15 Min. backen, wenden, 10 Min. weiterbacken. Mit Apfelmus servieren.'),
  r('r56', 'Linsen-Bolognese mit Vollkornspaghetti', 'veg', 'nudeln', 40, 700, 11, [
    ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Parmesan', 15, 'g', 'M'], ['Rote Linsen', 120, 'g', 'T'], ['Vollkornspaghetti', 180, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Olivenöl', 1, 'EL', 'W'], ['Oregano', null, '', 'W']],
    'Gemüse fein würfeln, im Öl andünsten, Tomatenmark mitrösten. Linsen, Tomaten, 200 ml Wasser und Oregano dazu, 20 Min. köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r57', 'Kartoffel-Spinat-Frittata mit Salat', 'veg', 'kartoffel', 35, 705, 18, [
    ['Kartoffeln, festkochend', 550, 'g', 'G'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Blattsalat', 1, 'Stk', 'G'],
    ['Eier', 4, 'Stk', 'M'], ['Reibekäse light', 30, 'g', 'M'], ['Bauernbrot', 4, 'Scheiben', 'B'], ['Rapsöl', 1, 'TL', 'W'],
    ['Essig', 1, 'EL', 'W']],
    'Kartoffeln kochen, in Scheiben schneiden, mit Zwiebel im Öl anbraten. Spinat zusammenfallen lassen. Eier mit Käse, Salz und Pfeffer verquirlen, darüber gießen, zugedeckt bei kleiner Hitze 10 Min. stocken lassen. Dazu Salat und Brot.'),
  r('r58', 'Blumenkohl-Brokkoli-Gratin mit Kartoffeln', 'veg', 'kartoffel', 60, 705, 12, [
    ['Kartoffeln, festkochend', 1100, 'g', 'G'], ['Blumenkohl', 300, 'g', 'G'], ['Brokkoli', 250, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 300, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'], ['Reibekäse light', 70, 'g', 'M'], ['Speisestärke', 1, 'EL', 'W'],
    ['Muskat', null, '', 'W']],
    'Ofen auf 190 °C. Kartoffeln in dünne Scheiben, Blumenkohl und Brokkoli in Röschen in eine Form schichten. Milch, Ei, Stärke, Knoblauch, Salz und Muskat verquirlen, darüber gießen. Zugedeckt 30 Min., dann mit Käse offen 15 Min. backen.'),
  r('r59', 'Gnocchi mit Tomaten, Spinat & Mozzarella', 'veg', 'gnocchi', 20, 705, 13, [
    ['Kirschtomaten', 300, 'g', 'G'], ['Blattspinat, frisch', 150, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Gnocchi (Kühlregal)', 650, 'g', 'M'], ['Mozzarella light', 125, 'g', 'M'], ['Parmesan', 20, 'g', 'M'], ['Olivenöl', 1, 'TL', 'W']],
    'Gnocchi im Öl goldbraun braten. Knoblauch und halbierte Tomaten 3 Min. mitbraten, Spinat zusammenfallen lassen. Mozzarellawürfel darauf schmelzen lassen, mit Basilikum und Parmesan servieren.'),
  r('r60', 'Senfeier mit Kartoffelpüree & Spinat', 'veg', 'kartoffel', 35, 700, 15, [
    ['Kartoffeln, mehligkochend', 950, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Blattspinat', 300, 'g', 'K'], ['Eier', 5, 'Stk', 'M'],
    ['Milch 1,5 %', 300, 'ml', 'M'], ['Senf (mittelscharf)', 2, 'EL', 'W'], ['Mehl', 1.5, 'EL', 'W'], ['Gemüsebrühe', 200, 'ml', 'W'],
    ['Muskat', null, '', 'W']],
    'Eier 9 Min. hart kochen. Kartoffeln kochen, mit 150 ml Milch und Muskat stampfen. Mehl in einem Topf mit Brühe und restlicher Milch glatt rühren und aufkochen, Senf einrühren. Spinat mit Zwiebel dünsten. Eier halbieren und in der Senfsoße servieren.'),
  r('r68', 'Süßkartoffel-Pommes mit Spiegelei & Tomaten-Rucola', 'veg', 'suesskartoffel', 35, 705, 15, [
    ['Süßkartoffeln', 800, 'g', 'G'], ['Kirschtomaten', 250, 'g', 'G'], ['Rucola', 50, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Basilikum', 1, 'Topf', 'G'], ['Eier', 4, 'Stk', 'M'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Bauernbrot', 2, 'Scheiben', 'B'],
    ['Olivenöl', 1, 'TL', 'W']],
    'Ofen auf 200 °C. Süßkartoffeln in Stifte schneiden, mit wenig Öl und Salz 25 Min. backen, nach der Hälfte wenden. Tomaten halbieren, mit Knoblauch, Basilikum, Salz und Pfeffer mischen, mit Rucola anrichten. Spiegeleier braten. Joghurt mit Kräutern und Salz als Dip. Dazu Brot.'),
  r('r70', 'Süßkartoffel-Linsen-Curry mit Reis', 'veg', 'reis', 40, 690, 9, [
    ['Süßkartoffeln', 300, 'g', 'G'], ['Möhren', 200, 'g', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'], ['Erbsen', 150, 'g', 'K'],
    ['Rote Linsen', 100, 'g', 'T'], ['Reis', 120, 'g', 'T'], ['Kokosmilch light', 200, 'ml', 'D'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Sojasoße', 2, 'EL', 'D'], ['Gemüsebrühe', 300, 'ml', 'W'], ['Kurkuma, Kreuzkümmel, Koriander', null, '', 'W']],
    'Reis kochen. Süßkartoffeln und Möhren würfeln, mit Ingwer und je 1 TL Kurkuma, Kreuzkümmel und Koriander kurz anrösten. Tomatenmark, Linsen, Brühe und Kokosmilch dazu, 15 Min. köcheln, bis die Linsen weich sind. Erbsen 3 Min. mitgaren, mit Sojasoße abschmecken.'),
  r('r72', 'Linsen-Bohnen-Topf mit Mais & Reis', 'veg', 'reis', 30, 700, 7, [
    ['Tomaten', 2, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 100, 'g', 'M'],
    ['Rote Linsen', 100, 'g', 'T'], ['Reis', 120, 'g', 'T'], ['Kidneybohnen', 1, 'Dose', 'D'], ['Mais', 1, 'kl. Dose', 'D'],
    ['Stückige Tomaten', 400, 'g', 'D'], ['Tomatenmark', 2, 'EL', 'D'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 300, 'ml', 'W'],
    ['Kreuzkümmel, Oregano', null, '', 'W']],
    'Reis kochen. Zwiebel und Möhre würfeln, im Öl andünsten, Tomatenmark und Kreuzkümmel kurz mitrösten. Linsen, stückige Tomaten und Brühe dazu, 12 Min. köcheln. Bohnen, Mais und gewürfelte Tomaten dazu, 5 Min. weiterkochen, mit Oregano, Salz und Pfeffer abschmecken. Mit Reis und einem Klecks Joghurt servieren.'),
  r('r85', 'Ofengemüse-Nudeln mit Feta', 'veg', 'nudeln', 35, 695, 14, [
    ['Brokkoli', 300, 'g', 'G'], ['Möhren', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 2, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Feta light', 80, 'g', 'M'], ['Kräuterfrischkäse light', 150, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 220, 'g', 'T'], ['Olivenöl', 1, 'TL', 'W'], ['Italienische Kräuter', null, '', 'W']],
    'Ofen auf 200 °C. Brokkoli, Möhren, Tomaten und Zwiebel in eine Form geben, Knoblauch darüberpressen, mit Zitronensaft, Öl, Kräutern und Salz mischen. Feta und Frischkäse in die Mitte legen und 25 Min. backen. Nudeln kochen. Käse und Gemüse zu einer cremigen Soße verrühren und mit den Nudeln mischen.'),
];
