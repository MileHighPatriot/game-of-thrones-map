import{G as e,It as t,L as n,Nt as r,Ot as i,Pt as a,T as o,Z as s,_t as c,bt as l,c as u,ct as d,f,gt as p,h as m,ht as h,it as g,l as _,ot as v,q as y,rt as b,s as x,t as ee,w as S,wt as C,y as te,yt as w}from"./three.module-BisJOpFa.js";import{a as T,i as E}from"./houses-EUG_7tJQ.js";import{t as ne}from"./motion-DwTl0Ytj.js";import{a as D,c as O,d as k,f as A,i as j,l as re,m as M,n as ie,o as ae,p as oe,r as se,s as ce,t as le,u as ue}from"./AtlasPage-BTKommsf.js";var N=A,P=N*oe/M,F=e=>P*(1-e/900),I=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),L=e=>I(e)**2*(3-2*I(e));function de(e){return()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296}var fe=de(813),R=Float32Array.from({length:65536},fe);function z(e,t){let n=Math.floor(e),r=Math.floor(t),i=L(e-n),a=L(t-r),o=(r&255)*256,s=(r+1&255)*256,c=n&255,l=n+1&255;return(R[o+c]*(1-i)+R[o+l]*i)*(1-a)+(R[s+c]*(1-i)+R[s+l]*i)*a}var B=[`M95 836L265 854 429 823 500 831 558 783 516 725 552 677 560 625 517 603 553 579 531 551 574 577 594 521 535 463 478 456 461 432 528 410 511 350 472 333 537 310 557 259 638 218 571 209 535 170 605 121 653 84 555 90 474 46 421 32 358 68 244 43 339 105 326 157 262 209 183 226 179 283 204 326 149 365 168 418 131 456 202 508 159 553 185 574 135 623 162 684 214 694 107 708 149 714 198 754 102 770Z`,`M802 820L961 851 990 801 1068 812 1107 781 1318 799 1433 759 1452 679 1515 645 1484 601 1557 510 1531 450 1448 391 1498 355 1469 321 1542 239 1474 132 1298 78 1385 172 1328 225 1223 239 1177 280 1148 245 1109 267 1152 184 1098 123 1029 90 1063 141 986 108 928 47 947 147 873 152 860 201 830 258 871 298 903 341 812 380 734 437 729 501 777 554 740 624 807 691 771 725 824 743Z`,`M344 456Q374 472 367 433Q351 414 344 456Z`];function pe(e=1){let t=document.createElement(`canvas`);t.width=N*e,t.height=900*e;let n=t.getContext(`2d`);return n.setTransform(e,0,0,-e,0,t.height),n.lineJoin=n.lineCap=`round`,n}function me(){let e=pe();e.fillStyle=`#f00`;for(let t of B.slice(0,2))e.fill(new Path2D(t));for(let[t,n,r]of[[94,550,22],[132,562,12],[102,635,17],[581,374,19],[550,348,12],[592,248,14],[283,162,16],[846,348,16],[783,410,17],[831,726,28]])e.beginPath(),e.ellipse(t,n,r,r*.84,.4,0,7),e.fill();e.globalCompositeOperation=`destination-out`,e.fill(new Path2D(B[2])),e.globalCompositeOperation=`lighter`;for(let[t,n]of[[`M151 817L268 759 343 804 418 775 493 755`,65],[`M182 661L232 632 195 568 271 536`,46],[`M432 505L492 543 543 519 483 480`,57],[`M166 460L233 478 204 421 251 392`,46],[`M302 211L377 166 488 199 513 160`,40],[`M886 774L993 723 1134 700 1223 744 1377 690 1418 607`,72],[`M923 565L1022 525 1189 494 1363 579`,35],[`M893 244L971 307 1037 255 1080 186`,54],[`M1302 349L1421 306 1463 236`,56]]){e.strokeStyle=`rgb(0,32,0)`;for(let r=1;r<=8;r++)e.lineWidth=r*n/4,e.stroke(new Path2D(t))}for(let t of re){let n=t.id===`winterfell`?42:ue.has(t.id)||t.id===`valyria`?23:10,r=e.createRadialGradient(t.x,t.y,n*.52,t.x,t.y,n*1.55);r.addColorStop(0,`#00f`),r.addColorStop(1,`#0000`),e.fillStyle=r,e.fillRect(t.x-n*2,t.y-n*2,n*4,n*4)}let t=pe(),n=new Path2D(`M271 561 C296 546 342 545 342 512 S366 490 372 469 C378 441 430 445 408 410 Q389 392 445 388 T519 394 M342 507 Q344 490 321 473 C306 455 290 457 275 453 M321 473 C303 498 294 486 271 491 M311 272 Q372 281 429 318 T487 324 Q504 317 529 328`);t.strokeStyle=`#fff`,t.globalAlpha=.125,t.globalCompositeOperation=`lighter`;for(let e=0;e<8;e++)t.lineWidth=7+e*2.6,t.stroke(n);return{mask:e.getImageData(0,0,N,900).data,channels:t.getImageData(0,0,N,900).data}}function he(e){let t=e?768:432,n=t*2/3,r=t+1,i=new v(N,P,t,n);i.rotateX(-Math.PI/2),i.translate(N/2,0,P/2);let a=i.attributes.position,{mask:o,channels:s}=me(),c=new Float32Array(a.count*4),l=(e,t)=>4*(I(Math.round(e),0,N-1)+N*I(Math.round(900-t),0,899));for(let e=0;e<a.count;e++){let t=a.getX(e),n=900-a.getZ(e)*900/P,r=t+(z(t/37,n/37)-.5)*31+(z(n/9,t/9)-.5)*11,i=n+(z(n/43,t/43)-.5)*30+(z(t/11,n/11)-.5)*10,u=l(r,i),d=o[l(t,n)+2]/255,f=o[u+1]/255,p=Math.max(o[u]/255,d),m=0;for(let e=38;e>=3;e*=.5){let a=1-Math.abs(2*z((t+.46*r)/e,(n+.46*i)/e)-1);m+=a*a*(e/38)**.8}let h=z(r/58,i/58)*11+z(r/17,i/17)*4,g=f**1.38*(9+23*m)*(.6+.64*z(t/110,n/110)),_=t>506&&t<562&&n>499&&n<541?55:t<187&&n>436&&n<485?37:0,v=4+h+g+z(t/4,n/4)*1.5;if(a.setY(e,-7+p*(7+v*(1-d)+(12+_)*d)),Math.abs(t-831)<80&&Math.abs(n-726)<70){let r=t-831-(n-726)*.23,i=L((5+L((720-n)/28)*26+L((n-729)/20)*12+z(t/9,n/7)*2+5-Math.abs(r))/6)*L((770-n)/18)*L((n-656)/20);a.setY(e,a.getY(e)*(1-i)-7*i)}let y=s[l(t+z(t/6,n/6)*2-1,n+z(n/8,t/8)*2-1)+3]/255;if(y>0&&a.setY(e,a.getY(e)*(1-y)-6*y),Math.abs(t-310)<41&&Math.abs(n-599)<22){let r=Math.max(Math.abs(t-308)-31,Math.abs(n-599)-14);a.setY(e,12+(a.getY(e)-12)*L(r/7))}c[e*4]=f,c[e*4+1]=d,c[e*4+2]=z(r/63,i/63)*.58+z(t/23,n/23)*.42}for(let t=0;t<(e?6:3);t++){let e=t%2?1:-1,n=a.count-r;for(let t=e>0?r:n-1;t>=r&&t<n;t+=e){let e=a.getY(t);e<18&&a.setY(t,e*.4+.15*(a.getY(t-1)+a.getY(t+1)+a.getY(t-r)+a.getY(t+r)))}}for(let e=r;e<a.count-r;e++){let t=a.getY(e);t>16&&a.setY(e,t*.56+.11*(a.getY(e-1)+a.getY(e+1)+a.getY(e-r)+a.getY(e+r)))}function u(e,i,o){let s=re.find(t=>t.id===e),c=s.x,l=F(s.y);for(let e=Math.max(0,Math.floor((l-i)*n/P));e<=Math.min(n,Math.ceil((l+i)*n/P));e++)for(let n=Math.max(0,Math.floor((c-i)*t/N));n<=Math.min(t,Math.ceil((c+i)*t/N));n++){let t=e*r+n,s=a.getX(t)-c,u=a.getZ(t)-l,d=a.getY(t),f=L((i-Math.hypot(s,u))/6);f&&a.setY(t,d+f*(o(s,u,d)-d))}}for(let e of re){if([`winterfell`,`the-wall`,`braavos`,`the-eyrie`,`casterly-rock`,`riverrun`,`the-twins`,`blackwater-rush`,`the-trident`].includes(e.id))continue;let t=e.id===`qarth`?24:e.id===`harrenhal`?21:e.kind===`city`?14:10;u(e.id,t+23,(e,n,r)=>{let i=Math.max(0,Math.hypot(e,n)-t),a=12+.43*i;return Math.min(a,Math.max(12-2.2*i,r))})}for(let e of[`kings-landing`,`pentos`,`white-harbor`]){let t=e===`kings-landing`;u(e,t?56:44,(e,n,r)=>{let i=12-19*L((Math.max(n-(t?19:13.1)+.061*e,t?(e-16)*.72:-30)+2)/4);if(t){let t=12-18*L((n-21)/6);return t+(i-t)*L((e+13)/13)}return e>19?r+(i-r)*L((26-e)/7):i}),u(e,69,(e,n,r)=>{let i=t?e-10-(n-27)*.41:e+(n-18)*.68,a=t?17:13;return r-(r+6)*L((n-(t?19:14))/6)*L((a+8-Math.abs(i))/8)})}u(`pyke`,29,()=>-5),u(`valyria`,58,(e,t)=>-5+7*z(e/6,t/7)),u(`volantis`,27,(e,t,n)=>n-(n+6)*L((8-Math.abs(t-15))/4)),u(`casterly-rock`,35,(e,t,n)=>Math.min(n,-6+56*L((e+23-.2*Math.abs(t))/10))),u(`dragonstone`,35,(e,t)=>-6+18*L((19-Math.hypot(e,t*1.1)+z(e/5,t/5)*3)/7)),u(`riverrun`,29,(e,t)=>{let n=Math.max(t-9,Math.abs(e)-.66*(t+13));return 12-18*L((n+1)/5)+16*L((n-8)/5)}),u(`the-twins`,26,(e,t,n)=>-6+(Math.max(n,11)+6)*L((Math.abs(e+t*.08)-7)/6)),u(`castle-black`,26,()=>12),u(`the-eyrie`,20,(e,t,n)=>Math.min(n,12+55*L((13-Math.hypot(e,t))/8))),u(`gates-of-the-moon`,12,()=>13),u(`harrenhal`,30,(e,t,n)=>12+(n-12)*L(Math.max(Math.abs(e)-20,Math.abs(t)-15)/8)),u(`qarth`,45,(e,t,n)=>12+(Math.min(n,17)-12)*L((Math.hypot(e,t)-24)/8)),u(`meereen`,40,(e,t)=>12+L((Math.hypot(e,t)-20)/7)*z(e/7,t/7)),u(`sunspear`,31,(e,t,n)=>12+(n-12)*L((Math.hypot(e,t)-17)/8)),u(`the-trident`,15,()=>-4),u(`blackwater-rush`,15,()=>-4);for(let e of[`driftmark`,`griffins-roost`,`bloody-gate`,`lorath`,`castamere`,`blackwater-rush`])u(e,e===`blackwater-rush`?14:19,(t,n,r)=>{if(e===`blackwater-rush`)return-5;let i=Math.hypot(t,n);return 12+(Math.min(r,14)-12)*L((i-10)/5)});for(let e=0;e<a.count;e++){let n=0;for(let i=1;i<=32&&i<=e%r&&i*r<=e;i+=i<5?1:3){let o=a.getY(e-i-Math.floor(i*.65)*r)-a.getY(e);n=Math.max(n,o/(i*N/t+3))}c[e*4+3]=I(n-.28)}i.setAttribute(`biome`,new x(c,4)),i.computeVertexNormals();function d(e,i){let o=I(e/N*t,0,t-.001),s=I(i/P*n,0,n-.001),c=Math.floor(o)+Math.floor(s)*r,l=o%1,u=s%1;return(1-u)*((1-l)*a.getY(c)+l*a.getY(c+1))+u*((1-l)*a.getY(c+r)+l*a.getY(c+r+1))}return{mesh:i,height:d}}function ge(){let e=pe(2);e.globalCompositeOperation=`lighter`;for(let t of D)t.kind===`road`&&(e.beginPath(),e.strokeStyle=`#f00`,e.lineWidth=1.04,e.setLineDash([4,2]),t.points.forEach(([t,n])=>e.lineTo(t,n)),e.stroke());return e.setLineDash([]),e.strokeStyle=`#00f`,e.lineWidth=2.2,e.stroke(new Path2D(`M1054 283Q979 323 1012 425T945 564T1023 656`)),new _(e.canvas)}var _e=O.winterfell,ve={x:_e.x,z:F(_e.y)},ye={winterfell:[0,0,6.3,83,-.12,1.24],gate:[0,15,2.5,18,-.18,1.38],"wf-keep":[11,-4,11,29,.65,1.15],"wf-godswood":[-22,0,4.8,23,-.28,1.19],"wf-crypts":[-.6,-2.46,1.35,5.41,.09,1.35],"wf-broken-tower":[3,-9,10.5,18,-2.76,1.21],"wf-yard":[3.44,10.54,.89,4.24,.04,1.19]},V=Math.PI*2,H=0,U=1,W=2,G=3,be=4,K=5,xe=6,Se=7,Ce=8,we=9,Te=10,Ee=11;function De(e,t){let n=de(712),r=[],i=[],o=[],s=[],c=[],l=(t,n,r)=>[ve.x+t,e+n,ve.z+r];function d(t,n,a,s,c,l=1,u=1,d=1){let f=r.length/3,p=(t,n,a)=>{r.push(ve.x+t[0],e+t[1],ve.z+t[2]),i.push(c,l,n,a)};p(t,0,0),p(n,u,0),p(a,u,d),o.push(f,f+1,f+2),s&&(p(s,0,d),o.push(f,f+2,f+3))}function f(e,t,n,r,i,a,o=H,s=0,c=1){let l=Math.sin(s),u=Math.cos(s),f=a=>{let o=(a===0||a===3?-r:r)/2,s=(a<2?-i:i)/2;return[e+o*u-s*l,n,t+s*u+o*l]},p=e=>[e[0],e[1]+a,e[2]],m=[0,1,2,3].map(f);for(let e=0;e<4;e++){let t=m[e],n=m[(e+1)%4];d(t,n,p(n),p(t),o,c,e%2?i:r,a)}let[h,g,_,v]=m.map(p);d(h,g,_,v,o,c,r,i),(o===U||o===K)&&d(...m,o,c*.52,r,i)}function p(e,n,r,i,a,o,s=H,c=t?40:24,l=1,u=0){let f=(t,r,i)=>[e+Math.cos(t*V/c)*r,i,n+Math.sin(t*V/c)*r];for(let t=0;t<c;t++){let p=f(t,a,r+o),m=f(t+1,a,r+o);d(f(t,i,r),f(t+1,i,r),m,p,s,l,i*V/c,o),u?(d(p,m,f(t+1,u,r+o),f(t,u,r+o),s,l),d(f(t,u,r),f(t+1,u,r),f(t+1,u,r+o),f(t,u,r+o),s,.48)):d(p,m,[e,r+o,n],null,s,l)}}function m(e,r,i,a,o=.19,c=.65,u=!0){let d=-Math.sin(a),p=Math.cos(a);f(e,r,i,o+.13,.055,c+.11,we,a),u&&(f(e+d*.04,r+p*.04,i+.06,o,.04,c,be,a,.6+n()*.4),s.push(...l(e+d*.08,i+c*.55,r+p*.08))),t&&(f(e,r,i-.05,o+.25,.19,.08,H,a,1.32),f(e,r,i+c+.1,o+.23,.19,.08,H,a,1.28),o>.24&&(f(e+d*.07,r+p*.07,i,.026,.045,c+.1,K,a),f(e+d*.07,r+p*.07,i+c*.61,o,.045,.033,K,a)))}function h(e,n,r,a,o){f(e,n,r+o,a+.34,.11,.11,U);let s=t?32:16,c=t?24:12;for(let t=0;t<c;t++)for(let l=0;l<s;l++){let u=(t,i)=>[e+(t/s-.5)*a,r+i*o/c,n+.04],f=i.length;d(u(l,t),u(l+1,t),u(l+1,t+1),u(l,t+1),Ce);for(let e=f;e<i.length;e+=4)i[e+2]=(l+i[e+2])/s,i[e+3]=(t+i[e+3])/c}}function g(e,t,n){f(e,t,n-.8,.09,.1,.86,K),p(e,t,n-.2,.06,.15,.2,K,7),p(e,t,n-.05,.168,.16,.066,K,10);for(let r=0;r<6;r++){let i=V*r/6;f(e+.145*Math.cos(i),t+.145*Math.sin(i),n-.08,.026,.023,.21,K,i)}for(let r=0;r<3;r++){let i=r*Math.PI/3,a=.23*Math.cos(i),o=.23*Math.sin(i);d([e-a,n,t-o],[e+a,n,t+o],[e+a,n+.63,t+o],[e-a,n+.63,t-o],Te)}s.push(...l(e,n+.11,t))}function _([e,n],[r,i],a,o=.82,s=-1.6){let c=Math.hypot(r-e,i-n),l=Math.atan2(i-n,r-e),u=(t,a,o,s,c,u=H,d=1)=>f(e+(r-e)*t,n+(i-n)*t,a,o,s,c,u,l,d);u(.5,s,c+.06,o,a-s,H,.88),u(.5,a-.46,c+.09,o+.24,.15,H,1.2),u(.5,a,c+.08,o+.08,.075,G);let d=Math.ceil(c/.74);for(let e=0;e<d;e++){let n=(e+.5)/d;u(n,a,.43,o*.92,.41),u(n,a+.41,.46,o*.94,.065,G),e%4==1&&u(n,s,.37,o+.42,a-s-.47,H,.9),t&&u(n,a-.71,.15,o+.21,.29,H,.77)}}function v(e,t,n,r){for(let i=1;i<e.length;i++)_(e[i-1],e[i],t,n,r)}function y(e,t,r,i,a=!1){p(e,t,r-.11,i,i+.12,.26,H,24,.96,i-.37);let o=Math.round(V*i/.76);for(let s=0;s<o;s++){let c=V*s/o,l=e+(i-.13)*Math.cos(c),u=t+(i-.13)*Math.sin(c);if(a&&s<o*.35)continue;let d=a?.14+n()*.67:.44;f(l,u,r,.5,.46,d,H,c+Math.PI/2),f(l,u,r+d,.52,.5,.085,G,c+Math.PI/2)}}function b(e,n,r,i,a,o){let s=i+.44;p(e,n,r-.51,i-.14,s-.14,.43,U,32,.83),p(e,n,r-.12,s,s,.16,W),p(e,n,r+.04,s,a,o,G,40,.93);let c=Math.ceil(i*6.1);if(t)for(let t=0;t<c*3;t++){let i=V*t/(c*3);if(Math.sin(i*9+e)<-.62)continue;let a=e+Math.cos(i)*(s-.025),o=n+Math.sin(i)*(s-.025),l=.09+.31*(Math.sin(t*72.61+e)*.5+.5)**3;p(a,o,r-l,.004,.047,l+.065,G,4,.86)}for(let a=0;a<c;a++){let o=a*V/c,s=Math.cos(o),l=Math.sin(o);f(e+s*i,n+l*i,r-.7,.71,.14,.63,U,o,.8),t&&(f(e+s*(i+.24),n+l*(i+.24),r-.22,.3,.17,.14,G,o),f(e+s*(i+.16),n+l*(i+.16),r-.59,.48,.17,.11,K,o))}}function x(e,r,i,a,o=!0,s=-1.6,c=!1){p(e,r,s,a*1.12,a,Math.min(2,i-s),H,32,.82);let l=i-s-2;l>0&&p(e,r,s+2,a,a,l,H,t?40:24,.89+n()*.14),p(e,r,i-.98,a+.01,a+.1,.19,H),p(e,r,i-.82,a+.08,a+.09,.13,H,24,.74);for(let t=0;t<Math.floor((i-Math.max(0,s)-.1)/2.19);t++){let o=Math.max(5,Math.floor(a*3.55));for(let s=0;s<o;s++){let c=(s+t%2*.5)*V/o;m(e+a*Math.cos(c),r+a*Math.sin(c),i-1.99-2.19*t,c-Math.PI/2,.13,.52,n()>.53)}}if(!o){p(e,r,i-.015,a-.1,a-.1,.04,c?we:G,24),y(e,r,i,a,c);return}let u=a*.64;b(e,r,i,a,u,.72),p(e,r,i+.72,u,u,.91,U,32);let d=Math.floor(a*6);for(let t=0;t<d;t++){let n=t*V/d;f(e+u*Math.cos(n),r+u*Math.sin(n),i+.83,.12,.24,.66,t%5?we:be,n)}p(e,r,i+1.62,u+.35,u+.33,.13,W,32,1,u*.67),p(e,r,i+1.75,u+.37,u*.8,.18,G,32,1,u*.67),p(e,r,i+1.63,u*.66,u*.66,.013,we,28);for(let t=-2;t<=2;t++){let n=t*u*.23,a=Math.sqrt((u*.69)**2-n**2)*2;f(e+n,r,i+1.686,.058,a,.058,U),f(e,r+n,i+1.724,a,.053,.051,K)}}function ee(e,t,n,r){f(e,t,-1,r,r,n+1),f(e,t,n-.84,r+.19,r+.19,.17,H,0,1.16),f(e,t,n-.63,r+.15,r+.15,.44,H,0,.8),f(e,t,n,r,r,.075,G);for(let i of[-1,1]){for(let a=0;a<4;a++){let o=(a-1.5)*(r-.4)/3;for(let[a,s]of[[o,i*(r-.35)/2],[i*(r-.35)/2,o]])f(e+a,t+s,n,.43,.43,.5),f(e+a,t+s,n+.5,.46,.46,.083,G)}m(e+i*.6,t+r/2,n-1.97,0,.12,.59,i>0),m(e+r/2,t+i*.6,n-1.97,-Math.PI/2,.12,.59,i<0)}}function S(e,r,i,a,o,s=0,u=0){let p=Math.cos(s),h=Math.sin(s),g=(t,n,i)=>[e+p*t-h*n,i+u,r+h*t+p*n];function _(e,t,n,r,i,a,o){let[c,l,u]=g(e,t,n);f(c,u,l,r,i,a,o,s)}_(0,0,-.64,i,a,o+.64,H),_(0,0,o-.56,i+.07,a+.08,.57,U);let v=o+a*.44;for(let e of[-1,1]){let r=e*(a/2+.22),c=i/2+.17;d(g(-c,r,o),g(c,r,o),g(c,0,v),g(-c,0,v),G,.92,i,a*.68),d(g(e*i/2,-a/2,o),g(e*i/2,a/2,o),g(e*i/2,0,v),null,U),_(0,r,o-.09,i+.37,.15,.14,W);for(let r=-i*.4;r<i*.48;r+=1.15){let[i,c,l]=g(r,e*a*.5,o-1.31);m(i,l,c,s+(e<0?Math.PI:0),.31,.55,n()>.33),t&&_(r-.43,e*.5*a,0,.1,.12,o,U)}}_(0,0,v-.08,i+.45,.16,.15,W),_(i*.28,.32,v-.91,.36,.38,1.63,H),_(i*.28,.32,v+.67,.5,.52,.14,W),c.push(...l(...g(i*.28,.32,v+.8)))}function C(e,t){for(let n of[-1,1])ee(e+n*2.4,t,5.12,2.78),h(e+n*2.4,t+1.51,1.42,1.34,2.48),f(e+n*1.16,t+1.53,1.12,.13,.49,.12,K),f(e+n*1.12,t,-1,.36,2.2,3.03),g(e+n*1.16,t+1.7,1.58);for(let r=0;r<17;r++){let i=(n,r,i,a=!1)=>[e+Math.cos(n*Math.PI/17)*r,a?4.06:1.93+r*Math.sin(n*Math.PI/17),t+i];for(let e of[-1,1]){let t=1.22*e;d(i(r,.95,t),i(r+1,.95,t),i(r+1,1.24,t),i(r,1.24,t),H,r===8?1.48:1.02+n()*.32),d(i(r,1.24,t),i(r+1,1.24,t),i(r+1,1.24,t,!0),i(r,1.24,t,!0),H)}d(i(r,.95,-1.22),i(r+1,.95,-1.22),i(r+1,.95,1.22),i(r,.95,1.22),H,.49)}for(let n=-4;n<=4;n++)f(e+n*.2,t+.94,2.16,.055,.075,.96,K);for(let n=0;n<3;n++)f(e,t+.94,2.32+n*.24,1.95,.08,.06,K);_([e-1.32,t],[e+1.32,t],4.24,2.32,3.76),f(e,t+1.24,3.24,.5,.19,.51,H,0,1.21)}let w=[[-2,15],[-10,15],[-11,9],[-14,5],[-14,-7],[-9,-14],[3,-15],[13,-14],[22,-12],[26,-7],[27,5],[24,11],[15,11],[11,15],[2,15]];v(w,2.36);for(let e of[1,2,3,4,6,8,10,11,12]){let[t,n]=w[e];e===1||e===12?ee(t,n,3.32,1.93):x(t,n,3.42,1.08,e!==4)}C(0,15),v([[-10,4],[-8,6],[-1.1,6]],5.1),v([[1.1,6],[7,6],[10,3],[17,3],[22,-2],[21,-9],[16,-12],[6,-12]],5.1),f(0,6,2.66,2.8,1.04,2.45);for(let e of[-1,1])f(e*1.05,6,0,.35,1.04,2.7),g(e*1.19,6.62,1.62);f(13,-4,0,11.3,13.9,6.35),f(13,-4,6.35,11.6,14.17,.22,G);for(let e=0;e<6;e++){let t=8.5+e*1.82;f(t,3,0,.48,.74,6.37,H,0,.9),e<5&&m(t+.89,3,4.76,0,.27,.91)}x(19,-2,8.8,2.68,!1),x(19.2,-8.5,9.98,2.42),x(8.83,1.9,8.28,1.86),p(11.3,-5.3,6.4,4.69,4.69,3.25,H),b(11.3,-5.3,9.65,4.82,3.57,1.09),p(10.91,-5.42,10.5,3.51,3.51,2.63,H),b(10.91,-5.42,13.13,3.61,2.46,.92),x(10.87,-5.58,15.47,2.22,!0,13.9);for(let e=0;e<24;e++){let t=e*V/24;for(let[e,r,i,a]of[[11.3,-5.3,7.68,4.69],[10.91,-5.42,11.21,3.51]])m(e+a*Math.cos(t),r+a*Math.sin(t),i,t-Math.PI/2,.26,.94,n()>.45)}p(14.8,.05,6.5,2.52,2.52,3.38,H,8),p(14.8,.05,9.84,2.89,.3,1.73,G,8);for(let e=0;e<8;e++){let t=V*e/8,n=Math.cos(t),r=Math.sin(t);f(14.8+n*2.42,.05+r*2.42,6.47,.46,.58,3.48,H,t),m(14.8+2.33*Math.cos(t+V/16),.05+2.33*Math.sin(t+V/16),7.45,t+V/16-Math.PI/2,.53,1.48)}x(-5.74,.04,8.42,2.48),x(-3.7,5.8,7.58,1.8,!1),x(4.12,6.02,6.6,2.28),x(3.06,-9,12.64,2.13,!1,-1.4,!0),x(-8.55,-10.5,6.92,1.79,!1),S(-1,-4.95,9,4.2,6.4),S(-10.5,-2.47,7.35,3.1,3.76,Math.PI/2),S(-4.06,-10.68,5.84,3,3.45),S(5.37,-2,5.4,2.93,4.89,Math.PI/2);for(let[e,t,n,r,i,a]of[[8.64,11,4.22,2.88,2.67,0],[12,6.6,4.45,2.93,2.64,0],[16.55,7.4,3.66,3.62,2.76,0],[21.28,7.82,4.59,2.65,2.38,0],[23.6,2,6.4,3.08,3.45,1.57],[23.5,-5.57,5.82,2.86,4,1.57],[-7.35,10,4.81,2.62,2.62,1.57],[-3.71,10.8,2.51,2.82,2.48,0]])S(e,t,n,r,i,a);for(let e=0;e<3;e++){let t=2.17+e*1.27;for(let e of[-1,1])f(t+e*.21,10.16,0,.1,.17,1.34,U),f(t+e*.21,10.14,.018,.17,.83,.1,U);f(t,10.16,.7,1,.2,.25,U);let r=(e,n)=>[t+.48*Math.cos(e*V/40),.96+.48*Math.sin(e*V/40),n];for(let e=0;e<40;e++)d(r(e,10.23),r(e+1,10.23),r(e+1,10.48),r(e,10.48),U,1.25,.075,.25),d(r(e,10.23),r(e+1,10.23),[t,.96,10.23],null,U);d([t-.55,.41,10.49],[t+.55,.41,10.49],[t+.55,1.51,10.49],[t-.55,1.51,10.49],Ee,1.2);for(let e=0;e<2;e++){let r=t+.24*n()-.12,i=.81+.28*n();f(r,10.83,i,.019,.69,.019,U,e*.08),f(r,11.12,i,.026,.11,.055,K)}}for(let e=0;e<9;e++)f(6.01,8.47+e*.65,0,.11,.11,.97,U);f(6.01,11.08,.69,.13,5.32,.12,U);let T=-.6;for(let e of[-1,1]){for(let t=0;t<7;t++)f(T+e*.87,-2.69,t*.231,.37,.54,.224,H,0,.94+n()*.43);f(T+e*.9,-2.62,1.61,.53,.62,.13,H),f(T+e*1.22,-2.51,1.35,.11,.67,.13,K),g(T+e*1.22,-2.22,1.87)}let E=(e,t,n)=>[T+Math.cos(e*Math.PI/13)*t,1.72+Math.sin(e*Math.PI/13)*t,n];for(let e=0;e<13;e++){let t=e===6?1.19:1.07;d(E(e,.675,-2.42),E(e+1,.675,-2.42),E(e+1,t,-2.42),E(e,t,-2.42),H,.88+n()*.47),d(E(e,.675,-2.42),E(e+1,.675,-2.42),E(e+1,.675,-2.87),E(e,.675,-2.87),H,.46),d(E(e,.675,-2.78),E(e+1,.675,-2.78),[T,1.72,-2.78],null,U,.74)}f(T,-2.79,.01,1.4,.12,1.72,U);for(let e=0;e<4;e++){f(T,-2.69,.29+e*.44,1.34,.08,.09,K);for(let t=0;t<6;t++)f(-1.1099999999999999+t*.2,-2.64,.32+e*.44,.04,.045,.044,K,0,2.5)}f(T,-2.71,0,.05,.05,2.36,K);for(let e=0;e<4;e++)f(T,-2.43+e*.32,-.09,1.86,.33,.48-e*.094,H);for(let e=0;e<15;e++){let t=V*e/15;f(T+.155*Math.cos(t),-2.58,1.16+.155*Math.sin(t),.069,.063,.074,K,0,1.89)}let ne=[[-14,-7],[-20,-10],[-27,-8],[-31,-3],[-31,3],[-26,7],[-19,8],[-14,5]];v(ne,1.59,.55);for(let[e,t]of ne.slice(1,-1))p(e,t,-1,.77,.7,3.17,H,10);function D(e,r,i,o){let s=new a(...e),c=new a(...r),l=c.clone().sub(s).normalize(),u=l.clone().cross(new a(0,0,1)).normalize(),f=l.clone().cross(u),p=(e,t,n)=>e.clone().addScaledVector(u,Math.cos(t*V/6)*n).addScaledVector(f,Math.sin(t*V/6)*n).toArray();if(o===3){let t=(t,n)=>{let a=n/16,o=t*V/36+a*.48,s=i*(1.04-.39*a+.73*Math.exp(-12*a)+.12*Math.sin(7*o+a*3)+.08*Math.sin(11*o));return[e[0]-.25*a+.1*Math.sin(a*V)+s*Math.cos(o),r[1]*a,.12-.04*a+s*Math.sin(o)]};for(let e=0;e<36;e++)for(let n=0;n<16;n++)d(t(e,n),t(e+1,n),t(e+1,n+1),t(e,n+1),xe)}else for(let e=0;e<6;e++)d(p(s,e,i),p(s,e+1,i),p(c,e+1,i*.67),p(c,e,i*.67),xe);if(!(o<0)){if(o>0)for(let e=0;e<(o===3?7:3);e++){let t=(e+n()*.91)*2.4,a=o*(.38+n()*.57);D(r,[r[0]+Math.cos(t)*a,r[1]+o*(.11+n()*.94),r[2]+Math.sin(t)*a],i*(o===3?.46:.58),o-1)}else for(let e=0;e<(t?15:9);e++){let e=n()*V,t=Math.sqrt(n())*1.25,i=r[0]+Math.sin(e)*t,a=r[2]+Math.cos(e)*t,o=r[1]+n()-.58-.26*t,s=.64+n()*.67,c=Math.cos(e)*s,l=Math.sin(e)*s,u=.4+n()*1.24;d([i-c,o,a-l],[i+c,o,a+l],[i+c+l*u,o+1.54*s,a+l-c*u],[i-c+l*u,o+1.54*s,a-l-c*u],Se,.67+n()*.43)}}}D([-22,0,.12],[-22.25,3.53,.08],.61,3);for(let e=0;e<9;e++){let t=e*V/9,r=1.24+n()*.91,i=[-22+.9*Math.cos(t),.15+n()*.17,.1+.9*Math.sin(t)];D([-22,.83,.1],i,.24,-1),D(i,[-22+Math.cos(t+.25)*r,-.07,Math.sin(t+.25)*r],.16,-1)}let O=new u;return O.setAttribute(`position`,new te(r,3)),O.setAttribute(`finish`,new te(i,4)),O.setIndex(o),{geo:O,chimneys:c,fires:s}}function Oe(e,t){switch(e){case`the-twins`:return 10;case`braavos`:case`valyria`:case`the-trident`:case`blackwater-rush`:return 0;case`casterly-rock`:return 49;case`the-eyrie`:return 67;case`pyke`:case`volantis`:case`riverrun`:case`pentos`:case`white-harbor`:case`kings-landing`:case`dragonstone`:case`castle-black`:return 12;default:return t}}var ke={...ye,"kings-landing":[-6,0,12,105,.39,1.23],"kl-red-keep":[0,1,17,57,.35,1.27,.78],"kl-sept":[-36,-2,7,33,-.33,1.22],"kl-flea":[-23,17,2,22,-.47,1.02],"kl-dragonpit":[-18,-27,4,30,-2.52,.91],"kl-docks":[10,27,-8,39,.41,1.15],"castle-black":[0,4,11,80,-.31,1.28,1.04],"cb-yard":[0,6,3,21,-.15,1.04],"cb-elevator":[6,1,11,32,.58,1.39,.74],"cb-mole":[-8,33,2,32,-.27,1.17],"the-wall":[0,0,9,116,1.09,1.24],"griffins-roost":[0,0,6,46,2.56,1.19],driftmark:[0,0,6,42,-.43,1.25],lorath:[0,0,6,56,2.82,1.19],castamere:[0,0,4,37,-1.18,1.16],"crasters-keep":[0,0,3,32,2.68,1.13],"raven-cave":[0,0,6,41,.36,1.14],thenn:[0,0,4,38,2.63,1.17],"moat-cailin":[0,0,4,36,-.24,1.23],"tower-of-joy":[0,0,5,34,-.54,1.26],"whispering-wood":[0,0,4,41,-.55,1.15],"haunted-forest":[0,0,4,43,2.45,1.15],"torrhens-square":[0,0,5,43,2.4,1.17],eastwatch:[0,1,8,62,-.37,1.25],nightfort:[0,3,7,61,.29,1.25],"the-eyrie":[0,0,3,80,-.49,1.24,.85],"eyrie-moon":[0,6,7.15,16,.13,1.32],"eyrie-sky":[0,10,-.56,19,.6,1.39,.96],"gates-of-the-moon":[0,0,5,45,.13,1.23],"bloody-gate":[0,0,6,46,-.14,1.26],"golden-tooth":[0,0,6,46,.16,1.26],"casterly-rock":[0,0,-5,105,-.79,1.23,.83],"cr-hall":[0,4,13,36,-.4,1.21],"cr-lion":[-25,0,-44,32,-1.87,1.28],"the-twins":[0,0,6,79,.21,1.28,1.12],"tw-bridge":[0,0,3,32,-.12,1.41,1.06],"tw-east":[15,0,9,40,.49,1.23],riverrun:[0,1,3,68,-.54,1.11],"rr-godswood":[-6.68,2.4,4,18,-.64,.68],"rr-gate":[0,9,-1,30,.51,1.33],harrenhal:[0,0,13,94,.39,1.14],"hh-kingspyre":[1,-6,24,43,2.77,1.32,.74],"hh-godswood":[16,4,4,23,.87,.84],dragonstone:[0,2,10,83,.42,1.27],"ds-table":[0,5,12.7,27,.17,1.24],"ds-dragonmont":[6,-14,10,45,2.48,.98],highgarden:[0,0,8,74,-.32,1.16],"hg-gardens":[0,14,5,33,.77,.7],"hg-hall":[0,2,13,28,-.26,1.23],"storms-end":[0,0,8,66,-.44,1.16],"se-wall":[0,13,5,30,.59,1.36],"se-yard":[3,6,4,24,.36,.68],"white-harbor":[0,4,4,67,-.57,1.23],"wh-seal":[0,0,9,37,-.26,1.23],"wh-docks":[0,20,-8,36,-.61,1.2],pyke:[0,0,15,78,-.23,1.32,1.08],"pyke-sea":[19,0,17,34,.48,1.38],"pyke-bridge":[.6,0,9.56,23,.4,1.33],oldtown:[-2,0,17,98,-.33,1.3,.69],"ot-tower":[0,0,29.5,49,.56,1.25,.69],"ot-citadel":[-15,-3,5,35,-.36,1.24],sunspear:[0,0,12,83,-.4,1.23],"ss-spear":[-4,-4,21,38,-.69,1.27,.75],"ss-sun":[4,1,13,33,.46,1.26],braavos:[0,0,26,115,-.23,1.36,.84],"br-titan":[0,0,39,62,-.29,1.41,.82],"br-house":[-22,-3,17,29,-.23,1.23],"br-bank":[22,-3,16,36,.21,1.25],meereen:[-2,0,10,89,.57,1.22],"md-pyramid":[0,0,14,62,.22,1.33],"md-pit":[-25,13,3,37,-.42,.63],"vaes-dothrak":[0,0,3,77,-.48,1.13],"vd-horse":[0,0,5,36,.2,1.28],pentos:[0,5,2,62,-.54,1.18],"pe-manse":[0,2,6,34,-.23,1.19],"pe-harbor":[0,21,-8,36,-.61,1.21],valyria:[0,0,13,82,.2,1.19],qarth:[0,0,8,78,.26,1.22],"qa-walls":[0,13,6,47,.37,1.11],"qa-undying":[-5,-3,12,37,-2.66,1.21],"water-gardens":[0,1,3,33,-.41,1.08],volantis:[0,5,5,61,.31,1.24],"ten-towers":[0,0,6,47,-.45,1.21],"the-trident":[0,0,2,39,.36,1.12],"blackwater-rush":[0,0,2,39,-.36,1.12],frostfangs:[0,0,7,65,.34,1.27],"always-winter":[0,0,8,67,-.44,1.27],"red-waste":[0,0,2,57,.51,1.29]},Ae={winterfell:ye.gate,"kings-landing":[0,13,6,25,-.19,1.36],"castle-black":[-6.6,6,4,20,.26,1.22],"the-wall":[0,0,22,39,1.25,1.18],"the-eyrie":[0,1,14,32,.41,1.25],"casterly-rock":[-2,-2,15,47,-.69,1.17],"the-twins":[-15,0,10,38,-.46,1.26],riverrun:[0,9,4,20,-.26,1.3],harrenhal:[0,14,4,28,-.17,1.26],dragonstone:[0,11,7,24,.25,1.28],highgarden:[0,20,5,20,.26,1.28],"storms-end":[-1,-3,16,36,-.5,1.23],"white-harbor":[0,9,4,22,-.29,1.32],oldtown:[0,0,39,20,-.27,1.05],pyke:[-6,0,18,32,-.45,1.21],sunspear:[0,12,5,22,.07,1.21],braavos:[0,10,4,37,-.23,1.4],meereen:[0,17,4,25,.07,1.27],qarth:[0,17,4,24,.08,1.26],"vaes-dothrak":[0,11,4,21,.11,1.33],valyria:[0,5,7,35,-.23,1.4],pentos:[0,7,4,20,.19,1.31]};function je(e){let t=e.endsWith(`:detail`),n=t?e.slice(0,-7):e,r=ce[n]?.parentId??n,i=O[r],a=i.kind===`city`?[0,0,5,61,-.38,1.16]:[0,0,5,44,-.33,1.12],o=ke[n]??a;return{view:t?Ae[n]??[o[0],o[1],o[2],o[3]*.62,o[4]+.52,1.23]:o,place:i}}function Me(t,n,r,i){let a=new g(42,1,.8,16e3),o=()=>t.clientHeight/(2*Math.tan(21*Math.PI/180)),s=()=>t.clientWidth,c=()=>s()>900||s()>=600&&t.clientHeight<=560,l=()=>({x:N/2,z:P*.56,distance:Math.max(1380,2200*t.clientHeight/s()+190),angle:0,tilt:s()<640?.38:.65,altitude:0}),u=()=>{let e=ie.paper;return e?{x:e.lng*N/M,z:P-e.lat*N/M,distance:o()*N/M/2**e.zoom,tilt:0,angle:0,altitude:0}:l()},d=u(),f={...ie.pose??d},p=l().distance,m={...f},h,_=s()/t.clientHeight,v={...m},y=0,b=0,x=0,ee=Object.keys(m);function S(e,t,n=0){h=void 0,v={...f},Object.assign(m,e),m.angle=f.angle+Math.atan2(Math.sin(e.angle-f.angle),Math.cos(e.angle-f.angle)),y=r?0:t,b=0,x=n,y||Object.assign(f,m)}function C(e,t,r=205,i=m.angle,a=r<150?7:10){let o=Math.hypot(f.x-e,f.z-t);S({x:e,z:t,distance:r,altitude:Math.max(0,n(e,t))+a,angle:i,tilt:r>400?.81:r<150?1.355:1.24},1.15+Math.min(o/595,1.08),Math.min(o*.54,540))}function te(e,r=!1){let{view:i,place:a}=je(e),o={x:a.x,z:F(a.y)},[c,l,u,d,p,m,g]=i,v=o.x+c,y=o.z+l,b=s()/t.clientHeight,x=g??(e===`winterfell`?1.1:e===`wf-crypts`?.645:e===`wf-yard`?.76:.89),ee=a.id===`winterfell`?x:Math.max(x,e===a.id?1.09:1.01),C=d*Math.max(1,ee/b),te=e===`wf-yard`?Math.asin(Math.min(.93,3.19/C)):m,w=Math.hypot(f.x-v,f.z-y);S({x:v,z:y,distance:C,angle:p,altitude:Oe(a.id,n(o.x,o.z))+u,tilt:te},r?0:1.25+Math.min(w/555,1),Math.min(540,w*.52)),h=e,_=b}function w(){S(l(),1.65)}function T(e){if(!e.length)return;let n=e.map(e=>e.x),r=e.map(e=>e.z),i=Math.min(...n),a=Math.max(...n),l=Math.min(...r),u=Math.max(...r),d=c()?s()-Math.min(s()*.46,460):s(),f=t.clientHeight*(c()?t.clientHeight<=560?.335:.52:t.clientHeight<750?.18:.24),p=Math.max(480,o()*Math.max((a-i+110)/(d*.81),(u-l+85)/f));S({x:(i+a)/2,z:(u+l)/2,distance:p,angle:0,tilt:.27,altitude:30},1.4)}ie.pose||(ie.paper&&d.distance<l().distance*.77?C(d.x,d.z,I(d.distance*.67,165,850)):S(l(),2.6));function E(){h=void 0,y=0,Object.assign(m,f),i()}let ne=(e,t)=>re.some(n=>Math.abs(n.x-e)<39&&Math.hypot(n.x-e,F(n.y)-t)<39);function D(e,t=0,n=0){h=void 0,y?E():i();let r=ne(m.x,m.z);m.distance=I(m.distance*e,r?3.5:66,l().distance*1.15),m.angle+=t,m.tilt=I(m.tilt+n,.03,1.43)}let O=new Map,k=!1,A=new AbortController,j=A.signal;function ae(e){E(),t.setPointerCapture(e.pointerId),O.set(e.pointerId,{x:e.clientX,y:e.clientY}),k=O.size>1}function oe(e){let t=O.get(e.pointerId);if(!t)return;let r=e.clientX-t.x,i=e.clientY-t.y;if(!k&&Math.abs(r)+Math.abs(i)<4)return;k=!0;let a=[...O.values()].find(e=>e!==t);if(a){let e=t.x-a.x,n=t.y-a.y,o=Math.atan2(n,e)-Math.atan2(n+i,e+r);D(Math.hypot(e,n)/Math.max(1,Math.hypot(e+r,n+i)),Math.atan2(Math.sin(o),Math.cos(o)),i*.002)}else if(e.buttons===2||e.shiftKey)D(1,-r*.006,i*.005);else{let e=m.distance/o(),t=Math.cos(m.angle),a=Math.sin(m.angle),s=i/Math.cos(m.tilt);m.x=I(m.x-(r*t+s*a)*e,0,N),m.z=I(m.z-(s*t-r*a)*e,0,P),m.altitude=Math.max(0,n(m.x,m.z))}O.set(e.pointerId,{x:e.clientX,y:e.clientY})}t.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:j}),t.addEventListener(`pointerdown`,ae,{signal:j}),t.addEventListener(`pointermove`,oe,{signal:j});for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,e=>O.delete(e.pointerId),{signal:j});t.addEventListener(`wheel`,e=>{e.preventDefault(),D(Math.exp(I(e.deltaY*.0016,-.4,.4)))},{signal:j,passive:!1});let se=0,ce=0;function le(i,o,u,d){!y&&u&&!r&&(h=void 0,m.angle+=i*.042);let g=s(),C=t.clientHeight,w=l();p!==w.distance&&(m.distance===p&&S(w,.35),p=w.distance),h&&_!==g/C&&te(h,!0);let T=0;if(y){b+=i;let t=L(b/y);for(let n of ee)f[n]=e.lerp(v[n],m[n],t);f.distance+=x*4*t*(1-t),h&&v.distance<165&&Math.min(v.distance,m.distance)<69&&(T=Math.min(19,x*3)*4*t*(1-t)),b>=y&&(y=0)}else for(let t of ee)f[t]=e.damp(f[t],m[t],r?1e4:13,i);let{x:E,z:D,altitude:O,distance:k,angle:A,tilt:j}=f,re=k*Math.sin(j),M=E+re*Math.sin(A),ie=D+re*Math.cos(A),ae=ne(E,D),oe=Math.max(n(M,ie)+(ae?Math.min(12,k*.08+1):12),O+k*Math.cos(j));if(j>.75)for(let e=3;e<18;e++){let t=e/18,r=n(E+(M-E)*t,D+(ie-D)*t);oe=Math.max(oe,O+(r+(ae?Math.min(3,k*.08):3)-O)/t)}a.position.set(M,oe+T,ie),a.lookAt(E,O,D);let le=r?1e4:6;se=e.damp(se,o&&c()?Math.min(g*.18,188):0,le,i),ce=e.damp(ce,o&&!c()?C*(h&&!h.startsWith(`wf-`)&&h!==`winterfell`?.104:.14):d&&C<=560?C*.058:0,le,i),a.setViewOffset(g,C,se,ce,g,C),a.updateMatrixWorld()}return{camera:a,current:f,inspect:te,tick:le,reset:w,frameTrail:T,focus:C,adjust:D,stop:E,fold:()=>S(u(),.88),dragged:()=>k,dispose:()=>A.abort()}}function Ne(e,t){let n=new o,r=[],i=[],a=[];for(let e=0;e<2;e++){let t=e*4;a.push(t,t+1,t+2,t+2,t+1,t+3);for(let t=0;t<4;t++){let n=(t%2-.5)*.53,a=Math.floor(t/2);r.push(e?n:0,a,e?0:n),i.push(t%2,a)}}n.setIndex(a),n.setAttribute(`position`,new te(r,3)),n.setAttribute(`uv`,new te(i,2));let s=de(4135),c=[];for(let n=0;n<(t?266e3:116e3);n++){let t=s()*N,n=s()*P,r=e(t,n);if(r<6||r>33||n<116||n>827||t>700&&n>540||z(t/44,n/47)*.73+z(t/16,n/13)*.27<.47+s()*.16&&Math.hypot(t-310,n-F(599))>65||re.some(e=>Math.abs(t-e.x)<65&&Math.hypot(e.x-t,F(e.y)-n)<(e.id===`kings-landing`?62:e.id===`winterfell`?31:e.kind===`city`?27:18)))continue;let i=1.8+4.2*s()**2,a=t-O.winterfell.x,o=n-F(O.winterfell.y);Math.abs(a)<34&&Math.abs(o)<20||o>12&&o<49&&Math.abs(a+(o-15)*.12)<4||c.push(t,r-.54,n,i)}let l=de(62),u=O.winterfell;for(let n=0;n<(t?180:105);n++){let t=l()*Math.PI*2,n=2.17+Math.sqrt(l())*4.64,r=u.x-22+Math.cos(t)*n*1.12,i=F(u.y)-.69+Math.sin(t)*n;c.push(r,e(r,i)-.28,i,1.55+l()*2.3)}return n.setAttribute(`tree`,new S(new Float32Array(c),4)),n.instanceCount=c.length/4,n}var Pe=`
attribute vec4 tree;
varying vec2 needles;
vec3 growTree(vec3 pos,vec2 st){
  float angle=tree.x*11.31+tree.z;
  float s=sin(angle),c=cos(angle);
  pos.xz=mat2(c,s,-s,c)*pos.xz;
  float id=tree.z<391.&&tree.x<650.?3.:floor(fract(tree.x*83.13)*3.);
  needles=vec2((id+st.x*.94+.03)*.25,st.y);
  return tree.xyz+pos*tree.w;
}`,Fe=Pe+`
uniform float time,rise,range;
varying vec3 p;
void main(){
  p=growTree(position,uv);
  // Do not fill the lens with a nearby tree during a courtyard shot.
  if(range<100.&&distance(cameraPosition.xz,tree.xz)<6.){gl_Position=vec4(2.,2.,2.,1.);return;}
  p.y*=smoothstep(.1,.84,rise);
  p.x+=sin(time*1.6+tree.z)*.08*uv.y*uv.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,q=Math.PI*2,J=7557438,Ie=3222571,Y=3748664,X=14199898,Z=14800059,Le=[`north`,`vale`,`riverlands`,`westerlands`,`iron-islands`,`crownlands`,`reach`,`stormlands`,`dorne`,`slavers-bay`,`dothraki-sea`,`nightswatch`,`frey`,`bolton`,`baratheon-ds`,`targaryen`,`braavos`,`pentos`,`qarth`];function Re(e,t,n,r,i,a,o,s,c,l,u){let d=de([...e].reduce((e,t)=>e*31+t.charCodeAt(0)|0,71)),f=n?24:16;function p(e,t,n,r,i,s,c,l=0,u=0){l?o(e,t,l,()=>a(e,t,n,r,i,s,c,u)):a(e,t,n,r,i,s,c,u)}function m(e,t,n,r=J,i=3,a=n){let o=t[0]-e[0],c=t[1]-e[1],l=t[2]-e[2],u=Math.hypot(o,c,l),d=Math.hypot(o,l),f=d?l/d:1,p=d?-o/d:0,m=(e,t,n)=>{let r=t<2?-n:n,i=t===0||t===3?-n:n;return[e[0]+r*f+i*c*p/u,e[1]+i*d/u,e[2]+r*p-i*c*f/u]};for(let o=0;o<4;o++){let c=(o+1)%4;s(m(e,o,n),m(e,c,n),m(t,c,a),m(t,o,a),r,i)}s(m(t,0,a),m(t,1,a),m(t,2,a),m(t,3,a),r,i)}function h(e,r,i,s=1.52,l=t,u=0){let d=Le.indexOf(l);if(d<0)return;let f=n?12:6,p=n?9:4;o(e,r,u,()=>{a(e,r,i+s*1.55,s+.38,.12,.11,J,3);let t=(t,n)=>[e+(t/f-.5)*s,i+s*(n/p*1.57+.19*Math.abs(2*t/f-1)*(1-n/p)),r+.07];for(let e=0;e<p;e++)for(let n=0;n<f;n++)c(t(n,e),t(n+1,e),t(n+1,e+1),t(n,e+1),d,n,e,f,p)})}function g(e,t,n,r=.21){i(e,t,n-r*4,r*.3,r*.25,r*4,Y,7,5),i(e,t,n-r,r*.52,r,r,Y,9,5),i(e,t,n,r*.88,.01,2.5*r,16755775,8,9),u(e,n+r,t)}function _(e,t,r,i,a,o=0,c=!0){let l=Math.cos(o),d=Math.sin(o),f=(n,i)=>[e+n*l,r+i,t+n*d],m=c?16364636:1972505,h=c?1:5;s(f(-i/2,0),f(i/2,0),f(i/2,a*.84),f(-i/2,a*.84),m,h),s(f(-i/2,a*.84),f(i/2,a*.84),f(0,a),null,m,h),c&&u(e-.06*d,r+a*.48,t+.06*l),n&&i>.36&&(p(e,t,r-.08,i+.22,.26,.095,10853001,o),p(e-.03*d,t+.03*l,r,.033,.05,a*.93,Y,o,5),p(e-.03*d,t+.03*l,r+a*.62,i,.05,.036,Y,o,5))}function v(e,t,n,r,a,o,s=f,c=0){i(e,t,n,r,r,a,o,s,c)}function y(e,t,r,a,o,s,c=5){let l=n?10:6;for(let n=0;n<l;n++){let u=n*Math.PI/2/l,d=(n+1)*Math.PI/2/l;i(e,t,r+Math.sin(u)*o,Math.cos(u)*a,Math.cos(d)*a,(Math.sin(d)-Math.sin(u))*o,s,f,c)}i(e,t,r+o-.1,.13,.02,.45+a*.36,X,7,5)}function b(e,t,r,a,o,s,c=0,l=f,u=1.24){let m=r+o;v(e,t,r,a,o,s,l),i(e,t,r,a*1.14,a,.21*o,s,l);for(let[n,r,i]of[[-1.34,1.09,.17],[-.46,1.08,.33],[-.14,1.17,.18]])v(e,t,m+n,a*r,i,s,l);let h=Math.max(5,Math.floor(a*3.7));for(let i=0;i<h;i++){let o=q*i/h,l=Math.sin(o),u=Math.cos(o);if(c||p(e+a*l,t+a*u,m,Math.min(.84,a*.8),Math.min(.62,a*.51),Math.min(.8,a*.52),s,-o),n&&a>1.45&&p(e+a*l,t+a*u,m-.81,.21,.33,.52,s,-o),i%2==0||n)for(let i=m-2.98;i>Math.max(r+.7,m-14);i-=n?2.67:4.8)_(e+(a+.029)*l,t+(a+.029)*u,i,Math.min(.38,a*.21),Math.min(1.1,a*.6),-o,d()>.53)}c?(i(e,t,m,a*1.23,a*.83,a*u*.18,c,l,2),i(e,t,m+a*u*.18,a*.83,.04,a*u*.82,c,l,2),i(e,t,m+a*u-.08,.091,.026,a*.28+.3,X,6,5)):v(e,t,m+.05,a*.83,.025,Ie,l,5)}function x(e,t,n,r,i,a=!0,o=!0){for(let s=0;s<e.length-+!o;s++){let[o,c]=e[s],[l,u]=e[(s+1)%e.length],d=Math.hypot(l-o,u-c),f=Math.atan2(u-c,l-o),m=Math.max(1,Math.round(d/1.04)),h=(o+l)/2,g=(c+u)/2;if(p(h,g,t,d+.23,r,n,i,f),p(h,g,t+n-.42,d+.25,r+.27,.25,i,f),p(h,g,t+n-.13,d+.28,r+.15,.17,i,f),a)for(let e=0;e<m;e++){let a=(e+.5)/m;p(o+(l-o)*a,c+(u-c)*a,t+n,.57,Math.min(.61,r),.59,i,f),e%4==1&&n>4&&p(o+(l-o)*a,c+(u-c)*a,t,r+.15,r+.57,n-.39,i,f)}}}function ee(e,t,n,r=16,i=1,a=0){return Array.from({length:r},(o,s)=>[e+Math.sin(q*s/r+a)*n,t+Math.cos(q*s/r+a)*n*i])}function S(e,t,r,i,o,c,l,u=!1){let d=n?17:11,f=r+o+i*1.26,p=(n,a,s)=>[e-Math.cos(n*Math.PI/d)*i*a,r+o+Math.sin(n*Math.PI/d)*i*a,t+s*c/2];for(let e=0;e<d;e++){s(p(e,1,-1),p(e,1,1),p(e+1,1,1),p(e+1,1,-1),l);for(let t of[-1,1]){let n=p(e,1.22,t),r=p(e+1,1.22,t);s(n,r,[r[0],f,r[2]],[n[0],f,n[2]],l),s(p(e,1,t),p(e+1,1,t),r,n,e%2?l:12298641)}}for(let n of[-1,1])a(e+n*i*1.11,t,r,i*.22,c,o,l);if(a(e,t,f,2.46*i,c,.21,l),u){a(e,t,r,2*i,.14,o+i,Ie,3);for(let n=-4;n<=4;n++)a(e+n*i*.21,t+.1,r,.054,.12,o+i*.96,Y,5);for(let n=1;n<4;n++)a(e,t+.12,r+n*o/3,2*i,.12,.097,Y,5)}}function C(e,n,r,i,a,o=t,s=0){S(e,n,r,i,1.36*i,2.38*i,a,!0);for(let t of[-1,1]){let c=e+t*i*2.02;b(c,n,r-.56,i*1.03,4.6*i+.56,a,s,12),h(c,n+i*1.07,r+i*1.52,i*.97,o),g(e+t*i*1.17,n+i*1.27,r+i*1.43,.15*i)}}function te(e,t,n,r,i,c,u,f,m=0,h=!1){o(e,t,m,()=>{a(e,t,n,r,i,c,u,h?3:0);let o=n+c,m=o+i*.44;for(let l of[-1,1]){let g=e+l*r/2;s([g,o,t-i/2],[g,o,t+i/2],[g,m,t],null,u,h?3:0);let v=t+l*(i/2+.26),y=e-r/2-.2,b=e+r/2+.2;s([y,o,v],[b,o,v],[b,m,t],[y,m,t],f,2),a(e,v,o-.14,r+.44,.14,.21,J,3);for(let a=0;a<Math.floor(r/1.52);a++){let s=e+(a-(Math.floor(r/1.52)-1)/2)*1.52;_(s,t+l*(i/2+.02),o-1.61,.46,1.17,l<0?Math.PI:0,d()>.36),c>4&&p(s-.75,t+l*i/2,n,.19,.32,c-.13,h?J:u,0,h?3:0)}}a(e,t,m-.04,r+.51,.15,.13,f,2),a(e+r*.31,t,m-i*.5,.55,.64,i*.5+.82,u),a(e+r*.31,t,m+.73,.71,.78,.19,Y,5),l(e+r*.31,m+.96,t)})}function w(e,t,r,i,a,o,c=1){let l=n?56:28,u=n?11:6,d=de(Math.floor((e+200)*71+(t+200)*311+i*77)),f=Array.from({length:l},()=>d()-.5),p=[];for(let n=0;n<=u;n++){let o=[],s=n/u;for(let p=0;p<l;p++){let m=q*p/l,h=f[p]*.17+.068*Math.cos(7*m)+.054*Math.cos(3*m+s*2)+.071*d(),g=i*(.81+.41*(1-s)**1.7+h*(1.31-.75*s)),_=m+.054*Math.cos(m*4+s*2);o.push([e+Math.sin(_)*g,r+a*s+(n&&n<u?(d()-.5)*a/u*.84:0),t+Math.cos(_)*g*c])}p.push(o)}for(let n=0;n<l;n++){let i=(n+1)%l;for(let e=0;e<u;e++){let t=p[e],r=p[e+1];s(t[n],t[i],r[i],r[n],o,4)}s(p[u][n],p[u][i],[e,r+a,t],null,o,4)}}return{id:e,region:t,detail:n,rng:d,ground:r,solid:i,block:a,rotate:o,face:s,smoke:l,glow:u,box:p,beam:m,flag:h,torch:g,windowAt:_,drum:v,dome:y,tower:b,curtain:x,ring:ee,arch:S,gate:C,manor:te,crag:w}}function ze(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=new _(e),r=new Map,i;function a(e){i!==e&&(i=e,Le.forEach((a,o)=>{let s=o%5*204,c=Math.floor(o/5)*204,l=a===`baratheon-ds`?e>6?`targaryen`:a:ae[e][a]??a;t.fillStyle=E(l).fill,t.fillRect(s,c,204,204);let u=r.get(l);u||(u=new Image,u.src=T(l),r.set(l,u));let d=u;d.decode().then(()=>{i===e&&(t.drawImage(d,s+8,c+13,188,179),n.needsUpdate=!0)}).catch(()=>{})}),n.needsUpdate=!0)}return{texture:n,change:a,dispose(){i=void 0,r.clear()}}}function Be(e,t,n,r,i,a=6255661){let{beam:o,rng:s,face:c}=e,l=a===11609638,u=[t-.06*i,r+i*.57,n];o([t,r,n],u,.084*i,l?Z:J,3,.045*i);for(let t=0;t<8;t++){let d=t*2.4,f=.22*i*Math.sqrt(s()),p=i*(.7+s()*.27),m=u[0]+f*Math.sin(d),h=n+f*Math.cos(d);t<5&&o(u,[m,r+p*.93,h],i*.03,l?Z:J,3,i*.01);let g=l?e.detail?65:36:e.detail?19:10;for(let e=0;e<g;e++){let t=e*2.4+d,n=i*(.091+s()*.101),o=Math.cos(t)*n,l=Math.sin(t)*n,u=m+i*(s()-.5)*.24,f=h+i*(s()-.5)*.23,g=r+p*.76+i*(s()-.5)*.19,_=.3+s()*1.16;c([u-o,g,f-l],[u+o,g,f+l],[u+o+l*_,g+1.5*n,f+l-o*_],[u-o+l*_,g+1.5*n,f-l-o*_],a,10)}}}function Ve(e,t,n,r,i){let{beam:a,face:o}=e,s=[t+i*.08,r+i,n];a([t,r,n],s,.16,J,3,.105);for(let e=0;e<15;e++){let t=e*2.4,n=Math.sin(t),r=Math.cos(t),a=(e,t,i)=>[s[0]+n*e+r*t,s[1]+i,s[2]+r*e-n*t],c=i*(.27+e%3*.15),l=a(c*.45,.23,.49),u=a(c*.45,-.23,.49);o(s,l,a(c,0,.21-c*.43),u,e%2?5731633:8885307,6)}}function He(e,t,n,r,i,a,o=14537655){let{solid:s,rotate:c,beam:l,face:u,block:d}=e;c(t,n,a,()=>{s(t,n,r-.3*i,.67*i,1.04*i,1.05*i,J,12,3,3.6),d(t,n,r+.69*i,1.45*i,4.57*i,.1*i,10778706,3);for(let e of[-1,1])l([t,r+.3*i,n+2.67*e*i],[t,r+1.32*i,n+3.82*e*i],.13*i,J);l([t,r,n],[t,r+6.56*i,n],.102*i,J,3,.065*i),l([t-1.87*i,r+5.92*i,n],[t+1.87*i,r+5.92*i,n],.067*i);for(let e=0;e<8;e++){let a=(e,a)=>[t+a*i*(1.79-.19*e),r+i*(5.89-4.11*e),n+i*(.06+.85*Math.sin(Math.PI*e))];u(a(e/8,1),a(e/8,-1),a((e+1)/8,-1),a((e+1)/8,1),o,7)}for(let e of[-1,1])l([t,r+6.2*i,n],[t,r+i,n+e*3.35*i],.026*i,Y);u([t,r+6.52*i,n],[t,r+6.18*i,n],[t+1.73*i,r+6.37*i,n+.25*i],null,10102819,7)})}function Ue(e,t,n,r){let{block:i,drum:a,torch:o}=e;for(let s=-1;s<=1;s++){let c=t+s*8;i(c,n,r+.89,2.4,13,.39,J,3);for(let e=-2;e<=2;e++)for(let t of[-1,1])a(c+t*1.12,n+e*3,r-1,.16,2.94,J,7,3),e===2&&o(c+t*1.12,n+e*3,r+2.41,.13);He(e,c+3.44,n+s*2,r,.81+s*.16,.03,s===0?10175796:Z)}He(e,t-8,n+12,r,1.23,1.18)}function We(e,t,n,r,i,a,o){let{solid:s,windowAt:c,rng:l,detail:u,face:d}=e,f=u?32:18;s(t,n,r,a*1.24,a,i,o,f);for(let e=0;e<3;e++)s(t,n,r+i*(.16+.24*e),a*(1.24-.055*e),a*(1.24-.055*e),.28,o,f);let p=Array.from({length:f},(e,t)=>i*(1+Math.sin(t*q/f)*.14+l()*.14)),m=(e,o,s)=>{let c=e*q/f,l=s?p[e%f]:i*.69,u=(o?.79:1)*(1.24-.24*l/i)*a;return[t+u*Math.sin(c)+.12*(l-i*.69),r+l,n+u*Math.cos(c)]};for(let e=0;e<f;e++){for(let t of[!0,!1])d(m(e,t,!1),m(e+1,t,!1),m(e+1,t,!0),m(e,t,!0),t?2105118:o);if(d(m(e,!1,!0),m(e+1,!1,!0),m(e+1,!0,!0),m(e,!0,!0),o),e%3==0)for(let o=0;o<3;o++){let s=e*q/f,l=.19+o*.22;c(t+a*(1.244-.24*l)*Math.sin(s),n+a*(1.244-.24*l)*Math.cos(s),r+i*l,a*.18,i*.095,-s,!1)}}}function Ge(e,t,n,r,i,a,o=!1){let{rng:s,ring:c,box:l,drum:u,solid:d}=e;u(t,n,r-6,i,6.12,11832417,36);for(let e=0;e<9;e++)d(t,n,r+e*.28,i*(1-e*.044),i*(1-e*.044),.32,e===8?13673580:a,36);for(let e=0;e<8;e++)for(let[o,[s,u]]of c(t,n,i*(.56+e*.058),36).entries())o%9!=0&&l(s,u,r+2.49,i*(.107+e*.01),i*.075,.29+e*.32,a,-o*q/36);for(let[u,[d,f]]of c(t,n,i,36).entries()){if(o&&u%7<2)continue;let c=o?3+s()*6:5.6;l(d,f,r,i*.12,.85,c,a,-u*q/36),l(d,f,r+c-.33,i*.187,1.04,.48,a,-u*q/36),o&&u%3==0&&e.beam([d,r+c,f],[t+(d-t)*.68,r+c+2.2,n+(f-n)*.68],.38,a,0)}}function Ke(e,t,n,r,i,a,o=Z){let{arch:s,drum:c,block:l}=e;for(let e=0;e<i;e++){let l=t+(e-(i-1)/2)*a*2.44;s(l,n,r,a,a*2.6,.72,o);for(let e of[-1,1])c(l+e*1.11*a,n,r,.17*a,2.61*a,o,9),c(l+e*1.11*a,n,r+2.39*a,.25*a,.21*a,X,9,5)}l(t,n,r+a*3.86+.14,2.44*a*i+.39,1.09,.24,o)}function qe(e){let{crag:t,tower:n,curtain:r,manor:i,gate:a,drum:o,dome:s,ring:c,box:l,flag:u,ground:d,rng:f,windowAt:p}=e,m=12747364,h=10372401,g=14198148;t(0,0,-15,19,18,8478797,.82);let _=[[-4,13],[-11,11],[-16,5],[-15,-7],[-7,-12],[7,-12],[15,-7],[16,6],[10,12],[4,13]];r(_,-3,10,1.28,m,!0,!1);for(let[e,[t,r]]of _.entries())e>0&&e<9&&n(t,r,-3,1.66,12+e%3,m,0,12);a(0,13,2.7,1.84,m),o(0,-1,3,11.8,5.35,m,12),r(c(0,-1,11.5,12),7.6,2.02,.57,g);for(let e of[-1,1])i(e*7.5,7,4,6.6,3.3,5.67,g,h,e*.21),i(e*10.7,0,4,12,3.13,7.3,m,h,Math.PI/2);for(let e=0;e<5;e++)i(-8+e*4,-9,4,3.66,3.11,5+f()*2,m,h);i(0,.2,7,12.5,7.5,11.46,m,h),i(0,5.53,7,9,3.8,6.14,g,h),Ke(e,0,7.94,9,7,.48,g);for(let[t,r,i,a]of[[-6,1,16,1.92],[-4,-4,22,2.12],[.35,-4.3,26,2.93],[5.25,-3,19,1.85],[6.45,1.31,15,1.74],[-4.6,5,12,1.27],[4.75,5,13,1.3]]){n(t,r,7,a,i,m,0,10),o(t,r,7+i,.69*a,.93,g,10);for(let[n,s]of c(t,r,a*.88,5))o(n,s,i+5.4,.32,2.88,g,8),e.solid(n,s,i+8.28,.42,.035,1.6,h,8,2)}for(let e of[-1,1])u(e*3.18,7.6,10,1.55);let v=d(-36,-2);o(-36,-2,v-6,8.15,10.6,Z,14),o(-36,-2,v+4.6,6.95,2.8,Z,28),s(-36,-2,v+7.4,6.49,5.94,10913884);for(let[e,[t,r]]of c(-36,-2,7.4,7,1,Math.PI/7).entries()){n(t,r,v-3,1.17,12.53,Z,9465922,8,2.42);let i=e*q/7;for(let e=-1;e<=1;e++)p(-36+8*Math.sin(i)+e*.87*Math.cos(i),-2+8*Math.cos(i)-e*.87*Math.sin(i),v+1.43,.42,1.87,-i)}Ge(e,-18,-27,d(-18,-27)-2,8.34,9992544,!0);for(let t of[-1,1])for(let n=0;n<6;n++){let r=-29+n*2.32,i=17+t*2.36,a=d(r,i),s=[9389361,14334103,6776146,11368513,7947067,12890515][n];for(let e of[-1,1])for(let n of[-1,1])l(r+e*.98,i+n*.83,a-.26,.08,.08,2.45+n*t*.17,J,0,3);for(let n=0;n<7;n++){let o=(e,n)=>[r-1.12+e*.32,a+2.14+n*.21-.074*Math.sin(e*Math.PI/7),i+n*t*.99];e.face(o(n,-1),o(n+1,-1),o(n+1,1),o(n,1),n%2?s:Z,7);let c=o(n,-1),l=o(n+1,-1);e.face(c,l,[l[0],l[1]-.24,l[2]],[c[0],c[1]-.24,c[2]],n%2?s:Z,7)}l(r,i-.52*t,a,1.86,.58,.79,J,0,3);for(let n=0;n<3;n++)o(r-.64+n*.62,i-.52*t,a+.79,.26,.18,J,10,3),e.solid(r-.64+n*.62,i-.52*t,a+.97,.25,.11,.17,[h,X,6649148][n],8,6)}for(let e=0;e<35;e++){l(1.3-e*.38,20.8,-13,.41,2.39,2.11+e*.329,m);for(let t of[-1,1])l(1.3-e*.38,20.8+t*1.14,-10.91+e*.329,.43,.22,.53,g)}e.arch(-10.89,19.71,-.37,1.66,1.98,1.47,m,!0),Ue(e,10,27,-12)}function Je(e){let{tower:t,manor:n,beam:r,box:i,block:a,flag:o,torch:s,ground:c,arch:l}=e,u=7301476;n(-6.7,4.9,-1,10,4.87,6.33,u,Y),n(-6.7,4.31,4.95,9,3.84,2.71,J,Y,0,!0),t(-13,4.1,-1,2.22,12,u,Y,8,.92),t(12,3.8,-1,2.71,10,u,0,8);for(let e of[-1,1]){n(e*12.9,11.46,-1,9,4.13,4.63,u,Y,Math.PI/2),n(e*8.22,16.26,-2,7.35,3.8,5.36,J,Y,0,!0);for(let t=0;t<5;t++){let n=e*(5.4+t*1.48);i(n,14,-1,.16,.17,5,J,0,3),r([n,3.92,14],[n,4.72,16.1],.1)}for(let t=0;t<6;t++){let r=e*(16.85+t%2*4.5),i=t*3.02;n(r,i,c(r,i)-1,3.87,2.24,3.34,J,Y,0,!0)}s(e*2.31,8.72,1.29)}l(0,-1.03,0,1.43,1.98,1.77,u,!0),o(-4,7.43,2.37,1.53,`nightswatch`);for(let e=0;e<8;e++)a(-11+e*1.24,8,4.31,.98,1.77,.12,J,3);for(let e of[-1,1])for(let t of[-1,1])a(6+e*1.65,1+t*1.21,-1,.29,.32,25.1,J,3);for(let e=0;e<9;e++){let t=e*2.6;for(let e of[-1,1])a(6,1+e*1.21,t,3.69,.25,.2,J,3),r([6+e*1.65,t,-.22],[6+e*1.65,t+2.61,2.21],.11),r([6+e*1.65,t+2.61,-.22],[6+e*1.65,t,2.21],.1)}for(let e of[5.4,8.16])a(6,1,e,2.68,2.15,.22,Y,5);for(let e of[-1,1]){for(let t=0;t<=7;t++)a(4.73+t*.36,1+e,5.41,.062,.07,2.87,Y,5);r([6+e,8.36,1],[6+e*.3,24.4,1],.049,Y)}a(6,.05,23.24,5,6.1,.32,J,3),n(6,-1.06,23.48,4.8,3,2.43,J,Y,0,!0);for(let e=0;e<11;e++){let t=-16+e%5*4.14,r=30+Math.floor(e/5)*3.46;n(t,r,c(t,r)-1,3.65,2.68,2.7,J,Y,e*.18,!0)}}function Ye(e){let{crag:t,solid:n,face:r,curtain:i,manor:a,drum:o,ring:s,flag:c,smoke:l,windowAt:u,block:d,rng:f}=e,p=5590861;t(0,0,-16,18,21,5458241,.84),t(6,-14,-15,10,24,4800574);let m=(e,t)=>{let n=e*q/48,r=.53*Math.sin(5*n)+.81*Math.cos(9*n)+.29*Math.sin(17*n),i=[12.6,8.1,4.83,2.43][t]+r*.41;return[6+i*Math.sin(n),[1,10,15.5,8.9][t]+r*(t===2?1.36:.5),-14+Math.cos(n)*i]};for(let e=0;e<48;e++)for(let t=0;t<3;t++)r(m(e,t),m(e+1,t),m(e+1,t+1),m(e,t+1),t===2?2301728:5720901,4);o(6,-14,8.99,2.46,.1,3154204,28,4);for(let e=0;e<9;e++)l(6+f()*4,15,-14+f()*4);i(s(0,0,14,12,.81).slice(1),1,7,1.49,p,!1,!1);function h(e,t,n,i,a,o,s){for(let c=0;c<o;c++){if(!c&&n===14)continue;let l=c*q/o,u=(n,r,i)=>[e+Math.sin(l+n)*r,i,t+Math.cos(l+n)*r*s],d=u(0,n*1.17,i+a),f=u(-2.4/o,n,i+a*.7),m=u(2.4/o,n,i+a*.7),h=u(0,n*1.26,i),g=u(0,n*.76,i+a*.58);r(h,d,f,u(-2.4/o,n,i),p),r(h,d,m,u(2.4/o,n,i),p),r(f,d,g,null,p),r(m,d,g,null,p)}}h(0,0,14,1,10.3,12,.81);for(let[e,t,n,i]of[[-6,-2,14,3.18],[7,-1,13,3.24],[0,-4,23,4.44],[-8,4,8,2.27],[6,5,10,2.38]]){if(o(e,t,4,i,n,p,8),n===23){for(let i of[-1,1]){let a=e+i*3.41;d(a,t,n+3,.87,5,2.48,p),r([a-.44,n+5,t+2.5],[a+.44,n+5,t+2.5],[a+i*.31,n+6.9,t+2.86],null,p)}for(let r=-3;r<=3;r++)u(e+r*.73,t+4.14,n-.4,.24,2.93,0,r%2==0)}h(e,t,i,4,n*1.13,8,1);for(let r=-2;r<=2;r++)u(e+r*.53,t+i*.93,1+n,.22,2.37,0,r%2==0)}a(0,2.4,4,8.11,6.36,10,p,Y);for(let e=-3;e<=3;e++)n(e*1.21,2.4,13,.49,.07,3.64,Y,6,0,6.9);for(let t of[-1,1])e.box(t*5.54,10.74,2,4.3,1.65,6,p,-t*.25);e.gate(0,11.31,4,1.31,p,`baratheon-ds`);for(let e of[-1,1])c(e*2.35,5.66,10,1.65,`baratheon-ds`);for(let e=0;e<52;e++){let t=Math.sin(e*.12)*2,n=13+e*.33;d(t,n,-13,3.72,.68,17.17-e*.31,p);for(let r of[-1,1])d(t+r*1.74,n,4.12-e*.31,.31,.59,.62,p)}}function Xe(e){let{crag:t,tower:n,curtain:r,ring:i,manor:a,arch:o,drum:s,flag:c,block:l}=e;t(0,0,-58,12,61,8420472),s(0,0,2,9.6,3.42,Z),r(i(0,0,9.48,14),4,3,.75,Z);for(let[e,t,r,i]of[[0,-3,2.22,16],[-4,0,1.77,12],[4.3,-2,1.84,13],[-6,-4,1.29,9],[6,3,1.63,10],[2.1,5,1.43,7],[-3.9,5,1.48,8]])n(e,t,4,r,i,Z,7506075,12,1.8);a(0,1,5,7,5,6,Z,6781066),Ke(e,0,4.27,6,5,.62),o(0,8.96,5,1.07,1.16,1.4,Z,!0),c(-2,9.5,5.15,1.02);for(let e=-3;e<=3;e++)l(e*1.92,9.29,-3,1.86,.23,3.22,Ie,5),o(e*1.92,10.14,-3,.78,2.19,1.94,13223092);l(0,9.14,-3.3,14,4.28,.41,Z),l(0,9.14,.35,14,4.28,.33,Z);for(let t=-3;t<=3;t++)e.beam([t*1.92,-7,7.45],[t*1.92,-3.23,10.64],.31,10062712,0);o(-15.8,1,-13.5,5.56,7,1.85,Z);for(let e of[-1,1])l(-15.8,1+e*.84,.66,13.6,.22,.54,Z);t(-23,1,-62,5.13,54,7893352),n(-23,1,-10,2,14,Z,6388113)}function Ze(e){let{crag:t,curtain:n,ring:r,tower:i,manor:a,arch:o,flag:s,block:c,rng:l}=e,u=12954764;t(0,-2,-54,21,58,9271653,.72);for(let[t,a]of[19,14,9].entries()){let o=t*4+2;e.solid(0,-2,o-6,a*1.07,a,7,u,18,0,.69);let s=r(0,-2,a,18,.69);n(s,o,2.23,.85,u);for(let[e,[t,n]]of s.entries())e%3==0&&i(t,n,o-2,1.55,6,u,0,12)}for(let e=-2;e<=2;e++)a(e*5,-2,6,4.3,8.54,6+l()*4,u,8348750,0);i(-4,-4,11,3.71,10.4,u),i(4,-3,11,2.65,8.55,u),a(0,3.01,10,9.5,3.56,5.48,u,8475205),Ke(e,0,5.74,11,6,.61,u);for(let e of[-1,1])s(e*5,7.24,6.52,1.51);for(let e of[-1,1])t(-17,e*8,-52,6.7,49,8746340,1.08);e.rotate(-25,0,Math.PI/2,()=>{o(-25,0,-50,3.49,6,4,u),c(-25,.91,-50,6.93,.4,10,921104,5);for(let t of[-1,1])i(-25+t*4.29,.78,-50,1.14,13,u,0,12),s(-25+t*4.29,2.07,-44,1.19),e.torch(-25+t*3.67,2.19,-45,.36)}),He(e,-34,3,-49,.93,1.36)}function Qe(e){let{tower:t,manor:n,arch:r,block:i,flag:a,box:o,crag:s,torch:c}=e,l=10194558;for(let e of[-1,1]){let r=e*15;s(r,0,-12,8,14,7892061),t(r,0,-5,5.42,22,l),n(r,0,17.23,5.37,3.91,2.32,l,Y);for(let n of[-1,1])t(e*21,n*4,-4,2.08,14,l,0,12),t(r+n*3,3.98,-4,1.25,22,l,0,10),a(r+n*3,5.3,10.94,1.48,`frey`);n(e*23,0,-3.4,7,6.45,10,l,Y),c(e*7,1.87,6.72)}for(let e=-2;e<=2;e++)r(e*4.88,0,-10.8,2,12,3.2,l);i(0,0,3.89,25,3.27,.41,l);for(let e of[-1,1]){i(0,e*1.54,4.3,25,.4,.68,l);for(let t=-10;t<=10;t++)o(t,e*1.54,4.98,.5,.44,.55,l)}t(0,0,4.21,1.85,5.32,l,Y),a(0,1.98,5.61,1.04,`frey`)}function $e(e){let{curtain:t,manor:n,tower:r,gate:i,crag:a,arch:o,block:s}=e,c=11433824,l=[[-4,9],[-14,7],[0,-13],[14,7],[4,9]];a(0,0,-14,12,15,7562580,.83),t(l,-13,18,.99,c,!0,!1);for(let[e,t]of l.slice(1,-1))r(e,t,-13,2.89,21,c,Y);n(1,-2,1,9,4.37,7,c,4802634),n(7,3.21,0,6.37,3.76,5.29,c,Y,.39),r(0,-6,1,2.83,11,c,Y),i(0,9,1,1.42,c);for(let e of[-1,1])r(e*3.3,9,-13,1.66,18,c,0,14);o(0,9,-13,1.61,11.53,2,c,!0);for(let t=0;t<4;t++)e.rotate(0,12.5+4.39*t,Math.PI/2,()=>o(0,12.5+4.39*t,-13,1.8,11.64,3,c));s(0,19,.97,3.14,18,.33,J,3),Be(e,-6.68,2.39,1,6.82,11609638)}function et(e){let{id:t,tower:n,curtain:r,manor:i,gate:a,drum:o,dome:s,ring:c,block:l,box:u,flag:d,rng:f,crag:p,ground:m,torch:h,beam:g,arch:_,solid:v}=e,y=8944498,b=4550755;switch(t){case`kings-landing`:qe(e);break;case`castle-black`:Je(e);break;case`dragonstone`:Ye(e);break;case`the-eyrie`:Xe(e);break;case`casterly-rock`:Ze(e);break;case`the-twins`:Qe(e);break;case`riverrun`:$e(e);break;case`highgarden`:p(0,0,-7,22,10,8944727),o(0,0,2,20.5,1.16,8688197,48,6);for(let[e,t]of[20,13,8].entries()){let i=3+e*3,a=c(0,0,t,24);e&&o(0,0,i-3.01,t,3.16,Z),r(a,i-.61,2.57,.75,Z,!1);for(let e=0;e<24;e+=4)n(a[e][0],a[e][1],i-.66,1.21,4.96,Z,b,12)}for(let t=0;t<3;t++)for(let[n,[r,i]]of c(0,0,14.55+t*1.7,56).entries())(n+t*3)%9==0||Math.abs(r)<2||(u(r,i,3.14,2.2,.93,1.21,5730343,-n*q/56,6),n%4==0&&u(r,i,3.14,1.02,2.6,1.23,6323504,-n*q/56,6),t===2&&n%3==0&&Be(e,r,i,3.14,4.53));a(0,20,3,1.19,Z,`reach`,b),i(0,-1,9,10.41,5.2,5.77,Z,b),Ke(e,0,2.47,10,7,.57),n(-3,-3,11,2.2,8.17,Z,b),n(3,-4,11,1.94,7,Z,b);for(let e=0;e<20;e++)l(0,6+e*.64,8.86-e*.3,2.92,.69,.45,Z);break;case`storms-end`:p(0,0,-16,17,18,7103068),r(c(0,0,13,44),-3,10,3.4,y),n(-1,-3,-2,7.36,24,y,0,44),o(-1,-3,19,7.72,1.43,y,44),i(5,4,1,5.02,2.82,3.24,y,Y),_(0,14.97,1.4,1.51,2.27,1,y,!0);for(let e of[-1,1])d(e*3,14.55,2.71,1.74);break;case`harrenhal`:{let t=6379858;r([[-5,14],[-21,13],[-19,-15],[20,-16],[23,11],[4,14]],-6,11,1.63,t,!0,!1);for(let[n,r,i,a]of[[1,-6,33,4.38],[-9,-9,25,3.17],[12,-8,21,3.72],[-13,4,17,3.22],[5,4,23,3.41]])We(e,n,r,-1,i,a,t);a(0,14,0,1.87,t),i(-5,5,-2,7,4,7,t,Ie);for(let e=0;e<80;e++){let e=f()*36-18,t=f()*23-11;v(e,t,m(e,t)-1,1.28,.41,1+f()*3.2,y,5,4)}for(let t=0;t<12;t++)Be(e,16+Math.sin(t)*3.5,4+Math.cos(t)*3,0,3+f()*3);Be(e,16,4,0,9,11609638);break}case`pyke`:{let e=[[-19,9,4.24],[-6,12,5.5],[7,8,4.03],[19,11,3.66]];for(let[t,[r,a,o]]of e.entries()){if(p(r,0,-14,o+1.15,a+14,5787209),n(r,0,a-.7,o*.73,t===1?13:10,y,0,12),t===1&&i(r,3,a,7,3,5.57,y,Y),t===3&&d(r,2.83,a+3,1.81),!t)continue;let[s,c,u]=e[t-1],f=(e,t,n)=>[s+u*.71+e*(r-s-(o+u)*.71),c+(a-c)*e-5*e*(1-e)+n+.49,t];for(let e=0;e<26;e++){let t=e/26,n=(e+1)/26;g(f(t,0,0),f(n,0,0),.09,J);let[r,i]=f(t,0,0);l(r,0,i,.28,1.43,.13,J,3);for(let r of[-.66,.66])g(f(t,r,1),f(n,r,1),.041),e%4==0&&g(f(t,r,0),f(t,r,1.13),.066)}}break}case`oldtown`:p(0,0,-15,9,18,9537144),l(0,0,1,11,10,5,Y);for(let e=0;e<6;e++)n(0,0,6+e*5.51,5.1-e*.68,5.51,Z,0,16);h(0,0,39.35,1.16);for(let t=0;t<5;t++)e.smoke(f(),42,f());i(-15,-5,m(-15,-5)-3,12,6.67,10,Z,9261889),Ke(e,-15,-.86,2,6,.76);for(let e of[-1,1])n(-15+e*6,-6,-4,2.11,15,Z,b);break;case`white-harbor`:p(0,0,-8,15,10,8486516),r(c(0,-1,12,12,.79),-3,7.6,.94,Z),i(0,-2,2,13,6.5,8.7,Z,5529715);for(let[e,t,r]of[[-5,-4,16],[6,-3,11],[9,5,7],[-9,5,7]])n(e,t,1,2.05,r,Z,4281190);a(0,8.55,1,1.45,Z),Ue(e,0,19,-12);break;case`sunspear`:{let t=14985837;p(0,0,-14,18,16,11502933),r([[-4,12],[-14,11],[-16,-2],[-10,-11],[9,-13],[15,-3],[14,11],[4,12]],-6,12,1.45,t,!1,!1);for(let n of[-1,1]){i(n*9,-2,-2,12,5,10,t,9914407,Math.PI/2),Ke(e,n*8,9.1,2,4,.85);for(let t=0;t<4;t++)Ve(e,n*(5+t*2.4),14+t%2,m(n*(5+t*2.4),14+t%2),4.37+f()*2.1)}a(0,12,1.5,1.57,t),n(-4,-4,1,2.33,24,t),s(-4,-4,25,2.82,4.16,14064465),v(-4,-4,28.7,.38,.014,3.53,X,8,5),n(4,1,1,4.3,14,t,0,16),s(4,1,15,4.95,5.62,X);for(let[e,t]of c(4,1,4.29,12))o(e,t,11.56,.2,3.56,Z,8);break}default:return!1}return!0}function tt(e,t,n,r,i,a,o){let{solid:s,block:c,beam:l,torch:u}=e,d=e.detail?42:24;for(let e=0;e<d;e++){let l=i*(1-.904*e/d);s(t,n,r+a*e/d,l*Math.SQRT2,(l-i*.82/d)*Math.SQRT2,a/d+.012,o,4),e%6==0&&c(t,n,r+a*e/d,l*2+.18,l*2+.18,.18,11632720)}for(let e of[-1,1]){for(let o of[-1,1])l([t+o*i,r,n+e*i],[t+o*.096*i,r+a,n+e*.096*i],.21,14859657,0),l([t+o*.108*i,r,n+e*i],[t+o*.108*i,r+a,n+e*.096*i],.21,8738360,0);for(let o=0;o<d*2;o++)c(t,n+e*i*(1-.904*o/(2*d)),r+o*a/(2*d),i*.21,i*.048,a/(2*d)+.07,14927507)}c(t,n,r+a,.28*i,.28*i,.44,X,5);for(let e of[-1,1])u(t+e*.119*i,n+.097*i,r+a+1.16,i*.016)}function nt(e){let{id:t,tower:n,manor:r,solid:i,flag:a,gate:o,block:s,box:c,arch:l,ring:u,rng:d,curtain:f,crag:p,smoke:m,torch:h,beam:g,dome:_,ground:v,drum:y}=e,b=6456439;switch(t){case`braavos`:He(e,0,10,0,1.51,.16),He(e,-6,23,0,.87,1.5,11559743),He(e,-3,16,0,.73,.88);for(let e of[-1,1]){let t=e*22;if(p(t,-8,-1,9,14,6643794),e===1){s(t,-8,11,14,8,9,Z);for(let e=0;e<9;e++)y(t-6.44+1.61*e,-3,13,.36,7.3,Z,10),y(t-6.44+1.61*e,-3,19.92,.52,.47,X,10,5);s(t,-7,20.3,14.74,10.01,.77,Z);for(let e=0;e<13;e++)s(t,-2+e*.45,13.42-.42*e,14,.61,.44,Z);a(t,-1.89,16.23,2.6)}else{s(t,-8,12,12,10,10,6448228),s(t,-8,21.82,12.64,10.64,.69,Y),l(t,-2.58,13,2.13,3.92,1.27,9602673,!0);for(let e of[-1,1])s(t+e,-2.31,13,1.99,.42,4.39,e>0?Z:2367261,3),y(t+e*4.92,-3,11,1.28,13,7170149),h(t+e*2.93,-1.74,15.24)}}for(let e of[-1,1]){for(let t=0;t<3;t++)i(e*(9.8-t*.8),0,15.8+t*2.34,1.93,1.93,.27,X,16,5);g([e*9.94,15.11,1.65],[e*7.62,21.61,1.91],.28,b,5),g([e*.18,46.62,2.24],[e*1.83,46.97,1.89],.18,b,5),g([e*1.91,46.29,1.5],[e*1.36,43.39,1.98],.23,b,5);for(let t=0;t<7;t++)g([e*1.83,45.03,1.31-t*.37],[e*2.71,41.5,1.78-t*.52],.27,4941147,5)}for(let e of[-1,1]){for(let t=0;t<4;t++)i(6.22*e,0,39.28+t*.58,2.58-t*.24,2.36-t*.23,.62,b,20,5),y(6.22*e,0,39.28+t*.58,2.59-t*.24,.12,X,20,5);for(let t=0;t<3;t++)i(e*1.42,2.65,34+t,1.62,1.49,.88,b,16,5,.47);for(let t=0;t<6;t++)g([e*(.19+t*.41),39.16+t*.19,4.07],[e*(1.26+t*.52),40.4+t*.28,3.38],.074,X,5);g([e*.29,46.19,2.42],[e*1.62,46.44,1.97],.082,X,5)}for(let e=0;e<27;e++){let t=e*q/27;y(Math.sin(t)*4.73,Math.cos(t)*2.94,32.28,.124,.24,X,7,5)}for(let e=0;e<26;e++){let t=e*q/26;g([7+1.43*Math.cos(t),35+1.43*Math.sin(t),4.64],[7+5.61*Math.cos(t),35+5.61*Math.sin(t),3.07],.052,X,5)}for(let e=0;e<10;e++){let t=1.43*Math.sin(Math.PI*(e+.5)/10);i(7,4.51,33.54+.29*e,t,t,.31,b,24,5,.89)}break;case`meereen`:tt(e,0,0,-.54,16.77,31,13342043);for(let t of[-1,1]){let n=t*27;tt(e,n,-15,v(n,-15)-1,8.1,14,11170368),Ke(e,t*9.18,17.35,0,7,.81,14728589),a(t*3.06,17.3,1.41,1.67);for(let n=0;n<5;n++)Ve(e,t*(6+n*1.91),20.64,v(t*(6+n*1.91),20.64),3.5+d()*2)}Ge(e,-25,13,v(-25,13)-2.53,9.91,12093793),i(0,0,30.76,1.8,.22,2.7,X,4,5);break;case`valyria`:for(let[t,n,r,i]of[[-10,-7,30,3.3],[-17,3,16,2.43],[7,-3,21,3.8],[16,-10,27,2.83],[19,3,12,2.55]]){p(t,n,-2,i*1.86,8,3748920),We(e,t,n,5,r,i,4998212);for(let e=0;e<3;e++)m(t+d()*3,6+d()*9,n)}for(let e=0;e<6;e++)e!==2&&l(-14+5.86*e,5,-2,2.4,9,2.67,5391681);for(let e=0;e<122;e++){let t=d()*56-28,n=d()*43-24;Math.abs(t)<4||(i(t,n,-2,d()*2.92,.28,2+d()*6,4012342,6,4),e%9==0&&h(t,n,4,.38))}break;case`qarth`:for(let[e,t]of[13,18,23].entries()){let n=[15980171,12159584,14593910][e],r=u(0,0,t,32,.78);f(r.slice(2,-1),-7,17-e*2,1.41,n,!0,!1);let i=r[2][1],a=r[2][0];o(0,i,0,1.59,n);for(let t of[-1,1]){s(t*(a+3)*.5,i,-4,a-3,1.49,14-e*2,n);for(let e=0;e<3;e++)c(t*(5+e*1.21),i+.72,-1,.59,.97,6.92,n)}}n(-5,-3,0,3.73,19,5525334,0,16);for(let[e,t]of u(-5,-3,3.81,10))i(e,t,0,.64,.17,20.32,4407369,6);_(4,-2,11,4,5.34,X),y(4,-2,0,3.94,11,Z);break;case`pentos`:p(0,0,-13,16,15,11241053),r(0,-3,1,15,7.5,7,Z,11625281);for(let t of[-1,1]){y(t*8,-2,1,2.53,8.35,Z),_(t*8,-2,9.35,2.91,3.61,7439732);for(let n=0;n<4;n++)Ve(e,t*(6.86+n),4.1+n,2,5+d()*3.53)}Ke(e,0,2.35,2,7,.8),a(0,2.91,3.19,1.44),s(0,7,2.11,5.68,7.13,.14,4820368,5),Ue(e,0,20,-12);break;case`vaes-dothrak`:y(0,-4,-1,6.71,6.73,J,16,3),i(0,-4,5.71,7.51,1.4,4.68,10713424,16,7),i(0,-4,10.39,1.81,.16,2.01,J,12,7);for(let[e,t]of u(0,-4,6.87,24))g([e,0,t],[e,6.31,t],.19,J);a(0,3.21,1.22,1.73);for(let e of[-1,1]){let t=e*4.61;y(t,11.23,-1,1.84,2.66,8020810);let n=(n,r,i=0)=>[t+e*n,r,11.23+i];for(let e of[-1,1])g(n(.26,1.43,.35*e),n(.22,3.83,.35*e),.24,b,5,.35),g(n(.03,5.29,.34*e),n(-1.52,5.15,.34*e),.24,b,5,.14),g(n(-1.52,5.15,.34*e),n(-1.84,4.4,.34*e),.14,b,5);g(n(.41,3.51),n(-.4,5.71),.73,b,5,.67),g(n(-.4,5.58),n(-.16,7.37),.59,b,5,.41),g(n(-.16,7.37),n(-1.5,6.62),.46,b,5,.29)}for(let e=0;e<131;e++){let t=e*2.4,n=12+24*d(),r=Math.sin(t)*n,a=Math.cos(t)*n;if(Math.abs(r)<6&&a>0)continue;let o=v(r,a),s=e%2?10057033:12161128;y(r,a,o-.58,1.63,2.13,s,9,7),i(r,a,o+1.55,1.76,.28,1.32,s,9,7)}break;case`astapor`:case`yunkai`:{let n=t===`astapor`?11883319:14397268;tt(e,0,-2,0,7.8,13.11,n),f(u(0,0,11,12),-3,6,1,n),o(0,11,0,1.16,n);break}case`volantis`:f(u(0,-2,13,18),-5,11,1.84,Y);for(let e of[-1,1])n(e*4,-1,0,2,14,10504759,11555628);for(let e=0;e<7;e++)l((e-3)*5.86,15,-13,2.4,13,4.27,9269855),r((e-3)*5.86,14,3.22,4.28,2.03,3.4,Z,9522743);break;default:return!1}return!0}var rt={"last-hearth":[6,8419704,Y,14],dreadfort:[7,10196365,0,16],karhold:[5,8682609,4801106,15],"bear-island":[5,8417882,Y,8],"deepwood-motte":[8,8807756,Y,10],"torrhens-square":[4,Z,0,11],runestone:[6,9930096,0,13],driftmark:[8,12168593,5599351,11],"horn-hill":[4,13018490,9193523,9],"the-arbor":[5,14335370,8932915,10],"griffins-roost":[6,11493958,5846071,15],tarth:[7,11902344,0,13],starfall:[8,Z,8618365,17]};function it(e,t){let{id:n,rng:r,ground:i,tower:a,solid:o,block:s,gate:c,ring:l,curtain:u,manor:d,arch:f,crag:p,beam:m,torch:h,dome:g,flag:_}=e,v=8550508;if(rt[n]){let[t,r,i,o]=rt[n],s=l(0,0,8,t,.86,Math.PI/t);p(0,0,-12,9,13,7364686),u(s,-3,6.81,1,r);for(let[e,[t,n]]of s.entries())a(t,n,-2,1.19,7+e%3,r,i,10);a(-1.41,-2.48,1,2.42,o,r,i,n===`torrhens-square`?4:12),d(1,.9,.93,7.89,3.97,o*.43,r,i||3748664,0,n===`deepwood-motte`),n===`dreadfort`?_(0,6.96,1.27,1.42,`bolton`):f(0,s[0][1]+.55,1,1.01,1.45,.84,v,!0),(n===`starfall`||n===`horn-hill`)&&Ke(e,.5,3.49,1,5,.61);return}switch(n){case`eastwatch`:case`nightfort`:n===`eastwatch`?(a(-5,3,-2,2.94,14,v,Y,8),d(2,4,-1,8,4,6,v,Y),_(1,6.12,2.01,1.58,`nightswatch`)):(We(e,-5,5,-2,11,2.3,v),We(e,5,3,-2,8,1.9,v),f(0,3,0,1.88,2.2,2,v,!0));break;case`queenscrown`:case`tower-of-joy`:p(0,0,-9,6,10,7558210),a(0,0,1,3.27,11,n===`tower-of-joy`?11363651:v,0,n===`tower-of-joy`?4:18),f(0,3.42,1,1.04,1.69,.63,v,!0);break;case`moat-cailin`:case`summerhall`:case`castamere`:for(let[t,n,r]of[[-5,3,10],[1,-4,14],[6,2,7]])We(e,t,n,-3,r,2.45,v);for(let e=0;e<32;e++)o(r()*18-9,r()*12-6,-2,1.36,.7,2+r()*3,v,6,4);if(n===`summerhall`)for(let e=-2;e<=2;e++)f(e*2.44,5,0,1,2.53,1,v);break;case`bloody-gate`:case`gates-of-the-moon`:case`golden-tooth`:for(let e of[-1,1])p(e*11,0,-9,5.3,22,v),a(e*5,0,-3,2.54,14,11770487),s(e*6,0,-3,8.8,2.8,10,11770487);c(0,1,0,1.51,n===`bloody-gate`?v:13219477);break;case`ten-towers`:for(let e=0;e<10;e++){let t=e%5*5-10,n=e<5?4:-4;a(t,n,-5,1.83,12+r()*7,v,Y,10),e%5&&f(t-2.5,n,-3,2.05,6,1.5,v)}break;case`water-gardens`:d(0,-4,-2,14,4,7,Z,9324839),Ke(e,0,-1.41,0,8,.73),s(0,3,.22,6.48,7.12,.15,4426899,5);for(let t of[-1,1])for(let n=0;n<4;n++)Ve(e,t*5,1+n*2.01,0,5+r()*2);break;case`crasters-keep`:case`hardhome`:case`thenn`:d(0,0,-1,8.54,4.68,4.12,J,Y,0,!0);for(let[e,t]of l(0,0,7.63,9))n!==`crasters-keep`&&d(e,t,i(e,t)-1,3.64,2.48,2.88,J,Y,e,!0);for(let[e,t]of l(0,0,n===`crasters-keep`?6.41:10.21,102))t>0&&Math.abs(e)<1.6||o(e,t,i(e,t)-.78,.33,.17,3.38+r()*.67,J,6,3);h(0,3.41,1.13,.33);break;case`fist`:p(0,0,-11,14,15,v),u(l(0,0,10,22),3,2.4,.94,v,!1);for(let[e,t]of l(0,0,6,8))o(e,t,4,1.57,.16,2.47,J,7,7);h(0,0,4.4,.53);break;case`raven-cave`:p(0,-2,-6,11,13,v),Be(e,0,-1,7,9,11609638);for(let e=0;e<12;e++)m([0,8,0],[r()*13-6,0,r()*3+5],.41,Z,3,.13);f(0,8.2,0,1.56,1.36,1.72,v,!0);break;case`haunted-forest`:case`whispering-wood`:for(let t=0;t<64;t++){let t=r()*25-12,a=r()*24-12;Be(e,t,a,i(t,a),3.55+r()*3,n===`haunted-forest`?4084808:3888681)}n===`haunted-forest`&&Be(e,0,4,0,11,11609638);break;case`frostfangs`:case`always-winter`:case`red-waste`:for(let e=0;e<46;e++){let e=r()*38-19,t=r()*23-18,a=n===`red-waste`;o(e,t,i(e,t)-3,4+r()*4,.17,a?4+r()*4:8+r()*18,a?14653788:13294818,8,a?4:-1,a?.46:1)}break;case`the-trident`:case`blackwater-rush`:for(let[t,n,r]of[[0,0,.89],[6,1,.64],[-7,0,.77]])He(e,t,n,0,r,1.26);break;default:if(!t)throw Error(`Missing landmark `+n);let y=n===`qohor`?7035983:n===`tyrosh`?12223588:Z;u(l(0,0,9,12),-5,8,.85,y),d(0,-1,-2,8.8,4.6,8.42,y,9983550);for(let e of[-1,1]){let t=e*4.55;a(t,-2,-1,1.85,10+e,y,n===`norvos`||n===`qohor`?Y:0,12),n!==`norvos`&&n!==`qohor`&&g(t,-2,9+e,2.21,2.37,n===`lys`?X:4948599)}if(n===`norvos`)for(let[e,[t,n]]of l(0,0,5.92,3).entries())a(t,n,-3,1.66,13+e*2,y,Y);if(n===`lorath`)for(let e=0;e<3;e++)u(l(0,1,5+e,16).slice(e+1),0,1.1,.39,y,!1,!1);if(n===`tyrosh`)for(let t=0;t<6;t++)Ve(e,6*Math.sin(t*q/6),5,0,4);f(0,9.44,0,1.12,1.46,.8,y,!0)}}function at(e,t){let n=de(314),r=[],i=[],a=[],o=[],s=[],c=[],l=[];function d(e,t,n,r,i,a){o.push(f+e,m+t,p+n),s.push((r>>16)/255*i,(r>>8&255)/255*i,(r&255)/255*i,a),c.push(m),l.push(f,p)}let f=0,p=0,m=0;function h(e,t,n,a,o,s,l,u=8,h=0,g=1){h===1&&i.push(f+e,m+n+s*.5,p+t);function _(r,i,c=!1){let f=(r+.5)*Math.PI*2/u,p=c?0:i?o:a;d(e+Math.cos(f)*p,n+(i?s:0),t+Math.sin(f)*p*g,l,i?1:.78,h)}let v=c.length;_(0,!0,!0);for(let e=0;e<u;e++){_(e,!1),o&&_(e,!0);let t=v+1+e*(o?2:1),n=v+1+(e+1)%u*(o?2:1);o?r.push(t,t+1,n,n,t+1,n+1,t+1,v,n+1):r.push(t,v,n)}}function g(e,t,n,r,i,a,o,s=0){h(e,t,n,r*.7071,r*.7071,a,o,4,s,i/r)}function _(t,n,i,o,s,l,u,h){g(t,n,i,o,s,l,u);let _=i+l+s*.46,v=Math.min(...[-1,1].flatMap(r=>[-1,1].map(i=>e(f+t+r*o*.61,p+n+i*s*.61))))-m;v<i&&g(t,n,v-1,o+.12,s+.12,i-v+1.08,7496532,4),o>2.4&&Math.sin(t*75+n*13)>.67&&a.push(f+t+o*.31,m+_+.86,p+n);let y=c.length,b=(e,r,a=!1)=>d(t+(o*.5+.21)*e,a?_:i+l,n+r*(s*.5+.18),h,a?1:.78,2);for(let e of[-1,1])b(-1,e),b(1,e),b(1,0,!0),b(-1,e),b(1,0,!0),b(-1,0,!0),b(e,1),b(e,-1),b(e,0,!0);for(let e=0;e<18;e++)r.push(y+e);Math.sin(t*75+n*13)>.06&&(g(t+o*.31,n,_-1.1,.36,.41,1.63,u),g(t+o*.31,n,_+.48,.48,.5,.14,h));for(let e=.54;e<o-.23;e+=1.12)for(let r=l-1.35;r>.25;r-=2.6)g(t+e-o*.5,n+s*.5,i+r,.29,.14,.72,2367001,1)}function v(e,t,n,r,s=!1){let c=[o,a,i],l=c.map(e=>e.length);r();let u=Math.cos(n),d=Math.sin(n);c.forEach((n,r)=>{for(let i=l[r];i<n.length;i+=3){let r=i+(s?1:2),a=n[i]-f-e,o=n[r]-(s?m:p)-t;n[i]+=a*(u-1)-o*d,n[r]+=a*d+o*(u-1)}})}function y(r){let i=e=>e[Math.floor(n()*e.length)],a=r?[5260610,4740181,7754819,4683632]:[10046772,7878696,9328451,11559997,6571065,6831152],o=r?[12167828,12037524,9539969]:[12033666,13150343,11830626,10123622],s=t?2.55:3.35;for(let t=-53;t<55;t+=s){let c=2.6*Math.sin(t*.125);for(let l=-61;l<(r?54:14);l+=s){let u=l+c+n()*.41,d=t+Math.sin(l*.18)*1.52,h=Math.hypot(u,d);if(h>(r?49:58)||h<(r?16:19)||n()<.08||Math.abs(l+24)<1.6||Math.abs(t+17)<1.4||!r&&(Math.hypot(u+36,d+2)<9||Math.hypot(u+18,d+27)<9.5||Math.hypot(u+23,d-17)<6)||r&&Math.abs(Math.abs(u)-22)<10&&Math.abs(d+8)<10||!r&&(d>18||d>14&&u>-15))continue;let y=e(f+u,p+d);if(y<8||y>25||Math.abs(e(f+u,p+d+1.4)-e(f+u,p+d-1.4))>2.96||Math.abs(e(f+u+1,p+d)-e(f+u-1,p+d))>2.6)continue;let b=s*(.61+n()*.27),x=2.3+n()**1.5*3.8,ee=.29*Math.cos(t*.125)+(n()>.65?1.57:0),S=i(o);v(u,d,ee,()=>{_(u,d,y-m-1.48,b,s*.66,x,S,i(a)),x>4&&g(u,d,y-m+x-1.83,b+.16,s*.66+.17,.15,6640961)})}}}function b(e,t,n,i,a,o=0){let l=c.length;if(d(...e,a,1,o),d(...t,a,1,o),d(...n,a,1,o),r.push(l,l+1,l+2),i&&(d(...i,a,1,o),r.push(l,l+2,l+3)),o===10)for(let e=0;e<4;e++){let t=(l+e)*4;s[t]=Number(e===1||e===2),s[t+1]=Number(e>=2),s[t+2]=a===11609638?1:a===4084808?.5:0}}function x(e,t,n,r,i,a,o,c,l){let u=s.length;b(e,t,n,r,0,8);for(let e=0;e<4;e++)s[u+4*e]=(a+Number(e===1||e===2))/c,s[u+4*e+1]=(o+Number(e>=2))/l,s[u+4*e+2]=i}let ee=[],S=new Map,C=0,w=0;function T(e){S.set(e,{lights:[C,i.length/3-C],smoke:[w,a.length/3-w]}),C=i.length/3,w=a.length/3}function E(e){if(!c.length)return;let t=new u;t.setAttribute(`position`,new te(o,3)),t.setAttribute(`pigment`,new te(s,4)),t.setAttribute(`anchor`,new te(l,2)),t.setAttribute(`base`,new te(c,1)),t.setIndex(r),ee.push({geo:t,id:e,x:f,z:p}),T(e),o.length=s.length=l.length=c.length=r.length=0}let ne=j[`the-wall-line`].points;for(let e=1;e<ne.length;e++){let[t,r]=ne[e-1],[i,a]=ne[e];for(f=t;f<i;f+=2){p=F(r+(a-r)*(f-t)/(i-t))-5;let e=35.2+n()*.21;g(0,0,-1,2.12,5.17,e+1,14214638,-1),g(0,0,e,2.16,5.48,.35,14806514,-1);for(let t of[-1,1]){g(0,t*2.57,e+.27,2.19,.36,.48,14674932,-1);let r=Math.abs(f-352)<4;if(h(0,t*2.28,0,r?1.21:2.16+n(),.32+n(),e-.27-n()*3,11129312,6,-1,.69),!r)for(let e=0;e<3;e++)h(n()*2,t*(3.32+2*n()),1,2+n()*1.3,.28,13+n()*10,11193569,6,-1)}}}E(`the-wall`);for(let s of re){f=s.x,p=F(s.y),m=e(f,p);let c=s.id;if(c===`winterfell`||c===`the-wall`)continue;m=Oe(c,m),n=de(314+f+Math.floor(p));let l=Re(c,s.regionId,t,(t,n)=>e(f+t,p+n)-m,h,g,v,b,x,(e,t,n)=>a.push(f+e,m+t,p+n),(e,t,n)=>i.push(f+e,m+t,p+n));if(c===`kings-landing`&&y(!1),c===`meereen`||c===`sunspear`){let r=t?3.5:4.9;for(let t=-48;t<=48;t+=r)for(let i=-44;i<44;i+=r){let a=Math.hypot(t,i);if(a>49||Math.min(Math.abs(t),Math.abs(i))<1.6||n()<.18||(c===`meereen`?Math.max(Math.abs(t),Math.abs(i))<19||Math.hypot(t+25,i-13)<11||Math.hypot(Math.abs(t)-27,i+15)<10:a<19)||c===`meereen`&&t<-35||i>14&&Math.abs(t)<8)continue;let o=e(f+t,p+i);if(o<8||o>20||Math.abs(e(f+t,p+i+1.8)-e(f+t,p+i-1.8))>3.41)continue;let s=1.45+n()*2.93,l=n()>.5?13344363:15320984;g(t,i,o-m-2,r*.86,r*.84,s+2,l),g(t,i,o-m+s,r*.9,r*.88,.21,15123851),n()>.57&&g(t+.32,i,o-m+s,1.8,1.9,1.34,l),g(t,i+r*.42,o-m+s-1,.37,.21,.62,5716001,1)}}if(c===`braavos`){y(!0);let e=6717816,t=4611156,i=11835231;for(let r of[-1,1]){let a=r*10;for(let e=0;e<48;e++)h(a+r*n()*7-2*r,n()*14-7,-2,2.5+n()*2,n()*1.9,10+n()*8,6315606,6);h(a,0,12,4.1,3,3,t,16,0,1.38),h(a,1,14,2.2,1.62,1.72,e,14,0,1.76),v(a,15,r*.335,()=>{h(a,0,14,1.52,1.93,6,t,14),h(a,0,19,1.93,1.56,3,e,14),h(a,0,21.6,1.77,1.82,1.3,i,14),h(a,0,22.5,1.9,2.67,8,e,16),h(a,.84,21,1.27,.86,2.7,t,14)},!0)}h(0,0,27,7,4.16,6,t,20,0,.57);for(let t=0;t<31;t++){let n=t*6.283/31;v(0,33,Math.sin(n)*.38,()=>h(4.52*Math.sin(n),2.89*Math.cos(n),27.4,.68,.4,5.6,e,7),!0)}for(let[n,r,a,o,s]of[[32,4.7,4.58,1,i],[33,4.4,5.2,4,e],[37,5.2,6.7,3,e],[40,6.7,5.7,2,e],[42,5.7,2.15,1.45,t],[43,1.75,1.83,2.1,e],[44,1.94,2.35,3.52,e],[47,2.74,2.15,1.85,t],[48.8,2.2,.1,1.38,t]])h(0,0,n,r,a,o,s,20,0,n>=43?1:.62);for(let n of[-1,1])g(n*.86,2.07,46,.7,.23,.21,16755520,1),g(n*1.63,1.38,44,.66,1.08,3.4,t),h(n*2.86,1.5,37,2.35,2.26,3.8,e,16,0,.95),h(n*6,0,39,2.34,2.1,2.9,t,14);g(0,2.31,45,.42,.32,2.26,t),h(0,0,46.92,2.86,2.83,.43,i,20),g(0,-.5,49,.54,4.73,1.8,6438187),v(-6,40,.96,()=>{h(-6,0,40,1.9,1.34,7,e,14),h(-6,0,46,1.6,1.03,6,t,14),h(-6,0,51,1.27,1.32,2,i,14),h(-6,0,53,1.4,1.21,1.9,e,12)},!0),v(-17.4,48,.34,()=>{h(-17.4,0,44,.4,.4,6,i),g(-17.4,0,49.46,5,.8,.46,i),h(-17.4,0,50,1.06,.69,7,10198929,4,0,.46),h(-17.4,0,57,.69,0,2,10198929,4,0,.46)},!0),h(7,0,33,1.38,2.13,7,e,12);for(let e=0;e<50;e++){let n=e*Math.PI/25;h(7+6*Math.cos(n),3,35+6*Math.sin(n),.22,.22,.4,i);let a=o.length;for(let e of[0,1.8,5.85,6.24])for(let r of[n,n+Math.PI/25])d(7+e*Math.cos(r),35+e*Math.sin(r),4.7-e*e*.054,e===6.24?i:t,1,0);for(let e=a/3;e<a/3+6;e+=2)r.push(e,e+1,e+2,e+1,e+3,e+2)}}if(s.kind===`city`&&![`braavos`,`meereen`,`kings-landing`,`vaes-dothrak`].includes(c)){let r=c===`qarth`?24:[`pentos`,`oldtown`,`white-harbor`].includes(c)?16:11;for(let i=0;i<360;i++){let a=i*2.4,o=r+Math.sqrt(i)*.77,s=o*Math.sin(a),l=o*Math.cos(a);if(c===`qarth`&&l>0&&Math.abs(s)<12||Math.abs(s)<1.75||Math.abs(l)<1.3||!t&&i%3==0||c===`oldtown`&&s<-8&&l<2&&l>-11||c===`volantis`&&l>8||c===`white-harbor`&&s>17||c===`yunkai`&&s>16)continue;let u=e(f+s,p+l);if(u<8||u>23||Math.abs(e(f+s+1.31,p+l)-e(f+s-1.31,p+l))>2.83||Math.abs(e(f+s,p+l+1.29)-e(f+s,p+l-1.29))>2.89)continue;let d=c===`astapor`?11623738:c===`yunkai`?14333543:c===`white-harbor`?13291721:12889485;c===`qarth`||c===`astapor`||c===`yunkai`?g(s,l,u-m-1.7,2.21,2.27,3.33+n()*3,d):v(s,l,-a,()=>_(s,l,u-m-1.66,1.89+n()*.69,1.87,3+n()*2.67,d,p<490?5527130:9983289))}}!et(l)&&!nt(l)&&it(l,s.kind===`city`),E(c)}return{meshes:ee,fires:i,chimneys:a,effects:S,markEffects:T}}var Q=`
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
`,ot=`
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
}`,st=Q+`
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
}`,ct=`
varying vec3 p;
void main(){
  p=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,lt=Q+`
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
}`,ut=`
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
}`,dt=Q+`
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
}`,ft=Q+`
void main(){
  vec3 v=normalize(p-cameraPosition);
  vec2 q=v.xy*450.+v.z*90.;
  float star=step(.985,n(floor(q)+.5))*(1.-smoothstep(.02,.34,length(fract(q)-.5)));
  vec3 c=mix(skyline(v),vec3(.022,.045,.12)*lightLevel,smoothstep(.28,.78,v.y));
  c+=star*night*smoothstep(-.04,.09,v.y);
  gl_FragColor=vec4(c,1.);
}`,pt=Q+`
void main(){
  vec2 uv=p.xz*vec2(.006,.014)+vec2(time*.026,.0);
  float layer=fbm(uv+fbm(uv*2.6)*.95);
  float feather=fbm(uv*3.7-vec2(time*.024,0.));
  float cloud=smoothstep(.57,.88,layer+.19*(feather-.5));
  vec3 c=mix(haze,sun,feather*.88)*lightLevel;
  float alpha=smoothstep(280.,1000.,range)*cloud*rise*.69;
  gl_FragColor=vec4(c,alpha);
}`,mt=Q+`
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
}`,ht=`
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
}`,gt=`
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
}`,_t=`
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
}`,vt=Q+`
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
}`,yt=k.map(e=>{let t=new Path2D,n=e.geometry.type===`Polygon`?[e.geometry.coordinates]:e.geometry.coordinates;for(let e of n)for(let n of e){for(let[e,r]of n)t.lineTo(e,r);t.closePath()}return{path:t,id:e.properties.id}}),bt={Sunrise:[.91,.12,.87,16236433,16756858],Daylight:[1.12,0,0,10601165,16772029],Sunset:[.86,.24,1,14126696,16746555],Twilight:[.64,.72,.6,6907013,12489404],Night:[.52,1,.17,2439512,7708639]},xt=e=>new f(e).convertLinearToSRGB();async function St(){return Promise.all([`surfaces`,`conifers`,`horizon`,`orbit`,`stark`,`bolton`,`winterfell`,`architecture`].map(async e=>{let t=new Image;return t.src=e===`stark`||e===`bolton`?T(e):`/game-of-thrones-map/living/`+e+`.webp`,await t.decode(),t}))}function Ct(o,f,g,x,S,T){let D=o.querySelector(`canvas`),O=D.getContext(`webgl2`,{antialias:f!==`Low`,alpha:!1});if(!O)throw Error(`WebGL 2 unavailable`);let k=new ee({canvas:D,context:O});k.debug.onShaderError=T;let A=new w,j=ne(),M=f===`High`||f===`Balanced`&&D.clientWidth>760,{mesh:oe,height:fe}=he(M),R=Me(D,fe,j,S),{camera:z,current:B}=R,me=de(42),_e=new m(Uint8Array.from({length:65536},()=>me()*256),256,256,p);_e.wrapS=_e.wrapT=c,_e.minFilter=_e.magFilter=n,_e.needsUpdate=!0;let ye=new i(document.querySelector(`.leaflet-image-layer`));ye.generateMipmaps=!1,ye.minFilter=n,ye.needsUpdate=!0;let V=new Uint8Array(oe.attributes.position.count),H=oe.parameters.widthSegments+1;for(let e=0;e<V.length;e++)if(!(oe.attributes.position.getY(e)<=0))for(let t=-3;t<=3;t++)for(let n=-3;n<=3;n++){let r=e+H*t+n;V[r]=Math.max(V[r],255-Math.sqrt(t*t+n*n)*68)}let U=new m(V,H,oe.parameters.heightSegments+1,p);U.magFilter=U.minFilter=n,U.needsUpdate=!0;let W=pe(),G=pe(),be=M?3072:1536,K=new t(be,be*2/3,{format:p}),[xe,Se,Ce,we,Te,Ee,Oe,ke]=x.map(e=>{let t=new i(e);return t.anisotropy=M?4:2,t.needsUpdate=!0,t});Ce.wrapS=s;let Ae=fe(ve.x,ve.z),je=De(Ae,M),q=M?1024:512,J=new t(q,q,{format:p}),Ie=ze(),Y=new t(q,q,{format:p}),X={banners:{value:Ie.texture},architecture:{value:ke},streetDepth:{value:Y.texture},streetOrigin:{value:new r(-300,-300)},winterOrigin:{value:new a(ve.x,Ae,ve.z)},stonework:{value:Oe},heraldry:{value:Te},keepDepth:{value:J.texture},center:{value:new r},viewport:{value:0},orbit:{value:we},surfaces:{value:xe},conifers:{value:Se},horizon:{value:Ce},shadowField:{value:K.texture},dry:{value:0},valley:{value:0},alpine:{value:0},rise:{value:0},time:{value:0},grain:{value:_e},coast:{value:U},parchment:{value:ye},lines:{value:ge()},domains:{value:new _(W.canvas)},oldDomains:{value:new _(G.canvas)},shift:{value:1},roads:{value:0},night:{value:0},lightLevel:{value:1},dusk:{value:0},cold:{value:0},range:{value:0},sun:{value:xt(16772029)},haze:{value:xt(10601165)}};function Z(e,t,n){let r=new y(e,new l({uniforms:X,vertexShader:t,fragmentShader:n,side:2}));return A.add(r),r}let Le=Z(je.geo,_t,vt),Re=new l({uniforms:X,side:2,vertexShader:`uniform vec3 winterOrigin;
    void main(){
      gl_Position=vec4((position.xz-winterOrigin.xz)/40.,1.-position.y/24.,1.);
    }`,fragmentShader:`void main(){gl_FragColor=vec4(1.-gl_FragCoord.z,0.,0.,1.);}`}),Be=new b(-40,40,40,-40,0,100);Be.position.set(ve.x,80,ve.z),Be.lookAt(ve.x,0,ve.z),A.overrideMaterial=Re,k.setRenderTarget(J),k.render(A,Be),k.setRenderTarget(null),A.overrideMaterial=null,Re.dispose(),Z(oe,ot,st);let Ve=at(fe,M);Ve.fires.push(...je.fires),Ve.chimneys.push(...je.chimneys),Ve.markEffects(`winterfell`);let He=Ve.meshes.map(({geo:e,...t})=>({...t,model:Z(e,ut,dt)})),Ue=new l({uniforms:X,side:2,vertexShader:`uniform vec2 streetOrigin;
      void main(){gl_Position=vec4((position.xz-streetOrigin)/54.,1.-position.y/64.,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(1.-gl_FragCoord.z,0.,0.,1.);}`}),We=new y(new u,Ue);We.frustumCulled=!1;let Ge=new w;Ge.add(We);let Ke=``;function qe(e,t,n){let r,i=54,a=Q.atlas.selection,o=a?.kind===`site`?ce[a.id]?.parentId:a?.kind===`location`?a.id:void 0,s=o&&He.find(e=>e.id===o),c=s&&o!==`the-wall`&&n<240&&Math.hypot(s.x-e,s.z-t)<52,l=o&&n<240&&(c||o===`winterfell`&&Math.hypot(e-ve.x,t-ve.z)<38)?Ve.effects.get(o):void 0;tt.geometry.setDrawRange(l?.lights[0]??0,l?.lights[1]??1/0),nt.geometry.setDrawRange(l?.smoke[0]??0,l?.smoke[1]??1/0);for(let a of He){let o=Math.hypot(a.x-e,a.z-t),l=a.id===`the-wall`,u=c&&a!==s&&!l&&Math.hypot(a.x-s.x,a.z-s.z)<83;a.model.visible=!u&&X.rise.value>.3&&(l||o<Math.max(135,n*1.85+70)),a.model.visible&&n<295&&!l&&o<i&&(r=a,i=o)}!r||r.id===Ke||(Ke=r.id,X.streetOrigin.value.set(r.x,r.z),We.geometry=r.model.geometry,k.setRenderTarget(Y),k.render(Ge,Be),k.setRenderTarget(null))}let Je=Z(Ne(fe,M),Fe,mt);Je.frustumCulled=!1;let Ye=new l({side:2,uniforms:X,vertexShader:`
      ${Pe}
      void main(){
        vec3 q=position;
        if(tree.w>0.)q=growTree(position,uv);
        vec2 uv=(q.xz+q.y*vec2(1.22,.78))/vec2(1600.,1066.66667);
        gl_Position=vec4(uv*2.-1.,1.-q.y/110.,1.);
      }`,fragmentShader:`void main(){gl_FragColor=vec4((1.-gl_FragCoord.z)*220./255.,0.,0.,1.);}`});Ye.defaultAttributeValues={...Ye.defaultAttributeValues,tree:[0,0,0,0]},A.overrideMaterial=Ye,k.setRenderTarget(K);let Xe=new b(-2e3,2e3,2e3,-2e3,0,5e3);Xe.position.set(800,1800,P/2),Xe.lookAt(800,0,P/2),k.render(A,Xe),k.setRenderTarget(null),A.overrideMaterial=null,Ye.dispose();let Ze=Z(new v(19e3,19e3).rotateX(-Math.PI/2),ct,lt);Ze.material.transparent=!0,Ze.material.forceSinglePass=!0;let Qe=Z(new C(13e3,24,16),ct,ft);Qe.material.side=1;let $e=Z(new v(4300,3200).rotateX(-Math.PI/2).translate(800,91,P/2),ct,pt);$e.material.transparent=!0,$e.material.depthWrite=!1;function et(e,t){let n=new u;n.setAttribute(`position`,new te(e,3));let r=new d(n,new l({uniforms:X,defines:t?{SMOKE:1}:{},vertexShader:ht,fragmentShader:gt,transparent:!0,depthWrite:!1,blending:t?1:2}));return A.add(r),r}let tt=et(Ve.fires,!1),nt=et(Ve.chimneys,!0),rt=new u;rt.setAttribute(`position`,new te(Array.from({length:M?2700:1050},me),3));let it=new d(rt,new l({uniforms:X,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,cold;
      varying float opacity;
      void main(){
        float wind=time*.018+sin(time*.23)*(.05+.64*smoothstep(.8,1.35,cold));
        vec3 v=fract(position+vec3(wind+sin(time+position.z*40.)*.008,-time*.092,0.));
        gl_Position=vec4(v.xy*2.-1.,0.,1.);
        gl_PointSize=1.+position.z*2.6;
        opacity=smoothstep(position.z*.76,position.z*.76+.3,cold)*.78;
      }`,fragmentShader:`varying float opacity;void main(){gl_FragColor=vec4(.91,.96,1.,opacity*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));}`}));it.frustumCulled=!1,A.add(it);let Q=g,St=``,Ct=``,wt=0,Tt=0,Et=!1,Dt=-1;function Ot(){let{season:e,layers:t,selection:n}=Q.atlas,r=se(n,e),i=[e,t.regions,r,n?.kind,Q.lens,St,Q.scenic].join();if(i!==Ct){if(Ct=i,G.save(),G.resetTransform(),G.clearRect(0,0,N,900),G.drawImage(W.canvas,0,0),G.restore(),W.clearRect(0,0,N,900),t.regions&&!Q.scenic)for(let{id:t,path:i}of yt){let a=t===r||t===St;if(Q.lens!==`Political`&&t!==St&&(!a||Q.lens===`Landscape`&&n?.kind!==`region`&&n?.kind!==`battle`&&n?.kind!==`house`))continue;let o=E(ae[e][t]);W.fillStyle=o.fill,W.strokeStyle=a?`#ffda7f`:o.stroke,W.lineWidth=a?3:2,W.globalAlpha=Q.lens===`Political`?a?.44:.29:t===St?.12:.055,W.fill(i),W.globalAlpha=t===St?.38:a?.85:.7,W.stroke(i)}X.shift.value=+!!j,X.domains.value.needsUpdate=X.oldDomains.value.needsUpdate=!0}}let $=new a,kt=new h;function At(e){let t=D.getBoundingClientRect();if(kt.setFromCamera(new r((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),z),kt.ray.direction.y>=0)return``;let n=0;for(let e=0;e<5;e++)kt.ray.at((n-z.position.y)/kt.ray.direction.y,$),n=fe($.x,$.z);return n<0?``:yt.find(e=>W.isPointInPath(e.path,$.x,$.z*900/P))?.id??``}let jt=new AbortController,Mt=jt.signal;D.addEventListener(`webglcontextlost`,T,{signal:Mt}),D.addEventListener(`pointermove`,e=>{let t=Q.scenic||e.buttons||e.pointerType===`touch`?``:At(e);St!==t&&(St=t,Ot())},{signal:Mt}),D.addEventListener(`pointerleave`,()=>{St=``,Ot()},{signal:Mt}),D.addEventListener(`click`,e=>{if(R.dragged()||Q.scenic)return;if(Q.atlas.layers.places&&!Q.touring){let t=D.getBoundingClientRect(),n=re.find(n=>{if(n.id!==`winterfell`&&!He.find(e=>e.id===n.id)?.model.visible||B.distance>500&&!ue.has(n.id)&&n.id!==`valyria`)return!1;let r=F(n.y);$.set(n.x,fe(n.x,r)+8,r);let i=I(12*t.height/z.position.distanceTo($),9,85);$.project(z);let a=e.clientX-t.left-($.x+1)*t.width/2,o=e.clientY-t.top-(1-$.y)*t.height/2;return $.z<1&&Math.hypot(a,o)<i});if(n){Q.atlas.setSelection({kind:`location`,id:n.id}),Q.atlas.flyTo(n.x,n.y,1.5);return}}let t=At(e);Q.atlas.setSelection(t?{kind:`region`,id:t}:null),Q.atlas.setExpandedPresence(null)},{signal:Mt});let Nt=()=>{let{clientWidth:e,clientHeight:t}=D;k.setPixelRatio(Math.min(devicePixelRatio,f===`Low`?.78:f===`High`?1.8:1.25,Math.sqrt(28e5/(e*t)))),k.setSize(e,t,!1),X.viewport.value=D.height};Nt();let Pt=new ResizeObserver(Nt);Pt.observe(D);let Ft=[],It=[],Lt=``;function Rt(e,t=!1){if(Dt>=0)return;Lt=``;let{atlas:n}=e;Ie.change(n.season),X.heraldry.value=ae[n.season].north===`bolton`?Ee:Te;let r=Q.atlas,i=le(n.selection,n.season),a=n.selection!==r.selection||n.selection?.kind===`character`&&n.season!==r.season;if(It=Array.from(o.querySelectorAll(`[data-trail]`)),e.overview!==Q.overview)R.frameTrail(It.flatMap(e=>zt(e)).map(([e,t])=>({x:e,z:F(t)})));else if(n.fitNonce!==r.fitNonce)R.reset();else if(i&&(a||n.flyTarget!==r.flyTarget||t&&!ie.pose)){let t=n.selection;if(t?.kind===`site`||t?.kind===`location`){let e=t.kind===`location`&&n.flyTarget!==r.flyTarget&&n.flyTarget?.view===`detail`;R.inspect(t.id+(e?`:detail`:``))}else{let t=D.clientWidth<670?210:159,r=n.selection?.kind===`region`?540:n.selection?.kind===`character`?330:n.selection?.kind===`route`?415:t;R.focus(i.x,F(i.y),r,(`id`in i?{"kings-landing":.21,"the-eyrie":-.32,meereen:.49,braavos:-.23,sunspear:-.3,"castle-black":-.33,"the-wall":.46,"casterly-rock":-.49,"the-twins":.24,riverrun:-.59,dragonstone:.4}[i.id]:void 0)??(e.touring?-.47+i.x%13*.07:void 0),`id`in i&&i.id===`braavos`?27:`id`in i&&i.id===`the-twins`?18:void 0)}}else!i&&n.flyTarget&&n.flyTarget!==r.flyTarget&&!n.selection&&R.focus(n.flyTarget.x,F(n.flyTarget.y));Q=e,Ot(),Ft=Array.from(o.querySelectorAll(`[data-map-x]`))}function zt(e){return(e.dataset.trail??``).split(` `).filter(Boolean).map(e=>e.split(`,`).map(Number))}Rt(g,!0);let Bt=o.querySelector(`.la-chart`),Vt=o.querySelector(`.la-needle`),Ht=o.querySelector(`.la-pins`);function Ut(){let e=D.clientWidth,t=D.clientHeight,n=[e,t,...z.matrixWorld.elements,...z.projectionMatrix.elements].map(e=>e.toFixed(5)).join();if(n===Lt)return;Lt=n;let r=[],i=(n,r,i)=>{let a=F(r);return $.set(n,Math.max(fe(n,a),0)+i,a).project(z),[Math.round((1+$.x)*e*.5),Math.round((1-$.y)*t*.5),$.z]};if(Bt.hidden=t<560||Q.touring||!!Q.atlas.selection||B.distance<1250||Math.abs(B.angle)>.2||Math.abs(B.x-800)>100,!Bt.hidden){let[t,n]=i(340,851,58),[r]=i(1110,851,58);Bt.style.top=Math.max(e<640?200:100,n-36)+`px`,Bt.style.left=t+`px`,Bt.style.width=r-t+`px`}for(let n of Ft){let a=n.dataset,o=Number(a.mapX),s=Number(a.mapY),[c,l,u]=i(o,s,Number(a.lift??3)),d=Math.hypot(o-B.x,F(s)-B.z),f=d>B.distance*.84||!!Q.atlas.selection&&B.distance<270&&d>12,p=e<640&&n.classList.contains(`la-stop`)?15:Number(a.width??60),m=L((640-B.distance)/400),h=l+Number(a.offset??0)+m*Number(a.close??0),g=B.distance<39||B.distance<139&&Q.atlas.selection?.kind===`site`||f&&!It.length&&B.distance<680||u>1||u<0||c<p||c>e-p||h<(e<600?t<750?136:190:t<560?92:102)||h>t-(t<560?36:70)||B.distance>Number(a.max??1e4)||r.some(([e,t,n])=>Math.abs(c-e)<p+n&&Math.abs(h-t)<(Q.lens===`Political`?36:29));n.hidden!==g&&(n.hidden=g),!g&&(r.push([c,h,p]),n.style.transform=`translate3d(`+c+`px,`+h+`px,0) translate(-50%,-50%)`)}for(let e of It){let t=zt(e).map(([e,t])=>i(e,t,6));e.setAttribute(`d`,t.map(([e,n,r],i)=>(i===0||r>1||t[i-1][2]>1?`M`:`L`)+e+`,`+n).join(` `))}Vt.style.transform=`rotate(`+B.angle+`rad)`}let Wt=!!ie.pose,Gt=performance.now();function Kt(t){if(Et)return;Tt=requestAnimationFrame(Kt);let n=(t-Gt)/1e3;if(n<1/(f===`Low`?32:65))return;Gt=t;let r=Math.min(n,.32);wt+=r;let i=Dt>=0;R.tick(r,!!Q.atlas.selection&&!Q.touring&&!i&&!Q.scenic,Q.touring&&!Q.paused&&!i,It.length>0&&!i&&!Q.scenic);let{distance:a,x:o,z:s}=B,c=X;c.range.value=a,c.center.value.set(o,s),c.rise.value=i?1-L((wt-Dt)/.88):j||Wt?1:L(wt/2.45),D.style.opacity=String(L(c.rise.value*3)),Ht.style.opacity=String(L((c.rise.value-.66)*3));let l=c.rise.value<.8||i||Q.scenic;Ht.inert!==l&&(Ht.inert=l),Je.visible=c.rise.value>.22&&a<1480,qe(o,s,a),Le.visible=c.rise.value>.3,nt.visible=f!==`Low`&&a<360&&c.rise.value>.98,tt.visible=a<480&&c.rise.value>.98,Ze.visible=c.rise.value>.025,$e.visible=f!==`Low`&&a>280,c.roads.value=Q.atlas.layers.roads&&!Q.scenic?L((1150-a)/500):0,c.time.value=j?0:wt,c.shift.value=I(c.shift.value+r*1.55);let u=L((1050-a)/620),d=u*L((657-o)/125)*L((440-s)/270),p=L((244-s)/75)*L((Math.sin(wt*.47)-.2)*1.4);c.cold.value=d*(j?.7:.88+.19*Math.sin(wt*.46)+.52*p),it.visible=!j&&c.cold.value>.04;let m=u*L((s-775)/145)*L((680-o)/150);c.dry.value=m;let h=(e,t,n)=>u*L(1-Math.hypot(e-o,F(t)-s)/n),g=h(175,455,164),_=h(290,295,182);c.alpine.value=Math.max(d,h(540,520,136),g*.6),c.valley.value=h(345,466,154);let v=Q.light===`Automatic`?Object.values(bt)[Math.floor(wt/12)%5]:bt[Q.light],y=wt<.14||j?1:1-Math.exp(-r*2.1);c.lightLevel.value=e.lerp(c.lightLevel.value,v[0]*(1-.21*d),y),c.night.value=e.lerp(c.night.value,v[1],y),c.dusk.value=e.lerp(c.dusk.value,v[2],y),c.haze.value.lerp(xt(v[3]).lerp(xt(9480638),d*.64*(1-v[1])).lerp(xt(16370064),m*.6*(1-v[1])),y),c.sun.value.lerp(xt(v[4]).lerp(xt(11851519),d*.84).lerp(xt(16760438),m*.71+g*.78+_*.36),y),k.render(A,z),Ut()}return Tt=requestAnimationFrame(Kt),{update:Rt,adjust:R.adjust,stop:R.stop,fold(){Dt=wt,R.fold()},dispose(){Et=!0,ie.living&&(ie.pose={...B}),cancelAnimationFrame(Tt),jt.abort(),Pt.disconnect(),R.dispose(),A.children.forEach(e=>{(e instanceof y||e instanceof d)&&(e.geometry.dispose(),e.material.dispose())});for(let e of Object.values(X))e.value instanceof i&&!e.value.isRenderTargetTexture&&e!==X.heraldry&&e.value.dispose();Y.dispose(),Ue.dispose(),Ie.dispose(),J.dispose(),Te.dispose(),Ee.dispose(),K.dispose(),k.dispose(),k.forceContextLoss()}}}export{Ct as createEngine,St as loadMaterials};