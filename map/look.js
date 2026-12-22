// One clear late-morning light. Land is the photograph itself; only the sea and the sky are drawn.
const BASE = `
const vec3 SUN = vec3(.52, -.44, .73);
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec3 lin(vec3 c){ return pow(max(c, vec3(0.)), vec3(2.2)); }
vec3 sky(vec3 d){ float y = max(d.z, 0.); vec3 s = mix(vec3(.66, .78, .87), vec3(.20, .44, .74), 1.-exp(-y*4.)); return lin(s); }
float p5(float x){ x = clamp(x, 0., 1.); float y = x*x; return y*y*x; }
`;
export const LAND = BASE + `
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material){
  vec3 P = (u_e2n*vec4(fsInput.attributes.positionEC, 1.)).xyz, rd = P-u_cam; float dist = length(rd); rd /= dist;
  vec3 ph = pow(max(material.diffuse, vec3(0.)), vec3(1./2.2));
  vec2 q = vec2(P.x+4696., P.y+4696.)/8192.; vec2 e = abs(q-.5); float inside = 1.-smoothstep(.46, .495, max(e.x, e.y));
  float alt = P.z+dot(P.xy, P.xy)/12742000.-41.6, shore = texture(u_shore, q).r;
  float blue = smoothstep(.0, .06, max(ph.b-ph.r*1.02, (ph.g-ph.r)*.8))*step(alt, 5.);
  float sea = mix(blue, smoothstep(.492, .512, shore)*step(alt, 8.), step(.01, inside)*step(max(e.x, e.y), .499));
  float off = mix(1., clamp((shore-.5)*2., 0., 1.), inside);
  sea *= mix(smoothstep(.0, .05, max(ph.b-ph.r*1.02, (ph.g-ph.r)*.8))*(1.-smoothstep(.50, .66, dot(ph, vec3(.333)))), 1., smoothstep(.75, 1., off)*step(1., max(abs(P.x-700.)/1300., abs(P.y)/1050.)));   // boats, piers and surf stay as photographed
  // the photograph, with a light print grade
  float l = dot(ph, vec3(.3, .59, .11)); vec3 g = mix(vec3(l), ph, 1.20); g = g*1.05; g = mix(g, g*g*(3.-2.*g), .42); vec3 c = lin(clamp(g, 0., 1.));
  if (sea > .002) {
    vec3 V = -rd; float t = u_time, f1 = 1.-smoothstep(250., 2200., dist), f2 = 1.-smoothstep(1500., 9000., dist);
    vec3 a = texture(u_waves, P.xy/41.+vec2(t*.010, t*.015)).xyz-.5, b = texture(u_waves, P.yx/67.-vec2(t*.012, -t*.007)).xyz-.5, d = texture(u_waves, P.xy/310.+vec2(-t*.003, t*.003)).xyz-.5;
    vec3 n = normalize(vec3(((a.xy+b.xy)*.36*f1+d.xy*.34*f2)*mix(.35, 1., off), 1.));
    float cv = max(dot(n, V), .02), F = min(.02+.98*p5(1.-cv), .5); vec3 r = reflect(-V, n); r.z = abs(r.z)+.02;
    vec3 body = mix(vec3(.030, .150, .185), vec3(.012, .070, .115), smoothstep(.15, .9, off+(vn(P.xy*.006)-.5)*.25)); body = mix(lin(ph)*vec3(.92, 1.02, 1.05), body, smoothstep(.02, .55, off)*.9);
    vec3 w = mix(body, sky(normalize(r)), F); vec3 H = normalize(V+SUN); w += vec3(1., .95, .85)*pow(max(dot(n, H), 0.), mix(420., 90., smoothstep(300., 6000., dist)))*.55;
    c = mix(c, w, sea);
  }
  c = mix(c, sky(vec3(rd.xy, max(rd.z, 0.)+.01)), (1.-exp(-dist*.000034))*.9);
  material.diffuse = c; material.alpha = 1.;
}`;
export const AIR = `uniform sampler2D colorTexture; in vec2 v_textureCoordinates; uniform mat3 u_r2n; uniform vec2 u_tan; uniform float u_time;
` + BASE + `
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a*vn(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p+3.1; a *= .5; } return s; }
void main(){ vec2 uv = v_textureCoordinates, px = 1./czm_viewport.zw; vec4 s = texture(colorTexture, uv);
  float nb = min(s.a, min(texture(colorTexture, uv+vec2(0., px.y)).a, texture(colorTexture, uv+vec2(0., 2.*px.y)).a));
  if (nb < .98 && s.a > .002) { vec4 lo = texture(colorTexture, uv-vec2(0., 4.*px.y)); if (lo.a > .98 && dot(s.rgb, vec3(1.)) < .85*s.a*dot(lo.rgb, vec3(1.))) s.rgb = lo.rgb*s.a; }
  vec3 c = s.rgb;
  if (s.a < .999) { vec3 r = normalize(u_r2n*vec3((uv*2.-1.)*u_tan, -1.)); float y = max(r.z, 0.); vec3 k = sky(vec3(r.xy, y+.01)); vec2 p = r.xy/(y+.10); float cl = smoothstep(.52, .86, fbm(p*vec2(.7, 1.3)+u_time*.002)*1.05)*smoothstep(.02, .20, y); k = mix(k, vec3(.93, .95, .97), cl*.55); c = czm_linearToSrgb(k)*(1.-s.a)+s.rgb; }
  out_FragColor = vec4(c, 1.); }`;
