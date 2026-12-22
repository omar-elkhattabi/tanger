// Lighting, sky and materials shared by everything in the scene. ENU metres, origin in the medina.
const COMMON = `
float h11(float p){ p = fract(p*.1031); p *= p+33.33; p *= p+p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec3 lin(vec3 c){ return pow(max(c, vec3(0.)), vec3(2.2)); }
float p5(float x){ x = clamp(x, 0., 1.); float y = x*x; return y*y*x; }
vec3 tone(vec3 x){ x *= u_expo*1.02; float lx = dot(x, vec3(.2126, .7152, .0722)); x = max(mix(vec3(lx), x, 1.06), 0.); return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
vec3 skyBase(vec3 d){
  float y = max(d.z, 0.), c = max(dot(d, u_sun), 0.), low = 1.-smoothstep(-.02, .35, u_sun.z);
  vec3 s = mix(u_hor, u_zen, 1.-exp(-y*5.2));
  float side = pow(max(dot(normalize(d.xy+1e-5), normalize(u_sun.xy+1e-5))*.5+.5, 0.), 3.);
  s += u_glow*(side*exp(-y*6.)*low*.9 + pow(c, 8.)*.22 + pow(c, 64.)*.55);
  return s; }
vec3 haze(vec3 c, vec3 dir, float dist, float h){
  float k = 1.-exp(-dist*u_haze*exp(-max(h, 0.)*.0009)); vec3 d = normalize(vec3(dir.xy, max(dir.z, .0)+.015)); return mix(c, skyBase(d), clamp(k, 0., .97)); }
vec3 shade(vec3 alb, vec3 n, float ao, float selfSh){
  float ndl = dot(n, u_sun), lit = clamp(ndl, 0., 1.)*selfSh; vec3 amb = mix(u_gnd, u_amb, n.z*.5+.5)*ao;
  amb += u_amb*.12*max(dot(n, vec3(-u_sun.xy, .2)), 0.)*ao;
  vec3 full = alb*(amb + u_sunc*lit);
  float strg = clamp(ndl*10., 0., 1.); if (u_shad > .5) full = mix(alb*amb/u_dark, full, strg);      // the shadow pass darkens faces turned from the sun once more
  return full; }
`;
const SEA = `
vec3 water(vec3 P, vec3 V, float dist, float shore, vec3 photo){
  float t = u_time; vec2 p = P.xy;
  float f1 = 1.-smoothstep(300., 2600., dist), f2 = 1.-smoothstep(1500., 9000., dist);
  vec3 a = texture(u_seaN, p/37.+vec2(t*.011, t*.017)).xyz-.5, b = texture(u_seaN, p.yx/61.-vec2(t*.013, -t*.008)).xyz-.5, c = texture(u_seaN, p/290.+vec2(-t*.004, t*.003)).xyz-.5, e = texture(u_seaN, p/11.+vec2(t*.03, -t*.024)).xyz-.5;
  vec2 g = (a.xy+b.xy)*.55*f1 + e.xy*.35*f1*f1 + c.xy*.55*f2 + (texture(u_seaN, p/1700.+t*.0006).xy-.5)*.10;
  float amp = mix(.32, .95, smoothstep(.62, 1., shore)); vec3 n = normalize(vec3(g*amp, 1.));
  float cosv = max(dot(n, V), .02), F = .02+.98*p5(1.-cosv); F = mix(F, min(F, .55), .6);
  vec3 r = reflect(-V, n); r.z = abs(r.z)+.02; r = normalize(r); vec3 refl = skyBase(r);
  vec3 deep = vec3(.006, .040, .072), mid = vec3(.012, .115, .150), shal = vec3(.10, .34, .33);
  float s = shore + (vn(p*.012)-.5)*.10; vec3 body = mix(shal, mid, smoothstep(.50, .74, s)); body = mix(body, deep, smoothstep(.70, 1.0, s)); body = mix(body, lin(photo)*.75, .22*(1.-smoothstep(.6, .95, s)));
  float up = max(u_sun.z, 0.); vec3 col = body*(u_amb*1.25 + u_sunc*(.25+.75*up)*.75);
  col = mix(col, refl, F);
  vec3 H = normalize(V+u_sun); float ro = mix(.055, .20, smoothstep(200., 7000., dist)), nh = max(dot(n, H), 0.), a2 = ro*ro*ro*ro+1e-5, dd = nh*nh*(a2-1.)+1.; float D = a2/(3.1416*dd*dd);
  float fh = .02+.98*p5(1.-dot(V, H)); col += u_sunc*min(D*fh*.25/max(cosv, .12), 14.)*smoothstep(-.02, .05, u_sun.z)*.55;
  // swash along the beach
  float w = (shore-.5)*120.; float ph = w*.16 + t*.45 + vn(p*.03)*4.; float foam = smoothstep(.72, .98, sin(ph)*.5+.5)*(1.-smoothstep(3., 30., w)) + (1.-smoothstep(0., 3.5, w+vn(p*.2+t*.1)*2.));
  foam *= smoothstep(.30, .75, vn(p*.55+t*.12)*.6+vn(p*1.7-t*.2)*.4); foam *= 1.-smoothstep(1200., 5000., dist); foam *= smoothstep(0., 250., length(max(abs(p-vec2(700., -250.))-vec2(900., 900.), 0.))); 
  col = mix(col, vec3(.86)*(u_amb+u_sunc*max(u_sun.z, 0.)), clamp(foam, 0., 1.)*.75);
  return col; }
`;
const HEAD = `
  vec3 P = (u_e2n*vec4(fsInput.attributes.positionEC, 1.)).xyz; vec3 cam = u_cam; vec3 rd = P-cam; float dist = length(rd); rd /= dist; vec3 V = -rd;
  vec4 cty = texture(u_city, vec2((P.x+600.+4096.)/8192., (P.y+600.+4096.)/8192.));
`;
const LAMP = `vec3(1.0, .55, .22)`;

// the ground: Google's photograph, relit; the sea is replaced by a moving one
export const GROUND = COMMON + SEA + `
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){` + HEAD + `
  vec3 ph = pow(max(material.diffuse, 0.), vec3(1./2.2)); float l = dot(ph, vec3(.3, .59, .11));
  vec2 q = vec2(P.x+600.+4096., P.y+600.+4096.)/8192.; vec2 o2 = abs(q-.5); float inside = step(max(o2.x, o2.y), .497);
  float curve = dot(P.xy, P.xy)/12742000.; float alt = P.z + curve - u_seaH;
  float shore = cty.r; float blue = smoothstep(.0, .05, max(ph.b-ph.r*1.02, (ph.g-ph.r)*.8));
  float out_ = step(alt, 6.)*blue; float sea = mix(out_, step(.5, shore)*step(alt, 9.), inside);
  if (inside < .5) shore = .5+.5*out_;
  vec3 c;
  if (sea > .5) c = water(P, V, dist, shore, ph);
  else {
    ph = clamp((ph-.5)*1.10+.5, 0., 1.); ph = mix(vec3(dot(ph, vec3(.3,.59,.11))), ph, 1.12); vec3 alb = lin(ph)*.95;
    float near = 1.-smoothstep(60., 420., dist); alb *= 1.+((vn(P.xy*2.7)-.5)*.22+(vn(P.xy*11.)-.5)*.20)*near;      // grain, so streets hold up close
    float wet = smoothstep(.44, .5, shore)*inside*step(alt, 5.); alb *= mix(1., .62, wet*wet);
    float s = max(u_sun.z, 0.); c = alb*(u_amb*.95 + u_sunc*mix(s, 1., .25)*step(.0, u_sun.z+.02)*smoothstep(-.02, .12, u_sun.z));
    c += alb*` + LAMP + `*cty.g*cty.g*u_night*2.7*inside;
  }
  c = haze(c, rd, dist, P.z-u_seaH);
  material.diffuse = tone(c); material.alpha = 1.;
}`;

// the roofs: each one's own satellite photo, relit
export const ROOF = COMMON + `
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){` + HEAD + `
  vec3 ph = pow(max(material.diffuse, 0.), vec3(1./2.2)); ph = clamp((ph-.5)*1.08+.55, 0., 1.); ph = mix(vec3(dot(ph, vec3(.3,.59,.11))), ph, .72);
  float near = 1.-smoothstep(80., 500., dist); vec3 alb = lin(ph)*(1.+((vn(P.xy*3.1)-.5)*.25+(vn(P.xy*13.)-.5)*.18)*near);
  vec3 c = shade(alb, vec3(0., 0., 1.), 1., 1.); c += alb*` + LAMP + `*cty.g*u_night*.030;
  material.diffuse = tone(haze(c, rd, dist, P.z-u_seaH)); material.alpha = 1.;
}`;

// parapets, tanks, balconies and the modelled landmarks
export const DETAIL = COMMON + `
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){` + HEAD + `
  vec3 n = normalize(mat3(u_e2n)*fsInput.attributes.normalEC); if (dot(n, V) < 0.) n = -n;
  vec3 alb = fsInput.attributes.color_0.rgb; alb = pow(max(alb, 0.), vec3(1.25))*.80; float near = 1.-smoothstep(60., 400., dist);
  alb *= 1.-.16*vn(vec2(dot(P.xy, vec2(.8, .6))*1.1, P.z*.35)) + ((vn(vec2(P.x+P.y, P.z)*4.)-.5)*.14)*near;
  vec3 c = shade(alb, n, .92, 1.); c += alb*` + LAMP + `*cty.g*u_night*.45;
  material.diffuse = tone(haze(c, rd, dist, P.z-u_seaH)); material.alpha = 1.;
}`;

export const TREE = COMMON + `
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){` + HEAD + `
  vec2 uv = fsInput.attributes.texCoord_0; float hgt = 1.-fract(uv.y*4.); uv.x += sin(u_time*1.3+P.x*.35+P.y*.27)*.0016*hgt;
  vec4 t = texture(u_trees, vec2(uv.x, 1.-uv.y)); vec3 g = normalize(cross(dFdx(fsInput.attributes.positionEC), dFdy(fsInput.attributes.positionEC))); float face = abs(dot(g, normalize(-fsInput.attributes.positionEC)));
  float a = t.a*smoothstep(.10, .34, face); if (a < mix(.42, .22, smoothstep(200., 1500., dist))) discard;
  vec3 n = normalize(mat3(u_e2n)*fsInput.attributes.normalEC); n = normalize(n+vec3(0., 0., .35));
  float v = vn(P.xy*.05); vec3 alb = lin(t.rgb)*mix(vec3(1.02, 1.06, .82), vec3(.86, .96, .92), v)*1.25;
  float wrap = clamp(dot(n, u_sun)*.62+.38, 0., 1.), thru = pow(max(dot(-V, u_sun), 0.), 4.)*.55;
  vec3 c = alb*(mix(u_gnd, u_amb, n.z*.4+.6)*mix(.65, 1.05, hgt) + u_sunc*(wrap*.95+thru)); c += alb*` + LAMP + `*cty.g*u_night*.9;
  material.diffuse = tone(haze(c, rd, dist, P.z-u_seaH)); material.alpha = 1.;
}`;

// facades: storeys and bays laid out per building, with modelled parts and real depth
export const WALL = steps => COMMON + `
vec4 g4; vec2 cellO;
vec2 atl(vec2 q){ vec2 a = (cellO + clamp(q, .006, .994))/4.; return vec2(a.x, 1.-a.y); }
float hgt(vec2 q){ return textureGrad(u_relief, atl(q), g4.xy, g4.zw).b*1.3-.3; }
float pick(vec4 a, float r){ return r < .25 ? a.x : r < .5 ? a.y : r < .75 ? a.z : a.w; }
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){` + HEAD + `
  vec3 n = normalize(mat3(u_e2n)*fsInput.attributes.normalEC); n = normalize(vec3(n.xy, 0.));
  vec2 uv = fsInput.attributes.texCoord_0, LH = fsInput.attributes.texCoord_1, sc = fsInput.attributes.texCoord_2;
  float seed = sc.x, code = floor(sc.y*16.), style = mod(code, 4.), blank = step(.5, mod(floor(code/4.), 2.)), shop = step(8., code);
  float len = max(LH.x, .1), H = max(LH.y, 2.6), top = .45;
  float nf = max(1., floor((H-top)/3.05+.25)), fh = (H-top)/nf, nb = max(1., floor(len/3.5+.35)), bw = len/nb;
  vec3 T = vec3(-n.y, n.x, 0.);                                       // to the right, seen from the street
  float su = sign(dot(vec3(dFdx(uv.x), dFdy(uv.x), 0.), vec3(dFdx(dot(P, T)), dFdy(dot(P, T)), 0.))+1e-9);
  float U0 = su > 0. ? uv.x : len-uv.x, vt = uv.y;
  float row = floor((vt-top)/fh), col = clamp(floor(U0/bw), 0., nb-1.); float fx = U0-(col+.5)*bw, fyb = (row+1.)*fh+top-vt;  // metres from bay centre, metres above the floor
  float r1 = h11(seed*917.3+col*3.1+row*7.7), r2 = h11(seed*311.7+1.), r3 = h11(seed*77.1+col*1.7+5.), r4 = h11(seed*531.+col*2.3+row*.61+9.);
  bool grd = row >= nf-1.; float m = 0.;
  if (style < .5) { m = grd ? (shop > .5 ? pick(vec4(9., 8., 10., 9.), r3) : pick(vec4(10., 0., 13., 11.), r3)) : (r1 < .34 ? 0. : pick(vec4(3., 2., 13., r2 < .5 ? 5. : 1.), r4)); }
  else if (style < 1.5) { m = grd ? (shop > .5 ? pick(vec4(12., 8., 9., 11.), r3) : pick(vec4(11., 3., 15., 2.), r3)) : (r1 < .07 ? 0. : (r2 < .4 ? (r4 < .55 ? 4. : 1.) : r2 < .7 ? (mod(col, 2.) < .5 ? 4. : 2.) : 2.)); }
  else { m = grd ? (shop > .5 ? pick(vec4(8., 9., 12., 15.), r3) : pick(vec4(15., 11., 6., 0.), r3)) : (r1 < .10 ? 0. : (r2 < .35 ? (mod(col, 2.) < .5 ? 7. : 6.) : r2 < .6 ? (r4 < .25 ? 14. : 6.) : r2 < .8 ? (r4 < .3 ? 14. : 1.) : (r4 < .5 ? 3. : 6.))); }
  if (blank > .5 || row < 0.) m = r1 < .06 && row >= 0. ? 13. : 0.; if (bw < 2.5 && m != 0.) m = grd ? 0. : 13.; if (bw < 1.5) m = 0.;
  if (m == 7. && bw < 3.0) m = 6.;
  cellO = vec2(mod(m, 4.), floor(m/4.));
  vec2 q = vec2(fx/3.2+.5, 1.-fyb/3.2); vec2 mu = vec2(uv.x, uv.y)/3.2/4.; g4 = vec4(dFdx(mu), dFdy(mu))*vec4(su, 1., su, 1.);
  float inC = step(abs(q.x-.5), .5)*step(0., q.y)*step(q.y, 1.); if (inC < .5) { cellO = vec2(0.); q = fract(q); m = 0.; }
  float px = length(vec2(length(dFdx(uv)), length(dFdy(uv)))); float near = (1.-smoothstep(.05, .16, px))*smoothstep(.12, .38, dot(V, n)), sh = 1., hh = 0.;
  if (near > .01 && m > .5) {
    float vnn = max(dot(V, n), .30); vec2 dv = vec2(dot(V, T), -V.z)/vnn/3.2;           // uv shift per metre toward the eye
    float z = .95, dz = 1.25/float(${steps}); vec2 qq = q + dv*z*near; float hp = 0.;
    for (int i = 0; i < ${steps}; i++) { hh = hgt(qq); if (hh*near >= z*near-.001) break; hp = z-hh; z -= dz; qq = q+dv*z*near; }
    float d1 = hh-z; z += dz*clamp(d1/max(d1+hp, .001), 0., 1.); q = q+dv*z*near; hh = hgt(q);
    float ndl = dot(n, u_sun); if (ndl > .02) { vec2 ds = vec2(dot(u_sun, T), -u_sun.z)/max(ndl, .16)/3.2; for (int i = 1; i <= ${steps > 10 ? 7 : 4}; i++) { float st = float(i)/${steps > 10 ? '7.' : '4.'}*.85; sh = min(sh, 1.-smoothstep(.03, .12, hgt(q+ds*st)-(hh+st))); } sh = mix(1., sh, near); }
  }
  vec2 at = atl(q); vec3 tx = lin(textureGrad(u_fac, at, g4.xy, g4.zw).rgb), mk = textureGrad(u_mask, at, g4.xy, g4.zw).rgb, rl = textureGrad(u_relief, at, g4.xy, g4.zw).rgb;
  vec2 nx = (rl.rg-.5)*2.; vec3 N = normalize(T*nx.x+vec3(0., 0., 1.)*nx.y+n*sqrt(max(1.-dot(nx, nx), .05)));
  // paint and weather
  vec3 wc = fsInput.attributes.color_0.rgb; float hg = max(H-vt, 0.);
  float streak = vn(vec2(uv.x*1.9+seed*91., vt*.10))*vn(vec2(uv.x*.6+seed*13., vt*.4)); float patchy = vn(vec2(uv.x*.32+seed*37., vt*.28))*.6+vn(vec2(uv.x*1.3, vt*1.1))*.4;
  float dirt = .30*streak*exp(-vt*.16) + .20*patchy + .30*exp(-hg*1.1)*vn(vec2(uv.x*2.3, vt*3.)); wc *= mix(vec3(1.), vec3(.50, .45, .38), clamp(dirt*(.5+r2), 0., .75));
  if (h11(seed*41.) < .10 && blank > .5) wc = mix(wc, vec3(.34, .19, .13), .55);                                                          // bare brick on the odd party wall
  vec3 pc = style < .5 ? (r2 < .35 ? vec3(.05, .16, .34) : r2 < .7 ? vec3(.04, .17, .13) : vec3(.20, .10, .05)) : (r2 < .45 ? vec3(.035, .16, .10) : r2 < .65 ? vec3(.55, .54, .50) : r2 < .82 ? vec3(.22, .11, .055) : vec3(.08, .20, .30));
  vec3 alb = tx; alb = mix(alb, wc*clamp(tx/.262, .25, 1.6), mk.r); alb = mix(alb, pc*tx/.62, mk.b); if (shop > .5 && grd && m == 8.) alb *= mix(vec3(1.), r3 < .5 ? vec3(.55, .75, 1.0) : vec3(.9, .75, .55), .6);
  float ao = mix(.52, 1., smoothstep(0., 8., hg)); vec3 c = shade(alb, N, ao, sh);
  // glass: sky by day, rooms by night
  float gl = mk.g; vec3 rf = reflect(rd, normalize(n+vec3(h11(seed+col)-.5, h11(seed+row)-.5, 0.)*.03)); float F = .06+.94*p5(1.-dot(V, n)); c = mix(c, c*.7+skyBase(normalize(vec3(rf.xy, abs(rf.z)+.03)))*min(F*1.6+.10, .8), gl*step(.5, gl+.3));
  c += u_sunc*pow(max(dot(rf, u_sun), 0.), 420.)*9.*gl*smoothstep(0., .1, u_sun.z);
  float on = step(h21(vec2(seed*733.+col*1.37, row*2.11+seed*19.)), grd && shop > .5 ? .75 : u_lit); float w2 = h21(vec2(col+seed*55., row*3.7)); vec3 lampc = mix(vec3(1., .56, .22), w2 > .82 ? vec3(.72, .86, 1.) : vec3(1., .74, .42), w2);
  c += lampc*on*u_night*gl*(.55+1.9*w2)*(.35+tx*1.6)*1.9; if ((m == 9.) && grd) c += lampc*on*u_night*tx*(1.-mk.r)*(1.-mk.b)*9.;
  c += alb*` + LAMP + `*cty.g*u_night*2.6*exp(-hg*.13)*(.35+.65*ao);
  material.diffuse = tone(haze(c, rd, dist, P.z-u_seaH)); material.alpha = 1.;
}`;

// the sky, painted behind everything, with clouds, stars and a light lens glow
export const SKY = `uniform sampler2D colorTexture; in vec2 v_textureCoordinates;
uniform mat3 u_r2n; uniform vec2 u_tan; uniform vec3 u_sun, u_sunc, u_amb, u_gnd, u_zen, u_hor, u_glow; uniform float u_expo, u_haze, u_time, u_night, u_shad, u_dark;
` + COMMON + `
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a*vn(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p+3.1; a *= .5; } return s; }
void main(){ vec2 uv = v_textureCoordinates; vec4 src = texture(colorTexture, uv); 
  vec3 c; vec2 tx = 1./czm_viewport.zw;
  float nb = min(src.a, min(min(texture(colorTexture, uv+vec2(0., tx.y)).a, texture(colorTexture, uv+vec2(0., 2.*tx.y)).a), min(texture(colorTexture, uv+vec2(tx.x, tx.y)).a, texture(colorTexture, uv+vec2(-tx.x, tx.y)).a)));
  if (nb < .98 && src.a > .002) { vec4 lo = texture(colorTexture, uv-vec2(0., 4.*tx.y)); vec3 own = src.rgb/src.a; if (lo.a > .98 && dot(own, vec3(1.)) < .85*dot(lo.rgb, vec3(1.))) src.rgb = lo.rgb*src.a; }   // far tiles leave a dark seam against the sky
  c = src.rgb;
  if (src.a < .999) { vec3 r = normalize(u_r2n*vec3((uv*2.-1.)*u_tan, -1.)); vec3 s = skyBase(normalize(vec3(r.xy, max(r.z, 0.)+.002)));
    float y = max(r.z, 0.); vec2 p = r.xy/(y+.09); float b = fbm(p*1.05+u_time*.0022), b2 = fbm(p*2.6+vec2(9., 4.)-u_time*.003); float cv = smoothstep(.54, .82, b*.72+b2*.34)*smoothstep(.015, .16, y);
    float cs = max(dot(r, u_sun), 0.); float th = fbm(p*1.05+u_sun.xy*.18+u_time*.0022); vec3 cl = u_sunc*(.10+.24*(1.-smoothstep(.35, .75, th))+pow(cs, 10.)*.35)+u_amb*.75+u_glow*.10; s = mix(s, cl, cv*.72);
    s += u_sunc*(smoothstep(.99990, .99996, cs)*26.+pow(cs, 900.)*2.2)*(1.-cv*.8)*smoothstep(-.03, .0, r.z)*step(-.05, u_sun.z);
    vec2 sp = vec2(atan(r.y, r.x)*110., asin(clamp(r.z, -1., 1.))*110.); vec2 ci = floor(sp); float sr = h21(ci+7.); vec2 so = vec2(h21(ci+1.3), h21(ci+9.1))*.7+.15; float sd = length((fract(sp)-so)*vec2(max(cos(asin(clamp(r.z, -1., 1.))), .2), 1.)); s += mix(vec3(1., .86, .72), vec3(.78, .88, 1.), h21(ci+3.))*step(.90, sr)*exp(-sd*sd*900.)*(.25+pow((sr-.9)*10., 4.)*1.6)*u_night*smoothstep(.03, .35, y)*(1.-cv);
    c = czm_linearToSrgb(tone(s))*(1.-src.a) + src.rgb; }
  vec2 v = uv-.5; c *= 1.-dot(v, v)*.24; c += (h21(gl_FragCoord.xy+fract(u_time)*61.)-.5)*.012;
  out_FragColor = vec4(c, 1.); }`;
