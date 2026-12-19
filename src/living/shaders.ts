// All materials share the same light, mist and moving cloud field. Palette
// values here are display colours, with the final pass writing directly to sRGB.
const shared = /* glsl */ `
uniform sampler2D grain,shadowField,surfaces,conifers,horizon,orbit;
uniform float dry,valley,alpine;
uniform vec3 winterOrigin;
uniform sampler2D keepDepth,streetDepth;
uniform vec2 streetOrigin;
float streetAO(vec3 pos,vec3 norm){
  vec2 v=(pos.xz-streetOrigin+norm.xz*.23)/108.;
  if(max(abs(v.x),abs(v.y))>.47)return 0.;
  float ao=0.;
  for(int i=0;i<6;i++){
    float a=float(i)*1.047198;
    vec2 d=vec2(cos(a),sin(a));
    float w=clamp(dot(d,norm.xz)+max(norm.y,0.),0.,1.);
    float h=texture2D(streetDepth,.5+v+d*(.63/108.)).r*128.-pos.y;
    float b=texture2D(streetDepth,.5+v+d*(2.9/108.)).r*128.-pos.y;
    ao+=w*(.55*smoothstep(.3,1.6,h)+.45*smoothstep(1.,5.,b));
  }
  return clamp(ao/(1.9+4.1*max(0.,norm.y)),0.,1.);
}
float keepAO(vec3 pos,vec3 norm){
  vec2 uv=(pos.xz-winterOrigin.xz+norm.xz*.16)/80.+.5;
  float ao=0.;
  for(int i=0;i<8;i++){
    float angle=float(i)*.785398;
    vec2 v=vec2(cos(angle),sin(angle));
    float weight=clamp(dot(v,norm.xz)+max(norm.y,0.),0.,1.);
    float a=texture2D(keepDepth,uv+v*(.54/80.)).r*48.-pos.y;
    float b=texture2D(keepDepth,uv+v*(2.6/80.)).r*48.-pos.y;
    ao+=weight*(.54*smoothstep(.17,1.4,a)+.46*smoothstep(.6,4.,b));
  }
  return min(1.,ao/(2.55+max(norm.y,0.)*5.45));
}
uniform float time, rise, lightLevel, night, range, cold, dusk;
uniform vec3 haze, sun;
varying vec3 p;
float n(vec2 uv){return texture2D(grain,uv/256.).r;}
float fbm(vec2 uv){
  return .53*n(uv)+.28*n(uv*2.17)+.13*n(uv*4.09)+.06*n(uv*8.3);
}
float clouds(vec2 q){return smoothstep(.42,.78,fbm(q*.008+vec2(time*.028,0.)));}
// The distant ridge is part of the environment. Fade to open sky outside
// the northern mountains, and use the same horizon for distant geometry.
vec3 skyline(vec3 v){
  float a=atan(v.x,-v.z)/3.141593+.39;
  float northern=smoothstep(.06,.4,alpine);
  float y=mix(.76,.41,northern)+v.y*1.35+dry*.003*sin(v.x*143.+time*2.);
  vec3 photo=texture2D(horizon,vec2(a,y)).rgb;
  photo*=mix(vec3(1.),vec3(.18,.24,.39),night)*mix(vec3(1.),vec3(1.18,.8,.57),dusk);
  return mix(haze,photo,smoothstep(-.23-northern*.26,-.065-northern*.14,v.y));
}
vec3 atmosphere(vec3 c){
  float d=distance(p,cameraPosition);
  float local=1.-smoothstep(350.,1250.,range);
  float fog=clamp((d-range*.97)/(range*.59+58.),0.,1.);
  fog=mix(fog*fog, pow(fog,.8),local);
  float mist=clouds(p.xz*.69+time*.27)*(.08+cold*.15);
  mist+=valley*.65*clouds(p.xz*1.8+time*1.48)*(1.-smoothstep(15.,32.,p.y));
  vec3 air=haze;
  if(local>0.&&fog>.05){
    vec3 v=normalize(p-cameraPosition);
    air=mix(haze,skyline(v),local*smoothstep(.1,.93,fog)*smoothstep(-.38,-.035,v.y));
  }
  return mix(c,air,min(1.,fog+mist*.6+.015));
}
vec3 shade(vec3 c,vec3 norm,float ao) {
  vec3 dir=normalize(vec3(-1.,.94-.45*dusk,-.65));
  float diffuse=max(0.,dot(norm,dir))*(1.-ao*.74);
  vec2 uv=(p.xz+p.y*vec2(1.22,.78))/vec2(1600.,1066.66667);
  float diff=texture2D(shadowField,uv).r*255.-p.y;
  float occlusion=smoothstep(1.,3.,diff)*smoothstep(.68,1.,rise);
  float shadow=(1.-.53*clouds(p.xz))*(1.-occlusion*.89);
  ao=max(ao,occlusion*.85);
  vec3 ambient=mix(vec3(.36,.41,.49),vec3(.21,.32,.49),night);
  return c*(ambient*(1.-ao*.3)+sun*diffuse*shadow*.99)*lightLevel;
}
`

export const groundVertex = /* glsl */ `
varying vec3 p, norm;
varying vec4 field;
attribute vec4 biome;
uniform float rise;
void main(){
  field=biome;
  norm=normal;
  p=position;
  float phase=clamp((rise-(position.x*.55+position.z*.45)/3600.)*1.8,0.,1.);
  p.y*=smoothstep(0.,1.,phase);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`

export const groundFragment =
  shared +
  /* glsl */ `
varying vec3 norm;
varying vec4 field;
uniform sampler2D lines,domains,oldDomains,parchment;
uniform float roads, shift;
vec3 rockSample(vec2 coords,vec2 tile){
  vec2 local=abs(fract(coords*.5)*2.-1.);
  return texture2D(surfaces,tile+.01+local*.48).rgb;
}
void main(){
  vec2 uv=vec2(p.x/1600.,1.-p.z/1066.66667);
  float snowZone=(uv.y-.575)*6.4;
  vec2 q=p.xz;
  float grit=fbm(q*.74);
  float f=fbm(q*.064)*.77+grit*.32-.05;
  vec3 grass=mix(vec3(.15,.235,.19),vec3(.55,.545,.315),smoothstep(.22,.78,field.b*.62+f*.38));
  vec3 earth=mix(grass,vec3(.76,.48,.25),(1.-smoothstep(.07,.32,uv.y+f*.09)));
  if(p.x>700.) {
    earth=mix(vec3(.39,.38,.22),vec3(.79,.56,.32),smoothstep(.22,.77,f*.54+field.b*.46));
    earth=mix(earth,grass,smoothstep(.48,.85,uv.y));
    earth=mix(earth,vec3(.22,.17,.16),(1.-smoothstep(45.,155.,distance(q,vec2(1023.,789.))+f*40.)));
  }
  vec3 normal=normalize(norm+vec3(grit-.5,0.,n(q*.56)-.5)*.5);
  float steep=1.-normal.y;
  vec3 rock=mix(vec3(.26,.24,.21),vec3(.66,.58,.45),f);
  vec3 c=mix(earth,rock,smoothstep(.18,.64,steep+field.x*.48));
  vec2 groundUV=q+vec2(3.6*f+grit,4.*f);
  vec2 cliff=vec2(q.x+q.y*.53,p.y*.86-q.y*.31+q.x*.27);
  vec3 mineral=rockSample(cliff*.043,vec2(0.,.5));
  vec3 meadow=rockSample(groundUV*.045,vec2(.5,.5));
  vec3 dune=rockSample(groundUV*.015,vec2(.5,0.));
  float arid=max(1.-smoothstep(.13,.31,uv.y),step(690.,p.x)*(1.-smoothstep(.42,.72,uv.y)));
  float crag=smoothstep(.12,.59,steep+field.x*.43);
  vec3 plant=mix(meadow*vec3(.93,1.16,1.16),dune,arid);
  vec3 albedo=mix(plant,mineral*vec3(1.17,1.07,.98),crag);
  c=mix(c,albedo,.67);
  float snow=smoothstep(.32,.76, min(1.1,snowZone)*step(p.x,670.)+p.y*.012+f*.55-steep*.85-.24);
  float slush=dot(mineral,vec3(.333));
  vec3 ice=vec3(.83,.88,.91)*(.68+slush*.79);
  c=mix(c,ice,snow);
  c*=.76+.43*rockSample(groundUV*.0054,vec2(.5,0.)).r;
  c=mix(c,vec3(.26,.22,.19)*(.74+slush),(1.-smoothstep(12.,98.,length(q-vec2(1023.,789.)))));
  c*=.73+.36*f+.14*grit;
  float farView=smoothstep(220.,1190.,range);
  vec3 photo=texture2D(orbit,uv).rgb;
  float dryLand=smoothstep(-.12,.08,photo.r-photo.b+.11);
  c=mix(c,photo,.84*farView*dryLand);
  c=mix(vec3(.45,.39,.29)*(.6+mineral.r),c,smoothstep(0.,4.,p.y));
  vec3 ink=texture2D(lines,uv+.00038*vec2(grit-.5,n(q*.6)-.5)).rgb;
  c=mix(c,vec3(.38,.335,.255)*(.73+grit*.45),ink.r*roads*.46*smoothstep(5.,10.,p.y));
  c=mix(c,mix(vec3(.09,.35,.43),vec3(.46,.76,.78),n(q*.44+time*.65)),ink.b*.71*smoothstep(3.,10.,p.y));
  vec2 wf=q-winterOrigin.xz;
  float vicinity=(1.-smoothstep(28.,58.,length(wf)))*(1.-farView);
  if(vicinity>0.){
    float track=abs(wf.x+max(0.,wf.y-15.)*.12+.16*sin(wf.y*.43));
    float dirt=fbm(q*5.14);
    float aisle=(1.-smoothstep(.76,1.43,track+1.1*(grit-.5)+.44*(dirt-.5)))*smoothstep(1.,10.,wf.y);
    float rut=1.-smoothstep(.04,.14,abs(track-.59));
    vec3 powder=vec3(.77,.82,.89)*(.59+.39*f+.28*grit+.13*dirt);
    powder=mix(powder,c,.49*smoothstep(.55,.73,.43*grit+.42*f+.15*dirt));
    vec3 mud=vec3(.43,.36,.32)*(.36+grit*.76+.41*dirt)*(.97-.24*rut);
    float scatter=rockSample(wf*.48+grit*.075,vec2(.0,.5)).r;
    float yard=1.-smoothstep(1.25,3.05,length((wf-vec2(3.4,11.4))*vec2(.77,1.)));
    aisle=max(aisle,yard*smoothstep(.29,.69,dirt*.55+grit*.15+scatter*.5));
    powder*=.71+.65*scatter;
    mud*=.57+.99*scatter;
    c=mix(c,mix(powder,mud,aisle),vicinity);
    if(abs(wf.x)<35.&&abs(wf.y)<22.)c*=1.-.72*keepAO(p,normal)*smoothstep(.38,1.,rise);
  }
  if(range<320.)c*=1.-.54*streetAO(p,normal)*smoothstep(.5,1.,rise);
  vec4 realm=mix(texture2D(oldDomains,uv),texture2D(domains,uv),shift);
  c=mix(c,realm.rgb,realm.a*(.92+.08*sin(time*2.+q.x*.05)));
  c=mix(shade(c,normal,field.w),c*lightLevel*mix(vec3(.88,.91,.96),sun,0.5),farView*.39);
  if(dry>.03)c+=vec3(.1,.06,.018)*dry*sin(1.2*time+q.y*.24+n(q*.2+time*.35)*5.)*.27*lightLevel;
  c=atmosphere(c);
  if(rise<1.){
    float wave=rise*1.72-dot(p.xz,vec2(.55,.45))/1800.+.12*(f-.5);
    c=mix(texture2D(parchment,uv).rgb,c,smoothstep(.0,.41,wave));
    c+=vec3(.37,.24,.088)*(1.-smoothstep(.0,.034,abs(wave-.17)));
  }
  gl_FragColor=vec4(c,1.);
}`

export const simpleVertex = /* glsl */ `
varying vec3 p;
void main(){
  p=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`

export const oceanFragment =
  shared +
  /* glsl */ `
uniform sampler2D coast;
void main(){
  vec3 v=normalize(cameraPosition-p);
  vec2 q=p.xz;
  vec2 uv=q/vec2(1600.,1066.66667);
  float t=time*.42;
  vec2 w=vec2(q.x*.34,q.y*1.45);
  float a=n(w+vec2(t*.58,t))-.5;
  float b=n(w*.46+vec2(-t,t*.47))-.5;
  float f=fbm(q*.049+t*.04);
  float edge=texture2D(coast,uv).r;
  float ripple=a+b*.55+(f-.5)*.65;
  vec3 normal=normalize(vec3(b*.29,1.,ripple*.28));
  vec3 dir=normalize(vec3(-.38,.64,-1.));
  float glint=pow(max(dot(reflect(-v,normal),dir),0.),65.);
  vec3 sea=mix(vec3(.035,.112,.153),vec3(.13,.32,.36),f*.68+edge*.68);
  sea*=1.-clouds(q)*.4;
  sea+=vec3(.08,.21,.23)*ripple*.27;
  sea+=smoothstep(.5,1.01,edge*.79+ripple*.31+sin(edge*32.-time*1.5)*.13)*vec3(.44,.51,.49);
  vec3 shoals=texture2D(orbit,vec2(uv.x,1.-uv.y)).rgb;
  float coastal=smoothstep(.05,.2,shoals.b-shoals.r);
  sea=mix(sea,shoals,.65*smoothstep(260.,1280.,range)*coastal);
  float fine=n(q*vec2(3.3,12.)+vec2(t,t*.82))-.5;
  sea+=vec3(.07,.097,.1)*fine*(1.-smoothstep(150.,580.,range));
  sea*=lightLevel*.88;
  sea+=glint*(1.-.72*edge)*mix(sun,vec3(.57,.78,1.),night)*(.52+.6*ripple);
  float fresnel=pow(clamp(1.-v.y,0.,1.),3.);
  vec3 reflected=skyline(reflect(-v,normalize(normal+vec3(0.,0.,fine*.12))));
  sea=mix(sea,mix(haze,reflected,.71),fresnel*.76);
  vec3 c=atmosphere(sea);
  gl_FragColor=vec4(c,smoothstep(.08,.72,rise));
}`

export const townVertex = /* glsl */ `
attribute vec4 pigment;
attribute float base;
attribute vec2 anchor;
uniform vec2 center;
uniform float range;
varying vec4 tint;
varying vec3 p;
uniform float rise,time;
void main(){
  tint=pigment;
  p=position;
  float build=smoothstep(.32+.27*fract(base*.71),1.,rise);
  p.y=base*rise+(position.y-base)*build;
  if(tint.a==8.){
    p.z+=(1.-tint.y)*(.16+sin(5.*time+7.*tint.x-3.*tint.y)*.12+.052*cos(16.*tint.x+time));
    p.x+=(1.-tint.y)*.08*sin(3.*time+tint.y);
  }
  if(tint.a==10.)p.x+=.052*sin(time*1.3+position.z*3.)*tint.y;
  if(tint.a==9.)p.x+=.051*sin(time*7.+position.y*4.);
  if(tint.a>=0.){
    float scale=1.-.69*smoothstep(48.,102.,distance(center,anchor))*(1.-smoothstep(220.,600.,range));
    p.xz=anchor+(p.xz-anchor)*scale;
    p.y=base*rise+(p.y-base*rise)*scale;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
export const townFragment =
  shared +
  /* glsl */ `
varying vec4 tint;
uniform sampler2D stonework,architecture,banners;
vec3 tile(vec2 coord,vec2 offset,sampler2D sheet){
  return texture2D(sheet,offset+.009+abs(fract(coord)*2.-1.)*.482).rgb;
}
void main(){
  vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
  float kind=tint.a;
  vec2 plane=abs(norm.x)>.72?p.zy:p.xy;
  if(abs(norm.y)>.76)plane=p.xz;
  float wear=fbm(p.xz*.39+p.y*.12);
  float grit=n(plane*9.);
  float up=max(norm.y,0.);
  vec3 paint=tint.rgb;
  float near=1.-smoothstep(176.,460.,range);
  float metal=0.;
  if(kind==0.&&paint.g>paint.r&&paint.b>paint.r&&p.x>805.&&p.x<856.&&p.z<230.)kind=5.;
  if(kind<-.5){
    vec2 uv=plane*vec2(.019,.013)+vec2(.03*wear,.018*grit);
    vec3 ice=tile(uv,vec2(0.),architecture);
    paint=ice*vec3(.87,1.,1.1)*(.58+.54*wear+.22*grit);
    paint+=.16*smoothstep(20.,36.,p.y)+.15*up;
  }else if(kind<.5){
    vec2 st=plane*vec2(.13,.18);
    vec3 grey=tile(st,vec2(0.,.5),stonework);
    vec3 limestone=tile(st*.85,vec2(.5),architecture);
    float warm=smoothstep(.44,.84,paint.r);
    float luma=mix(.39+1.64*grey.r,.39+.94*limestone.g,warm);
    float stains=n(vec2(plane.x*1.6,p.y*.18));
    float crust=fbm(plane*vec2(1.84,.38)+.49*wear);
    float washed=.59+.32*wear+.32*stains+.21*(crust-.5);
    paint*=mix(.91,luma*washed,near);
    paint=mix(paint,paint*vec3(.65,.73,.57),smoothstep(.58,.78,crust)*near);
    norm=normalize(norm+vec3(.14,.22,-.1)*(luma-.93));
  }else if(kind<1.5){
    float flicker=.79+.12*sin(3.*time+floor(p.x*6.))+.11*grit;
    float light=step(.23,n(floor(plane*.76)))*(.21+.68*dusk+.88*night);
    gl_FragColor=vec4(atmosphere(mix(vec3(.095,.078,.063),vec3(1.42,.74,.19)*flicker,min(1.,light))),1.);return;
  }else if(kind<2.5){
    vec2 st=vec2(abs(norm.x)>.6?p.z:p.x,p.y)*.093;
    vec3 roof=tile(st,vec2(0.,.5),architecture);
    paint*=.47+1.19*dot(roof,vec3(.44,.36,.2));
  }else if(kind<3.5){
    paint*=.41+1.61*tile(plane*.24,vec2(.5),stonework).r;
  }else if(kind<4.5){
    paint*=.29+1.35*tile(plane*.043+.076*wear,vec2(0.,.5),surfaces).r;
    paint*=.72+.52*wear;
  }else if(kind<5.5){
    vec3 bronze=tile(plane*.13,vec2(.5,0.),architecture);
    paint*=.56+1.13*bronze.g;
    metal=.37;
  }else if(kind<6.5){
    paint*=.46+grit*.49+.68*wear;
  }else if(kind<7.5)paint*=.8+grit*.29;
  else if(kind<8.5){
    vec2 uv=vec2(mod(floor(tint.z+.5),5.),floor((tint.z+.5)/5.));
    vec2 coord=uv+vec2(tint.x,1.-tint.y)*.985+.007;
    paint=texture2D(banners,vec2(0.,1.)+coord*vec2(204.,-204.)/1024.).rgb;
    paint*=.89+.17*sin(12.*tint.x)+.08*grit;
  }else{
    if(kind<9.5){
      gl_FragColor=vec4(1.,.46+.39*grit,.066,1.);return;
    }
    vec3 leaves=texture2D(stonework,vec2(.504,.004)+.492*tint.xy).rgb;
    if(leaves.r<.084)discard;
    paint=tint.z>.75?leaves*1.31:leaves.r*mix(vec3(.8,1.14,.43),vec3(.49,.83,.62),tint.z*2.);
    if(tint.z<.75)paint=mix(paint,vec3(.73,.8,.84),cold*.51*grit);
    paint*=.75+.47*wear;
    norm=normalize(vec3(-.27,.84,.5));
  }
  float frost=smoothstep(.12,.52,cold)*near;
  if(kind<7.5&&kind>-.5)paint=mix(paint,vec3(.84,.88,.94)*(.68+.54*wear),frost*smoothstep(.42,.88,up+wear*.24));
  float ao=range<320.?streetAO(p,norm):0.;
  vec3 c=shade(paint,norm,ao*.29);
  vec3 bounce=mix(vec3(.48,.48,.51),vec3(.19,.24,.34),night);
  c+=paint*bounce*(.42+.62*max(dot(norm,normalize(vec3(-1.,.56,.72))),0.))*lightLevel;
  c*=1.-.43*ao;
  if(kind<-.5)c+=vec3(.12,.14,.19)*wear*lightLevel;
  vec3 halfVector=normalize(normalize(cameraPosition-p)+normalize(vec3(-1.,.86,-.52)));
  c+=metal*sun*pow(max(dot(halfVector,norm),0.),23.)*lightLevel;
  gl_FragColor=vec4(atmosphere(c),1.);
}`

export const skyFragment =
  shared +
  /* glsl */ `
void main(){
  vec3 v=normalize(p-cameraPosition);
  vec2 q=v.xy*450.+v.z*90.;
  float star=step(.985,n(floor(q)+.5))*(1.-smoothstep(.02,.34,length(fract(q)-.5)));
  vec3 c=mix(skyline(v),vec3(.022,.045,.12)*lightLevel,smoothstep(.28,.78,v.y));
  c+=star*night*smoothstep(-.04,.09,v.y);
  gl_FragColor=vec4(c,1.);
}`

export const cloudFragment =
  shared +
  /* glsl */ `
void main(){
  vec2 uv=p.xz*vec2(.006,.014)+vec2(time*.026,.0);
  float layer=fbm(uv+fbm(uv*2.6)*.95);
  float feather=fbm(uv*3.7-vec2(time*.024,0.));
  float cloud=smoothstep(.57,.88,layer+.19*(feather-.5));
  vec3 c=mix(haze,sun,feather*.88)*lightLevel;
  float alpha=smoothstep(280.,1000.,range)*cloud*rise*.69;
  gl_FragColor=vec4(c,alpha);
}`

export const forestFragment =
  shared +
  /* glsl */ `
varying vec2 needles;
void main(){
  vec4 tree=texture2D(conifers,needles);
  tree.a*=1.-smoothstep(915.,1480.,range);
  if(tree.a<.41)discard;
  float evergreen=smoothstep(390.,540.,p.z);
  vec3 c=tree.rgb*mix(vec3(.91,1.,1.02),vec3(.87,1.,.77),evergreen);
  if(p.x>700.)c*=vec3(1.57,.82,.57);
  else if(p.z<414.)c=mix(c,vec3(dot(c,vec3(.37))),.66);
  c*=.66+needles.y*.5;
  vec3 shadow=shade(c,normalize(vec3(-.23,.7,.08)),0.);
  gl_FragColor=vec4(atmosphere(shadow),1.);
}`

// The positions come from actual window openings and chimney caps.
export const hearthVertex = /* glsl */ `
uniform float time,viewport,range,night,dusk;
uniform vec2 center;
varying float opacity;
void main(){
  vec3 q=position;
  float seed=fract(position.x*17.1+position.z*.78);
  opacity=1.-smoothstep(22.,39.,distance(q.xz,center));
  #ifdef SMOKE
    float age=fract(time*.105+seed);
    q+=vec3(age*age*5.,age*11.,sin(age*6.+seed)*age);
    opacity*=sin(age*3.14)*.32;
    float size=2.+age*9.;
  #else
    opacity*=(.73+.27*sin(seed*79.+time*3.))*(.26+.55*night+.3*dusk);
    float size=1.6+seed*1.7;
  #endif
  vec4 eye=viewMatrix*vec4(q,1.);
  eye.z+=.48;
  gl_PointSize=clamp(size*viewport/max(1.,-eye.z),1.,196.);
  gl_Position=projectionMatrix*eye;
}`
export const hearthFragment = /* glsl */ `
uniform float night,time;
uniform sampler2D grain;
varying float opacity;
void main(){
  vec2 v=gl_PointCoord-.5;
  float dist=length(v);
  #ifdef SMOKE
    float noise=texture2D(grain,(v*7.+time*.39)/256.).r;
    float density=(1.-smoothstep(0.,.45,dist))*(.32+.68*noise);
    gl_FragColor=vec4(mix(vec3(.68,.69,.7),vec3(.23,.28,.37),night),opacity*density);
  #else
    float glow=exp(-dist*11.)+exp(-dist*36.)*1.5;
    gl_FragColor=vec4(1.,.46,.13,opacity*glow);
  #endif
}`

export const winterVertex = /* glsl */ `
attribute vec4 finish;
varying vec4 mat;
varying vec3 p;
uniform float rise,time;
uniform vec3 winterOrigin;
void main(){
  p=position;
  mat=finish;
  if(mat.x==8.){
    float hem=1.-mat.w;
    p.z+=hem*(.18+.105*sin(4.*time+mat.z*7.-mat.w*4.)+.06*cos(mat.z*13.+time));
    p.x+=hem*.081*sin(3.*time+mat.w*1.9);
  }
  if(mat.x==7.)p.x+=.08*sin(p.z*2.+time*2.);
  if(mat.x==10.)p.x+=mat.w*.061*sin(6.*time+p.y*4.);
  p.y=winterOrigin.y*rise+(p.y-winterOrigin.y)*smoothstep(.35,1.,rise);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`

export const winterFragment =
  shared +
  /* glsl */ `
varying vec4 mat;
uniform sampler2D heraldry,stonework;
void main(){
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
  vec3 local=p-winterOrigin;
  vec2 coord=mat.zw;
  float over=normal.y;
  float mottling=fbm(p.xy*.36+p.z*.19);
  float speck=n(p.xz*5.+p.y*4.);
  float light=mat.y;
  float height=local.y;
  float damp=.54+.46*smoothstep(-.29,1.6,height-.83*mottling);
  float frost=smoothstep(.48,.95,over);
  vec3 color;
  if(mat.x<.5){
    // World-space horizontal mortar courses with worn irregular stone faces.
    vec2 st=vec2(abs(normal.x)>.72?p.z:p.x,p.y);
    vec2 tex=abs(fract(st*vec2(.258,.32))*2.-1.);
    vec3 stone=texture2D(stonework,vec2(.008,.508)+tex*.484).rgb;
    float row=p.y*5.8+.086*(speck-.5);
    float gap=min(fract(row),1.-fract(row));
    float density=1.-smoothstep(.32,1.,fwidth(row));
    float seam=1.-density*.26*(1.-smoothstep(.015,.082,gap));
    float salt=n(vec2(floor(st.x*2.4+n(vec2(floor(row),.3))*7.),floor(row)));
    float grit=dot(stone,vec3(.33));
    color=(stone*1.31+vec3(.13,.12,.115))*(.74+.35*mottling+.15*salt)*damp*seam;
    color*=.84+.25*n(vec2(st.x*2.,height*.28));
    float rubble=1.-smoothstep(.01,.46,height-.19*speck);
    color=mix(color,vec3(.6,.65,.71),rubble*.62);
    color=mix(color,vec3(.85,.89,.95),frost*.87);
    normal=normalize(normal+.33*(grit-.46)*vec3(.78,1.,-.44));
  }else if(mat.x<1.5){
    float board=.7+.27*n(vec2(floor(coord.x*6.),floor(height*.62)));
    vec2 plank=abs(fract(coord*vec2(.39,.34))*2.-1.);
    color=texture2D(stonework,vec2(.506)+plank*.487).rgb*board*(.94+.63*mottling);
  }else if(mat.x<2.5)color=vec3(.18,.19,.215)*(.83+speck*.4);
  else if(mat.x<3.5){
    float exposed=smoothstep(.51,.72,mottling*.72+.28*speck);
    float crust=fbm(5.*p.xz+.85*p.y);
    color=mix(vec3(.79,.84,.92),vec3(.29,.32,.37),.55*exposed)*(.66+.14*mottling+speck*.11+.25*crust);
    color*=.85+.15*smoothstep(.1,.4,over);
  }else if(mat.x<4.5)color=vec3(.7,.38,.11);
  else if(mat.x<5.5)color=vec3(.135,.11,.102);
  else if(mat.x<6.5){
    vec2 st=abs(fract(vec2(local.x+local.z*.56,local.y*.34))*2.-1.);
    float bark=texture2D(stonework,vec2(.506)+st*.487).r;
    color=vec3(1.08,1.02,.92)*(.42+.82*bark+.26*mottling);
    // Deep eye sockets, a long cut mouth and streaks of red sap in the bark.
    if(local.z>.31&&height<2.8){
      vec2 face=vec2(local.x+22.21,height-1.94)+.036*(bark-.4);
      float cheek=abs(face.x);
      float eyes=length(vec2((cheek-.174)*.71,face.y-.14+.21*cheek));
      float mouth=length(vec2(.48*face.x,face.y+.54+1.9*face.x*face.x));
      float cut=1.-smoothstep(.044,.098,min(eyes,mouth));
      float sap=(1.-smoothstep(.003,.031,abs(cheek-.18+.01*sin(face.y*14.))))*smoothstep(-.55,.01,face.y)*step(face.y,.08);
      color=mix(color,vec3(.33,.034,.027),max(cut,sap));
      color*=.35+.65*smoothstep(.01,.058,min(eyes,mouth));
    }
  }
  else if(mat.x<7.5){
    color=texture2D(stonework,vec2(.504,.004)+.492*coord).rgb;
    if(color.r<.078)discard;
    color*=1.26;
  }
  else if(mat.x<8.5){
    vec2 uv=vec2((mat.z-.5)*.92+.5,(mat.w-.56)*1.45+.62);
    vec4 seal=texture2D(heraldry,uv);
    float hem=smoothstep(.019,.04,min(mat.z,1.-mat.z));
    color=mix(vec3(.14,.13,.11),seal.rgb,hem)*(.72+.18*speck+.11*cos(mat.z*17.));
    if(mat.w<.12*abs(mat.z*2.-1.))discard;
  }else if(mat.x>10.5){
    color=texture2D(stonework,.004+.492*coord).rgb;
    if(color.r<.08)discard;
  }else color=vec3(.071,.062,.049);
  float contact=keepAO(p,normal);
  vec3 c=shade(color,normal,.25*contact);
  float sky=.22+.19*max(normal.y,0.);
  c+=color*mix(vec3(.46,.56,.68),vec3(.23,.32,.49),night)*sky;
  c+=color*sun*max(0.,dot(normal,normalize(vec3(-.88,.5,.55))))*.32*lightLevel;
  c*=light*(1.-contact*.47);
  float lamps=.31+.69*min(1.,dusk+night);
  if(mat.x==4.){
    float glow=.63+.26*sin(height*8.57+local.x)+.13*speck;
    c=mix(vec3(.105,.105,.104),vec3(1.45,.69,.17),lamps*light*glow);
  }
  if(mat.x==10.){
    float y=coord.y;
    float t=time*2.64;
    float grainFire=fbm(coord*vec2(6.,3.)-vec2(0.,t)+floor(p.x));
    float wave=(grainFire-.5)*(.13+.64*y)+.067*sin(6.*y-t);
    float plume=1.-abs(coord.x-.5+wave)*1.92-y*.72-.24*y*y;
    float hot=plume+(grainFire-.53)*.54;
    if(hot<.23)discard;
    c=mix(vec3(1.,.22,.024),vec3(1.49,.83,.24),smoothstep(.28,.49,hot));
    c=mix(c,vec3(1.56,1.33,.79),smoothstep(.57,.96,hot));
  }
  if(mat.x==7.)c+=color*.23*light*lightLevel;
  vec3 d=vec3(abs(local.x)-1.16,height-1.7,local.z-16.68);
  vec3 nearDoor=vec3(abs(local.x+.6)-1.22,height-1.85,local.z+2.22);
  float torchlight=min(dot(d,d),dot(nearDoor,nearDoor));
  c+=vec3(1.,.42,.087)*(.83+.15*sin(time*9.))*.79/(1.+3.5*torchlight);
  gl_FragColor=vec4(atmosphere(c),1.);
}`
