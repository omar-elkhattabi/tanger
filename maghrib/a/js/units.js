// Every troop type in the game. Stats are game balance; the notes are history.
// n name, o outfit mesh, k class, m men, a attack, d defence, r armour, g damage, c charge, q morale, s run speed m/s,
// R range m, A ammo, L reload s, P accuracy, G missile damage, $ cost, h horse mesh, col [cloth, second cloth, headcloth, shield]
const C={white:0xd9d2c0,wool:0xb9a482,brown:0x6b4a2f,black:0x2a2725,indigo:0x37405c,red:0x7a2b26,madder:0x85452f,green:0x35502f,olive:0x5b5a3a,khaki:0x9a8558,sand:0xb79f6c,blue:0x2b4168,sky:0x5d7896,saffron:0xab8040,grey:0x7b7770,rust:0x8a5230,cream:0xe6ddc6,navy:0x1d2742,crimson:0x86282a,teal:0x3a5a57};
export const U={
// ancient
mauri_jav:{n:'Mauri javelinmen',o:'mauri',k:'skirm',m:80,a:9,d:8,r:1,g:9,c:5,q:52,s:4.6,R:55,A:7,L:4.5,P:.62,G:17,$:260,col:[C.madder,C.wool,C.white,C.brown],t:'Light infantry of the kings of Mauretania: a hide shield, a bundle of javelins and a tunic. They hit, run and hit again.'},
mauri_cav:{n:'Mauri horsemen',o:'r_mauri',h:'horse_bare',k:'lcav',m:40,a:14,d:12,r:1,g:12,c:16,q:60,s:9.5,R:50,A:8,L:4,P:.6,G:18,$:520,col:[C.white,C.madder,C.white,C.brown],t:'Rode without saddle or bit, steering with a stick and voice. Rome hired them for centuries.'},
gaetuli:{n:'Gaetulian spearmen',o:'songhai',k:'spear',m:90,a:10,d:13,r:1,g:9,c:6,q:55,s:4.2,$:300,col:[C.rust,C.brown,C.white,C.wool],t:'Tribesmen of the desert edge, south of the Atlas.'},
legion:{n:'Roman legionaries',o:'legion',k:'inf',m:80,a:17,d:20,r:7,g:13,c:8,q:78,s:3.7,R:28,A:2,L:3,P:.7,G:24,$:620,col:[C.crimson,C.crimson,C.white,C.crimson],t:'Mail shirt, tall shield, short sword, two heavy javelins. Disciplined enough to form square in an ambush.'},
rom_aux:{n:'Auxiliary spearmen',o:'spearman',k:'spear',m:80,a:12,d:16,r:4,g:10,c:7,q:62,s:3.9,$:400,col:[C.wool,C.brown,C.white,C.teal],t:'Provincial infantry who held Rome\'s frontiers, including the line south of Volubilis.'},
rom_cav:{n:'Auxiliary cavalry',o:'r_lancer',h:'horse',k:'cav',m:40,a:16,d:15,r:4,g:13,c:22,q:66,s:8.4,$:640,col:[C.crimson,C.wool,C.white,C.crimson],t:'Allied horse. Volubilis raised its own unit against Aedemon.'},
celt:{n:'Iberian swordsmen',o:'jund',k:'inf',m:80,a:15,d:13,r:3,g:13,c:10,q:60,s:4.2,$:380,col:[C.white,C.madder,C.white,C.rust],t:'Fighters of the peninsula with short curved blades.'},
gaul:{n:'Gallic warriors',o:'footknight',k:'inf',m:90,a:15,d:11,r:2,g:14,c:14,q:56,s:4.3,$:360,col:[C.green,C.brown,C.white,C.teal],t:'A fierce first charge that rewards an enemy who can outlast it.'},
// early islamic / medieval Maghrib
tribal_spear:{n:'Amazigh spearmen',o:'muwahhid',k:'spear',m:90,a:11,d:14,r:2,g:10,c:7,q:60,s:4.2,$:300,col:[C.wool,C.brown,C.white,C.brown],t:'Tribal levy from the Atlas and the plains: long spear, tall shield.'},
tribal_sling:{n:'Amazigh slingers',o:'archer',k:'miss',m:70,a:7,d:7,r:1,g:7,c:3,q:50,s:4.7,R:105,A:22,L:5,P:.42,G:13,$:300,col:[C.wool,C.madder,C.white,C.brown],t:'At the Sebou in 741 they threw stones to panic the Arab horses.'},
zenata:{n:'Zenata light horse',o:'r_lancer',h:'horse',k:'lcav',m:42,a:16,d:13,r:2,g:13,c:20,q:64,s:9.6,R:45,A:6,L:4,P:.6,G:18,$:560,col:[C.white,C.madder,C.white,C.brown],t:'Fast riders who throw javelins, feign flight and turn. Castile copied the style and called it "a la jineta", after them.'},
jund:{n:'Jund swordsmen',o:'jund',k:'inf',m:80,a:16,d:16,r:6,g:13,c:8,q:66,s:3.9,$:520,col:[C.white,C.green,C.white,C.green],t:'Regular troops of the Umayyad army districts, in mail.'},
jund_spear:{n:'Jund spearmen',o:'muwahhid',k:'spear',m:85,a:12,d:17,r:4,g:10,c:6,q:62,s:3.8,$:420,col:[C.cream,C.black,C.white,C.green],t:'Kneeling behind their shields, spears braced against horse.'},
jund_cav:{n:'Arab cavalry',o:'r_lancer',h:'horse',k:'cav',m:40,a:18,d:15,r:4,g:15,c:26,q:70,s:8.8,$:700,col:[C.cream,C.black,C.white,C.green],t:'The Syrian horse sent west in 741 to crush the Great Revolt.'},
archer:{n:'Archers',o:'archer',k:'miss',m:70,a:7,d:8,r:1,g:7,c:3,q:52,s:4.3,R:135,A:26,L:5.5,P:.5,G:15,$:380,col:[C.wool,C.rust,C.white,C.brown],t:'Foot archers.'},
murabit:{n:'Murabitun spearmen',o:'murabit',k:'spear',m:90,a:14,d:21,r:4,g:12,c:6,q:82,s:3.6,$:560,col:[C.indigo,C.black,C.black,C.cream],t:'The Almoravid front rank: long spears, lamt-hide shields and the desert mouth-veil. Told to stand and not retreat a step.'},
murabit_cav:{n:'Veiled horsemen',o:'r_murabit',h:'horse',k:'cav',m:42,a:18,d:16,r:4,g:15,c:26,q:80,s:9,$:760,col:[C.indigo,C.black,C.black,C.cream],t:'Sanhaja nobles of the Lamtuna, veiled to the eyes.'},
black_guard:{n:'The Emir\'s guard',o:'guard',k:'inf',m:80,a:21,d:19,r:5,g:16,c:12,q:88,s:4.1,R:32,A:3,L:3,P:.65,G:22,$:820,col:[C.black,C.crimson,C.cream,C.cream],t:'Yusuf ibn Tashfin\'s household troops, recruited south of the Sahara. At Zallaqa one of them wounded Alfonso VI.'},
drummers:{n:'Drum line',o:'gunner',k:'inf',m:30,a:5,d:8,r:1,g:5,c:2,q:85,s:3.8,$:360,aura:1,col:[C.indigo,C.black,C.black,C.cream],t:'Massed war drums, unheard in Iberia before 1086. They steady your men and unsettle theirs.'},
muwahhid:{n:'Almohad square',o:'muwahhid',k:'spear',m:100,a:14,d:22,r:4,g:11,c:6,q:80,s:3.7,$:600,col:[C.cream,C.green,C.white,C.crimson],t:'Masmuda infantry in the famous square: long spears outside, javelins and slingers within, horse sallying from the middle.'},
hintata:{n:'Hintata swordsmen',o:'guard',k:'inf',m:80,a:19,d:17,r:4,g:15,c:12,q:80,s:4.2,$:640,col:[C.white,C.crimson,C.white,C.green],t:'The Hintata of the High Atlas led the vanguard at Alarcos under Abu Yahya.'},
almohad_cav:{n:'Almohad heavy horse',o:'r_noble',h:'horse',k:'hcav',m:40,a:21,d:18,r:7,g:17,c:30,q:80,s:8.4,$:900,col:[C.cream,C.crimson,C.white,C.crimson],t:'The caliph\'s reserve, held back until the enemy was spent.'},
ghuzz:{n:'Ghuzz horse archers',o:'r_lancer',h:'horse',k:'hacav',m:40,a:12,d:12,r:3,g:11,c:12,q:66,s:9.4,R:105,A:24,L:5,P:.46,G:15,$:780,col:[C.saffron,C.teal,C.white,C.rust],t:'Turkic archers in Almohad service, circling the Castilian flanks in 1195.'},
andalus_xbow:{n:'Andalusi crossbowmen',o:'xbow',k:'miss',m:70,a:9,d:10,r:4,g:8,c:3,q:58,s:3.8,R:145,A:20,L:8.5,P:.62,G:26,$:500,col:[C.teal,C.saffron,C.white,C.green],t:'City militias of Seville and Granada.'},
andalus_cav:{n:'Andalusi knights',o:'r_knight',h:'horse',k:'hcav',m:38,a:20,d:18,r:9,g:17,c:32,q:68,s:7.9,$:860,col:[C.teal,C.saffron,C.white,C.green],t:'Armoured much like their Christian neighbours.'},
marinid_cav:{n:'Marinid horse',o:'r_lancer',h:'horse',k:'cav',m:44,a:19,d:15,r:4,g:15,c:27,q:76,s:9.4,R:45,A:5,L:4,P:.6,G:18,$:740,col:[C.cream,C.green,C.white,C.madder],t:'Zenata riders who built a dynasty from the saddle.'},
// medieval christian
castile_spear:{n:'Town militia',o:'spearman',k:'spear',m:85,a:11,d:15,r:4,g:10,c:6,q:58,s:3.8,$:360,col:[C.wool,C.brown,C.white,C.saffron],t:'Militias of the frontier towns.'},
castile_foot:{n:'Men-at-arms',o:'footknight',k:'inf',m:75,a:19,d:20,r:9,g:15,c:9,q:74,s:3.5,$:700,col:[C.crimson,C.saffron,C.white,C.crimson],t:'Dismounted knights and sergeants in full mail.'},
castile_xbow:{n:'Crossbowmen',o:'xbow',k:'miss',m:70,a:9,d:10,r:4,g:8,c:3,q:58,s:3.8,R:145,A:20,L:8.5,P:.62,G:26,$:500,col:[C.madder,C.brown,C.white,C.crimson],t:'Slow to span, and hard to stop at any range.'},
knights:{n:'Knights',o:'r_knight',h:'horse_barded',k:'hcav',m:36,a:24,d:20,r:11,g:20,c:40,q:80,s:7.8,$:1050,col:[C.crimson,C.saffron,C.white,C.crimson],t:'The heaviest charge in Iberia. It must break you at once or not at all.'},
order_knights:{n:'Knights of the Orders',o:'r_knight',h:'horse_barded',k:'hcav',m:36,a:25,d:22,r:11,g:20,c:40,q:90,s:7.8,$:1200,col:[C.white,C.crimson,C.white,C.white],t:'Calatrava and Santiago. Calatrava lost its home castle after Alarcos and took it back in 1212.'},
jinete:{n:'Jinetes',o:'r_heavy',h:'horse',k:'lcav',m:42,a:15,d:14,r:3,g:13,c:18,q:62,s:9.3,R:45,A:6,L:4,P:.58,G:18,$:560,col:[C.saffron,C.madder,C.white,C.crimson],t:'Spanish light horse, armed and mounted in the Zenata fashion.'},
frank_inf:{n:'Frankish infantry',o:'spearman',k:'spear',m:90,a:14,d:20,r:6,g:12,c:7,q:76,s:3.6,$:520,col:[C.green,C.brown,C.white,C.rust],t:'A chronicler said they stood "like a wall" at Tours.'},
visigoth:{n:'Visigothic levy',o:'spearman',k:'spear',m:85,a:11,d:14,r:3,g:10,c:7,q:50,s:3.8,$:340,col:[C.brown,C.rust,C.white,C.rust],t:'Retainers of a kingdom divided over who should be king.'},
visigoth_cav:{n:'Gardingi',o:'r_knight',h:'horse',k:'hcav',m:38,a:20,d:16,r:8,g:16,c:32,q:62,s:8,$:820,col:[C.madder,C.saffron,C.white,C.rust],t:'Sworn horsemen of the Visigothic king.'},
// west africa
songhai_inf:{n:'Songhai infantry',o:'songhai',k:'spear',m:110,a:12,d:12,r:1,g:11,c:8,q:60,s:4.3,$:300,col:[C.indigo,C.saffron,C.white,C.wool],t:'The Askia\'s foot, drawn from along the Niger.'},
songhai_arch:{n:'Niger archers',o:'archer',k:'miss',m:90,a:7,d:7,r:0,g:7,c:3,q:56,s:4.3,R:120,A:26,L:5,P:.46,G:14,$:360,col:[C.saffron,C.indigo,C.white,C.brown],t:'Bowmen of the river. At Tondibi a guard knelt with one leg bound so they could not run.'},
songhai_cav:{n:'Songhai cavalry',o:'r_songhai',h:'horse_barded',k:'cav',m:44,a:19,d:15,r:5,g:15,c:28,q:72,s:8.6,$:760,col:[C.saffron,C.indigo,C.white,C.saffron],t:'Lancers in quilted armour.'},
// gunpowder
saadi_arq:{n:'Andalusi arquebusiers',o:'arquebus_saadi',k:'gun',m:80,a:10,d:9,r:2,g:9,c:4,q:72,s:3.9,R:120,A:24,L:11,P:.42,G:42,$:640,col:[C.green,C.crimson,C.white,C.green],t:'Exiles from al-Andalus and European converts who gave the Saadis a modern army.'},
saadi_cav:{n:'Saadi lancers',o:'r_lancer',h:'horse',k:'cav',m:46,a:20,d:15,r:4,g:16,c:29,q:76,s:9.2,$:760,col:[C.white,C.green,C.white,C.green],t:'The horns of the crescent at Wadi al-Makhazin.'},
argoulet:{n:'Mounted arquebusiers',o:'r_gun',h:'horse',k:'hacav',m:40,a:12,d:11,r:2,g:10,c:12,q:66,s:9,R:85,A:16,L:12,P:.34,G:40,$:760,col:[C.madder,C.wool,C.white,C.green],t:'Fire, wheel, reload, return.'},
cherarda:{n:'Tribal horse',o:'r_lancer',h:'horse',k:'lcav',m:46,a:15,d:12,r:1,g:13,c:20,q:58,s:9.6,$:440,col:[C.white,C.wool,C.white,C.brown],t:'The great tribal levies of the plains.'},
port_pike:{n:'Pike square',o:'pikeman',k:'pike',m:100,a:13,d:22,r:7,g:13,c:5,q:68,s:3.1,$:620,col:[C.saffron,C.madder,C.cream,C.white],t:'German, Walloon and Spanish companies hired by Sebastian I marched with his Portuguese levies.'},
port_arq:{n:'Arquebusiers',o:'arquebus_eu',k:'gun',m:75,a:9,d:9,r:4,g:9,c:4,q:58,s:3.6,R:115,A:22,L:12,P:.38,G:42,$:560,col:[C.green,C.crimson,C.cream,C.white],t:'Many were peasants put in line weeks before they sailed.'},
port_noble:{n:'Armoured nobles',o:'r_heavy',h:'horse_barded',k:'hcav',m:36,a:24,d:20,r:11,g:19,c:38,q:82,s:7.8,$:1050,col:[C.white,C.green,C.white,C.white],t:'The flower of the kingdom. Few came home in 1578.'},
janissary:{n:'Janissaries',o:'janissary',k:'gun',m:80,a:14,d:12,r:3,g:12,c:7,q:82,s:3.9,R:125,A:24,L:10.5,P:.46,G:43,$:780,col:[C.crimson,C.navy,C.white,C.crimson],t:'Infantry of the Odjak of Algiers.'},
sipahi:{n:'Ottoman sipahis',o:'r_noble',h:'horse',k:'cav',m:42,a:20,d:17,r:6,g:16,c:29,q:76,s:8.7,$:820,col:[C.crimson,C.saffron,C.white,C.crimson],t:'Regular cavalry of the Regency.'},
abid:{n:'Abid al-Bukhari',o:'abid',k:'gun',m:90,a:15,d:14,r:2,g:12,c:8,q:86,s:4,R:120,A:26,L:11,P:.44,G:44,$:760,col:[C.crimson,C.green,C.white,C.green],t:'Moulay Ismail\'s standing army of Black soldiers, sworn on the Sahih of al-Bukhari. Many were enslaved men conscripted by force.'},
eng_mus:{n:'Tangier garrison foot',o:'arquebus_eu',k:'gun',m:75,a:11,d:11,r:3,g:10,c:5,q:72,s:3.6,R:125,A:22,L:11,P:.42,G:43,$:600,col:[C.crimson,C.grey,C.cream,C.white],t:'English and Irish soldiers. Their regiment later became the Queen\'s Royal Regiment.'},
span_tercio:{n:'Spanish garrison pikes',o:'pikeman',k:'pike',m:90,a:14,d:22,r:7,g:13,c:5,q:72,s:3.1,$:620,col:[C.wool,C.crimson,C.cream,C.white],t:'Veterans of the presidios.'},
// 19th century
mukahla:{n:'Tribal muskets',o:'mukahla',k:'gun',m:90,a:12,d:10,r:0,g:11,c:8,q:60,s:4.4,R:130,A:24,L:12,P:.34,G:45,$:420,col:[C.wool,C.brown,C.white,C.brown],t:'The long mukahla flintlock, still in use when Europe had rifles.'},
fantasia:{n:'Makhzen cavalry',o:'r_gun',h:'horse',k:'hacav',m:50,a:17,d:12,r:0,g:14,c:26,q:66,s:9.8,R:80,A:14,L:12,P:.32,G:44,$:640,col:[C.white,C.crimson,C.white,C.crimson],t:'The sultan\'s horse, the root of today\'s tbourida: gallop, one volley, wheel.'},
askari:{n:'Askar regulars',o:'zouave',k:'gun',m:80,a:12,d:12,r:1,g:11,c:7,q:64,s:4,R:150,A:28,L:10,P:.42,G:45,$:560,col:[C.crimson,C.navy,C.white,C.green],t:'The new-style infantry begun after the defeat at Isly.'},
fr_line:{n:'French line infantry',o:'line19',k:'gun',m:80,a:14,d:13,r:1,g:12,c:9,q:74,s:3.9,R:160,A:30,L:9,P:.46,G:46,$:640,col:[C.navy,C.crimson,C.white,C.navy],t:'Bugeaud formed them into squares arranged as one great lozenge.'},
zouaves:{n:'Zouaves',o:'zouave',k:'gun',m:75,a:18,d:14,r:1,g:14,c:14,q:82,s:4.2,R:160,A:28,L:9,P:.46,G:46,$:780,col:[C.navy,C.crimson,C.white,C.navy],t:'Raised in Algeria, dressed after the Zwawa Amazigh.'},
chasseurs:{n:'Chasseurs d\'Afrique',o:'r_sabre',h:'horse',k:'cav',m:44,a:21,d:15,r:1,g:17,c:30,q:78,s:9,$:800,col:[C.sky,C.crimson,C.white,C.navy],t:'The cavalry that rode into the prince\'s camp at Isly.'},
sp_line19:{n:'Line infantry',o:'line19',k:'gun',m:80,a:14,d:12,r:1,g:12,c:9,q:70,s:3.8,R:165,A:30,L:9,P:.46,G:46,$:620,col:[C.navy,C.crimson,C.saffron,C.navy],t:'O\'Donnell\'s army of 1859. Cholera killed more of them than battle did.'},
catalans:{n:'Catalan volunteers',o:'zouave',k:'gun',m:70,a:18,d:12,r:1,g:14,c:14,q:80,s:4.2,R:165,A:26,L:9.5,P:.44,G:46,$:700,col:[C.navy,C.navy,C.crimson,C.navy],t:'Landed days before Tetouan and led at the trenches by General Prim.'},
// 20th century
riffian:{n:'Riffian riflemen',o:'riffian',k:'rifle',m:60,a:15,d:14,r:0,g:12,c:9,q:80,s:4.7,R:230,A:60,L:4.2,P:.56,G:62,$:480,stealth:1,col:[C.wool,C.brown,C.white,C.brown],t:'Mountain farmers with captured Mausers who aimed every shot because cartridges were dear.'},
aith:{n:'Aith Waryaghar regulars',o:'riffian_hood',k:'rifle',m:60,a:18,d:16,r:0,g:14,c:11,q:88,s:4.7,R:240,A:70,L:3.9,P:.6,G:62,$:640,stealth:1,col:[C.brown,C.wool,C.white,C.brown],t:'Abd el-Krim\'s own tribe, the core of the Rif Republic\'s army.'},
rif_gun:{n:'Captured field guns',o:'gunner',k:'art',m:12,a:5,d:6,r:0,g:6,c:1,q:74,s:1.6,R:620,A:22,L:22,P:.42,G:66,guns:2,$:900,col:[C.wool,C.brown,C.white,C.brown],t:'More than a hundred guns fell into Riffian hands in the summer of 1921.'},
hiba:{n:'Men of the Blue Sultan',o:'mukahla',k:'gun',m:100,a:13,d:10,r:0,g:11,c:9,q:70,s:4.4,R:130,A:22,L:12,P:.32,G:45,$:380,col:[C.indigo,C.black,C.indigo,C.brown],t:'Saharans who followed al-Hiba to Marrakesh in 1912.'},
zaian:{n:'Zaian horsemen',o:'r_gun',h:'horse',k:'hacav',m:50,a:17,d:13,r:0,g:14,c:24,q:80,s:9.7,R:120,A:26,L:6,P:.4,G:58,$:680,col:[C.white,C.wool,C.white,C.brown],t:'Mouha ou Hammou\'s riders from the Middle Atlas.'},
sp_conscript:{n:'Spanish conscripts',o:'colonial',k:'rifle',m:70,a:9,d:9,r:0,g:10,c:5,q:42,s:3.8,R:220,A:60,L:4.8,P:.4,G:60,$:360,col:[C.khaki,C.khaki,C.khaki,C.khaki],t:'Underfed, poorly shod and barely trained. The rich paid to stay home.'},
regulares:{n:'Regulares',o:'regular',k:'rifle',m:65,a:16,d:14,r:0,g:13,c:10,q:68,s:4.4,R:230,A:60,L:4.3,P:.52,G:60,$:560,col:[C.khaki,C.crimson,C.white,C.khaki],t:'Moroccan soldiers in Spanish service.'},
sp_legion:{n:'Spanish Legion',o:'colonial',k:'rifle',m:65,a:19,d:15,r:0,g:14,c:13,q:86,s:4.3,R:230,A:60,L:4.1,P:.54,G:60,$:700,col:[C.olive,C.olive,C.olive,C.olive],t:'Founded in 1920 by Millán-Astray, with Franco commanding its first battalion.'},
alcantara:{n:'Alcántara cavalry',o:'r_sabre',h:'horse',k:'cav',m:45,a:21,d:14,r:0,g:17,c:30,q:92,s:9,$:760,col:[C.khaki,C.khaki,C.khaki,C.khaki],t:'They charged again and again to cover the retreat from Annual and were almost wiped out.'},
tirailleurs:{n:'Tirailleurs',o:'regular',k:'rifle',m:70,a:14,d:13,r:0,g:12,c:9,q:72,s:4.1,R:230,A:65,L:4.2,P:.52,G:60,$:560,col:[C.khaki,C.crimson,C.crimson,C.khaki],t:'Algerian, Tunisian and Senegalese infantry made up much of France\'s army in Morocco.'},
fr_legion:{n:'Foreign Legion',o:'legionnaire',k:'rifle',m:65,a:18,d:16,r:0,g:14,c:11,q:88,s:4,R:235,A:65,L:4,P:.56,G:60,$:720,col:[C.khaki,C.olive,C.white,C.khaki],t:'White képi, long marches, heavy packs.'},
goum:{n:'Moroccan goumiers',o:'goumier',k:'rifle',m:65,a:20,d:16,r:0,g:15,c:13,q:88,s:4.8,R:230,A:60,L:4.1,P:.56,G:60,$:700,stealth:1,col:[C.brown,C.olive,C.white,C.brown],t:'Mountain soldiers in striped djellabas who crossed ridges the Allies thought impassable.'},
mg:{n:'Machine-gun section',o:'modern',k:'mg',m:12,a:6,d:8,r:0,g:7,c:1,q:72,s:2.4,R:330,A:240,L:.32,P:.17,G:55,guns:3,$:820,col:[C.khaki,C.olive,C.khaki,C.khaki],t:'Pins and breaks anything caught in the open.'},
german:{n:'German infantry',o:'modern',k:'rifle',m:65,a:16,d:16,r:1,g:13,c:8,q:80,s:4.1,R:240,A:70,L:3.8,P:.56,G:60,$:640,col:[C.grey,C.grey,C.grey,C.grey],t:'Holding the Gustav Line south of Rome.'},
ala:{n:'Army of Liberation',o:'riffian',k:'rifle',m:65,a:17,d:14,r:0,g:13,c:10,q:80,s:4.6,R:240,A:70,L:3.4,P:.54,G:60,$:560,stealth:1,col:[C.sand,C.wool,C.white,C.khaki],t:'Moroccan irregulars who fought Spain in Ifni and the Sahara in 1957 and 1958.'},
far:{n:'Royal Armed Forces',o:'modern',k:'rifle',m:65,a:16,d:15,r:0,g:13,c:9,q:78,s:4.2,R:260,A:80,L:3,P:.56,G:60,$:640,col:[C.olive,C.olive,C.olive,C.khaki],t:'Morocco\'s army, created in 1956.'},
anp:{n:'Algerian National Army',o:'modern',k:'rifle',m:65,a:16,d:15,r:0,g:13,c:9,q:78,s:4.3,R:260,A:80,L:3,P:.55,G:60,$:640,col:[C.khaki,C.khaki,C.khaki,C.khaki],t:'Many had fought the war of independence that ended the year before.'},
// artillery
bombard:{n:'Bombards',o:'gunner',k:'art',m:12,a:4,d:6,r:1,g:6,c:1,q:60,s:1.2,R:380,A:18,L:18,P:.34,G:95,guns:2,$:820,col:[C.wool,C.madder,C.white,C.brown],t:'Slow, loud and hard on walls.'},
cannon:{n:'Field guns',o:'gunner_eu',k:'art',m:12,a:5,d:6,r:1,g:6,c:1,q:66,s:1.5,R:520,A:26,L:12,P:.46,G:95,guns:2,$:900,col:[C.navy,C.crimson,C.white,C.navy],t:'Roundshot that bounds through ranks.'},
fr75:{n:'Quick-firing 75s',o:'gunner_eu',k:'art',m:12,a:5,d:6,r:1,g:6,c:1,q:74,s:1.7,R:720,A:44,L:10.45,P:.58,G:90,guns:2,$:1150,col:[C.khaki,C.olive,C.khaki,C.khaki],t:'The gun that made Sidi Bou Othman a slaughter.'},
// generals
g_mauri:{n:'Royal guard',o:'r_noble',h:'horse',k:'gen',m:16,a:20,d:20,r:5,g:16,c:24,q:92,s:9.2,$:900,col:[C.crimson,C.saffron,C.white,C.brown]},
g_rome:{n:'General\'s staff',o:'r_heavy',h:'horse',k:'gen',m:16,a:20,d:22,r:8,g:16,c:24,q:92,s:8.6,$:900,col:[C.crimson,C.crimson,C.white,C.crimson]},
g_emir:{n:'The Emir\'s household',o:'r_noble',h:'horse',k:'gen',m:18,a:23,d:22,r:7,g:18,c:28,q:95,s:9,$:1100,col:[C.cream,C.black,C.white,C.green]},
g_king:{n:'The King\'s household',o:'r_king',h:'horse_barded',k:'gen',m:18,a:24,d:23,r:11,g:19,c:34,q:94,s:8,$:1200,col:[C.crimson,C.navy,C.white,C.crimson]},
g_eu:{n:'General and staff',o:'r_officer',h:'horse',k:'gen',m:14,a:18,d:18,r:2,g:15,c:20,q:90,s:9,$:900,col:[C.navy,C.crimson,C.white,C.navy]},
g_col:{n:'Commander and staff',o:'r_officer',h:'horse',k:'gen',m:14,a:18,d:18,r:0,g:15,c:20,q:88,s:9,$:900,col:[C.khaki,C.khaki,C.khaki,C.khaki]},
g_rif:{n:'Commander\'s bodyguard',o:'riffian_hood',k:'geninf',m:24,a:21,d:19,r:0,g:16,c:12,q:96,s:4.8,R:240,A:80,L:3.8,P:.62,G:62,$:900,stealth:1,col:[C.white,C.wool,C.white,C.brown]},
};
// the same trades in other centuries
const as=(id,o)=>U[o.id]={...U[id],...o};
as('gaul',{id:'them_inf',n:'Thematic infantry',m:80,a:16,d:18,r:6,c:8,q:70,s:3.8,$:560,col:[C.madder,C.wool,C.white,C.blue],t:'Soldiers of the Byzantine provinces, settled on the land they defended.'});
as('rom_aux',{id:'them_spear',n:'Byzantine spearmen',t:'Provincial spearmen of the exarchate and the themes.'});
as('rom_cav',{id:'them_cav',n:'Byzantine horsemen',o:'r_king',t:'Mailed riders with lance and shield.'});
as('visigoth',{id:'frank_levy',n:'Levy spearmen',q:56,t:'Free men called out with spear and shield.'});
as('visigoth_cav',{id:'frank_cav',n:'Mounted retainers',q:70,t:'Sworn men who rode with their lord.'});
as('songhai_inf',{id:'sahel_inf',n:'Sahel spearmen',t:'Foot soldiers of the great kingdoms between the desert and the Niger.'});
as('songhai_arch',{id:'sahel_arch',n:'Sahel archers',t:'Al-Bakri wrote that Ghana could field tens of thousands of bowmen.'});
as('songhai_cav',{id:'sahel_cav',n:'Sahel horsemen',t:'Riders of the royal household.'});
as('jinete',{id:'town_horse',o:'r_king',n:'Town horsemen',t:'Commoners of the frontier towns rich enough to own a horse.'});
as('eng_mus',{id:'musketeer',n:'Line musketeers',q:72,t:'Royal infantry of the age of matchlock and pike.'});
as('chasseurs',{id:'eu_horse',n:'Line cavalry',t:'Regular horse with the sabre.'});
as('chasseurs',{id:'sp_horse',n:'Spanish cavalry',t:'Regular horse of the army of 1859.'});
as('askari',{id:'nizam',n:'Nizam infantry',t:'The new-style infantry that replaced the janissaries.'});
as('riffian',{id:'tribe_rifle',n:'Tribal riflemen',t:'Mountain riflemen who bought, captured or smuggled every rifle they carried.'});
as('fr75',{id:'howitzer',n:'Field howitzers',t:'Shells that burst on impact.'});
// equipment that changed with time: the same troops before great helms, horse armour and morions
export const era={y:1300};
export const kit=d=>{let o=d.o,h=d.h;const y=era.y;if(y<1200){if(o==='r_knight')o='r_king';if(h==='horse_barded'&&!['songhai_cav','sahel_cav'].includes(d.id))h='horse'}if(d.id==='jinete'&&y<1450)o='r_king';return{o,h}};
for(const k in U){U[k].id=k;U[k].col=U[k].col||[C.wool,C.brown,C.white,C.brown]}
// Which troops each culture can raise, by period. First = cheap levy, last = elite. gen = commander's unit
export const ROSTER={
 mauri:{gen:'g_mauri',u:['mauri_jav','gaetuli','tribal_sling','mauri_cav']},
 rome:{gen:'g_rome',u:['rom_aux','legion','archer','rom_cav']},
 iberian:{gen:'g_mauri',u:['celt','mauri_jav','rom_cav']},
 gaul:{gen:'g_rome',u:['gaul','celt','rom_cav']},
 amazigh:{gen:'g_emir',u:['tribal_spear','tribal_sling','zenata','hintata']},
 umayyad:{gen:'g_emir',u:['jund_spear','archer','jund','jund_cav']},
 frank:{gen:'g_king',u:['frank_inf','visigoth','visigoth_cav']},
 almoravid:{gen:'g_emir',u:['tribal_spear','archer','drummers','murabit','murabit_cav','black_guard']},
 almohad:{gen:'g_emir',u:['tribal_spear','tribal_sling','muwahhid','hintata','ghuzz','almohad_cav']},
 andalus:{gen:'g_emir',u:['jund_spear','andalus_xbow','jund','zenata','andalus_cav']},
 marinid:{gen:'g_emir',u:['tribal_spear','archer','andalus_xbow','zenata','marinid_cav','hintata']},
 iberia_med:{gen:'g_king',u:['castile_spear','castile_xbow','jinete','castile_foot','knights','order_knights']},
 latin:{gen:'g_king',u:['castile_spear','castile_xbow','castile_foot','knights']},
 sahel:{gen:'g_emir',u:['songhai_inf','songhai_arch','songhai_cav']},
 saadi:{gen:'g_emir',u:['cherarda','tribal_spear','saadi_arq','argoulet','saadi_cav','bombard']},
 iberia_gun:{gen:'g_king',u:['port_arq','port_pike','jinete','port_noble','cannon']},
 ottoman:{gen:'g_emir',u:['mukahla','cherarda','janissary','sipahi','bombard']},
 alaouite:{gen:'g_emir',u:['mukahla','cherarda','abid','fantasia','saadi_cav','bombard']},
 english:{gen:'g_eu',u:['eng_mus','port_pike','cannon']},
 makhzen:{gen:'g_emir',u:['mukahla','cherarda','askari','fantasia','cannon']},
 france19:{gen:'g_eu',u:['fr_line','zouaves','chasseurs','cannon']},
 spain19:{gen:'g_eu',u:['sp_line19','catalans','chasseurs','cannon']},
 rif:{gen:'g_rif',u:['riffian','aith','zaian','mg','rif_gun']},
 tribes20:{get gen(){return era.y<1900?'g_emir':'g_rif'},u:['mukahla','riffian','zaian']},
 spain20:{gen:'g_col',u:['sp_conscript','regulares','alcantara','sp_legion','mg','fr75']},
 france20:{gen:'g_col',u:['tirailleurs','chasseurs','fr_legion','mg','fr75']},
};
