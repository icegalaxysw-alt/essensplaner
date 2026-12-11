// Rezeptdatenbank – Mittagessen für 2 Personen (Suppen: 4 Portionen = 2 Tage)
// kcal / fat = Richtwerte PRO PORTION (pro Person). Ziel ≤ 700 kcal, Obergrenze 770 kcal, Fett ≤ 20 g.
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
  r('r01', 'Hähnchen-Geschnetzeltes mit Champignons & Reis', 'gefluegel', 'reis', 30, 590, 14, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Champignons', 250, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Reis', 140, 'g', 'T'], ['Gemüsebrühe', 150, 'ml', 'W'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen. Fleisch in Streifen schneiden, im Öl scharf anbraten und herausnehmen. Zwiebel und Pilze anbraten, mit Brühe und Kochsahne ablöschen, kurz köcheln. Fleisch zurückgeben, salzen, pfeffern, Petersilie darüber.'),
  r('r02', 'Putenschnitzel mit Kartoffelpüree & Erbsen-Möhren', 'gefluegel', 'kartoffel', 35, 645, 12, [
    ['Putenschnitzel', 300, 'g', 'F'], ['Kartoffeln, mehligkochend', 700, 'g', 'G'], ['Möhren', 250, 'g', 'G'],
    ['Erbsen', 200, 'g', 'K'], ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Rapsöl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, mit warmer Milch, Butter und Muskat zu Püree stampfen. Möhren in Scheiben 8 Min. garen, Erbsen 3 Min. mitgaren. Schnitzel im Öl je Seite 3 Min. braten, salzen, pfeffern.'),
  r('r03', 'Ofen-Hähnchen mit Blumenkohl & Rosmarinkartoffeln', 'gefluegel', 'kartoffel', 45, 525, 11, [
    ['Hähnchenbrust', 320, 'g', 'F'], ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Blumenkohl', 500, 'g', 'G'], ['Knoblauch', 2, 'Zehe', 'G'],
    ['Zitrone', 1, 'Stk', 'G'], ['Olivenöl', 1.5, 'EL', 'W'], ['Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, mit 1 EL Öl, Rosmarin und Salz 20 Min. backen. Hähnchen mit Zitrone, Knoblauch und restlichem Öl würzen, mit den Blumenkohlröschen dazulegen und weitere 20–25 Min. garen.'),
  r('r04', 'Hähnchen-Curry mit Möhren, Erbsen & Reis', 'gefluegel', 'reis', 30, 625, 12, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Kokosmilch light', 200, 'ml', 'D'], ['Reis', 140, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'],
    ['Kurkuma', null, '', 'W'], ['Kreuzkümmel', null, '', 'W'], ['Koriander, gemahlen', null, '', 'W']],
    'Reis kochen. Zwiebel und Ingwer im Öl andünsten, je 1 TL Kurkuma, Kreuzkümmel und Koriander kurz mitrösten (kein Currypulver, oft mit Paprika). Fleischwürfel anbraten, Möhrenscheiben und Kokosmilch dazu, 10 Min. köcheln, Erbsen 3 Min. mitgaren.'),
  r('r05', 'Puten-Frikassee mit Reis', 'gefluegel', 'reis', 35, 595, 8, [
    ['Putenbrust', 300, 'g', 'F'], ['Champignons', 200, 'g', 'G'], ['Möhren', 150, 'g', 'G'], ['Zitrone', 0.5, 'Stk', 'G'],
    ['Erbsen', 100, 'g', 'K'], ['Milch 1,5 %', 200, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Reis', 140, 'g', 'T'],
    ['Mehl', 1, 'EL', 'W'], ['Hühnerbrühe', 250, 'ml', 'W']],
    'Pute in Brühe 15 Min. gar ziehen lassen, herausnehmen, würfeln. Butter schmelzen, Mehl anschwitzen, mit Brühe und Milch glatt rühren. Möhren, Pilze und Erbsen darin 8 Min. garen, Fleisch zurück, mit Zitrone, Salz und Pfeffer abschmecken. Dazu Reis.'),
  r('r06', 'Hähnchen-Nudelpfanne mit Spinat & Tomaten', 'gefluegel', 'nudeln', 25, 595, 15, [
    ['Hähnchenbrust', 260, 'g', 'F'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Kirschtomaten', 250, 'g', 'G'], ['Knoblauch', 2, 'Zehe', 'G'],
    ['Kochsahne 15 %', 50, 'ml', 'M'], ['Parmesan', 20, 'g', 'M'], ['Vollkornnudeln', 160, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W']],
    'Nudeln kochen. Hähnchenstreifen im Öl anbraten, Knoblauch und halbierte Tomaten 3 Min. mitbraten. Spinat zusammenfallen lassen, Kochsahne und etwas Nudelwasser dazu, Nudeln untermischen, Parmesan darüber.'),
  r('r07', 'Putenröllchen mit Rahmkohlrabi & Kartoffeln', 'gefluegel', 'kartoffel', 50, 590, 10, [
    ['Putenschnitzel, dünn', 300, 'g', 'F'], ['Kochschinken, mager', 4, 'Scheiben', 'F'], ['Kohlrabi', 2, 'Stk', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Milch 1,5 %', 150, 'ml', 'M'], ['Senf', 1, 'EL', 'W'], ['Mehl', 1, 'EL', 'W'],
    ['Rapsöl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Schnitzel mit Senf bestreichen, mit Schinken belegen, aufrollen, feststecken und im Öl rundum anbraten, zugedeckt 15 Min. garen. Kohlrabi würfeln, in wenig Wasser 10 Min. garen, mit Mehl-Milch binden, mit Muskat würzen. Dazu Salzkartoffeln.'),
  r('r08', 'Ofen-Hähnchen mit Wurzelgemüse & Kräuterjoghurt', 'gefluegel', 'kartoffel', 55, 595, 14, [
    ['Hähnchenbrust', 320, 'g', 'F'], ['Möhren', 300, 'g', 'G'], ['Pastinaken', 200, 'g', 'G'], ['Kartoffeln, festkochend', 400, 'g', 'G'],
    ['Rote Zwiebel', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Olivenöl', 2, 'EL', 'W'], ['Thymian', null, '', 'W']],
    'Ofen auf 200 °C. Gemüse und Kartoffeln in Stücke schneiden, mit Öl, Thymian und Salz 25 Min. backen. Hähnchen würzen, dazulegen und 20 Min. mitgaren. Joghurt mit Kräutern und Salz verrühren und dazu reichen.'),
  r('r09', 'Putenhackbällchen in Tomatensoße mit Spaghetti', 'gefluegel', 'nudeln', 35, 655, 16, [
    ['Putenhack', 250, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Ei', 1, 'Stk', 'M'],
    ['Parmesan', 15, 'g', 'M'], ['Spaghetti', 160, 'g', 'T'], ['Semmelbrösel', 2, 'EL', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Oregano', null, '', 'W']],
    'Hack mit Ei, Bröseln, Salz und Pfeffer verkneten, kleine Bällchen formen. Zwiebel und Knoblauch andünsten, Tomaten und Oregano dazu, Bällchen hineinlegen und 15 Min. zugedeckt köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r10', 'Puten-Gyros mit Tzatziki & Reis', 'gefluegel', 'reis', 30, 580, 9, [
    ['Putenbrust', 300, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'],
    ['Knoblauch', 2, 'Zehe', 'G'], ['Joghurt 1,5 %', 250, 'g', 'M'], ['Reis', 140, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W'],
    ['Oregano', null, '', 'W'], ['Kreuzkümmel', null, '', 'W']],
    'Pute in Streifen schneiden, mit Öl, Oregano, Kreuzkümmel, 1 Zehe Knoblauch und Salz würzen (ohne Gyrosgewürz, enthält Paprika). Mit Zwiebelringen kräftig anbraten. Gurke raspeln, ausdrücken, mit Joghurt und Knoblauch zu Tzatziki rühren. Dazu Reis und Tomaten.'),
  r('r11', 'Hähnchen-Wraps mit Salat & Joghurtdip', 'gefluegel', 'brot', 25, 615, 14, [
    ['Hähnchenbrust', 260, 'g', 'F'], ['Eisbergsalat', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'],
    ['Weizentortillas', 4, 'Stk', 'B'], ['Mais', 1, 'kl. Dose', 'D'], ['Rapsöl', 1, 'TL', 'W'], ['Kreuzkümmel', null, '', 'W']],
    'Hähnchen in Streifen mit Kreuzkümmel, Salz und Pfeffer im Öl braten. Tortillas kurz in der Pfanne erwärmen. Mit Salat, Tomaten, Mais und Hähnchen füllen, Joghurt mit Salz und Kräutern als Dip darauf, einrollen.'),

  // ───────── Rind ─────────
  r('r12', 'Spaghetti Bolognese', 'rind', 'nudeln', 45, 655, 15, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Parmesan', 15, 'g', 'M'], ['Spaghetti', 180, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Olivenöl', 1, 'EL', 'W'], ['Oregano', null, '', 'W']],
    'Zwiebel, Möhre und Sellerie fein würfeln, im Öl andünsten. Hack krümelig braten, Tomatenmark kurz mitrösten. Tomaten und Oregano dazu, 25 Min. leise köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r13', 'Rinderrouladen mit Rotkohl & Salzkartoffeln', 'rind', 'kartoffel', 120, 710, 12, [
    ['Rinderrouladen (Oberschale)', 2, 'Stk (ca. 360 g)', 'F'], ['Kochschinken, mager', 2, 'Scheiben', 'F'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Gewürzgurken', 2, 'Stk', 'D'], ['Rotkohl', 1, 'Glas (350 g)', 'D'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein (oder Brühe)', 100, 'ml', 'D'], ['Senf', 1, 'EL', 'W'], ['Rapsöl', 1, 'EL', 'W'],
    ['Speisestärke', 1, 'EL', 'W'], ['Rinderbrühe', 400, 'ml', 'W']],
    'Rouladen mit Senf bestreichen, mit Schinken, Zwiebelstreifen und Gurke belegen, aufrollen und feststecken. Im Öl rundum anbraten, Tomatenmark mitrösten, mit Wein und Brühe ablöschen, zugedeckt 90 Min. schmoren. Soße mit Stärke binden. Dazu Rotkohl und Salzkartoffeln.'),
  r('r14', 'Tafelspitz mit Meerrettichsoße & Salzkartoffeln', 'rind', 'kartoffel', 150, 615, 17, [
    ['Tafelspitz', 400, 'g', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Kartoffeln, festkochend', 500, 'g', 'G'],
    ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Meerrettich (Glas)', 2, 'EL', 'D'], ['Mehl', 1, 'EL', 'W'],
    ['Lorbeer', null, '', 'W']],
    'Tafelspitz mit Suppengrün und Lorbeer in Salzwasser 2–2,5 Std. leise sieden. Butter schmelzen, Mehl anschwitzen, mit 150 ml Brühe und Milch aufkochen, Meerrettich einrühren. Fleisch in Scheiben mit Gemüse, Soße und Salzkartoffeln servieren. Restbrühe einfrieren.'),
  r('r15', 'Königsberger Klopse mit Salzkartoffeln & Roter Bete', 'rind', 'kartoffel', 50, 615, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Kartoffeln, festkochend', 500, 'g', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Kochsahne 15 %', 75, 'ml', 'M'], ['Brötchen vom Vortag', 1, 'Stk', 'B'], ['Kapern', 2, 'EL', 'D'],
    ['Rote Bete (Glas)', 200, 'g', 'D'], ['Mehl', 1, 'EL', 'W'], ['Rinderbrühe', 500, 'ml', 'W']],
    'Brötchen einweichen, ausdrücken, mit Hack, Ei, Zwiebelwürfeln, Salz und Pfeffer verkneten, 8 Klopse formen. In siedender Brühe 15 Min. ziehen lassen. Mehl mit etwas Wasser verrühren, Brühe damit binden, Kochsahne, Kapern und Zitronensaft dazu. Mit Kartoffeln und Roter Bete servieren.'),
  r('r16', 'Frikadellen mit Kartoffelsalat (Essig & Öl)', 'rind', 'kartoffel', 50, 570, 18, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Schnittlauch', 1, 'Bund', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Ei', 1, 'Stk', 'M'], ['Brötchen vom Vortag', 0.5, 'Stk', 'B'], ['Senf', 1, 'TL', 'W'],
    ['Rapsöl', 1.5, 'EL', 'W'], ['Essig', 3, 'EL', 'W'], ['Gemüsebrühe', 150, 'ml', 'W']],
    'Pellkartoffeln kochen, pellen, in Scheiben schneiden. Warme Brühe mit Essig, 1 EL Öl, Zwiebelwürfeln, Salz und Pfeffer darüber gießen, mit Gurke und Schnittlauch mischen, ziehen lassen. Hack mit eingeweichtem Brötchen, Ei, Senf und Zwiebel verkneten, 4 Frikadellen in restlichem Öl braten.'),
  r('r17', 'Rinderhüftsteak mit Bohnen & Petersilienkartoffeln', 'rind', 'kartoffel', 30, 540, 12, [
    ['Rinderhüftsteak', 300, 'g', 'F'], ['Grüne Bohnen', 400, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Butter', 10, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Bohnenkraut', null, '', 'W']],
    'Kartoffeln kochen, mit Butter und Petersilie schwenken. Bohnen mit Bohnenkraut 10 Min. garen, mit angedünsteter Zwiebel mischen. Steaks im Öl je Seite 3–4 Min. braten, 3 Min. ruhen lassen, salzen, pfeffern.'),
  r('r18', 'Kohlrouladen mit Salzkartoffeln', 'rind', 'kartoffel', 75, 595, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Weißkohl', 1, 'kl. Kopf', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Kartoffeln, festkochend', 500, 'g', 'G'], ['Ei', 1, 'Stk', 'M'], ['Reis', 40, 'g', 'T'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Rapsöl', 1, 'EL', 'W'], ['Rinderbrühe', 300, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    '8 Kohlblätter 3 Min. blanchieren. Reis vorkochen, mit Hack, Ei, Zwiebel, Salz und Pfeffer mischen. Auf die Blätter verteilen, einrollen, binden. Im Öl anbraten, Tomatenmark, Brühe und Kümmel dazu, zugedeckt 40 Min. schmoren. Dazu Salzkartoffeln.'),
  r('r19', 'Sauerbraten mit Rotkohl & Klößen', 'rind', 'kloesse', 180, 735, 16, [
    ['Rinderschmorbraten (Schulter)', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Rotkohl', 1, 'Glas (350 g)', 'D'],
    ['Kartoffelklöße (Halb & Halb)', 4, 'Stk', 'T'], ['Rosinen', 20, 'g', 'T'], ['Rotwein', 250, 'ml', 'D'], ['Rotweinessig', 250, 'ml', 'W'],
    ['Rapsöl', 1, 'EL', 'W'], ['Lorbeer, Wacholder, Nelken', null, '', 'W']],
    'ACHTUNG: 3 Tage vorher einlegen! Wein, Essig, 250 ml Wasser, Zwiebel, Möhre und Gewürze aufkochen, abkühlen lassen, Fleisch darin 3 Tage kühl marinieren. Fleisch trocken tupfen, im Öl anbraten, mit der Hälfte der Beize 2 Std. schmoren. Soße mit Rosinen einkochen. Dazu Rotkohl und Klöße.'),
  r('r20', 'Weißkohl-Hack-Pfanne mit Kartoffeln', 'rind', 'kartoffel', 35, 530, 13, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Weißkohl', 500, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Gemüsebrühe', 150, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    'Kartoffeln würfeln und vorkochen. Hack im Öl krümelig braten, Zwiebel und Tomatenmark dazu. Kohl in Streifen schneiden, mit Kümmel und Brühe dazugeben, 12 Min. zugedeckt dünsten. Kartoffeln untermischen und anbraten.'),

  // ───────── Schwein ─────────
  r('r21', 'Schweinefilet in Champignonrahm mit Spätzle', 'schwein', 'spaetzle', 30, 645, 17, [
    ['Schweinefilet', 350, 'g', 'F'], ['Champignons', 250, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 75, 'ml', 'M'], ['Spätzle (Kühlregal)', 350, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 100, 'ml', 'W']],
    'Filet in Medaillons schneiden, im Öl je Seite 3 Min. braten, warm stellen. Zwiebel und Pilze anbraten, Brühe und Kochsahne dazu, einkochen lassen. Fleisch zurück in die Soße. Spätzle in der Pfanne erwärmen. Mit Petersilie bestreuen.'),
  r('r22', 'Kasseler mit Sauerkraut & Kartoffelpüree', 'schwein', 'kartoffel', 40, 600, 15, [
    ['Kasseler (ohne Knochen)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 700, 'g', 'G'],
    ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Sauerkraut', 500, 'g', 'D'], ['Lorbeer', null, '', 'W'],
    ['Muskat', null, '', 'W']],
    'Sauerkraut mit Zwiebel, Lorbeer und etwas Wasser 20 Min. köcheln, Kasseler-Scheiben die letzten 10 Min. darauf erwärmen. Kartoffeln kochen, mit Milch, Butter und Muskat zu Püree stampfen.'),
  r('r23', 'Schnitzel natur mit Rahmspinat & Salzkartoffeln', 'schwein', 'kartoffel', 35, 535, 12, [
    ['Schweineschnitzel (Oberschale)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Blattspinat', 450, 'g', 'K'], ['Kochsahne 15 %', 50, 'ml', 'M'],
    ['Rapsöl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen. Zwiebel und Knoblauch andünsten, aufgetauten Spinat dazu, mit Kochsahne, Salz und Muskat 5 Min. köcheln. Schnitzel dünn klopfen, im Öl je Seite 2–3 Min. braten, salzen und pfeffern.'),
  r('r24', 'Geschnetzeltes Zürcher Art mit Bandnudeln', 'schwein', 'nudeln', 30, 610, 15, [
    ['Schweineschnitzel (Oberschale)', 300, 'g', 'F'], ['Champignons', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bandnudeln', 160, 'g', 'T'], ['Weißwein (oder Brühe)', 50, 'ml', 'D'],
    ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 100, 'ml', 'W']],
    'Nudeln kochen. Fleisch in feine Streifen schneiden, portionsweise scharf anbraten, herausnehmen. Zwiebel und Pilze braten, mit Wein ablöschen, Brühe und Kochsahne dazu, cremig einkochen. Fleisch zurück, abschmecken, Petersilie darüber.'),
  r('r25', 'Schweinemedaillons mit Rosenkohl & Kartoffelpüree', 'schwein', 'kartoffel', 40, 615, 13, [
    ['Schweinefilet', 320, 'g', 'F'], ['Rosenkohl', 400, 'g', 'G'], ['Kartoffeln, mehligkochend', 700, 'g', 'G'],
    ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 15, 'g', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, mit Milch, 10 g Butter und Muskat stampfen. Rosenkohl putzen, 10 Min. garen, in 5 g Butter schwenken. Filet in Medaillons schneiden, im Öl je Seite 3 Min. braten.'),
  r('r26', 'Schweinebraten mit Rahmwirsing & Klößen', 'schwein', 'kloesse', 120, 635, 12, [
    ['Schweinebraten (Nuss/Oberschale)', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Wirsing', 500, 'g', 'G'],
    ['Milch 1,5 %', 100, 'ml', 'M'], ['Kartoffelklöße (Halb & Halb)', 4, 'Stk', 'T'], ['Rapsöl', 1, 'EL', 'W'],
    ['Speisestärke', 1, 'EL', 'W'], ['Rinderbrühe', 400, 'ml', 'W'], ['Kümmel', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 180 °C. Braten mit Salz und Kümmel einreiben, im Bräter anbraten, Zwiebeln und Möhre dazu, Brühe angießen, 90 Min. im Ofen garen. Soße mit Stärke binden. Wirsing in Streifen 8 Min. dünsten, mit Milch und Muskat cremig einkochen. Dazu Klöße.'),
  r('r27', 'Schweinefilet-Pfanne mit Möhren, Erbsen & Reis', 'schwein', 'reis', 25, 585, 9, [
    ['Schweinefilet', 300, 'g', 'F'], ['Möhren', 250, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Reis', 140, 'g', 'T'], ['Sojasoße', 2, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen. Filet in Streifen im heißen Öl anbraten, herausnehmen. Zwiebel, Ingwer und Möhrenstifte 5 Min. braten, Erbsen 2 Min. mit. Fleisch zurück, mit Sojasoße und 3 EL Wasser ablöschen.'),

  // ───────── Wild ─────────
  r('r28', 'Rehgulasch mit Spätzle & Rotkohl', 'wild', 'spaetzle', 120, 740, 13, [
    ['Rehgulasch', 400, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Spätzle (Kühlregal)', 250, 'g', 'M'],
    ['Rotkohl', 250, 'g', 'D'], ['Preiselbeeren (Glas)', 1, 'EL', 'D'], ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein', 100, 'ml', 'D'],
    ['Wildfond', 300, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Speisestärke', 1, 'EL', 'W'], ['Wacholder, Lorbeer', null, '', 'W']],
    'Fleisch portionsweise im Öl anbraten. Zwiebeln und Möhre dazu, Tomatenmark mitrösten. Mit Rotwein und Fond ablöschen, Wacholder und Lorbeer dazu, zugedeckt 90 Min. schmoren. Mit Preiselbeeren abschmecken, mit Stärke binden. Dazu Spätzle und Rotkohl.'),
  r('r29', 'Rehkeulenbraten mit Rosenkohl & Kartoffeln', 'wild', 'kartoffel', 120, 700, 13, [
    ['Rehkeule (ohne Knochen)', 400, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Knollensellerie', 100, 'g', 'G'],
    ['Rosenkohl', 400, 'g', 'G'], ['Kartoffeln, festkochend', 500, 'g', 'G'], ['Kochsahne 15 %', 50, 'ml', 'M'],
    ['Preiselbeeren (Glas)', 2, 'EL', 'D'], ['Rotwein', 100, 'ml', 'D'], ['Wildfond', 300, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Wacholder, Thymian', null, '', 'W']],
    'Ofen auf 160 °C. Keule würzen, im Öl rundum anbraten. Gemüse mitrösten, mit Rotwein und Fond ablöschen, Wacholder und Thymian dazu, 80–90 Min. im Ofen schmoren. Soße passieren, mit Kochsahne und Preiselbeeren verfeinern. Dazu Rosenkohl und Kartoffeln.'),
  r('r30', 'Wildschweinbraten mit Rotkohl & Klößen', 'wild', 'kloesse', 150, 740, 14, [
    ['Wildschweinkeule (ohne Knochen)', 400, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Suppengrün', 1, 'Bund', 'G'],
    ['Kartoffelklöße (Halb & Halb)', 4, 'Stk', 'T'], ['Rotkohl', 300, 'g', 'D'], ['Rotwein', 150, 'ml', 'D'], ['Wildfond', 300, 'ml', 'D'],
    ['Rapsöl', 1, 'EL', 'W'], ['Speisestärke', 1, 'EL', 'W'], ['Wacholder, Lorbeer, Piment', null, '', 'W']],
    'Ofen auf 160 °C. Keule würzen, im Öl anbraten. Suppengrün und Zwiebel mitrösten, mit Wein und Fond ablöschen, Gewürze dazu, 2 Std. zugedeckt im Ofen schmoren. Soße passieren und binden. Dazu Rotkohl und Klöße.'),
  r('r31', 'Wildschwein-Ragout mit Champignons & Bandnudeln', 'wild', 'nudeln', 100, 695, 15, [
    ['Wildschwein-Gulasch', 350, 'g', 'F'], ['Champignons', 250, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Bandnudeln', 160, 'g', 'T'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Rotwein', 100, 'ml', 'D'], ['Wildfond', 250, 'ml', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Thymian, Wacholder', null, '', 'W']],
    'Fleisch im Öl portionsweise anbraten. Zwiebeln und Tomatenmark dazu, mit Wein und Fond ablöschen, Gewürze dazu, 70 Min. schmoren. Pilze anbraten und die letzten 10 Min. mitgaren. Mit Bandnudeln servieren.'),
  r('r32', 'Wildhack-Bolognese mit Spaghetti', 'wild', 'nudeln', 50, 655, 12, [
    ['Wildhack (Reh oder Wildschwein)', 250, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Spaghetti', 180, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Rotwein', 50, 'ml', 'D'], ['Olivenöl', 1, 'EL', 'W'], ['Rosmarin, Wacholder', null, '', 'W']],
    'Gemüse fein würfeln und im Öl andünsten. Wildhack krümelig braten, mit Rotwein ablöschen. Tomaten, Rosmarin und 2 zerdrückte Wacholderbeeren dazu, 30 Min. köcheln. Mit Spaghetti servieren.'),

  // ───────── Suppen & Eintöpfe (4 Portionen = 2 Tage, inkl. Brot) ─────────
  r('r33', 'Kartoffelsuppe mit Geflügelwürstchen', 'suppe', 'eintopf', 45, 635, 16, [
    ['Geflügel-Wiener', 4, 'Stk', 'F'], ['Kartoffeln, mehligkochend', 1200, 'g', 'G'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bauernbrot', 8, 'Scheiben', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Gemüsebrühe', 1500, 'ml', 'W'],
    ['Majoran', null, '', 'W']],
    'Zwiebeln, Suppengrün und Kartoffeln würfeln, im Öl andünsten. Brühe und Majoran dazu, 20 Min. kochen. Teilweise pürieren, Kochsahne einrühren. Würstchen in Scheiben darin erwärmen. Mit Brot servieren. Hälfte für Tag 2 kühl stellen.'),
  r('r34', 'Erbseneintopf mit Kasseler', 'suppe', 'eintopf', 75, 665, 8, [
    ['Kasseler (ohne Knochen)', 300, 'g', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 400, 'g', 'G'],
    ['Bauernbrot', 4, 'Scheiben', 'B'], ['Getrocknete Schälerbsen', 400, 'g', 'T'], ['Gemüsebrühe', 2000, 'ml', 'W'], ['Majoran', null, '', 'W']],
    'Erbsen mit Brühe aufkochen und 30 Min. köcheln. Gewürfeltes Suppengrün, Zwiebeln und Kartoffeln dazu, weitere 25 Min. kochen. Kasseler gewürfelt 10 Min. darin ziehen lassen, mit Majoran abschmecken. Mit Brot servieren.'),
  r('r35', 'Linseneintopf mit Geflügelwürstchen', 'suppe', 'eintopf', 60, 585, 12, [
    ['Geflügel-Wiener', 4, 'Stk', 'F'], ['Suppengrün', 1, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 400, 'g', 'G'],
    ['Bauernbrot', 4, 'Scheiben', 'B'], ['Tellerlinsen', 300, 'g', 'T'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Essig', 2, 'EL', 'W'], ['Gemüsebrühe', 1500, 'ml', 'W']],
    'Zwiebel und Suppengrün im Öl andünsten, Tomatenmark kurz mitrösten. Linsen, Kartoffelwürfel und Brühe dazu, 35 Min. köcheln. Würstchen in Scheiben darin erwärmen, mit Essig, Salz und Pfeffer abschmecken. Mit Brot servieren.'),
  r('r36', 'Hühnersuppe mit Nudeln & Gemüse', 'suppe', 'eintopf', 60, 550, 5, [
    ['Hähnchenbrust', 500, 'g', 'F'], ['Suppengrün', 2, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Bauernbrot', 4, 'Scheiben', 'B'], ['Suppennudeln', 250, 'g', 'T'], ['Hühnerbrühe', 2000, 'ml', 'W']],
    'Hähnchen mit Zwiebel in der Brühe 20 Min. sieden, herausnehmen und zerzupfen. Suppengrün würfeln, 10 Min. in der Brühe garen. Nudeln und Erbsen nach Packungsangabe mitkochen, Fleisch zurück, Petersilie darüber. Mit Brot servieren.'),
  r('r37', 'Rindfleisch-Gemüse-Eintopf mit Blumenkohl', 'suppe', 'eintopf', 120, 525, 7, [
    ['Suppenfleisch vom Rind (mager)', 500, 'g', 'F'], ['Suppengrün', 2, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, festkochend', 800, 'g', 'G'],
    ['Blumenkohl', 400, 'g', 'G'], ['Grüne Bohnen', 200, 'g', 'G'], ['Erbsen', 150, 'g', 'K'], ['Bauernbrot', 4, 'Scheiben', 'B'],
    ['Lorbeer', null, '', 'W']],
    'Fleisch mit Zwiebel und Lorbeer in 2 l Salzwasser 75 Min. leise kochen, herausnehmen und würfeln. Gewürfeltes Gemüse und Kartoffeln in der Brühe 20 Min. garen, Erbsen und Fleisch dazu. Abschmecken und mit Brot servieren.'),
  r('r38', 'Weißkohleintopf mit Rinderhack', 'suppe', 'eintopf', 50, 565, 10, [
    ['Rinderhack, mager (5 %)', 400, 'g', 'F'], ['Weißkohl', 800, 'g', 'G'], ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Möhren', 2, 'Stk', 'G'], ['Bauernbrot', 8, 'Scheiben', 'B'], ['Tomatenmark', 1, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'],
    ['Gemüsebrühe', 1500, 'ml', 'W'], ['Kümmel', null, '', 'W']],
    'Hack im Öl krümelig braten, Zwiebeln und Tomatenmark mitrösten. Kohl in Streifen, Kartoffeln und Möhren in Würfeln dazu, mit Brühe auffüllen, Kümmel dazu, 30 Min. köcheln. Mit Brot servieren.'),
  r('r39', 'Grüne-Bohnen-Eintopf mit Rindfleisch', 'suppe', 'eintopf', 90, 520, 8, [
    ['Rindergulasch (Keule)', 500, 'g', 'F'], ['Grüne Bohnen', 800, 'g', 'G'], ['Kartoffeln, festkochend', 800, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'],
    ['Bauernbrot', 4, 'Scheiben', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Rinderbrühe', 1500, 'ml', 'W'], ['Bohnenkraut', null, '', 'W']],
    'Fleisch im Öl anbraten, Zwiebeln dazu, mit Brühe auffüllen und 50 Min. köcheln. Bohnen in Stücken, Kartoffelwürfel und Bohnenkraut dazu, 25 Min. weiterkochen. Abschmecken, mit Brot servieren.'),
  r('r40', 'Steckrübeneintopf mit Kasseler', 'suppe', 'eintopf', 70, 490, 8, [
    ['Kasseler (ohne Knochen)', 400, 'g', 'F'], ['Steckrübe', 1000, 'g', 'G'], ['Kartoffeln, mehligkochend', 500, 'g', 'G'], ['Möhren', 400, 'g', 'G'],
    ['Zwiebeln', 2, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Bauernbrot', 4, 'Scheiben', 'B'], ['Gemüsebrühe', 1500, 'ml', 'W']],
    'Steckrübe, Kartoffeln, Möhren und Zwiebeln würfeln, mit Brühe 30 Min. kochen. Kasseler gewürfelt dazu, 10 Min. ziehen lassen. Grob stampfen oder stückig lassen, Petersilie darüber. Mit Brot servieren.'),
  r('r41', 'Hack-Lauch-Suppe mit Kräuterkäse (light)', 'suppe', 'eintopf', 40, 515, 12, [
    ['Rinderhack, mager (5 %)', 400, 'g', 'F'], ['Lauch', 3, 'Stangen', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Champignons', 250, 'g', 'G'],
    ['Kräuterfrischkäse light', 200, 'g', 'M'], ['Baguette', 1.5, 'Stk', 'B'], ['Rapsöl', 1, 'EL', 'W'], ['Gemüsebrühe', 1200, 'ml', 'W']],
    'Hack im Öl krümelig braten, Zwiebel, Lauchringe und Pilze dazu, 5 Min. dünsten. Brühe angießen, 15 Min. köcheln. Frischkäse einrühren, bis er geschmolzen ist. Mit Baguette servieren.'),
  r('r42', 'Tomatensuppe mit Hackbällchen & Reis', 'suppe', 'eintopf', 50, 545, 11, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Zwiebeln', 2, 'Stk', 'G'], ['Knoblauch', 2, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Kochsahne 15 %', 100, 'ml', 'M'], ['Bauernbrot', 4, 'Scheiben', 'B'], ['Reis', 150, 'g', 'T'],
    ['Semmelbrösel', 30, 'g', 'T'], ['Passierte Tomaten', 1000, 'g', 'D'], ['Stückige Tomaten', 400, 'g', 'D'],
    ['Gemüsebrühe', 750, 'ml', 'W']],
    'Hack mit Ei, Bröseln, Salz und Pfeffer zu kleinen Bällchen formen. Zwiebeln und Knoblauch andünsten, Tomaten und Brühe dazu, aufkochen. Bällchen und Reis hineingeben, 20 Min. leise köcheln. Kochsahne und Basilikum einrühren. Mit Brot servieren.'),

  // ───────── Aufläufe ─────────
  r('r43', 'Nudelauflauf mit Schinken & Brokkoli', 'auflauf', 'nudeln', 45, 680, 14, [
    ['Kochschinken, mager', 150, 'g', 'F'], ['Brokkoli', 400, 'g', 'G'], ['Milch 1,5 %', 300, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'],
    ['Reibekäse light', 60, 'g', 'M'], ['Penne', 180, 'g', 'T'], ['Mehl', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Nudeln 2 Min. kürzer kochen, Brokkoli die letzten 3 Min. mitgaren. Mit Schinkenwürfeln in eine Form geben. Milch, Ei, Mehl, Salz und Muskat verquirlen, darüber gießen, Käse darauf, 25 Min. backen.'),
  r('r44', 'Kartoffel-Hack-Auflauf mit Lauch', 'auflauf', 'kartoffel', 60, 635, 15, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Kartoffeln, festkochend', 700, 'g', 'G'], ['Lauch', 2, 'Stangen', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Milch 1,5 %', 200, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln in dünnen Scheiben 5 Min. vorkochen. Hack mit Zwiebel und Tomatenmark braten, Lauchringe 3 Min. mitdünsten. Abwechselnd mit Kartoffeln in die Form schichten. Milch, Ei, Salz und Muskat verquirlen, darüber gießen, Käse darauf, 35 Min. backen.'),
  r('r45', 'Hähnchen-Kartoffel-Gratin mit Brokkoli', 'auflauf', 'kartoffel', 60, 590, 12, [
    ['Hähnchenbrust', 280, 'g', 'F'], ['Kartoffeln, festkochend', 600, 'g', 'G'], ['Brokkoli', 300, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 250, 'ml', 'M'], ['Kochsahne 15 %', 50, 'ml', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Muskat', null, '', 'W']],
    'Ofen auf 190 °C. Kartoffeln in dünne Scheiben schneiden, mit Brokkoliröschen und Hähnchenwürfeln in die Form geben. Milch, Kochsahne, Knoblauch, Salz und Muskat verrühren, darüber gießen. Zugedeckt 25 Min., dann mit Käse offen 15 Min. backen.'),
  r('r46', 'Lasagne (light)', 'auflauf', 'nudeln', 90, 750, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Möhre', 1, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 400, 'ml', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Lasagneplatten', 150, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Speisestärke', 2, 'EL', 'W'], ['Oregano', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Hack mit Zwiebel, Möhre und Knoblauch braten, Tomaten und Oregano dazu, 15 Min. köcheln. Milch mit Stärke, Salz und Muskat unter Rühren aufkochen (Béchamel ohne Butter). Abwechselnd Platten, Hacksoße und Béchamel schichten, Käse darauf, bei 180 °C 40 Min. backen.'),
  r('r47', 'Wirsing-Hack-Auflauf', 'auflauf', 'kartoffel', 60, 585, 17, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Wirsing', 600, 'g', 'G'], ['Kartoffeln, festkochend', 500, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Kochsahne 15 %', 75, 'ml', 'M'], ['Reibekäse light', 40, 'g', 'M'], ['Gemüsebrühe', 200, 'ml', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln in Scheiben vorkochen. Hack mit Zwiebel braten. Wirsing in Streifen 5 Min. in der Brühe dünsten. Alles in eine Form schichten, Kochsahne mit Muskat darüber, Käse darauf, 30 Min. backen.'),
  r('r48', 'Shepherd\'s Pie mit Rinderhack', 'auflauf', 'kartoffel', 60, 620, 14, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Kartoffeln, mehligkochend', 700, 'g', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Milch 1,5 %', 150, 'ml', 'M'], ['Butter', 10, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Rinderbrühe', 200, 'ml', 'W'], ['Thymian', null, '', 'W']],
    'Kartoffeln kochen und mit Milch und Butter zu Püree stampfen. Hack mit Zwiebel und Möhrenwürfeln braten, Tomatenmark, Thymian und Brühe dazu, 10 Min. einkochen, Erbsen untermischen. In eine Form geben, Püree darauf verstreichen, bei 200 °C 25 Min. goldbraun backen.'),
  r('r49', 'Puten-Gnocchi-Auflauf mit Spinat & Tomate', 'auflauf', 'gnocchi', 35, 725, 11, [
    ['Putenbrust', 250, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Blattspinat', 300, 'g', 'K'],
    ['Gnocchi (Kühlregal)', 500, 'g', 'M'], ['Mozzarella light', 125, 'g', 'M'], ['Stückige Tomaten', 400, 'g', 'D'],
    ['Olivenöl', 1, 'TL', 'W'], ['Oregano', null, '', 'W']],
    'Ofen auf 200 °C. Putenwürfel im Öl anbraten, Zwiebel und Knoblauch dazu. Tomaten, aufgetauten Spinat und Oregano einrühren, 5 Min. köcheln. Mit den rohen Gnocchi in eine Form geben, Mozzarella darauf, 20 Min. backen.'),
  r('r50', 'Cannelloni mit Rinderhack & Spinat', 'auflauf', 'nudeln', 70, 635, 12, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Blattspinat', 300, 'g', 'K'],
    ['Magerquark', 100, 'g', 'M'], ['Reibekäse light', 50, 'g', 'M'], ['Cannelloni', 12, 'Stk', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Oregano', null, '', 'W']],
    'Ofen auf 180 °C. Hack mit Zwiebel und Knoblauch braten, ausgedrückten Spinat und Quark untermischen, würzen. In die Cannelloni füllen. Hälfte der Tomaten in die Form, Röhren darauf, mit restlichen Tomaten (mit Oregano gewürzt) bedecken, Käse darauf, 35 Min. backen.'),

  // ───────── Vegetarisch ─────────
  r('r51', 'Pellkartoffeln mit Kräuterquark & Gurkensalat', 'veg', 'kartoffel', 30, 545, 7, [
    ['Kartoffeln, festkochend', 800, 'g', 'G'], ['Salatgurke', 1, 'Stk', 'G'], ['Radieschen', 1, 'Bund', 'G'], ['Schnittlauch & Dill', 1, 'Bund', 'G'],
    ['Zwiebel', 0.5, 'Stk', 'G'], ['Magerquark', 400, 'g', 'M'], ['Milch 1,5 %', 50, 'ml', 'M'], ['Joghurt 1,5 %', 100, 'g', 'M'],
    ['Leinöl', 1, 'EL', 'W'], ['Essig', 1, 'EL', 'W']],
    'Kartoffeln mit Schale kochen. Quark mit Milch, Leinöl, gehackten Kräutern, Radieschen, Salz und Pfeffer glatt rühren. Gurke hobeln, mit Joghurt, Essig, Dill und Zwiebel anmachen.'),
  r('r52', 'Spätzle mit Rahmchampignons & Salat', 'veg', 'spaetzle', 30, 560, 17, [
    ['Champignons', 400, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Blattsalat', 1, 'Stk', 'G'],
    ['Spätzle (Kühlregal)', 400, 'g', 'M'], ['Kochsahne 15 %', 100, 'ml', 'M'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 100, 'ml', 'W'],
    ['Essig', 1, 'EL', 'W']],
    'Pilze in Scheiben mit Zwiebel im Öl kräftig anbraten. Brühe und Kochsahne dazu, cremig einkochen, mit Petersilie abschmecken. Spätzle in der Pfanne erwärmen. Salat mit Essig, Salz und etwas Wasser anmachen.'),
  r('r53', 'Gemüse-Reis-Pfanne mit Ei', 'veg', 'reis', 25, 600, 14, [
    ['Möhren', 200, 'g', 'G'], ['Lauch', 1, 'Stange', 'G'], ['Blumenkohl', 250, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Erbsen', 150, 'g', 'K'], ['Eier', 3, 'Stk', 'M'], ['Reis', 150, 'g', 'T'], ['Sojasoße', 2, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen (am besten vom Vortag). Gemüse klein schneiden, im Öl 5 Min. braten. Reis dazu und anbraten. Eier verquirlen, in die Pfanne geben und stocken lassen, alles mischen, mit Sojasoße abschmecken.'),
  r('r54', 'Spaghetti mit Tomatensoße & Parmesan', 'veg', 'nudeln', 25, 560, 12, [
    ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 2, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'], ['Parmesan', 30, 'g', 'M'],
    ['Spaghetti', 200, 'g', 'T'], ['Stückige Tomaten', 800, 'g', 'D'], ['Olivenöl', 1, 'EL', 'W']],
    'Zwiebel und Knoblauch im Öl andünsten, Tomaten dazu, 20 Min. einkochen, salzen, pfeffern. Spaghetti kochen, mit Soße mischen, Basilikum und Parmesan darüber.'),
  r('r55', 'Ofen-Kartoffelpuffer mit Apfelmus', 'veg', 'kartoffel', 45, 610, 13, [
    ['Kartoffeln, mehligkochend', 800, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Eier', 2, 'Stk', 'M'], ['Apfelmus', 300, 'g', 'D'],
    ['Mehl', 3, 'EL', 'W'], ['Rapsöl', 1.5, 'EL', 'W']],
    'Ofen auf 220 °C. Kartoffeln und Zwiebel reiben, gut ausdrücken, mit Eiern, Mehl und Salz mischen. Blech mit Backpapier mit der Hälfte des Öls bepinseln, flache Puffer setzen, mit restlichem Öl bepinseln, 15 Min. backen, wenden, 10 Min. weiterbacken. Mit Apfelmus servieren.'),
  r('r56', 'Linsen-Bolognese mit Vollkornspaghetti', 'veg', 'nudeln', 40, 700, 11, [
    ['Möhre', 1, 'Stk', 'G'], ['Staudensellerie', 1, 'Stange', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Parmesan', 15, 'g', 'M'], ['Rote Linsen', 120, 'g', 'T'], ['Vollkornspaghetti', 180, 'g', 'T'], ['Passierte Tomaten', 500, 'g', 'D'],
    ['Tomatenmark', 1, 'EL', 'D'], ['Olivenöl', 1, 'EL', 'W'], ['Oregano', null, '', 'W']],
    'Gemüse fein würfeln, im Öl andünsten, Tomatenmark mitrösten. Linsen, Tomaten, 200 ml Wasser und Oregano dazu, 20 Min. köcheln. Mit Spaghetti und Parmesan servieren.'),
  r('r57', 'Kartoffel-Spinat-Frittata mit Salat', 'veg', 'kartoffel', 35, 575, 17, [
    ['Kartoffeln, festkochend', 500, 'g', 'G'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Blattsalat', 1, 'Stk', 'G'],
    ['Eier', 4, 'Stk', 'M'], ['Reibekäse light', 30, 'g', 'M'], ['Bauernbrot', 2, 'Scheiben', 'B'], ['Rapsöl', 1, 'TL', 'W'],
    ['Essig', 1, 'EL', 'W']],
    'Kartoffeln kochen, in Scheiben schneiden, mit Zwiebel im Öl anbraten. Spinat zusammenfallen lassen. Eier mit Käse, Salz und Pfeffer verquirlen, darüber gießen, zugedeckt bei kleiner Hitze 10 Min. stocken lassen. Dazu Salat und Brot.'),
  r('r58', 'Blumenkohl-Brokkoli-Gratin mit Kartoffeln', 'veg', 'kartoffel', 60, 560, 12, [
    ['Kartoffeln, festkochend', 700, 'g', 'G'], ['Blumenkohl', 300, 'g', 'G'], ['Brokkoli', 250, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Milch 1,5 %', 300, 'ml', 'M'], ['Ei', 1, 'Stk', 'M'], ['Reibekäse light', 70, 'g', 'M'], ['Speisestärke', 1, 'EL', 'W'], ['Muskat', null, '', 'W']],
    'Ofen auf 190 °C. Kartoffeln in dünne Scheiben, Blumenkohl und Brokkoli in Röschen in eine Form schichten. Milch, Ei, Stärke, Knoblauch, Salz und Muskat verquirlen, darüber gießen. Zugedeckt 30 Min., dann mit Käse offen 15 Min. backen.'),
  r('r59', 'Gnocchi mit Tomaten, Spinat & Mozzarella', 'veg', 'gnocchi', 20, 590, 13, [
    ['Kirschtomaten', 300, 'g', 'G'], ['Blattspinat, frisch', 150, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Gnocchi (Kühlregal)', 500, 'g', 'M'], ['Mozzarella light', 125, 'g', 'M'], ['Parmesan', 20, 'g', 'M'], ['Olivenöl', 1, 'TL', 'W']],
    'Gnocchi im Öl goldbraun braten. Knoblauch und halbierte Tomaten 3 Min. mitbraten, Spinat zusammenfallen lassen. Mozzarellawürfel darauf schmelzen lassen, mit Basilikum und Parmesan servieren.'),
  r('r60', 'Senfeier mit Kartoffelpüree & Spinat', 'veg', 'kartoffel', 35, 610, 15, [
    ['Kartoffeln, mehligkochend', 700, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Blattspinat', 300, 'g', 'K'], ['Eier', 5, 'Stk', 'M'],
    ['Milch 1,5 %', 300, 'ml', 'M'], ['Senf (mittelscharf)', 2, 'EL', 'W'], ['Mehl', 1.5, 'EL', 'W'], ['Gemüsebrühe', 200, 'ml', 'W'],
    ['Muskat', null, '', 'W']],
    'Eier 9 Min. hart kochen. Kartoffeln kochen, mit 150 ml Milch und Muskat stampfen. Mehl in einem Topf mit Brühe und restlicher Milch glatt rühren und aufkochen, Senf einrühren. Spinat mit Zwiebel dünsten. Eier halbieren und in der Senfsoße servieren.'),
];
