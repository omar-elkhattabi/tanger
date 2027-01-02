// Deeper benches for every club.
// name|number|place|height|skin|hair|length|beard|pace,passing,shooting,dribbling,defending
const BENCH = { irt:`Barcola|12|GK|191|f|k|3|20|52,60,22,38,74
Azmi|25|GK|187|c|d|14|10|50,61,22,38,68
Al Aiz|13|CB|185|d|k|6|30|67,62,40,54,72
El Wahabi|24|RB|179|c|d|12|15|78,68,48,68,68
Gaddarine|97|LB|176|d|k|8|40|80,69,52,71,69
Karouat|36|CB|186|d|k|5|20|68,61,40,53,69
El Bellali|20|CM|178|d|k|10|20|72,73,63,72,62
Moudene|21|DM|181|c|k|4|60|68,72,60,68,71
Darazi|29|CM|177|c|d|20|0|75,71,64,74,54
Sanogo|79|DM|184|f|k|3|20|74,70,60,69,72
El Bahja|14|ST|183|d|k|5|60|76,66,77,71,38
Rhabra|19|RW|176|d|k|6|50|80,70,70,75,46
Lagrouch|28|LW|174|d|k|14|10|82,66,66,74,40
Kpolo|38|LW|178|f|k|8|10|84,66,67,75,40
Gaye|72|ST|188|g|k|2|10|79,60,71,67,40
Koté|75|ST|186|f|k|3|10|81,60,70,68,38`,
mar:`Aguerd|5|CB|190|c|k|10|20|74,74,50,64,82
Saïss|27|CB|190|c|k|2|70|66,72,48,60,80
Ezzalzouli|16|LW|177|c|d|20|0|91,76,76,85,40
En-Nesyri|19|ST|189|d|k|10|20|84,68,83,73,42
Ziyech|7|RW|180|c|k|16|50|76,89,84,85,48
Dirar|22|RB|183|c|k|10|40|80,75,66,77,74
El Ouahdi|24|RB|175|c|k|10|10|85,73,60,76,73`,
bar:`Yamal|27|RW|180|e|b|16|0|91,89,86,94,38
Pedri|28|CM|174|b|b|18|0|79,91,76,91,70
Gavi|26|CM|173|a|b|20|0|80,85,72,86,76
Lewandowski|49|ST|185|a|d|10|20|78,82,94,86,44
Mascherano|34|CB|174|b|d|0|40|72,83,58,72,89
Raphinha|21|LW|176|d|k|10|20|91,85,87,88,52
Figo|77|RW|180|b|k|18|20|87,90,86,93,45
Sergi Roberto|24|RB|178|a|d|14|20|80,81,66,78,76
Alba|28|LB|170|a|d|14|0|90,83,64,82,80`,
rma:`Militão|33|CB|186|e|k|4|20|85,72,48,68,87
Valverde|15|CM|182|a|b|18|0|90,87,84,84,82
Bellingham|5|CM|186|d|k|10|10|82,87,88,88,78
Rodrygo|11|RW|174|d|k|6|0|91,82,84,89,38
Mbappé|10|ST|178|f|k|1|0|98,83,93,95,38
Di María|22|RW|180|b|d|14|10|89,90,85,92,48
Alonso|14|DM|183|a|r|14|50|62,94,83,80,82
Redondo|6|DM|186|b|b|24|0|72,91,70,90,85
Hugo Sánchez|29|ST|175|c|k|22|0|85,78,94,87,42
Butragueño|30|ST|170|b|b|20|0|84,82,90,90,40
Arbeloa|17|RB|184|a|d|12|10|77,74,42,66,82`,
ars:`Raya|22|GK|183|b|k|10|30|56,86,24,46,86
Saliba|2|CB|192|f|k|2|10|84,80,46,72,89
Gabriel|6|CB|190|e|k|5|20|76,74,54,62,88
Ødegaard|38|CM|178|a|l|18|0|76,91,82,89,62
Rice|41|DM|188|a|b|10|30|80,87,78,80,88
Overmars|11|LW|173|a|d|8|0|96,82,84,90,46
Keown|5|CB|185|b|k|8|10|78,68,44,58,88
Parlour|15|CM|178|a|l|22|0|80,80,72,77,80
Cazorla|19|CM|168|b|k|12|10|74,92,84,92,58
Sagna|22|RB|176|f|b|12|10|84,76,46,72,84
Winterburn|16|LB|173|a|d|14|0|78,72,50,66,83`,
mil:`Leão|10|LW|188|f|k|18|10|95,80,84,92,36
Theo|19|LB|184|a|l|12|20|95,82,78,87,79
Rui Costa|20|CM|180|b|k|26|20|76,94,84,92,56
Weah|9|ST|184|g|k|3|10|94,82,92,93,46
Papin|12|ST|176|a|d|16|0|88,76,94,84,40
Costacurta|5|CB|182|b|d|14|0|72,76,40,62,90
Ambrosini|23|DM|182|b|l|20|10|76,79,70,76,84
Ibrahimović|11|ST|195|b|k|30|40|78,86,93,89,40
Maignan|16|GK|191|f|k|4|20|54,80,24,44,87
Tassotti|2|RB|178|b|k|16|0|80,78,48,72,86
Donadoni|8|RW|173|b|k|26|0|86,86,76,89,56
Tomori|13|CB|185|f|k|3|0|87,66,36,62,82`,
mun:`Van der Sar|19|GK|197|a|d|12|0|52,80,25,42,90
Evra|3|LB|175|f|k|2|10|87,80,56,80,85
Stam|6|CB|191|a|l|0|0|78,72,46,58,92
Best|7|RW|175|a|k|30|20|93,86,90,97,46
Charlton|9|CM|173|a|l|4|0|82,92,93,90,66
Law|12|ST|175|a|l|16|0|84,82,94,88,48
Robson|8|CM|178|a|b|20|0|82,87,84,83,87
Bruno Fernandes|18|CM|179|b|k|12|40|76,92,86,86,66
Solskjær|20|ST|178|a|b|14|0|80,78,92,82,42
Dalot|22|RB|183|b|d|12|10|85,76,60,76,79
Shaw|13|LB|178|a|d|6|10|82,79,52,76,80
Yorke|16|ST|180|f|k|4|0|87,78,87,85,42
Kanchelskis|17|RW|178|a|l|12|0|93,76,82,84,44`,
liv:`Grobbelaar|1|GK|184|b|k|10|40|60,70,24,48,86
Hyypiä|4|CB|193|a|l|10|0|58,76,52,56,90
Hansen|6|CB|188|a|k|16|0|70,86,48,72,91
Barnes|10|LW|181|f|k|4|0|88,88,86,93,48
Keegan|12|ST|173|a|k|28|0|88,84,90,88,52
Fowler|9|ST|175|a|b|12|0|82,78,95,86,40
Firmino|29|ST|181|e|k|8|30|78,86,86,90,60
Fabinho|3|DM|188|e|k|6|20|66,84,70,78,88
Coutinho|15|CM|172|d|k|10|10|80,89,86,92,48
Neal|12|RB|180|a|d|16|0|78,78,62,70,84
Kennedy|15|LB|178|a|d|18|0|80,72,60,70,81
Szoboszlai|28|RW|187|a|d|14|0|84,85,83,83,66` };
const read = l => { const [n, num, pos, h, skin, hair, vol, beard, r] = l.split('|'); return { n, num:+num, pos, h:+h, skin, hair, vol:+vol, beard:+beard, r:r.split(',').map(Number) }; };
export function deepen(T){ for (const k in BENCH) for (const l of BENCH[k].split('\n')) { const p = read(l); if (!T[k].players.some(q => q.n === p.n)) { while (T[k].players.some(q => q.num === p.num)) p.num = p.num % 98 + 1; T[k].players.push(p); } } }
