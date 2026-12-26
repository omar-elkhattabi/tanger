// The cup itself: turned gold on a dark plinth. Made here, no model file.
import * as T from './three.module.js';
export function makeTrophy(){
  const G = new T.Group(), gold = new T.MeshStandardMaterial({ color:'#f0b93f', metalness:1, roughness:.17, envMapIntensity:1.9 }), satin = new T.MeshStandardMaterial({ color:'#d99c2b', metalness:1, roughness:.42, envMapIntensity:1.5 }), dark = new T.MeshStandardMaterial({ color:'#15171c', roughness:.28, metalness:.1, envMapIntensity:1.1 }), V = (...a) => a.map(([x, y]) => new T.Vector2(x, y));
  const add = (g, m, y = 0) => { const q = new T.Mesh(g, m); q.position.y = y; q.castShadow = q.receiveShadow = true; G.add(q); return q; }, smooth = (P, n) => new T.SplineCurve(P).getPoints(n), Y = 1.04;
  add(new T.CylinderGeometry(.30, .33, 1.0, 64), dark, .50); add(new T.CylinderGeometry(.315, .315, .03, 64), satin, 1.0);
  add(new T.CylinderGeometry(.115, .135, .05, 64), dark, Y - .01); add(new T.CylinderGeometry(.100, .112, .035, 64), dark, Y + .03);
  // foot and stem, then the bowl: outside, lip, inside
  add(new T.LatheGeometry([...smooth(V([.092, 0], [.088, .012], [.058, .028], [.030, .060], [.024, .100]), 26), ...smooth(V([.024, .100], [.040, .112], [.040, .128], [.024, .140]), 14), ...smooth(V([.024, .140], [.030, .158], [.085, .190], [.132, .262], [.144, .350], [.152, .420]), 40), new T.Vector2(.157, .428), new T.Vector2(.152, .434), ...smooth(V([.146, .428], [.136, .340], [.120, .260], [.060, .195], [.001, .180]), 26)], 96), gold, Y + .045);
  for (const y of [.262, .278]) add(new T.TorusGeometry(y === .262 ? .133 : .1365, .0032, 10, 96).rotateX(Math.PI/2), satin, Y + .045 + y);
  // fluting low on the bowl
  for (let i = 0; i < 28; i++) { const a = i/28*Math.PI*2, c = new T.CatmullRomCurve3([[.034, .160], [.084, .188], [.122, .236], [.134, .258]].map(([r, y]) => new T.Vector3(Math.cos(a)*r, y, Math.sin(a)*r))); add(new T.TubeGeometry(c, 12, .0045, 6), satin, Y + .045); }
  for (const s of [-1, 1]) { const c = new T.CatmullRomCurve3([[.140, .395], [.196, .428], [.236, .380], [.222, .292], [.160, .232], [.100, .206]].map(([x, y]) => new T.Vector3(s*x, y, 0))); add(new T.TubeGeometry(c, 60, .0092, 12), gold, Y + .045); add(new T.SphereGeometry(.0135, 20, 14), gold, Y + .045).position.set(s*.140, Y + .440, 0); }
  G.userData.m = [gold, satin]; return G;
}
