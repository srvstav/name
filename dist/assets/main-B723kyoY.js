import"./style-DOOh58Eo.js";function qi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function hp(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},oa={duration:.5,overwrite:!1,delay:0},Eh,hn,Ie,di=1e8,Ae=1/di,tu=Math.PI*2,L_=tu/4,I_=0,fp=Math.sqrt,U_=Math.cos,N_=Math.sin,ln=function(t){return typeof t=="string"},ze=function(t){return typeof t=="function"},rr=function(t){return typeof t=="number"},Th=function(t){return typeof t>"u"},ki=function(t){return typeof t=="object"},Ln=function(t){return t!==!1},bh=function(){return typeof window<"u"},La=function(t){return ze(t)||ln(t)},dp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},vn=Array.isArray,F_=/random\([^)]+\)/g,O_=/,\s*/g,uf=/(?:-?\.?\d|\.)+/gi,pp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,oc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,mp=/[+-]=-?[.\d]+/,B_=/[^,'"\[\]\s]+/gi,k_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Oe,Ci,eu,wh,ti={},Il={},_p,gp=function(t){return(Il=uo(t,ti))&&kn},Ah=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},aa=function(t,e){return!e&&console.warn(t)},vp=function(t,e){return t&&(ti[t]=e)&&Il&&(Il[t]=e)||ti},la=function(){return 0},z_={suppressEvents:!0,isStart:!0,kill:!1},xl={suppressEvents:!0,kill:!1},H_={suppressEvents:!0},Rh={},wr=[],nu={},xp,qn={},ac={},hf=30,Ml=[],Ch="",Ph=function(t){var e=t[0],n,r;if(ki(e)||ze(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(r=Ml.length;r--&&!Ml[r].targetTest(e););n=Ml[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Hp(t[r],n)))||t.splice(r,1);return t},as=function(t){return t._gsap||Ph(pi(t))[0]._gsap},Mp=function(t,e,n){return(n=t[e])&&ze(n)?t[e]():Th(n)&&t.getAttribute&&t.getAttribute(e)||n},In=function(t,e){return(t=t.split(",")).forEach(e)||t},Ge=function(t){return Math.round(t*1e5)/1e5||0},Fe=function(t){return Math.round(t*1e7)/1e7||0},Qs=function(t,e){var n=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+r:n==="-"?t-r:n==="*"?t*r:t/r},V_=function(t,e){for(var n=e.length,r=0;t.indexOf(e[r])<0&&++r<n;);return r<n},Ul=function(){var t=wr.length,e=wr.slice(0),n,r;for(nu={},wr.length=0,n=0;n<t;n++)r=e[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Dh=function(t){return!!(t._initted||t._startAt||t.add)},Sp=function(t,e,n,r){wr.length&&!hn&&Ul(),t.render(e,n,!!(hn&&e<0&&Dh(t))),wr.length&&!hn&&Ul()},yp=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(B_).length<2?e:ln(t)?t.trim():t},Ep=function(t){return t},ei=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},G_=function(t){return function(e,n){for(var r in n)r in e||r==="duration"&&t||r==="ease"||(e[r]=n[r])}},uo=function(t,e){for(var n in e)t[n]=e[n];return t},ff=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ki(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Nl=function(t,e){var n={},r;for(r in t)r in e||(n[r]=t[r]);return n},Yo=function(t){var e=t.parent||Oe,n=t.keyframes?G_(vn(t.keyframes)):ei;if(Ln(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},W_=function(t,e){for(var n=t.length,r=n===e.length;r&&n--&&t[n]===e[n];);return n<0},Tp=function(t,e,n,r,s){var o=t[r],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[r]=e,e._prev=o,e.parent=e._dp=t,e},$l=function(t,e,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},Ir=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ls=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},X_=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},iu=function(t,e,n,r){return t._startAt&&(hn?t._startAt.revert(xl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},Y_=function i(t){return!t||t._ts&&i(t.parent)},df=function(t){return t._repeat?ho(t._tTime,t=t.duration()+t._rDelay)*t:0},ho=function(t,e){var n=Math.floor(t=Fe(t/e));return t&&n===t?n-1:n},Fl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Kl=function(t){return t._end=Fe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ae)||0))},Zl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Fe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Kl(t),n._dirty||ls(n,t)),t},bp=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Fl(t.rawTime(),e),(!e._dur||wa(0,e.totalDuration(),n)-e._tTime>Ae)&&e.render(n,!0)),ls(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ae}},Li=function(t,e,n,r){return e.parent&&Ir(e),e._start=Fe((rr(n)?n:n||t!==Oe?ai(t,n,e):t._time)+e._delay),e._end=Fe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Tp(t,e,"_first","_last",t._sort?"_start":0),ru(e)||(t._recent=e),r||bp(t,e),t._ts<0&&Zl(t,t._tTime),t},wp=function(t,e){return(ti.ScrollTrigger||Ah("scrollTrigger",e))&&ti.ScrollTrigger.create(e,t)},Ap=function(t,e,n,r,s){if(Ih(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!hn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&xp!==Kn.frame)return wr.push(t),t._lazy=[s,r],1},q_=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},ru=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},$_=function(t,e,n,r){var s=t.ratio,o=e<0||!e&&(!t._start&&q_(t)&&!(!t._initted&&ru(t))||(t._ts<0||t._dp._ts<0)&&!ru(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=wa(0,t._tDur,e),u=ho(l,a),t._yoyo&&u&1&&(o=1-o),u!==ho(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||hn||r||t._zTime===Ae||!e&&t._zTime){if(!t._initted&&Ap(t,e,r,n,l))return;for(d=t._zTime,t._zTime=e||(n?Ae:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&iu(t,e,n,!0),t._onUpdate&&!n&&jn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&jn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Ir(t,1),!n&&!hn&&(jn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},K_=function(t,e,n){var r;if(n>e)for(r=t._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},fo=function(t,e,n,r){var s=t._repeat,o=Fe(e)||0,a=t._tTime/t._tDur;return a&&!r&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Fe(o*(s+1)+t._rDelay*s):o,a>0&&!r&&Zl(t,t._tTime=t._tDur*a),t.parent&&Kl(t),n||ls(t.parent,t),t},pf=function(t){return t instanceof Dn?ls(t):fo(t,t._dur)},Z_={_start:0,endTime:la,totalDuration:la},ai=function i(t,e,n){var r=t.labels,s=t._recent||Z_,o=t.duration()>=di?s.endTime(!1):t._dur,a,l,c;return ln(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in r||(r[e]=o),r[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(vn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},qo=function(t,e,n){var r=rr(e[1]),s=(r?2:1)+(t<2?0:1),o=e[s],a,l;if(r&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ln(l.vars.inherit)&&l.parent;o.immediateRender=Ln(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new $e(e[0],o,e[s+1])},kr=function(t,e){return t||t===0?e(t):e},wa=function(t,e,n){return n<t?t:n>e?e:n},_n=function(t,e){return!ln(t)||!(e=k_.exec(t))?"":e[1]},j_=function(t,e,n){return kr(n,function(r){return wa(t,e,r)})},su=[].slice,Rp=function(t,e){return t&&ki(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ki(t[0]))&&!t.nodeType&&t!==Ci},J_=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(r){var s;return ln(r)&&!e||Rp(r,1)?(s=n).push.apply(s,pi(r)):n.push(r)})||n},pi=function(t,e,n){return Ie&&!e&&Ie.selector?Ie.selector(t):ln(t)&&!n&&(eu||!po())?su.call((e||wh).querySelectorAll(t),0):vn(t)?J_(t,n):Rp(t)?su.call(t,0):t?[t]:[]},ou=function(t){return t=pi(t)[0]||aa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return pi(e,n.querySelectorAll?n:n===t?aa("Invalid scope")||wh.createElement("div"):t)}},Cp=function(t){return t.sort(function(){return .5-Math.random()})},Pp=function(t){if(ze(t))return t;var e=ki(t)?t:{each:t},n=cs(e.ease),r=e.from||0,s=parseFloat(e.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=e.axis,u=r,d=r;return ln(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],d=r[1]),function(f,h,_){var p=(_||e).length,m=o[p],g,x,M,v,S,b,y,R,T;if(!m){if(T=e.grid==="auto"?0:(e.grid||[1,di])[1],!T){for(y=-di;y<(y=_[T++].getBoundingClientRect().left)&&T<p;);T<p&&T--}for(m=o[p]=[],g=l?Math.min(T,p)*u-.5:r%T,x=T===di?0:l?p*d/T-.5:r/T|0,y=0,R=di,b=0;b<p;b++)M=b%T-g,v=x-(b/T|0),m[b]=S=c?Math.abs(c==="y"?v:M):fp(M*M+v*v),S>y&&(y=S),S<R&&(R=S);r==="random"&&Cp(m),m.max=y-R,m.min=R,m.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(T>p?p-1:c?c==="y"?p/T:T:Math.max(T,p/T))||0)*(r==="edges"?-1:1),m.b=p<0?s-p:s,m.u=_n(e.amount||e.each)||0,n=n&&p<0?h0(n):n}return p=(m[f]-m.min)/m.max||0,Fe(m.b+(n?n(p):p)*m.v)+m.u}},au=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var r=Fe(Math.round(parseFloat(n)/t)*t*e);return(r-r%1)/e+(rr(n)?0:_n(n))}},Dp=function(t,e){var n=vn(t),r,s;return!n&&ki(t)&&(r=n=t.radius||di,t.values?(t=pi(t.values),(s=!rr(t[0]))&&(r*=r)):t=au(t.increment)),kr(e,n?ze(t)?function(o){return s=t(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=di,u=0,d=t.length,f,h;d--;)s?(f=t[d].x-a,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-a),f<c&&(c=f,u=d);return u=!r||c<=r?t[u]:o,s||u===o||rr(o)?u:u+_n(o)}:au(t))},Lp=function(t,e,n,r){return kr(vn(t)?!e:n===!0?!!(n=0):!r,function(){return vn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*r)/r})},Q_=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(r){return e.reduce(function(s,o){return o(s)},r)}},t0=function(t,e){return function(n){return t(parseFloat(n))+(e||_n(n))}},e0=function(t,e,n){return Up(t,e,0,1,n)},Ip=function(t,e,n){return kr(n,function(r){return t[~~e(r)]})},n0=function i(t,e,n){var r=e-t;return vn(t)?Ip(t,i(0,t.length),e):kr(n,function(s){return(r+(s-t)%r)%r+t})},i0=function i(t,e,n){var r=e-t,s=r*2;return vn(t)?Ip(t,i(0,t.length-1),e):kr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>r?s-o:o)})},ca=function(t){return t.replace(F_,function(e){var n=e.indexOf("[")+1,r=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(O_);return Lp(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Up=function(t,e,n,r,s){var o=e-t,a=r-n;return kr(s,function(l){return n+((l-t)/o*a||0)})},r0=function i(t,e,n,r){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=ln(t),a={},l,c,u,d,f;if(n===!0&&(r=1)&&(n=null),o)t={p:t},e={p:e};else if(vn(t)&&!vn(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(i(t[c-1],t[c]));d--,s=function(_){_*=d;var p=Math.min(f,~~_);return u[p](_-p)},n=e}else r||(t=uo(vn(t)?[]:{},t));if(!u){for(l in e)Lh.call(a,t,l,"get",e[l]);s=function(_){return Fh(_,a)||(o?t.p:t)}}}return kr(n,s)},mf=function(t,e,n){var r=t.labels,s=di,o,a,l;for(o in r)a=r[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},jn=function(t,e,n){var r=t.vars,s=r[e],o=Ie,a=t._ctx,l,c,u;if(s)return l=r[e+"Params"],c=r.callbackScope||t,n&&wr.length&&Ul(),a&&(Ie=a),u=l?s.apply(c,l):s.call(c),Ie=o,u},Oo=function(t){return Ir(t),t.scrollTrigger&&t.scrollTrigger.kill(!!hn),t.progress()<1&&jn(t,"onInterrupt"),t},Zs,Np=[],Fp=function(t){if(t)if(t=!t.name&&t.default||t,bh()||t.headless){var e=t.name,n=ze(t),r=e&&!n&&t.init?function(){this._props=[]}:t,s={init:la,render:Fh,add:Lh,kill:S0,modifier:M0,rawVars:0},o={targetTest:0,get:0,getSetter:Nh,aliases:{},register:0};if(po(),t!==r){if(qn[e])return;ei(r,ei(Nl(t,s),o)),uo(r.prototype,uo(s,Nl(t,o))),qn[r.prop=e]=r,t.targetTest&&(Ml.push(r),Rh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}vp(e,r),t.register&&t.register(kn,r,Un)}else Np.push(t)},we=255,Bo={aqua:[0,we,we],lime:[0,we,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,we],navy:[0,0,128],white:[we,we,we],olive:[128,128,0],yellow:[we,we,0],orange:[we,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[we,0,0],pink:[we,192,203],cyan:[0,we,we],transparent:[we,we,we,0]},lc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*we+.5|0},Op=function(t,e,n){var r=t?rr(t)?[t>>16,t>>8&we,t&we]:0:Bo.black,s,o,a,l,c,u,d,f,h,_;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Bo[t])r=Bo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&we,r&we,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&we,t&we]}else if(t.substr(0,3)==="hsl"){if(r=_=t.match(uf),!e)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=lc(l+1/3,s,o),r[1]=lc(l,s,o),r[2]=lc(l-1/3,s,o);else if(~t.indexOf("="))return r=t.match(pp),n&&r.length<4&&(r[3]=1),r}else r=t.match(uf)||Bo.transparent;r=r.map(Number)}return e&&!_&&(s=r[0]/we,o=r[1]/we,a=r[2]/we,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Bp=function(t){var e=[],n=[],r=-1;return t.split(Ar).forEach(function(s){var o=s.match(Ks)||[];e.push.apply(e,o),n.push(r+=o.length+1)}),e.c=n,e},_f=function(t,e,n){var r="",s=(t+r).match(Ar),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(f){return(f=Op(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Bp(t),l=n.c,l.join(r)!==u.c.join(r)))for(c=t.replace(Ar,"1").split(Ks),d=c.length-1;a<d;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Ar),d=c.length-1;a<d;a++)r+=c[a]+s[a];return r+c[d]},Ar=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Bo)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),s0=/hsl[a]?\(/,kp=function(t){var e=t.join(" "),n;if(Ar.lastIndex=0,Ar.test(e))return n=s0.test(e),t[1]=_f(t[1],n),t[0]=_f(t[0],n,Bp(t[1])),!0},ua,Kn=(function(){var i=Date.now,t=500,e=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,d,f,h,_=function p(m){var g=i()-r,x=m===!0,M,v,S,b;if((g>t||g<0)&&(n+=g-e),r+=g,S=r-n,M=S-o,(M>0||x)&&(b=++d.frame,f=S-d.time*1e3,d.time=S=S/1e3,o+=M+(M>=s?4:s-M),v=1),x||(l=c(p)),v)for(h=0;h<a.length;h++)a[h](S,f,b,m)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){_p&&(!eu&&bh()&&(Ci=eu=window,wh=Ci.document||{},ti.gsap=kn,(Ci.gsapVersions||(Ci.gsapVersions=[])).push(kn.version),gp(Il||Ci.GreenSockGlobals||!Ci.gsap&&Ci||{}),Np.forEach(Fp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ua=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ua=0,c=la},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,g,x){var M=g?function(v,S,b,y){m(v,S,b,y),d.remove(M)}:m;return d.remove(m),a[x?"unshift":"push"](M),po(),M},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&h>=g&&h--},_listeners:a},d})(),po=function(){return!ua&&Kn.wake()},ce={},o0=/^[\d.\-M][\d.\-,\s]/,a0=/["']/g,l0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[r]=isNaN(c)?c.replace(a0,"").trim():+c,r=l.substr(a+1).trim();return e},c0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<n?t.indexOf(")",n+1):n)},u0=function(t){var e=(t+"").split("("),n=ce[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[l0(e[1])]:c0(t).split(",").map(yp)):ce._CE&&o0.test(t)?ce._CE("",t):n},h0=function(t){return function(e){return 1-t(1-e)}},cs=function(t,e){return t&&(ze(t)?t:ce[t]||u0(t))||e},ys=function(t,e,n,r){n===void 0&&(n=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:r},o;return In(t,function(a){ce[a]=ti[a]=s,ce[o=a.toLowerCase()]=n;for(var l in s)ce[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ce[a+"."+l]=s[l]}),s},zp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},cc=function i(t,e,n){var r=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/tu*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*N_((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:zp(a);return s=tu/s,l.config=function(c,u){return i(t,c,u)},l},uc=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},r=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:zp(n);return r.config=function(s){return i(t,s)},r};In("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;ys(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ce.Linear.easeNone=ce.none=ce.Linear.easeIn;ys("Elastic",cc("in"),cc("out"),cc());(function(i,t){var e=1/t,n=2*e,r=2.5*e,s=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<r?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};ys("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ys("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});ys("Circ",function(i){return-(fp(1-i*i)-1)});ys("Sine",function(i){return i===1?1:-U_(i*L_)+1});ys("Back",uc("in"),uc("out"),uc());ce.SteppedEase=ce.steps=ti.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,r=t+(e?0:1),s=e?1:0,o=1-Ae;return function(a){return((r*wa(0,o,a)|0)+s)*n}}};oa.ease=ce["quad.out"];In("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Ch+=i+","+i+"Params,"});var Hp=function(t,e){this.id=I_++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Mp,this.set=e?e.getSetter:Nh},ha=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,fo(this,+e.duration,1,1),this.data=e.data,Ie&&(this._ctx=Ie,Ie.data.push(this)),ua||Kn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,fo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,r){if(po(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Zl(this,n),!s._dp||s.parent||bp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Li(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Ae||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Sp(this,n,r)),this},t.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+df(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},t.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+df(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ho(this._tTime,s)+1:1},t.timeScale=function(n,r){if(!arguments.length)return this._rts===-Ae?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Fl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ae?0:this._rts,this.totalTime(wa(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Kl(this),X_(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(po(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ae&&(this._tTime-=Ae)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=Fe(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Li(r,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ln(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fl(r.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=H_);var r=hn;return hn=n,Dh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),hn=r,this},t.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,pf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,pf(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,r){return this.totalTime(ai(this,n),Ln(r))},t.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Ln(r)),this._dur||(this._zTime=-Ae),this},t.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},t.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ae:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ae,this},t.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Ae)},t.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},t.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=ze(n)?n:Ep,l=function(){var u=r.then;r.then=null,s&&s(),ze(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){Oo(this)},i})();ei(ha.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ae,_prom:0,_ps:!1,_rts:1});var Dn=(function(i){hp(t,i);function t(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ln(n.sortChildren),Oe&&Li(n.parent||Oe,qi(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&wp(qi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,o){return qo(0,arguments,this),this},e.from=function(r,s,o){return qo(1,arguments,this),this},e.fromTo=function(r,s,o,a){return qo(2,arguments,this),this},e.set=function(r,s,o){return s.duration=0,s.parent=this,Yo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new $e(r,s,ai(this,o),1),this},e.call=function(r,s,o){return Li(this,$e.delayedCall(0,r,s),o)},e.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new $e(r,o,ai(this,l)),this},e.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Yo(o).immediateRender=Ln(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},e.staggerFromTo=function(r,s,o,a,l,c,u,d){return a.startAt=o,Yo(a).immediateRender=Ln(a.immediateRender),this.staggerTo(r,s,a,l,c,u,d)},e.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Fe(r),d=this._zTime<0!=r<0&&(this._initted||!c),f,h,_,p,m,g,x,M,v,S,b,y;if(this!==Oe&&u>l&&r>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),f=u,v=this._start,M=this._ts,g=!M,d&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(f=Fe(u%m),u===l?(p=this._repeat,f=c):(S=Fe(u/m),p=~~S,p&&p===S&&(f=c,p--),f>c&&(f=c)),S=ho(this._tTime,m),!a&&this._tTime&&S!==p&&this._tTime-S*m-this._dur<=0&&(S=p),b&&p&1&&(f=c-f,y=1),p!==S&&!this._lock){var R=b&&S&1,T=R===(b&&p&1);if(p<S&&(R=!R),a=R?0:u%c?c:u,this._lock=1,this.render(a||(y?0:Fe(p*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&jn(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,S=p),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,T&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=K_(this,Fe(a),Fe(f)),x&&(u-=f-(f=x._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!S&&(jn(this,"onStart"),this._tTime!==u))return this;if(f>=a&&r>=0)for(h=this._first;h;){if(_=h._next,(h._act||f>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!g){x=0,_&&(u+=this._zTime=-Ae);break}}h=_}else{h=this._last;for(var E=r<0?r:f;h;){if(_=h._prev,(h._act||E<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(E-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(E-h._start)*h._ts,s,o||hn&&Dh(h)),f!==this._time||!this._ts&&!g){x=0,_&&(u+=this._zTime=E?-Ae:Ae);break}}h=_}}if(x&&!s&&(this.pause(),x.render(f>=a?0:-Ae)._zTime=f>=a?1:-1,this._ts))return this._start=v,Kl(this),this.render(r,s,o);this._onUpdate&&!s&&jn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ir(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(jn(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var o=this;if(rr(s)||(s=ai(this,s,r)),!(r instanceof ha)){if(vn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(ln(r))return this.addLabel(r,s);if(ze(r))r=$e.delayedCall(0,r);else return this}return this!==r?Li(this,r,s):this},e.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-di);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof $e?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},e.remove=function(r){return ln(r)?this.removeLabel(r):ze(r)?this.killTweensOf(r):(r.parent===this&&$l(this,r),r===this._recent&&(this._recent=this._last),ls(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fe(Kn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=ai(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,o){var a=$e.delayedCall(0,s||la,o);return a.data="isPause",this._hasPause=1,Li(this,a,ai(this,r))},e.removePause=function(r){var s=this._first;for(r=ai(this,r);s;)s._start===r&&s.data==="isPause"&&Ir(s),s=s._next},e.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Sr!==a[l]&&a[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var o=[],a=pi(r),l=this._first,c=rr(s),u;l;)l instanceof $e?V_(l._targets,a)&&(c?(!Sr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(r,s){s=s||{};var o=this,a=ai(o,r),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,_=$e.to(o,ei({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ae,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&fo(_,m,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,d||[])}},s));return f?_.render(0):_},e.tweenFromTo=function(r,s,o){return this.tweenTo(s,ei({startAt:{time:ai(this,r)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),mf(this,ai(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),mf(this,ai(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Ae)},e.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Fe(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return ls(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ls(this)},e.totalDuration=function(r){var s=0,o=this,a=o._last,l=di,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Li(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Fe(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;fo(o,o===Oe&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(r){if(Oe._ts&&(Sp(Oe,Fl(r,Oe)),xp=Kn.frame),Kn.frame>=hf){hf+=Qn.autoSleep||120;var s=Oe._first;if((!s||!s._ts)&&Qn.autoSleep&&Kn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Kn.sleep()}}},t})(ha);ei(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});var f0=function(t,e,n,r,s,o,a){var l=new Un(this._pt,t,e,0,1,qp,null,s),c=0,u=0,d,f,h,_,p,m,g,x;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=ca(r)),o&&(x=[n,r],o(x,t,e),n=x[0],r=x[1]),f=n.match(oc)||[];d=oc.exec(r);)_=d[0],p=r.substring(c,d.index),h?h=(h+1)%5:p.substr(-5)==="rgba("&&(h=1),_!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:m,c:_.charAt(1)==="="?Qs(m,_)-m:parseFloat(_)-m,m:h&&h<4?Math.round:0},c=oc.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(mp.test(r)||g)&&(l.e=0),this._pt=l,l},Lh=function(t,e,n,r,s,o,a,l,c,u){ze(r)&&(r=r(s||0,t,o));var d=t[e],f=n!=="get"?n:ze(d)?c?t[e.indexOf("set")||!ze(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=ze(d)?c?g0:Xp:Uh,_;if(ln(r)&&(~r.indexOf("random(")&&(r=ca(r)),r.charAt(1)==="="&&(_=Qs(f,r)+(_n(f)||0),(_||_===0)&&(r=_))),!u||f!==r||lu)return!isNaN(f*r)&&r!==""?(_=new Un(this._pt,t,e,+f||0,r-(f||0),typeof d=="boolean"?x0:Yp,0,h),c&&(_.fp=c),a&&_.modifier(a,this,t),this._pt=_):(!d&&!(e in t)&&Ah(e,r),f0.call(this,t,e,f,r,h,l||Qn.stringFilter,c))},d0=function(t,e,n,r,s){if(ze(t)&&(t=$o(t,s,e,n,r)),!ki(t)||t.style&&t.nodeType||vn(t)||dp(t))return ln(t)?$o(t,s,e,n,r):t;var o={},a;for(a in t)o[a]=$o(t[a],s,e,n,r);return o},Vp=function(t,e,n,r,s,o){var a,l,c,u;if(qn[t]&&(a=new qn[t]).init(s,a.rawVars?e[t]:d0(e[t],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new Un(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Zs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Sr,lu,Ih=function i(t,e,n){var r=t.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,_=t._dur,p=t._startAt,m=t._targets,g=t.parent,x=g&&g.data==="nested"?g.vars.targets:m,M=t._overwrite==="auto"&&!Eh,v=t.timeline,S=r.easeReverse||d,b,y,R,T,E,D,I,B,z,V,G,q,H;if(v&&(!f||!s)&&(s="none"),t._ease=cs(s,oa.ease),t._rEase=S&&(cs(S)||t._ease),t._from=!v&&!!r.runBackwards,t._from&&(t.ratio=1),!v||f&&!r.stagger){if(B=m[0]?as(m[0]).harness:0,q=B&&r[B.prop],b=Nl(r,Rh),p&&(p._zTime<0&&p.progress(1),e<0&&u&&a&&!h?p.render(-1,!0):p.revert(u&&_?xl:z_),p._lazy=0),o){if(Ir(t._startAt=$e.set(m,ei({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!p&&Ln(l),startAt:null,delay:0,onUpdate:c&&function(){return jn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(hn||!a&&!h)&&t._startAt.revert(xl),a&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&_&&!p){if(e&&(a=!1),R=ei({overwrite:!1,data:"isFromStart",lazy:a&&!p&&Ln(l),immediateRender:a,stagger:0,parent:g},b),q&&(R[B.prop]=q),Ir(t._startAt=$e.set(m,R)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(hn?t._startAt.revert(xl):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,Ae,Ae);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&Ln(l)||l&&!_,y=0;y<m.length;y++){if(E=m[y],I=E._gsap||Ph(m)[y]._gsap,t._ptLookup[y]=V={},nu[I.id]&&wr.length&&Ul(),G=x===m?y:x.indexOf(E),B&&(z=new B).init(E,q||b,t,G,x)!==!1&&(t._pt=T=new Un(t._pt,E,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(Q){V[Q]=T}),z.priority&&(D=1)),!B||q)for(R in b)qn[R]&&(z=Vp(R,b,t,G,E,x))?z.priority&&(D=1):V[R]=T=Lh.call(t,E,R,"get",b[R],G,x,0,r.stringFilter);t._op&&t._op[y]&&t.kill(E,t._op[y]),M&&t._pt&&(Sr=t,Oe.killTweensOf(E,V,t.globalTime(e)),H=!t.parent,Sr=0),t._pt&&l&&(nu[I.id]=1)}D&&$p(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,f&&e<=0&&v.render(di,!0,!0)},p0=function(t,e,n,r,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return lu=1,t.vars[e]="+=0",Ih(t,a),lu=0,l?aa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ge(n)+_n(d.e)),d.b&&(d.b=u.s+_n(d.b))},m0=function(t,e){var n=t[0]?as(t[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return e;s=uo({},e);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},_0=function(t,e,n,r){var s=e.ease||r||"power1.inOut",o,a;if(vn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},$o=function(t,e,n,r,s){return ze(t)?t.call(e,n,r,s):ln(t)&&~t.indexOf("random(")?ca(t):t},Gp=Ch+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Wp={};In(Gp+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Wp[i]=1});var $e=(function(i){hp(t,i);function t(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Yo(r))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,_=l.keyframes,p=l.defaults,m=l.scrollTrigger,g=r.parent||Oe,x=(vn(n)||dp(n)?rr(n[0]):"length"in r)?[n]:pi(n),M,v,S,b,y,R,T,E;if(a._targets=x.length?Ph(x):aa("GSAP target "+n+" not found. https://gsap.com",!Qn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,_||f||La(c)||La(u)){r=a.vars;var D=r.easeReverse||r.yoyoEase;if(M=a.timeline=new Dn({data:"nested",defaults:p||{},targets:g&&g.data==="nested"?g.vars.targets:x}),M.kill(),M.parent=M._dp=qi(a),M._start=0,f||La(c)||La(u)){if(b=x.length,T=f&&Pp(f),ki(f))for(y in f)~Gp.indexOf(y)&&(E||(E={}),E[y]=f[y]);for(v=0;v<b;v++)S=Nl(r,Wp),S.stagger=0,D&&(S.easeReverse=D),E&&uo(S,E),R=x[v],S.duration=+$o(c,qi(a),v,R,x),S.delay=(+$o(u,qi(a),v,R,x)||0)-a._delay,!f&&b===1&&S.delay&&(a._delay=u=S.delay,a._start+=u,S.delay=0),M.to(R,S,T?T(v,R,x):0),M._ease=ce.none;M.duration()?c=u=0:a.timeline=0}else if(_){Yo(ei(M.vars.defaults,{ease:"none"})),M._ease=cs(_.ease||r.ease||"none");var I=0,B,z,V;if(vn(_))_.forEach(function(G){return M.to(x,G,">")}),M.duration();else{S={};for(y in _)y==="ease"||y==="easeEach"||_0(y,_[y],S,_.easeEach);for(y in S)for(B=S[y].sort(function(G,q){return G.t-q.t}),I=0,v=0;v<B.length;v++)z=B[v],V={ease:z.e,duration:(z.t-(v?B[v-1].t:0))/100*c},V[y]=z.v,M.to(x,V,I),I+=V.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return h===!0&&!Eh&&(Sr=qi(a),Oe.killTweensOf(x),Sr=0),Li(g,qi(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(d||!c&&!_&&a._start===Fe(g._time)&&Ln(d)&&Y_(qi(a))&&g.data!=="nested")&&(a._tTime=-Ae,a.render(Math.max(0,-u)||0)),m&&wp(qi(a),m),a}var e=t.prototype;return e.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,d=r>l-Ae&&!u?l:r<Ae?0:r,f,h,_,p,m,g,x,M;if(!c)$_(this,r,s,o);else if(d!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,M=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+r,s,o);if(f=Fe(d%p),d===l?(_=this._repeat,f=c):(m=Fe(d/p),_=~~m,_&&_===m?(f=c,_--):f>c&&(f=c)),g=this._yoyo&&_&1,g&&(f=c-f),m=ho(this._tTime,p),f===a&&!o&&this._initted&&_===m)return this._tTime=d,this;_!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(Fe(p*_),!0).invalidate()._lock=0)}if(!this._initted){if(Ap(this,u?r:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var S=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(v?-1:1)/S:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(jn(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;M&&M.render(r<0?r:M._dur*M._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&iu(this,r,s,o),jn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&jn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&iu(this,r,!0,!0),(r||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Ir(this,1),!s&&!(u&&!a)&&(d||a||g)&&(jn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,o,a,l){ua||Kn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ih(this,c),u=this._ease(c/this._dur),p0(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Zl(this,0),this.parent||Tp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Oo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!hn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Sr&&Sr.vars.overwrite!==!0)._first||Oo(this),this.parent&&o!==this.timeline.totalDuration()&&fo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?pi(r):a,c=this._ptLookup,u=this._pt,d,f,h,_,p,m,g;if((!s||s==="all")&&W_(a,l))return s==="all"&&(this._pt=0),Oo(this);for(d=this._op=this._op||[],s!=="all"&&(ln(s)&&(p={},In(s,function(x){return p[x]=1}),s=p),s=m0(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],s==="all"?(d[g]=s,_=f,h={}):(h=d[g]=d[g]||{},_=s);for(p in _)m=f&&f[p],m&&((!("kill"in m.d)||m.d.kill(p)===!0)&&$l(this,m,"_pt"),delete f[p]),h!=="all"&&(h[p]=1)}return this._initted&&!this._pt&&u&&Oo(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return qo(1,arguments)},t.delayedCall=function(r,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(r,s,o){return qo(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,o){return Oe.killTweensOf(r,s,o)},t})(ha);ei($e.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});In("staggerTo,staggerFrom,staggerFromTo",function(i){$e[i]=function(){var t=new Dn,e=su.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var Uh=function(t,e,n){return t[e]=n},Xp=function(t,e,n){return t[e](n)},g0=function(t,e,n,r){return t[e](r.fp,n)},v0=function(t,e,n){return t.setAttribute(e,n)},Nh=function(t,e){return ze(t[e])?Xp:Th(t[e])&&t.setAttribute?v0:Uh},Yp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},x0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},qp=function(t,e){var n=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+r,n=n._next;r+=e.c}e.set(e.t,e.p,r,e)},Fh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},M0=function(t,e,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(t,e,n),s=o},S0=function(t){for(var e=this._pt,n,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?$l(this,e,"_pt"):e.dep||(n=1),e=r;return!n},y0=function(t,e,n,r){r.mSet(t,e,r.m.call(r.tween,n,r.mt),r)},$p=function(t){for(var e=t._pt,n,r,s,o;e;){for(n=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:o)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:o=e,e=n}t._pt=s},Un=(function(){function i(e,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||Yp,this.d=l||this,this.set=c||Uh,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=y0,this.m=n,this.mt=s,this.tween=r},i})();In(Ch+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Rh[i]=1});ti.TweenMax=ti.TweenLite=$e;ti.TimelineLite=ti.TimelineMax=Dn;Oe=new Dn({sortChildren:!1,defaults:oa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Qn.stringFilter=kp;var us=[],Sl={},E0=[],gf=0,T0=0,hc=function(t){return(Sl[t]||E0).map(function(e){return e()})},cu=function(){var t=Date.now(),e=[];t-gf>2&&(hc("matchMediaInit"),us.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Ci.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),hc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),gf=t,hc("matchMedia"))},Kp=(function(){function i(e,n){this.selector=n&&ou(n),this.data=[],this._r=[],this.isReverted=!1,this.id=T0++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,r,s){ze(n)&&(s=r,r=n,n=ze);var o=this,a=function(){var c=Ie,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=ou(s)),Ie=o,d=r.apply(o,arguments),ze(d)&&o._r.push(d),Ie=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===ze?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var r=Ie;Ie=null,n(this),Ie=r},t.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof $e&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof $e)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=us.length;o--;)us[o].id===this.id&&us.splice(o,1)},t.revert=function(n){this.kill(n||{})},i})(),b0=(function(){function i(e){this.contexts=[],this.scope=e,Ie&&Ie.data.push(this)}var t=i.prototype;return t.add=function(n,r,s){ki(n)||(n={matches:n});var o=new Kp(0,s||this.scope),a=o.conditions={},l,c,u;Ie&&!o.selector&&(o.selector=Ie.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Ci.matchMedia(n[c]),l&&(us.indexOf(o)<0&&us.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(cu):l.addEventListener("change",cu)));return u&&r(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),Ol={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(r){return Fp(r)})},timeline:function(t){return new Dn(t)},getTweensOf:function(t,e){return Oe.getTweensOf(t,e)},getProperty:function(t,e,n,r){ln(t)&&(t=pi(t)[0]);var s=as(t||{}).get,o=n?Ep:yp;return n==="native"&&(n=""),t&&(e?o((qn[e]&&qn[e].get||s)(t,e,n,r)):function(a,l,c){return o((qn[a]&&qn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=pi(t),t.length>1){var r=t.map(function(u){return kn.quickSetter(u,e,n)}),s=r.length;return function(u){for(var d=s;d--;)r[d](u)}}t=t[0]||{};var o=qn[e],a=as(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;Zs._pt=0,d.init(t,n?u+n:u,Zs,0,[t]),d.render(1,d),Zs._pt&&Fh(1,Zs)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var r,s=kn.to(t,ei((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Oe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=cs(t.ease,oa.ease)),ff(oa,t||{})},config:function(t){return ff(Qn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,r=t.plugins,s=t.defaults,o=t.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!qn[a]&&!ti[a]&&aa(e+" effect requires "+a+" plugin.")}),ac[e]=function(a,l,c){return n(pi(a),ei(l||{},s),c)},o&&(Dn.prototype[e]=function(a,l,c){return this.add(ac[e](a,ki(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ce[t]=cs(e)},parseEase:function(t,e){return arguments.length?cs(t,e):ce},getById:function(t){return Oe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Dn(t),r,s;for(n.smoothChildTiming=Ln(t.smoothChildTiming),Oe.remove(n),n._dp=0,n._time=n._tTime=Oe._time,r=Oe._first;r;)s=r._next,(e||!(!r._dur&&r instanceof $e&&r.vars.onComplete===r._targets[0]))&&Li(n,r,r._start-r._delay),r=s;return Li(Oe,n,0),n},context:function(t,e){return t?new Kp(t,e):Ie},matchMedia:function(t){return new b0(t)},matchMediaRefresh:function(){return us.forEach(function(t){var e=t.conditions,n,r;for(r in e)e[r]&&(e[r]=!1,n=1);n&&t.revert()})||cu()},addEventListener:function(t,e){var n=Sl[t]||(Sl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Sl[t],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)},utils:{wrap:n0,wrapYoyo:i0,distribute:Pp,random:Lp,snap:Dp,normalize:e0,getUnit:_n,clamp:j_,splitColor:Op,toArray:pi,selector:ou,mapRange:Up,pipe:Q_,unitize:t0,interpolate:r0,shuffle:Cp},install:gp,effects:ac,ticker:Kn,updateRoot:Dn.updateRoot,plugins:qn,globalTimeline:Oe,core:{PropTween:Un,globals:vp,Tween:$e,Timeline:Dn,Animation:ha,getCache:as,_removeLinkedListItem:$l,reverting:function(){return hn},context:function(t){return t&&Ie&&(Ie.data.push(t),t._ctx=Ie),Ie},suppressOverwrites:function(t){return Eh=t}}};In("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Ol[i]=$e[i]});Kn.add(Dn.updateRoot);Zs=Ol.to({},{duration:0});var w0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},A0=function(t,e){var n=t._targets,r,s,o;for(r in e)for(s=n.length;s--;)o=t._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=w0(o,r)),o&&o.modifier&&o.modifier(e[r],t,n[s],r))},fc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(ln(s)&&(l={},In(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}A0(a,s)}}}},kn=Ol.registerPlugin({name:"attr",init:function(t,e,n,r,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)hn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},fc("roundProps",au),fc("modifiers"),fc("snap",Dp))||Ol;$e.version=Dn.version=kn.version="3.15.0";_p=1;bh()&&po();ce.Power0;ce.Power1;ce.Power2;ce.Power3;ce.Power4;ce.Linear;ce.Quad;ce.Cubic;ce.Quart;ce.Quint;ce.Strong;ce.Elastic;ce.Back;ce.SteppedEase;ce.Bounce;ce.Sine;ce.Expo;ce.Circ;var vf,yr,to,Oh,is,xf,Bh,R0=function(){return typeof window<"u"},sr={},Kr=180/Math.PI,eo=Math.PI/180,bs=Math.atan2,Mf=1e8,kh=/([A-Z])/g,C0=/(left|right|width|margin|padding|x)/i,P0=/[\s,\(]\S/,Ii={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},uu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},D0=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},L0=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},I0=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},U0=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Zp=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},jp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},N0=function(t,e,n){return t.style[e]=n},F0=function(t,e,n){return t.style.setProperty(e,n)},O0=function(t,e,n){return t._gsap[e]=n},B0=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},k0=function(t,e,n,r,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},z0=function(t,e,n,r,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Be="transform",Nn=Be+"Origin",H0=function i(t,e){var n=this,r=this.target,s=r.style,o=r._gsap;if(t in sr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ii[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=$i(r,a)}):this.tfm[t]=o.x?o[t]:$i(r,t),t===Nn&&(this.tfm.zOrigin=o.zOrigin);else return Ii.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(Be)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Nn,e,"")),t=Be}(s||e)&&this.props.push(t,e,s[t])},Jp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},V0=function(){var t=this.props,e=this.target,n=e.style,r=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(kh,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Bh(),(!s||!s.isStart)&&!n[Be]&&(Jp(n),r.zOrigin&&n[Nn]&&(n[Nn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Qp=function(t,e){var n={target:t,props:[],revert:V0,save:H0};return t._gsap||kn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return n.save(r)}),n},tm,hu=function(t,e){var n=yr.createElementNS?yr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):yr.createElement(t);return n&&n.style?n:yr.createElement(t)},Jn=function i(t,e,n){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace(kh,"-$1").toLowerCase())||r.getPropertyValue(e)||!n&&i(t,mo(e)||e,1)||""},Sf="O,Moz,ms,Ms,Webkit".split(","),mo=function(t,e,n){var r=e||is,s=r.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Sf[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Sf[o]:"")+t},fu=function(){R0()&&window.document&&(vf=window,yr=vf.document,to=yr.documentElement,is=hu("div")||{style:{}},hu("div"),Be=mo(Be),Nn=Be+"Origin",is.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tm=!!mo("perspective"),Bh=kn.core.reverting,Oh=1)},yf=function(t){var e=t.ownerSVGElement,n=hu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",n.appendChild(r),to.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),to.removeChild(n),s},Ef=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},em=function(t){var e,n;try{e=t.getBBox()}catch{e=yf(t),n=1}return e&&(e.width||e.height)||n||(e=yf(t)),e&&!e.width&&!e.x&&!e.y?{x:+Ef(t,["x","cx","x1"])||0,y:+Ef(t,["y","cy","y1"])||0,width:0,height:0}:e},nm=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&em(t))},Ur=function(t,e){if(e){var n=t.style,r;e in sr&&e!==Nn&&(e=Be),n.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(r==="--"?e:e.replace(kh,"-$1").toLowerCase())):n.removeAttribute(e)}},Er=function(t,e,n,r,s,o){var a=new Un(t._pt,e,n,0,1,o?jp:Zp);return t._pt=a,a.b=r,a.e=s,t._props.push(n),a},Tf={deg:1,rad:1,turn:1},G0={grid:1,flex:1},Nr=function i(t,e,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=is.style,l=C0.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",_,p,m,g;if(r===o||!s||Tf[r]||Tf[o])return s;if(o!=="px"&&!f&&(s=i(t,e,n,"px")),g=t.getCTM&&nm(t),(h||o==="%")&&(sr[e]||~e.indexOf("adius")))return _=g?t.getBBox()[l?"width":"height"]:t[u],Ge(h?s/_*d:s/100*_);if(a[l?"width":"height"]=d+(f?o:r),p=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===yr||!p.appendChild)&&(p=yr.body),m=p._gsap,m&&h&&m.width&&l&&m.time===Kn.time&&!m.uncache)return Ge(s/m.width*d);if(h&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=d+r,_=t[u],x?t.style[e]=x:Ur(t,e)}else(h||o==="%")&&!G0[Jn(p,"display")]&&(a.position=Jn(t,"position")),p===t&&(a.position="static"),p.appendChild(is),_=is[u],p.removeChild(is),a.position="absolute";return l&&h&&(m=as(p),m.time=Kn.time,m.width=p[u]),Ge(f?_*s/d:_&&s?d/_*s:0)},$i=function(t,e,n,r){var s;return Oh||fu(),e in Ii&&e!=="transform"&&(e=Ii[e],~e.indexOf(",")&&(e=e.split(",")[0])),sr[e]&&e!=="transform"?(s=da(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:kl(Jn(t,Nn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Bl[e]&&Bl[e](t,e,n)||Jn(t,e)||Mp(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Nr(t,e,s,n)+n:s},W0=function(t,e,n,r){if(!n||n==="none"){var s=mo(e,t,1),o=s&&Jn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Jn(t,"borderTopColor"))}var a=new Un(this._pt,t.style,e,0,1,qp),l=0,c=0,u,d,f,h,_,p,m,g,x,M,v,S;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Jn(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(p=t.style[e],t.style[e]=r,r=Jn(t,e)||r,p?t.style[e]=p:Ur(t,e)),u=[n,r],kp(u),n=u[0],r=u[1],f=n.match(Ks)||[],S=r.match(Ks)||[],S.length){for(;d=Ks.exec(r);)m=d[0],x=r.substring(l,d.index),_?_=(_+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(_=1),m!==(p=f[c++]||"")&&(h=parseFloat(p)||0,v=p.substr((h+"").length),m.charAt(1)==="="&&(m=Qs(h,m)+v),g=parseFloat(m),M=m.substr((g+"").length),l=Ks.lastIndex-M.length,M||(M=M||Qn.units[e]||v,l===r.length&&(r+=M,a.e+=M)),v!==M&&(h=Nr(t,e,p,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:h,c:g-h,m:_&&_<4||e==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=e==="display"&&r==="none"?jp:Zp;return mp.test(r)&&(a.e=0),this._pt=a,a},bf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},X0=function(t){var e=t.split(" "),n=e[0],r=e[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(t=n,n=r,r=t),e[0]=bf[n]||n,e[1]=bf[r]||r,e.join(" ")},Y0=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,r=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],sr[a]&&(l=1,a=a==="transformOrigin"?Nn:Be),Ur(n,a);l&&(Ur(n,Be),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",da(n,1),o.uncache=1,Jp(r)))}},Bl={clearProps:function(t,e,n,r,s){if(s.data!=="isFromStart"){var o=t._pt=new Un(t._pt,e,n,0,0,Y0);return o.u=r,o.pr=-10,o.tween=s,t._props.push(n),1}}},fa=[1,0,0,1,0,0],im={},rm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},wf=function(t){var e=Jn(t,Be);return rm(e)?fa:e.substr(7).match(pp).map(Ge)},zh=function(t,e){var n=t._gsap||as(t),r=t.style,s=wf(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?fa:s):(s===fa&&!t.offsetParent&&t!==to&&!n.svg&&(l=r.display,r.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,to.appendChild(t)),s=wf(t),l?r.display=l:Ur(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):to.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},du=function(t,e,n,r,s,o){var a=t._gsap,l=s||zh(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],_=l[1],p=l[2],m=l[3],g=l[4],x=l[5],M=e.split(" "),v=parseFloat(M[0])||0,S=parseFloat(M[1])||0,b,y,R,T;n?l!==fa&&(y=h*m-_*p)&&(R=v*(m/y)+S*(-p/y)+(p*x-m*g)/y,T=v*(-_/y)+S*(h/y)-(h*x-_*g)/y,v=R,S=T):(b=em(t),v=b.x+(~M[0].indexOf("%")?v/100*b.width:v),S=b.y+(~(M[1]||M[0]).indexOf("%")?S/100*b.height:S)),r||r!==!1&&a.smooth?(g=v-c,x=S-u,a.xOffset=d+(g*h+x*p)-g,a.yOffset=f+(g*_+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=S,a.smooth=!!r,a.origin=e,a.originIsAbsolute=!!n,t.style[Nn]="0px 0px",o&&(Er(o,a,"xOrigin",c,v),Er(o,a,"yOrigin",u,S),Er(o,a,"xOffset",d,a.xOffset),Er(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+S)},da=function(t,e){var n=t._gsap||new Hp(t);if("x"in n&&!e&&!n.uncache)return n;var r=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Jn(t,Nn)||"0",u,d,f,h,_,p,m,g,x,M,v,S,b,y,R,T,E,D,I,B,z,V,G,q,H,Q,L,ut,Ft,ie,Xt,Wt;return u=d=f=p=m=g=x=M=v=0,h=_=1,n.svg=!!(t.getCTM&&nm(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Be]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Be]!=="none"?l[Be]:"")),r.scale=r.rotate=r.translate="none"),y=zh(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",q=""):q=!e&&t.getAttribute("data-svg-origin"),du(t,q||c,!!q||n.originIsAbsolute,n.smooth!==!1,y)),S=n.xOrigin||0,b=n.yOrigin||0,y!==fa&&(D=y[0],I=y[1],B=y[2],z=y[3],u=V=y[4],d=G=y[5],y.length===6?(h=Math.sqrt(D*D+I*I),_=Math.sqrt(z*z+B*B),p=D||I?bs(I,D)*Kr:0,x=B||z?bs(B,z)*Kr+p:0,x&&(_*=Math.abs(Math.cos(x*eo))),n.svg&&(u-=S-(S*D+b*B),d-=b-(S*I+b*z))):(Wt=y[6],ie=y[7],L=y[8],ut=y[9],Ft=y[10],Xt=y[11],u=y[12],d=y[13],f=y[14],R=bs(Wt,Ft),m=R*Kr,R&&(T=Math.cos(-R),E=Math.sin(-R),q=V*T+L*E,H=G*T+ut*E,Q=Wt*T+Ft*E,L=V*-E+L*T,ut=G*-E+ut*T,Ft=Wt*-E+Ft*T,Xt=ie*-E+Xt*T,V=q,G=H,Wt=Q),R=bs(-B,Ft),g=R*Kr,R&&(T=Math.cos(-R),E=Math.sin(-R),q=D*T-L*E,H=I*T-ut*E,Q=B*T-Ft*E,Xt=z*E+Xt*T,D=q,I=H,B=Q),R=bs(I,D),p=R*Kr,R&&(T=Math.cos(R),E=Math.sin(R),q=D*T+I*E,H=V*T+G*E,I=I*T-D*E,G=G*T-V*E,D=q,V=H),m&&Math.abs(m)+Math.abs(p)>359.9&&(m=p=0,g=180-g),h=Ge(Math.sqrt(D*D+I*I+B*B)),_=Ge(Math.sqrt(G*G+Wt*Wt)),R=bs(V,G),x=Math.abs(R)>2e-4?R*Kr:0,v=Xt?1/(Xt<0?-Xt:Xt):0),n.svg&&(q=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!rm(Jn(t,Be)),q&&t.setAttribute("transform",q))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(h*=-1,x+=p<=0?180:-180,p+=p<=0?180:-180):(_*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Ge(h),n.scaleY=Ge(_),n.rotation=Ge(p)+a,n.rotationX=Ge(m)+a,n.rotationY=Ge(g)+a,n.skewX=x+a,n.skewY=M+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(r[Nn]=kl(c)),n.xOffset=n.yOffset=0,n.force3D=Qn.force3D,n.renderTransform=n.svg?$0:tm?sm:q0,n.uncache=0,n},kl=function(t){return(t=t.split(" "))[0]+" "+t[1]},dc=function(t,e,n){var r=_n(e);return Ge(parseFloat(e)+parseFloat(Nr(t,"x",n+"px",r)))+r},q0=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,sm(t,e)},Hr="0deg",Ao="0px",Vr=") ",sm=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,_=n.scaleX,p=n.scaleY,m=n.transformPerspective,g=n.force3D,x=n.target,M=n.zOrigin,v="",S=g==="auto"&&t&&t!==1||g===!0;if(M&&(d!==Hr||u!==Hr)){var b=parseFloat(u)*eo,y=Math.sin(b),R=Math.cos(b),T;b=parseFloat(d)*eo,T=Math.cos(b),o=dc(x,o,y*T*-M),a=dc(x,a,-Math.sin(b)*-M),l=dc(x,l,R*T*-M+M)}m!==Ao&&(v+="perspective("+m+Vr),(r||s)&&(v+="translate("+r+"%, "+s+"%) "),(S||o!==Ao||a!==Ao||l!==Ao)&&(v+=l!==Ao||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Vr),c!==Hr&&(v+="rotate("+c+Vr),u!==Hr&&(v+="rotateY("+u+Vr),d!==Hr&&(v+="rotateX("+d+Vr),(f!==Hr||h!==Hr)&&(v+="skew("+f+", "+h+Vr),(_!==1||p!==1)&&(v+="scale("+_+", "+p+Vr),x.style[Be]=v||"translate(0, 0)"},$0=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,_=n.xOrigin,p=n.yOrigin,m=n.xOffset,g=n.yOffset,x=n.forceCSS,M=parseFloat(o),v=parseFloat(a),S,b,y,R,T;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=eo,c*=eo,S=Math.cos(l)*d,b=Math.sin(l)*d,y=Math.sin(l-c)*-f,R=Math.cos(l-c)*f,c&&(u*=eo,T=Math.tan(c-u),T=Math.sqrt(1+T*T),y*=T,R*=T,u&&(T=Math.tan(u),T=Math.sqrt(1+T*T),S*=T,b*=T)),S=Ge(S),b=Ge(b),y=Ge(y),R=Ge(R)):(S=d,R=f,b=y=0),(M&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(M=Nr(h,"x",o,"px"),v=Nr(h,"y",a,"px")),(_||p||m||g)&&(M=Ge(M+_-(_*S+p*y)+m),v=Ge(v+p-(_*b+p*R)+g)),(r||s)&&(T=h.getBBox(),M=Ge(M+r/100*T.width),v=Ge(v+s/100*T.height)),T="matrix("+S+","+b+","+y+","+R+","+M+","+v+")",h.setAttribute("transform",T),x&&(h.style[Be]=T)},K0=function(t,e,n,r,s){var o=360,a=ln(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Kr:1),c=l-r,u=r+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Mf)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Mf)%o-~~(c/o)*o)),t._pt=f=new Un(t._pt,e,n,r,c,D0),f.e=u,f.u="deg",t._props.push(n),f},Af=function(t,e){for(var n in e)t[n]=e[n];return t},Z0=function(t,e,n){var r=Af({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,_;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Be]=e,a=da(n,1),Ur(n,Be),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Be],o[Be]=e,a=da(n,1),o[Be]=c);for(l in sr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=_n(c),_=_n(u),d=h!==_?Nr(n,l,c,_):parseFloat(c),f=parseFloat(u),t._pt=new Un(t._pt,a,l,d,f-d,uu),t._pt.u=_||0,t._props.push(l));Af(a,r)};In("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",r="Bottom",s="Left",o=(t<3?[e,n,r,s]:[e+s,e+n,r+n,r+s]).map(function(a){return t<2?i+a:"border"+a+i});Bl[t>1?"border"+i:i]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(_){return $i(a,_,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(_,p){return h[_]=f[p]=f[p]||f[(p-1)/2|0]}),a.init(l,h,d)}});var om={name:"css",register:fu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,r,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,f,h,_,p,m,g,x,M,v,S,b,y,R,T;Oh||fu(),this.styles=this.styles||Qp(t),R=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(u=e[p],!(qn[p]&&Vp(p,e,n,r,t,s)))){if(h=typeof u,_=Bl[p],h==="function"&&(u=u.call(n,r,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ca(u)),_)_(this,t,p,u,n)&&(y=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),u+="",Ar.lastIndex=0,Ar.test(c)||(m=_n(c),g=_n(u),g?m!==g&&(c=Nr(t,p,c,g)+g):m&&(u+=m)),this.add(a,"setProperty",c,u,r,s,0,0,p),o.push(p),R.push(p,0,a[p]);else if(h!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,r,t,s):l[p],ln(c)&&~c.indexOf("random(")&&(c=ca(c)),_n(c+"")||c==="auto"||(c+=Qn.units[p]||_n($i(t,p))||""),(c+"").charAt(1)==="="&&(c=$i(t,p))):c=$i(t,p),f=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),p in Ii&&(p==="autoAlpha"&&(f===1&&$i(t,"visibility")==="hidden"&&d&&(f=0),R.push("visibility",0,a.visibility),Er(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),p!=="scale"&&p!=="transform"&&(p=Ii[p],~p.indexOf(",")&&(p=p.split(",")[0]))),M=p in sr,M){if(this.styles.save(p),T=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Jn(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=t.style.perspective;t.style.perspective=u,u=Jn(t,"perspective"),E?t.style.perspective=E:Ur(t,"perspective")}d=parseFloat(u)}if(v||(S=t._gsap,S.renderTransform&&!e.parseTransform||da(t,e.parseTransform),b=e.smoothOrigin!==!1&&S.smooth,v=this._pt=new Un(this._pt,a,Be,0,1,S.renderTransform,S,0,-1),v.dep=1),p==="scale")this._pt=new Un(this._pt,S,"scaleY",S.scaleY,(x?Qs(S.scaleY,x+d):d)-S.scaleY||0,uu),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){R.push(Nn,0,a[Nn]),u=X0(u),S.svg?du(t,u,0,b,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==S.zOrigin&&Er(this,S,"zOrigin",S.zOrigin,g),Er(this,a,p,kl(c),kl(u)));continue}else if(p==="svgOrigin"){du(t,u,1,b,0,this);continue}else if(p in im){K0(this,S,p,f,x?Qs(f,x+u):u);continue}else if(p==="smoothOrigin"){Er(this,S,"smooth",S.smooth,u);continue}else if(p==="force3D"){S[p]=u;continue}else if(p==="transform"){Z0(this,u,t);continue}}else p in a||(p=mo(p)||p);if(M||(d||d===0)&&(f||f===0)&&!P0.test(u)&&p in a)m=(c+"").substr((f+"").length),d||(d=0),g=_n(u)||(p in Qn.units?Qn.units[p]:m),m!==g&&(f=Nr(t,p,c,g)),this._pt=new Un(this._pt,M?S:a,p,f,(x?Qs(f,x+d):d)-f,!M&&(g==="px"||p==="zIndex")&&e.autoRound!==!1?U0:uu),this._pt.u=g||0,M&&T!==u?(this._pt.b=c,this._pt.e=T,this._pt.r=I0):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=L0);else if(p in a)W0.call(this,t,p,c,x?x+u:u);else if(p in t)this.add(t,p,c||t[p],x?x+u:u,r,s);else if(p!=="parseTransform"){Ah(p,u);continue}M||(p in a?R.push(p,0,a[p]):typeof t[p]=="function"?R.push(p,2,t[p]()):R.push(p,1,c||t[p])),o.push(p)}}y&&$p(this)},render:function(t,e){if(e.tween._time||!Bh())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:$i,aliases:Ii,getSetter:function(t,e,n){var r=Ii[e];return r&&r.indexOf(",")<0&&(e=r),e in sr&&e!==Nn&&(t._gsap.x||$i(t,"x"))?n&&xf===n?e==="scale"?B0:O0:(xf=n||{})&&(e==="scale"?k0:z0):t.style&&!Th(t.style[e])?N0:~e.indexOf("-")?F0:Nh(t,e)},core:{_removeProperty:Ur,_getMatrix:zh}};kn.utils.checkPrefix=mo;kn.core.getStyleSaver=Qp;(function(i,t,e,n){var r=In(i+","+t+","+e,function(s){sr[s]=1});In(t,function(s){Qn.units[s]="deg",im[s]=1}),Ii[r[13]]=i+","+t,In(n,function(s){var o=s.split(":");Ii[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");In("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Qn.units[i]="px"});kn.registerPlugin(om);var ee=kn.registerPlugin(om)||kn;ee.core.Tween;function j0(i,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function J0(i,t,e){return t&&j0(i.prototype,t),i}var un,yl,Zn,Tr,br,no,am,Zr,io,lm,ji,Si,cm,um=function(){return un||typeof window<"u"&&(un=window.gsap)&&un.registerPlugin&&un},hm=1,js=[],oe=[],Bi=[],Ko=Date.now,pu=function(t,e){return e},Q0=function(){var t=io.core,e=t.bridge||{},n=t._scrollers,r=t._proxies;n.push.apply(n,oe),r.push.apply(r,Bi),oe=n,Bi=r,pu=function(o,a){return e[o](a)}},Rr=function(t,e){return~Bi.indexOf(t)&&Bi[Bi.indexOf(t)+1][e]},Zo=function(t){return!!~lm.indexOf(t)},yn=function(t,e,n,r,s){return t.addEventListener(e,n,{passive:r!==!1,capture:!!s})},Sn=function(t,e,n,r){return t.removeEventListener(e,n,!!r)},Ia="scrollLeft",Ua="scrollTop",mu=function(){return ji&&ji.isPressed||oe.cache++},zl=function(t,e){var n=function r(s){if(s||s===0){hm&&(Zn.history.scrollRestoration="manual");var o=ji&&ji.isPressed;s=r.v=Math.round(s)||(ji&&ji.iOS?1:0),t(s),r.cacheID=oe.cache,o&&pu("ss",s)}else(e||oe.cache!==r.cacheID||pu("ref"))&&(r.cacheID=oe.cache,r.v=t());return r.v+r.offset};return n.offset=0,t&&n},Rn={s:Ia,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:zl(function(i){return arguments.length?Zn.scrollTo(i,tn.sc()):Zn.pageXOffset||Tr[Ia]||br[Ia]||no[Ia]||0})},tn={s:Ua,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Rn,sc:zl(function(i){return arguments.length?Zn.scrollTo(Rn.sc(),i):Zn.pageYOffset||Tr[Ua]||br[Ua]||no[Ua]||0})},Pn=function(t,e){return(e&&e._ctx&&e._ctx.selector||un.utils.toArray)(t)[0]||(typeof t=="string"&&un.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},tg=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Fr=function(t,e){var n=e.s,r=e.sc;Zo(t)&&(t=Tr.scrollingElement||br);var s=oe.indexOf(t),o=r===tn.sc?1:2;!~s&&(s=oe.push(t)-1),oe[s+o]||yn(t,"scroll",mu);var a=oe[s+o],l=a||(oe[s+o]=zl(Rr(t,n),!0)||(Zo(t)?r:zl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=un.getProperty(t,"scrollBehavior")==="smooth"),l},_u=function(t,e,n){var r=t,s=t,o=Ko(),a=o,l=e||50,c=Math.max(500,l*3),u=function(_,p){var m=Ko();p||m-o>l?(s=r,r=_,a=o,o=m):n?r+=_:r=s+(_-s)/(m-a)*(o-a)},d=function(){s=r=n?0:r,a=o=0},f=function(_){var p=a,m=s,g=Ko();return(_||_===0)&&_!==r&&u(_),o===a||g-a>c?0:(r+(n?m:-m))/((n?g:o)-p)*1e3};return{update:u,reset:d,getVelocity:f}},Ro=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Rf=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},fm=function(){io=un.core.globals().ScrollTrigger,io&&io.core&&Q0()},dm=function(t){return un=t||um(),!yl&&un&&typeof document<"u"&&document.body&&(Zn=window,Tr=document,br=Tr.documentElement,no=Tr.body,lm=[Zn,Tr,br,no],un.utils.clamp,cm=un.core.context||function(){},Zr="onpointerenter"in no?"pointer":"mouse",am=Xe.isTouch=Zn.matchMedia&&Zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Si=Xe.eventTypes=("ontouchstart"in br?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in br?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return hm=0},500),yl=1),io||fm(),yl};Rn.op=tn;oe.cache=0;var Xe=(function(){function i(e){this.init(e)}var t=i.prototype;return t.init=function(n){yl||dm(un)||console.warn("Please gsap.registerPlugin(Observer)"),io||fm();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,_=n.wheelSpeed,p=n.event,m=n.onDragStart,g=n.onDragEnd,x=n.onDrag,M=n.onPress,v=n.onRelease,S=n.onRight,b=n.onLeft,y=n.onUp,R=n.onDown,T=n.onChangeX,E=n.onChangeY,D=n.onChange,I=n.onToggleX,B=n.onToggleY,z=n.onHover,V=n.onHoverEnd,G=n.onMove,q=n.ignoreCheck,H=n.isNormalizer,Q=n.onGestureStart,L=n.onGestureEnd,ut=n.onWheel,Ft=n.onEnable,ie=n.onDisable,Xt=n.onClick,Wt=n.scrollSpeed,K=n.capture,J=n.allowClicks,ft=n.lockAxis,wt=n.onLockAxis;this.target=a=Pn(a)||br,this.vars=n,h&&(h=un.utils.toArray(h)),r=r||1e-9,s=s||0,_=_||1,Wt=Wt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Zn.getComputedStyle(no).lineHeight)||22);var Et,zt,ue,P,Yt,Lt,At,N=this,re=0,gt=0,Ht=n.passive||!u&&n.passive!==!1,Zt=Fr(a,Rn),me=Fr(a,tn),C=Zt(),w=me(),k=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Si[0]==="pointerdown",Z=Zo(a),j=a.ownerDocument||Tr,$=[0,0,0],vt=[0,0,0],st=0,Tt=function(){return st=Ko()},ht=function(Ct,Kt){return(N.event=Ct)&&h&&tg(Ct.target,h)||Kt&&k&&Ct.pointerType!=="touch"||q&&q(Ct,Kt)},rt=function(){N._vx.reset(),N._vy.reset(),zt.pause(),d&&d(N)},ct=function(){var Ct=N.deltaX=Rf($),Kt=N.deltaY=Rf(vt),dt=Math.abs(Ct)>=r,Bt=Math.abs(Kt)>=r;D&&(dt||Bt)&&D(N,Ct,Kt,$,vt),dt&&(S&&N.deltaX>0&&S(N),b&&N.deltaX<0&&b(N),T&&T(N),I&&N.deltaX<0!=re<0&&I(N),re=N.deltaX,$[0]=$[1]=$[2]=0),Bt&&(R&&N.deltaY>0&&R(N),y&&N.deltaY<0&&y(N),E&&E(N),B&&N.deltaY<0!=gt<0&&B(N),gt=N.deltaY,vt[0]=vt[1]=vt[2]=0),(P||ue)&&(G&&G(N),ue&&(m&&ue===1&&m(N),x&&x(N),ue=0),P=!1),Lt&&!(Lt=!1)&&wt&&wt(N),Yt&&(ut(N),Yt=!1),Et=0},Ut=function(Ct,Kt,dt){$[dt]+=Ct,vt[dt]+=Kt,N._vx.update(Ct),N._vy.update(Kt),c?Et||(Et=requestAnimationFrame(ct)):ct()},bt=function(Ct,Kt){ft&&!At&&(N.axis=At=Math.abs(Ct)>Math.abs(Kt)?"x":"y",Lt=!0),At!=="y"&&($[2]+=Ct,N._vx.update(Ct,!0)),At!=="x"&&(vt[2]+=Kt,N._vy.update(Kt,!0)),c?Et||(Et=requestAnimationFrame(ct)):ct()},lt=function(Ct){if(!ht(Ct,1)){Ct=Ro(Ct,u);var Kt=Ct.clientX,dt=Ct.clientY,Bt=Kt-N.x,It=dt-N.y,qt=N.isDragging;N.x=Kt,N.y=dt,(qt||(Bt||It)&&(Math.abs(N.startX-Kt)>=s||Math.abs(N.startY-dt)>=s))&&(ue||(ue=qt?2:1),qt||(N.isDragging=!0),bt(Bt,It))}},Vt=N.onPress=function(_t){ht(_t,1)||_t&&_t.button||(N.axis=At=null,zt.pause(),N.isPressed=!0,_t=Ro(_t),re=gt=0,N.startX=N.x=_t.clientX,N.startY=N.y=_t.clientY,N._vx.reset(),N._vy.reset(),yn(H?a:j,Si[1],lt,Ht,!0),N.deltaX=N.deltaY=0,M&&M(N))},U=N.onRelease=function(_t){if(!ht(_t,1)){Sn(H?a:j,Si[1],lt,!0);var Ct=!isNaN(N.y-N.startY),Kt=N.isDragging,dt=Kt&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),Bt=Ro(_t);!dt&&Ct&&(N._vx.reset(),N._vy.reset(),u&&J&&un.delayedCall(.08,function(){if(Ko()-st>300&&!_t.defaultPrevented){if(_t.target.click)_t.target.click();else if(j.createEvent){var It=j.createEvent("MouseEvents");It.initMouseEvent("click",!0,!0,Zn,1,Bt.screenX,Bt.screenY,Bt.clientX,Bt.clientY,!1,!1,!1,!1,0,null),_t.target.dispatchEvent(It)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,d&&Kt&&!H&&zt.restart(!0),ue&&ct(),g&&Kt&&g(N),v&&v(N,dt)}},it=function(Ct){return Ct.touches&&Ct.touches.length>1&&(N.isGesturing=!0)&&Q(Ct,N.isDragging)},ot=function(){return(N.isGesturing=!1)||L(N)},pt=function(Ct){if(!ht(Ct)){var Kt=Zt(),dt=me();Ut((Kt-C)*Wt,(dt-w)*Wt,1),C=Kt,w=dt,d&&zt.restart(!0)}},nt=function(Ct){if(!ht(Ct)){Ct=Ro(Ct,u),ut&&(Yt=!0);var Kt=(Ct.deltaMode===1?l:Ct.deltaMode===2?Zn.innerHeight:1)*_;Ut(Ct.deltaX*Kt,Ct.deltaY*Kt,0),d&&!H&&zt.restart(!0)}},tt=function(Ct){if(!ht(Ct)){var Kt=Ct.clientX,dt=Ct.clientY,Bt=Kt-N.x,It=dt-N.y;N.x=Kt,N.y=dt,P=!0,d&&zt.restart(!0),(Bt||It)&&bt(Bt,It)}},Mt=function(Ct){N.event=Ct,z(N)},Ot=function(Ct){N.event=Ct,V(N)},he=function(Ct){return ht(Ct)||Ro(Ct,u)&&Xt(N)};zt=N._dc=un.delayedCall(f||.25,rt).pause(),N.deltaX=N.deltaY=0,N._vx=_u(0,50,!0),N._vy=_u(0,50,!0),N.scrollX=Zt,N.scrollY=me,N.isDragging=N.isGesturing=N.isPressed=!1,cm(this),N.enable=function(_t){return N.isEnabled||(yn(Z?j:a,"scroll",mu),o.indexOf("scroll")>=0&&yn(Z?j:a,"scroll",pt,Ht,K),o.indexOf("wheel")>=0&&yn(a,"wheel",nt,Ht,K),(o.indexOf("touch")>=0&&am||o.indexOf("pointer")>=0)&&(yn(a,Si[0],Vt,Ht,K),yn(j,Si[2],U),yn(j,Si[3],U),J&&yn(a,"click",Tt,!0,!0),Xt&&yn(a,"click",he),Q&&yn(j,"gesturestart",it),L&&yn(j,"gestureend",ot),z&&yn(a,Zr+"enter",Mt),V&&yn(a,Zr+"leave",Ot),G&&yn(a,Zr+"move",tt)),N.isEnabled=!0,N.isDragging=N.isGesturing=N.isPressed=P=ue=!1,N._vx.reset(),N._vy.reset(),C=Zt(),w=me(),_t&&_t.type&&Vt(_t),Ft&&Ft(N)),N},N.disable=function(){N.isEnabled&&(js.filter(function(_t){return _t!==N&&Zo(_t.target)}).length||Sn(Z?j:a,"scroll",mu),N.isPressed&&(N._vx.reset(),N._vy.reset(),Sn(H?a:j,Si[1],lt,!0)),Sn(Z?j:a,"scroll",pt,K),Sn(a,"wheel",nt,K),Sn(a,Si[0],Vt,K),Sn(j,Si[2],U),Sn(j,Si[3],U),Sn(a,"click",Tt,!0),Sn(a,"click",he),Sn(j,"gesturestart",it),Sn(j,"gestureend",ot),Sn(a,Zr+"enter",Mt),Sn(a,Zr+"leave",Ot),Sn(a,Zr+"move",tt),N.isEnabled=N.isPressed=N.isDragging=!1,ie&&ie(N))},N.kill=N.revert=function(){N.disable();var _t=js.indexOf(N);_t>=0&&js.splice(_t,1),ji===N&&(ji=0)},js.push(N),H&&Zo(a)&&(ji=N),N.enable(p)},J0(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();Xe.version="3.15.0";Xe.create=function(i){return new Xe(i)};Xe.register=dm;Xe.getAll=function(){return js.slice()};Xe.getById=function(i){return js.filter(function(t){return t.vars.id===i})[0]};um()&&un.registerPlugin(Xe);var yt,Xs,se,xe,$n,ge,Hh,Hl,pa,jo,ko,Na,pn,jl,gu,wn,Cf,Pf,Ys,pm,pc,mm,bn,vu,_m,gm,gr,xu,Vh,ro,Gh,Jo,Mu,mc,Fa=1,mn=Date.now,_c=mn(),mi=0,zo=0,Df=function(t,e,n){var r=Yn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=r,r?t.substr(6,t.length-7):t},Lf=function(t,e){return e&&(!Yn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},eg=function i(){return zo&&requestAnimationFrame(i)},If=function(){return jl=1},Uf=function(){return jl=0},Pi=function(t){return t},Ho=function(t){return Math.round(t*1e5)/1e5||0},vm=function(){return typeof window<"u"},xm=function(){return yt||vm()&&(yt=window.gsap)&&yt.registerPlugin&&yt},_s=function(t){return!!~Hh.indexOf(t)},Mm=function(t){return(t==="Height"?Gh:se["inner"+t])||$n["client"+t]||ge["client"+t]},Sm=function(t){return Rr(t,"getBoundingClientRect")||(_s(t)?function(){return Al.width=se.innerWidth,Al.height=Gh,Al}:function(){return Ki(t)})},ng=function(t,e,n){var r=n.d,s=n.d2,o=n.a;return(o=Rr(t,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(e?Mm(s):t["client"+s])||0}},ig=function(t,e){return!e||~Bi.indexOf(t)?Sm(t):function(){return Al}},Ui=function(t,e){var n=e.s,r=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+r)&&(o=Rr(t,n))?o()-Sm(t)()[s]:_s(t)?($n[n]||ge[n])-Mm(r):t[n]-t["offset"+r])},Oa=function(t,e){for(var n=0;n<Ys.length;n+=3)(!e||~e.indexOf(Ys[n+1]))&&t(Ys[n],Ys[n+1],Ys[n+2])},Yn=function(t){return typeof t=="string"},gn=function(t){return typeof t=="function"},Vo=function(t){return typeof t=="number"},jr=function(t){return typeof t=="object"},Co=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},ws=function(t,e,n){if(t.enabled){var r=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);r&&r.totalTime&&(t.callbackAnimation=r)}},As=Math.abs,ym="left",Em="top",Wh="right",Xh="bottom",hs="width",fs="height",Qo="Right",ta="Left",ea="Top",na="Bottom",qe="padding",ui="margin",_o="Width",Yh="Height",je="px",hi=function(t){return se.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},rg=function(t){var e=hi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Nf=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ki=function(t,e){var n=e&&hi(t)[gu]!=="matrix(1, 0, 0, 1, 0, 0)"&&yt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Vl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Tm=function(t){var e=[],n=t.labels,r=t.duration(),s;for(s in n)e.push(n[s]/r);return e},sg=function(t){return function(e){return yt.utils.snap(Tm(t),e)}},qh=function(t){var e=yt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return e(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=e(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:e(s<0?r-t:r+t)}},og=function(t){return function(e,n){return qh(Tm(t))(e,n.direction)}},Ba=function(t,e,n,r){return n.split(",").forEach(function(s){return t(e,s,r)})},on=function(t,e,n,r,s){return t.addEventListener(e,n,{passive:!r,capture:!!s})},sn=function(t,e,n,r){return t.removeEventListener(e,n,!!r)},ka=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Ff={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},za={toggleActions:"play",anticipatePin:0},Gl={top:0,left:0,center:.5,bottom:1,right:1},El=function(t,e){if(Yn(t)){var n=t.indexOf("="),r=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(r*=e/100),t=t.substr(0,n-1)),t=r+(t in Gl?Gl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ha=function(t,e,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,_=xe.createElement("div"),p=_s(n)||Rr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=p?ge:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,M=x?c:u,v="border-color:"+M+";font-size:"+d+";color:"+M+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&p?"fixed;":"absolute;"),(m||l||!p)&&(v+=(r===tn?Wh:Xh)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=x,_.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),_.style.cssText=v,_.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(_,g.children[0]):g.appendChild(_),_._offset=_["offset"+r.op.d2],Tl(_,0,r,x),_},Tl=function(t,e,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];t._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+_o]=1,s["border"+a+_o]=0,s[n.p]=e+"px",yt.set(t,s)},ne=[],Su={},ma,Of=function(){return mn()-mi>34&&(ma||(ma=requestAnimationFrame(er)))},Rs=function(){(!bn||!bn.isPressed||bn.startX>ge.clientWidth)&&(oe.cache++,bn?ma||(ma=requestAnimationFrame(er)):er(),mi||vs("scrollStart"),mi=mn())},gc=function(){gm=se.innerWidth,_m=se.innerHeight},Go=function(t){oe.cache++,(t===!0||!pn&&!mm&&!xe.fullscreenElement&&!xe.webkitFullscreenElement&&(!vu||gm!==se.innerWidth||Math.abs(se.innerHeight-_m)>se.innerHeight*.25))&&Hl.restart(!0)},gs={},ag=[],bm=function i(){return sn($t,"scrollEnd",i)||rs(!0)},vs=function(t){return gs[t]&&gs[t].map(function(e){return e()})||ag},Xn=[],wm=function(t){for(var e=0;e<Xn.length;e+=5)(!t||Xn[e+4]&&Xn[e+4].query===t)&&(Xn[e].style.cssText=Xn[e+1],Xn[e].getBBox&&Xn[e].setAttribute("transform",Xn[e+2]||""),Xn[e+3].uncache=1)},Am=function(){return oe.forEach(function(t){return gn(t)&&++t.cacheID&&(t.rec=t())})},$h=function(t,e){var n;for(wn=0;wn<ne.length;wn++)n=ne[wn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Jo=!0,e&&wm(e),e||vs("revert")},Rm=function(t,e){oe.cache++,(e||!An)&&oe.forEach(function(n){return gn(n)&&n.cacheID++&&(n.rec=0)}),Yn(t)&&(se.history.scrollRestoration=Vh=t)},An,ds=0,Bf,lg=function(){if(Bf!==ds){var t=Bf=ds;requestAnimationFrame(function(){return t===ds&&rs(!0)})}},Cm=function(){ge.appendChild(ro),Gh=!bn&&ro.offsetHeight||se.innerHeight,ge.removeChild(ro)},kf=function(t){return pa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},rs=function(t,e){if($n=xe.documentElement,ge=xe.body,Hh=[se,xe,$n,ge],mi&&!t&&!Jo){on($t,"scrollEnd",bm);return}Cm(),An=$t.isRefreshing=!0,Jo||Am();var n=vs("refreshInit");pm&&$t.sort(),e||$h(),oe.forEach(function(r){gn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ne.slice(0).forEach(function(r){return r.refresh()}),Jo=!1,ne.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Mu=1,kf(!0),ne.forEach(function(r){var s=Ui(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),kf(!1),Mu=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),oe.forEach(function(r){gn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Rm(Vh,1),Hl.pause(),ds++,An=2,er(2),ne.forEach(function(r){return gn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),An=$t.isRefreshing=!1,vs("refresh")},yu=0,bl=1,ia,er=function(t){if(t===2||!An&&!Jo){$t.isUpdating=!0,ia&&ia.update(0);var e=ne.length,n=mn(),r=n-_c>=50,s=e&&ne[0].scroll();if(bl=yu>s?-1:1,An||(yu=s),r&&(mi&&!jl&&n-mi>200&&(mi=0,vs("scrollEnd")),ko=_c,_c=n),bl<0){for(wn=e;wn-- >0;)ne[wn]&&ne[wn].update(0,r);bl=1}else for(wn=0;wn<e;wn++)ne[wn]&&ne[wn].update(0,r);$t.isUpdating=!1}ma=0},Eu=[ym,Em,Xh,Wh,ui+na,ui+Qo,ui+ea,ui+ta,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],wl=Eu.concat([hs,fs,"boxSizing","max"+_o,"max"+Yh,"position",ui,qe,qe+ea,qe+Qo,qe+na,qe+ta]),cg=function(t,e,n){so(n);var r=t._gsap;if(r.spacerIsNative)so(r.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},vc=function(t,e,n,r){if(!t._gsap.swappedIn){for(var s=Eu.length,o=e.style,a=t.style,l;s--;)l=Eu[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Xh]=a[Wh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[hs]=Vl(t,Rn)+je,o[fs]=Vl(t,tn)+je,o[qe]=a[ui]=a[Em]=a[ym]="0",so(r),a[hs]=a["max"+_o]=n[hs],a[fs]=a["max"+Yh]=n[fs],a[qe]=n[qe],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},ug=/([A-Z])/g,so=function(t){if(t){var e=t.t.style,n=t.length,r=0,s,o;for((t.t._gsap||yt.core.getCache(t.t)).uncache=1;r<n;r+=2)o=t[r+1],s=t[r],o?e[s]=o:e[s]&&e.removeProperty(s.replace(ug,"-$1").toLowerCase())}},Va=function(t){for(var e=wl.length,n=t.style,r=[],s=0;s<e;s++)r.push(wl[s],n[wl[s]]);return r.t=t,r},hg=function(t,e,n){for(var r=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],r.push(a,a in e?e[a]:t[o+1]);return r.t=t.t,r},Al={left:0,top:0},zf=function(t,e,n,r,s,o,a,l,c,u,d,f,h,_){gn(t)&&(t=t(l)),Yn(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?El("0"+t.substr(3),n):0));var p=h?h.time():0,m,g,x;if(h&&h.seek(0),isNaN(t)||(t=+t),Vo(t))h&&(t=yt.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,t)),a&&Tl(a,n,r,!0);else{gn(e)&&(e=e(l));var M=(t||"0").split(" "),v,S,b,y;x=Pn(e,l)||ge,v=Ki(x)||{},(!v||!v.left&&!v.top)&&hi(x).display==="none"&&(y=x.style.display,x.style.display="block",v=Ki(x),y?x.style.display=y:x.style.removeProperty("display")),S=El(M[0],v[r.d]),b=El(M[1]||"0",n),t=v[r.p]-c[r.p]-u+S+s-b,a&&Tl(a,b,r,n-b<20||a._isStart&&b>20),n-=n-b}if(_&&(l[_]=t||-.001,t<0&&(t=0)),o){var R=t+n,T=o._isStart;m="scroll"+r.d2,Tl(o,R,r,T&&R>20||!T&&(d?Math.max(ge[m],$n[m]):o.parentNode[m])<=R+1),d&&(c=Ki(a),d&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+je))}return h&&x&&(m=Ki(x),h.seek(f),g=Ki(x),h._caScrollDist=m[r.p]-g[r.p],t=t/h._caScrollDist*f),h&&h.seek(p),h?t:Math.round(t)},fg=/(webkit|moz|length|cssText|inset)/i,Hf=function(t,e,n,r){if(t.parentNode!==e){var s=t.style,o,a;if(e===ge){t._stOrig=s.cssText,a=hi(t);for(o in a)!+o&&!fg.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=t._stOrig;yt.core.getCache(t).uncache=1,e.appendChild(t)}},Pm=function(t,e,n){var r=e,s=r;return function(o){var a=Math.round(t());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},Ga=function(t,e,n){var r={};r[e.p]="+="+n,yt.set(t,r)},Vf=function(t,e){var n=Fr(t,e),r="_scroll"+e.p2,s=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,_={};c=c||n();var p=Pm(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[r]=a,l.inherit=!1,l.modifiers=_,_[r]=function(){return p(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){oe.cache++,o.tween&&er()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=yt.to(t,l),f};return t[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},on(t,"wheel",n.wheelHandler),$t.isTouch&&on(t,"touchmove",n.wheelHandler),s},$t=(function(){function i(e,n){Xs||i.register(yt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xu(this),this.init(e,n)}var t=i.prototype;return t.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!zo){this.update=this.refresh=this.kill=Pi;return}n=Nf(Yn(n)||Vo(n)||n.nodeType?{trigger:n}:n,za);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,_=s.pinSpacing,p=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,x=s.onSnapComplete,M=s.once,v=s.snap,S=s.pinReparent,b=s.pinSpacer,y=s.containerAnimation,R=s.fastScrollEnd,T=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Rn:tn,D=!d&&d!==0,I=Pn(n.scroller||se),B=yt.core.getCache(I),z=_s(I),V=("pinType"in n?n.pinType:Rr(I,"pinType")||z&&"fixed")==="fixed",G=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],q=D&&n.toggleActions.split(" "),H="markers"in n?n.markers:za.markers,Q=z?0:parseFloat(hi(I)["border"+E.p2+_o])||0,L=this,ut=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Ft=ng(I,z,E),ie=ig(I,z),Xt=0,Wt=0,K=0,J=Fr(I,E),ft,wt,Et,zt,ue,P,Yt,Lt,At,N,re,gt,Ht,Zt,me,C,w,k,Z,j,$,vt,st,Tt,ht,rt,ct,Ut,bt,lt,Vt,U,it,ot,pt,nt,tt,Mt,Ot;if(L._startClamp=L._endClamp=!1,L._dir=E,m*=45,L.scroller=I,L.scroll=y?y.time.bind(y):J,zt=J(),L.vars=n,r=r||n.animation,"refreshPriority"in n&&(pm=1,n.refreshPriority===-9999&&(ia=L)),B.tweenScroll=B.tweenScroll||{top:Vf(I,tn),left:Vf(I,Rn)},L.tweenTo=ft=B.tweenScroll[E.p],L.scrubDuration=function(dt){it=Vo(dt)&&dt,it?U?U.duration(dt):U=yt.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:it,paused:!0,onComplete:function(){return g&&g(L)}}):(U&&U.progress(1).kill(),U=0)},r&&(r.vars.lazy=!1,r._initted&&!L.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),L.animation=r.pause(),r.scrollTrigger=L,L.scrubDuration(d),lt=0,l||(l=r.vars.id)),v&&((!jr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in ge.style&&yt.set(z?[ge,$n]:I,{scrollBehavior:"auto"}),oe.forEach(function(dt){return gn(dt)&&dt.target===(z?xe.scrollingElement||$n:I)&&(dt.smooth=!1)}),Et=gn(v.snapTo)?v.snapTo:v.snapTo==="labels"?sg(r):v.snapTo==="labelsDirectional"?og(r):v.directional!==!1?function(dt,Bt){return qh(v.snapTo)(dt,mn()-Wt<500?0:Bt.direction)}:yt.utils.snap(v.snapTo),ot=v.duration||{min:.1,max:2},ot=jr(ot)?jo(ot.min,ot.max):jo(ot,ot),pt=yt.delayedCall(v.delay||it/2||.1,function(){var dt=J(),Bt=mn()-Wt<500,It=ft.tween;if((Bt||Math.abs(L.getVelocity())<10)&&!It&&!jl&&Xt!==dt){var qt=(dt-P)/Zt,He=r&&!D?r.totalProgress():qt,Qt=Bt?0:(He-Vt)/(mn()-ko)*1e3||0,Le=yt.utils.clamp(-qt,1-qt,As(Qt/2)*Qt/.185),Ve=qt+(v.inertia===!1?0:Le),Ce,Te,ve=v,zn=ve.onStart,Pe=ve.onInterrupt,xn=ve.onComplete;if(Ce=Et(Ve,L),Vo(Ce)||(Ce=Ve),Te=Math.max(0,Math.round(P+Ce*Zt)),dt<=Yt&&dt>=P&&Te!==dt){if(It&&!It._initted&&It.data<=As(Te-dt))return;v.inertia===!1&&(Le=Ce-qt),ft(Te,{duration:ot(As(Math.max(As(Ve-He),As(Ce-He))*.185/Qt/.05||0)),ease:v.ease||"power3",data:As(Te-dt),onInterrupt:function(){return pt.restart(!0)&&Pe&&ws(L,Pe)},onComplete:function(){L.update(),Xt=J(),r&&!D&&(U?U.resetTo("totalProgress",Ce,r._tTime/r._tDur):r.progress(Ce)),lt=Vt=r&&!D?r.totalProgress():L.progress,x&&x(L),xn&&ws(L,xn)}},dt,Le*Zt,Te-dt-Le*Zt),zn&&ws(L,zn,ft.tween)}}else L.isActive&&Xt!==dt&&pt.restart(!0)}).pause()),l&&(Su[l]=L),f=L.trigger=Pn(f||h!==!0&&h),Ot=f&&f._gsap&&f._gsap.stRevert,Ot&&(Ot=Ot(L)),h=h===!0?f:Pn(h),Yn(a)&&(a={targets:f,className:a}),h&&(_===!1||_===ui||(_=!_&&h.parentNode&&h.parentNode.style&&hi(h.parentNode).display==="flex"?!1:qe),L.pin=h,wt=yt.core.getCache(h),wt.spacer?me=wt.pinState:(b&&(b=Pn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),wt.spacerIsNative=!!b,b&&(wt.spacerState=Va(b))),wt.spacer=k=b||xe.createElement("div"),k.classList.add("pin-spacer"),l&&k.classList.add("pin-spacer-"+l),wt.pinState=me=Va(h)),n.force3D!==!1&&yt.set(h,{force3D:!0}),L.spacer=k=wt.spacer,bt=hi(h),Tt=bt[_+E.os2],j=yt.getProperty(h),$=yt.quickSetter(h,E.a,je),vc(h,k,bt),w=Va(h)),H){gt=jr(H)?Nf(H,Ff):Ff,N=Ha("scroller-start",l,I,E,gt,0),re=Ha("scroller-end",l,I,E,gt,0,N),Z=N["offset"+E.op.d2];var he=Pn(Rr(I,"content")||I);Lt=this.markerStart=Ha("start",l,he,E,gt,Z,0,y),At=this.markerEnd=Ha("end",l,he,E,gt,Z,0,y),y&&(Mt=yt.quickSetter([Lt,At],E.a,je)),!V&&!(Bi.length&&Rr(I,"fixedMarkers")===!0)&&(rg(z?ge:I),yt.set([N,re],{force3D:!0}),rt=yt.quickSetter(N,E.a,je),Ut=yt.quickSetter(re,E.a,je))}if(y){var _t=y.vars.onUpdate,Ct=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){L.update(0,0,1),_t&&_t.apply(y,Ct||[])})}if(L.previous=function(){return ne[ne.indexOf(L)-1]},L.next=function(){return ne[ne.indexOf(L)+1]},L.revert=function(dt,Bt){if(!Bt)return L.kill(!0);var It=dt!==!1||!L.enabled,qt=pn;It!==L.isReverted&&(It&&(nt=Math.max(J(),L.scroll.rec||0),K=L.progress,tt=r&&r.progress()),Lt&&[Lt,At,N,re].forEach(function(He){return He.style.display=It?"none":"block"}),It&&(pn=L,L.update(It)),h&&(!S||!L.isActive)&&(It?cg(h,k,me):vc(h,k,hi(h),ht)),It||L.update(It),pn=qt,L.isReverted=It)},L.refresh=function(dt,Bt,It,qt){if(!((pn||!L.enabled)&&!Bt)){if(h&&dt&&mi){on(i,"scrollEnd",bm);return}!An&&ut&&ut(L),pn=L,ft.tween&&!It&&(ft.tween.kill(),ft.tween=0),U&&U.pause(),p&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(ae){return ae.vars.immediateRender&&ae.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var He=Ft(),Qt=ie(),Le=y?y.duration():Ui(I,E),Ve=Zt<=.01||!Zt,Ce=0,Te=qt||0,ve=jr(It)?It.end:n.end,zn=n.endTrigger||f,Pe=jr(It)?It.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),xn=L.pinnedContainer=n.pinnedContainer&&Pn(n.pinnedContainer,L),ii=f&&Math.max(0,ne.indexOf(L))||0,Ze=ii,A,F,W,X,O,et,at,St,xt,Nt,Dt,Pt,jt;for(H&&jr(It)&&(Pt=yt.getProperty(N,E.p),jt=yt.getProperty(re,E.p));Ze-- >0;)et=ne[Ze],et.end||et.refresh(0,1)||(pn=L),at=et.pin,at&&(at===f||at===h||at===xn)&&!et.isReverted&&(Nt||(Nt=[]),Nt.unshift(et),et.revert(!0,!0)),et!==ne[Ze]&&(ii--,Ze--);for(gn(Pe)&&(Pe=Pe(L)),Pe=Df(Pe,"start",L),P=zf(Pe,f,He,E,J(),Lt,N,L,Qt,Q,V,Le,y,L._startClamp&&"_startClamp")||(h?-.001:0),gn(ve)&&(ve=ve(L)),Yn(ve)&&!ve.indexOf("+=")&&(~ve.indexOf(" ")?ve=(Yn(Pe)?Pe.split(" ")[0]:"")+ve:(Ce=El(ve.substr(2),He),ve=Yn(Pe)?Pe:(y?yt.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,P):P)+Ce,zn=f)),ve=Df(ve,"end",L),Yt=Math.max(P,zf(ve||(zn?"100% 0":Le),zn,He,E,J()+Ce,At,re,L,Qt,Q,V,Le,y,L._endClamp&&"_endClamp"))||-.001,Ce=0,Ze=ii;Ze--;)et=ne[Ze]||{},at=et.pin,at&&et.start-et._pinPush<=P&&!y&&et.end>0&&(A=et.end-(L._startClamp?Math.max(0,et.start):et.start),(at===f&&et.start-et._pinPush<P||at===xn)&&isNaN(Pe)&&(Ce+=A*(1-et.progress)),at===h&&(Te+=A));if(P+=Ce,Yt+=Ce,L._startClamp&&(L._startClamp+=Ce),L._endClamp&&!An&&(L._endClamp=Yt||-.001,Yt=Math.min(Yt,Ui(I,E))),Zt=Yt-P||(P-=.01)&&.001,Ve&&(K=yt.utils.clamp(0,1,yt.utils.normalize(P,Yt,nt))),L._pinPush=Te,Lt&&Ce&&(A={},A[E.a]="+="+Ce,xn&&(A[E.p]="-="+J()),yt.set([Lt,At],A)),h&&!(Mu&&L.end>=Ui(I,E)))A=hi(h),X=E===tn,W=J(),vt=parseFloat(j(E.a))+Te,!Le&&Yt>1&&(Dt=(z?xe.scrollingElement||$n:I).style,Dt={style:Dt,value:Dt["overflow"+E.a.toUpperCase()]},z&&hi(ge)["overflow"+E.a.toUpperCase()]!=="scroll"&&(Dt.style["overflow"+E.a.toUpperCase()]="scroll")),vc(h,k,A),w=Va(h),F=Ki(h,!0),St=V&&Fr(I,X?Rn:tn)(),_?(ht=[_+E.os2,Zt+Te+je],ht.t=k,Ze=_===qe?Vl(h,E)+Zt+Te:0,Ze&&(ht.push(E.d,Ze+je),k.style.flexBasis!=="auto"&&(k.style.flexBasis=Ze+je)),so(ht),xn&&ne.forEach(function(ae){ae.pin===xn&&ae.vars.pinSpacing!==!1&&(ae._subPinOffset=!0)}),V&&J(nt)):(Ze=Vl(h,E),Ze&&k.style.flexBasis!=="auto"&&(k.style.flexBasis=Ze+je)),V&&(O={top:F.top+(X?W-P:St)+je,left:F.left+(X?St:W-P)+je,boxSizing:"border-box",position:"fixed"},O[hs]=O["max"+_o]=Math.ceil(F.width)+je,O[fs]=O["max"+Yh]=Math.ceil(F.height)+je,O[ui]=O[ui+ea]=O[ui+Qo]=O[ui+na]=O[ui+ta]="0",O[qe]=A[qe],O[qe+ea]=A[qe+ea],O[qe+Qo]=A[qe+Qo],O[qe+na]=A[qe+na],O[qe+ta]=A[qe+ta],C=hg(me,O,S),An&&J(0)),r?(xt=r._initted,pc(1),r.render(r.duration(),!0,!0),st=j(E.a)-vt+Zt+Te,ct=Math.abs(Zt-st)>1,V&&ct&&C.splice(C.length-2,2),r.render(0,!0,!0),xt||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),pc(0)):st=Zt,Dt&&(Dt.value?Dt.style["overflow"+E.a.toUpperCase()]=Dt.value:Dt.style.removeProperty("overflow-"+E.a));else if(f&&J()&&!y)for(F=f.parentNode;F&&F!==ge;)F._pinOffset&&(P-=F._pinOffset,Yt-=F._pinOffset),F=F.parentNode;Nt&&Nt.forEach(function(ae){return ae.revert(!1,!0)}),L.start=P,L.end=Yt,zt=ue=An?nt:J(),!y&&!An&&(zt<nt&&J(nt),L.scroll.rec=0),L.revert(!1,!0),Wt=mn(),pt&&(Xt=-1,pt.restart(!0)),pn=0,r&&D&&(r._initted||tt)&&r.progress()!==tt&&r.progress(tt||0,!0).render(r.time(),!0,!0),(Ve||K!==L.progress||y||p||r&&!r._initted)&&(r&&!D&&(r._initted||K||r.vars.immediateRender!==!1)&&r.totalProgress(y&&P<-.001&&!K?yt.utils.normalize(P,Yt,0):K,!0),L.progress=Ve||(zt-P)/Zt===K?0:K),h&&_&&(k._pinOffset=Math.round(L.progress*st)),U&&U.invalidate(),isNaN(Pt)||(Pt-=yt.getProperty(N,E.p),jt-=yt.getProperty(re,E.p),Ga(N,E,Pt),Ga(Lt,E,Pt-(qt||0)),Ga(re,E,jt),Ga(At,E,jt-(qt||0))),Ve&&!An&&L.update(),u&&!An&&!Ht&&(Ht=!0,u(L),Ht=!1)}},L.getVelocity=function(){return(J()-ue)/(mn()-ko)*1e3||0},L.endAnimation=function(){Co(L.callbackAnimation),r&&(U?U.progress(1):r.paused()?D||Co(r,L.direction<0,1):Co(r,r.reversed()))},L.labelToScroll=function(dt){return r&&r.labels&&(P||L.refresh()||P)+r.labels[dt]/r.duration()*Zt||0},L.getTrailing=function(dt){var Bt=ne.indexOf(L),It=L.direction>0?ne.slice(0,Bt).reverse():ne.slice(Bt+1);return(Yn(dt)?It.filter(function(qt){return qt.vars.preventOverlaps===dt}):It).filter(function(qt){return L.direction>0?qt.end<=P:qt.start>=Yt})},L.update=function(dt,Bt,It){if(!(y&&!It&&!dt)){var qt=An===!0?nt:L.scroll(),He=dt?0:(qt-P)/Zt,Qt=He<0?0:He>1?1:He||0,Le=L.progress,Ve,Ce,Te,ve,zn,Pe,xn,ii;if(Bt&&(ue=zt,zt=y?J():qt,v&&(Vt=lt,lt=r&&!D?r.totalProgress():Qt)),m&&h&&!pn&&!Fa&&mi&&(!Qt&&P<qt+(qt-ue)/(mn()-ko)*m?Qt=1e-4:Qt===1&&Yt>qt+(qt-ue)/(mn()-ko)*m&&(Qt=.9999)),Qt!==Le&&L.enabled){if(Ve=L.isActive=!!Qt&&Qt<1,Ce=!!Le&&Le<1,Pe=Ve!==Ce,zn=Pe||!!Qt!=!!Le,L.direction=Qt>Le?1:-1,L.progress=Qt,zn&&!pn&&(Te=Qt&&!Le?0:Qt===1?1:Le===1?2:3,D&&(ve=!Pe&&q[Te+1]!=="none"&&q[Te+1]||q[Te],ii=r&&(ve==="complete"||ve==="reset"||ve in r))),T&&(Pe||ii)&&(ii||d||!r)&&(gn(T)?T(L):L.getTrailing(T).forEach(function(W){return W.endAnimation()})),D||(U&&!pn&&!Fa?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",Qt,r._tTime/r._tDur):(U.vars.totalProgress=Qt,U.invalidate().restart())):r&&r.totalProgress(Qt,!!(pn&&(Wt||dt)))),h){if(dt&&_&&(k.style[_+E.os2]=Tt),!V)$(Ho(vt+st*Qt));else if(zn){if(xn=!dt&&Qt>Le&&Yt+1>qt&&qt+1>=Ui(I,E),S)if(!dt&&(Ve||xn)){var Ze=Ki(h,!0),A=qt-P;Hf(h,ge,Ze.top+(E===tn?A:0)+je,Ze.left+(E===tn?0:A)+je)}else Hf(h,k);so(Ve||xn?C:w),ct&&Qt<1&&Ve||$(vt+(Qt===1&&!xn?st:0))}}v&&!ft.tween&&!pn&&!Fa&&pt.restart(!0),a&&(Pe||M&&Qt&&(Qt<1||!mc))&&pa(a.targets).forEach(function(W){return W.classList[Ve||M?"add":"remove"](a.className)}),o&&!D&&!dt&&o(L),zn&&!pn?(D&&(ii&&(ve==="complete"?r.pause().totalProgress(1):ve==="reset"?r.restart(!0).pause():ve==="restart"?r.restart(!0):r[ve]()),o&&o(L)),(Pe||!mc)&&(c&&Pe&&ws(L,c),G[Te]&&ws(L,G[Te]),M&&(Qt===1?L.kill(!1,1):G[Te]=0),Pe||(Te=Qt===1?1:3,G[Te]&&ws(L,G[Te]))),R&&!Ve&&Math.abs(L.getVelocity())>(Vo(R)?R:2500)&&(Co(L.callbackAnimation),U?U.progress(1):Co(r,ve==="reverse"?1:!Qt,1))):D&&o&&!pn&&o(L)}if(Ut){var F=y?qt/y.duration()*(y._caScrollDist||0):qt;rt(F+(N._isFlipped?1:0)),Ut(F)}Mt&&Mt(-qt/y.duration()*(y._caScrollDist||0))}},L.enable=function(dt,Bt){L.enabled||(L.enabled=!0,on(I,"resize",Go),z||on(I,"scroll",Rs),ut&&on(i,"refreshInit",ut),dt!==!1&&(L.progress=K=0,zt=ue=Xt=J()),Bt!==!1&&L.refresh())},L.getTween=function(dt){return dt&&ft?ft.tween:U},L.setPositions=function(dt,Bt,It,qt){if(y){var He=y.scrollTrigger,Qt=y.duration(),Le=He.end-He.start;dt=He.start+Le*dt/Qt,Bt=He.start+Le*Bt/Qt}L.refresh(!1,!1,{start:Lf(dt,It&&!!L._startClamp),end:Lf(Bt,It&&!!L._endClamp)},qt),L.update()},L.adjustPinSpacing=function(dt){if(ht&&dt){var Bt=ht.indexOf(E.d)+1;ht[Bt]=parseFloat(ht[Bt])+dt+je,ht[1]=parseFloat(ht[1])+dt+je,so(ht)}},L.disable=function(dt,Bt){if(dt!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Bt||U&&U.pause(),nt=0,wt&&(wt.uncache=1),ut&&sn(i,"refreshInit",ut),pt&&(pt.pause(),ft.tween&&ft.tween.kill()&&(ft.tween=0)),!z)){for(var It=ne.length;It--;)if(ne[It].scroller===I&&ne[It]!==L)return;sn(I,"resize",Go),z||sn(I,"scroll",Rs)}},L.kill=function(dt,Bt){L.disable(dt,Bt),U&&!Bt&&U.kill(),l&&delete Su[l];var It=ne.indexOf(L);It>=0&&ne.splice(It,1),It===wn&&bl>0&&wn--,It=0,ne.forEach(function(qt){return qt.scroller===L.scroller&&(It=1)}),It||An||(L.scroll.rec=0),r&&(r.scrollTrigger=null,dt&&r.revert({kill:!1}),Bt||r.kill()),Lt&&[Lt,At,N,re].forEach(function(qt){return qt.parentNode&&qt.parentNode.removeChild(qt)}),ia===L&&(ia=0),h&&(wt&&(wt.uncache=1),It=0,ne.forEach(function(qt){return qt.pin===h&&It++}),It||(wt.spacer=0)),n.onKill&&n.onKill(L)},ne.push(L),L.enable(!1,!1),Ot&&Ot(L),r&&r.add&&!Zt){var Kt=L.update;L.update=function(){L.update=Kt,oe.cache++,P||Yt||L.refresh()},yt.delayedCall(.01,L.update),Zt=.01,P=Yt=0}else L.refresh();h&&lg()},i.register=function(n){return Xs||(yt=n||xm(),vm()&&window.document&&i.enable(),Xs=zo),Xs},i.defaults=function(n){if(n)for(var r in n)za[r]=n[r];return za},i.disable=function(n,r){zo=0,ne.forEach(function(o){return o[r?"kill":"disable"](n)}),sn(se,"wheel",Rs),sn(xe,"scroll",Rs),clearInterval(Na),sn(xe,"touchcancel",Pi),sn(ge,"touchstart",Pi),Ba(sn,xe,"pointerdown,touchstart,mousedown",If),Ba(sn,xe,"pointerup,touchend,mouseup",Uf),Hl.kill(),Oa(sn);for(var s=0;s<oe.length;s+=3)ka(sn,oe[s],oe[s+1]),ka(sn,oe[s],oe[s+2])},i.enable=function(){if(se=window,xe=document,$n=xe.documentElement,ge=xe.body,yt){if(pa=yt.utils.toArray,jo=yt.utils.clamp,xu=yt.core.context||Pi,pc=yt.core.suppressOverwrites||Pi,Vh=se.history.scrollRestoration||"auto",yu=se.pageYOffset||0,yt.core.globals("ScrollTrigger",i),ge){zo=1,ro=document.createElement("div"),ro.style.height="100vh",ro.style.position="absolute",Cm(),eg(),Xe.register(yt),i.isTouch=Xe.isTouch,gr=Xe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),vu=Xe.isTouch===1,on(se,"wheel",Rs),Hh=[se,xe,$n,ge],yt.matchMedia?(i.matchMedia=function(u){var d=yt.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},yt.addEventListener("matchMediaInit",function(){Am(),$h()}),yt.addEventListener("matchMediaRevert",function(){return wm()}),yt.addEventListener("matchMedia",function(){rs(0,1),vs("matchMedia")}),yt.matchMedia().add("(orientation: portrait)",function(){return gc(),gc})):console.warn("Requires GSAP 3.11.0 or later"),gc(),on(xe,"scroll",Rs);var n=ge.hasAttribute("style"),r=ge.style,s=r.borderTopStyle,o=yt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=Ki(ge),tn.m=Math.round(a.top+tn.sc())||0,Rn.m=Math.round(a.left+Rn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(ge.setAttribute("style",""),ge.removeAttribute("style")),Na=setInterval(Of,250),yt.delayedCall(.5,function(){return Fa=0}),on(xe,"touchcancel",Pi),on(ge,"touchstart",Pi),Ba(on,xe,"pointerdown,touchstart,mousedown",If),Ba(on,xe,"pointerup,touchend,mouseup",Uf),gu=yt.utils.checkPrefix("transform"),wl.push(gu),Xs=mn(),Hl=yt.delayedCall(.2,rs).pause(),Ys=[xe,"visibilitychange",function(){var u=se.innerWidth,d=se.innerHeight;xe.hidden?(Cf=u,Pf=d):(Cf!==u||Pf!==d)&&Go()},xe,"DOMContentLoaded",rs,se,"load",rs,se,"resize",Go],Oa(on),ne.forEach(function(u){return u.enable(0,1)}),l=0;l<oe.length;l+=3)ka(sn,oe[l],oe[l+1]),ka(sn,oe[l],oe[l+2])}else if(xe){var c=function u(){i.enable(),xe.removeEventListener("DOMContentLoaded",u)};xe.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(mc=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Na)||(Na=r)&&setInterval(Of,r),"ignoreMobileResize"in n&&(vu=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Oa(sn)||Oa(on,n.autoRefreshEvents||"none"),mm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=Pn(n),o=oe.indexOf(s),a=_s(s);~o&&oe.splice(o,a?6:2),r&&(a?Bi.unshift(se,r,ge,r,$n,r):Bi.unshift(s,r))},i.clearMatchMedia=function(n){ne.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(Yn(n)?Pn(n):n).getBoundingClientRect(),a=o[s?hs:fs]*r||0;return s?o.right-a>0&&o.left+a<se.innerWidth:o.bottom-a>0&&o.top+a<se.innerHeight},i.positionInViewport=function(n,r,s){Yn(n)&&(n=Pn(n));var o=n.getBoundingClientRect(),a=o[s?hs:fs],l=r==null?a/2:r in Gl?Gl[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/se.innerWidth:(o.top+l)/se.innerHeight},i.killAll=function(n){if(ne.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=gs.killAll||[];gs={},r.forEach(function(s){return s()})}},i})();$t.version="3.15.0";$t.saveStyles=function(i){return i?pa(i).forEach(function(t){if(t&&t.style){var e=Xn.indexOf(t);e>=0&&Xn.splice(e,5),Xn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),yt.core.getCache(t),xu())}}):Xn};$t.revert=function(i,t){return $h(!i,t)};$t.create=function(i,t){return new $t(i,t)};$t.refresh=function(i){return i?Go(!0):(Xs||$t.register())&&rs(!0)};$t.update=function(i){return++oe.cache&&er(i===!0?2:0)};$t.clearScrollMemory=Rm;$t.maxScroll=function(i,t){return Ui(i,t?Rn:tn)};$t.getScrollFunc=function(i,t){return Fr(Pn(i),t?Rn:tn)};$t.getById=function(i){return Su[i]};$t.getAll=function(){return ne.filter(function(i){return i.vars.id!=="ScrollSmoother"})};$t.isScrolling=function(){return!!mi};$t.snapDirectional=qh;$t.addEventListener=function(i,t){var e=gs[i]||(gs[i]=[]);~e.indexOf(t)||e.push(t)};$t.removeEventListener=function(i,t){var e=gs[i],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};$t.batch=function(i,t){var e=[],n={},r=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],f=[],h=yt.delayedCall(r,function(){u(d,f),d=[],f=[]}).pause();return function(_){d.length||h.restart(!0),d.push(_.trigger),f.push(_),s<=d.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&gn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return gn(s)&&(s=s(),on($t,"refresh",function(){return s=t.batchMax()})),pa(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push($t.create(c))}),e};var Gf=function(t,e,n,r){return e>r?t(r):e<0&&t(0),n>r?(r-e)/(n-e):n<0?e/(e-n):1},xc=function i(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Xe.isTouch?" pinch-zoom":""):"none",t===$n&&i(ge,e)},Wa={auto:1,scroll:1},dg=function(t){var e=t.event,n=t.target,r=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||yt.core.getCache(s),a=mn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==ge&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Wa[(l=hi(s)).overflowY]||Wa[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!_s(s)&&(Wa[(l=hi(s)).overflowY]||Wa[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Dm=function(t,e,n,r){return Xe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:r=r&&dg,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&on(xe,Xe.eventTypes[0],Xf,!1,!0)},onDisable:function(){return sn(xe,Xe.eventTypes[0],Xf,!0)}})},pg=/(input|label|select|textarea)/i,Wf,Xf=function(t){var e=pg.test(t.target.tagName);(e||Wf)&&(t._gsapAllow=!0,Wf=e)},mg=function(t){jr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,r=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Pn(t.target)||$n,u=yt.core.globals().ScrollSmoother,d=u&&u.get(),f=gr&&(t.content&&Pn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),h=Fr(c,tn),_=Fr(c,Rn),p=1,m=(Xe.isTouch&&se.visualViewport?se.visualViewport.scale*se.visualViewport.width:se.outerWidth)/se.innerWidth,g=0,x=gn(r)?function(){return r(a)}:function(){return r||2.8},M,v,S=Dm(c,t.type,!0,s),b=function(){return v=!1},y=Pi,R=Pi,T=function(){l=Ui(c,tn),R=jo(gr?1:0,l),n&&(y=jo(0,Ui(c,Rn))),M=ds},E=function(){f._gsap.y=Ho(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},D=function(){if(v){requestAnimationFrame(b);var H=Ho(a.deltaY/2),Q=R(h.v-H);if(f&&Q!==h.v+h.offset){h.offset=Q-h.v;var L=Ho((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",h.cacheID=oe.cache,er()}return!0}h.offset&&E(),v=!0},I,B,z,V,G=function(){T(),I.isActive()&&I.vars.scrollY>l&&(h()>l?I.progress(1)&&h(l):I.resetTo("scrollY",l))};return f&&yt.set(f,{y:"+=0"}),t.ignoreCheck=function(q){return gr&&q.type==="touchmove"&&D()||p>1.05&&q.type!=="touchstart"||a.isGesturing||q.touches&&q.touches.length>1},t.onPress=function(){v=!1;var q=p;p=Ho((se.visualViewport&&se.visualViewport.scale||1)/m),I.pause(),q!==p&&xc(c,p>1.01?!0:n?!1:"x"),B=_(),z=h(),T(),M=ds},t.onRelease=t.onGestureStart=function(q,H){if(h.offset&&E(),!H)V.restart(!0);else{oe.cache++;var Q=x(),L,ut;n&&(L=_(),ut=L+Q*.05*-q.velocityX/.227,Q*=Gf(_,L,ut,Ui(c,Rn)),I.vars.scrollX=y(ut)),L=h(),ut=L+Q*.05*-q.velocityY/.227,Q*=Gf(h,L,ut,Ui(c,tn)),I.vars.scrollY=R(ut),I.invalidate().duration(Q).play(.01),(gr&&I.vars.scrollY>=l||L>=l-1)&&yt.to({},{onUpdate:G,duration:Q})}o&&o(q)},t.onWheel=function(){I._ts&&I.pause(),mn()-g>1e3&&(M=0,g=mn())},t.onChange=function(q,H,Q,L,ut){if(ds!==M&&T(),H&&n&&_(y(L[2]===H?B+(q.startX-q.x):_()+H-L[1])),Q){h.offset&&E();var Ft=ut[2]===Q,ie=Ft?z+q.startY-q.y:h()+Q-ut[1],Xt=R(ie);Ft&&ie!==Xt&&(z+=Xt-ie),h(Xt)}(Q||H)&&er()},t.onEnable=function(){xc(c,n?!1:"x"),$t.addEventListener("refresh",G),on(se,"resize",G),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=_.smooth=!1),S.enable()},t.onDisable=function(){xc(c,!0),sn(se,"resize",G),$t.removeEventListener("refresh",G),S.kill()},t.lockAxis=t.lockAxis!==!1,a=new Xe(t),a.iOS=gr,gr&&!h()&&h(1),gr&&yt.ticker.add(Pi),V=a._dc,I=yt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Pm(h,h(),function(){return I.pause()})},onUpdate:er,onComplete:V.vars.onComplete}),a};$t.sort=function(i){if(gn(i))return ne.sort(i);var t=se.pageYOffset||0;return $t.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+se.innerHeight}),ne.sort(i||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};$t.observe=function(i){return new Xe(i)};$t.normalizeScroll=function(i){if(typeof i>"u")return bn;if(i===!0&&bn)return bn.enable();if(i===!1){bn&&bn.kill(),bn=i;return}var t=i instanceof Xe?i:mg(i);return bn&&bn.target===t.target&&bn.kill(),_s(t.target)&&(bn=t),t};$t.core={_getVelocityProp:_u,_inputObserver:Dm,_scrollers:oe,_proxies:Bi,bridge:{ss:function(){mi||vs("scrollStart"),mi=mn()},ref:function(){return pn}}};xm()&&yt.registerPlugin($t);var Yf="1.3.26";function Lm(i,t,e){return Math.max(i,Math.min(t,e))}function _g(i,t,e){return(1-e)*i+e*t}function gg(i,t,e,n){return _g(i,t,1-Math.exp(-e*n))}function vg(i,t){return(i%t+t)%t}var xg=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;const e=Lm(0,this.currentTime/this.duration,1);t=e>=1;const n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=gg(this.value,this.to,this.lerp*60,i),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:r,onStart:s,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function Mg(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var Sg=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=Mg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Im=class{events={};emit(i,...t){const e=this.events[i]||[];for(let n=0,r=e.length;n<r;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}};const yg=100/6,ur={passive:!1};function qf(i,t){return i===1?yg:i===2?t:1}var Eg=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Im;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ur),this.element.addEventListener("touchstart",this.onTouchStart,ur),this.element.addEventListener("touchmove",this.onTouchMove,ur),this.element.addEventListener("touchend",this.onTouchEnd,ur)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ur),this.element.removeEventListener("touchstart",this.onTouchStart,ur),this.element.removeEventListener("touchmove",this.onTouchMove,ur),this.element.removeEventListener("touchend",this.onTouchEnd,ur)}onTouchStart=i=>{const{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{const{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,r=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i;const r=qf(n,this.window.width),s=qf(n,this.window.height);t*=r,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};const $f=i=>Math.min(1,1.001-2**(-10*i));var Tg=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new xg;emitter=new Im;dimensions;virtualScroll;constructor({wrapper:i=window,content:t=document.documentElement,eventsTarget:e=i,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:s=.075,touchInertiaExponent:o=1.7,duration:a,easing:l,lerp:c=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:h=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:m,virtualScroll:g,overscroll:x=!0,autoRaf:M=!1,anchors:v=!1,autoToggle:S=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:y=!1,naiveDimensions:R=y,stopInertiaOnNavigate:T=!1,respectReducedMotion:E=!0}={}){window.lenisVersion=Yf,window.lenis||(window.lenis={}),window.lenis.version=Yf,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!i||i===document.documentElement)&&(i=window),typeof a=="number"&&typeof l!="function"?l=$f:typeof l=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:i,content:t,eventsTarget:e,smoothWheel:n,syncTouch:r,syncTouchLerp:s,touchInertiaExponent:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:h,wheelMultiplier:_,autoResize:p,prevent:m,virtualScroll:g,overscroll:x,autoRaf:M,anchors:v,autoToggle:S,allowNestedScroll:b,naiveDimensions:R,stopInertiaOnNavigate:T,respectReducedMotion:E},this.dimensions=new Sg(i,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Eg(e,{touchMultiplier:h,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(i,t){return this.emitter.on(i,t)}off(i,t){return this.emitter.off(i,t)}onScrollEnd=i=>{i instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&i.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const i=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[i]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=i=>{i.propertyName?.includes("overflow")&&i.target===this.rootElement&&this.checkOverflow()};setScroll(i){this.isHorizontal?this.options.wrapper.scrollTo({left:i,behavior:"instant"}):this.options.wrapper.scrollTo({top:i,behavior:"instant"})}onClick=i=>{const t=i.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),e=new URL(window.location.href);if(this.options.anchors){const n=t.find(r=>e.host===r.host&&e.pathname===r.pathname&&r.hash);if(n){const r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,s=decodeURIComponent(n.hash);this.scrollTo(s,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>e.host===n.host&&e.pathname!==n.pathname)){this.reset();return}};onPointerDown=i=>{i.button===1&&this.reset()};isTouchOnSelectionHandle(i){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const e=i.targetTouches[0]??i.changedTouches[0];if(!e)return!1;const n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;const r=n[0],s=n[n.length-1],o=40,a=Math.hypot(e.clientX-r.left,e.clientY-r.top)<=o,l=Math.hypot(e.clientX-s.right,e.clientY-s.bottom)<=o;return a||l}onVirtualScroll=i=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(i)===!1)return;const{deltaX:t,deltaY:e,event:n}=i;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const r=n.type.includes("touch"),s=n.type.includes("wheel");if(r&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=t===0&&e===0;if(this.options.syncTouch&&r&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const a=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||a)return;let l=n.composedPath();l=l.slice(0,l.indexOf(this.rootElement));const c=this.options.prevent,u=Math.abs(t)>=Math.abs(e)?"horizontal":"vertical";if(l.find(_=>_ instanceof HTMLElement&&(typeof c=="function"&&c?.(_)||_.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&_.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&_.hasAttribute?.("data-lenis-prevent-horizontal")||r&&_.hasAttribute?.("data-lenis-prevent-touch")||s&&_.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(_,{deltaX:t,deltaY:e}))))return;if(this.isStopped||this.isLocked){n.cancelable&&n.preventDefault();return}if(!(this.options.syncTouch&&r||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();const f=r&&this.options.syncTouch,h=r&&n.type==="touchend";h&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:h?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const i=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-i,this.direction=Math.sign(this.animatedScroll-i),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=i=>{const t=i-(this.time||i);this.time=i,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(i,{offset:t=0,immediate:e=!1,lock:n=!1,programmatic:r=!0,lerp:s=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:a=r?this.options.easing:void 0,onStart:l,onComplete:c,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?e=!0:(s=1,o=void 0,a=void 0)),(this.isStopped||this.isLocked)&&!u)return;let f=i,h=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let _=null;if(typeof f=="string"?(_=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),_||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof HTMLElement&&f?.nodeType&&(_=f),_){if(this.options.wrapper!==window){const v=this.rootElement.getBoundingClientRect();h-=this.isHorizontal?v.left:v.top}const p=_.getBoundingClientRect(),m=getComputedStyle(_),g=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),x=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(x.scrollPaddingLeft):Number.parseFloat(x.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(g)?0:g)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=h,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;const _=f-this.animatedScroll;_>this.limit/2?f-=this.limit:_<-this.limit/2&&(f+=this.limit)}}else f=Lm(0,f,this.limit);if(f===this.targetScroll){l?.(this),c?.(this);return}if(this.userData=d??{},e){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof o=="number"&&typeof a!="function"?a=$f:typeof a=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:a,lerp:s,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),p||this.emit(),p&&(this.reset(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(i,{deltaX:t,deltaY:e}){const n=Date.now();i._lenis||(i._lenis={});const r=i._lenis;let s,o,a,l,c,u,d,f,h,_;if(n-(r.time??0)>2e3){r.time=Date.now();const b=window.getComputedStyle(i);if(r.computedStyle=b,s=["auto","overlay","scroll"].includes(b.overflowX),o=["auto","overlay","scroll"].includes(b.overflowY),c=["auto"].includes(b.overscrollBehaviorX),u=["auto"].includes(b.overscrollBehaviorY),r.hasOverflowX=s,r.hasOverflowY=o,!(s||o))return!1;d=i.scrollWidth,f=i.scrollHeight,h=i.clientWidth,_=i.clientHeight,a=d>h,l=f>_,r.isScrollableX=a,r.isScrollableY=l,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=h,r.clientHeight=_,r.hasOverscrollBehaviorX=c,r.hasOverscrollBehaviorY=u}else a=r.isScrollableX,l=r.isScrollableY,s=r.hasOverflowX,o=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,h=r.clientWidth,_=r.clientHeight,c=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(s&&a||o&&l))return!1;const p=Math.abs(t)>=Math.abs(e)?"horizontal":"vertical";let m,g,x,M,v,S;if(p==="horizontal")m=Math.round(i.scrollLeft),g=d-h,x=t,M=s,v=a,S=c;else if(p==="vertical")m=Math.round(i.scrollTop),g=f-_,x=e,M=o,v=l,S=u;else return!1;return!S&&(m>=g||m<=0)?!0:(x>0?m<g:m>0)&&M&&v}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const i=this.options.wrapper;return this.isHorizontal?i.scrollX??i.scrollLeft:i.scrollY??i.scrollTop}get scroll(){return this.options.infinite?vg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(i){this._isScrolling!==i&&(this._isScrolling=i,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(i){this._isStopped!==i&&(this._isStopped=i,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(i){this._isLocked!==i&&(this._isLocked=i,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let i="lenis";return this.options.autoToggle&&(i+=" lenis-autoToggle"),this.isStopped&&(i+=" lenis-stopped"),this.isLocked&&(i+=" lenis-locked"),this.isScrolling&&(i+=" lenis-scrolling"),this.isScrolling==="smooth"&&(i+=" lenis-smooth"),i}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(i=>{this.rootElement.classList.add(i)})}cleanUpClassName(){for(const i of Array.from(this.rootElement.classList))(i==="lenis"||i.startsWith("lenis-"))&&this.rootElement.classList.remove(i)}};function bg(i){let t=null,e=null,n=null,r=new Uint8Array(0),s=0,o=0,a=0,l=!1,c=.5;const u={v:0};function d(){if(t)return t;t=new AudioContext;const h=t.createMediaElementSource(i);return n=t.createAnalyser(),n.fftSize=512,n.smoothingTimeConstant=.55,e=t.createGain(),e.gain.value=0,h.connect(n).connect(e).connect(t.destination),r=new Uint8Array(n.frequencyBinCount),t}const f=(h,_,p)=>ee.to(u,{v:h,duration:_,ease:"sine.inOut",overwrite:!0,onUpdate:()=>{e&&(e.gain.value=u.v)},onComplete:p});return{async start(){if(l)return!0;const h=d();try{await h.resume()}catch{return!1}if(h.state!=="running")return!1;try{await i.play()}catch{return!1}return l=!0,f(c,2.5),!0},stop(){l&&(l=!1,f(0,.8,()=>i.pause()))},setMood(h){c=h,l&&f(h,1.6)},frame(){if(!l||!n){s*=.9,o*=.85;return}n.getByteFrequencyData(r);let h=0;const _=2,p=Math.min(96,r.length);for(let g=_;g<p;g++)h+=r[g];const m=Math.min(1,h/((p-_)*150));o=Math.max(o*.86,Math.max(0,m-a)*5),a=m,s+=(m-s)*.25},get level(){return s},get onset(){return Math.min(1,o)},get playing(){return l}}}const Kh="180",wg=0,Kf=1,Ag=2,Um=1,Rg=2,Yi=3,Or=0,Fn=1,Zi=2,Cr=0,oo=1,Tu=2,Zf=3,jf=4,Cg=5,ts=100,Pg=101,Dg=102,Lg=103,Ig=104,Ug=200,Ng=201,Fg=202,Og=203,bu=204,wu=205,Bg=206,kg=207,zg=208,Hg=209,Vg=210,Gg=211,Wg=212,Xg=213,Yg=214,Au=0,Ru=1,Cu=2,go=3,Pu=4,Du=5,Lu=6,Iu=7,Nm=0,qg=1,$g=2,Pr=0,Kg=1,Zg=2,jg=3,Jg=4,Qg=5,tv=6,ev=7,Fm=300,vo=301,xo=302,Uu=303,Nu=304,Jl=306,Fu=1e3,ss=1001,Ou=1002,wi=1003,nv=1004,Xa=1005,Ni=1006,Mc=1007,os=1008,or=1009,Om=1010,Bm=1011,_a=1012,Zh=1013,xs=1014,Ji=1015,Aa=1016,jh=1017,Jh=1018,ga=1020,km=35902,zm=35899,Hm=1021,Vm=1022,Ti=1023,va=1026,xa=1027,Gm=1028,Qh=1029,Wm=1030,tf=1031,ef=1033,Rl=33776,Cl=33777,Pl=33778,Dl=33779,Bu=35840,ku=35841,zu=35842,Hu=35843,Vu=36196,Gu=37492,Wu=37496,Xu=37808,Yu=37809,qu=37810,$u=37811,Ku=37812,Zu=37813,ju=37814,Ju=37815,Qu=37816,th=37817,eh=37818,nh=37819,ih=37820,rh=37821,sh=36492,oh=36494,ah=36495,lh=36283,ch=36284,uh=36285,hh=36286,iv=3200,rv=3201,sv=0,ov=1,xr="",li="srgb",Mo="srgb-linear",Wl="linear",ye="srgb",Cs=7680,Jf=519,av=512,lv=513,cv=514,Xm=515,uv=516,hv=517,fv=518,dv=519,Qf=35044,td="300 es",Fi=2e3,Xl=2001;class yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ed=1234567;const ra=Math.PI/180,Ma=180/Math.PI;function Eo(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function nf(i,t){return(i%t+t)%t}function pv(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function mv(i,t,e){return i!==t?(e-i)/(t-i):0}function sa(i,t,e){return(1-e)*i+e*t}function _v(i,t,e,n){return sa(i,t,1-Math.exp(-e*n))}function gv(i,t=1){return t-Math.abs(nf(i,t*2)-t)}function vv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sv(i,t){return i+Math.random()*(t-i)}function yv(i){return i*(.5-Math.random())}function Ev(i){i!==void 0&&(ed=i);let t=ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tv(i){return i*ra}function bv(i){return i*Ma}function wv(i){return(i&i-1)===0&&i!==0}function Av(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cv(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),f=o((t-n)/2),h=s((n-t)/2),_=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pv={DEG2RAD:ra,RAD2DEG:Ma,generateUUID:Eo,clamp:le,euclideanModulo:nf,mapLinear:pv,inverseLerp:mv,lerp:sa,damp:_v,pingpong:gv,smoothstep:vv,smootherstep:xv,randInt:Mv,randFloat:Sv,randFloatSpread:yv,seededRandom:Ev,degToRad:Tv,radToDeg:bv,isPowerOfTwo:wv,ceilPowerOfTwo:Av,floorPowerOfTwo:Rv,setQuaternionFromProperEuler:Cv,normalize:En,denormalize:qs};class _e{constructor(t=0,e=0){_e.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ra{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const f=s[o+0],h=s[o+1],_=s[o+2],p=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=_,t[e+3]=p;return}if(d!==p||l!==f||c!==h||u!==_){let m=1-a;const g=l*f+c*h+u*_+d*p,x=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const S=Math.sqrt(M),b=Math.atan2(S,g*x);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const v=a*x;if(l=l*m+f*v,c=c*m+h*v,u=u*m+_*v,d=d*m+p*v,m===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],h=s[o+2],_=s[o+3];return t[e]=a*_+u*d+l*h-c*f,t[e+1]=l*_+u*f+c*d-a*h,t[e+2]=c*_+u*h+a*f-l*d,t[e+3]=u*_-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=l(n/2),h=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"YXZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"ZXY":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"ZYX":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"YZX":this._x=f*u*d+c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d-f*h*_;break;case"XZY":this._x=f*u*d-c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d+f*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,n=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sc=new Y,nd=new Ra;class Jt{constructor(t,e,n,r,s,o,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],_=n[8],p=r[0],m=r[3],g=r[6],x=r[1],M=r[4],v=r[7],S=r[2],b=r[5],y=r[8];return s[0]=o*p+a*x+l*S,s[3]=o*m+a*M+l*b,s[6]=o*g+a*v+l*y,s[1]=c*p+u*x+d*S,s[4]=c*m+u*M+d*b,s[7]=c*g+u*v+d*y,s[2]=f*p+h*x+_*S,s[5]=f*m+h*M+_*b,s[8]=f*g+h*v+_*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,_=e*d+n*f+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/_;return t[0]=d*p,t[1]=(r*c-u*n)*p,t[2]=(a*n-r*o)*p,t[3]=f*p,t[4]=(u*e-r*l)*p,t[5]=(r*s-a*e)*p,t[6]=h*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*s)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new Jt;function Ym(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dv(){const i=Yl("canvas");return i.style.display="block",i}const id={};function Sa(i){i in id||(id[i]=!0,console.warn(i))}function Lv(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const rd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){const i={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?Wl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mo]:{primaries:t,whitePoint:n,transfer:Wl,toXYZ:rd,fromXYZ:sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:rd,fromXYZ:sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),i}const de=Iv();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class Uv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Yl("canvas")),Ps.width=t.width,Ps.height=t.height;const r=Ps.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nr(e[n]/255)*255):e[n]=nr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nv=0;class rf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ec(r[o].image)):s.push(Ec(r[o]))}else s=Ec(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fv=0;const Tc=new Y;class On extends yo{constructor(t=On.DEFAULT_IMAGE,e=On.DEFAULT_MAPPING,n=ss,r=ss,s=Ni,o=os,a=Ti,l=or,c=On.DEFAULT_ANISOTROPY,u=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Eo(),this.name="",this.source=new rf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fu:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fu:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Fm;On.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,e=0,n=0,r=1){We.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],_=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-p)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+p)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(h+1)/2,S=(g+1)/2,b=(u+f)/4,y=(d+p)/4,R=(_+m)/4;return M>v&&M>S?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=y/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=y/s,r=R/s),this.set(n,r,s,e),this}let x=Math.sqrt((m-_)*(m-_)+(d-p)*(d-p)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(d-p)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ov extends yo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new On(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new rf(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends Ov{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qm extends On{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bv extends On{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ca{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),qa.subVectors(this.max,Po),Ds.subVectors(t.a,Po),Ls.subVectors(t.b,Po),Is.subVectors(t.c,Po),hr.subVectors(Ls,Ds),fr.subVectors(Is,Ls),Gr.subVectors(Ds,Is);let e=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-Gr.z,Gr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,Gr.z,0,-Gr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-Gr.y,Gr.x,0];return!bc(e,Ds,Ls,Is,qa)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,Ds,Ls,Is,qa))?!1:($a.crossVectors(hr,fr),e=[$a.x,$a.y,$a.z],bc(e,Ds,Ls,Is,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],gi=new Y,Ya=new Ca,Ds=new Y,Ls=new Y,Is=new Y,hr=new Y,fr=new Y,Gr=new Y,Po=new Y,qa=new Y,$a=new Y,Wr=new Y;function bc(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Wr.fromArray(i,s);const a=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),l=t.dot(Wr),c=e.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const kv=new Ca,Do=new Y,wc=new Y;class Ql{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):kv.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);const e=Do.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Do,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(wc)),this.expandByPoint(Do.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hi=new Y,Ac=new Y,Ka=new Y,dr=new Y,Rc=new Y,Za=new Y,Cc=new Y;class $m{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ac.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(Ac);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=dr.dot(this.direction),l=-dr.dot(Ka),c=dr.lengthSq(),u=Math.abs(1-o*o);let d,f,h,_;if(u>0)if(d=o*l-a,f=o*a-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const p=1/u;d*=p,f*=p,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ac).addScaledVector(Ka,f),h}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,r,s){Rc.subVectors(e,t),Za.subVectors(n,t),Cc.crossVectors(Rc,Za);let o=this.direction.dot(Cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,t);const l=a*this.direction.dot(Za.crossVectors(dr,Za));if(l<0)return null;const c=a*this.direction.dot(Rc.cross(dr));if(c<0||l+c>o)return null;const u=-a*dr.dot(Cc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(t,e,n,r,s,o,a,l,c,u,d,f,h,_,p,m){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,d,f,h,_,p,m)}set(t,e,n,r,s,o,a,l,c,u,d,f,h,_,p,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=_,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Us.setFromMatrixColumn(t,0).length(),s=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=o*u,h=o*d,_=a*u,p=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+_*c,e[5]=f-p*c,e[9]=-a*l,e[2]=p-f*c,e[6]=_+h*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,h=l*d,_=c*u,p=c*d;e[0]=f+p*a,e[4]=_*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-_,e[6]=p+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,h=l*d,_=c*u,p=c*d;e[0]=f-p*a,e[4]=-o*d,e[8]=_+h*a,e[1]=h+_*a,e[5]=o*u,e[9]=p-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,h=o*d,_=a*u,p=a*d;e[0]=l*u,e[4]=_*c-h,e[8]=f*c+p,e[1]=l*d,e[5]=p*c+f,e[9]=h*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,h=o*c,_=a*l,p=a*c;e[0]=l*u,e[4]=p-f*d,e[8]=_*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+_,e[10]=f-p*d}else if(t.order==="XZY"){const f=o*l,h=o*c,_=a*l,p=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+p,e[5]=o*u,e[9]=h*d-_,e[2]=_*d-h,e[6]=a*u,e[10]=p*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zv,t,Hv)}lookAt(t,e,n){const r=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),pr.crossVectors(n,Gn),pr.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),pr.crossVectors(n,Gn)),pr.normalize(),ja.crossVectors(Gn,pr),r[0]=pr.x,r[4]=ja.x,r[8]=Gn.x,r[1]=pr.y,r[5]=ja.y,r[9]=Gn.y,r[2]=pr.z,r[6]=ja.z,r[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],_=n[2],p=n[6],m=n[10],g=n[14],x=n[3],M=n[7],v=n[11],S=n[15],b=r[0],y=r[4],R=r[8],T=r[12],E=r[1],D=r[5],I=r[9],B=r[13],z=r[2],V=r[6],G=r[10],q=r[14],H=r[3],Q=r[7],L=r[11],ut=r[15];return s[0]=o*b+a*E+l*z+c*H,s[4]=o*y+a*D+l*V+c*Q,s[8]=o*R+a*I+l*G+c*L,s[12]=o*T+a*B+l*q+c*ut,s[1]=u*b+d*E+f*z+h*H,s[5]=u*y+d*D+f*V+h*Q,s[9]=u*R+d*I+f*G+h*L,s[13]=u*T+d*B+f*q+h*ut,s[2]=_*b+p*E+m*z+g*H,s[6]=_*y+p*D+m*V+g*Q,s[10]=_*R+p*I+m*G+g*L,s[14]=_*T+p*B+m*q+g*ut,s[3]=x*b+M*E+v*z+S*H,s[7]=x*y+M*D+v*V+S*Q,s[11]=x*R+M*I+v*G+S*L,s[15]=x*T+M*B+v*q+S*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],_=t[3],p=t[7],m=t[11],g=t[15];return _*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*h-n*l*h)+p*(+e*l*h-e*c*f+s*o*f-r*o*h+r*c*u-s*l*u)+m*(+e*c*d-e*a*h-s*o*d+n*o*h+s*a*u-n*c*u)+g*(-r*a*u-e*l*d+e*a*f+r*o*d-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],_=t[12],p=t[13],m=t[14],g=t[15],x=d*m*c-p*f*c+p*l*h-a*m*h-d*l*g+a*f*g,M=_*f*c-u*m*c-_*l*h+o*m*h+u*l*g-o*f*g,v=u*p*c-_*d*c+_*a*h-o*p*h-u*a*g+o*d*g,S=_*d*l-u*p*l-_*a*f+o*p*f+u*a*m-o*d*m,b=e*x+n*M+r*v+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/b;return t[0]=x*y,t[1]=(p*f*s-d*m*s-p*r*h+n*m*h+d*r*g-n*f*g)*y,t[2]=(a*m*s-p*l*s+p*r*c-n*m*c-a*r*g+n*l*g)*y,t[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*h-n*l*h)*y,t[4]=M*y,t[5]=(u*m*s-_*f*s+_*r*h-e*m*h-u*r*g+e*f*g)*y,t[6]=(_*l*s-o*m*s-_*r*c+e*m*c+o*r*g-e*l*g)*y,t[7]=(o*f*s-u*l*s+u*r*c-e*f*c-o*r*h+e*l*h)*y,t[8]=v*y,t[9]=(_*d*s-u*p*s-_*n*h+e*p*h+u*n*g-e*d*g)*y,t[10]=(o*p*s-_*a*s+_*n*c-e*p*c-o*n*g+e*a*g)*y,t[11]=(u*a*s-o*d*s-u*n*c+e*d*c+o*n*h-e*a*h)*y,t[12]=S*y,t[13]=(u*p*r-_*d*r+_*n*f-e*p*f-u*n*m+e*d*m)*y,t[14]=(_*a*r-o*p*r-_*n*l+e*p*l+o*n*m-e*a*m)*y,t[15]=(o*d*r-u*a*r+u*n*l-e*d*l-o*n*f+e*a*f)*y,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,_=s*d,p=o*u,m=o*d,g=a*d,x=l*c,M=l*u,v=l*d,S=n.x,b=n.y,y=n.z;return r[0]=(1-(p+g))*S,r[1]=(h+v)*S,r[2]=(_-M)*S,r[3]=0,r[4]=(h-v)*b,r[5]=(1-(f+g))*b,r[6]=(m+x)*b,r[7]=0,r[8]=(_+M)*y,r[9]=(m-x)*y,r[10]=(1-(f+p))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Us.set(r[0],r[1],r[2]).length();const o=Us.set(r[4],r[5],r[6]).length(),a=Us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],vi.copy(this);const c=1/s,u=1/o,d=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,e.setFromRotationMatrix(vi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Fi,l=!1){const c=this.elements,u=2*s/(e-t),d=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r);let _,p;if(l)_=s/(o-s),p=o*s/(o-s);else if(a===Fi)_=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Xl)_=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Fi,l=!1){const c=this.elements,u=2/(e-t),d=2/(n-r),f=-(e+t)/(e-t),h=-(n+r)/(n-r);let _,p;if(l)_=1/(o-s),p=o/(o-s);else if(a===Fi)_=-2/(o-s),p=-(o+s)/(o-s);else if(a===Xl)_=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new Y,vi=new Ke,zv=new Y(0,0,0),Hv=new Y(1,1,1),pr=new Y,ja=new Y,Gn=new Y,od=new Ke,ad=new Ra;class ar{constructor(t=0,e=0,n=0,r=ar.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ar.DEFAULT_ORDER="XYZ";class Km{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vv=0;const ld=new Y,Ns=new Ra,Vi=new Ke,Ja=new Y,Lo=new Y,Gv=new Y,Wv=new Ra,cd=new Y(1,0,0),ud=new Y(0,1,0),hd=new Y(0,0,1),fd={type:"added"},Xv={type:"removed"},Fs={type:"childadded",child:null},Pc={type:"childremoved",child:null};class Bn extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const t=new Y,e=new ar,n=new Ra,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Jt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Km,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(hd,t)}translateOnAxis(t,e){return ld.copy(t).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Lo,Ja,this.up):Vi.lookAt(Ja,Lo,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Vi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xv),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Gv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Wv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Bn.DEFAULT_UP=new Y(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new Y,Gi=new Y,Dc=new Y,Wi=new Y,Os=new Y,Bs=new Y,dd=new Y,Lc=new Y,Ic=new Y,Uc=new Y,Nc=new We,Fc=new We,Oc=new We;class Ei{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),xi.subVectors(t,e),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){xi.subVectors(r,e),Gi.subVectors(n,e),Dc.subVectors(t,e);const o=xi.dot(xi),a=xi.dot(Gi),l=xi.dot(Dc),c=Gi.dot(Gi),u=Gi.dot(Dc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,_=(o*u-a*l)*f;return s.set(1-h-_,_,h)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Nc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Nc,s.x),o.addScaledVector(Fc,s.y),o.addScaledVector(Oc,s.z),o}static isFrontFacing(t,e,n,r){return xi.subVectors(n,e),Gi.subVectors(t,e),xi.cross(Gi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),xi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ei.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Os.subVectors(r,n),Bs.subVectors(s,n),Lc.subVectors(t,n);const l=Os.dot(Lc),c=Bs.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Ic.subVectors(t,r);const u=Os.dot(Ic),d=Bs.dot(Ic);if(u>=0&&d<=u)return e.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Os,o);Uc.subVectors(t,s);const h=Os.dot(Uc),_=Bs.dot(Uc);if(_>=0&&h<=_)return e.copy(s);const p=h*c-l*_;if(p<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Bs,a);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return dd.subVectors(s,r),a=(d-u)/(d-u+(h-_)),e.copy(r).addScaledVector(dd,a);const g=1/(m+p+f);return o=p*g,a=f*g,e.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=de.workingColorSpace){if(t=nf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Bc(o,s,t+1/3),this.g=Bc(o,s,t),this.b=Bc(o,s,t-1/3)}return de.colorSpaceToWorking(this,r),this}setStyle(t,e=li){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){const n=Zm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return de.workingToColorSpace(dn.copy(this),t),Math.round(le(dn.r*255,0,255))*65536+Math.round(le(dn.g*255,0,255))*256+Math.round(le(dn.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(dn.copy(this),e);const n=dn.r,r=dn.g,s=dn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=li){de.workingToColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,r=dn.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(mr),this.setHSL(mr.h+t,mr.s+e,mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mr),t.getHSL(Qa);const n=sa(mr.h,Qa.h,e),r=sa(mr.s,Qa.s,e),s=sa(mr.l,Qa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Se;Se.NAMES=Zm;let Yv=0;class Pa extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=oo,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=wu,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(n.blending=this.blending),this.side!==Or&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bu&&(n.blendSrc=this.blendSrc),this.blendDst!==wu&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jm extends Pa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Nm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new Y,tl=new _e;let qv=0;class Ai{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),r=En(r,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qf&&(t.usage=this.usage),t}}class Jm extends Ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qm extends Ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ps extends Ai{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $v=0;const oi=new Ke,kc=new Bn,ks=new Y,Wn=new Ca,Io=new Ca,rn=new Y;class cr extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ym(t)?Qm:Jm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ps(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ql);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Wn.min,Io.min),Wn.expandByPoint(rn),rn.addVectors(Wn.max,Io.max),Wn.expandByPoint(rn)):(Wn.expandByPoint(Io.min),Wn.expandByPoint(Io.max))}Wn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)rn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(rn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),rn.add(ks)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new Y,l[R]=new Y;const c=new Y,u=new Y,d=new Y,f=new _e,h=new _e,_=new _e,p=new Y,m=new Y;function g(R,T,E){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,E),f.fromBufferAttribute(s,R),h.fromBufferAttribute(s,T),_.fromBufferAttribute(s,E),u.sub(c),d.sub(c),h.sub(f),_.sub(f);const D=1/(h.x*_.y-_.x*h.y);isFinite(D)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(D),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(D),a[R].add(p),a[T].add(p),a[E].add(p),l[R].add(m),l[T].add(m),l[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,T=x.length;R<T;++R){const E=x[R],D=E.start,I=E.count;for(let B=D,z=D+I;B<z;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new Y,v=new Y,S=new Y,b=new Y;function y(R){S.fromBufferAttribute(r,R),b.copy(S);const T=a[R];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(b,T);const D=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,T=x.length;R<T;++R){const E=x[R],D=E.start,I=E.count;for(let B=D,z=D+I;B<z;B+=3)y(t.getX(B+0)),y(t.getX(B+1)),y(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,d=new Y;if(t)for(let f=0,h=t.count;f<h;f+=3){const _=t.getX(f+0),p=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,_=0;for(let p=0,m=l.length;p<m;p++){a.isInterleavedBufferAttribute?h=l[p]*a.data.stride+a.offset:h=l[p]*u;for(let g=0;g<u;g++)f[_++]=c[h++]}return new Ai(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new cr,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pd=new Ke,Xr=new $m,el=new Ql,md=new Y,nl=new Y,il=new Y,rl=new Y,zc=new Y,sl=new Y,_d=new Y,ol=new Y;class Qi extends Bn{constructor(t=new cr,e=new jm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){sl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(zc.fromBufferAttribute(d,t),o?sl.addScaledVector(zc,u):sl.addScaledVector(zc.sub(e),u))}e.add(sl)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),Xr.copy(t.ray).recast(t.near),!(el.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(el,md)===null||Xr.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,p=f.length;_<p;_++){const m=f[_],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,S=M;v<S;v+=3){const b=a.getX(v),y=a.getX(v+1),R=a.getX(v+2);r=al(this,g,t,n,c,u,d,b,y,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,h.start),p=Math.min(a.count,h.start+h.count);for(let m=_,g=p;m<g;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=al(this,o,t,n,c,u,d,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,p=f.length;_<p;_++){const m=f[_],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,S=M;v<S;v+=3){const b=v,y=v+1,R=v+2;r=al(this,g,t,n,c,u,d,b,y,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,h.start),p=Math.min(l.count,h.start+h.count);for(let m=_,g=p;m<g;m+=3){const x=m,M=m+1,v=m+2;r=al(this,o,t,n,c,u,d,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Kv(i,t,e,n,r,s,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Or,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,rl);const u=Kv(i,t,e,n,nl,il,rl,_d);if(u){const d=new Y;Ei.getBarycoord(_d,nl,il,rl,d),r&&(u.uv=Ei.getInterpolatedAttribute(r,a,l,c,d,new _e)),s&&(u.uv1=Ei.getInterpolatedAttribute(s,a,l,c,d,new _e)),o&&(u.normal=Ei.getInterpolatedAttribute(o,a,l,c,d,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new Y,materialIndex:0};Ei.getNormal(nl,il,rl,f.normal),u.face=f,u.barycoord=d}return u}class Da extends cr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,h=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ps(c,3)),this.setAttribute("normal",new ps(u,3)),this.setAttribute("uv",new ps(d,2));function _(p,m,g,x,M,v,S,b,y,R,T){const E=v/y,D=S/R,I=v/2,B=S/2,z=b/2,V=y+1,G=R+1;let q=0,H=0;const Q=new Y;for(let L=0;L<G;L++){const ut=L*D-B;for(let Ft=0;Ft<V;Ft++){const ie=Ft*E-I;Q[p]=ie*x,Q[m]=ut*M,Q[g]=z,c.push(Q.x,Q.y,Q.z),Q[p]=0,Q[m]=0,Q[g]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Ft/y),d.push(1-L/R),q+=1}}for(let L=0;L<R;L++)for(let ut=0;ut<y;ut++){const Ft=f+ut+V*L,ie=f+ut+V*(L+1),Xt=f+(ut+1)+V*(L+1),Wt=f+(ut+1)+V*L;l.push(Ft,ie,Wt),l.push(ie,Xt,Wt),H+=6}a.addGroup(h,H,T),h+=H,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function So(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Tn(i){const t={};for(let e=0;e<i.length;e++){const n=So(i[e]);for(const r in n)t[r]=n[r]}return t}function Zv(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t_(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const jv={clone:So,merge:Tn};var Jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lr extends Pa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=So(t.uniforms),this.uniformsGroups=Zv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class e_ extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new Y,gd=new _e,vd=new _e;class fi extends e_{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,gd,vd),e.subVectors(vd,gd)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zs=-90,Hs=1;class tx extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fi(zs,Hs,t,e);r.layers=this.layers,this.add(r);const s=new fi(zs,Hs,t,e);s.layers=this.layers,this.add(s);const o=new fi(zs,Hs,t,e);o.layers=this.layers,this.add(o);const a=new fi(zs,Hs,t,e);a.layers=this.layers,this.add(a);const l=new fi(zs,Hs,t,e);l.layers=this.layers,this.add(l);const c=new fi(zs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class n_ extends On{constructor(t=[],e=vo,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ex extends Ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new n_(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Da(5,5,5),s=new lr({name:"CubemapFromEquirect",uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Cr});s.uniforms.tEquirect.value=e;const o=new Qi(r,s),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Ni),new tx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class ll extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nx={type:"move"};class Hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ll,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ll,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ll,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const p of t.hand.values()){const m=e.getJointPose(p,n),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&f>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ll;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ix extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Vc=new Y,rx=new Y,sx=new Jt;class Jr{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Vc.subVectors(n,e).cross(rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sx.getNormalMatrix(t),r=this.coplanarPoint(Vc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yr=new Ql,ox=new _e(.5,.5),cl=new Y;class i_{constructor(t=new Jr,e=new Jr,n=new Jr,r=new Jr,s=new Jr,o=new Jr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],_=s[8],p=s[9],m=s[10],g=s[11],x=s[12],M=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,h-u,g-_,S-x).normalize(),r[1].setComponents(c+o,h+u,g+_,S+x).normalize(),r[2].setComponents(c+a,h+d,g+p,S+M).normalize(),r[3].setComponents(c-a,h-d,g-p,S-M).normalize(),n)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,h-f,g-m,S-v).normalize();else if(r[4].setComponents(c-l,h-f,g-m,S-v).normalize(),e===Fi)r[5].setComponents(c+l,h+f,g+m,S+v).normalize();else if(e===Xl)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);const e=ox.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(cl.x=r.normal.x>0?t.max.x:t.min.x,cl.y=r.normal.y>0?t.max.y:t.min.y,cl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ax extends Pa{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xd=new Ke,fh=new $m,ul=new Ql,hl=new Y;class lx extends Bn{constructor(t=new cr,e=new ax){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ul.radius+=s,t.ray.intersectsSphere(ul)===!1)return;xd.copy(r).invert(),fh.copy(t.ray).applyMatrix4(xd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let _=f,p=h;_<p;_++){const m=c.getX(_);hl.fromBufferAttribute(d,m),Md(hl,m,l,r,t,e,this)}}else{const f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let _=f,p=h;_<p;_++)hl.fromBufferAttribute(d,_),Md(hl,_,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Md(i,t,e,n,r,s,o){const a=fh.distanceSqToPoint(i);if(a<e){const l=new Y;fh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class r_ extends On{constructor(t,e,n=xs,r,s,o,a=wi,l=wi,c,u=va,d=1){if(u!==va&&u!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class s_ extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tc extends cr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=t/a,f=e/l,h=[],_=[],p=[],m=[];for(let g=0;g<u;g++){const x=g*f-o;for(let M=0;M<c;M++){const v=M*d-s;_.push(v,-x,0),p.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const M=x+c*g,v=x+c*(g+1),S=x+1+c*(g+1),b=x+1+c*g;h.push(M,v,b),h.push(v,S,b)}this.setIndex(h),this.setAttribute("position",new ps(_,3)),this.setAttribute("normal",new ps(p,3)),this.setAttribute("uv",new ps(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.width,t.height,t.widthSegments,t.heightSegments)}}class cx extends Pa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ux extends Pa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hx extends e_{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fx extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Sd(i,t,e,n){const r=dx(n);switch(e){case Hm:return i*t;case Gm:return i*t/r.components*r.byteLength;case Qh:return i*t/r.components*r.byteLength;case Wm:return i*t*2/r.components*r.byteLength;case tf:return i*t*2/r.components*r.byteLength;case Vm:return i*t*3/r.components*r.byteLength;case Ti:return i*t*4/r.components*r.byteLength;case ef:return i*t*4/r.components*r.byteLength;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ku:case Hu:return Math.max(i,16)*Math.max(t,8)/4;case Bu:case zu:return Math.max(i,8)*Math.max(t,8)/2;case Vu:case Gu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ju:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uh:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dx(i){switch(i){case or:case Om:return{byteLength:1,components:1};case _a:case Bm:case Aa:return{byteLength:2,components:1};case jh:case Jh:return{byteLength:2,components:4};case xs:case Zh:case Ji:return{byteLength:4,components:1};case km:case zm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);function o_(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function px(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){const _=d[f],p=d[h];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){const p=d[h];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,aM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_M=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,TM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,DM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,BM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,WM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,JM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,QM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,SS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ES=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,AS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,CS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,US=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,FS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,GS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,YS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:mx,alphahash_pars_fragment:_x,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:xx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:yx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:bx,beginnormal_vertex:wx,bsdfs:Ax,iridescence_fragment:Rx,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:Ix,color_fragment:Ux,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:Ox,common:Bx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Vx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:Yx,envmap_fragment:qx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Kx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:aM,envmap_vertex:jx,fog_vertex:Jx,fog_pars_vertex:Qx,fog_fragment:tM,fog_pars_fragment:eM,gradientmap_pars_fragment:nM,lightmap_pars_fragment:iM,lights_lambert_fragment:rM,lights_lambert_pars_fragment:sM,lights_pars_begin:oM,lights_toon_fragment:lM,lights_toon_pars_fragment:cM,lights_phong_fragment:uM,lights_phong_pars_fragment:hM,lights_physical_fragment:fM,lights_physical_pars_fragment:dM,lights_fragment_begin:pM,lights_fragment_maps:mM,lights_fragment_end:_M,logdepthbuf_fragment:gM,logdepthbuf_pars_fragment:vM,logdepthbuf_pars_vertex:xM,logdepthbuf_vertex:MM,map_fragment:SM,map_pars_fragment:yM,map_particle_fragment:EM,map_particle_pars_fragment:TM,metalnessmap_fragment:bM,metalnessmap_pars_fragment:wM,morphinstance_vertex:AM,morphcolor_vertex:RM,morphnormal_vertex:CM,morphtarget_pars_vertex:PM,morphtarget_vertex:DM,normal_fragment_begin:LM,normal_fragment_maps:IM,normal_pars_fragment:UM,normal_pars_vertex:NM,normal_vertex:FM,normalmap_pars_fragment:OM,clearcoat_normal_fragment_begin:BM,clearcoat_normal_fragment_maps:kM,clearcoat_pars_fragment:zM,iridescence_pars_fragment:HM,opaque_fragment:VM,packing:GM,premultiplied_alpha_fragment:WM,project_vertex:XM,dithering_fragment:YM,dithering_pars_fragment:qM,roughnessmap_fragment:$M,roughnessmap_pars_fragment:KM,shadowmap_pars_fragment:ZM,shadowmap_pars_vertex:jM,shadowmap_vertex:JM,shadowmask_pars_fragment:QM,skinbase_vertex:tS,skinning_pars_vertex:eS,skinning_vertex:nS,skinnormal_vertex:iS,specularmap_fragment:rS,specularmap_pars_fragment:sS,tonemapping_fragment:oS,tonemapping_pars_fragment:aS,transmission_fragment:lS,transmission_pars_fragment:cS,uv_pars_fragment:uS,uv_pars_vertex:hS,uv_vertex:fS,worldpos_vertex:dS,background_vert:pS,background_frag:mS,backgroundCube_vert:_S,backgroundCube_frag:gS,cube_vert:vS,cube_frag:xS,depth_vert:MS,depth_frag:SS,distanceRGBA_vert:yS,distanceRGBA_frag:ES,equirect_vert:TS,equirect_frag:bS,linedashed_vert:wS,linedashed_frag:AS,meshbasic_vert:RS,meshbasic_frag:CS,meshlambert_vert:PS,meshlambert_frag:DS,meshmatcap_vert:LS,meshmatcap_frag:IS,meshnormal_vert:US,meshnormal_frag:NS,meshphong_vert:FS,meshphong_frag:OS,meshphysical_vert:BS,meshphysical_frag:kS,meshtoon_vert:zS,meshtoon_frag:HS,points_vert:VS,points_frag:GS,shadow_vert:WS,shadow_frag:XS,sprite_vert:YS,sprite_frag:qS},mt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Di={basic:{uniforms:Tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Se(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Tn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Tn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Se(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Tn([mt.points,mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Tn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Tn([mt.common,mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Tn([mt.sprite,mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Tn([mt.common,mt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Tn([mt.lights,mt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Di.physical={uniforms:Tn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const fl={r:0,b:0,g:0},qr=new ar,$S=new Ke;function KS(i,t,e,n,r,s,o){const a=new Se(0);let l=s===!0?0:1,c,u,d=null,f=0,h=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function p(M){let v=!1;const S=_(M);S===null?g(a,l):S&&S.isColor&&(g(S,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const S=_(v);S&&(S.isCubeTexture||S.mapping===Jl)?(u===void 0&&(u=new Qi(new Da(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:So(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),qr.copy(v.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($S.makeRotationFromEuler(qr)),u.material.toneMapped=de.getTransfer(S.colorSpace)!==ye,(d!==S||f!==S.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=S,f=S.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qi(new tc(2,2),new lr({name:"BackgroundMaterial",uniforms:So(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(S.colorSpace)!==ye,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,v){M.getRGB(fl,t_(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:p,addToRenderList:m,dispose:x}}function ZS(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(E,D,I,B,z){let V=!1;const G=d(B,I,D);s!==G&&(s=G,c(s.object)),V=h(E,B,I,z),V&&_(E,B,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(E,D,I,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function d(E,D,I){const B=I.wireframe===!0;let z=n[E.id];z===void 0&&(z={},n[E.id]=z);let V=z[D.id];V===void 0&&(V={},z[D.id]=V);let G=V[B];return G===void 0&&(G=f(l()),V[B]=G),G}function f(E){const D=[],I=[],B=[];for(let z=0;z<e;z++)D[z]=0,I[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:B,object:E,attributes:{},index:null}}function h(E,D,I,B){const z=s.attributes,V=D.attributes;let G=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){const L=z[H];let ut=V[H];if(ut===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),L===void 0||L.attribute!==ut||ut&&L.data!==ut.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function _(E,D,I,B){const z={},V=D.attributes;let G=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){let L=V[H];L===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(L=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(L=E.instanceColor));const ut={};ut.attribute=L,L&&L.data&&(ut.data=L.data),z[H]=ut,G++}s.attributes=z,s.attributesNum=G,s.index=B}function p(){const E=s.newAttributes;for(let D=0,I=E.length;D<I;D++)E[D]=0}function m(E){g(E,0)}function g(E,D){const I=s.newAttributes,B=s.enabledAttributes,z=s.attributeDivisors;I[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),z[E]!==D&&(i.vertexAttribDivisor(E,D),z[E]=D)}function x(){const E=s.newAttributes,D=s.enabledAttributes;for(let I=0,B=D.length;I<B;I++)D[I]!==E[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function M(E,D,I,B,z,V,G){G===!0?i.vertexAttribIPointer(E,D,I,z,V):i.vertexAttribPointer(E,D,I,B,z,V)}function v(E,D,I,B){p();const z=B.attributes,V=I.getAttributes(),G=D.defaultAttributeValues;for(const q in V){const H=V[q];if(H.location>=0){let Q=z[q];if(Q===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){const L=Q.normalized,ut=Q.itemSize,Ft=t.get(Q);if(Ft===void 0)continue;const ie=Ft.buffer,Xt=Ft.type,Wt=Ft.bytesPerElement,K=Xt===i.INT||Xt===i.UNSIGNED_INT||Q.gpuType===Zh;if(Q.isInterleavedBufferAttribute){const J=Q.data,ft=J.stride,wt=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)g(H.location+Et,J.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Et=0;Et<H.locationSize;Et++)M(H.location+Et,ut/H.locationSize,Xt,L,ft*Wt,(wt+ut/H.locationSize*Et)*Wt,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)g(H.location+J,Q.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let J=0;J<H.locationSize;J++)M(H.location+J,ut/H.locationSize,Xt,L,ut*Wt,ut/H.locationSize*J*Wt,K)}}else if(G!==void 0){const L=G[q];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(H.location,L);break;case 3:i.vertexAttrib3fv(H.location,L);break;case 4:i.vertexAttrib4fv(H.location,L);break;default:i.vertexAttrib1fv(H.location,L)}}}}x()}function S(){R();for(const E in n){const D=n[E];for(const I in D){const B=D[I];for(const z in B)u(B[z].object),delete B[z];delete D[I]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const I in D){const B=D[I];for(const z in B)u(B[z].object),delete B[z];delete D[I]}delete n[E.id]}function y(E){for(const D in n){const I=n[D];if(I[E.id]===void 0)continue;const B=I[E.id];for(const z in B)u(B[z].object),delete B[z];delete I[E.id]}}function R(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:y,initAttributes:p,enableAttribute:m,disableUnusedAttributes:x}}function jS(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let _=0;_<d;_++)h+=u[_];e.update(h,n,1)}function l(c,u,d,f){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)o(c[_],u[_],f[_]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p]*f[p];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function JS(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Ti&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const R=y===Aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==or&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Ji&&!R)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function QS(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Jr,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||r;return r=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){const _=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const x=s?0:n,M=x*4;let v=g.clippingState||null;l.value=v,v=u(_,f,M,h);for(let S=0;S!==M;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,_){const p=d!==null?d.length:0;let m=null;if(p!==0){if(m=l.value,_!==!0||m===null){const g=h+p*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=h;M!==p;++M,v+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function ty(i){let t=new WeakMap;function e(o,a){return a===Uu?o.mapping=vo:a===Nu&&(o.mapping=xo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uu||a===Nu)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ex(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Js=4,yd=[.125,.215,.35,.446,.526,.582],es=20,Gc=new hx,Ed=new Se;let Wc=null,Xc=0,Yc=0,qc=!1;const Qr=(1+Math.sqrt(5))/2,Vs=1/Qr,Td=[new Y(-Qr,Vs,0),new Y(Qr,Vs,0),new Y(-Vs,0,Qr),new Y(Vs,0,Qr),new Y(0,Qr,-Vs),new Y(0,Qr,Vs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],ey=new Y;class bd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=ey}=s;Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,Xc,Yc),this._renderer.xr.enabled=qc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vo||t.mapping===xo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Aa,format:Ti,colorSpace:Mo,depthBuffer:!1},r=wd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ny(s)),this._blurMaterial=iy(s,t,e)}return r}_compileMaterial(t){const e=new Qi(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,r,s){const l=new fi(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Ed),d.toneMapping=Pr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const p=new jm({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new Qi(new Da,p);let g=!1;const x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(Ed),g=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const S=this._cubeSize;dl(r,v*S,M>2?S:0,S,S),d.setRenderTarget(r),g&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===vo||t.mapping===xo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qi(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;dl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Gc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Td[(r-s-1)%Td.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Qi(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*es-1),p=s/_,m=isFinite(s)?1+Math.floor(u*p):es;m>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);const g=[];let x=0;for(let y=0;y<es;++y){const R=y/p,T=Math.exp(-R*R/2);g.push(T),y===0?x+=T:y<m&&(x+=2*T)}for(let y=0;y<g.length;y++)g[y]=g[y]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-n;const v=this._sizeLods[r],S=3*v*(r>M-Js?r-M+Js:0),b=4*(this._cubeSize-v);dl(e,S,b,3*v,2*v),l.setRenderTarget(e),l.render(d,Gc)}}function ny(i){const t=[],e=[],n=[];let r=i;const s=i-Js+1+yd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Js?l=yd[o-i+Js-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,_=6,p=3,m=2,g=1,x=new Float32Array(p*_*h),M=new Float32Array(m*_*h),v=new Float32Array(g*_*h);for(let b=0;b<h;b++){const y=b%3*2/3-1,R=b>2?0:-1,T=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];x.set(T,p*_*b),M.set(f,m*_*b);const E=[b,b,b,b,b,b];v.set(E,g*_*b)}const S=new cr;S.setAttribute("position",new Ai(x,p)),S.setAttribute("uv",new Ai(M,m)),S.setAttribute("faceIndex",new Ai(v,g)),t.push(S),r>Js&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wd(i,t,e){const n=new Ms(i,t,e);return n.texture.mapping=Jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function iy(i,t,e){const n=new Float32Array(es),r=new Y(0,1,0);return new lr({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Ad(){return new lr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Rd(){return new lr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function sf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ry(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uu||l===Nu,u=l===vo||l===xo;if(c||u){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bd(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(e===null&&(e=new bd(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sy(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Sa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function oy(i,t,e,n){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];const h=s.get(f);h&&(t.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)t.update(f[h],i.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,_=d.attributes.position;let p=0;if(h!==null){const x=h.array;p=h.version;for(let M=0,v=x.length;M<v;M+=3){const S=x[M+0],b=x[M+1],y=x[M+2];f.push(S,b,b,y,y,S)}}else if(_!==void 0){const x=_.array;p=_.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const S=M+0,b=M+1,y=M+2;f.push(S,b,b,y,y,S)}}else return;const m=new(Ym(f)?Qm:Jm)(f,1);m.version=p;const g=s.get(d);g&&t.remove(g),s.set(d,m)}function u(d){const f=s.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ay(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*o),e.update(h,n,1)}function c(f,h,_){_!==0&&(i.drawElementsInstanced(n,h,s,f*o,_),e.update(h,n,_))}function u(f,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,_);let m=0;for(let g=0;g<_;g++)m+=h[g];e.update(m,n,1)}function d(f,h,_,p){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,h[g],p[g]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,p,0,_);let g=0;for(let x=0;x<_;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ly(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function cy(i,t,e){const n=new WeakMap,r=new We;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let T=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;h===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*S*4*d),y=new qm(b,v,S,d);y.type=Ji,y.needsUpdate=!0;const R=M*4;for(let E=0;E<d;E++){const D=m[E],I=g[E],B=x[E],z=v*S*4*E;for(let V=0;V<D.count;V++){const G=V*R;h===!0&&(r.fromBufferAttribute(D,V),b[z+G+0]=r.x,b[z+G+1]=r.y,b[z+G+2]=r.z,b[z+G+3]=0),_===!0&&(r.fromBufferAttribute(I,V),b[z+G+4]=r.x,b[z+G+5]=r.y,b[z+G+6]=r.z,b[z+G+7]=0),p===!0&&(r.fromBufferAttribute(B,V),b[z+G+8]=r.x,b[z+G+9]=r.y,b[z+G+10]=r.z,b[z+G+11]=B.itemSize===4?r.w:1)}}f={count:d,texture:y,size:new _e(v,S)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let p=0;p<c.length;p++)h+=c[p];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function uy(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const a_=new On,Cd=new r_(1,1),l_=new qm,c_=new Bv,u_=new n_,Pd=[],Dd=[],Ld=new Float32Array(16),Id=new Float32Array(9),Ud=new Float32Array(4);function To(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Pd[r];if(s===void 0&&(s=new Float32Array(r),Pd[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function dy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function py(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function my(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),nn(e,n)}}function _y(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),nn(e,n)}}function gy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),nn(e,n)}}function vy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function My(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Sy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function yy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ey(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Ty(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function by(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function wy(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Cd.compareFunction=Xm,s=Cd):s=a_,e.setTexture2D(t||s,r)}function Ay(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||c_,r)}function Ry(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||u_,r)}function Cy(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||l_,r)}function Py(i){switch(i){case 5126:return hy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return _y;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return xy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return yy;case 36294:return Ey;case 36295:return Ty;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Dy(i,t){i.uniform1fv(this.addr,t)}function Ly(i,t){const e=To(t,this.size,2);i.uniform2fv(this.addr,e)}function Iy(i,t){const e=To(t,this.size,3);i.uniform3fv(this.addr,e)}function Uy(i,t){const e=To(t,this.size,4);i.uniform4fv(this.addr,e)}function Ny(i,t){const e=To(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fy(i,t){const e=To(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Oy(i,t){const e=To(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function By(i,t){i.uniform1iv(this.addr,t)}function ky(i,t){i.uniform2iv(this.addr,t)}function zy(i,t){i.uniform3iv(this.addr,t)}function Hy(i,t){i.uniform4iv(this.addr,t)}function Vy(i,t){i.uniform1uiv(this.addr,t)}function Gy(i,t){i.uniform2uiv(this.addr,t)}function Wy(i,t){i.uniform3uiv(this.addr,t)}function Xy(i,t){i.uniform4uiv(this.addr,t)}function Yy(i,t,e){const n=this.cache,r=t.length,s=ec(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a_,s[o])}function qy(i,t,e){const n=this.cache,r=t.length,s=ec(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||c_,s[o])}function $y(i,t,e){const n=this.cache,r=t.length,s=ec(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||u_,s[o])}function Ky(i,t,e){const n=this.cache,r=t.length,s=ec(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||l_,s[o])}function Zy(i){switch(i){case 5126:return Dy;case 35664:return Ly;case 35665:return Iy;case 35666:return Uy;case 35674:return Ny;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return ky;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Ky}}class jy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Py(e.type)}}class Jy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zy(e.type)}}class Qy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const $c=/(\w+)(\])?(\[|\.)?/g;function Nd(i,t){i.seq.push(t),i.map[t.id]=t}function t1(i,t,e){const n=i.name,r=n.length;for($c.lastIndex=0;;){const s=$c.exec(n),o=$c.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Nd(e,c===void 0?new jy(a,i,t):new Jy(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Qy(a),Nd(e,d)),e=d}}}class Ll{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);t1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Fd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e1=37297;let n1=0;function i1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Od=new Jt;function r1(i){de._getMatrix(Od,de.workingColorSpace,i);const t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Wl:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+i1(i.getShaderSource(t),a)}else return s}function s1(i,t){const e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(i,t){let e;switch(t){case Kg:e="Linear";break;case Zg:e="Reinhard";break;case jg:e="Cineon";break;case Jg:e="ACESFilmic";break;case tv:e="AgX";break;case ev:e="Neutral";break;case Qg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pl=new Y;function a1(){de.getLuminanceCoefficients(pl);const i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function c1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wo(i){return i!==""}function kd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(h1,d1)}const f1=new Map;function d1(i,t){let e=te[t];if(e===void 0){const n=f1.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}const p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(p1,m1)}function m1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Um?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function g1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vo:case xo:t="ENVMAP_TYPE_CUBE";break;case Jl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xo&&(t="ENVMAP_MODE_REFRACTION"),t}function x1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nm:t="ENVMAP_BLENDING_MULTIPLY";break;case qg:t="ENVMAP_BLENDING_MIX";break;case $g:t="ENVMAP_BLENDING_ADD";break}return t}function M1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_1(e),c=g1(e),u=v1(e),d=x1(e),f=M1(e),h=l1(e),_=c1(s),p=r.createProgram();let m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Wo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(m=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pr?"#define TONE_MAPPING":"",e.toneMapping!==Pr?te.tonemapping_pars_fragment:"",e.toneMapping!==Pr?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=dh(o),o=kd(o,e),o=zd(o,e),a=dh(a),a=kd(a,e),a=zd(a,e),o=Hd(o),a=Hd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=x+m+o,v=x+g+a,S=Fd(r,r.VERTEX_SHADER,M),b=Fd(r,r.FRAGMENT_SHADER,v);r.attachShader(p,S),r.attachShader(p,b),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(D){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(p)||"",B=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(b)||"",V=I.trim(),G=B.trim(),q=z.trim();let H=!0,Q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,S,b);else{const L=Bd(r,S,"vertex"),ut=Bd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+L+`
`+ut)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||q==="")&&(Q=!1);Q&&(D.diagnostics={runnable:H,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:g}})}r.deleteShader(S),r.deleteShader(b),R=new Ll(r,p),T=u1(r,p)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,e1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}let y1=0;class E1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T1(t),e.set(t,n)),n}}class T1{constructor(t){this.id=y1++,this.code=t,this.usedTimes=0}}function b1(i,t,e,n,r,s,o){const a=new Km,l=new E1,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let h=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,E,D,I,B){const z=I.fog,V=B.geometry,G=T.isMeshStandardMaterial?I.environment:null,q=(T.isMeshStandardMaterial?e:t).get(T.envMap||G),H=q&&q.mapping===Jl?q.image.height:null,Q=_[T.type];T.precision!==null&&(h=r.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const L=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=L!==void 0?L.length:0;let Ft=0;V.morphAttributes.position!==void 0&&(Ft=1),V.morphAttributes.normal!==void 0&&(Ft=2),V.morphAttributes.color!==void 0&&(Ft=3);let ie,Xt,Wt,K;if(Q){const _t=Di[Q];ie=_t.vertexShader,Xt=_t.fragmentShader}else ie=T.vertexShader,Xt=T.fragmentShader,l.update(T),Wt=l.getVertexShaderID(T),K=l.getFragmentShaderID(T);const J=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),wt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,zt=!!T.map,ue=!!T.matcap,P=!!q,Yt=!!T.aoMap,Lt=!!T.lightMap,At=!!T.bumpMap,N=!!T.normalMap,re=!!T.displacementMap,gt=!!T.emissiveMap,Ht=!!T.metalnessMap,Zt=!!T.roughnessMap,me=T.anisotropy>0,C=T.clearcoat>0,w=T.dispersion>0,k=T.iridescence>0,Z=T.sheen>0,j=T.transmission>0,$=me&&!!T.anisotropyMap,vt=C&&!!T.clearcoatMap,st=C&&!!T.clearcoatNormalMap,Tt=C&&!!T.clearcoatRoughnessMap,ht=k&&!!T.iridescenceMap,rt=k&&!!T.iridescenceThicknessMap,ct=Z&&!!T.sheenColorMap,Ut=Z&&!!T.sheenRoughnessMap,bt=!!T.specularMap,lt=!!T.specularColorMap,Vt=!!T.specularIntensityMap,U=j&&!!T.transmissionMap,it=j&&!!T.thicknessMap,ot=!!T.gradientMap,pt=!!T.alphaMap,nt=T.alphaTest>0,tt=!!T.alphaHash,Mt=!!T.extensions;let Ot=Pr;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const he={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:ie,fragmentShader:Xt,defines:T.defines,customVertexShaderID:Wt,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:wt,instancingColor:wt&&B.instanceColor!==null,instancingMorph:wt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Mo,alphaToCoverage:!!T.alphaToCoverage,map:zt,matcap:ue,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:H,aoMap:Yt,lightMap:Lt,bumpMap:At,normalMap:N,displacementMap:f&&re,emissiveMap:gt,normalMapObjectSpace:N&&T.normalMapType===ov,normalMapTangentSpace:N&&T.normalMapType===sv,metalnessMap:Ht,roughnessMap:Zt,anisotropy:me,anisotropyMap:$,clearcoat:C,clearcoatMap:vt,clearcoatNormalMap:st,clearcoatRoughnessMap:Tt,dispersion:w,iridescence:k,iridescenceMap:ht,iridescenceThicknessMap:rt,sheen:Z,sheenColorMap:ct,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:lt,specularIntensityMap:Vt,transmission:j,transmissionMap:U,thicknessMap:it,gradientMap:ot,opaque:T.transparent===!1&&T.blending===oo&&T.alphaToCoverage===!1,alphaMap:pt,alphaTest:nt,alphaHash:tt,combine:T.combine,mapUv:zt&&p(T.map.channel),aoMapUv:Yt&&p(T.aoMap.channel),lightMapUv:Lt&&p(T.lightMap.channel),bumpMapUv:At&&p(T.bumpMap.channel),normalMapUv:N&&p(T.normalMap.channel),displacementMapUv:re&&p(T.displacementMap.channel),emissiveMapUv:gt&&p(T.emissiveMap.channel),metalnessMapUv:Ht&&p(T.metalnessMap.channel),roughnessMapUv:Zt&&p(T.roughnessMap.channel),anisotropyMapUv:$&&p(T.anisotropyMap.channel),clearcoatMapUv:vt&&p(T.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&p(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&p(T.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(T.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(T.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&p(T.sheenRoughnessMap.channel),specularMapUv:bt&&p(T.specularMap.channel),specularColorMapUv:lt&&p(T.specularColorMap.channel),specularIntensityMapUv:Vt&&p(T.specularIntensityMap.channel),transmissionMapUv:U&&p(T.transmissionMap.channel),thicknessMapUv:it&&p(T.thicknessMap.channel),alphaMapUv:pt&&p(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(N||me),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(zt||pt),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:zt&&T.map.isVideoTexture===!0&&de.getTransfer(T.map.colorSpace)===ye,decodeVideoTextureEmissive:gt&&T.emissiveMap.isVideoTexture===!0&&de.getTransfer(T.emissiveMap.colorSpace)===ye,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Zi,flipSided:T.side===Fn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Mt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&T.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function g(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)E.push(D),E.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(x(E,T),M(E,T),E.push(i.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function x(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const E=_[T.type];let D;if(E){const I=Di[E];D=jv.clone(I.uniforms)}else D=T.uniforms;return D}function S(T,E){let D;for(let I=0,B=u.length;I<B;I++){const z=u[I];if(z.cacheKey===E){D=z,++D.usedTimes;break}}return D===void 0&&(D=new S1(i,E,T,s),u.push(D)),D}function b(T){if(--T.usedTimes===0){const E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function y(T){l.remove(T)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:y,programs:u,dispose:R}}function w1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wd(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d,f,h,_,p,m){let g=i[t];return g===void 0?(g={id:d.id,object:d,geometry:f,material:h,groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=h,g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=p,g.group=m),t++,g}function a(d,f,h,_,p,m){const g=o(d,f,h,_,p,m);h.transmission>0?n.push(g):h.transparent===!0?r.push(g):e.push(g)}function l(d,f,h,_,p,m){const g=o(d,f,h,_,p,m);h.transmission>0?n.unshift(g):h.transparent===!0?r.unshift(g):e.unshift(g)}function c(d,f){e.length>1&&e.sort(d||A1),n.length>1&&n.sort(f||Gd),r.length>1&&r.sort(f||Gd)}function u(){for(let d=t,f=i.length;d<f;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function R1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Wd,i.set(n,[o])):r>=s.length?(o=new Wd,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Se};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function P1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D1=0;function L1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){const t=new C1,e=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);const r=new Y,s=new Ke,o=new Ke;function a(c){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,_=0,p=0,m=0,g=0,x=0,M=0,v=0,S=0,b=0,y=0;c.sort(L1);for(let T=0,E=c.length;T<E;T++){const D=c[T],I=D.color,B=D.intensity,z=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=I.r*B,d+=I.g*B,f+=I.b*B;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],B);y++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,H=e.get(D);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=V,n.directionalShadowMatrix[h]=D.shadow.matrix,x++}n.directional[h]=G,h++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(I).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[p]=G;const q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[p]=q.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[p]=H,n.spotShadowMap[p]=V,v++}p++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(I).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=G,m++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const q=D.shadow,H=e.get(D);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=V,n.pointShadowMatrix[_]=D.shadow.matrix,M++}n.point[_]=G,_++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[g]=G,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==h||R.pointLength!==_||R.spotLength!==p||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==y)&&(n.directional.length=h,n.spot.length=p,n.rectArea.length=m,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,R.directionalLength=h,R.pointLength=_,R.spotLength=p,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=y,n.version=D1++)}function l(c,u){let d=0,f=0,h=0,_=0,p=0;const m=u.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const M=c[g];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[p];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Xd(i){const t=new I1(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function U1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Xd(i),t.set(r,[a])):s>=o.length?(a=new Xd(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O1(i,t,e){let n=new i_;const r=new _e,s=new _e,o=new We,a=new cx({depthPacking:rv}),l=new ux,c={},u=e.maxTextureSize,d={[Or]:Fn,[Fn]:Or,[Zi]:Zi},f=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const _=new cr;_.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Qi(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Um;let g=this.type;this.render=function(b,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const T=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Cr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=g!==Yi&&this.type===Yi,z=g===Yi&&this.type!==Yi;for(let V=0,G=b.length;V<G;V++){const q=b[V],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const Q=H.getFrameExtents();if(r.multiply(Q),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||B===!0||z===!0){const ut=this.type!==Yi?{minFilter:wi,magFilter:wi}:{};H.map!==null&&H.map.dispose(),H.map=new Ms(r.x,r.y,ut),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const L=H.getViewportCount();for(let ut=0;ut<L;ut++){const Ft=H.getViewport(ut);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),I.viewport(o),H.updateMatrices(q,ut),n=H.getFrustum(),v(y,R,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Yi&&x(H,R),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,E,D)};function x(b,y){const R=t.update(p);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ms(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,R,f,p,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,R,h,p,null)}function M(b,y,R,T){let E=null;const D=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)E=D;else if(E=R.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const I=E.uuid,B=y.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let V=z[B];V===void 0&&(V=E.clone(),z[B]=V,y.addEventListener("dispose",S)),E=V}if(E.visible=y.visible,E.wireframe=y.wireframe,T===Yi?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:d[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=i.properties.get(E);I.light=R}return E}function v(b,y,R,T,E){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Yi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),z=b.material;if(Array.isArray(z)){const V=B.groups;for(let G=0,q=V.length;G<q;G++){const H=V[G],Q=z[H.materialIndex];if(Q&&Q.visible){const L=M(b,Q,T,E);b.onBeforeShadow(i,b,y,R,B,L,H),i.renderBufferDirect(R,null,B,L,b,H),b.onAfterShadow(i,b,y,R,B,L,H)}}}else if(z.visible){const V=M(b,z,T,E);b.onBeforeShadow(i,b,y,R,B,V,null),i.renderBufferDirect(R,null,B,V,b,null),b.onAfterShadow(i,b,y,R,B,V,null)}}const I=b.children;for(let B=0,z=I.length;B<z;B++)v(I[B],y,R,T,E)}function S(b){b.target.removeEventListener("dispose",S);for(const R in c){const T=c[R],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const B1={[Au]:Ru,[Cu]:Lu,[Pu]:Iu,[go]:Du,[Ru]:Au,[Lu]:Cu,[Iu]:Pu,[Du]:go};function k1(i,t){function e(){let U=!1;const it=new We;let ot=null;const pt=new We(0,0,0,0);return{setMask:function(nt){ot!==nt&&!U&&(i.colorMask(nt,nt,nt,nt),ot=nt)},setLocked:function(nt){U=nt},setClear:function(nt,tt,Mt,Ot,he){he===!0&&(nt*=Ot,tt*=Ot,Mt*=Ot),it.set(nt,tt,Mt,Ot),pt.equals(it)===!1&&(i.clearColor(nt,tt,Mt,Ot),pt.copy(it))},reset:function(){U=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,ot=null,pt=null,nt=null;return{setReversed:function(tt){if(it!==tt){const Mt=t.get("EXT_clip_control");tt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),it=tt;const Ot=nt;nt=null,this.setClear(Ot)}},getReversed:function(){return it},setTest:function(tt){tt?J(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(tt){ot!==tt&&!U&&(i.depthMask(tt),ot=tt)},setFunc:function(tt){if(it&&(tt=B1[tt]),pt!==tt){switch(tt){case Au:i.depthFunc(i.NEVER);break;case Ru:i.depthFunc(i.ALWAYS);break;case Cu:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case Pu:i.depthFunc(i.EQUAL);break;case Du:i.depthFunc(i.GEQUAL);break;case Lu:i.depthFunc(i.GREATER);break;case Iu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){nt!==tt&&(it&&(tt=1-tt),i.clearDepth(tt),nt=tt)},reset:function(){U=!1,ot=null,pt=null,nt=null,it=!1}}}function r(){let U=!1,it=null,ot=null,pt=null,nt=null,tt=null,Mt=null,Ot=null,he=null;return{setTest:function(_t){U||(_t?J(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(_t){it!==_t&&!U&&(i.stencilMask(_t),it=_t)},setFunc:function(_t,Ct,Kt){(ot!==_t||pt!==Ct||nt!==Kt)&&(i.stencilFunc(_t,Ct,Kt),ot=_t,pt=Ct,nt=Kt)},setOp:function(_t,Ct,Kt){(tt!==_t||Mt!==Ct||Ot!==Kt)&&(i.stencilOp(_t,Ct,Kt),tt=_t,Mt=Ct,Ot=Kt)},setLocked:function(_t){U=_t},setClear:function(_t){he!==_t&&(i.clearStencil(_t),he=_t)},reset:function(){U=!1,it=null,ot=null,pt=null,nt=null,tt=null,Mt=null,Ot=null,he=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,h=[],_=null,p=!1,m=null,g=null,x=null,M=null,v=null,S=null,b=null,y=new Se(0,0,0),R=0,T=!1,E=null,D=null,I=null,B=null,z=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=q>=2);let Q=null,L={};const ut=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ie=new We().fromArray(ut),Xt=new We().fromArray(Ft);function Wt(U,it,ot,pt){const nt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(U,tt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ot;Mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(it+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return tt}const K={};K[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(go),At(!1),N(Kf),J(i.CULL_FACE),Yt(Cr);function J(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ft(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function wt(U,it){return d[U]!==it?(i.bindFramebuffer(U,it),d[U]=it,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Et(U,it){let ot=h,pt=!1;if(U){ot=f.get(it),ot===void 0&&(ot=[],f.set(it,ot));const nt=U.textures;if(ot.length!==nt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Mt=nt.length;tt<Mt;tt++)ot[tt]=i.COLOR_ATTACHMENT0+tt;ot.length=nt.length,pt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ot)}function zt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const ue={[ts]:i.FUNC_ADD,[Pg]:i.FUNC_SUBTRACT,[Dg]:i.FUNC_REVERSE_SUBTRACT};ue[Lg]=i.MIN,ue[Ig]=i.MAX;const P={[Ug]:i.ZERO,[Ng]:i.ONE,[Fg]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[Vg]:i.SRC_ALPHA_SATURATE,[zg]:i.DST_COLOR,[Bg]:i.DST_ALPHA,[Og]:i.ONE_MINUS_SRC_COLOR,[wu]:i.ONE_MINUS_SRC_ALPHA,[Hg]:i.ONE_MINUS_DST_COLOR,[kg]:i.ONE_MINUS_DST_ALPHA,[Gg]:i.CONSTANT_COLOR,[Wg]:i.ONE_MINUS_CONSTANT_COLOR,[Xg]:i.CONSTANT_ALPHA,[Yg]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(U,it,ot,pt,nt,tt,Mt,Ot,he,_t){if(U===Cr){p===!0&&(ft(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),U!==Cg){if(U!==m||_t!==T){if((g!==ts||v!==ts)&&(i.blendEquation(i.FUNC_ADD),g=ts,v=ts),_t)switch(U){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFunc(i.ONE,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,S=null,b=null,y.set(0,0,0),R=0,m=U,T=_t}return}nt=nt||it,tt=tt||ot,Mt=Mt||pt,(it!==g||nt!==v)&&(i.blendEquationSeparate(ue[it],ue[nt]),g=it,v=nt),(ot!==x||pt!==M||tt!==S||Mt!==b)&&(i.blendFuncSeparate(P[ot],P[pt],P[tt],P[Mt]),x=ot,M=pt,S=tt,b=Mt),(Ot.equals(y)===!1||he!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,he),y.copy(Ot),R=he),m=U,T=!1}function Lt(U,it){U.side===Zi?ft(i.CULL_FACE):J(i.CULL_FACE);let ot=U.side===Fn;it&&(ot=!ot),At(ot),U.blending===oo&&U.transparent===!1?Yt(Cr):Yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const pt=U.stencilWrite;a.setTest(pt),pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),gt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function N(U){U!==wg?(J(i.CULL_FACE),U!==D&&(U===Kf?i.cullFace(i.BACK):U===Ag?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),D=U}function re(U){U!==I&&(G&&i.lineWidth(U),I=U)}function gt(U,it,ot){U?(J(i.POLYGON_OFFSET_FILL),(B!==it||z!==ot)&&(i.polygonOffset(it,ot),B=it,z=ot)):ft(i.POLYGON_OFFSET_FILL)}function Ht(U){U?J(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function Zt(U){U===void 0&&(U=i.TEXTURE0+V-1),Q!==U&&(i.activeTexture(U),Q=U)}function me(U,it,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+V-1:ot=Q);let pt=L[ot];pt===void 0&&(pt={type:void 0,texture:void 0},L[ot]=pt),(pt.type!==U||pt.texture!==it)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(U,it||K[U]),pt.type=U,pt.texture=it)}function C(){const U=L[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(U){ie.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function Ut(U){Xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Xt.copy(U))}function bt(U,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let pt=ot.get(U);pt===void 0&&(pt=i.getUniformBlockIndex(it,U.name),ot.set(U,pt))}function lt(U,it){const pt=c.get(it).get(U);l.get(it)!==pt&&(i.uniformBlockBinding(it,pt,U.__bindingPointIndex),l.set(it,pt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,L={},d={},f=new WeakMap,h=[],_=null,p=!1,m=null,g=null,x=null,M=null,v=null,S=null,b=null,y=new Se(0,0,0),R=0,T=!1,E=null,D=null,I=null,B=null,z=null,ie.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:ft,bindFramebuffer:wt,drawBuffers:Et,useProgram:zt,setBlending:Yt,setMaterial:Lt,setFlipSided:At,setCullFace:N,setLineWidth:re,setPolygonOffset:gt,setScissorTest:Ht,activeTexture:Zt,bindTexture:me,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:ht,texImage3D:rt,updateUBOMapping:bt,uniformBlockBinding:lt,texStorage2D:st,texStorage3D:Tt,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:vt,scissor:ct,viewport:Ut,reset:Vt}}function z1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,w){return h?new OffscreenCanvas(C,w):Yl("canvas")}function p(C,w,k){let Z=1;const j=me(C);if((j.width>k||j.height>k)&&(Z=k/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(Z*j.width),vt=Math.floor(Z*j.height);d===void 0&&(d=_($,vt));const st=w?_($,vt):d;return st.width=$,st.height=vt,st.getContext("2d").drawImage(C,0,0,$,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+vt+")."),st}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,k,Z,j=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),w===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){const vt=j?Wl:de.getTransfer(Z);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=vt===ye?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,w){let k;return C?w===null||w===xs||w===ga?k=i.DEPTH24_STENCIL8:w===Ji?k=i.DEPTH32F_STENCIL8:w===_a&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xs||w===ga?k=i.DEPTH_COMPONENT24:w===Ji?k=i.DEPTH_COMPONENT32F:w===_a&&(k=i.DEPTH_COMPONENT16),k}function S(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==wi&&C.minFilter!==Ni?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function b(C){const w=C.target;w.removeEventListener("dispose",b),R(w),w.isVideoTexture&&u.delete(w)}function y(C){const w=C.target;w.removeEventListener("dispose",y),E(w)}function R(C){const w=n.get(C);if(w.__webglInit===void 0)return;const k=C.source,Z=f.get(k);if(Z){const j=Z[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(C),Object.keys(Z).length===0&&f.delete(k)}n.remove(C)}function T(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const k=C.source,Z=f.get(k);delete Z[w.__cacheKey],o.memory.textures--}function E(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let j=0;j<w.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=C.textures;for(let Z=0,j=k.length;Z<j;Z++){const $=n.get(k[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(C)}let D=0;function I(){D=0}function B(){const C=D;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function z(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function V(C,w){const k=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,C,w);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function G(C,w){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function q(C,w){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function H(C,w){const k=n.get(C);if(C.version>0&&k.__version!==C.version){J(k,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const Q={[Fu]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Ou]:i.MIRRORED_REPEAT},L={[wi]:i.NEAREST,[nv]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Ni]:i.LINEAR,[Mc]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},ut={[av]:i.NEVER,[dv]:i.ALWAYS,[lv]:i.LESS,[Xm]:i.LEQUAL,[cv]:i.EQUAL,[fv]:i.GEQUAL,[uv]:i.GREATER,[hv]:i.NOTEQUAL};function Ft(C,w){if(w.type===Ji&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ni||w.magFilter===Mc||w.magFilter===Xa||w.magFilter===os||w.minFilter===Ni||w.minFilter===Mc||w.minFilter===Xa||w.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,L[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,L[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wi||w.minFilter!==Xa&&w.minFilter!==os||w.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(C,w){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",b));const Z=w.source;let j=f.get(Z);j===void 0&&(j={},f.set(Z,j));const $=z(w);if($!==C.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[$].usedTimes++;const vt=j[C.__cacheKey];vt!==void 0&&(j[C.__cacheKey].usedTimes--,vt.usedTimes===0&&T(w)),C.__cacheKey=$,C.__webglTexture=j[$].texture}return k}function Xt(C,w,k){return Math.floor(Math.floor(C/k)/w)}function Wt(C,w,k,Z){const $=C.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,Z,w.data);else{$.sort((rt,ct)=>rt.start-ct.start);let vt=0;for(let rt=1;rt<$.length;rt++){const ct=$[vt],Ut=$[rt],bt=ct.start+ct.count,lt=Xt(Ut.start,w.width,4),Vt=Xt(ct.start,w.width,4);Ut.start<=bt+1&&lt===Vt&&Xt(Ut.start+Ut.count-1,w.width,4)===lt?ct.count=Math.max(ct.count,Ut.start+Ut.count-ct.start):(++vt,$[vt]=Ut)}$.length=vt+1;const st=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let rt=0,ct=$.length;rt<ct;rt++){const Ut=$[rt],bt=Math.floor(Ut.start/4),lt=Math.ceil(Ut.count/4),Vt=bt%w.width,U=Math.floor(bt/w.width),it=lt,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Vt,U,it,ot,k,Z,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function K(C,w,k){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);const j=ie(C,w),$=w.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+k);const vt=n.get($);if($.version!==vt.__version||j===!0){e.activeTexture(i.TEXTURE0+k);const st=de.getPrimaries(de.workingColorSpace),Tt=w.colorSpace===xr?null:de.getPrimaries(w.colorSpace),ht=w.colorSpace===xr||st===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let rt=p(w.image,!1,r.maxTextureSize);rt=Zt(w,rt);const ct=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type);let bt=M(w.internalFormat,ct,Ut,w.colorSpace,w.isVideoTexture);Ft(Z,w);let lt;const Vt=w.mipmaps,U=w.isVideoTexture!==!0,it=vt.__version===void 0||j===!0,ot=$.dataReady,pt=S(w,rt);if(w.isDepthTexture)bt=v(w.format===xa,w.type),it&&(U?e.texStorage2D(i.TEXTURE_2D,1,bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,bt,rt.width,rt.height,0,ct,Ut,null));else if(w.isDataTexture)if(Vt.length>0){U&&it&&e.texStorage2D(i.TEXTURE_2D,pt,bt,Vt[0].width,Vt[0].height);for(let nt=0,tt=Vt.length;nt<tt;nt++)lt=Vt[nt],U?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,Ut,lt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,ct,Ut,lt.data);w.generateMipmaps=!1}else U?(it&&e.texStorage2D(i.TEXTURE_2D,pt,bt,rt.width,rt.height),ot&&Wt(w,rt,ct,Ut)):e.texImage2D(i.TEXTURE_2D,0,bt,rt.width,rt.height,0,ct,Ut,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,bt,Vt[0].width,Vt[0].height,rt.depth);for(let nt=0,tt=Vt.length;nt<tt;nt++)if(lt=Vt[nt],w.format!==Ti)if(ct!==null)if(U){if(ot)if(w.layerUpdates.size>0){const Mt=Sd(lt.width,lt.height,w.format,w.type);for(const Ot of w.layerUpdates){const he=lt.data.subarray(Ot*Mt/lt.data.BYTES_PER_ELEMENT,(Ot+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ot,lt.width,lt.height,1,ct,he)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,rt.depth,ct,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,bt,lt.width,lt.height,rt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,rt.depth,ct,Ut,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,bt,lt.width,lt.height,rt.depth,0,ct,Ut,lt.data)}else{U&&it&&e.texStorage2D(i.TEXTURE_2D,pt,bt,Vt[0].width,Vt[0].height);for(let nt=0,tt=Vt.length;nt<tt;nt++)lt=Vt[nt],w.format!==Ti?ct!==null?U?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,Ut,lt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,ct,Ut,lt.data)}else if(w.isDataArrayTexture)if(U){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,bt,rt.width,rt.height,rt.depth),ot)if(w.layerUpdates.size>0){const nt=Sd(rt.width,rt.height,w.format,w.type);for(const tt of w.layerUpdates){const Mt=rt.data.subarray(tt*nt/rt.data.BYTES_PER_ELEMENT,(tt+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,ct,Ut,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ct,Ut,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,rt.width,rt.height,rt.depth,0,ct,Ut,rt.data);else if(w.isData3DTexture)U?(it&&e.texStorage3D(i.TEXTURE_3D,pt,bt,rt.width,rt.height,rt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ct,Ut,rt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,rt.width,rt.height,rt.depth,0,ct,Ut,rt.data);else if(w.isFramebufferTexture){if(it)if(U)e.texStorage2D(i.TEXTURE_2D,pt,bt,rt.width,rt.height);else{let nt=rt.width,tt=rt.height;for(let Mt=0;Mt<pt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,bt,nt,tt,0,ct,Ut,null),nt>>=1,tt>>=1}}else if(Vt.length>0){if(U&&it){const nt=me(Vt[0]);e.texStorage2D(i.TEXTURE_2D,pt,bt,nt.width,nt.height)}for(let nt=0,tt=Vt.length;nt<tt;nt++)lt=Vt[nt],U?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,Ut,lt):e.texImage2D(i.TEXTURE_2D,nt,bt,ct,Ut,lt);w.generateMipmaps=!1}else if(U){if(it){const nt=me(rt);e.texStorage2D(i.TEXTURE_2D,pt,bt,nt.width,nt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Ut,rt)}else e.texImage2D(i.TEXTURE_2D,0,bt,ct,Ut,rt);m(w)&&g(Z),vt.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function J(C,w,k){if(w.image.length!==6)return;const Z=ie(C,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const $=n.get(j);if(j.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);const vt=de.getPrimaries(de.workingColorSpace),st=w.colorSpace===xr?null:de.getPrimaries(w.colorSpace),Tt=w.colorSpace===xr||vt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ht=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,ct=[];for(let tt=0;tt<6;tt++)!ht&&!rt?ct[tt]=p(w.image[tt],!0,r.maxCubemapSize):ct[tt]=rt?w.image[tt].image:w.image[tt],ct[tt]=Zt(w,ct[tt]);const Ut=ct[0],bt=s.convert(w.format,w.colorSpace),lt=s.convert(w.type),Vt=M(w.internalFormat,bt,lt,w.colorSpace),U=w.isVideoTexture!==!0,it=$.__version===void 0||Z===!0,ot=j.dataReady;let pt=S(w,Ut);Ft(i.TEXTURE_CUBE_MAP,w);let nt;if(ht){U&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Vt,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){nt=ct[tt].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){const Ot=nt[Mt];w.format!==Ti?bt!==null?U?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Vt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,Ot.width,Ot.height,bt,lt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Vt,Ot.width,Ot.height,0,bt,lt,Ot.data)}}}else{if(nt=w.mipmaps,U&&it){nt.length>0&&pt++;const tt=me(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Vt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ct[tt].width,ct[tt].height,bt,lt,ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,ct[tt].width,ct[tt].height,0,bt,lt,ct[tt].data);for(let Mt=0;Mt<nt.length;Mt++){const he=nt[Mt].image[tt].image;U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,he.width,he.height,bt,lt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Vt,he.width,he.height,0,bt,lt,he.data)}}else{U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt,lt,ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,bt,lt,ct[tt]);for(let Mt=0;Mt<nt.length;Mt++){const Ot=nt[Mt];U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,bt,lt,Ot.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Vt,bt,lt,Ot.image[tt])}}}m(w)&&g(i.TEXTURE_CUBE_MAP),$.__version=j.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ft(C,w,k,Z,j,$){const vt=s.convert(k.format,k.colorSpace),st=s.convert(k.type),Tt=M(k.internalFormat,vt,st,k.colorSpace),ht=n.get(w),rt=n.get(k);if(rt.__renderTarget=w,!ht.__hasExternalTextures){const ct=Math.max(1,w.width>>$),Ut=Math.max(1,w.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,$,Tt,ct,Ut,w.depth,0,vt,st,null):e.texImage2D(j,$,Tt,ct,Ut,0,vt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,rt.__webglTexture,0,re(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,rt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(C,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const Z=w.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=v(w.stencilBuffer,j),vt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=re(w);gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,$,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{const Z=w.textures;for(let j=0;j<Z.length;j++){const $=Z[j],vt=s.convert($.format,$.colorSpace),st=s.convert($.type),Tt=M($.internalFormat,vt,st,$.colorSpace),ht=re(w);k&&gt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Tt,w.width,w.height):gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const j=Z.__webglTexture,$=re(w);if(w.depthTexture.format===va)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===xa)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function zt(C){const w=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=Z}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=C.texture.mipmaps;Z&&Z.length>0?Et(w.__webglFramebuffer[0],C):Et(w.__webglFramebuffer,C)}else if(k){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),wt(w.__webglDepthbuffer[Z],C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),wt(w.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,w,k){const Z=n.get(C);w!==void 0&&ft(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&zt(C)}function P(C){const w=C.texture,k=n.get(C),Z=n.get(w);C.addEventListener("dispose",y);const j=C.textures,$=C.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[st]=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)k.__webglFramebuffer[st][Tt]=i.createFramebuffer()}else k.__webglFramebuffer[st]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)k.__webglFramebuffer[st]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(vt)for(let st=0,Tt=j.length;st<Tt;st++){const ht=n.get(j[st]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let st=0;st<j.length;st++){const Tt=j[st];k.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[st]);const ht=s.convert(Tt.format,Tt.colorSpace),rt=s.convert(Tt.type),ct=M(Tt.internalFormat,ht,rt,Tt.colorSpace,C.isXRRenderTarget===!0),Ut=re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,k.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)ft(k.__webglFramebuffer[st][Tt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt);else ft(k.__webglFramebuffer[st],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(w)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let st=0,Tt=j.length;st<Tt;st++){const ht=j[st],rt=n.get(ht);let ct=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,rt.__webglTexture),Ft(ct,ht),ft(k.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+st,ct,0),m(ht)&&g(ct)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Z.__webglTexture),Ft(st,w),w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)ft(k.__webglFramebuffer[Tt],C,w,i.COLOR_ATTACHMENT0,st,Tt);else ft(k.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,st,0);m(w)&&g(st),e.unbindTexture()}C.depthBuffer&&zt(C)}function Yt(C){const w=C.textures;for(let k=0,Z=w.length;k<Z;k++){const j=w[k];if(m(j)){const $=x(C),vt=n.get(j).__webglTexture;e.bindTexture($,vt),g($),e.unbindTexture()}}}const Lt=[],At=[];function N(C){if(C.samples>0){if(gt(C)===!1){const w=C.textures,k=C.width,Z=C.height;let j=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),st=w.length>1;if(st)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const Tt=C.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);const rt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,j,i.NEAREST),l===!0&&(Lt.length=0,At.length=0,Lt.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Lt.push($),At.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,At)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);const rt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function re(C){return Math.min(r.maxSamples,C.samples)}function gt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ht(C){const w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Zt(C,w){const k=C.colorSpace,Z=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Mo&&k!==xr&&(de.getTransfer(k)===ye?(Z!==Ti||j!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=ue,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=gt}function H1(i,t){function e(n,r=xr){let s;const o=de.getTransfer(r);if(n===or)return i.UNSIGNED_BYTE;if(n===jh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===km)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Om)return i.BYTE;if(n===Bm)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===Zh)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===Aa)return i.HALF_FLOAT;if(n===Hm)return i.ALPHA;if(n===Vm)return i.RGB;if(n===Ti)return i.RGBA;if(n===va)return i.DEPTH_COMPONENT;if(n===xa)return i.DEPTH_STENCIL;if(n===Gm)return i.RED;if(n===Qh)return i.RED_INTEGER;if(n===Wm)return i.RG;if(n===tf)return i.RG_INTEGER;if(n===ef)return i.RGBA_INTEGER;if(n===Rl||n===Cl||n===Pl||n===Dl)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bu||n===ku||n===zu||n===Hu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vu||n===Gu||n===Wu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vu||n===Gu)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xu||n===Yu||n===qu||n===$u||n===Ku||n===Zu||n===ju||n===Ju||n===Qu||n===th||n===eh||n===nh||n===ih||n===rh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ku)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sh||n===oh||n===ah)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===sh)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===uh||n===hh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class W1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new s_(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new lr({vertexShader:V1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qi(new tc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends yo{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,_=null;const p=typeof XRWebGLBinding<"u",m=new W1,g={},x=e.getContextAttributes();let M=null,v=null;const S=[],b=[],y=new _e;let R=null;const T=new fi;T.viewport=new We;const E=new fi;E.viewport=new We;const D=[T,E],I=new fx;let B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=S[K];return J===void 0&&(J=new Hc,S[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=S[K];return J===void 0&&(J=new Hc,S[K]=J),J.getGripSpace()},this.getHand=function(K){let J=S[K];return J===void 0&&(J=new Hc,S[K]=J),J.getHandSpace()};function V(K){const J=b.indexOf(K.inputSource);if(J===-1)return;const ft=S[J];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||o),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",q);for(let K=0;K<S.length;K++){const J=b[K];J!==null&&(b[K]=null,S[K].disconnect(J))}B=null,z=null,m.reset();for(const K in g)delete g[K];t.setRenderTarget(M),h=null,f=null,d=null,r=null,v=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,wt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?xa:va,wt=x.stencil?ga:xs);const zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ms(f.textureWidth,f.textureHeight,{format:Ti,type:or,depthTexture:new r_(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ms(h.framebufferWidth,h.framebufferHeight,{format:Ti,type:or,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Wt.setContext(r),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let J=0;J<K.removed.length;J++){const ft=K.removed[J],wt=b.indexOf(ft);wt>=0&&(b[wt]=null,S[wt].disconnect(ft))}for(let J=0;J<K.added.length;J++){const ft=K.added[J];let wt=b.indexOf(ft);if(wt===-1){for(let zt=0;zt<S.length;zt++)if(zt>=b.length){b.push(ft),wt=zt;break}else if(b[zt]===null){b[zt]=ft,wt=zt;break}if(wt===-1)break}const Et=S[wt];Et&&Et.connect(ft)}}const H=new Y,Q=new Y;function L(K,J,ft){H.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(ft.matrixWorld);const wt=H.distanceTo(Q),Et=J.projectionMatrix.elements,zt=ft.projectionMatrix.elements,ue=Et[14]/(Et[10]-1),P=Et[14]/(Et[10]+1),Yt=(Et[9]+1)/Et[5],Lt=(Et[9]-1)/Et[5],At=(Et[8]-1)/Et[0],N=(zt[8]+1)/zt[0],re=ue*At,gt=ue*N,Ht=wt/(-At+N),Zt=Ht*-At;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(Ht),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const me=ue+Ht,C=P+Ht,w=re-Zt,k=gt+(wt-Zt),Z=Yt*P/C*me,j=Lt*P/C*me;K.projectionMatrix.makePerspective(w,k,Z,j,me,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ut(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let J=K.near,ft=K.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),I.near=E.near=T.near=J,I.far=E.far=T.far=ft,(B!==I.near||z!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,z=I.far),I.layers.mask=K.layers.mask|6,T.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const wt=K.parent,Et=I.cameras;ut(I,wt);for(let zt=0;zt<Et.length;zt++)ut(Et[zt],wt);Et.length===2?L(I,T,E):I.projectionMatrix.copy(T.projectionMatrix),Ft(K,I,wt)};function Ft(K,J,ft){ft===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let ie=null;function Xt(K,J){if(u=J.getViewerPose(c||o),_=J,u!==null){const ft=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let wt=!1;ft.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let P=0;P<ft.length;P++){const Yt=ft[P];let Lt=null;if(h!==null)Lt=h.getViewport(Yt);else{const N=d.getViewSubImage(f,Yt);Lt=N.viewport,P===0&&(t.setRenderTargetTextures(v,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(v))}let At=D[P];At===void 0&&(At=new fi,At.layers.enable(P),At.viewport=new We,D[P]=At),At.matrix.fromArray(Yt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Yt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),P===0&&(I.matrix.copy(At.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(At)}const Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){d=n.getBinding();const P=d.getDepthInformation(ft[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Et&&Et.includes("camera-access")&&p){t.state.unbindTexture(),d=n.getBinding();for(let P=0;P<ft.length;P++){const Yt=ft[P].camera;if(Yt){let Lt=g[Yt];Lt||(Lt=new s_,g[Yt]=Lt);const At=d.getCameraImage(Yt);Lt.sourceTexture=At}}}}for(let ft=0;ft<S.length;ft++){const wt=b[ft],Et=S[ft];wt!==null&&Et!==void 0&&Et.update(wt,J,c||o)}ie&&ie(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const Wt=new o_;Wt.setAnimationLoop(Xt),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}}const $r=new ar,Y1=new Ke;function q1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,t_(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,x,M,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),_(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),p(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,$r.copy(v),$r.x*=-1,$r.y*=-1,$r.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler($r)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=r[x.id];v===void 0&&(_(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));const S=M.program;n.updateUBOMapping(x,S);const b=t.render.frame;s[x.id]!==b&&(f(x),s[x.id]=b)}function u(x){const M=d();x.__bindingPointIndex=M;const v=i.createBuffer(),S=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,y=v.length;b<y;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,E=R.length;T<E;T++){const D=R[T];if(h(D,b,T,S)===!0){const I=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let V=0;V<B.length;V++){const G=B[V],q=p(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+z,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,z),z+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,v,S){const b=x.value,y=M+"_"+v;if(S[y]===void 0)return typeof b=="number"||typeof b=="boolean"?S[y]=b:S[y]=b.clone(),!0;{const R=S[y];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[y]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function _(x){const M=x.uniforms;let v=0;const S=16;for(let y=0,R=M.length;y<R;y++){const T=Array.isArray(M[y])?M[y]:[M[y]];for(let E=0,D=T.length;E<D;E++){const I=T[E],B=Array.isArray(I.value)?I.value:[I.value];for(let z=0,V=B.length;z<V;z++){const G=B[z],q=p(G),H=v%S,Q=H%q.boundary,L=H+Q;v+=Q,L!==0&&S-L<q.storage&&(v+=S-L),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=q.storage}}}const b=v%S;return b>0&&(v+=S-b),x.__size=v,x.__cache={},this}function p(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}class K1{constructor(t={}){const{canvas:e=Dv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const _=new Uint32Array(4),p=new Int32Array(4);let m=null,g=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=li;let b=0,y=0,R=null,T=-1,E=null;const D=new We,I=new We;let B=null;const z=new Se(0);let V=0,G=e.width,q=e.height,H=1,Q=null,L=null;const ut=new We(0,0,G,q),Ft=new We(0,0,G,q);let ie=!1;const Xt=new i_;let Wt=!1,K=!1;const J=new Ke,ft=new Y,wt=new We,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function ue(){return R===null?H:1}let P=n;function Yt(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){const F="webgl2";if(P=Yt(F,A),P===null)throw Yt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Lt,At,N,re,gt,Ht,Zt,me,C,w,k,Z,j,$,vt,st,Tt,ht,rt,ct,Ut,bt,lt,Vt;function U(){Lt=new sy(P),Lt.init(),bt=new H1(P,Lt),At=new JS(P,Lt,t,bt),N=new k1(P,Lt),At.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),re=new ly(P),gt=new w1,Ht=new z1(P,Lt,N,gt,At,bt,re),Zt=new ty(v),me=new ry(v),C=new px(P),lt=new ZS(P,C),w=new oy(P,C,re,lt),k=new uy(P,w,C,re),rt=new cy(P,At,Ht),st=new QS(gt),Z=new b1(v,Zt,me,Lt,At,lt,st),j=new q1(v,gt),$=new R1,vt=new U1(Lt),ht=new KS(v,Zt,me,N,k,h,l),Tt=new O1(v,k,At),Vt=new $1(P,re,At,N),ct=new jS(P,Lt,re),Ut=new ay(P,Lt,re),re.programs=Z.programs,v.capabilities=At,v.extensions=Lt,v.properties=gt,v.renderLists=$,v.shadowMap=Tt,v.state=N,v.info=re}U();const it=new X1(v,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(G,q,!1))},this.getSize=function(A){return A.set(G,q)},this.setSize=function(A,F,W=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,q=F,e.width=Math.floor(A*H),e.height=Math.floor(F*H),W===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(G*H,q*H).floor()},this.setDrawingBufferSize=function(A,F,W){G=A,q=F,H=W,e.width=Math.floor(A*W),e.height=Math.floor(F*W),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,F,W,X){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,F,W,X),N.viewport(D.copy(ut).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,F,W,X){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,F,W,X),N.scissor(I.copy(Ft).multiplyScalar(H).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){N.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,W=!0){let X=0;if(A){let O=!1;if(R!==null){const et=R.texture.format;O=et===ef||et===tf||et===Qh}if(O){const et=R.texture.type,at=et===or||et===xs||et===_a||et===ga||et===jh||et===Jh,St=ht.getClearColor(),xt=ht.getClearAlpha(),Nt=St.r,Dt=St.g,Pt=St.b;at?(_[0]=Nt,_[1]=Dt,_[2]=Pt,_[3]=xt,P.clearBufferuiv(P.COLOR,0,_)):(p[0]=Nt,p[1]=Dt,p[2]=Pt,p[3]=xt,P.clearBufferiv(P.COLOR,0,p))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ht.dispose(),$.dispose(),vt.dispose(),gt.dispose(),Zt.dispose(),me.dispose(),k.dispose(),lt.dispose(),Vt.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Kt),it.removeEventListener("sessionend",dt),Bt.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=re.autoReset,F=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,O=Tt.type;U(),re.autoReset=A,Tt.enabled=F,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=O}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const F=A.target;F.removeEventListener("dispose",tt),Mt(F)}function Mt(A){Ot(A),gt.remove(A)}function Ot(A){const F=gt.get(A).programs;F!==void 0&&(F.forEach(function(W){Z.releaseProgram(W)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,W,X,O,et){F===null&&(F=Et);const at=O.isMesh&&O.matrixWorld.determinant()<0,St=ve(A,F,W,X,O);N.setMaterial(X,at);let xt=W.index,Nt=1;if(X.wireframe===!0){if(xt=w.getWireframeAttribute(W),xt===void 0)return;Nt=2}const Dt=W.drawRange,Pt=W.attributes.position;let jt=Dt.start*Nt,ae=(Dt.start+Dt.count)*Nt;et!==null&&(jt=Math.max(jt,et.start*Nt),ae=Math.min(ae,(et.start+et.count)*Nt)),xt!==null?(jt=Math.max(jt,0),ae=Math.min(ae,xt.count)):Pt!=null&&(jt=Math.max(jt,0),ae=Math.min(ae,Pt.count));const ke=ae-jt;if(ke<0||ke===1/0)return;lt.setup(O,X,St,W,xt);let De,be=ct;if(xt!==null&&(De=C.get(xt),be=Ut,be.setIndex(De)),O.isMesh)X.wireframe===!0?(N.setLineWidth(X.wireframeLinewidth*ue()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(O.isLine){let kt=X.linewidth;kt===void 0&&(kt=1),N.setLineWidth(kt*ue()),O.isLineSegments?be.setMode(P.LINES):O.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else O.isPoints?be.setMode(P.POINTS):O.isSprite&&be.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))be.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,Ue=O._multiDrawCounts,fe=O._multiDrawCount,Hn=xt?C.get(xt).bytesPerElement:1,Ts=gt.get(X).currentProgram.getUniforms();for(let Vn=0;Vn<fe;Vn++)Ts.setValue(P,"_gl_DrawID",Vn),be.render(kt[Vn]/Hn,Ue[Vn])}else if(O.isInstancedMesh)be.renderInstances(jt,ke,O.count);else if(W.isInstancedBufferGeometry){const kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ue=Math.min(W.instanceCount,kt);be.renderInstances(jt,ke,Ue)}else be.render(jt,ke)};function he(A,F,W){A.transparent===!0&&A.side===Zi&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,Ve(A,F,W),A.side=Or,A.needsUpdate=!0,Ve(A,F,W),A.side=Zi):Ve(A,F,W)}this.compile=function(A,F,W=null){W===null&&(W=A),g=vt.get(W),g.init(F),M.push(g),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),A!==W&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),g.setupLights();const X=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let at=0;at<et.length;at++){const St=et[at];he(St,W,O),X.add(St)}else he(et,W,O),X.add(et)}),g=M.pop(),X},this.compileAsync=function(A,F,W=null){const X=this.compile(A,F,W);return new Promise(O=>{function et(){if(X.forEach(function(at){gt.get(at).currentProgram.isReady()&&X.delete(at)}),X.size===0){O(A);return}setTimeout(et,10)}Lt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let _t=null;function Ct(A){_t&&_t(A)}function Kt(){Bt.stop()}function dt(){Bt.start()}const Bt=new o_;Bt.setAnimationLoop(Ct),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(A){_t=A,it.setAnimationLoop(A),A===null?Bt.stop():Bt.start()},it.addEventListener("sessionstart",Kt),it.addEventListener("sessionend",dt),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),g=vt.get(A,M.length),g.init(F),M.push(g),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xt.setFromProjectionMatrix(J,Fi,F.reversedDepth),K=this.localClippingEnabled,Wt=st.init(this.clippingPlanes,K),m=$.get(A,x.length),m.init(),x.push(m),it.enabled===!0&&it.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&It(et,F,-1/0,v.sortObjects)}It(A,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,L),zt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,zt&&ht.addToRenderList(m,A),this.info.render.frame++,Wt===!0&&st.beginShadows();const W=g.state.shadowsArray;Tt.render(W,A,F),Wt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(g.setupLights(),F.isArrayCamera){const et=F.cameras;if(O.length>0)for(let at=0,St=et.length;at<St;at++){const xt=et[at];He(X,O,A,xt)}zt&&ht.render(A);for(let at=0,St=et.length;at<St;at++){const xt=et[at];qt(m,A,xt,xt.viewport)}}else O.length>0&&He(X,O,A,F),zt&&ht.render(A),qt(m,A,F);R!==null&&y===0&&(Ht.updateMultisampleRenderTarget(R),Ht.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),lt.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(g=M[M.length-1],Wt===!0&&st.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function It(A,F,W,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xt.intersectsSprite(A)){X&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const at=k.update(A),St=A.material;St.visible&&m.push(A,at,St,W,wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xt.intersectsObject(A))){const at=k.update(A),St=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),wt.copy(at.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(St)){const xt=at.groups;for(let Nt=0,Dt=xt.length;Nt<Dt;Nt++){const Pt=xt[Nt],jt=St[Pt.materialIndex];jt&&jt.visible&&m.push(A,at,jt,W,wt.z,Pt)}}else St.visible&&m.push(A,at,St,W,wt.z,null)}}const et=A.children;for(let at=0,St=et.length;at<St;at++)It(et[at],F,W,X)}function qt(A,F,W,X){const O=A.opaque,et=A.transmissive,at=A.transparent;g.setupLightsView(W),Wt===!0&&st.setGlobalState(v.clippingPlanes,W),X&&N.viewport(D.copy(X)),O.length>0&&Qt(O,F,W),et.length>0&&Qt(et,F,W),at.length>0&&Qt(at,F,W),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function He(A,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Ms(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?Aa:or,minFilter:os,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const et=g.state.transmissionRenderTarget[X.id],at=X.viewport||D;et.setSize(at.z*v.transmissionResolutionScale,at.w*v.transmissionResolutionScale);const St=v.getRenderTarget(),xt=v.getActiveCubeFace(),Nt=v.getActiveMipmapLevel();v.setRenderTarget(et),v.getClearColor(z),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),zt&&ht.render(W);const Dt=v.toneMapping;v.toneMapping=Pr;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),Wt===!0&&st.setGlobalState(v.clippingPlanes,X),Qt(A,W,X),Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ae=0,ke=F.length;ae<ke;ae++){const De=F[ae],be=De.object,kt=De.geometry,Ue=De.material,fe=De.group;if(Ue.side===Zi&&be.layers.test(X.layers)){const Hn=Ue.side;Ue.side=Fn,Ue.needsUpdate=!0,Le(be,W,X,kt,Ue,fe),Ue.side=Hn,Ue.needsUpdate=!0,jt=!0}}jt===!0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et))}v.setRenderTarget(St,xt,Nt),v.setClearColor(z,V),Pt!==void 0&&(X.viewport=Pt),v.toneMapping=Dt}function Qt(A,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,et=A.length;O<et;O++){const at=A[O],St=at.object,xt=at.geometry,Nt=at.group;let Dt=at.material;Dt.allowOverride===!0&&X!==null&&(Dt=X),St.layers.test(W.layers)&&Le(St,F,W,xt,Dt,Nt)}}function Le(A,F,W,X,O,et){A.onBeforeRender(v,F,W,X,O,et),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,F,W,X,A,et),O.transparent===!0&&O.side===Zi&&O.forceSinglePass===!1?(O.side=Fn,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,A,et),O.side=Or,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,A,et),O.side=Zi):v.renderBufferDirect(W,F,X,O,A,et),A.onAfterRender(v,F,W,X,O,et)}function Ve(A,F,W){F.isScene!==!0&&(F=Et);const X=gt.get(A),O=g.state.lights,et=g.state.shadowsArray,at=O.state.version,St=Z.getParameters(A,O.state,et,F,W),xt=Z.getProgramCacheKey(St);let Nt=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?me:Zt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",tt),Nt=new Map,X.programs=Nt);let Dt=Nt.get(xt);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===at)return Te(A,St),Dt}else St.uniforms=Z.getUniforms(A),A.onBeforeCompile(St,v),Dt=Z.acquireProgram(St,xt),Nt.set(xt,Dt),X.uniforms=St.uniforms;const Pt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=st.uniform),Te(A,St),X.needsLights=Pe(A),X.lightsStateVersion=at,X.needsLights&&(Pt.ambientLightColor.value=O.state.ambient,Pt.lightProbe.value=O.state.probe,Pt.directionalLights.value=O.state.directional,Pt.directionalLightShadows.value=O.state.directionalShadow,Pt.spotLights.value=O.state.spot,Pt.spotLightShadows.value=O.state.spotShadow,Pt.rectAreaLights.value=O.state.rectArea,Pt.ltc_1.value=O.state.rectAreaLTC1,Pt.ltc_2.value=O.state.rectAreaLTC2,Pt.pointLights.value=O.state.point,Pt.pointLightShadows.value=O.state.pointShadow,Pt.hemisphereLights.value=O.state.hemi,Pt.directionalShadowMap.value=O.state.directionalShadowMap,Pt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pt.spotShadowMap.value=O.state.spotShadowMap,Pt.spotLightMatrix.value=O.state.spotLightMatrix,Pt.spotLightMap.value=O.state.spotLightMap,Pt.pointShadowMap.value=O.state.pointShadowMap,Pt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Dt,X.uniformsList=null,Dt}function Ce(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Ll.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Te(A,F){const W=gt.get(A);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function ve(A,F,W,X,O){F.isScene!==!0&&(F=Et),Ht.resetTextureUnits();const et=F.fog,at=X.isMeshStandardMaterial?F.environment:null,St=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Mo,xt=(X.isMeshStandardMaterial?me:Zt).get(X.envMap||at),Nt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Dt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,ae=!!W.morphAttributes.color;let ke=Pr;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ke=v.toneMapping);const De=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,be=De!==void 0?De.length:0,kt=gt.get(X),Ue=g.state.lights;if(Wt===!0&&(K===!0||A!==E)){const Mn=A===E&&X.id===T;st.setState(X,A,Mn)}let fe=!1;X.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ue.state.version||kt.outputColorSpace!==St||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==xt||X.fog===!0&&kt.fog!==et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==Nt||kt.vertexTangents!==Dt||kt.morphTargets!==Pt||kt.morphNormals!==jt||kt.morphColors!==ae||kt.toneMapping!==ke||kt.morphTargetsCount!==be)&&(fe=!0):(fe=!0,kt.__version=X.version);let Hn=kt.currentProgram;fe===!0&&(Hn=Ve(X,F,O));let Ts=!1,Vn=!1,wo=!1;const Ne=Hn.getUniforms(),ri=kt.uniforms;if(N.useProgram(Hn.program)&&(Ts=!0,Vn=!0,wo=!0),X.id!==T&&(T=X.id,Vn=!0),Ts||E!==A){N.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ne.setValue(P,"projectionMatrix",A.projectionMatrix),Ne.setValue(P,"viewMatrix",A.matrixWorldInverse);const Cn=Ne.map.cameraPosition;Cn!==void 0&&Cn.setValue(P,ft.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&Ne.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ne.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Vn=!0,wo=!0)}if(O.isSkinnedMesh){Ne.setOptional(P,O,"bindMatrix"),Ne.setOptional(P,O,"bindMatrixInverse");const Mn=O.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ne.setValue(P,"boneTexture",Mn.boneTexture,Ht))}O.isBatchedMesh&&(Ne.setOptional(P,O,"batchingTexture"),Ne.setValue(P,"batchingTexture",O._matricesTexture,Ht),Ne.setOptional(P,O,"batchingIdTexture"),Ne.setValue(P,"batchingIdTexture",O._indirectTexture,Ht),Ne.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Ne.setValue(P,"batchingColorTexture",O._colorsTexture,Ht));const si=W.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&rt.update(O,W,Hn),(Vn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,Ne.setValue(P,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ri.envMap.value=xt,ri.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(ri.envMapIntensity.value=F.environmentIntensity),Vn&&(Ne.setValue(P,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&zn(ri,wo),et&&X.fog===!0&&j.refreshFogUniforms(ri,et),j.refreshMaterialUniforms(ri,X,H,q,g.state.transmissionRenderTarget[A.id]),Ll.upload(P,Ce(kt),ri,Ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ll.upload(P,Ce(kt),ri,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ne.setValue(P,"center",O.center),Ne.setValue(P,"modelViewMatrix",O.modelViewMatrix),Ne.setValue(P,"normalMatrix",O.normalMatrix),Ne.setValue(P,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Mn=X.uniformsGroups;for(let Cn=0,sc=Mn.length;Cn<sc;Cn++){const zr=Mn[Cn];Vt.update(zr,Hn),Vt.bind(zr,Hn)}}return Hn}function zn(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Pe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,W){const X=gt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),gt.get(A.texture).__webglTexture=F,gt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const W=gt.get(A);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const xn=P.createFramebuffer();this.setRenderTarget=function(A,F=0,W=0){R=A,b=F,y=W;let X=!0,O=null,et=!1,at=!1;if(A){const xt=gt.get(A);if(xt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(xt.__hasExternalTextures)Ht.rebindTextures(A,gt.get(A.texture).__webglTexture,gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Pt=A.depthTexture;if(xt.__boundDepthTexture!==Pt){if(Pt!==null&&gt.has(Pt)&&(A.width!==Pt.image.width||A.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}const Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(at=!0);const Dt=gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?O=Dt[F][W]:O=Dt[F],et=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?O=gt.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[W]:O=Dt,D.copy(A.viewport),I.copy(A.scissor),B=A.scissorTest}else D.copy(ut).multiplyScalar(H).floor(),I.copy(Ft).multiplyScalar(H).floor(),B=ie;if(W!==0&&(O=xn),N.bindFramebuffer(P.FRAMEBUFFER,O)&&X&&N.drawBuffers(A,O),N.viewport(D),N.scissor(I),N.setScissorTest(B),et){const xt=gt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,W)}else if(at){const xt=F;for(let Nt=0;Nt<A.textures.length;Nt++){const Dt=gt.get(A.textures[Nt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Nt,Dt.__webglTexture,W,xt)}}else if(A!==null&&W!==0){const xt=gt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xt.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(A,F,W,X,O,et,at,St=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&at!==void 0&&(xt=xt[at]),xt){N.bindFramebuffer(P.FRAMEBUFFER,xt);try{const Nt=A.textures[St],Dt=Nt.format,Pt=Nt.type;if(!At.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+St),P.readPixels(F,W,X,O,bt.convert(Dt),bt.convert(Pt),et))}finally{const Nt=R!==null?gt.get(R).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,F,W,X,O,et,at,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&at!==void 0&&(xt=xt[at]),xt)if(F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O){N.bindFramebuffer(P.FRAMEBUFFER,xt);const Nt=A.textures[St],Dt=Nt.format,Pt=Nt.type;if(!At.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+St),P.readPixels(F,W,X,O,bt.convert(Dt),bt.convert(Pt),0);const ae=R!==null?gt.get(R).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,ae);const ke=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lv(P,ke,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(jt),P.deleteSync(ke),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,W=0){const X=Math.pow(2,-W),O=Math.floor(A.image.width*X),et=Math.floor(A.image.height*X),at=F!==null?F.x:0,St=F!==null?F.y:0;Ht.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,at,St,O,et),N.unbindTexture()};const ii=P.createFramebuffer(),Ze=P.createFramebuffer();this.copyTextureToTexture=function(A,F,W=null,X=null,O=0,et=null){et===null&&(O!==0?(Sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let at,St,xt,Nt,Dt,Pt,jt,ae,ke;const De=A.isCompressedTexture?A.mipmaps[et]:A.image;if(W!==null)at=W.max.x-W.min.x,St=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Dt=W.min.y,Pt=W.isBox3?W.min.z:0;else{const si=Math.pow(2,-O);at=Math.floor(De.width*si),St=Math.floor(De.height*si),A.isDataArrayTexture?xt=De.depth:A.isData3DTexture?xt=Math.floor(De.depth*si):xt=1,Nt=0,Dt=0,Pt=0}X!==null?(jt=X.x,ae=X.y,ke=X.z):(jt=0,ae=0,ke=0);const be=bt.convert(F.format),kt=bt.convert(F.type);let Ue;F.isData3DTexture?(Ht.setTexture3D(F,0),Ue=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),Ue=P.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const fe=P.getParameter(P.UNPACK_ROW_LENGTH),Hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ts=P.getParameter(P.UNPACK_SKIP_PIXELS),Vn=P.getParameter(P.UNPACK_SKIP_ROWS),wo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,De.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,De.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pt);const Ne=A.isDataArrayTexture||A.isData3DTexture,ri=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const si=gt.get(A),Mn=gt.get(F),Cn=gt.get(si.__renderTarget),sc=gt.get(Mn.__renderTarget);N.bindFramebuffer(P.READ_FRAMEBUFFER,Cn.__webglFramebuffer),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let zr=0;zr<xt;zr++)Ne&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(A).__webglTexture,O,Pt+zr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(F).__webglTexture,et,ke+zr)),P.blitFramebuffer(Nt,Dt,at,St,jt,ae,at,St,P.DEPTH_BUFFER_BIT,P.NEAREST);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||gt.has(A)){const si=gt.get(A),Mn=gt.get(F);N.bindFramebuffer(P.READ_FRAMEBUFFER,ii),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ze);for(let Cn=0;Cn<xt;Cn++)Ne?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,si.__webglTexture,O,Pt+Cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,si.__webglTexture,O),ri?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,et,ke+Cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,et),O!==0?P.blitFramebuffer(Nt,Dt,at,St,jt,ae,at,St,P.COLOR_BUFFER_BIT,P.NEAREST):ri?P.copyTexSubImage3D(Ue,et,jt,ae,ke+Cn,Nt,Dt,at,St):P.copyTexSubImage2D(Ue,et,jt,ae,Nt,Dt,at,St);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ri?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ue,et,jt,ae,ke,at,St,xt,be,kt,De.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,et,jt,ae,ke,at,St,xt,be,De.data):P.texSubImage3D(Ue,et,jt,ae,ke,at,St,xt,be,kt,De):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,jt,ae,at,St,be,kt,De.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,jt,ae,De.width,De.height,be,De.data):P.texSubImage2D(P.TEXTURE_2D,et,jt,ae,at,St,be,kt,De);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ts),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wo),et===0&&F.generateMipmaps&&P.generateMipmap(Ue),N.unbindTexture()},this.initRenderTarget=function(A){gt.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),N.unbindTexture()},this.resetState=function(){b=0,y=0,R=null,N.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Z1=`
vec3 flow(vec3 p, float t){
  return vec3(sin(p.y*.9 + t*.31) + sin(p.z*1.7 - t*.23)*.5,
              sin(p.z*.8 - t*.27) + sin(p.x*1.5 + t*.19)*.5,
              sin(p.x*.7 + t*.29) + sin(p.y*1.9 - t*.21)*.5);
}`,j1=(i,t,e,n)=>[Math.sin(t*.9+n*.31)+Math.sin(e*1.7-n*.23)*.5,Math.sin(e*.8-n*.27)+Math.sin(i*1.5+n*.19)*.5,Math.sin(i*.7+n*.29)+Math.sin(t*1.9-n*.21)*.5],J1=`
attribute vec3 aTo; attribute vec3 aMid; attribute vec3 aCol; attribute vec3 aColTo; attribute float aR; attribute float aD; attribute vec4 aMo;
uniform float uP, uTime, uSize, uPx, uMR, uSpin, uDoubt, uFade, uVel, uAudio, uOnset, uRise, uMoRate, uHold, uBurst;
uniform vec2 uMouse, uBurstAt;
varying vec3 vC; varying float vA;
${Z1}
vec3 motion(vec4 m, float t){
  if (m.w < 0.) return vec3(0.);
  if (m.w < 10.) return m.xyz*sin(t*uMoRate + m.w);
  if (m.w < 20.) return m.xyz*fract(t*uMoRate*.35 + m.w);
  return vec3(0.);
}
void main(){
  float d = aR*.38 + aD*.22;                       // late deciders start late
  float k = clamp((uP - d) / (1. - d), 0., 1.);
  k = clamp(k + sin(uTime*1.7 + aR*31.)*.12*k*(1.-k)*4.*uDoubt, 0., 1.); // step, doubt, step again
  float e = k*k*(3.-2.*k), ie = 1.-e, mid = 4.*e*ie;
  vec3 pos = ie*ie*position + 2.*ie*e*aMid + e*e*aTo;
  vec3 f = flow(pos*.45 + aR*.6, uTime);
  pos += f*(mid*.55 + .025 + uDoubt*.08*ie);
  pos += f*smoothstep(.92, 1., aD)*(.5 + .5*sin(uTime*.6 + aR*50.))*.7; // the ones who never quite agree
  pos += motion(aMo, uTime)*e;                                          // the shape's own life: pistons, exhaust, ripples
  pos.y += step(10., aMo.w)*uRise*e;                                    // lift-off
  pos += normalize(pos + 1e-4)*uOnset*.12*aR;                           // each note nudges the field outward
  float c = cos(uSpin), s = sin(uSpin);
  pos.xz = mat2(c, -s, s, c)*pos.xz;
  vec2 dm = pos.xy - uMouse; float fm = smoothstep(uMR, 0., length(dm))*(1. - uHold);
  pos.xy += normalize(dm + 1e-4)*fm*.6; pos.z += fm*.8;
  // hold: the dots conspire toward you, circling as they come
  vec2 toM = uMouse - pos.xy; float near = smoothstep(5.5, 0., length(toM))*uHold;
  pos.xy += toM*near*(.55 + .4*aR) + vec2(-toM.y, toM.x)*near*.25*sin(uTime*2.3 + aR*6.);
  pos.z *= 1. - near*.7;
  // click: a shockwave that throws them out; the morph maths pulls them home
  vec2 fb = pos.xy - uBurstAt; float bd = length(fb), bk = uBurst*exp(-bd*.32);
  pos.xy += normalize(fb + 1e-4)*bk*(1.4 + 2.6*aR); pos.z += bk*(aR - .5)*5.;
  pos.y += uVel*(aR - .5)*2.2;
  vec4 mv = modelViewMatrix*vec4(pos, 1.);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = uSize*uPx*(.5 + aR*.9)/-mv.z*(1. + fm*1.2 + uAudio*.55*aR + uOnset*.4);
  vC = mix(aCol, aColTo, e) + fm*vec3(.95, .7, .25)*.5 + uOnset*vec3(.5, .36, .12)*aR + (near*.6 + bk*.5)*vec3(1., .72, .3);
  vA = (.45 + .55*aR)*uFade*(1. - mid*.3);
}`,Q1=`
varying vec3 vC; varying float vA;
void main(){
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  gl_FragColor = vec4(vC, smoothstep(.5, .05, d)*vA);
}`;class tE{renderer;scene=new ix;camera=new fi(35,1,.1,100);n;u={uP:{value:1},uTime:{value:0},uSize:{value:24},uPx:{value:1},uMR:{value:1},uSpin:{value:0},uDoubt:{value:1},uFade:{value:1},uVel:{value:0},uAudio:{value:0},uOnset:{value:0},uRise:{value:0},uMoRate:{value:2},uHold:{value:0},uBurst:{value:0},uMouse:{value:new _e(99,99)},uBurstAt:{value:new _e(0,0)}};geo=new cr;rand;doubt;mouseTarget=new _e(99,99);morphStart=0;morphDur=2.4;morphing=!1;spinSpeed=0;constructor(t,e,n=7){this.n=e,this.renderer=new K1({canvas:t,antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.camera.position.z=10;const r=bo(n);this.rand=new Float32Array(e).map(()=>r()),this.doubt=new Float32Array(e).map(()=>r());const s=h_(e,{w:30,h:18},n),o=(c,u)=>new Ai(c,u);this.geo.setAttribute("position",o(s.pos,3)),this.geo.setAttribute("aTo",o(s.pos.slice(),3)),this.geo.setAttribute("aMid",o(s.pos.slice(),3)),this.geo.setAttribute("aCol",o(s.col,3)),this.geo.setAttribute("aColTo",o(s.col.slice(),3)),this.geo.setAttribute("aR",o(this.rand,1)),this.geo.setAttribute("aD",o(this.doubt,1)),this.geo.setAttribute("aMo",o(new Float32Array(e*4).fill(-1),4));const a=new lr({vertexShader:J1,fragmentShader:Q1,uniforms:this.u,transparent:!0,depthWrite:!1,blending:Tu}),l=new lx(this.geo,a);l.frustumCulled=!1,this.scene.add(l),this.resize(),this.renderer.compile(this.scene,this.camera)}toWorld(t,e){const n=this.view();return{x:(t/innerWidth-.5)*n.w,y:-(e/innerHeight-.5)*n.h}}view(){const t=2*Math.tan(Pv.degToRad(this.camera.fov/2))*this.camera.position.z;return{w:t*this.camera.aspect,h:t}}resize(){const t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio,1.5);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.u.uPx.value=n*(e/900)}setMouse(t,e){const n=this.view();this.mouseTarget.set(t*n.w/2,e*n.h/2)}setBudget(t){this.geo.setDrawRange(0,Math.floor(this.n*t))}get budget(){return this.geo.drawRange.count===1/0?this.n:this.geo.drawRange.count}morph(t,e=2.4,n=1.1){const r=this.geo.attributes,s=r.position.array,o=r.aTo.array,a=r.aMid.array,l=r.aCol.array,c=r.aColTo.array,u=r.aMo.array,d=this.u.uMoRate.value,f=this.u.uRise.value,h=this.u.uP.value,_=this.u.uTime.value,p=this.u.uDoubt.value;for(let m=0;m<this.n;m++){const g=this.rand[m],x=g*.38+this.doubt[m]*.22;let M=Math.min(1,Math.max(0,(h-x)/(1-x)));M=Math.min(1,Math.max(0,M+Math.sin(_*1.7+g*31)*.12*M*(1-M)*4*p));const v=M*M*(3-2*M),S=1-v,b=4*v*S,y=m*3,R=S*S*s[y]+2*S*v*a[y]+v*v*o[y],T=S*S*s[y+1]+2*S*v*a[y+1]+v*v*o[y+1],E=S*S*s[y+2]+2*S*v*a[y+2]+v*v*o[y+2],D=j1(R*.45+g*.6,T*.45+g*.6,E*.45+g*.6,_),I=b*.55+.025+p*.08*S;s[y]=R+D[0]*I,s[y+1]=T+D[1]*I,s[y+2]=E+D[2]*I;const B=m*4,z=u[B+3];if(z>=0){const V=z<10?Math.sin(_*d+z):z<20?(_*d*.35+z)%1:0;s[y]+=u[B]*V*v,s[y+1]+=u[B+1]*V*v+(z>=10?f*v:0),s[y+2]+=u[B+2]*V*v}for(let V=0;V<3;V++)l[y+V]+=(c[y+V]-l[y+V])*v}o.set(t.pos),c.set(t.col),t.mo?u.set(t.mo):u.fill(-1),this.u.uRise.value=0;for(let m=0;m<this.n;m++){const g=m*3,x=this.rand[m];for(let M=0;M<3;M++){const v=(Math.floor(o[g+M]/n)+.5)*n,S=(Math.floor(s[g+M]/n)+.5)*n;a[g+M]=S*.3+v*.7+(x-.5)*.08}a[g+2]+=x*.8}for(const m of["position","aTo","aMid","aCol","aColTo","aMo"])r[m].needsUpdate=!0;this.u.uP.value=0,this.morphDur=e,this.morphStart=_,this.morphing=!0}tick(t,e,n=!0){if(this.u.uTime.value=t,this.morphing){const r=Math.min(1,(t-this.morphStart)/this.morphDur);this.u.uP.value=1-Math.pow(1-r,2.2),r>=1&&(this.morphing=!1)}this.u.uSpin.value+=this.spinSpeed*e,this.u.uMouse.value.lerp(this.mouseTarget,.1),n&&this.renderer.render(this.scene,this.camera)}dispose(){this.geo.dispose(),this.renderer.dispose()}}function bo(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function h_(i,t,e=3,n=[.5,.5,.55]){const r=bo(e),s=new Float32Array(i*3),o=new Float32Array(i*3);for(let a=0;a<i;a++){s.set([(r()-.5)*t.w*1.8,(r()-.5)*t.h*1.8,-1-r()*14],a*3);const l=.15+r()**3*.85,c=r()<.04;o.set(c?[l,l*.72,l*.3]:[n[0]*l,n[1]*l,n[2]*l],a*3)}return{pos:s,col:o}}const Je={k:1,ox:0,oy:0},_i=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],lo=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ya=[1,.7,.26],eE=[.8,.46,.12],bi=[.93,.91,.86],co=[.5,.52,.56];function Yd([i,t,e],n,r,s=0){let o=Math.cos(s),a=Math.sin(s);return[i,t]=[i*o-t*a,i*a+t*o],o=Math.cos(r),a=Math.sin(r),[i,e]=[i*o+e*a,-i*a+e*o],o=Math.cos(n),a=Math.sin(n),[t,e]=[t*o-e*a,t*a+e*o],[i,t,e]}function Ri(i,t,e,n,r,s,o=0){const a=bo(e),l=new Float32Array(i*3),c=new Float32Array(i*3),[u,d]=typeof s=="number"?[s,s*.72]:s,f=Math.min(1,t.w*.86/u,t.h*.8/d)*Je.k,h=n.some(m=>m.motion),_=h?new Float32Array(i*4).fill(-1):void 0,p=[];n.reduce((m,g)=>(p.push(m+g.share),m+g.share),0);for(let m=0;m<i;m++){const g=a(),x=p.findIndex(y=>g<y);if(x<0){l.set([(a()-.5)*t.w*1.7,(a()-.5)*t.h*1.7,-3-a()*8],m*3);const y=.08+a()*.14;c.set([y,y,y*1.1],m*3);continue}const M=n[x],v=M.sample(a),S=M.color(a,v),b=Yd(v,r[0],r[1],r[2]);if(l.set([b[0]*f+Je.ox,(b[1]+o)*f+Je.oy,b[2]*f],m*3),c.set(S,m*3),_&&M.motion){const y=M.motion(a,v),R=Yd([y[0],y[1],y[2]],r[0],r[1],r[2]);_.set([R[0]*f,R[1]*f,R[2]*f,y[3]],m*4)}}return{pos:l,col:c,mo:_}}const Oi=(i,t,e=.015)=>n=>{const r=lo(i,t,n());return[r[0]+(n()-.5)*e,r[1]+(n()-.5)*e,r[2]+(n()-.5)*e]},Ss=(i,t)=>e=>{const n=Math.floor(e()*3),r=e()<.5?-1:1,s=[(e()*2-1)*t[0],(e()*2-1)*t[1],(e()*2-1)*t[2]];return s[n]=r*t[n],[i[0]+s[0],i[1]+s[1],i[2]+s[2]]},cn=(i,t,e=.6)=>n=>{const r=e+n()*(1-e);return _i(i,t,n()).map(s=>s*r)};function nE(i,t){const r=[];for(let _=-2;_<=2;_++)for(let p=-2;p<=2;p++){const m=Math.max(Math.abs(_),Math.abs(p),Math.abs(_+p));(m===1||m===2)&&r.push([.52*Math.sqrt(3)*(_+p/2),.52*1.5*p])}const s=.55,o=[0,s,2.5],a={share:.52,sample:_=>{const[p,m]=r[Math.floor(_()*r.length)];let g=0,x=0;do g=(_()*2-1)*.52*.93*.866,x=(_()*2-1)*.52*.93;while(Math.abs(x)+Math.abs(g)/Math.sqrt(3)>.52*.93);const M=p+g,v=m+x;return[M,v+s,(M*M+v*v)*.045]},color:(_,p)=>_i(ya,eE,Math.min(1,Math.hypot(p[0],p[1]-s)/2.3+_()*.25)).map(m=>m*(.75+_()*.3))},l={share:.06,sample:_=>{const p=[[0,s+2.15,.2],[-1.86,s-1.08,.2],[1.86,s-1.08,.2]];return Oi(p[Math.floor(_()*3)],o)(_)},color:cn(co,bi,.5)},c={share:.02,sample:_=>{const p=_()*6.283,m=Math.sqrt(_())*.2;return[o[0]+Math.cos(p)*m,o[1]+Math.sin(p)*m,o[2]]},color:()=>ya},u=[[-4.2,0],[-2.3,2],[2.3,2],[4.2,0],[2.3,-2],[-2.3,-2]],d=(_,p)=>{let m=!1;for(let g=0,x=5;g<6;x=g++){const[M,v]=u[g],[S,b]=u[x];v>p!=b>p&&_<(S-M)*(p-v)/(b-v)+M&&(m=!m)}return m},f={share:.32,sample:_=>{let p=0,m=0;do p=(_()*2-1)*4.2,m=(_()*2-1)*2;while(!d(p,m));const g=Math.floor(_()*5);return[p*(1-g*.03),-1.95-g*.1,m*(1-g*.03)-.2]},color:_=>_i([.62,.5,.62],[.82,.72,.8],_()).map(p=>p*(.35+_()*.3))},h={share:.06,sample:_=>Ss([0,-1.35,-.3],[.45,.55,.35])(_),color:cn([.35,.33,.3],[.55,.5,.42])};return Ri(i,t,11,[a,l,c,f,h],[.38,-.55,0],8.6,.1)}function iE(i,t){const r={share:.44,sample:_=>{const p=_()*6.283,m=1.85*Math.sqrt(_());return[Math.cos(p)*m,Math.sin(p)*m,.55*(m/1.85)**2]},color:(_,p)=>bi.map(m=>m*(.5+.5*(1-Math.hypot(p[0],p[1])/1.85*.6)*(.7+_()*.3)))},s={share:.05,sample:_=>{const p=_()*6.283;return[Math.cos(p)*1.85,Math.sin(p)*1.85,.55+(_()-.5)*.03]},color:()=>bi},o={share:.03,sample:_=>{const p=Math.floor(_()*3)*2.094+.5;return Oi([Math.cos(p)*1.85*.95,Math.sin(p)*1.85*.95,.55],[0,0,1.25])(_)},color:cn(co,bi)},a={share:.14,sample:_=>{const p=Math.floor(_()*10),m=p*.628,g=m+.628,x=_(),M=.85;return _()<.75?[Math.cos(m)*M*(1-x)+Math.cos(g)*M*x,Math.sin(m)*M*(1-x)+Math.sin(g)*M*x,-.55-_()*.45]:[(_()*2-1)*.7,(_()*2-1)*.7,-1]},color:cn([.75,.56,.26],[.5,.4,.25])},l={share:.03,sample:_=>{const p=_()*6.283,m=.32*Math.sqrt(_());return[.9,Math.cos(p)*m-.1,-.78+Math.sin(p)*m]},color:_=>ya.map(p=>p*(.8+_()*.2))},c={share:.05,sample:Oi([-.4,.6,-.9],[-6,4.3,-2.4],.01),color:cn(co,bi,.35)},u=[-2.9,-1.2,-1],d={share:.1,sample:_=>{if(_()<.3)return Oi([-.6,-.4,-.8],u)(_);const p=Math.floor(_()*3),m=lo([-1.7,-.75,-.9],u,p/2.4),g=_()*6.283;return[m[0]+(_()-.5)*.45,m[1]+Math.cos(g)*.17,m[2]+Math.sin(g)*.17]},color:cn([.45,.42,.4],[.7,.65,.58])},f=[2.8,-1,-.9],h={share:.1,sample:_=>_()<.35?Oi([.6,-.4,-.8],f)(_):Ss(f,[.32,.26,.22])(_),color:cn(co,[.8,.6,.3])};return Ri(i,t,12,[r,s,o,a,l,c,d,h],[-.18,.55,.05],8,.2)}function rE(i,t){const s=(u,d)=>{const f=Math.sin(u*127.1+d*311.7)*43758.5453;return f-Math.floor(f)};return Ri(i,t,13,[{share:.56,sample:u=>{const d=(u()*2-1)*1.6,f=(u()*2-1)*1.6;return u()<.5?[Math.round(d/.065)*.065,f,.06]:[d,Math.round(f/.065)*.065,.06]},color:(u,d)=>{const f=s(Math.floor((d[0]+1.6)/.4),Math.floor((d[1]+1.6)/.4));return(f>.82?_i(ya,bi,u()*.4):_i([.38,.48,.7],[.62,.72,.9],f)).map(h=>h*(.55+u()*.45))}},{share:.06,sample:u=>{const d=u()*2-1,f=u()<.5?-1:1;return u()<.5?[d*1.6,f*1.6,.06]:[f*1.6,d*1.6,.06]},color:()=>bi},{share:.16,sample:u=>[(u()*2-1)*2.3,(u()*2-1)*2.3,-.08],color:u=>[.12,.16,.14].map(d=>d*(.6+u()*.6))},{share:.18,sample:u=>{const d=Math.floor(u()*24),f=(d+.5)/24*2-1,h=Math.floor(u()*4),_=f*2.3*.92+(u()-.5)*.08,p=2.3+u()*.45;return h===0?[_,p,-.1]:h===1?[_,-p,-.1]:h===2?[p,_,-.1]:[-p,_,-.1]},color:u=>ya.map(d=>d*(.6+u()*.4))}],[-.95,0,.35],6.4,-.1)}function ph(i,t,e,n,r,s,o=.82,a=21,l=.84){const c=bo(a),u=1400,d=Math.round(u*t.h/t.w),f=document.createElement("canvas");f.width=u,f.height=d;const h=f.getContext("2d",{willReadFrequently:!0});if(!h)throw new Error("2D canvas unavailable");let _=d/(e.length*1.3);h.font=n(_);const p=Math.max(...e.map(b=>h.measureText(b).width));_=Math.min(_,_*(u*l)/p),h.font=n(_),h.fillStyle="#fff",h.textBaseline="middle",h.textAlign="center",e.forEach((b,y)=>h.fillText(b,u/2,d/2+(y-(e.length-1)/2)*_*1.05));const m=h.getImageData(0,0,u,d).data,g=[];for(let b=0;b<d;b+=2)for(let y=0;y<u;y+=2)m[(b*u+y)*4+3]>128&&g.push(y,b);const x=g.length/2,M=new Float32Array(i*3),v=new Float32Array(i*3),S=t.w/u;for(let b=0;b<i;b++)if(x&&c()<o){const y=Math.floor(c()*x)*2,R=g[y],T=g[y+1];M.set([(R-u/2)*S+(c()-.5)*S*1.4,-(T-d/2)*S+(c()-.5)*S*1.4,(c()-.5)*.15],b*3),v.set(_i(r,s,Math.min(1,Math.max(0,R/u+(c()-.5)*.2))),b*3)}else{M.set([(c()-.5)*t.w*1.7,(c()-.5)*t.h*1.7,-3-c()*8],b*3);const y=.07+c()*.12;v.set([y,y,y*1.1],b*3)}return{pos:M,col:v}}function sE(i,t){const e=bo(31),n=new Float32Array(i*3),r=new Float32Array(i*3),s=Math.min(1,t.w/9);for(let o=0;o<i;o++){const a=e()*6.283,l=Math.acos(2*e()-1),c=(.4+e()**1.8*3.6)*s;n.set([Math.sin(l)*Math.cos(a)*c*1.5,Math.cos(l)*c*.8,Math.sin(l)*Math.sin(a)*c],o*3);const u=.2+e()*.5;r.set(e()<.05?[u,u*.7,u*.3]:[u*.8,u*.82,u*.9],o*3)}return{pos:n,col:r}}const Ea=[{id:"say",name:"Say",line:"Talk to your browser.",body:"Press a key, say what you want, and it happens in under a second. Your voice never leaves your computer.",status:"Live on clible.com",orbit:0,href:"https://clible.com"},{id:"act",name:"act",line:"The small model inside Say.",body:"0.8 billion parameters, running on a laptop with no internet. 86.1% right on 251 held-out commands, against 74.5% for a model ten times its size. Answers in 94 ms.",status:"Powers Say",orbit:0},{id:"eva",name:"100eva",line:"The songs you will love next.",body:"Fuses what many big recommenders say, then re-thinks after every skip, love and jump. Your taste is learned in the browser, with no account.",status:"Live",orbit:0,href:"https://100eva.com"},{id:"duet",name:"awe.land",line:"A world for two people apart.",body:"One link opens a 3D world two people share, in the browser, with no install. You hear each other and the same music at the same moment. First view cut from 10.7 s to about 3 s on a 15 Mbps line.",status:"Live",orbit:1,href:"https://awe.land"},{id:"pramaan",name:"Pramaan",line:"A grade for every township.",body:"Grades housing townships each quarter on water, energy, waste and green cover, from bills checked against bank statements and satellite images. Demo data is invented.",status:"Live demo",orbit:1,href:"https://srvstav.github.io/Pramaan/"},{id:"leafers",name:"leafers.in",line:"The greatest things people built.",body:"112 real photographs of machines and structures, ordered by scale from 10⁻¹⁰ m to 10²⁶ m, each with its licence.",status:"Live",orbit:1,href:"https://leafers.in"},{id:"sketch",name:"sketch",line:"Study with pictures.",body:"Paste your course notes and get labelled pictures of the main ideas, then practise filling in the labels.",status:"Live",orbit:1,href:"https://srvstav.github.io/sketch/"},{id:"radar",name:"radar",line:"What is new in AI, ranked.",body:"Reads the labs, papers and forums, merges the same story seen in many places, and ranks it by how useful it is today.",status:"Live demo",orbit:2,href:"https://srvstav.github.io/radar/"},{id:"hush",name:"hush",line:"Chat where the server is the enemy.",body:"End-to-end encrypted rooms opened by a passphrase. The relay cannot read names, words or files. 24 tests, including a real relay with three clients.",status:"Live demo",orbit:2,href:"https://srvstav.github.io/hush/"},{id:"logic",name:"Logic",line:"Science as a screensaver.",body:"Eight live scientific models on a spare screen: light bent by a black hole, a fluid shedding vortices, DNA from its X-ray structure.",status:"Live",orbit:2,href:"https://srvstav.github.io/logic/"}],oE=[{title:"Fast beats clever.",body:"Most requests are simple. Answer those at once. Save the clever part for when it is needed."},{title:"Show the value first.",body:"Let people see what they get before asking for anything."},{title:"Keep it on the device.",body:"If data does not need to leave your computer, it does not."},{title:"One thing, done well.",body:"Small tools, finished properly."}],nc={email:"hello@ayushsrivastav.com",github:"https://github.com/srvstav",back:"/back"},qd=[{shape:"huddle",caption:""},{shape:"webb",caption:"James Webb Space Telescope — 18 gold mirrors, 1.5 million km from Earth"},{shape:"voyager",caption:"Voyager 1 — launched 1977, still sending data home"},{shape:"chip",caption:"The microchip — billions of switches on a fingernail"},{shape:"people",caption:""},{shape:"name",caption:""}],f_=[{id:"v12",name:"Ferrari 12Cilindri",line:"A 6.5-litre V12 with no turbo. It revs to 9,500 rpm.",rate:13,spin:"turn",ms:4600},{id:"starship",name:"Starship",line:"The largest rocket ever flown. Its booster flies home and the tower catches it.",rate:4,spin:"sway",ms:6200},{id:"exosphere",name:"The exosphere",line:"Where the air runs out and space begins, hundreds of kilometres up.",rate:.8,spin:"still",ms:4600},{id:"alma",name:"ALMA, Chile",line:"66 antennas, 5,000 m up in the Atacama, working as one telescope.",rate:1,spin:"sway",ms:4800},{id:"halley",name:"Halley VI, Antarctica",line:"A research station on legs and skis, so it can move when the ice does.",rate:1.1,spin:"sway",ms:4800},{id:"sphere",name:"Sphere, Las Vegas",line:"Its outside is one screen, called the Exosphere: about 1.2 million LED pucks.",rate:1,spin:"look",ms:4800},{id:"opera",name:"Sydney Opera House",line:"Every shell was cut from the same sphere. It took 14 years to build.",rate:1.4,spin:"sway",ms:4800},{id:"drones",name:"Drone shows, China",line:"Thousands of drones flying as one picture in the night sky.",rate:2.6,spin:"sway",ms:5e3}],d_=299792.458,aE=d_*86400,lE=Date.UTC(2026,10,15),cE=17,uE=(i=Date.now())=>aE+(i-lE)/1e3*cE,hE=i=>i/d_,fE=new Intl.NumberFormat("en-US"),ql=i=>fE.format(Math.round(i));function dE(i){const t=Math.floor(i/3600),e=Math.floor(i%3600/60),n=Math.floor(i%60);return`${t} h ${String(e).padStart(2,"0")} m ${String(n).padStart(2,"0")} s`}const Gs=26,ml=10,_l=9;function pE(i,t,e){const[n,r,s,o]=[...i.querySelectorAll("i")],a=i.querySelector("b"),l={x:innerWidth/2,y:innerHeight/2,w:Gs,h:Gs};let c=l.x,u=l.y,d=null,f=0,h=null,_="",p=!1,m=!1;addEventListener("pointermove",S=>{S.pointerType==="mouse"&&(c=S.clientX,u=S.clientY,d=S.target?.closest?.("a, button, [data-lock]")??null)},{passive:!0});const g=(S,b)=>{const y=S/innerWidth*24,R=90-b/innerHeight*180;return`RA ${String(Math.floor(y)).padStart(2,"0")}h${String(Math.floor(y%1*60)).padStart(2,"0")} · DEC ${R>=0?"+":"−"}${String(Math.abs(Math.round(R))).padStart(2,"0")}°`},x=S=>(S.getAttribute("data-lock")||S.getAttribute("aria-label")||S.textContent||"").trim().slice(0,28),M=(S,b,y,R=1)=>{S&&(S.style.transform=`translate3d(${b.toFixed(1)}px,${y.toFixed(1)}px,0)${R!==1?` scale(${R.toFixed(2)})`:""}`)};function v(S=0){let b,y;d&&d.checkVisibility?.({checkVisibilityCSS:!0})===!1&&(d=null);const R=h?h.el:d;if(R){const B=R.getBoundingClientRect();b={x:B.left-ml,y:B.top-ml,w:B.width+ml*2,h:B.height+ml*2},y=h?.text||`Lock · ${x(R)}`}else{const B=h?.x??c,z=h?.y??u;b={x:B-Gs/2,y:z-Gs/2,w:Gs,h:Gs},y=h?.text||g(B,z)}const T=h?.2:.3;l.x+=(b.x-l.x)*T,l.y+=(b.y-l.y)*T,l.w+=(b.w-l.w)*T,l.h+=(b.h-l.h)*T,f+=(S-f)*.3;const E=f*4;M(n,l.x-E,l.y-E),M(r,l.x+l.w-_l+E,l.y-E),M(s,l.x-E,l.y+l.h-_l+E),M(o,l.x+l.w-_l+E,l.y+l.h-_l+E),M(a,l.x+l.w/2-1.5,l.y+l.h/2-1.5,1+f*2.5),M(t,l.x,l.y+l.h+8+E);const D=!!R,I=e||!!h;D!==p&&(i.classList.toggle("is-locked",D),p=D),I!==m&&(i.classList.toggle("is-visible",I),m=I),y!==_&&(t.textContent=y,_=y)}return{frame:v,lock(S,b=""){if(!S){h=null;return}h=S instanceof Element?{el:S,text:b||`Lock · ${x(S)}`}:{x:S.x,y:S.y,text:b}},get piloted(){return!!h}}}const mE="http://www.w3.org/2000/svg",Uo=500,No=280,Fo=[170,290,430],$d=.3,Mi=(i,t,e)=>{const n=document.createElementNS(mE,i);for(const[r,s]of Object.entries(t))n.setAttribute(r,String(s));return e?.appendChild(n),n},Xi=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function _E(i,t,e,n){const r=Mi("g",{},i);Fo.forEach((p,m)=>Mi("ellipse",{cx:Uo,cy:No,rx:p,ry:p*$d,class:`ring ring--${m}`},r));const s=Mi("g",{class:"sun"},i);Mi("circle",{cx:Uo,cy:No,r:46,class:"sun__halo"},s),Mi("circle",{cx:Uo,cy:No,r:9,class:"sun__core"},s),Mi("text",{x:Uo,y:No+34,class:"sun__label","text-anchor":"middle"},s).textContent="AS";const o=Mi("g",{},i),a=[0,0,0],l=n.map(p=>{const m=a[p.orbit]++,g=n.filter(M=>M.orbit===p.orbit).length,x=Mi("g",{class:"sat",tabindex:0,role:"button","aria-label":`${p.name}: ${p.line} ${p.status}.`,"data-lock":p.name},o);return Mi("circle",{r:22,class:"sat__hit"},x),Mi("circle",{r:5+(2-p.orbit)*1.5,class:`sat__dot sat__dot--${p.orbit}`},x),Mi("text",{x:14,y:4,class:"sat__name"},x).textContent=p.name,{p,g:x,a:m/g*Math.PI*2+p.orbit*.9,w:.32*(Fo[0]/Fo[p.orbit])**1.5,inFront:!0}});e.innerHTML=n.map(p=>`<li data-id="${p.id}">${p.href?`<a href="${Xi(p.href)}" target="_blank" rel="noopener"><b>${Xi(p.name)}</b> ↗</a>`:`<b>${Xi(p.name)}</b>`} ${Xi(p.line)} <span>${Xi(p.status)}</span></li>`).join("");let c=1,u=1,d=null,f=!1;const h=p=>{if(d=p,u=p?0:1,l.forEach(m=>m.g.classList.toggle("is-on",m===p)),!p){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p class="mono">${Xi(p.p.status)}</p><h3>${Xi(p.p.name)}</h3><p class="orbit__line">${Xi(p.p.line)}</p><p>${Xi(p.p.body)}</p>`};l.forEach(p=>{p.g.addEventListener("pointerenter",()=>h(p)),p.g.addEventListener("pointerleave",()=>h(null)),p.g.addEventListener("focus",()=>h(p)),p.g.addEventListener("blur",()=>h(null)),p.g.addEventListener("click",()=>h(d===p?null:p))}),new IntersectionObserver(([p])=>{f=p.isIntersecting}).observe(i);function _(p){if(f){c+=(u-c)*Math.min(1,p*4);for(const m of l){m.a+=m.w*p*c;const g=Math.sin(m.a),x=Uo+Math.cos(m.a)*Fo[m.p.orbit],M=No+g*Fo[m.p.orbit]*$d,v=(g+1)/2;m.g.setAttribute("transform",`translate(${x.toFixed(1)} ${M.toFixed(1)}) scale(${(.75+v*.45).toFixed(3)})`),m.g.style.opacity=String(.4+v*.6);const S=g>-.15;S!==m.inFront&&((S?o:r).appendChild(m.g),m.inFront=S)}}}return{frame:_,show:p=>h(p?l.find(m=>m.p.id===p)??null:null),el:p=>l.find(m=>m.p.id===p)?.g??null}}const Kc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function gE(i,t,e,n){const r=t.getContext("2d");if(!r)throw new Error("2D canvas unavailable");const s=e.map((M,v)=>[0,.2,.44,.66,.86][v]??v/e.length);let o=0,a=0,l=1,c=0,u={x:0,y:0},d=-1,f=null;const h=()=>f??=vE(512);let _=0;const p=[{x:.18,wd:.08,c:"120,86,64"},{x:.43,wd:.11,c:"96,104,128"},{x:.62,wd:.07,c:"150,112,82"},{x:.83,wd:.05,c:"86,92,110"}];function m(){l=Math.min(devicePixelRatio,1.5),o=innerWidth,a=innerHeight,t.width=o*l,t.height=a*l,t.style.width=`${o}px`,t.style.height=`${a}px`,g()}function g(){if(!r)return;r.setTransform(l,0,0,l,0,0),r.fillStyle="#050506",r.fillRect(0,0,o,a);const M=Kc(.06,.72,c),v=Kc(.3,.78,c),S={x:o*.63,y:a*.56};if(v>0){r.save(),r.translate(o/2,a/2),r.rotate(-.12),r.translate(-o/2,-a/2);for(const I of p){const B=I.x*o,z=I.wd*o,V=r.createLinearGradient(B-z,0,B+z,0);V.addColorStop(0,`rgba(${I.c},0)`),V.addColorStop(.5,`rgba(${I.c},${.32*v})`),V.addColorStop(1,`rgba(${I.c},0)`),r.fillStyle=V,r.fillRect(B-z,-a*.2,z*2,a*1.4)}r.restore()}const b=Math.min(o,a)*.32,y=b*Math.pow(.45/b,M),R=o/2+(S.x-o/2)*M,T=a/2+(S.y-a/2)*M;if(u={x:R,y:T},y>1.6){const I=r.createRadialGradient(R,T,y*.9,R,T,y*1.25);I.addColorStop(0,"rgba(120,170,255,.35)"),I.addColorStop(1,"rgba(120,170,255,0)"),r.fillStyle=I,r.beginPath(),r.arc(R,T,y*1.25,0,6.283),r.fill(),r.drawImage(h(),R-y,T-y,y*2,y*2)}else{const I=5+_*9,B=r.createRadialGradient(R,T,0,R,T,I);B.addColorStop(0,`rgba(185,211,255,${.55+_*.3})`),B.addColorStop(1,"rgba(185,211,255,0)"),r.fillStyle=B,r.beginPath(),r.arc(R,T,I,0,6.283),r.fill(),r.fillStyle="#d6e6ff",r.beginPath(),r.arc(R,T,Math.max(.7,y),0,6.283),r.fill()}let E=0;s.forEach((I,B)=>{c>=I&&(E=B)}),E!==d&&(e.forEach((I,B)=>I.classList.toggle("is-on",B===E)),d=E);const D=Kc(.8,.9,c);n.style.opacity=String(D),n.style.transform=`translate3d(${R+14}px, ${T-30}px, 0)`}const x=$t.create({trigger:i,pin:i.querySelector(".pale__pin")??!0,start:"top top",end:"+=330%",scrub:!0,onUpdate:M=>{c=M.progress,g()},onRefresh:()=>g()});return addEventListener("resize",()=>ee.delayedCall(.1,m)),m(),{st:x,prepare:h,setGlow(M){Math.abs(M-_)<.01||(_=M,x.isActive&&c>.6&&g())},stops:s,get dot(){return u}}}function vE(i){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");if(!e)return t;const n=e.createImageData(i,i),r=n.data,s=bo(17),o=new Uint8Array(512),a=Array.from({length:256},(_,p)=>p);for(let _=255;_>0;_--){const p=Math.floor(s()*(_+1));[a[_],a[p]]=[a[p],a[_]]}for(let _=0;_<512;_++)o[_]=a[_&255];const l=_=>_*_*(3-2*_),c=(_,p,m)=>o[o[o[_&255]+(p&255)]+(m&255)]/255,u=(_,p,m)=>{const g=Math.floor(_),x=Math.floor(p),M=Math.floor(m),v=l(_-g),S=l(p-x),b=l(m-M),y=(R,T,E)=>R+(T-R)*E;return y(y(y(c(g,x,M),c(g+1,x,M),v),y(c(g,x+1,M),c(g+1,x+1,M),v),S),y(y(c(g,x,M+1),c(g+1,x,M+1),v),y(c(g,x+1,M+1),c(g+1,x+1,M+1),v),S),b)},d=(_,p,m,g)=>{let x=0,M=.5,v=1;for(let S=0;S<g;S++)x+=u(_*v,p*v,m*v)*M,M*=.5,v*=2.03;return x},f=[-.62,-.48,.62],h=Math.hypot(...f);f.forEach((_,p)=>f[p]/=h);for(let _=0;_<i;_++)for(let p=0;p<i;p++){const m=(p+.5)/i*2-1,g=(_+.5)/i*2-1,x=m*m+g*g,M=(_*i+p)*4;if(x>1){r[M+3]=0;continue}const v=Math.sqrt(1-x),S=2.2,b=d(m*S+4,g*S+1.3,v*S,5),y=d(m*3.4+9,g*6.5,v*3.4+2,4),R=Math.max(0,m*f[0]+g*f[1]+v*f[2]),T=Math.pow(R,.75),E=Math.pow(1-v,3),D=Math.min(1,Math.max(0,(.53-b)*5)),I=Math.min(1,Math.max(0,(b-.53)*6)),B=[20-D*8,62-D*22,140-D*30],z=[70+I*60,92+I*30,52+I*10],V=l(Math.min(1,Math.max(0,(b-.515)/.03)));let G=B.map((Q,L)=>Q+(z[L]-Q)*V);const q=l(Math.min(1,Math.max(0,(Math.abs(g)+(b-.5)*.5-.8)/.08)));G=G.map(Q=>Q+(232-Q)*q);const H=Math.max(0,Math.min(1,(y-.5)*3.2));G=G.map(Q=>Q+(245-Q)*H);for(let Q=0;Q<3;Q++)r[M+Q]=Math.min(255,G[Q]*(.04+T*1.05)+[90,150,255][Q]*E*(.25+R*.9));r[M+3]=255}return e.putImageData(n,0,0),t}const Me=Math.PI*2,pe=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Dr=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Lr=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ee=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],tr=(i,t,e,n)=>{const r=Dr(Math.abs(t[1])>.9?Lr(t,[1,0,0]):Lr(t,[0,1,0])),s=Lr(t,r);return Ee(Ee(i,r,Math.cos(n)*e),s,Math.sin(n)*e)},xE=(i,t,e,n=.02)=>r=>{const s=r(),o=lo(lo(i,t,s),lo(t,e,s),s);return[o[0]+(r()-.5)*n,o[1]+(r()-.5)*n,o[2]+(r()-.5)*n]};function ME(i,t){const e=32.5*Math.PI/180,n=[[0,Math.cos(e),-Math.sin(e)],[0,Math.cos(e),Math.sin(e)]],r=h=>{const _=h%2,p=Math.floor(h/2);return{bank:_,i:p,base:[-1.75+p*.7+_*.18,0,0],axis:n[_]}},s=[0,6,4,10,2,8,1,7,5,11,3,9],o={share:.15,sample:h=>{const _=r(Math.floor(h()*12));return tr(Ee(_.base,_.axis,.35+h()*1.15),_.axis,.27,h()*Me)},color:cn([.5,.52,.56],[.7,.72,.76],.45)},a={share:.11,sample:h=>{const _=r(Math.floor(h()*12));return tr(Ee(_.base,_.axis,.95),_.axis,.24*Math.sqrt(h()),h()*Me)},color:h=>pe(bi,.8+h()*.2),motion:(h,_)=>{const p=_[2]<0?0:1,m=Math.round((_[0]-p*.18+1.75)/.7),g=m*2+p,x=n[p];return[x[0]*.3,x[1]*.3,x[2]*.3,s.indexOf(g)/12*Me]}},l={share:.2,sample:h=>{const _=h()<.5?0:1,p=n[_],m=Ee([_*.18,0,0],p,1.68),g=[1,0,0],x=Dr(Lr(p,g)),M=(h()*2-1)*2.15,v=(h()*2-1)*.32,S=h()<.7?.12:(h()*2-1)*.12;return Ee(Ee(Ee(m,g,M),x,v),p,S)},color:h=>pe([.92,.09,.08],.6+h()*.4)},c={share:.16,sample:Ss([0,-.55,0],[2.25,.55,.78]),color:cn([.36,.37,.4],[.5,.5,.54],.5)},u={share:.06,sample:h=>h()<.5?Oi([-2.4,-.35,0],[2.4,-.35,0],.06)(h):tr([-2.45,-.35,0],[1,0,0],.95*Math.sqrt(h()),h()*Me),color:cn(co,bi,.5)};return Ri(i,t,41,[o,a,l,c,u,{share:.13,sample:h=>{const _=Math.floor(h()*12),p=-1.75+Math.floor(_/2)*.7+.09,m=(_%2?1:-1)*.16,g=h();return tr([p,1.25+g*.75,m],[0,1,0],.1+g*g*.1,h()*Me)},color:h=>pe([.86,.88,.92],.55+h()*.45)},{share:.1,sample:h=>{const _=r(Math.floor(h()*12)),p=_.bank?1:-1,m=Ee(_.base,_.axis,1.2);return xE(Ee(m,[0,0,p],.3),[m[0],-.1,p*1.7],[m[0]*.6,-1.05,p*1.25],.05)(h)},color:h=>_i([.75,.45,.25],[.45,.35,.7],h()).map(_=>_*(.55+h()*.4))}],[.42,-.62,0],[6.4,4.6],-.15)}function SE(i,t){const n=[0,0,0,20],r=x=>.45+.55*Math.max(0,Math.cos(Math.atan2(x[2],x[0])-2.4)),s=(x,M,v)=>S=>{const b=S()*Me,y=x+S()*(M-x);return[Math.cos(b)*.45,y,Math.sin(b)*.45]},o=(x,M)=>{const v=M[1]*3.2%1<.06?.7:1;return pe([.8,.82,.86],r(M)*v*(.75+x()*.25))},a={share:.2,sample:s(-3.2,.4),color:o,motion:()=>n},l={share:.15,sample:s(.45,2.7),color:(x,M)=>Math.atan2(M[2],M[0])>-.3&&Math.atan2(M[2],M[0])<2.6?pe([.12,.12,.13],.6+x()*.5):o(x,M),motion:()=>n},c={share:.05,sample:x=>{const M=x(),v=2.7+M*.95,S=.45*Math.sqrt(1-M*M*.96),b=x()*Me;return[Math.cos(b)*S,v,Math.sin(b)*S]},color:o,motion:()=>n},u={share:.035,sample:x=>{const M=x()<.4,v=x()<.5?-1:1,S=M?2.95+x()*.45:.55+x()*.7,b=.45+x()*(M?.28:.4);return[v*b,S,(x()-.5)*.05]},color:x=>pe([.15,.15,.16],1+x()),motion:()=>n},d={share:.02,sample:x=>{const M=Math.floor(x()*4)*Me/4+.78,v=.45+x()*.32;return[Math.cos(M)*v,.1+x()*.28,Math.sin(M)*v]},color:cn(co,bi),motion:()=>n},f={share:.02,sample:x=>{const M=x()*Me,v=.45*Math.sqrt(x());return[Math.cos(M)*v,-3.25,Math.sin(M)*v]},color:()=>[1,.85,.6],motion:()=>n},h={share:.22,sample:x=>{const M=x()*Me,v=.45*.9*Math.sqrt(x());return[Math.cos(M)*v,-3.3,Math.sin(M)*v]},color:x=>{const M=x();return M<.35?[1,.95,.8]:M<.75?[1,.62,.22]:[.9,.35,.12]},motion:(x,M)=>[M[0]*2.2+(x()-.5)*.5,-3.4-x()*.8,M[2]*2.2+(x()-.5)*.5,10+x()]},_={share:.06,sample:x=>{const M=(x()*2-1)*3.2,v=Math.exp(-Math.abs(M)*.7)*.9;return[M,-3.6+x()*v,(x()-.5)*1.6]},color:x=>pe(bi,.25+x()*.3),motion:x=>[(x()-.5)*.2,.12,0,x()*Me]},p=-1.45,m={share:.1,sample:x=>{const M=x(),v=-3.4+x()*7.2;if(M<.45){const b=Math.floor(x()*4);return[p+(b&1?.28:-.28),v,b&2?.28:-.28]}if(M<.75){const b=-3.4+Math.floor(x()*18)*.4,y=x()*2-1;return x()<.5?[p+y*.28,b+Math.abs(y)*.4,.28]:[p+.28,b+Math.abs(y)*.4,y*.28]}const S=x()<.5?-1:1;return[p+.3+x()*1.05,2.15+(x()-.5)*.08,S*(.32+x()*.04)]},color:cn([.3,.31,.35],[.48,.49,.53],.5)},g={share:.03,sample:x=>x()<.6?tr([0,-3.35,0],[0,1,0],.45+.1+x()*.35,x()*Me):Oi([(x()-.5)*1.4,-3.4,(x()-.5)*1.4],[(x()-.5)*1.4,-3.85,(x()-.5)*1.4])(x),color:cn([.3,.3,.32],[.45,.45,.48])};return Ri(i,t,42,[a,l,c,u,d,f,h,_,m,g],[.06,-.3,0],[5,8.4],.2)}function yE(i,t){const n=[0,-19.4,-2],r=.56,s=.3,o=(h,_)=>[Math.sin(h)*(16+_),n[1]+Math.cos(h)*(16+_),n[2]+(Math.random()-.5)*.4],a={share:.38,sample:h=>{const _=(h()*2-1)*r,p=-Math.pow(h(),2.2)*2.6;return o(_,p)},color:(h,_)=>{const p=Math.asin(_[0]/16),m=Math.max(0,Math.min(1,(s+.32-p)/.35));if(m<.25&&h()<.05)return[1,.65,.3];const g=h()<.35?1:0,x=_i([.08,.25,.6],[.85,.9,.95],g*.8);return pe(x,.06+m*.85*(.7+h()*.3))}},l={share:.15,sample:h=>o((h()*2-1)*r,h()*.2),color:(h,_)=>{const p=Math.asin(_[0]/16),m=.3+.7*Math.max(0,1-Math.abs(p-s)*1.6);return pe([.35,.7,1],m*(.7+h()*.3))}},c={share:.05,sample:h=>o((h()*2-1)*r,.46+(h()-.5)*.05),color:h=>pe([.35,.95,.5],.35+h()*.2)},u={share:.12,sample:h=>o((h()*2-1)*r,.55+-Math.log(1-h()*.97)*.9),color:h=>pe([.45,.5,1],.1+h()*.25),motion:h=>[(h()-.5)*.25,(h()-.5)*.25,0,h()*Me]},d=o(s,.05);return Ri(i,t,43,[a,l,c,u,{share:.1,sample:h=>{const _=h();if(_<.45){const p=h()*Me,m=Math.pow(h(),2)*.45;return[d[0]+Math.cos(p)*m,d[1]+Math.sin(p)*m,d[2]+.2]}if(_<.75){const p=Math.floor(h()*8)*Me/8+.2,m=h()**1.6*2.8;return[d[0]+Math.cos(p)*m,d[1]+Math.sin(p)*m,d[2]+.2]}return o(s+(h()-.5)*.3*h(),.1+h()*.15)},color:h=>_i([1,.97,.9],[1,.75,.35],h()*.6)}],[0,0,0],[12.5,6.6],.9)}function EE(i,t){const s=Dr([Math.sin(-.35)*Math.cos(.62),Math.sin(.62),Math.cos(-.35)*Math.cos(.62)]),o=(()=>{let p=7;return()=>(p=p*16807%2147483647)/2147483647})(),a=[];for(let p=0;p<34;p++){const m=p<22,g=m?(o()*2-1)*3.6:(o()*2-1)*6.5,x=m?-.8-o()*4.2:-1-o()*6;a.push([g,-1.4+.95,x])}const l={share:.19,sample:p=>{const m=a[Math.floor(p()*a.length)],g=p()*Me,x=.46*Math.sqrt(p()),M=(x/.46)**2*.16;return p()<.12?Oi(tr(m,s,.4,Math.floor(p()*4)*Me/4+.4),Ee(m,s,.45),.01)(p):Ee(tr(m,s,x,g),s,M)},color:p=>pe([.95,.95,.97],.3+p()*.45)},c={share:.07,sample:p=>{const m=a[Math.floor(p()*a.length)];return p()<.6?tr([m[0],-1.4+p()*.78,m[2]],[0,1,0],.1,p()*Me):Ss([m[0],-1.4+.82,m[2]],[.16,.1,.12])(p)},color:cn([.7,.7,.72],[.9,.9,.92],.5)},u={share:.12,sample:p=>[(p()*2-1)*7.5,-1.4+(p()-.5)*.05,2.5-Math.pow(p(),.7)*10],color:p=>pe([.42,.32,.24],.25+p()*.25)},d=p=>.5+.45*Math.sin(p*.9)+.25*Math.sin(p*2.3+1)+2.6*Math.max(0,1-Math.abs(p-3.6)/1.6);return Ri(i,t,44,[l,c,u,{share:.09,sample:p=>{const m=(p()*2-1)*8,g=-1.4+d(m),x=p()<.4?g:-1.4+p()*(g- -1.4);return[m,x,-8.5]},color:(p,m)=>pe([.32,.22,.33],.25+.35*(m[1]>-1.4+d(m[0])-.05?1:p()*.5))},{share:.26,sample:p=>{const m=p(),g=p()<.25,x=[-8,6.2,-9.5],M=[8,1.4,-9.5],v=lo(x,M,g?.62+(p()-.5)*.18:m);v[1]+=Math.sin((g?.62:m)*Math.PI)*1.2;let S=(p()+p()+p()-1.5)*(g?1.5:1.05);return Math.abs(S-.1)<.12&&p()<.8&&(S+=.3),[v[0]-S*.29,v[1]+S*.96,v[2]]},color:p=>p()<.2?pe([1,.82,.55],.4+p()*.5):pe([.75,.78,1],.2+p()*.5)},{share:.02,sample:p=>{const m=p()<.6?[-5.2,4.6,-9]:[-3.9,5.3,-9],g=p()*Me,x=p()*.45;return[m[0]+Math.cos(g)*x,m[1]+Math.sin(g)*x*.7,m[2]]},color:p=>pe([.8,.82,1],.3+p()*.3)}],[.3,0,0],[12,7.4],-.9)}function TE(i,t){const e=Array.from({length:8},(u,d)=>({x:-3.6+d*1.03,red:d===4})),n=u=>u.red?[.56,.5,.36]:[.46,.3,.3],r={share:.34,sample:u=>{const d=e[Math.floor(u()*e.length)],f=n(d),h=[d.x,f[1],0];if(d.red&&u()<.25){const _=u();return[d.x+(u()*2-1)*f[0],2*f[1]+_*.22,(u()*2-1)*f[2]*(1-_)]}return Ss(h,f)(u)},color:(u,d)=>{const f=e.reduce((h,_)=>Math.abs(_.x-d[0])<Math.abs(h.x-d[0])?_:h);return pe(f.red?[.88,.14,.1]:[.16,.42,.88],.55+u()*.45)}},s={share:.04,sample:u=>{const d=e[Math.floor(u()*e.length)],f=n(d);return[d.x+Math.round((u()*2-1)*3)*f[0]/4,f[1]*(d.red?1.2:1.05),f[2]+.01]},color:()=>[1,.85,.5]},o={share:.1,sample:u=>{const d=e[Math.floor(u()*e.length)],f=n(d),h=d.x+(u()<.5?-1:1)*f[0]*.7,_=(u()<.5?-1:1)*f[2]*.8;return u()<.7?Oi([h,0,_],[h,-1.25,_],.02)(u):Oi([h-.22,-1.27,_],[h+.22,-1.27,_],.02)(u)},color:cn([.3,.3,.32],[.55,.55,.58],.5)},a={share:.03,sample:u=>{const d=Math.floor(u()*7),f=e[d].x+.5;return Ss([f,.28,0],[.08,.12,.12])(u)},color:cn([.4,.4,.44],[.6,.6,.62])};return Ri(i,t,45,[r,s,o,a,{share:.12,sample:u=>[(u()*2-1)*7.5,-1.3+(u()-.5)*.04,3-Math.pow(u(),.7)*9],color:u=>pe([.8,.88,1],.15+u()*.25)},{share:.3,sample:u=>{const d=Math.floor(u()*3),f=(u()*2-1)*7.5,h=-4-d*1.6+Math.sin(f*.45+d)*1.4,_=1.4+d*.3+.3*Math.sin(f*.8),p=Math.pow(u(),1.8)*(1.8+.9*Math.sin(f*.6+d*2));return[f,_+p,h]},color:(u,d)=>{const f=Math.min(1,Math.max(0,(d[1]-1.5)/2.4));return pe(_i([.25,1,.5],[.62,.3,.95],f*f),(.75-f*.45)*(.5+u()*.5))},motion:(u,d)=>[.18,0,.25,(d[0]*1.3%Me+Me)%Me]}],[.14,-.35,0],[9.6,6.2],-.3)}function bE(i,t){const n=[0,.45,0],r=Dr([0,.08,1]),s=9e3,o=h=>{const _=1-(h+.5)/s*2,p=Math.sqrt(1-_*_),m=h*2.399963;return[Math.cos(m)*p,_,Math.sin(m)*p]},a=[0,1,0],l=Dr(Lr(a,r)),c=Lr(r,l);return Ri(i,t,46,[{share:.82,sample:h=>{const _=o(Math.floor(h()*s));return[n[0]+_[0]*2.3,n[1]+_[1]*2.3,n[2]+_[2]*2.3]},color:(h,_)=>{const p=Dr([_[0]-n[0],_[1]-n[1],_[2]-n[2]]),m=Math.acos(Math.max(-1,Math.min(1,p[0]*r[0]+p[1]*r[1]+p[2]*r[2]))),g=Math.atan2(p[0]*c[0]+p[1]*c[1]+p[2]*c[2],p[0]*l[0]+p[1]*l[1]+p[2]*l[2]);if(Math.hypot(m*Math.cos(g)+.22,m*Math.sin(g)-.22)<.1)return[1,1,1];if(m<.27)return[.03,.03,.05];if(m<.72){const S=.7+.3*Math.sin(g*38+Math.sin(g*7)*2);return pe(_i([1,.72,.25],[.2,.7,1],(m-.27)/.45),S*1.5)}if(m<.79)return[.05,.1,.2];const M=m>.95&&Math.sin(g*9+m*11)>.985?1:0,v=m>1.35?.06:1;return pe(M?[.85,.16,.16]:[.96,.95,.92],v*(.5+h()*.2))}},{share:.06,sample:h=>h()<.5?tr([0,n[1]-2.3+.05,0],[0,1,0],1.6+h()*.2,h()*Me):[(h()*2-1)*5,n[1]-2.3,(h()*2-1)*3],color:h=>pe([.6,.6,.7],.15+h()*.3)},{share:.06,sample:h=>{const _=(h()<.5?-1:1)*(3.3+h()*2.5),p=n[1]-2.3+1+Math.abs(Math.sin(_*3.1))*3;return[Math.round(_*6)/6,n[1]-2.3+h()*(p-(n[1]-2.3)),-3.5]},color:h=>h()<.15?[1,.8,.45]:pe([.4,.45,.7],.15+h()*.25)}],[0,0,0],[6.6,6.4],-.2)}function wE(i,t){const e=(d,f,h)=>[[-2.4,2.3,1.55,-1],[-1.45,2.05,1.4,-1],[-.6,1.7,1.2,-1],[.05,1.05,.9,1]].map(([_,p,m,g])=>({x:_*f+h,z:d,H:p*f,wd:m*f,face:g})),n=[...e(0,1,0),...e(-2.25,.86,.35),{x:-3.6,z:1.9,H:.85,wd:.45,face:-1},{x:-3.15,z:1.9,H:.6,wd:.35,face:1}],r=n.map(d=>d.H*d.wd),s=r.reduce((d,f)=>d+f,0),o=d=>{let f=d()*s;for(let h=0;h<n.length;h++)if((f-=r[h])<0)return n[h];return n[0]},a=(d,f)=>{const h=d()<.3,_=Math.pow(d(),.8),p=h?d()<.66?d()<.5?-1:1:0:d()*2-1,m=f.wd*Math.pow(1-_,.55),g=.3*f.H*(1-p*p)*Math.sin(Math.PI*_*.9);return[f.x+f.face*(f.H*.42*Math.pow(_,1.6)+g),_*f.H*(1-.22*p*p),f.z+p*m]},l={share:.6,sample:d=>a(d,o(d)),color:(d,f)=>pe([.98,.96,.9],(.62+.3*((f[1]*9+Math.abs(f[2])*6)%1>.5?1:0))*(.8+d()*.2))},c={share:.15,sample:d=>d()<.7?Ss([-1.1,-.32,-.2],[2.8,.32,3.1])(d):[1.7+d()*.9,-.64+d()*.64*(1-d()),(d()*2-1)*2.4],color:cn([.58,.45,.33],[.75,.6,.45],.45)};return Ri(i,t,47,[l,c,{share:.14,sample:d=>{if(d()<.55){const f=a(d,o(d));return[f[0]+(d()-.5)*.12,-1.3-f[1]*.55,f[2]+1.6]}return[(d()*2-1)*7,-.7-d()*1.6,3.5-d()*8]},color:(d,f)=>f[1]<-.75&&d()<.5?pe([.6,.65,.75],.12+d()*.15):pe([.15,.3,.55],.1+d()*.2),motion:d=>[.06,0,0,d()*Me]}],[.24,1.05,0],[8,5.8],-.2)}function AE(i,t){const e=f=>[-5.4+10.8*f,1.5+.85*Math.sin(Me*(1.4*f+.1)),1.3*Math.sin(Me*.9*f)-1],n=f=>{const h=Dr(Ee(e(Math.min(1,f+.002)),e(Math.max(0,f-.002)),-1)),_=Dr(Lr(h,[0,1,0])),p=Lr(_,h);return{T:h,N:_,B:p}},r=f=>.1+.27*Math.pow(f,.6),s=[];for(let f=0;f<150;f++){const h=f/149,{N:_,B:p}=n(h),m=e(h),g=r(h);for(let x=0;x<12;x++){const M=x/12*Me;s.push({p:Ee(Ee(m,_,Math.cos(M)*g),p,Math.sin(M)*g),t:h,kind:x<6?0:1})}if(f%6===0&&f<140)for(let x=1;x<=3;x++)s.push({p:Ee(m,n(h).B,g+x*.09),t:h,kind:2})}const o=e(1),a=n(1);for(let f=0;f<140;f++){const h=1-(f+.5)/70,_=Math.sqrt(Math.max(0,1-h*h)),p=f*2.4;s.push({p:Ee(Ee(Ee(o,a.T,.32+_*Math.cos(p)*.38),a.B,h*.32),a.N,_*Math.sin(p)*.32),t:1,kind:3})}for(let f=0;f<40;f++){const h=f/39,_=f%2?1:-1;s.push({p:Ee(Ee(Ee(o,a.T,.1-h*.6),a.B,.3+h*.7),a.N,_*.2),t:1,kind:4})}for(let f=0;f<60;f++){const h=f/59,_=f%2?1:-1;s.push({p:Ee(Ee(Ee(o,a.T,.65+h*1.2),a.B,-.15-Math.sin(h*3)*.35),a.N,_*(.25+h*.5)),t:1,kind:4})}for(const f of[-1,1])s.push({p:Ee(Ee(Ee(o,a.T,.55),a.B,.12),a.N,f*.2),t:1,kind:5});let l=s[0];return Ri(i,t,48,[{share:.62,sample:f=>{const h=l=s[Math.floor(f()*s.length)];return[h.p[0]+(f()-.5)*.02,h.p[1]+(f()-.5)*.02,h.p[2]+(f()-.5)*.02]},color:f=>{const h=l;if(h.kind===5)return[1,1,1];if(h.kind===4)return[.4,.9,1];if(h.kind===2)return[1,.25,.15];const _=h.kind===1?.75:1;return pe(_i([1,.22,.14],[1,.78,.28],Math.min(1,h.t*1.3)),_*(.85+f()*.15))},motion:(f,h)=>[0,.1,.06,(h[0]+5.4)/10.8*18%Me]},{share:.16,sample:f=>{const h=Math.round((f()*2-1)*7.5*5)/5,_=-2.8+1.1+Math.abs(Math.sin(h*1.7)*Math.cos(h*.53))*2.4;return[h+(f()-.5)*.16,-2.8+Math.round(f()*(_+2.8)*8)/8,-4-Math.abs(Math.sin(h*4.1))*1.5]},color:f=>f()<.3?pe([1,.85,.55],.5+f()*.4):pe([.4,.55,1],.15+f()*.3)},{share:.12,sample:f=>{const h=s[Math.floor(f()*s.length)];return f()<.6?[h.p[0]+(f()-.5)*.3,-3.1-(h.p[1]+1.5)*.35,h.p[2]+1]:[(f()*2-1)*7.5,-3.1-f()*.9,1-f()*4]},color:f=>f()<.5?pe([1,.6,.25],.12+f()*.15):pe([.3,.45,.8],.08+f()*.12),motion:f=>[.12,0,0,f()*Me]}],[.05,.15,0],[12.5,7.6],.45)}const RE={v12:ME,starship:SE,exosphere:yE,alma:EE,halley:TE,sphere:bE,opera:wE,drones:AE},gl=Math.PI*2,CE=i=>window.requestIdleCallback?window.requestIdleCallback(i,{timeout:2500}):setTimeout(i,300);function PE(i,t,e){const n=new Map;let r=-1,s=1/0,o=0,a=!1,l=!0,c=!1,u=0,d=0,f=0,h=null;const _=()=>{const M=i.view();if(innerWidth>=860){Je.k=.56,Je.ox=M.w*.14,Je.oy=M.h*.16;return}const S=e.gap(),b=(S.top+S.bottom)/2-scrollY*0,y=Math.max(120,S.bottom-S.top);Je.k=Math.min(.9,y*1.05/(innerHeight*.8)),Je.ox=0,Je.oy=-(b/innerHeight-.5)*M.h},p=M=>{let v=n.get(M);return v||(_(),v=RE[t[M].id](i.n,i.view()),Je.k=1,Je.ox=Je.oy=0,n.set(M,v)),v},m=M=>{const v=(M%t.length+t.length)%t.length;n.has(v)||CE(()=>p(v))};function g(M,v=1.6){r=(M%t.length+t.length)%t.length;const S=t[r];h?.kill(),h=null,i.morph(p(r),v,1),i.u.uDoubt.value=.25,ee.to(i.u.uDoubt,{value:.08,duration:v*1.4,overwrite:!0}),i.u.uMoRate.value=S.rate;const b=Math.round(d/gl)*gl;ee.to({v:d},{v:b,duration:1.2,ease:"power3.inOut",onUpdate(){d=this.targets()[0].v}}),S.id==="starship"&&(h=ee.timeline({delay:v+.5}).to(i.scene.position,{x:.03,duration:.05,repeat:11,yoyo:!0,ease:"none"}).set(i.scene.position,{x:0}).to(i.u.uRise,{value:.5,duration:1.3,ease:"power1.in"},"<").to(i.u.uRise,{value:16,duration:2.6,ease:"power3.in"})),s=performance.now()+S.ms,e.onChange(r,S,S.ms),m(r+1)}const x=(M=9e3)=>{o=performance.now()+M};return{start(){if(!a){a=!0,_(),g(0,2.2);for(let M=1;M<t.length;M++)m(M)}},next(){x(),g(r+1)},prev(){x(),g(r-1)},to(M){x(),g(M)},get index(){return r},setVisible(M){l=M},drag(M){f+=M*.0045,x()},burst(M,v){const S=i.toWorld(M,v);i.u.uBurstAt.value.set(S.x,S.y),ee.timeline().to(i.u.uBurst,{value:1,duration:.12,ease:"power2.out",overwrite:!0}).to(i.u.uBurst,{value:0,duration:1.7,ease:"power3.out"}),x()},hold(M){ee.to(i.u.uHold,{value:M?1:0,duration:M?.7:1.1,ease:M?"power2.out":"power3.inOut",overwrite:!0}),M&&x()},write(M){const v=M.trim().slice(0,16);if(!v){c&&(c=!1,g(r,1.3));return}c=!0,h?.kill(),_();const S=i.view(),b=ph(i.n,{w:S.w*Je.k*1.2,h:S.h*Je.k*1.2},[v],y=>`600 ${y}px "Clash Display"`,[1,.72,.3],[.93,.91,.86],.85,29);for(let y=0;y<i.n;y++)b.pos[y*3]+=Je.ox,b.pos[y*3+1]+=Je.oy;Je.k=1,Je.ox=Je.oy=0,i.morph(b,1.1,.7),i.u.uMoRate.value=1,ee.to({v:d},{v:Math.round(d/gl)*gl,duration:.9,onUpdate(){d=this.targets()[0].v}})},relayout(){n.clear(),a&&g(r,1)},frame(M,v){if(!a)return;u=M,f*=Math.pow(.04,v);const S=t[r];!c&&S.spin==="turn"&&(d+=.12*v),d+=f;const b=c?0:S.spin==="sway"?Math.sin(u*.45)*.35:S.spin==="look"?Math.sin(u*.7)*.3+Math.sin(u*1.9)*.05:0;i.spinSpeed=0,i.u.uSpin.value=d+b;const y=performance.now();l&&!c&&y>s&&y>o&&g(r+1),y<o&&s<o&&(s=o+1200)}}}const Kd=5e3,Zd=75e3;function DE({cues:i,reticle:t,scrollTo:e,topOf:n,onState:r,outro:s}){let o="standby",a=0,l=0,c=0,u=0,d=null;const f=new Set,h=S=>{o=S,r(S,d,Math.max(0,c-performance.now()))},_=S=>(f.add(S),new Promise(b=>S.eventCallback("onComplete",()=>{f.delete(S),b()}))),p=S=>_(ee.delayedCall(S/1e3,()=>{})),m=(S,b=2400)=>{const y={y:scrollY},R=Math.abs(S-scrollY);if(R<4)return Promise.resolve();const T=R>innerHeight*1.2;return _(ee.to(y,{y:S,duration:ee.utils.clamp(T?.9:.5,2.4,R/b),ease:T?"expo.inOut":"power2.inOut",onUpdate:()=>e(y.y)}))},g=(S,b=900,y=2600)=>p(ee.utils.clamp(b,y,(S.textContent??"").trim().split(/\s+/).length/330*6e4)),x=()=>{const S=scrollY+innerHeight*.5,b=i.findIndex(y=>n(y.section)+y.section.offsetHeight>S);return b<0?0:b};async function M(S){const b=()=>S===a&&o==="flying",y={ok:b,glide:m,wait:p,read:g,lock:t.lock};for(let R=x();b();R=(R+1)%i.length){if(d=i[R],r(o,d,0),R===0&&scrollY>10&&(t.lock(null),await m(0,9e3),!b())||(await d.perform(y),!b()))return;if(R===i.length-1&&s){if(t.lock(null),await m(0,9e3),!b()||(d=i[0],await s(y),!b()))return;t.lock(null),document.body.classList.remove("is-piloted"),c=performance.now()+Zd,h("done");return}}}const v={get state(){return o},start(){o==="flying"||o==="off"||(u=performance.now(),h("flying"),document.body.classList.add("is-piloted"),M(++a))},yieldTo(){if(!(o==="off"||o==="standby")){if(o==="done"){c=performance.now()+Zd;return}o==="flying"&&(performance.now()-u<3500&&(l=Math.min(3,l+1)),a++,f.forEach(S=>S.kill()),f.clear(),t.lock(null),document.body.classList.remove("is-piloted")),c=performance.now()+Kd*2**l,h("paused")}},toggle(){if(o==="off"||o==="done"){l=0,o="paused",v.start();return}v.yieldTo(),c=1/0,h("off")},frame(){if(o!=="paused"&&o!=="done")return;const S=c-performance.now();S<=0?v.start():o==="paused"&&r(o,d,S)},arm(){o==="standby"&&(o="paused",c=performance.now()+900)},get total(){return Kd*2**l}};return v}ee.registerPlugin($t);const Rt=(i,t=document)=>{const e=t.querySelector(i);if(!e)throw new Error(`Missing element: ${i}`);return e},an=(i,t=document)=>[...t.querySelectorAll(i)],ci=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),p_=i=>new Promise(t=>setTimeout(t,i)),ic={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}},mh=matchMedia("(prefers-reduced-motion: reduce)").matches,rc=matchMedia("(hover: hover) and (pointer: fine)").matches,_h=innerWidth<860,jd=[1,.72,.3],Jd=[.93,.91,.86],LE=[.5,.5,.55],IE=performance.now();Rt("#filesTrack").innerHTML=Ea.map((i,t)=>`
  <article class="file" data-lock="${ci(i.name)}" style="--i:${t}">
    <header class="mono"><span>${String(t+1).padStart(2,"0")} / ${String(Ea.length).padStart(2,"0")}</span><span class="file__status file__status--${i.orbit}">${ci(i.status)}</span></header>
    <h3 class="file__name">${ci(i.name)}</h3>
    <p class="file__line">${ci(i.line)}</p>
    <p class="file__body">${ci(i.body)}</p>
    ${i.href?`<a class="file__link mono" href="${ci(i.href)}" target="_blank" rel="noopener">Open ${ci(i.href.replace(/^https:\/\/|\/$/g,""))} ↗</a>`:""}
    <span class="file__ghost" aria-hidden="true">${String(t+1).padStart(2,"0")}</span>
  </article>`).join("");Rt("#howList").innerHTML=oE.map((i,t)=>`
  <li class="how__item" data-n="${String(t+1).padStart(2,"0")}"><h3>${ci(i.title)}</h3><p>${ci(i.body)}</p></li>`).join("");Rt("#marquee").innerHTML=Array(4).fill(Ea.map(i=>`<span>${ci(i.name)}</span><i>✦</i>`).join("")).join("");const Mr=Rt("#mail");Mr.href=`mailto:${nc.email}`;Mr.textContent=nc.email;Rt("#gh").href=nc.github;const yi=i=>Rt(`[data-cue="${i}"]`);let Gt=null;try{Gt=new tE(Rt("#gl"),_h?26e3:72e3)}catch(i){console.warn("WebGL unavailable, continuing without particles",i),document.body.classList.add("no-gl")}const Es=new Tg({lerp:.12,wheelMultiplier:1});Es.stop();Es.on("scroll",$t.update);const vr=i=>i.getBoundingClientRect().top+scrollY,UE=i=>Es.scrollTo(i,{immediate:!0,force:!0}),m_=pE(Rt("#reticle"),Rt("#reticleLabel"),rc);rc&&document.body.classList.add("has-reticle");const Xo=_E(Rt("#orbitSvg"),Rt("#orbitCard"),Rt("#orbitLegend"),Ea);let __=0,g_=!1,Qd=-1,tp=0,ep=scrollY,Ws=0,Zc=0,np=0,gh=60,jc=0,ip=0,vl=0;const NE=Rt("#stay"),of=Rt("#marquee"),FE=Rt("#clock"),OE=Rt("#km"),BE=Rt("#hudKm"),v_=Rt("#lightTime");ee.ticker.add(i=>{Es.raf(i*1e3);const t=Math.min(.05,Math.max(1/240,i-tp));if(tp=i,Ws+=(ee.utils.clamp(-1.5,1.5,(scrollY-ep)/t/4e3)-Ws)*.12,ep=scrollY,Re?.frame(i,t),Gt){const s=ni?ee.utils.clamp(0,1,1-scrollY/(innerHeight*.95)):1;Gt.u.uFade.value=s,Gt.u.uVel.value=Ws,Gt.tick(i,t,s>.002)}ir.frame();const e=ir.level,n=ir.onset;Gt&&(Gt.u.uAudio.value=e,Gt.u.uOnset.value=n),m_.frame(e),Xo.frame(t),Br.frame(),ns.setGlow(e),Math.abs(e-Qd)>.015&&(Qd=e,document.documentElement.style.setProperty("--lvl",e.toFixed(3))),vl-=(40+Math.abs(Ws)*900)*t*(Ws<-.02?-1:1);const r=__;if(r&&g_&&(vl=(vl%r-r)%r,of.style.transform=`translate3d(${vl}px,0,0) skewX(${ee.utils.clamp(-12,12,-Ws*18)}deg)`),i-ip>.1){ip=i;const s=uE(),o=ql(s);OE.textContent=o,BE.textContent=o,v_.textContent=dE(hE(s));const a=Math.floor((performance.now()-IE)/1e3),l=Math.floor(a/60),c=a%60;NE.textContent=`You have been here ${l?`${l} min `:""}${c} s. In that time Voyager 1 moved ${ql(a*17)} km further from home.`,FE.textContent=`T+${[a/3600,a/60%60,a%60].map(u=>String(Math.floor(u)).padStart(2,"0")).join(":")}`}Zc++,i-np>1&&(gh=Zc,Zc=0,np=i,jc=gh<38?jc+1:0,Gt&&jc>=2&&Gt.budget===Gt.n&&Gt.setBudget(.5),$s&&D_())});ee.ticker.lagSmoothing(0);const kE=['600 80px "Clash Display"','italic 300 80px "Newsreader"'],Jc=Promise.race([Promise.all(kE.map(i=>document.fonts.load(i))),p_(3e3)]),zE={huddle:1500,webb:3100,voyager:3100,chip:2800,people:2500,name:2700};let ni=!1,x_=0,vh="—";const Qc=Rt("#caption"),HE=Rt("#beatNo");function rp(i){if(!Gt)return null;const t=Gt.n,e=Gt.view();switch(i){case"huddle":return sE(t,e);case"webb":return nE(t,e);case"voyager":return iE(t,e);case"chip":return rE(t,e);case"people":return ph(t,e,_h?["all made","by people."]:["all made by people."],n=>`italic 300 ${n}px "Newsreader"`,Jd,jd,.8,22,.78);case"name":return ph(t,e,_h?["Ayush","Srivastav"]:["Ayush Srivastav"],n=>`600 ${n}px "Clash Display"`,jd,Jd,.84,23,.86)}}async function VE(){if(!Gt||mh)return await Jc,Ta();const i=new URLSearchParams(location.search).get("beat");if(i&&qd.some(e=>e.shape===i)){await Jc;const e=rp(i);if(!e)return;Gt.morph(e,2.5),Gt.spinSpeed=.09,ee.to(Gt.u.uDoubt,{value:.3,duration:2.5}),vh=i;return}const t=qd.filter(e=>e.shape!=="name");for(const[e,n]of t.entries()){if(ni)return;(n.shape==="people"||n.shape==="name")&&await Jc;const r=rp(n.shape);if(!r||ni)return;const s=zE[n.shape],o=n.shape==="people"||n.shape==="name";vh=n.shape,Gt.morph(r,s/1e3*.9,o?.7:1.1),ee.fromTo(Gt.u.uDoubt,{value:1},{value:o?.1:.3,duration:s/1e3,ease:"power2.out"}),o?(Gt.spinSpeed=0,ee.to(Gt.u.uSpin,{value:Math.round(Gt.u.uSpin.value/(Math.PI*2))*Math.PI*2,duration:1.4,ease:"power3.inOut"})):n.shape!=="huddle"&&(Gt.spinSpeed=.09),HE.textContent=`${String(e).padStart(2,"0")} / ${String(t.length-1).padStart(2,"0")}`,GE(n.caption),await p_(s)}Ta()}function GE(i){if(!i){ee.to(Qc,{opacity:0,duration:.4});return}ee.set(Qc,{opacity:1}),ms(Qc,i,1.1)}function Ta(){if(ni)return;ni=!0,x_=performance.now(),document.body.classList.remove("is-loading"),Es.start(),Gt&&(ee.killTweensOf(Gt.u.uDoubt),Gt.u.uDoubt.value=.15,Re&&!mh?Re.start():(Gt.spinSpeed=.012,Gt.morph(h_(Gt.n,Gt.view(),5,LE),2.4,2.5))),YE(),mh?Br.toggle():Br.arm(),(window.requestIdleCallback??(t=>setTimeout(t,1200)))(()=>ns.prepare(),{timeout:4e3})}Rt("#skip").addEventListener("click",Ta);addEventListener("keydown",i=>{!ni&&(i.key==="Enter"||i.key==="Escape"||i.key===" ")&&Ta()});addEventListener("wheel",()=>{ni||Ta()},{passive:!0});const sp="·:+×*<>/\\=-01",op=new WeakMap;function ms(i,t,e=.6){op.get(i)?.kill();const n={p:0};op.set(i,ee.to(n,{p:1,duration:e,ease:"none",onUpdate:()=>{const r=Math.floor(n.p*t.length);i.textContent=t.slice(0,r)+[...t.slice(r,r+12)].map(s=>s===" "?" ":sp[Math.random()*sp.length|0]).join("")},onComplete:()=>{i.textContent=t}}))}function WE(i){const t=(i.textContent??"").trim().split(/\s+/);i.innerHTML=t.map(e=>`<span class="w">${[...e].map(n=>`<span class="ch">${ci(n)}</span>`).join("")}</span>`).join(" ")}function XE(i){i.innerHTML=i.innerHTML.replace(/(<em>.*?<\/em>|[^\s<]+)/g,'<span class="wd">$1</span>')}an(".split").forEach(WE);an(".words").forEach(XE);function YE(){ee.fromTo(".hero__name .ch",{yPercent:115,rotate:6,opacity:0},{yPercent:0,rotate:0,opacity:1,duration:1.05,stagger:.028,ease:"expo.out",delay:.1}),ee.fromTo(".marvel > *, .hero__foot > *, .hud, .dock",{opacity:0,y:16},{opacity:1,y:0,duration:.9,stagger:.06,delay:.35,ease:"expo.out"})}ee.set(".hud, .dock",{opacity:0});an("section:not(.hero) .split").forEach(i=>ee.fromTo(an(".ch",i),{yPercent:110},{yPercent:0,stagger:.018,duration:1,ease:"expo.out",scrollTrigger:{trigger:i,start:"top 85%"}}));an("section:not(.hero) .kicker").forEach(i=>$t.create({trigger:i,start:"top 90%",once:!0,onEnter:()=>ms(i,i.textContent??"",.7)}));an(".words").forEach(i=>ee.to(an(".wd",i),{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:i,start:"top 78%",end:"bottom 52%",scrub:!0}}));ee.fromTo(".distance__num",{letterSpacing:".2em",opacity:0},{letterSpacing:"-.04em",opacity:1,ease:"expo.out",duration:1.6,scrollTrigger:{trigger:".distance__num",start:"top 85%"}});const M_=an(".pale__line"),ns=gE(yi("pale"),Rt("#pale"),M_,Rt("#paleHere"));let xh=null;const qE=ee.matchMedia();qE.add("(min-width: 860px)",()=>{const i=Rt("#filesTrack");return xh=ee.to(i,{x:()=>-(i.scrollWidth-innerWidth+64),ease:"none",scrollTrigger:{trigger:".files",pin:".files__pin",start:"top top",end:()=>`+=${i.scrollWidth-innerWidth+64}`,scrub:.6,invalidateOnRefresh:!0}}).scrollTrigger??null,()=>{xh=null}});an(".file").forEach(i=>{rc&&(i.addEventListener("pointermove",t=>{const e=i.getBoundingClientRect();i.style.setProperty("--rx",`${((t.clientY-e.top)/e.height-.5)*-8}deg`),i.style.setProperty("--ry",`${((t.clientX-e.left)/e.width-.5)*10}deg`)}),i.addEventListener("pointerleave",()=>{i.style.setProperty("--rx","0deg"),i.style.setProperty("--ry","0deg")}))});const $E=Rt("#howIndex");an(".how__item").forEach(i=>$t.create({trigger:i,start:"top 60%",end:"bottom 60%",onToggle:t=>{i.classList.toggle("is-on",t.isActive),t.isActive&&ms($E,i.dataset.n??"",.4)}}));$t.create({start:0,end:"max",onUpdate:i=>ee.set("#prog",{scaleX:i.progress})});Gt&&ee.to(Gt.camera.position,{z:15,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:!0}});Rt("#copy").addEventListener("click",async()=>{const i=Rt("#copy");try{await navigator.clipboard.writeText(nc.email),ms(i,"Copied",.4)}catch{ms(i,"Select and copy above",.4)}setTimeout(()=>ms(i,"Copy address",.4),2200)});rc&&(Mr.addEventListener("pointermove",i=>{const t=Mr.getBoundingClientRect();ee.to(Mr,{x:(i.clientX-t.left-t.width/2)*.12,y:(i.clientY-t.top-t.height/2)*.25,duration:.5,ease:"power3.out"})}),Mr.addEventListener("pointerleave",()=>ee.to(Mr,{x:0,y:0,duration:.9,ease:"elastic.out(1, .4)"})));an('a[href^="#"]').forEach(i=>i.addEventListener("click",t=>{const e=i.getAttribute("href")??"#";e.length<2||(t.preventDefault(),Es.scrollTo(e==="#top"?0:e,{duration:1.6}))}));addEventListener("pointermove",i=>Gt?.setMouse(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight*2-1)),{passive:!0});addEventListener("resize",()=>Gt?.resize());const af=()=>{__=of.scrollWidth/2};af();addEventListener("resize",af);document.fonts.ready.then(af);new IntersectionObserver(([i])=>{g_=i.isIntersecting}).observe(of);const KE=Rt("#mvIdx"),S_=Rt("#mvName"),ap=Rt("#mvLine"),ZE=Rt("#mvBar"),y_=Rt("#mvDots"),E_=Rt(".hero");y_.innerHTML=f_.map((i,t)=>`<button type="button" aria-label="${ci(i.name)}" data-k="${t}"></button>`).join("");const T_=an("button",y_);function jE(i,t,e){KE.textContent=String(i+1).padStart(2,"0"),ms(S_,t.name,.55),ee.fromTo(ap,{opacity:0,y:8},{opacity:1,y:0,duration:.6,delay:.25,ease:"expo.out",onStart:()=>{ap.textContent=t.line}}),T_.forEach((n,r)=>n.classList.toggle("is-on",r===i)),ee.fromTo(ZE,{scaleX:0},{scaleX:1,duration:e/1e3,ease:"none",overwrite:!0})}const Re=Gt?PE(Gt,f_,{onChange:jE,gap:()=>({top:Rt("#marvel").getBoundingClientRect().bottom+scrollY+8,bottom:Rt(".hero__name").getBoundingClientRect().top+scrollY-8})}):null;Re||(Rt("#marvel").hidden=!0);T_.forEach(i=>i.addEventListener("click",()=>Re?.to(Number(i.dataset.k))));Rt("#mvPrev").addEventListener("click",()=>Re?.prev());Rt("#mvNext").addEventListener("click",()=>Re?.next());let b_=!0;new IntersectionObserver(([i])=>{b_=i.isIntersecting,Re?.setVisible(i.isIntersecting)},{threshold:.35}).observe(E_);let Qe=null;const JE=i=>!i?.closest?.("a, button, input, label");E_.addEventListener("pointerdown",i=>{!Re||!ni||!JE(i.target)||(Gt?.setMouse(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight*2-1)),Qe={x:i.clientX,lx:i.clientX,dragged:!1,held:!1,timer:window.setTimeout(()=>{Qe&&!Qe.dragged&&(Qe.held=!0,Re.hold(!0))},240)})});addEventListener("pointermove",i=>{!Qe||!Re||(!Qe.dragged&&Math.abs(i.clientX-Qe.x)>7&&(Qe.dragged=!0,clearTimeout(Qe.timer),Qe.held&&(Re.hold(!1),Qe.held=!1)),Qe.dragged&&Re.drag(i.clientX-Qe.lx),Qe.lx=i.clientX)},{passive:!0});const w_=i=>{!Qe||!Re||(clearTimeout(Qe.timer),Qe.held?Re.hold(!1):!Qe.dragged&&i.type==="pointerup"&&Re.burst(i.clientX,i.clientY),Qe=null)};addEventListener("pointerup",w_);addEventListener("pointercancel",w_);addEventListener("keydown",i=>{!Re||!ni||!b_||i.target?.closest?.("input")||(i.key==="ArrowRight"?Re.next():i.key==="ArrowLeft"&&Re.prev())});const ba=Rt("#write");let lp=0;ba.addEventListener("input",()=>{clearTimeout(lp),lp=window.setTimeout(()=>Re?.write(ba.value),260)});ba.addEventListener("keydown",i=>{(i.key==="Enter"||i.key==="Escape")&&ba.blur()});let cp=0;addEventListener("resize",()=>{clearTimeout(cp),cp=window.setTimeout(()=>{ni&&Re?.relayout()},250)});const lf=[{id:"hero",label:"Hello",section:yi("hero"),perform:async i=>{if(await i.glide(0),!!i.ok()&&(i.lock(S_,"Marvel"),await i.wait(1500),!!i.ok())){if(Re&&Gt){const t=innerWidth*(innerWidth>=860?.64:.5),e=innerHeight*.34;if(i.lock({x:t,y:e},"Click · scatter"),await i.wait(500),!i.ok()||(Re.burst(t,e),await i.wait(1300),!i.ok()))return}i.lock(Rt(".hero__name"),"Lock · Ayush Srivastav"),await i.wait(1100),i.ok()&&(i.lock(Rt(".hero__line"),"Reading"),await i.read(Rt(".hero__line"),1100),i.ok()&&(i.lock(Rt(".hero__now"),"Now"),await i.wait(1e3)))}}},{id:"thesis",label:"Why",section:yi("thesis"),perform:async i=>{const t=yi("thesis");if(i.lock(null),await i.glide(vr(t)-innerHeight*.08),!i.ok())return;for(const n of an(".words",t))if(i.lock(n,"Reading"),await i.glide(vr(n)+n.offsetHeight-innerHeight*.5,650),!i.ok()||(await i.wait(700),!i.ok()))return;const e=Rt(".thesis__back");i.lock(e,"Lock · back this"),await i.wait(1200)}},{id:"distance",label:"Far",section:yi("distance"),perform:async i=>{const t=yi("distance");if(i.lock(null),await i.glide(vr(t)-innerHeight*.08),!!i.ok()&&(i.lock(Rt(".distance__num"),"Tracking · Voyager 1"),await i.wait(1500),!!i.ok())){for(const e of an(".words",t))if(i.lock(e,"Reading"),await i.glide(vr(e)+e.offsetHeight-innerHeight*.5,650),!i.ok()||(await i.wait(500),!i.ok()))return}}},{id:"pale",label:"Home",section:yi("pale"),perform:async i=>{const t=ns.st;i.lock(null);for(const[e,n]of ns.stops.entries())if(await i.glide(t.start+(t.end-t.start)*Math.min(1,n+(e?.05:0)),e?1100:2400),!i.ok()||(e>=2&&i.lock(ns.dot,e===ns.stops.length-1?"Earth · 0.12 pixel":"Earth · less than a pixel"),await i.read(M_[e],e===ns.stops.length-1?2400:1300,2600),!i.ok()))return;i.lock(null),await i.glide(t.end+4)}},{id:"orbit",label:"Orbit",section:yi("orbit"),perform:async i=>{if(i.lock(null),await i.glide(vr(Rt(".orbit__stage"))-innerHeight*.2),!!i.ok()){for(const t of["say","act","duet"]){const e=Xo.el(t);if(e&&(Xo.show(t),i.lock(e,`Lock · ${Ea.find(n=>n.id===t)?.name}`),await i.wait(1500),!i.ok())){Xo.show(null);return}}Xo.show(null)}}},{id:"files",label:"Projects",section:yi("files"),perform:async i=>{const t=an(".file");i.lock(null);for(const[e,n]of t.entries()){const r=xh,s=r?r.start+(r.end-r.start)*(e/(t.length-1)):vr(n)-innerHeight*.15;if(await i.glide(s,r?2600:2e3),!i.ok()||(i.lock(n,`File ${String(e+1).padStart(2,"0")}`),await i.read(n,1e3,1700),!i.ok()))return}}},{id:"how",label:"How",section:yi("how"),perform:async i=>{for(const t of an(".how__item"))if(await i.glide(vr(t)-innerHeight*.4,1800),!i.ok()||(i.lock(Rt("h3",t),`Principle ${t.dataset.n}`),await i.read(t,900,1600),!i.ok()))return}},{id:"contact",label:"Signal",section:yi("contact"),perform:async i=>{i.lock(null),await i.glide(document.documentElement.scrollHeight-innerHeight),i.ok()&&(i.lock(Mr,"Lock · say hello"),await i.wait(1600),i.ok()&&(i.lock(v_,"Light time · Voyager 1"),await i.wait(1600),i.ok()&&(i.lock(null),await i.wait(2800))))}}],Mh=Rt("#pilot"),QE=Rt("#pilotState"),tT=Rt("#pilotChapter"),A_=Rt("#pilotSegs");A_.innerHTML=lf.map(()=>"<i></i>").join("");const eT=an("i",A_);let up="";function nT(i,t,e){const n=t?lf.indexOf(t):-1,r=i==="paused"?`Resumes in ${Math.ceil(e/1e3)}`:i==="off"?"Autopilot off":i==="done"?"Your turn":"Autopilot",s=i==="flying"&&t?`${String(n+1).padStart(2,"0")} · ${t.label}`:i==="paused"?"You are driving":i==="off"?"Tap to turn on":i==="done"?"Tour done · tap to replay":"Standing by";Mh.style.setProperty("--p",i==="paused"?String(1-e/Br.total):"0");const o=i+r+s;o!==up&&(up=o,document.body.dataset.pilot=i,Mh.setAttribute("aria-pressed",String(i!=="off"&&i!=="done")),QE.textContent=r,tT.textContent=s,eT.forEach((a,l)=>a.classList.toggle("is-on",l<=n&&i==="flying")))}const Br=DE({cues:lf,reticle:m_,scrollTo:UE,topOf:vr,onState:nT,outro:async i=>{if(!Re||!Gt)return;const t=innerWidth*(innerWidth>=860?.64:.5),e=innerHeight*.34;i.lock({x:t,y:e},"Hold · gather"),Gt.setMouse(t/innerWidth*2-1,-(e/innerHeight*2-1)),await i.wait(500),i.ok()&&(Re.hold(!0),await i.wait(1600),Re.hold(!1),i.ok()&&(await i.wait(700),i.ok()&&(i.lock(ba,"Type · write"),await i.wait(1500),i.ok()&&(i.lock(Rt("#mvHint"),"Your turn"),await i.wait(1800)))))}});Mh.addEventListener("click",()=>Br.toggle());const iT=i=>{!ni||performance.now()-x_<400||i.type==="keydown"&&["Shift","Alt","Meta","Control"].includes(i.key)||i.target?.closest?.("#pilot")||Br.yieldTo()};["wheel","touchstart","keydown","pointerdown"].forEach(i=>addEventListener(i,iT,{passive:!0}));const rT=Rt("#prelude"),Sh=Rt("#sound"),yh=Rt("#introSound"),ir=bg(rT),R_=()=>{const i=ir.playing;Sh.textContent=i?"Sound on":"Sound off",Sh.setAttribute("aria-pressed",String(i)),yh.textContent=i?"♪ Prelude in C":"♪ Play with sound",yh.classList.toggle("is-on",i),document.body.classList.toggle("has-sound",i)},cf=async()=>{await ir.start()&&(ic.set("as-sound","on"),R_())},C_=async()=>{ir.playing?(ir.stop(),ic.set("as-sound","off"),R_()):await cf()};Sh.addEventListener("click",C_);yh.addEventListener("click",i=>{i.stopPropagation(),C_()});const P_=()=>{["pointerdown","keydown","touchend"].forEach(i=>removeEventListener(i,P_,!0)),ic.get("as-sound")!=="off"&&!ir.playing&&cf()};["pointerdown","keydown","touchend"].forEach(i=>addEventListener(i,P_,{capture:!0,passive:!0}));ic.get("as-sound")!=="off"&&cf();const sT={hero:.5,thesis:.4,distance:.4,pale:.9,orbit:.45,files:.42,how:.38,contact:.55};an("[data-cue]").forEach(i=>$t.create({trigger:i,start:"top 55%",end:"bottom 55%",onToggle:t=>{t.isActive&&ir.setMood(sT[i.dataset.cue??""]??.45)}}));const oT=Rt("#instrument");let $s=!1;function D_(){Rt("#dFps").textContent=String(gh),Rt("#dDots").textContent=Gt?`${ql(Gt.budget)} / ${ql(Gt.n)}`:"no WebGL",Rt("#dPx").textContent=Gt?Gt.renderer.getPixelRatio().toFixed(2):"—",Rt("#dBeat").textContent=ni?"sky":vh,Rt("#dPilot").textContent=Br.state}addEventListener("keydown",i=>{i.target?.closest?.("input")||(i.shiftKey&&i.key.toLowerCase()==="a"||i.key==="Escape"&&$s)&&($s=i.key==="Escape"?!1:!$s,oT.hidden=!$s,$s&&D_())});Object.assign(window,{__site:{pilot:Br,lenis:Es,reel:Re,field:Gt,get introDone(){return ni}}});addEventListener("pagehide",()=>Gt?.dispose());VE();
