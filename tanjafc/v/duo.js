// Two people in one game: what belongs to "the man you steer" is kept once for each side.
// g.cu says whose turn it is; g.ctl, g.inp and the rest then read and write that side's own values.
const K = ['ctl', 'inp', 'press2', 'call', 'pw', 'ret', 'swF', 'swT', 'swK', 'swL', 'swN', 'wantShot', 'wantAim', 'dbl'];
export function duo(g){
  g.human = [true, true]; g.duo = true; g.cu = 0; g.U = [{ ctl:-1 }, { ctl:-1 }];
  for (const k of K) { delete g[k]; Object.defineProperty(g, k, { get(){ return g.U[g.cu][k]; }, set(v){ g.U[g.cu][k] = v; }, enumerable:false, configurable:true }); }
}
export const as = (g, t) => { if (g.duo) g.cu = t; };
export const isC = (g, p) => g.human[p.t] && p.id === (g.duo ? g.U[p.t].ctl : g.ctl);
export const give = (g, t, id) => { if (!g.human[t]) return; if (g.duo) g.U[t].ctl = id; else g.ctl = id; };
