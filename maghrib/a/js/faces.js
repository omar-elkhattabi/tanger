// Faces that really survive: coins, busts, mosaics, miniatures, paintings and engravings. No photographs of people.
import {esc,dialog} from './ui.js';
// key: [what it is, the file on Wikimedia Commons, coin?]
const P={
juba:['Marble head, about the time he lived. Ny Carlsberg Glyptotek, Copenhagen','Juba_II_of_Mauretania_Ny_Carlsberg_Glyptotek_IN1591.jpg'],
ptolemy:['Marble head, 1st century. Louvre, Paris','Ptolemy_of_Mauretania_Louvre_Ma1887.jpg'],
caligula:['Marble bust, 1st century. Ny Carlsberg Glyptotek, Copenhagen','Caligula.Carlsberg_Glyptotek.(cropped).jpg'],
ismail:['Engraving by Gaspar Bouttats, 17th century. The engraver probably never saw him','Mulley_Ismael,_PA01728.jpg'],
rashid:['French engraving, 17th century. Drawn in Paris, not from life','Cherif_Muley-Arxid.png'],
mansur:['Engraving in André Thevet\'s book of famous men, Paris 1584','Ahmad_al-Mansur_by_André_Thevet.png'],
sebast:['Painted by Cristóvão de Morais, about 1571 to 1574','Sebastião_de_Portugal,_c._1571-1574_-_Cristóvão_de_Morais_(Google_Art_Project).jpg'],
isab:['Panel painting, about 1490','IsabellaofCastile03.jpg'],
ferd:['Attributed to Michel Sittow, about 1500','Michel_Sittow_004.jpg'],
alf6:['Miniature in the Tumbo A, cathedral of Santiago, 12th century','AlfonsoVIdecastilla.png'],
yusuf:['His gold dinar. No portrait of him was ever made','Yusuf_Ben_Tasfin_dinar_22562.jpg',1],
bocchus:['Bronze coin struck under a king named Bocchus','Coin_of_Bocchus_I.png',1],
henry:['From the panels of Saint Vincent, 15th century. Most think this is he','Henry_the_Navigator1.jpg'],
phil2:['Painted by Sofonisba Anguissola, 16th century','Portrait_of_Philip_II_of_Spain_by_Sofonisba_Anguissola_-_002b.jpg'],
eliz:['The Darnley portrait, about 1575','Darnley_stage_3.jpg'],
rushd:['Fresco by Andrea di Bonaiuto, Florence, 14th century. Painted long after his death','Andrea_di_bonaiuto,_apoteosi_di_san_tommaso_d\'aquino,_11_averroè.jpg'],
alf11:['Miniature in the coronation book of the kings of Castile, 14th century','Libro_de_la_Coronación_de_los_Reyes_de_Castilla--2_(cropped).jpg'],
bug:['Painted in the 19th century','Bugeaud,_Thomas_-_2.jpg'],
odon:['Painted by Raimundo de Madrazo, 19th century','Madrazo,_Raimundo_de_(Leopoldo_O\'Donnell).jpg'],
john1:['Panel painting, 15th century. National Museum of Ancient Art, Lisbon','Anoniem_-_Koning_Johan_I_van_Portugal_(1450-1500)_-_Lissabon_Museu_Nacional_de_Arte_Antiga_19-10-2010_16-12-61.jpg'],
juga:['Roman silver coin of 56 BC: Bocchus kneels before Sulla, and behind them Jugurtha kneels with his hands tied','Faustus_Cornelius_Sulla,_AR_denarius,_56_BC,_RRC_426-1.jpg',1],
syphax:['His own bronze coin, 3rd century BC','Coin_of_Syphax.png',1],
abdr:['Painted by Eugène Delacroix in 1845. He had met the sultan at Meknes in 1832','The_Sultan_of_Morocco_and_his_Entourage.jpg'],
annuri:['Painted in London in 1600, during his embassy','MoorishAmbassador_to_Elizabeth_I.jpg'],
charles:['By John Michael Wright or his studio, 17th century','King_Charles_II_by_John_Michael_Wright_or_studio.jpg'],
sulei:['Venetian painting, about 1530','EmperorSuleiman.jpg'],
nasr:['Miniature in the Cantigas de Santa Maria, 13th century. The rider with the red shield is thought to be he','Muhammad_I_Granada_cropped_CSM_185_(187)_2.jpg'],
john3:['Attributed to Cristóvão Lopes, 16th century','D._João_III_-_Cristóvão_Lopes_(attrib).png'],
justin:['Mosaic in San Vitale, Ravenna, about 547','Mosaic_of_Justinianus_I_-_Basilica_San_Vitale_(Ravenna).jpg'],
innoc:['Fresco in the monastery of Subiaco, 13th century','Pope_Innocent_III_(Monastery_of_Subiaco).jpg'],
pombal:['Portuguese painting, 18th century','Retrato_do_Marquês_de_Pombal_-_escola_portuguesa,_séc._XVIII.png'],
sulla:['Roman silver coin of 54 BC, struck by his grandson','Q._Pompeius_Rufus,_denarius,_54_BC,_RRC_434-1_(Sulla_only).jpg',1]};
const N={'Juba II':'juba','Ptolemy':'ptolemy','Caligula':'caligula','Moulay Ismail':'ismail','Moulay Rashid':'rashid','Ahmad al-Mansur':'mansur','Sebastian I':'sebast','Sebastian':'sebast','Isabella and Ferdinand':'isab','Ferdinand and Isabella':'isab','Isabella':'isab','Ferdinand of Aragon':'ferd','Ferdinand II':0,'Alfonso VI':'alf6','Yusuf ibn Tashfin':'yusuf','Bocchus I':'bocchus','Bocchus':'bocchus','Henry the Navigator':'henry','Philip II':'phil2','Elizabeth I':'eliz','Ibn Rushd':'rushd','Alfonso XI':'alf11','Thomas Bugeaud':'bug','Bugeaud':'bug',"Leopoldo O'Donnell":'odon',"O'Donnell":'odon','John I':'john1','John I of Portugal':'john1','Jugurtha':'juga','Syphax':'syphax','Moulay Abd al-Rahman':'abdr','Abd al-Wahid al-Annuri':'annuri','Charles II':'charles','Suleiman':'sulei','Muhammad ibn al-Ahmar':'nasr','John III':'john3','Justinian':'justin','Innocent III':'innoc','The marquis of Pombal':'pombal','Lucius Cornelius Sulla':'sulla','Sulla':'sulla'};
// Philip II of France and Philip II of Spain share a name: the year decides
export const face=(n,y)=>{const k=N[n];if(!k)return null;if(k==='phil2'&&y!==undefined&&y<1500)return null;if(k==='charles'&&y!==undefined&&(y<1600||y>1700))return null;if((k==='john1'&&y>1450)||(k==='alf6'&&y>1200))return null;return k};
export const src=k=>`assets/faces/${k}.webp`;
export const pic=(n,y,cls='')=>{const k=face(n,y);return k?`<button class="fc ${P[k][2]?'coin':''} ${cls}" data-face="${k}" data-fn="${esc(n)}" aria-label="See ${esc(n)}"><img src="${src(k)}" alt="" loading=lazy></button>`:''};
addEventListener('click',e=>{const b=e.target.closest?.('[data-face]');if(!b)return;e.stopPropagation();e.preventDefault();const k=b.dataset.face,p=P[k];dialog(`<h2>${esc(b.dataset.fn)}</h2><div class="fbig ${p[2]?'coin':''}"><img src="${src(k)}" alt=""></div><p>${esc(p[0])}.</p><details class=src><summary>Source</summary><p>Wikimedia Commons: ${esc(p[1].replace(/_/g,' '))}</p></details>`,[{t:'Close',main:1}])},true);
