((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cMA(){return $.chO()},
bTy:function bTy(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[26],B)
B.bTy.prototype={
aYb(){var y=self.crypto
if(y!=null)if(y.getRandomValues!=null)return
throw A.i(A.az("No source of cryptographically secure random numbers available."))},
hw(d){var y,x,w,v,u,t,s,r
if(d<=0||d>4294967296)throw A.i(A.iy("max must be in range 0 < max \u2264 2^32, was "+d))
if(d>255)if(d>65535)y=d>16777215?4:3
else y=2
else y=1
x=this.a
x.$flags&2&&A.B(x,11)
x.setUint32(0,0,!1)
w=4-y
v=A.bJ(Math.pow(256,y))
for(u=d-1,t=(d&u)>>>0===0;;){crypto.getRandomValues(J.cX(C.bk.gab(x),w,y))
s=x.getUint32(0,!1)
if(t)return(s&u)>>>0
r=s%d
if(s-r+d<v)return r}}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.bTy,A.G)})();(function lazyInitializers(){var y=a.lazyFinal
y($,"d7b","chO",()=>{var x=new B.bTy(A.coc(8))
x.aYb()
return x})})()};
(a=>{a["yRpv98ehsy4Y4kFfxZLRlakIxos="]=a.current})($__dart_deferred_initializers__);