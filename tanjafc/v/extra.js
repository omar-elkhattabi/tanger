// Deeper benches for every club, and the free players you can sign or pull from a pack.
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
Ziyech|7|RW|180|c|k|16|50|76,89,84,85,48`,
bar:`Yamal|27|RW|180|e|b|16|0|91,89,86,94,38
Pedri|28|CM|174|b|b|18|0|79,91,76,91,70
Gavi|26|CM|173|a|b|20|0|80,85,72,86,76
Lewandowski|49|ST|185|a|d|10|20|78,82,94,86,44
Mascherano|34|CB|174|b|d|0|40|72,83,58,72,89
Raphinha|21|LW|176|d|k|10|20|91,85,87,88,52
Figo|77|RW|180|b|k|18|20|87,90,86,93,45`,
rma:`Militão|33|CB|186|e|k|4|20|85,72,48,68,87
Valverde|15|CM|182|a|b|18|0|90,87,84,84,82
Bellingham|5|CM|186|d|k|10|10|82,87,88,88,78
Rodrygo|11|RW|174|d|k|6|0|91,82,84,89,38
Mbappé|10|ST|178|f|k|1|0|98,83,93,95,38
Di María|22|RW|180|b|d|14|10|89,90,85,92,48
Alonso|14|DM|183|a|r|14|50|62,94,83,80,82
Redondo|6|DM|186|b|b|24|0|72,91,70,90,85
Hugo Sánchez|29|ST|175|c|k|22|0|85,78,94,87,42
Butragueño|30|ST|170|b|b|20|0|84,82,90,90,40`,
ars:`Raya|22|GK|183|b|k|10|30|56,86,24,46,86
Saliba|2|CB|192|f|k|2|10|84,80,46,72,89
Gabriel|6|CB|190|e|k|5|20|76,74,54,62,88
Ødegaard|38|CM|178|a|l|18|0|76,91,82,89,62
Rice|41|DM|188|a|b|10|30|80,87,78,80,88
Overmars|11|LW|173|a|d|8|0|96,82,84,90,46
Keown|5|CB|185|b|k|8|10|78,68,44,58,88
Parlour|15|CM|178|a|l|22|0|80,80,72,77,80
Cazorla|19|CM|168|b|k|12|10|74,92,84,92,58`,
mil:`Leão|10|LW|188|f|k|18|10|95,80,84,92,36
Theo|19|LB|184|a|l|12|20|95,82,78,87,79
Rui Costa|20|CM|180|b|k|26|20|76,94,84,92,56
Weah|9|ST|184|g|k|3|10|94,82,92,93,46
Papin|12|ST|176|a|d|16|0|88,76,94,84,40
Costacurta|5|CB|182|b|d|14|0|72,76,40,62,90
Ambrosini|23|DM|182|b|l|20|10|76,79,70,76,84
Ibrahimović|11|ST|195|b|k|30|40|78,86,93,89,40`,
mun:`Van der Sar|19|GK|197|a|d|12|0|52,80,25,42,90
Evra|3|LB|175|f|k|2|10|87,80,56,80,85
Stam|6|CB|191|a|l|0|0|78,72,46,58,92
Best|7|RW|175|a|k|30|20|93,86,90,97,46
Charlton|9|CM|173|a|l|4|0|82,92,93,90,66
Law|12|ST|175|a|l|16|0|84,82,94,88,48
Robson|8|CM|178|a|b|20|0|82,87,84,83,87
Bruno Fernandes|18|CM|179|b|k|12|40|76,92,86,86,66
Solskjær|20|ST|178|a|b|14|0|80,78,92,82,42`,
liv:`Grobbelaar|1|GK|184|b|k|10|40|60,70,24,48,86
Hyypiä|4|CB|193|a|l|10|0|58,76,52,56,90
Hansen|6|CB|188|a|k|16|0|70,86,48,72,91
Barnes|10|LW|181|f|k|4|0|88,88,86,93,48
Keegan|12|ST|173|a|k|28|0|88,84,90,88,52
Fowler|9|ST|175|a|b|12|0|82,78,95,86,40
Firmino|29|ST|181|e|k|8|30|78,86,86,90,60
Fabinho|3|DM|188|e|k|6|20|66,84,70,78,88
Coutinho|15|CM|172|d|k|10|10|80,89,86,92,48` };
const POOL = `Pelé|10|ST|173|f|k|4|0|95,93,97,97,55
Maradona|10|CM|165|c|k|28|10|91,94,91,99,42
Zico|10|CM|172|b|l|26|0|84,94,93,94,50
Garrincha|7|RW|169|d|k|10|0|92,86,85,98,40
Eusébio|13|ST|175|e|k|6|0|94,84,96,93,48
Platini|10|CM|179|a|b|24|0|76,96,92,91,58
Beckenbauer|5|CB|181|a|b|18|0|80,93,80,88,95
Müller|13|ST|176|a|k|22|10|84,76,97,86,42
Matthäus|8|CM|174|a|b|12|0|88,91,90,86,90
Neuer|1|GK|193|a|l|10|0|62,92,28,54,93
Lahm|21|RB|170|a|b|10|0|86,90,66,86,90
Schweinsteiger|31|DM|183|a|l|12|10|70,91,82,84,85
Robben|10|RW|180|a|b|0|0|94,84,91,95,38
Ribéry|7|LW|170|b|k|4|40|92,88,82,94,42
Musiala|42|CM|184|e|k|14|0|84,86,84,94,58
Kane|9|ST|188|a|b|10|20|72,88,96,86,50
Haaland|9|ST|195|a|l|30|0|93,70,96,83,46
De Bruyne|17|CM|181|a|r|14|10|76,97,90,87,65
Rodri|16|DM|191|b|k|8|10|68,92,82,84,90
Agüero|10|ST|173|b|k|12|20|89,82,95,92,38
Yaya Touré|42|CM|188|g|k|2|10|82,88,87,86,84
David Silva|21|CM|173|b|b|20|10|72,95,80,93,56
Kompany|4|CB|190|e|k|0|20|76,76,54,62,91
Foden|47|CM|171|a|b|8|0|85,89,87,92,56
Drogba|11|ST|189|g|k|24|20|85,76,93,84,48
Lampard|8|CM|184|a|k|12|0|76,92,93,84,72
Terry|26|CB|187|a|b|8|0|62,72,56,56,93
Hazard|10|LW|175|b|k|8|10|91,86,85,96,38
Kanté|7|DM|168|g|k|0|0|82,79,66,81,93
Čech|1|GK|196|a|d|8|0|48,74,22,38,91
Zola|25|ST|168|b|k|22|0|80,91,89,94,42
Buffon|1|GK|192|b|k|18|20|52,72,24,42,94
Del Piero|10|ST|173|b|k|12|10|80,90,92,93,42
Nedvěd|11|LW|177|a|l|32|0|88,88,88,87,68
Pogba|6|CM|191|f|k|8|10|78,89,85,88,70
Davids|26|DM|168|f|k|30|10|84,83,74,85,88
Baggio|18|ST|174|b|k|30|10|82,92,93,95,40
Totti|10|ST|180|b|b|18|20|76,93,92,90,44
Batistuta|9|ST|185|b|l|34|20|86,72,97,82,44
Zanetti|4|RB|178|b|k|14|0|88,83,66,86,90
Sneijder|14|CM|170|a|d|6|10|74,94,89,87,58
Milito|22|ST|183|b|k|14|10|80,78,93,85,42
Handanović|1|GK|193|b|k|6|30|50,68,22,38,89
Verón|11|CM|186|b|b|0|30|72,95,85,84,72
Mbemba|99|CB|182|g|k|2|10|77,70,58,64,82
Zlatko|24|CM|181|a|b|12|10|73,82,76,80,68
Džeko|19|ST|193|a|k|10|20|68,80,90,80,46
Dembélé|7|RW|178|f|k|10|0|95,86,85,95,38
Verratti|66|CM|165|b|k|14|30|66,92,64,91,82
Thiago Silva|32|CB|183|e|k|4|20|72,84,52,70,93
Cavani|91|ST|184|b|k|34|20|82,74,92,82,58
Pauleta|20|ST|180|b|k|10|10|80,72,90,82,40
Okocha|15|CM|173|g|k|4|10|82,86,80,95,46
Kvaratskhelia|77|LW|183|b|d|18|40|87,85,85,92,48
Vitinha|17|CM|172|b|k|12|10|79,92,80,91,70
Nuno Mendes|25|LB|176|f|k|8|0|95,82,68,86,82
Hummels|15|CB|191|a|k|18|20|62,86,58,70,89
Reus|31|LW|180|a|l|14|10|84,88,89,88,48
Lewis Hall|21|LB|179|a|b|18|0|81,79,62,79,76
Gascoigne|19|CM|177|a|l|10|0|80,90,84,94,60
Shearer|9|ST|183|a|b|6|0|82,78,97,80,50
Le Tissier|37|CM|185|a|k|18|10|66,90,93,92,40
Owen|10|ST|173|a|b|8|0|97,74,92,88,38
Yashin|91|GK|189|a|k|10|0|58,70,22,42,96
Banks|61|GK|185|a|b|8|0|52,68,22,38,92
Moore|66|CB|178|a|l|10|0|68,86,46,70,95
Cafú Júnior|52|RB|178|e|k|4|0|84,74,56,76,74
Hagi|10|CM|174|b|k|14|10|78,94,90,94,42
Stoichkov|8|LW|178|b|k|12|20|89,84,93,90,46
Laudrup|9|CM|183|a|b|20|0|84,95,86,96,44
Schürrle|22|LW|184|a|l|12|0|87,76,82,81,46
Litmanen|10|ST|182|a|k|26|0|76,90,89,91,50
Seedorff|88|CM|176|f|k|14|0|80,82,78,82,66
Suker|9|ST|183|a|k|14|0|78,82,93,88,40
Prosinečki|14|CM|182|a|l|18|0|70,92,82,92,48
Mascarell|26|DM|184|b|k|8|20|64,80,60,70,78
Forlán|21|ST|181|b|l|32|0|82,84,92,86,48
Falcao|9|ST|177|c|k|30|20|83,72,94,84,40
Rodríguez|10|CM|180|c|k|12|0|74,92,88,86,46
Valderrama|10|CM|175|d|l|36|40|62,96,74,91,46
Riquelme|10|CM|182|b|k|14|10|62,96,88,94,42
Aimar|21|CM|170|b|k|26|0|82,91,82,93,44
Crespo|9|ST|184|b|k|22|10|85,74,94,84,42
Ortega|20|RW|170|c|k|18|0|86,86,84,95,38
Salas|11|ST|173|d|k|24|0|85,76,92,86,42
Zamorano|18|ST|178|c|k|26|10|80,70,91,78,46
Higuita|1|GK|175|d|k|34|30|66,82,62,72,83
Navas|31|GK|185|c|d|10|10|58,70,22,42,89
Milla|9|ST|176|g|k|4|10|82,76,87,87,44
Abedi Pelé|10|CM|174|f|k|8|0|85,89,84,93,50
Kanu|25|ST|197|g|k|4|0|76,84,86,91,42
Essien|5|CM|178|g|k|2|10|85,82,82,80,89
Adebayor|24|ST|191|g|k|6|10|85,72,87,80,40
Aubameyang|14|ST|187|e|k|6|10|94,76,89,82,38
Osimhen|45|ST|186|g|k|6|0|92,68,90,80,42
Mahrez|26|RW|179|c|k|10|40|84,88,87,93,40
Madjer|8|ST|181|c|k|18|0|84,82,88,90,42
Belloumi|11|CM|177|c|k|14|30|78,89,85,90,48
Aboutrika|22|CM|183|d|k|8|30|74,90,88,87,50
Hossam Hassan|29|ST|182|d|k|10|0|78,70,89,79,44
Benatia|15|CB|190|c|k|10|20|72,72,48,60,87
Timoumi|8|CM|174|c|k|20|10|80,89,82,91,48
Zaki Badou|1|GK|182|c|k|14|30|56,66,22,40,89
Naybet|6|CB|184|d|k|6|20|78,76,50,66,88
Hadji|7|CM|179|c|k|24|20|82,86,83,89,56
Chamakh|29|ST|188|c|k|18|10|76,72,82,78,44
Taarabt|10|CM|180|c|k|18|30|76,84,78,92,38
Bouderbala|11|LW|176|c|k|16|0|85,85,83,90,44
Krimau|9|ST|180|c|k|14|0|82,74,87,82,42
Boufal|17|LW|175|c|k|14|30|84,79,75,92,42
Regragui|2|RB|182|c|k|10|10|80,74,54,70,78
Son|7|LW|183|b|k|16|0|91,84,93,88,46
Nakata|7|CM|175|c|r|10|0|80,88,82,85,62
Park Ji-sung|13|CM|178|c|k|14|0|85,80,76,81,82
Cha Bum-kun|11|ST|179|c|k|16|0|92,76,90,83,44
Pulisic|11|RW|177|a|b|14|10|89,82,84,88,46
Donovan|10|RW|173|a|b|0|10|88,82,83,84,48
Davies|19|LB|183|f|k|6|0|97,80,68,86,78`.split('\n').filter(l => !/^(Mbemba|Zlatko|Lewis Hall|Cafú Júnior|Seedorff|Mascarell|Schürrle)\|/.test(l));
const read = l => { const [n, num, pos, h, skin, hair, vol, beard, r] = l.split('|'); return { n, num:+num, pos, h:+h, skin, hair, vol:+vol, beard:+beard, r:r.split(',').map(Number) }; };
export const FREE = POOL.map(read);
export function deepen(T){ for (const k in BENCH) for (const l of BENCH[k].split('\n')) { const p = read(l); if (!T[k].players.some(q => q.n === p.n)) { while (T[k].players.some(q => q.num === p.num)) p.num = p.num % 98 + 1; T[k].players.push(p); } } }
