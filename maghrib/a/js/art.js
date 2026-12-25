// real places and paintings of the time. [file, what it shows, whose picture, focus]
const P='public domain',S4='CC BY-SA 4.0',S3='CC BY-SA 3.0',S2='CC BY-SA 2.0';
const E=[['e0','Rock engraving, Yagour plateau',"Hamza M'hilla, "+S4,'50% 40%'],['e1','Lixus, near Larache','Ideophagous, '+S4,'50% 45%'],['e2','The basilica of Volubilis','Sambasoccer27, '+S4,'60% 45%'],['e3','The Qarawiyyin, Fez','Ahmed.magdy, '+S4,'60% 55%'],['e4','Almoravid dome, Marrakesh','Mike Prince, CC BY 2.0','50% 30%'],['e5','The mosque of Tinmel','Acoilier, '+S4,'50% 48%'],['e6','Bou Inania Madrasa, Fez','Timothy A. Gonsalves, '+S4,'50% 34%'],['e7','The Saadian Tombs, Marrakesh','Jakub Hałun, CC BY 4.0','50% 42%'],['e8','Bab Mansour, Meknes','Jerzy Strzelecki, CC BY 3.0','50% 50%'],['e9','Mariano Fortuny, The Battle of Tetouan, detail',P,'45% 50%'],['e10','The Rif mountains','Hamza.hayoun, '+S4,'50% 60%'],['e11','Mausoleum of Mohammed V, Rabat','Petar Milošević, '+S4,'50% 50%']];
const A={
title:['title','Eugène Delacroix, The Sultan of Morocco, 1845',P,'45% 20%'],
cirta:['b_cirta','Jugurtha in chains. Tiepolo, The Triumph of Marius, 1729',P,'50% 70%'],
tingis:['b_tingis','Sertorius. Gerard van Kuijl, 1638',P,'55% 35%'],
aedemon:['g_p_pt','Ptolemy, last king of Mauretania. The revolt began after his murder. Louvre','photo Marie-Lan Nguyen, '+P,'50% 30%'],
tahuda:['b_tahuda','Chetma, near Biskra. Maurice Bompard',P,'55% 55%'],
guadalete:['b_guadalete','King Roderic before the battle. Bernardo Blanco, 1871',P,'50% 55%'],
nobles:['b_nobles','Moroccan horsemen. Delacroix, 1843-44',P,'40% 35%'],
bagdoura:['b_bagdoura','A ford in Morocco. Delacroix, 1858',P,'35% 45%'],
zallaqa:['g_p_za2','The Battle of Zallaqa. Alfredo Roque Gameiro, 1899',P,'50% 62%'],
buhayra:['b_buhayra','The Menara garden, Marrakesh','Urbain J. Kinet, no known restrictions','45% 40%'],
marrakesh:['b_marrakesh','The battle for Marrakesh in the 1260s. Cantigas de Santa Maria, 13th century',P,'50% 50%'],
alarcos:['g_o_mb','Moors and Christians at war. Cantigas de Santa Maria, 13th century',P,'50% 60%'],
navas:['b_nav','Francisco Van Halen, Las Navas de Tolosa, 1864',P,'50% 55%'],
ecija:['b_ecija','Moroccan horsemen. Delacroix, 1833',P,'60% 50%'],
salado:['b_salado','The Battle of Río Salado, 17th century',P,'35% 55%'],
ceuta:['b_ceuta','The conquest of Ceuta. Jorge Colaço, tiles, Porto','photo HombreDHojalata, '+S4,'45% 40%'],
tangier1437:['b_tangier1437','Tangier in the Pastrana tapestries, 15th century',P,'45% 55%'],
mamora:['b_mamora','The rampart of Mehdia','Starssurfer, '+S4,'50% 70%'],
agadir:['b_agadir','The kasbah of Agadir','Daniel*D, '+S3,'60% 60%'],
laban:['b_laban','Moroccan cavalry. Delacroix, 1832',P,'45% 50%'],
makhazin:['b_makhazin','The only early picture of the battle. Miguel Leitão de Andrade, 1629',P,'45% 60%'],
tondibi:['b_tondibi','The tomb of Askia, Gao','David Sessoms, '+S2,'35% 40%'],
tangier1664:['b_tangier1664','English Tangier. Wenceslaus Hollar',P,'40% 60%'],
larache:['b_larache','Moroccan horsemen. Aimé Morot',P,'62% 40%'],
mazagan:['g_o_la1','The French attack on Larache, 1765. A drawing of 1767',P,'50% 45%'],
chelif:['b_chelif','A memory of Algeria. Eugène Fromentin',P,'55% 55%'],
isly:['b_isly','Horace Vernet, The Battle of Isly, 1846',P,'40% 80%'],
tetouan:['b_fort','Mariano Fortuny, The Battle of Tetouan, detail',P,'45% 45%'],
lobo:['b_lobo','The Ravine of the Wolf, with Melilla below','Miguel González Novo, '+S2,'55% 50%'],
bouothman:['b_bouothman','The walls of Marrakesh','Pedro, CC BY 2.0','65% 50%'],
herri:['b_herri','The country of Khenifra','Maxim Massalitin, '+S2,'60% 40%'],
abarran:['g_o_gun','Riffian fighters with a gun on a hill, eastern Rif, 1922','Jean du Taillis, Agence Rol, '+P,'50% 50%'],
annual:['b_annual','The last men of Igueriben. Antonio Muñoz Degrain, 1924',P,'50% 45%'],
uarga:['b_uarga','The French camp at Aïn Aïcha, on the Ouergha, 1925','Agence Meurisse, '+P,'55% 40%'],
alhucemas:['b_alhucemas','José Moreno Carbonero, The Landing at Al Hoceima, 1929',P,'60% 45%'],
bougafer:['b_bougafer','Jbel Saghro','Bernhard Holub, '+S4,'50% 40%'],
aurunci:['b_aurunci','The Aurunci mountains','Gabriele Altimari, CC BY 3.0','45% 35%'],
edchera:['b_edchera','Saguia el-Hamra','Zaineb Hachami, '+S4,'55% 45%'],
sand:['b_sand','The desert near Tindouf','Farfora13, '+S4,'50% 40%'],
carthage:['c_carthage','Turner, Dido Building Carthage, 1815',P,'45% 50%'],
vandals:['c_vandals','The Vandals in Rome. Karl Briullov, 1830s',P,'40% 55%'],
poitiers:['c_poitiers','Charles de Steuben, The Battle of Poitiers, 1837',P,'50% 45%'],
granada:['c_granada','Francisco Pradilla, The Surrender of Granada, 1882',P,'55% 50%'],
mongols:['c_baghdad','The Mongols before Baghdad, miniature, 15th century',P,'50% 70%'],
quake:['c_quake','Lisbon, 1755',P,'50% 50%'],
battuta:['c_musa','Mansa Musa of Mali. Catalan Atlas, 1375',P,'52% 45%'],
saladin:['c_saladin','Saladin at Jerusalem. Alexandre-Évariste Fragonard',P,'50% 45%'],
yasin:['c_caravan','A caravan. Al-Wasiti, Baghdad, 1237',P,'50% 40%'],
elizabeth:['c_ambassador','Abd al-Wahid, ambassador of Morocco, 1600',P,'50% 28%'],
wattasid:['c_tapestry','The fall of Tangier. Pastrana tapestries, 15th century',P,'35% 50%'],
republic:['c_ajdir','Riffian headquarters at Ajdir, 1925','Agence Rol, '+P,'50% 45%'],
krim:['g_o_guard','Riffian fighters at Abd el-Krim\'s command post, 1922','Jean du Taillis, Agence Rol, '+P,'55% 60%'],
gas:['c_chaouen','Chefchaouen','Sgroey, CC BY 4.0','55% 45%'],
hassan1:['c_camp','A camp near Marrakesh. Théo van Rysselberghe',P,'70% 45%'],
algiers1830:['c_mornay','The sultan receives the Count of Mornay. Delacroix, 1832',P,'50% 35%'],
drummond:['title','Eugène Delacroix, The Sultan of Morocco, 1845',P,'45% 20%'],
kaiser:['c_kasbah','The palace of justice, Tangier. Henry Ossawa Tanner',P,'55% 60%']};
export const art=c=>typeof c==='number'?E[c]:A[c.id]||E[c.age]||E[8];
// more pictures for each chapter, after the first one
const T='Jean du Taillis, Agence Rol, '+P,M='Agence Rol, '+P,U0='unknown photographer, '+P,RG='Alfredo Roque Gameiro, ';
const G={
tingis:[['h_tan','Tangier fifteen centuries later. Braun and Hogenberg, 1572',P]],
nobles:[['b_ecija','Moroccan horsemen. Delacroix, 1833',P]],
bagdoura:[['p_ha','Horsemen at an encampment. Delacroix, about 1832','CC0']],
buhayra:[['p_pa2','The walls of Marrakesh, drawn in 1640 and 1641','Rijksmuseum, CC0']],
marrakesh:[['p_pa4','Marrakesh, drawn in 1640 and 1641','Rijksmuseum, CC0']],
chelif:[['p_ha','Horsemen at an encampment. Delacroix, about 1832','CC0']],
bouothman:[['p_pa2','The walls of Marrakesh, drawn in 1640 and 1641','Rijksmuseum, CC0']],
cirta:[['o_ju1','Jugurtha brought before Sulla. From the Spanish Sallust of 1772',P]],
guadalete:[['o_gu2','The Battle of Guadalete. Salvador Martínez Cubells',P],['o_gu1','The Battle of Guadalete. Mariano Barbasán, 1882',P],['o_gu3','The fatal battle of Guadalete. Las Glorias Nacionales, 1852',P]],
zallaqa:[['p_za1','The Battle of Zallaqa. Josep Serra i Porsón, about 1872',P],['b_zallaqa','The citadel of Badajoz','Carlos Teixidor Cadenas, CC BY 4.0','50% 55%']],
alarcos:[['b_alarcos','The castle of Alarcos','Raimundo Pastor, '+S3,'50% 40%'],['p_al2','The field of Alarcos today','Xemenendura, '+S4]],
navas:[['o_nv1','Las Navas de Tolosa, on the wall of Las Huelgas, Burgos. Pedro Ruiz de Camargo, about 1600',P]],
marinids:[['o_mb','Moors and Christians at war. Cantigas de Santa Maria, 13th century',P]],
ecija:[['o_ch1','The siege of Chincoya castle. Cantigas de Santa Maria, 13th century',P],['o_mb','Moors and Christians at war. Cantigas de Santa Maria, 13th century',P]],
salado:[['o_sa1','The Battle of Río Salado. '+RG+'1917',P],['o_sa2','The Battle of Río Salado. '+RG+'1899',P]],
ceuta:[['h_ceu','Ceuta. Braun and Hogenberg, 1572',P]],
tangier1437:[['h_tan','Tangier. Braun and Hogenberg, 1572',P]],
wattasid:[['o_as2','The landing at Asilah, 1471. Pastrana tapestries',P],['o_as1','The assault on Asilah, 1471. Pastrana tapestries',P],['h_asi','Asilah. Braun and Hogenberg, 1572',P]],
mamora:[['o_ma1','The fort of Mamora, taken by Spain a century later. Girolamo Discepolo, 1614',P]],
agadir:[['p_ag','The ramparts of Agadir, 1911','André Morizet, '+P]],
laban:[['p_ha','Horsemen at an encampment. Delacroix, about 1832','CC0']],
makhazin:[['o_mk3','The Battle of the Three Kings. Unknown painter, 19th century',P],['o_mk2','The death of King Sebastian. Josep Serra i Porsón, about 1875',P],['o_mk1','The Battle of the Three Kings. Engraving, 1881',P]],
golden:[['p_pa4','The sultan\'s palace at Marrakesh, drawn in 1640 and 1641','Rijksmuseum, CC0'],['p_pa2','The walls of the palace at Marrakesh, drawn in 1640 and 1641','Rijksmuseum, CC0']],
tondibi:[['p_tb','Heinrich Barth reaches Timbuktu, 1853. Johann Martin Bernatz, 1857',P]],
sale:[['h_sal','Salé and Rabat. Braun and Hogenberg, 1572',P]],
tangier1664:[['o_ta3','Tangier from the east. Wenceslaus Hollar',P],['o_ta2','The west front of Tangier castle. Wenceslaus Hollar',P]],
larache:[['o_la1','Larache from the sea in 1765, under French attack. A drawing of 1767',P]],
mazagan:[['b_larache','Moroccan horsemen. Aimé Morot',P,'62% 40%']],
isly:[['o_is1','French infantry at Isly. Illustration, 1892',P],['o_is2','The Battle of Isly. French print, 19th century',P],['o_is3','The bombardment of Tangier, 6 August 1844. Print, 1888',P]],
tetouan:[['o_te2','The whole painting. Mariano Fortuny, The Battle of Tetouan, 1862 to 1864',P],['o_te1','The Battle of Tetouan. Dionisio Fierros, about 1868',P]],
hassan1:[['p_fo','The powder dance. Mariano Fortuny, 1867',P]],
lobo:[['o_lob','Spanish troops on the way to the Ravine of the Wolf, 27 July 1909','José Demaría López, '+P],['o_lob2','The Ravine of the Wolf, painted in 1909',P],['o_gur','Shells on the Riffian army below Mount Gurugu, 19 July 1909. Spanish picture card, 1910',P]],
krim:[['o_men','Riffian fighters, eastern Rif, 1922',T],['c_ajdir','Riffian headquarters at Ajdir, 1925',M]],
abarran:[['o_horse','Abd el-Krim\'s horse beside a Krupp gun the Spanish left behind, 1922',T],['o_drill','Riffian fighters at drill, 1922',T],['o_men','Riffian fighters, eastern Rif, 1922',T]],
annual:[['n_camp','The Spanish camp at Annual, 1921',U0],['n_vista','The camp and the hills around it',U0],['n_igu','Igueriben from the air, 1921',U0],['n_aer','Annual from the air, 1921',U0],['o_igan','The Alcántara cavalry charge at the river Igan. Augusto Ferrer-Dalmau, 2013',S3],['n_dri','Sidi Dris, the post on the coast, 1921',U0],['o_nad','The defence of Nador. Spanish picture card, 1921',P],['n_arr2','Monte Arruit from the air, October 1921',U0],['n_arr','The gate of Monte Arruit, October 1921',U0],['o_horse','Abd el-Krim\'s horse beside a Krupp gun the Spanish left behind, 1922',T]],
republic:[['n_riff','Riffian fighters at Ajdir, 1925',U0],['o_lorry','A lorry the Riffians turned into a gun car, 1922',T],['o_guard','Riffian fighters at the command post, 1922',T],['o_drill','Riffian fighters at drill, 1922',T],['o_camp','A camp held by the Riffians, 1922',T]],
uarga:[['n_tank','French tanks on the way to the front',M],['n_bat','A French 155 mm battery in action',M],['n_mit','A machine gun at Aïn Aïcha, June 1925',M],['n_sen','A sentry watching Bibane, June 1925',M],['n_mul','Shells carried by mule',M],['n_met','The sultan\'s horsemen leaving for the front',M],['n_pos','A Riffian post north of Taza, 1926',M],['n_tro','Riffian troops on the slopes above the Ouizert, 1926',M]],
alhucemas:[['n_play','The beach at Morro Nuevo, September 1925',U0],['n_ded','The seaplane carrier Dédalo, September 1925',U0],['n_pen','The tower on the island of Al Hoceima, about 1922',U0],['n_tel','El Telegrama del Rif, 9 September 1925',P]],
aurunci:[['o_go1','A Moroccan goumier, 1944. Yank magazine',P],['o_go2','Moroccan soldiers at Monte Cassino, January 1944',U0]],
ww2:[['o_go1','A Moroccan goumier, 1944. Yank magazine',P],['o_go2','Moroccan soldiers at Monte Cassino, January 1944',U0]]};
for(const k in G)G[k]=G[k].map(a=>/^[bc]_/.test(a[0])?a:['g_'+a[0],a[1],a[2],a[3]||'50% 50%']);
export const all=c=>[art(c),...(G[c.id]||[])];
export const own=c=>!!A[c.id];
export const bg=a=>`background-image:url(assets/art/${a[0]}.webp);background-position:${a[3]}`;
export const hero=c=>{const a=art(c);return`<div class="hart art" style="${bg(a)}"></div>`};
export const acap=c=>`<p class=acap>${art(c)[1]}</p>${strip(c)}`;
// the row of pictures, and the full-screen viewer behind it
const st=c=>{const L=all(c);return L.length<2?'':`<div class=gal>${L.map((a,i)=>`<button data-gal="${c.id}:${i}" aria-label="${a[1].replace(/"/g,'')}"><img src="assets/art/${a[0]}.webp" loading=lazy alt=""></button>`).join('')}</div>`};
function strip(c){return st(c)}
export function view(id,n=0){const L=all({id}),d=document.createElement('div');d.className='vw';d.innerHTML=`<div class=vs2>${L.map(a=>`<figure><div><img src="assets/art/${a[0]}.webp" alt=""></div><figcaption>${a[1]}<small>${a[2]}</small></figcaption></figure>`).join('')}</div><button class="vx" aria-label=Close>×</button><b class=vn></b><button class="va l" aria-label=Previous>‹</button><button class="va r" aria-label=Next>›</button>`;document.body.append(d);
 const s=d.querySelector('.vs2'),num=d.querySelector('.vn'),at=()=>Math.round(s.scrollLeft/s.clientWidth),up=()=>{const i=at();num.textContent=`${i+1} of ${L.length}`;d.querySelector('.l').hidden=i<1;d.querySelector('.r').hidden=i>L.length-2},go=k=>s.scrollTo({left:(at()+k)*s.clientWidth,behavior:'smooth'});
 const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();x()}else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)},x=()=>{d.remove();removeEventListener('keydown',key,true)};addEventListener('keydown',key,true);s.onscroll=up;s.scrollLeft=n*s.clientWidth;up();d.onclick=e=>{e.stopPropagation();if(e.target.closest('.vx'))x();else if(e.target.closest('.l'))go(-1);else if(e.target.closest('.r'))go(1)}}
addEventListener('click',e=>{const b=e.target.closest?.('[data-gal]');if(b){e.stopPropagation();const[i,n]=b.dataset.gal.split(':');view(i,+n)}},true);
export const credits=()=>[...new Set([...Object.values(A),...Object.values(G).flat(),...E].map(a=>`${a[1]} (${a[2]})`))].join('. ')+'.';
