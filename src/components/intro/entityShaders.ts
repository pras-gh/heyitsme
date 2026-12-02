/**
 * GLSL for the floating entity. One shared noise field drives every layer
 * (core surface, point shell, filaments) so the whole form breathes as one body.
 */

// 3D simplex noise — Ashima Arts / Stefan Gustavson (MIT).
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(
      i.z+vec4(0.0,i1.z,i2.z,1.0))
    + i.y+vec4(0.0,i1.y,i2.y,1.0))
    + i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

uniform float uTime;
float field(vec3 n){
  return snoise(n*0.95+vec3(0.0,0.0,uTime*0.06))*0.86
       + snoise(n*2.2+vec3(uTime*0.045,0.0,0.0))*0.14;
}
`;

/* ── Core: a dark, polished body lit like a product shot ─────────────── */

export const coreVertex = /* glsl */ `
${noise}
uniform float uAmp;
varying vec3 vNormal;
varying vec3 vView;

vec3 displace(vec3 n){ return n*(1.0+field(n)*uAmp); }

void main(){
  vec3 n=normalize(position);
  vec3 t=normalize(cross(n, abs(n.y)<0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0)));
  vec3 b=cross(n,t);
  vec3 p0=displace(n);
  vec3 p1=displace(normalize(n+t*0.012));
  vec3 p2=displace(normalize(n+b*0.012));
  vec3 dn=normalize(cross(p1-p0,p2-p0));
  if(dot(dn,n)<0.0) dn=-dn;

  vec4 mv=modelViewMatrix*vec4(p0,1.0);
  vNormal=normalize(normalMatrix*dn);
  vView=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}
`;

export const coreFragment = /* glsl */ `
uniform vec3 uLight;
uniform vec3 uBlue;
uniform float uFade;
varying vec3 vNormal;
varying vec3 vView;

void main(){
  vec3 N=normalize(vNormal);
  vec3 V=normalize(vView);
  vec3 R=reflect(-V,N);
  float fres=pow(1.0-clamp(dot(N,V),0.0,1.0),3.0);

  // Overhead softbox and a cold floor bounce, fixed to camera space so the
  // reflections slide across the surface as it turns.
  float softbox=smoothstep(0.35,0.95,R.y)*(1.0-smoothstep(0.15,0.85,abs(R.x)));
  float bounce=smoothstep(0.3,0.95,-R.y);
  float spec=pow(max(dot(R,normalize(uLight)),0.0),140.0);

  vec3 col=vec3(0.010,0.011,0.014);
  col+=vec3(0.80,0.84,0.90)*softbox*(0.06+0.42*fres);
  col+=uBlue*bounce*(0.04+0.30*fres);
  col+=vec3(0.82,0.88,1.0)*fres*0.12;
  col+=vec3(1.0)*spec*0.65;

  gl_FragColor=vec4(col*uFade,1.0);
}
`;

/* ── Shell: a quiet lattice of points riding the same field ──────────── */

export const shellVertex = /* glsl */ `
${noise}
attribute float aSeed;
uniform float uPixelRatio;
uniform float uSize;
uniform float uFade;
varying float vAlpha;
varying float vBlue;

void main(){
  vec3 n=normalize(position);
  float r=1.36+field(n)*0.11+sin(uTime*0.4+aSeed*6.2831)*0.01;
  vec4 mv=modelViewMatrix*vec4(n*r,1.0);
  gl_Position=projectionMatrix*mv;

  float tw=0.5+0.5*sin(uTime*(0.5+aSeed*1.1)+aSeed*40.0);
  float facing=smoothstep(-0.3,0.7,normalize(normalMatrix*n).z);
  vAlpha=(0.14+0.6*tw*tw)*(0.25+0.75*facing)*uFade;
  vBlue=step(0.93,aSeed);
  gl_PointSize=uSize*uPixelRatio*(1.0/-mv.z)*(0.7+0.9*step(0.985,aSeed));
}
`;

export const shellFragment = /* glsl */ `
uniform vec3 uBlue;
varying float vAlpha;
varying float vBlue;

void main(){
  float d=length(gl_PointCoord-0.5);
  float a=smoothstep(0.5,0.0,d);
  vec3 c=mix(vec3(0.86,0.89,0.94),uBlue,vBlue);
  gl_FragColor=vec4(c*a*vAlpha,1.0);
}
`;

/* ── Filaments: sparse threads between neighbouring shell points ────── */

export const filamentVertex = /* glsl */ `
${noise}
uniform float uFade;
varying float vAlpha;

void main(){
  vec3 n=normalize(position);
  float r=1.36+field(n)*0.11;
  vec4 mv=modelViewMatrix*vec4(n*r,1.0);
  gl_Position=projectionMatrix*mv;
  float facing=smoothstep(-0.2,0.8,normalize(normalMatrix*n).z);
  vAlpha=0.085*facing*uFade;
}
`;

export const filamentFragment = /* glsl */ `
varying float vAlpha;
void main(){ gl_FragColor=vec4(vec3(0.78,0.84,0.95)*vAlpha,1.0); }
`;

/* ── Orbits: hairline rings with a slow travelling glint ────────────── */

export const orbitVertex = /* glsl */ `
attribute float aT;
uniform float uTime;
uniform float uSpeed;
uniform float uFade;
varying float vAlpha;

void main(){
  float head=pow(fract(aT-uTime*uSpeed),14.0);
  vAlpha=(0.05+0.5*head)*uFade;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`;

export const orbitFragment = /* glsl */ `
uniform vec3 uBlue;
varying float vAlpha;
void main(){ gl_FragColor=vec4(mix(vec3(0.85,0.89,0.95),uBlue,0.35)*vAlpha,1.0); }
`;
