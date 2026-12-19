/* Celestia door (from THE_DOOR.html) wrapped as window.Door */
(function(){var DOOR_RUN=false,DOOR_LOOP=0;

var W=192,H=108,cv=document.getElementById('c'),m=cv.getContext('2d'),oc=document.createElement('canvas');oc.width=W;oc.height=H;var x=oc.getContext('2d');
function hx(s){return[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];}
function mix(a,b,t){a=hx(a);b=hx(b);return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')';}
function R(a,b,w,h,c){x.fillStyle=c;x.fillRect(a|0,b|0,w|0,h|0);}
var stops=[[0,'#2457b8'],[.45,'#4f8fdc'],[.75,'#a9d0f5'],[1,'#eaf4fc']],sky=[];
for(var y=0;y<H;y++){var t=y/H,i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;var s0=stops[i],s1=stops[i+1];sky.push(mix(s0[1],s1[1],Math.min(1,Math.max(0,(t-s0[0])/(s1[0]-s0[0])))));}
var CX=96,HW=17,DB=84;
function topFn(px,hw,off){var d=Math.abs((px-CX)/hw);if(d>1)return -1;return 32-off+Math.round(12*Math.pow(d,2.2));}
var clouds=[[10,22,1.2,.03],[120,14,1.5,.02],[160,40,1,.04],[40,50,1.3,.025],[90,8,.9,.035]];
function cloud(cx,cy,s,a){x.globalAlpha=a;var w=26*s;R(cx,cy+4*s,w,5*s,'#fff');R(cx+4*s,cy,10*s,6*s,'#fff');R(cx+12*s,cy+1*s,9*s,5*s,'#fff');R(cx+1*s,cy+8*s,w-2*s,2*s,'#cfe2f7');x.globalAlpha=1;}
function col(l,w,top,bot,far,gold){
  x.globalAlpha=far?.5:1;
  var c1=far?'#b7cbe8':'#e9dfc9',c2=far?'#a3b9dc':'#cdbf9f',c3=far?'#c6d6ee':'#f8f1e2';
  R(l,top,w,bot-top,c1);R(l+w-2,top,2,bot-top,c2);R(l,top,1,bot-top,c3);
  R(l-2,top,w+4,3,far?c3:'#efe4cf');R(l-1,top+3,w+2,1,c2);R(l-1,bot-2,w+2,2,c2);
  if(!far)for(var y=top+14;y<bot-4;y+=16)R(l,y,w,1,c2);
  if(gold){R(l-1,24,w+2,2,'#d8b45a');R(l-1,64,w+2,2,'#d8b45a');}
  x.globalAlpha=1;
}
var p=0,target=0,sp=[],T=0;
function tex(u,v){
  var du=Math.abs(u-.5),dv=Math.abs(v-.45);
  if(du<.01)return'#a99a74';
  if(Math.pow(du/.16,.6)+Math.pow(dv/.2,.6)<1)return'#e8c76a';
  if(Math.pow(du/.06,.6)+Math.pow(dv/.07,.6)<1&&dv<.07)return'#c9a24a';
  var b=Math.min(u<.5?u:1-u,v,1-v);
  if(b<.04)return'#d8cba8';
  if(Math.abs(b-.1)<.012||(u>.12&&u<.88&&Math.abs(v-.12)<.012))return'#c1b18a';
  if(v>.72&&Math.abs(du-.18)<.02&&v<.92)return'#d3c49e';
  return(u*37|0)%2?'#efe4cf':'#f3e9d4';
}
function frame(){
  T++;
  p+=(target-p)*.035; if(Math.abs(target-p)<.002)p=target;
  var e=p*p*(3-2*p);
  for(var y=0;y<H;y++)R(0,y,W,1,sky[y]);
  clouds.forEach(function(c){c[0]+=c[3];if(c[0]>W+10)c[0]=-30;cloud(c[0],c[1],c[2],.85);});
  [[4,8,24],[24,10,16],[46,7,34],[148,8,20],[166,9,12],[182,7,28]].forEach(function(a){col(a[0],a[1],a[2],96,1,0);});
  R(0,52,80,2,'#b7cbe8');R(112,52,80,2,'#b7cbe8');R(0,48,80,1,'#c6d6ee');R(112,48,80,1,'#c6d6ee');
  col(12,9,40,98,0,0);col(32,8,26,98,0,0);col(55,7,50,98,0,0);col(156,9,38,98,0,0);col(176,8,30,98,0,0);
  col(138,8,-4,98,0,1);
  /* platform */
  for(var y=DB;y<H;y++){var hw=28+(y-DB)*1.7,k=(y-DB)>>2;
    R(CX-hw,y,hw*2,1,k%2?'#ddd0b4':'#efe4cf');
    R(CX-hw,y,1,1,'#bba97f');R(CX+hw-1,y,1,1,'#bba97f');
    if(((y-DB)&3)===0)R(CX-hw,y,hw*2,1,'#cdbf9f');}
  for(var s=-4;s<=4;s++){var y0=DB;for(var y=DB;y<H;y+=2)R(CX+s*7*(1+(y-DB)*.06),y,1,1,'#cdbf9f');}
  /* door frame */
  for(var px=CX-HW-4;px<=CX+HW+4;px++){var t1=topFn(px,HW+4,4);if(t1>=0)R(px,t1,1,DB-t1,'#c1b18a');
    var t2=topFn(px,HW+3,3);if(t2>=0)R(px,t2,1,DB-t2,'#f3e9d4');
    var t3=topFn(px,HW+1,1);if(t3>=0&&(px-CX)%6===0)R(px,t3+1,1,DB-t3-1,'#e4d6b6');}
  R(CX-HW-5,DB-2,HW*2+10,2,'#c1b18a');
  /* interior light */
  if(p>.01){
    for(var px=CX-HW;px<CX+HW;px++){var tp=topFn(px,HW,0);if(tp<0)continue;
      for(var y=tp;y<DB;y++){var dx=(px-CX)/HW,dy=(y-58)/26,d=Math.sqrt(dx*dx+dy*dy);
        var br=Math.max(0,1-d*.7)+.06*Math.sin(px*.8+T/12);
        x.globalAlpha=Math.min(1,e*1.4);x.fillStyle=mix('#ffd98a','#fffbe8',Math.min(1,br));x.fillRect(px,y,1,1);}}
    x.globalAlpha=1;
    for(var y=DB;y<H;y++){var f=(y-DB)/24,hw=15+(y-DB)*.9;x.globalAlpha=Math.max(0,e*.5*(1-f));R(CX-hw,y,hw*2,1,'#fff3c4');}
    x.globalAlpha=1;
  }
  /* leaves */
  var wd=HW*(1-.92*e),x0=CX-HW,x1=CX+HW;
  for(var side=0;side<2;side++){
    for(var i=0;i<wd;i++){
      var sx,u,srcX;
      if(!side){sx=x0+i;u=(i/Math.max(wd,1))*.5;srcX=x0+(i/Math.max(wd,1))*HW;}
      else{sx=x1-1-i;u=1-(i/Math.max(wd,1))*.5;srcX=x1-(i/Math.max(wd,1))*HW;}
      var tS=topFn(srcX,HW,0),tD=topFn(sx,HW,0);if(tS<0||tD<0)continue;
      var top=Math.max(tS,tD);
      for(var y=top;y<DB;y++){x.fillStyle=tex(u,(y-tS)/(DB-tS));x.fillRect(sx,y,1,1);}
      if(e>.05){R(sx,top,1,DB-top,'rgba(80,60,20,'+(.25*Math.min(1,i/Math.max(wd,1)+.1))+')');}
    }
  }
  /* sparkles */
  if(p>.5&&Math.random()<.35)sp.push([CX+(Math.random()*24-12),DB-Math.random()*30,.15+Math.random()*.25,1,Math.random()*.2-.1]);
  sp=sp.filter(function(s){s[1]-=s[2];s[0]+=s[4];s[3]-=.008;if(s[3]<=0)return false;
    x.globalAlpha=Math.min(1,s[3]*1.5);var c=T%20<10?'#fff6c8':'#ffd98a';R(s[0],s[1],1,1,c);R(s[0]-1,s[1],3,1,c);R(s[0],s[1]-1,1,3,c);x.globalAlpha=1;return true;});
  /* fog */
  for(var y=90;y<H;y++){x.globalAlpha=(y-90)/22*.8;R(0,y,W,1,'#fff');}
  x.globalAlpha=1;
  cloud(((T*.05)%230)-30,92,1.4,.7);cloud(((T*.035+100)%230)-30,98,1.8,.7);
  if(st===1&&zl>1.1){st=2;setUI();}
  if(st===3&&zl>2.2)fl.style.opacity=1;
  if(st===3&&zl>2.5){st=4;zl=0;zT=0;target=1;fl.style.opacity=0;setUI();}
  if(st===5&&zl<ZR+.06){zT=0;target=0;st=6}if(st===6&&zl<.04&&p<.04)st=7;if(st===4)drawInside();
  zl+=(zT-zl)*.04;
  var z=Math.exp(zl),sw=W/z,sh=H/z,fy=54+4*Math.min(1,zl);
  var sx=Math.max(0,Math.min(W-sw,CX-sw/2)),sy=Math.max(0,Math.min(H-sh,fy-sh/2));
  m.imageSmoothingEnabled=false;m.drawImage(oc,sx,sy,sw,sh,0,0,cv.width,cv.height);
  if(DOOR_RUN)requestAnimationFrame(frame);else DOOR_LOOP=0;
}
var hint=document.getElementById('hint'),fl=document.getElementById('fl');
var st=0,zl=0,zT=0,ZR=Math.log(3.2),ZE=Math.log(14),pts=[];
for(var i=0;i<30;i++)pts.push([Math.random()*W,Math.random()*H,.1+Math.random()*.3]);
function setUI(){return;
  hint.style.opacity=1;hint.className=st===2?'bl':'';
  if(st===0)hint.textContent='TAP THE SCREEN TO OPEN';
  else if(st===2)hint.textContent='TAP TO ENTER';
  else if(st===4)hint.textContent='YOU ARE INSIDE';
  else hint.textContent='';
}
function act(){
  if(st===0){st=1;target=1;zT=ZR;setUI();}
  else if(st===2){st=3;zT=ZE;setUI();}
}
function back(){st=0;target=0;zT=0;fl.style.opacity=0;setUI();}
function drawInside(){
  for(var y=0;y<H;y++)R(0,y,W,1,mix('#fff7d6','#f1d08a',y/H));
  for(var px=0;px<W;px+=2)R(px,0,2,H,'rgba(255,255,255,'+(.07+.07*Math.sin(px*.12+T/25))+')');
  R(0,80,W,28,'#e8c77a');
  for(var k=0;k<7;k++)R(0,80+k*k*.6+k*2,W,1,'#cfae5c');
  for(var dy=-9;dy<=9;dy++)for(var dx=-18;dx<=18;dx++)if(Math.pow(Math.abs(dx)/17,.6)+Math.pow(Math.abs(dy)/9,.6)<1)R(CX+dx,94+dy,1,1,(dx*dx+dy*dy)<20?'#fffdf0':'#f7e3a0');
  col(14,9,-4,80,0,1);col(168,9,-4,80,0,1);col(44,6,20,80,0,0);col(142,6,20,80,0,0);
  pts.forEach(function(s){s[1]-=s[2];if(s[1]<-2){s[1]=H;s[0]=Math.random()*W;}
    var c=(T+(s[0]|0))%24<12?'#ffffff':'#ffd98a';R(s[0],s[1],1,1,c);R(s[0]-1,s[1],3,1,c);R(s[0],s[1]-1,1,3,c);});
}



window.Door={start:function(){DOOR_RUN=true;back();p=0;zl=0;if(!DOOR_LOOP){DOOR_LOOP=1;frame();}},
stop:function(){DOOR_RUN=false;},open:function(){if(st===0)act();},next:function(){if(st===2)act();},state:function(){return st;},reverse:function(){DOOR_RUN=true;st=5;p=1;target=1;zl=ZE;zT=ZR;if(!DOOR_LOOP){DOOR_LOOP=1;frame();}}};
})();
