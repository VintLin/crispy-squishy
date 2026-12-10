(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var md={exports:{}},pl={};var Sv;function fE(){if(Sv)return pl;Sv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return pl.Fragment=t,pl.jsx=i,pl.jsxs=i,pl}var xv;function hE(){return xv||(xv=1,md.exports=fE()),md.exports}var ce=hE(),gd={exports:{}},re={};var Mv;function dE(){if(Mv)return re;Mv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=y&&L[y]||L["@@iterator"],typeof L=="function"?L:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function T(L,tt,gt){this.props=L,this.context=tt,this.refs=x,this.updater=gt||N}T.prototype.isReactComponent={},T.prototype.setState=function(L,tt){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,tt,"setState")},T.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function P(){}P.prototype=T.prototype;function w(L,tt,gt){this.props=L,this.context=tt,this.refs=x,this.updater=gt||N}var O=w.prototype=new P;O.constructor=w,M(O,T.prototype),O.isPureReactComponent=!0;var U=Array.isArray;function E(){}var D={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function z(L,tt,gt){var yt=gt.ref;return{$$typeof:o,type:L,key:tt,ref:yt!==void 0?yt:null,props:gt}}function I(L,tt){return z(L.type,tt,L.props)}function J(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function ot(L){var tt={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(gt){return tt[gt]})}var H=/\/+/g;function et(L,tt){return typeof L=="object"&&L!==null&&L.key!=null?ot(""+L.key):tt.toString(36)}function q(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(E,E):(L.status="pending",L.then(function(tt){L.status==="pending"&&(L.status="fulfilled",L.value=tt)},function(tt){L.status==="pending"&&(L.status="rejected",L.reason=tt)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function V(L,tt,gt,yt,Et){var Ot=typeof L;(Ot==="undefined"||Ot==="boolean")&&(L=null);var jt=!1;if(L===null)jt=!0;else switch(Ot){case"bigint":case"string":case"number":jt=!0;break;case"object":switch(L.$$typeof){case o:case t:jt=!0;break;case S:return jt=L._init,V(jt(L._payload),tt,gt,yt,Et)}}if(jt)return Et=Et(L),jt=yt===""?"."+et(L,0):yt,U(Et)?(gt="",jt!=null&&(gt=jt.replace(H,"$&/")+"/"),V(Et,tt,gt,"",function(Me){return Me})):Et!=null&&(J(Et)&&(Et=I(Et,gt+(Et.key==null||L&&L.key===Et.key?"":(""+Et.key).replace(H,"$&/")+"/")+jt)),tt.push(Et)),1;jt=0;var Mt=yt===""?".":yt+":";if(U(L))for(var zt=0;zt<L.length;zt++)yt=L[zt],Ot=Mt+et(yt,zt),jt+=V(yt,tt,gt,Ot,Et);else if(zt=b(L),typeof zt=="function")for(L=zt.call(L),zt=0;!(yt=L.next()).done;)yt=yt.value,Ot=Mt+et(yt,zt++),jt+=V(yt,tt,gt,Ot,Et);else if(Ot==="object"){if(typeof L.then=="function")return V(q(L),tt,gt,yt,Et);throw tt=String(L),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return jt}function ft(L,tt,gt){if(L==null)return L;var yt=[],Et=0;return V(L,yt,"","",function(Ot){return tt.call(gt,Ot,Et++)}),yt}function Z(L){if(L._status===-1){var tt=L._result,gt=tt();gt.then(function(yt){(L._status===0||L._status===-1)&&(L._status=1,L._result=yt,gt.status===void 0&&(gt.status="fulfilled",gt.value=yt))},function(yt){(L._status===0||L._status===-1)&&(L._status=2,L._result=yt,gt.status===void 0&&(gt.status="rejected",gt.reason=yt))}),L._status===-1&&(L._status=0,L._result=gt)}if(L._status===1)return L._result.default;throw L._result}var K=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function ct(L){var tt=D.T,gt={};gt.types=tt!==null?tt.types:null,D.T=gt;try{var yt=L(),Et=D.S;Et!==null&&Et(gt,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(E,K)}catch(Ot){K(Ot)}finally{tt!==null&&gt.types!==null&&(tt.types=gt.types),D.T=tt}}function At(L){var tt=D.T;if(tt!==null){var gt=tt.types;gt===null?tt.types=[L]:gt.indexOf(L)===-1&&gt.push(L)}else ct(At.bind(null,L))}var Gt={map:ft,forEach:function(L,tt,gt){ft(L,function(){tt.apply(this,arguments)},gt)},count:function(L){var tt=0;return ft(L,function(){tt++}),tt},toArray:function(L){return ft(L,function(tt){return tt})||[]},only:function(L){if(!J(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return re.Activity=g,re.Children=Gt,re.Component=T,re.Fragment=i,re.Profiler=l,re.PureComponent=w,re.StrictMode=s,re.Suspense=m,re.ViewTransition=_,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=D,re.__COMPILER_RUNTIME={__proto__:null,c:function(L){return D.H.useMemoCache(L)}},re.addTransitionType=At,re.cache=function(L){return function(){return L.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(L,tt,gt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var yt=M({},L.props),Et=L.key;if(tt!=null)for(Ot in tt.key!==void 0&&(Et=""+tt.key),tt)!W.call(tt,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&tt.ref===void 0||(yt[Ot]=tt[Ot]);var Ot=arguments.length-2;if(Ot===1)yt.children=gt;else if(1<Ot){for(var jt=Array(Ot),Mt=0;Mt<Ot;Mt++)jt[Mt]=arguments[Mt+2];yt.children=jt}return z(L.type,Et,yt)},re.createContext=function(L){return L={$$typeof:h,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:c,_context:L},L},re.createElement=function(L,tt,gt){var yt,Et={},Ot=null;if(tt!=null)for(yt in tt.key!==void 0&&(Ot=""+tt.key),tt)W.call(tt,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=tt[yt]);var jt=arguments.length-2;if(jt===1)Et.children=gt;else if(1<jt){for(var Mt=Array(jt),zt=0;zt<jt;zt++)Mt[zt]=arguments[zt+2];Et.children=Mt}if(L&&L.defaultProps)for(yt in jt=L.defaultProps,jt)Et[yt]===void 0&&(Et[yt]=jt[yt]);return z(L,Ot,Et)},re.createRef=function(){return{current:null}},re.forwardRef=function(L){return{$$typeof:d,render:L}},re.isValidElement=J,re.lazy=function(L){return{$$typeof:S,_payload:{_status:-1,_result:L},_init:Z}},re.memo=function(L,tt){return{$$typeof:p,type:L,compare:tt===void 0?null:tt}},re.startTransition=ct,re.unstable_useCacheRefresh=function(){return D.H.useCacheRefresh()},re.use=function(L){return D.H.use(L)},re.useActionState=function(L,tt,gt){return D.H.useActionState(L,tt,gt)},re.useCallback=function(L,tt){return D.H.useCallback(L,tt)},re.useContext=function(L){return D.H.useContext(L)},re.useDebugValue=function(){},re.useDeferredValue=function(L,tt){return D.H.useDeferredValue(L,tt)},re.useEffect=function(L,tt){return D.H.useEffect(L,tt)},re.useEffectEvent=function(L){return D.H.useEffectEvent(L)},re.useId=function(){return D.H.useId()},re.useImperativeHandle=function(L,tt,gt){return D.H.useImperativeHandle(L,tt,gt)},re.useInsertionEffect=function(L,tt){return D.H.useInsertionEffect(L,tt)},re.useLayoutEffect=function(L,tt){return D.H.useLayoutEffect(L,tt)},re.useMemo=function(L,tt){return D.H.useMemo(L,tt)},re.useOptimistic=function(L,tt){return D.H.useOptimistic(L,tt)},re.useReducer=function(L,tt,gt){return D.H.useReducer(L,tt,gt)},re.useRef=function(L){return D.H.useRef(L)},re.useState=function(L){return D.H.useState(L)},re.useSyncExternalStore=function(L,tt,gt){return D.H.useSyncExternalStore(L,tt,gt)},re.useTransition=function(){return D.H.useTransition()},re.version="19.3.1",re}var yv;function kp(){return yv||(yv=1,gd.exports=dE()),gd.exports}var Sn=kp(),_d={exports:{}},ml={},vd={exports:{}},Sd={};var Ev;function pE(){return Ev||(Ev=1,(function(o){function t(q,V){var ft=q.length;q.push(V);t:for(;0<ft;){var Z=ft-1>>>1,K=q[Z];if(0<l(K,V))q[Z]=V,q[ft]=K,ft=Z;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var V=q[0],ft=q.pop();if(ft!==V){q[0]=ft;t:for(var Z=0,K=q.length,ct=K>>>1;Z<ct;){var At=2*(Z+1)-1,Gt=q[At],L=At+1,tt=q[L];if(0>l(Gt,ft))L<K&&0>l(tt,Gt)?(q[Z]=tt,q[L]=ft,Z=L):(q[Z]=Gt,q[At]=ft,Z=At);else if(L<K&&0>l(tt,ft))q[Z]=tt,q[L]=ft,Z=L;else break t}}return V}function l(q,V){var ft=q.sortIndex-V.sortIndex;return ft!==0?ft:q.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],S=1,g=null,_=3,y=!1,b=!1,N=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function w(q){for(var V=i(p);V!==null;){if(V.callback===null)s(p);else if(V.startTime<=q)s(p),V.sortIndex=V.expirationTime,t(m,V);else break;V=i(p)}}function O(q){if(N=!1,w(q),!b)if(i(m)!==null)b=!0,U||(U=!0,J());else{var V=i(p);V!==null&&et(O,V.startTime-q)}}var U=!1,E=-1,D=5,W=-1;function z(){return M?!0:!(o.unstable_now()-W<D)}function I(){if(M=!1,U){var q=o.unstable_now();W=q;var V=!0;try{t:{b=!1,N&&(N=!1,T(E),E=-1),y=!0;var ft=_;try{e:{for(w(q),g=i(m);g!==null&&!(g.expirationTime>q&&z());){var Z=g.callback;if(typeof Z=="function"){g.callback=null,_=g.priorityLevel;var K=Z(g.expirationTime<=q);if(q=o.unstable_now(),typeof K=="function"){g.callback=K,w(q),V=!0;break e}g===i(m)&&s(m),w(q)}else s(m);g=i(m)}if(g!==null)V=!0;else{var ct=i(p);ct!==null&&et(O,ct.startTime-q),V=!1}}break t}finally{g=null,_=ft,y=!1}V=void 0}}finally{V?J():U=!1}}}var J;if(typeof P=="function")J=function(){P(I)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,H=ot.port2;ot.port1.onmessage=I,J=function(){H.postMessage(null)}}else J=function(){x(I,0)};function et(q,V){E=x(function(){q(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(q){switch(_){case 1:case 2:case 3:var V=3;break;default:V=_}var ft=_;_=V;try{return q()}finally{_=ft}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,V){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ft=_;_=q;try{return V()}finally{_=ft}},o.unstable_scheduleCallback=function(q,V,ft){var Z=o.unstable_now();switch(typeof ft=="object"&&ft!==null?(ft=ft.delay,ft=typeof ft=="number"&&0<ft?Z+ft:Z):ft=Z,q){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=ft+K,q={id:S++,callback:V,priorityLevel:q,startTime:ft,expirationTime:K,sortIndex:-1},ft>Z?(q.sortIndex=ft,t(p,q),i(m)===null&&q===i(p)&&(N?(T(E),E=-1):N=!0,et(O,ft-Z))):(q.sortIndex=K,t(m,q),b||y||(b=!0,U||(U=!0,J()))),q},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(q){var V=_;return function(){var ft=_;_=V;try{return q.apply(this,arguments)}finally{_=ft}}}})(Sd)),Sd}var Tv;function mE(){return Tv||(Tv=1,vd.exports=pE()),vd.exports}var xd={exports:{}},zn={};var bv;function gE(){if(bv)return zn;bv=1;var o=kp();function t(S){var g="https://react.dev/errors/"+S;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+S+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,g,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:S,containerInfo:g,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(S,g){if(S==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(S){return{$$typeof:c,_reason:S}},zn.createPortal=function(S,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(S,g,null,_)},zn.flushSync=function(S){var g=m.T,_=s.p;try{if(m.T=null,s.p=2,S)return S()}finally{m.T=g,s.p=_,s.d.f()}},zn.preconnect=function(S,g){typeof S=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(S,g))},zn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},zn.preinit=function(S,g){if(typeof S=="string"&&g&&typeof g.as=="string"){var _=g.as,y=p(_,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,N=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(S,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:N}):_==="script"&&s.d.X(S,{crossOrigin:y,integrity:b,fetchPriority:N,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},zn.preinitModule=function(S,g){if(typeof S=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=p(g.as,g.crossOrigin);s.d.M(S,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(S)},zn.preload=function(S,g){if(typeof S=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,y=p(_,g.crossOrigin);s.d.L(S,_,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},zn.preloadModule=function(S,g){if(typeof S=="string")if(g){var _=p(g.as,g.crossOrigin);s.d.m(S,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(S)},zn.requestFormReset=function(S){s.d.r(S)},zn.unstable_batchedUpdates=function(S,g){return S(g)},zn.useFormState=function(S,g,_){return m.H.useFormState(S,g,_)},zn.useFormStatus=function(){return m.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var Av;function _E(){if(Av)return xd.exports;Av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),xd.exports=gE(),xd.exports}var Rv;function vE(){if(Rv)return ml;Rv=1;var o=mE(),t=kp(),i=_E();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,R=u.child;R;){if(R===a){v=!0,a=u,r=f;break}if(R===r){v=!0,r=u,a=f;break}R=R.sibling}if(!v){for(R=f.child;R;){if(R===a){v=!0,a=f,r=u;break}if(R===r){v=!0,r=f,a=u;break}R=R.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=_(e);return a===null||N(n,e,a.child,{foundSelf:!1}),n}function N(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,T=null;function P(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function w(e,n,a){return e===a?(T=e,!1):e===n?(T!==null&&(x=e),!0):!1}function O(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function U(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,D=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),et=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ft=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),ct=Symbol.for("react.activity"),At=Symbol.for("react.legacy_hidden"),Gt=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),gt=Symbol.iterator;function yt(e){return e===null||typeof e!="object"?null:(e=gt&&e[gt]||e["@@iterator"],typeof e=="function"?e:null)}var Et=Symbol.for("react.client.reference");function Ot(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Et?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case I:return"Fragment";case ot:return"Profiler";case J:return"StrictMode";case V:return"Suspense";case ft:return"SuspenseList";case ct:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case z:return"Portal";case et:return e.displayName||"Context";case H:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Z:return n=e.displayName||null,n!==null?n:Ot(e.type)||"Memo";case K:n=e._payload,e=e._init;try{return Ot(e(n))}catch{}}return null}var jt=Array.isArray,Mt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Me={pending:!1,data:null,method:null,action:null},ge=[],je=-1;function Ie(e){return{current:e}}function Ne(e){0>je||(e.current=ge[je],ge[je]=null,je--)}function ee(e,n){je++,ge[je]=e.current,e.current=n}var fn=Ie(null),$e=Ie(null),hn=Ie(null),Nn=Ie(null);function Ln(e,n){switch(ee(hn,n),ee($e,e),ee(fn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?C_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=C_(n),e=w_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ne(fn),ee(fn,e)}function Y(){Ne(fn),Ne($e),Ne(hn)}function Gn(e){var n=e.memoizedState;n!==null&&(Vr._currentValue=n.memoizedState,ee(Nn,e)),n=fn.current;var a=w_(n,e.type);n!==a&&(ee($e,e),ee(fn,a))}function Be(e){$e.current===e&&(Ne(fn),Ne($e)),Nn.current===e&&(Ne(Nn),Vr._currentValue=Me)}var ke,Ft;function We(e){if(ke===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ke=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ke+e+Ft}var $t=!1;function ae(e,n){if(!e||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Ht){var Q=Ht}Reflect.construct(e,[],St)}else{try{St.call()}catch(Ht){Q=Ht}St=!1;try{var rt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new e}finally{St&&(rt!==void 0?Object.defineProperty(e.prototype,"props",rt):delete e.prototype.props)}}}else{try{throw Error()}catch(Ht){Q=Ht}(St=e())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Ht){if(Ht&&Q&&typeof Ht.stack=="string")return[Ht.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],R=f[1];if(v&&R){var B=v.split(`
`),$=R.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===$.length)for(r=B.length-1,u=$.length-1;1<=r&&0<=u&&B[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==$[u]){var ut=`
`+B[r].replace(" at new "," at ");return e.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",e.displayName)),ut}while(1<=r&&0<=u);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?We(a):""}function F(e,n){switch(e.tag){case 26:case 27:case 5:return We(e.type);case 16:return We("Lazy");case 13:return e.child!==n&&n!==null?We("Suspense Fallback"):We("Suspense");case 19:return We("SuspenseList");case 0:case 15:return ae(e.type,!1);case 11:return ae(e.type.render,!1);case 1:return ae(e.type,!0);case 31:return We("Activity");case 30:return We("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=F(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var it=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,xt=o.unstable_cancelCallback,Dt=o.unstable_shouldYield,Pt=o.unstable_requestPaint,dt=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,G=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,pt=o.unstable_LowPriority,Lt=o.unstable_IdlePriority,Rt=o.log,Ut=o.unstable_setDisableYieldValue,Qt=null,te=null;function Tt(e){if(typeof Rt=="function"&&Ut(e),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Qt,e)}catch{}}var Wt=Math.clz32?Math.clz32:Ue,fe=Math.log,Vt=Math.LN2;function Ue(e){return e>>>=0,e===0?32:31-(fe(e)/Vt|0)|0}var en=256,li=262144,Ts=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function er(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?u=Oi(r):(v&=R,v!==0?u=Oi(v):a||(a=R&~e,a!==0&&(u=Oi(a))))):(R=r&~f,R!==0?u=Oi(R):v!==0?u=Oi(v):a||(a=r&~e,a!==0&&(u=Oi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ia(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Mo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Wt(a),u=1<<r;n|=e[r],a&=~u}return n}function ha(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nr(){var e=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),e}function ir(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Fa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ar(e,n,a,r,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,B=e.expirationTimes,$=e.hiddenUpdates;for(a=v&~a;0<a;){var ut=31-Wt(a),St=1<<ut;R[ut]=0,B[ut]=-1;var Q=$[ut];if(Q!==null)for($[ut]=null,ut=0;ut<Q.length;ut++){var rt=Q[ut];rt!==null&&(rt.lane&=-536870913)}a&=~St}r!==0&&yo(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function yo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Wt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Eo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Wt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Ba(e,n){var a=n&-n;return a=(a&42)!==0?1:To(a),(a&(e.suspendedLanes|n))!==0?0:a}function To(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function sr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function bo(){var e=zt.p;return e!==0?e:(e=window.event,e===void 0?32:hv(e.type))}function zl(e,n){var a=zt.p;try{return zt.p=e,n()}finally{zt.p=a}}var Pi=Math.random().toString(36).slice(2),xn="__reactFiber$"+Pi,Un="__reactProps$"+Pi,C="__reactContainer$"+Pi,X="__reactEvents$"+Pi,ht="__reactListeners$"+Pi,at="__reactHandles$"+Pi,st="__reactResources$"+Pi,Ct="__reactMarker$"+Pi,kt="__reactLoad$"+Pi;function wt(e){delete e[xn],delete e[Un],delete e[ht],delete e[at]}function Bt(e){var n;if(n=e[xn])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[xn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=q_(e);e!==null;){if(a=e[xn])return a;e=q_(e)}return n}e=a,a=e.parentNode}return null}function Yt(e){if(e=e[xn]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ne(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function he(e){var n=e[st];return n||(n=e[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function It(e){e[Ct]=!0}function ve(e){e[kt]=void 0}var nn=new Set,ze={};function Re(e,n){an(e,n),an(e+"Capture",n)}function an(e,n){for(ze[e]=n,e=0;e<n.length;e++)nn.add(n[e])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},we={};function da(e){return it.call(we,e)?!0:it.call(bn,e)?!1:Zt.test(e)?we[e]=!0:(bn[e]=!0,!1)}var se=!1;function bs(){var e=se;return se=!1,e}function ui(e,n,a){if(da(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function xi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function de(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Oe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ti(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Je(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ln(e){if(!e._valueTracker){var n=ti(e)?"checked":"value";e._valueTracker=Je(e,n,""+e[n])}}function Mi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ti(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Hl=/[\n"\\]/g;function yi(e){return e.replace(Hl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(e,n,a,r,u,f,v,R){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Oe(n)):e.value!==""+Oe(n)&&(e.value=""+Oe(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?v==="number"&&e.value==n?qc(e,Oe(e.value)):qc(e,Oe(n)):a!=null?qc(e,Oe(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+Oe(R):e.removeAttribute("name")}function _m(e,n,a,r,u,f,v,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ln(e);return}a=a!=null?""+Oe(a):"",n=n!=null?""+Oe(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=R?e.checked:!!r,e.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),ln(e)}function qc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function rr(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Oe(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function vm(e,n,a){if(n!=null&&(n=""+Oe(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Oe(a):""}function Sm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(jt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Oe(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),ln(e)}function or(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ux=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Ux.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Mm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(xm(e,u,r),se=!0)}else for(var f in n)n.hasOwnProperty(f)&&xm(e,f,n[f])}function Yc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ox=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Px=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(e){return Px.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zi(){}var Zc=null;function Kc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var lr=null,ur=null;function ym(e){var n=Yt(e);if(n&&(e=n.stateNode)){var a=e[Un]||null;t:switch(e=n.stateNode,n.type){case"input":if(Wc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Un]||null;if(!u)throw Error(s(90));Wc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Mi(r)}break t;case"textarea":vm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&rr(e,!!a.multiple,n,!1)}}}var Qc=!1;function Em(e,n,a){if(Qc)return e(n,a);Qc=!0;try{var r=e(n);return r}finally{if(Qc=!1,(lr!==null||ur!==null)&&(Gu(),lr&&(n=lr,e=ur,ur=lr=null,ym(n),e)))for(n=0;n<e.length;n++)ym(e[n])}}function Ao(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jc=!1;if(pa)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){Jc=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{Jc=!1}var za=null,jc=null,Vl=null;function Tm(){if(Vl)return Vl;var e,n=jc,a=n.length,r,u="value"in za?za.value:za.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return Vl=u.slice(e,1<r?1-r:void 0)}function Xl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function kl(){return!0}function bm(){return!1}function qn(e){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?kl:bm,this.isPropagationStopped=bm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=qn(Ha),Co=E({},Ha,{view:0,detail:0}),Ix=qn(Co),$c,tf,wo,ql=E({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wo&&(wo&&e.type==="mousemove"?($c=e.screenX-wo.screenX,tf=e.screenY-wo.screenY):tf=$c=0,wo=e),$c)},movementY:function(e){return"movementY"in e?e.movementY:tf}}),Am=qn(ql),Fx=E({},ql,{dataTransfer:0}),Bx=qn(Fx),zx=E({},Co,{relatedTarget:0}),ef=qn(zx),Hx=E({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=qn(Hx),Vx=E({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xx=qn(Vx),kx=E({},Ha,{data:0}),Rm=qn(kx),Wx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Yx[e])?!!n[e]:!1}function nf(){return Zx}var Kx=E({},Co,{key:function(e){if(e.key){var n=Wx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Xl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nf,charCode:function(e){return e.type==="keypress"?Xl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qx=qn(Kx),Jx=E({},ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=qn(Jx),jx=E({},Ha,{submitter:0}),$x=qn(jx),tM=E({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nf}),eM=qn(tM),nM=E({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=qn(nM),aM=E({},ql,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=qn(aM),rM=E({},Ha,{newState:0,oldState:0,source:0}),oM=qn(rM),lM=[9,13,27,32],af=pa&&"CompositionEvent"in window,Do=null;pa&&"documentMode"in document&&(Do=document.documentMode);var uM=pa&&"TextEvent"in window&&!Do,wm=pa&&(!af||Do&&8<Do&&11>=Do),Dm=" ",Nm=!1;function Lm(e,n){switch(e){case"keyup":return lM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Um(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var cr=!1;function cM(e,n){switch(e){case"compositionend":return Um(n);case"keypress":return n.which!==32?null:(Nm=!0,Dm);case"textInput":return e=n.data,e===Dm&&Nm?null:e;default:return null}}function fM(e,n){if(cr)return e==="compositionend"||!af&&Lm(e,n)?(e=Tm(),Vl=jc=za=null,cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wm&&n.locale!=="ko"?null:n.data;default:return null}}var hM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!hM[e.type]:n==="textarea"}function Pm(e,n,a,r){lr?ur?ur.push(r):ur=[r]:lr=r,n=Yu(n,"onChange"),0<n.length&&(a=new Wl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var No=null,Lo=null;function dM(e){y_(e,0)}function Yl(e){var n=ne(e);if(Mi(n))return e}function Im(e,n){if(e==="change")return n}var Fm=!1;if(pa){var sf;if(pa){var rf="oninput"in document;if(!rf){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),rf=typeof Bm.oninput=="function"}sf=rf}else sf=!1;Fm=sf&&(!document.documentMode||9<document.documentMode)}function zm(){No&&(No.detachEvent("onpropertychange",Hm),Lo=No=null)}function Hm(e){if(e.propertyName==="value"&&Yl(Lo)){var n=[];Pm(n,Lo,e,Kc(e)),Em(dM,n)}}function pM(e,n,a){e==="focusin"?(zm(),No=n,Lo=a,No.attachEvent("onpropertychange",Hm)):e==="focusout"&&zm()}function mM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yl(Lo)}function gM(e,n){if(e==="click")return Yl(n)}function _M(e,n){if(e==="input"||e==="change")return Yl(n)}function vM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ci=typeof Object.is=="function"?Object.is:vM;function Uo(e,n){if(ci(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!it.call(n,u)||!ci(e[u],n[u]))return!1}return!0}function of(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Gm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vm(e,n){var a=Gm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gm(a)}}function Xm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Xm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function km(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=of(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=of(e.document)}return n}function lf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var SM=pa&&"documentMode"in document&&11>=document.documentMode,fr=null,uf=null,Oo=null,cf=!1;function Wm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||fr==null||fr!==of(r)||(r=fr,"selectionStart"in r&&lf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Oo&&Uo(Oo,r)||(Oo=r,r=Yu(uf,"onSelect"),0<r.length&&(n=new Wl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=fr)))}function As(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var hr={animationend:As("Animation","AnimationEnd"),animationiteration:As("Animation","AnimationIteration"),animationstart:As("Animation","AnimationStart"),transitionrun:As("Transition","TransitionRun"),transitionstart:As("Transition","TransitionStart"),transitioncancel:As("Transition","TransitionCancel"),transitionend:As("Transition","TransitionEnd")},ff={},qm={};pa&&(qm=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function Rs(e){if(ff[e])return ff[e];if(!hr[e])return e;var n=hr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in qm)return ff[e]=n[a];return e}var Ym=Rs("animationend"),Zm=Rs("animationiteration"),Km=Rs("animationstart"),xM=Rs("transitionrun"),MM=Rs("transitionstart"),yM=Rs("transitioncancel"),Qm=Rs("transitionend"),Jm=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function Ii(e,n){Jm.set(e,n),Re(n,[e])}var EM=0;function ma(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=EM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function jm(e){if(e==null||typeof e=="string")return e;var n=null,a=Lr;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function ga(e,n){return e=jm(e),n=jm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ei=[],dr=0,df=0;function Kl(){for(var e=dr,n=df=dr=0;n<e;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var u=Ei[n];Ei[n++]=null;var f=Ei[n];if(Ei[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&$m(a,u,f)}}function Ql(e,n,a,r){Ei[dr++]=e,Ei[dr++]=n,Ei[dr++]=a,Ei[dr++]=r,df|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function pf(e,n,a,r){return Ql(e,n,a,r),Jl(e)}function Cs(e,n){return Ql(e,null,null,n),Jl(e)}function $m(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Wt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Jl(e){if(50<nl)throw nl=0,Hu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var pr={};function TM(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(e,n,a,r){return new TM(e,n,a,r)}function mf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,n){var a=e.alternate;return a===null?(a=ei(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function t0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function jl(e,n,a,r,u,f){var v=0;if(r=e,typeof r=="function")mf(r)&&(v=1);else if(typeof r=="string")v=jy(e,a,fn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case ct:return e=ei(31,a,n,u),e.elementType=ct,e.lanes=f,e;case I:return ws(a.children,u,f,n);case J:v=8,u|=24;break;case ot:return e=ei(12,a,n,u|2),e.elementType=ot,e.lanes=f,e;case V:return e=ei(13,a,n,u),e.elementType=V,e.lanes=f,e;case ft:return e=ei(19,a,n,u),e.elementType=ft,e.lanes=f,e;case At:case L:return e=u|32,e=ei(30,a,n,e),e.elementType=L,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case et:v=10;break t;case H:v=9;break t;case q:v=11;break t;case Z:v=14;break t;case K:v=16,r=null;break t}v=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ei(v,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function ws(e,n,a,r){return e=ei(7,e,r,n),e.lanes=a,e}function gf(e,n,a){return e=ei(6,e,null,n),e.lanes=a,e}function e0(e){var n=ei(18,null,null,0);return n.stateNode=e,n}function _f(e,n,a){return n=ei(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var n0=new WeakMap;function Ti(e,n){if(typeof e=="object"&&e!==null){var a=n0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},n0.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var mr=[],gr=0,$l=null,Po=0,bi=[],Ai=0,Ga=null,Ki=1,Qi="";function va(e,n){mr[gr++]=Po,mr[gr++]=$l,$l=e,Po=n}function i0(e,n,a){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ga=e;var r=Ki;e=Qi;var u=32-Wt(r)-1;r&=~(1<<u),a+=1;var f=32-Wt(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Ki=1<<32-Wt(n)+u|a<<u|r,Qi=f+e}else Ki=1<<f|a<<u|r,Qi=e}function tu(e){e.return!==null&&(va(e,1),i0(e,1,0))}function vf(e){for(;e===$l;)$l=mr[--gr],mr[gr]=null,Po=mr[--gr],mr[gr]=null;for(;e===Ga;)Ga=bi[--Ai],bi[Ai]=null,Qi=bi[--Ai],bi[Ai]=null,Ki=bi[--Ai],bi[Ai]=null}function a0(e,n){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ki=n.id,Qi=n.overflow,Ga=e}var An=null,Ke=null,Se=!1,Va=null,Ri=!1,Sf=Error(s(519));function Xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(Ti(n,e)),Sf}function s0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[xn]=e,n[Un]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<al.length;a++)Ee(al[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),_m(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Sm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||A_(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Xa(e,!0)}function eu(e){for(An=e.return;An;)switch(An.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:An=An.return}}function _r(e){if(e!==An)return!1;if(!Se)return eu(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Kh(e.type,e.memoizedProps)),a=!a),a&&Ke&&Xa(e),eu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ke=W_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ke=W_(e)}else n===27?(n=Ke,ss(e.type)?(e=ad,ad=null,Ke=e):Ke=n):Ke=An?wi(e.stateNode.nextSibling):null;return!0}function Ds(){Ke=An=null,Se=!1}function xf(){var e=Va;return e!==null&&(ai===null?ai=e:ai.push.apply(ai,e),Va=null),e}function Io(e){Va===null?Va=[e]:Va.push(e)}var Mf=Ie(null),Ns=null,Sa=null;function ka(e,n,a){ee(Mf,n._currentValue),n._currentValue=a}function xa(e){e._currentValue=Mf.current,Ne(Mf)}function nu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function yf(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=u;for(var B=0;B<n.length;B++)if(R.context===n[B]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),nu(f.return,a,e),r||(v=null);break t}f=R.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),nu(v,a,e),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),nu(u.return,a,e),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Ls(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var R=u.type;ci(u.pendingProps.value,v.value)||(e!==null?e.push(R):e=[R])}}else if(u===Nn.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Vr):e=[Vr])}u=u.return}return e!==null&&yf(n,e,a,r),n.flags|=262144,e!==null}function iu(e){for(e=e.firstContext;e!==null;){if(!ci(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Us(e){Ns=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function On(e){return r0(Ns,e)}function au(e,n){return Ns===null&&Us(e),r0(e,n)}function r0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var bM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},AM=o.unstable_scheduleCallback,RM=o.unstable_NormalPriority,pn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new bM,data:new Map,refCount:0}}function Fo(e){e.refCount--,e.refCount===0&&AM(RM,function(){e.controller.abort()})}function o0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Bo=null;function CM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var zo=null,Tf=0,Os=0,vr=null;function wM(e,n){if(zo===null){var a=zo=[];Tf=0,Os=Hh(),vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Tf++,n.then(l0,l0),n}function l0(){if(--Tf===0&&(Bo=null,zo!==null)){vr!==null&&(vr.status="fulfilled");var e=zo;zo=null,Os=0,vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function DM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var u0=Mt.S;Mt.S=function(e,n){if(e_=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&wM(e,n),Bo!==null)for(var a=Ir;a!==null;)o0(a,Bo),a=a.next;if(a=e.types,a!==null){for(var r=Ir;r!==null;)o0(r,a),r=r.next;if(Os!==0){r=Bo,r===null&&(r=Bo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}u0!==null&&u0(e,n)};var Ps=Ie(null);function bf(){var e=Ps.current;return e!==null?e:Ze.pooledCache}function su(e,n){n===null?ee(Ps,Ps.current):ee(Ps,n.pool)}function c0(){var e=bf();return e===null?null:{parent:pn._currentValue,pool:e}}var Sr=Error(s(460)),Af=Error(s(474)),ru=Error(s(542)),ou={then:function(){}};function f0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function h0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,p0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(e=Ze,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,p0(e),e}throw Fs=n,Sr}}function Is(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,Sr):a}}var Fs=null;function d0(){if(Fs===null)throw Error(s(459));var e=Fs;return Fs=null,e}function p0(e){if(e===Sr||e===ru)throw Error(s(483))}var xr=null,Ho=0;function lu(e){var n=Ho;return Ho+=1,xr===null&&(xr=[]),h0(xr,e,n)}function Wa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function uu(e,n){throw n.$$typeof===D?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function m0(e){function n(j,k){if(e){var nt=j.deletions;nt===null?(j.deletions=[k],j.flags|=16):nt.push(k)}}function a(j,k){if(!e)return null;for(;k!==null;)n(j,k),k=k.sibling;return null}function r(j){for(var k=new Map;j!==null;)j.key===null?k.set(j.index,j):k.set(j.key,j),j=j.sibling;return k}function u(j,k){return j=_a(j,k),j.index=0,j.sibling=null,j}function f(j,k,nt){return j.index=nt,e?(nt=j.alternate,nt!==null?(nt=nt.index,nt<k?(j.flags|=2,k):nt):(j.flags|=134217730,k)):(j.flags|=1048576,k)}function v(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function R(j,k,nt,vt){return k===null||k.tag!==6?(k=gf(nt,j.mode,vt),k.return=j,k):(k=u(k,nt),k.return=j,k)}function B(j,k,nt,vt){var qt=nt.type;return qt===I?(j=ut(j,k,nt.props.children,vt,nt.key),Wa(j,nt),j):k!==null&&(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&Is(qt)===k.type)?(k=u(k,nt.props),Wa(k,nt),k.return=j,k):(k=jl(nt.type,nt.key,nt.props,null,j.mode,vt),Wa(k,nt),k.return=j,k)}function $(j,k,nt,vt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=_f(nt,j.mode,vt),k.return=j,k):(k=u(k,nt.children||[]),k.return=j,k)}function ut(j,k,nt,vt,qt){return k===null||k.tag!==7?(k=ws(nt,j.mode,vt,qt),k.return=j,k):(k=u(k,nt),k.return=j,k)}function St(j,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=gf(""+k,j.mode,nt),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case W:return nt=jl(k.type,k.key,k.props,null,j.mode,nt),Wa(nt,k),nt.return=j,nt;case z:return k=_f(k,j.mode,nt),k.return=j,k;case K:return k=Is(k),St(j,k,nt)}if(jt(k)||yt(k))return k=ws(k,j.mode,nt,null),k.return=j,k;if(typeof k.then=="function")return St(j,lu(k),nt);if(k.$$typeof===et)return St(j,au(j,k),nt);uu(j,k)}return null}function Q(j,k,nt,vt){var qt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return qt!==null?null:R(j,k,""+nt,vt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case W:return nt.key===qt?B(j,k,nt,vt):null;case z:return nt.key===qt?$(j,k,nt,vt):null;case K:return nt=Is(nt),Q(j,k,nt,vt)}if(jt(nt)||yt(nt))return qt!==null?null:ut(j,k,nt,vt,null);if(typeof nt.then=="function")return Q(j,k,lu(nt),vt);if(nt.$$typeof===et)return Q(j,k,au(j,nt),vt);uu(j,nt)}return null}function rt(j,k,nt,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return j=j.get(nt)||null,R(k,j,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case W:return j=j.get(vt.key===null?nt:vt.key)||null,B(k,j,vt,qt);case z:return j=j.get(vt.key===null?nt:vt.key)||null,$(k,j,vt,qt);case K:return vt=Is(vt),rt(j,k,nt,vt,qt)}if(jt(vt)||yt(vt))return j=j.get(nt)||null,ut(k,j,vt,qt,null);if(typeof vt.then=="function")return rt(j,k,nt,lu(vt),qt);if(vt.$$typeof===et)return rt(j,k,nt,au(k,vt),qt);uu(k,vt)}return null}function Ht(j,k,nt,vt){for(var qt=null,be=null,Jt=k,ie=k=0,_n=null;Jt!==null&&ie<nt.length;ie++){Jt.index>ie?(_n=Jt,Jt=null):_n=Jt.sibling;var De=Q(j,Jt,nt[ie],vt);if(De===null){Jt===null&&(Jt=_n);break}e&&Jt&&De.alternate===null&&n(j,Jt),k=f(De,k,ie),be===null?qt=De:be.sibling=De,be=De,Jt=_n}if(ie===nt.length)return a(j,Jt),Se&&va(j,ie),qt;if(Jt===null){for(;ie<nt.length;ie++)Jt=St(j,nt[ie],vt),Jt!==null&&(k=f(Jt,k,ie),be===null?qt=Jt:be.sibling=Jt,be=Jt);return Se&&va(j,ie),qt}for(Jt=r(Jt);ie<nt.length;ie++)_n=rt(Jt,j,ie,nt[ie],vt),_n!==null&&(e&&(De=_n.alternate,De!==null&&Jt.delete(De.key===null?ie:De.key)),k=f(_n,k,ie),be===null?qt=_n:be.sibling=_n,be=_n);return e&&Jt.forEach(function(cs){return n(j,cs)}),Se&&va(j,ie),qt}function Kt(j,k,nt,vt){if(nt==null)throw Error(s(151));for(var qt=null,be=null,Jt=k,ie=k=0,_n=null,De=nt.next();Jt!==null&&!De.done;ie++,De=nt.next()){Jt.index>ie?(_n=Jt,Jt=null):_n=Jt.sibling;var cs=Q(j,Jt,De.value,vt);if(cs===null){Jt===null&&(Jt=_n);break}e&&Jt&&cs.alternate===null&&n(j,Jt),k=f(cs,k,ie),be===null?qt=cs:be.sibling=cs,be=cs,Jt=_n}if(De.done)return a(j,Jt),Se&&va(j,ie),qt;if(Jt===null){for(;!De.done;ie++,De=nt.next())De=St(j,De.value,vt),De!==null&&(k=f(De,k,ie),be===null?qt=De:be.sibling=De,be=De);return Se&&va(j,ie),qt}for(Jt=r(Jt);!De.done;ie++,De=nt.next())De=rt(Jt,j,ie,De.value,vt),De!==null&&(e&&(_n=De.alternate,_n!==null&&Jt.delete(_n.key===null?ie:_n.key)),k=f(De,k,ie),be===null?qt=De:be.sibling=De,be=De);return e&&Jt.forEach(function(cE){return n(j,cE)}),Se&&va(j,ie),qt}function me(j,k,nt,vt){if(typeof nt=="object"&&nt!==null&&nt.type===I&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case W:t:{for(var qt=nt.key;k!==null;){if(k.key===qt){if(qt=nt.type,qt===I){if(k.tag===7){a(j,k.sibling),vt=u(k,nt.props.children),Wa(vt,nt),vt.return=j,j=vt;break t}}else if(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&Is(qt)===k.type){a(j,k.sibling),vt=u(k,nt.props),Wa(vt,nt),vt.return=j,j=vt;break t}a(j,k);break}else n(j,k);k=k.sibling}nt.type===I?(vt=ws(nt.props.children,j.mode,vt,nt.key),Wa(vt,nt),vt.return=j,j=vt):(vt=jl(nt.type,nt.key,nt.props,null,j.mode,vt),Wa(vt,nt),vt.return=j,j=vt)}return v(j);case z:t:{for(qt=nt.key;k!==null;){if(k.key===qt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(j,k.sibling),vt=u(k,nt.children||[]),vt.return=j,j=vt;break t}else{a(j,k);break}else n(j,k);k=k.sibling}vt=_f(nt,j.mode,vt),vt.return=j,j=vt}return v(j);case K:return nt=Is(nt),me(j,k,nt,vt)}if(jt(nt))return Ht(j,k,nt,vt);if(yt(nt)){if(qt=yt(nt),typeof qt!="function")throw Error(s(150));return nt=qt.call(nt),Kt(j,k,nt,vt)}if(typeof nt.then=="function")return me(j,k,lu(nt),vt);if(nt.$$typeof===et)return me(j,k,au(j,nt),vt);uu(j,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(j,k.sibling),vt=u(k,nt),vt.return=j,j=vt):(a(j,k),vt=gf(nt,j.mode,vt),vt.return=j,j=vt),v(j)):a(j,k)}return function(j,k,nt,vt){try{Ho=0;var qt=me(j,k,nt,vt);return xr=null,qt}catch(Jt){if(Jt===Sr||Jt===ru)throw Jt;var be=ei(29,Jt,null,j.mode);return be.lanes=vt,be.return=j,be}}}var Bs=m0(!0),g0=m0(!1),qa=!1;function Rf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Za(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Jl(e),$m(e,null,a),n}return Ql(e,r,n,a),Jl(e)}function Go(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Eo(e,a)}}function wf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Df=!1;function Vo(){if(Df){var e=vr;if(e!==null)throw e}}function Xo(e,n,a,r){Df=!1;var u=e.updateQueue;qa=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var B=R,$=B.next;B.next=null,v===null?f=$:v.next=$,v=B;var ut=e.alternate;ut!==null&&(ut=ut.updateQueue,R=ut.lastBaseUpdate,R!==v&&(R===null?ut.firstBaseUpdate=$:R.next=$,ut.lastBaseUpdate=B))}if(f!==null){var St=u.baseState;v=0,ut=$=B=null,R=f;do{var Q=R.lane&-536870913,rt=Q!==R.lane;if(rt?(Te&Q)===Q:(r&Q)===Q){Q!==0&&Q===Os&&(Df=!0),ut!==null&&(ut=ut.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Ht=e,Kt=R;Q=n;var me=a;switch(Kt.tag){case 1:if(Ht=Kt.payload,typeof Ht=="function"){St=Ht.call(me,St,Q);break t}St=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=Kt.payload,Q=typeof Ht=="function"?Ht.call(me,St,Q):Ht,Q==null)break t;St=E({},St,Q);break t;case 2:qa=!0}}Q=R.callback,Q!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[Q]:rt.push(Q))}else rt={lane:Q,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ut===null?($=ut=rt,B=St):ut=ut.next=rt,v|=Q;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;rt=R,R=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);ut===null&&(B=St),u.baseState=B,u.firstBaseUpdate=$,u.lastBaseUpdate=ut,f===null&&(u.shared.lanes=0),es|=v,e.lanes=v,e.memoizedState=St}}function _0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function v0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)_0(a[e],n)}var Ka=Ie(null),cu=Ie(0);function S0(e,n){e=ba,ee(cu,e),ee(Ka,n),ba=e|n.baseLanes}function Nf(){ee(cu,ba),ee(Ka,Ka.current)}function Lf(){ba=cu.current,Ne(Ka),Ne(cu)}var Pn=Ie(null),Vn=null;function Qa(e){var n=e.alternate;ee(In,In.current&1),ee(Pn,e),Vn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Vn=e)}function Uf(e){ee(In,In.current),ee(Pn,e),Vn===null&&(Vn=e)}function x0(e){e.tag===22?(ee(In,In.current),ee(Pn,e),Vn===null&&(Vn=e)):Ja()}function Ja(){ee(In,In.current),ee(Pn,Pn.current)}function fi(e){Ne(Pn),Vn===e&&(Vn=null),Ne(In)}var In=Ie(0);function ko(e,n){ee(Pn,Pn.current),ee(In,n)}function Of(e){Ne(In),Ne(Pn),Vn===e&&(Vn=null)}function fu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nd(a)||id(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,pe=null,qe=null,mn=null,hu=!1,Mr=!1,zs=!1,du=0,Wo=0,yr=null,NM=0;function un(){throw Error(s(321))}function Pf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ci(e[a],n[a]))return!1;return!0}function If(e,n,a,r,u,f){return Ma=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=e===null||e.memoizedState===null?ig:ag,zs=!1,f=a(r,u),zs=!1,Mr&&(f=y0(n,a,r,u)),M0(e),f}function M0(e){Mt.H=xu;var n=qe!==null&&qe.next!==null;if(Ma=0,mn=qe=pe=null,hu=!1,Wo=0,yr=null,n)throw Error(s(300));e===null||gn||(e=e.dependencies,e!==null&&iu(e)&&(gn=!0))}function y0(e,n,a,r){pe=e;var u=0;do{if(Mr&&(yr=null),Wo=0,Mr=!1,25<=u)throw Error(s(301));if(u+=1,mn=qe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Mt.H=zM,f=n(a,r)}while(Mr);return f}function LM(){var e=Mt.H,n=e.useState()[0];return n=typeof n.then=="function"?qo(n):n,e=e.useState()[0],(qe!==null?qe.memoizedState:null)!==e&&(pe.flags|=1024),n}function Ff(){var e=du!==0;return du=0,e}function Bf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function zf(e){if(hu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}hu=!1}Ma=0,mn=qe=pe=null,Mr=!1,Wo=du=0,yr=null}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?pe.memoizedState=mn=e:mn=mn.next=e,mn}function dn(){if(qe===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var n=mn===null?pe.memoizedState:mn.next;if(n!==null)mn=n,qe=e;else{if(e===null)throw pe.alternate===null?Error(s(467)):Error(s(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},mn===null?pe.memoizedState=mn=e:mn=mn.next=e}return mn}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(e){var n=Wo;return Wo+=1,yr===null&&(yr=[]),e=h0(yr,e,n),n=pe,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?ig:ag),e}function mu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return qo(e);if(e.$$typeof===tt)return;if(e.$$typeof===et)return On(e)}throw Error(s(438,String(e)))}function Hf(e){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Gt;return n.index++,a}function ya(e,n){return typeof n=="function"?n(e):n}function gu(e){var n=dn();return Gf(n,qe,e)}function Gf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var R=v=null,B=null,$=n,ut=!1;do{var St=$.lane&-536870913;if(St!==$.lane?(Te&St)===St:(Ma&St)===St){var Q=$.revertLane;if(Q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),St===Os&&(ut=!0);else if((Ma&Q)===Q){$=$.next,Q===Os&&(ut=!0);continue}else St={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(R=B=St,v=f):B=B.next=St,pe.lanes|=Q,es|=Q;St=$.action,zs&&a(f,St),f=$.hasEagerState?$.eagerState:a(f,St)}else Q={lane:St,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(R=B=Q,v=f):B=B.next=Q,pe.lanes|=St,es|=St;$=$.next}while($!==null&&$!==n);if(B===null?v=f:B.next=R,!ci(f,e.memoizedState)&&(gn=!0,ut&&(a=vr,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vf(e){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);ci(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function E0(e,n,a){var r=pe,u=dn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ci((qe||u).memoizedState,a);if(v&&(u.memoizedState=a,gn=!0),u=u.queue,Wf(A0.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||v||mn!==null&&(mn.memoizedState.tag&1)!==0,Er(e?9:8,{destroy:void 0},b0.bind(null,r,u,a,n),null),e){if(r.flags|=2048,Ze===null)throw Error(s(349));f||(Ma&127)!==0||T0(r,n,a)}return a}function T0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=pu(),pe.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function b0(e,n,a,r){n.value=a,n.getSnapshot=r,R0(n)&&C0(e)}function A0(e,n,a){return a(function(){R0(n)&&C0(e)})}function R0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ci(e,a)}catch{return!0}}function C0(e){var n=Cs(e,2);n!==null&&si(n,e,2)}function Xf(e){var n=Yn();if(typeof e=="function"){var a=e;if(e=a(),zs){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},n}function w0(e,n,a,r){return e.baseState=a,Gf(e,qe,typeof r=="function"?r:ya)}function UM(e,n,a,r,u){if(Su(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Mt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,D0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function D0(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=Mt.T,v={};v.types=f!==null?f.types:null,Mt.T=v;try{var R=a(u,r),B=Mt.S;B!==null&&B(v,R),N0(e,n,R)}catch($){kf(e,n,$)}finally{f!==null&&v.types!==null&&(f.types=v.types),Mt.T=f}}else try{f=a(u,r),N0(e,n,f)}catch($){kf(e,n,$)}}function N0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){L0(e,n,r)},function(r){return kf(e,n,r)}):L0(e,n,a)}function L0(e,n,a){n.status="fulfilled",n.value=a,U0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,D0(e,a)))}function kf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,U0(n),n=n.next;while(n!==r)}e.action=null}function U0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function O0(e,n){return n}function P0(e,n){if(Se){var a=Ze.formState;if(a!==null){t:{var r=pe;if(Se){if(Ke){e:{for(var u=Ke,f=Ri;u.nodeType!==8;){if(!f){u=null;break e}if(u=wi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=wi(u.nextSibling),r=u.data==="F!";break t}}Xa(r)}r=!1}r&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:O0,lastRenderedState:n},a.queue=r,a=tg.bind(null,pe,r),r.dispatch=a,r=Xf(!1),f=Qf.bind(null,pe,!1,r.queue),r=Yn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=UM.bind(null,pe,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function I0(e){var n=dn();return F0(n,qe,e)}function F0(e,n,a){if(n=Gf(e,n,O0)[0],e=gu(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=qo(n)}catch(v){throw v===Sr?ru:v}else r=n;n=dn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Er(9,{destroy:void 0},OM.bind(null,u,a),null)),[r,f,e]}function OM(e,n){e.action=n}function B0(e){var n=dn(),a=qe;if(a!==null)return F0(n,a,e);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Er(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=pu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function z0(){return dn().memoizedState}function _u(e,n,a,r){var u=Yn();pe.flags|=e,u.memoizedState=Er(1|n,{destroy:void 0},a,r===void 0?null:r)}function vu(e,n,a,r){var u=dn();r=r===void 0?null:r;var f=u.memoizedState.inst;qe!==null&&r!==null&&Pf(r,qe.memoizedState.deps)?u.memoizedState=Er(n,f,a,r):(pe.flags|=e,u.memoizedState=Er(1|n,f,a,r))}function H0(e,n){_u(8390656,8,e,n)}function Wf(e,n){vu(2048,8,e,n)}function PM(e){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=pu(),pe.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function G0(e){var n=dn().memoizedState;return PM({ref:n,nextImpl:e}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function V0(e,n){return vu(4,2,e,n)}function X0(e,n){return vu(4,4,e,n)}function k0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function W0(e,n,a){a=a!=null?a.concat([e]):null,vu(4,4,k0.bind(null,n,e),a)}function qf(){}function q0(e,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Pf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Y0(e,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Pf(n,r[1]))return r[0];if(r=e(),zs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function Yf(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(Te&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=i_(),pe.lanes|=e,es|=e,a)}function Z0(e,n,a,r){return ci(a,n)?a:Ka.current!==null?(e=Yf(e,a,r),ci(e,n)||(gn=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(Te&261930)===0?(gn=!0,e.memoizedState=a):(e=i_(),pe.lanes|=e,es|=e,n)}function K0(e,n,a,r,u){var f=zt.p;zt.p=f!==0&&8>f?f:8;var v=Mt.T,R={};R.types=v!==null?v.types:null,Mt.T=R,Qf(e,!1,n,a);try{var B=u(),$=Mt.S;if($!==null&&$(R,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ut=DM(B,r);Yo(e,n,ut,mi(e))}else Yo(e,n,r,mi(e))}catch(St){Yo(e,n,{then:function(){},status:"rejected",reason:St},mi())}finally{zt.p=f,v!==null&&R.types!==null&&(v.types=R.types),Mt.T=v}}function IM(){}function Zf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Q0(e).queue;K0(e,u,n,Me,a===null?IM:function(){return J0(e),a(r)})}function Q0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Me,baseState:Me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:Me},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function J0(e){var n=Q0(e);n.next===null&&(n=e.alternate.memoizedState),Yo(e,n.next.queue,{},mi())}function Kf(){return On(Vr)}function j0(){return dn().memoizedState}function $0(){return dn().memoizedState}function FM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();e=Ya(a);var r=Za(n,e,a);r!==null&&(si(r,n,a),Go(r,n,a)),n={cache:Ef()},e.payload=n;return}n=n.return}}function BM(e,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Su(e)?eg(n,a):(a=pf(e,n,a,r),a!==null&&(si(a,e,r),ng(a,n,r)))}function tg(e,n,a){var r=mi();Yo(e,n,a,r)}function Yo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Su(e))eg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,R=f(v,a);if(u.hasEagerState=!0,u.eagerState=R,ci(R,v))return Ql(e,n,u,0),Ze===null&&Kl(),!1}catch{}if(a=pf(e,n,u,r),a!==null)return si(a,e,r),ng(a,n,r),!0}return!1}function Qf(e,n,a,r){if(r={lane:2,revertLane:Hh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Su(e)){if(n)throw Error(s(479))}else n=pf(e,a,r,2),n!==null&&si(n,e,2)}function Su(e){var n=e.alternate;return e===pe||n!==null&&n===pe}function eg(e,n){Mr=hu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ng(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Eo(e,a)}}var xu={readContext:On,use:mu,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},ig={readContext:On,use:mu,useCallback:function(e,n){return Yn().memoizedState=[e,n===void 0?null:n],e},useContext:On,useEffect:H0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,_u(4194308,4,k0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return _u(4194308,4,e,n)},useInsertionEffect:function(e,n){_u(4,2,e,n)},useMemo:function(e,n){var a=Yn();n=n===void 0?null:n;var r=e();if(zs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Yn();if(a!==void 0){var u=a(n);if(zs){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=BM.bind(null,pe,e),[r.memoizedState,e]},useRef:function(e){var n=Yn();return e={current:e},n.memoizedState=e},useState:function(e){e=Xf(e);var n=e.queue,a=tg.bind(null,pe,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(e,n){var a=Yn();return Yf(a,e,n)},useTransition:function(){var e=Xf(!1);return e=K0.bind(null,pe,e.queue,!0,!1),Yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=pe,u=Yn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Te&127)!==0||T0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,H0(A0.bind(null,r,f,e),[e]),r.flags|=2048,Er(9,{destroy:void 0},b0.bind(null,r,f,a,n),null),a},useId:function(){var e=Yn(),n=Ze.identifierPrefix;if(Se){var a=Qi,r=Ki;a=(r&~(1<<32-Wt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=du++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=NM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Kf,useFormState:P0,useActionState:P0,useOptimistic:function(e){var n=Yn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,pe,!0,a),a.dispatch=n,[e,n]},useMemoCache:Hf,useCacheRefresh:function(){return Yn().memoizedState=FM.bind(null,pe)},useEffectEvent:function(e){var n=Yn(),a={impl:e};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ag={readContext:On,use:mu,useCallback:q0,useContext:On,useEffect:Wf,useImperativeHandle:W0,useInsertionEffect:V0,useLayoutEffect:X0,useMemo:Y0,useReducer:gu,useRef:z0,useState:function(){return gu(ya)},useDebugValue:qf,useDeferredValue:function(e,n){var a=dn();return Z0(a,qe.memoizedState,e,n)},useTransition:function(){var e=gu(ya)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:qo(e),n]},useSyncExternalStore:E0,useId:j0,useHostTransitionStatus:Kf,useFormState:I0,useActionState:I0,useOptimistic:function(e,n){var a=dn();return w0(a,qe,e,n)},useMemoCache:Hf,useCacheRefresh:$0,useEffectEvent:G0},zM={readContext:On,use:mu,useCallback:q0,useContext:On,useEffect:Wf,useImperativeHandle:W0,useInsertionEffect:V0,useLayoutEffect:X0,useMemo:Y0,useReducer:Vf,useRef:z0,useState:function(){return Vf(ya)},useDebugValue:qf,useDeferredValue:function(e,n){var a=dn();return qe===null?Yf(a,e,n):Z0(a,qe.memoizedState,e,n)},useTransition:function(){var e=Vf(ya)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:qo(e),n]},useSyncExternalStore:E0,useId:j0,useHostTransitionStatus:Kf,useFormState:B0,useActionState:B0,useOptimistic:function(e,n){var a=dn();return qe!==null?w0(a,qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Hf,useCacheRefresh:$0,useEffectEvent:G0};function Jf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var jf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=mi(),u=Ya(r);u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(si(n,e,r),Go(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=mi(),u=Ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(si(n,e,r),Go(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=mi(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Za(e,r,a),n!==null&&(si(n,e,a),Go(n,e,a))}};function sg(e,n,a,r,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(u,f):!0}function rg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&jf.enqueueReplaceState(n,n.state,null)}function Hs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function og(e){Zl(e)}function lg(e){console.error(e)}function ug(e){Zl(e)}function Mu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function cg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function $f(e,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){Mu(e,n)},a}function fg(e){return e=Ya(e),e.tag=3,e}function hg(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){cg(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){cg(n,a,r),typeof u!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function HM(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ls(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Vu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===ou?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Fh(e,r,u)),!1;case 22:return a.flags|=65536,r===ou?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Fh(e,r,u)),!1}throw Error(s(435,a.tag))}return Fh(e,r,u),Vu(),!1}if(Se)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Sf&&(e=Error(s(422),{cause:r}),Io(Ti(e,a)))):(r!==Sf&&(n=Error(s(423),{cause:r}),Io(Ti(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Ti(r,a),u=$f(e.stateNode,r,u),wf(e,u),cn!==4&&(cn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ti(f,a),el===null?el=[f]:el.push(f),cn!==4&&(cn=2),n===null)return!0;r=Ti(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=$f(a.stateNode,r,e),wf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ns===null||!ns.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=fg(u),hg(u,e,a,r),wf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var th=Error(s(461)),gn=!1;function Mn(e,n,a,r){n.child=e===null?g0(n,null,a,r):Bs(n,e.child,a,r)}function dg(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var R in r)R!=="ref"&&(v[R]=r[R])}else v=r;return Us(n),r=If(e,n,a,v,f,u),R=Ff(),e!==null&&!gn?(Bf(e,n,u),Ea(e,n,u)):(Se&&R&&tu(n),n.flags|=1,Mn(e,n,r,u),n.child)}function pg(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!mf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,mg(e,n,f,r,u)):(e=jl(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!lh(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(v,r)&&e.ref===n.ref)return Ea(e,n,u)}return n.flags|=1,e=_a(f,r),e.ref=n.ref,e.return=n,n.child=e}function mg(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Uo(f,r)&&e.ref===n.ref)if(gn=!1,n.pendingProps=r=f,lh(e,u))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,Ea(e,n,u)}return eh(e,n,a,r,u)}function gg(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return _g(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&su(n,f!==null?f.cachePool:null),f!==null?S0(n,f):Nf(),x0(n);else return r=n.lanes=536870912,_g(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(su(n,f.cachePool),S0(n,f),Ja(),n.memoizedState=null):(e!==null&&su(n,null),Nf(),Ja());return Mn(e,n,u,a),n.child}function Zo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _g(e,n,a,r,u){var f=bf();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&su(n,null),Nf(),x0(n),e!==null&&Ls(e,n,r,!0),n.childLanes=u,null}function yu(e,n){return n=Eu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function vg(e,n,a){return Bs(n,e.child,null,a),e=yu(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function GM(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(r.mode==="hidden")return e=yu(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Zo(null,e);if(Uf(n),(e=Ke)?(e=k_(e,Ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=e0(e),a.return=n,n.child=a,An=n,Ke=null)):e=null,e===null)throw Xa(n);return n.lanes=536870912,null}return yu(n,r)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(Uf(n),u)if(n.flags&256)n.flags&=-257,n=vg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Ls(e,n,a,!1),u=(a&e.childLanes)!==0,gn||u){if(Ka.current===null){if(r=Ze,r!==null&&(v=Ba(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Cs(e,v),si(r,e,v),th;Vu()}n=vg(e,n,a)}else e=f.treeContext,Ke=wi(v.nextSibling),An=n,Se=!0,Va=null,Ri=!1,e!==null&&a0(n,e),n=yu(n,r),n.flags|=134221824;return n}return e=_a(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Tr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function eh(e,n,a,r,u){return Us(n),a=If(e,n,a,r,void 0,u),r=Ff(),e!==null&&!gn?(Bf(e,n,u),Ea(e,n,u)):(Se&&r&&tu(n),n.flags|=1,Mn(e,n,a,u),n.child)}function Sg(e,n,a,r,u,f){return Us(n),n.updateQueue=null,a=y0(n,r,a,u),M0(e),r=Ff(),e!==null&&!gn?(Bf(e,n,f),Ea(e,n,f)):(Se&&r&&tu(n),n.flags|=1,Mn(e,n,a,f),n.child)}function xg(e,n,a,r,u){if(Us(n),n.stateNode===null){var f=pr,v=a.contextType;typeof v=="object"&&v!==null&&(f=On(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=jf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Rf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?On(v):pr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Jf(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&jf.enqueueReplaceState(f,f.state,null),Xo(n,r,f,u),Vo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var R=n.memoizedProps,B=Hs(a,R);f.props=B;var $=f.context,ut=a.contextType;v=pr,typeof ut=="object"&&ut!==null&&(v=On(ut));var St=a.getDerivedStateFromProps;ut=typeof St=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ut||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||$!==v)&&rg(n,f,r,v),qa=!1;var Q=n.memoizedState;f.state=Q,Xo(n,r,f,u),Vo(),$=n.memoizedState,R||Q!==$||qa?(typeof St=="function"&&(Jf(n,a,St,r),$=n.memoizedState),(B=qa||sg(n,a,B,r,Q,$,v))?(ut||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=v,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Cf(e,n),v=n.memoizedProps,ut=Hs(a,v),f.props=ut,St=n.pendingProps,Q=f.context,$=a.contextType,B=pr,typeof $=="object"&&$!==null&&(B=On($)),R=a.getDerivedStateFromProps,($=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==St||Q!==B)&&rg(n,f,r,B),qa=!1,Q=n.memoizedState,f.state=Q,Xo(n,r,f,u),Vo();var rt=n.memoizedState;v!==St||Q!==rt||qa||e!==null&&e.dependencies!==null&&iu(e.dependencies)?(typeof R=="function"&&(Jf(n,a,R,r),rt=n.memoizedState),(ut=qa||sg(n,a,ut,r,Q,rt,B)||e!==null&&e.dependencies!==null&&iu(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=B,r=ut):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Tr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Bs(n,e.child,null,u),n.child=Bs(n,null,a,u)):Mn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ea(e,n,u),e}function Mg(e,n,a,r){return Ds(),n.flags|=256,Mn(e,n,a,r),n.child}var nh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ih(e){return{baseLanes:e,cachePool:c0()}}function ah(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=pi),e}function yg(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(u?Qa(n):Ja(),(e=Ke)?(e=k_(e,Ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=e0(e),a.return=n,n.child=a,An=n,Ke=null)):e=null,e===null)throw Xa(n);return id(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Ja(),u=n.mode,f=Eu({mode:"hidden",children:f},u),r=ws(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=ih(a),r.childLanes=ah(e,v,a),n.memoizedState=nh,Zo(null,r)):(Qa(n),sh(n,f))}var R=e.memoizedState;if(R!==null){var B=R.dehydrated;if(B!==null)return VM(e,n,f,v,r,B,R,a)}return u?(Ja(),u=r.fallback,f=n.mode,R=e.child,B=R.sibling,r=_a(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,B!==null?u=_a(B,u):(u=ws(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Zo(null,r),r=n.child,u=e.child.memoizedState,u===null?u=ih(a):(f=u.cachePool,f!==null?(R=pn._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=c0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=ah(e,v,a),n.memoizedState=nh,Zo(e.child,r)):(Qa(n),a=e.child,e=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function sh(e,n){return n=Eu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Eu(e,n){return e=ei(22,e,null,n),e.lanes=0,e}function Tu(e,n,a){return Bs(n,e.child,null,a),e=sh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function VM(e,n,a,r,u,f,v,R){if(a)return n.flags&256?(Qa(n),n.flags&=-257,Tu(e,n,R)):n.memoizedState!==null?(Ja(),n.child=e.child,n.flags|=128,null):(Ja(),f=u.fallback,v=n.mode,u=Eu({mode:"visible",children:u.children},v),f=ws(f,v,R,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Bs(n,e.child,null,R),u=n.child,u.memoizedState=ih(R),u.childLanes=ah(e,r,R),n.memoizedState=nh,Zo(null,u));if(Qa(n),id(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Io({value:u,source:null,stack:null})),Tu(e,n,R)}if(gn||Ls(e,n,R,!1),r=(R&e.childLanes)!==0,gn||r){if(Ka.current!==null)return Tu(e,n,R);if(r=Ze,r!==null&&(u=Ba(r,R),u!==0&&u!==v.retryLane))throw v.retryLane=u,Cs(e,u),si(r,e,u),th;return nd(f)||Vu(),Tu(e,n,R)}return nd(f)?(n.flags|=192,n.child=e.child,null):(e=v.treeContext,Ke=wi(f.nextSibling),An=n,Se=!0,Va=null,Ri=!1,e!==null&&a0(n,e),n=sh(n,u.children),n.flags|=134221824,n)}function Eg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),nu(e.return,n,a)}function Tg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&fu(a)===null&&(n=e),e=e.sibling}return n}function bu(e,n,a,r,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function rh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function oh(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=In.current;if(n.flags&128)return ko(n,v),null;var R=(v&2)!==0;if(R?(v=v&1|2,n.flags|=128):v&=1,ko(n,v),u==="backwards"&&e!==null?(rh(e),Mn(e,n,r,a),rh(e)):Mn(e,n,r,a),r=Se?Po:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Eg(e,a,n);else if(e.tag===19)Eg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=Tg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,rh(n)),bu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&fu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}bu(n,!0,a,null,f,r);break;case"together":bu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Tg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bu(n,!1,u,a,f,r)}return n.child}function bg(e,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),Mn(e,n,r.children,a),n.child}function Ea(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),es|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ls(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=_a(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function lh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&iu(e)))}function XM(e,n,a){switch(n.tag){case 3:Ln(n,n.stateNode.containerInfo),ka(n,pn,e.memoizedState.cache),Ds();break;case 27:case 5:Gn(n);break;case 4:Ln(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Ls(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?yg(e,n,a):(Qa(n),e=Ea(e,n,a),e!==null?e.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return oh(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ls(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return oh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ko(n,In.current),r)break;return null;case 22:return n.lanes=0,gg(e,n,a,n.pendingProps);case 24:ka(n,pn,e.memoizedState.cache)}return Ea(e,n,a)}function Ag(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!lh(e,a)&&(n.flags&128)===0)return gn=!1,XM(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,Se&&(n.flags&1048576)!==0&&i0(n,Po,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Is(n.elementType),n.type=e,typeof e=="function")mf(e)?(r=Hs(e,r),n.tag=1,n=xg(null,n,e,r,a)):(n.tag=0,n=eh(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===q){n.tag=11,n=dg(null,n,e,r,a);break t}else if(u===Z){n.tag=14,n=pg(null,n,e,r,a);break t}else if(u===et){n.tag=10,n.type=e,n=bg(null,n,a);break t}}throw n=Ot(e)||e,Error(s(306,n,""))}}return n;case 0:return eh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Hs(r,n.pendingProps),xg(e,n,r,u,a);case 3:t:{if(Ln(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Cf(e,n),Xo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,ka(n,pn,r),r!==f.cache&&yf(n,[pn],a,!0),Vo(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Mg(e,n,r,a);break t}else if(r!==u){u=Ti(Error(s(424)),n),Io(u),n=Mg(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ke=wi(e.firstChild),An=n,Se=!0,Va=null,Ri=!0,a=g0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ds(),r===u){n=Ea(e,n,a);break t}Mn(e,n,r,a)}n=n.child}return n;case 26:return Tr(e,n),e===null?(a=J_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=D_(n.type,n.pendingProps,hn.current,n)):n.memoizedState=J_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Gn(n),e===null&&Se&&(r=n.stateNode=Y_(n.type,n.pendingProps,hn.current),An=n,Ri=!0,u=Ke,ss(n.type)?(ad=u,Ke=wi(r.firstChild)):Ke=u),Mn(e,n,n.pendingProps.children,a),Tr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((u=r=Ke)&&(r=Fy(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,An=n,Ke=wi(r.firstChild),Ri=!1,u=!0):u=!1),u||Xa(n)),Gn(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,r=f.children,Kh(u,f)?r=null:v!==null&&Kh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=If(e,n,LM,null,null,a),Vr._currentValue=u),Tr(e,n),Mn(e,n,r,a),n.child;case 6:return e===null&&Se&&((e=a=Ke)&&(a=By(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,An=n,Ke=null,e=!0):e=!1),e||Xa(n)),null;case 13:return yg(e,n,a);case 4:return Ln(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Bs(n,null,r,a):Mn(e,n,r,a),n.child;case 11:return dg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Tr(e,n),Mn(e,n,r,a),n.child;case 8:return Mn(e,n,n.pendingProps.children,a),n.child;case 12:return Mn(e,n,n.pendingProps.children,a),n.child;case 10:return bg(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Us(n),u=On(u),r=r(u),n.flags|=1,Mn(e,n,r,a),n.child;case 14:return pg(e,n,n.type,n.pendingProps,a);case 15:return mg(e,n,n.type,n.pendingProps,a);case 19:return oh(e,n,a);case 31:return GM(e,n,a);case 22:return gg(e,n,a,n.pendingProps);case 24:return Us(n),r=On(pn),e===null?(u=bf(),u===null&&(u=Ze,f=Ef(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Rf(n),ka(n,pn,u)):((e.lanes&a)!==0&&(Cf(e,n),Xo(n,null,null,a),Vo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,pn,r)):(r=f.cache,ka(n,pn,r),r!==u.cache&&yf(n,[pn],a,!0))),Mn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Se&&tu(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Tr(e,n),Mn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function uh(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?ev(n,r):ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(o_())e.flags|=8192;else throw Fs=ou,Af}else e.flags&=-16777217}function Rg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!nv(n))if(o_())e.flags|=8192;else throw Fs=ou,Af}function Au(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?nr():536870912,e.lanes|=n,wr|=n)}function Ko(e,n){if(!Se)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function kM(e,n,a){var r=n.pendingProps;switch(vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),xa(pn),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(_r(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ta(n),f!==null?(Qe(n),Rg(n,f)):(Qe(n),uh(n,u,null,r,a))):f?f!==e.memoizedState?(Ta(n),Qe(n),Rg(n,f)):(Qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),Qe(n),uh(n,u,e,r,a)),null;case 27:if(Be(n),a=hn.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}e=fn.current,_r(n)?s0(n):(e=Y_(u,r,a),n.stateNode=e,Ta(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(Be(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=fn.current,_r(n))s0(n);else{var v=rl(hn.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[xn]=n,f[Un]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Bn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ta(n)}}return Qe(n),n.subtreeFlags&=-33554433,uh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=hn.current,_r(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=An,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[xn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||A_(e.nodeValue,a)),e||Xa(n,!0)}else e=rl(e).createTextNode(r),e[xn]=n,n.stateNode=e}return Qe(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=_r(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[xn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),e=!1}else a=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=_r(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[xn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Au(n,n.updateQueue),Qe(n),null);case 4:return Y(),e===null&&kh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return xa(n.type),Qe(n),null;case 19:if(Of(n),r=n.memoizedState,r===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Ko(r,!1);else{if(cn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=fu(e),f!==null){for(n.flags|=128,Ko(r,!1),e=f.updateQueue,n.updateQueue=e,Au(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)t0(a,e),a=a.sibling;return ko(n,In.current&1|2),Se&&va(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&dt()>Bu&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304)}else{if(!u)if(e=fu(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Au(n,e),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return Qe(n),null}else 2*dt()-r.renderingStartTime>Bu&&a!==536870912&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,f=In.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?ko(n,f):(a=f,ee(Pn,n),ee(In,a),Vn===null&&(Vn=n)),Se&&va(n,r.treeForkCount),e}return Qe(n),null;case 22:case 23:return fi(n),Lf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Au(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ne(Ps),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),xa(pn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function WM(e,n){switch(vf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return xa(pn),Y(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Be(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Of(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Y(),null;case 10:return xa(n.type),null;case 22:case 23:return fi(n),Lf(),e!==null&&Ne(Ps),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return xa(pn),null;case 25:return null;default:return null}}function Cg(e,n){switch(vf(n),n.tag){case 3:xa(pn),Y();break;case 26:case 27:case 5:Be(n);break;case 4:Y();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Of(n);break;case 10:xa(n.type);break;case 22:case 23:fi(n),Lf(),e!==null&&Ne(Ps);break;case 24:xa(pn)}}function Qo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(R){Ge(n,n.return,R)}}function ja(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var v=r.inst,R=v.destroy;if(R!==void 0){v.destroy=void 0,u=n;var B=a,$=R;try{$()}catch(ut){Ge(u,B,ut)}}}r=r.next}while(r!==f)}}catch(ut){Ge(n,n.return,ut)}}function wg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{v0(n,a)}catch(r){Ge(e,e.return,r)}}}function Dg(e,n,a){a.props=Hs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(e,n,r)}}function Ji(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=ma(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=F_(f)),r=u.ref;break;case 7:if(e.stateNode===null){var v=new gi(e);g(e.child,!1,Py,v,void 0,void 0),e.stateNode=v}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(R){Ge(e,n,R)}}function Fn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ge(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(e,n,u)}else a.current=null}function Ru(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)X_(e.stateNode,n[a])}function Ng(e){for(var n=e.return;n!==null&&(fh(n)&&X_(e.stateNode,n.stateNode),!ch(n));)n=n.return}function Jo(e){for(var n=e.return;n!==null&&(fh(n)&&Iy(e.stateNode,n.stateNode),!ch(n));)n=n.return}function ch(e){return e.tag===5||e.tag===3||e.tag===27}function fh(e){return e&&e.tag===7&&e.stateNode!==null}function hh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ge(e,e.return,u)}}function dh(e,n,a){try{var r=e.stateNode;_y(r,e.type,a,n),r[Un]=n}catch(u){Ge(e,e.return,u)}}function Lg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ss(e.type)||e.tag===4}function ph(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Lg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ss(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mh(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Ru(e,r),se=!0;else if(u!==4&&(u===27&&(Ru(e,r),r=null,ss(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(mh(e,n,a,r),e=e.sibling;e!==null;)mh(e,n,a,r),e=e.sibling}function Cu(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Ru(e,r),se=!0;else if(u!==4&&(u===27&&(Ru(e,r),r=null,ss(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Cu(e,n,a,r),e=e.sibling;e!==null;)Cu(e,n,a,r),e=e.sibling}function Ug(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Bn(n,r,a),n[xn]=e,n[Un]=a}catch(f){Ge(e,e.return,f)}}var wu=!1,hi=null;function Og(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(wu=!0)}var ji=null;function Pg(){var e=ji;return ji=null,e}var ni=0;function br(e,n,a,r,u){return ni=0,Ig(e.child,n,a,r,u)}function Ig(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var v=e.stateNode;if(r!==null){var R=jh(v);r.push(R),R.view&&(f=!0)}else f||jh(v).view&&(f=!0);wu=!0,P_(v,ni===0?n:n+"_"+ni,a),ni++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Ig(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function $i(e,n){for(;e!==null;)e.tag===5?I_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$i(e.child,n)),e=e.sibling}function Du(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Du(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(br(e,a,n,null,!1)||$i(e.child,!1))}e=e.sibling}}function gh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=ma(r,a),f=ga(r.default,a.paired?r.share:r.enter);f!=="none"?br(e,u,f,null,!1)?(Du(e),a.paired||n||Ur(e,r.onEnter)):$i(e.child,!1):Du(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gh(e,n),e=e.sibling;else Du(e)}function _h(e){if(hi!==null&&hi.size!==0){var n=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ga(a.default,a.share);if(f!=="none"&&(br(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Ur(e,a.onShare)):$i(e.child,!1)),n.delete(r),n.size===0)break}}}_h(e)}e=e.sibling}}}function vh(e){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode),r=hi!==null?hi.get(a):void 0,u=ga(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(br(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,hi.delete(a),Ur(e,n.onShare)):Ur(e,n.onExit):$i(e.child,!1)),hi!==null&&_h(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vh(e),e=e.sibling;else hi!==null&&_h(e)}function Fg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode);n=ga(n.default,n.update),e.flags&=-5,n!=="none"&&br(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fg(e);e=e.sibling}}function Sh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,$i(e.child,!1))}Sh(e)}e=e.sibling}}function Nu(e){if(e.tag===30)e.stateNode.paired=null,$i(e.child,!1),Sh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nu(e),e=e.sibling;else Sh(e)}function Bg(e){for(e=e.child;e!==null;)e.tag===30?$i(e.child,!1):(e.subtreeFlags&33554432)!==0&&Bg(e),e=e.sibling}function xh(e,n,a,r,u,f,v){for(var R=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ni<f.length){var $=f[ni],ut=jh(B);($.view||ut.view)&&(R=!0);var St;if(St=(e.flags&4)===0)if(ut.clip)St=!0;else{St=$.rect;var Q=ut.rect;St=St.y!==Q.y||St.x!==Q.x||St.height!==Q.height||St.width!==Q.width}St&&(e.flags|=4),ut.abs?ut=!$.abs:($=$.rect,ut=ut.rect,ut=$.height!==ut.height||$.width!==ut.width),ut&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&P_(B,ni===0?a:a+"_"+ni,u),R&&(e.flags&4)!==0||(ji===null&&(ji=[]),ji.push(B,ni===0?r:r+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?e.flags|=n.flags&32:xh(e,n.child,a,r,u,f,v)&&(R=!0));n=n.sibling}return R}function zg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=ma(a,r),f=ga(a.default,a.update),v;v=e.memoizedState,e.memoizedState=null,r=e;var R=e.child;ni=0,u=xh(r,R,u,u,f,v,!1),(e.flags&4)!==0&&u&&Ur(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&zg(e);e=e.sibling}}var Rn=!1,Fe=!1,ta=!1,Mh=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,Cn=null,ea=!1,jo=!1,Lu=!1,yh=!1;function qM(e,n,a){if(e=e.containerInfo,Yh=Xr,e=km(e),lf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var R=0,B=-1,$=-1,ut=0,St=0,Q=e,rt=null;e:for(;;){for(var Ht;Q!==r||f!==0&&Q.nodeType!==3||(B=R+f),Q!==v||u!==0&&Q.nodeType!==3||($=R+u),Q.nodeType===3&&(R+=Q.nodeValue.length),(Ht=Q.firstChild)!==null;)rt=Q,Q=Ht;for(;;){if(Q===e)break e;if(rt===r&&++ut===f&&(B=R),rt===v&&++St===u&&($=R),(Ht=Q.nextSibling)!==null)break;Q=rt,rt=Q.parentNode}Q=Ht}r=B===-1||$===-1?null:{start:B,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Zh={focusedElem:e,selectionRange:r},Xr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(e=Cn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&vh(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Og(e),Uu(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&vh(r),Uu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Og(e),Uu(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Cn=r):(a&&Fg(e),Uu(a))}}hi=null}function Uu(e){for(;Cn!==null;){var n=Cn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=Hs(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){Ge(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ed(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ed(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ma(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ga(u.default,u.update),u!=="none"&&br(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Cn=r;break}Cn=n.return}}function Gg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(e,a),r&4&&Qo(5,a);break;case 1:if(na(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){Ge(a,a.return,v)}else{var u=Hs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){Ge(a,a.return,v)}}r&64&&wg(a),r&512&&Ji(a,a.return);break;case 3:if(na(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{v0(e,n)}catch(v){Ge(a,a.return,v)}}break;case 27:n===null&&r&4&&Ug(a);case 26:case 5:na(e,a),n===null&&r&4&&hh(a),r&512&&Ji(a,a.return);break;case 12:na(e,a);break;case 31:na(e,a),r&4&&Wg(e,a);break;case 13:na(e,a),r&4&&qg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ay.bind(null,a),zy(e,a))));break;case 22:if(r=a.memoizedState!==null||Rn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Rn,u=Fe,Rn=r,(Fe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(e,a,r)):na(e,a),Rn=n,Fe=u}break;case 30:na(e,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:na(e,a)}}function Eh(e,n){for(e=e.child;e!==null;)Vg(e,n),e=e.sibling}function Vg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){Ge(e,e.return,B)}Th(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,se=!0}catch(B){Ge(e,e.return,B)}break;case 18:try{var R=e.stateNode;n?O_(R,!0):O_(e.stateNode,!1)}catch(B){Ge(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&Eh(e,n);break;default:Eh(e,n)}}function Th(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:Vg(a,r);break t;case 22:a.memoizedState===null&&Th(a,r);break t;default:Th(a,r)}}e=e.sibling}}function Xg(e){var n=e.alternate;n!==null&&(e.alternate=null,Xg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&wt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,ii=!1;function Fi(e,n,a){for(a=a.child;a!==null;)kg(e,n,a),a=a.sibling}function kg(e,n,a){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:Fe||Fn(a,n),Fi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Fn(a,n),Jo(a);var r=tn,u=ii;ss(a.type)&&(tn=a.stateNode,ii=!1),Fi(e,n,a),Z_(a.stateNode,a.type,a.memoizedProps),tn=r,ii=u;break;case 5:Fe||Fn(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=tn,u=ii,tn=null,Fi(e,n,a),tn=r,ii=u,tn!==null)if(ii)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),se=!0}catch(f){Ge(a,n,f)}else try{tn.removeChild(a.stateNode),se=!0}catch(f){Ge(a,n,f)}break;case 18:tn!==null&&(ii?(e=tn,U_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),kr(e)):U_(tn,a.stateNode));break;case 4:r=tn,u=ii,tn=a.stateNode.containerInfo,ii=!0,Fi(e,n,a),tn=r,ii=u;break;case 0:case 11:case 14:case 15:ja(2,a,n),Fe||ja(4,a,n),Fi(e,n,a);break;case 1:Fe||(Fn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Dg(a,n,r)),Fi(e,n,a);break;case 21:Fi(e,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Fi(e,n,a),Fe=r;break;case 30:Fn(a,n),Fi(e,n,a);break;case 7:Fe||Fn(a,n),Fi(e,n,a);break;default:Fi(e,n,a)}}function Wg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kr(e)}catch(a){Ge(n,n.return,a)}}}function qg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kr(e)}catch(a){Ge(n,n.return,a)}}function YM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Hg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Hg),n;default:throw Error(s(435,e.tag))}}function Ou(e,n){var a=YM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=sy.bind(null,e,r);r.then(u,u)}})}function Zn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=e,R=n,B=R;t:for(;B!==null;){switch(B.tag){case 27:if(ss(B.type)){tn=B.stateNode,ii=!1;break t}break;case 5:tn=B.stateNode,ii=!1;break t;case 3:case 4:tn=B.stateNode.containerInfo,ii=!0;break t}B=B.return}if(tn===null)throw Error(s(160));kg(v,R,f),tn=null,ii=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Yg(n,e,a),n=n.sibling}var Bi=null;function Yg(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}Zn(n,e,a),Kn(e),u&4&&(ja(3,e,e.return),Qo(3,e),ja(5,e,e.return));break;case 1:Zn(n,e,a),Kn(e),u&512&&(Fe||r===null||Fn(r,r.return)),u&64&&Rn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Bi,Zn(n,e,a),Kn(e),u&512&&(Fe||r===null||Fn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Rn)e.stateNode=D_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ct]||r[xn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Bn(r,n,a),r[xn]=e,It(r),n=r;break t;case"link":if(f=tv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=tv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[xn]=e,It(r),n=r}e.stateNode=n}else Rn||ld(f,e.type,e.stateNode);else e.stateNode=$_(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):u.count--,a===null?Rn||ld(f,e.type,e.stateNode):$_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&dh(e,e.memoizedProps,r.memoizedProps);break;case 27:Zn(n,e,a),Kn(e),u&512&&(Fe||r===null||Fn(r,r.return)),r!==null&&u&4&&dh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ta,ta=!1,Zn(n,e,a),ta=f,Kn(e),u&512&&(Fe||r===null||Fn(r,r.return)),e.flags&32){n=e.stateNode;try{or(n,""),se=!0}catch(ut){Ge(e,e.return,ut)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,dh(e,n,r!==null?r.memoizedProps:n)),u&1024&&(Mh=!0);break;case 6:if(Zn(n,e,a),Kn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,se=!0}catch(ut){Ge(e,e.return,ut)}}break;case 3:if(se=!1,Ku=null,f=Bi,Bi=ol(n.containerInfo),Zn(n,e,a),Bi=f,Kn(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{kr(n.containerInfo)}catch(ut){Ge(e,e.return,ut)}Mh&&(Mh=!1,Zg(e)),se=!1;break;case 4:u=ta,ta=Rn,r=bs(),f=Bi,Bi=ol(e.stateNode.containerInfo),Zn(n,e,a),Kn(e),Bi=f,se&&jo&&(Lu=!0),se=r,ta=u;break;case 12:Zn(n,e,a),Kn(e);break;case 31:Zn(n,e,a),Kn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ou(e,n)));break;case 13:Zn(n,e,a),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Fu=dt()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ou(e,n)));break;case 22:f=e.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var R=Rn,B=Fe,$=ta;Rn=R||f,ta=$||f,Fe=B||v,Zn(n,e,a),Fe=B,ta=$,Rn=R,Kn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Rn||Fe||(n=v||Fe,a=Rn,r=Fe,Rn=f||Rn,Fe=n,$a(e,2),Rn=a,Fe=r),!f&&ta||Eh(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ou(e,a))));break;case 19:Zn(n,e,a),Kn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ou(e,n)));break;case 30:u&512&&(Fe||r===null||Fn(r,r.return)),u=bs(),f=jo,v=(a&335544064)===a,R=e.memoizedProps,jo=v&&ga(R.default,R.update)!=="none",Zn(n,e,a),Kn(e),v&&r!==null&&se&&(e.flags|=4),jo=f,se=u;break;case 21:break;case 7:u&512&&(Fe||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Zn(n,e,a),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Lg(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(fh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(ch(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,B=ph(e);Cu(e,B,R,v);break;case 5:var $=a.stateNode;a.flags&32&&(or($,""),a.flags&=-33);var ut=ph(e);Cu(e,ut,$,v);break;case 3:case 4:var St=a.stateNode.containerInfo,Q=ph(e);mh(e,Q,St,v);break;default:throw Error(s(161))}}catch(rt){Ge(e,e.return,rt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Zg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Zg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Xr=!0,n.reset(),Xr=!1),e=e.sibling}}function Ar(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Kg(n,e),n=n.sibling;else zg(n)}function Kg(e,n){var a=e.alternate;if(a===null)gh(e,!1);else switch(e.tag){case 3:if(yh=ea=!1,Pg(),Ar(n,e),!ea&&!Lu){if(e=ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];I_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yh=!0}ji=null;break;case 5:Ar(n,e);break;case 4:r=ea,ea=!1,Ar(n,e),ea&&(Lu=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?gh(e,!1):Ar(n,e));break;case 30:r=ea,u=Pg(),ea=!1,Ar(n,e),ea&&(e.flags|=4);var f=e.memoizedProps,v=e.stateNode;n=ma(f,v),v=ma(a.memoizedProps,v);var R=ga(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ni=0,n=xh(e,a,n,v,R,f,!0),ni!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Ur(e,e.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),ea=(e.flags&32)!==0?!0:r;break;default:Ar(n,e)}}function na(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Gg(e,n.alternate,n),n=n.sibling}function $a(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),$a(a,r);break;case 1:Fn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Dg(a,a.return,u),$a(a,r);break;case 27:(r&2)!==0&&Z_(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),$a(a,r);break;case 6:Jo(a);break;case 26:Fn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Fe||u.parentNode.removeChild(u),$a(a,r);break;case 22:a.memoizedState===null&&$a(a,r);break;case 30:Fn(a,a.return),$a(a,r);break;case 7:Fn(a,a.return);default:$a(a,r)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,v=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(u,f,a),Qo(4,f);break;case 1:if(zi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ut){Ge(r,r.return,ut)}if(r=f,u=r.updateQueue,u!==null){var B=r.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)_0($[u],B)}catch(ut){Ge(r,r.return,ut)}}R&&v&64&&wg(f),Ji(f,f.return);break;case 27:(a&2)!==0&&Ug(f);case 5:f.tag!==5&&f.tag!==27||Ng(f),zi(u,f,a),R&&r===null&&v&4&&hh(f),Ji(f,f.return);break;case 6:Ng(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Rn||ld(ol(B.ownerDocument),f.type,B),zi(u,f,a),R&&r===null&&v&4&&hh(f),Ji(f,f.return);break;case 12:zi(u,f,a);break;case 31:zi(u,f,a),R&&v&4&&Wg(u,f);break;case 13:zi(u,f,a),R&&v&4&&qg(u,f);break;case 22:f.memoizedState===null&&zi(u,f,a),Ji(f,f.return);break;case 30:zi(u,f,a),Ji(f,f.return);break;case 7:Ji(f,f.return);default:zi(u,f,a)}n=n.sibling}}function bh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Fo(a))}function Ah(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Fo(e))}function Ci(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Qg(e,n,a,r),n=n.sibling;else u&&Bg(n)}function Qg(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Nu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(e,n,a,r),f&2048&&Qo(9,n);break;case 1:Ci(e,n,a,r);break;case 3:Ci(e,n,a,r),u&&yh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Fo(f)));break;case 12:if(f&2048){Ci(e,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,R=v.id,B=v.onPostCommit;typeof B=="function"&&B(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){Ge(n,n.return,$)}}else Ci(e,n,a,r);break;case 31:Ci(e,n,a,r);break;case 13:Ci(e,n,a,r);break;case 23:break;case 22:v=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&Nu(R),v._visibility&2?Ci(e,n,a,r):$o(e,n)):(u&&R!==null&&R.memoizedState!==null&&Nu(n),v._visibility&2?Ci(e,n,a,r):(v._visibility|=2,Rr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&bh(R,n);break;case 24:Ci(e,n,a,r),f&2048&&Ah(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),Ci(e,n,a,r);break;default:Ci(e,n,a,r)}}function Rr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,R=a,B=r,$=v.flags;switch(v.tag){case 0:case 11:case 15:Rr(f,v,R,B,u),Qo(8,v);break;case 23:break;case 22:var ut=v.stateNode;v.memoizedState!==null?ut._visibility&2?Rr(f,v,R,B,u):$o(f,v):(ut._visibility|=2,Rr(f,v,R,B,u)),u&&$&2048&&bh(v.alternate,v);break;case 24:Rr(f,v,R,B,u),u&&$&2048&&Ah(v.alternate,v);break;default:Rr(f,v,R,B,u)}n=n.sibling}}function $o(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:$o(a,r),u&2048&&bh(r.alternate,r);break;case 24:$o(a,r),u&2048&&Ah(r.alternate,r);break;default:$o(a,r)}n=n.sibling}}var Gs=8192;function Vs(e,n,a){if(e.subtreeFlags&Gs)for(e=e.child;e!==null;)Jg(e,n,a),e=e.sibling}function Jg(e,n,a){switch(e.tag){case 26:Vs(e,n,a),e.flags&Gs&&(e.memoizedState!==null?$y(a,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&av(a,e)));break;case 5:Vs(e,n,a),e.flags&Gs&&(e=e.stateNode,(n&335544128)===n&&av(a,e));break;case 3:case 4:var r=Bi;Bi=ol(e.stateNode.containerInfo),Vs(e,n,a),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gs,Gs=16777216,Vs(e,n,a),Gs=r):Vs(e,n,a));break;case 30:if((e.flags&Gs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,hi===null&&(hi=new Map),hi.set(r,u)}Vs(e,n,a);break;default:Vs(e,n,a)}}function jg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function tl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,t_(r,e)}jg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$g(e),e=e.sibling}function $g(e){switch(e.tag){case 0:case 11:case 15:tl(e),e.flags&2048&&ja(9,e,e.return);break;case 3:tl(e);break;case 12:tl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Pu(e)):tl(e);break;default:tl(e)}}function Pu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,t_(r,e)}jg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Pu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pu(n));break;default:Pu(n)}e=e.sibling}}function t_(e,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Cn=r;else t:for(a=e;Cn!==null;){r=Cn;var u=r.sibling,f=r.return;if(Xg(r),r===a){Cn=null;break t}if(u!==null){u.return=f,Cn=u;break t}Cn=f}}}var ZM={getCacheForType:function(e){var n=On(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return On(pn).controller.signal}},KM=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ze=null,ye=null,Te=0,He=0,di=null,ts=!1,Cr=!1,Rh=!1,ba=0,cn=0,es=0,Xs=0,Iu=0,pi=0,wr=0,el=null,ai=null,Ch=!1,Fu=0,e_=0,Bu=1/0,zu=null,ns=null,sn=0,Hi=null,ks=null,ia=0,wh=0,Dh=null,n_=null,Dr=null,Nr=null,Lr=null,nl=0,Hu=null;function mi(){return(Pe&2)!==0&&Te!==0?Te&-Te:Mt.T!==null?Hh():bo()}function i_(){if(pi===0)if((Te&536870912)===0||Se){var e=li;li<<=1,(li&3932160)===0&&(li=262144),pi=e}else pi=536870912;return e=Pn.current,e!==null&&(e.flags|=32),pi}function Ur(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=F_(ma(e.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,r))}}function si(e,n,a){(e===Ze&&(He===2||He===9)||e.cancelPendingCommit!==null)&&(Or(e,0),is(e,Te,pi,!1)),Fa(e,a),((Pe&2)===0||e!==Ze)&&(e===Ze&&((Pe&2)===0&&(Xs|=a),cn===4&&is(e,Te,pi,!1)),aa(e))}function a_(e,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ia(e,n),u=r?jM(e,n):Lh(e,n,!0),f=r;do{if(u===0){Cr&&!r&&is(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!QM(a)){u=Lh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var R=e;u=el;var B=R.current.memoizedState.isDehydrated;if(B&&(Or(R,v).flags|=256),v=Lh(R,v,!1),v!==2&&v!==6){if(Rh&&!B){R.errorRecoveryDisabledLanes|=f,Xs|=f,u=4;break t}f=ai,ai=u,f!==null&&(ai===null?ai=f:ai.push.apply(ai,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Or(e,0),is(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:is(r,n,pi,!ts);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Fu+300-dt(),10<u)){if(is(r,n,pi,!ts),er(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=Jh(s_.bind(null,r,a,ai,zu,Ch,n,pi,Xs,wr,ts,f,"Throttled",-0,0),u);break t}s_(r,a,ai,zu,Ch,n,pi,Xs,wr,ts,f,null,-0,0)}}break}while(!0);aa(e)}function s_(e,n,a,r,u,f,v,R,B,$,ut,St,Q,rt){e.timeoutHandle=-1;var Ht=n.subtreeFlags,Kt=(f&335544064)===f;if(St=null,(Kt||Ht&8192||(Ht&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},hi=null,Jg(n,f,St),Kt&&(Ht=St,Kt=e.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=cl.bind(Ht),Kt.finished.then(Ht,Ht))),Ht=(f&62914560)===f?Fu-dt():(f&4194048)===f?e_-dt():0,Ht=tE(St,Ht),Ht!==null)){ia=f,e.cancelPendingCommit=Ht(d_.bind(null,e,n,f,a,r,u,v,R,B,$,ut,St,null,Q,rt)),is(e,f,v,!$);return}d_(e,n,f,a,r,u,v,R,B,$,ut,St)}function QM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ci(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function is(e,n,a,r){n=Mo(e,n),n&=~Iu,n&=~Xs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Wt(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&yo(e,a,n)}function Gu(){return(Pe&6)===0?(il(0),!1):!0}function Nh(){if(ye!==null){if(He===0)var e=ye.return;else e=ye,Sa=Ns=null,zf(e),xr=null,Ho=0,e=ye;for(;e!==null;)Cg(e.alternate,e),e=e.return;ye=null}}function Or(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,xy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,Nh(),Ze=e,ye=a=_a(e.current,null),Te=n,He=0,di=null,ts=!1,Cr=Ia(e,n),Rh=!1,wr=pi=Iu=Xs=es=cn=0,ai=el=null,Ch=!1,ba=Mo(e,n),Kl(),a}function r_(e,n){pe=null,Mt.H=xu,n===Sr||n===ru?(n=d0(),He=3):n===Af?(n=d0(),He=4):He=n===th?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,ye===null&&(cn=1,Mu(e,Ti(n,e.current)))}function o_(){var e=Pn.current;return e===null?!0:(Te&4194048)===Te?Vn===null:(Te&62914560)===Te||(Te&536870912)!==0?e===Vn:!1}function l_(){var e=Mt.H;return Mt.H=xu,e===null?xu:e}function u_(){var e=Mt.A;return Mt.A=ZM,e}function Vu(){cn=4,ts||(Te&4194048)!==Te&&Pn.current!==null||(Cr=!0),(es&134217727)===0&&(Xs&134217727)===0||Ze===null||is(Ze,Te,pi,!1)}function Lh(e,n,a){var r=Pe;Pe|=2;var u=l_(),f=u_();(Ze!==e||Te!==n)&&(zu=null,Or(e,n)),n=!1;var v=cn;t:do try{if(He!==0&&ye!==null){var R=ye,B=di;switch(He){case 8:Nh(),v=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var $=He;if(He=0,di=null,Pr(e,R,B,$),a&&Cr){v=0;break t}break;default:$=He,He=0,di=null,Pr(e,R,B,$)}}JM(),v=cn;break}catch(ut){r_(e,ut)}while(!0);return n&&e.shellSuspendCounter++,Sa=Ns=null,Pe=r,Mt.H=u,Mt.A=f,ye===null&&(Ze=null,Te=0,Kl()),v}function JM(){for(;ye!==null;)c_(ye)}function jM(e,n){var a=Pe;Pe|=2;var r=l_(),u=u_();Ze!==e||Te!==n?(zu=null,Bu=dt()+500,Or(e,n)):Cr=Ia(e,n);t:do try{if(He!==0&&ye!==null){n=ye;var f=di;e:switch(He){case 1:He=0,di=null,Pr(e,n,f,1);break;case 2:case 9:if(f0(f)){He=0,di=null,f_(n);break}n=function(){He!==2&&He!==9||Ze!==e||(He=7),aa(e)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:f0(f)?(He=0,di=null,f_(n)):(He=0,di=null,Pr(e,n,f,7));break;case 5:var v=null;switch(ye.tag){case 26:v=ye.memoizedState;case 5:case 27:var R=ye;if(v?nv(v):R.stateNode.complete){He=0,di=null;var B=R.sibling;if(B!==null)ye=B;else{var $=R.return;$!==null?(ye=$,Xu($)):ye=null}break e}}He=0,di=null,Pr(e,n,f,5);break;case 6:He=0,di=null,Pr(e,n,f,6);break;case 8:Nh(),cn=6;break t;default:throw Error(s(462))}}$M();break}catch(ut){r_(e,ut)}while(!0);return Sa=Ns=null,Mt.H=r,Mt.A=u,Pe=a,ye!==null?0:(Ze=null,Te=0,Kl(),cn)}function $M(){for(;ye!==null&&!Dt();)c_(ye)}function c_(e){var n=Ag(e.alternate,e,ba);e.memoizedProps=e.pendingProps,n===null?Xu(e):ye=n}function f_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Sg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=Sg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:zf(n);var r=n;r===An&&(Se?(eu(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(eu(r),Se=!0));default:Cg(a,n),n=ye=t0(n,ba),n=Ag(a,n,ba)}e.memoizedProps=e.pendingProps,n===null?Xu(e):ye=n}function Pr(e,n,a,r){Sa=Ns=null,zf(n),xr=null,Ho=0;var u=n.return;try{if(HM(e,u,n,a,Te)){cn=1,Mu(e,Ti(a,e.current)),ye=null;return}}catch(f){if(u!==null)throw ye=u,f;cn=1,Mu(e,Ti(a,e.current)),ye=null;return}n.flags&32768?(Se||r===1?e=!0:Cr||(Te&536870912)!==0?e=!1:(ts=e=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),h_(n,e)):Xu(n)}function Xu(e){var n=e;do{if((n.flags&32768)!==0){h_(n,ts);return}e=n.return;var a=kM(n.alternate,n,ba);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=e}while(n!==null);cn===0&&(cn=5)}function h_(e,n){do{var a=WM(e.alternate,e);if(a!==null){a.flags&=32767,ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ye=e;return}ye=e=a}while(e!==null);cn=6,ye=null}function d_(e,n,a,r,u,f,v,R,B,$,ut,St){e.cancelPendingCommit=null;do ku();while(sn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Ze&&(ye=Ze=null,Te=0),ks=n,Hi=e,ia=a,Dh=u,n_=r,ty(e,n,a,v,R,B,St)}}function ty(e,n,a,r,u,f,v){var R=n.lanes|n.childLanes;if(wh=R,R|=df,ar(e,a,R,r,u,f),Nr=null,(a&335544064)===a?(Lr=CM(e),r=10262):(Lr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,ry(mt,function(){return Ih(),null})):(e.callbackNode=null,e.callbackPriority=0),wu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,u=zt.p,zt.p=2,f=Pe,Pe|=4;try{qM(e,n,a)}finally{Pe=f,zt.p=u,Mt.T=r}}sn=1,wu?Dr=Ay(v,e.containerInfo,Lr,Uh,Oh,ny,Ph,Ih,ey):(Uh(),Oh(),Ph())}function ey(e){if(sn!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function ny(){sn===3&&(sn=0,Kg(ks,Hi),sn=4)}function Uh(){if(sn===1){sn=0;var e=Hi,n=ks,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var u=zt.p;zt.p=2;var f=Pe;Pe|=4;try{jo=Lu=!1,Yg(n,e,a),a=Zh;var v=km(e.containerInfo),R=a.focusedElem,B=a.selectionRange;if(v!==R&&R&&R.ownerDocument&&Xm(R.ownerDocument.documentElement,R)){if(B!==null&&lf(R)){var $=B.start,ut=B.end;if(ut===void 0&&(ut=$),"selectionStart"in R)R.selectionStart=$,R.selectionEnd=Math.min(ut,R.value.length);else{var St=R.ownerDocument||document,Q=St&&St.defaultView||window;if(Q.getSelection){var rt=Q.getSelection(),Ht=R.textContent.length,Kt=Math.min(B.start,Ht),me=B.end===void 0?Kt:Math.min(B.end,Ht);!rt.extend&&Kt>me&&(v=me,me=Kt,Kt=v);var j=Vm(R,Kt),k=Vm(R,me);if(j&&k&&(rt.rangeCount!==1||rt.anchorNode!==j.node||rt.anchorOffset!==j.offset||rt.focusNode!==k.node||rt.focusOffset!==k.offset)){var nt=St.createRange();nt.setStart(j.node,j.offset),rt.removeAllRanges(),Kt>me?(rt.addRange(nt),rt.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),rt.addRange(nt))}}}}for(St=[],rt=R;rt=rt.parentNode;)rt.nodeType===1&&St.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<St.length;R++){var vt=St[R];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Xr=!!Yh,Zh=Yh=null}finally{Pe=f,zt.p=u,Mt.T=r}}e.current=n,sn=2}}function Oh(){if(sn===2){sn=0;var e=Hi,n=ks,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=zt.p;zt.p=2;var u=Pe;Pe|=4;try{Gg(e,n.alternate,n)}finally{Pe=u,zt.p=r,Mt.T=a}}sn=3}}function Ph(){if(sn===4||sn===3){sn=0;var e=Dr;Dr=null,Pt();var n=Hi,a=ks,r=ia,u=n_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,ks=Hi=null,p_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ns=null),sr(r),a=a.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Mt.T,f=zt.p,zt.p=2,Mt.T=null;try{for(var v=n.onRecoverableError,R=0;R<u.length;R++){var B=u[R];v(B.value,{componentStack:B.stack})}}finally{Mt.T=a,zt.p=f}}if(u=Nr,v=Lr,Lr=null,u!==null&&(Nr=null,v===null&&(v=[]),e!==null))for(B=0;B<u.length;B++)a=(0,u[B])(v),a!==void 0&&e.finished.finally(a);(ia&3)!==0&&ku(),aa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Hu?nl++:(nl=0,Hu=n):(nl=0,Hu=null),il(0)}}function p_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Fo(n)))}function ku(){return Dr!==null&&(Dr.skipTransition(),Dr=null),Uh(),Oh(),Ph(),Ih()}function Ih(){if(sn!==5)return!1;var e=Hi,n=wh;wh=0;var a=sr(ia),r=Mt.T,u=zt.p;try{zt.p=32>a?32:a,Mt.T=null,a=Dh,Dh=null;var f=Hi,v=ia;if(sn=0,ks=Hi=null,ia=0,(Pe&6)!==0)throw Error(s(331));var R=Pe;if(Pe|=4,$g(f.current),Qg(f,f.current,v,a),Pe=R,il(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Qt,f)}catch{}return!0}finally{zt.p=u,Mt.T=r,p_(e,n)}}function m_(e,n,a){n=Ti(a,n),n=$f(e.stateNode,n,2),e=Za(e,n,2),e!==null&&(Fa(e,2),aa(e))}function Ge(e,n,a){if(e.tag===3)m_(e,e,a);else for(;n!==null;){if(n.tag===3){m_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ns===null||!ns.has(r))){e=Ti(a,e),a=fg(2),r=Za(n,a,2),r!==null&&(hg(a,r,n,e),Fa(r,2),aa(r));break}}n=n.return}}function Fh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new KM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Rh=!0,u.add(a),e=iy.bind(null,e,n,a),n.then(e,e))}function iy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ze===e&&(Te&a)===a&&((cn===4||cn===3&&(Te&62914560)===Te&&300>dt()-Fu)&&(Pe&2)===0?Or(e,0):Iu|=a,wr===Te&&(wr=0)),aa(e)}function g_(e,n){n===0&&(n=nr()),e=Cs(e,n),e!==null&&(Fa(e,n),aa(e))}function ay(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),g_(e,a)}function sy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),g_(e,a)}function ry(e,n){return bt(e,n)}var Ir=null,Fr=null,Bh=!1,Wu=!1,zh=!1,as=0;function aa(e){e!==Fr&&e.next===null&&(Fr===null?Ir=Fr=e:Fr=Fr.next=e),Wu=!0,Bh||(Bh=!0,ly())}function il(e,n){if(!zh&&Wu){zh=!0;do for(var a=!1,r=Ir;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Wt(42|e)+1)-1,f&=u&~(v&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,x_(r,f))}else f=Te,f=er(r,r===Ze?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ia(r,f)||(a=!0,x_(r,f));r=r.next}while(a);zh=!1}}function oy(){__()}function __(){Wu=Bh=!1;var e=0;as!==0&&Sy()&&(e=as);for(var n=dt(),a=null,r=Ir;r!==null;){var u=r.next,f=v_(r,n);f===0?(r.next=null,a===null?Ir=u:a.next=u,u===null&&(Fr=a)):(a=r,(e!==0||(f&3)!==0)&&(Wu=!0)),r=u}sn!==0&&sn!==5||il(e),as!==0&&(as=0)}function v_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-Wt(f),R=1<<v,B=u[v];B===-1?((R&a)===0||(R&r)!==0)&&(u[v]=ha(R,n)):B<=n&&(e.expiredLanes|=R),f&=~R}if(n=Ze,a=Te,a=er(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(He===2||He===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xt(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&xt(r),sr(a)){case 2:case 8:a=G;break;case 32:a=mt;break;case 268435456:a=Lt;break;default:a=mt}return r=S_.bind(null,e),a=bt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&xt(r),e.callbackPriority=2,e.callbackNode=null,2}function S_(e,n){if(sn!==0&&sn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ku()&&e.callbackNode!==a)return null;var r=Te;return r=er(e,e===Ze?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(a_(e,r,n),v_(e,dt()),e.callbackNode!=null&&e.callbackNode===a?S_.bind(null,e):null)}function x_(e,n){if(ku())return null;a_(e,n,!0)}function ly(){My(function(){(Pe&6)!==0?bt(Nt,oy):__()})}function Hh(){if(as===0){var e=Os;e===0&&(e=en,en<<=1,(en&261888)===0&&(en=256)),as=e}return as}function M_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gl(e)}function uy(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=M_((u[Un]||null).action),v=r.submitter;v&&(n=(n=v[Un]||null)?M_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var R=new Wl("action","action",null,r,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(as!==0){var B=new FormData(u,v);Zf(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(R.preventDefault(),B=new FormData(u,v),Zf(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var Gh=0;Gh<hf.length;Gh++){var Vh=hf[Gh],cy=Vh.toLowerCase(),fy=Vh[0].toUpperCase()+Vh.slice(1);Ii(cy,"on"+fy)}Ii(Ym,"onAnimationEnd"),Ii(Zm,"onAnimationIteration"),Ii(Km,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(xM,"onTransitionRun"),Ii(MM,"onTransitionStart"),Ii(yM,"onTransitionCancel"),Ii(Qm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var al="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(al));function y_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var R=r[v],B=R.instance,$=R.currentTarget;if(R=R.listener,B!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=$;try{f(u)}catch(ut){Zl(ut)}u.currentTarget=null,f=B}else for(v=0;v<r.length;v++){if(R=r[v],B=R.instance,$=R.currentTarget,R=R.listener,B!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=$;try{f(u)}catch(ut){Zl(ut)}u.currentTarget=null,f=B}}}}function Ee(e,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var r=e+"__bubble";a.has(r)||(E_(n,e,2,!1),a.add(r))}function Xh(e,n,a){var r=0;n&&(r|=4),E_(a,e,r,n)}var qu="_reactListening"+Math.random().toString(36).slice(2);function kh(e){if(!e[qu]){e[qu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(hy.has(a)||Xh(a,!1,e),Xh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[qu]||(n[qu]=!0,Xh("selectionchange",!1,n))}}function E_(e,n,a,r){switch(hv(n)){case 2:var u=aE;break;case 8:u=sE;break;default:u=cd}a=u.bind(null,n,a,e),u=void 0,!Jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Wh(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var R=r.stateNode.containerInfo;if(R===u)break;if(v===4)for(v=r.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;R!==null;){if(v=Bt(R),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){r=f=v;continue t}R=R.parentNode}}r=r.return}Em(function(){var $=f,ut=Kc(a),St=[];t:{var Q=Jm.get(e);if(Q!==void 0){var rt=Wl,Ht=e;switch(e){case"keypress":if(Xl(a)===0)break t;case"keydown":case"keyup":rt=Qx;break;case"focusin":Ht="focus",rt=ef;break;case"focusout":Ht="blur",rt=ef;break;case"beforeblur":case"afterblur":rt=ef;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Bx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=eM;break;case Ym:case Zm:case Km:rt=Gx;break;case Qm:rt=iM;break;case"scroll":case"scrollend":rt=Ix;break;case"wheel":rt=sM;break;case"copy":case"cut":case"paste":rt=Xx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Cm;break;case"submit":rt=$x;break;case"toggle":case"beforetoggle":rt=oM}var Kt=(n&4)!==0,me=!Kt&&(e==="scroll"||e==="scrollend"),j=Kt?Q!==null?Q+"Capture":null:Q;Kt=[];for(var k=$,nt;k!==null;){var vt=k;if(nt=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||nt===null||j===null||(vt=Ao(k,j),vt!=null&&Kt.push(sl(k,vt,nt))),me)break;k=k.return}0<Kt.length&&(Q=new rt(Q,Ht,null,a,ut),St.push({event:Q,listeners:Kt}))}}if((n&7)===0){t:{if(rt=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",rt&&a!==Zc&&(Ht=a.relatedTarget||a.fromElement)&&(Bt(Ht)||Ht[C]))break t;(Q||rt)&&(Ht=ut.window===ut?ut:(rt=ut.ownerDocument)?rt.defaultView||rt.parentWindow:window,Q?(rt=a.relatedTarget||a.toElement,Q=$,rt=rt?Bt(rt):null,rt!==null&&(me=c(rt),Kt=rt.tag,rt!==me||Kt!==5&&Kt!==27&&Kt!==6)&&(rt=null)):(Q=null,rt=$),Q!==rt&&(Kt=Am,vt="onMouseLeave",j="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=Cm,vt="onPointerLeave",j="onPointerEnter",k="pointer"),me=Q==null?Ht:ne(Q),nt=rt==null?Ht:ne(rt),Ht=new Kt(vt,k+"leave",Q,a,ut),Ht.target=me,Ht.relatedTarget=nt,vt=null,Bt(ut)===$&&(Kt=new Kt(j,k+"enter",rt,a,ut),Kt.target=nt,Kt.relatedTarget=me,vt=Kt),me=vt,Kt=Q&&rt?U(Q,rt,dy):null,Q!==null&&T_(St,Ht,Q,Kt,!1),rt!==null&&me!==null&&T_(St,me,rt,Kt,!0)))}t:{if(Q=$?ne($):window,rt=Q.nodeName&&Q.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Q.type==="file")var qt=Im;else if(Om(Q))if(Fm)qt=_M;else{qt=mM;var be=pM}else rt=Q.nodeName,!rt||rt.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?$&&Yc($.elementType)&&(qt=Im):qt=gM;if(qt&&(qt=qt(e,$))){Pm(St,qt,a,ut);break t}be&&be(e,Q,$)}switch(be=$?ne($):window,e){case"focusin":(Om(be)||be.contentEditable==="true")&&(fr=be,uf=$,Oo=null);break;case"focusout":Oo=uf=fr=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,Wm(St,a,ut);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":Wm(St,a,ut)}var Jt;if(af)t:{switch(e){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else cr?Lm(e,a)&&(ie="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(wm&&a.locale!=="ko"&&(cr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&cr&&(Jt=Tm()):(za=ut,jc="value"in za?za.value:za.textContent,cr=!0)),be=Yu($,ie),0<be.length&&(ie=new Rm(ie,e,null,a,ut),St.push({event:ie,listeners:be}),Jt?ie.data=Jt:(Jt=Um(a),Jt!==null&&(ie.data=Jt)))),(Jt=uM?cM(e,a):fM(e,a))&&(ie=Yu($,"onBeforeInput"),0<ie.length&&(be=new Rm("onBeforeInput","beforeinput",null,a,ut),St.push({event:be,listeners:ie}),be.data=Jt)),uy(St,e,$,a,ut)}y_(St,n)})}function sl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Yu(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ao(e,a),u!=null&&r.unshift(sl(e,u,f)),u=Ao(e,n),u!=null&&r.push(sl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function dy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function T_(e,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var R=a,B=R.alternate,$=R.stateNode;if(R=R.tag,B!==null&&B===r)break;R!==5&&R!==26&&R!==27||$===null||(B=$,u?($=Ao(a,f),$!=null&&v.unshift(sl(a,$,B))):u||($=Ao(a,f),$!=null&&v.push(sl(a,$,B)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var py=/\r\n?/g,my=/\u0000|\uFFFD/g;function b_(e){return(typeof e=="string"?e:""+e).replace(py,`
`).replace(my,"")}function A_(e,n){return n=b_(n),b_(e)===n}function Ve(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||or(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&or(e,""+r);else return;break;case"className":xi(e,"class",r);break;case"tabIndex":xi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(e,a,r);break;case"style":Mm(e,r,f);return;case"data":if(n!=="object"){xi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ve(e,n,"name",u.name,u,null),Ve(e,n,"formEncType",u.formEncType,u,null),Ve(e,n,"formMethod",u.formMethod,u,null),Ve(e,n,"formTarget",u.formTarget,u,null)):(Ve(e,n,"encType",u.encType,u,null),Ve(e,n,"method",u.method,u,null),Ve(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Zi);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Gl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),ui(e,"popover",r);break;case"xlinkActuate":de(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":de(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":de(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":de(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":de(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":de(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":de(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":de(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":de(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ui(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ox.get(a)||a,ui(e,a,r);else return}se=!0}function qh(e,n,a,r,u,f){switch(a){case"style":Mm(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")or(e,r);else if(typeof r=="number"||typeof r=="bigint")or(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ze.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}se=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ui(e,a,r)}return}se=!0}function Bn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,f,v,a,null)}}u&&Ve(e,n,"srcSet",a.srcSet,a,null),r&&Ve(e,n,"src",a.src,a,null);return;case"input":Ee("invalid",e);var R=f=v=u=null,B=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ut=a[r];if(ut!=null)switch(r){case"name":u=ut;break;case"type":v=ut;break;case"checked":B=ut;break;case"defaultChecked":$=ut;break;case"value":f=ut;break;case"defaultValue":R=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:Ve(e,n,r,ut,a,null)}}_m(e,f,R,B,$,v,u,!1);return;case"select":Ee("invalid",e),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":v=R;break;case"multiple":r=R;default:Ve(e,n,u,R,a,null)}n=f,a=v,e.multiple=!!r,n!=null?rr(e,!!r,n,!1):a!=null&&rr(e,!!r,a,!0);return;case"textarea":Ee("invalid",e),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(R=a[v],R!=null))switch(v){case"value":r=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:Ve(e,n,v,R,a,null)}Sm(e,r,u,f);return;case"option":for(B in a)a.hasOwnProperty(B)&&(r=a[B],r!=null)&&(B==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(e,n,B,r,a,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<al.length;r++)Ee(al[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,$,r,a,null)}return;default:if(Yc(n)){for(ut in a)a.hasOwnProperty(ut)&&(r=a[ut],r!==void 0&&qh(e,n,ut,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&Ve(e,n,R,r,a,null))}var gy={};function _y(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,R=null,B=null,$=null,ut=null;for(rt in a){var St=a[rt];if(a.hasOwnProperty(rt)&&St!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":B=St;default:r.hasOwnProperty(rt)||Ve(e,n,rt,null,r,St)}}for(var Q in r){var rt=r[Q];if(St=a[Q],r.hasOwnProperty(Q)&&(rt!=null||St!=null))switch(Q){case"type":rt!==St&&(se=!0),f=rt;break;case"name":rt!==St&&(se=!0),u=rt;break;case"checked":rt!==St&&(se=!0),$=rt;break;case"defaultChecked":rt!==St&&(se=!0),ut=rt;break;case"value":rt!==St&&(se=!0),v=rt;break;case"defaultValue":rt!==St&&(se=!0),R=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==St&&Ve(e,n,Q,rt,r,St)}}Wc(e,v,R,B,$,ut,f,u);return;case"select":rt=v=R=Q=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":rt=B;default:r.hasOwnProperty(f)||Ve(e,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(se=!0),Q=f;break;case"defaultValue":f!==B&&(se=!0),R=f;break;case"multiple":f!==B&&(se=!0),v=f;default:f!==B&&Ve(e,n,u,f,r,B)}n=R,a=v,r=rt,Q!=null?rr(e,!!a,Q,!1):!!r!=!!a&&(n!=null?rr(e,!!a,n,!0):rr(e,!!a,a?[]:"",!1));return;case"textarea":rt=Q=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Ve(e,n,R,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(se=!0),Q=u;break;case"defaultValue":u!==f&&(se=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ve(e,n,v,u,r,f)}vm(e,Q,rt);return;case"option":for(var Ht in a)Q=a[Ht],a.hasOwnProperty(Ht)&&Q!=null&&!r.hasOwnProperty(Ht)&&(Ht==="selected"?e.selected=!1:Ve(e,n,Ht,null,r,Q));for(B in r)Q=r[B],rt=a[B],r.hasOwnProperty(B)&&Q!==rt&&(Q!=null||rt!=null)&&(B==="selected"?(Q!==rt&&(se=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol"):Ve(e,n,B,Q,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)Q=a[Kt],a.hasOwnProperty(Kt)&&Q!=null&&!r.hasOwnProperty(Kt)&&Ve(e,n,Kt,null,r,Q);for($ in r)if(Q=r[$],rt=a[$],r.hasOwnProperty($)&&Q!==rt&&(Q!=null||rt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Ve(e,n,$,Q,r,rt)}return;default:if(Yc(n)){for(var me in a)Q=a[me],a.hasOwnProperty(me)&&Q!==void 0&&!r.hasOwnProperty(me)&&qh(e,n,me,void 0,r,Q);for(ut in r)Q=r[ut],rt=a[ut],!r.hasOwnProperty(ut)||Q===rt||Q===void 0&&rt===void 0||qh(e,n,ut,Q,r,rt);return}}for(var j in a)Q=a[j],a.hasOwnProperty(j)&&Q!=null&&!r.hasOwnProperty(j)&&Ve(e,n,j,null,r,Q);for(St in r)Q=r[St],rt=a[St],!r.hasOwnProperty(St)||Q===rt||Q==null&&rt==null||Ve(e,n,St,Q,r,rt)}function R_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,R=u.duration;if(f&&R&&R_(v)){for(v=0,R=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],$=B.startTime;if($>R)break;var ut=B.transferSize,St=B.initiatorType;ut&&R_(St)&&(B=B.responseEnd,v+=ut*(B<R?1:(R-$)/(B-$)))}if(--r,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Yh=null,Zh=null;function rl(e){return e.nodeType===9?e:e.ownerDocument}function C_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function w_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function D_(e,n,a,r){return a=rl(a).createElement(e),a[xn]=r,a[Un]=n,Bn(a,e,n),It(a),a}function Kh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qh=null;function Sy(){var e=window.event;return e&&e.type==="popstate"?e===Qh?!1:(Qh=e,!0):(Qh=null,!1)}var Jh=typeof setTimeout=="function"?setTimeout:void 0,xy=typeof clearTimeout=="function"?clearTimeout:void 0,N_=typeof Promise=="function"?Promise:void 0,L_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jh,My=typeof queueMicrotask=="function"?queueMicrotask:typeof N_<"u"?function(e){return N_.resolve(null).then(e).catch(yy)}:Jh;function yy(e){setTimeout(function(){throw e})}function ss(e){return e==="head"}function U_(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")sd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,sd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,R=f.nodeName;f[Ct]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&sd(e.ownerDocument.body);a=u}while(a);kr(n)}function O_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function P_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function I_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Ey(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function jh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Ey(n,a,e)}function Ty(e){return e.documentElement.clientHeight}function by(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ay(e,n,a,r,u,f,v,R,B){var $=n.nodeType===9?n:n.ownerDocument;try{var ut=$.startViewTransition({update:function(){var Q=$.defaultView,rt=Q.navigation&&Q.navigation.transition,Ht=$.fonts.status;r();var Kt=[];if(Ht==="loaded"&&(Ty($),$.fonts.status==="loading"&&Kt.push($.fonts.ready)),Ht=Kt.length,e!==null)for(var me=e.suspenseyImages,j=0,k=0;k<me.length;k++){var nt=me[k];if(!nt.complete){var vt=nt.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<Q.innerHeight&&vt.left<Q.innerWidth){if(j+=iv(nt),j>Qu){Kt.length=Ht;break}nt=new Promise(by.bind(nt)),Kt.push(nt)}}}if(0<Kt.length)return Q=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,Q]):Q).then(f,f);if(u(),rt)return rt.finished.then(f,f);f()},types:a});$.__reactViewTransition=ut;var St=[];return ut.ready.then(function(){for(var Q=$.documentElement.getAnimations({subtree:!0}),rt=0;rt<Q.length;rt++){var Ht=Q[rt],Kt=Ht.effect,me=Kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){St.push(Ht),Ht=Kt.getKeyframes();for(var j=me=void 0,k=!0,nt=0;nt<Ht.length;nt++){var vt=Ht[nt],qt=vt.width;if(me===void 0)me=qt;else if(me!==qt){k=!1;break}if(qt=vt.height,j===void 0)j=qt;else if(j!==qt){k=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}k&&me!==void 0&&j!==void 0&&(Kt.setKeyframes(Ht),k=getComputedStyle(Kt.target,Kt.pseudoElement),k.width!==me||k.height!==j)&&(k=Ht[0],k.width=me,k.height=j,k=Ht[Ht.length-1],k.width=me,k.height=j,Kt.setKeyframes(Ht))}}v()},function(Q){$.__reactViewTransition===ut&&($.__reactViewTransition=null);try{typeof Q=="object"&&Q!==null&&Q.name==="InvalidStateError"&&(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null),Q!==null&&B(Q)}finally{r(),u(),v()}}),ut.finished.finally(function(){for(var Q=0;Q<St.length;Q++)St[Q].cancel();$.__reactViewTransition===ut&&($.__reactViewTransition=null),R()}),ut}catch{return r(),u(),v(),null}}function Ws(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ws.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ws.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function F_(e){return{name:e,group:new Ws("group",e),imagePair:new Ws("image-pair",e),old:new Ws("old",e),new:new Ws("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(z_(f,e,n,a)===-1){var v=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(B){v.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=v.removeEventListener.bind(v,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Br(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),g(this._fragmentFiber.child,!1,Ry,e,R,r)}this._eventListeners=f}};function Ry(e,n,a,r){return M(e).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=z_(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Br(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Cy,e,a,u),r.splice(n,1),f!==null&&f()}};function Cy(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Br(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function B_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function z_(e,n,a,r){if(e.length===0)return-1;r=B_(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&B_(f.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,H_,e,void 0,void 0)};function H_(e,n){return e.tag===6?!1:(e=M(e),Hy(e,n))}gi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,$h,n,void 0,void 0);for(var a=n.length-1;0<=a&&!H_(n[a],e);a--);};function $h(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=M(e),e=rl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,wy,e,void 0,void 0))};function wy(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Dy,e,void 0,void 0)};function Dy(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,Ny,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function Ny(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Gi=[],td=!1;function Ly(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),td||(td=!0,Gy(function(){td=!1;var r=Gi;Gi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Uy,e,void 0,void 0),e};function Uy(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,$h,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(e),R=u.compareDocumentPosition(e),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||B||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Oy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Oy(e,n,a,r,u){var f=Bt(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=U(a,f,O),n===null?n=!1:(g(n,!0,P,f,a),f=x,x=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=U(r,f,O),n===null?n=!1:(g(n,!0,w,f,r),f=x,T=x=null,n=f!==null)),n):!1}function G_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,$h,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),G_(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),G_(u,a)):M(u).scrollIntoView(e),r+=a?-1:1}};function Py(e,n){return e=M(e),V_(e,n),!1}function V_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function X_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,Br(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,R=0;R<Gi.length;R++){var B=Gi[R];(B.fragmentInstance!==n||B.observer!==f||B.instance!==e)&&(Gi[v++]=B)}Gi.length=v,f.observe(e)}),V_(e,n))}function Iy(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,Br(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Ly(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ed(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ed(a),wt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Fy(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ct])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function By(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function k_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function nd(e){return e.data==="$?"||e.data==="$~"}function id(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ad=null;function W_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function q_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Hy(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Gy(e){L_(function(){L_(function(n){return e(n)})})}function Y_(e,n,a){switch(n=rl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Z_(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ve(e,n,r,null,gy,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Zi&&(e.onclick=null),wt(e)}function sd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);wt(e)}var Di=new Map,K_=new Set;function ol(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Aa=zt.d;zt.d={f:Vy,r:Xy,D:ky,C:Wy,L:qy,m:Yy,X:Ky,S:Zy,M:Qy};function Vy(){var e=Aa.f(),n=Gu();return e||n}function Xy(e){var n=Yt(e);n!==null&&n.tag===5&&n.type==="form"?J0(n):Aa.r(e)}var zr=typeof document>"u"?null:document;function Q_(e,n,a){var r=zr;if(r&&typeof n=="string"&&n){var u=yi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),K_.has(u)||(K_.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Bn(n,"link",e),It(n),r.head.appendChild(n)))}}function ky(e){Aa.D(e),Q_("dns-prefetch",e,null)}function Wy(e,n){Aa.C(e,n),Q_("preconnect",e,n)}function qy(e,n,a){Aa.L(e,n,a);var r=zr;if(r&&e&&n){var u='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+yi(a.imageSizes)+'"]')):u+='[href="'+yi(e)+'"]';var f=u;switch(n){case"style":f=Hr(e);break;case"script":f=Gr(e)}if(!(Di.has(f)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(ll(f))||n==="script"&&r.querySelector(ul(f))))){var v=r.createElement("link");Bn(v,"link",e),n==="style"&&(v[kt]=!0,v.onload=v.onerror=function(){ve(v)}),It(v),r.head.appendChild(v)}}}function Yy(e,n){Aa.m(e,n);var a=zr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Gr(e)}if(!Di.has(f)&&(e=E({rel:"modulepreload",href:e},n),Di.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ul(f)))return}r=a.createElement("link"),Bn(r,"link",e),It(r),a.head.appendChild(r)}}}function Zy(e,n,a){Aa.S(e,n,a);var r=zr;if(r&&e){var u=he(r).hoistableStyles,f=Hr(e);n=n||"default";var v=u.get(f);if(!v){var R={loading:0,preload:null};if(v=r.querySelector(ll(f)))R.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(f))&&rd(e,a);var B=v=r.createElement("link");It(B),Bn(B,"link",e),B._p=new Promise(function($,ut){B.onload=$,B.onerror=ut}),B.addEventListener("load",function(){R.loading|=1}),B.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Zu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:R},u.set(f,v)}}}function Ky(e,n){Aa.X(e,n);var a=zr;if(a&&e){var r=he(a).hoistableScripts,u=Gr(e),f=r.get(u);f||(f=a.querySelector(ul(u)),f||(e=E({src:e,async:!0},n),(n=Di.get(u))&&od(e,n),f=a.createElement("script"),It(f),Bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Qy(e,n){Aa.M(e,n);var a=zr;if(a&&e){var r=he(a).hoistableScripts,u=Gr(e),f=r.get(u);f||(f=a.querySelector(ul(u)),f||(e=E({src:e,async:!0,type:"module"},n),(n=Di.get(u))&&od(e,n),f=a.createElement("script"),It(f),Bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function J_(e,n,a,r){var u=(u=hn.current)?ol(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hr(a.href),n=he(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Hr(a.href);var f=he(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(ll(e)))?f._p||(v.instance=f,v.state.loading=5):(f=Di.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,f)),Jy(u,e,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gr(a),n=he(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Hr(e){return'href="'+yi(e)+'"'}function ll(e){return'link[rel="stylesheet"]['+e+"]"}function j_(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Jy(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[kt]=!0,n.onload=n.onerror=ve.bind(null,n),Bn(n,"link",a),It(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Gr(e){return'[src="'+yi(e)+'"]'}function ul(e){return"script[async]"+e}function $_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,It(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),It(r),Bn(r,"style",u),Zu(r,a.precedence,e),n.instance=r;case"stylesheet":u=Hr(a.href);var f=e.querySelector(ll(u));if(f)return n.state.loading|=4,n.instance=f,It(f),f;r=j_(a),(u=Di.get(u))&&rd(r,u),f=(e.ownerDocument||e).createElement("link"),It(f);var v=f;return v._p=new Promise(function(R,B){v.onload=R,v.onerror=B}),Bn(f,"link",r),n.state.loading|=4,Zu(f,a.precedence,e),n.instance=f;case"script":return f=Gr(a.src),(u=e.querySelector(ul(f)))?(n.instance=u,It(u),u):(r=a,(u=Di.get(f))&&(r=E({},a),od(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),It(u),Bn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Zu(r,a.precedence,e));return n.instance}function Zu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var R=r[v];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function rd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function od(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Ku=null;function tv(e,n,a){if(Ku===null){var r=new Map,u=Ku=new Map;u.set(a,r)}else u=Ku,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ct]||f[xn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var R=r.get(v);R?R.push(f):r.set(v,[f])}}return r}function ld(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function jy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ev(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function nv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function iv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function av(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=iv(n),e.suspenseyImages.push(n)),e=eE.bind(e),n.decode().then(e,e))}function $y(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hr(r.href),f=n.querySelector(ll(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=cl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,It(f);return}f=n.ownerDocument||n,r=j_(r),(u=Di.get(u))&&rd(r,u),f=f.createElement("link"),It(f);var v=f;v._p=new Promise(function(R,B){v.onload=R,v.onerror=B}),Bn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Qu=0;function tE(e,n){return e.stylesheets&&e.count===0&&ju(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Qu===0&&(Qu=62500*vy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Qu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function sv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ju(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function cl(){this.count--,sv(this)}function eE(){this.imgCount--,sv(this)}var Ju=null;function ju(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ju=new Map,n.forEach(nE,e),Ju=null,cl.call(e))}function nE(e,n){if(!(n.state.loading&4)){var a=Ju.get(e);if(a)var r=a.get(null);else{a=new Map,Ju.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=cl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Vr={$$typeof:et,Provider:null,Consumer:null,_currentValue:Me,_currentValue2:Me,_threadCount:0};function iE(e,n,a,r,u,f,v,R,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ir(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ir(0),this.hiddenUpdates=ir(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function rv(e,n,a,r,u,f,v,R,B,$,ut,St){return e=new iE(e,n,a,v,B,$,ut,St,R),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),e.current=f,f.stateNode=e,n=Ef(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Rf(f),e}function ov(e){return e?(e=pr,e):pr}function lv(e,n,a,r,u,f){u=ov(u),r.context===null?r.context=u:r.pendingContext=u,r=Ya(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Za(e,r,n),a!==null&&(si(a,e,n),Go(a,e,n))}function uv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function ud(e,n){uv(e,n),(e=e.alternate)&&uv(e,n)}function cv(e){if(e.tag===13||e.tag===31){var n=Cs(e,67108864);n!==null&&si(n,e,67108864),ud(e,67108864)}}function fv(e){if(e.tag===13||e.tag===31){var n=mi();n=To(n);var a=Cs(e,n);a!==null&&si(a,e,n),ud(e,n)}}var Xr=!0;function aE(e,n,a,r){var u=Mt.T;Mt.T=null;var f=zt.p;try{zt.p=2,cd(e,n,a,r)}finally{zt.p=f,Mt.T=u}}function sE(e,n,a,r){var u=Mt.T;Mt.T=null;var f=zt.p;try{zt.p=8,cd(e,n,a,r)}finally{zt.p=f,Mt.T=u}}function cd(e,n,a,r){if(Xr){var u=fd(r);if(u===null)Wh(e,n,r,$u,a),dv(e,r);else if(oE(u,e,n,a,r))r.stopPropagation();else if(dv(e,r),n&4&&-1<rE.indexOf(e)){for(;u!==null;){var f=Yt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Oi(f.pendingLanes);if(v!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;v;){var B=1<<31-Wt(v);R.entanglements[1]|=B,v&=~B}aa(f),(Pe&6)===0&&(Bu=dt()+500,il(0))}}break;case 31:case 13:R=Cs(f,2),R!==null&&si(R,f,2),Gu(),ud(f,2)}if(f=fd(r),f===null&&Wh(e,n,r,$u,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Wh(e,n,r,null,a)}}function fd(e){return e=Kc(e),hd(e)}var $u=null;function hd(e){if($u=null,e=Bt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return $u=e,null}function hv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case Nt:return 2;case G:return 8;case mt:case pt:return 32;case Lt:return 268435456;default:return 32}default:return 32}}var dd=!1,rs=null,os=null,ls=null,fl=new Map,hl=new Map,us=[],rE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dv(e,n){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":fl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(n.pointerId)}}function dl(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Yt(n),n!==null&&cv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function oE(e,n,a,r,u){switch(n){case"focusin":return rs=dl(rs,e,n,a,r,u),!0;case"dragenter":return os=dl(os,e,n,a,r,u),!0;case"mouseover":return ls=dl(ls,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return fl.set(f,dl(fl.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,hl.set(f,dl(hl.get(f)||null,e,n,a,r,u)),!0}return!1}function pv(e){var n=Bt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,zl(e.priority,function(){fv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,zl(e.priority,function(){fv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function tc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=fd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Zc=r,a.target.dispatchEvent(r),Zc=null}else return n=Yt(a),n!==null&&cv(n),e.blockedOn=a,!1;n.shift()}return!0}function mv(e,n,a){tc(e)&&a.delete(n)}function lE(){dd=!1,rs!==null&&tc(rs)&&(rs=null),os!==null&&tc(os)&&(os=null),ls!==null&&tc(ls)&&(ls=null),fl.forEach(mv),hl.forEach(mv)}function ec(e,n){e.blockedOn===n&&(e.blockedOn=null,dd||(dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,lE)))}var nc=null;function gv(e){nc!==e&&(nc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nc===e&&(nc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(hd(r||a)===null)continue;break}var f=Yt(a);f!==null&&(e.splice(n,3),n-=3,Zf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function kr(e){function n(B){return ec(B,e)}rs!==null&&ec(rs,e),os!==null&&ec(os,e),ls!==null&&ec(ls,e),fl.forEach(n),hl.forEach(n);for(var a=0;a<us.length;a++){var r=us[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)pv(a),a.blockedOn===null&&us.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[Un]||null;if(typeof f=="function")v||gv(a);else if(v){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Un]||null)R=v.formAction;else if(hd(u)!==null)continue}else R=v.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),gv(a)}}}function _v(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function pd(e){this._internalRoot=e}ic.prototype.render=pd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();lv(a,r,e,n,null,null)},ic.prototype.unmount=pd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;lv(e.current,2,null,e,null,null),Gu(),n[C]=null}};function ic(e){this._internalRoot=e}ic.prototype.unstable_scheduleHydration=function(e){if(e){var n=bo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<us.length&&n!==0&&n<us[a].priority;a++);us.splice(a,0,e),a===0&&pv(e)}};var vv=t.version;if(vv!=="19.3.1")throw Error(s(527,vv,"19.3.1"));zt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var uE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{Qt=ac.inject(uE),te=ac}catch{}}return ml.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=og,f=lg,v=ug;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=rv(e,1,!1,null,null,a,r,null,u,f,v,_v),e[C]=n.current,kh(e),new pd(n)},ml.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=og,v=lg,R=ug,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=rv(e,1,!0,n,a??null,r,u,B,f,v,R,_v),n.context=ov(null),a=n.current,r=mi(),r=To(r),u=Ya(r),u.callback=null,Za(a,u,r),a=r,n.current.lanes=a,Fa(n,a),aa(n),e[C]=n.current,kh(e),new ic(n)},ml.version="19.3.1",ml}var Cv;function SE(){if(Cv)return _d.exports;Cv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),_d.exports=vE(),_d.exports}var xE=SE();const sc=[{id:"jelly",shape:"cube",name:"Jelly cube",note:"Clear with glitter",color:"#87cdda",crispyShellColor:"#6ec3d8",crispyDoughColor:"#fdf3dc",face:!1,defaultEffect:"crispy"},{id:"drop",shape:"drop",name:"Jelly Drop",note:"A sparkling teardrop with a soft rounded tip",color:"#92cde3",crispyShellColor:"#ee859a",crispyDoughColor:"#fff4e0",face:!1,defaultEffect:"crispy"},{id:"cheese",shape:"cheese",name:"Cheese",note:"A cheese wedge with little holes",color:"#f3be4d",crispyShellColor:"#e69c2c",crispyDoughColor:"#fff1be",face:!1,defaultEffect:"crispy"},{id:"mochi",shape:"mochi",name:"Mochi",note:"The original little cloud",color:"#a996ee",crispyShellColor:"#947ae8",crispyDoughColor:"#f8f0fe",face:!0,defaultEffect:"crispy"}],ME=[{id:"crispy",label:"Crispy 脆皮"},{id:"glitter",label:"✦ Glitter"},{id:"clear",label:"Clear ✦"}],yE={version:1,archetype:"mochi",proportions:{width:1.18,height:.88,depth:1.08},color:"#87cdda",finish:"matte",softness:.84,compressibility:.78,recoverySeconds:4.5,damping:.88};function wl(o){const t=o.proportions,i=Math.cbrt(t.width*t.height*t.depth);return{radii:[1.22*t.width/i,.92*t.height/i,1.08*t.depth/i],edgeCompliance:2e-6+o.softness**2*12e-5,volumeCompliance:2e-7+o.compressibility**2*4e-5,tetherCompliance:3e-6+o.softness**2*45e-5,contactCompliance:25e-6+(1-o.softness)**2*.0012,dampingRate:3+o.damping*32,memoryFraction:Math.min(.98,.35+o.recoverySeconds*.14),recoveryTau:o.recoverySeconds/Math.log(10),creepTau:.6,roughness:o.finish==="matte"?.83:.48}}class EE{constructor(){this.enabled=!1,this.mode="crunchy",this.recordings=new Map,this.context=void 0,this.recording=void 0,this.master=void 0,this.sources=new Set,this.generation=0,this.nextPulse=0,this.wasPressed=!1}async enable(){const t=++this.generation,i=this.mode;try{if(!this.context){const s=window.AudioContext??window.webkitAudioContext;if(!s)return!1;this.context=new s,this.master=this.context.createGain(),this.master.gain.value=.65,this.master.connect(this.context.destination)}if(this.context.resume().catch(()=>{}),this.recording=this.recordings.get(i),!this.recording){const l=await fetch(`/crispy-squishy/audio/${i==="gel"?"gel.mp3":"crinkle.mp3"}`,{signal:AbortSignal.timeout(15e3)});if(!l.ok)throw new Error("Recording unavailable");const c=await this.context.decodeAudioData(await l.arrayBuffer());if(c.duration<2)throw new Error("Recording too short");if(this.recordings.set(i,c),t!==this.generation)return!1;this.recording=c}return t!==this.generation?!1:(this.enabled=!0,!0)}catch{return t!==this.generation||(this.enabled=!1,this.quiet(),await this.context?.suspend().catch(()=>{})),!1}}async setMode(t){this.mode!==t&&(this.mode=t,this.quiet(),this.enabled&&await this.enable())}triggerCrack(){const t=this.context,i=this.recordings.get("crunchy")??this.recording;if(!this.enabled||!t||!i||t.state!=="running"||document.hidden)return;const s=t.currentTime,l=t.createBufferSource(),c=t.createGain(),h=.24,d=1.05+Math.random()*.18;l.buffer=i,l.playbackRate.value=d,c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(.62,s+.015),c.gain.exponentialRampToValueAtTime(.01,s+h),l.connect(c),c.connect(this.master),this.sources.add(l),l.onended=()=>{this.sources.delete(l),l.disconnect(),c.disconnect()};const m=Math.max(0,i.duration-h*d);l.start(s,Math.random()*m,h*d)}async disable(t=!0){this.generation+=1,this.enabled=!1,this.quiet(),t&&await this.context?.suspend().catch(()=>{})}quiet(){for(const t of this.sources)try{t.stop()}catch{}this.sources.clear(),this.wasPressed=!1,this.nextPulse=0}resume(){this.context&&this.context.resume().catch(()=>{})}update(t,i){const s=this.context;if(!this.enabled||!s||!this.recording||s.state!=="running"||document.hidden)return;const l=s.currentTime,c=i>0,h=this.wasPressed&&!c;if(this.wasPressed=c,!c&&!h||c&&l<this.nextPulse||this.sources.size>=2)return;const d=Math.min(1,Math.max(0,i)),m=s.createBufferSource(),p=s.createGain(),S=h?.28:this.mode==="gel"?1.1+.25*d:.65+.18*d,g=this.mode==="gel"?1:.92;m.buffer=this.recording,m.playbackRate.value=g;const _=h?.12:.2+.5*d;p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(_,l+.035),p.gain.setValueAtTime(_,l+S-.12),p.gain.linearRampToValueAtTime(0,l+S),m.connect(p),p.connect(this.master),this.sources.add(m),m.onended=()=>{this.sources.delete(m),m.disconnect(),p.disconnect()};const y=Math.max(0,this.recording.duration-S*g);m.start(l,Math.random()*y,S*g),this.nextPulse=l+S-.08}}const Wp="187",TE=0,wv=1,bE=2,Al=1,AE=2,Tl=3,xs=0,Jn=1,Wi=2,lo=0,Rl=1,Dv=2,Nv=3,Lv=4,RE=5,ro=100,CE=101,wE=102,DE=103,NE=104,LE=200,UE=201,OE=202,PE=203,HS=204,GS=205,IE=206,FE=207,BE=208,zE=209,HE=210,GE=211,VE=212,XE=213,kE=214,jd=0,$d=1,tp=2,Dl=3,ep=4,np=5,ip=6,ap=7,qp=0,WE=1,qE=2,Ua=0,VS=1,XS=2,kS=3,Yp=4,WS=5,qS=6,YS=7,ZS=300,fo=301,Nl=302,Md=303,yd=304,sp=1e3,La=1001,rp=1002,Hn=1003,YE=1004,rc=1005,oi=1006,Ed=1007,vs=1008,Si=1009,KS=1010,QS=1011,Ll=1012,Zp=1013,ca=1014,qi=1015,fa=1016,Kp=1017,Qp=1018,ho=1020,JS=35902,jS=35899,$S=1021,tx=1022,la=1023,Ms=1026,Ss=1027,Jp=1028,jp=1029,Js=1030,$p=1031,tm=1033,Nc=33776,Lc=33777,Uc=33778,Oc=33779,op=35840,lp=35841,up=35842,cp=35843,fp=36196,hp=37492,dp=37496,pp=37488,mp=37489,Ic=37490,gp=37491,_p=37808,vp=37809,Sp=37810,xp=37811,Mp=37812,yp=37813,Ep=37814,Tp=37815,bp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Np=36492,Lp=36494,Up=36495,Op=36283,Pp=36284,Fc=36285,Ip=36286,ZE=3200,Bc=0,KE=1,_s="",ri="srgb",zc="srgb-linear",Hc="linear",Xe="srgb",Td=7680,QE=519,JE=512,jE=513,$E=514,ex=515,t1=516,e1=517,nx=518,ix=519,n1=35044,Uv="300 es",Yi=2e3,Ul=2001;function i1(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Gc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function a1(){const o=Gc("canvas");return o.style.display="block",o}const Ov={};function Pv(...o){const t="THREE."+o.shift();console.log(t,...o)}function ax(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=ax(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Le(...o){o=ax(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function uo(...o){const t=o.join(" ");t in Ov||(Ov[t]=!0,oe(...o))}function s1(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const r1={[jd]:jd,[tp]:ip,[ep]:ep,[Dl]:np,[$d]:$d,[ip]:tp,[ap]:ap,[np]:Dl};class $s{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=Math.PI/180,Fp=180/Math.PI;function Fl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function Ae(o,t,i){return Math.max(t,Math.min(i,o))}function o1(o,t){return(o%t+t)%t}function Ad(o,t,i){return(1-i)*o+i*t}function l1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u1(o,t){if(t.constructor===Float32Array)return o;const i=em(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function c1(o,t){if(t.constructor===Float32Array)return o;const i=em(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const dm=class dm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let xe=dm;class _o{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],S=s[l+2],g=s[l+3],_=c[h+0],y=c[h+1],b=c[h+2],N=c[h+3];if(g!==N||m!==_||p!==y||S!==b){let M=m*_+p*y+S*b+g*N;M<0&&(_=-_,y=-y,b=-b,N=-N,M=-M);let x=1-d;if(M<.9995){const T=Math.acos(M),P=Math.sin(T);x=Math.sin(x*T)/P,d=Math.sin(d*T)/P,m=m*x+_*d,p=p*x+y*d,S=S*x+b*d,g=g*x+N*d}else{m=m*x+_*d,p=p*x+y*d,S=S*x+b*d,g=g*x+N*d;const T=1/Math.sqrt(m*m+p*p+S*S+g*g);m*=T,p*=T,S*=T,g*=T}}t[i]=m,t[i+1]=p,t[i+2]=S,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],S=s[l+3],g=c[h],_=c[h+1],y=c[h+2],b=c[h+3];return t[i]=d*b+S*g+m*y-p*_,t[i+1]=m*b+S*_+p*g-d*y,t[i+2]=p*b+S*y+d*_-m*g,t[i+3]=S*b-d*g-m*_-p*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(s/2),S=d(l/2),g=d(c/2),_=m(s/2),y=m(l/2),b=m(c/2);switch(h){case"XYZ":this._x=_*S*g+p*y*b,this._y=p*y*g-_*S*b,this._z=p*S*b+_*y*g,this._w=p*S*g-_*y*b;break;case"YXZ":this._x=_*S*g+p*y*b,this._y=p*y*g-_*S*b,this._z=p*S*b-_*y*g,this._w=p*S*g+_*y*b;break;case"ZXY":this._x=_*S*g-p*y*b,this._y=p*y*g+_*S*b,this._z=p*S*b+_*y*g,this._w=p*S*g-_*y*b;break;case"ZYX":this._x=_*S*g-p*y*b,this._y=p*y*g+_*S*b,this._z=p*S*b-_*y*g,this._w=p*S*g+_*y*b;break;case"YZX":this._x=_*S*g+p*y*b,this._y=p*y*g+_*S*b,this._z=p*S*b-_*y*g,this._w=p*S*g-_*y*b;break;case"XZY":this._x=_*S*g-p*y*b,this._y=p*y*g-_*S*b,this._z=p*S*b+_*y*g,this._w=p*S*g+_*y*b;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],S=i[6],g=i[10],_=s+d+g;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(S-m)*y,this._y=(c-p)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(S-m)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+p)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(c-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(m+S)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(c+p)/y,this._y=(m+S)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,m=i._y,p=i._z,S=i._w;return this._x=s*S+h*d+l*p-c*m,this._y=l*S+h*m+c*d-s*p,this._z=c*S+h*p+s*m-l*d,this._w=h*S-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),S=Math.sin(p);m=Math.sin(m*p)/S,i=Math.sin(i*p)/S,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pm=class pm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Iv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Iv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*s),S=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+m*p+h*g-d*S,this.y=s+m*S+d*p-c*g,this.z=l+m*g+c*S-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Rd.copy(this).projectOnVector(t),this.sub(Rd)}reflect(t){return this.sub(Rd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pm.prototype.isVector3=!0;let lt=pm;const Rd=new lt,Iv=new _o,mm=class mm{constructor(t,i,s,l,c,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p)}set(t,i,s,l,c,h,d,m,p){const S=this.elements;return S[0]=t,S[1]=l,S[2]=d,S[3]=i,S[4]=c,S[5]=m,S[6]=s,S[7]=h,S[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],S=s[4],g=s[7],_=s[2],y=s[5],b=s[8],N=l[0],M=l[3],x=l[6],T=l[1],P=l[4],w=l[7],O=l[2],U=l[5],E=l[8];return c[0]=h*N+d*T+m*O,c[3]=h*M+d*P+m*U,c[6]=h*x+d*w+m*E,c[1]=p*N+S*T+g*O,c[4]=p*M+S*P+g*U,c[7]=p*x+S*w+g*E,c[2]=_*N+y*T+b*O,c[5]=_*M+y*P+b*U,c[8]=_*x+y*w+b*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],S=t[8];return i*h*S-i*d*p-s*c*S+s*d*m+l*c*p-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],S=t[8],g=S*h-d*p,_=d*m-S*c,y=p*c-h*m,b=i*g+s*_+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/b;return t[0]=g*N,t[1]=(l*p-S*s)*N,t[2]=(d*s-l*h)*N,t[3]=_*N,t[4]=(S*i-l*m)*N,t[5]=(l*c-d*i)*N,t[6]=y*N,t[7]=(s*m-p*i)*N,t[8]=(h*i-s*c)*N,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(t,i)),this}rotate(t){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-t)),this}translate(t,i){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mm.prototype.isMatrix3=!0;let ue=mm;const Cd=new ue,Fv=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bv=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){const o={enabled:!0,workingColorSpace:zc,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Xe&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=co(l.r),l.g=co(l.g),l.b=co(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?Hc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[zc]:{primaries:t,whitePoint:s,transfer:Hc,toXYZ:Fv,fromXYZ:Bv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:s,transfer:Xe,toXYZ:Fv,fromXYZ:Bv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),o}const Ce=f1();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Wr;class h1{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Wr===void 0&&(Wr=Gc("canvas")),Wr.width=t.width,Wr.height=t.height;const l=Wr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Wr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Gc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let d1=0;class nm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Fl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(wd(l[h].image)):c.push(wd(l[h]))}else c=wd(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function wd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?h1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let p1=0;const Dd=new lt;class Wn extends $s{constructor(t=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=La,l=La,c=oi,h=vs,d=la,m=Si,p=Wn.DEFAULT_ANISOTROPY,S=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Fl(),this.name="",this.source=new nm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dd).x}get height(){return this.source.getSize(Dd).y}get depth(){return this.source.getSize(Dd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ZS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sp:t.x=t.x-Math.floor(t.x);break;case La:t.x=t.x<0?0:1;break;case rp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sp:t.y=t.y-Math.floor(t.y);break;case La:t.y=t.y<0?0:1;break;case rp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ZS;Wn.DEFAULT_ANISOTROPY=1;const gm=class gm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,p=m[0],S=m[4],g=m[8],_=m[1],y=m[5],b=m[9],N=m[2],M=m[6],x=m[10];if(Math.abs(S-_)<.01&&Math.abs(g-N)<.01&&Math.abs(b-M)<.01){if(Math.abs(S+_)<.1&&Math.abs(g+N)<.1&&Math.abs(b+M)<.1&&Math.abs(p+y+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(p+1)/2,w=(y+1)/2,O=(x+1)/2,U=(S+_)/4,E=(g+N)/4,D=(b+M)/4;return P>w&&P>O?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=U/s,c=E/s):w>O?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=U/l,c=D/l):O<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(O),s=E/c,l=D/c),this.set(s,l,c,i),this}let T=Math.sqrt((M-b)*(M-b)+(g-N)*(g-N)+(_-S)*(_-S));return Math.abs(T)<.001&&(T=1),this.x=(M-b)/T,this.y=(g-N)/T,this.z=(_-S)/T,this.w=Math.acos((p+y+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this.w=Ae(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this.w=Ae(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gm.prototype.isVector4=!0;let on=gm;class m1 extends $s{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new Wn({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new nm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends m1{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class sx extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class g1 extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Vc=class Vc{constructor(t,i,s,l,c,h,d,m,p,S,g,_,y,b,N,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p,S,g,_,y,b,N,M)}set(t,i,s,l,c,h,d,m,p,S,g,_,y,b,N,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=m,x[2]=p,x[6]=S,x[10]=g,x[14]=_,x[3]=y,x[7]=b,x[11]=N,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/qr.setFromMatrixColumn(t,0).length(),c=1/qr.setFromMatrixColumn(t,1).length(),h=1/qr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),S=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const _=h*S,y=h*g,b=d*S,N=d*g;i[0]=m*S,i[4]=-m*g,i[8]=p,i[1]=y+b*p,i[5]=_-N*p,i[9]=-d*m,i[2]=N-_*p,i[6]=b+y*p,i[10]=h*m}else if(t.order==="YXZ"){const _=m*S,y=m*g,b=p*S,N=p*g;i[0]=_+N*d,i[4]=b*d-y,i[8]=h*p,i[1]=h*g,i[5]=h*S,i[9]=-d,i[2]=y*d-b,i[6]=N+_*d,i[10]=h*m}else if(t.order==="ZXY"){const _=m*S,y=m*g,b=p*S,N=p*g;i[0]=_-N*d,i[4]=-h*g,i[8]=b+y*d,i[1]=y+b*d,i[5]=h*S,i[9]=N-_*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const _=h*S,y=h*g,b=d*S,N=d*g;i[0]=m*S,i[4]=b*p-y,i[8]=_*p+N,i[1]=m*g,i[5]=N*p+_,i[9]=y*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const _=h*m,y=h*p,b=d*m,N=d*p;i[0]=m*S,i[4]=N-_*g,i[8]=b*g+y,i[1]=g,i[5]=h*S,i[9]=-d*S,i[2]=-p*S,i[6]=y*g+b,i[10]=_-N*g}else if(t.order==="XZY"){const _=h*m,y=h*p,b=d*m,N=d*p;i[0]=m*S,i[4]=-g,i[8]=p*S,i[1]=_*g+N,i[5]=h*S,i[9]=y*g-b,i[2]=b*g-y,i[6]=d*S,i[10]=N*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_1,t,v1)}lookAt(t,i,s){const l=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),fs.crossVectors(s,_i),fs.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),fs.crossVectors(s,_i)),fs.normalize(),oc.crossVectors(_i,fs),l[0]=fs.x,l[4]=oc.x,l[8]=_i.x,l[1]=fs.y,l[5]=oc.y,l[9]=_i.y,l[2]=fs.z,l[6]=oc.z,l[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],S=s[1],g=s[5],_=s[9],y=s[13],b=s[2],N=s[6],M=s[10],x=s[14],T=s[3],P=s[7],w=s[11],O=s[15],U=l[0],E=l[4],D=l[8],W=l[12],z=l[1],I=l[5],J=l[9],ot=l[13],H=l[2],et=l[6],q=l[10],V=l[14],ft=l[3],Z=l[7],K=l[11],ct=l[15];return c[0]=h*U+d*z+m*H+p*ft,c[4]=h*E+d*I+m*et+p*Z,c[8]=h*D+d*J+m*q+p*K,c[12]=h*W+d*ot+m*V+p*ct,c[1]=S*U+g*z+_*H+y*ft,c[5]=S*E+g*I+_*et+y*Z,c[9]=S*D+g*J+_*q+y*K,c[13]=S*W+g*ot+_*V+y*ct,c[2]=b*U+N*z+M*H+x*ft,c[6]=b*E+N*I+M*et+x*Z,c[10]=b*D+N*J+M*q+x*K,c[14]=b*W+N*ot+M*V+x*ct,c[3]=T*U+P*z+w*H+O*ft,c[7]=T*E+P*I+w*et+O*Z,c[11]=T*D+P*J+w*q+O*K,c[15]=T*W+P*ot+w*V+O*ct,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],m=t[9],p=t[13],S=t[2],g=t[6],_=t[10],y=t[14],b=t[3],N=t[7],M=t[11],x=t[15],T=m*y-p*_,P=d*y-p*g,w=d*_-m*g,O=h*y-p*S,U=h*_-m*S,E=h*g-d*S;return i*(N*T-M*P+x*w)-s*(b*T-M*O+x*U)+l*(b*P-N*O+x*E)-c*(b*w-N*U+M*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],h=t[5],d=t[9],m=t[2],p=t[6],S=t[10];return i*(h*S-d*p)-s*(c*S-d*m)+l*(c*p-h*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],S=t[8],g=t[9],_=t[10],y=t[11],b=t[12],N=t[13],M=t[14],x=t[15],T=i*d-s*h,P=i*m-l*h,w=i*p-c*h,O=s*m-l*d,U=s*p-c*d,E=l*p-c*m,D=S*N-g*b,W=S*M-_*b,z=S*x-y*b,I=g*M-_*N,J=g*x-y*N,ot=_*x-y*M,H=T*ot-P*J+w*I+O*z-U*W+E*D;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/H;return t[0]=(d*ot-m*J+p*I)*et,t[1]=(l*J-s*ot-c*I)*et,t[2]=(N*E-M*U+x*O)*et,t[3]=(_*U-g*E-y*O)*et,t[4]=(m*z-h*ot-p*W)*et,t[5]=(i*ot-l*z+c*W)*et,t[6]=(M*w-b*E-x*P)*et,t[7]=(S*E-_*w+y*P)*et,t[8]=(h*J-d*z+p*D)*et,t[9]=(s*z-i*J-c*D)*et,t[10]=(b*U-N*w+x*T)*et,t[11]=(g*w-S*U-y*T)*et,t[12]=(d*W-h*I-m*D)*et,t[13]=(i*I-s*W+l*D)*et,t[14]=(N*P-b*O-M*T)*et,t[15]=(S*O-g*P+_*T)*et,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,m=t.z,p=c*h,S=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,S*d+s,S*m-l*h,0,p*m-l*d,S*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,S=h+h,g=d+d,_=c*p,y=c*S,b=c*g,N=h*S,M=h*g,x=d*g,T=m*p,P=m*S,w=m*g,O=s.x,U=s.y,E=s.z;return l[0]=(1-(N+x))*O,l[1]=(y+w)*O,l[2]=(b-P)*O,l[3]=0,l[4]=(y-w)*U,l[5]=(1-(_+x))*U,l[6]=(M+T)*U,l[7]=0,l[8]=(b+P)*E,l[9]=(M-T)*E,l[10]=(1-(_+N))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=qr.set(l[0],l[1],l[2]).length();const d=qr.set(l[4],l[5],l[6]).length(),m=qr.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Vi.copy(this);const p=1/h,S=1/d,g=1/m;return Vi.elements[0]*=p,Vi.elements[1]*=p,Vi.elements[2]*=p,Vi.elements[4]*=S,Vi.elements[5]*=S,Vi.elements[6]*=S,Vi.elements[8]*=g,Vi.elements[9]*=g,Vi.elements[10]*=g,i.setFromRotationMatrix(Vi),s.x=h,s.y=d,s.z=m,this}makePerspective(t,i,s,l,c,h,d=Yi,m=!1){const p=this.elements,S=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),y=(s+l)/(s-l);let b,N;if(m)b=c/(h-c),N=h*c/(h-c);else if(d===Yi)b=-(h+c)/(h-c),N=-2*h*c/(h-c);else if(d===Ul)b=-h/(h-c),N=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=S,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=Yi,m=!1){const p=this.elements,S=2/(i-t),g=2/(s-l),_=-(i+t)/(i-t),y=-(s+l)/(s-l);let b,N;if(m)b=1/(h-c),N=h/(h-c);else if(d===Yi)b=-2/(h-c),N=-(h+c)/(h-c);else if(d===Ul)b=-1/(h-c),N=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=S,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=b,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Vc.prototype.isMatrix4=!0;let Ye=Vc;const qr=new lt,Vi=new Ye,_1=new lt(0,0,0),v1=new lt(1,1,1),fs=new lt,oc=new lt,_i=new lt,zv=new Ye,Hv=new _o;class Pa{constructor(t=0,i=0,s=0,l=Pa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],S=l[9],g=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-S,y),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return zv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Hv.setFromEuler(this),this.setFromQuaternion(Hv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pa.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let S1=0;const Gv=new lt,Yr=new _o,Ra=new Ye,lc=new lt,gl=new lt,x1=new lt,M1=new _o,Vv=new lt(1,0,0),Xv=new lt(0,1,0),kv=new lt(0,0,1),Wv={type:"added"},y1={type:"removed"},Zr={type:"childadded",child:null},Nd={type:"childremoved",child:null};class yn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new lt,i=new Pa,s=new _o,l=new lt(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ue}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(Vv,t)}rotateY(t){return this.rotateOnAxis(Xv,t)}rotateZ(t){return this.rotateOnAxis(kv,t)}translateOnAxis(t,i){return Gv.copy(t).applyQuaternion(this.quaternion),this.position.add(Gv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Vv,t)}translateY(t){return this.translateOnAxis(Xv,t)}translateZ(t){return this.translateOnAxis(kv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?lc.copy(t):lc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(gl,lc,this.up):Ra.lookAt(lc,gl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),Yr.setFromRotationMatrix(Ra),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wv),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(y1),Nd.child=t,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wv),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,t,x1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,M1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,S=m.length;p<S;p++){const g=m[p];c(t.shapes,g)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),S=h(t.images),g=h(t.shapes),_=h(t.skeletons),y=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),S.length>0&&(s.images=S),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const p in d){const S=d[p];delete S.metadata,m.push(S)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new lt(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oo extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E1={type:"move"};class Ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const N of t.hand.values()){const M=i.getJointPose(N,s),x=this._getHandJoint(p,N);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const S=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],_=S.position.distanceTo(g.position),y=.02,b=.005;p.inputState.pinching&&_>y+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&_<=y-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new oo;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},uc={h:0,s:0,l:0};function Ud(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ce.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ce.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ce.workingColorSpace){if(t=o1(t,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Ud(h,c,t+1/3),this.g=Ud(h,c,t),this.b=Ud(h,c,t-1/3)}return Ce.colorSpaceToWorking(this,l),this}setStyle(t,i=ri){function s(c){c!==void 0&&parseFloat(c)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:oe("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ri){const s=rx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return Ce.workingToColorSpace(kn.copy(this),t),Math.round(Ae(kn.r*255,0,255))*65536+Math.round(Ae(kn.g*255,0,255))*256+Math.round(Ae(kn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ce.workingColorSpace){Ce.workingToColorSpace(kn.copy(this),i);const s=kn.r,l=kn.g,c=kn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const S=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=S<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return t.h=m,t.s=p,t.l=S,t}getRGB(t,i=Ce.workingColorSpace){return Ce.workingToColorSpace(kn.copy(this),i),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=ri){Ce.workingToColorSpace(kn.copy(this),t);const i=kn.r,s=kn.g,l=kn.b;return t!==ri?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+i,hs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(hs),t.getHSL(uc);const s=Ad(hs.h,uc.h,i),l=Ad(hs.s,uc.s,i),c=Ad(hs.l,uc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new le;le.NAMES=rx;class ox extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pa,this.environmentIntensity=1,this.environmentRotation=new Pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xi=new lt,Ca=new lt,Od=new lt,wa=new lt,Kr=new lt,Qr=new lt,qv=new lt,Pd=new lt,Id=new lt,Fd=new lt,Bd=new on,zd=new on,Hd=new on;class Ui{constructor(t=new lt,i=new lt,s=new lt){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Xi.subVectors(t,i),l.cross(Xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Xi.subVectors(l,i),Ca.subVectors(s,i),Od.subVectors(t,i);const h=Xi.dot(Xi),d=Xi.dot(Ca),m=Xi.dot(Od),p=Ca.dot(Ca),S=Ca.dot(Od),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const _=1/g,y=(p*m-d*S)*_,b=(h*S-d*m)*_;return c.set(1-y-b,b,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,s,l,c,h,d,m){return this.getBarycoord(t,i,s,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,wa.x),m.addScaledVector(h,wa.y),m.addScaledVector(d,wa.z),m)}static getInterpolatedAttribute(t,i,s,l,c,h){return Bd.setScalar(0),zd.setScalar(0),Hd.setScalar(0),Bd.fromBufferAttribute(t,i),zd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Bd,c.x),h.addScaledVector(zd,c.y),h.addScaledVector(Hd,c.z),h}static isFrontFacing(t,i,s,l){return Xi.subVectors(s,i),Ca.subVectors(t,i),Xi.cross(Ca).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Xi.cross(Ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ui.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Ui.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;Kr.subVectors(l,s),Qr.subVectors(c,s),Pd.subVectors(t,s);const m=Kr.dot(Pd),p=Qr.dot(Pd);if(m<=0&&p<=0)return i.copy(s);Id.subVectors(t,l);const S=Kr.dot(Id),g=Qr.dot(Id);if(S>=0&&g<=S)return i.copy(l);const _=m*g-S*p;if(_<=0&&m>=0&&S<=0&&m-S>0)return h=m/(m-S),i.copy(s).addScaledVector(Kr,h);Fd.subVectors(t,c);const y=Kr.dot(Fd),b=Qr.dot(Fd);if(b>=0&&y<=b)return i.copy(c);const N=y*p-m*b;if(N<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(Qr,d);const M=S*b-y*g;if(M<=0&&g-S>=0&&y-b>=0)return qv.subVectors(c,l),d=(g-S)/(g-S+(y-b)),i.copy(l).addScaledVector(qv,d);const x=1/(M+N+_);return h=N*x,d=_*x,i.copy(s).addScaledVector(Kr,h).addScaledVector(Qr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class tr{constructor(t=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ki.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ki.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ki.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,ki):ki.fromBufferAttribute(c,h),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),cc.copy(s.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_l),fc.subVectors(this.max,_l),Jr.subVectors(t.a,_l),jr.subVectors(t.b,_l),$r.subVectors(t.c,_l),ds.subVectors(jr,Jr),ps.subVectors($r,jr),qs.subVectors(Jr,$r);let i=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-qs.z,qs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return!Gd(i,Jr,jr,$r,fc)||(i=[1,0,0,0,1,0,0,0,1],!Gd(i,Jr,jr,$r,fc))?!1:(hc.crossVectors(ds,ps),i=[hc.x,hc.y,hc.z],Gd(i,Jr,jr,$r,fc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],ki=new lt,cc=new tr,Jr=new lt,jr=new lt,$r=new lt,ds=new lt,ps=new lt,qs=new lt,_l=new lt,fc=new lt,hc=new lt,Ys=new lt;function Gd(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ys.fromArray(o,c);const d=l.x*Math.abs(Ys.x)+l.y*Math.abs(Ys.y)+l.z*Math.abs(Ys.z),m=t.dot(Ys),p=i.dot(Ys),S=s.dot(Ys);if(Math.max(-Math.max(m,p,S),Math.min(m,p,S))>d)return!1}return!0}const vn=new lt,dc=new xe;let T1=0;class Dn extends $s{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=n1,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?em(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)dc.fromBufferAttribute(this,i),dc.applyMatrix3(t),this.setXY(i,dc.x,dc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):u1(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):c1(t,this.array)}}class lx extends Dn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class ux extends Dn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class jn extends Dn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const b1=new tr,vl=new lt,Vd=new lt;class vo{constructor(t=new lt,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):b1.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(Vd)),this.expandByPoint(vl.copy(t.center).sub(Vd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let A1=0;const Ni=new Ye,Xd=new yn,to=new lt,vi=new tr,Sl=new tr,wn=new lt;class $n extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i1(t)?ux:lx)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ue().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,s){return Ni.makeTranslation(t,i,s),this.applyMatrix4(Ni),this}scale(t,i,s){return Ni.makeScale(t,i,s),this.applyMatrix4(Ni),this}lookAt(t){return Xd.lookAt(t),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new jn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];vi.setFromBufferAttribute(c),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Sl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(vi.min,Sl.min),vi.expandByPoint(wn),wn.addVectors(vi.max,Sl.max),vi.expandByPoint(wn)):(vi.expandByPoint(Sl.min),vi.expandByPoint(Sl.max))}vi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)wn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(wn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,S=d.count;p<S;p++)wn.fromBufferAttribute(d,p),m&&(to.fromBufferAttribute(t,p),wn.add(to)),l=Math.max(l,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Dn(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],m=[],p=new Uint8Array(s.count);for(let W=0;W<s.count;W++)d[W]=new lt,m[W]=new lt;const S=new lt,g=new lt,_=new lt,y=new xe,b=new xe,N=new xe,M=new lt,x=new lt;function T(W,z,I){p[W]=p[z]=p[I]=1,S.fromBufferAttribute(s,W),g.fromBufferAttribute(s,z),_.fromBufferAttribute(s,I),y.fromBufferAttribute(c,W),b.fromBufferAttribute(c,z),N.fromBufferAttribute(c,I),g.sub(S),_.sub(S),b.sub(y),N.sub(y);const J=1/(b.x*N.y-N.x*b.y);isFinite(J)&&(M.copy(g).multiplyScalar(N.y).addScaledVector(_,-b.y).multiplyScalar(J),x.copy(_).multiplyScalar(b.x).addScaledVector(g,-N.x).multiplyScalar(J),d[W].add(M),d[z].add(M),d[I].add(M),m[W].add(x),m[z].add(x),m[I].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let W=0,z=P.length;W<z;++W){const I=P[W],J=I.start,ot=I.count;for(let H=J,et=J+ot;H<et;H+=3)T(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const w=new lt,O=new lt,U=new lt,E=new lt;function D(W){U.fromBufferAttribute(l,W),E.copy(U);const z=d[W];w.copy(z),w.sub(U.multiplyScalar(U.dot(z))).normalize(),O.crossVectors(E,z);const J=O.dot(m[W])<0?-1:1;h.setXYZW(W,w.x,w.y,w.z,J)}for(let W=0,z=s.count;W<z;++W)p[W]&&D(W);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Dn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new lt,c=new lt,h=new lt,d=new lt,m=new lt,p=new lt,S=new lt,g=new lt;if(t)for(let _=0,y=t.count;_<y;_+=3){const b=t.getX(_+0),N=t.getX(_+1),M=t.getX(_+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,M),S.subVectors(h,c),g.subVectors(l,c),S.cross(g),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,N),p.fromBufferAttribute(s,M),d.add(S),m.add(S),p.add(S),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(N,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),S.subVectors(h,c),g.subVectors(l,c),S.cross(g),s.setXYZ(_+0,S.x,S.y,S.z),s.setXYZ(_+1,S.x,S.y,S.z),s.setXYZ(_+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)wn.fromBufferAttribute(t,i),wn.normalize(),t.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function t(d,m){const p=d.array,S=d.itemSize,g=d.normalized,_=new p.constructor(m.length*S);let y=0,b=0;for(let N=0,M=m.length;N<M;N++){d.isInterleavedBufferAttribute?y=m[N]*d.data.stride+d.offset:y=m[N]*S;for(let x=0;x<S;x++)_[b++]=p[y++]}return new Dn(_,S,g)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $n,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let S=0,g=p.length;S<g;S++){const _=p[S],y=t(_,s);m.push(y)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],S=[];for(let g=0,_=p.length;g<_;g++){const y=p[g];S.push(y.toJSON(t.data))}S.length>0&&(l[m]=S,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const S=l[p];this.setAttribute(p,S.clone(i))}const c=t.morphAttributes;for(const p in c){const S=[],g=c[p];for(let _=0,y=g.length;_<y;_++)S.push(g[_].clone(i));this.morphAttributes[p]=S}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,S=h.length;p<S;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kd=new lt,R1=new lt,C1=new ue;class gs{constructor(t=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=kd.subVectors(s,i).cross(R1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(kd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||C1.getNormalMatrix(t),l=this.coplanarPoint(kd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let w1=0;class Es extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Fl(),this.name="",this.type="Material",this.blending=Rl,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=HS,this.blendDst=GS,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=QE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Td,this.stencilZFail=Td,this.stencilZPass=Td,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new gs().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xe().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Na=new lt,Wd=new lt,pc=new lt,mc=new lt;class am{constructor(t=new lt,i=new lt(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Wd.copy(t).add(i).multiplyScalar(.5),pc.copy(i).sub(t).normalize(),mc.copy(this.origin).sub(Wd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(pc),d=mc.dot(this.direction),m=-mc.dot(pc),p=mc.lengthSq(),S=Math.abs(1-h*h);let g,_,y,b;if(S>0)if(g=h*m-d,_=h*d-m,b=c*S,g>=0)if(_>=-b)if(_<=b){const N=1/S;g*=N,_*=N,y=g*(g+h*_+2*d)+_*(h*g+_+2*m)+p}else _=c,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;else _=-c,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;else _<=-b?(g=Math.max(0,-(-h*c+d)),_=g>0?-c:Math.min(Math.max(-c,-m),c),y=-g*g+_*(_+2*m)+p):_<=b?(g=0,_=Math.min(Math.max(-c,-m),c),y=_*(_+2*m)+p):(g=Math.max(0,-(h*c+d)),_=g>0?c:Math.min(Math.max(-c,-m),c),y=-g*g+_*(_+2*m)+p);else _=h>0?-c:c,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Wd).addScaledVector(pc,_),y}intersectSphere(t,i){if(t.radius<0)return null;Na.subVectors(t.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,m;const p=1/this.direction.x,S=1/this.direction.y,g=1/this.direction.z,_=this.origin;return p>=0?(s=(t.min.x-_.x)*p,l=(t.max.x-_.x)*p):(s=(t.max.x-_.x)*p,l=(t.min.x-_.x)*p),S>=0?(c=(t.min.y-_.y)*S,h=(t.max.y-_.y)*S):(c=(t.max.y-_.y)*S,h=(t.min.y-_.y)*S),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-_.z)*g,m=(t.max.z-_.z)*g):(d=(t.max.z-_.z)*g,m=(t.min.z-_.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Na)!==null}intersectTriangle(t,i,s,l,c){const h=this.origin,d=this.direction,m=d.x,p=d.y,S=d.z,g=t.x-h.x,_=t.y-h.y,y=t.z-h.z,b=i.x-h.x,N=i.y-h.y,M=i.z-h.z,x=s.x-h.x,T=s.y-h.y,P=s.z-h.z,w=Math.abs(m),O=Math.abs(p),U=Math.abs(S);let E,D,W,z,I,J,ot,H,et,q,V,ft;if(w>=O&&w>=U?(W=m,J=g,et=b,ft=x,m>=0?(E=p,D=S,z=_,I=y,ot=N,H=M,q=T,V=P):(E=S,D=p,z=y,I=_,ot=M,H=N,q=P,V=T)):O>=U?(W=p,J=_,et=N,ft=T,p>=0?(E=S,D=m,z=y,I=g,ot=M,H=b,q=P,V=x):(E=m,D=S,z=g,I=y,ot=b,H=M,q=x,V=P)):(W=S,J=y,et=M,ft=P,S>=0?(E=m,D=p,z=g,I=_,ot=b,H=N,q=x,V=T):(E=p,D=m,z=_,I=g,ot=N,H=b,q=T,V=x)),W===0)return null;const Z=E/W,K=D/W,ct=1/W,At=z-Z*J,Gt=I-K*J,L=ot-Z*et,tt=H-K*et,gt=q-Z*ft,yt=V-K*ft,Et=gt*tt-yt*L,Ot=At*yt-Gt*gt,jt=L*Gt-tt*At;if(l){if(Et<0||Ot<0||jt<0)return null}else if((Et<0||Ot<0||jt<0)&&(Et>0||Ot>0||jt>0))return null;const Mt=Et+Ot+jt;if(Mt===0)return null;const zt=ct*(Et*J+Ot*et+jt*ft);return(Mt>0?zt<0:zt>0)?null:this.at(zt/Mt,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bp extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Yv=new Ye,Zs=new am,gc=new vo,Zv=new lt,_c=new lt,vc=new lt,Sc=new lt,qd=new lt,xc=new lt,Kv=new lt,Mc=new lt;class rn extends yn{constructor(t=new $n,i=new Bp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){xc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const S=d[m],g=c[m];S!==0&&(qd.fromBufferAttribute(g,t),h?xc.addScaledVector(qd,S):xc.addScaledVector(qd.sub(i),S))}i.add(xc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(c),Zs.copy(t.ray).recast(t.near),!(gc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(gc,Zv)===null||Zs.origin.distanceToSquared(Zv)>(t.far-t.near)**2))&&(Yv.copy(c).invert(),Zs.copy(t.ray).applyMatrix4(Yv),!(s.boundingBox!==null&&Zs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Zs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,S=c.attributes.uv1,g=c.attributes.normal,_=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,N=_.length;b<N;b++){const M=_[b],x=h[M.materialIndex],T=Math.max(M.start,y.start),P=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let w=T,O=P;w<O;w+=3){const U=d.getX(w),E=d.getX(w+1),D=d.getX(w+2);l=yc(this,x,t,s,p,S,g,U,E,D),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),N=Math.min(d.count,y.start+y.count);for(let M=b,x=N;M<x;M+=3){const T=d.getX(M),P=d.getX(M+1),w=d.getX(M+2);l=yc(this,h,t,s,p,S,g,T,P,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,N=_.length;b<N;b++){const M=_[b],x=h[M.materialIndex],T=Math.max(M.start,y.start),P=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let w=T,O=P;w<O;w+=3){const U=w,E=w+1,D=w+2;l=yc(this,x,t,s,p,S,g,U,E,D),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),N=Math.min(m.count,y.start+y.count);for(let M=b,x=N;M<x;M+=3){const T=M,P=M+1,w=M+2;l=yc(this,h,t,s,p,S,g,T,P,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function D1(o,t,i,s,l,c,h,d){let m;if(t.side===Jn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,t.side===xs,d),m===null)return null;Mc.copy(d),Mc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Mc);return p<i.near||p>i.far?null:{distance:p,point:Mc.clone(),object:o}}function yc(o,t,i,s,l,c,h,d,m,p){o.getVertexPosition(d,_c),o.getVertexPosition(m,vc),o.getVertexPosition(p,Sc);const S=D1(o,t,i,s,_c,vc,Sc,Kv);if(S){const g=new lt;Ui.getBarycoord(Kv,_c,vc,Sc,g),l&&(S.uv=Ui.getInterpolatedAttribute(l,d,m,p,g,new xe)),c&&(S.uv1=Ui.getInterpolatedAttribute(c,d,m,p,g,new xe)),h&&(S.normal=Ui.getInterpolatedAttribute(h,d,m,p,g,new lt),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const _={a:d,b:m,c:p,normal:new lt,materialIndex:0};Ui.getNormal(_c,vc,Sc,_.normal),S.face=_,S.barycoord=g}return S}class cx extends Wn{constructor(t=null,i=1,s=1,l,c,h,d,m,p=Hn,S=Hn,g,_){super(null,h,d,m,p,S,l,c,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qv extends Dn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new Ye,Jv=new Ye,Ec=[],jv=new tr,N1=new Ye,xl=new rn,Ml=new vo;class L1 extends rn{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Qv(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,N1)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,eo),jv.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(jv)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,eo),Ml.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Ml)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=t*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),t.ray.intersectsSphere(Ml)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,eo),Jv.multiplyMatrices(s,eo),xl.matrixWorld=Jv,xl.raycast(t,Ec);for(let h=0,d=Ec.length;h<d;h++){const m=Ec[h];m.instanceId=c,m.object=this,i.push(m)}Ec.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Qv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new cx(new Float32Array(l*this.count),l,this.count,Jp,qi));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*t;return c[m]=d,c.set(s,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ks=new vo,U1=new xe(.5,.5),Tc=new lt;class Ol{constructor(t=new gs,i=new gs,s=new gs,l=new gs,c=new gs,h=new gs){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Yi,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],m=c[2],p=c[3],S=c[4],g=c[5],_=c[6],y=c[7],b=c[8],N=c[9],M=c[10],x=c[11],T=c[12],P=c[13],w=c[14],O=c[15];if(l[0].setComponents(p-h,y-S,x-b,O-T).normalize(),l[1].setComponents(p+h,y+S,x+b,O+T).normalize(),l[2].setComponents(p+d,y+g,x+N,O+P).normalize(),l[3].setComponents(p-d,y-g,x-N,O-P).normalize(),s)l[4].setComponents(m,_,M,w).normalize(),l[5].setComponents(p-m,y-_,x-M,O-w).normalize();else if(l[4].setComponents(p-m,y-_,x-M,O-w).normalize(),i===Yi)l[5].setComponents(p+m,y+_,x+M,O+w).normalize();else if(i===Ul)l[5].setComponents(m,_,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);const i=U1.distanceTo(t.center);return Ks.radius=.7071067811865476+i,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Tc.x=l.normal.x>0?t.max.x:t.min.x,Tc.y=l.normal.y>0?t.max.y:t.min.y,Tc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $v=new Ye;class sm{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];$v.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Ol),s[l].setFromProjectionMatrix($v,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Ol),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new sm().copy(this)}}class rm extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const tS=new Ye,zp=new am,bc=new vo,Ac=new lt;class fx extends yn{constructor(t=new $n,i=new rm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),bc.copy(s.boundingSphere),bc.applyMatrix4(l),bc.radius+=c,t.ray.intersectsSphere(bc)===!1)return;tS.copy(l).invert(),zp.copy(t.ray).applyMatrix4(tS);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,g=s.attributes.position;if(p!==null){const _=Math.max(0,h.start),y=Math.min(p.count,h.start+h.count);for(let b=_,N=y;b<N;b++){const M=p.getX(b);Ac.fromBufferAttribute(g,M),eS(Ac,M,m,l,t,i,this)}}else{const _=Math.max(0,h.start),y=Math.min(g.count,h.start+h.count);for(let b=_,N=y;b<N;b++)Ac.fromBufferAttribute(g,b),eS(Ac,b,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function eS(o,t,i,s,l,c,h){const d=zp.distanceSqToPoint(o);if(d<i){const m=new lt;zp.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class hx extends Wn{constructor(t=[],i=fo,s,l,c,h,d,m,p,S){super(t,i,s,l,c,h,d,m,p,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hp extends Wn{constructor(t,i,s,l,c,h,d,m,p){super(t,i,s,l,c,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class po extends Wn{constructor(t,i,s=ca,l,c,h,d=Hn,m=Hn,p,S=Ms,g=1){if(S!==Ms&&S!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:g};super(_,l,c,h,d,m,S,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class dx extends po{constructor(t,i=ca,s=fo,l,c,h=Hn,d=Hn,m,p=Ms){const S={width:t,height:t,depth:1},g=[S,S,S,S,S,S];super(t,t,i,s,l,c,h,d,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class px extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class So extends $n{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],S=[],g=[];let _=0,y=0;b("z","y","x",-1,-1,s,i,t,h,c,0),b("z","y","x",1,-1,s,i,-t,h,c,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new jn(p,3)),this.setAttribute("normal",new jn(S,3)),this.setAttribute("uv",new jn(g,2));function b(N,M,x,T,P,w,O,U,E,D,W){const z=w/E,I=O/D,J=w/2,ot=O/2,H=U/2,et=E+1,q=D+1;let V=0,ft=0;const Z=new lt;for(let K=0;K<q;K++){const ct=K*I-ot;for(let At=0;At<et;At++){const Gt=At*z-J;Z[N]=Gt*T,Z[M]=ct*P,Z[x]=H,p.push(Z.x,Z.y,Z.z),Z[N]=0,Z[M]=0,Z[x]=U>0?1:-1,S.push(Z.x,Z.y,Z.z),g.push(At/E),g.push(1-K/D),V+=1}}for(let K=0;K<D;K++)for(let ct=0;ct<E;ct++){const At=_+ct+et*K,Gt=_+ct+et*(K+1),L=_+(ct+1)+et*(K+1),tt=_+(ct+1)+et*K;m.push(At,Gt,tt),m.push(Gt,L,tt),ft+=6}d.addGroup(y,ft,W),y+=ft,_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class om extends $n{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],m=[],p=new lt,S=new xe;h.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const y=s+g/i*l;p.x=t*Math.cos(y),p.y=t*Math.sin(y),h.push(p.x,p.y,p.z),d.push(0,0,1),S.x=(h[_]/t+1)/2,S.y=(h[_+1]/t+1)/2,m.push(S.x,S.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new jn(h,3)),this.setAttribute("normal",new jn(d,3)),this.setAttribute("uv",new jn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new om(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mo extends $n{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,S=m+1,g=t/d,_=i/m,y=[],b=[],N=[],M=[];for(let x=0;x<S;x++){const T=x*_-h;for(let P=0;P<p;P++){const w=P*g-c;b.push(w,-T,0),N.push(0,0,1),M.push(P/d),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let T=0;T<d;T++){const P=T+p*x,w=T+p*(x+1),O=T+1+p*(x+1),U=T+1+p*x;y.push(P,w,U),y.push(w,O,U)}this.setIndex(y),this.setAttribute("position",new jn(b,3)),this.setAttribute("normal",new jn(N,3)),this.setAttribute("uv",new jn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}class lm extends $n{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],m=[],p=[],S=[];let g=t;const _=(i-t)/l,y=new lt,b=new xe;for(let N=0;N<=l;N++){for(let M=0;M<=s;M++){const x=c+M/s*h;y.x=g*Math.cos(x),y.y=g*Math.sin(x),m.push(y.x,y.y,y.z),p.push(0,0,1),b.x=(y.x/i+1)/2,b.y=(y.y/i+1)/2,S.push(b.x,b.y)}g+=_}for(let N=0;N<l;N++){const M=N*(s+1);for(let x=0;x<s;x++){const T=x+M,P=T,w=T+s+1,O=T+s+2,U=T+1;d.push(P,w,U),d.push(w,O,U)}}this.setIndex(d),this.setAttribute("position",new jn(m,3)),this.setAttribute("normal",new jn(p,3)),this.setAttribute("uv",new jn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class O1 extends Es{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function go(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(nS(l))l.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(nS(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Qn(o){const t={};for(let i=0;i<o.length;i++){const s=go(o[i]);for(const l in s)t[l]=s[l]}return t}function nS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function P1(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function mx(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const I1={clone:go,merge:Qn};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class js extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=go(t.uniforms),this.uniformsGroups=P1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new le().setHex(l.value);break;case"v2":this.uniforms[s].value=new xe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new lt().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ue().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Ye().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class z1 extends js{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pl extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gx extends Pl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class H1 extends Es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=qp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G1 extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V1 extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class um extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class X1 extends um{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Yd=new Ye,iS=new lt,aS=new lt;class _x{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;iS.setFromMatrixPosition(t.matrixWorld),i.position.copy(iS),aS.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(aS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Yd,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,h=l?l.z/c.x:1,d=l?l.w/c.y:1,m=l?l.x/c.x:0,p=l?l.y/c.y:0;t.coordinateSystem===Ul||t.reversedDepth?i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),i.multiply(Yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rc=new lt,Cc=new _o,sa=new lt;class vx extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rc,Cc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Rc,Cc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new lt,sS=new xe,rS=new xe;class Li extends vx{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Fp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fp*2*Math.atan(Math.tan(bd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,i){return this.getViewBounds(t,sS,rS),i.subVectors(rS,sS)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(bd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class k1 extends _x{constructor(){super(new Li(90,1,.5,500)),this.isPointLightShadow=!0}}class W1 extends um{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new k1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Sx extends vx{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=S*this.view.offsetY,m=d-S*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class q1 extends _x{constructor(){super(new Sx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends um{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new q1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const no=-90,io=1;class Gp extends yn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Li(no,io,t,i);l.layers=this.layers,this.add(l);const c=new Li(no,io,t,i);c.layers=this.layers,this.add(c);const h=new Li(no,io,t,i);h.layers=this.layers,this.add(h);const d=new Li(no,io,t,i);d.layers=this.layers,this.add(d);const m=new Li(no,io,t,i);m.layers=this.layers,this.add(m);const p=new Li(no,io,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(t===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ul)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,S]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const N=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),s.texture.mipmapsAutoUpdate=N,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(g,_,y),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Y1 extends Li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const oS=new Ye;class Z1{constructor(t,i,s=0,l=1/0){this.ray=new am(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return oS.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oS),this}intersectObject(t,i=!0,s=[]){return Vp(t,this,s,i),s.sort(lS),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)Vp(t[l],this,s,i);return s.sort(lS),s}}function lS(o,t){return o.distance-t.distance}function Vp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Vp(c[h],t,i,!0)}}function uS(o,t,i,s){const l=K1(s);switch(i){case $S:return o*t;case Jp:return o*t/l.components*l.byteLength;case jp:return o*t/l.components*l.byteLength;case Js:return o*t*2/l.components*l.byteLength;case $p:return o*t*2/l.components*l.byteLength;case tx:return o*t*3/l.components*l.byteLength;case la:return o*t*4/l.components*l.byteLength;case tm:return o*t*4/l.components*l.byteLength;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Oc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case lp:case cp:return Math.max(o,16)*Math.max(t,8)/4;case op:case up:return Math.max(o,8)*Math.max(t,8)/2;case fp:case hp:case pp:case mp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case dp:case Ic:case gp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Np:case Lp:case Up:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Fc:case Ip:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function K1(o){switch(o){case Si:case KS:return{byteLength:1,components:1};case Ll:case QS:case fa:return{byteLength:2,components:1};case Kp:case Qp:return{byteLength:2,components:4};case ca:case Zp:case qi:return{byteLength:4,components:1};case JS:case jS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);function xx(){let o=null,t=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Q1(o){const t=new WeakMap;function i(d,m){const p=d.array,S=d.usage,g=p.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,p,S),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const S=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,S);else{g.sort((y,b)=>y.start-b.start);let _=0;for(let y=1;y<g.length;y++){const b=g[_],N=g[y];N.start<=b.start+b.count+1?b.count=Math.max(b.count,N.start+N.count-b.start):(++_,g[_]=N)}g.length=_+1;for(let y=0,b=g.length;y<b;y++){const N=g[y];o.bufferSubData(p,N.start*S.BYTES_PER_ELEMENT,S,N.start,N.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(o.deleteBuffer(m.buffer),t.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=t.get(d);(!S||S.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j1=`#ifdef USE_ALPHAHASH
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
#endif`,$1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iT=`#ifdef USE_AOMAP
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
#endif`,aT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sT=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cT=`#ifdef USE_IRIDESCENCE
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
#endif`,fT=`#ifdef USE_BUMPMAP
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
#endif`,hT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_T=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ST=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xT=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,MT=`vec3 transformedNormal = objectNormal;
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
#endif`,yT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ET=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AT="gl_FragColor = linearToOutputTexel( gl_FragColor );",RT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,DT=`#ifdef USE_ENVMAP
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
#endif`,NT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,UT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FT=`#ifdef USE_GRADIENTMAP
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
}`,BT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GT=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,VT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,XT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ZT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,KT=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,JT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$T=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rb=`#if defined( USE_POINTS_UV )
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
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`#ifdef USE_MORPHTARGETS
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
#endif`,db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,xb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ab=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Pb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fb=`#ifdef USE_SKINNING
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
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,Hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`#include <common>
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
}`,iA=`#if DEPTH_PACKING == 3200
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
}`,aA=`#define DISTANCE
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
}`,sA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lA=`uniform float scale;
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
}`,uA=`uniform vec3 diffuse;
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
}`,cA=`#include <common>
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
}`,fA=`uniform vec3 diffuse;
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
}`,hA=`#define LAMBERT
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
}`,dA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,pA=`#define MATCAP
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
}`,mA=`#define MATCAP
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
}`,gA=`#define NORMAL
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
}`,_A=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vA=`#define PHONG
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
}`,SA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,xA=`#define STANDARD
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
}`,MA=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yA=`#define TOON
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
}`,EA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,TA=`uniform float size;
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
}`,bA=`uniform vec3 diffuse;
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
}`,AA=`#include <common>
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
}`,RA=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,CA=`uniform float rotation;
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
}`,wA=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:J1,alphahash_pars_fragment:j1,alphamap_fragment:$1,alphamap_pars_fragment:tT,alphatest_fragment:eT,alphatest_pars_fragment:nT,aomap_fragment:iT,aomap_pars_fragment:aT,batching_pars_vertex:sT,batching_vertex:rT,begin_vertex:oT,beginnormal_vertex:lT,bsdfs:uT,iridescence_fragment:cT,bumpmap_pars_fragment:fT,clipping_planes_fragment:hT,clipping_planes_pars_fragment:dT,clipping_planes_pars_vertex:pT,clipping_planes_vertex:mT,color_fragment:gT,color_pars_fragment:_T,color_pars_vertex:vT,color_vertex:ST,common:xT,defaultnormal_vertex:MT,displacementmap_pars_vertex:yT,displacementmap_vertex:ET,emissivemap_fragment:TT,emissivemap_pars_fragment:bT,colorspace_fragment:AT,colorspace_pars_fragment:RT,envmap_fragment:CT,envmap_common_pars_fragment:wT,envmap_pars_fragment:DT,envmap_pars_vertex:NT,envmap_physical_pars_fragment:VT,envmap_vertex:LT,fog_vertex:UT,fog_pars_vertex:OT,fog_fragment:PT,fog_pars_fragment:IT,gradientmap_pars_fragment:FT,lightmap_pars_fragment:BT,lights_lambert_fragment:zT,lights_lambert_pars_fragment:HT,lights_pars_begin:GT,lights_toon_fragment:XT,lights_toon_pars_fragment:kT,lights_phong_fragment:WT,lights_phong_pars_fragment:qT,lights_physical_fragment:YT,lights_physical_pars_fragment:ZT,lights_fragment_begin:KT,lights_fragment_maps:QT,lights_fragment_end:JT,lightprobes_pars_fragment:jT,logdepthbuf_fragment:$T,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:ab,map_particle_fragment:sb,map_particle_pars_fragment:rb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:lb,morphinstance_vertex:ub,morphcolor_vertex:cb,morphnormal_vertex:fb,morphtarget_pars_vertex:hb,morphtarget_vertex:db,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:_b,normal_vertex:vb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:xb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:yb,iridescence_pars_fragment:Eb,opaque_fragment:Tb,packing:bb,premultiplied_alpha_fragment:Ab,project_vertex:Rb,dithering_fragment:Cb,dithering_pars_fragment:wb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Ub,shadowmap_vertex:Ob,shadowmask_pars_fragment:Pb,skinbase_vertex:Ib,skinning_pars_vertex:Fb,skinning_vertex:Bb,skinnormal_vertex:zb,specularmap_fragment:Hb,specularmap_pars_fragment:Gb,tonemapping_fragment:Vb,tonemapping_pars_fragment:Xb,transmission_fragment:kb,transmission_pars_fragment:Wb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:Zb,worldpos_vertex:Kb,background_vert:Qb,background_frag:Jb,backgroundCube_vert:jb,backgroundCube_frag:$b,cube_vert:tA,cube_frag:eA,depth_vert:nA,depth_frag:iA,distance_vert:aA,distance_frag:sA,equirect_vert:rA,equirect_frag:oA,linedashed_vert:lA,linedashed_frag:uA,meshbasic_vert:cA,meshbasic_frag:fA,meshlambert_vert:hA,meshlambert_frag:dA,meshmatcap_vert:pA,meshmatcap_frag:mA,meshnormal_vert:gA,meshnormal_frag:_A,meshphong_vert:vA,meshphong_frag:SA,meshphysical_vert:xA,meshphysical_frag:MA,meshtoon_vert:yA,meshtoon_frag:EA,points_vert:TA,points_frag:bA,shadow_vert:AA,shadow_frag:RA,sprite_vert:CA,sprite_frag:wA},Xt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},oa={basic:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Qn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Qn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new le(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Qn([Xt.points,Xt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Qn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Qn([Xt.common,Xt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Qn([Xt.sprite,Xt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Qn([Xt.common,Xt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Qn([Xt.lights,Xt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};oa.physical={uniforms:Qn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const wc={r:0,b:0,g:0},DA=new Ye,Mx=new ue;Mx.set(-1,0,0,0,1,0,0,0,1);function NA(o,t,i,s,l,c){const h=new le(0);let d=l===!0?0:1,m,p,S=null,g=0,_=null;function y(T){let P=T.isScene===!0?T.background:null;if(P&&P.isTexture){const w=T.backgroundBlurriness>0;P=t.get(P,w)}return P}function b(T){let P=!1;const w=y(T);w===null?M(h,d):w&&w.isColor&&(M(w,1),P=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(T,P){const w=y(P);w&&w.isCubeTexture?(p===void 0&&(p=new rn(new So(1,1,1),new js({name:"BackgroundCubeMaterial",uniforms:go(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,U,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=w,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(DA.makeRotationFromEuler(P.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Mx),p.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Xe,(S!==w||g!==w.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,S=w,g=w.version,_=o.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new rn(new mo(2,2),new js({name:"BackgroundMaterial",uniforms:go(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(S!==w||g!==w.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,S=w,g=w.version,_=o.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null))}function M(T,P){T.getRGB(wc,mx(o)),i.buffers.color.setClear(wc.r,wc.g,wc.b,P,c)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(T,P=1){h.set(T),d=P,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,M(h,d)},render:b,addToRenderList:N,dispose:x}}function LA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function d(I,J,ot,H,et){let q=!1;const V=g(I,H,ot,J);c!==V&&(c=V,p(c.object)),q=y(I,H,ot,et),q&&b(I,H,ot,et),et!==null&&t.update(et,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,w(I,J,ot,H),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function m(){return o.createVertexArray()}function p(I){return o.bindVertexArray(I)}function S(I){return o.deleteVertexArray(I)}function g(I,J,ot,H){const et=H.wireframe===!0;let q=s[J.id];q===void 0&&(q={},s[J.id]=q);const V=I.isInstancedMesh===!0?I.id:0;let ft=q[V];ft===void 0&&(ft={},q[V]=ft);let Z=ft[ot.id];Z===void 0&&(Z={},ft[ot.id]=Z);let K=Z[et];return K===void 0&&(K=_(m()),Z[et]=K),K}function _(I){const J=[],ot=[],H=[];for(let et=0;et<i;et++)J[et]=0,ot[et]=0,H[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ot,attributeDivisors:H,object:I,attributes:{},index:null}}function y(I,J,ot,H){const et=c.attributes,q=J.attributes;let V=0;const ft=ot.getAttributes();for(const Z in ft)if(ft[Z].location>=0){const ct=et[Z];let At=q[Z];if(At===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(At=I.instanceColor)),ct===void 0||ct.attribute!==At||At&&ct.data!==At.data)return!0;V++}return c.attributesNum!==V||c.index!==H}function b(I,J,ot,H){const et={},q=J.attributes;let V=0;const ft=ot.getAttributes();for(const Z in ft)if(ft[Z].location>=0){let ct=q[Z];ct===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor));const At={};At.attribute=ct,ct&&ct.data&&(At.data=ct.data),et[Z]=At,V++}c.attributes=et,c.attributesNum=V,c.index=H}function N(){const I=c.newAttributes;for(let J=0,ot=I.length;J<ot;J++)I[J]=0}function M(I){x(I,0)}function x(I,J){const ot=c.newAttributes,H=c.enabledAttributes,et=c.attributeDivisors;ot[I]=1,H[I]===0&&(o.enableVertexAttribArray(I),H[I]=1),et[I]!==J&&(o.vertexAttribDivisor(I,J),et[I]=J)}function T(){const I=c.newAttributes,J=c.enabledAttributes;for(let ot=0,H=J.length;ot<H;ot++)J[ot]!==I[ot]&&(o.disableVertexAttribArray(ot),J[ot]=0)}function P(I,J,ot,H,et,q,V){V===!0?o.vertexAttribIPointer(I,J,ot,et,q):o.vertexAttribPointer(I,J,ot,H,et,q)}function w(I,J,ot,H){N();const et=H.attributes,q=ot.getAttributes(),V=J.defaultAttributeValues;for(const ft in q){const Z=q[ft];if(Z.location>=0){let K=et[ft];if(K===void 0&&(ft==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),ft==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const ct=K.normalized,At=K.itemSize,Gt=t.get(K);if(Gt===void 0)continue;const L=Gt.buffer,tt=Gt.type,gt=Gt.bytesPerElement,yt=tt===o.INT||tt===o.UNSIGNED_INT||K.gpuType===Zp;if(K.isInterleavedBufferAttribute){const Et=K.data,Ot=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,jt=K.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Mt=0;Mt<Z.locationSize;Mt++)x(Z.location+Mt,Et.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Mt=0;Mt<Z.locationSize;Mt++)M(Z.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Mt=0;Mt<Z.locationSize;Mt++)P(Z.location+Mt,At/Z.locationSize,tt,ct,Ot*gt,(jt+At/Z.locationSize*Mt)*gt,yt)}else{if(K.isInstancedBufferAttribute){for(let Et=0;Et<Z.locationSize;Et++)x(Z.location+Et,K.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Et=0;Et<Z.locationSize;Et++)M(Z.location+Et);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Et=0;Et<Z.locationSize;Et++)P(Z.location+Et,At/Z.locationSize,tt,ct,At*gt,At/Z.locationSize*Et*gt,yt)}}else if(V!==void 0){const ct=V[ft];if(ct!==void 0)switch(ct.length){case 2:o.vertexAttrib2fv(Z.location,ct);break;case 3:o.vertexAttrib3fv(Z.location,ct);break;case 4:o.vertexAttrib4fv(Z.location,ct);break;default:o.vertexAttrib1fv(Z.location,ct)}}}}T()}function O(){W();for(const I in s){const J=s[I];for(const ot in J){const H=J[ot];for(const et in H){const q=H[et];for(const V in q)S(q[V].object),delete q[V];delete H[et]}}delete s[I]}}function U(I){if(s[I.id]===void 0)return;const J=s[I.id];for(const ot in J){const H=J[ot];for(const et in H){const q=H[et];for(const V in q)S(q[V].object),delete q[V];delete H[et]}}delete s[I.id]}function E(I){for(const J in s){const ot=s[J];for(const H in ot){const et=ot[H];if(et[I.id]===void 0)continue;const q=et[I.id];for(const V in q)S(q[V].object),delete q[V];delete et[I.id]}}}function D(I){for(const J in s){const ot=s[J],H=I.isInstancedMesh===!0?I.id:0,et=ot[H];if(et!==void 0){for(const q in et){const V=et[q];for(const ft in V)S(V[ft].object),delete V[ft];delete et[q]}delete ot[H],Object.keys(ot).length===0&&delete s[J]}}}function W(){z(),h=!0,c!==l&&(c=l,p(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:W,resetDefaultState:z,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfObject:D,releaseStatesOfProgram:E,initAttributes:N,enableAttribute:M,disableUnusedAttributes:T}}function UA(o,t,i){let s;function l(m){s=m}function c(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function h(m,p,S){S!==0&&(o.drawArraysInstanced(s,m,p,S),i.update(p,s,S))}function d(m,p,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,S);let _=0;for(let y=0;y<S;y++)_+=p[y];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function OA(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==la&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const D=E===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Si&&E!==qi&&!D&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const S=m(p);S!==p&&(oe("WebGLRenderer:",p,"not supported, using",S,"instead."),p=S);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),T=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),U=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:b,maxTextureSize:N,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:w,maxSamples:O,samples:U}}function PA(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new gs,d=new ue,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const y=g.length!==0||_||s!==0||l;return l=_,s=g.length,y},this.beginShadows=function(){c=!0,S(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=S(g,_,0)},this.setState=function(g,_,y){const b=g.clippingPlanes,N=g.clipIntersection,M=g.clipShadows,x=o.get(g);if(!l||b===null||b.length===0||c&&!M)c?S(null):p();else{const T=c?0:s,P=T*4;let w=x.clippingState||null;m.value=w,w=S(b,_,P,y);for(let O=0;O!==P;++O)w[O]=i[O];x.clippingState=w,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=T}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function S(g,_,y,b){const N=g!==null?g.length:0;let M=null;if(N!==0){if(M=m.value,b!==!0||M===null){const x=y+N*4,T=_.matrixWorldInverse;d.getNormalMatrix(T),(M===null||M.length<x)&&(M=new Float32Array(x));for(let P=0,w=y;P!==N;++P,w+=4)h.copy(g[P]).applyMatrix4(T,d),h.normal.toArray(M,w),M[w+3]=h.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=N,t.numIntersection=0,M}}class cm extends ua{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new hx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new So(5,5,5),c=new js({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:lo});c.uniforms.tEquirect.value=i;const h=new rn(l,c),d=i.minFilter;return i.minFilter===vs&&(i.minFilter=oi),new Gp(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const cS=256,IA=3,FA=20,yx=256,Ex=16,BA=3,zA=new lt,HA=new le;class Il{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new rn(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=zA}=c,m=this._renderer;this._setSize(h);const p=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const g=m.autoClear,_=m.autoClearColor,y=m.autoClearDepth,b=m.autoClearStencil,N=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,N===null&&(t.background=m.getClearColor(HA));const M=new Gp(s,l,S);return M.position.copy(d),M.update(m,t),m.autoClear=g,m.autoClearColor=_,m.autoClearDepth=y,m.autoClearStencil=b,t.background=N,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(cS,l1(t))}_fromTexture(t,i){t.mapping===fo||t.mapping===Nl?this._setSize(t.image.length===0?cS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=fS(t,!1,!1),s=Math.log2(t)-IA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=fS(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===fo||t.mapping===Nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=dS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hS()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=GA(),this._integrationMaterial=VA());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/Ex);for(let h=0;h<=s;h++){const d=Il.lodToRoughness(h,s);if(h>s-BA)c.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const m=d>0?Math.log2(i)+.5*Math.log2(6/(yx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=m,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=XA());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function fS(o,t,i){return new cm(o,{minFilter:vs,generateMipmaps:t,type:fa,colorSpace:zc,depthBuffer:i})}function Bl(o,t,i){return new js({name:o,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:i,side:Jn,blending:lo,depthTest:!1,depthWrite:!1})}function GA(){return Bl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function VA(){return Bl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ex}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XA(){return Bl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hS(){return Bl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dS(){return Bl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kA(o){let t=new WeakMap,i=new WeakMap,s=null;function l(_,y=!1){return _==null?null:y?h(_):c(_)}function c(_){if(_&&_.isTexture){const y=_.mapping;if(y===Md||y===yd)if(t.has(_)){const b=t.get(_).texture;return d(b,_.mapping)}else{const b=_.image;if(b&&b.height>0){const N=new cm(b.height);return N.fromEquirectangularTexture(o,_),t.set(_,N),_.addEventListener("dispose",p),d(N.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const y=_.mapping,b=y===Md||y===yd,N=y===fo||y===Nl;if(b||N){let M=i.get(_);const x=M!==void 0?M.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==x)return s===null&&(s=new Il(o)),M=b?s.fromEquirectangular(_,M):s.fromCubemap(_,M),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),M.texture;if(M!==void 0)return M.texture;{const T=_.image;return b&&T&&T.height>0||N&&T&&m(T)?(s===null&&(s=new Il(o)),M=b?s.fromEquirectangular(_):s.fromCubemap(_),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),_.addEventListener("dispose",S),M.texture):null}}}return _}function d(_,y){return y===Md?_.mapping=fo:y===yd&&(_.mapping=Nl),_}function m(_){let y=0;const b=6;for(let N=0;N<b;N++)_[N]!==void 0&&y++;return y===b}function p(_){const y=_.target;y.removeEventListener("dispose",p);const b=t.get(y);b!==void 0&&(t.delete(y),b.dispose())}function S(_){const y=_.target;y.removeEventListener("dispose",S);const b=i.get(y);b!==void 0&&(i.delete(y),b.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function WA(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&uo("WebGLRenderer: "+s+" extension not supported."),l}}}function qA(o,t,i,s){const l={},c=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){m(b.target)}function m(b){b.index!==null&&t.remove(b.index);for(const M in b.attributes)t.remove(b.attributes[M]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const N=c.get(b);N&&(t.remove(N),c.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,N){return l[N.id]!==void 0||(N.addEventListener("dispose",d),l[N.id]=new WeakRef(N),h.register(N,N.id,N),i.memory.geometries++),N}function S(b){const N=b.attributes;for(const M in N)t.update(N[M],o.ARRAY_BUFFER)}function g(b){const N=b.index,M=b.attributes.position;let x=0;if(M===void 0)return;const T=N!==null?N.array.length:M.array.length/3-1,P=M.count>=65535?ux:lx,w=new P(Math.ceil(T/3)*6,1),O=w.array;if(N!==null){const E=N.array;x=N.version;for(let D=0,W=0;D<T;D+=3){const z=E[D+0],I=E[D+1],J=E[D+2];O[W++]=z,O[W++]=I,O[W++]=I,O[W++]=J,O[W++]=J,O[W++]=z}}else{x=M.version;for(let E=0,D=0;E<T;E+=3){const W=E+0,z=E+1,I=E+2;O[D++]=W,O[D++]=z,O[D++]=z,O[D++]=I,O[D++]=I,O[D++]=W}}w.version=x;const U=c.get(b);U&&t.remove(U),c.set(b,w)}function _(b){const N=c.get(b);if(N){const M=b.index;M!==null&&N.version<M.version&&g(b)}else g(b);return c.get(b)}function y(){for(const b in l){const N=l[b].deref();N!==void 0&&m(N)}}return{get:p,update:S,getWireframeAttribute:_,dispose:y}}function YA(o,t,i){let s;function l(g){s=g}let c,h;function d(g){c=g.type,h=g.bytesPerElement}function m(g,_){o.drawElements(s,_,c,g*h),i.update(_,s,1)}function p(g,_,y){y!==0&&(o.drawElementsInstanced(s,_,c,g*h,y),i.update(_,s,y))}function S(g,_,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,g,0,y);let N=0;for(let M=0;M<y;M++)N+=_[M];i.update(N,s,1)}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=S}function ZA(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:Le("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function KA(o,t,i){const s=new WeakMap,l=new on;function c(h,d,m){const p=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=S!==void 0?S.length:0;let _=s.get(d);if(_===void 0||_.count!==g){let z=function(){D.dispose(),s.delete(d),d.removeEventListener("dispose",z)};var y=z;_!==void 0&&_.texture.dispose();const b=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let w=0;b===!0&&(w=1),N===!0&&(w=2),M===!0&&(w=3);let O=d.attributes.position.count*w,U=1;O>t.maxTextureSize&&(U=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const E=new Float32Array(O*U*4*g),D=new sx(E,O,U,g);D.type=qi,D.needsUpdate=!0;const W=w*4;for(let I=0;I<g;I++){const J=x[I],ot=T[I],H=P[I],et=O*U*4*I;for(let q=0;q<J.count;q++){const V=q*W;b===!0&&(l.fromBufferAttribute(J,q),E[et+V+0]=l.x,E[et+V+1]=l.y,E[et+V+2]=l.z,E[et+V+3]=0),N===!0&&(l.fromBufferAttribute(ot,q),E[et+V+4]=l.x,E[et+V+5]=l.y,E[et+V+6]=l.z,E[et+V+7]=0),M===!0&&(l.fromBufferAttribute(H,q),E[et+V+8]=l.x,E[et+V+9]=l.y,E[et+V+10]=l.z,E[et+V+11]=H.itemSize===4?l.w:1)}}_={count:g,texture:D,size:new xe(O,U)},s.set(d,_),d.addEventListener("dispose",z)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const N=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",N),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function QA(o,t,i,s,l){let c=new WeakMap;function h(p){const S=l.render.frame,g=p.geometry,_=t.get(p,g);if(c.get(_)!==S&&(t.update(_),c.set(_,S)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==S&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,S))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==S&&(y.update(),c.set(y,S))}return _}function d(){c=new WeakMap}function m(p){const S=p.target;S.removeEventListener("dispose",m),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:h,dispose:d}}const JA={[VS]:"LINEAR_TONE_MAPPING",[XS]:"REINHARD_TONE_MAPPING",[kS]:"CINEON_TONE_MAPPING",[Yp]:"ACES_FILMIC_TONE_MAPPING",[qS]:"AGX_TONE_MAPPING",[YS]:"NEUTRAL_TONE_MAPPING",[WS]:"CUSTOM_TONE_MAPPING"};function jA(o,t,i,s,l,c){const h=new ua(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const S=new $n;S.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new jn([0,2,0,0,2,0],2));const g=new z1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new rn(S,g),y=new Sx(-1,1,1,-1,0,1);let b=null,N=null,M=!1,x,T=null,P=[],w=!1;this.setSize=function(O,U){h.setSize(O,U),d!==null&&d.setSize(O,U),m!==null&&m.setSize(O,U);for(let E=0;E<P.length;E++){const D=P[E];D.setSize&&D.setSize(O,U)}},this.setEffects=function(O){P=O,w=P.length>0&&P[0].isRenderPass===!0;const U=h.width,E=h.height;P.length>0&&d===null&&(d=new ua(U,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}),m=new ua(U,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const D=l===!0&&P.some(W=>W.needsDepthTexture===!0);D!==(h.depthTexture!==null)&&(D===!0&&p===null&&(p=new po(U,E),c===!0&&(p.format=Ss,p.type=ho)),h.dispose(),h.depthTexture=D?p:null,h.resolveDepthBuffer=D,h.storeMultisampledDepthBuffer=D);for(let W=0;W<P.length;W++){const z=P[W];z.setSize&&z.setSize(U,E),D&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(p)}},this.begin=function(O,U){if(M||O.toneMapping===Ua&&P.length===0)return!1;if(T=U,U!==null){const E=U.width,D=U.height;(h.width!==E||h.height!==D)&&this.setSize(E,D)}return w===!1&&O.setRenderTarget(h),x=O.toneMapping,O.toneMapping=Ua,!0},this.hasRenderPass=function(){return w},this.end=function(O,U){O.toneMapping=x,M=!0;let E=h,D=d;for(let W=0;W<P.length;W++){const z=P[W];z.enabled!==!1&&(z.render(O,D,E,U),z.needsSwap!==!1&&(E=D,D=D===d?m:d))}if(b!==O.outputColorSpace||N!==O.toneMapping){b=O.outputColorSpace,N=O.toneMapping,g.defines={},Ce.getTransfer(b)===Xe&&(g.defines.SRGB_TRANSFER="");const W=JA[N];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,O.setRenderTarget(T),O.render(_,y),T=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),S.dispose(),g.dispose()}}const Tx=new Wn,bx=new po(1,1),Ax=new dx(1),Rx=new sx,Cx=new g1,wx=new hx,pS=[],mS=[],gS=new Float32Array(16),_S=new Float32Array(9),vS=new Float32Array(4);function xo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=pS[l];if(c===void 0&&(c=new Float32Array(l),pS[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function En(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Xc(o,t){let i=mS[t];i===void 0&&(i=new Int32Array(t),mS[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function $A(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function tR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function eR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(En(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function nR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function iR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;vS.set(s),o.uniformMatrix2fv(this.addr,!1,vS),Tn(i,s)}}function aR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;_S.set(s),o.uniformMatrix3fv(this.addr,!1,_S),Tn(i,s)}}function sR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;gS.set(s),o.uniformMatrix4fv(this.addr,!1,gS),Tn(i,s)}}function rR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function oR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function lR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function uR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function cR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function fR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function hR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function dR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function kc(o){return o.version===0&&(o.compareFunction=ix,o.needsUpdate=!0),o}function pR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=kc(bx):c=Tx,i.setTexture2D(t||c,l)}function mR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Cx,l)}function gR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=kc(Ax):c=wx,i.setTextureCube(t||c,l)}function _R(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Rx,l)}function vR(o){switch(o){case 5126:return $A;case 35664:return tR;case 35665:return eR;case 35666:return nR;case 35674:return iR;case 35675:return aR;case 35676:return sR;case 5124:case 35670:return rR;case 35667:case 35671:return oR;case 35668:case 35672:return lR;case 35669:case 35673:return uR;case 5125:return cR;case 36294:return fR;case 36295:return hR;case 36296:return dR;case 35678:case 36198:case 36298:case 36306:case 35682:return pR;case 35679:case 36299:case 36307:return mR;case 35680:case 36300:case 36308:case 36293:return gR;case 36289:case 36303:case 36311:case 36292:return _R}}function SR(o,t){o.uniform1fv(this.addr,t)}function xR(o,t){const i=xo(t,this.size,2);o.uniform2fv(this.addr,i)}function MR(o,t){const i=xo(t,this.size,3);o.uniform3fv(this.addr,i)}function yR(o,t){const i=xo(t,this.size,4);o.uniform4fv(this.addr,i)}function ER(o,t){const i=xo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function TR(o,t){const i=xo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function bR(o,t){const i=xo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function AR(o,t){o.uniform1iv(this.addr,t)}function RR(o,t){o.uniform2iv(this.addr,t)}function CR(o,t){o.uniform3iv(this.addr,t)}function wR(o,t){o.uniform4iv(this.addr,t)}function DR(o,t){o.uniform1uiv(this.addr,t)}function NR(o,t){o.uniform2uiv(this.addr,t)}function LR(o,t){o.uniform3uiv(this.addr,t)}function UR(o,t){o.uniform4uiv(this.addr,t)}function OR(o,t,i){const s=this.cache,l=t.length,c=Xc(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=kc(bx):h=Tx;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function PR(o,t,i){const s=this.cache,l=t.length,c=Xc(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||Cx,c[h])}function IR(o,t,i){const s=this.cache,l=t.length,c=Xc(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=kc(Ax):h=wx;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,c[d])}function FR(o,t,i){const s=this.cache,l=t.length,c=Xc(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||Rx,c[h])}function BR(o){switch(o){case 5126:return SR;case 35664:return xR;case 35665:return MR;case 35666:return yR;case 35674:return ER;case 35675:return TR;case 35676:return bR;case 5124:case 35670:return AR;case 35667:case 35671:return RR;case 35668:case 35672:return CR;case 35669:case 35673:return wR;case 5125:return DR;case 36294:return NR;case 36295:return LR;case 36296:return UR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return IR;case 36289:case 36303:case 36311:case 36292:return FR}}class zR{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=vR(i.type)}}class HR{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=BR(i.type)}}class GR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function SS(o,t){o.seq.push(t),o.map[t.id]=t}function VR(o,t,i){const s=o.name,l=s.length;for(Kd.lastIndex=0;;){const c=Kd.exec(s),h=Kd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){SS(i,p===void 0?new zR(d,o,t):new HR(d,o,t));break}else{let g=i.map[d];g===void 0&&(g=new GR(d),SS(i,g)),i=g}}}class Pc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),m=t.getUniformLocation(i,d.name);VR(d,m,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function xS(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const XR=37297;let kR=0;function WR(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const MS=new ue;function qR(o){Ce._getMatrix(MS,Ce.workingColorSpace,o);const t=`mat3( ${MS.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Hc:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function yS(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+WR(o.getShaderSource(t),d)}else return c}function YR(o,t){const i=qR(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ZR={[VS]:"Linear",[XS]:"Reinhard",[kS]:"Cineon",[Yp]:"ACESFilmic",[qS]:"AgX",[YS]:"Neutral",[WS]:"Custom"};function KR(o,t){const i=ZR[t];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Dc=new lt;function QR(){Ce.getLuminanceCoefficients(Dc);const o=Dc.x.toFixed(4),t=Dc.y.toFixed(4),i=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function jR(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function $R(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function bl(o){return o!==""}function ES(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function TS(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(t3,e3)}function e3(o,t){const i=_e[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xp(i)}const n3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bS(o){return o.replace(n3,i3)}function i3(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function AS(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const a3={[Al]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function s3(o){return a3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const r3={[Nl]:"ENVMAP_MODE_REFRACTION"};function o3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":r3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l3={[qp]:"ENVMAP_BLENDING_MULTIPLY",[WE]:"ENVMAP_BLENDING_MIX",[qE]:"ENVMAP_BLENDING_ADD"};function u3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":l3[o.combine]||"ENVMAP_BLENDING_NONE"}function c3(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=s3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=o3(i),g=u3(i),_=JR(i),y=jR(c),b=l.createProgram();let N,M,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(bl).join(`
`),N.length>0&&(N+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(bl).join(`
`),M.length>0&&(M+=`
`)):(N=[AS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),M=[AS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+S:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ua?"#define TONE_MAPPING":"",i.toneMapping!==Ua?_e.tonemapping_pars_fragment:"",i.toneMapping!==Ua?KR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,YR("linearToOutputTexel",i.outputColorSpace),QR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),h=Xp(h),h=ES(h,i),h=TS(h,i),d=Xp(d),d=ES(d,i),d=TS(d,i),h=bS(h),d=bS(d),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,N=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,M=["#define varying in",i.glslVersion===Uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const T=x+N+h,P=x+M+d,w=xS(l,l.VERTEX_SHADER,T),O=xS(l,l.FRAGMENT_SHADER,P);l.attachShader(b,w),l.attachShader(b,O),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function U(z){if(o.debug.checkShaderErrors){const I=l.getProgramInfoLog(b)||"",J=l.getShaderInfoLog(w)||"",ot=l.getShaderInfoLog(O)||"",H=I.trim(),et=J.trim(),q=ot.trim();let V=!0,ft=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,w,O);else{const Z=yS(l,w,"vertex"),K=yS(l,O,"fragment");Le("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+H+`
`+Z+`
`+K)}else H!==""?oe("WebGLProgram: Program Info Log:",H):(et===""||q==="")&&(ft=!1);ft&&(z.diagnostics={runnable:V,programLog:H,vertexShader:{log:et,prefix:N},fragmentShader:{log:q,prefix:M}})}l.deleteShader(w),l.deleteShader(O),E=new Pc(l,b),D=$R(l,b)}let E;this.getUniforms=function(){return E===void 0&&U(this),E};let D;this.getAttributes=function(){return D===void 0&&U(this),D};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(b,XR)),W},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=kR++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=O,this}let f3=0;class h3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new d3(t),i.set(t,s)),s}}class d3{constructor(t){this.id=f3++,this.code=t,this.usedTimes=0}}function p3(o){return o===Js||o===Ic||o===Fc}function m3(o,t,i,s,l,c){const h=new im,d=new h3,m=new Set,p=[],S=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return m.add(E),E===0?"uv":`uv${E}`}function b(E,D,W,z,I,J){const ot=z.fog,H=I.geometry,et=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,q=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,V=t.get(E.envMap||et,q),ft=_[E.type];let Z=s.precision;E.precision!==null&&(Z=s.getMaxPrecision(E.precision),Z!==E.precision&&oe("WebGLProgram.getParameters:",E.precision,"not supported, using",Z,"instead."));const K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ct=K!==void 0?K.length:0;let At=0;H.morphAttributes.position!==void 0&&(At=1),H.morphAttributes.normal!==void 0&&(At=2),H.morphAttributes.color!==void 0&&(At=3);let Gt,L,tt,gt;if(ft){const Vt=oa[ft];Gt=Vt.vertexShader,L=Vt.fragmentShader}else{Gt=E.vertexShader,L=E.fragmentShader;const Vt=d.getVertexShaderStage(E),Ue=d.getFragmentShaderStage(E);d.update(E,Vt,Ue),tt=Vt.id,gt=Ue.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,jt=I.isBatchedMesh===!0,Mt=!!E.map,zt=!!E.matcap,Me=!!V,ge=Me&&V.isPMREMTexture===!0,je=!!E.aoMap,Ie=!!E.lightMap,Ne=!!E.bumpMap&&E.wireframe===!1,ee=!!E.normalMap,fn=!!E.displacementMap,$e=!!E.emissiveMap,hn=!!E.metalnessMap,Nn=!!E.roughnessMap,Ln=E.anisotropy>0,Y=E.clearcoat>0,Gn=E.diffuseRoughness>0,Be=E.dispersion>0,ke=E.retroreflectivity>0,Ft=E.iridescence>0,We=E.sheen>0,$t=E.transmission>0,ae=Ln&&!!E.anisotropyMap,F=Y&&!!E.clearcoatMap,A=Y&&!!E.clearcoatNormalMap,it=Y&&!!E.clearcoatRoughnessMap,bt=Gn&&!!E.diffuseRoughnessMap,xt=Ft&&!!E.iridescenceMap,Dt=Ft&&!!E.iridescenceThicknessMap,Pt=We&&!!E.sheenColorMap,dt=We&&!!E.sheenRoughnessMap,_t=!!E.specularMap,Nt=!!E.specularColorMap,G=!!E.specularIntensityMap,mt=$t&&!!E.transmissionMap,pt=$t&&!!E.thicknessMap,Lt=!!E.gradientMap,Rt=!!E.alphaMap,Ut=E.alphaTest>0,Qt=!!E.alphaHash,te=!!E.extensions;let Tt=Ua;E.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const Wt=ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,fe={shaderID:ft,shaderType:E.type,shaderName:E.name,vertexShader:Gt,fragmentShader:L,defines:E.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Z,batching:jt,batchingColor:jt&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Mt,matcap:zt,envMap:Me,envMapMode:Me&&V.mapping,envMapPMREM:ge,envMapMaxLod:ge?Wt.length-1:null,envMapSize:ge?Wt[0].width:null,aoMap:je,lightMap:Ie,bumpMap:Ne,normalMap:ee,displacementMap:fn,emissiveMap:$e,normalMapObjectSpace:ee&&E.normalMapType===KE,normalMapTangentSpace:ee&&E.normalMapType===Bc,packedNormalMap:ee&&E.normalMapType===Bc&&p3(E.normalMap.format),metalnessMap:hn,roughnessMap:Nn,anisotropy:Ln,anisotropyMap:ae,clearcoat:Y,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:it,diffuseRoughness:Gn,diffuseRoughnessMap:bt,dispersion:Be,retroreflection:ke,iridescence:Ft,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:We,sheenColorMap:Pt,sheenRoughnessMap:dt,specularMap:_t,specularColorMap:Nt,specularIntensityMap:G,transmission:$t,transmissionMap:mt,thicknessMap:pt,gradientMap:Lt,opaque:E.transparent===!1&&E.blending===Rl&&E.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ut,alphaHash:Qt,combine:E.combine,mapUv:Mt&&y(E.map.channel),aoMapUv:je&&y(E.aoMap.channel),lightMapUv:Ie&&y(E.lightMap.channel),bumpMapUv:Ne&&y(E.bumpMap.channel),normalMapUv:ee&&y(E.normalMap.channel),displacementMapUv:fn&&y(E.displacementMap.channel),emissiveMapUv:$e&&y(E.emissiveMap.channel),metalnessMapUv:hn&&y(E.metalnessMap.channel),roughnessMapUv:Nn&&y(E.roughnessMap.channel),anisotropyMapUv:ae&&y(E.anisotropyMap.channel),clearcoatMapUv:F&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(E.sheenRoughnessMap.channel),specularMapUv:_t&&y(E.specularMap.channel),specularColorMapUv:Nt&&y(E.specularColorMap.channel),specularIntensityMapUv:G&&y(E.specularIntensityMap.channel),transmissionMapUv:mt&&y(E.transmissionMap.channel),thicknessMapUv:pt&&y(E.thicknessMap.channel),alphaMapUv:Rt&&y(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Ln),vertexNormals:!!H.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Mt||Rt),fog:!!ot,useFog:E.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||H.attributes.normal===void 0&&ee===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:At,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:J.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===Xe,decodeVideoTextureEmissive:$e&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===Xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wi,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=m.has(1),fe.vertexUv2s=m.has(2),fe.vertexUv3s=m.has(3),m.clear(),fe}function N(E){const D=[];if(E.shaderID?D.push(E.shaderID):(D.push(E.customVertexShaderID),D.push(E.customFragmentShaderID)),E.defines!==void 0)for(const W in E.defines)D.push(W),D.push(E.defines[W]);return E.isRawShaderMaterial===!1&&(M(D,E),x(D,E),D.push(o.outputColorSpace)),D.push(E.customProgramCacheKey),D.join()}function M(E,D){E.push(D.precision),E.push(D.outputColorSpace),E.push(D.envMapMode),E.push(D.envMapPMREM),E.push(D.envMapMaxLod),E.push(D.envMapSize),E.push(D.mapUv),E.push(D.alphaMapUv),E.push(D.lightMapUv),E.push(D.aoMapUv),E.push(D.bumpMapUv),E.push(D.normalMapUv),E.push(D.displacementMapUv),E.push(D.emissiveMapUv),E.push(D.metalnessMapUv),E.push(D.roughnessMapUv),E.push(D.anisotropyMapUv),E.push(D.clearcoatMapUv),E.push(D.clearcoatNormalMapUv),E.push(D.clearcoatRoughnessMapUv),E.push(D.diffuseRoughnessMapUv),E.push(D.iridescenceMapUv),E.push(D.iridescenceThicknessMapUv),E.push(D.sheenColorMapUv),E.push(D.sheenRoughnessMapUv),E.push(D.specularMapUv),E.push(D.specularColorMapUv),E.push(D.specularIntensityMapUv),E.push(D.transmissionMapUv),E.push(D.thicknessMapUv),E.push(D.combine),E.push(D.fogExp2),E.push(D.sizeAttenuation),E.push(D.morphTargetsCount),E.push(D.numSunLights),E.push(D.numDirLights),E.push(D.numPointLights),E.push(D.numSpotLights),E.push(D.numSpotLightMaps),E.push(D.numHemiLights),E.push(D.numRectAreaLights),E.push(D.numSunLightShadows),E.push(D.numDirLightShadows),E.push(D.numPointLightShadows),E.push(D.numSpotLightShadows),E.push(D.numSpotLightShadowsWithMaps),E.push(D.numLightProbes),E.push(D.numLightProbeGrids),E.push(D.shadowMapType),E.push(D.toneMapping),E.push(D.numClippingPlanes),E.push(D.numClipIntersection),E.push(D.depthPacking)}function x(E,D){h.disableAll(),D.instancing&&h.enable(0),D.instancingColor&&h.enable(1),D.instancingMorph&&h.enable(2),D.matcap&&h.enable(3),D.envMap&&h.enable(4),D.normalMapObjectSpace&&h.enable(5),D.normalMapTangentSpace&&h.enable(6),D.clearcoat&&h.enable(7),D.iridescence&&h.enable(8),D.alphaTest&&h.enable(9),D.vertexColors&&h.enable(10),D.vertexAlphas&&h.enable(11),D.vertexUv1s&&h.enable(12),D.vertexUv2s&&h.enable(13),D.vertexUv3s&&h.enable(14),D.vertexTangents&&h.enable(15),D.anisotropy&&h.enable(16),D.alphaHash&&h.enable(17),D.batching&&h.enable(18),D.dispersion&&h.enable(19),D.retroreflection&&h.enable(24),D.diffuseRoughness&&h.enable(25),D.batchingColor&&h.enable(20),D.gradientMap&&h.enable(21),D.packedNormalMap&&h.enable(22),D.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),D.numLightProbeGrids>0&&h.enable(22),D.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function T(E){const D=_[E.type];let W;if(D){const z=oa[D];W=I1.clone(z.uniforms)}else W=E.uniforms;return W}function P(E,D){let W=S.get(D);return W!==void 0?++W.usedTimes:(W=new c3(o,D,E,l),p.push(W),S.set(D,W)),W}function w(E){if(--E.usedTimes===0){const D=p.indexOf(E);p[D]=p[p.length-1],p.pop(),S.delete(E.cacheKey),E.destroy()}}function O(E){d.remove(E)}function U(){d.dispose()}return{getParameters:b,getProgramCacheKey:N,getUniforms:T,acquireProgram:P,releaseProgram:w,releaseShaderCache:O,programs:p,dispose:U}}function g3(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function _3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function RS(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function CS(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(_){let y=0;return _.isInstancedMesh&&(y+=2),_.isSkinnedMesh&&(y+=1),y}function d(_,y,b,N,M,x){let T=o[t];return T===void 0?(T={id:_.id,object:_,geometry:y,material:b,materialVariant:h(_),groupOrder:N,renderOrder:_.renderOrder,z:M,group:x},o[t]=T):(T.id=_.id,T.object=_,T.geometry=y,T.material=b,T.materialVariant=h(_),T.groupOrder=N,T.renderOrder=_.renderOrder,T.z=M,T.group=x),t++,T}function m(_,y,b,N,M,x,T){T.reversedDepth===!0&&(M=-M);const P=d(_,y,b,N,M,x);b.transmission>0?s.push(P):b.transparent===!0?l.push(P):i.push(P)}function p(_,y,b,N,M,x){const T=d(_,y,b,N,M,x);b.transmission>0?s.unshift(T):b.transparent===!0?l.unshift(T):i.unshift(T)}function S(_,y){i.length>1&&i.sort(_||_3),s.length>1&&s.sort(y||RS),l.length>1&&l.sort(y||RS)}function g(){for(let _=t,y=o.length;_<y;_++){const b=o[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:p,finish:g,sort:S}}function v3(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new CS,o.set(s,[h])):l>=c.length?(h=new CS,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function S3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new lt,color:new le};break;case"SpotLight":i={position:new lt,direction:new lt,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[t.id]=i,i}}}function x3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let M3=0;function y3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function E3(o){const t=new S3,i=x3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new lt);const l=new lt,c=new Ye,h=new Ye;function d(p){let S=0,g=0,_=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let y=0,b=0,N=0,M=0,x=0,T=0,P=0,w=0,O=0,U=0,E=0,D=0,W=0,z=0;p.sort(y3);for(let J=0,ot=p.length;J<ot;J++){const H=p[J],et=H.color,q=H.intensity,V=H.distance;let ft=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Js?ft=H.shadow.map.texture:ft=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)S+=et.r*q,g+=et.g*q,_+=et.b*q;else if(H.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(H.sh.coefficients[Z],q);z++}else if(H.isSunLight){const Z=t.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const K=H.shadow,ct=i.get(H);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[b]=ct,s.sunShadowMap[b]=ft;const At=K.getViewportCount();for(let Gt=0;Gt<At;Gt++)s.sunShadowMatrix[N+Gt]=K.getMatrix(Gt),s.sunShadowCascade[N+Gt]=K._cascadeData[Gt];N+=At,b++}s.sun[y]=Z,y++}else if(H.isDirectionalLight){const Z=t.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const K=H.shadow,ct=i.get(H);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,s.directionalShadow[M]=ct,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=H.shadow.matrix,O++}s.directional[M]=Z,M++}else if(H.isSpotLight){const Z=t.get(H);Z.position.setFromMatrixPosition(H.matrixWorld),Z.color.copy(et).multiplyScalar(q),Z.distance=V,Z.coneCos=Math.cos(H.angle),Z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Z.decay=H.decay,s.spot[T]=Z;const K=H.shadow;if(H.map&&(s.spotLightMap[D]=H.map,D++,K.updateMatrices(H),H.castShadow&&W++),s.spotLightMatrix[T]=K.matrix,H.castShadow){const ct=i.get(H);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,s.spotShadow[T]=ct,s.spotShadowMap[T]=ft,E++}T++}else if(H.isRectAreaLight){const Z=t.get(H);Z.color.copy(et).multiplyScalar(q),Z.halfWidth.set(H.width*.5,0,0),Z.halfHeight.set(0,H.height*.5,0),s.rectArea[P]=Z,P++}else if(H.isPointLight){const Z=t.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity),Z.distance=H.distance,Z.decay=H.decay,H.castShadow){const K=H.shadow,ct=i.get(H);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,ct.shadowCameraNear=K.camera.near,ct.shadowCameraFar=K.camera.far,s.pointShadow[x]=ct,s.pointShadowMap[x]=ft,s.pointShadowMatrix[x]=H.shadow.matrix,U++}s.point[x]=Z,x++}else if(H.isHemisphereLight){const Z=t.get(H);Z.skyColor.copy(H.color).multiplyScalar(q),Z.groundColor.copy(H.groundColor).multiplyScalar(q),s.hemi[w]=Z,w++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=g,s.ambient[2]=_;const I=s.hash;(I.sunLength!==y||I.directionalLength!==M||I.pointLength!==x||I.spotLength!==T||I.rectAreaLength!==P||I.hemiLength!==w||I.numSunShadows!==b||I.numDirectionalShadows!==O||I.numPointShadows!==U||I.numSpotShadows!==E||I.numSpotMaps!==D||I.numLightProbes!==z)&&(s.sun.length=y,s.directional.length=M,s.spot.length=T,s.rectArea.length=P,s.point.length=x,s.hemi.length=w,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=N,s.sunShadowCascade.length=N,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.directionalShadowMatrix.length=O,s.pointShadow.length=U,s.pointShadowMap.length=U,s.pointShadowMatrix.length=U,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+D-W,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=z,I.sunLength=y,I.directionalLength=M,I.pointLength=x,I.spotLength=T,I.rectAreaLength=P,I.hemiLength=w,I.numSunShadows=b,I.numDirectionalShadows=O,I.numPointShadows=U,I.numSpotShadows=E,I.numSpotMaps=D,I.numLightProbes=z,s.version=M3++)}function m(p,S){let g=0,_=0,y=0,b=0,N=0,M=0;const x=S.matrixWorldInverse;for(let T=0,P=p.length;T<P;T++){const w=p[T];if(w.isSunLight){const O=s.sun[g];O.direction.setFromMatrixPosition(w.matrixWorld),O.direction.transformDirection(x),g++}else if(w.isDirectionalLight){const O=s.directional[_];O.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),O.direction.sub(l),O.direction.transformDirection(x),_++}else if(w.isSpotLight){const O=s.spot[b];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(x),O.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),O.direction.sub(l),O.direction.transformDirection(x),b++}else if(w.isRectAreaLight){const O=s.rectArea[N];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(x),h.identity(),c.copy(w.matrixWorld),c.premultiply(x),h.extractRotation(c),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),O.halfWidth.applyMatrix4(h),O.halfHeight.applyMatrix4(h),N++}else if(w.isPointLight){const O=s.point[y];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(x),y++}else if(w.isHemisphereLight){const O=s.hemi[M];O.direction.setFromMatrixPosition(w.matrixWorld),O.direction.transformDirection(x),M++}}}return{setup:d,setupView:m,state:s}}function wS(o){const t=new E3(o),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function m(){t.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function p(g){t.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function T3(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new wS(o),t.set(l,[d])):c>=h.length?(d=new wS(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const b3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,R3=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],C3=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],DS=new Ye,yl=new lt,Qd=new lt;function w3(o,t,i){let s=new Ol;const l=new xe,c=new xe,h=new on,d=new G1,m=new V1,p={},S=i.maxTextureSize,g={[xs]:Jn,[Jn]:xs,[Wi]:Wi},_=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:b3,fragmentShader:A3}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const b=new $n;b.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new rn(b,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let x=this.type;this.render=function(U,E,D){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||U.length===0)return;this.type===AE&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Al);const W=o.getRenderTarget(),z=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),J=o.state;J.setBlending(lo),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ot=x!==this.type;ot&&E.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(et=>et.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,et=U.length;H<et;H++){const q=U[H],V=q.shadow;if(V===void 0){oe("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ft=V.getFrameExtents();l.multiply(ft),c.copy(V.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(c.x=Math.floor(S/ft.x),l.x=c.x*ft.x,V.mapSize.x=c.x),l.y>S&&(c.y=Math.floor(S/ft.y),l.y=c.y*ft.y,V.mapSize.y=c.y));const Z=o.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||ot===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Tl){if(q.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ua(l.x,l.y,{format:Js,type:fa,minFilter:oi,magFilter:oi,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new po(l.x,l.y,qi),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Ms,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn}else q.isPointLight?(V.map=new cm(l.x),V.map.depthTexture=new dx(l.x,ca)):(V.map=new ua(l.x,l.y),V.map.depthTexture=new po(l.x,l.y,ca)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Ms,this.type===Al?(V.map.depthTexture.compareFunction=Z?nx:ex,V.map.depthTexture.minFilter=oi,V.map.depthTexture.magFilter=oi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,D);const ct=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:D.layers;for(let At=0;At<K;At++){const Gt=V.getCamera(At);if(q.isPointLight){const L=V.camera,tt=V.matrix,gt=q.distance||L.far;gt!==L.far&&(L.far=gt,L.updateProjectionMatrix()),yl.setFromMatrixPosition(q.matrixWorld),L.position.copy(yl),Qd.copy(L.position),Qd.add(R3[At]),L.up.copy(C3[At]),L.lookAt(Qd),L.updateMatrixWorld(),tt.makeTranslation(-yl.x,-yl.y,-yl.z),DS.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),V._frustum.setFromProjectionMatrix(DS,L.coordinateSystem,L.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)o.setRenderTarget(V.map,At),o.clear();else{At===0&&(o.setRenderTarget(V.map),o.clear());const L=V.getViewport(At);h.set(c.x*L.x,c.y*L.y,c.x*L.z,c.y*L.w),J.viewport(h)}s=V.getFrustum(At),w(E,D,Gt,q,ct,this.type)}V.isPointLightShadow!==!0&&this.type===Tl&&T(V,D),V.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(W,z,I)};function T(U,E){const D=t.update(N);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,y.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),U.mapPass===null?U.mapPass=new ua(l.x,l.y,{format:Js,type:fa}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),_.uniforms.shadow_pass.value=U.map.depthTexture,_.uniforms.resolution.value.set(U.map.width,U.map.height),_.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(E,null,D,_,N,null),y.uniforms.shadow_pass.value=U.mapPass.texture,y.uniforms.resolution.value.set(U.map.width,U.map.height),y.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(E,null,D,y,N,null)}function P(U,E,D,W){let z=null;const I=D.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)z=I;else if(z=D.isPointLight===!0?m:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const J=z.uuid,ot=E.uuid;let H=p[J];H===void 0&&(H={},p[J]=H);let et=H[ot];et===void 0&&(et=z.clone(),H[ot]=et,E.addEventListener("dispose",O)),z=et}if(z.visible=E.visible,z.wireframe=E.wireframe,W===Tl?z.side=E.shadowSide!==null?E.shadowSide:E.side:z.side=E.shadowSide!==null?E.shadowSide:g[E.side],z.alphaMap=E.alphaMap,z.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,z.map=E.map,z.clipShadows=E.clipShadows,z.clippingPlanes=E.clippingPlanes,z.clipIntersection=E.clipIntersection,z.displacementMap=E.displacementMap,z.displacementScale=E.displacementScale,z.displacementBias=E.displacementBias,z.wireframeLinewidth=E.wireframeLinewidth,z.linewidth=E.linewidth,D.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const J=o.properties.get(z);J.light=D}return z}function w(U,E,D,W,z,I){if(U.visible===!1)return;if(U.layers.test(z)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&I===Tl)&&(!U.frustumCulled||U.intersectsFrustum(s))){U.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,U.matrixWorld);const H=t.update(U),et=U.material;if(Array.isArray(et)){const q=H.groups;for(let V=0,ft=q.length;V<ft;V++){const Z=q[V],K=et[Z.materialIndex];if(K&&K.visible){const ct=P(U,K,W,I);U.onBeforeShadow(o,U,E,D,H,ct,Z),o.renderBufferDirect(D,null,H,ct,U,Z),U.onAfterShadow(o,U,E,D,H,ct,Z)}}}else if(et.visible){const q=P(U,et,W,I);U.onBeforeShadow(o,U,E,D,H,q,null),o.renderBufferDirect(D,null,H,q,U,null),U.onAfterShadow(o,U,E,D,H,q,null)}}const ot=U.children;for(let H=0,et=ot.length;H<et;H++)w(ot[H],E,D,W,z,I)}function O(U){U.target.removeEventListener("dispose",O);for(const D in p){const W=p[D],z=U.target.uuid;z in W&&(W[z].dispose(),delete W[z])}}}function D3(o,t){function i(){let G=!1;const mt=new on;let pt=null;const Lt=new on(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!G&&(o.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){G=Rt},setClear:function(Rt,Ut,Qt,te,Tt){Tt===!0&&(Rt*=te,Ut*=te,Qt*=te),mt.set(Rt,Ut,Qt,te),Lt.equals(mt)===!1&&(o.clearColor(Rt,Ut,Qt,te),Lt.copy(mt))},reset:function(){G=!1,pt=null,Lt.set(-1,0,0,0)}}}function s(){let G=!1,mt=!1,pt=null,Lt=null,Rt=null;return{setReversed:function(Ut){if(mt!==Ut){const Qt=t.get("EXT_clip_control");Ut?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),mt=Ut;const te=Rt;Rt=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(Ut){Ut?Et(o.DEPTH_TEST):Ot(o.DEPTH_TEST)},setMask:function(Ut){pt!==Ut&&!G&&(o.depthMask(Ut),pt=Ut)},setFunc:function(Ut){if(mt&&(Ut=r1[Ut]),Lt!==Ut){switch(Ut){case jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case tp:o.depthFunc(o.LESS);break;case Dl:o.depthFunc(o.LEQUAL);break;case ep:o.depthFunc(o.EQUAL);break;case np:o.depthFunc(o.GEQUAL);break;case ip:o.depthFunc(o.GREATER);break;case ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=Ut}},setLocked:function(Ut){G=Ut},setClear:function(Ut){Rt!==Ut&&(Rt=Ut,mt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){G=!1,pt=null,Lt=null,Rt=null,mt=!1}}}function l(){let G=!1,mt=null,pt=null,Lt=null,Rt=null,Ut=null,Qt=null,te=null,Tt=null;return{setTest:function(Wt){G||(Wt?Et(o.STENCIL_TEST):Ot(o.STENCIL_TEST))},setMask:function(Wt){mt!==Wt&&!G&&(o.stencilMask(Wt),mt=Wt)},setFunc:function(Wt,fe,Vt){(pt!==Wt||Lt!==fe||Rt!==Vt)&&(o.stencilFunc(Wt,fe,Vt),pt=Wt,Lt=fe,Rt=Vt)},setOp:function(Wt,fe,Vt){(Ut!==Wt||Qt!==fe||te!==Vt)&&(o.stencilOp(Wt,fe,Vt),Ut=Wt,Qt=fe,te=Vt)},setLocked:function(Wt){G=Wt},setClear:function(Wt){Tt!==Wt&&(o.clearStencil(Wt),Tt=Wt)},reset:function(){G=!1,mt=null,pt=null,Lt=null,Rt=null,Ut=null,Qt=null,te=null,Tt=null}}}const c=new i,h=new s,d=new l;let m={};const p=new WeakMap;let S={},g={},_={},y=new WeakMap,b=[],N=null,M=!1,x=null,T=null,P=null,w=null,O=null,U=null,E=null,D=new le(0,0,0),W=0,z=!1,I=null,J=null,ot=null,H=null,et=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ft=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ft>=1):Z.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ft>=2);let K=null,ct={};const At=o.getParameter(o.SCISSOR_BOX),Gt=o.getParameter(o.VIEWPORT),L=new on().fromArray(At),tt=new on().fromArray(Gt);function gt(G,mt,pt,Lt){const Rt=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(G,Ut),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<pt;Qt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(mt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return Ut}const yt={};yt[o.TEXTURE_2D]=gt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=gt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=gt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=gt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(o.DEPTH_TEST),h.setFunc(Dl),Ne(!1),ee(wv),Et(o.CULL_FACE),je(lo);function Et(G){S[G]!==!0&&(o.enable(G),S[G]=!0)}function Ot(G){S[G]!==!1&&(o.disable(G),S[G]=!1)}function jt(G,mt){return _[G]!==mt?(o.bindFramebuffer(G,mt),_[G]=mt,G===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=mt),G===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function Mt(G,mt){let pt=b,Lt=!1;if(G){pt=y.get(mt),pt===void 0&&(pt=[],y.set(mt,pt));const Rt=G.textures;if(pt.length!==Rt.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Qt=Rt.length;Ut<Qt;Ut++)pt[Ut]=o.COLOR_ATTACHMENT0+Ut;pt.length=Rt.length,Lt=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(pt)}function zt(G){return N!==G?(o.useProgram(G),N=G,!0):!1}const Me={[ro]:o.FUNC_ADD,[CE]:o.FUNC_SUBTRACT,[wE]:o.FUNC_REVERSE_SUBTRACT};Me[DE]=o.MIN,Me[NE]=o.MAX;const ge={[LE]:o.ZERO,[UE]:o.ONE,[OE]:o.SRC_COLOR,[HS]:o.SRC_ALPHA,[HE]:o.SRC_ALPHA_SATURATE,[BE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[PE]:o.ONE_MINUS_SRC_COLOR,[GS]:o.ONE_MINUS_SRC_ALPHA,[zE]:o.ONE_MINUS_DST_COLOR,[FE]:o.ONE_MINUS_DST_ALPHA,[GE]:o.CONSTANT_COLOR,[VE]:o.ONE_MINUS_CONSTANT_COLOR,[XE]:o.CONSTANT_ALPHA,[kE]:o.ONE_MINUS_CONSTANT_ALPHA};function je(G,mt,pt,Lt,Rt,Ut,Qt,te,Tt,Wt){if(G===lo){M===!0&&(Ot(o.BLEND),M=!1);return}if(M===!1&&(Et(o.BLEND),M=!0),G!==RE){if(G!==x||Wt!==z){if((T!==ro||O!==ro)&&(o.blendEquation(o.FUNC_ADD),T=ro,O=ro),Wt)switch(G){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dv:o.blendFunc(o.ONE,o.ONE);break;case Nv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Lv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",G);break}else switch(G){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Nv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",G);break}P=null,w=null,U=null,E=null,D.set(0,0,0),W=0,x=G,z=Wt}return}Rt=Rt||mt,Ut=Ut||pt,Qt=Qt||Lt,(mt!==T||Rt!==O)&&(o.blendEquationSeparate(Me[mt],Me[Rt]),T=mt,O=Rt),(pt!==P||Lt!==w||Ut!==U||Qt!==E)&&(o.blendFuncSeparate(ge[pt],ge[Lt],ge[Ut],ge[Qt]),P=pt,w=Lt,U=Ut,E=Qt),(te.equals(D)===!1||Tt!==W)&&(o.blendColor(te.r,te.g,te.b,Tt),D.copy(te),W=Tt),x=G,z=!1}function Ie(G,mt){G.side===Wi?Ot(o.CULL_FACE):Et(o.CULL_FACE);let pt=G.side===Jn;mt&&(pt=!pt),Ne(pt),G.blending===Rl&&G.transparent===!1?je(lo):je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),c.setMask(G.colorWrite);const Lt=G.stencilWrite;d.setTest(Lt),Lt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),$e(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):Ot(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(G){I!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),I=G)}function ee(G){G!==TE?(Et(o.CULL_FACE),G!==J&&(G===wv?o.cullFace(o.BACK):G===bE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ot(o.CULL_FACE),J=G}function fn(G){G!==ot&&(V&&o.lineWidth(G),ot=G)}function $e(G,mt,pt){G?(Et(o.POLYGON_OFFSET_FILL),(H!==mt||et!==pt)&&(H=mt,et=pt,h.getReversed()&&(mt=-mt,pt=-pt),o.polygonOffset(mt,pt))):Ot(o.POLYGON_OFFSET_FILL)}function hn(G){G?Et(o.SCISSOR_TEST):Ot(o.SCISSOR_TEST)}function Nn(G){G===void 0&&(G=o.TEXTURE0+q-1),K!==G&&(o.activeTexture(G),K=G)}function Ln(G,mt,pt){pt===void 0&&(K===null?pt=o.TEXTURE0+q-1:pt=K);let Lt=ct[pt];Lt===void 0&&(Lt={type:void 0,texture:void 0},ct[pt]=Lt),(Lt.type!==G||Lt.texture!==mt)&&(K!==pt&&(o.activeTexture(pt),K=pt),o.bindTexture(G,mt||yt[G]),Lt.type=G,Lt.texture=mt)}function Y(){const G=ct[K];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Gn(){try{o.compressedTexImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function Be(){try{o.compressedTexImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function ke(){try{o.texSubImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function Ft(){try{o.texSubImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function We(){try{o.compressedTexSubImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function ae(){try{o.texStorage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function F(){try{o.texStorage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function A(){try{o.texImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function it(){try{o.texImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function bt(G){return g[G]!==void 0?g[G]:o.getParameter(G)}function xt(G,mt){g[G]!==mt&&(o.pixelStorei(G,mt),g[G]=mt)}function Dt(G){L.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),L.copy(G))}function Pt(G){tt.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function dt(G,mt){let pt=p.get(mt);pt===void 0&&(pt=new WeakMap,p.set(mt,pt));let Lt=pt.get(G);Lt===void 0&&(Lt=o.getUniformBlockIndex(mt,G.name),o.uniformBlockBinding(mt,Lt,Lt),pt.set(G,Lt))}function _t(G,mt,pt){const Rt=p.get(mt).get(G);m[Rt]!==pt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Rt,pt),m[Rt]=pt)}function Nt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},g={},K=null,ct={},_={},m={},y=new WeakMap,b=[],N=null,M=!1,x=null,T=null,P=null,w=null,O=null,U=null,E=null,D=new le(0,0,0),W=0,z=!1,I=null,J=null,ot=null,H=null,et=null,L.set(0,0,o.canvas.width,o.canvas.height),tt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:Et,disable:Ot,bindFramebuffer:jt,drawBuffers:Mt,useProgram:zt,setBlending:je,setMaterial:Ie,setFlipSided:Ne,setCullFace:ee,setLineWidth:fn,setPolygonOffset:$e,setScissorTest:hn,activeTexture:Nn,bindTexture:Ln,unbindTexture:Y,compressedTexImage2D:Gn,compressedTexImage3D:Be,texImage2D:A,texImage3D:it,pixelStorei:xt,getParameter:bt,updateUBOMapping:dt,uniformBlockBinding:_t,texStorage2D:ae,texStorage3D:F,texSubImage2D:ke,texSubImage3D:Ft,compressedTexSubImage2D:We,compressedTexSubImage3D:$t,scissor:Dt,viewport:Pt,reset:Nt}}function N3(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,S=new WeakMap,g=new Set;let _;const y=new WeakMap,b=new Set,N=new FinalizationRegistry(F=>b.delete(F));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,A){return M?new OffscreenCanvas(F,A):Gc("canvas")}function T(F,A,it){let bt=1;const xt=ae(F);if((xt.width>it||xt.height>it)&&(bt=it/Math.max(xt.width,xt.height)),bt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Dt=Math.floor(bt*xt.width),Pt=Math.floor(bt*xt.height);_===void 0&&(_=x(Dt,Pt));const dt=A?x(Dt,Pt):_;return dt.width=Dt,dt.height=Pt,dt.getContext("2d").drawImage(F,0,0,Dt,Pt),oe("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Dt+"x"+Pt+")."),dt}else return"data"in F&&oe("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),F;return F}function P(F){return F.generateMipmaps}function w(F){o.generateMipmap(F)}function O(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(F,A,it,bt,xt,Dt=!1){if(F!==null){if(o[F]!==void 0)return o[F];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Pt;bt&&(Pt=t.get("EXT_texture_norm16"),Pt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===o.RED&&(it===o.FLOAT&&(dt=o.R32F),it===o.HALF_FLOAT&&(dt=o.R16F),it===o.UNSIGNED_BYTE&&(dt=o.R8),it===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.R16_EXT),it===o.SHORT&&Pt&&(dt=Pt.R16_SNORM_EXT)),A===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.R8UI),it===o.UNSIGNED_SHORT&&(dt=o.R16UI),it===o.UNSIGNED_INT&&(dt=o.R32UI),it===o.BYTE&&(dt=o.R8I),it===o.SHORT&&(dt=o.R16I),it===o.INT&&(dt=o.R32I)),A===o.RG&&(it===o.FLOAT&&(dt=o.RG32F),it===o.HALF_FLOAT&&(dt=o.RG16F),it===o.UNSIGNED_BYTE&&(dt=o.RG8),it===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RG16_EXT),it===o.SHORT&&Pt&&(dt=Pt.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RG8UI),it===o.UNSIGNED_SHORT&&(dt=o.RG16UI),it===o.UNSIGNED_INT&&(dt=o.RG32UI),it===o.BYTE&&(dt=o.RG8I),it===o.SHORT&&(dt=o.RG16I),it===o.INT&&(dt=o.RG32I)),A===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),it===o.UNSIGNED_INT&&(dt=o.RGB32UI),it===o.BYTE&&(dt=o.RGB8I),it===o.SHORT&&(dt=o.RGB16I),it===o.INT&&(dt=o.RGB32I)),A===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),it===o.UNSIGNED_INT&&(dt=o.RGBA32UI),it===o.BYTE&&(dt=o.RGBA8I),it===o.SHORT&&(dt=o.RGBA16I),it===o.INT&&(dt=o.RGBA32I)),A===o.RGB&&(it===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGB16_EXT),it===o.SHORT&&Pt&&(dt=Pt.RGB16_SNORM_EXT),it===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),A===o.RGBA){const _t=Dt?Hc:Ce.getTransfer(xt);it===o.FLOAT&&(dt=o.RGBA32F),it===o.HALF_FLOAT&&(dt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(dt=_t===Xe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGBA16_EXT),it===o.SHORT&&Pt&&(dt=Pt.RGBA16_SNORM_EXT),it===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function E(F,A){let it;return F?A===null||A===ca||A===ho?it=o.DEPTH24_STENCIL8:A===qi?it=o.DEPTH32F_STENCIL8:A===Ll&&(it=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ca||A===ho?it=o.DEPTH_COMPONENT24:A===qi?it=o.DEPTH_COMPONENT32F:A===Ll&&(it=o.DEPTH_COMPONENT16),it}function D(F,A){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==Hn&&F.minFilter!==oi?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function W(F){const A=new WeakRef(F);s.get(F).__ref=A,b.add(A),N.register(F,A,A)}function z(F){const A=s.get(F).__ref;A!==void 0&&(b.delete(A),N.unregister(A))}function I(F){ot(F.target)}function J(F){H(F.target)}function ot(F){F.removeEventListener("dispose",I),z(F),q(F),F.isVideoTexture&&S.delete(F),F.isHTMLTexture&&g.delete(F)}function H(F){F.removeEventListener("dispose",J),z(F),ft(F)}function et(){for(const F of b){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):ot(A))}b.clear(),g.clear()}function q(F){const A=s.get(F);if(A.__webglInit===void 0)return;const it=F.source,bt=y.get(it);if(bt){const xt=bt[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&V(F),Object.keys(bt).length===0&&y.delete(it)}s.remove(F)}function V(F){const A=s.get(F);o.deleteTexture(A.__webglTexture);const it=F.source,bt=y.get(it);delete bt[A.__cacheKey],h.memory.textures--}function ft(F){const A=s.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const it=F.depthTexture;if(it&&it.renderTarget===F&&ot(it),F.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(A.__webglFramebuffer[xt]))for(let Dt=0;Dt<A.__webglFramebuffer[xt].length;Dt++)o.deleteFramebuffer(A.__webglFramebuffer[xt][Dt]);else o.deleteFramebuffer(A.__webglFramebuffer[xt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[xt])}else{if(Array.isArray(A.__webglFramebuffer))for(let xt=0;xt<A.__webglFramebuffer.length;xt++)o.deleteFramebuffer(A.__webglFramebuffer[xt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let xt=0;xt<A.__webglColorRenderbuffer.length;xt++)A.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[xt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const bt=F.textures;for(let xt=0,Dt=bt.length;xt<Dt;xt++){const Pt=s.get(bt[xt]);Pt.__webglTexture&&(o.deleteTexture(Pt.__webglTexture),h.memory.textures--),s.remove(bt[xt])}s.remove(F)}let Z=0;function K(){Z=0}function ct(){return Z}function At(F){Z=F}function Gt(){const F=Z;return F>=l.maxTextures&&oe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+l.maxTextures),Z+=1,F}function L(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function tt(F,A){const it=s.get(F);if(F.isVideoTexture&&We(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&it.__version!==F.version){const bt=F.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(it,F,A);return}}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+A)}function gt(F,A){const it=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){Ie(it,F,A);return}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+A)}function yt(F,A){const it=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){Ie(it,F,A);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+A)}function Et(F,A){const it=s.get(F);if(F.version>0&&it.__version!==F.version){Ne(it,F,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+A)}const Ot={[sp]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[rp]:o.MIRRORED_REPEAT},jt={[Hn]:o.NEAREST,[YE]:o.NEAREST_MIPMAP_NEAREST,[rc]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Ed]:o.LINEAR_MIPMAP_NEAREST,[vs]:o.LINEAR_MIPMAP_LINEAR},Mt={[JE]:o.NEVER,[ix]:o.ALWAYS,[jE]:o.LESS,[ex]:o.LEQUAL,[$E]:o.EQUAL,[nx]:o.GEQUAL,[t1]:o.GREATER,[e1]:o.NOTEQUAL};function zt(F,A){if(A.type===qi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===oi||A.magFilter===Ed||A.magFilter===rc||A.magFilter===vs||A.minFilter===oi||A.minFilter===Ed||A.minFilter===rc||A.minFilter===vs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,Ot[A.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,Ot[A.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,Ot[A.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,jt[A.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,jt[A.minFilter]),A.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,Mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Hn||A.minFilter!==rc&&A.minFilter!==vs||A.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");o.texParameterf(F,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Me(F,A){let it=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",I),W(A));const bt=A.source;let xt=y.get(bt);xt===void 0&&(xt={},y.set(bt,xt));const Dt=L(A);if(Dt!==F.__cacheKey){xt[Dt]===void 0&&(xt[Dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),xt[Dt].usedTimes++;const Pt=xt[F.__cacheKey];Pt!==void 0&&(xt[F.__cacheKey].usedTimes--,Pt.usedTimes===0&&V(A)),F.__cacheKey=Dt,F.__webglTexture=xt[Dt].texture}return it}function ge(F,A,it){return Math.floor(Math.floor(F/it)/A)}function je(F,A,it,bt){const Dt=F.updateRanges;if(Dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,it,bt,A.data);else{Dt.sort((G,mt)=>G.start-mt.start);let Pt=0;for(let G=1;G<Dt.length;G++){const mt=Dt[Pt],pt=Dt[G],Lt=mt.start+mt.count,Rt=ge(pt.start,A.width,4),Ut=ge(mt.start,A.width,4);pt.start<=Lt+1&&Rt===Ut&&ge(pt.start+pt.count-1,A.width,4)===Rt?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++Pt,Dt[Pt]=pt)}Dt.length=Pt+1;const dt=i.getParameter(o.UNPACK_ROW_LENGTH),_t=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let G=0,mt=Dt.length;G<mt;G++){const pt=Dt[G],Lt=Math.floor(pt.start/4),Rt=Math.ceil(pt.count/4),Ut=Lt%A.width,Qt=Math.floor(Lt/A.width),te=Rt,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Ut,Qt,te,Tt,it,bt,A.data)}F.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,dt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function Ie(F,A,it){let bt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(bt=o.TEXTURE_3D);const xt=Me(F,A),Dt=A.source;i.bindTexture(bt,F.__webglTexture,o.TEXTURE0+it);const Pt=s.get(Dt);if(Dt.version!==Pt.__version||xt===!0){if(i.activeTexture(o.TEXTURE0+it),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Tt=Ce.getPrimaries(Ce.workingColorSpace),Wt=A.colorSpace===_s?null:Ce.getPrimaries(A.colorSpace),fe=A.colorSpace===_s||Tt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let _t=T(A.image,!1,l.maxTextureSize);_t=$t(A,_t);const Nt=c.convert(A.format,A.colorSpace),G=c.convert(A.type);let mt=U(A.internalFormat,Nt,G,A.normalized,A.colorSpace,A.isVideoTexture);zt(bt,A);let pt;const Lt=A.mipmaps,Rt=A.isVideoTexture!==!0,Ut=Pt.__version===void 0||xt===!0,Qt=Dt.dataReady,te=D(A,_t);if(A.isDepthTexture)mt=E(A.format===Ss,A.type),Ut&&(Rt?i.texStorage2D(o.TEXTURE_2D,1,mt,_t.width,_t.height):i.texImage2D(o.TEXTURE_2D,0,mt,_t.width,_t.height,0,Nt,G,null));else if(A.isDataTexture)if(Lt.length>0){Rt&&Ut&&i.texStorage2D(o.TEXTURE_2D,te,mt,Lt[0].width,Lt[0].height);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)pt=Lt[Tt],Rt?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Nt,G,pt.data):i.texImage2D(o.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,Nt,G,pt.data);A.generateMipmaps=!1}else Rt?(Ut&&i.texStorage2D(o.TEXTURE_2D,te,mt,_t.width,_t.height),Qt&&je(A,_t,Nt,G)):i.texImage2D(o.TEXTURE_2D,0,mt,_t.width,_t.height,0,Nt,G,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Rt&&Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,Lt[0].width,Lt[0].height,_t.depth);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)if(pt=Lt[Tt],A.format!==la)if(Nt!==null)if(Rt){if(Qt)if(A.layerUpdates.size>0){const fe=uS(pt.width,pt.height,A.format,A.type);for(const Vt of A.layerUpdates){const Ue=pt.data.subarray(Vt*fe/pt.data.BYTES_PER_ELEMENT,(Vt+1)*fe/pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Vt,pt.width,pt.height,1,Nt,Ue)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,_t.depth,Nt,pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,mt,pt.width,pt.height,_t.depth,0,pt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,_t.depth,Nt,G,pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,mt,pt.width,pt.height,_t.depth,0,Nt,G,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Rt&&Ut&&i.texStorage2D(o.TEXTURE_2D,te,mt,Lt[0].width,Lt[0].height);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)pt=Lt[Tt],A.format!==la?Nt!==null?Rt?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Nt,pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,pt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Nt,G,pt.data):i.texImage2D(o.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,Nt,G,pt.data)}else if(A.isDataArrayTexture)if(Rt){if(Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,_t.width,_t.height,_t.depth),Qt)if(A.layerUpdates.size>0){const Tt=uS(_t.width,_t.height,A.format,A.type);for(const Wt of A.layerUpdates){const fe=_t.data.subarray(Wt*Tt/_t.data.BYTES_PER_ELEMENT,(Wt+1)*Tt/_t.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Wt,_t.width,_t.height,1,Nt,G,fe)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Nt,G,_t.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,_t.width,_t.height,_t.depth,0,Nt,G,_t.data);else if(A.isData3DTexture)Rt?(Ut&&i.texStorage3D(o.TEXTURE_3D,te,mt,_t.width,_t.height,_t.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Nt,G,_t.data)):i.texImage3D(o.TEXTURE_3D,0,mt,_t.width,_t.height,_t.depth,0,Nt,G,_t.data);else if(A.isFramebufferTexture){if(Ut)if(Rt)i.texStorage2D(o.TEXTURE_2D,te,mt,_t.width,_t.height);else{let Tt=_t.width,Wt=_t.height;for(let fe=0;fe<te;fe++)i.texImage2D(o.TEXTURE_2D,fe,mt,Tt,Wt,0,Nt,G,null),Tt>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),_t.parentNode!==Tt){Tt.appendChild(_t),g.add(A),Tt.onpaint=Wt=>{const fe=Wt.changedElements;for(const Vt of g)fe.includes(Vt.image)&&(Vt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_t);else{const fe=o.RGBA,Vt=o.RGBA,Ue=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,fe,Vt,Ue,_t)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Rt&&Ut){const Tt=ae(Lt[0]);i.texStorage2D(o.TEXTURE_2D,te,mt,Tt.width,Tt.height)}for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)pt=Lt[Tt],Rt?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Nt,G,pt):i.texImage2D(o.TEXTURE_2D,Tt,mt,Nt,G,pt);A.generateMipmaps=!1}else if(Rt){if(Ut){const Tt=ae(_t);i.texStorage2D(o.TEXTURE_2D,te,mt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,G,_t)}else i.texImage2D(o.TEXTURE_2D,0,mt,Nt,G,_t);P(A)&&A.mipmapsAutoUpdate===!0&&w(bt),Pt.__version=Dt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ne(F,A,it){if(A.image.length!==6)return;const bt=Me(F,A),xt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+it);const Dt=s.get(xt);if(xt.version!==Dt.__version||bt===!0){i.activeTexture(o.TEXTURE0+it);const Pt=Ce.getPrimaries(Ce.workingColorSpace),dt=A.colorSpace===_s?null:Ce.getPrimaries(A.colorSpace),_t=A.colorSpace===_s||Pt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let Vt=0;Vt<6;Vt++)!Nt&&!G?mt[Vt]=T(A.image[Vt],!0,l.maxCubemapSize):mt[Vt]=G?A.image[Vt].image:A.image[Vt],mt[Vt]=$t(A,mt[Vt]);const pt=mt[0],Lt=c.convert(A.format,A.colorSpace),Rt=c.convert(A.type);let Ut=U(A.internalFormat,Lt,Rt,A.normalized,A.colorSpace);const Qt=A.isVideoTexture!==!0,te=Dt.__version===void 0||bt===!0,Tt=xt.dataReady;let Wt=D(A,pt);zt(o.TEXTURE_CUBE_MAP,A);let fe;if(A.isDepthTexture){if(Ut=E(A.format===Ss,A.type),te)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,pt.width,pt.height);else for(let Vt=0;Vt<6;Vt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,pt.width,pt.height,0,Lt,Rt,null)}else if(Nt){Qt&&te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ut,pt.width,pt.height);for(let Vt=0;Vt<6;Vt++){fe=mt[Vt].mipmaps;for(let Ue=0;Ue<fe.length;Ue++){const en=fe[Ue];A.format!==la?Lt!==null?Qt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue,0,0,en.width,en.height,Lt,en.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue,Ut,en.width,en.height,0,en.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue,0,0,en.width,en.height,Lt,Rt,en.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue,Ut,en.width,en.height,0,Lt,Rt,en.data)}}}else{if(fe=A.mipmaps,Qt&&te){fe.length>0&&Wt++;const Vt=ae(mt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ut,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(G){Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,mt[Vt].width,mt[Vt].height,Lt,Rt,mt[Vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,mt[Vt].width,mt[Vt].height,0,Lt,Rt,mt[Vt].data);for(let Ue=0;Ue<fe.length;Ue++){const li=fe[Ue].image[Vt].image;Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue+1,0,0,li.width,li.height,Lt,Rt,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue+1,Ut,li.width,li.height,0,Lt,Rt,li.data)}}else{Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Lt,Rt,mt[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,Lt,Rt,mt[Vt]);for(let Ue=0;Ue<fe.length;Ue++){const en=fe[Ue];Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue+1,0,0,Lt,Rt,en.image[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ue+1,Ut,Lt,Rt,en.image[Vt])}}}P(A)&&A.mipmapsAutoUpdate===!0&&w(o.TEXTURE_CUBE_MAP),Dt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ee(F,A,it,bt,xt,Dt){const Pt=c.convert(it.format,it.colorSpace),dt=c.convert(it.type),_t=U(it.internalFormat,Pt,dt,it.normalized,it.colorSpace),Nt=s.get(A),G=s.get(it);if(G.__renderTarget=A,!Nt.__hasExternalTextures){const mt=Math.max(1,A.width>>Dt),pt=Math.max(1,A.height>>Dt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,Dt,_t,mt,pt,A.depth,0,Pt,dt,null):i.texImage2D(xt,Dt,_t,mt,pt,0,Pt,dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,F),Ft(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,xt,G.__webglTexture,0,ke(A)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,xt,G.__webglTexture,Dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(F,A,it){if(o.bindRenderbuffer(o.RENDERBUFFER,F),A.depthBuffer){const bt=A.depthTexture,xt=bt&&bt.isDepthTexture?bt.type:null,Dt=E(A.stencilBuffer,xt),Pt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ft(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(A),Dt,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(A),Dt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pt,o.RENDERBUFFER,F)}else{const bt=A.textures;for(let xt=0;xt<bt.length;xt++){const Dt=bt[xt],Pt=c.convert(Dt.format,Dt.colorSpace),dt=c.convert(Dt.type),_t=U(Dt.internalFormat,Pt,dt,Dt.normalized,Dt.colorSpace);Ft(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(A),_t,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(A),_t,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_t,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $e(F,A,it){const bt=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xt=s.get(A.depthTexture);xt.__renderTarget=A;const Dt=bt?A.depthTexture.image[0]:A.depthTexture.image;(!xt.__webglTexture||Dt.width!==A.width||Dt.height!==A.height)&&(Dt.width=A.width,Dt.height=A.height,A.depthTexture.needsUpdate=!0),bt?Et(A.depthTexture,0):tt(A.depthTexture,0);const Pt=xt.__webglTexture,dt=ke(A),_t=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+it:o.TEXTURE_2D,Nt=A.depthTexture.format===Ss?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ms)Ft(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,_t,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,_t,Pt,0);else if(A.depthTexture.format===Ss)Ft(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,_t,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,_t,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(F){const A=s.get(F),it=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const bt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),bt){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,bt.removeEventListener("dispose",xt)};bt.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=bt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(it)for(let bt=0;bt<6;bt++)$e(A.__webglFramebuffer[bt],F,bt);else F.texture.mipmaps.length>0?$e(A.__webglFramebuffer[0],F,0):$e(A.__webglFramebuffer,F,0);else if(it){A.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[bt]),A.__webglDepthbuffer[bt]===void 0)A.__webglDepthbuffer[bt]=o.createRenderbuffer(),fn(A.__webglDepthbuffer[bt],F,!1);else{const xt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}}else if(F.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),fn(A.__webglDepthbuffer,F,!1);else{const xt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nn(F,A,it){const bt=s.get(F);A!==void 0&&ee(bt.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&hn(F)}function Ln(F){const A=F.texture,it=s.get(F),bt=s.get(A);F.addEventListener("dispose",J),W(F);const xt=F.textures,Dt=F.isWebGLCubeRenderTarget===!0,Pt=xt.length>1;if(Pt||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=A.version,h.memory.textures++),Dt){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let _t=0;_t<A.mipmaps.length;_t++)it.__webglFramebuffer[dt][_t]=o.createFramebuffer()}else it.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(A.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)it.__webglFramebuffer[dt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Pt)for(let dt=0,_t=xt.length;dt<_t;dt++){const Nt=s.get(xt[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(F.samples>0&&Ft(F)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){const _t=xt[dt];it.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);const Nt=c.convert(_t.format,_t.colorSpace),G=c.convert(_t.type),mt=U(_t.internalFormat,Nt,G,_t.normalized,_t.colorSpace,F.isXRRenderTarget===!0),pt=ke(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,mt,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(it.__webglDepthRenderbuffer,F,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Dt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),zt(o.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)ee(it.__webglFramebuffer[dt][_t],F,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else ee(it.__webglFramebuffer[dt],F,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);P(A)?w(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Pt){for(let dt=0,_t=xt.length;dt<_t;dt++){const Nt=xt[dt],G=s.get(Nt);let mt=o.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,G.__webglTexture),zt(mt,Nt),ee(it.__webglFramebuffer,F,Nt,o.COLOR_ATTACHMENT0+dt,mt,0),P(Nt)&&w(mt)}i.unbindTexture()}else{let dt=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(dt,bt.__webglTexture),zt(dt,A),A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)ee(it.__webglFramebuffer[_t],F,A,o.COLOR_ATTACHMENT0,dt,_t);else ee(it.__webglFramebuffer,F,A,o.COLOR_ATTACHMENT0,dt,0);P(A)?w(dt):A.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}F.depthBuffer&&hn(F)}function Y(F){const A=F.textures;for(let it=0,bt=A.length;it<bt;it++){const xt=A[it];if(P(xt)&&xt.mipmapsAutoUpdate===!0){const Dt=O(F),Pt=s.get(xt).__webglTexture;i.bindTexture(Dt,Pt),w(Dt),i.unbindTexture()}}}const Gn=[];function Be(F){if(F.samples>0){if(Ft(F)===!1){const A=F.textures,it=F.width,bt=F.height;let xt=o.COLOR_BUFFER_BIT;const Dt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=s.get(F),dt=A.length>1;if(dt)for(let Nt=0;Nt<A.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Nt]);const G=s.get(A[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,G,0)}o.blitFramebuffer(0,0,it,bt,0,0,it,bt,xt,o.NEAREST),m===!0&&(Gn.length=0,Gn.push(o.COLOR_ATTACHMENT0+Nt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Gn.push(Dt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Gn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<A.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Nt]);const G=s.get(A[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,G,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&m){const A=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ke(F){return Math.min(l.maxSamples,F.samples)}function Ft(F){const A=s.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function We(F){const A=h.render.frame;S.get(F)!==A&&(S.set(F,A),F.update())}function $t(F,A){const it=F.colorSpace,bt=F.format,xt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||it!==zc&&it!==_s&&(Ce.getTransfer(it)===Xe?(bt!==la||xt!==Si)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",it)),A}function ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=Gt,this.resetTextureUnits=K,this.getTextureUnits=ct,this.setTextureUnits=At,this.setTexture2D=tt,this.setTexture2DArray=gt,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=Nn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ft,this.dispose=et}function L3(o,t){function i(s,l=_s){let c;const h=Ce.getTransfer(l);if(s===Si)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Qp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===JS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===jS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===KS)return o.BYTE;if(s===QS)return o.SHORT;if(s===Ll)return o.UNSIGNED_SHORT;if(s===Zp)return o.INT;if(s===ca)return o.UNSIGNED_INT;if(s===qi)return o.FLOAT;if(s===fa)return o.HALF_FLOAT;if(s===$S)return o.ALPHA;if(s===tx)return o.RGB;if(s===la)return o.RGBA;if(s===Ms)return o.DEPTH_COMPONENT;if(s===Ss)return o.DEPTH_STENCIL;if(s===Jp)return o.RED;if(s===jp)return o.RED_INTEGER;if(s===Js)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===tm)return o.RGBA_INTEGER;if(s===Nc||s===Lc||s===Uc||s===Oc)if(h===Xe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Nc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Nc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===op||s===lp||s===up||s===cp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===lp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===up)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===cp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fp||s===hp||s===dp||s===pp||s===mp||s===Ic||s===gp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===fp||s===hp)return h===Xe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===dp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===pp)return c.COMPRESSED_R11_EAC;if(s===mp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Ic)return c.COMPRESSED_RG11_EAC;if(s===gp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===_p||s===vp||s===Sp||s===xp||s===Mp||s===yp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===_p)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===vp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Sp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===yp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ep)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Tp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===bp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ap)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Rp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Cp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===wp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Np||s===Lp||s===Up)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Np)return h===Xe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Lp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Op||s===Pp||s===Fc||s===Ip)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Op)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Pp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ip)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const U3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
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

}`;class P3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new px(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new js({vertexShader:U3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new rn(new mo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I3 extends $s{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,S=null,g=null,_=null,y=null,b=null;const N=typeof XRWebGLBinding<"u",M=new P3,x={},T=i.getContextAttributes();let P=null,w=null;const O=[],U=[],E=new xe;let D=null,W=null;const z=new Li;z.viewport=new on;const I=new Li;I.viewport=new on;const J=[z,I],ot=new Y1;let H=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let tt=O[L];return tt===void 0&&(tt=new Ld,O[L]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(L){let tt=O[L];return tt===void 0&&(tt=new Ld,O[L]=tt),tt.getGripSpace()},this.getHand=function(L){let tt=O[L];return tt===void 0&&(tt=new Ld,O[L]=tt),tt.getHandSpace()};function q(L){const tt=U.indexOf(L.inputSource);if(tt===-1)return;const gt=O[tt];gt!==void 0&&(gt.update(L.inputSource,L.frame,p||h),gt.dispatchEvent({type:L.type,data:L.inputSource}))}function V(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",ft);for(let L=0;L<O.length;L++){const tt=U[L];tt!==null&&(U[L]=null,O[L].disconnect(tt))}H=null,et=null,M.reset();for(const L in x)delete x[L];if(t.setRenderTarget(P),y=null,_=null,g=null,l=null,w=null,Gt.stop(),s.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),W!==null){const L=W.camera;L.fov=W.fov,L.zoom=W.zoom,L.updateProjectionMatrix(),W=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){c=L,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(L){p=L},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return g===null&&N&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(P=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",V),l.addEventListener("inputsourceschange",ft),T.xrCompatible!==!0&&await i.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(E),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,yt=null,Et=null;T.depth&&(Et=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=T.stencil?Ss:Ms,yt=T.stencil?ho:ca);const Ot={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:c};g=this.getBinding(),_=g.createProjectionLayer(Ot),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),w=new ua(_.textureWidth,_.textureHeight,{format:la,type:Si,depthTexture:new po(_.textureWidth,_.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const gt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,gt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new ua(y.framebufferWidth,y.framebufferHeight,{format:la,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),Gt.setContext(l),Gt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(L){for(let tt=0;tt<L.removed.length;tt++){const gt=L.removed[tt],yt=U.indexOf(gt);yt>=0&&(U[yt]=null,O[yt].disconnect(gt))}for(let tt=0;tt<L.added.length;tt++){const gt=L.added[tt];let yt=U.indexOf(gt);if(yt===-1){for(let Ot=0;Ot<O.length;Ot++)if(Ot>=U.length){U.push(gt),yt=Ot;break}else if(U[Ot]===null){U[Ot]=gt,yt=Ot;break}if(yt===-1)break}const Et=O[yt];Et&&Et.connect(gt)}}function Z(L,tt){tt===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(tt.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let tt=L.near,gt=L.far;M.texture!==null&&(M.depthNear>0&&(tt=M.depthNear),M.depthFar>0&&(gt=M.depthFar)),ot.near=I.near=z.near=tt,ot.far=I.far=z.far=gt,(H!==ot.near||et!==ot.far)&&(l.updateRenderState({depthNear:ot.near,depthFar:ot.far}),H=ot.near,et=ot.far),ot.layers.mask=L.layers.mask|6,z.layers.mask=ot.layers.mask&-5,I.layers.mask=ot.layers.mask&-3;const yt=L.parent,Et=ot.cameras;Z(ot,yt);for(let Ot=0;Ot<Et.length;Ot++)Z(Et[Ot],yt);ot.projectionMatrix.copy(z.projectionMatrix),ot.projectionMatrixInverse.copy(z.projectionMatrixInverse),W===null&&L.isPerspectiveCamera&&(W={camera:L,fov:L.fov,zoom:L.zoom}),K(L,ot,yt)};function K(L,tt,gt){gt===null?L.matrix.copy(tt.matrixWorld):(L.matrix.copy(gt.matrixWorld),L.matrix.invert(),L.matrix.multiply(tt.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(tt.projectionMatrix),L.projectionMatrixInverse.copy(tt.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Fp*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(L){m=L,_!==null&&(_.fixedFoveation=L),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=L)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ot)},this.getCameraTexture=function(L){return x[L]};let ct=null;function At(L,tt){if(S=tt.getViewerPose(p||h),b=tt,S!==null){const gt=S.views;y!==null&&(t.setRenderTargetFramebuffer(w,y.framebuffer),t.setRenderTarget(w));let yt=!1;gt.length!==ot.cameras.length&&(ot.cameras.length=0,yt=!0);for(let Mt=0;Mt<gt.length;Mt++){const zt=gt[Mt];let Me=null;if(y!==null)Me=y.getViewport(zt);else{const je=g.getViewSubImage(_,zt);Me=je.viewport,Mt===0&&(t.setRenderTargetTextures(w,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(w))}let ge=J[Mt];ge===void 0&&(ge=new Li,ge.layers.enable(Mt),ge.viewport=new on,J[Mt]=ge),ge.matrix.fromArray(zt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(zt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Me.x,Me.y,Me.width,Me.height),Mt===0&&(ot.matrix.copy(ge.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),yt===!0&&ot.cameras.push(ge)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&N){g=s.getBinding();const Mt=g.getDepthInformation(gt[0]);Mt&&Mt.isValid&&Mt.texture&&M.init(Mt,l.renderState)}if(Et&&Et.includes("camera-access")&&N){t.state.unbindTexture(),g=s.getBinding();for(let Mt=0;Mt<gt.length;Mt++){const zt=gt[Mt].camera;if(zt){let Me=x[zt];Me||(Me=new px,x[zt]=Me);const ge=g.getCameraImage(zt);Me.sourceTexture=ge}}}}for(let gt=0;gt<O.length;gt++){const yt=U[gt],Et=O[gt];yt!==null&&Et!==void 0&&Et.update(yt,tt,p||h)}ct&&ct(L,tt),tt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:tt}),b=null}const Gt=new xx;Gt.setAnimationLoop(At),this.setAnimationLoop=function(L){ct=L},this.dispose=function(){}}}const F3=new Ye,Dx=new ue;Dx.set(-1,0,0,0,1,0,0,0,1);function B3(o,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,mx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,T,P,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(M,x):x.isMeshLambertMaterial?(c(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),S(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(M,x),_(M,x),x.isMeshPhysicalMaterial&&y(M,x,w)):x.isMeshMatcapMaterial?(c(M,x),b(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),N(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?m(M,x,T,P):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Jn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Jn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const T=t.get(x),P=T.envMap,w=T.envMapRotation;P&&(M.envMap.value=P,M.envMapRotation.value.setFromMatrix4(F3.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Dx),M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,T,P){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*T,M.scale.value=P*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function S(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function y(M,x,T){M.ior.value=x.ior,x.diffuseRoughness>0&&(M.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=x.diffuseRoughnessMap,i(x.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.retroreflectivity>0&&(M.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=T.texture,M.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function N(M,x){const T=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(T.matrixWorld),M.nearDistance.value=T.shadow.camera.near,M.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function z3(o,t,i,s){let l={},c={};function h(T,P){const w=P.program;s.uniformBlockBinding(T,w,l[T.id])}function d(T,P){let w=l[T.id];w===void 0&&(b(T),w=m(T),l[T.id]=w,T.addEventListener("dispose",M));const O=P.program;s.updateUBOMapping(T,O);const U=t.render.frame;c[T.id]!==U&&(p(T),c[T.id]=U)}function m(T){const P=o.createBuffer(),w=T.__size,O=T.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,w,O),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function p(T){const P=l[T.id],w=T.uniforms,O=T.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let U=0,E=w.length;U<E;U++){const D=w[U];if(Array.isArray(D))for(let W=0,z=D.length;W<z;W++)S(D[W],U,W,O);else S(D,U,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(T,P,w,O){if(_(T,P,w,O)===!0){const U=T.__offset,E=T.value;if(Array.isArray(E)){let D=0;for(let W=0;W<E.length;W++){const z=E[W],I=N(z,!0);g(z,T.__data,D),D+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,T.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,U,T.__data)}}function g(T,P,w){typeof T=="number"||typeof T=="boolean"?P[w]=T:T.isMatrix3?(P[w]=T.elements[0],P[w+1]=T.elements[1],P[w+2]=T.elements[2],P[w+3]=0,P[w+4]=T.elements[3],P[w+5]=T.elements[4],P[w+6]=T.elements[5],P[w+7]=0,P[w+8]=T.elements[6],P[w+9]=T.elements[7],P[w+10]=T.elements[8],P[w+11]=0):ArrayBuffer.isView(T)?P.set(T.subarray(0,P.length-w),w):T.toArray(P,w)}function _(T,P,w,O){const U=T.value,E=P+"_"+w;if(Array.isArray(U)){O[E]===void 0&&(O[E]=[]);const D=O[E];let W=!1;for(let z=0;z<U.length;z++)y(U[z],D,z)===!0&&(W=!0);return W}return y(U,O,E)}function y(T,P,w){if(P[w]===void 0)return typeof T=="number"||typeof T=="boolean"?P[w]=T:ArrayBuffer.isView(T)?P[w]=T.slice():P[w]=T.clone(),!0;{const O=P[w];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return P[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(O.equals(T)===!1)return O.copy(T),!0}}return!1}function b(T){const P=T.uniforms;let w=0;const O=16;for(let E=0,D=P.length;E<D;E++){const W=Array.isArray(P[E])?P[E]:[P[E]];for(let z=0,I=W.length;z<I;z++){const J=W[z],ot=Array.isArray(J.value)?J.value:[J.value],H=Array.isArray(P[E])||Array.isArray(J.value);let et=w;for(let V=0,ft=ot.length;V<ft;V++){const Z=ot[V],K=N(Z,H),ct=w%O,At=ct%K.boundary,Gt=ct+At;w+=At,Gt!==0&&O-Gt<K.storage&&(w+=O-Gt),V===0&&(et=w),w+=K.storage}const q=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new q((w-et)/Float32Array.BYTES_PER_ELEMENT),J.__offset=et}}const U=w%O;return U>0&&(w+=O-U),T.__size=w,T.__cache={},this}function N(T,P){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",T),P===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function M(T){const P=T.target;P.removeEventListener("dispose",M),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function x(){for(const T in l)o.deleteBuffer(l[T]);l={},c={}}return{bind:h,update:d,dispose:x}}const H3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function G3(){return ra===null&&(ra=new cx(H3,16,16,Js,fa),ra.name="DFG_LUT",ra.minFilter=oi,ra.magFilter=oi,ra.wrapS=La,ra.wrapT=La,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class V3{constructor(t={}){const{canvas:i=a1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:y=Si}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const N=y,M=new Set([tm,$p,jp]),x=new Set([Si,ca,Ll,ho,Kp,Qp]),T=new Uint32Array(4),P=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let O=null,U=null;const E=[],D=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let I=!1,J=null,ot=null,H=null,et=null;this._outputColorSpace=ri;let q=0,V=0,ft=null,Z=-1,K=null;const ct=new on,At=new on;let Gt=null;const L=new le(0);let tt=0,gt=i.width,yt=i.height,Et=1,Ot=null,jt=null;const Mt=new on(0,0,gt,yt),zt=new on(0,0,gt,yt);let Me=!1;const ge=new Ol,je=new sm;let Ie=!1,Ne=!1;const ee=new Ye,fn=new lt,$e=new on,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function Ln(){return ft===null?Et:1}let Y=s;function Gn(C,X){return i.getContext(C,X)}let Be,ke,Ft,We,$t,ae,F,A,it,bt,xt,Dt,Pt,dt,_t,Nt,G,mt,pt,Lt,Rt,Ut,Qt;try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:S,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wp}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",fe,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),Y===null){const X="webgl2";if(Y=Gn(X,C),Y===null)throw Gn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(C){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),Le("WebGLRenderer: "+C.message),C}function te(){Be=new WA(Y),Be.init(),Rt=new L3(Y,Be),ke=new OA(Y,Be,t,Rt),Ft=new D3(Y,Be),ke.reversedDepthBuffer&&_&&Ft.buffers.depth.setReversed(!0),ot=Y.createFramebuffer(),H=Y.createFramebuffer(),et=Y.createFramebuffer(),We=new ZA(Y),$t=new g3,ae=new N3(Y,Be,Ft,$t,ke,Rt,We),F=new kA(z),A=new Q1(Y),Ut=new LA(Y,A),it=new qA(Y,A,We,Ut),bt=new QA(Y,it,A,Ut,We),mt=new KA(Y,ke,ae),_t=new PA($t),xt=new m3(z,F,Be,ke,Ut,_t),Dt=new B3(z,$t),Pt=new v3,dt=new T3(Be),G=new NA(z,F,Ft,bt,b,m),Nt=new w3(z,bt,ke),Qt=new z3(Y,We,ke,Ft),pt=new UA(Y,Be,We),Lt=new YA(Y,Be,We),We.programs=xt.programs,z.capabilities=ke,z.extensions=Be,z.properties=$t,z.renderLists=Pt,z.shadowMap=Nt,z.state=Ft,z.info=We}N!==Si&&(W=new jA(N,i.width,i.height,d,l,c));const Tt=new I3(z,Y);this.xr=Tt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(C){C!==void 0&&(Et=C,this.setSize(gt,yt,!1))},this.getSize=function(C){return C.set(gt,yt)},this.setSize=function(C,X,ht=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=C,yt=X,i.width=Math.floor(C*Et),i.height=Math.floor(X*Et),ht===!0&&(i.style.width=C+"px",i.style.height=X+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(gt*Et,yt*Et).floor()},this.setDrawingBufferSize=function(C,X,ht){gt=C,yt=X,Et=ht,i.width=Math.floor(C*ht),i.height=Math.floor(X*ht),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(N===Si){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ct)},this.getViewport=function(C){return C.copy(Mt)},this.setViewport=function(C,X,ht,at){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,X,ht,at),Ft.viewport(ct.copy(Mt).multiplyScalar(Ln()).round())},this.getScissor=function(C){return C.copy(zt)},this.setScissor=function(C,X,ht,at){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,X,ht,at),Ft.scissor(At.copy(zt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){Ft.setScissorTest(Me=C)},this.setOpaqueSort=function(C){Ot=C},this.setTransparentSort=function(C){jt=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ht=!0){let at=0;if(C){let st=!1;if(ft!==null){const Ct=ft.texture.format;st=M.has(Ct)}if(st){const Ct=ft.texture.type,kt=x.has(Ct),wt=G.getClearColor(),Bt=G.getClearAlpha(),Yt=wt.r,ne=wt.g,he=wt.b;kt?(T[0]=Yt,T[1]=ne,T[2]=he,T[3]=Bt,Y.clearBufferuiv(Y.COLOR,0,T)):(P[0]=Yt,P[1]=ne,P[2]=he,P[3]=Bt,Y.clearBufferiv(Y.COLOR,0,P))}else at|=Y.COLOR_BUFFER_BIT}X&&(at|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(at|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&Y.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),J=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),G.dispose(),Pt.dispose(),dt.dispose(),ae.dispose(),$t.dispose(),F.dispose(),bt.dispose(),it.dispose(),Ut.dispose(),Qt.dispose(),xt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ia),Tt.removeEventListener("sessionend",Mo),ha.stop()};function Wt(C){C.preventDefault(),Pv("WebGLRenderer: Context Lost."),I=!0}function fe(){Pv("WebGLRenderer: Context Restored."),I=!1;const C=We.autoReset,X=Nt.enabled,ht=Nt.autoUpdate,at=Nt.needsUpdate,st=Nt.type;te(),We.autoReset=C,Nt.enabled=X,Nt.autoUpdate=ht,Nt.needsUpdate=at,Nt.type=st}function Vt(C){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ue(C){const X=C.target;X.removeEventListener("dispose",Ue),en(X)}function en(C){li(C),$t.remove(C)}function li(C){const X=$t.get(C).programs;X!==void 0&&(X.forEach(function(ht){xt.releaseProgram(ht)}),C.isShaderMaterial&&xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ht,at,st,Ct){X===null&&(X=hn);const kt=st.isMesh&&st.matrixWorld.determinantAffine()<0,wt=zl(C,X,ht,at,st);Ft.setMaterial(at,kt);let Bt=ht.index,Yt=1;if(at.wireframe===!0){if(Bt=it.getWireframeAttribute(ht),Bt===void 0)return;Yt=2}const ne=ht.drawRange,he=ht.attributes.position;let It=ne.start*Yt,ve=(ne.start+ne.count)*Yt;Ct!==null&&(It=Math.max(It,Ct.start*Yt),ve=Math.min(ve,(Ct.start+Ct.count)*Yt)),Bt!==null?(It=Math.max(It,0),ve=Math.min(ve,Bt.count)):he!=null&&(It=Math.max(It,0),ve=Math.min(ve,he.count));const nn=ve-It;if(nn<0||nn===1/0)return;Ut.setup(st,at,wt,ht,Bt);let ze,Re=pt;if(Bt!==null&&(ze=A.get(Bt),Re=Lt,Re.setIndex(ze)),st.isMesh)at.wireframe===!0?(Ft.setLineWidth(at.wireframeLinewidth*Ln()),Re.setMode(Y.LINES)):Re.setMode(Y.TRIANGLES);else if(st.isLine){let an=at.linewidth;an===void 0&&(an=1),Ft.setLineWidth(an*Ln()),st.isLineSegments?Re.setMode(Y.LINES):st.isLineLoop?Re.setMode(Y.LINE_LOOP):Re.setMode(Y.LINE_STRIP)}else st.isPoints?Re.setMode(Y.POINTS):st.isSprite&&Re.setMode(Y.TRIANGLES);if(st.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Re.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const an=st._multiDrawStarts,Zt=st._multiDrawCounts,bn=st._multiDrawCount,we=Bt?A.get(Bt).bytesPerElement:1,da=$t.get(at).currentProgram.getUniforms();for(let se=0;se<bn;se++)da.setValue(Y,"_gl_DrawID",se),Re.render(an[se]/we,Zt[se])}else if(st.isInstancedMesh)Re.renderInstances(It,nn,st.count);else if(ht.isInstancedBufferGeometry){const an=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Zt=Math.min(ht.instanceCount,an);Re.renderInstances(It,nn,Zt)}else Re.render(It,nn)};function Ts(C,X,ht,at){J!==null&&C.isNodeMaterial&&J.setObject(at,C),Ie===!0&&_t.setState(C,ht,!1),C.transparent===!0&&C.side===Wi&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,Ba(C,X,at),C.side=xs,C.needsUpdate=!0,Ba(C,X,at),C.side=Wi):Ba(C,X,at)}this.compile=function(C,X,ht=null){ht===null&&(ht=C),J!==null&&J.renderStart(C,X,ht),U=dt.get(ht),U.init(X),D.push(U),ht.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(U.pushLight(st),st.castShadow&&U.pushShadow(st))}),C!==ht&&C.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(U.pushLight(st),st.castShadow&&U.pushShadow(st))}),U.setupLights(),J!==null&&J.updateLights(U.state.lightsArray),Ne=this.localClippingEnabled,Ie=_t.init(this.clippingPlanes,Ne),Ie===!0&&_t.setGlobalState(this.clippingPlanes,X),J!==null&&Nt.render(U.state.shadowsArray,ht,X);const at=new Set;return C.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ct=st.material;if(Ct)if(Array.isArray(Ct))for(let kt=0;kt<Ct.length;kt++){const wt=Ct[kt];Ts(wt,ht,X,st),at.add(wt)}else Ts(Ct,ht,X,st),at.add(Ct)}),U=D.pop(),J!==null&&J.renderEnd(),at},this.compileAsync=function(C,X,ht=null){const at=this.compile(C,X,ht);return new Promise(st=>{function Ct(){if(at.forEach(function(kt){const Bt=$t.get(kt).currentProgram;(Bt===void 0||Bt.isReady())&&at.delete(kt)}),at.size===0){st(C);return}setTimeout(Ct,10)}Be.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Oi=null;function er(C){Oi&&Oi(C)}function Ia(){ha.stop()}function Mo(){ha.start()}const ha=new xx;ha.setAnimationLoop(er),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(C){Oi=C,Tt.setAnimationLoop(C),C===null?ha.stop():ha.start()},Tt.addEventListener("sessionstart",Ia),Tt.addEventListener("sessionend",Mo),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;J!==null&&J.renderStart(C,X);const ht=Tt.enabled===!0&&Tt.isPresenting===!0,at=W!==null&&(ft===null||ht)&&W.begin(z,ft);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(X),X=Tt.getCamera()),C.isScene===!0&&C.onBeforeRender(z,C,X,ft),U=dt.get(C,D.length),U.init(X),U.state.textureUnits=ae.getTextureUnits(),D.push(U),ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?je.setFromArrayCamera(X):ge.setFromProjectionMatrix(ee,Yi,X.reversedDepth),Ne=this.localClippingEnabled,Ie=_t.init(this.clippingPlanes,Ne),O=Pt.get(C,E.length),O.init(),E.push(O),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const kt=z.xr.getDepthSensingMesh();kt!==null&&nr(kt,X,-1/0,z.sortObjects)}nr(C,X,0,z.sortObjects),O.finish(),J!==null&&J.updateLights(U.state.lightsArray),z.sortObjects===!0&&O.sort(Ot,jt),Nn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Nn&&G.addToRenderList(O,C),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&_t.beginShadows();const st=U.state.shadowsArray;if(Nt.render(st,C,X),Ie===!0&&_t.endShadows(),(at&&W.hasRenderPass())===!1){const kt=O.opaque,wt=O.transmissive;if(U.setupLights(),X.isArrayCamera){const Bt=X.cameras;if(wt.length>0)for(let Yt=0,ne=Bt.length;Yt<ne;Yt++){const he=Bt[Yt];Fa(kt,wt,C,he)}Nn&&G.render(C);for(let Yt=0,ne=Bt.length;Yt<ne;Yt++){const he=Bt[Yt];ir(O,C,he,he.viewport)}}else wt.length>0&&Fa(kt,wt,C,X),Nn&&G.render(C),ir(O,C,X)}ft!==null&&V===0&&(ae.updateMultisampleRenderTarget(ft),ae.updateRenderTargetMipmap(ft)),at&&W.end(z),C.isScene===!0&&C.onAfterRender(z,C,X),Ut.resetDefaultState(),Z=-1,K=null,D.pop(),D.length>0?(U=D[D.length-1],ae.setTextureUnits(U.state.textureUnits),Ie===!0&&_t.setGlobalState(z.clippingPlanes,U.state.camera)):U=null,E.pop(),E.length>0?O=E[E.length-1]:O=null,J!==null&&J.renderEnd()};function nr(C,X,ht,at){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)U.pushLight(C),C.castShadow&&U.pushShadow(C);else if(C.isSprite){const kt=X.isArrayCamera?je:ge;if(!C.frustumCulled||C.intersectsFrustum(kt)){at&&$e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);const wt=bt.update(C),Bt=C.material;Bt.visible&&O.push(C,wt,Bt,ht,$e.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const kt=X.isArrayCamera?je:ge;if(!C.frustumCulled||C.intersectsFrustum(kt)){const wt=bt.update(C),Bt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$e.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),$e.copy(wt.boundingSphere.center)),$e.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(Bt)){const Yt=wt.groups;for(let ne=0,he=Yt.length;ne<he;ne++){const It=Yt[ne],ve=Bt[It.materialIndex];ve&&ve.visible&&O.push(C,wt,ve,ht,$e.z,It,X)}}else Bt.visible&&O.push(C,wt,Bt,ht,$e.z,null,X)}}}const Ct=C.children;for(let kt=0,wt=Ct.length;kt<wt;kt++)nr(Ct[kt],X,ht,at)}function ir(C,X,ht,at){const{opaque:st,transmissive:Ct,transparent:kt}=C;U.setupLightsView(ht),Ie===!0&&_t.setGlobalState(z.clippingPlanes,ht),at&&Ft.viewport(ct.copy(at)),st.length>0&&ar(st,X,ht),Ct.length>0&&ar(Ct,X,ht),kt.length>0&&ar(kt,X,ht),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Fa(C,X,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[at.id]===void 0){const It=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[at.id]=new ua(1,1,{generateMipmaps:!0,type:It?fa:Si,minFilter:vs,samples:Math.max(4,ke.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ct=U.state.transmissionRenderTarget[at.id],kt=at.viewport||ct;Ct.setSize(kt.z*z.transmissionResolutionScale,kt.w*z.transmissionResolutionScale);const wt=z.getRenderTarget(),Bt=z.getActiveCubeFace(),Yt=z.getActiveMipmapLevel();z.setRenderTarget(Ct),z.getClearColor(L),tt=z.getClearAlpha(),tt<1&&z.setClearColor(16777215,.5),z.clear(),Nn&&G.render(ht);const ne=z.toneMapping;z.toneMapping=Ua;const he=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),U.setupLightsView(at),Ie===!0&&_t.setGlobalState(z.clippingPlanes,at),ar(C,ht,at),ae.updateMultisampleRenderTarget(Ct),ae.updateRenderTargetMipmap(Ct),Be.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ve=0,nn=X.length;ve<nn;ve++){const ze=X[ve],{object:Re,geometry:an,material:Zt,group:bn}=ze;if(Zt.side===Wi&&Re.layers.test(at.layers)){const we=Zt.side;Zt.side=Jn,Zt.needsUpdate=!0,yo(Re,ht,at,an,Zt,bn),Zt.side=we,Zt.needsUpdate=!0,It=!0}}It===!0&&(ae.updateMultisampleRenderTarget(Ct),ae.updateRenderTargetMipmap(Ct))}z.setRenderTarget(wt,Bt,Yt),z.setClearColor(L,tt),he!==void 0&&(at.viewport=he),z.toneMapping=ne}function ar(C,X,ht){const at=X.isScene===!0?X.overrideMaterial:null;for(let st=0,Ct=C.length;st<Ct;st++){const kt=C[st],{object:wt,geometry:Bt,group:Yt}=kt;let ne=kt.material;ne.allowOverride===!0&&at!==null&&(ne=at),wt.layers.test(ht.layers)&&yo(wt,X,ht,Bt,ne,Yt)}}function yo(C,X,ht,at,st,Ct){J!==null&&st.isNodeMaterial&&J.setObject(C,st),C.onBeforeRender(z,X,ht,at,st,Ct),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),st.onBeforeRender(z,X,ht,at,C,Ct),st.transparent===!0&&st.side===Wi&&st.forceSinglePass===!1?(st.side=Jn,st.needsUpdate=!0,z.renderBufferDirect(ht,X,at,st,C,Ct),st.side=xs,st.needsUpdate=!0,z.renderBufferDirect(ht,X,at,st,C,Ct),st.side=Wi):z.renderBufferDirect(ht,X,at,st,C,Ct),C.onAfterRender(z,X,ht,at,st,Ct)}function Eo(C){let X=0;for(const ht of C)ht.texture!==null&&X++;return X}function Ba(C,X,ht){X.isScene!==!0&&(X=hn);const at=$t.get(C),st=U.state.lights,Ct=U.state.shadowsArray,kt=st.state.version,wt=xt.getParameters(C,st.state,Ct,X,ht,U.state.lightProbeGridArray),Bt=xt.getProgramCacheKey(wt);let Yt=at.programs;at.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,at.fog=X.fog;const ne=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;at.envMap=F.get(C.envMap||at.environment,ne),at.envMapRotation=at.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",Ue),Yt=new Map,at.programs=Yt,at.programVariants=new Map);let he=Yt.get(Bt);if(he!==void 0){if(at.currentProgram===he&&at.lightsStateVersion===kt)return bo(C,wt),he}else wt.uniforms=xt.getUniforms(C),J!==null&&C.isNodeMaterial&&J.build(C,ht,wt),C.onBeforeCompile(wt,z),he=xt.acquireProgram(wt,Bt),Yt.set(Bt,he),at.uniforms=wt.uniforms;const It=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=_t.uniform),bo(C,wt),at.needsLights=xn(C),at.lightsStateVersion=kt,at.needsLights&&(It.ambientLightColor.value=st.state.ambient,It.lightProbe.value=st.state.probe,It.sunLights.value=st.state.sun,It.sunLightShadows.value=st.state.sunShadow,It.directionalLights.value=st.state.directional,It.directionalLightShadows.value=st.state.directionalShadow,It.spotLights.value=st.state.spot,It.spotLightShadows.value=st.state.spotShadow,It.rectAreaLights.value=st.state.rectArea,It.ltc_1.value=st.state.rectAreaLTC1,It.ltc_2.value=st.state.rectAreaLTC2,It.pointLights.value=st.state.point,It.pointLightShadows.value=st.state.pointShadow,It.hemisphereLights.value=st.state.hemi,It.sunShadowMatrix.value=st.state.sunShadowMatrix,It.sunShadowCascade.value=st.state.sunShadowCascade,It.directionalShadowMatrix.value=st.state.directionalShadowMatrix,It.spotLightMatrix.value=st.state.spotLightMatrix,It.spotLightMap.value=st.state.spotLightMap,It.pointShadowMatrix.value=st.state.pointShadowMatrix),at.numLightProbeGrids=Eo(U.state.lightProbeGridArray),at.currentProgram=he,at.uniformsList=null,he}function To(C,X,ht,at,st){const Ct=$t.get(C),kt=Ct.currentProgram.id+","+at+","+st;let wt=Ct.programVariants.get(kt);return wt===void 0?(wt=Ba(C,X,ht),Ct.programVariants.set(kt,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=at,Ct.toneMapping=st),wt}function sr(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Pc.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function bo(C,X){const ht=$t.get(C);ht.outputColorSpace=X.outputColorSpace,ht.batching=X.batching,ht.batchingColor=X.batchingColor,ht.instancing=X.instancing,ht.instancingColor=X.instancingColor,ht.instancingMorph=X.instancingMorph,ht.skinning=X.skinning,ht.morphTargets=X.morphTargets,ht.morphNormals=X.morphNormals,ht.morphColors=X.morphColors,ht.morphTargetsCount=X.morphTargetsCount,ht.numClippingPlanes=X.numClippingPlanes,ht.numIntersection=X.numClipIntersection,ht.vertexAlphas=X.vertexAlphas,ht.vertexTangents=X.vertexTangents,ht.toneMapping=X.toneMapping}function zl(C,X,ht,at,st){X.isScene!==!0&&(X=hn),ae.resetTextureUnits();const Ct=X.fog,kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?X.environment:null,wt=ft===null?z.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ce.workingColorSpace,Bt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Yt=F.get(at.envMap||kt,Bt),ne=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,he=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),It=!!ht.morphAttributes.position,ve=!!ht.morphAttributes.normal,nn=!!ht.morphAttributes.color;let ze=Ua;at.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ze=z.toneMapping);const Re=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,an=Re!==void 0?Re.length:0,Zt=$t.get(at),bn=U.state.lights;if(Ie===!0&&(Ne===!0||C!==K)){const Je=C===K&&at.id===Z;_t.setState(at,C,Je)}let we=!1,da=!1;at.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==bn.state.version||st.isBatchedMesh&&Zt.batching===!1||!st.isBatchedMesh&&Zt.batching===!0||st.isBatchedMesh&&Zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Zt.instancing===!1||!st.isInstancedMesh&&Zt.instancing===!0||st.isSkinnedMesh&&Zt.skinning===!1||!st.isSkinnedMesh&&Zt.skinning===!0||st.isInstancedMesh&&Zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Zt.instancingMorph===!1&&st.morphTexture!==null||Zt.envMap!==Yt||at.fog===!0&&Zt.fog!==Ct||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==_t.numPlanes||Zt.numIntersection!==_t.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==he||Zt.morphTargets!==It||Zt.morphNormals!==ve||Zt.morphColors!==nn||Zt.morphTargetsCount!==an||Zt.numLightProbeGrids!==Eo(U.state.lightProbeGridArray)?we=!0:(Zt.outputColorSpace!==wt||Zt.toneMapping!==ze)&&(da=!0):(we=!0,Zt.__version=at.version);let se=Zt.currentProgram;(we===!0||da===!0)&&(se=da===!0?To(at,X,st,wt,ze):Ba(at,X,st),J&&at.isNodeMaterial&&J.onUpdateProgram(at,se,Zt));let bs=!1,ui=!1,xi=!1;const de=se.getUniforms(),Oe=Zt.uniforms;if(Ft.useProgram(se.program)&&(bs=!0,ui=!0,xi=!0),at.id!==Z&&(Z=at.id,ui=!0),bs||K!==C){Ft.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),de.setValue(Y,"projectionMatrix",C.projectionMatrix),de.setValue(Y,"viewMatrix",C.matrixWorldInverse);const ln=de.map.cameraPosition;ln!==void 0&&ln.setValue(Y,fn.setFromMatrixPosition(C.matrixWorld)),ke.logarithmicDepthBuffer&&de.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&de.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,ui=!0,xi=!0)}if(Zt.needsLights&&(bn.state.sunShadowMap.length>0&&de.setValue(Y,"sunShadowMap",bn.state.sunShadowMap,ae),bn.state.directionalShadowMap.length>0&&de.setValue(Y,"directionalShadowMap",bn.state.directionalShadowMap,ae),bn.state.spotShadowMap.length>0&&de.setValue(Y,"spotShadowMap",bn.state.spotShadowMap,ae),bn.state.pointShadowMap.length>0&&de.setValue(Y,"pointShadowMap",bn.state.pointShadowMap,ae)),st.isSkinnedMesh){de.setOptional(Y,st,"bindMatrix"),de.setOptional(Y,st,"bindMatrixInverse");const Je=st.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),de.setValue(Y,"boneTexture",Je.boneTexture,ae))}st.isBatchedMesh&&(de.setOptional(Y,st,"batchingTexture"),de.setValue(Y,"batchingTexture",st._matricesTexture,ae),de.setOptional(Y,st,"batchingIdTexture"),de.setValue(Y,"batchingIdTexture",st._indirectTexture,ae),de.setOptional(Y,st,"batchingColorTexture"),st._colorsTexture!==null&&de.setValue(Y,"batchingColorTexture",st._colorsTexture,ae));const ti=ht.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&mt.update(st,ht,se),(ui||Zt.receiveShadow!==st.receiveShadow)&&(Zt.receiveShadow=st.receiveShadow,de.setValue(Y,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&X.environment!==null&&(Oe.envMapIntensity.value=X.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=G3()),ui){if(de.setValue(Y,"toneMappingExposure",z.toneMappingExposure),Zt.needsLights&&Pi(Oe,xi),Ct&&at.fog===!0&&Dt.refreshFogUniforms(Oe,Ct),Dt.refreshMaterialUniforms(Oe,at,Et,yt,U.state.transmissionRenderTarget[C.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const Je=w;let ln=0;for(const Mi of U.state.lightProbeGridArray)Mi.texture!==null&&(Je.textures[ln]=Mi.texture,Je.min[ln]=Mi.boundingBox.min,Je.max[ln]=Mi.boundingBox.max,Je.resolution[ln]=Mi.resolution,ln++);for(const Mi in Je)Je[Mi].length=ln;Oe.probesSH.value=Je.textures,Oe.probesMin.value=Je.min,Oe.probesMax.value=Je.max,Oe.probesResolution.value=Je.resolution}Pc.upload(Y,sr(Zt),Oe,ae)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Pc.upload(Y,sr(Zt),Oe,ae),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&de.setValue(Y,"center",st.center),de.setValue(Y,"modelViewMatrix",st.modelViewMatrix),de.setValue(Y,"normalMatrix",st.normalMatrix),de.setValue(Y,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const Je=at.uniformsGroups;for(let ln=0,Mi=Je.length;ln<Mi;ln++){const Hl=Je[ln];Qt.update(Hl,se),Qt.bind(Hl,se)}}return se}function Pi(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function xn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(C,X,ht){const at=$t.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),$t.get(C.texture).__webglTexture=X,$t.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ht,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const ht=$t.get(C);ht.__webglFramebuffer=X,ht.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ht=0){ft=C,q=X,V=ht;let at=null,st=!1,Ct=!1;if(C){const wt=$t.get(C);if(wt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(Y.FRAMEBUFFER,wt.__webglFramebuffer),ct.copy(C.viewport),At.copy(C.scissor),Gt=C.scissorTest,Ft.viewport(ct),Ft.scissor(At),Ft.setScissorTest(Gt),Z=-1;return}else if(wt.__webglFramebuffer===void 0)ae.setupRenderTarget(C);else if(wt.__hasExternalTextures)ae.rebindTextures(C,$t.get(C.texture).__webglTexture,$t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ne=C.depthTexture;if(wt.__boundDepthTexture!==ne){if(ne!==null&&$t.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(C)}}const Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);const Yt=$t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?at=Yt[X][ht]:at=Yt[X],st=!0):C.samples>0&&ae.useMultisampledRTT(C)===!1?at=$t.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?at=Yt[ht]:at=Yt,ct.copy(C.viewport),At.copy(C.scissor),Gt=C.scissorTest}else ct.copy(Mt).multiplyScalar(Et).floor(),At.copy(zt).multiplyScalar(Et).floor(),Gt=Me;if(ht!==0&&(at=ot),Ft.bindFramebuffer(Y.FRAMEBUFFER,at)&&Ft.drawBuffers(C,at),Ft.viewport(ct),Ft.scissor(At),Ft.setScissorTest(Gt),st){const wt=$t.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,ht)}else if(Ct){const wt=X;for(let Bt=0;Bt<C.textures.length;Bt++){const Yt=$t.get(C.textures[Bt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Bt,Yt.__webglTexture,ht,wt)}}else if(C!==null&&ht!==0){const wt=$t.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,wt.__webglTexture,ht)}Z=-1};function Un(C){const X=$t.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=ke.textureFormatReadable(C.format),X.__typeReadable=ke.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,ht,at,st,Ct,kt,wt=0){if(!(C&&C.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Ft.bindFramebuffer(Y.FRAMEBUFFER,Bt);try{const Yt=C.textures[wt],ne=Yt.format,he=Yt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);const It=Un(Yt);if(It.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-at&&ht>=0&&ht<=C.height-st&&Y.readPixels(X,ht,at,st,Rt.convert(ne),Rt.convert(he),Ct)}finally{const Yt=ft!==null?$t.get(ft).__webglFramebuffer:null;Ft.bindFramebuffer(Y.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,X,ht,at,st,Ct,kt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=C.width-at&&ht>=0&&ht<=C.height-st){Ft.bindFramebuffer(Y.FRAMEBUFFER,Bt);const Yt=C.textures[wt],ne=Yt.format,he=Yt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);const It=Un(Yt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ve),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ct.byteLength,Y.STREAM_READ),Y.readPixels(X,ht,at,st,Rt.convert(ne),Rt.convert(he),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const nn=ft!==null?$t.get(ft).__webglFramebuffer:null;Ft.bindFramebuffer(Y.FRAMEBUFFER,nn);const ze=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await s1(Y,ze,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ve),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ct),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ve),Y.deleteSync(ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ht=0){const at=Math.pow(2,-ht),st=Math.floor(C.image.width*at),Ct=Math.floor(C.image.height*at),kt=X!==null?X.x:0,wt=X!==null?X.y:0;ae.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ht,0,0,kt,wt,st,Ct),Ft.unbindTexture()},this.copyTextureToTexture=function(C,X,ht=null,at=null,st=0,Ct=0){let kt,wt,Bt,Yt,ne,he,It,ve,nn;const ze=C.isCompressedTexture?C.mipmaps[Ct]:C.image;if(ht!==null)kt=ht.max.x-ht.min.x,wt=ht.max.y-ht.min.y,Bt=ht.isBox3?ht.max.z-ht.min.z:1,Yt=ht.min.x,ne=ht.min.y,he=ht.isBox3?ht.min.z:0;else{const de=Math.pow(2,-st);kt=Math.floor(ze.width*de),wt=Math.floor(ze.height*de),C.isDataArrayTexture?Bt=ze.depth:C.isData3DTexture?Bt=Math.floor(ze.depth*de):Bt=1,Yt=0,ne=0,he=0}at!==null?(It=at.x,ve=at.y,nn=at.z):(It=0,ve=0,nn=0);const Re=Rt.convert(X.format),an=Rt.convert(X.type);let Zt;X.isData3DTexture?(ae.setTexture3D(X,0),Zt=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ae.setTexture2DArray(X,0),Zt=Y.TEXTURE_2D_ARRAY):(ae.setTexture2D(X,0),Zt=Y.TEXTURE_2D),Ft.activeTexture(Y.TEXTURE0),Ft.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Ft.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ft.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);const bn=Ft.getParameter(Y.UNPACK_ROW_LENGTH),we=Ft.getParameter(Y.UNPACK_IMAGE_HEIGHT),da=Ft.getParameter(Y.UNPACK_SKIP_PIXELS),se=Ft.getParameter(Y.UNPACK_SKIP_ROWS),bs=Ft.getParameter(Y.UNPACK_SKIP_IMAGES);Ft.pixelStorei(Y.UNPACK_ROW_LENGTH,ze.width),Ft.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ze.height),Ft.pixelStorei(Y.UNPACK_SKIP_PIXELS,Yt),Ft.pixelStorei(Y.UNPACK_SKIP_ROWS,ne),Ft.pixelStorei(Y.UNPACK_SKIP_IMAGES,he);const ui=C.isDataArrayTexture||C.isData3DTexture,xi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const de=$t.get(C),Oe=$t.get(X),ti=$t.get(de.__renderTarget),Je=$t.get(Oe.__renderTarget);Ft.bindFramebuffer(Y.READ_FRAMEBUFFER,ti.__webglFramebuffer),Ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let ln=0;ln<Bt;ln++)ui&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.get(C).__webglTexture,st,he+ln),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.get(X).__webglTexture,Ct,nn+ln)),Y.blitFramebuffer(Yt,ne,Yt+kt,ne+wt,It,ve,It+kt,ve+wt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ft.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(st!==0||C.isRenderTargetTexture||$t.has(C)){const de=$t.get(C),Oe=$t.get(X);Ft.bindFramebuffer(Y.READ_FRAMEBUFFER,H),Ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,et);for(let ti=0;ti<Bt;ti++)ui?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,de.__webglTexture,st,he+ti):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,de.__webglTexture,st),xi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.__webglTexture,Ct,nn+ti):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Oe.__webglTexture,Ct),st!==0?Y.blitFramebuffer(Yt,ne,Yt+kt,ne+wt,It,ve,It+kt,ve+wt,Y.COLOR_BUFFER_BIT,Y.NEAREST):xi?Y.copyTexSubImage3D(Zt,Ct,It,ve,nn+ti,Yt,ne,kt,wt):Y.copyTexSubImage2D(Zt,Ct,It,ve,Yt,ne,kt,wt);Ft.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else xi?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Zt,Ct,It,ve,nn,kt,wt,Bt,Re,an,ze.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Zt,Ct,It,ve,nn,kt,wt,Bt,Re,ze.data):Y.texSubImage3D(Zt,Ct,It,ve,nn,kt,wt,Bt,Re,an,ze):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ct,It,ve,kt,wt,Re,an,ze.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ct,It,ve,ze.width,ze.height,Re,ze.data):Y.texSubImage2D(Y.TEXTURE_2D,Ct,It,ve,kt,wt,Re,an,ze);Ft.pixelStorei(Y.UNPACK_ROW_LENGTH,bn),Ft.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,we),Ft.pixelStorei(Y.UNPACK_SKIP_PIXELS,da),Ft.pixelStorei(Y.UNPACK_SKIP_ROWS,se),Ft.pixelStorei(Y.UNPACK_SKIP_IMAGES,bs),Ct===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Zt),Ft.unbindTexture()},this.initRenderTarget=function(C){$t.get(C).__webglFramebuffer===void 0&&ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ae.setTextureCube(C,0):C.isData3DTexture?ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ae.setTexture2DArray(C,0):ae.setTexture2D(C,0),Ft.unbindTexture()},this.resetState=function(){q=0,V=0,ft=null,Ft.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ce._getUnpackColorSpace()}}class X3 extends ox{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new So;t.deleteAttribute("uv");const i=new Pl({side:Jn}),s=new Pl,l=new W1(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new rn(t,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const h=new L1(t,s,6),d=new yn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const m=new rn(t,ao(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new rn(t,ao(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const S=new rn(t,ao(17));S.position.set(14.904,12.198,-1.832),S.scale.set(.15,4.265,6.331),this.add(S);const g=new rn(t,ao(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const _=new rn(t,ao(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);const y=new rn(t,ao(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(i=>{i.isMesh&&(t.add(i.geometry),t.add(i.material))});for(const i of t)i.dispose()}}function ao(o){return new H1({color:0,emissive:16777215,emissiveIntensity:o})}const so=84,NS=.052,LS=-.006;function US(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function k3(o,t,i,s,l,c,h){const d=Math.cos(h),m=Math.sin(h),p=o*s+t*l+i*c,S=l*i-c*t,g=c*o-s*i,_=s*t-l*o;return[o*d+S*m+s*p*(1-d),t*d+g*m+l*p*(1-d),i*d+_*m+c*p*(1-d)]}class W3{constructor(t,i,s){this.surface=t,this.shellColor=new le(i),this.doughColor=new le(s),this.fractureColor=this.shellColor.clone().lerp(new le("#fff9ee"),.44),this.group=new oo,this.cells=[],this.vertToCell=new Int16Array(t.rest.length/3).fill(-1),this.doughMix=new Float32Array(t.rest.length/3),this.speckleNoise=new Float32Array(t.rest.length/3);const l=US(4207);for(let c=0;c<this.speckleNoise.length;c+=1)this.speckleNoise[c]=l();this.buildVoronoiShell(),this.buildCrumbs()}buildVoronoiShell(){const{rest:t,indices:i}=this.surface,s=t.length/3,l=i.length/3,c=US(1337),h=[],d=new Float32Array(s).fill(1/0);let m=Math.floor(c()*s);for(let x=0;x<so;x+=1){const T=t[m*3],P=t[m*3+1],w=t[m*3+2];h.push([T,P,w]);let O=0,U=-1;for(let E=0;E<s;E+=1){const D=t[E*3]-T,W=t[E*3+1]-P,z=t[E*3+2]-w,I=D*D+W*W+z*z;I<d[E]&&(d[E]=I);const J=d[E]*(.88+.24*c());J>U&&(U=J,O=E)}m=O}const p=Array.from({length:so},()=>[]);for(let x=0;x<l;x+=1){const T=i[x*3],P=i[x*3+1],w=i[x*3+2],O=(t[T*3]+t[P*3]+t[w*3])/3,U=(t[T*3+1]+t[P*3+1]+t[w*3+1])/3,E=(t[T*3+2]+t[P*3+2]+t[w*3+2])/3;let D=0,W=1/0;for(let z=0;z<so;z+=1){const I=O-h[z][0],J=U-h[z][1],ot=E-h[z][2],H=I*I+J*J+ot*ot;H<W&&(W=H,D=z)}p[D].push(T,P,w)}const S=Array.from({length:s},()=>new Set);for(let x=0;x<so;x+=1){const T=p[x];for(let P=0;P<T.length;P+=1)S[T[P]].add(x)}const g=new Map,_=(x,T)=>{g.has(x)||g.set(x,new Set),g.get(x).add(T)};for(let x=0;x<so;x+=1){const T=p[x],P=new Set;for(let w=0;w<T.length;w+=3)P.add(`${T[w]},${T[w+1]}`),P.add(`${T[w+1]},${T[w+2]}`),P.add(`${T[w+2]},${T[w]}`);for(let w=0;w<T.length;w+=3)for(const[O,U]of[[T[w],T[w+1]],[T[w+1],T[w+2]],[T[w+2],T[w]]])P.has(`${U},${O}`)||(_(O,U),_(U,O))}this.smoothNeighbors=new Array(s).fill(null);for(const[x,T]of g)S[x].size===2&&T.size===2&&(this.smoothNeighbors[x]=[...T]);const y=[],b=[],N=[],M=new le;for(let x=0;x<so;x+=1){const T=p[x];if(T.length===0)continue;const P=new Map,w=[],O=new Set,U=[],E=K=>{let ct=P.get(K);return ct===void 0&&(ct=w.length,P.set(K,ct),w.push(K)),ct};for(let K=0;K<T.length;K+=3){const ct=T[K],At=T[K+1],Gt=T[K+2];E(ct),E(At),E(Gt),O.add(`${ct},${At}`),O.add(`${At},${Gt}`),O.add(`${Gt},${ct}`),U.push([ct,At],[At,Gt],[Gt,ct])}const D=[];for(const[K,ct]of U)O.has(`${ct},${K}`)||D.push([K,ct]);M.copy(this.shellColor);const W=y.length/3,z=[];let I=0,J=0,ot=0;for(const K of w){const ct=t[K*3],At=t[K*3+1],Gt=t[K*3+2];I+=ct,J+=At,ot+=Gt,y.push(ct,At,Gt),b.push(M.r,M.g,M.b),z.push(K),this.vertToCell[K]=this.cells.length}I/=w.length,J/=w.length,ot/=w.length;for(let K=0;K<T.length;K+=3)N.push(W+P.get(T[K]),W+P.get(T[K+1]),W+P.get(T[K+2]));const H=y.length/3,et=[];for(const[K,ct]of D){const At=y.length/3,Gt=[[K,1],[ct,1],[ct,0],[K,0]];for(const[L,tt]of Gt){y.push(t[L*3],t[L*3+1],t[L*3+2]);const gt=tt?this.fractureColor:this.fractureColor;b.push(gt.r*(tt?1:.88),gt.g*(tt?1:.88),gt.b*(tt?1:.88)),et.push(L,tt)}N.push(At,At+3,At+2,At,At+2,At+1)}const q=c()*2-1,V=c()*2-1,ft=c()*2-1,Z=Math.hypot(q,V,ft)||1;this.cells.push({restCenter:[I,J,ot],topStart:W,topBindings:z,wallStart:H,wallBindings:et,tiltAxisSeed:[q/Z,V/Z,ft/Z],maxTilt:(.18+c()*.22)*(c()>.5?1:-1),damage:0,embed:0})}this.geometry=new $n,this.geometry.setAttribute("position",new Dn(new Float32Array(y),3)),this.geometry.setAttribute("color",new Dn(new Float32Array(b),3)),this.geometry.setIndex(N),this.geometry.computeVertexNormals(),this.material=new gx({color:16777215,vertexColors:!0,roughness:.26,metalness:0,clearcoat:.72,clearcoatRoughness:.16,side:xs}),this.mesh=new rn(this.geometry,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.group.add(this.mesh)}buildCrumbs(){this.crumbCount=48,this.crumbPos=new Float32Array(this.crumbCount*3),this.crumbVel=new Float32Array(this.crumbCount*3),this.crumbLife=new Float32Array(this.crumbCount),this.crumbCursor=0;const t=new $n;t.setAttribute("position",new Dn(this.crumbPos,3));const i=new rm({color:this.fractureColor,size:.065,transparent:!0,opacity:.92,depthWrite:!1,sizeAttenuation:!0});this.crumbs=new fx(t,i),this.crumbs.frustumCulled=!1,this.group.add(this.crumbs)}spawnCrumbs(t,i,s=4){for(let l=0;l<s;l+=1){const c=this.crumbCursor;this.crumbCursor=(this.crumbCursor+1)%this.crumbCount,this.crumbPos[c*3]=t[0]+(Math.random()-.5)*.1,this.crumbPos[c*3+1]=t[1]+.04,this.crumbPos[c*3+2]=t[2]+(Math.random()-.5)*.1,this.crumbVel[c*3]=i[0]*.8+(Math.random()-.5)*1.6,this.crumbVel[c*3+1]=Math.abs(i[1])*1.2+.7+Math.random()*.8,this.crumbVel[c*3+2]=i[2]*.8+(Math.random()-.5)*1.6,this.crumbLife[c]=.55+Math.random()*.25}}applyContact(t,i,s,l){if(!t||s<.08)return{newlyCracked:!1,crackedRatio:this.crackedRatio()};const c=.78;let h=!1;for(const d of this.cells){if(d.embed>=1)continue;const m=d.restCenter[0]-t[0],p=d.restCenter[1]-t[1],S=d.restCenter[2]-t[2],g=Math.hypot(m,p,S);if(g>c)continue;const _=1-g/c;d.damage===0?_*s>.16&&(d.damage=Math.min(1,.42+.48*_),h=!0,this.spawnCrumbs(d.restCenter,i,3)):(d.damage=Math.min(1,d.damage+l*1.6*_*(.4+s)),d.damage>=.45&&(d.embed=Math.min(1,d.embed+l*.52*_*(.35+s))))}return{newlyCracked:h,crackedRatio:this.crackedRatio()}}crackedRatio(){let t=0;for(const i of this.cells)i.damage>0&&(t+=1);return this.cells.length?t/this.cells.length:0}mergedRatio(){let t=0;for(const i of this.cells)t+=i.embed;return this.cells.length?t/this.cells.length:0}reset(){for(const t of this.cells)t.damage=0,t.embed=0;this.doughMix.fill(0),this.crumbLife.fill(0);for(let t=0;t<this.crumbCount;t+=1)this.crumbPos[t*3+1]=-10;this.crumbs.geometry.getAttribute("position").needsUpdate=!0}update(t,i,s,l=1/60){const c=this.geometry.getAttribute("position").array;for(const d of this.cells){const{topStart:m,topBindings:p,wallStart:S,wallBindings:g,damage:_,embed:y}=d,b=p.length;let N=0,M=0,x=0,T=0,P=0,w=0;for(let Z=0;Z<b;Z+=1){const K=p[Z]*3;N+=t[K],M+=t[K+1],x+=t[K+2],T+=i[K],P+=i[K+1],w+=i[K+2]}N/=b,M/=b,x/=b;const O=Math.hypot(T,P,w)||1;if(T/=O,P/=O,w/=O,y>=.99){const Z=N-T*.03,K=M-P*.03,ct=x-w*.03;for(let Gt=0;Gt<b;Gt+=1){const L=(m+Gt)*3;c[L]=Z,c[L+1]=K,c[L+2]=ct}const At=g.length/2;for(let Gt=0;Gt<At;Gt+=1){const L=(S+Gt)*3;c[L]=Z,c[L+1]=K,c[L+2]=ct}continue}const E=1-(_>0?.11*_+.62*y:0),D=_>0?_*(1-y)*d.maxTilt:0,W=_>0?NS*(1-.88*y)+.016*_*(1-y)-.022*y:NS,z=_>0?LS-.024*y:LS;let I=d.tiltAxisSeed[0],J=d.tiltAxisSeed[1],ot=d.tiltAxisSeed[2];const H=I*T+J*P+ot*w;I-=H*T,J-=H*P,ot-=H*w;const et=Math.hypot(I,J,ot)||1;I/=et,J/=et,ot/=et;const q=Z=>{const K=this.smoothNeighbors[Z],ct=Z*3;if(!K)return[t[ct],t[ct+1],t[ct+2]];const At=K[0]*3,Gt=K[1]*3;return[t[ct]*.4+(t[At]+t[Gt])*.3,t[ct+1]*.4+(t[At+1]+t[Gt+1])*.3,t[ct+2]*.4+(t[At+2]+t[Gt+2])*.3]},V=(Z,K,ct)=>{const At=Z*3,[Gt,L,tt]=q(Z),gt=i[At],yt=i[At+1],Et=i[At+2],Ot=K?W:z;if(_===0){c[ct]=Gt+gt*Ot,c[ct+1]=L+yt*Ot,c[ct+2]=tt+Et*Ot;return}let jt=(Gt-N)*E,Mt=(L-M)*E,zt=(tt-x)*E;Math.abs(D)>1e-4&&([jt,Mt,zt]=k3(jt,Mt,zt,I,J,ot,D)),c[ct]=N+jt+gt*Ot,c[ct+1]=M+Mt+yt*Ot,c[ct+2]=x+zt+Et*Ot};for(let Z=0;Z<b;Z+=1)V(p[Z],1,(m+Z)*3);const ft=g.length/2;for(let Z=0;Z<ft;Z+=1)V(g[Z*2],g[Z*2+1],(S+Z)*3)}if(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.computeVertexNormals(),s){const d=this.surface.rest.length/3,m=this.shellColor.r,p=this.shellColor.g,S=this.shellColor.b,g=this.doughColor.r,_=this.doughColor.g,y=this.doughColor.b;for(let b=0;b<d;b+=1){const N=this.vertToCell[b],M=N>=0?this.cells[N].embed:0;M>this.doughMix[b]&&(this.doughMix[b]=M);const T=this.doughMix[b]*(.28+.52*this.speckleNoise[b]);s[b*3]=g+(m-g)*T,s[b*3+1]=_+(p-_)*T,s[b*3+2]=y+(S-y)*T}}let h=!1;for(let d=0;d<this.crumbCount;d+=1)this.crumbLife[d]>0&&(h=!0,this.crumbLife[d]-=l,this.crumbLife[d]<=0?this.crumbPos[d*3+1]=-10:(this.crumbVel[d*3+1]-=5.8*l,this.crumbPos[d*3]+=this.crumbVel[d*3]*l,this.crumbPos[d*3+1]=Math.max(.03,this.crumbPos[d*3+1]+this.crumbVel[d*3+1]*l),this.crumbPos[d*3+2]+=this.crumbVel[d*3+2]*l));h&&(this.crumbs.geometry.getAttribute("position").needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose(),this.crumbs.geometry.dispose(),this.crumbs.material.dispose()}}const q3=[{axis:2,u:-.57,v:.4,radius:.23,depth:.23},{axis:2,u:.38,v:.24,radius:.26,depth:.25},{axis:2,u:-.18,v:-.48,radius:.2,depth:.22},{axis:2,u:.71,v:-.5,radius:.13,depth:.15},{axis:1,u:-.36,v:.43,radius:.2,depth:.2},{axis:1,u:.39,v:.65,radius:.17,depth:.19},{axis:1,u:.1,v:-.32,radius:.15,depth:.17}],OS={mochi:[1,1,1],cube:[.82,1.05,.93],drop:[.88,1.25,.88],cheese:[1.05,.68,.96]},Y3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function PS(o,t,i,s){const l=o*Math.sqrt(1-t*t/2-i*i/2+t*t*i*i/3),c=t*Math.sqrt(1-i*i/2-o*o/2+i*i*o*o/3),h=i*Math.sqrt(1-o*o/2-t*t/2+o*o*t*t/3);return[l*s[0],s[1]*(c+1)+.04,h*s[2]]}function fm(o,t,i,s,l="mochi"){if(l==="mochi")return PS(o,t,i,s);const c=PS(o,t,i,[1,1,1]),h=c[0],d=c[1]-1.04,m=c[2];if(l==="drop"){const g=1.12-.7*(d+1)/2;return[h*s[0]*g,(d+1)*s[1]+.04,m*s[2]*g]}const p=l==="cheese"?.14:.35,S=[(o*(1-p)+h*p)*s[0],(t*(1-p)+d*p+1)*s[1]+.04,(i*(1-p)+m*p)*s[2]];if(l==="cheese"){S[0]*=.18+.82*(i+1)/2;for(const g of q3){const _=o,y=g.axis===1?i:t,b=((_-g.u)**2+(y-g.v)**2)/g.radius**2;S[g.axis]-=g.depth*s[g.axis]*Math.exp(-b*2)*(((g.axis===1?t:i)+1)/2)**4}}return S}function Cl(o,t,i,s,l){t*=3,i*=3,s*=3,l*=3;const c=o[i]-o[t],h=o[i+1]-o[t+1],d=o[i+2]-o[t+2],m=o[s]-o[t],p=o[s+1]-o[t+1],S=o[s+2]-o[t+2],g=o[l]-o[t],_=o[l+1]-o[t+1],y=o[l+2]-o[t+2];return(c*(p*y-S*_)+h*(S*g-m*y)+d*(m*_-p*g))/6}function Z3(o,t=5,i="mochi"){const s=OS[i]??OS.mochi,l=wl(o).radii.map((M,x)=>M*s[x]),c=t+1,h=c**3,d=new Float64Array(h*3),m=new Float64Array(h*3),p=new Float64Array(h).fill(1),S=(M,x,T)=>M+c*(x+c*T);for(let M=0;M<c;M+=1)for(let x=0;x<c;x+=1)for(let T=0;T<c;T+=1){const P=S(T,x,M),w=[2*T/t-1,2*x/t-1,2*M/t-1];m.set(w,P*3),d.set(fm(w[0],w[1],w[2],l,i),P*3)}for(let M=0;M<h;M+=1)d[M*3+1]<.04+l[1]*.16&&(p[M]=0);const g=[],_=[],y=new Set;for(let M=0;M<t;M+=1)for(let x=0;x<t;x+=1)for(let T=0;T<t;T+=1)for(const P of Y3){const w=[T,x,M],O=[S(w[0],w[1],w[2])];for(const E of P)w[E]+=1,O.push(S(w[0],w[1],w[2]));let U=Cl(d,O[0],O[1],O[2],O[3]);if(U*Cl(m,O[0],O[1],O[2],O[3])<=0)throw new Error("Folded procedural tetrahedron");if(U<0&&([O[1],O[2]]=[O[2],O[1]],U=-U),!Number.isFinite(U)||U<1e-7)throw new Error("Degenerate procedural tetrahedron");g.push(...O),_.push(U);for(let E=0;E<4;E+=1)for(let D=E+1;D<4;D+=1)y.add([O[E],O[D]].sort((W,z)=>W-z).join(","))}const b=Uint16Array.from([...y].flatMap(M=>M.split(",").map(Number))),N=new Float64Array(b.length/2);for(let M=0;M<N.length;M+=1){const x=b[M*2]*3,T=b[M*2+1]*3;N[M]=Math.hypot(d[x]-d[T],d[x+1]-d[T+1],d[x+2]-d[T+2])}return{rest:d,logical:m,inverseMass:p,tets:Uint16Array.from(g),volumes:Float64Array.from(_),edges:b,lengths:N,cells:t,radii:l,shape:i}}function IS(o,t=30){const i=[],s=[],l=[],c=[],h=[],d=[],m=new Map,p=o.cells+1,S=T=>T[0]+p*(T[1]+p*T[2]),g=T=>T.map(P=>(P+1)*o.cells/2);function _(T){const P=T.map(I=>Math.round(I*t)).join(","),w=m.get(P);if(w!==void 0)return w;const O=s.length/3;m.set(P,O),s.push(...fm(T[0],T[1],T[2],o.radii,o.shape)),l.push(...T);const U=g(T),E=U.map(I=>Math.min(o.cells-1,Math.floor(I))),D=U.map((I,J)=>I-E[J]),W=[0,1,2].sort((I,J)=>D[J]-D[I]),z=[...E];h.push(S(z));for(const I of W)z[I]+=1,h.push(S(z));return d.push(1-D[W[0]],D[W[0]]-D[W[1]],D[W[1]]-D[W[2]],D[W[2]]),O}for(let T=0;T<3;T+=1)for(const P of[-1,1]){const w=[0,1,2].filter(U=>U!==T),O=[];for(let U=0;U<=t;U+=1)for(let E=0;E<=t;E+=1){const D=[0,0,0];D[T]=P,D[w[0]]=E*2/t-1,D[w[1]]=U*2/t-1,O.push(_(D))}i.push({axis:T,sign:P,grid:O});for(let U=0;U<t;U+=1)for(let E=0;E<t;E+=1){const D=O[E+(t+1)*U],W=O[E+1+(t+1)*U],z=O[E+(t+1)*(U+1)],I=O[E+1+(t+1)*(U+1)];(T===1?-1:1)*P>0?c.push(D,W,z,W,I,z):c.push(D,z,W,W,z,I)}}const y=Array.from({length:s.length/3},()=>new Set);for(let T=0;T<c.length;T+=3)for(let P=0;P<3;P+=1)for(let w=0;w<3;w+=1)P!==w&&y[c[T+P]].add(c[T+w]);let b=y.map((T,P)=>{const w=g(Array.from(l.slice(P*3,P*3+3))),O=w.map(D=>Math.min(o.cells-1,Math.floor(D))),U=w.map((D,W)=>D-O[W]),E=new Map;for(let D=0;D<2;D+=1)for(let W=0;W<2;W+=1)for(let z=0;z<2;z+=1){const I=(D?U[0]:1-U[0])*(W?U[1]:1-U[1])*(z?U[2]:1-U[2]);I>0&&E.set(S([O[0]+D,O[1]+W,O[2]+z]),I)}return E});for(let T=0;T<8;T+=1)b=b.map((P,w)=>{const O=new Map,U=(E,D)=>{for(const[W,z]of E)O.set(W,(O.get(W)??0)+z*D)};U(P,.5);for(const E of y[w])U(b[E],.5/y[w].size);return O});const N=[0],M=[],x=[];for(const T of b){const P=[...T.values()].reduce((w,O)=>w+O,0);for(const[w,O]of T)M.push(w),x.push(O/P);N.push(M.length)}return{faceGrids:i,subdivisions:t,rest:Float32Array.from(s),logical:Float32Array.from(l),indices:Uint16Array.from(c),nodes:Uint16Array.from(h),weights:Float64Array.from(d),deformationOffsets:Uint32Array.from(N),deformationNodes:Uint16Array.from(M),deformationWeights:Float64Array.from(x)}}function K3(o,t,i,s){const l=i.rest.length/3;for(let c=0;c<l;c+=1){const h=i.deformationOffsets[c],d=i.deformationOffsets[c+1];for(let m=0;m<3;m+=1){let p=0;for(let S=h;S<d;S+=1){const g=i.deformationNodes[S]*3+m;p+=i.deformationWeights[S]*(t[g]-o.rest[g])}s[c*3+m]=i.rest[c*3+m]+p}}}function hm(o,t,i,s,l){const c=o.faceGrids.find(x=>x.axis===t&&x.sign===i),h=o.subdivisions,d=(Math.max(-1,Math.min(1,s))+1)*h/2,m=(Math.max(-1,Math.min(1,l))+1)*h/2,p=Math.min(h-1,Math.floor(d)),S=Math.min(h-1,Math.floor(m)),g=d-p,_=m-S,y=c.grid[p+(h+1)*S],b=c.grid[p+1+(h+1)*S],N=c.grid[p+(h+1)*(S+1)],M=c.grid[p+1+(h+1)*(S+1)];return g+_<=1?{nodes:[y,b,N],weights:[1-g-_,g,_]}:{nodes:[b,M,N],weights:[1-_,g+_-1,1-g]}}function FS(o,t){const i=o.logical,s=(l,c)=>l[0]*c[0]+l[1]*c[1]+l[2]*c[2];for(let l=0;l<o.indices.length;l+=3){const c=[o.indices[l],o.indices[l+1],o.indices[l+2]],[h,d,m]=c.map(O=>O*3),p=[i[d]-i[h],i[d+1]-i[h+1],i[d+2]-i[h+2]],S=[i[m]-i[h],i[m+1]-i[h+1],i[m+2]-i[h+2]],g=[t[0]-i[h],t[1]-i[h+1],t[2]-i[h+2]],_=s(p,p),y=s(p,S),b=s(S,S),N=s(g,p),M=s(g,S),x=_*b-y*y;if(x<1e-12)continue;const T=(b*N-y*M)/x,P=(_*M-y*N)/x,w=1-T-P;if(!(Math.min(w,T,P)<-1e-6||Math.hypot(g[0]-T*p[0]-P*S[0],g[1]-T*p[1]-P*S[1],g[2]-T*p[2]-P*S[2])>1e-5))return{nodes:c,weights:[w,T,P]}}return hm(o,1,1,.2,.2)}let Jd;function Q3(){return Jd||(Jd=fetch("/crispy-squishy/assets/collection-details.json").then(o=>{if(!o.ok)throw new Error("Details unavailable");return o.json()})),Jd}function J3(o,t){const i=[];for(let s=0;s<t.positions.length;s+=3)i.push({...hm(o,t.axis,t.sign,t.positions[s],t.positions[s+1]),height:t.positions[s+2]});return i}function BS(o,t,i,s){for(let l=0;l<o.length;l+=1){const{nodes:c,weights:h,height:d}=o[l];let m=0,p=0,S=0;for(let y=0;y<3;y+=1){const b=c[y]*3,N=h[y];m+=i[b]*N,p+=i[b+1]*N,S+=i[b+2]*N}const g=Math.hypot(m,p,S)||1,_=[m/g,p/g,S/g];for(let y=0;y<3;y+=1){let b=0;for(let N=0;N<3;N+=1)b+=t[c[N]*3+y]*h[N];s[l*3+y]=b+_[y]*d}}}class j3{constructor(t,i,s){this.group=new oo,this.meshes=[],this.sparkle=void 0,this.sparkleBindings=[];const l=[];i.face&&l.push("face"),i.shape==="cheese"&&l.push("cheese");const c=new Map;for(const h of l)for(const d of s.groups[h]??[]){let m=c.get(d.color);m||(m={positions:[],indices:[],bindings:[]},c.set(d.color,m));const p=m.bindings.length;m.bindings.push(...J3(t,d)),m.positions.push(...d.positions),m.indices.push(...d.indices.map(S=>S+p))}for(const[h,d]of c){const m=new $n;m.setAttribute("position",new Dn(new Float32Array(d.positions.length),3)),m.setIndex(d.indices);const p=new rn(m,new Pl({color:h,roughness:.62,side:Wi}));p.frustumCulled=!1,this.meshes.push({mesh:p,bindings:d.bindings}),this.group.add(p)}if(i.effect==="glitter"||i.effect==="clear"){const d=new Float32Array(1080);let m=19;const p=()=>(m=m*1664525+1013904223>>>0,m/4294967296),S=["#fffef3","#f7d782","#e6aaff","#bbf4ff"];for(let N=0;N<360;N+=1){const M=N%3,x=N%7===0?-1:1;this.sparkleBindings.push({...hm(t,M,x,p()*1.88-.94,p()*1.88-.94),height:.008}),new le(S[N%S.length]).toArray(d,N*3)}const g=new $n;g.setAttribute("position",new Dn(new Float32Array(360*3),3)),g.setAttribute("color",new Dn(d,3));const _=document.createElement("canvas");_.width=32,_.height=32;const y=_.getContext("2d");y.fillStyle="#fff",y.beginPath(),y.moveTo(16,1),y.lineTo(22,12),y.lineTo(31,16),y.lineTo(22,20),y.lineTo(16,31),y.lineTo(11,21),y.lineTo(1,16),y.lineTo(11,11),y.closePath(),y.fill();const b=new Hp(_);this.sparkle=new fx(g,new rm({size:.045,map:b,alphaTest:.12,transparent:!0,vertexColors:!0,sizeAttenuation:!0,depthWrite:!1})),this.sparkle.frustumCulled=!1,this.group.add(this.sparkle)}}update(t,i){for(const{mesh:s,bindings:l}of this.meshes){const c=s.geometry.getAttribute("position");BS(l,t,i,c.array),c.needsUpdate=!0,s.geometry.computeVertexNormals()}if(this.sparkle){const s=this.sparkle.geometry.getAttribute("position");BS(this.sparkleBindings,t,i,s.array),s.needsUpdate=!0}}dispose(){for(const{mesh:t}of this.meshes)t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose();this.sparkle&&(this.sparkle.geometry.dispose(),this.sparkle.material.map?.dispose(),this.sparkle.material.dispose())}}const Qs=1/120,ys={logicalPoint:[.2,1,.2],normal:[0,1,0],rampSeconds:.85,maximumIntensity:.88,sustainStartSeconds:1,sustainRampSeconds:5};function Nx(o){const t=Math.max(0,Math.min(1,(o-ys.sustainStartSeconds)/ys.sustainRampSeconds));return t*t*(3-2*t)}function Lx(o,t=0){const i=Math.max(0,Math.min(1,o/ys.rampSeconds));return Math.max(0,Math.min(1,(1-(1-i)**2)*ys.maximumIntensity+t))}function $3(o,t,i=1/0){if(t<0||t+1e-10>=i)return null;const s=ys.logicalPoint;return{point:fm(s[0],s[1],s[2],o.radii,o.shape),normal:ys.normal,intensity:Lx(t),sustain:Nx(t)}}class zS{constructor(t,i="mochi"){this.spec=t,this.config=wl(t),this.cage=Z3(t,5,i),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=this.velocity.slice(),this.previousMemory=this.memory.slice(),this.plasticMemory=new Float64Array(this.positions.length),this.previousPlasticMemory=new Float64Array(this.positions.length),this.plasticMode=!1,this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=this.edgeTargets.slice(),this.volumeLambda=this.volumeTargets.slice(),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.contact=null,this.time=0,this.safetyBackoffs=0}setMaterial(t){this.spec=t,this.config=wl(t)}setPlasticMode(t){this.plasticMode=!!t}reset(){this.positions.set(this.cage.rest),this.velocity.fill(0),this.memory.fill(0),this.plasticMemory.fill(0),this.previousPlasticMemory.fill(0),this.contact=null,this.time=0}setContact(t){if(t&&(![...t.point,...t.normal,t.intensity,t.sustain??0].every(Number.isFinite)||Math.hypot(...t.normal)<.5)){this.contact=null;return}if(!t){this.contact=null;return}const i=Math.hypot(...t.normal);this.contact={point:[...t.point],normal:t.normal.map(s=>s/i),intensity:Math.max(0,Math.min(1,t.intensity)),sustain:Math.max(0,Math.min(1,t.sustain??0))}}step(t=Qs){const{rest:i,inverseMass:s,edges:l,tets:c,volumes:h}=this.cage,d=this.positions,m=this.config;this.previous.set(d),this.previousMemory.set(this.memory),this.previousPlasticMemory.set(this.plasticMemory),this.time+=t;const p=Math.exp(-m.dampingRate*t),S=1-Math.exp(-t/m.creepTau),g=Math.exp(-t/m.recoveryTau),_=1-Math.exp(-t/.14),y=Math.exp(-t/.35);for(let T=0;T<d.length;T+=1){if(this.plasticMode)if(this.contact){const P=d[T]-i[T],w=this.plasticMemory[T]+(.86*P-this.plasticMemory[T])*_;this.plasticMemory[T]=Math.max(-.72,Math.min(.72,w)),this.memory[T]+=(.94*P-this.memory[T])*_}else this.memory[T]=this.plasticMemory[T]+(this.memory[T]-this.plasticMemory[T])*y;else this.contact?this.memory[T]+=(m.memoryFraction*(d[T]-i[T])-this.memory[T])*S:this.memory[T]*=g;this.targets[T]=i[T]+this.memory[T],d[T]+=this.velocity[T]*p*t}for(let T=0;T<this.edgeTargets.length;T+=1){const P=l[T*2]*3,w=l[T*2+1]*3,O=this.targets;this.edgeTargets[T]=Math.hypot(O[P]-O[w],O[P+1]-O[w+1],O[P+2]-O[w+2])}for(let T=0;T<h.length;T+=1){const P=T*4,w=Cl(this.targets,c[P],c[P+1],c[P+2],c[P+3]),O=this.plasticMode?.28:this.spec.compressibility;this.volumeTargets[T]=Math.max(h[T]*.4,h[T]+(w-h[T])*O)}const b=this.contact,N=Math.min(...this.cage.radii),M=N;if(b)for(let T=0;T<s.length;T+=1){const P=i[T*3]-b.point[0],w=i[T*3+1]-b.point[1],O=i[T*3+2]-b.point[2],U=P*P+w*w+O*O,E=N*(.65+.48*Math.sqrt(b.intensity))*(1+.22*(b.sustain??0));this.influence[T]=Math.exp(-2.5*U/(E*E))}this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let T=0;T<6;T+=1){this.solveEdges(t),this.solveVolumes(t,!1);const w=1/(1+m.tetherCompliance/(t*t))/6;for(let O=0;O<s.length;O+=1){const U=O*3;if(!s[O]){d[U]=i[U],d[U+1]=i[U+1],d[U+2]=i[U+2];continue}for(let E=0;E<3;E+=1)d[U+E]+=(this.targets[U+E]-d[U+E])*w;if(b&&this.influence[O]>.012){const E=this.influence[O],D=M*.65*b.intensity*E*(1+.95*(b.sustain??0)),W=(d[U]-i[U])*b.normal[0]+(d[U+1]-i[U+1])*b.normal[1]+(d[U+2]-i[U+2])*b.normal[2],z=Math.min(0,-D-W)/(1+m.contactCompliance/(t*t*E));for(let I=0;I<3;I+=1)d[U+I]+=b.normal[I]*z}d[U+1]=Math.max(.035,d[U+1])}this.solveVolumes(t,!0)}let x=!0;for(let T=0;T<h.length;T+=1){const P=T*4;if(Cl(d,c[P],c[P+1],c[P+2],c[P+3])<h[T]*.17){x=!1;break}}for(let T=0;T<d.length;T+=1)if(!Number.isFinite(d[T])||Math.abs(d[T]-i[T])>2.5){x=!1;break}if(!x)d.set(this.previous),this.velocity.fill(0),this.memory.set(this.previousMemory),this.plasticMemory.set(this.previousPlasticMemory),this.safetyBackoffs+=1;else for(let T=0;T<d.length;T+=1)this.velocity[T]=(d[T]-this.previous[T])/t}solveEdges(t){const{edges:i,inverseMass:s}=this.cage,l=this.positions,c=this.config.edgeCompliance/(t*t);for(let h=0;h<this.edgeTargets.length;h+=1){const d=i[h*2],m=i[h*2+1],p=d*3,S=m*3,g=s[d]+s[m];if(!g)continue;const _=l[p]-l[S],y=l[p+1]-l[S+1],b=l[p+2]-l[S+2],N=Math.hypot(_,y,b);if(N<1e-8)continue;const M=(-(N-this.edgeTargets[h])-c*this.edgeLambda[h])/(g+c);this.edgeLambda[h]+=M;const x=M/N;l[p]+=_*x*s[d],l[p+1]+=y*x*s[d],l[p+2]+=b*x*s[d],l[S]-=_*x*s[m],l[S+1]-=y*x*s[m],l[S+2]-=b*x*s[m]}}solveVolumes(t,i){const{tets:s,volumes:l,inverseMass:c}=this.cage,h=this.positions,d=this.gradient,m=i?0:this.config.volumeCompliance/(t*t);for(let p=0;p<l.length;p+=1){const S=p*4,g=s[S]*3,_=s[S+1]*3,y=s[S+2]*3,b=s[S+3]*3,N=Cl(h,s[S],s[S+1],s[S+2],s[S+3]),M=i?l[p]*.22:this.volumeTargets[p];if(i&&N>=M)continue;const x=h[_]-h[g],T=h[_+1]-h[g+1],P=h[_+2]-h[g+2],w=h[y]-h[g],O=h[y+1]-h[g+1],U=h[y+2]-h[g+2],E=h[b]-h[g],D=h[b+1]-h[g+1],W=h[b+2]-h[g+2],z=1/(6*l[p]);d[3]=(O*W-U*D)*z,d[4]=(U*E-w*W)*z,d[5]=(w*D-O*E)*z,d[6]=(D*P-W*T)*z,d[7]=(W*x-E*P)*z,d[8]=(E*T-D*x)*z,d[9]=(T*U-P*O)*z,d[10]=(P*w-x*U)*z,d[11]=(x*O-T*w)*z;for(let H=0;H<3;H+=1)d[H]=-d[3+H]-d[6+H]-d[9+H];let I=m;for(let H=0;H<4;H+=1)for(let et=0;et<3;et+=1)I+=c[s[S+H]]*d[H*3+et]**2;if(I<1e-12)continue;const J=i?0:this.volumeLambda[p],ot=(-(N-M)/l[p]-m*J)/I;i||(this.volumeLambda[p]+=ot);for(let H=0;H<4;H+=1)for(let et=0;et<3;et+=1)h[s[S+H]*3+et]+=c[s[S+H]]*ot*d[H*3+et]}}maxDisplacement(){let t=0;for(let i=0;i<this.positions.length;i+=3){const s=Math.hypot(this.positions[i]-this.targets[i],this.positions[i+1]-this.targets[i+1],this.positions[i+2]-this.targets[i+2]),l=this.plasticMode?Math.hypot(this.memory[i]-this.plasticMemory[i],this.memory[i+1]-this.plasticMemory[i+1],this.memory[i+2]-this.plasticMemory[i+2]):Math.hypot(this.memory[i],this.memory[i+1],this.memory[i+2]);t=Math.max(t,s,l)}return t}}class tC{constructor(){this.accumulator=0,this.droppedSeconds=0}advance(t,i){if(!Number.isFinite(t)||t<0)return 0;if(t>.25)return this.accumulator=0,this.droppedSeconds+=t,0;this.accumulator+=t;let s=0;for(;this.accumulator+1e-10>=Qs&&s<8;)i(),this.accumulator-=Qs,s+=1;return this.accumulator>=Qs&&(this.droppedSeconds+=this.accumulator,this.accumulator=0),s}pause(){this.accumulator=0}}class eC{constructor(t,i,s="crispy",l=()=>{}){this.canvas=t,this.onState=l,this.soundFeedback=void 0,this.onCrack=void 0,this.disposed=!1,this.needsRender=!0,this.environment=void 0,this.detailLibrary=void 0,this.decorations=void 0,this.crispyShell=void 0,this.clock=new tC,this.raycaster=new Z1,this.angle=.38,this.isDark=!1,this.item=i,this.spec={...yE,color:i.color},this.appearance={shape:i.shape,face:i.face,effect:s},this.held=!1,this.keyboard=!1,this.pressStart=0,this.startY=0,this.currentY=0,this.pointerPoint=null,this.pointerNormal=[0,1,0],this.targetNormal=[0,1,0],this.haloEmbedding=null,this.pointer={active:!1,pressure:0},this.scene=new ox,this.camera=new Li(36,1,.1,40),this.body=new zS(this.spec,this.appearance.shape),this.body.setPlasticMode(s==="crispy"),this.surface=IS(this.body.cage,30),this.geometry=this.makeGeometry(),this.visibleProbe=FS(this.surface,ys.logicalPoint),this.renderer=new V3({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Al,this.renderer.outputColorSpace=ri,this.renderer.toneMapping=Yp,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.mesh=new rn(this.geometry,new gx({color:this.spec.color,roughness:wl(this.spec).roughness,metalness:0})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.addLightsAndFloor(),this.rebuildCrispyShell(),this.updateMaterial(),this.updateCamera(),this.refreshSurface(0),Q3().then(c=>{this.disposed||(this.detailLibrary=c,this.rebuildDecorations())}).catch(()=>{})}addLightsAndFloor(){this.scene.add(new X1("#fff9f1","#8594b3",1.05));const t=new Zd("#fff5e8",3);t.position.set(-3.8,4.8,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-4,t.shadow.camera.right=4,t.shadow.camera.top=4,t.shadow.camera.bottom=-4,t.shadow.bias=-2e-4,t.shadow.normalBias=.02,t.shadow.radius=3,this.scene.add(t);const i=new Zd("#e5eeff",.65);i.position.set(3,2.5,4),this.scene.add(i);const s=new Zd("#ece8ff",.9);s.position.set(1,4,-4),this.scene.add(s),this.shadowFloor=new rn(new mo(200,200),new O1({color:"#324c83",opacity:.1})),this.shadowFloor.rotation.x=-Math.PI/2,this.shadowFloor.receiveShadow=!0,this.scene.add(this.shadowFloor);const l=document.createElement("canvas");l.width=128,l.height=128;const c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(49,68,113,.22)"),h.addColorStop(.5,"rgba(49,68,113,.12)"),h.addColorStop(1,"rgba(49,68,113,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);const d=new Hp(l);this.contactShadow=new rn(new mo(3.5,3.5),new Bp({map:d,transparent:!0,depthWrite:!1})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.scene.add(this.contactShadow);const m=document.createElement("canvas");m.width=1024,m.height=1024;const p=m.getContext("2d");p.fillStyle="#fff3df",p.fillRect(0,0,1024,1024);const S=["#e4d8f8","#cde6d8","#f7cdd1","#f6dda1"];for(let _=0;_<70;_+=1){const y=(_*283+91)%1024,b=(_*419+173)%1024;p.fillStyle=S[_%4],p.beginPath(),p.ellipse(y,b,9+_%11,6+_%7,_*.7,0,Math.PI*2),p.fill()}p.strokeStyle="#d9c7ec",p.lineWidth=9,p.beginPath(),p.arc(512,512,486,0,Math.PI*2),p.stroke();const g=new Hp(m);g.colorSpace=ri,this.clearFloor=new rn(new om(3.1,64),new Pl({map:g,roughness:1})),this.clearFloor.rotation.x=-Math.PI/2,this.clearFloor.position.y=.018,this.clearFloor.visible=!1,this.clearFloor.receiveShadow=!0,this.scene.add(this.clearFloor),this.halo=new rn(new lm(.18,.19,48,1,Math.PI*.15,Math.PI*1.7),new Bp({color:"#ffffff",transparent:!0,opacity:.55,side:Wi,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=3,this.scene.add(this.halo)}makeGeometry(){const t=new $n;t.setAttribute("position",new Dn(this.surface.rest.slice(),3));const i=new Float32Array(this.surface.rest.length).fill(1);return t.setAttribute("color",new Dn(i,3)),t.setIndex(new Dn(this.surface.indices,1)),t.computeVertexNormals(),this.referenceNormals=t.getAttribute("normal").array.slice(),t.computeBoundingSphere(),t}updateCamera(){const t=this.body.cage.radii[1]*.95;this.camera.position.set(Math.sin(this.angle)*5.3,t+(4.3-t),Math.cos(this.angle)*5.3),this.camera.lookAt(0,t,0),this.camera.updateMatrixWorld(),this.needsRender=!0}resize(t,i){!t||!i||(this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.updateCamera())}setTheme(t){this.isDark=t,this.shadowFloor.material.opacity=t?.28:.1,this.contactShadow.material.opacity=t?.45:1,this.needsRender=!0}setItemAndEffect(t,i){const s=this.appearance.shape!==t.shape,l=this.appearance.effect!==i,c=s||this.appearance.face!==t.face||l;this.item=t,this.spec={...this.spec,color:t.color},this.appearance={shape:t.shape,face:t.face,effect:i},s?this.rebuildBody():(this.body.setMaterial(this.spec),this.body.setPlasticMode(i==="crispy"),l&&(this.body.reset(),this.rebuildCrispyShell()),c&&this.rebuildDecorations()),this.updateMaterial(),this.refreshSurface(0)}rebuildBody(){const t=new zS(this.spec,this.appearance.shape);t.setPlasticMode(this.appearance.effect==="crispy");const i=IS(t.cage,30),s=this.geometry;this.pointerUp(),this.body=t,this.surface=i,this.geometry=this.makeGeometry(),this.mesh.geometry=this.geometry,s.dispose(),this.clock.pause(),this.visibleProbe=FS(this.surface,ys.logicalPoint),this.updateCamera(),this.rebuildCrispyShell(),this.rebuildDecorations()}rebuildCrispyShell(){this.crispyShell&&(this.scene.remove(this.crispyShell.group),this.crispyShell.dispose(),this.crispyShell=void 0),this.appearance.effect==="crispy"&&(this.crispyShell=new W3(this.surface,this.item.crispyShellColor??this.item.color,this.item.crispyDoughColor??"#fdf3dc"),this.scene.add(this.crispyShell.group))}rebuildDecorations(){this.needsRender=!0,this.decorations&&(this.scene.remove(this.decorations.group),this.decorations.dispose(),this.decorations=void 0),this.detailLibrary&&this.appearance.effect!=="crispy"&&(this.decorations=new j3(this.surface,this.appearance,this.detailLibrary),this.scene.add(this.decorations.group),this.decorations.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array))}updateMaterial(){const t=this.mesh.material,i=this.appearance.effect==="crispy",s=this.appearance.effect==="clear",l=this.appearance.effect==="glitter";if(i)t.color.set("#ffffff"),t.vertexColors=!0,t.roughness=.88,t.transmission=0,t.clearcoat=.04,t.clearcoatRoughness=.7,t.envMap=null,t.envMapIntensity=.2,t.attenuationDistance=1/0;else{if(t.vertexColors=!1,t.color.set(this.spec.color),t.roughness=s?.09:l?.4:wl(this.spec).roughness,t.transmission=s?.91:0,t.ior=1.38,t.thickness=.9,t.attenuationColor.set(this.spec.color),t.attenuationDistance=s?2.8:1/0,t.clearcoat=s?1:l?.35:0,t.clearcoatRoughness=.12,t.envMapIntensity=s?1.1:.25,s&&!this.environment){const c=new Il(this.renderer),h=new X3;this.environment=c.fromScene(h,.04),h.dispose(),c.dispose()}t.envMap=s?this.environment.texture:null}t.needsUpdate=!0,this.clearFloor.visible=s,this.needsRender=!0}rotate(){this.pointerUp(),this.angle+=Math.PI/2,this.updateCamera()}reset(){this.pointerUp(),this.body.reset(),this.crispyShell?.reset(),this.clock.pause(),this.refreshSurface(0),this.onState("idle")}hit(t,i){const s=this.canvas.getBoundingClientRect();this.raycaster.setFromCamera(new xe((t-s.left)/Math.max(s.width,1)*2-1,1-(i-s.top)/Math.max(s.height,1)*2),this.camera);const l=this.raycaster.intersectObject(this.mesh,!1)[0];if(!l?.face)return null;const c=this.geometry.getAttribute("position"),{a:h,b:d,c:m}=l.face,p=new lt().fromBufferAttribute(c,h),S=new lt().fromBufferAttribute(c,d),g=new lt().fromBufferAttribute(c,m),_=Ui.getBarycoord(l.point,p,S,g,new lt);if(!_)return null;const y=[0,0,0];for(let M=0;M<3;M+=1)y[M]=this.surface.rest[h*3+M]*_.x+this.surface.rest[d*3+M]*_.y+this.surface.rest[m*3+M]*_.z;const b=new Dn(this.referenceNormals,3),N=new lt().fromBufferAttribute(b,h).multiplyScalar(_.x).addScaledVector(new lt().fromBufferAttribute(b,d),_.y).addScaledVector(new lt().fromBufferAttribute(b,m),_.z).normalize();return{ref:y,normal:N.toArray(),world:l.point.clone(),embedding:{nodes:[h,d,m],weights:[_.x,_.y,_.z]}}}moveHalo(t,i){this.halo.visible=!0;const s=this.crispyShell?.072:.022;this.halo.position.copy(t).addScaledVector(new lt(...i),s),this.halo.quaternion.setFromUnitVectors(new lt(0,0,1),new lt(...i))}pointerDown(t,i){const s=this.hit(t,i);return s?(this.held=!0,this.keyboard=!1,this.pointer.active=!0,this.pressStart=this.body.time,this.startY=i,this.currentY=i,this.pointerPoint=s.ref,this.pointerNormal=s.normal,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,s.normal),this.onState("pressing"),!0):!1}pointerMove(t,i){if(!this.held||this.keyboard)return;this.currentY=i;const s=this.hit(t,i);s&&(this.pointerPoint=s.ref,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,this.pointerNormal))}beginStandardPress(){this.held=!0,this.keyboard=!0,this.pointer.active=!0,this.pressStart=this.body.time,this.haloEmbedding=this.visibleProbe,this.onState("pressing")}pointerUp(){this.held=!1,this.keyboard=!1,this.pointer.active=!1,this.pointer.pressure=0,this.pointerPoint=null,this.body.setContact(null),this.halo.visible=!1,this.haloEmbedding=null,this.needsRender=!0,this.onState("released")}refreshSurface(t=1/60){this.needsRender=!0;const i=this.geometry.getAttribute("position");K3(this.body.cage,this.body.positions,this.surface,i.array),i.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere();const s=this.geometry.getAttribute("normal").array,l=this.geometry.getAttribute("color");this.crispyShell&&(this.crispyShell.update(i.array,s,l.array,t),l.needsUpdate=!0),this.decorations?.update(i.array,s)}update(t){const i=Number.isFinite(t)?Math.min(.05,Math.max(0,t)):Qs,s=this.held||this.body.maxDisplacement()>1e-5;let l=!1;s?(this.clock.advance(t,()=>{if(this.held){const h=this.body.time-this.pressStart;if(this.keyboard)this.body.setContact($3(this.body.cage,h));else if(this.pointerPoint){const d=1-Math.exp(-Qs/.12),m=this.pointerNormal.map((S,g)=>S+(this.targetNormal[g]-S)*d),p=Math.hypot(...m)||1;this.pointerNormal=m.map(S=>S/p),this.body.setContact({point:this.pointerPoint,normal:this.pointerNormal,intensity:Lx(h,(this.currentY-this.startY)/220),sustain:Nx(h)})}}this.body.step(),this.crispyShell&&this.body.contact&&this.crispyShell.applyContact(this.body.contact.point,this.body.contact.normal,this.body.contact.intensity,Qs).newlyCracked&&(l=!0)}),this.refreshSurface(i)):this.clock.pause(),!s&&this.crispyShell&&this.crispyShell.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array,null,i),l&&this.onCrack?.();const c=this.body.contact?.intensity??0;if(this.pointer.pressure=c,this.soundFeedback?.(this.appearance.shape,c),this.haloEmbedding){const h=new lt,d=new lt,m=this.geometry.getAttribute("position"),p=this.geometry.getAttribute("normal");for(let S=0;S<3;S+=1)h.addScaledVector(new lt().fromBufferAttribute(m,this.haloEmbedding.nodes[S]),this.haloEmbedding.weights[S]),d.addScaledVector(new lt().fromBufferAttribute(p,this.haloEmbedding.nodes[S]),this.haloEmbedding.weights[S]);this.moveHalo(h,d.normalize().toArray())}this.renderer.render(this.scene,this.camera),this.needsRender=!1,!this.held&&this.body.maxDisplacement()<.009&&this.onState("idle")}dispose(){this.disposed=!0,this.crispyShell?.dispose(),this.decorations?.dispose(),this.environment?.dispose(),this.shadowFloor.geometry.dispose(),this.shadowFloor.material.dispose(),this.contactShadow.geometry.dispose(),this.contactShadow.material.map?.dispose(),this.contactShadow.material.dispose(),this.clearFloor.geometry.dispose(),this.clearFloor.material.map?.dispose(),this.clearFloor.material.dispose(),this.halo.geometry.dispose(),this.halo.material.dispose(),this.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}function nC({id:o}){return o==="jelly"?ce.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ce.jsx("path",{d:"M10 18L25 9L69 13L69 36L53 45L10 40Z",fill:"#96d5e4"}),ce.jsx("path",{d:"M10 18L25 9L69 13L53 23Z",fill:"#c9eef3"}),ce.jsx("path",{d:"M53 23L69 13L69 36L53 45Z",fill:"#ffffff",opacity:"0.16"}),ce.jsx("path",{d:"M28 18L31 25L38 27L31 29L28 36L26 29L19 27L26 25Z",fill:"#fff"}),ce.jsx("circle",{cx:"49",cy:"17",r:"2",fill:"#fff"})]}):o==="drop"?ce.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ce.jsx("path",{d:"M40 4C36 14 17 25 18 35C19 53 61 53 62 35C63 25 44 14 40 4Z",fill:"#92cde3"}),ce.jsx("path",{d:"M31 26Q23 34 29 40",fill:"none",stroke:"#e9fcff",strokeWidth:"4",strokeLinecap:"round"}),ce.jsx("path",{d:"M49 28L51 33L56 35L51 37L49 42L47 37L42 35L47 33Z",fill:"#fff9ef"})]}):o==="cheese"?ce.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ce.jsx("path",{d:"M10 25L42 9L69 24V43L10 43Z",fill:"#e2a83b"}),ce.jsx("path",{d:"M10 25L42 9L69 24Z",fill:"#ffe087"}),ce.jsx("circle",{cx:"24",cy:"33",r:"5",fill:"#b7802c"}),ce.jsx("circle",{cx:"51",cy:"35",r:"6",fill:"#b7802c"}),ce.jsx("ellipse",{cx:"41",cy:"21",rx:"5",ry:"2.7",fill:"#d79730"})]}):ce.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ce.jsx("ellipse",{cx:"40",cy:"29",rx:"28",ry:"18",fill:"#b8a5ef"}),ce.jsx("ellipse",{cx:"32",cy:"21",rx:"16",ry:"7",fill:"#d7c7ff",opacity:"0.5"})]})}function El({name:o}){const t={moon:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",sun:"M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",volume:"M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",mute:"M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",fullscreen:"M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",reset:"M4 10a8 8 0 1 1 2 7M4 4v6h6",rotate:"M19 9c-1-3-13-3-14 0s12 6 14 2M16 7l3 2-3 3M5 15v2c0 4 14 4 14 0v-2"};return ce.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:ce.jsx("path",{d:t[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}function iC(){const[o,t]=Sn.useState(sc[0].id),[i,s]=Sn.useState("crispy"),[l,c]=Sn.useState("idle"),[h,d]=Sn.useState(!1),[m,p]=Sn.useState(!0),S=Sn.useRef(null),g=Sn.useRef(null),_=Sn.useRef(null),y=Sn.useRef(null),b=Sn.useRef(m),N=Sn.useRef(!1),M=Sn.useRef(null),x=sc.find(I=>I.id===o)??sc[0];Sn.useEffect(()=>{b.current=m,y.current&&(m||(y.current.disable(),_.current&&(_.current.soundFeedback=void 0)))},[m]);const T=Sn.useCallback(async()=>{if(!b.current)return;y.current||(y.current=new EE);const I=y.current;I.mode=i==="crispy"?"crunchy":"gel",I.resume(),I.enabled?_.current&&!_.current.soundFeedback&&(_.current.soundFeedback=(J,ot)=>I.update(J,ot),_.current.onCrack=()=>I.triggerCrack()):await I.enable()&&_.current&&(_.current.soundFeedback=(ot,H)=>I.update(ot,H),_.current.onCrack=()=>I.triggerCrack())},[i]),P=I=>{I.button!==0||(T(),!_.current?.pointerDown(I.clientX,I.clientY))||(M.current=I.pointerId,I.currentTarget.setPointerCapture(I.pointerId),N.current=!0)},w=I=>{!N.current||M.current!==I.pointerId||_.current?.pointerMove(I.clientX,I.clientY)},O=I=>{M.current===I.pointerId&&(M.current=null,N.current=!1,_.current?.pointerUp())},U=I=>{(I.key===" "||I.key==="Enter")&&!I.repeat&&!N.current?(I.preventDefault(),T(),N.current=!0,_.current?.beginStandardPress()):I.key==="Escape"&&_.current?.reset()},E=I=>{(I.key===" "||I.key==="Enter")&&(I.preventDefault(),N.current=!1,_.current?.pointerUp())},D=Sn.useCallback(()=>{N.current=!1,M.current=null,_.current?.reset()},[]),W=Sn.useCallback(()=>{_.current?.rotate()},[]),z=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return Sn.useEffect(()=>{const I=g.current,J=S.current;if(!I||!J)return;const ot=new eC(I,x,i,c);ot.setTheme(h),_.current=ot;const H=()=>{const K=J.getBoundingClientRect();ot.resize(K.width,K.height)},et=new ResizeObserver(H);et.observe(J),H();let q,V=performance.now();const ft=K=>{const ct=(K-V)/1e3;V=K,ot.update(ct),q=requestAnimationFrame(ft)};q=requestAnimationFrame(ft);const Z=()=>{document.hidden&&(y.current?.quiet(),ot.pointerUp())};return document.addEventListener("visibilitychange",Z),()=>{cancelAnimationFrame(q),et.disconnect(),document.removeEventListener("visibilitychange",Z),y.current?.quiet(),ot.dispose(),_.current===ot&&(_.current=null)}},[]),Sn.useEffect(()=>{_.current?.setItemAndEffect(x,i),y.current?.setMode(i==="crispy"?"crunchy":"gel")},[x,i]),Sn.useEffect(()=>{_.current?.setTheme(h)},[h]),ce.jsxs("main",{className:`app-shell ${h?"is-dark":""}`,children:[ce.jsx("section",{ref:S,className:`stage-shell status-${l}`,children:ce.jsx("canvas",{ref:g,className:"stage-surface simulation-canvas",role:"application",tabIndex:"0","aria-label":`${x.name} (${i}) — hold or drag to squish`,onPointerDown:P,onPointerMove:w,onPointerUp:O,onPointerCancel:O,onKeyDown:U,onKeyUp:E})}),ce.jsxs("nav",{className:"options-bar","aria-label":"Shapes and finishes",children:[ce.jsx("div",{className:"shape-picker",role:"group","aria-label":"Pick a shape",children:sc.map(I=>ce.jsxs("button",{className:`shape-option ${I.id===o?"is-selected":""}`,type:"button",onClick:()=>t(I.id),title:I.note,"aria-pressed":I.id===o,children:[ce.jsx(nC,{id:I.id}),ce.jsx("span",{className:"shape-name",children:I.name})]},I.id))}),ce.jsx("div",{className:"finish-picker",role:"group","aria-label":"Surface finish",children:ME.map(I=>ce.jsx("button",{type:"button",className:`finish-option ${i===I.id?"is-selected":""}`,onClick:()=>s(I.id),"aria-pressed":i===I.id,children:I.label},I.id))}),ce.jsxs("div",{className:"option-actions",children:[ce.jsx("button",{className:"icon-button",type:"button",onClick:W,"aria-label":"Rotate view",title:"Rotate",children:ce.jsx(El,{name:"rotate"})}),ce.jsx("button",{className:"icon-button",type:"button",onClick:()=>d(I=>!I),"aria-label":"Toggle theme","aria-pressed":h,title:"Theme",children:ce.jsx(El,{name:h?"sun":"moon"})}),ce.jsx("button",{className:"icon-button",type:"button",onClick:()=>p(I=>!I),"aria-label":"Toggle sound","aria-pressed":m,title:"Sound",children:ce.jsx(El,{name:m?"volume":"mute"})}),ce.jsx("button",{className:"icon-button",type:"button",onClick:D,"aria-label":"Reset shape",title:"Reset",children:ce.jsx(El,{name:"reset"})}),ce.jsx("button",{className:"icon-button",type:"button",onClick:z,"aria-label":"Fullscreen",title:"Fullscreen",children:ce.jsx(El,{name:"fullscreen"})})]})]})]})}xE.createRoot(document.getElementById("root")).render(ce.jsx(Sn.StrictMode,{children:ce.jsx(iC,{})}));
