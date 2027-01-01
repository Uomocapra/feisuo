import{$r as e,A as t,Dr as n,Gt as r,Rn as i,Yt as a,ar as o,do as s,ea as c,io as l,ir as u,j as d,no as f,ro as p,ta as m}from"./three.core-DYovrwfO.js";var h=e=>({value:e}),g={uTime:h(0),uCam:h(new p),uSunDir:h(new p(0,1,0)),uSunCol:h(new p(1,1,1)),tSky:h(null),uHaze:h(4e-5),uFog:h(0),uNight:h(0),uGlow:h(new p),uAmb:h(Array.from({length:6},()=>new p(.2,.25,.35))),tShadow:h(null),uShadowMat:h(new u),tShadowFar:h(null),uShadowFarMat:h(new u),tShadowJet:h(null),uShadowJetMat:h(new u),uJetShadow:h(0),tTower:h(null),uTowerMat:h(new u),uTowerK:h(new l),uShadowTexel:h(new p(1/4096,1/2048,0)),tLamp:h(null),uLampK:h(1/16384),uCloudY:h(1700),uUnder:h(new p(190,1/8192,1/16384)),uUnderC:h(new p(.09,.1,.07)),uLampOn:h(0),uDark:h(new f(0,-2e3)),uCandle:h(0),uBoomP:h(new p),uBoomC:h(new p),tCloudMap:h(null),uCloudShade:h(0),uCloudT:h(.5),uDrift:h(new f),tCloudC:h(null),tCloudZ:h(null),uCloudOn:h(0),uOver:h(0),uVeil:h(0),uWet:h(0),uSnow:h(0),uRain:h(0),uFine:h(1),tDepth:h(null),tSolid:h(null),uProj:h(new p(1,1e5,0)),uRes:h(new f(1,1)),uRush:h(0)},_=e=>/\bout vec4 o;/.test(e)?`#if defined(ALPHA_TO_COVERAGE) && defined(NO_COVER)
#define main main0
#endif
`+e+`
#if defined(ALPHA_TO_COVERAGE) && defined(NO_COVER)
#undef main
void main(){ main0(); if(o.a<.5) discard; }
#endif
`:e,v=!1,y=new Set,b=e=>{let t=e,n=v&&e.alphaToCoverage;return!!t.defines?.NO_COVER!==n&&(t.defines??={},n?t.defines.NO_COVER=1:delete t.defines.NO_COVER,!0)},x=e=>{y.has(e)||(y.add(e),e.addEventListener(`dispose`,()=>y.delete(e)))},S=()=>v,C=e=>{e.fragmentShader?.includes(`NO_COVER`)&&(x(e),b(e)&&(e.needsUpdate=!0))};function w(e){v=e;for(let e of y)b(e)&&(e.needsUpdate=!0)}function T(e){let{vs:t,fs:n,uniforms:i,...a}=e,o=new m({glslVersion:r,uniforms:{...g,...i},vertexShader:`precision highp float; precision highp int;
`+t,fragmentShader:`precision highp float; precision highp int; precision highp sampler2DShadow;
`+_(n),...a,...v&&a.alphaToCoverage?{defines:{...a.defines,NO_COVER:1}}:{}});return a.alphaToCoverage&&o.fragmentShader.includes(`NO_COVER`)&&x(o),o}function E(...e){for(let t of e)t.onUpload(()=>{t.array=new t.array.constructor(0)})}var D=new d;D.setAttribute(`position`,new t(new Float32Array(9),3)),D.setDrawRange(0,3);var O=new o(D);O.frustumCulled=!1;var k=new c;k.add(O);var A=new n(-1,1,1,-1,0,1),j={alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201};function M(e,t,n,r=0){O.material=t,e.setRenderTarget(n,r),e.render(k,A)}var N=(t,n,r={})=>new s(t,n,{type:a,format:e,minFilter:i,magFilter:i,depthBuffer:!1,generateMipmaps:!1,...r}),P=e=>{let t=String(+e.toFixed(5));return/[.e]/.test(t)||(t+=`.`),t.replace(/^(-?)0\.(?=\d)/,`$1.`)},F=`
float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float hash11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,I=`
const float PI=3.14159265359, Rg=6360., Rt=6460.;
uniform float uMie;
const vec3 bR=vec3(5.802,13.558,33.1)*1e-3, bO=vec3(.650,1.881,.085)*1e-3;
const float bMs=3.996e-3, bMa=4.4e-3;
void medium(float h,out vec3 sR,out float sM,out vec3 ext){
  float dR=exp(-h/8.), dM=exp(-h/1.2)*uMie, dO=max(0.,1.-abs(h-25.)/15.);
  sR=bR*dR; sM=bMs*dM; ext=sR+vec3(sM+bMa*dM)+bO*dO; }
float raySphere(vec3 o,vec3 d,float R){ float b=dot(o,d),c=dot(o,o)-R*R,q=b*b-c; if(q<0.) return -1.; q=sqrt(q); float t=-b-q; if(t>0.) return t; t=-b+q; return t>0.?t:-1.; }
vec2 transUV(float r,float mu){ float H=sqrt(Rt*Rt-Rg*Rg),rho=sqrt(max(0.,r*r-Rg*Rg));
  float d=max(0.,-r*mu+sqrt(max(r*r*(mu*mu-1.)+Rt*Rt,0.))); float a=Rt-r,b=rho+H; return vec2((d-a)/(b-a),rho/H); }
`,L=`
uniform sampler2D tSky; uniform vec3 uSunDir, uSunCol, uCam; uniform float uHaze, uFog, uNight, uTime; uniform vec3 uGlow;
#ifdef DRY
const float uOver=0.,uVeil=0.;
#else
uniform float uOver,uVeil;
#endif
vec3 skyLut(vec3 d){
  float hz=-acos(clamp(6360./(6360.+max(uCam.y,10.)*.001),0.,1.));
  float el=asin(clamp(d.y,-1.,1.))-hz; float v=.5+.5*sign(el)*sqrt(min(abs(el)/1.5708,1.));
  vec2 a=d.xz/max(length(d.xz),1e-5), s=uSunDir.xz/max(length(uSunDir.xz),1e-5);
  float u=acos(clamp(dot(a,s),-1.,1.))/3.14159265;
  return texture(tSky,vec2(sqrt(u),clamp(v,.002,.998))).rgb; }
float odens(float h0,float h1,float d,float H){ float a=h0/H,b=h1/H,k=b-a; float m=abs(k)<1e-3?exp(-a):(exp(-a)-exp(-b))/k; return m*d; }
vec3 airT(vec3 p,out vec3 inscDir){
  vec3 v=p-uCam; float d=length(v); v/=max(d,1e-3);
  float h0=max(uCam.y-150.,0.),h1=max(p.y-150.,0.);
  vec3 t=vec3(5.802,13.558,33.1)*1e-6*odens(h0,h1,d,8000.)+vec3(uHaze)*odens(h0,h1,d,1150.)+vec3(uFog)*odens(h0,h1,d,130.);
  inscDir=normalize(vec3(v.x,max(v.y,.012),v.z)); return exp(-t); }
/** Light of the city in the haze up to p. In rain and snow it is that of the stretch one still sees, so what fades away on the ground and in the sky fades into the same. */
vec3 hazeGlow(vec3 p){ float h=p.y; if(uOver>0.) h=mix(h,mix(uCam.y,h,min(1.,1./(distance(p,uCam)*uHaze+1e-3))),uOver); return uGlow*exp(-max(h-150.,0.)/600.); }
/** Under a grey day's deck the haze has its light from far off, where it comes in under the edge of the layer: close by it is darker by uVeil (world/weather.ts), so the town below keeps its dark and what is far away still fades into white. T: what comes through. */
vec3 hazeLit(vec3 L,vec3 T){ if(uVeil>0.) L*=1.-uVeil*T.g; return L; }
vec3 aerial(vec3 col,vec3 p){ vec3 id; vec3 T=airT(p,id); vec3 L=hazeLit(skyLut(id),T);
  L+=hazeGlow(p); return col*T+L*(1.-T); }
`,R=F+L+`
uniform highp sampler2DShadow tShadow, tShadowFar, tShadowJet; uniform mat4 uShadowMat, uShadowFarMat, uShadowJetMat;
uniform vec3 uAmb[6]; uniform sampler2D tLamp, tCloudMap; uniform vec2 uDark; uniform vec3 uBoomP, uBoomC; uniform vec2 uDrift; uniform float uLampOn, uCloudShade, uCloudT, uJetShadow, uLampK, uCloudY; uniform vec3 uShadowTexel;
float shTap(highp sampler2DShadow t,vec3 c,vec2 px){ float s=0.;
  s+=texture(t,vec3(c.xy+px*vec2(-.94,-.39),c.z)); s+=texture(t,vec3(c.xy+px*vec2(.94,-.76),c.z));
  s+=texture(t,vec3(c.xy+px*vec2(-.09,.93),c.z)); s+=texture(t,vec3(c.xy+px*vec2(.34,.29),c.z)); return s*.25; }
uniform sampler2D tTower; uniform mat4 uTowerMat; uniform vec4 uTowerK;
/** The metal tower of Fourvière casts its shadow through a map of its own (world/tower.ts): the light its lattice lets through, softer the further behind it. uTowerK: on or off, the width of a blurred edge in texels per depth, metres in a texel, the depth of the axis. NO_TOWER: for the shaders of maps without the tower, whose grounds are short of textures (tests/textures.test.ts), and for the tower itself, which has a finer map. */
float towerSun(vec3 p){ float s=1.;
#ifndef NO_TOWER
  if(uTowerK.x>.5){ vec3 c=(uTowerMat*vec4(p,1.)).xyz; if(max(abs(c.x-.5),abs(c.y-.5))<.5){ float w=max((c.z-uTowerK.w)*uTowerK.y,2.),l=log2(w)-1.; vec2 d=w*.25/vec2(textureSize(tTower,0)),e=vec2(-d.x,d.y);
    vec2 m=(textureLod(tTower,c.xy+d,l).rg+textureLod(tTower,c.xy-d,l).rg+textureLod(tTower,c.xy+e,l).rg+textureLod(tTower,c.xy-e,l).rg)*.25; s=1.-m.r*smoothstep(0.,.02,c.z-m.g/max(m.r,1e-3)); } }
#endif
  return s; }
float citySun(vec3 p,vec3 n){
  vec4 c=uShadowMat*vec4(p+n*1.1,1.); vec2 q=abs(c.xy-.5); float e=max(q.x,q.y); float s=1.;
  if(e<.498&&c.z<1.) { s=shTap(tShadow,c.xyz,uShadowTexel.xy*1.1); }
  else { /* 11 m texels out here: push the point well towards the sun, or flat ground shadows itself in stripes */ c=uShadowFarMat*vec4(p+n*4.+uSunDir*(12.+30.*(1.-clamp(uSunDir.y,0.,1.))),1.); q=abs(c.xy-.5); if(max(q.x,q.y)<.498&&c.z<1.) s=shTap(tShadowFar,c.xyz,uShadowTexel.xy*2.); }
  return s*towerSun(p); }
float jetSun(vec3 p){ if(uJetShadow<.5) return 1.; vec4 c=uShadowJetMat*vec4(p,1.); vec2 q=abs(c.xy-.5); if(max(q.x,q.y)>.49||c.z>1.||c.z<0.) return 1.; return shTap(tShadowJet,c.xyz,vec2(1.1/2048.)); }
float cloudSun(vec3 p){ if(uCloudShade<=0.||uSunDir.y<.02) return 1.; vec2 q=p.xz+uSunDir.xz/uSunDir.y*max(uCloudY-p.y,0.);
  float c=texture(tCloudMap,q/26000.+uDrift).r; return 1.-uCloudShade*smoothstep(uCloudT,uCloudT+.22,c); }
vec3 ambient(vec3 n){ vec3 s=n*n; return s.x*(n.x>0.?uAmb[0]:uAmb[1])+s.y*(n.y>0.?uAmb[2]:uAmb[3])+s.z*(n.z>0.?uAmb[4]:uAmb[5]); }
// Between walls and trees part of the sky is hidden by things in the sun, which throw back a warmer light: shade on the ground there is grey, not as blue as the sky.
vec3 ambientYard(vec3 n){ vec3 a=ambient(n); return mix(a,dot(a,vec3(.3,.6,.1))*vec3(1.05,1.,.92),.6*max(n.y,0.)); }
/** Electricity at a place: the blackout rolls out from the centre, block by block. */
float power(vec2 p){ if(uDark.y<-1000.) return 1.; float d=length(p)+(hash12(floor(p/190.))-.5)*620.; return 1.-smoothstep(uDark.x-40.,uDark.x+40.,d)*smoothstep(uDark.y+40.,uDark.y-40.,d); }
/** uLampOn below a half: a dark rainy day, when cars and houses have their lights on and the streets have not. */
vec3 lampLight(vec3 p){ if(uLampOn<.5) return vec3(0.); vec2 m=texture(tLamp,p.xz*uLampK+.5).rg; return (m.r*vec3(1.,.56,.22)+m.g*vec3(1.,.83,.62))*uLampOn*power(p.xz); }
/** The street lamps around ground point p averaged over a patch 2^lod texels wide: what a rough surface reflects, without single lamps flickering on it. */
vec3 lampSoft(vec2 p,float lod){ if(uLampOn<.5) return vec3(0.); vec2 m=textureLod(tLamp,p*uLampK+.5,lod).rg; return (m.r*vec3(1.,.56,.22)+m.g*vec3(1.,.83,.62))*uLampOn*power(p); }
/** The aircraft's shadow as the ground takes it, long and seen at a flat angle: spread over the pixel's own patch of ground (dx, dy: the derivatives of p, asked for by the caller, since vertex shaders include this too) and the width of the sun, or its edge is a staircase. */
float jetSoft(vec3 p,vec3 dx,vec3 dy){ if(uJetShadow<.5) return 1.; mat3 m=mat3(uShadowJetMat); vec3 a=m*dx,b=m*dy,c=(uShadowJetMat*vec4(p,1.)).xyz; vec2 q=abs(c.xy-.5); if(max(q.x,q.y)>.49||c.z>1.||c.z<0.) return 1.;
  float s=0.; for(int i=0;i<12;i++){ float f=float(i)*2.4,k=sqrt((float(i)+.5)/12.); vec2 o=vec2(cos(f),sin(f))*k; s+=texture(tShadowJet,c+a*o.x+b*o.y+vec3(o.yx*(3./2048.),0.)); } return s/12.; }
/** One explosion at a time throws light on the city. */
vec3 boomLight(vec3 p,vec3 n){ if(uBoomC.r<=0.) return vec3(0.); vec3 l=uBoomP-p; float d=dot(l,l); return uBoomC*max(dot(n,l)*inversesqrt(d)*.8+.2,0.)/(d+400.); }

uniform float uFine;
#ifdef DRY
const float uWet=0.,uSnow=0.,uRain=0.;
#else
uniform float uWet,uSnow,uRain;
#endif
/** Metres from the edge of the nearest main road, positive on it (world/roads.ts). */ float roadIn(vec2 p){ return max(abs(p.x),abs(p.y))>8180.?-8.:texture(tLamp,p/16384.+.5).b*16.-8.; }
/** How grey a colour is: asphalt, stone and gravel 1, grass, soil and tiles 0. */ float greyOf(vec3 a){ float x=max(a.r,max(a.g,a.b)),m=min(a.r,min(a.g,a.b)); return 1.-smoothstep(.14,.36,(x-m)/max(x,.02)); }
/** Slope of a sheet of water hit by drops: rings running out, each square with its own beat. */
vec2 rings(vec2 q,float t){ vec2 g=vec2(0.); if(uFine>0.) for(int k=0;k<2;k++){ vec2 c=floor(q); float h=hash12(c+float(k)*17.3),b=t*1.4+h,a=fract(b); vec2 r=fract(q)-.5-(hash22(c+floor(b)*3.7)-.5)*.5; float l=length(r),w=l-a*.42; g+=r/max(l,1e-3)*sin(w*60.)*exp(-abs(w)*26.)*(1.-a); q=q*1.63+vec2(3.1,7.7); } return g; }
/** What a film of water on the ground gives back at p: the sky, and at night the lamps, drawn out towards the eye because the ground under the film is rough. c: how steeply one looks down on it. */
vec3 wetSky(vec3 p,vec3 v,vec3 n){ vec3 R=reflect(v,n); R=normalize(vec3(R.x,max(abs(R.y),.03),R.z)); vec3 L=skyLut(R)+uGlow*.4;
  /* When the deck has opened: the sunlit clouds, one behind the other low in the sky and with gaps higher up. The table of the sky has none in it. */
  if(uOver<1.&&uLampOn<.5){ float c=textureLod(tCloudMap,(p.xz+R.xz/R.y*1100.)/26000.+uDrift,1.).r; L=mix(L,uSunCol*.085+uAmb[2]*.35,mix(.9,smoothstep(uCloudT,uCloudT+.22,c),smoothstep(.06,.4,R.y))*(1.-uOver)); } return L; }
vec3 mirror(vec3 p,vec3 v,vec3 n){ vec3 L=wetSky(p,v,n);
  if(uLampOn*uFine>=.5){ vec2 h=normalize(v.xz),j=n.xz*30.; float s=max(-v.y,.015),D=9.; vec3 S=vec3(0.); for(int i=0;i<6;i++){ float g=(8./D-s)/(.10+s*.35); vec2 m=textureLod(tLamp,(p.xz+h*D+j)/16384.+.5,float(i)*.5).rg; S+=(m.r*vec3(1.,.50,.18)+m.g*vec3(1.,.80,.56))*exp(-g*g); D*=1.8; } L+=S*uLampOn*power(p.xz)*.55; } return L; }
float wetF(float c){ return .02+.98*pow(1.-clamp(c,0.,1.),5.); }
/** The low sun in wet ground after the rain, a broad glitter for the ground under the film is rough. f: water, 0…1. */
vec3 glint(vec3 v,vec3 n,float f){ float s=mix(40.,420.,f*f); return uSunCol*pow(max(dot(reflect(v,n),uSunDir),0.),s)*(s+2.)*.05; }
const vec3 SNOW=vec3(.76,.79,.84);
/** How much snow holds on what faces n, 0…1: all on the flat, most of it on a roof, none on a wall; thinner by the rivers than on the hills. k: noise 0…1 that breaks its edge, y: metres above the sea. */
float lies(vec3 n,float k,float y){ return smoothstep(.40,.78,n.y+(k-.5)*.30)*mix(.80+.2*k,1.,smoothstep(175.,300.,y)); }
/** Snow left on a main road, x metres in from its edge: pushed to the sides, black and wet where it is driven on, slush here and there (k: noise 0…1). */
float ploughed(float x,float k){ return clamp(mix(.4+.8*k,.02+.18*smoothstep(.55,.95,k),smoothstep(.2,2.,x)),0.,1.); }
`,z=`
out vec2 vUv; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); vUv=p*.5+.5; gl_Position=vec4(p,0.,1.); }
`,B=`
uniform highp sampler2D tDepth; uniform vec3 uProj; uniform vec2 uRes;
float linDepth(float d){ float n=uProj.x,f=uProj.y; return uProj.z>.5? n*f/(n+d*(f-n)) : n*f/(f-d*(f-n)); }
float sceneZ(vec2 uv){ return linDepth(texture(tDepth,uv).r); }
`;async function V(e){let t=new DataView(e),n=[],r=8,i=0,a=0,o=3;for(;r<e.byteLength;){let s=t.getUint32(r),c=t.getUint32(r+4);if(c===0x49484452){i=t.getUint32(r+8),a=t.getUint32(r+12);let e=t.getUint8(r+17);if(o=e===0?1:e===2?3:0,!o||t.getUint8(r+16)!==8||t.getUint8(r+20))throw Error(`unsupported png`)}else c===0x49444154&&n.push(new Uint8Array(e,r+8,s));r+=12+s}let s=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer()),c=i*o,l=new Uint8Array(c*a);for(let e=0,t=0;e<a;e++){let n=s[t++],r=e*c,i=r-c;for(let a=0;a<c;a++,t++){let c=a>=o?l[r+a-o]:0,u=e?l[i+a]:0,d=s[t];if(n===1)d+=c;else if(n===2)d+=u;else if(n===3)d+=c+u>>1;else if(n===4){let t=a>=o&&e?l[i+a-o]:0,n=c+u-t,r=Math.abs(n-c),s=Math.abs(n-u),f=Math.abs(n-t);d+=r<=s&&r<=f?c:s<=f?u:t}l[r+a]=d}}return{w:i,h:a,c:o,data:l}}async function H(e){let{data:t}=await V(e),n=t[0]|t[1]<<8|t[2]<<16|t[3]<<24;return t.slice(4,4+n)}var U=class{b;p=0;constructor(e){this.b=e}u8(e){let t=this.b.subarray(this.p,this.p+e);return this.p+=e,t}wide(e){let t=this.u8(e),n=this.u8(e),r=new Uint16Array(e);for(let i=0;i<e;i++)r[i]=t[i]|n[i]<<8;return r}u16(e){return this.wide(e)}i16(e){return new Int16Array(this.wide(e).buffer)}};export{w as _,B as a,F as c,j as d,g as f,E as g,N as h,I as i,L as l,S as m,V as n,z as o,C as p,H as r,R as s,U as t,P as u,M as v,T as y};