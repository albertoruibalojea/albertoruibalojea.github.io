((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
fL(d){return new B.ahd(d,null,null)},
ahd:function ahd(d,e,f){this.a=d
this.b=e
this.c=f},
kz(d,e,f,g){var x,w
if(y.A.b(d))x=J.d4(J.cDM(d),d.byteOffset,d.byteLength)
else x=y.w.b(d)?d:A.as(y.F.a(d),!0,y.e)
w=new B.bdP(x,g,g,e,$)
w.e=f==null?x.length:f
return w},
bdQ:function bdQ(){},
bdP:function bdP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asR(d,e){var x=e==null?32768:e
return new B.bq3(d,new Uint8Array(x))},
bq4:function bq4(){},
bq3:function bq3(d,e){this.a=0
this.b=d
this.c=e},
Py(d){var x=new B.bbF()
x.aXO(d)
return x},
bbF:function bbF(){this.a=$
this.b=0
this.c=2147483647},
cKe(d,e){var x=B.Py(C.Hb),w=B.Py(C.G1)
w=new B.apM(d,B.asR(0,e),x,w)
w.b=!0
w.apE()
return w},
apM:function apM(d,e,f,g){var _=this
_.a=d
_.b=!1
_.c=e
_.e=_.d=0
_.r=f
_.w=g},
yl(d,e){var x,w,v=J.O(d),u=v.gA(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=C.fr[(e^v.i(d,x))&255]^e>>>8
x=w+1
e=C.fr[(e^v.i(d,w))&255]^e>>>8
w=x+1
e=C.fr[(e^v.i(d,x))&255]^e>>>8
x=w+1
e=C.fr[(e^v.i(d,w))&255]^e>>>8
w=x+1
e=C.fr[(e^v.i(d,x))&255]^e>>>8
x=w+1
e=C.fr[(e^v.i(d,w))&255]^e>>>8
w=x+1
e=C.fr[(e^v.i(d,x))&255]^e>>>8
x=w+1
e=C.fr[(e^v.i(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=C.fr[(e^v.i(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[13],B)
C=c[24]
B.ahd.prototype={}
B.bdQ.prototype={}
B.bdP.prototype={
gA(d){var x=this.e
x===$&&A.b()
return x-(this.b-this.c)},
gOp(){var x=this.b,w=this.e
w===$&&A.b()
return x>=this.c+w},
i(d,e){return this.a[this.b+e]},
yg(d,e){var x,w=this,v=w.c
d+=v
if(e<0){x=w.e
x===$&&A.b()
e=x-(d-v)}return B.kz(w.a,w.d,e,d)},
c2(){return this.a[this.b++]},
ia(d){var x=this,w=x.yg(x.b-x.c,d)
x.b=x.b+w.gA(0)
return w},
aGH(d,e){var x,w,v,u=this.ia(d).eU()
try{x=e?new A.Tq(!1).dX(u):A.fa(u,0,null)
return x}catch(w){v=A.fa(u,0,null)
return v}},
a__(d){return this.aGH(d,!0)},
b1(){var x,w=this,v=w.a,u=w.b,t=w.b=u+1,s=v[u]&255
w.b=t+1
x=v[t]&255
if(w.d===1)return s<<8|x
return x<<8|s},
ak(){var x,w,v,u=this,t=u.a,s=u.b,r=u.b=s+1,q=t[s]&255
s=u.b=r+1
x=t[r]&255
r=u.b=s+1
w=t[s]&255
u.b=r+1
v=t[r]&255
if(u.d===1)return(q<<24|x<<16|w<<8|v)>>>0
return(v<<24|w<<16|x<<8|q)>>>0},
qs(){var x,w,v,u,t,s,r,q=this,p=q.a,o=q.b,n=q.b=o+1,m=p[o]&255
o=q.b=n+1
x=p[n]&255
n=q.b=o+1
w=p[o]&255
o=q.b=n+1
v=p[n]&255
n=q.b=o+1
u=p[o]&255
o=q.b=n+1
t=p[n]&255
n=q.b=o+1
s=p[o]&255
q.b=n+1
r=p[n]&255
if(q.d===1)return(D.d.d_(m,56)|D.d.d_(x,48)|D.d.d_(w,40)|D.d.d_(v,32)|u<<24|t<<16|s<<8|r)>>>0
return(D.d.d_(r,56)|D.d.d_(s,48)|D.d.d_(t,40)|D.d.d_(u,32)|v<<24|w<<16|x<<8|m)>>>0},
eU(){var x,w,v,u,t=this,s=t.gA(0),r=t.a
if(y.o.b(r)){x=t.b
w=r.length
if(x+s>w)s=w-x
return J.d4(D.A.gab(r),r.byteOffset+t.b,s)}x=t.b
v=x+s
u=r.length
return new Uint8Array(A.bX(J.aQl(r,x,v>u?u:v)))}}
B.bq4.prototype={}
B.bq3.prototype={
aw(d){var x,w,v=this
if(v.a===v.c.length)v.bhi()
x=v.c
w=v.a++
x.$flags&2&&A.A(x)
x[w]=d&255},
a0b(d,e){var x,w,v,u,t,s,r=this
if(e==null)e=d.length
while(x=r.a,w=x+e,v=r.c,u=v.length,w>u)r.a5A(w-u)
if(e===1){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u}else if(e===2){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]}else if(e===3){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]}else if(e===4){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]}else if(e===5){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]}else if(e===6){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]
v[x+5]=d[5]}else if(e===7){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]
v[x+5]=d[5]
v[x+6]=d[6]}else if(e===8){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]
v[x+5]=d[5]
v[x+6]=d[6]
v[x+7]=d[7]}else if(e===9){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]
v[x+5]=d[5]
v[x+6]=d[6]
v[x+7]=d[7]
v[x+8]=d[8]}else if(e===10){u=d[0]
v.$flags&2&&A.A(v)
v[x]=u
v[x+1]=d[1]
v[x+2]=d[2]
v[x+3]=d[3]
v[x+4]=d[4]
v[x+5]=d[5]
v[x+6]=d[6]
v[x+7]=d[7]
v[x+8]=d[8]
v[x+9]=d[9]}else for(u=v.$flags|0,t=0;t<e;++t,++x){s=d[t]
u&2&&A.A(v)
v[x]=s}r.a=w},
kt(d){return this.a0b(d,null)},
bSj(d){var x,w,v,u,t,s=this,r=d.c
for(;;){x=s.a
w=d.e
w===$&&A.b()
v=d.b
w=x+(w-(v-r))
u=s.c
t=u.length
if(!(w>t))break
s.a5A(w-t)}D.A.cN(u,x,x+d.gA(0),d.a,v)
s.a=s.a+d.gA(0)},
cJ(d){var x=this
if(x.b===1){x.aw(d>>>24&255)
x.aw(d>>>16&255)
x.aw(d>>>8&255)
x.aw(d&255)
return}x.aw(d&255)
x.aw(d>>>8&255)
x.aw(d>>>16&255)
x.aw(d>>>24&255)},
yg(d,e){var x=this
if(d<0)d=x.a+d
if(e==null)e=x.a
else if(e<0)e=x.a+e
return J.d4(D.A.gab(x.c),d,e-d)},
k7(d){return this.yg(d,null)},
a5A(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.A.fW(u,0,v,w)
this.c=u},
bhi(){return this.a5A(null)},
gA(d){return this.a}}
B.bbF.prototype={
aXO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.d.eu(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
B.apM.prototype={
apE(){var x,w,v,u=this
u.e=u.d=0
if(!u.b)return
for(;;){x=u.a
x===$&&A.b()
w=x.b
v=x.e
v===$&&A.b()
if(!(w<x.c+v))break
if(!u.bhL())break}},
bhL(){var x,w=this,v=w.a
v===$&&A.b()
if(v.gOp())return!1
x=w.qS(3)
switch(D.d.a2(x,1)){case 0:if(w.bii()===-1)return!1
break
case 1:if(w.am4(w.r,w.w)===-1)return!1
break
case 2:if(w.bhS()===-1)return!1
break
default:return!1}return(x&1)===0},
qS(d){var x,w,v,u,t,s=this
if(d===0)return 0
while(x=s.e,x<d){w=s.a
w===$&&A.b()
v=w.b
u=w.e
u===$&&A.b()
if(v>=w.c+u)return-1
w.b=v+1
t=w.a[v]
s.d=(s.d|D.d.eu(t,x))>>>0
s.e=x+8}w=s.d
v=D.d.d_(1,d)
s.d=D.d.iY(w,d)
s.e=x-d
return(w&v-1)>>>0},
a6_(d){var x,w,v,u,t,s,r,q,p=this,o=d.a
o===$&&A.b()
x=d.b
while(w=p.e,w<x){v=p.a
v===$&&A.b()
u=v.b
t=v.e
t===$&&A.b()
if(u>=v.c+t)return-1
v.b=u+1
s=v.a[u]
p.d=(p.d|D.d.eu(s,w))>>>0
p.e=w+8}v=p.d
r=o[(v&D.d.eu(1,x)-1)>>>0]
q=r>>>16
p.d=D.d.iY(v,q)
p.e=w-q
return r&65535},
bii(){var x,w,v=this
v.e=v.d=0
x=v.qS(16)
w=v.qS(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
w=v.a
w===$&&A.b()
if(x>w.gA(0))return-1
v.c.bSj(w.ia(x))
return 0},
bhS(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.qS(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.qS(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.qS(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.qS(3)
if(t===-1)return-1
v[C.x0[u]]=t}s=B.Py(v)
r=m+x
q=new Uint8Array(r)
p=J.d4(D.A.gab(q),0,m)
o=J.d4(D.A.gab(q),m,x)
if(n.b1K(r,s,q)===-1)return-1
return n.am4(B.Py(p),B.Py(o))},
am4(d,e){var x,w,v,u,t,s,r,q=this
for(x=q.c;;){w=q.a6_(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.aw(w&255)
continue}v=w-257
u=C.brI[v]+q.qS(C.bsZ[v])
t=q.a6_(e)
if(t<0||t>29)return-1
s=C.brQ[t]+q.qS(C.qd[t])
for(r=-s;u>s;){x.kt(x.k7(r))
u-=s}if(u===s)x.kt(x.k7(r))
else x.kt(x.yg(r,u-s))}while(x=q.e,x>=8){q.e=x-8
x=q.a
x===$&&A.b()
if(--x.b<0)x.b=0}return 0},
b1K(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.a6_(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.qS(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&A.A(f)
f[v]=w}break
case 17:s=p.qS(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&A.A(f)
f[v]=0}w=t
break
case 18:s=p.qS(7)
if(s===-1)return-1
s+=11
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&A.A(f)
f[v]=0}w=t
break
default:if(u<0||u>15)return-1
q=v+1
x&2&&A.A(f)
f[v]=u
v=q
w=u
break}}return 0}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ahd,A.hu)
w(A.G,[B.bdQ,B.bq4,B.bbF,B.apM])
x(B.bdP,B.bdQ)
x(B.bq3,B.bq4)})()
A.mG(b.typeUniverse,JSON.parse('{"ahd":{"hu":[],"c4":[]}}'))
var y={F:A.a3("z<@>"),r:A.a3("C<f>"),w:A.a3("E<f>"),A:A.a3("j6"),o:A.a3("dt"),e:A.a3("f")};(function constants(){var x=a.makeConstList
C.G1=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.r)
C.qd=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.r)
C.fr=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.r)
C.iW=x([0,1,3,7,15,31,63,127,255],y.r)
C.x0=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.r)
C.brI=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.r)
C.brQ=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.r)
C.Hb=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.r)
C.bsZ=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.r)})()};
(a=>{a["7JqdVTJwVmqXdcK28EuMD/PoLZQ="]=a.current})($__dart_deferred_initializers__);