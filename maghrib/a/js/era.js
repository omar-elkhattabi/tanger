// What belongs to which century: troops, town texts, building names, and the map each battle opens on
import {U,ROSTER} from './units.js';
const EU19=['france19','spain19'];
// the right soldier for the year. null means nobody of that kind existed yet
export function swap(id,y,cul){switch(id){
 case'legion':return y>400?'them_inf':id;case'rom_aux':return y>400?'them_spear':id;case'rom_cav':return y>400?'them_cav':id;
 case'visigoth':return y>715?'frank_levy':id;case'visigoth_cav':return y>715?'frank_cav':id;
 case'songhai_inf':return y<1464?'sahel_inf':id;case'songhai_arch':return y<1464?'sahel_arch':id;case'songhai_cav':return y<1464?'sahel_cav':id;
 case'ghuzz':return y<1170?null:id;case'order_knights':return y<1158?null:id;case'jinete':return y<1250?'town_horse':id;
 case'abid':return y<1672?null:id;case'janissary':return y>1826?'nizam':id;
 case'fr_line':return y<1800?'musketeer':id;case'zouaves':return y<1830?null:id;case'chasseurs':return cul==='spain19'?'sp_horse':y<1831?'eu_horse':id;
 case'catalans':return y===1860?id:null;
 case'regulares':return y<1911?null:id;case'sp_legion':return y<1920?null:id;
 case'aith':return y<1920||cul==='tribes20'?'tribe_rifle':id;case'riffian':return cul==='tribes20'?(y<1900?null:'tribe_rifle'):id;case'zaian':return y<1900?'cherarda':id;
 case'rif_gun':return y<1921?null:id;case'mg':return cul==='rif'&&y<1921?null:id;
 case'fr75':case'cannon':return y>=1940?'howitzer':id}
 return id}
export const roster=(cul,y)=>[...new Set(ROSTER[cul].u.map(i=>swap(i,y,cul)).filter(Boolean))];
export const field=(L,y,cul)=>L.map(i=>swap(i,y,cul)||i);
// town notes, each shown only once its time has come
const T={
fes:[[808,'Idris II made it his capital in the early 800s.'],[859,'The Qarawiyyin, founded by tradition in 859, grew into one of the oldest universities in the world.']],
marrakesh:[[1070,'Founded around 1070 by the Almoravids. The country was long known abroad by its name: Morocco.']],
tangier:[[-300,'Tingis to Carthage and Rome.'],[1471,'Portuguese from 1471.'],[1661,'English from 1661.'],[1684,'The English left it in ruins in 1684.']],
ceuta:[[-900,'The Pillar of Hercules on the African side.'],[1415,'Taken by Portugal in 1415.']],
rabat:[[1199,'Yaqub al-Mansur began a mosque here in the 1190s that was never finished. Its tower still stands.']],
sijilmasa:[[757,'Gate of the desert, where West African gold was struck into coins.']],
tinmel:[[1124,'The mountain home of the Almohads.']],
granada:[[1238,'Seat of the Nasrids, the last Muslim kingdom of Spain.'],[1492,'It fell in January 1492.']],
seville:[[1198,'Its Giralda was the minaret of the Almohads and is a sister of the Kutubiyya.']],
cordoba:[[929,'Around the year 1000 one of the largest cities in the world.']],
timbuktu:[[1330,'A city of scholars and of manuscripts.']],gao:[[1464,'Capital of the Songhai Empire.']],
tlemcen:[[1236,'Capital of the Zayyanids and rival of Fez for three centuries.']],kairouan:[[670,'Founded about 670 by Uqba ibn Nafi.']],
ajdir:[[1921,'Home of the Khattabi family and capital of the Rif.']],melilla:[[1497,'Spanish since 1497.']],agadir:[[1505,'Portugal built its fort of Santa Cruz here in 1505.'],[1541,'The Saadis took it in 1541.']],
taza:[[-300,'It guards the one easy gap between the Rif and the Middle Atlas. Every invader from the east came this way.']],
tetouan:[[1492,'Rebuilt by exiles from Granada in the late 1400s.'],[1913,'Capital of the Spanish zone.']],chaouen:[[1471,'Founded in 1471 to resist the Portuguese.'],[1920,'Spain entered it only in 1920.']],
toledo:[[1085,'Its fall to Castile in 1085 brought the Almoravids across the strait.']],essaouira:[[1765,'Laid out in the 1760s for Sidi Mohammed ben Abdallah.']],annual:[[1921.6,'Here a Spanish army came apart in July 1921.']],
meknes:[[1672,'Moulay Ismail\'s capital, with some 40 kilometres of walls.']],algiers:[[1520,'Seat of the Ottoman Regency.'],[1830,'The French landed in 1830.']],cirta:[[-300,'Capital of Numidia, on a rock above a gorge.']],
lisbon:[[1415,'From here Portugal\'s fleets sailed for Ceuta in 1415.']],oujda:[[994,'Founded in 994 by Ziri ibn Atiyya.'],[1845,'Isly was fought a few kilometres away.']]};
export const townText=(w,c)=>{const alt=w.M.cities[c]?.alt[w.id];if(c==='toledo'&&alt==='Madrid'||c==='agadir'&&alt==='Taroudant')return'';return(T[c]||[]).filter(t=>w.year>=t[0]).map(t=>t[1]).join(' ')};
const EUR=new Set(['rome','frank','iberia_med','latin','iberia_gun','english',...EU19,'spain20','france20','gaul','iberian']);
export const bName=(w,b,n)=>{const e=w.year<650||EUR.has(w.F(w.me).cul);return e?({learn:'School',souk:'Market'}[b]||n):n};
export const tName=(w,t)=>t.k==='forts'&&(w.year<700||EUR.has(w.F(w.me).cul))?'Frontier forts':t.k==='water'&&w.year<1070?'Irrigation':t.n;
// how much each battle leans so that captains against captains end it as history did more often than not (log2, + helps the first side; up to 1.5 it changes numbers a little, beyond that only skill and spirit, so the text's odds stay true)
export const BAL={cirta:1.25,aedemon:0.25,guadalete:0.42,bagdoura:0.64,buhayra:-0.45,alarcos:0.54,ecija:-0.18,ceuta:0.3,mamora:0.22,laban:-1.08,tondibi:0.82,larache:-1.13,isly:0.47,lobo:4.19,herri:3.22,annual:-1.45,alhucemas:-1.33,aurunci:1.74,sand:1.6,tingis:0.77,tahuda:0.82,nobles:1.19,zallaqa:0.25,marrakesh:0.0,navas:0.75,salado:-0.1,tangier1437:1.1,agadir:1.9,makhazin:-0.8,tangier1664:0.8,chelif:0.1,tetouan:-1.3,bouothman:2,abarran:3.7,uarga:1.5,bougafer:2.2,edchera:3.6};
