import{n as e}from"./conteudo-DWMwEyWp.js";import{t}from"./index-3yF4_PkK.js";var n=`#version 300 es
out vec2 vUv; uniform float naTela; // nas texturas a linha 0 é o topo
void main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); vUv=vec2(p.x,naTela>.5?1.-p.y:p.y); gl_Position=vec4(p*2.-1.,0.,1.); }`;function r(e,t,r=n){let i=e.createProgram();for(let[n,a]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(n);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(t)??`shader`);e.attachShader(i,t)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)&&!e.isContextLost())throw Error(e.getProgramInfoLog(i)??`link`);let a=new Map,o=t=>(a.has(t)||a.set(t,e.getUniformLocation(i,t)),a.get(t));return{usar:()=>e.useProgram(i),u(t,...n){let r=o(t);n.length===1?e.uniform1f(r,n[0]):n.length===2?e.uniform2f(r,n[0],n[1]):n.length===3?e.uniform3f(r,n[0],n[1],n[2]):e.uniform4f(r,n[0],n[1],n[2],n[3])},i:(t,n)=>e.uniform1i(o(t),n),v4:(t,n)=>e.uniform4fv(o(t),n)}}function i(e,t,n=!1){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.texImage2D(e.TEXTURE_2D,0,n?e.SRGB8_ALPHA8:e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),a(e,e.LINEAR_MIPMAP_LINEAR),r}function a(e,t){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}function o(e,t,n,r,i=!1){let o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o);let s=i?5:1,c=r.map((r,o)=>{let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texStorage2D(e.TEXTURE_2D,r===`prof`?1:s,r===`cor`?e.RGBA16F:r===`prof`?e.R16F:e.RGBA8,t,n),a(e,i&&r!==`prof`?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+o,e.TEXTURE_2D,c,0),c});if(e.drawBuffers(c.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`alvo incompleto`);return{fbo:o,t:c,w:t,h:n,soltar(){c.forEach(t=>e.deleteTexture(t)),e.deleteFramebuffer(o)}}}function s(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>t(r),r.onerror=()=>n(Error(`imagem: ${e}`)),r.src=e})}var c=`#version 300 es
precision highp float; precision highp sampler2D;
in vec2 vUv;
const float PI=3.14159265;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
`,l=`
uniform vec2 laminas; // x = quanto já é polígono, y = giro
float raioLamina(float a){
  float s=6.2831853/9.; float m=mod(a+laminas.y,s)-s*.5;
  return mix(1., cos(s*.5)/cos(m)*1.02, laminas.x);
}`,u=`${c}
layout(location=0) out vec4 oPessoa; layout(location=1) out float oProf; layout(location=2) out vec4 oParede;
uniform sampler2D tFrente,tFundo,tMapa,tLonge;
uniform vec4 janela; uniform vec2 cam; uniform float zoom, pivo, parede;
uniform vec3 luz, luz0; uniform float atras;
float prof(vec2 p){ return (textureLod(tMapa,p,0.).a-.25)/.75*1.18-.125; }
float zDe(float r){ return (1.4-1./(.6641+.1692*r))/.375; }
float claridade(vec3 P, vec3 n, vec3 L){
  vec3 d=L-P; float q=dot(d,d); vec3 l=d/sqrt(q);
  float dif=max(0.,dot(n,l)*.86+.14);
  return dif*.42/(q+.12);
}
float sombraPropria(vec3 P, vec3 L){
  vec3 d=L-P; float len=length(d); float m=0.; float alc=min(1.,.42/len);
  for(int i=1;i<=12;i++){
    float t=float(i)/12.; t*=t; vec3 s=P+d*t*alc; vec2 q=vec2(s.x,-s.y);
    if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break;
    float z=zDe(prof(q)); float k=t*alc*len;
    m=max(m, smoothstep(.0,.10+.5*k, z-s.z-.05)*textureLod(tFrente,q,2.).a);
  }
  return 1.-.85*m;
}
float luzNaParede(vec2 p, vec3 L){
  vec3 Q=vec3(p.x,-p.y,-1.333); vec3 d=L-Q; float q=dot(d,d);
  float e=d.z/sqrt(q)*1.25/(q+.10);
  if(L.z>-.15){ // sombra dele na parede, com penumbra que cresce quando a luz chega perto
    float t=clamp((-.05-Q.z)/(L.z-Q.z),0.,1.); vec2 h=mix(Q.xy,L.xy,t); h.y=-h.y;
    if(L.z>.02){ float s=textureLod(tFrente,clamp(h,vec2(.01),vec2(.99)),6.).a*step(0.,h.x+.05)*step(h.x,1.05)*step(-.02,h.y);
    e*=1.-.72*s*smoothstep(.02,.25,L.z); }
  }
  return e;
}
void main(){
  vec2 q=janela.xy+vUv*janela.zw; vec2 c=vec2(.5,.5); q=c+(q-c)/zoom;
  vec2 p=q-cam*(.4-pivo); for(int i=0;i<4;i++) p=q-cam*(prof(clamp(p,vec2(.002),vec2(.998)))-pivo);
  float dentro=smoothstep(-.001,.001,p.x)*smoothstep(1.001,.999,p.x)*smoothstep(-.001,.001,p.y);
  p=clamp(p,vec2(.001),vec2(.999));
  vec4 f=texture(tFrente,p,-.4); f.a*=dentro; vec4 mp=texture(tMapa,p);
  float r=prof(p); vec3 n=vec3(mp.xy*2.-1.,0.); n.z=sqrt(max(.02,1.-dot(n.xy,n.xy)));
  vec3 P=vec3(p.x,-p.y,zDe(r)), L=vec3(luz.x,-luz.y,luz.z), L0=vec3(luz0.x,-luz0.y,luz0.z);
  float mudou=smoothstep(0.,.05,distance(L,L0));
  float e0=claridade(P,n,L0), e=mix(e0, claridade(P,n,L)*sombraPropria(P,L), mudou);
  vec3 tom=mix(vec3(1.),vec3(1.12,.62,.48),atras);
  float amb=.11; vec3 razao=(amb+e*tom)/(amb+e0);
  // onde a luz sai, sobra a rebatida da parede vermelha
  razao*=mix(vec3(1.),vec3(1.45,.72,.62),clamp(1.-(amb+e)/(amb+e0),0.,1.)*mudou);
  razao=razao/(1.+max(vec3(0.),razao-1.6)*.28);
  vec3 cor=f.rgb*razao;
  // o que estava no breu da foto não tem informação: ali a luz nova usa a cor média do material
  float l=dot(f.rgb,vec3(.3,.5,.2)); vec3 mat=mix(vec3(.011,.0085,.008),vec3(.20,.060,.030)*mix(.30,1.,smoothstep(.001,.022,l)),mp.b);
  float novo=max(0.,e-e0*1.3); float borda=pow(1.-n.z,2.5);
  cor+=mat*tom*min(novo,2.2)*exp(-l*14.)*(.55+2.6*borda);
  oPessoa=vec4(cor*f.a,f.a); oProf=r;

  vec2 w=q-cam*(parede-pivo);
  vec3 longe=textureLod(tLonge,(w-vec2(-1.2,-.4))/vec2(3.4,1.45),0.).rgb;
  vec2 b=min(w,1.-w); float den=smoothstep(.0,.10,min(b.x,min(b.y+.10*step(.5,w.y),1.)));
  vec3 perto=textureLod(tFundo,clamp(w,vec2(.002),vec2(.998)),.7).rgb;
  vec3 pw=mix(longe,perto,den);
  // reboco fino: só aparece quando o foco chega na parede
  float g=(ruido(w*vec2(330.,300.))-.5)*.5+(ruido(w*vec2(120.,140.)+7.)-.5)*.5+(ruido(w*760.)-.5)*.35;
  pw*=1.+g*.26;
  float a0=luzNaParede(w,L0), a1=mix(a0,luzNaParede(w,L),mudou);
  float rz=(.42+a1)/(.42+a0); rz=rz/(1.+max(0.,rz-1.8)*.25);
  oParede=vec4(pw*rz,1.);
}`,d=`${c}${l}
layout(location=0) out vec4 oPessoa; layout(location=1) out vec4 oParede;
uniform sampler2D tPessoa,tProf,tParede;
uniform vec2 px; uniform float k,foco,raio,raioParede,total,quadro; uniform int amostras;
float area(float r){ r=max(r,.5642); return PI*r*r; }
void main(){
  float dp=textureLod(tProf,vUv,0.).r, cp=abs(dp-foco)*k;
  float gira=hash(gl_FragCoord.xy+quadro*17.3)*6.2831853, fase=hash(gl_FragCoord.yx+quadro*5.7);
  float N=float(amostras), da=PI*raio*raio/N, lodT=log2(max(1.,sqrt(PI*raio*raio/total)*.9));
  float lodW=log2(max(1.,sqrt(PI*raioParede*raioParede/total)*.9));
  vec4 c0=textureLod(tPessoa,vUv,0.); float w0=min(1.,max(da,.0))/area(cp); if(raio<.6) w0=1.;
  vec4 tras=c0*w0; float pt=w0; vec4 frente=vec4(0.); float pf=0.;
  vec3 par=vec3(0.);
  for(int i=0;i<amostras;i++){
    float u=(float(i)+fase)/N, a=float(i)*2.39996323+gira, s=sqrt(u);
    vec2 o=vec2(cos(a),sin(a))*s*raioLamina(a);
    par+=textureLod(tParede,vUv+o*raioParede*px,lodW).rgb;
    float d=s*raio; vec2 q=vUv+o*raio*px; q.y=min(q.y,1.-px.y*.5);
    float dq=textureLod(tProf,q,0.).r, cq=abs(dq-foco)*k;
    vec4 P=textureLod(tPessoa,q,min(lodT,log2(max(1.,cq))));
    float naFrente=smoothstep(.04,.12,dq-dp);
    float rb=mix(cp,cq,smoothstep(-.12,-.04,dq-dp));
    float wb=clamp(rb-d+.5,0.,1.)/area(rb)*da*(1.-naFrente);
    tras+=P*wb; pt+=wb;
    float wf=clamp(cq-d+.5,0.,1.)/area(cq)*da*naFrente;
    frente+=P*wf; pf+=wf*P.a;
  }
  vec4 b=tras/max(pt,1e-5); float beta=clamp(pf,0.,1.);
  if(pf>1.) frente/=pf;
  oPessoa=b*(1.-beta)+frente;
  oParede=vec4(par/N,beta);
}`,f=`#version 300 es
layout(location=0) in vec4 a; layout(location=1) in float camada;
uniform vec4 janela; uniform vec2 cam,tela; uniform float zoom,pivo,k,foco;
out float vR; out float vF; flat out float vCam;
void main(){
  vec2 p=a.xy+cam*(a.w-pivo); p=vec2(.5)+(p-vec2(.5))*zoom; vec2 uv=(p-janela.xy)/janela.zw;
  float base=(camada>.5?.0042:.0011)*tela.y/janela.w;
  float c=abs(a.w-foco)*k; float r=sqrt(c*c+base*base);
  vR=r+1.5; vCam=camada; vF=a.z*base*base/(r*r)*(camada>.5?1.:smoothstep(.8,2.6,c));
  gl_Position=vec4(uv*2.-1.,0.,1.); gl_PointSize=2.*vR;
}`,p=`#version 300 es
precision highp float; in float vR; in float vF; flat in float vCam; out vec4 o;${l}
void main(){ vec2 p=(gl_PointCoord*2.-1.)*vR; float r=vR-1.5; float d=length(p), b=r*raioLamina(atan(p.y,p.x));
  float m=clamp(b-d+.5,0.,1.)*(vCam>.5?.80+.30*smoothstep(.35,1.,d/max(b,.01)):1.);
  o=vCam>.5?vec4(0.,vF*m,0.,0.):vec4(vF*m,0.,0.,0.); }`,m=`${c}${l}
out vec4 o;
uniform sampler2D tPessoa,tProf,tParede,tBPessoa,tBParede,tAPessoa,tAParede,tPontos;
uniform vec4 recorte,janela,quadroUv; uniform vec2 tela;
uniform float k,foco,kParede,acumulado,ganho,iso,semente,cortina,abertura,mostraLinha,meia,visor,mostraOrbita,escalaPx;
uniform vec4 mira; uniform vec2 miraErro; // x,y,meia largura e força
uniform vec4 lamp; uniform float lampR; uniform vec4 orbita; uniform float orbitaInc; uniform vec2 cam; uniform float pivo;
vec3 sr(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c)); }
vec4 suave(sampler2D t, vec2 uv){ vec2 e=.75/vec2(textureSize(t,0));
  return .25*(textureLod(t,uv+e,0.)+textureLod(t,uv-e,0.)+textureLod(t,uv+vec2(e.x,-e.y),0.)+textureLod(t,uv+vec2(-e.x,e.y),0.)); }
void cena(vec2 uv, out vec4 P, out vec3 W, out float r){
  r=textureLod(tProf,uv,0.).r; float c=abs(r-foco)*k;
  vec4 bp=suave(tBPessoa,uv), bw=suave(tBParede,uv);
  float ac=step(.001,acumulado);
  if(ac>.5){ bp=mix(bp,textureLod(tAPessoa,uv,0.),acumulado); bw=mix(bw,textureLod(tAParede,uv,0.),acumulado); }
  float kk=max(mix(smoothstep(.6,2.,c),smoothstep(.2,.9,c),ac), smoothstep(.0,.12,bw.a));
  P=mix(textureLod(tPessoa,uv,0.),bp,kk);
  W=mix(textureLod(tParede,uv,0.).rgb,bw.rgb,mix(smoothstep(.6,2.,kParede),smoothstep(.2,.9,kParede),ac));
}
void main(){
  vec2 uv=recorte.xy+vUv*recorte.zw; vec4 P; vec3 W; float r; cena(uv,P,W,r);
  vec2 q=janela.xy+uv*janela.zw; float un=tela.y/janela.w; // px por altura de foto
  vec2 pts=textureLod(tPontos,uv,0.).rg;
  W+=vec3(1.,.15,.055)*pts.g*2.6;
  // lâmpada: esfera pequena, coberta por ele quando passa por trás
  vec2 dl=(q-lamp.xy)*un; float cl=abs(lamp.z-foco)*k, rl=lampR*un, rt=sqrt(rl*rl+cl*cl), dist=length(dl);
  float borda=rt*raioLamina(atan(dl.y,dl.x)); float fof=max(1.,min(cl,rl)*.9);
  float disco=1.-smoothstep(borda-fof,borda+1.,dist); float forca=(rl*rl)/(rt*rt);
  float halo=.055*exp(-dist/(un*.05))+.02*exp(-dist/(un*.17));
  vec3 brilho=vec3(1.,.80,.60)*disco*max(2.6*forca,.42)+vec3(1.,.30,.16)*halo*1.4;
  float cobre=P.a*smoothstep(-.02,.05,r-lamp.z);
  // órbita: linha fina que também sai de foco
  vec2 co=q-orbita.xy; float sx=co.x/orbita.z, cz=(co.y-orbitaInc*sx)/orbita.w;
  float fo=length(vec2(sx,cz))-1.; float lo=0., co2=0.;
  if(mostraOrbita>.001){
    float g=length(vec2(dFdx(fo),dFdy(fo))); float zo=.62*cz/max(length(vec2(sx,cz)),.01); float ro=(1./(1.4-.375*zo)-.6641)/.1692;
    float cc=abs(ro-foco)*k; float larg=clamp(cc,escalaPx*.75,escalaPx*2.5);
    lo=(1.-smoothstep(larg-.5,larg+1.,abs(fo)/max(g,1e-6)))*min(1.,escalaPx*1.5/larg)*mostraOrbita;
    co2=P.a*smoothstep(-.02,.05,r-ro);
  }
  vec3 col=P.rgb+(1.-P.a)*W;
  col+=vec3(.95,.9,.84)*pts.r*.9;
  col+=brilho*(1.-cobre); col+=vec3(.95,.86,.80)*lo*(1.-co2)*.5;
  // queda de luz nos cantos, que some ao fechar o diafragma
  vec2 ctr=(uv-(quadroUv.xy+quadroUv.zw*.5))*vec2(tela.x/tela.y,1.); col*=1.-clamp(dot(ctr,ctr)*.62,0.,.6)*pow(1.4/abertura,1.3);
  col*=ganho;
  // telêmetro: a imagem dupla se junta quando o foco chega
  if(mira.w>.001){ vec2 dm=abs(uv-mira.xy)*tela; vec2 mh=vec2(mira.z*1.45,mira.z);
    float in_=step(dm.x,mh.x)*step(dm.y,mh.y);
    if(in_>.5){ vec2 u2=uv+miraErro; vec4 p2=textureLod(tPessoa,u2,0.); vec3 s2=p2.rgb+(1.-p2.a)*textureLod(tParede,u2,0.).rgb;
      vec4 p1=textureLod(tPessoa,uv,0.); vec3 s1=p1.rgb+(1.-p1.a)*textureLod(tParede,uv,0.).rgb;
      col=mix(col,(s1+s2)*.72*vec3(1.12,1.08,.96)+.012,mira.w); } }
  col=mix(col,1.-exp(-(col-.75)/.25)*.25,step(.75,col));
  vec3 s=sr(clamp(col,0.,1.));
  // linhas do plano de foco: onde a nitidez começa, está e termina sobre ele
  if(mostraLinha>.001){ float g=max(fwidth(r),1e-5); float a=1.-smoothstep(escalaPx*.75,escalaPx*.75+1.,abs(r-foco)/g);
    float b=1.-smoothstep(escalaPx*.4,escalaPx*.4+1.,abs(abs(r-foco)-meia)/g);
    s=mix(s,vec3(.95,.93,.92),max(a*.9,b*.5)*mostraLinha*smoothstep(.6,.95,P.a)*smoothstep(.05,.0,g)); }
  if(visor>.5){ vec2 z=abs(uv-(quadroUv.xy+quadroUv.zw*.5))-quadroUv.zw*.5; s*=mix(1.,mix(.68,1.,disco),smoothstep(0.,.5/tela.y,max(z.x*tela.x/tela.y,z.y))); }
  // grão: cresce com o ISO e aparece mais nos meios-tons
  float lum=dot(s,vec3(.35,.45,.2)); vec2 gp=vUv*recorte.zw*tela/escalaPx; float t=semente*61.;
  float gr=(ruido(gp*1.15+t)+hash(floor(gp*1.6)+t)*.6-.8)*1.5; float gc=ruido(gp*.8+t+50.)-.5;
  float am=(.010+.017*log2(max(iso,100.)/100.)/1.7)*(.35+1.5*sqrt(max(lum,0.))*(1.-lum*.6));
  s+=gr*am*vec3(1.,.92,.95)+gc*am*.5*vec3(1.,-.4,.3);
  s+=(hash(gl_FragCoord.xy+t)-.5)/255.;
  // cortina de pano, correndo na horizontal como em câmera de telêmetro
  if(cortina>0.){ float e=cortina<=1.?1.-vUv.x-cortina*1.06:(vUv.x>0.?(cortina-1.)*1.06-1.+vUv.x:0.); float ab=smoothstep(-.012,.012,e); s*=ab; }
  o=vec4(s,1.);
}`,h=`${c} out vec4 o; uniform sampler2D tFrente,tMapa;
void main(){ o=vec4((texture(tMapa,vUv).a-.25)/.75,textureLod(tFrente,vUv,2.).a,0.,1.); }`,ee=`${c}
out vec4 o; uniform sampler2D tGrava; uniform vec2 tam; uniform float R,giroF,giroA,escala,marca,luzX,sobra; uniform float faixas[8];
uniform float aceso;
float tinta(int linha, float ang, float y){ if(abs(ang)>2.0944||y<0.||y>1.) return 0.; return texture(tGrava,vec2(ang/4.18879+.5,(float(linha)+y)/3.)).a; }
void main(){
  vec2 p=vec2((vUv.x-.5)*tam.x, vUv.y*tam.y); // px css
  float best=-1.; vec4 sai=vec4(0.);
  float sx=p.x/R; float flecha=R*.105;
  int f=-1; float y=0., th=0., raioF=1.;
  for(int i=0;i<7;i++){
    float dr=i==1?.022:i==5?.018:i==0?-.03:i==3?-.012:i==6?-.05:0.; float Ri=R*(1.+dr);
    float s=p.x/Ri; if(abs(s)>=1.) continue; float t=asin(s); float yy=p.y-flecha*(1.-cos(t));
    if(yy>=faixas[i]&&yy<faixas[i+1]){ f=i; y=(yy-faixas[i])/(faixas[i+1]-faixas[i]); th=t; raioF=Ri; }
  }
  if(f<0){ o=vec4(0.); return; }
  float alt=faixas[f+1]-faixas[f], yp=y*alt, n=th, ao=1.; float base=.020;
  // recartilha: a normal balança dente a dente e gira junto com o anel
  if(f==1||f==5){ float g=f==1?giroF:giroA; float passo=f==1?.1745:.0524; float u=fract((th-g)/passo)-.5; float aa=fwidth((th-g)/passo);
    if(f==1){ float v=smoothstep(.20,.32,abs(u)); float bz=smoothstep(4.,10.,yp)*smoothstep(4.,10.,alt-yp); n+=sign(u)*(1.-abs(abs(u)-.26)/.09)*.75*step(abs(abs(u)-.26),.09)*bz; ao=mix(1.,mix(.55,1.,v),bz);
      float m=fract((th-g)/passo*6.)-.5; n+=m*.5*v*bz*clamp(1.-aa*4.,0.,1.); }
    else { float bz=smoothstep(2.,5.,yp)*smoothstep(2.,5.,alt-yp); n+=u*1.7*bz*clamp(1.2-aa*1.6,0.,1.); ao=mix(1.,.55+.45*smoothstep(.5,.18,abs(u)),bz); }
  }
  float torno=(hash(vec2(floor(p.y*escala-flecha*(1.-cos(th))*escala),3.))-.5)*.10;
  float k1=luzX*.9, a1=(n-k1)/.17, a2=(n+.95-k1*.2)/.22, a3=(n-1.08)/.16;
  vec3 c=vec3(base)*(.25+.3*cos(th));
  c+=vec3(1.,.90,.80)*(exp(-a1*a1)*.085+exp(-pow((n-k1)/.5,2.))*.012)*(1.+torno);
  c+=vec3(1.,.93,.88)*exp(-a2*a2)*.026*(1.+torno);
  c+=vec3(.85,.03,.03)*(exp(-a3*a3)*.085+.010*(1.-p.y/tam.y)); // rebatida da parede vermelha
  c*=ao;
  // chanfros claros e a sombra entre um anel e outro
  c+=vec3(.11,.095,.09)*(1.-smoothstep(.4,1.4,abs(yp-1.3)))*(.25+exp(-pow((th-k1)/.6,2.)));
  c*=mix(.28,1.,smoothstep(0.,1.2,yp))*mix(.22,1.,smoothstep(0.,2.6,alt-yp));
  // gravação: tinta no sulco, com a borda de baixo pegando luz
  int linha=f==2?0:f==3?1:f==4?2:-1;
  if(linha>=0){ float g=f==2?giroF:f==4?giroA:0.; float ang=th-g; float t0=tinta(linha,ang,y), t1=tinta(linha,ang,y+1.2/alt);
    vec3 pint=vec3(.86,.83,.80); if(f==3) pint*=mix(.40,.95,step(abs(th),marca+.012));
    if(f==4) pint*=mix(.50,1.,smoothstep(.22,.10,abs(th)));
    if(f==2) pint*=mix(.42,1.,smoothstep(marca+.12,marca+.03,abs(th)));
    c=mix(c,pint*(.30+.75*cos(th)),t0); c+=vec3(.10)*max(0.,t1-t0)*.6; }
  if(f==3){ // faixa acesa = o que está nítido
    float b=(1.-smoothstep(marca-.004,marca+.004,abs(th)))*smoothstep(.0,.6,yp)*(1.-smoothstep(2.4,3.2,yp)); c=mix(c,vec3(.95,.90,.86)*aceso,b*.95);
    vec2 d=vec2(sin(th)*R,(yp-alt*.60)); float rr=length(d)-4.6; float pt=1.-smoothstep(-.6,.6,rr); vec2 h=d/4.6;
    c=mix(c,vec3(.55,.012,.015)*(.55+.6*max(0.,-h.y+.3))+vec3(1.)*exp(-dot(h+vec2(.3,.4),h+vec2(.3,.4))*14.)*.5,pt); }
  float bx=1.-smoothstep(R*(raioF/R)-1.2,raioF,abs(p.x));
  c*=mix(.25,1.,smoothstep(1.52,1.05,abs(th)));
  c+=(hash(gl_FragCoord.xy)-.5)*.004;
  bx*=smoothstep(0.,22.,tam.y-p.y);
  o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*bx,bx);
}`,te=[1.4,2,2.8,4,5.6,8,11,16],ne=85,g=24,_=.6641,v=.1692,y=-.815,b={rosto:{x:.36,y:.465,r:.295},ombro:{x:.74,y:.9,r:.985},fundo:{x:.04,y:.2,r:y}},x=e=>(e=>Math.SQRT2**(e+1))(e),S=e=>1/(_+v*e),re=e=>(1/e-_)/v;function C(e,t){let n=S(t)*1e3;return 7225/e*(n/(n-ne))*(v/1e3)/g}var w=.0038,ie=(e,t)=>w/C(e,t),T=e=>{let t=e=>1/(1-ne/1e3/S(e));return t(e)/t(b.rosto.r)};function E(e){let t=Math.round(e);return t===0?{velocidade:250,iso:100}:{velocidade:125,iso:100*2**(t-1)}}var D=-1.22;function O(e,t){let n=Math.sin(e),r=Math.cos(e);return{x:t.cx+t.a*n,y:t.cy+t.b*r+t.inclina*n,z:.62*r}}var k=e=>re(1.4-.375*e),A=[.4611,.8287,1,.305,.4287,.9056,1,.32,.4778,.7917,1,.27,.4454,.8639,1,.332,.4537,.8398,1,.3,.4167,.9324,1,.3,.4815,.7769,1,.249,.4667,.812,1,.266,.4389,.8778,1,.324,.4713,.8028,1,.265,.45,.8491,1,.311,.3917,.9815,1,.26,.4102,.9481,1,.302,.4046,.9574,1,.273,.4787,.7833,1,.252,.4259,.9139,1,.324,.4333,.8954,1,.328,.4213,.9231,1,.311,.437,.8861,1,.331,.4009,.9657,.99,.267,.4639,.8213,.97,.291,.4139,.9398,.96,.302,.3972,.9731,.95,.261,.4463,.8583,.95,.32,.388,.9898,.91,.281,.487,.7657,.9,.267,.4972,.7444,.9,.291,.3843,.9972,.89,.283,.4889,.7546,.84,.216,.5037,.7352,.84,.269,.3815,.4528,.6,.383,.2491,.4852,.6,.197,.3944,.437,.54,.414,.3102,.4491,.5,.264,.2759,.4398,.46,.145,.2954,.4491,.46,.175,.3083,.4269,.44,.154],ae=new URL(`mapa-DqpVBpK4.webp`,import.meta.url).href,j=new URL(`parede-B81iFZ3r.webp`,import.meta.url).href,M=[-.62,.17,.5,-.45,.235,.8,-.29,.262,.55,-.13,.25,.95,.03,.2,.6,.17,.115,.85,.93,.13,.7,1.08,.2,.95,1.24,.235,.55,1.4,.22,.8],N=20,P=16,oe=class{tela;amostras;gl;p;tex;grava=null;cena;meio;soma;pontos;vao;vaoPontos;quantos=0;m;lente;passo=0;chaveCena=``;chaveFoco=``;sondagem=new Uint8Array;perdida=!1;constructor(e,t){this.tela=e,this.amostras=t;let n=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!n||!(n.getExtension(`EXT_color_buffer_float`)||n.getExtension(`EXT_color_buffer_half_float`)))throw Error(`sem WebGL2`);this.gl=n}async preparar(){let e=`./media/`,[t,n,a,o]=await Promise.all([s(`${e}perfil-fg.webp`),s(`${e}perfil-bg.jpg`),s(ae),s(j)]),c=this.gl;this.p={cena:r(c,u),desfoque:r(c,d),ponto:r(c,p,f),revelar:r(c,m),sonda:r(c,h),objetiva:r(c,ee)},this.tex={frente:i(c,t,!0),fundo:i(c,n,!0),mapa:i(c,a),longe:i(c,o,!0)},this.vao=c.createVertexArray();let l=[];for(let e=0;e<A.length;e+=4)l.push(A[e],A[e+1],A[e+2]*20,A[e+3],0);for(let e=0;e<M.length;e+=3)l.push(M[e],M[e+1],M[e+2]*3.2,y,1);this.quantos=l.length/5,this.vaoPontos=c.createVertexArray(),c.bindVertexArray(this.vaoPontos),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array(l),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,4,c.FLOAT,!1,20,0),c.enableVertexAttribArray(1),c.vertexAttribPointer(1,1,c.FLOAT,!1,20,16),c.bindVertexArray(this.vao),this.sondar()}sondar(){let e=this.gl,t=o(e,135,135,[`tela`]);this.passe(this.p.sonda,t,[[`tFrente`,this.tex.frente],[`tMapa`,this.tex.mapa]]),this.sondagem=new Uint8Array(72900),e.readPixels(0,0,135,135,e.RGBA,e.UNSIGNED_BYTE,this.sondagem),t.soltar()}profundidade(e,t){if(e<0||e>=1||t<0||t>=1)return y;let n=(Math.floor(t*135)*135+Math.floor(e*135))*4;return this.sondagem[n+1]>110?this.sondagem[n]/255*1.18-.125:y}medir(e,t){let n=this.gl;this.m=e,this.lente=t;let r=Math.min(e.escala,Math.sqrt(22e5/(e.visor.w*e.visor.h))),a=Math.round(e.visor.w*r),s=Math.round(e.visor.h*r);this.tela.width=Math.round(e.largura*e.escala),this.tela.height=Math.round(e.altura*e.escala),(this.cena?.w!==a||this.cena.h!==s)&&([this.cena,this.meio,this.soma,this.pontos].forEach(e=>e?.soltar()),this.cena=o(n,a,s,[`cor`,`prof`,`cor`],!0),this.meio=o(n,Math.ceil(a/2),Math.ceil(s/2),[`cor`,`cor`]),this.soma=o(n,a,s,[`cor`,`cor`]),this.pontos=o(n,a,s,[`cor`])),this.grava&&n.deleteTexture(this.grava),this.grava=i(n,t.gravura),this.chaveCena=this.chaveFoco=``}passe(e,t,n,r){let i=this.gl;e.usar(),t&&(i.bindFramebuffer(i.FRAMEBUFFER,t.fbo),i.viewport(0,0,t.w,t.h)),e.u(`naTela`,+!t),n.forEach(([t,n],r)=>{i.activeTexture(i.TEXTURE0+r),i.bindTexture(i.TEXTURE_2D,n),e.i(t,r)}),r?.(e),i.bindVertexArray(this.vao),i.drawArrays(i.TRIANGLES,0,3)}desenhar(e,t,n){if(this.perdida||!this.cena||!this.lente)return!1;let r=this.gl,i=this.cena,a=this.m,o=a.janela,s=O(e.luz,a.orbita),c=O(D,a.orbita),l=i.h/o[3],u=C(e.n,e.foco)/2;r.disable(r.BLEND);let d=[e.luz,e.camX,e.camY,e.zoom,e.foco].map(e=>e.toFixed(4)).join(),f=`${d},${e.n.toFixed(3)}`;if(d!==this.chaveCena){this.chaveCena=d,this.passe(this.p.cena,i,[[`tFrente`,this.tex.frente],[`tFundo`,this.tex.fundo],[`tMapa`,this.tex.mapa],[`tLonge`,this.tex.longe]],t=>{t.u(`janela`,...o),t.u(`cam`,e.camX,e.camY),t.u(`zoom`,e.zoom),t.u(`pivo`,.3),t.u(`parede`,y),t.u(`luz`,s.x,s.y,s.z),t.u(`luz0`,c.x,c.y,c.z),t.u(`atras`,Math.max(0,Math.min(1,-s.z/.5)))});for(let e of[0,2])r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,i.t[e]),r.generateMipmap(r.TEXTURE_2D)}let p=(t,n,r,a)=>{let s=u*(t.h/o[3]);this.passe(this.p.desfoque,t,[[`tPessoa`,i.t[0]],[`tProf`,i.t[1]],[`tParede`,i.t[2]]],i=>{this.laminas(i,e.n),i.u(`px`,1/t.w,1/t.h),i.u(`k`,s),i.u(`foco`,e.foco),i.u(`raio`,Math.max(.5,s*Math.max(1.03-e.foco,e.foco))),i.u(`raioParede`,s*Math.abs(y-e.foco)),i.u(`total`,r),i.u(`quadro`,a),i.i(`amostras`,n)})};if(f!==this.chaveFoco){this.chaveFoco=f,this.passo=0,p(this.meio,this.amostras,this.amostras,0);let t=this.pontos;r.bindFramebuffer(r.FRAMEBUFFER,t.fbo),r.viewport(0,0,t.w,t.h),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE);let n=this.p.ponto;n.usar(),n.u(`janela`,...o),n.u(`cam`,e.camX,e.camY),n.u(`tela`,t.w,t.h),n.u(`zoom`,e.zoom),n.u(`pivo`,.3),n.u(`k`,u*l),n.u(`foco`,e.foco),this.laminas(n,e.n),r.bindVertexArray(this.vaoPontos),r.drawArrays(r.POINTS,0,this.quantos),r.disable(r.BLEND)}else t&&this.passo<N&&(r.enable(r.BLEND),r.blendColor(0,0,0,1/(this.passo+1)),r.blendFunc(r.CONSTANT_ALPHA,r.ONE_MINUS_CONSTANT_ALPHA),p(this.soma,P,320,this.passo+1),r.disable(r.BLEND),this.passo++);r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,this.tela.width,this.tela.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let m=a.escala,h=e=>r.viewport(Math.round(e.x*m),this.tela.height-Math.round((e.y+e.h)*m),Math.round(e.w*m),Math.round(e.h*m));h(a.visor),this.revelar(e,null,[0,0,1,1],n,u*l,!0),h(a.lente),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let ee=this.lente;return this.passe(this.p.objetiva,null,[[`tGrava`,this.grava]],t=>{t.u(`tam`,a.lente.w,a.lente.h),t.u(`R`,ee.raio),t.u(`escala`,m),t.u(`giroF`,e.giroFoco),t.u(`giroA`,e.giroAbertura),t.u(`marca`,e.marca),t.u(`luzX`,Math.sin(e.luz)),t.u(`aceso`,1),ee.faixas.forEach((e,n)=>t.u(`faixas[${n}]`,e))}),r.disable(r.BLEND),this.passo<N}laminas(e,t){let n=Math.max(0,Math.min(1,Math.log2(t/1.4142)/2.4));e.u(`laminas`,n*.92,.2+n*.5)}revelar(e,t,n,r,i,a){let o=this.m,s=this.cena,c=O(e.luz,o.orbita),l=k(c.z),u=(t,n,r)=>[.5+(t+e.camX*(r-.3)-.5)*e.zoom,.5+(n+e.camY*(r-.3)-.5)*e.zoom],[d,f]=u(c.x,c.y,l),[p,m]=u(o.orbita.cx,o.orbita.cy,.3);this.passe(this.p.revelar,t,[[`tPessoa`,s.t[0]],[`tProf`,s.t[1]],[`tParede`,s.t[2]],[`tBPessoa`,this.meio.t[0]],[`tBParede`,this.meio.t[1]],[`tAPessoa`,this.soma.t[0]],[`tAParede`,this.soma.t[1]],[`tPontos`,this.pontos.t[0]]],t=>{this.laminas(t,e.n),t.u(`recorte`,...n),t.u(`janela`,...o.janela),t.u(`tela`,s.w,s.h),t.u(`quadroUv`,o.quadro.x/o.visor.w,o.quadro.y/o.visor.h,o.quadro.w/o.visor.w,o.quadro.h/o.visor.h),t.u(`k`,i),t.u(`foco`,e.foco),t.u(`kParede`,i*Math.abs(y-e.foco)),t.u(`acumulado`,Math.min(1,this.passo/8)),t.u(`ganho`,e.ganho),t.u(`iso`,e.iso),t.u(`semente`,r),t.u(`cortina`,a?e.cortina:0),t.u(`abertura`,e.n),t.u(`mostraLinha`,a?e.linha:0),t.u(`meia`,ie(e.n,e.foco)),t.u(`visor`,+!!a),t.u(`mostraOrbita`,a?e.mostraOrbita:0),t.u(`escalaPx`,s.h/o.visor.h),t.u(`mira`,e.mira.x,e.mira.y,23*(s.h/o.visor.h),a?e.mira.forca:0),t.u(`miraErro`,(e.mira.r-e.foco)*.022,0),t.u(`lamp`,d,f,l,0),t.u(`lampR`,.017*(1.4/(1.4-.375*c.z))),t.u(`orbita`,p,m,o.orbita.a*e.zoom,o.orbita.b*e.zoom),t.u(`orbitaInc`,o.orbita.inclina*e.zoom)})}fotografar(e,t,n=720){let r=this.gl,i=this.m.quadro,a=this.m.visor,s=n/Math.max(i.w,i.h),c=Math.round(i.w*s),l=Math.round(i.h*s),u=o(r,c,l,[`tela`]),d=new Uint8ClampedArray(c*l*4);this.revelar(e,u,[i.x/a.w,i.y/a.h,i.w/a.w,i.h/a.h],t,C(e.n,e.foco)/2*(this.cena.h/this.m.janela[3]),!1),r.readPixels(0,0,c,l,r.RGBA,r.UNSIGNED_BYTE,d),u.soltar();let f=document.createElement(`canvas`);return f.width=c,f.height=l,f.getContext(`2d`).putImageData(new ImageData(d,c,l),0,0),f}esquecer(){this.cena=this.meio=this.soma=this.pontos=void 0,this.grava=null}destruir(){this.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.tela.width=this.tela.height=1}},F=.84,se=.42,ce=4.18879;function le(e,n,r,i){let a=t.saida();if(!a)return;let{contexto:o,destino:s}=a,c=o.currentTime+e,l=o.createBuffer(1,Math.ceil(o.sampleRate*r),o.sampleRate),u=l.getChannelData(0);for(let e=0;e<u.length;e++)u[e]=(Math.random()*2-1)*(1-e/u.length)**3;let d=o.createBiquadFilter(),f=o.createGain(),p=o.createBufferSource();d.type=`bandpass`,d.frequency.value=n,d.Q.value=1.1,f.gain.value=i,p.buffer=l,p.connect(d).connect(f).connect(s),p.start(c)}var I={disparar:`Fotografar`,focarEm:`Foco em`,pontos:{rosto:`rosto`,ombro:`ombro`,fundo:`fundo`},visor:`Adriel de perfil num estúdio vermelho, visto pelo visor de uma câmera.`,anel:`Abertura do diafragma`,anelFoco:`Distância do foco`,luz:`Posição da luz do estúdio`,folha:`Folha de contato`,vazia:`Quadro ainda sem foto`,voltar:`Voltar a estes ajustes`,nitido:(e,t)=>`nítido de ${e} a ${t} metros`,lados:[`na frente dele`,`na frente, à direita`,`à direita`,`atrás, à direita`,`atrás dele`,`atrás, à esquerda`,`à esquerda`,`na frente, à esquerda`]},L={posicao:0,foco:b.rosto.r,luz:D,fotos:[],escolhida:-1},R=(e,t,n)=>Math.min(n,Math.max(t,e)),z=Math.PI*2,B=[`rosto`,`ombro`,`fundo`],ue=e=>e.toFixed(2).replace(`.`,`,`),de=`
<div class="foto-topo"><h3 class="foto-titulo">${e.foto.titulo}</h3><p class="foto-texto">${e.foto.texto}</p></div>
<div class="foto-palco">
  <canvas class="foto-tela" aria-hidden="true"></canvas>
  <div class="foto-visor">
    <div class="foto-alvo" role="img" aria-label="${I.visor}"></div>
    <svg class="foto-linhas" aria-hidden="true"><path/></svg>
    <button type="button" class="foto-luz" role="slider" aria-label="${I.luz}" aria-valuemin="0" aria-valuemax="360"></button>
    <p class="foto-leitura" aria-hidden="true"><b></b><span></span><span></span></p>
  </div>
  <div class="foto-lente">
    <div class="foto-anel foto-anel-foco" role="slider" tabindex="0" aria-label="${I.anelFoco}" aria-valuemin="1.2" aria-valuemax="1.9"></div>
    <div class="foto-anel foto-anel-abertura" role="slider" tabindex="0" aria-label="${I.anel}" aria-valuemin="0" aria-valuemax="7"></div>
  </div>
  <div class="foto-acao">
    <button type="button" class="foto-disparo"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" class="foto-aro"/><circle r="45.5" class="foto-vidro"/><path class="foto-folhas" fill-rule="evenodd"/><path class="foto-fios"/></svg><span>${I.disparar}</span></button>
    <div class="foto-pontos" role="group" aria-label="${I.focarEm}"><span aria-hidden="true">${I.focarEm}</span>${B.map(e=>`<button type="button" data-ponto="${e}">${I.pontos[e]}</button>`).join(``)}</div>
  </div>
  <ol class="foto-folha" aria-label="${I.folha}">${`<li><button type="button" disabled></button></li>`.repeat(6)}</ol>
</div>`,V=async(e,{reduzido:t,toque:n,dpr:r})=>{let i=document.createElement(`div`);i.className=`foto`,i.innerHTML=de,e.dataset.titulo===`nao`&&i.querySelector(`.foto-topo`).remove(),e.replaceChildren(i);let a=e=>i.querySelector(e),o=a(`.foto-palco`),s=a(`.foto-visor`),c=a(`.foto-lente`),l=a(`.foto-alvo`),u=a(`.foto-luz`),d=a(`.foto-disparo`),f=a(`.foto-anel-abertura`),p=a(`.foto-anel-foco`),m=a(`.foto-leitura`),h=a(`.foto-folhas`),ee=a(`.foto-fios`),ne=a(`.foto-linhas path`),g=[...i.querySelectorAll(`.foto-folha button`)],_=[...i.querySelectorAll(`[data-ponto]`)],v;try{v=new oe(a(`.foto-tela`),n?32:48),await Promise.all([v.preparar(),document.fonts.load(`560 20px "Anybody Variable"`).catch(()=>null)])}catch{let e=`./media/`;return i.innerHTML=`<figure class="foto-parada"><img src="${e}perfil-bg.jpg" alt=""><img src="${e}perfil-fg.webp" alt="${I.visor}"><figcaption>${I.visor}</figcaption></figure>`,{ligar(){},desligar(){}}}let C=null,w=null,D=!1,A=0,ae=0,j=.37,M=!0,N=L.posicao,P=L.posicao,B=L.posicao,V=0,H=!1,U=L.foco,W=L.foco,G=0,K=L.luz,q=L.luz,J=0,Y=0,et=0,tt=0,nt=2*Math.log2(x(P)),rt=0,it=0,at=!1,ot=!1,X=0,Z={x:.5,y:.5,r:U,forca:0},st=0,Q=-1,ct=!1,lt=Math.round(P),ut=()=>{let e=x(P);return{n:e,foco:U,luz:K,camX:J,camY:Y,zoom:T(U),ganho:2**R(nt-2*Math.log2(e),-1.4,1.1),iso:E(P).iso,cortina:Q<0?0:Math.min(2,Q),linha:rt,mostraOrbita:it,mira:Z,giroFoco:U*F,giroAbertura:-(P-3.5)*se,marca:ie(e,U)*F}},dt=e=>{let t=o.getBoundingClientRect(),n=e.getBoundingClientRect();return{x:n.left-t.left,y:n.top-t.top,w:n.width,h:n.height}};function en(){let e=dt(s),t=dt(c);if(e.w<40||e.h<40)return;let n=e.w/e.h<1.25,i=n?14:Math.max(20,e.h*.05),l=Math.min(e.h-i*2,(e.w-i*2)*(n?5:2)/(n?4:3)),u=l*(n?4:3)/(n?5:2),d={x:(e.w-u)*(n?.5:.56),y:(e.h-l)/2,w:u,h:l},m=n?Math.max(1.14,.93*(e.h/e.w)):1.1,h=m*e.w/e.h,ee=n?.6:.43;C={largura:o.clientWidth,altura:Math.ceil(Math.max(e.y+e.h,t.y+t.h)),escala:Math.min(r,2),visor:e,lente:t,quadro:d,janela:[ee-h*((d.x+u/2)/e.w),.985-m,h,m],orbita:n?{cx:.585,cy:.47,a:.445,b:.33,inclina:0}:{cx:.56,cy:.5,a:.57,b:.29,inclina:.15}};let g=a(`.foto-tela`);g.style.height=`${C.altura}px`,w=function(e,t,n,r,i){let a=e*(i?.56:.47),o=t<195?[5,14,54,34,38,25,0]:t<215?[6,26,50,34,40,34,0]:[12,40,54,40,48,44,0],s=t-a*.075,c=o.reduce((e,t)=>e+t),l=[0];o.forEach((e,n)=>l.push(n===6?t*2:l[n]+e/c*s));let u=document.createElement(`canvas`);u.width=r?3072:2048,u.height=480;let d=u.getContext(`2d`);d.fillStyle=d.strokeStyle=`#fff`,d.textAlign=`center`,d.textBaseline=`middle`;let f=(e,t)=>{let n=l[e+3]-l[e+2];d.save(),d.beginPath(),d.rect(0,e*160+2,u.width,156),d.clip(),d.setTransform(u.width/(ce*a),0,0,160/n,u.width/2,e*160),t(n),d.restore()},p=(e,t=560)=>d.font=`${t} ${e}px "Anybody Variable", "Instrument Sans Variable", sans-serif`,m=(e,t,n,r=1.5)=>d.fillRect(e-r/2,t,r,n-t);return f(0,e=>{let t=e=>-re(e)*F*a;p(17);for(let n of[1.2,1.3,1.4,1.5,1.6,1.7,1.9])d.fillText(n.toFixed(1).replace(`.`,`,`),t(n),e*.7);d.fillText(`m`,t(1.9)+30,e*.7),p(14.5,480);for(let[t,r]of[[`ombro`,b.ombro],[`rosto`,b.rosto],[`fundo`,b.fundo]])d.fillText(n[t],-(t===`fundo`?y:r.r)*F*a,e*.31)}),f(1,e=>{p(14.5,480);for(let t of[3,5,7]){let n=ie(x(t),.3)*F*a;for(let r of[-1,1])m(r*n,5,e*.36),d.fillText(String(te[t]),r*n,e*.66)}for(let t of[2,4,6])for(let n of[-1,1])m(n*ie(x(t),.3)*F*a,5,e*.28)}),f(2,e=>{p(t<215?23:26,600),te.forEach((t,n)=>{let r=(n-3.5)*se*a;d.fillText(String(t),r,e*.6),m(r,3,e*.2)})}),{raio:a,faixas:l,gravura:u}}(t.w,t.h,I.pontos,t.w>420,t.w>o.clientWidth*.9&&t.w<700),v.medir(C,w);let _=(w.faixas[3]+w.faixas[4])/2/t.h*100;p.style.height=`${_}%`,f.style.top=`${_}%`;let S=Math.min(d.w,d.h)*.16,T=(e,t,n,r,i)=>{let a=i/Math.hypot(n-e,r-t);return`M${e} ${t}L${e+(n-e)*a} ${t+(r-t)*a}M${n} ${r}L${n-(n-e)*a} ${r-(r-t)*a}`},E=d.x,D=d.y,O=d.x+d.w,k=d.y+d.h;ne.setAttribute(`d`,T(E,D,O,D,S*1.6)+T(O,D,O,k,S)+T(O,k,E,k,S*1.6)+T(E,k,E,D,S)),M=!0,$()}let tn=``;function nn(){if(!C)return;let e=x(P),t=R(Math.round(P),0,7),n=E(P),r=Q>=0?1.4142/e*Math.abs(R(1-Q*1.3,-1,1)):1.4142/e,i=O(K,C.orbita),a=k(i.z),o=T(U),s=C.janela,c=.5+(i.x+J*(a-.3)-.5)*o,l=.5+(i.y+Y*(a-.3)-.5)*o;u.style.transform=`translate(${(c-s[0])/s[2]*C.visor.w}px,${(l-s[1])/s[3]*C.visor.h}px)`;let d=function(e){let t=``;for(let n=0;n<9;n++){let r=n/9*z+(1-e)*.9,i=r+z/9,a=47*e,o=Math.cos(r)*a,s=Math.sin(r)*a,c=Math.cos(i)*a-o,l=Math.sin(i)*a-s,u=Math.hypot(c,l),d=u>.01?c/u:-Math.sin(r+z/18),f=u>.01?l/u:Math.cos(r+z/18),p=-(o*d+s*f)+Math.sqrt(Math.max(0,(o*d+s*f)**2-a*a+2116));t+=`M${o.toFixed(2)} ${s.toFixed(2)}L${(o+d*p).toFixed(2)} ${(s+f*p).toFixed(2)}`}return t}(Math.max(0,r));ee.setAttribute(`d`,d);let ne=[];for(let e=0;e<9;e++){let t=e/9*z+(1-r)*.9,n=47*Math.max(0,r);ne.push(`${(Math.cos(t)*n).toFixed(2)} ${(Math.sin(t)*n).toFixed(2)}`)}h.setAttribute(`d`,`M-45.5 0a45.5 45.5 0 1 0 91 0a45.5 45.5 0 1 0-91 0M${ne.join(`L`)}Z`);let g=ie(x(t),U),v=I.nitido(ue(S(U+g)),ue(S(U-g))),y=`${t}|${U.toFixed(2)}|${K.toFixed(2)}`;if(y===tn)return;tn=y,m.children[0].textContent=`f/${te[t]}`,m.children[1].textContent=`1/${n.velocidade}`,m.children[2].textContent=`ISO ${n.iso}`,f.setAttribute(`aria-valuenow`,String(t)),f.setAttribute(`aria-valuetext`,`f/${te[t]}, ${v}`),p.setAttribute(`aria-valuenow`,S(U).toFixed(2)),p.setAttribute(`aria-valuetext`,`${ue(S(U))} metros, ${v}`);let re=(K%z+z)%z;u.setAttribute(`aria-valuenow`,String(Math.round(re/z*360))),u.setAttribute(`aria-valuetext`,I.lados[Math.round(re/z*8)%8]);for(let e of _)e.setAttribute(`aria-pressed`,String(Math.abs(W-b[e.dataset.ponto].r)<.05))}function $(){D&&!A&&(ae=performance.now(),A=requestAnimationFrame(rn))}function rn(e){A=0;let n=R((e-ae)/1e3,.001,.05);ae=e;let r=!1;if(H)P=R(N,0,7)+(N-R(N,0,7))*.18-Math.sin(N*z)*.13;else if(Math.abs(B-P)+Math.abs(V)>.001){if(t)P=B;else for(let e=0;e<4;e++)V+=((B-P)*420-V*27)*(n/4),P+=n/4*V;r=!0}else P=B;let i=R(Math.round(P),0,7);if(i!==lt&&(lt=i,le(0,3400,.012,.25),H&&navigator.vibrate?.(6)),Math.abs(W-U)+Math.abs(G)*.1>6e-4){if(t)U=W;else for(let e=0;e<4;e++)G+=((W-U)*105-G*15.5)*(n/4),U+=n/4*G;X=Math.max(X,.45),r=!0}else U=W,G=0;H&&(X=.6);let a=(e,r,i)=>t||Math.abs(r-e)<4e-4?r:e+(r-e)*(1-Math.exp(-i*n)),s=[K,J,Y,rt,it,nt,Z.forca];K=a(K,q,14),J=a(J,et,5),Y=a(Y,tt,5),X-=n,st-=n,rt=a(rt,+(X>0),X>0?16:5),it=a(it,at||ot?1:0,8),nt=a(nt,2*Math.log2(x(R(P,0,7))),5),Z.forca=a(Z.forca,+(st>0),st>0?30:7),([K,J,Y,rt,it,nt,Z.forca].some((e,t)=>e!==s[t])||X>0||st>0)&&(r=!0),Q>=0&&((Q+=n/.085)>=1.05&&!ct&&(Q=1.05,ct=!0,function(){let e=v.fotografar({...ut(),ganho:1},j);if(L.fotos.length===6&&L.fotos.shift(),L.fotos.push({imagem:e,posicao:R(Math.round(P),0,7),foco:W,luz:q}),L.escolhida=L.fotos.length-1,cn(),t||!C)return;let n=dt(g[L.escolhida].querySelector(`canvas`)),r=C.visor,i=C.quadro,a=document.createElement(`canvas`);a.width=e.width,a.height=e.height,a.getContext(`2d`).drawImage(e,0,0),a.className=`foto-negativo`,Object.assign(a.style,{left:`${n.x}px`,top:`${n.y}px`,width:`${n.w}px`,height:`${n.h}px`}),o.append(a);let s=i.w/n.w,c=r.x+i.x-n.x,l=r.y+i.y-n.y,u=`invert(1) sepia(.55) saturate(.8) brightness(.92)`;e.style.opacity=`0`;let d=a.animate([{transform:`translate(${c}px,${l}px) scale(${s})`,filter:u,easing:`linear`},{transform:`translate(${c}px,${l}px) scale(${s})`,filter:u,offset:.16,easing:`cubic-bezier(0.65, 0.05, 0, 1)`},{transform:`none`,filter:u,offset:.72,easing:`linear`},{transform:`none`,filter:`invert(0) sepia(0) saturate(1) brightness(1)`}],{duration:1500});d.onfinish=d.oncancel=()=>{e.style.opacity=``,a.remove()}}()),Q>=2&&(Q=-1),r=!0),(r||H)&&(j=t?.37:(j+.6180339)%1);let c=v.desenhar(ut(),!r&&!H,j);nn(),L.posicao=R(Math.round(B),0,7),L.foco=W,L.luz=q,M=!1,(r||c||M)&&(A=requestAnimationFrame(rn))}function an(e,t,n){W=R(e,b.fundo.r,1.02),t!==void 0&&n!==void 0&&(Z={x:t,y:n,r:W,forca:0},st=.85),$()}let on=e=>{B=R(e,0,7),X=.8,$()};function sn(e,t){let n=C.janela;return[(e-n[0])/n[2],(t-n[1])/n[3]]}function cn(){g.forEach((e,t)=>{let n=L.fotos[t];if(e.disabled=!n,e.setAttribute(`aria-pressed`,String(t===L.escolhida)),!n)return e.setAttribute(`aria-label`,I.vazia);let r=E(n.posicao),i=`f/${te[n.posicao]} 1/${r.velocidade}`,a=document.createElement(`span`);a.textContent=i,e.replaceChildren(n.imagem,a),e.setAttribute(`aria-label`,`Foto ${t+1}: ${i}, ISO ${r.iso}. ${I.voltar}`)})}l.addEventListener(`click`,e=>{if(!C)return;let t=l.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=(e.clientY-t.top)/t.height,i=T(U),a=C.janela,o=.5+(a[0]+n*a[2]-.5)/i,s=.5+(a[1]+r*a[3]-.5)/i;an(v.profundidade(o,s),n,r)}),!n&&!t&&(s.addEventListener(`pointermove`,e=>{if(at)return;let t=s.getBoundingClientRect();et=((e.clientX-t.left)/t.width-.5)*-.024,tt=((e.clientY-t.top)/t.height-.5)*-.014,$()}),s.addEventListener(`pointerleave`,()=>{et=tt=0,$()}));for(let e of _)e.addEventListener(`click`,()=>{let t=b[e.dataset.ponto],[n,r]=sn(t.x,t.y);an(t.r,n,r)});function ln(e,t,n,r){let i=0,a=0,o=0,s=0,c=0,l=-1,u=t=>{let n=e.getBoundingClientRect();return Math.asin(R((t-n.left-n.width/2)/w.raio,-.98,.98))};e.addEventListener(`pointerdown`,n=>{!n.button&&w&&(l=n.pointerId,e.setPointerCapture(l),i=a=n.clientX,o=n.timeStamp,s=c=0,t(),$())}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==l)return;let t=e.clientX-a;s=s*.6+t/Math.max(4,e.timeStamp-o)*.4,o=e.timeStamp,a=e.clientX,c=Math.max(c,Math.abs(e.clientX-i)),n((e.clientX-i)/w.raio,s),$()});let d=e=>{e.pointerId===l&&(l=-1,r(e.type===`pointerup`&&c<5?u(e.clientX):s,e.type===`pointerup`&&c<5),$())};e.addEventListener(`pointerup`,d),e.addEventListener(`pointercancel`,d)}let un=0;ln(f,()=>{un=N=B,V=0},e=>{H=!0,N=un-e/se},(e,t)=>{let n=H;H=!1,t?on(Math.round(B+e/se)):n&&on(Math.round(R(N,0,7)-R(e*.35,-1.6,1.6)))}),ln(p,()=>{un=W},e=>{W=U=R(un+e/F,b.fundo.r,1.02),G=0,X=.6},(e,t)=>{t&&an(W-e/F)}),f.addEventListener(`keydown`,e=>{let t=Math.round(B),n={ArrowRight:t+1,ArrowUp:t+1,ArrowLeft:t-1,ArrowDown:t-1,Home:0,End:7}[e.key];n!==void 0&&(e.preventDefault(),on(n))}),p.addEventListener(`keydown`,e=>{let t={ArrowRight:-.08,ArrowUp:-.08,ArrowLeft:.08,ArrowDown:.08}[e.key];(t!==void 0||e.key===`Home`||e.key===`End`)&&(e.preventDefault(),an(e.key===`Home`?1:e.key===`End`?b.fundo.r:W+t))});let dn=-1;u.addEventListener(`pointerdown`,e=>{e.button||(dn=e.pointerId,u.setPointerCapture(dn),at=!0,et=tt=0,$())}),u.addEventListener(`pointermove`,e=>{if(e.pointerId!==dn||!C)return;let t=s.getBoundingClientRect(),n=C.janela,r=C.orbita,i=n[0]+(e.clientX-t.left)/t.width*n[2],a=n[1]+(e.clientY-t.top)/t.height*n[3],o=(i-r.cx)/r.a,c=(a-r.cy-r.inclina*R(o,-1,1))/r.b,l=(Math.atan2(o,c)-q)%z;l>Math.PI&&(l-=z),l<-Math.PI&&(l+=z),q+=l,$()});for(let[e,t]of[[`pointerenter`,!0],[`focus`,!0],[`pointerleave`,!1],[`blur`,!1]])u.addEventListener(e,()=>{ot=t,$()});let er=()=>{dn=-1,at=!1,$()};u.addEventListener(`pointerup`,er),u.addEventListener(`pointercancel`,er),u.addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];t&&(e.preventDefault(),q+=Math.PI/12*t,$())}),d.addEventListener(`click`,()=>{Q>=0||(Q=0,ct=!1,le(0,1900,.03,.7),le(.004,420,.05,.6),le(.13,2500,.028,.6),le(.135,520,.06,.45),$())}),g.forEach((e,t)=>e.addEventListener(`click`,()=>{let e=L.fotos[t];e&&(L.escolhida=t,cn(),q=e.luz,on(e.posicao),an(e.foco))}));let tr=a(`.foto-tela`);tr.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),v.perdida=!0}),tr.addEventListener(`webglcontextrestored`,()=>{v.preparar().then(()=>{v.perdida=!1,v.esquecer(),en()})});let nr=new ResizeObserver(en);cn(),en(),v.desenhar(ut(),!1,j),nn(),i.classList.add(`pronta`);let rr={ligar(){D||(D=!0,nr.observe(o),$())},desligar(){D=!1,nr.disconnect(),cancelAnimationFrame(A),A=0,H=at=!1,Q>=0&&(Q=-1)},destruir(){rr.desligar(),v.destruir(),i.remove()}};return rr};export{V as montar};