// The map as it stood after each Chronicle battle: who ruled, and roughly what they held.
// f: faction -> 0 (gone) or changes {n,lead,cul,add:'towns taken'}; free: towns with no great power; war/ally replace the campaign's
import {CAMPS} from './campaigns.js';
const IFR='kairouan tunis tripoli cirta bejaia algiers biskra',MAG='marrakesh fes rabat anfa safi agadir tinmel tadla sijilmasa draa taza tangier ceuta melilla ajdir oujda tlemcen oran noun';
const LATE={wat:0,saa:{add:'fes rabat taza oujda ajdir agadir safi anfa essaouira'}};
export const START={
cirta:{y:-106,s:['mau','rom']},
tingis:{y:-81,s:['mau','rom'],f:{mau:{n:'Tingis and Sertorius',lead:'Quintus Sertorius'},rom:{lead:'Lucius Cornelius Sulla'},num:{lead:'Hiempsal II'}},war:['mau rom','lus rom'],ally:['mau lus']},
aedemon:{y:42,s:['mau','rom'],f:{mau:{n:'Mauretania in revolt',lead:'Aedemon'},num:0,lus:0,ceb:0,gal:0,rom:{lead:'Emperor Claudius',add:'cirta biskra bejaia lisbon badajoz porto silves toledo burgos leon zaragoza pamplona valencia santiago bordeaux poitiers paris lyon tripoli benghazi tangier'}},war:['mau rom'],ally:[]},
tahuda:{y:683,s:['ber','ifr'],f:{ber:{n:'Awraba and allies',lead:'Kusaila',add:'tlemcen biskra cirta algiers anfa safi'},bar:0,ifr:{lead:'Zuhayr ibn Qays'},and:{n:'Visigothic kingdom',cul:'frank',lead:'King Erwig'},ast:0,fra:{lead:'The mayors of the palace'},lom:{lead:'Perctarit'},byz:{add:'tunis'}},free:'santiago leon burgos sijilmasa bejaia',war:['ber ifr','ifr byz'],ally:['ber byz']},
guadalete:{y:711,s:['ber','and'],f:{ber:{n:'Army of Tariq',lead:'Tariq ibn Ziyad'},bar:0,ifr:{lead:'Musa ibn Nusayr',add:'anfa safi'},and:{n:'Visigothic kingdom',cul:'frank',lead:'King Roderic',add:'santiago leon burgos pamplona'},ast:0,fra:{lead:'The mayors of the palace'},lom:{lead:'Aripert II'}},war:['ber and','ifr and'],ally:['ber ifr']},
nobles:{y:740,s:['ber','ifr']},bagdoura:{y:741,s:['ber','ifr']},
zallaqa:{y:1086,s:['alm','cas']},buhayra:{y:1130,s:['alh','alm']},
marrakesh:{y:1147,s:['alh','alm'],f:{alh:{lead:'Abd al-Mumin',add:MAG+' seville cadiz'},alm:{lead:'Ishaq ibn Ali',only:'granada noun palma'},por:{add:'lisbon'}},free:'cordoba murcia valencia badajoz almeria'},
alarcos:{y:1195,s:['alh','cas'],f:{alh:{lead:'Yaqub al-Mansur',add:MAG+' '+IFR+' seville cadiz cordoba granada murcia valencia badajoz almeria silves'},alm:0,ham:0,zir:0,cas:{n:'Castile',lead:'Alfonso VIII'},por:{lead:'Sancho I',add:'lisbon'},ara:{lead:'Alfonso II'},nor:{lead:'Henry VI'}},war:['alh cas','alh por'],ally:[]},
navas:{y:1212,s:['alh','cas'],f:{alh:{lead:'Muhammad al-Nasir',add:MAG+' '+IFR+' seville cadiz cordoba granada murcia valencia badajoz almeria silves palma'},alm:0,ham:0,zir:0,cas:{n:'Castile',lead:'Alfonso VIII'},por:{lead:'Afonso II',add:'lisbon'},ara:{lead:'Peter II'},nor:{lead:'Frederick II'}},war:['alh cas','alh ara'],ally:['cas ara']},
ecija:{y:1275,s:['mar','cas']},
salado:{y:1340,s:['mar','cas'],f:{mar:{lead:'Abu al-Hasan',add:'tlemcen oran algiers sijilmasa cadiz'},zay:0,haf:{lead:'Abu Bakr II'},gra:{lead:'Yusuf I'},cas:{lead:'Alfonso XI'},por:{lead:'Afonso IV'},ara:{lead:'Peter IV'},nav:{lead:'Joan II'},ang:{n:'Naples',lead:'Robert of Anjou'}},free:'palermo syracuse',war:['mar cas','gra cas','mar por'],ally:['mar gra','cas por']},
ceuta:{y:1415,s:['mar','por'],f:{mar:{lead:'Abu Said Uthman III',add:'sijilmasa ceuta'},zay:{lead:'The sultan of Tlemcen'},haf:{lead:'Abu Faris'},gra:{lead:'Yusuf III'},cas:{lead:'John II'},por:{lead:'John I'},ara:{lead:'Ferdinand I',add:'palermo syracuse cagliari'},nav:{lead:'Charles III'},ang:{n:'Naples',lead:'Joan II'}},war:['mar por'],ally:[]},
tangier1437:{y:1437,s:['mar','por'],f:{mar:{lead:'Abd al-Haqq II',add:'sijilmasa'},zay:{lead:'The sultan of Tlemcen'},haf:{lead:'Uthman'},gra:{lead:'Muhammad IX'},cas:{lead:'John II'},por:{lead:'Edward I',add:'ceuta'},ara:{lead:'Alfonso V',add:'palermo syracuse cagliari'},nav:{lead:'Blanche I'},ang:{n:'Naples',lead:'René of Anjou'}},war:['mar por'],ally:[]},
mamora:{y:1515,s:['wat','por'],f:{wat:{lead:'Muhammad al-Burtuqali',add:'tadla'},saa:{lead:'Muhammad al-Qaim',only:'draa noun'},por:{lead:'Manuel I'},spa:{lead:'Ferdinand II',add:'bejaia'},ott:0,son:{lead:'Askia Muhammad'}},free:'tunis marrakesh tinmel sijilmasa milan',war:['wat por','saa por'],ally:[]},
agadir:{y:1541,s:['saa','por']},
laban:{y:1558,s:['saa','ott'],f:{...LATE,saa:{...LATE.saa,lead:'Abdallah al-Ghalib'},por:{lead:'Sebastian I'},spa:{lead:'Philip II'},ott:{lead:'Hasan Pasha'},fra:{lead:'Henry II'},son:{lead:'Askia Dawud'}},free:'tunis',war:['saa ott','ott spa','fra spa'],ally:[]},
makhazin:{y:1578,s:['saa','por'],f:{...LATE,saa:{...LATE.saa,lead:'Ahmad al-Mansur'},por:{lead:'The house of Aviz'},spa:{lead:'Philip II'},ott:{lead:'The beylerbey',add:'tunis kairouan'},fra:{lead:'Henry III'},son:{lead:'Askia Dawud'}},war:['saa por'],ally:[]},
tondibi:{y:1591,s:['saa','son'],f:{...LATE,saa:{...LATE.saa,lead:'Ahmad al-Mansur'},por:0,spa:{n:'Spain and Portugal',lead:'Philip II',add:'lisbon porto silves tangier ceuta'},ott:{lead:'The pasha',add:'tunis kairouan'},fra:{lead:'Henry IV'},son:{lead:'Askia Ishaq II'}},war:['saa son','fra spa'],ally:[]},
tangier1664:{y:1664,s:['ala','eng'],f:{ala:{n:'Fighters of the Gharb',lead:'Al-Khadir Ghaylan',only:'rabat ajdir'},reb:{n:'Alaouites of Tafilalt',lead:'Moulay Rashid',only:'sijilmasa taza oujda'},spa:{lead:'Philip IV'},por:{lead:'Afonso VI'}},war:['ala eng','spa por'],ally:[]},
larache:{y:1689,s:['ala','spa'],f:{ala:{add:'marrakesh agadir tinmel safi draa tangier ajdir'},reb:0,eng:0,spa:{lead:'Charles II'},por:{lead:'Peter II'}},war:['ala spa','fra spa'],ally:[]},
chelif:{y:1701,s:['ala','ott'],f:{ala:{add:'marrakesh agadir tinmel safi draa tangier ajdir'},reb:0,eng:0,spa:{lead:'Philip V'},por:{lead:'Peter II'}},war:['ala ott','ala spa'],ally:['fra spa']},
isly:{y:1844,s:['mak','fra']},
tetouan:{y:1860,s:['mak','spa'],f:{mak:{lead:'Mohammed IV'},abd:0,fra:{lead:'Napoleon III',add:'tlemcen biskra ouargla'},spa:{lead:"Leopoldo O'Donnell"},por:{lead:'Pedro V'},tun:{lead:'Muhammad III al-Sadiq'},nap:{lead:'Francis II'}},war:['mak spa'],ally:[]},
lobo:{y:1909,s:['rif','spa'],f:{rif:{n:'Riffian tribes',lead:'Mohammed Amezian',add:'drius arruit aknoul'},spa:{lead:'José Marina',only:'melilla ceuta'},fra:{only:'oujda berkane'}},war:['rif spa'],ally:['fra spa']},
bouothman:{y:1912,s:['hib','fra']},
herri:{y:1914,s:['amz','fra'],f:{hib:{only:'agadir noun saguia'},fra:{add:'marrakesh essaouira taza'}}},
abarran:{y:1921,s:['rif','spa']},annual:{y:1921,s:['rif','spa'],f:{spa:{lead:'Manuel Fernández Silvestre'}}},
uarga:{y:1925,s:['rif','fra'],f:{jba:0,rif:{add:'drius chaouen ghomara'},spa:{lead:'Miguel Primo de Rivera'}},war:['rif spa','rif fra'],ally:['fra spa']},
alhucemas:{y:1925,s:['rif','spa'],f:{jba:0,rif:{add:'chaouen ghomara'},spa:{lead:'Miguel Primo de Rivera'}},war:['rif spa','rif fra'],ally:['fra spa']},
bougafer:{y:1933,s:['amz','fra'],f:{amz:{n:'Aït Atta',lead:'Assou Oubasslam',only:'draa'},hib:0,fra:{lead:'General Huré',add:'marrakesh essaouira agadir tinmel tadla taza sijilmasa tuat'},spa:{lead:'The High Commissioner',add:'ajdir saguia'}},war:['amz fra'],ally:['fra spa']}};
const memo={};
export function camp(id,st){const C=CAMPS[id],S=START[st];if(!S||!S.f&&!S.war&&!S.free)return C;if(memo[st])return memo[st];const f={},own={};for(const k in C.f)if(S.f?.[k]!==0){f[k]={...C.f[k],...(S.f?.[k]||{})};delete f[k].boost;if(C.f[k].boost&&!S.f?.[k]?.add)f[k].boost=1;for(const c of(f[k].only?f[k].only.split(' '):C.f[k].cities))own[c]=own[c]||k}
 for(const k in f)for(const c of(f[k].add||'').split(' '))if(c)own[c]=k;for(const c of(S.free||'').split(' '))delete own[c];for(const k in f)f[k].cities=Object.keys(own).filter(c=>own[c]===k).sort((a,b)=>(C.f[k].cities.includes(b)?1:0)-(C.f[k].cities.includes(a)?1:0));
 for(const k in f)if(!f[k].cities.length)delete f[k];const ok=p=>p.split(' ').every(k=>f[k]);return memo[st]={...C,n:`The world of ${S.y}`,d:'The map as it stood after the battle.',year:S.y,f,war:(S.war||C.war).filter(ok),ally:(S.ally||C.ally).filter(ok)}}
