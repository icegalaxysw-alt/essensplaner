// Einmalig: 25 Mittagsgerichte, angelehnt an die Rezeptsammlung (PDF), angepasst an eure Regeln
// (ohne Fisch/Paprika/Aubergine/Kürbis/Pilze, ca. 700 kcal, ≤ 20 g Fett). Zubereitung in eigenen Worten.
import { RECIPES } from '../recipes.js';
import { writeRecipes } from './write-recipes.mjs';

const R = (id, name, cat, base, time, kcal, fat, ing, steps) => ({ id, name, cat, base, time, kcal, fat, ing, steps });
const NEW = [
  R('r61', 'Cornflakes-Hähnchen auf Salat mit Ofenkartoffeln', 'gefluegel', 'kartoffel', 40, 710, 15, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Kartoffeln, festkochend', 550, 'g', 'G'], ['Blattsalat', 1, 'Stk', 'G'], ['Salatgurke', 0.5, 'Stk', 'G'],
    ['Tomaten', 2, 'Stk', 'G'], ['Möhren', 1, 'Stk', 'G'], ['Ei', 1, 'Stk', 'M'], ['Feta light', 60, 'g', 'M'], ['Cornflakes (ungezuckert)', 60, 'g', 'T'],
    ['Senf', 1, 'TL', 'W'], ['Honig', 1, 'TL', 'W'], ['Balsamico', 2, 'EL', 'W'], ['Olivenöl', 1, 'EL', 'W'], ['Rapsöl', 1, 'TL', 'W']],
    'Ofen auf 200 °C. Kartoffelspalten mit 1 TL Öl und Salz 30 Min. backen. Hähnchen in Stücke schneiden, trocken tupfen, durch das verquirlte Ei ziehen und in zerdrückten Cornflakes wälzen. Nach 12 Min. mit aufs Blech legen und 15–18 Min. knusprig backen. Salat mit Gurke, Möhre und Tomaten mischen, mit Senf, Honig, Balsamico und Olivenöl anmachen, Feta darüberbröseln.'),
  R('r62', 'Kartoffel-Hack-Auflauf mit Blumenkohl & Kräuterfrischkäse', 'auflauf', 'kartoffel', 50, 690, 16, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Kartoffeln, festkochend', 750, 'g', 'G'], ['Blumenkohl', 400, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Kräuterfrischkäse light', 100, 'g', 'M'], ['Reibekäse light', 60, 'g', 'M'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Italienische Kräuter', null, '', 'W']],
    'Kartoffeln in Scheiben 10 Min. vorkochen, Blumenkohlröschen die letzten 5 Min. mitgaren. Hack mit Zwiebel krümelig braten, Tomatenmark, halbierte Tomaten, Kräuter und Frischkäse einrühren. Kartoffeln, Blumenkohl und Hack in eine Form schichten, Käse darüber, bei 180 °C 20 Min. backen.'),
  R('r63', 'Gefüllte Ofenkartoffeln mit Hack, Schafskäse & Kräuterdip', 'rind', 'kartoffel', 60, 715, 14, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Kartoffeln, mehligkochend (groß)', 900, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Lauch', 1, 'Stange', 'G'],
    ['Schnittlauch & Petersilie', 1, 'Bund', 'G'], ['Feta light', 60, 'g', 'M'], ['Magerquark', 250, 'g', 'M'], ['Kräuterfrischkäse light', 50, 'g', 'M'],
    ['Rapsöl', 1, 'TL', 'W']],
    'Kartoffeln 20 Min. vorkochen, dann bei 200 °C 25 Min. backen. Hack mit Zwiebel und Lauchringen im Öl braten, Feta hineinbröseln. Kartoffeln längs einschneiden, aufdrücken, mit der Hackmischung füllen und 5 Min. weiterbacken. Quark, Frischkäse und Kräuter mit Salz und Pfeffer zum Dip verrühren.'),
  R('r64', 'Cowboy-Bowl mit Ofenkartoffeln & Hacksoße', 'rind', 'kartoffel', 45, 695, 12, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Kartoffeln, festkochend', 950, 'g', 'G'], ['Möhren', 300, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Tomatenmark', 3, 'EL', 'D'], ['Gemüsebrühe', 100, 'ml', 'W'], ['Rapsöl', 1, 'TL', 'W'], ['Oregano, Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, Möhren in Stücke schneiden, mit Öl, Oregano, Rosmarin und Salz 25–30 Min. backen, zwischendurch wenden. Hack scharf anbraten, Zwiebel dazu. In der Pfannenmitte Tomatenmark anrösten, alles mischen, Tomaten und Brühe dazu und einköcheln lassen. Mit dem Ofengemüse anrichten.'),
  R('r65', 'Hähnchen-Masala mit Blumenkohl-Reis', 'gefluegel', 'reis', 30, 690, 9, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Blumenkohl', 400, 'g', 'G'], ['Kirschtomaten', 150, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Reis', 170, 'g', 'T'],
    ['Passierte Tomaten', 200, 'g', 'D'], ['Tomatenmark', 2, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W'], ['Garam Masala, Kurkuma', null, '', 'W']],
    'Reis kochen. Blumenkohl fein hacken oder raspeln, in einer Pfanne 5 Min. dünsten und unter den Reis mischen. Hähnchenwürfel im Öl anbraten, Frühlingszwiebeln, Knoblauch und Ingwer dazu, je 1 TL Garam Masala und Kurkuma kurz mitrösten. Tomatenmark, passierte Tomaten und Kirschtomaten dazu, 10 Min. köcheln, vom Herd nehmen und Joghurt einrühren.'),
  R('r66', 'Kartoffel-Spinat-Rolle mit Zitronen-Hähnchen & Kräuterquark', 'gefluegel', 'kartoffel', 60, 740, 14, [
    ['Hähnchenbrust', 250, 'g', 'F'], ['Kartoffeln, mehligkochend', 600, 'g', 'G'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Zitrone', 1, 'Stk', 'G'], ['Kräuter (Dill, Schnittlauch)', 1, 'Bund', 'G'], ['Eier', 2, 'Stk', 'M'], ['Parmesan', 30, 'g', 'M'],
    ['Magerquark', 200, 'g', 'M'], ['Dinkelmehl', 80, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Muskat', null, '', 'W']],
    'Kartoffeln kochen, pellen und stampfen, mit Mehl, Eiern, Parmesan, Salz und Muskat zu einem Teig verkneten. Auf Backpapier zu einem Rechteck streichen, mit Spinat belegen, mithilfe des Papiers aufrollen und bei 200 °C 25 Min. backen. Hähnchen mit Zitrone und Knoblauch würzen und im Öl braten. Rolle in Scheiben schneiden, mit Hähnchen und Kräuterquark servieren.'),
  R('r67', 'Burrito-Bowl mit Rinderhack, Bohnen & Mais', 'rind', 'reis', 30, 710, 13, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'],
    ['Limette', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Reibekäse light', 40, 'g', 'M'], ['Reis', 150, 'g', 'T'],
    ['Kidneybohnen', 1, 'kl. Dose', 'D'], ['Mais', 1, 'kl. Dose', 'D'], ['Kreuzkümmel, Oregano', null, '', 'W']],
    'Reis kochen. Hack mit Zwiebel und Knoblauch krümelig braten, mit Kreuzkümmel, Oregano, Salz und Pfeffer würzen, abgespülte Bohnen und Mais kurz mit erwärmen. Tomaten würfeln. Reis in Schüsseln geben, Hackmischung und Tomaten darauf, mit Käse bestreuen. Joghurt mit Limettensaft und Salz als Soße darüber.'),
  R('r68', 'Süßkartoffel-Pommes mit Spiegelei & Tomaten-Rucola', 'veg', 'suesskartoffel', 35, 705, 15, [
    ['Süßkartoffeln', 800, 'g', 'G'], ['Kirschtomaten', 250, 'g', 'G'], ['Rucola', 50, 'g', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Eier', 4, 'Stk', 'M'], ['Joghurt 1,5 %', 150, 'g', 'M'], ['Bauernbrot', 2, 'Scheiben', 'B'], ['Olivenöl', 1, 'TL', 'W']],
    'Ofen auf 200 °C. Süßkartoffeln in Stifte schneiden, mit wenig Öl und Salz 25 Min. backen, nach der Hälfte wenden. Tomaten halbieren, mit Knoblauch, Basilikum, Salz und Pfeffer mischen, mit Rucola anrichten. Spiegeleier braten. Joghurt mit Kräutern und Salz als Dip. Dazu Brot.'),
  R('r69', 'Gyros-Pfanne vom Schwein mit Reis & Tzatziki', 'schwein', 'reis', 25, 680, 12, [
    ['Schweineschnitzel (Oberschale)', 350, 'g', 'F'], ['Frühlingszwiebeln', 1, 'Bund', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhren', 200, 'g', 'G'],
    ['Salatgurke', 0.5, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Joghurt 1,5 %', 200, 'g', 'M'],
    ['Crème légère', 50, 'g', 'M'], ['Reis', 170, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Oregano, Thymian, Kreuzkümmel', null, '', 'W']],
    'Reis kochen. Fleisch in feine Streifen schneiden, mit Oregano, Thymian, Kreuzkümmel, Salz und Pfeffer würzen (ohne Gyrosgewürz, enthält Paprika) und im Öl scharf anbraten. Zwiebel, Möhrenstifte und Frühlingszwiebeln 5 Min. mitbraten. Gurke raspeln, ausdrücken, mit Joghurt, Crème légère, Knoblauch und Zitrone zu Tzatziki rühren.'),
  R('r70', 'Süßkartoffel-Linsen-Curry mit Reis', 'veg', 'reis', 40, 690, 9, [
    ['Süßkartoffeln', 300, 'g', 'G'], ['Möhren', 200, 'g', 'G'], ['Ingwer', 1, 'Stk (2 cm)', 'G'], ['Erbsen', 150, 'g', 'K'],
    ['Rote Linsen', 100, 'g', 'T'], ['Reis', 120, 'g', 'T'], ['Kokosmilch light', 200, 'ml', 'D'], ['Tomatenmark', 1, 'EL', 'D'],
    ['Sojasoße', 2, 'EL', 'D'], ['Gemüsebrühe', 300, 'ml', 'W'], ['Kurkuma, Kreuzkümmel, Koriander', null, '', 'W']],
    'Reis kochen. Süßkartoffeln und Möhren würfeln, mit Ingwer und je 1 TL Kurkuma, Kreuzkümmel und Koriander kurz anrösten. Tomatenmark, Linsen, Brühe und Kokosmilch dazu, 15 Min. köcheln, bis die Linsen weich sind. Erbsen 3 Min. mitgaren, mit Sojasoße abschmecken.'),
  R('r71', 'Feta-Hackbällchen in Tomatensoße mit Reis', 'rind', 'reis', 30, 675, 17, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Kirschtomaten', 300, 'g', 'G'], ['Basilikum', 1, 'Topf', 'G'],
    ['Ei', 1, 'Stk', 'M'], ['Feta light', 80, 'g', 'M'], ['Reis', 150, 'g', 'T'], ['Passierte Tomaten', 300, 'g', 'D'], ['Tomatenmark', 2, 'EL', 'D'],
    ['Olivenöl', 1, 'TL', 'W'], ['Oregano', null, '', 'W']],
    'Reis kochen. Hack mit Ei, der halben gehackten Zwiebel, der Hälfte des Fetas, Oregano, Salz und Pfeffer verkneten und kleine Bällchen formen. Im Öl rundum anbraten, restliche Zwiebel kurz mitbraten. Tomatenmark, passierte und halbierte Tomaten dazu, 10 Min. köcheln. Restlichen Feta und Basilikum darüber.'),
  R('r72', 'Linsen-Bohnen-Topf mit Mais & Reis', 'veg', 'reis', 30, 700, 7, [
    ['Tomaten', 2, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhre', 1, 'Stk', 'G'], ['Joghurt 1,5 %', 100, 'g', 'M'], ['Rote Linsen', 100, 'g', 'T'],
    ['Reis', 120, 'g', 'T'], ['Kidneybohnen', 1, 'Dose', 'D'], ['Mais', 1, 'kl. Dose', 'D'], ['Stückige Tomaten', 400, 'g', 'D'],
    ['Tomatenmark', 2, 'EL', 'D'], ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 300, 'ml', 'W'], ['Kreuzkümmel, Oregano', null, '', 'W']],
    'Reis kochen. Zwiebel und Möhre würfeln, im Öl andünsten, Tomatenmark und Kreuzkümmel kurz mitrösten. Linsen, stückige Tomaten und Brühe dazu, 12 Min. köcheln. Bohnen, Mais und gewürfelte Tomaten dazu, 5 Min. weiterkochen, mit Oregano, Salz und Pfeffer abschmecken. Mit Reis und einem Klecks Joghurt servieren.'),
  R('r73', 'Burger-Bowl mit Ofenkartoffeln', 'rind', 'kartoffel', 40, 690, 15, [
    ['Rinderhack, mager (5 %)', 300, 'g', 'F'], ['Schinkenwürfel, mager', 50, 'g', 'F'], ['Kartoffeln, festkochend', 800, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Eisbergsalat', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Joghurt 1,5 %', 100, 'g', 'M'], ['Reibekäse light', 40, 'g', 'M'],
    ['Gewürzgurken', 100, 'g', 'D'], ['Ketchup light', 2, 'EL', 'D'], ['Senf', 1, 'EL', 'W'], ['Rapsöl', 1, 'TL', 'W'], ['Rosmarin', null, '', 'W']],
    'Ofen auf 200 °C. Kartoffeln vierteln, mit Öl, Rosmarin und Salz 25 Min. backen. Hack mit Schinkenwürfeln und Zwiebel braten, Käse darüber schmelzen lassen. Joghurt, Senf, Ketchup und etwas gehackte Gewürzgurke zur Burgersoße rühren. Salat in Schüsseln, Kartoffeln, Hack, Tomaten und Gurken darauf, Soße darüber.'),
  R('r74', 'Fitness-Döner mit Joghurtsoße', 'rind', 'brot', 75, 685, 16, [
    ['Rinderhack, mager (5 %)', 400, 'g', 'F'], ['Salatgurke', 0.5, 'Stk', 'G'], ['Tomaten', 2, 'Stk', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Eisbergsalat', 0.25, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Joghurt 1,5 %', 250, 'g', 'M'],
    ['Feta light', 50, 'g', 'M'], ['Fladenbrot / Pita', 3, 'Stk', 'B'], ['Oregano, Thymian, Kreuzkümmel', null, '', 'W']],
    'Hack mit je 1 TL Oregano, Thymian und Kreuzkümmel, Salz und Pfeffer verkneten (ohne Paprikapulver), fest in eine kleine Form drücken, abdecken und bei 160 °C 60 Min. garen. Joghurt mit Knoblauch, Petersilie und Salz verrühren. Fleisch in dünne Scheiben schneiden, Pita aufbacken und mit Fleisch, Salat, Gurke, Tomaten, Zwiebel, Feta und Soße füllen.'),
  R('r75', 'Linsennudeln Aglio e Olio mit Zitronen-Hähnchen', 'gefluegel', 'nudeln', 25, 700, 12, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Kirschtomaten', 400, 'g', 'G'], ['Knoblauch', 3, 'Zehe', 'G'], ['Zitrone', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'],
    ['Parmesan', 20, 'g', 'M'], ['Linsennudeln', 240, 'g', 'T'], ['Olivenöl', 1, 'EL', 'W']],
    'Nudeln kochen. Hähnchen mit Zitronensaft, Salz und Pfeffer würzen und braten, in Scheiben schneiden. Knoblauch in Scheiben im Olivenöl sanft anbraten, halbierte Tomaten dazu und 5 Min. schmoren. Nudeln mit etwas Nudelwasser untermischen, Petersilie und Parmesan darüber, Hähnchen obenauf.'),
  R('r76', 'Gemüse-Bolognese-Nudelauflauf', 'auflauf', 'nudeln', 45, 710, 15, [
    ['Rinderhack, mager (5 %)', 250, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Lauch', 1, 'Stange', 'G'],
    ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Erbsen', 150, 'g', 'K'], ['Reibekäse light', 50, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 160, 'g', 'T'], ['Tomatenmark', 3, 'EL', 'D'], ['Olivenöl', 1, 'TL', 'W'],
    ['Gemüsebrühe', 300, 'ml', 'W'], ['Oregano', null, '', 'W']],
    'Nudeln 2 Min. kürzer kochen. Hack im Öl anbraten, Zwiebel, Knoblauch, Möhrenwürfel und Lauchringe dazu. Tomatenmark anrösten, Brühe, Tomaten und Oregano dazu, 10 Min. köcheln, Erbsen untermischen. Mit den Nudeln in eine Form geben, Käse darüber, bei 180 °C 15 Min. backen.'),
  R('r77', 'Gebratener Reis mit Hähnchen, Ei & Gemüse', 'gefluegel', 'reis', 30, 700, 13, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Möhren', 200, 'g', 'G'], ['Spitzkohl', 200, 'g', 'G'], ['Frühlingszwiebeln', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Erbsen', 100, 'g', 'K'], ['Eier', 2, 'Stk', 'M'], ['Reis', 160, 'g', 'T'],
    ['Sojasoße', 3, 'EL', 'D'], ['Rapsöl', 1, 'EL', 'W']],
    'Reis kochen, am besten schon am Vortag, und abkühlen lassen. Hähnchenwürfel im Öl anbraten und herausnehmen. Möhrenstifte, Spitzkohlstreifen, Erbsen und Knoblauch 5 Min. braten. Reis dazu und kräftig anbraten. Eier verquirlen, in die Pfanne geben, stocken lassen und unterrühren. Hähnchen und Frühlingszwiebeln dazu, mit Sojasoße und Zitrone abschmecken.'),
  R('r78', 'Hähnchenspieße mit Kräuter-Feta-Reis', 'gefluegel', 'reis', 25, 685, 12, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Kirschtomaten', 300, 'g', 'G'], ['Limette', 1, 'Stk', 'G'], ['Minze & Petersilie', 1, 'Bund', 'G'],
    ['Knoblauch', 1, 'Zehe', 'G'], ['Feta light', 80, 'g', 'M'], ['Reis', 200, 'g', 'T'], ['Holzspieße', 4, 'Stk', 'W'], ['Olivenöl', 1, 'EL', 'W'],
    ['Oregano', null, '', 'W']],
    'Reis kochen. Hähnchen würfeln, auf Spieße stecken, mit Oregano, Salz und Pfeffer würzen und in der Grillpfanne oder auf dem Grill rundum braten. Reis mit Olivenöl, Limettensaft, Knoblauch, gehackten Kräutern, gewürfelten Tomaten und zerbröseltem Feta mischen. Mit den Spießen servieren.'),
  R('r79', 'Pulled-Pork-Pfanne mit Möhren & Reis', 'schwein', 'reis', 150, 680, 12, [
    ['Schweinegulasch (aus der Keule, mager)', 400, 'g', 'F'], ['Möhren', 400, 'g', 'G'], ['Zwiebeln', 2, 'Stk', 'G'], ['Reis', 150, 'g', 'T'],
    ['Tomatenmark', 4, 'EL', 'D'], ['Senf', 1, 'TL', 'W'], ['Honig', 1, 'TL', 'W'], ['Olivenöl', 1, 'TL', 'W'], ['Gemüsebrühe', 500, 'ml', 'W'],
    ['Kreuzkümmel, Thymian, Knoblauchpulver', null, '', 'W']],
    'Gulasch im Öl kräftig anbraten, eine gehackte Zwiebel dazu. Tomatenmark, Senf, Honig und Gewürze (statt Grillgewürz, das enthält Paprika) einrühren, nach und nach Brühe angießen und zugedeckt 2 Std. schmoren, bis das Fleisch zerfällt. Mit zwei Gabeln zerzupfen. Möhren mit der zweiten Zwiebel und etwas Brühe weich dünsten. Mit Reis servieren.'),
  R('r80', 'Spargel-Spinat-Spirelli mit Hähnchen', 'gefluegel', 'nudeln', 30, 700, 11, [
    ['Hähnchenbrust', 300, 'g', 'F'], ['Schinkenwürfel, mager', 50, 'g', 'F'], ['Grüner Spargel (oder Brokkoli)', 500, 'g', 'G'], ['Blattspinat, frisch', 150, 'g', 'G'],
    ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 1, 'Zehe', 'G'], ['Kräuterfrischkäse light', 100, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 180, 'g', 'T'], ['Olivenöl', 1, 'TL', 'W'], ['Gemüsebrühe', 150, 'ml', 'W'], ['Italienische Kräuter', null, '', 'W']],
    'Nudeln kochen. Spargel schräg in Stücke schneiden und in der Pfanne 5 Min. braten, herausnehmen. Hähnchenstreifen im Öl anbraten, Schinken, Zwiebel und Knoblauch dazu. Tomaten und Spinat zugeben, mit Brühe ablöschen, Frischkäse und Kräuter einrühren. Mit Spargel und Nudeln mischen. Außerhalb der Spargelzeit Brokkoli nehmen.'),
  R('r81', 'Hack-Bohnen-Reispfanne', 'rind', 'reis', 20, 680, 12, [
    ['Rinderhack, mager (5 %)', 350, 'g', 'F'], ['Zwiebel', 1, 'Stk', 'G'], ['Möhren', 150, 'g', 'G'], ['Grüne Bohnen', 300, 'g', 'K'], ['Reis', 200, 'g', 'T'],
    ['Rapsöl', 1, 'TL', 'W'], ['Gemüsebrühe', 400, 'ml', 'W'], ['Oregano', null, '', 'W']],
    'Reis in der Brühe garen. Hack im Öl krümelig braten, Zwiebel und Möhrenwürfel dazu. Bohnen in Stücken zugeben und 6–8 Min. mitbraten, mit Oregano, Salz und Pfeffer würzen. Reis untermischen.'),
  R('r82', 'Hähnchen in Spinat-Frischkäse-Soße mit Reis', 'gefluegel', 'reis', 30, 690, 13, [
    ['Hähnchenbrust', 350, 'g', 'F'], ['Blattspinat, frisch', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'],
    ['Knoblauch', 3, 'Zehe', 'G'], ['Zitrone', 0.5, 'Stk', 'G'], ['Frischkäse light', 150, 'g', 'M'], ['Milch 1,5 %', 150, 'ml', 'M'],
    ['Reis', 160, 'g', 'T'], ['Rapsöl', 1, 'TL', 'W'], ['Italienische Kräuter', null, '', 'W'], ['Muskat', null, '', 'W']],
    'Reis kochen. Hähnchen mit Zitrone, Salz und Pfeffer würzen und im Öl braten, warm stellen. Zwiebel und Knoblauch andünsten, Frischkäse und Milch einrühren, Spinat darin zusammenfallen lassen, mit Kräutern und Muskat abschmecken. Tomaten halbieren und kurz mit erwärmen. Hähnchen in die Soße legen.'),
  R('r83', 'Hähnchen-Reis-Salat mit Avocado-Hüttenkäse-Creme', 'gefluegel', 'reis', 20, 685, 17, [
    ['Hähnchenbrust', 250, 'g', 'F'], ['Kirschtomaten', 200, 'g', 'G'], ['Avocado', 0.5, 'Stk', 'G'], ['Rote Zwiebel', 1, 'Stk', 'G'],
    ['Zitrone', 0.5, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Eier', 2, 'Stk', 'M'], ['Hüttenkäse', 200, 'g', 'M'], ['Reis', 150, 'g', 'T']],
    'Reis kochen und abkühlen lassen. Eier 8 Min. kochen. Hähnchen braten und würfeln. Avocado mit Hüttenkäse, Zitronensaft, Petersilie, Salz und Pfeffer zerdrücken. Reis, Hähnchen, Tomaten, gewürfelte Zwiebel und Eier mit der Creme mischen. Lässt sich gut am Vortag vorbereiten.'),
  R('r84', 'Puten-Reissalat mit Gewürzgurken & Joghurtdressing', 'gefluegel', 'reis', 20, 695, 8, [
    ['Putenbrust', 300, 'g', 'F'], ['Rote Zwiebel', 1, 'Stk', 'G'], ['Petersilie', 1, 'Bund', 'G'], ['Erbsen', 150, 'g', 'K'], ['Joghurt 1,5 %', 150, 'g', 'M'],
    ['Reis', 200, 'g', 'T'], ['Gewürzgurken', 150, 'g', 'D'], ['Salatcreme light', 2, 'EL', 'D'], ['Rapsöl', 1, 'TL', 'W']],
    'Reis kochen und abkühlen lassen, Erbsen kurz mitgaren. Putenbrust in Streifen im Öl braten. Gurken und Zwiebel fein würfeln. Joghurt mit Salatcreme, etwas Gurkenwasser, Salz und Pfeffer verrühren. Alles mit Petersilie mischen und kurz durchziehen lassen.'),
  R('r85', 'Ofengemüse-Nudeln mit Feta', 'veg', 'nudeln', 35, 695, 14, [
    ['Brokkoli', 300, 'g', 'G'], ['Möhren', 200, 'g', 'G'], ['Kirschtomaten', 200, 'g', 'G'], ['Zwiebel', 1, 'Stk', 'G'], ['Knoblauch', 2, 'Zehe', 'G'],
    ['Zitrone', 0.5, 'Stk', 'G'], ['Feta light', 80, 'g', 'M'], ['Kräuterfrischkäse light', 150, 'g', 'M'],
    ['Spirelli (Kichererbsen- oder Vollkornnudeln)', 220, 'g', 'T'], ['Olivenöl', 1, 'TL', 'W'], ['Italienische Kräuter', null, '', 'W']],
    'Ofen auf 200 °C. Brokkoli, Möhren, Tomaten und Zwiebel in eine Form geben, Knoblauch darüberpressen, mit Zitronensaft, Öl, Kräutern und Salz mischen. Feta und Frischkäse in die Mitte legen und 25 Min. backen. Nudeln kochen. Käse und Gemüse zu einer cremigen Soße verrühren und mit den Nudeln mischen.'),
];

const ids = new Set(RECIPES.map(r => r.id));
for (const n of NEW) if (ids.has(n.id)) throw new Error('ID existiert schon: ' + n.id);
writeRecipes([...RECIPES, ...NEW]);
console.log('Hinzugefügt:', NEW.length, '→ gesamt', RECIPES.length + NEW.length);
