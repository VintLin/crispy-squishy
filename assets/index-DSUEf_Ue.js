(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var rd={exports:{}},rl={};var $_;function zy(){if($_)return rl;$_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return rl.Fragment=e,rl.jsx=i,rl.jsxs=i,rl}var tv;function Fy(){return tv||(tv=1,rd.exports=zy()),rd.exports}var pn=Fy(),od={exports:{}},re={};var ev;function By(){if(ev)return re;ev=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(U){return U===null||typeof U!="object"?null:(U=E&&U[E]||U["@@iterator"],typeof U=="function"?U:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},v=Object.assign,S={};function C(U,K,St){this.props=U,this.context=K,this.refs=S,this.updater=St||D}C.prototype.isReactComponent={},C.prototype.setState=function(U,K){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,K,"setState")},C.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function O(){}O.prototype=C.prototype;function w(U,K,St){this.props=U,this.context=K,this.refs=S,this.updater=St||D}var I=w.prototype=new O;I.constructor=w,v(I,C.prototype),I.isPureReactComponent=!0;var P=Array.isArray;function y(){}var N={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function X(U,K,St){var yt=St.ref;return{$$typeof:o,type:U,key:K,ref:yt!==void 0?yt:null,props:St}}function q(U,K){return X(U.type,K,U.props)}function j(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function ht(U){var K={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(St){return K[St]})}var k=/\/+/g;function it(U,K){return typeof U=="object"&&U!==null&&U.key!=null?ht(""+U.key):K.toString(36)}function B(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(y,y):(U.status="pending",U.then(function(K){U.status==="pending"&&(U.status="fulfilled",U.value=K)},function(K){U.status==="pending"&&(U.status="rejected",U.reason=K)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function V(U,K,St,yt,Mt){var Bt=typeof U;(Bt==="undefined"||Bt==="boolean")&&(U=null);var te=!1;if(U===null)te=!0;else switch(Bt){case"bigint":case"string":case"number":te=!0;break;case"object":switch(U.$$typeof){case o:case e:te=!0;break;case M:return te=U._init,V(te(U._payload),K,St,yt,Mt)}}if(te)return Mt=Mt(U),te=yt===""?"."+it(U,0):yt,P(Mt)?(St="",te!=null&&(St=te.replace(k,"$&/")+"/"),V(Mt,K,St,"",function(ve){return ve})):Mt!=null&&(j(Mt)&&(Mt=q(Mt,St+(Mt.key==null||U&&U.key===Mt.key?"":(""+Mt.key).replace(k,"$&/")+"/")+te)),K.push(Mt)),1;te=0;var Et=yt===""?".":yt+":";if(P(U))for(var Gt=0;Gt<U.length;Gt++)yt=U[Gt],Bt=Et+it(yt,Gt),te+=V(yt,K,St,Bt,Mt);else if(Gt=b(U),typeof Gt=="function")for(U=Gt.call(U),Gt=0;!(yt=U.next()).done;)yt=yt.value,Bt=Et+it(yt,Gt++),te+=V(yt,K,St,Bt,Mt);else if(Bt==="object"){if(typeof U.then=="function")return V(B(U),K,St,yt,Mt);throw K=String(U),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return te}function ut(U,K,St){if(U==null)return U;var yt=[],Mt=0;return V(U,yt,"","",function(Bt){return K.call(St,Bt,Mt++)}),yt}function at(U){if(U._status===-1){var K=U._result,St=K();St.then(function(yt){(U._status===0||U._status===-1)&&(U._status=1,U._result=yt,St.status===void 0&&(St.status="fulfilled",St.value=yt))},function(yt){(U._status===0||U._status===-1)&&(U._status=2,U._result=yt,St.status===void 0&&(St.status="rejected",St.reason=yt))}),U._status===-1&&(U._status=0,U._result=St)}if(U._status===1)return U._result.default;throw U._result}var Y=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function gt(U){var K=N.T,St={};St.types=K!==null?K.types:null,N.T=St;try{var yt=U(),Mt=N.S;Mt!==null&&Mt(St,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(y,Y)}catch(Bt){Y(Bt)}finally{K!==null&&St.types!==null&&(K.types=St.types),N.T=K}}function Rt(U){var K=N.T;if(K!==null){var St=K.types;St===null?K.types=[U]:St.indexOf(U)===-1&&St.push(U)}else gt(Rt.bind(null,U))}var Kt={map:ut,forEach:function(U,K,St){ut(U,function(){K.apply(this,arguments)},St)},count:function(U){var K=0;return ut(U,function(){K++}),K},toArray:function(U){return ut(U,function(K){return K})||[]},only:function(U){if(!j(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return re.Activity=g,re.Children=Kt,re.Component=C,re.Fragment=i,re.Profiler=u,re.PureComponent=w,re.StrictMode=r,re.Suspense=_,re.ViewTransition=x,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,re.__COMPILER_RUNTIME={__proto__:null,c:function(U){return N.H.useMemoCache(U)}},re.addTransitionType=Rt,re.cache=function(U){return function(){return U.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(U,K,St){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var yt=v({},U.props),Mt=U.key;if(K!=null)for(Bt in K.key!==void 0&&(Mt=""+K.key),K)!$.call(K,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&K.ref===void 0||(yt[Bt]=K[Bt]);var Bt=arguments.length-2;if(Bt===1)yt.children=St;else if(1<Bt){for(var te=Array(Bt),Et=0;Et<Bt;Et++)te[Et]=arguments[Et+2];yt.children=te}return X(U.type,Mt,yt)},re.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},re.createElement=function(U,K,St){var yt,Mt={},Bt=null;if(K!=null)for(yt in K.key!==void 0&&(Bt=""+K.key),K)$.call(K,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Mt[yt]=K[yt]);var te=arguments.length-2;if(te===1)Mt.children=St;else if(1<te){for(var Et=Array(te),Gt=0;Gt<te;Gt++)Et[Gt]=arguments[Gt+2];Mt.children=Et}if(U&&U.defaultProps)for(yt in te=U.defaultProps,te)Mt[yt]===void 0&&(Mt[yt]=te[yt]);return X(U,Bt,Mt)},re.createRef=function(){return{current:null}},re.forwardRef=function(U){return{$$typeof:d,render:U}},re.isValidElement=j,re.lazy=function(U){return{$$typeof:M,_payload:{_status:-1,_result:U},_init:at}},re.memo=function(U,K){return{$$typeof:m,type:U,compare:K===void 0?null:K}},re.startTransition=gt,re.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},re.use=function(U){return N.H.use(U)},re.useActionState=function(U,K,St){return N.H.useActionState(U,K,St)},re.useCallback=function(U,K){return N.H.useCallback(U,K)},re.useContext=function(U){return N.H.useContext(U)},re.useDebugValue=function(){},re.useDeferredValue=function(U,K){return N.H.useDeferredValue(U,K)},re.useEffect=function(U,K){return N.H.useEffect(U,K)},re.useEffectEvent=function(U){return N.H.useEffectEvent(U)},re.useId=function(){return N.H.useId()},re.useImperativeHandle=function(U,K,St){return N.H.useImperativeHandle(U,K,St)},re.useInsertionEffect=function(U,K){return N.H.useInsertionEffect(U,K)},re.useLayoutEffect=function(U,K){return N.H.useLayoutEffect(U,K)},re.useMemo=function(U,K){return N.H.useMemo(U,K)},re.useOptimistic=function(U,K){return N.H.useOptimistic(U,K)},re.useReducer=function(U,K,St){return N.H.useReducer(U,K,St)},re.useRef=function(U){return N.H.useRef(U)},re.useState=function(U){return N.H.useState(U)},re.useSyncExternalStore=function(U,K,St){return N.H.useSyncExternalStore(U,K,St)},re.useTransition=function(){return N.H.useTransition()},re.version="19.3.1",re}var nv;function Np(){return nv||(nv=1,od.exports=By()),od.exports}var Ke=Np(),ld={exports:{}},ol={},ud={exports:{}},cd={};var iv;function Hy(){return iv||(iv=1,(function(o){function e(B,V){var ut=B.length;B.push(V);t:for(;0<ut;){var at=ut-1>>>1,Y=B[at];if(0<u(Y,V))B[at]=V,B[ut]=Y,ut=at;else break t}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var V=B[0],ut=B.pop();if(ut!==V){B[0]=ut;t:for(var at=0,Y=B.length,gt=Y>>>1;at<gt;){var Rt=2*(at+1)-1,Kt=B[Rt],U=Rt+1,K=B[U];if(0>u(Kt,ut))U<Y&&0>u(K,Kt)?(B[at]=K,B[U]=ut,at=U):(B[at]=Kt,B[Rt]=ut,at=Rt);else if(U<Y&&0>u(K,ut))B[at]=K,B[U]=ut,at=U;else break t}}return V}function u(B,V){var ut=B.sortIndex-V.sortIndex;return ut!==0?ut:B.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var _=[],m=[],M=1,g=null,x=3,E=!1,b=!1,D=!1,v=!1,S=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var V=i(m);V!==null;){if(V.callback===null)r(m);else if(V.startTime<=B)r(m),V.sortIndex=V.expirationTime,e(_,V);else break;V=i(m)}}function I(B){if(D=!1,w(B),!b)if(i(_)!==null)b=!0,P||(P=!0,j());else{var V=i(m);V!==null&&it(I,V.startTime-B)}}var P=!1,y=-1,N=5,$=-1;function X(){return v?!0:!(o.unstable_now()-$<N)}function q(){if(v=!1,P){var B=o.unstable_now();$=B;var V=!0;try{t:{b=!1,D&&(D=!1,C(y),y=-1),E=!0;var ut=x;try{e:{for(w(B),g=i(_);g!==null&&!(g.expirationTime>B&&X());){var at=g.callback;if(typeof at=="function"){g.callback=null,x=g.priorityLevel;var Y=at(g.expirationTime<=B);if(B=o.unstable_now(),typeof Y=="function"){g.callback=Y,w(B),V=!0;break e}g===i(_)&&r(_),w(B)}else r(_);g=i(_)}if(g!==null)V=!0;else{var gt=i(m);gt!==null&&it(I,gt.startTime-B),V=!1}}break t}finally{g=null,x=ut,E=!1}V=void 0}}finally{V?j():P=!1}}}var j;if(typeof O=="function")j=function(){O(q)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,k=ht.port2;ht.port1.onmessage=q,j=function(){k.postMessage(null)}}else j=function(){S(q,0)};function it(B,V){y=S(function(){B(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(B){switch(x){case 1:case 2:case 3:var V=3;break;default:V=x}var ut=x;x=V;try{return B()}finally{x=ut}},o.unstable_requestPaint=function(){v=!0},o.unstable_runWithPriority=function(B,V){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ut=x;x=B;try{return V()}finally{x=ut}},o.unstable_scheduleCallback=function(B,V,ut){var at=o.unstable_now();switch(typeof ut=="object"&&ut!==null?(ut=ut.delay,ut=typeof ut=="number"&&0<ut?at+ut:at):ut=at,B){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=ut+Y,B={id:M++,callback:V,priorityLevel:B,startTime:ut,expirationTime:Y,sortIndex:-1},ut>at?(B.sortIndex=ut,e(m,B),i(_)===null&&B===i(m)&&(D?(C(y),y=-1):D=!0,it(I,ut-at))):(B.sortIndex=Y,e(_,B),b||E||(b=!0,P||(P=!0,j()))),B},o.unstable_shouldYield=X,o.unstable_wrapCallback=function(B){var V=x;return function(){var ut=x;x=V;try{return B.apply(this,arguments)}finally{x=ut}}}})(cd)),cd}var av;function Gy(){return av||(av=1,ud.exports=Hy()),ud.exports}var fd={exports:{}},Fn={};var sv;function Vy(){if(sv)return Fn;sv=1;var o=Np();function e(M){var g="https://react.dev/errors/"+M;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+M+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(M,g,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===h?h:""+E,children:M,containerInfo:g,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(M,g){if(M==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Fn.browser=function(M){return{$$typeof:f,_reason:M}},Fn.createPortal=function(M,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(M,g,null,x)},Fn.flushSync=function(M){var g=_.T,x=r.p;try{if(_.T=null,r.p=2,M)return M()}finally{_.T=g,r.p=x,r.d.f()}},Fn.preconnect=function(M,g){typeof M=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(M,g))},Fn.prefetchDNS=function(M){typeof M=="string"&&r.d.D(M)},Fn.preinit=function(M,g){if(typeof M=="string"&&g&&typeof g.as=="string"){var x=g.as,E=m(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?r.d.S(M,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:D}):x==="script"&&r.d.X(M,{crossOrigin:E,integrity:b,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Fn.preinitModule=function(M,g){if(typeof M=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);r.d.M(M,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(M)},Fn.preload=function(M,g){if(typeof M=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,E=m(x,g.crossOrigin);r.d.L(M,x,{crossOrigin:E,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Fn.preloadModule=function(M,g){if(typeof M=="string")if(g){var x=m(g.as,g.crossOrigin);r.d.m(M,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(M)},Fn.requestFormReset=function(M){r.d.r(M)},Fn.unstable_batchedUpdates=function(M,g){return M(g)},Fn.useFormState=function(M,g,x){return _.H.useFormState(M,g,x)},Fn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Fn.version="19.3.1",Fn}var rv;function Xy(){if(rv)return fd.exports;rv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=Vy(),fd.exports}var ov;function ky(){if(ov)return ol;ov=1;var o=Gy(),e=Np(),i=Xy();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return _(l),t;if(c===s)return _(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var p=!1,A=l.child;A;){if(A===a){p=!0,a=l,s=c;break}if(A===s){p=!0,s=l,a=c;break}A=A.sibling}if(!p){for(A=c.child;A;){if(A===a){p=!0,a=c,s=l;break}if(A===s){p=!0,s=c,a=l;break}A=A.sibling}if(!p)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function M(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=M(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,s))return!0;a=a.sibling}return!1}function v(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,C=null;function O(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function w(t,n,a){return t===a?(C=t,!1):t===n?(C!==null&&(S=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,N=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),k=Symbol.for("react.consumer"),it=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),at=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),gt=Symbol.for("react.activity"),Rt=Symbol.for("react.legacy_hidden"),Kt=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),St=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ht:return"Profiler";case j:return"StrictMode";case V:return"Suspense";case ut:return"SuspenseList";case gt:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case X:return"Portal";case it:return t.displayName||"Context";case k:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case at:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case Y:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var te=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve={pending:!1,data:null,method:null,action:null},pe=[],Je=-1;function Pe(t){return{current:t}}function De(t){0>Je||(t.current=pe[Je],pe[Je]=null,Je--)}function ee(t,n){Je++,pe[Je]=t.current,t.current=n}var fn=Pe(null),je=Pe(null),hn=Pe(null),Dn=Pe(null);function Nn(t,n){switch(ee(hn,n),ee(je,t),ee(fn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?l_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=l_(n),t=u_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}De(fn),ee(fn,t)}function W(){De(fn),De(je),De(hn)}function Gn(t){var n=t.memoizedState;n!==null&&(Gr._currentValue=n.memoizedState,ee(Dn,t)),n=fn.current;var a=u_(n,t.type);n!==a&&(ee(je,t),ee(fn,a))}function ze(t){je.current===t&&(De(fn),De(je)),Dn.current===t&&(De(Dn),Gr._currentValue=ve)}var Xe,It;function ke(t){if(Xe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xe=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xe+t+It}var jt=!1;function ae(t,n){if(!t||jt)return"";jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ft){var Z=Ft}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ft){Z=Ft}vt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ft){Z=Ft}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ft){if(Ft&&Z&&typeof Ft.stack=="string")return[Ft.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),p=c[0],A=c[1];if(p&&A){var z=p.split(`
`),J=A.split(`
`);for(l=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;l<J.length&&!J[l].includes("DetermineComponentFrameRoot");)l++;if(s===z.length||l===J.length)for(s=z.length-1,l=J.length-1;1<=s&&0<=l&&z[s]!==J[l];)l--;for(;1<=s&&0<=l;s--,l--)if(z[s]!==J[l]){if(s!==1||l!==1)do if(s--,l--,0>l||z[s]!==J[l]){var ot=`
`+z[s].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=s&&0<=l);break}}}finally{jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ke(a):""}function L(t,n){switch(t.tag){case 26:case 27:case 5:return ke(t.type);case 16:return ke("Lazy");case 13:return t.child!==n&&n!==null?ke("Suspense Fallback"):ke("Suspense");case 19:return ke("SuspenseList");case 0:case 15:return ae(t.type,!1);case 11:return ae(t.type.render,!1);case 1:return ae(t.type,!0);case 31:return ke("Activity");case 30:return ke("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=L(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var et=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,xt=o.unstable_cancelCallback,Dt=o.unstable_shouldYield,Ot=o.unstable_requestPaint,ft=o.unstable_now,mt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,At=o.log,Lt=o.unstable_setDisableYieldValue,Qt=null,$t=null;function Tt(t){if(typeof At=="function"&&Lt(t),$t&&typeof $t.setStrictMode=="function")try{$t.setStrictMode(Qt,t)}catch{}}var kt=Math.clz32?Math.clz32:Ue,ue=Math.log,Ht=Math.LN2;function Ue(t){return t>>>=0,t===0?32:31-(ue(t)/Ht|0)|0}var en=256,ri=262144,Ts=4194304;function Li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function tr(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~c,s!==0?l=Li(s):(p&=A,p!==0?l=Li(p):a||(a=A&~t,a!==0&&(l=Li(a))))):(A=s&~c,A!==0?l=Li(A):p!==0?l=Li(p):a||(a=s&~t,a!==0&&(l=Li(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Fa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ho(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-kt(a),l=1<<s;n|=t[s],a&=~l}return n}function ha(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function er(){var t=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),t}function nr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ba(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ir(t,n,a,s,l,c){var p=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,z=t.expirationTimes,J=t.hiddenUpdates;for(a=p&~a;0<a;){var ot=31-kt(a),vt=1<<ot;A[ot]=0,z[ot]=-1;var Z=J[ot];if(Z!==null)for(J[ot]=null,ot=0;ot<Z.length;ot++){var rt=Z[ot];rt!==null&&(rt.lane&=-536870913)}a&=~vt}s!==0&&po(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~n))}function po(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-kt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function mo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-kt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Ha(t,n){var a=n&-n;return a=(a&42)!==0?1:go(a),(a&(t.suspendedLanes|n))!==0?0:a}function go(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ar(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function _o(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:W_(t.type))}function Dl(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Oi=Math.random().toString(36).slice(2),xn="__reactFiber$"+Oi,Un="__reactProps$"+Oi,R="__reactContainer$"+Oi,H="__reactEvents$"+Oi,ct="__reactListeners$"+Oi,nt="__reactHandles$"+Oi,st="__reactResources$"+Oi,Ct="__reactMarker$"+Oi,Xt="__reactLoad$"+Oi;function wt(t){delete t[xn],delete t[Un],delete t[ct],delete t[nt]}function zt(t){var n;if(n=t[xn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[xn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=A_(t);t!==null;){if(a=t[xn])return a;t=A_(t)}return n}t=a,a=t.parentNode}return null}function Wt(t){if(t=t[xn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ne(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ce(t){var n=t[st];return n||(n=t[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pt(t){t[Ct]=!0}function ge(t){t[Xt]=void 0}var nn=new Set,Fe={};function Ae(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Fe[t]=n,t=0;t<n.length;t++)nn.add(n[t])}var Yt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},Ce={};function da(t){return et.call(Ce,t)?!0:et.call(bn,t)?!1:Yt.test(t)?Ce[t]=!0:(bn[t]=!0,!1)}var se=!1;function bs(){var t=se;return se=!1,t}function oi(t,n,a){if(da(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Si(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function fe(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function Le(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Qe(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(p){a=""+p,c.call(this,p)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function on(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=Qe(t,n,""+t[n])}}function xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=jn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Nl=/[\n"\\]/g;function Mi(t){return t.replace(Nl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ic(t,n,a,s,l,c,p,A){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Le(n)):t.value!==""+Le(n)&&(t.value=""+Le(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?p==="number"&&t.value==n?zc(t,Le(t.value)):zc(t,Le(n)):a!=null?zc(t,Le(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Le(A):t.removeAttribute("name")}function Jp(t,n,a,s,l,c,p,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){on(t);return}a=a!=null?""+Le(a):"",n=n!=null?""+Le(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),on(t)}function zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function sr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+Le(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function jp(t,n,a){if(n!=null&&(n=""+Le(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Le(a):""}function $p(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(te(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Le(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),on(t)}function rr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var sx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||sx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function em(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",se=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(tm(t,l,s),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&tm(t,c,n[c])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ox=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return ox.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Wi(){}var Bc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var or=null,lr=null;function nm(t){var n=Wt(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ic(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Un]||null;if(!l)throw Error(r(90));Ic(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&xi(s)}break t;case"textarea":jp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&sr(t,!!a.multiple,n,!1)}}}var Gc=!1;function im(t,n,a){if(Gc)return t(n,a);Gc=!0;try{var s=t(n);return s}finally{if(Gc=!1,(or!==null||lr!==null)&&(Uu(),or&&(n=or,t=lr,lr=or=null,nm(n),t)))for(n=0;n<t.length;n++)nm(t[n])}}function vo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Un]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(pa)try{var So={};Object.defineProperty(So,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Vc=!1}var Ga=null,Xc=null,Ll=null;function am(){if(Ll)return Ll;var t,n=Xc,a=n.length,s,l="value"in Ga?Ga.value:Ga.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var p=a-t;for(s=1;s<=p&&n[a-s]===l[c-s];s++);return Ll=l.slice(t,1<s?1-s:void 0)}function Ol(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Pl(){return!0}function sm(){return!1}function qn(t){function n(a,s,l,c,p){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Pl:sm,this.isPropagationStopped=sm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=qn(Va),xo=y({},Va,{view:0,detail:0}),lx=qn(xo),kc,qc,Mo,zl=y({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(kc=t.screenX-Mo.screenX,qc=t.screenY-Mo.screenY):qc=kc=0,Mo=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:qc}}),rm=qn(zl),ux=y({},zl,{dataTransfer:0}),cx=qn(ux),fx=y({},xo,{relatedTarget:0}),Wc=qn(fx),hx=y({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),dx=qn(hx),px=y({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mx=qn(px),gx=y({},Va,{data:0}),om=qn(gx),_x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Sx[t])?!!n[t]:!1}function Yc(){return xx}var Mx=y({},xo,{key:function(t){if(t.key){var n=_x[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yx=qn(Mx),Ex=y({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=qn(Ex),Tx=y({},Va,{submitter:0}),bx=qn(Tx),Ax=y({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),Rx=qn(Ax),Cx=y({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),wx=qn(Cx),Dx=y({},zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Nx=qn(Dx),Ux=y({},Va,{newState:0,oldState:0,source:0}),Lx=qn(Ux),Ox=[9,13,27,32],Zc=pa&&"CompositionEvent"in window,yo=null;pa&&"documentMode"in document&&(yo=document.documentMode);var Px=pa&&"TextEvent"in window&&!yo,um=pa&&(!Zc||yo&&8<yo&&11>=yo),cm=" ",fm=!1;function hm(t,n){switch(t){case"keyup":return Ox.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ur=!1;function Ix(t,n){switch(t){case"compositionend":return dm(n);case"keypress":return n.which!==32?null:(fm=!0,cm);case"textInput":return t=n.data,t===cm&&fm?null:t;default:return null}}function zx(t,n){if(ur)return t==="compositionend"||!Zc&&hm(t,n)?(t=am(),Ll=Xc=Ga=null,ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return um&&n.locale!=="ko"?null:n.data;default:return null}}var Fx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Fx[t.type]:n==="textarea"}function mm(t,n,a,s){or?lr?lr.push(s):lr=[s]:or=s,n=Fu(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Eo=null,To=null;function Bx(t){n_(t,0)}function Fl(t){var n=ne(t);if(xi(n))return t}function gm(t,n){if(t==="change")return n}var _m=!1;if(pa){var Kc;if(pa){var Qc="oninput"in document;if(!Qc){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),Qc=typeof vm.oninput=="function"}Kc=Qc}else Kc=!1;_m=Kc&&(!document.documentMode||9<document.documentMode)}function Sm(){Eo&&(Eo.detachEvent("onpropertychange",xm),To=Eo=null)}function xm(t){if(t.propertyName==="value"&&Fl(To)){var n=[];mm(n,To,t,Hc(t)),im(Bx,n)}}function Hx(t,n,a){t==="focusin"?(Sm(),Eo=n,To=a,Eo.attachEvent("onpropertychange",xm)):t==="focusout"&&Sm()}function Gx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(To)}function Vx(t,n){if(t==="click")return Fl(n)}function Xx(t,n){if(t==="input"||t==="change")return Fl(n)}function kx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var li=typeof Object.is=="function"?Object.is:kx;function bo(t,n){if(li(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!et.call(n,l)||!li(t[l],n[l]))return!1}return!0}function Jc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ym(t,n){var a=Mm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Mm(a)}}function Em(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Em(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Tm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Jc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Jc(t.document)}return n}function jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var qx=pa&&"documentMode"in document&&11>=document.documentMode,cr=null,$c=null,Ao=null,tf=!1;function bm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||cr==null||cr!==Jc(s)||(s=cr,"selectionStart"in s&&jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ao&&bo(Ao,s)||(Ao=s,s=Fu($c,"onSelect"),0<s.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function As(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var fr={animationend:As("Animation","AnimationEnd"),animationiteration:As("Animation","AnimationIteration"),animationstart:As("Animation","AnimationStart"),transitionrun:As("Transition","TransitionRun"),transitionstart:As("Transition","TransitionStart"),transitioncancel:As("Transition","TransitionCancel"),transitionend:As("Transition","TransitionEnd")},ef={},Am={};pa&&(Am=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function Rs(t){if(ef[t])return ef[t];if(!fr[t])return t;var n=fr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Am)return ef[t]=n[a];return t}var Rm=Rs("animationend"),Cm=Rs("animationiteration"),wm=Rs("animationstart"),Wx=Rs("transitionrun"),Yx=Rs("transitionstart"),Zx=Rs("transitioncancel"),Dm=Rs("transitionend"),Nm=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function Pi(t,n){Nm.set(t,n),Ae(n,[t])}var Kx=0;function ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Bi.identifierPrefix;var a=Kx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Um(t){if(t==null||typeof t=="string")return t;var n=null,a=Nr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ga(t,n){return t=Um(t),n=Um(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yi=[],hr=0,af=0;function Hl(){for(var t=hr,n=af=hr=0;n<t;){var a=yi[n];yi[n++]=null;var s=yi[n];yi[n++]=null;var l=yi[n];yi[n++]=null;var c=yi[n];if(yi[n++]=null,s!==null&&l!==null){var p=s.pending;p===null?l.next=l:(l.next=p.next,p.next=l),s.pending=l}c!==0&&Lm(a,l,c)}}function Gl(t,n,a,s){yi[hr++]=t,yi[hr++]=n,yi[hr++]=a,yi[hr++]=s,af|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function sf(t,n,a,s){return Gl(t,n,a,s),Vl(t)}function Cs(t,n){return Gl(t,null,null,n),Vl(t)}function Lm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-kt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Vl(t){if(50<Zo)throw Zo=0,Nu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var dr={};function Qx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,s){return new Qx(t,n,a,s)}function rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _a(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Om(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,s,l,c){var p=0;if(s=t,typeof s=="function")rf(s)&&(p=1);else if(typeof s=="string")p=Ty(t,a,fn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case gt:return t=$n(31,a,n,l),t.elementType=gt,t.lanes=c,t;case q:return ws(a.children,l,c,n);case j:p=8,l|=24;break;case ht:return t=$n(12,a,n,l|2),t.elementType=ht,t.lanes=c,t;case V:return t=$n(13,a,n,l),t.elementType=V,t.lanes=c,t;case ut:return t=$n(19,a,n,l),t.elementType=ut,t.lanes=c,t;case Rt:case U:return t=l|32,t=$n(30,a,n,t),t.elementType=U,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case it:p=10;break t;case k:p=9;break t;case B:p=11;break t;case at:p=14;break t;case Y:p=16,s=null;break t}p=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=$n(p,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function ws(t,n,a,s){return t=$n(7,t,s,n),t.lanes=a,t}function of(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function Pm(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Im=new WeakMap;function Ei(t,n){if(typeof t=="object"&&t!==null){var a=Im.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},Im.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var pr=[],mr=0,kl=null,Ro=0,Ti=[],bi=0,Xa=null,Yi=1,Zi="";function va(t,n){pr[mr++]=Ro,pr[mr++]=kl,kl=t,Ro=n}function zm(t,n,a){Ti[bi++]=Yi,Ti[bi++]=Zi,Ti[bi++]=Xa,Xa=t;var s=Yi;t=Zi;var l=32-kt(s)-1;s&=~(1<<l),a+=1;var c=32-kt(n)+l;if(30<c){var p=l-l%5;c=(s&(1<<p)-1).toString(32),s>>=p,l-=p,Yi=1<<32-kt(n)+l|a<<l|s,Zi=c+t}else Yi=1<<c|a<<l|s,Zi=t}function ql(t){t.return!==null&&(va(t,1),zm(t,1,0))}function uf(t){for(;t===kl;)kl=pr[--mr],pr[mr]=null,Ro=pr[--mr],pr[mr]=null;for(;t===Xa;)Xa=Ti[--bi],Ti[bi]=null,Zi=Ti[--bi],Ti[bi]=null,Yi=Ti[--bi],Ti[bi]=null}function Fm(t,n){Ti[bi++]=Yi,Ti[bi++]=Zi,Ti[bi++]=Xa,Yi=n.id,Zi=n.overflow,Xa=t}var An=null,Ye=null,_e=!1,ka=null,Ai=!1,cf=Error(r(519));function qa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Co(Ei(n,t)),cf}function Bm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[xn]=t,n[Un]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<Qo.length;a++)xe(Qo[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Jp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),$p(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||r_(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||qa(t,!0)}function Wl(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:An=An.return}}function gr(t){if(t!==An)return!1;if(!_e)return Wl(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hh(t.type,t.memoizedProps)),a=!a),a&&Ye&&qa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ye=b_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ye=b_(t)}else n===27?(n=Ye,os(t.type)?(t=Kh,Kh=null,Ye=t):Ye=n):Ye=An?Ci(t.stateNode.nextSibling):null;return!0}function Ds(){Ye=An=null,_e=!1}function ff(){var t=ka;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),ka=null),t}function Co(t){ka===null?ka=[t]:ka.push(t)}var hf=Pe(null),Ns=null,Sa=null;function Wa(t,n,a){ee(hf,n._currentValue),n._currentValue=a}function xa(t){t._currentValue=hf.current,De(hf)}function Yl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function df(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=l;for(var z=0;z<n.length;z++)if(A.context===n[z]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),Yl(c.return,a,t),s||(p=null);break t}c=A.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(r(341));p.lanes|=a,c=p.alternate,c!==null&&(c.lanes|=a),Yl(p,a,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,p=l.alternate,p!==null&&(p.lanes|=a),Yl(l.return,a,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function Us(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(r(387));if(p=p.memoizedProps,p!==null){var A=l.type;li(l.pendingProps.value,p.value)||(t!==null?t.push(A):t=[A])}}else if(l===Dn.current){if(p=l.alternate,p===null)throw Error(r(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Gr):t=[Gr])}l=l.return}return t!==null&&df(n,t,a,s),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ls(t){Ns=t,Sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Hm(Ns,t)}function Kl(t,n){return Ns===null&&Ls(t),Hm(t,n)}function Hm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(t===null)throw Error(r(308));Sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Sa=Sa.next=n;return a}var Jx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},jx=o.unstable_scheduleCallback,$x=o.unstable_NormalPriority,mn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new Jx,data:new Map,refCount:0}}function wo(t){t.refCount--,t.refCount===0&&jx($x,function(){t.controller.abort()})}function Gm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Do=null;function tM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var No=null,mf=0,Os=0,_r=null;function eM(t,n){if(No===null){var a=No=[];mf=0,Os=Nh(),_r={status:"pending",value:void 0,then:function(s){a.push(s)}}}return mf++,n.then(Vm,Vm),n}function Vm(){if(--mf===0&&(Do=null,No!==null)){_r!==null&&(_r.status="fulfilled");var t=No;No=null,Os=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function nM(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Xm=Et.S;Et.S=function(t,n){if(P0=ft(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&eM(t,n),Do!==null)for(var a=Pr;a!==null;)Gm(a,Do),a=a.next;if(a=t.types,a!==null){for(var s=Pr;s!==null;)Gm(s,a),s=s.next;if(Os!==0){s=Do,s===null&&(s=Do=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Xm!==null&&Xm(t,n)};var Ps=Pe(null);function gf(){var t=Ps.current;return t!==null?t:We.pooledCache}function Ql(t,n){n===null?ee(Ps,Ps.current):ee(Ps,n.pool)}function km(){var t=gf();return t===null?null:{parent:mn._currentValue,pool:t}}var vr=Error(r(460)),_f=Error(r(474)),Jl=Error(r(542)),jl={then:function(){}};function qm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Wm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Wi,Wi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zm(t),t}throw zs=n,vr}}function Is(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zs=a,vr):a}}var zs=null;function Ym(){if(zs===null)throw Error(r(459));var t=zs;return zs=null,t}function Zm(t){if(t===vr||t===Jl)throw Error(r(483))}var Sr=null,Uo=0;function $l(t){var n=Uo;return Uo+=1,Sr===null&&(Sr=[]),Wm(Sr,t,n)}function Ya(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function tu(t,n){throw n.$$typeof===N?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Km(t){function n(Q,G){if(t){var tt=Q.deletions;tt===null?(Q.deletions=[G],Q.flags|=16):tt.push(G)}}function a(Q,G){if(!t)return null;for(;G!==null;)n(Q,G),G=G.sibling;return null}function s(Q){for(var G=new Map;Q!==null;)Q.key===null?G.set(Q.index,Q):G.set(Q.key,Q),Q=Q.sibling;return G}function l(Q,G){return Q=_a(Q,G),Q.index=0,Q.sibling=null,Q}function c(Q,G,tt){return Q.index=tt,t?(tt=Q.alternate,tt!==null?(tt=tt.index,tt<G?(Q.flags|=2,G):tt):(Q.flags|=134217730,G)):(Q.flags|=1048576,G)}function p(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function A(Q,G,tt,_t){return G===null||G.tag!==6?(G=of(tt,Q.mode,_t),G.return=Q,G):(G=l(G,tt),G.return=Q,G)}function z(Q,G,tt,_t){var qt=tt.type;return qt===q?(Q=ot(Q,G,tt.props.children,_t,tt.key),Ya(Q,tt),Q):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Y&&Is(qt)===G.type)?(G=l(G,tt.props),Ya(G,tt),G.return=Q,G):(G=Xl(tt.type,tt.key,tt.props,null,Q.mode,_t),Ya(G,tt),G.return=Q,G)}function J(Q,G,tt,_t){return G===null||G.tag!==4||G.stateNode.containerInfo!==tt.containerInfo||G.stateNode.implementation!==tt.implementation?(G=lf(tt,Q.mode,_t),G.return=Q,G):(G=l(G,tt.children||[]),G.return=Q,G)}function ot(Q,G,tt,_t,qt){return G===null||G.tag!==7?(G=ws(tt,Q.mode,_t,qt),G.return=Q,G):(G=l(G,tt),G.return=Q,G)}function vt(Q,G,tt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=of(""+G,Q.mode,tt),G.return=Q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case $:return tt=Xl(G.type,G.key,G.props,null,Q.mode,tt),Ya(tt,G),tt.return=Q,tt;case X:return G=lf(G,Q.mode,tt),G.return=Q,G;case Y:return G=Is(G),vt(Q,G,tt)}if(te(G)||yt(G))return G=ws(G,Q.mode,tt,null),G.return=Q,G;if(typeof G.then=="function")return vt(Q,$l(G),tt);if(G.$$typeof===it)return vt(Q,Kl(Q,G),tt);tu(Q,G)}return null}function Z(Q,G,tt,_t){var qt=G!==null?G.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return qt!==null?null:A(Q,G,""+tt,_t);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case $:return tt.key===qt?z(Q,G,tt,_t):null;case X:return tt.key===qt?J(Q,G,tt,_t):null;case Y:return tt=Is(tt),Z(Q,G,tt,_t)}if(te(tt)||yt(tt))return qt!==null?null:ot(Q,G,tt,_t,null);if(typeof tt.then=="function")return Z(Q,G,$l(tt),_t);if(tt.$$typeof===it)return Z(Q,G,Kl(Q,tt),_t);tu(Q,tt)}return null}function rt(Q,G,tt,_t,qt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return Q=Q.get(tt)||null,A(G,Q,""+_t,qt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case $:return Q=Q.get(_t.key===null?tt:_t.key)||null,z(G,Q,_t,qt);case X:return Q=Q.get(_t.key===null?tt:_t.key)||null,J(G,Q,_t,qt);case Y:return _t=Is(_t),rt(Q,G,tt,_t,qt)}if(te(_t)||yt(_t))return Q=Q.get(tt)||null,ot(G,Q,_t,qt,null);if(typeof _t.then=="function")return rt(Q,G,tt,$l(_t),qt);if(_t.$$typeof===it)return rt(Q,G,tt,Kl(G,_t),qt);tu(G,_t)}return null}function Ft(Q,G,tt,_t){for(var qt=null,Te=null,Jt=G,ie=G=0,vn=null;Jt!==null&&ie<tt.length;ie++){Jt.index>ie?(vn=Jt,Jt=null):vn=Jt.sibling;var we=Z(Q,Jt,tt[ie],_t);if(we===null){Jt===null&&(Jt=vn);break}t&&Jt&&we.alternate===null&&n(Q,Jt),G=c(we,G,ie),Te===null?qt=we:Te.sibling=we,Te=we,Jt=vn}if(ie===tt.length)return a(Q,Jt),_e&&va(Q,ie),qt;if(Jt===null){for(;ie<tt.length;ie++)Jt=vt(Q,tt[ie],_t),Jt!==null&&(G=c(Jt,G,ie),Te===null?qt=Jt:Te.sibling=Jt,Te=Jt);return _e&&va(Q,ie),qt}for(Jt=s(Jt);ie<tt.length;ie++)vn=rt(Jt,Q,ie,tt[ie],_t),vn!==null&&(t&&(we=vn.alternate,we!==null&&Jt.delete(we.key===null?ie:we.key)),G=c(vn,G,ie),Te===null?qt=vn:Te.sibling=vn,Te=vn);return t&&Jt.forEach(function(hs){return n(Q,hs)}),_e&&va(Q,ie),qt}function Zt(Q,G,tt,_t){if(tt==null)throw Error(r(151));for(var qt=null,Te=null,Jt=G,ie=G=0,vn=null,we=tt.next();Jt!==null&&!we.done;ie++,we=tt.next()){Jt.index>ie?(vn=Jt,Jt=null):vn=Jt.sibling;var hs=Z(Q,Jt,we.value,_t);if(hs===null){Jt===null&&(Jt=vn);break}t&&Jt&&hs.alternate===null&&n(Q,Jt),G=c(hs,G,ie),Te===null?qt=hs:Te.sibling=hs,Te=hs,Jt=vn}if(we.done)return a(Q,Jt),_e&&va(Q,ie),qt;if(Jt===null){for(;!we.done;ie++,we=tt.next())we=vt(Q,we.value,_t),we!==null&&(G=c(we,G,ie),Te===null?qt=we:Te.sibling=we,Te=we);return _e&&va(Q,ie),qt}for(Jt=s(Jt);!we.done;ie++,we=tt.next())we=rt(Jt,Q,ie,we.value,_t),we!==null&&(t&&(vn=we.alternate,vn!==null&&Jt.delete(vn.key===null?ie:vn.key)),G=c(we,G,ie),Te===null?qt=we:Te.sibling=we,Te=we);return t&&Jt.forEach(function(Iy){return n(Q,Iy)}),_e&&va(Q,ie),qt}function de(Q,G,tt,_t){if(typeof tt=="object"&&tt!==null&&tt.type===q&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case $:t:{for(var qt=tt.key;G!==null;){if(G.key===qt){if(qt=tt.type,qt===q){if(G.tag===7){a(Q,G.sibling),_t=l(G,tt.props.children),Ya(_t,tt),_t.return=Q,Q=_t;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Y&&Is(qt)===G.type){a(Q,G.sibling),_t=l(G,tt.props),Ya(_t,tt),_t.return=Q,Q=_t;break t}a(Q,G);break}else n(Q,G);G=G.sibling}tt.type===q?(_t=ws(tt.props.children,Q.mode,_t,tt.key),Ya(_t,tt),_t.return=Q,Q=_t):(_t=Xl(tt.type,tt.key,tt.props,null,Q.mode,_t),Ya(_t,tt),_t.return=Q,Q=_t)}return p(Q);case X:t:{for(qt=tt.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===tt.containerInfo&&G.stateNode.implementation===tt.implementation){a(Q,G.sibling),_t=l(G,tt.children||[]),_t.return=Q,Q=_t;break t}else{a(Q,G);break}else n(Q,G);G=G.sibling}_t=lf(tt,Q.mode,_t),_t.return=Q,Q=_t}return p(Q);case Y:return tt=Is(tt),de(Q,G,tt,_t)}if(te(tt))return Ft(Q,G,tt,_t);if(yt(tt)){if(qt=yt(tt),typeof qt!="function")throw Error(r(150));return tt=qt.call(tt),Zt(Q,G,tt,_t)}if(typeof tt.then=="function")return de(Q,G,$l(tt),_t);if(tt.$$typeof===it)return de(Q,G,Kl(Q,tt),_t);tu(Q,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,G!==null&&G.tag===6?(a(Q,G.sibling),_t=l(G,tt),_t.return=Q,Q=_t):(a(Q,G),_t=of(tt,Q.mode,_t),_t.return=Q,Q=_t),p(Q)):a(Q,G)}return function(Q,G,tt,_t){try{Uo=0;var qt=de(Q,G,tt,_t);return Sr=null,qt}catch(Jt){if(Jt===vr||Jt===Jl)throw Jt;var Te=$n(29,Jt,null,Q.mode);return Te.lanes=_t,Te.return=Q,Te}}}var Fs=Km(!0),Qm=Km(!1),Za=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Vl(t),Lm(t,null,a),n}return Gl(t,s,n,a),Vl(t)}function Lo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,mo(t,a)}}function xf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Mf=!1;function Oo(){if(Mf){var t=_r;if(t!==null)throw t}}function Po(t,n,a,s){Mf=!1;var l=t.updateQueue;Za=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var z=A,J=z.next;z.next=null,p===null?c=J:p.next=J,p=z;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,A=ot.lastBaseUpdate,A!==p&&(A===null?ot.firstBaseUpdate=J:A.next=J,ot.lastBaseUpdate=z))}if(c!==null){var vt=l.baseState;p=0,ot=J=z=null,A=c;do{var Z=A.lane&-536870913,rt=Z!==A.lane;if(rt?(Ee&Z)===Z:(s&Z)===Z){Z!==0&&Z===Os&&(Mf=!0),ot!==null&&(ot=ot.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ft=t,Zt=A;Z=n;var de=a;switch(Zt.tag){case 1:if(Ft=Zt.payload,typeof Ft=="function"){vt=Ft.call(de,vt,Z);break t}vt=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Zt.payload,Z=typeof Ft=="function"?Ft.call(de,vt,Z):Ft,Z==null)break t;vt=y({},vt,Z);break t;case 2:Za=!0}}Z=A.callback,Z!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=l.callbacks,rt===null?l.callbacks=[Z]:rt.push(Z))}else rt={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ot===null?(J=ot=rt,z=vt):ot=ot.next=rt,p|=Z;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;rt=A,A=rt.next,rt.next=null,l.lastBaseUpdate=rt,l.shared.pending=null}}while(!0);ot===null&&(z=vt),l.baseState=z,l.firstBaseUpdate=J,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),is|=p,t.lanes=p,t.memoizedState=vt}}function Jm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function jm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Jm(a[t],n)}var Ja=Pe(null),eu=Pe(0);function $m(t,n){t=ba,ee(eu,t),ee(Ja,n),ba=t|n.baseLanes}function yf(){ee(eu,ba),ee(Ja,Ja.current)}function Ef(){ba=eu.current,De(Ja),De(eu)}var On=Pe(null),Vn=null;function ja(t){var n=t.alternate;ee(Pn,Pn.current&1),ee(On,t),Vn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(Vn=t)}function Tf(t){ee(Pn,Pn.current),ee(On,t),Vn===null&&(Vn=t)}function tg(t){t.tag===22?(ee(Pn,Pn.current),ee(On,t),Vn===null&&(Vn=t)):$a()}function $a(){ee(Pn,Pn.current),ee(On,On.current)}function ui(t){De(On),Vn===t&&(Vn=null),De(Pn)}var Pn=Pe(0);function Io(t,n){ee(On,On.current),ee(Pn,n)}function bf(t){De(Pn),De(On),Vn===t&&(Vn=null)}function nu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yh(a)||Zh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,he=null,qe=null,gn=null,iu=!1,xr=!1,Bs=!1,au=0,zo=0,Mr=null,iM=0;function ln(){throw Error(r(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!li(t[a],n[a]))return!1;return!0}function Rf(t,n,a,s,l,c){return Ma=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?zg:Fg,Bs=!1,c=a(s,l),Bs=!1,xr&&(c=ng(n,a,s,l)),eg(t),c}function eg(t){Et.H=fu;var n=qe!==null&&qe.next!==null;if(Ma=0,gn=qe=he=null,iu=!1,zo=0,Mr=null,n)throw Error(r(300));t===null||_n||(t=t.dependencies,t!==null&&Zl(t)&&(_n=!0))}function ng(t,n,a,s){he=t;var l=0;do{if(xr&&(Mr=null),zo=0,xr=!1,25<=l)throw Error(r(301));if(l+=1,gn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=fM,c=n(a,s)}while(xr);return c}function aM(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?Fo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(he.flags|=1024),n}function Cf(){var t=au!==0;return au=0,t}function wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(iu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}iu=!1}Ma=0,gn=qe=he=null,xr=!1,zo=au=0,Mr=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?he.memoizedState=gn=t:gn=gn.next=t,gn}function dn(){if(qe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=gn===null?he.memoizedState:gn.next;if(n!==null)gn=n,qe=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},gn===null?he.memoizedState=gn=t:gn=gn.next=t}return gn}function su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(t){var n=zo;return zo+=1,Mr===null&&(Mr=[]),t=Wm(Mr,t,n),n=he,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?zg:Fg),t}function ru(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fo(t);if(t.$$typeof===K)return;if(t.$$typeof===it)return Ln(t)}throw Error(r(438,String(t)))}function Nf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=su(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Kt;return n.index++,a}function ya(t,n){return typeof n=="function"?n(t):n}function ou(t){var n=dn();return Uf(n,qe,t)}function Uf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var A=p=null,z=null,J=n,ot=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(Ee&vt)===vt:(Ma&vt)===vt){var Z=J.revertLane;if(Z===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===Os&&(ot=!0);else if((Ma&Z)===Z){J=J.next,Z===Os&&(ot=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(A=z=vt,p=c):z=z.next=vt,he.lanes|=Z,is|=Z;vt=J.action,Bs&&a(c,vt),c=J.hasEagerState?J.eagerState:a(c,vt)}else Z={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(A=z=Z,p=c):z=z.next=Z,he.lanes|=vt,is|=vt;J=J.next}while(J!==null&&J!==n);if(z===null?p=c:z.next=A,!li(c,t.memoizedState)&&(_n=!0,ot&&(a=_r,a!==null)))throw a;t.memoizedState=c,t.baseState=p,t.baseQueue=z,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Lf(t){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);li(c,n.memoizedState)||(_n=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function ig(t,n,a){var s=he,l=dn(),c=_e;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var p=!li((qe||l).memoizedState,a);if(p&&(l.memoizedState=a,_n=!0),l=l.queue,If(rg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||p||gn!==null&&(gn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},sg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,We===null)throw Error(r(349));c||(Ma&127)!==0||ag(s,n,a)}return a}function ag(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=su(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function sg(t,n,a,s){n.value=a,n.getSnapshot=s,og(n)&&lg(t)}function rg(t,n,a){return a(function(){og(n)&&lg(t)})}function og(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!li(t,a)}catch{return!0}}function lg(t){var n=Cs(t,2);n!==null&&ii(n,t,2)}function Of(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Bs){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},n}function ug(t,n,a,s){return t.baseState=a,Uf(t,qe,typeof s=="function"?s:ya)}function sM(t,n,a,s,l){if(cu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Et.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,cg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function cg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Et.T,p={};p.types=c!==null?c.types:null,Et.T=p;try{var A=a(l,s),z=Et.S;z!==null&&z(p,A),fg(t,n,A)}catch(J){Pf(t,n,J)}finally{c!==null&&p.types!==null&&(c.types=p.types),Et.T=c}}else try{c=a(l,s),fg(t,n,c)}catch(J){Pf(t,n,J)}}function fg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){hg(t,n,s)},function(s){return Pf(t,n,s)}):hg(t,n,a)}function hg(t,n,a){n.status="fulfilled",n.value=a,dg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,cg(t,a)))}function Pf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,dg(n),n=n.next;while(n!==s)}t.action=null}function dg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function pg(t,n){return n}function mg(t,n){if(_e){var a=We.formState;if(a!==null){t:{var s=he;if(_e){if(Ye){e:{for(var l=Ye,c=Ai;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ci(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ye=Ci(l.nextSibling),s=l.data==="F!";break t}}qa(s)}s=!1}s&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pg,lastRenderedState:n},a.queue=s,a=Og.bind(null,he,s),s.dispatch=a,s=Of(!1),c=Gf.bind(null,he,!1,s.queue),s=Wn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=sM.bind(null,he,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function gg(t){var n=dn();return _g(n,qe,t)}function _g(t,n,a){if(n=Uf(t,n,pg)[0],t=ou(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Fo(n)}catch(p){throw p===vr?Jl:p}else s=n;n=dn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,yr(9,{destroy:void 0},rM.bind(null,l,a),null)),[s,c,t]}function rM(t,n){t.action=n}function vg(t){var n=dn(),a=qe;if(a!==null)return _g(n,a,t);dn(),n=n.memoizedState,a=dn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function yr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=su(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Sg(){return dn().memoizedState}function lu(t,n,a,s){var l=Wn();he.flags|=t,l.memoizedState=yr(1|n,{destroy:void 0},a,s===void 0?null:s)}function uu(t,n,a,s){var l=dn();s=s===void 0?null:s;var c=l.memoizedState.inst;qe!==null&&s!==null&&Af(s,qe.memoizedState.deps)?l.memoizedState=yr(n,c,a,s):(he.flags|=t,l.memoizedState=yr(1|n,c,a,s))}function xg(t,n){lu(8390656,8,t,n)}function If(t,n){uu(2048,8,t,n)}function oM(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=su(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Mg(t){var n=dn().memoizedState;return oM({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function yg(t,n){return uu(4,2,t,n)}function Eg(t,n){return uu(4,4,t,n)}function Tg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function bg(t,n,a){a=a!=null?a.concat([t]):null,uu(4,4,Tg.bind(null,n,t),a)}function zf(){}function Ag(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Af(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Rg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Af(n,s[1]))return s[0];if(s=t(),Bs){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[s,n],s}function Ff(t,n,a){return a===void 0||(Ma&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=z0(),he.lanes|=t,is|=t,a)}function Cg(t,n,a,s){return li(a,n)?a:Ja.current!==null?(t=Ff(t,a,s),li(t,n)||(_n=!0),t):(Ma&106)===0||(Ma&1073741824)!==0&&(Ee&261930)===0?(_n=!0,t.memoizedState=a):(t=z0(),he.lanes|=t,is|=t,n)}function wg(t,n,a,s,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var p=Et.T,A={};A.types=p!==null?p.types:null,Et.T=A,Gf(t,!1,n,a);try{var z=l(),J=Et.S;if(J!==null&&J(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ot=nM(z,s);Bo(t,n,ot,di(t))}else Bo(t,n,s,di(t))}catch(vt){Bo(t,n,{then:function(){},status:"rejected",reason:vt},di())}finally{Gt.p=c,p!==null&&A.types!==null&&(p.types=A.types),Et.T=p}}function lM(){}function Bf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Dg(t).queue;wg(t,l,n,ve,a===null?lM:function(){return Ng(t),a(s)})}function Dg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ve,baseState:ve,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:ve},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Ng(t){var n=Dg(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},di())}function Hf(){return Ln(Gr)}function Ug(){return dn().memoizedState}function Lg(){return dn().memoizedState}function uM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();t=Ka(a);var s=Qa(n,t,a);s!==null&&(ii(s,n,a),Lo(s,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function cM(t,n,a){var s=di();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(t)?Pg(n,a):(a=sf(t,n,a,s),a!==null&&(ii(a,t,s),Ig(a,n,s)))}function Og(t,n,a){var s=di();Bo(t,n,a,s)}function Bo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(t))Pg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var p=n.lastRenderedState,A=c(p,a);if(l.hasEagerState=!0,l.eagerState=A,li(A,p))return Gl(t,n,l,0),We===null&&Hl(),!1}catch{}if(a=sf(t,n,l,s),a!==null)return ii(a,t,s),Ig(a,n,s),!0}return!1}function Gf(t,n,a,s){if(s={lane:2,revertLane:Nh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},cu(t)){if(n)throw Error(r(479))}else n=sf(t,a,s,2),n!==null&&ii(n,t,2)}function cu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Pg(t,n){xr=iu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Ig(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,mo(t,a)}}var fu={readContext:Ln,use:ru,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},zg={readContext:Ln,use:ru,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:xg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,lu(4194308,4,Tg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return lu(4194308,4,t,n)},useInsertionEffect:function(t,n){lu(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var s=t();if(Bs){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Wn();if(a!==void 0){var l=a(n);if(Bs){Tt(!0);try{a(n)}finally{Tt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=cM.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=Og.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:zf,useDeferredValue:function(t,n){var a=Wn();return Ff(a,t,n)},useTransition:function(){var t=Of(!1);return t=wg.bind(null,he,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,l=Wn();if(_e){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(Ee&127)!==0||ag(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,xg(rg.bind(null,s,c,t),[t]),s.flags|=2048,yr(9,{destroy:void 0},sg.bind(null,s,c,a,n),null),a},useId:function(){var t=Wn(),n=We.identifierPrefix;if(_e){var a=Zi,s=Yi;a=(s&~(1<<32-kt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=iM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:mg,useActionState:mg,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gf.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Nf,useCacheRefresh:function(){return Wn().memoizedState=uM.bind(null,he)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Fg={readContext:Ln,use:ru,useCallback:Ag,useContext:Ln,useEffect:If,useImperativeHandle:bg,useInsertionEffect:yg,useLayoutEffect:Eg,useMemo:Rg,useReducer:ou,useRef:Sg,useState:function(){return ou(ya)},useDebugValue:zf,useDeferredValue:function(t,n){var a=dn();return Cg(a,qe.memoizedState,t,n)},useTransition:function(){var t=ou(ya)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:ig,useId:Ug,useHostTransitionStatus:Hf,useFormState:gg,useActionState:gg,useOptimistic:function(t,n){var a=dn();return ug(a,qe,t,n)},useMemoCache:Nf,useCacheRefresh:Lg,useEffectEvent:Mg},fM={readContext:Ln,use:ru,useCallback:Ag,useContext:Ln,useEffect:If,useImperativeHandle:bg,useInsertionEffect:yg,useLayoutEffect:Eg,useMemo:Rg,useReducer:Lf,useRef:Sg,useState:function(){return Lf(ya)},useDebugValue:zf,useDeferredValue:function(t,n){var a=dn();return qe===null?Ff(a,t,n):Cg(a,qe.memoizedState,t,n)},useTransition:function(){var t=Lf(ya)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:ig,useId:Ug,useHostTransitionStatus:Hf,useFormState:vg,useActionState:vg,useOptimistic:function(t,n){var a=dn();return qe!==null?ug(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:Lg,useEffectEvent:Mg};function Vf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Xf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=di(),l=Ka(s);l.payload=n,a!=null&&(l.callback=a),n=Qa(t,l,s),n!==null&&(ii(n,t,s),Lo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=di(),l=Ka(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Qa(t,l,s),n!==null&&(ii(n,t,s),Lo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=di(),s=Ka(a);s.tag=2,n!=null&&(s.callback=n),n=Qa(t,s,a),n!==null&&(ii(n,t,a),Lo(n,t,a))}};function Bg(t,n,a,s,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,p):n.prototype&&n.prototype.isPureReactComponent?!bo(a,s)||!bo(l,c):!0}function Hg(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Xf.enqueueReplaceState(n,n.state,null)}function Hs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Gg(t){Bl(t)}function Vg(t){console.error(t)}function Xg(t){Bl(t)}function hu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function kg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,a){return a=Ka(a),a.tag=3,a.payload={element:null},a.callback=function(){hu(t,n)},a}function qg(t){return t=Ka(t),t.tag=3,t}function Wg(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){kg(n,a,s)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){kg(n,a,s),typeof l!="function"&&(as===null?as=new Set([this]):as.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function hM(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,l,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Lu():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ch(t,s,l)),!1;case 22:return a.flags|=65536,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ch(t,s,l)),!1}throw Error(r(435,a.tag))}return Ch(t,s,l),Lu(),!1}if(_e)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==cf&&(t=Error(r(422),{cause:s}),Co(Ei(t,a)))):(s!==cf&&(n=Error(r(423),{cause:s}),Co(Ei(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=Ei(s,a),l=kf(t.stateNode,s,l),xf(t,l),un!==4&&(un=2)),!1;var c=Error(r(520),{cause:s});if(c=Ei(c,a),Yo===null?Yo=[c]:Yo.push(c),un!==4&&(un=2),n===null)return!0;s=Ei(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=kf(a.stateNode,s,t),xf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(as===null||!as.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=qg(l),Wg(l,t,a,s),xf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var qf=Error(r(461)),_n=!1;function Mn(t,n,a,s){n.child=t===null?Qm(n,null,a,s):Fs(n,t.child,a,s)}function Yg(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var p={};for(var A in s)A!=="ref"&&(p[A]=s[A])}else p=s;return Ls(n),s=Rf(t,n,a,p,c,l),A=Cf(),t!==null&&!_n?(wf(t,n,l),Ea(t,n,l)):(_e&&A&&ql(n),n.flags|=1,Mn(t,n,s,l),n.child)}function Zg(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!rf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Kg(t,n,c,s,l)):(t=Xl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!$f(t,l)){var p=c.memoizedProps;if(a=a.compare,a=a!==null?a:bo,a(p,s)&&t.ref===n.ref)return Ea(t,n,l)}return n.flags|=1,t=_a(c,s),t.ref=n.ref,t.return=n,n.child=t}function Kg(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(bo(c,s)&&t.ref===n.ref)if(_n=!1,n.pendingProps=s=c,$f(t,l))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,Ea(t,n,l)}return Wf(t,n,a,s,l)}function Qg(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Jg(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(n,c!==null?c.cachePool:null),c!==null?$m(n,c):yf(),tg(n);else return s=n.lanes=536870912,Jg(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Ql(n,c.cachePool),$m(n,c),$a(),n.memoizedState=null):(t!==null&&Ql(n,null),yf(),$a());return Mn(t,n,l,a),n.child}function Ho(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jg(t,n,a,s,l){var c=gf();return c=c===null?null:{parent:mn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Ql(n,null),yf(),tg(n),t!==null&&Us(t,n,s,!0),n.childLanes=l,null}function du(t,n){return n=pu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function jg(t,n,a){return Fs(n,t.child,null,a),t=du(n,n.pendingProps),t.flags|=2,ui(n),n.memoizedState=null,t}function dM(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(s.mode==="hidden")return t=du(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ho(null,t);if(Tf(n),(t=Ye)?(t=T_(t,Ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,An=n,Ye=null)):t=null,t===null)throw qa(n);return n.lanes=536870912,null}return du(n,s)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(Tf(n),l)if(n.flags&256)n.flags&=-257,n=jg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(_n||Us(t,n,a,!1),l=(a&t.childLanes)!==0,_n||l){if(Ja.current===null){if(s=We,s!==null&&(p=Ha(s,a),p!==0&&p!==c.retryLane))throw c.retryLane=p,Cs(t,p),ii(s,t,p),qf;Lu()}n=jg(t,n,a)}else t=c.treeContext,Ye=Ci(p.nextSibling),An=n,_e=!0,ka=null,Ai=!1,t!==null&&Fm(n,t),n=du(n,s),n.flags|=134221824;return n}return t=_a(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Er(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Wf(t,n,a,s,l){return Ls(n),a=Rf(t,n,a,s,void 0,l),s=Cf(),t!==null&&!_n?(wf(t,n,l),Ea(t,n,l)):(_e&&s&&ql(n),n.flags|=1,Mn(t,n,a,l),n.child)}function $g(t,n,a,s,l,c){return Ls(n),n.updateQueue=null,a=ng(n,s,a,l),eg(t),s=Cf(),t!==null&&!_n?(wf(t,n,c),Ea(t,n,c)):(_e&&s&&ql(n),n.flags|=1,Mn(t,n,a,c),n.child)}function t0(t,n,a,s,l){if(Ls(n),n.stateNode===null){var c=dr,p=a.contextType;typeof p=="object"&&p!==null&&(c=Ln(p)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Xf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},vf(n),p=a.contextType,c.context=typeof p=="object"&&p!==null?Ln(p):dr,c.state=n.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(Vf(n,a,p,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Xf.enqueueReplaceState(c,c.state,null),Po(n,s,c,l),Oo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,z=Hs(a,A);c.props=z;var J=c.context,ot=a.contextType;p=dr,typeof ot=="object"&&ot!==null&&(p=Ln(ot));var vt=a.getDerivedStateFromProps;ot=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||J!==p)&&Hg(n,c,s,p),Za=!1;var Z=n.memoizedState;c.state=Z,Po(n,s,c,l),Oo(),J=n.memoizedState,A||Z!==J||Za?(typeof vt=="function"&&(Vf(n,a,vt,s),J=n.memoizedState),(z=Za||Bg(n,a,z,s,Z,J,p))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),c.props=s,c.state=J,c.context=p,s=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Sf(t,n),p=n.memoizedProps,ot=Hs(a,p),c.props=ot,vt=n.pendingProps,Z=c.context,J=a.contextType,z=dr,typeof J=="object"&&J!==null&&(z=Ln(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==vt||Z!==z)&&Hg(n,c,s,z),Za=!1,Z=n.memoizedState,c.state=Z,Po(n,s,c,l),Oo();var rt=n.memoizedState;p!==vt||Z!==rt||Za||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof A=="function"&&(Vf(n,a,A,s),rt=n.memoizedState),(ot=Za||Bg(n,a,ot,s,Z,rt,z)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(J||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,rt,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,rt,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=rt),c.props=s,c.state=rt,c.context=z,s=ot):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Er(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Fs(n,t.child,null,l),n.child=Fs(n,null,a,l)):Mn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ea(t,n,l),t}function e0(t,n,a,s){return Ds(),n.flags|=256,Mn(t,n,a,s),n.child}var Yf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zf(t){return{baseLanes:t,cachePool:km()}}function Kf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=hi),t}function n0(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),p&&(l=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(l?ja(n):$a(),(t=Ye)?(t=T_(t,Ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,An=n,Ye=null)):t=null,t===null)throw qa(n);return Zh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?($a(),l=n.mode,c=pu({mode:"hidden",children:c},l),s=ws(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Zf(a),s.childLanes=Kf(t,p,a),n.memoizedState=Yf,Ho(null,s)):(ja(n),Qf(n,c))}var A=t.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return pM(t,n,c,p,s,z,A,a)}return l?($a(),l=s.fallback,c=n.mode,A=t.child,z=A.sibling,s=_a(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,z!==null?l=_a(z,l):(l=ws(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Ho(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Zf(a):(c=l.cachePool,c!==null?(A=mn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=km(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=Kf(t,p,a),n.memoizedState=Yf,Ho(t.child,s)):(ja(n),a=t.child,t=a.sibling,a=_a(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=a,n.memoizedState=null,a)}function Qf(t,n){return n=pu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pu(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function mu(t,n,a){return Fs(n,t.child,null,a),t=Qf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function pM(t,n,a,s,l,c,p,A){if(a)return n.flags&256?(ja(n),n.flags&=-257,mu(t,n,A)):n.memoizedState!==null?($a(),n.child=t.child,n.flags|=128,null):($a(),c=l.fallback,p=n.mode,l=pu({mode:"visible",children:l.children},p),c=ws(c,p,A,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Fs(n,t.child,null,A),l=n.child,l.memoizedState=Zf(A),l.childLanes=Kf(t,s,A),n.memoizedState=Yf,Ho(null,l));if(ja(n),Zh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Co({value:l,source:null,stack:null})),mu(t,n,A)}if(_n||Us(t,n,A,!1),s=(A&t.childLanes)!==0,_n||s){if(Ja.current!==null)return mu(t,n,A);if(s=We,s!==null&&(l=Ha(s,A),l!==0&&l!==p.retryLane))throw p.retryLane=l,Cs(t,l),ii(s,t,l),qf;return Yh(c)||Lu(),mu(t,n,A)}return Yh(c)?(n.flags|=192,n.child=t.child,null):(t=p.treeContext,Ye=Ci(c.nextSibling),An=n,_e=!0,ka=null,Ai=!1,t!==null&&Fm(n,t),n=Qf(n,l.children),n.flags|=134221824,n)}function i0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Yl(t.return,n,a)}function a0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&nu(a)===null&&(n=t),t=t.sibling}return n}function gu(t,n,a,s,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=s,p.tail=a,p.tailMode=l,p.treeForkCount=c)}function Jf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function jf(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var p=Pn.current;if(n.flags&128)return Io(n,p),null;var A=(p&2)!==0;if(A?(p=p&1|2,n.flags|=128):p&=1,Io(n,p),l==="backwards"&&t!==null?(Jf(t),Mn(t,n,s,a),Jf(t)):Mn(t,n,s,a),s=_e?Ro:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i0(t,a,n);else if(t.tag===19)i0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=a0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Jf(n)),gu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&nu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gu(n,!0,a,null,c,s);break;case"together":gu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=a0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gu(n,!1,l,a,c,s)}return n.child}function s0(t,n,a){var s=n.pendingProps;return Wa(n,n.type,s.value),Mn(t,n,s.children,a),n.child}function Ea(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),is|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Us(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=_a(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=_a(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function mM(t,n,a){switch(n.tag){case 3:Nn(n,n.stateNode.containerInfo),Wa(n,mn,t.memoizedState.cache),Ds();break;case 27:case 5:Gn(n);break;case 4:Nn(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ja(n),n.flags|=128,null;s=Us(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?n0(t,n,a):(ja(n),t=Ea(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return jf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Us(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return jf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Io(n,Pn.current),s)break;return null;case 22:return n.lanes=0,Qg(t,n,a,n.pendingProps);case 24:Wa(n,mn,t.memoizedState.cache)}return Ea(t,n,a)}function r0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return _n=!1,mM(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,_e&&(n.flags&1048576)!==0&&zm(n,Ro,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Is(n.elementType),n.type=t,typeof t=="function")rf(t)?(s=Hs(t,s),n.tag=1,n=t0(null,n,t,s,a)):(n.tag=0,n=Wf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===B){n.tag=11,n=Yg(null,n,t,s,a);break t}else if(l===at){n.tag=14,n=Zg(null,n,t,s,a);break t}else if(l===it){n.tag=10,n.type=t,n=s0(null,n,a);break t}}throw n=Bt(t)||t,Error(r(306,n,""))}}return n;case 0:return Wf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Hs(s,n.pendingProps),t0(t,n,s,l,a);case 3:t:{if(Nn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Sf(t,n),Po(n,s,null,a);var p=n.memoizedState;if(s=p.cache,Wa(n,mn,s),s!==c.cache&&df(n,[mn],a,!0),Oo(),s=p.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=e0(t,n,s,a);break t}else if(s!==l){l=Ei(Error(r(424)),n),Co(l),n=e0(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ye=Ci(t.firstChild),An=n,_e=!0,ka=null,Ai=!0,a=Qm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ds(),s===l){n=Ea(t,n,a);break t}Mn(t,n,s,a)}n=n.child}return n;case 26:return Er(t,n),t===null?(a=N_(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=c_(n.type,n.pendingProps,hn.current,n)):n.memoizedState=N_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Gn(n),t===null&&_e&&(s=n.stateNode=R_(n.type,n.pendingProps,hn.current),An=n,Ai=!0,l=Ye,os(n.type)?(Kh=l,Ye=Ci(s.firstChild)):Ye=l),Mn(t,n,n.pendingProps.children,a),Er(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((l=s=Ye)&&(s=uy(s,n.type,n.pendingProps,Ai),s!==null?(n.stateNode=s,An=n,Ye=Ci(s.firstChild),Ai=!1,l=!0):l=!1),l||qa(n)),Gn(n),l=n.type,c=n.pendingProps,p=t!==null?t.memoizedProps:null,s=c.children,Hh(l,c)?s=null:p!==null&&Hh(l,p)&&(n.flags|=32),n.memoizedState!==null&&(l=Rf(t,n,aM,null,null,a),Gr._currentValue=l),Er(t,n),Mn(t,n,s,a),n.child;case 6:return t===null&&_e&&((t=a=Ye)&&(a=cy(a,n.pendingProps,Ai),a!==null?(n.stateNode=a,An=n,Ye=null,t=!0):t=!1),t||qa(n)),null;case 13:return n0(t,n,a);case 4:return Nn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Fs(n,null,s,a):Mn(t,n,s,a),n.child;case 11:return Yg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Er(t,n),Mn(t,n,s,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return s0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ls(n),l=Ln(l),s=s(l),n.flags|=1,Mn(t,n,s,a),n.child;case 14:return Zg(t,n,n.type,n.pendingProps,a);case 15:return Kg(t,n,n.type,n.pendingProps,a);case 19:return jf(t,n,a);case 31:return dM(t,n,a);case 22:return Qg(t,n,a,n.pendingProps);case 24:return Ls(n),s=Ln(mn),t===null?(l=gf(),l===null&&(l=We,c=pf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},vf(n),Wa(n,mn,l)):((t.lanes&a)!==0&&(Sf(t,n),Po(n,null,null,a),Oo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Wa(n,mn,s)):(s=c.cache,Wa(n,mn,s),s!==l.cache&&df(n,[mn],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&ql(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Er(t,n),Mn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ta(t){t.flags|=4}function th(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?P_(n,s):P_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(G0())t.flags|=8192;else throw zs=jl,_f}else t.flags&=-16777217}function o0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!I_(n))if(G0())t.flags|=8192;else throw zs=jl,_f}function _u(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?er():536870912,t.lanes|=n,Cr|=n)}function Go(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function gM(t,n,a){var s=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),xa(mn),W(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(gr(n)?Ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),Ze(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ta(n),c!==null?(Ze(n),o0(n,c)):(Ze(n),th(n,l,null,s,a))):c?c!==t.memoizedState?(Ta(n),Ze(n),o0(n,c)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ta(n),Ze(n),th(n,l,t,s,a)),null;case 27:if(ze(n),a=hn.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=fn.current,gr(n)?Bm(n):(t=R_(l,s,a),n.stateNode=t,Ta(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(ze(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(c=fn.current,gr(n))Bm(n);else{var p=jo(hn.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?p.createElement("select",{is:s.is}):p.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?p.createElement(l,{is:s.is}):p.createElement(l)}}c[xn]=n,c[Un]=s;t:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break t;for(;p.sibling===null;){if(p.return===null||p.return===n)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=c;t:switch(zn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ta(n)}}return Ze(n),n.subtreeFlags&=-33554433,th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ta(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=hn.current,gr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=An,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[xn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||r_(t.nodeValue,a)),t||qa(n,!0)}else t=jo(t).createTextNode(s),t[xn]=n,n.stateNode=t}return Ze(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=gr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[xn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ze(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=gr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[xn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),l=!1}else l=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_u(n,n.updateQueue),Ze(n),null);case 4:return W(),t===null&&Ph(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return xa(n.type),Ze(n),null;case 19:if(bf(n),s=n.memoizedState,s===null)return Ze(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Go(s,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=nu(t),c!==null){for(n.flags|=128,Go(s,!1),t=c.updateQueue,n.updateQueue=t,_u(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Om(a,t),a=a.sibling;return Io(n,Pn.current&1|2),_e&&va(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&ft()>wu&&(n.flags|=128,l=!0,Go(s,!1),n.lanes=4194304)}else{if(!l)if(t=nu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_u(n,t),Go(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!_e)return Ze(n),null}else 2*ft()-s.renderingStartTime>wu&&a!==536870912&&(n.flags|=128,l=!0,Go(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ft(),t.sibling=null,c=Pn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||_e?Io(n,c):(a=c,ee(On,n),ee(Pn,a),Vn===null&&(Vn=n)),_e&&va(n,s.treeForkCount),t}return Ze(n),null;case 22:case 23:return ui(n),Ef(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&_u(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&De(Ps),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),xa(mn),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(r(156,n.tag))}function _M(t,n){switch(uf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return xa(mn),W(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ze(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(r(340));Ds()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ui(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ds()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return xa(n.type),null;case 22:case 23:return ui(n),Ef(),t!==null&&De(Ps),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return xa(mn),null;case 25:return null;default:return null}}function l0(t,n){switch(uf(n),n.tag){case 3:xa(mn),W();break;case 26:case 27:case 5:ze(n);break;case 4:W();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:bf(n);break;case 10:xa(n.type);break;case 22:case 23:ui(n),Ef(),t!==null&&De(Ps);break;case 24:xa(mn)}}function Vo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,p=a.inst;s=c(),p.destroy=s}a=a.next}while(a!==l)}}catch(A){He(n,n.return,A)}}function ts(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var p=s.inst,A=p.destroy;if(A!==void 0){p.destroy=void 0,l=n;var z=a,J=A;try{J()}catch(ot){He(l,z,ot)}}}s=s.next}while(s!==c)}}catch(ot){He(n,n.return,ot)}}function u0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{jm(n,a)}catch(s){He(t,t.return,s)}}}function c0(t,n,a){a.props=Hs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){He(t,n,s)}}function Ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ma(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=__(c)),s=l.ref;break;case 7:if(t.stateNode===null){var p=new pi(t);g(t.child,!1,oy,p,void 0,void 0),t.stateNode=p}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){He(t,n,A)}}function In(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){He(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){He(t,n,l)}else a.current=null}function vu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)E_(t.stateNode,n[a])}function f0(t){for(var n=t.return;n!==null&&(nh(n)&&E_(t.stateNode,n.stateNode),!eh(n));)n=n.return}function Xo(t){for(var n=t.return;n!==null&&(nh(n)&&ly(t.stateNode,n.stateNode),!eh(n));)n=n.return}function eh(t){return t.tag===5||t.tag===3||t.tag===27}function nh(t){return t&&t.tag===7&&t.stateNode!==null}function ih(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){He(t,t.return,l)}}function ah(t,n,a){try{var s=t.stateNode;XM(s,t.type,a,n),s[Un]=n}catch(l){He(t,t.return,l)}}function h0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&os(t.type)||t.tag===4}function sh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||h0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&os(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Wi)),vu(t,s),se=!0;else if(l!==4&&(l===27&&(vu(t,s),s=null,os(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(rh(t,n,a,s),t=t.sibling;t!==null;)rh(t,n,a,s),t=t.sibling}function Su(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),vu(t,s),se=!0;else if(l!==4&&(l===27&&(vu(t,s),s=null,os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Su(t,n,a,s),t=t.sibling;t!==null;)Su(t,n,a,s),t=t.sibling}function d0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,s,a),n[xn]=t,n[Un]=a}catch(c){He(t,t.return,c)}}var xu=!1,ci=null;function p0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xu=!0)}var Qi=null;function m0(){var t=Qi;return Qi=null,t}var ti=0;function Tr(t,n,a,s,l){return ti=0,g0(t.child,n,a,s,l)}function g0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(s!==null){var A=Xh(p);s.push(A),A.view&&(c=!0)}else c||Xh(p).view&&(c=!0);xu=!0,m_(p,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||g0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Ji(t,n){for(;t!==null;)t.tag===5?g_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ji(t.child,n)),t=t.sibling}function Mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(Tr(t,a,n,null,!1)||Ji(t.child,!1))}t=t.sibling}}function oh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ma(s,a),c=ga(s.default,a.paired?s.share:s.enter);c!=="none"?Tr(t,l,c,null,!1)?(Mu(t),a.paired||n||Ur(t,s.onEnter)):Ji(t.child,!1):Mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t,n),t=t.sibling;else Mu(t)}function lh(t){if(ci!==null&&ci.size!==0){var n=ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=ga(a.default,a.share);if(c!=="none"&&(Tr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ur(t,a.onShare)):Ji(t.child,!1)),n.delete(s),n.size===0)break}}}lh(t)}t=t.sibling}}}function uh(t){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode),s=ci!==null?ci.get(a):void 0,l=ga(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Tr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ci.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Ji(t.child,!1)),ci!==null&&lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t),t=t.sibling;else ci!==null&&lh(t)}function _0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode);n=ga(n.default,n.update),t.flags&=-5,n!=="none"&&Tr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&_0(t);t=t.sibling}}function ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ji(t.child,!1))}ch(t)}t=t.sibling}}function yu(t){if(t.tag===30)t.stateNode.paired=null,Ji(t.child,!1),ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yu(t),t=t.sibling;else ch(t)}function v0(t){for(t=t.child;t!==null;)t.tag===30?Ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&v0(t),t=t.sibling}function fh(t,n,a,s,l,c,p){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&ti<c.length){var J=c[ti],ot=Xh(z);(J.view||ot.view)&&(A=!0);var vt;if(vt=(t.flags&4)===0)if(ot.clip)vt=!0;else{vt=J.rect;var Z=ot.rect;vt=vt.y!==Z.y||vt.x!==Z.x||vt.height!==Z.height||vt.width!==Z.width}vt&&(t.flags|=4),ot.abs?ot=!J.abs:(J=J.rect,ot=ot.rect,ot=J.height!==ot.height||J.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&m_(z,ti===0?a:a+"_"+ti,l),A&&(t.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(z,ti===0?s:s+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?t.flags|=n.flags&32:fh(t,n.child,a,s,l,c,p)&&(A=!0));n=n.sibling}return A}function S0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ma(a,s),c=ga(a.default,a.update),p;p=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;ti=0,l=fh(s,A,l,l,c,p,!1),(t.flags&4)!==0&&l&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&S0(t);t=t.sibling}}var Rn=!1,Ie=!1,ji=!1,hh=!1,x0=typeof WeakSet=="function"?WeakSet:Set,Cn=null,$i=!1,ko=!1,Eu=!1,dh=!1;function vM(t,n,a){if(t=t.containerInfo,Fh=Vr,t=Tm(t),jc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{s.nodeType,p.nodeType}catch{s=null;break t}var A=0,z=-1,J=-1,ot=0,vt=0,Z=t,rt=null;e:for(;;){for(var Ft;Z!==s||c!==0&&Z.nodeType!==3||(z=A+c),Z!==p||l!==0&&Z.nodeType!==3||(J=A+l),Z.nodeType===3&&(A+=Z.nodeValue.length),(Ft=Z.firstChild)!==null;)rt=Z,Z=Ft;for(;;){if(Z===t)break e;if(rt===s&&++ot===c&&(z=A),rt===p&&++vt===l&&(J=A),(Ft=Z.nextSibling)!==null)break;Z=rt,rt=Z.parentNode}Z=Ft}s=z===-1||J===-1?null:{start:z,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(Bh={focusedElem:t,selectionRange:s},Vr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(t=Cn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&uh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&p0(t),Tu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&uh(s),Tu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&p0(t),Tu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Cn=s):(a&&_0(t),Tu(a))}}ci=null}function Tu(t){for(;Cn!==null;){var n=Cn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var p=Hs(n.type,l);a=c.getSnapshotBeforeUpdate(p,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){He(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Wh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Wh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ma(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ga(l.default,l.update),l!=="none"&&Tr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Cn=s;break}Cn=n.return}}function M0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ta(t,a),s&4&&Vo(5,a);break;case 1:if(ta(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(p){He(a,a.return,p)}else{var l=Hs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){He(a,a.return,p)}}s&64&&u0(a),s&512&&Ki(a,a.return);break;case 3:if(ta(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{jm(t,n)}catch(p){He(a,a.return,p)}}break;case 27:n===null&&s&4&&d0(a);case 26:case 5:ta(t,a),n===null&&s&4&&ih(a),s&512&&Ki(a,a.return);break;case 12:ta(t,a);break;case 31:ta(t,a),s&4&&b0(t,a);break;case 13:ta(t,a),s&4&&A0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=DM.bind(null,a),fy(t,a))));break;case 22:if(s=a.memoizedState!==null||Rn,!s){var c=n!==null&&n.memoizedState!==null||Ie;n=Rn,l=Ie,Rn=s,(Ie=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Fi(t,a,s)):ta(t,a),Rn=n,Ie=l}break;case 30:ta(t,a),s&512&&Ki(a,a.return);break;case 7:s&512&&Ki(a,a.return);default:ta(t,a)}}function ph(t,n){for(t=t.child;t!==null;)y0(t,n),t=t.sibling}function y0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(z){He(t,t.return,z)}mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(z){He(t,t.return,z)}break;case 18:try{var A=t.stateNode;n?p_(A,!0):p_(t.stateNode,!1)}catch(z){He(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&ph(t,n);break;default:ph(t,n)}}function mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:y0(a,s);break t;case 22:a.memoizedState===null&&mh(a,s);break t;default:mh(a,s)}}t=t.sibling}}function E0(t){var n=t.alternate;n!==null&&(t.alternate=null,E0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&wt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,ei=!1;function Ii(t,n,a){for(a=a.child;a!==null;)T0(t,n,a),a=a.sibling}function T0(t,n,a){if($t&&typeof $t.onCommitFiberUnmount=="function")try{$t.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:Ie||In(a,n),Ii(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||In(a,n),Xo(a);var s=$e,l=ei;os(a.type)&&($e=a.stateNode,ei=!1),Ii(t,n,a),C_(a.stateNode,a.type,a.memoizedProps),$e=s,ei=l;break;case 5:Ie||In(a,n),Xo(a);case 6:if(a.tag===6&&Xo(a),s=$e,l=ei,$e=null,Ii(t,n,a),$e=s,ei=l,$e!==null)if(ei)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),se=!0}catch(c){He(a,n,c)}else try{$e.removeChild(a.stateNode),se=!0}catch(c){He(a,n,c)}break;case 18:$e!==null&&(ei?(t=$e,d_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Xr(t)):d_($e,a.stateNode));break;case 4:s=$e,l=ei,$e=a.stateNode.containerInfo,ei=!0,Ii(t,n,a),$e=s,ei=l;break;case 0:case 11:case 14:case 15:ts(2,a,n),Ie||ts(4,a,n),Ii(t,n,a);break;case 1:Ie||(In(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&c0(a,n,s)),Ii(t,n,a);break;case 21:Ii(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ii(t,n,a),Ie=s;break;case 30:In(a,n),Ii(t,n,a);break;case 7:Ie||In(a,n),Ii(t,n,a);break;default:Ii(t,n,a)}}function b0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xr(t)}catch(a){He(n,n.return,a)}}}function A0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xr(t)}catch(a){He(n,n.return,a)}}function SM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new x0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new x0),n;default:throw Error(r(435,t.tag))}}function bu(t,n){var a=SM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=NM.bind(null,t,s);s.then(l,l)}})}function Yn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],p=t,A=n,z=A;t:for(;z!==null;){switch(z.tag){case 27:if(os(z.type)){$e=z.stateNode,ei=!1;break t}break;case 5:$e=z.stateNode,ei=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,ei=!0;break t}z=z.return}if($e===null)throw Error(r(160));T0(p,A,c),$e=null,ei=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)R0(n,t,a),n=n.sibling}var zi=null;function R0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var p=s[c];p.ref.impl=p.nextImpl}Yn(n,t,a),Zn(t),l&4&&(ts(3,t,t.return),Vo(3,t),ts(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(Ie||s===null||In(s,s.return)),l&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=zi,Yn(n,t,a),Zn(t),l&512&&(Ie||s===null||In(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=c_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ct]||s[xn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),zn(s,n,a),s[xn]=t,Pt(s),n=s;break t;case"link":if(c=O_("link","href",l).get(n+(a.href||""))){for(p=0;p<c.length;p++)if(s=c[p],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(p,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=O_("meta","content",l).get(n+(a.content||""))){for(p=0;p<c.length;p++)if(s=c[p],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(p,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[xn]=t,Pt(s),n=s}t.stateNode=n}else Rn||$h(c,t.type,t.stateNode);else t.stateNode=L_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?Rn||$h(c,t.type,t.stateNode):L_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ah(t,t.memoizedProps,s.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(Ie||s===null||In(s,s.return)),s!==null&&l&4&&ah(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ji,ji=!1,Yn(n,t,a),ji=c,Zn(t),l&512&&(Ie||s===null||In(s,s.return)),t.flags&32){n=t.stateNode;try{rr(n,""),se=!0}catch(ot){He(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ah(t,n,s!==null?s.memoizedProps:n)),l&1024&&(hh=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(ot){He(t,t.return,ot)}}break;case 3:if(se=!1,Hu=null,c=zi,zi=$o(n.containerInfo),Yn(n,t,a),zi=c,Zn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Xr(n.containerInfo)}catch(ot){He(t,t.return,ot)}hh&&(hh=!1,C0(t)),se=!1;break;case 4:l=ji,ji=Rn,s=bs(),c=zi,zi=$o(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),zi=c,se&&ko&&(Eu=!0),se=s,ji=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Cu=ft()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:c=t.memoizedState!==null,p=s!==null&&s.memoizedState!==null;var A=Rn,z=Ie,J=ji;Rn=A||c,ji=J||c,Ie=z||p,Yn(n,t,a),Ie=z,ji=J,Rn=A,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||p||Rn||Ie||(n=p||Ie,a=Rn,s=Ie,Rn=c||Rn,Ie=n,es(t,2),Rn=a,Ie=s),!c&&ji||ph(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:l&512&&(Ie||s===null||In(s,s.return)),l=bs(),c=ko,p=(a&335544064)===a,A=t.memoizedProps,ko=p&&ga(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),p&&s!==null&&se&&(t.flags|=4),ko=c,se=l;break;case 21:break;case 7:l&512&&(Ie||s===null||In(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(h0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(nh(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(eh(l))break;l=l.return}var p=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,z=sh(t);Su(t,z,A,p);break;case 5:var J=a.stateNode;a.flags&32&&(rr(J,""),a.flags&=-33);var ot=sh(t);Su(t,ot,J,p);break;case 3:case 4:var vt=a.stateNode.containerInfo,Z=sh(t);rh(t,Z,vt,p);break;default:throw Error(r(161))}}catch(rt){He(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function C0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;C0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vr=!0,n.reset(),Vr=!1),t=t.sibling}}function br(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)w0(n,t),n=n.sibling;else S0(n)}function w0(t,n){var a=t.alternate;if(a===null)oh(t,!1);else switch(t.tag){case 3:if(dh=$i=!1,m0(),br(n,t),!$i&&!Eu){if(t=Qi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];g_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dh=!0}Qi=null;break;case 5:br(n,t);break;case 4:s=$i,$i=!1,br(n,t),$i&&(Eu=!0),$i=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?oh(t,!1):br(n,t));break;case 30:s=$i,l=m0(),$i=!1,br(n,t),$i&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;n=ma(c,p),p=ma(a.memoizedProps,p);var A=ga(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=fh(t,a,n,p,A,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Qi=l):l!==null&&(l.push.apply(l,Qi),Qi=l),$i=(t.flags&32)!==0?!0:s;break;default:br(n,t)}}function ta(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)M0(t,n.alternate,n),n=n.sibling}function es(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:ts(4,a,a.return),es(a,s);break;case 1:In(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&c0(a,a.return,l),es(a,s);break;case 27:(s&2)!==0&&C_(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||Xo(a),es(a,s);break;case 6:Xo(a);break;case 26:In(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),es(a,s);break;case 22:a.memoizedState===null&&es(a,s);break;case 30:In(a,a.return),es(a,s);break;case 7:In(a,a.return);default:es(a,s)}t=t.sibling}}function Fi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,p=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Fi(l,c,a),Vo(4,c);break;case 1:if(Fi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){He(s,s.return,ot)}if(s=c,l=s.updateQueue,l!==null){var z=s.stateNode;try{var J=l.shared.hiddenCallbacks;if(J!==null)for(l.shared.hiddenCallbacks=null,l=0;l<J.length;l++)Jm(J[l],z)}catch(ot){He(s,s.return,ot)}}A&&p&64&&u0(c),Ki(c,c.return);break;case 27:(a&2)!==0&&d0(c);case 5:c.tag!==5&&c.tag!==27||f0(c),Fi(l,c,a),A&&s===null&&p&4&&ih(c),Ki(c,c.return);break;case 6:f0(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||Rn||$h($o(z.ownerDocument),c.type,z),Fi(l,c,a),A&&s===null&&p&4&&ih(c),Ki(c,c.return);break;case 12:Fi(l,c,a);break;case 31:Fi(l,c,a),A&&p&4&&b0(l,c);break;case 13:Fi(l,c,a),A&&p&4&&A0(l,c);break;case 22:c.memoizedState===null&&Fi(l,c,a),Ki(c,c.return);break;case 30:Fi(l,c,a),Ki(c,c.return);break;case 7:Ki(c,c.return);default:Fi(l,c,a)}n=n.sibling}}function gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&wo(a))}function _h(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&wo(t))}function Ri(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)D0(t,n,a,s),n=n.sibling;else l&&v0(n)}function D0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ri(t,n,a,s),c&2048&&Vo(9,n);break;case 1:Ri(t,n,a,s);break;case 3:Ri(t,n,a,s),l&&dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&wo(c)));break;case 12:if(c&2048){Ri(t,n,a,s),c=n.stateNode;try{var p=n.memoizedProps,A=p.id,z=p.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(J){He(n,n.return,J)}}else Ri(t,n,a,s);break;case 31:Ri(t,n,a,s);break;case 13:Ri(t,n,a,s);break;case 23:break;case 22:p=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&yu(A),p._visibility&2?Ri(t,n,a,s):qo(t,n)):(l&&A!==null&&A.memoizedState!==null&&yu(n),p._visibility&2?Ri(t,n,a,s):(p._visibility|=2,Ar(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&gh(A,n);break;case 24:Ri(t,n,a,s),c&2048&&_h(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Ji(c.child,!0),Ji(n.child,!0))),Ri(t,n,a,s);break;default:Ri(t,n,a,s)}}function Ar(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,p=n,A=a,z=s,J=p.flags;switch(p.tag){case 0:case 11:case 15:Ar(c,p,A,z,l),Vo(8,p);break;case 23:break;case 22:var ot=p.stateNode;p.memoizedState!==null?ot._visibility&2?Ar(c,p,A,z,l):qo(c,p):(ot._visibility|=2,Ar(c,p,A,z,l)),l&&J&2048&&gh(p.alternate,p);break;case 24:Ar(c,p,A,z,l),l&&J&2048&&_h(p.alternate,p);break;default:Ar(c,p,A,z,l)}n=n.sibling}}function qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:qo(a,s),l&2048&&gh(s.alternate,s);break;case 24:qo(a,s),l&2048&&_h(s.alternate,s);break;default:qo(a,s)}n=n.sibling}}var Gs=8192;function Vs(t,n,a){if(t.subtreeFlags&Gs)for(t=t.child;t!==null;)N0(t,n,a),t=t.sibling}function N0(t,n,a){switch(t.tag){case 26:Vs(t,n,a),t.flags&Gs&&(t.memoizedState!==null?by(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&F_(a,t)));break;case 5:Vs(t,n,a),t.flags&Gs&&(t=t.stateNode,(n&335544128)===n&&F_(a,t));break;case 3:case 4:var s=zi;zi=$o(t.stateNode.containerInfo),Vs(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Gs,Gs=16777216,Vs(t,n,a),Gs=s):Vs(t,n,a));break;case 30:if((t.flags&Gs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ci===null&&(ci=new Map),ci.set(s,l)}Vs(t,n,a);break;default:Vs(t,n,a)}}function U0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Cn=s,O0(s,t)}U0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)L0(t),t=t.sibling}function L0(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&ts(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Au(t)):Wo(t);break;default:Wo(t)}}function Au(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Cn=s,O0(s,t)}U0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ts(8,n,n.return),Au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Au(n));break;default:Au(n)}t=t.sibling}}function O0(t,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:ts(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:wo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Cn=s;else t:for(a=t;Cn!==null;){s=Cn;var l=s.sibling,c=s.return;if(E0(s),s===a){Cn=null;break t}if(l!==null){l.return=c,Cn=l;break t}Cn=c}}}var xM={getCacheForType:function(t){var n=Ln(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(mn).controller.signal}},MM=typeof WeakMap=="function"?WeakMap:Map,Oe=0,We=null,Se=null,Ee=0,Be=0,fi=null,ns=!1,Rr=!1,vh=!1,ba=0,un=0,is=0,Xs=0,Ru=0,hi=0,Cr=0,Yo=null,ni=null,Sh=!1,Cu=0,P0=0,wu=1/0,Du=null,as=null,sn=0,Bi=null,ks=null,ea=0,xh=0,Mh=null,I0=null,wr=null,Dr=null,Nr=null,Zo=0,Nu=null;function di(){return(Oe&2)!==0&&Ee!==0?Ee&-Ee:Et.T!==null?Nh():_o()}function z0(){if(hi===0)if((Ee&536870912)===0||_e){var t=ri;ri<<=1,(ri&3932160)===0&&(ri=262144),hi=t}else hi=536870912;return t=On.current,t!==null&&(t.flags|=32),hi}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=__(ma(t.memoizedProps,a))),Dr===null&&(Dr=[]),Dr.push(n.bind(null,s))}}function ii(t,n,a){(t===We&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Lr(t,0),ss(t,Ee,hi,!1)),Ba(t,a),((Oe&2)===0||t!==We)&&(t===We&&((Oe&2)===0&&(Xs|=a),un===4&&ss(t,Ee,hi,!1)),na(t))}function F0(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Fa(t,n),l=s?TM(t,n):Eh(t,n,!0),c=s;do{if(l===0){Rr&&!s&&ss(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!yM(a)){l=Eh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;t:{var A=t;l=Yo;var z=A.current.memoizedState.isDehydrated;if(z&&(Lr(A,p).flags|=256),p=Eh(A,p,!1),p!==2&&p!==6){if(vh&&!z){A.errorRecoveryDisabledLanes|=c,Xs|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Lr(t,0),ss(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ss(s,n,hi,!ns);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Cu+300-ft(),10<l)){if(ss(s,n,hi,!ns),tr(s,0,!0)!==0)break t;ea=n,s.timeoutHandle=Vh(B0.bind(null,s,a,ni,Du,Sh,n,hi,Xs,Cr,ns,c,"Throttled",-0,0),l);break t}B0(s,a,ni,Du,Sh,n,hi,Xs,Cr,ns,c,null,-0,0)}}break}while(!0);na(t)}function B0(t,n,a,s,l,c,p,A,z,J,ot,vt,Z,rt){t.timeoutHandle=-1;var Ft=n.subtreeFlags,Zt=(c&335544064)===c;if(vt=null,(Zt||Ft&8192||(Ft&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},ci=null,N0(n,c,vt),Zt&&(Ft=vt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=nl.bind(Ft),Zt.finished.then(Ft,Ft))),Ft=(c&62914560)===c?Cu-ft():(c&4194048)===c?P0-ft():0,Ft=Ay(vt,Ft),Ft!==null)){ea=c,t.cancelPendingCommit=Ft(Y0.bind(null,t,n,c,a,s,l,p,A,z,J,ot,vt,null,Z,rt)),ss(t,c,p,!J);return}Y0(t,n,c,a,s,l,p,A,z,J,ot,vt)}function yM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!li(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n,a,s){n=ho(t,n),n&=~Ru,n&=~Xs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-kt(l),p=1<<c;s[c]=-1,l&=~p}a!==0&&po(t,a,n)}function Uu(){return(Oe&6)===0?(Ko(0),!1):!0}function yh(){if(Se!==null){if(Be===0)var t=Se.return;else t=Se,Sa=Ns=null,Df(t),Sr=null,Uo=0,t=Se;for(;t!==null;)l0(t.alternate,t),t=t.return;Se=null}}function Lr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,WM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,yh(),We=t,Se=a=_a(t.current,null),Ee=n,Be=0,fi=null,ns=!1,Rr=Fa(t,n),vh=!1,Cr=hi=Ru=Xs=is=un=0,ni=Yo=null,Sh=!1,ba=ho(t,n),Hl(),a}function H0(t,n){he=null,Et.H=fu,n===vr||n===Jl?(n=Ym(),Be=3):n===_f?(n=Ym(),Be=4):Be=n===qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Se===null&&(un=1,hu(t,Ei(n,t.current)))}function G0(){var t=On.current;return t===null?!0:(Ee&4194048)===Ee?Vn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Vn:!1}function V0(){var t=Et.H;return Et.H=fu,t===null?fu:t}function X0(){var t=Et.A;return Et.A=xM,t}function Lu(){un=4,ns||(Ee&4194048)!==Ee&&On.current!==null||(Rr=!0),(is&134217727)===0&&(Xs&134217727)===0||We===null||ss(We,Ee,hi,!1)}function Eh(t,n,a){var s=Oe;Oe|=2;var l=V0(),c=X0();(We!==t||Ee!==n)&&(Du=null,Lr(t,n)),n=!1;var p=un;t:do try{if(Be!==0&&Se!==null){var A=Se,z=fi;switch(Be){case 8:yh(),p=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var J=Be;if(Be=0,fi=null,Or(t,A,z,J),a&&Rr){p=0;break t}break;default:J=Be,Be=0,fi=null,Or(t,A,z,J)}}EM(),p=un;break}catch(ot){H0(t,ot)}while(!0);return n&&t.shellSuspendCounter++,Sa=Ns=null,Oe=s,Et.H=l,Et.A=c,Se===null&&(We=null,Ee=0,Hl()),p}function EM(){for(;Se!==null;)k0(Se)}function TM(t,n){var a=Oe;Oe|=2;var s=V0(),l=X0();We!==t||Ee!==n?(Du=null,wu=ft()+500,Lr(t,n)):Rr=Fa(t,n);t:do try{if(Be!==0&&Se!==null){n=Se;var c=fi;e:switch(Be){case 1:Be=0,fi=null,Or(t,n,c,1);break;case 2:case 9:if(qm(c)){Be=0,fi=null,q0(n);break}n=function(){Be!==2&&Be!==9||We!==t||(Be=7),na(t)},c.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:qm(c)?(Be=0,fi=null,q0(n)):(Be=0,fi=null,Or(t,n,c,7));break;case 5:var p=null;switch(Se.tag){case 26:p=Se.memoizedState;case 5:case 27:var A=Se;if(p?I_(p):A.stateNode.complete){Be=0,fi=null;var z=A.sibling;if(z!==null)Se=z;else{var J=A.return;J!==null?(Se=J,Ou(J)):Se=null}break e}}Be=0,fi=null,Or(t,n,c,5);break;case 6:Be=0,fi=null,Or(t,n,c,6);break;case 8:yh(),un=6;break t;default:throw Error(r(462))}}bM();break}catch(ot){H0(t,ot)}while(!0);return Sa=Ns=null,Et.H=s,Et.A=l,Oe=a,Se!==null?0:(We=null,Ee=0,Hl(),un)}function bM(){for(;Se!==null&&!Dt();)k0(Se)}function k0(t){var n=r0(t.alternate,t,ba);t.memoizedProps=t.pendingProps,n===null?Ou(t):Se=n}function q0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=$g(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=$g(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Df(n);var s=n;s===An&&(_e?(Wl(s),s.tag===5&&s.stateNode!=null&&(Ye=s.stateNode)):(Wl(s),_e=!0));default:l0(a,n),n=Se=Om(n,ba),n=r0(a,n,ba)}t.memoizedProps=t.pendingProps,n===null?Ou(t):Se=n}function Or(t,n,a,s){Sa=Ns=null,Df(n),Sr=null,Uo=0;var l=n.return;try{if(hM(t,l,n,a,Ee)){un=1,hu(t,Ei(a,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;un=1,hu(t,Ei(a,t.current)),Se=null;return}n.flags&32768?(_e||s===1?t=!0:Rr||(Ee&536870912)!==0?t=!1:(ns=t=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),W0(n,t)):Ou(n)}function Ou(t){var n=t;do{if((n.flags&32768)!==0){W0(n,ns);return}t=n.return;var a=gM(n.alternate,n,ba);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);un===0&&(un=5)}function W0(t,n){do{var a=_M(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);un=6,Se=null}function Y0(t,n,a,s,l,c,p,A,z,J,ot,vt){t.cancelPendingCommit=null;do Pu();while(sn!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===We&&(Se=We=null,Ee=0),ks=n,Bi=t,ea=a,Mh=l,I0=s,AM(t,n,a,p,A,z,vt)}}function AM(t,n,a,s,l,c,p){var A=n.lanes|n.childLanes;if(xh=A,A|=af,ir(t,a,A,s,l,c),Dr=null,(a&335544064)===a?(Nr=tM(t),s=10262):(Nr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,UM(pt,function(){return Rh(),null})):(t.callbackNode=null,t.callbackPriority=0),xu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null,l=Gt.p,Gt.p=2,c=Oe,Oe|=4;try{vM(t,n,a)}finally{Oe=c,Gt.p=l,Et.T=s}}sn=1,xu?wr=jM(p,t.containerInfo,Nr,Th,bh,CM,Ah,Rh,RM):(Th(),bh(),Ah())}function RM(t){if(sn!==0){var n=Bi.onRecoverableError;n(t,{componentStack:null})}}function CM(){sn===3&&(sn=0,w0(ks,Bi),sn=4)}function Th(){if(sn===1){sn=0;var t=Bi,n=ks,a=ea,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null;var l=Gt.p;Gt.p=2;var c=Oe;Oe|=4;try{ko=Eu=!1,R0(n,t,a),a=Bh;var p=Tm(t.containerInfo),A=a.focusedElem,z=a.selectionRange;if(p!==A&&A&&A.ownerDocument&&Em(A.ownerDocument.documentElement,A)){if(z!==null&&jc(A)){var J=z.start,ot=z.end;if(ot===void 0&&(ot=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(ot,A.value.length);else{var vt=A.ownerDocument||document,Z=vt&&vt.defaultView||window;if(Z.getSelection){var rt=Z.getSelection(),Ft=A.textContent.length,Zt=Math.min(z.start,Ft),de=z.end===void 0?Zt:Math.min(z.end,Ft);!rt.extend&&Zt>de&&(p=de,de=Zt,Zt=p);var Q=ym(A,Zt),G=ym(A,de);if(Q&&G&&(rt.rangeCount!==1||rt.anchorNode!==Q.node||rt.anchorOffset!==Q.offset||rt.focusNode!==G.node||rt.focusOffset!==G.offset)){var tt=vt.createRange();tt.setStart(Q.node,Q.offset),rt.removeAllRanges(),Zt>de?(rt.addRange(tt),rt.extend(G.node,G.offset)):(tt.setEnd(G.node,G.offset),rt.addRange(tt))}}}}for(vt=[],rt=A;rt=rt.parentNode;)rt.nodeType===1&&vt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<vt.length;A++){var _t=vt[A];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Vr=!!Fh,Bh=Fh=null}finally{Oe=c,Gt.p=l,Et.T=s}}t.current=n,sn=2}}function bh(){if(sn===2){sn=0;var t=Bi,n=ks,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var s=Gt.p;Gt.p=2;var l=Oe;Oe|=4;try{M0(t,n.alternate,n)}finally{Oe=l,Gt.p=s,Et.T=a}}sn=3}}function Ah(){if(sn===4||sn===3){sn=0;var t=wr;wr=null,Ot();var n=Bi,a=ks,s=ea,l=I0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?sn=5:(sn=0,ks=Bi=null,Z0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(as=null),ar(s),a=a.stateNode,$t&&typeof $t.onCommitFiberRoot=="function")try{$t.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Et.T,c=Gt.p,Gt.p=2,Et.T=null;try{for(var p=n.onRecoverableError,A=0;A<l.length;A++){var z=l[A];p(z.value,{componentStack:z.stack})}}finally{Et.T=a,Gt.p=c}}if(l=Dr,p=Nr,Nr=null,l!==null&&(Dr=null,p===null&&(p=[]),t!==null))for(z=0;z<l.length;z++)a=(0,l[z])(p),a!==void 0&&t.finished.finally(a);(ea&3)!==0&&Pu(),na(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Nu?Zo++:(Zo=0,Nu=n):(Zo=0,Nu=null),Ko(0)}}function Z0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,wo(n)))}function Pu(){return wr!==null&&(wr.skipTransition(),wr=null),Th(),bh(),Ah(),Rh()}function Rh(){if(sn!==5)return!1;var t=Bi,n=xh;xh=0;var a=ar(ea),s=Et.T,l=Gt.p;try{Gt.p=32>a?32:a,Et.T=null,a=Mh,Mh=null;var c=Bi,p=ea;if(sn=0,ks=Bi=null,ea=0,(Oe&6)!==0)throw Error(r(331));var A=Oe;if(Oe|=4,L0(c.current),D0(c,c.current,p,a),Oe=A,Ko(0,!1),$t&&typeof $t.onPostCommitFiberRoot=="function")try{$t.onPostCommitFiberRoot(Qt,c)}catch{}return!0}finally{Gt.p=l,Et.T=s,Z0(t,n)}}function K0(t,n,a){n=Ei(a,n),n=kf(t.stateNode,n,2),t=Qa(t,n,2),t!==null&&(Ba(t,2),na(t))}function He(t,n,a){if(t.tag===3)K0(t,t,a);else for(;n!==null;){if(n.tag===3){K0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(as===null||!as.has(s))){t=Ei(a,t),a=qg(2),s=Qa(n,a,2),s!==null&&(Wg(a,s,n,t),Ba(s,2),na(s));break}}n=n.return}}function Ch(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new MM;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(vh=!0,l.add(a),t=wM.bind(null,t,n,a),n.then(t,t))}function wM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ee&a)===a&&((un===4||un===3&&(Ee&62914560)===Ee&&300>ft()-Cu)&&(Oe&2)===0?Lr(t,0):Ru|=a,Cr===Ee&&(Cr=0)),na(t)}function Q0(t,n){n===0&&(n=er()),t=Cs(t,n),t!==null&&(Ba(t,n),na(t))}function DM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Q0(t,a)}function NM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Q0(t,a)}function UM(t,n){return bt(t,n)}var Pr=null,Ir=null,wh=!1,Iu=!1,Dh=!1,rs=0;function na(t){t!==Ir&&t.next===null&&(Ir===null?Pr=Ir=t:Ir=Ir.next=t),Iu=!0,wh||(wh=!0,OM())}function Ko(t,n){if(!Dh&&Iu){Dh=!0;do for(var a=!1,s=Pr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var p=s.suspendedLanes,A=s.pingedLanes;c=(1<<31-kt(42|t)+1)-1,c&=l&~(p&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,t_(s,c))}else c=Ee,c=tr(s,s===We?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Fa(s,c)||(a=!0,t_(s,c));s=s.next}while(a);Dh=!1}}function LM(){J0()}function J0(){Iu=wh=!1;var t=0;rs!==0&&qM()&&(t=rs);for(var n=ft(),a=null,s=Pr;s!==null;){var l=s.next,c=j0(s,n);c===0?(s.next=null,a===null?Pr=l:a.next=l,l===null&&(Ir=a)):(a=s,(t!==0||(c&3)!==0)&&(Iu=!0)),s=l}sn!==0&&sn!==5||Ko(t),rs!==0&&(rs=0)}function j0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-kt(c),A=1<<p,z=l[p];z===-1?((A&a)===0||(A&s)!==0)&&(l[p]=ha(A,n)):z<=n&&(t.expiredLanes|=A),c&=~A}if(n=We,a=Ee,a=tr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&xt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Fa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&xt(s),ar(a)){case 2:case 8:a=F;break;case 32:a=pt;break;case 268435456:a=Ut;break;default:a=pt}return s=$0.bind(null,t),a=bt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&xt(s),t.callbackPriority=2,t.callbackNode=null,2}function $0(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Pu()&&t.callbackNode!==a)return null;var s=Ee;return s=tr(t,t===We?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(F0(t,s,n),j0(t,ft()),t.callbackNode!=null&&t.callbackNode===a?$0.bind(null,t):null)}function t_(t,n){if(Pu())return null;F0(t,n,!0)}function OM(){YM(function(){(Oe&6)!==0?bt(Nt,LM):J0()})}function Nh(){if(rs===0){var t=Os;t===0&&(t=en,en<<=1,(en&261888)===0&&(en=256)),rs=t}return rs}function e_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function PM(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=e_((l[Un]||null).action),p=s.submitter;p&&(n=(n=p[Un]||null)?e_(n.formAction):p.getAttribute("formAction"),n!==null&&(c=n,p=null));var A=new Il("action","action",null,s,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(rs!==0){var z=new FormData(l,p);Bf(a,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(A.preventDefault(),z=new FormData(l,p),Bf(a,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var Uh=0;Uh<nf.length;Uh++){var Lh=nf[Uh],IM=Lh.toLowerCase(),zM=Lh[0].toUpperCase()+Lh.slice(1);Pi(IM,"on"+zM)}Pi(Rm,"onAnimationEnd"),Pi(Cm,"onAnimationIteration"),Pi(wm,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(Wx,"onTransitionRun"),Pi(Yx,"onTransitionStart"),Pi(Zx,"onTransitionCancel"),Pi(Dm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Ae("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ae("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ae("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ae("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ae("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ae("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),FM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function n_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var p=s.length-1;0<=p;p--){var A=s[p],z=A.instance,J=A.currentTarget;if(A=A.listener,z!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=J;try{c(l)}catch(ot){Bl(ot)}l.currentTarget=null,c=z}else for(p=0;p<s.length;p++){if(A=s[p],z=A.instance,J=A.currentTarget,A=A.listener,z!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=J;try{c(l)}catch(ot){Bl(ot)}l.currentTarget=null,c=z}}}}function xe(t,n){var a=n[H];a===void 0&&(a=n[H]=new Set);var s=t+"__bubble";a.has(s)||(i_(n,t,2,!1),a.add(s))}function Oh(t,n,a){var s=0;n&&(s|=4),i_(a,t,s,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Ph(t){if(!t[zu]){t[zu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(FM.has(a)||Oh(a,!1,t),Oh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zu]||(n[zu]=!0,Oh("selectionchange",!1,n))}}function i_(t,n,a,s){switch(W_(n)){case 2:var l=Dy;break;case 8:l=Ny;break;default:l=ed}a=l.bind(null,n,a,t),l=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Ih(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var p=s.tag;if(p===3||p===4){var A=s.stateNode.containerInfo;if(A===l)break;if(p===4)for(p=s.return;p!==null;){var z=p.tag;if((z===3||z===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;A!==null;){if(p=zt(A),p===null)return;if(z=p.tag,z===5||z===6||z===26||z===27){s=c=p;continue t}A=A.parentNode}}s=s.return}im(function(){var J=c,ot=Hc(a),vt=[];t:{var Z=Nm.get(t);if(Z!==void 0){var rt=Il,Ft=t;switch(t){case"keypress":if(Ol(a)===0)break t;case"keydown":case"keyup":rt=yx;break;case"focusin":Ft="focus",rt=Wc;break;case"focusout":Ft="blur",rt=Wc;break;case"beforeblur":case"afterblur":rt=Wc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=cx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=Rx;break;case Rm:case Cm:case wm:rt=dx;break;case Dm:rt=wx;break;case"scroll":case"scrollend":rt=lx;break;case"wheel":rt=Nx;break;case"copy":case"cut":case"paste":rt=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=lm;break;case"submit":rt=bx;break;case"toggle":case"beforetoggle":rt=Lx}var Zt=(n&4)!==0,de=!Zt&&(t==="scroll"||t==="scrollend"),Q=Zt?Z!==null?Z+"Capture":null:Z;Zt=[];for(var G=J,tt;G!==null;){var _t=G;if(tt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||tt===null||Q===null||(_t=vo(G,Q),_t!=null&&Zt.push(Jo(G,_t,tt))),de)break;G=G.return}0<Zt.length&&(Z=new rt(Z,Ft,null,a,ot),vt.push({event:Z,listeners:Zt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",rt&&a!==Bc&&(Ft=a.relatedTarget||a.fromElement)&&(zt(Ft)||Ft[R]))break t;(Z||rt)&&(Ft=ot.window===ot?ot:(rt=ot.ownerDocument)?rt.defaultView||rt.parentWindow:window,Z?(rt=a.relatedTarget||a.toElement,Z=J,rt=rt?zt(rt):null,rt!==null&&(de=f(rt),Zt=rt.tag,rt!==de||Zt!==5&&Zt!==27&&Zt!==6)&&(rt=null)):(Z=null,rt=J),Z!==rt&&(Zt=rm,_t="onMouseLeave",Q="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=lm,_t="onPointerLeave",Q="onPointerEnter",G="pointer"),de=Z==null?Ft:ne(Z),tt=rt==null?Ft:ne(rt),Ft=new Zt(_t,G+"leave",Z,a,ot),Ft.target=de,Ft.relatedTarget=tt,_t=null,zt(ot)===J&&(Zt=new Zt(Q,G+"enter",rt,a,ot),Zt.target=tt,Zt.relatedTarget=de,_t=Zt),de=_t,Zt=Z&&rt?P(Z,rt,BM):null,Z!==null&&a_(vt,Ft,Z,Zt,!1),rt!==null&&de!==null&&a_(vt,de,rt,Zt,!0)))}t:{if(Z=J?ne(J):window,rt=Z.nodeName&&Z.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Z.type==="file")var qt=gm;else if(pm(Z))if(_m)qt=Xx;else{qt=Gx;var Te=Hx}else rt=Z.nodeName,!rt||rt.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Fc(J.elementType)&&(qt=gm):qt=Vx;if(qt&&(qt=qt(t,J))){mm(vt,qt,a,ot);break t}Te&&Te(t,Z,J)}switch(Te=J?ne(J):window,t){case"focusin":(pm(Te)||Te.contentEditable==="true")&&(cr=Te,$c=J,Ao=null);break;case"focusout":Ao=$c=cr=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,bm(vt,a,ot);break;case"selectionchange":if(qx)break;case"keydown":case"keyup":bm(vt,a,ot)}var Jt;if(Zc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ur?hm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(um&&a.locale!=="ko"&&(ur||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ur&&(Jt=am()):(Ga=ot,Xc="value"in Ga?Ga.value:Ga.textContent,ur=!0)),Te=Fu(J,ie),0<Te.length&&(ie=new om(ie,t,null,a,ot),vt.push({event:ie,listeners:Te}),Jt?ie.data=Jt:(Jt=dm(a),Jt!==null&&(ie.data=Jt)))),(Jt=Px?Ix(t,a):zx(t,a))&&(ie=Fu(J,"onBeforeInput"),0<ie.length&&(Te=new om("onBeforeInput","beforeinput",null,a,ot),vt.push({event:Te,listeners:ie}),Te.data=Jt)),PM(vt,t,J,a,ot)}n_(vt,n)})}function Jo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=vo(t,a),l!=null&&s.unshift(Jo(t,l,c)),l=vo(t,n),l!=null&&s.push(Jo(t,l,c))),t.tag===3)return s;t=t.return}return[]}function BM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function a_(t,n,a,s,l){for(var c=n._reactName,p=[];a!==null&&a!==s;){var A=a,z=A.alternate,J=A.stateNode;if(A=A.tag,z!==null&&z===s)break;A!==5&&A!==26&&A!==27||J===null||(z=J,l?(J=vo(a,c),J!=null&&p.unshift(Jo(a,J,z))):l||(J=vo(a,c),J!=null&&p.push(Jo(a,J,z)))),a=a.return}p.length!==0&&t.push({event:n,listeners:p})}var HM=/\r\n?/g,GM=/\u0000|\uFFFD/g;function s_(t){return(typeof t=="string"?t:""+t).replace(HM,`
`).replace(GM,"")}function r_(t,n){return n=s_(n),s_(t)===n}function Ge(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rr(t,""+s);else return;break;case"className":Si(t,"class",s);break;case"tabIndex":Si(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Si(t,a,s);break;case"style":em(t,s,c);return;case"data":if(n!=="object"){Si(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",l.name,l,null),Ge(t,n,"formEncType",l.formEncType,l,null),Ge(t,n,"formMethod",l.formMethod,l,null),Ge(t,n,"formTarget",l.formTarget,l,null)):(Ge(t,n,"encType",l.encType,l,null),Ge(t,n,"method",l.method,l,null),Ge(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Wi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),oi(t,"popover",s);break;case"xlinkActuate":fe(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":fe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":fe(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":fe(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":fe(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":fe(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":fe(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":fe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":fe(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":oi(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=rx.get(a)||a,oi(t,a,s);else return}se=!0}function zh(t,n,a,s,l,c){switch(a){case"style":em(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")rr(t,s);else if(typeof s=="number"||typeof s=="bigint")rr(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Wi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}se=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):oi(t,a,s)}return}se=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var p=a[c];if(p!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ge(t,n,c,p,a,null)}}l&&Ge(t,n,"srcSet",a.srcSet,a,null),s&&Ge(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var A=c=p=l=null,z=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var ot=a[s];if(ot!=null)switch(s){case"name":l=ot;break;case"type":p=ot;break;case"checked":z=ot;break;case"defaultChecked":J=ot;break;case"value":c=ot;break;case"defaultValue":A=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:Ge(t,n,s,ot,a,null)}}Jp(t,c,A,z,J,p,l,!1);return;case"select":xe("invalid",t),s=p=c=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":c=A;break;case"defaultValue":p=A;break;case"multiple":s=A;default:Ge(t,n,l,A,a,null)}n=c,a=p,t.multiple=!!s,n!=null?sr(t,!!s,n,!1):a!=null&&sr(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=l=s=null;for(p in a)if(a.hasOwnProperty(p)&&(A=a[p],A!=null))switch(p){case"value":s=A;break;case"defaultValue":l=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Ge(t,n,p,A,a,null)}$p(t,s,l,c);return;case"option":for(z in a)a.hasOwnProperty(z)&&(s=a[z],s!=null)&&(z==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ge(t,n,z,s,a,null));return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<Qo.length;s++)xe(Qo[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ge(t,n,J,s,a,null)}return;default:if(Fc(n)){for(ot in a)a.hasOwnProperty(ot)&&(s=a[ot],s!==void 0&&zh(t,n,ot,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Ge(t,n,A,s,a,null))}var VM={};function XM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,A=null,z=null,J=null,ot=null;for(rt in a){var vt=a[rt];if(a.hasOwnProperty(rt)&&vt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":z=vt;default:s.hasOwnProperty(rt)||Ge(t,n,rt,null,s,vt)}}for(var Z in s){var rt=s[Z];if(vt=a[Z],s.hasOwnProperty(Z)&&(rt!=null||vt!=null))switch(Z){case"type":rt!==vt&&(se=!0),c=rt;break;case"name":rt!==vt&&(se=!0),l=rt;break;case"checked":rt!==vt&&(se=!0),J=rt;break;case"defaultChecked":rt!==vt&&(se=!0),ot=rt;break;case"value":rt!==vt&&(se=!0),p=rt;break;case"defaultValue":rt!==vt&&(se=!0),A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:rt!==vt&&Ge(t,n,Z,rt,s,vt)}}Ic(t,p,A,z,J,ot,c,l);return;case"select":rt=p=A=Z=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":rt=z;default:s.hasOwnProperty(c)||Ge(t,n,c,null,s,z)}for(l in s)if(c=s[l],z=a[l],s.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(se=!0),Z=c;break;case"defaultValue":c!==z&&(se=!0),A=c;break;case"multiple":c!==z&&(se=!0),p=c;default:c!==z&&Ge(t,n,l,c,s,z)}n=A,a=p,s=rt,Z!=null?sr(t,!!a,Z,!1):!!s!=!!a&&(n!=null?sr(t,!!a,n,!0):sr(t,!!a,a?[]:"",!1));return;case"textarea":rt=Z=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ge(t,n,A,null,s,l)}for(p in s)if(l=s[p],c=a[p],s.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(se=!0),Z=l;break;case"defaultValue":l!==c&&(se=!0),rt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ge(t,n,p,l,s,c)}jp(t,Z,rt);return;case"option":for(var Ft in a)Z=a[Ft],a.hasOwnProperty(Ft)&&Z!=null&&!s.hasOwnProperty(Ft)&&(Ft==="selected"?t.selected=!1:Ge(t,n,Ft,null,s,Z));for(z in s)Z=s[z],rt=a[z],s.hasOwnProperty(z)&&Z!==rt&&(Z!=null||rt!=null)&&(z==="selected"?(Z!==rt&&(se=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Ge(t,n,z,Z,s,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)Z=a[Zt],a.hasOwnProperty(Zt)&&Z!=null&&!s.hasOwnProperty(Zt)&&Ge(t,n,Zt,null,s,Z);for(J in s)if(Z=s[J],rt=a[J],s.hasOwnProperty(J)&&Z!==rt&&(Z!=null||rt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:Ge(t,n,J,Z,s,rt)}return;default:if(Fc(n)){for(var de in a)Z=a[de],a.hasOwnProperty(de)&&Z!==void 0&&!s.hasOwnProperty(de)&&zh(t,n,de,void 0,s,Z);for(ot in s)Z=s[ot],rt=a[ot],!s.hasOwnProperty(ot)||Z===rt||Z===void 0&&rt===void 0||zh(t,n,ot,Z,s,rt);return}}for(var Q in a)Z=a[Q],a.hasOwnProperty(Q)&&Z!=null&&!s.hasOwnProperty(Q)&&Ge(t,n,Q,null,s,Z);for(vt in s)Z=s[vt],rt=a[vt],!s.hasOwnProperty(vt)||Z===rt||Z==null&&rt==null||Ge(t,n,vt,Z,s,rt)}function o_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function kM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,p=l.initiatorType,A=l.duration;if(c&&A&&o_(p)){for(p=0,A=l.responseEnd,s+=1;s<a.length;s++){var z=a[s],J=z.startTime;if(J>A)break;var ot=z.transferSize,vt=z.initiatorType;ot&&o_(vt)&&(z=z.responseEnd,p+=ot*(z<A?1:(A-J)/(z-J)))}if(--s,n+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Fh=null,Bh=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function l_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function u_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function c_(t,n,a,s){return a=jo(a).createElement(t),a[xn]=s,a[Un]=n,zn(a,t,n),Pt(a),a}function Hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gh=null;function qM(){var t=window.event;return t&&t.type==="popstate"?t===Gh?!1:(Gh=t,!0):(Gh=null,!1)}var Vh=typeof setTimeout=="function"?setTimeout:void 0,WM=typeof clearTimeout=="function"?clearTimeout:void 0,f_=typeof Promise=="function"?Promise:void 0,h_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Vh,YM=typeof queueMicrotask=="function"?queueMicrotask:typeof f_<"u"?function(t){return f_.resolve(null).then(t).catch(ZM)}:Vh;function ZM(t){setTimeout(function(){throw t})}function os(t){return t==="head"}function d_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Xr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Qh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Qh(a);for(var c=a.firstChild;c;){var p=c.nextSibling,A=c.nodeName;c[Ct]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=p}}else a==="body"&&Qh(t.ownerDocument.body);a=l}while(a);Xr(n)}function p_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function m_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function g_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function KM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Xh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return KM(n,a,t)}function QM(t){return t.documentElement.clientHeight}function JM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function jM(t,n,a,s,l,c,p,A,z){var J=n.nodeType===9?n:n.ownerDocument;try{var ot=J.startViewTransition({update:function(){var Z=J.defaultView,rt=Z.navigation&&Z.navigation.transition,Ft=J.fonts.status;s();var Zt=[];if(Ft==="loaded"&&(QM(J),J.fonts.status==="loading"&&Zt.push(J.fonts.ready)),Ft=Zt.length,t!==null)for(var de=t.suspenseyImages,Q=0,G=0;G<de.length;G++){var tt=de[G];if(!tt.complete){var _t=tt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Z.innerHeight&&_t.left<Z.innerWidth){if(Q+=z_(tt),Q>Gu){Zt.length=Ft;break}tt=new Promise(JM.bind(tt)),Zt.push(tt)}}}if(0<Zt.length)return Z=Promise.race([Promise.all(Zt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(rt?Promise.allSettled([rt.finished,Z]):Z).then(c,c);if(l(),rt)return rt.finished.then(c,c);c()},types:a});J.__reactViewTransition=ot;var vt=[];return ot.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),rt=0;rt<Z.length;rt++){var Ft=Z[rt],Zt=Ft.effect,de=Zt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){vt.push(Ft),Ft=Zt.getKeyframes();for(var Q=de=void 0,G=!0,tt=0;tt<Ft.length;tt++){var _t=Ft[tt],qt=_t.width;if(de===void 0)de=qt;else if(de!==qt){G=!1;break}if(qt=_t.height,Q===void 0)Q=qt;else if(Q!==qt){G=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}G&&de!==void 0&&Q!==void 0&&(Zt.setKeyframes(Ft),G=getComputedStyle(Zt.target,Zt.pseudoElement),G.width!==de||G.height!==Q)&&(G=Ft[0],G.width=de,G.height=Q,G=Ft[Ft.length-1],G.width=de,G.height=Q,Zt.setKeyframes(Ft))}}p()},function(Z){J.__reactViewTransition===ot&&(J.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&z(Z)}finally{s(),l(),p()}}),ot.finished.finally(function(){for(var Z=0;Z<vt.length;Z++)vt[Z].cancel();J.__reactViewTransition===ot&&(J.__reactViewTransition=null),A()}),ot}catch{return s(),l(),p(),null}}function qs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}qs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},qs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},qs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function __(t){return{name:t,group:new qs("group",t),imagePair:new qs("image-pair",t),old:new qs("old",t),new:new qs("new",t)}}function pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(S_(c,t,n,a)===-1){var p=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){p.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(l=p.removeEventListener.bind(p,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=zr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),g(this._fragmentFiber.child,!1,$M,t,A,s)}this._eventListeners=c}};function $M(t,n,a,s){return v(t).addEventListener(n,a,s),!1}pi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=S_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=zr(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,ty,t,a,l),s.splice(n,1),c!==null&&c()}};function ty(t,n,a,s){return v(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function v_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function S_(t,n,a,s){if(t.length===0)return-1;s=v_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&v_(c.optionsOrUseCapture)===s)return l}return-1}pi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=v(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},pi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,x_,t,void 0,void 0)};function x_(t,n){return t.tag===6?!1:(t=v(t),hy(t,n))}pi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,kh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!x_(n[a],t);a--);};function kh(t,n){return n.push(t),!1}pi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=v(t),t=jo(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,ey,t,void 0,void 0))};function ey(t,n){return t.tag===6?!1:(t=v(t),t===n||t.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,ny,t,void 0,void 0)};function ny(t,n){return t.tag===6||(t=v(t),n.observe(t)),!1}pi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,iy,t,void 0,void 0);for(var a=n=0;a<Hi.length;a++){var s=Hi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Hi[n++]=s}Hi.length=n}};function iy(t,n){return t.tag===6||(t=v(t),n.unobserve(t)),!1}var Hi=[],qh=!1;function ay(t,n,a){Hi.push({fragmentInstance:t,observer:n,instance:a}),qh||(qh=!0,dy(function(){qh=!1;var s=Hi;Hi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}pi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,sy,t,void 0,void 0),t};function sy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=v(t),n.push.apply(n,t.getClientRects());return!1}pi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:v(n).getRootNode(t)},pi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,kh,a,void 0,void 0);var s=v(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=v(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=v(a[0]),l=v(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),z=p&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ry(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ry(t,n,a,s,l){var c=zt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,I),n===null?n=!1:(g(n,!0,O,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,I),n===null?n=!1:(g(n,!0,w,c,s),c=S,C=S=null,n=c!==null)),n):!1}function M_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,kh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=v(s),M_(t,a);return}if(s=v(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=v(l),M_(l,a)):v(l).scrollIntoView(t),s+=a?-1:1}};function oy(t,n){return t=v(t),y_(t,n),!1}function y_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function E_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var p=0,A=0;A<Hi.length;A++){var z=Hi[A];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(Hi[p++]=z)}Hi.length=p,c.observe(t)}),y_(t,n))}function ly(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?ay(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Wh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wh(a),wt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function uy(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ct])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ci(t.nextSibling),t===null)break}return null}function cy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ci(t.nextSibling),t===null))return null;return t}function T_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ci(t.nextSibling),t===null))return null;return t}function Yh(t){return t.data==="$?"||t.data==="$~"}function Zh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ci(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Kh=null;function b_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ci(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function A_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function hy(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function dy(t){h_(function(){h_(function(n){return t(n)})})}function R_(t,n,a){switch(n=jo(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function C_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ge(t,n,s,null,VM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Wi&&(t.onclick=null),wt(t)}function Qh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);wt(t)}var wi=new Map,w_=new Set;function $o(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Aa=Gt.d;Gt.d={f:py,r:my,D:gy,C:_y,L:vy,m:Sy,X:My,S:xy,M:yy};function py(){var t=Aa.f(),n=Uu();return t||n}function my(t){var n=Wt(t);n!==null&&n.tag===5&&n.type==="form"?Ng(n):Aa.r(t)}var Fr=typeof document>"u"?null:document;function D_(t,n,a){var s=Fr;if(s&&typeof n=="string"&&n){var l=Mi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),w_.has(l)||(w_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),zn(n,"link",t),Pt(n),s.head.appendChild(n)))}}function gy(t){Aa.D(t),D_("dns-prefetch",t,null)}function _y(t,n){Aa.C(t,n),D_("preconnect",t,n)}function vy(t,n,a){Aa.L(t,n,a);var s=Fr;if(s&&t&&n){var l='link[rel="preload"][as="'+Mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Mi(a.imageSizes)+'"]')):l+='[href="'+Mi(t)+'"]';var c=l;switch(n){case"style":c=Br(t);break;case"script":c=Hr(t)}if(!(wi.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),wi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(tl(c))||n==="script"&&s.querySelector(el(c))))){var p=s.createElement("link");zn(p,"link",t),n==="style"&&(p[Xt]=!0,p.onload=p.onerror=function(){ge(p)}),Pt(p),s.head.appendChild(p)}}}function Sy(t,n){Aa.m(t,n);var a=Fr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Mi(s)+'"][href="'+Mi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Hr(t)}if(!wi.has(c)&&(t=y({rel:"modulepreload",href:t},n),wi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(el(c)))return}s=a.createElement("link"),zn(s,"link",t),Pt(s),a.head.appendChild(s)}}}function xy(t,n,a){Aa.S(t,n,a);var s=Fr;if(s&&t){var l=ce(s).hoistableStyles,c=Br(t);n=n||"default";var p=l.get(c);if(!p){var A={loading:0,preload:null};if(p=s.querySelector(tl(c)))A.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=wi.get(c))&&Jh(t,a);var z=p=s.createElement("link");Pt(z),zn(z,"link",t),z._p=new Promise(function(J,ot){z.onload=J,z.onerror=ot}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Bu(p,n,s)}p={type:"stylesheet",instance:p,count:1,state:A},l.set(c,p)}}}function My(t,n){Aa.X(t,n);var a=Fr;if(a&&t){var s=ce(a).hoistableScripts,l=Hr(t),c=s.get(l);c||(c=a.querySelector(el(l)),c||(t=y({src:t,async:!0},n),(n=wi.get(l))&&jh(t,n),c=a.createElement("script"),Pt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function yy(t,n){Aa.M(t,n);var a=Fr;if(a&&t){var s=ce(a).hoistableScripts,l=Hr(t),c=s.get(l);c||(c=a.querySelector(el(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=wi.get(l))&&jh(t,n),c=a.createElement("script"),Pt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function N_(t,n,a,s){var l=(l=hn.current)?$o(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=ce(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var c=ce(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(tl(t)))?c._p||(p.instance=c,p.state.loading=5):(c=wi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(t,c)),Ey(l,t,c,p.state))),n&&s===null)throw Error(r(528,""));return p}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Hr(a),n=ce(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+Mi(t)+'"'}function tl(t){return'link[rel="stylesheet"]['+t+"]"}function U_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function Ey(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=ge.bind(null,n),zn(n,"link",a),Pt(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Hr(t){return'[src="'+Mi(t)+'"]'}function el(t){return"script[async]"+t}function L_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Mi(a.href)+'"]');if(s)return n.instance=s,Pt(s),s;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Pt(s),zn(s,"style",l),Bu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Br(a.href);var c=t.querySelector(tl(l));if(c)return n.state.loading|=4,n.instance=c,Pt(c),c;s=U_(a),(l=wi.get(l))&&Jh(s,l),c=(t.ownerDocument||t).createElement("link"),Pt(c);var p=c;return p._p=new Promise(function(A,z){p.onload=A,p.onerror=z}),zn(c,"link",s),n.state.loading|=4,Bu(c,a.precedence,t),n.instance=c;case"script":return c=Hr(a.src),(l=t.querySelector(el(c)))?(n.instance=l,Pt(l),l):(s=a,(l=wi.get(c))&&(s=y({},a),jh(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Pt(l),zn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Bu(s,a.precedence,t));return n.instance}function Bu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,p=0;p<s.length;p++){var A=s[p];if(A.dataset.precedence===n)c=A;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hu=null;function O_(t,n,a){if(Hu===null){var s=new Map,l=Hu=new Map;l.set(a,s)}else l=Hu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ct]||c[xn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(n)||"";p=t+p;var A=s.get(p);A?A.push(c):s.set(p,[c])}}return s}function $h(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ty(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function P_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function I_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function z_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function F_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=z_(n),t.suspenseyImages.push(n)),t=Ry.bind(t),n.decode().then(t,t))}function by(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Br(s.href),c=n.querySelector(tl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=nl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Pt(c);return}c=n.ownerDocument||n,s=U_(s),(l=wi.get(l))&&Jh(s,l),c=c.createElement("link"),Pt(c);var p=c;p._p=new Promise(function(A,z){p.onload=A,p.onerror=z}),zn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=nl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gu=0;function Ay(t,n){return t.stylesheets&&t.count===0&&Xu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Gu===0&&(Gu=62500*kM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Gu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function B_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function nl(){this.count--,B_(this)}function Ry(){this.imgCount--,B_(this)}var Vu=null;function Xu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vu=new Map,n.forEach(Cy,t),Vu=null,nl.call(t))}function Cy(t,n){if(!(n.state.loading&4)){var a=Vu.get(t);if(a)var s=a.get(null);else{a=new Map,Vu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),s=p)}s&&a.set(null,s)}l=n.instance,p=l.getAttribute("data-precedence"),c=a.get(p)||s,c===s&&a.set(null,l),a.set(p,l),this.count++,s=nl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Gr={$$typeof:it,Provider:null,Consumer:null,_currentValue:ve,_currentValue2:ve,_threadCount:0};function wy(t,n,a,s,l,c,p,A,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nr(0),this.hiddenUpdates=nr(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function H_(t,n,a,s,l,c,p,A,z,J,ot,vt){return t=new wy(t,n,a,p,z,J,ot,vt,A),n=1,c===!0&&(n|=24),c=$n(3,null,null,n),t.current=c,c.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},vf(c),t}function G_(t){return t?(t=dr,t):dr}function V_(t,n,a,s,l,c){l=G_(l),s.context===null?s.context=l:s.pendingContext=l,s=Ka(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Qa(t,s,n),a!==null&&(ii(a,t,n),Lo(a,t,n))}function X_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){X_(t,n),(t=t.alternate)&&X_(t,n)}function k_(t){if(t.tag===13||t.tag===31){var n=Cs(t,67108864);n!==null&&ii(n,t,67108864),td(t,67108864)}}function q_(t){if(t.tag===13||t.tag===31){var n=di();n=go(n);var a=Cs(t,n);a!==null&&ii(a,t,n),td(t,n)}}var Vr=!0;function Dy(t,n,a,s){var l=Et.T;Et.T=null;var c=Gt.p;try{Gt.p=2,ed(t,n,a,s)}finally{Gt.p=c,Et.T=l}}function Ny(t,n,a,s){var l=Et.T;Et.T=null;var c=Gt.p;try{Gt.p=8,ed(t,n,a,s)}finally{Gt.p=c,Et.T=l}}function ed(t,n,a,s){if(Vr){var l=nd(s);if(l===null)Ih(t,n,s,ku,a),Y_(t,s);else if(Ly(l,t,n,a,s))s.stopPropagation();else if(Y_(t,s),n&4&&-1<Uy.indexOf(t)){for(;l!==null;){var c=Wt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=Li(c.pendingLanes);if(p!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;p;){var z=1<<31-kt(p);A.entanglements[1]|=z,p&=~z}na(c),(Oe&6)===0&&(wu=ft()+500,Ko(0))}}break;case 31:case 13:A=Cs(c,2),A!==null&&ii(A,c,2),Uu(),td(c,2)}if(c=nd(s),c===null&&Ih(t,n,s,ku,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Ih(t,n,s,null,a)}}function nd(t){return t=Hc(t),id(t)}var ku=null;function id(t){if(ku=null,t=zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ku=t,null}function W_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Nt:return 2;case F:return 8;case pt:case dt:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var ad=!1,ls=null,us=null,cs=null,il=new Map,al=new Map,fs=[],Uy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Y_(t,n){switch(t){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":cs=null;break;case"pointerover":case"pointerout":il.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":al.delete(n.pointerId)}}function sl(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Wt(n),n!==null&&k_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function Ly(t,n,a,s,l){switch(n){case"focusin":return ls=sl(ls,t,n,a,s,l),!0;case"dragenter":return us=sl(us,t,n,a,s,l),!0;case"mouseover":return cs=sl(cs,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return il.set(c,sl(il.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,al.set(c,sl(al.get(c)||null,t,n,a,s,l)),!0}return!1}function Z_(t){var n=zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Dl(t.priority,function(){q_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Dl(t.priority,function(){q_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Bc=s,a.target.dispatchEvent(s),Bc=null}else return n=Wt(a),n!==null&&k_(n),t.blockedOn=a,!1;n.shift()}return!0}function K_(t,n,a){qu(t)&&a.delete(n)}function Oy(){ad=!1,ls!==null&&qu(ls)&&(ls=null),us!==null&&qu(us)&&(us=null),cs!==null&&qu(cs)&&(cs=null),il.forEach(K_),al.forEach(K_)}function Wu(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Oy)))}var Yu=null;function Q_(t){Yu!==t&&(Yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(id(s||a)===null)continue;break}var c=Wt(a);c!==null&&(t.splice(n,3),n-=3,Bf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Xr(t){function n(z){return Wu(z,t)}ls!==null&&Wu(ls,t),us!==null&&Wu(us,t),cs!==null&&Wu(cs,t),il.forEach(n),al.forEach(n);for(var a=0;a<fs.length;a++){var s=fs[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<fs.length&&(a=fs[0],a.blockedOn===null);)Z_(a),a.blockedOn===null&&fs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],p=l[Un]||null;if(typeof c=="function")p||Q_(a);else if(p){var A=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Un]||null)A=p.formAction;else if(id(l)!==null)continue}else A=p.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),Q_(a)}}}function J_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function sd(t){this._internalRoot=t}Zu.prototype.render=sd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=di();V_(a,s,t,n,null,null)},Zu.prototype.unmount=sd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;V_(t.current,2,null,t,null,null),Uu(),n[R]=null}};function Zu(t){this._internalRoot=t}Zu.prototype.unstable_scheduleHydration=function(t){if(t){var n=_o();t={blockedOn:null,target:t,priority:n};for(var a=0;a<fs.length&&n!==0&&n<fs[a].priority;a++);fs.splice(a,0,t),a===0&&Z_(t)}};var j_=e.version;if(j_!=="19.3.1")throw Error(r(527,j_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?M(t):null,t=t===null?null:t.stateNode,t};var Py={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ku=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ku.isDisabled&&Ku.supportsFiber)try{Qt=Ku.inject(Py),$t=Ku}catch{}}return ol.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Gg,c=Vg,p=Xg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=H_(t,1,!1,null,null,a,s,null,l,c,p,J_),t[R]=n.current,Ph(t),new sd(n)},ol.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Gg,p=Vg,A=Xg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=H_(t,1,!0,n,a??null,s,l,z,c,p,A,J_),n.context=G_(null),a=n.current,s=di(),s=go(s),l=Ka(s),l.callback=null,Qa(a,l,s),a=s,n.current.lanes=a,Ba(n,a),na(n),t[R]=n.current,Ph(t),new Zu(n)},ol.version="19.3.1",ol}var lv;function qy(){if(lv)return ld.exports;lv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ld.exports=ky(),ld.exports}var Wy=qy();const Up="187",Yy=0,uv=1,Zy=2,xc=1,Ky=2,dl=3,Qs=0,si=1,Ua=2,io=0,gl=1,cv=2,fv=3,hv=4,Qy=5,no=100,Jy=101,jy=102,$y=103,tE=104,eE=200,nE=201,iE=202,aE=203,cS=204,fS=205,sE=206,rE=207,oE=208,lE=209,uE=210,cE=211,fE=212,hE=213,dE=214,Gd=0,Vd=1,Xd=2,Sl=3,kd=4,qd=5,Wd=6,Yd=7,hS=0,pE=1,mE=2,Oa=0,dS=1,pS=2,mS=3,Lp=4,gS=5,_S=6,vS=7,SS=300,ro=301,xl=302,hd=303,dd=304,Zd=1e3,La=1001,Kd=1002,Bn=1003,gE=1004,Qu=1005,ai=1006,pd=1007,xs=1008,vi=1009,xS=1010,MS=1011,Ml=1012,Op=1013,ca=1014,ra=1015,fa=1016,Pp=1017,Ip=1018,oo=1020,yS=35902,ES=35899,TS=1021,bS=1022,oa=1023,ys=1026,Ms=1027,AS=1028,zp=1029,Js=1030,Fp=1031,Bp=1033,Mc=33776,yc=33777,Ec=33778,Tc=33779,Qd=35840,Jd=35841,jd=35842,$d=35843,tp=36196,ep=37492,np=37496,ip=37488,ap=37489,Ac=37490,sp=37491,rp=37808,op=37809,lp=37810,up=37811,cp=37812,fp=37813,hp=37814,dp=37815,pp=37816,mp=37817,gp=37818,_p=37819,vp=37820,Sp=37821,xp=36492,Mp=36494,yp=36495,Ep=36283,Tp=36284,Rc=36285,bp=36286,_E=3200,Ap=0,vE=1,Ss="",_i="srgb",Cc="srgb-linear",wc="linear",Ve="srgb",md=7680,SE=519,xE=512,ME=513,yE=514,RS=515,EE=516,TE=517,CS=518,wS=519,bE=35044,dv="300 es",qi=2e3,yl=2001;function AE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function RE(){const o=Dc("canvas");return o.style.display="block",o}const pv={};function mv(...o){const e="THREE."+o.shift();console.log(e,...o)}function DS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=DS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ne(...o){o=DS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function ao(...o){const e=o.join(" ");e in pv||(pv[e]=!0,oe(...o))}function CE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const wE={[Gd]:Gd,[Xd]:Wd,[kd]:kd,[Sl]:qd,[Vd]:Vd,[Wd]:Xd,[Yd]:Yd,[qd]:Sl};class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=Math.PI/180,Rp=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[r&255]+Xn[r>>8&255]+Xn[r>>16&255]+Xn[r>>24&255]).toLowerCase()}function be(o,e,i){return Math.max(e,Math.min(i,o))}function DE(o,e){return(o%e+e)%e}function _d(o,e,i){return(1-i)*o+i*e}function NE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Hp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function UE(o,e){if(e.constructor===Float32Array)return o;const i=Hp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function LE(o,e){if(e.constructor===Float32Array)return o;const i=Hp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Yp=class Yp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(be(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yp.prototype.isVector2=!0;let ye=Yp;class co{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let _=r[u+0],m=r[u+1],M=r[u+2],g=r[u+3],x=f[h+0],E=f[h+1],b=f[h+2],D=f[h+3];if(g!==D||_!==x||m!==E||M!==b){let v=_*x+m*E+M*b+g*D;v<0&&(x=-x,E=-E,b=-b,D=-D,v=-v);let S=1-d;if(v<.9995){const C=Math.acos(v),O=Math.sin(C);S=Math.sin(S*C)/O,d=Math.sin(d*C)/O,_=_*S+x*d,m=m*S+E*d,M=M*S+b*d,g=g*S+D*d}else{_=_*S+x*d,m=m*S+E*d,M=M*S+b*d,g=g*S+D*d;const C=1/Math.sqrt(_*_+m*m+M*M+g*g);_*=C,m*=C,M*=C,g*=C}}e[i]=_,e[i+1]=m,e[i+2]=M,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],_=r[u+1],m=r[u+2],M=r[u+3],g=f[h],x=f[h+1],E=f[h+2],b=f[h+3];return e[i]=d*b+M*g+_*E-m*x,e[i+1]=_*b+M*x+m*g-d*E,e[i+2]=m*b+M*E+d*x-_*g,e[i+3]=M*b-d*g-_*x-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,_=Math.sin,m=d(r/2),M=d(u/2),g=d(f/2),x=_(r/2),E=_(u/2),b=_(f/2);switch(h){case"XYZ":this._x=x*M*g+m*E*b,this._y=m*E*g-x*M*b,this._z=m*M*b+x*E*g,this._w=m*M*g-x*E*b;break;case"YXZ":this._x=x*M*g+m*E*b,this._y=m*E*g-x*M*b,this._z=m*M*b-x*E*g,this._w=m*M*g+x*E*b;break;case"ZXY":this._x=x*M*g-m*E*b,this._y=m*E*g+x*M*b,this._z=m*M*b+x*E*g,this._w=m*M*g-x*E*b;break;case"ZYX":this._x=x*M*g-m*E*b,this._y=m*E*g+x*M*b,this._z=m*M*b-x*E*g,this._w=m*M*g+x*E*b;break;case"YZX":this._x=x*M*g+m*E*b,this._y=m*E*g+x*M*b,this._z=m*M*b-x*E*g,this._w=m*M*g-x*E*b;break;case"XZY":this._x=x*M*g-m*E*b,this._y=m*E*g-x*M*b,this._z=m*M*b+x*E*g,this._w=m*M*g+x*E*b;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],_=i[9],m=i[2],M=i[6],g=i[10],x=r+d+g;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(M-_)*E,this._y=(f-m)*E,this._z=(h-u)*E}else if(r>d&&r>g){const E=2*Math.sqrt(1+r-d-g);this._w=(M-_)/E,this._x=.25*E,this._y=(u+h)/E,this._z=(f+m)/E}else if(d>g){const E=2*Math.sqrt(1+d-r-g);this._w=(f-m)/E,this._x=(u+h)/E,this._y=.25*E,this._z=(_+M)/E}else{const E=2*Math.sqrt(1+g-r-d);this._w=(h-u)/E,this._x=(f+m)/E,this._y=(_+M)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(be(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,_=i._y,m=i._z,M=i._w;return this._x=r*M+h*d+u*m-f*_,this._y=u*M+h*_+f*d-r*m,this._z=f*M+h*m+r*_-u*d,this._w=h*M-r*d-u*_-f*m,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,u=-u,f=-f,h=-h,d=-d);let _=1-i;if(d<.9995){const m=Math.acos(d),M=Math.sin(m);_=Math.sin(_*m)/M,i=Math.sin(i*m)/M,this._x=this._x*_+r*i,this._y=this._y*_+u*i,this._z=this._z*_+f*i,this._w=this._w*_+h*i,this._onChangeCallback()}else this._x=this._x*_+r*i,this._y=this._y*_+u*i,this._z=this._z*_+f*i,this._w=this._w*_+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zp=class Zp{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(gv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(gv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,_=e.w,m=2*(h*u-d*r),M=2*(d*i-f*u),g=2*(f*r-h*i);return this.x=i+_*m+h*g-d*M,this.y=r+_*M+d*m-f*g,this.z=u+_*g+f*M-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,_=i.z;return this.x=u*_-f*d,this.y=f*h-r*_,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(be(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zp.prototype.isVector3=!0;let lt=Zp;const vd=new lt,gv=new co,Kp=class Kp{constructor(e,i,r,u,f,h,d,_,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,_,m)}set(e,i,r,u,f,h,d,_,m){const M=this.elements;return M[0]=e,M[1]=u,M[2]=d,M[3]=i,M[4]=f,M[5]=_,M[6]=r,M[7]=h,M[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],_=r[6],m=r[1],M=r[4],g=r[7],x=r[2],E=r[5],b=r[8],D=u[0],v=u[3],S=u[6],C=u[1],O=u[4],w=u[7],I=u[2],P=u[5],y=u[8];return f[0]=h*D+d*C+_*I,f[3]=h*v+d*O+_*P,f[6]=h*S+d*w+_*y,f[1]=m*D+M*C+g*I,f[4]=m*v+M*O+g*P,f[7]=m*S+M*w+g*y,f[2]=x*D+E*C+b*I,f[5]=x*v+E*O+b*P,f[8]=x*S+E*w+b*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],M=e[8];return i*h*M-i*d*m-r*f*M+r*d*_+u*f*m-u*h*_}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],M=e[8],g=M*h-d*m,x=d*_-M*f,E=m*f-h*_,b=i*g+r*x+u*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/b;return e[0]=g*D,e[1]=(u*m-M*r)*D,e[2]=(d*r-u*h)*D,e[3]=x*D,e[4]=(M*i-u*_)*D,e[5]=(u*f-d*i)*D,e[6]=E*D,e[7]=(r*_-m*i)*D,e[8]=(h*i-r*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const _=Math.cos(f),m=Math.sin(f);return this.set(r*_,r*m,-r*(_*h+m*d)+h+e,-u*m,u*_,-u*(-m*h+_*d)+d+i,0,0,1),this}scale(e,i){return ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kp.prototype.isMatrix3=!0;let le=Kp;const Sd=new le,_v=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vv=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function OE(){const o={enabled:!0,workingColorSpace:Cc,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ve&&(u.r=Pa(u.r),u.g=Pa(u.g),u.b=Pa(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ve&&(u.r=so(u.r),u.g=so(u.g),u.b=so(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Ss?wc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[h].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Cc]:{primaries:e,whitePoint:r,transfer:wc,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:r,transfer:Ve,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),o}const Re=OE();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class PE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{kr===void 0&&(kr=Dc("canvas")),kr.width=e.width,kr.height=e.height;const u=kr.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=kr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Pa(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Pa(i[r]/255)*255):i[r]=Pa(i[r]);return{data:i,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let IE=0;class Gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:IE++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(xd(u[h].image)):f.push(xd(u[h]))}else f=xd(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?PE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let zE=0;const Md=new lt;class Jn extends $s{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,r=La,u=La,f=ai,h=xs,d=oa,_=vi,m=Jn.DEFAULT_ANISOTROPY,M=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=Tl(),this.name="",this.source=new Gp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=_,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=M,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==SS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zd:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case Kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zd:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case Kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=SS;Jn.DEFAULT_ANISOTROPY=1;const Qp=class Qp{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const _=e.elements,m=_[0],M=_[4],g=_[8],x=_[1],E=_[5],b=_[9],D=_[2],v=_[6],S=_[10];if(Math.abs(M-x)<.01&&Math.abs(g-D)<.01&&Math.abs(b-v)<.01){if(Math.abs(M+x)<.1&&Math.abs(g+D)<.1&&Math.abs(b+v)<.1&&Math.abs(m+E+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,w=(E+1)/2,I=(S+1)/2,P=(M+x)/4,y=(g+D)/4,N=(b+v)/4;return O>w&&O>I?O<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(O),u=P/r,f=y/r):w>I?w<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(w),r=P/u,f=N/u):I<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(I),r=y/f,u=N/f),this.set(r,u,f,i),this}let C=Math.sqrt((v-b)*(v-b)+(g-D)*(g-D)+(x-M)*(x-M));return Math.abs(C)<.001&&(C=1),this.x=(v-b)/C,this.y=(g-D)/C,this.z=(x-M)/C,this.w=Math.acos((m+E+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this.w=be(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this.w=be(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(be(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;let rn=Qp;class FE extends $s{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new Jn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Gp(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends FE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class NS extends Jn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BE extends Jn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Lc=class Lc{constructor(e,i,r,u,f,h,d,_,m,M,g,x,E,b,D,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,_,m,M,g,x,E,b,D,v)}set(e,i,r,u,f,h,d,_,m,M,g,x,E,b,D,v){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=_,S[2]=m,S[6]=M,S[10]=g,S[14]=x,S[3]=E,S[7]=b,S[11]=D,S[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/qr.setFromMatrixColumn(e,0).length(),f=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),_=Math.cos(u),m=Math.sin(u),M=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const x=h*M,E=h*g,b=d*M,D=d*g;i[0]=_*M,i[4]=-_*g,i[8]=m,i[1]=E+b*m,i[5]=x-D*m,i[9]=-d*_,i[2]=D-x*m,i[6]=b+E*m,i[10]=h*_}else if(e.order==="YXZ"){const x=_*M,E=_*g,b=m*M,D=m*g;i[0]=x+D*d,i[4]=b*d-E,i[8]=h*m,i[1]=h*g,i[5]=h*M,i[9]=-d,i[2]=E*d-b,i[6]=D+x*d,i[10]=h*_}else if(e.order==="ZXY"){const x=_*M,E=_*g,b=m*M,D=m*g;i[0]=x-D*d,i[4]=-h*g,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*M,i[9]=D-x*d,i[2]=-h*m,i[6]=d,i[10]=h*_}else if(e.order==="ZYX"){const x=h*M,E=h*g,b=d*M,D=d*g;i[0]=_*M,i[4]=b*m-E,i[8]=x*m+D,i[1]=_*g,i[5]=D*m+x,i[9]=E*m-b,i[2]=-m,i[6]=d*_,i[10]=h*_}else if(e.order==="YZX"){const x=h*_,E=h*m,b=d*_,D=d*m;i[0]=_*M,i[4]=D-x*g,i[8]=b*g+E,i[1]=g,i[5]=h*M,i[9]=-d*M,i[2]=-m*M,i[6]=E*g+b,i[10]=x-D*g}else if(e.order==="XZY"){const x=h*_,E=h*m,b=d*_,D=d*m;i[0]=_*M,i[4]=-g,i[8]=m*M,i[1]=x*g+D,i[5]=h*M,i[9]=E*g-b,i[2]=b*g-E,i[6]=d*M,i[10]=D*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HE,e,GE)}lookAt(e,i,r){const u=this.elements;return mi.subVectors(e,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ds.crossVectors(r,mi),ds.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ds.crossVectors(r,mi)),ds.normalize(),Ju.crossVectors(mi,ds),u[0]=ds.x,u[4]=Ju.x,u[8]=mi.x,u[1]=ds.y,u[5]=Ju.y,u[9]=mi.y,u[2]=ds.z,u[6]=Ju.z,u[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],_=r[8],m=r[12],M=r[1],g=r[5],x=r[9],E=r[13],b=r[2],D=r[6],v=r[10],S=r[14],C=r[3],O=r[7],w=r[11],I=r[15],P=u[0],y=u[4],N=u[8],$=u[12],X=u[1],q=u[5],j=u[9],ht=u[13],k=u[2],it=u[6],B=u[10],V=u[14],ut=u[3],at=u[7],Y=u[11],gt=u[15];return f[0]=h*P+d*X+_*k+m*ut,f[4]=h*y+d*q+_*it+m*at,f[8]=h*N+d*j+_*B+m*Y,f[12]=h*$+d*ht+_*V+m*gt,f[1]=M*P+g*X+x*k+E*ut,f[5]=M*y+g*q+x*it+E*at,f[9]=M*N+g*j+x*B+E*Y,f[13]=M*$+g*ht+x*V+E*gt,f[2]=b*P+D*X+v*k+S*ut,f[6]=b*y+D*q+v*it+S*at,f[10]=b*N+D*j+v*B+S*Y,f[14]=b*$+D*ht+v*V+S*gt,f[3]=C*P+O*X+w*k+I*ut,f[7]=C*y+O*q+w*it+I*at,f[11]=C*N+O*j+w*B+I*Y,f[15]=C*$+O*ht+w*V+I*gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],_=e[9],m=e[13],M=e[2],g=e[6],x=e[10],E=e[14],b=e[3],D=e[7],v=e[11],S=e[15],C=_*E-m*x,O=d*E-m*g,w=d*x-_*g,I=h*E-m*M,P=h*x-_*M,y=h*g-d*M;return i*(D*C-v*O+S*w)-r*(b*C-v*I+S*P)+u*(b*O-D*I+S*y)-f*(b*w-D*P+v*y)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],h=e[5],d=e[9],_=e[2],m=e[6],M=e[10];return i*(h*M-d*m)-r*(f*M-d*_)+u*(f*m-h*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],M=e[8],g=e[9],x=e[10],E=e[11],b=e[12],D=e[13],v=e[14],S=e[15],C=i*d-r*h,O=i*_-u*h,w=i*m-f*h,I=r*_-u*d,P=r*m-f*d,y=u*m-f*_,N=M*D-g*b,$=M*v-x*b,X=M*S-E*b,q=g*v-x*D,j=g*S-E*D,ht=x*S-E*v,k=C*ht-O*j+w*q+I*X-P*$+y*N;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/k;return e[0]=(d*ht-_*j+m*q)*it,e[1]=(u*j-r*ht-f*q)*it,e[2]=(D*y-v*P+S*I)*it,e[3]=(x*P-g*y-E*I)*it,e[4]=(_*X-h*ht-m*$)*it,e[5]=(i*ht-u*X+f*$)*it,e[6]=(v*w-b*y-S*O)*it,e[7]=(M*y-x*w+E*O)*it,e[8]=(h*j-d*X+m*N)*it,e[9]=(r*X-i*j-f*N)*it,e[10]=(b*P-D*w+S*C)*it,e[11]=(g*w-M*P-E*C)*it,e[12]=(d*$-h*q-_*N)*it,e[13]=(i*q-r*$+u*N)*it,e[14]=(D*O-b*I-v*C)*it,e[15]=(M*I-g*O+x*C)*it,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,_=e.z,m=f*h,M=f*d;return this.set(m*h+r,m*d-u*_,m*_+u*d,0,m*d+u*_,M*d+r,M*_-u*h,0,m*_-u*d,M*_+u*h,f*_*_+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,_=i._w,m=f+f,M=h+h,g=d+d,x=f*m,E=f*M,b=f*g,D=h*M,v=h*g,S=d*g,C=_*m,O=_*M,w=_*g,I=r.x,P=r.y,y=r.z;return u[0]=(1-(D+S))*I,u[1]=(E+w)*I,u[2]=(b-O)*I,u[3]=0,u[4]=(E-w)*P,u[5]=(1-(x+S))*P,u[6]=(v+C)*P,u[7]=0,u[8]=(b+O)*y,u[9]=(v-C)*y,u[10]=(1-(x+D))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let h=qr.set(u[0],u[1],u[2]).length();const d=qr.set(u[4],u[5],u[6]).length(),_=qr.set(u[8],u[9],u[10]).length();f<0&&(h=-h),Gi.copy(this);const m=1/h,M=1/d,g=1/_;return Gi.elements[0]*=m,Gi.elements[1]*=m,Gi.elements[2]*=m,Gi.elements[4]*=M,Gi.elements[5]*=M,Gi.elements[6]*=M,Gi.elements[8]*=g,Gi.elements[9]*=g,Gi.elements[10]*=g,i.setFromRotationMatrix(Gi),r.x=h,r.y=d,r.z=_,this}makePerspective(e,i,r,u,f,h,d=qi,_=!1){const m=this.elements,M=2*f/(i-e),g=2*f/(r-u),x=(i+e)/(i-e),E=(r+u)/(r-u);let b,D;if(_)b=f/(h-f),D=h*f/(h-f);else if(d===qi)b=-(h+f)/(h-f),D=-2*h*f/(h-f);else if(d===yl)b=-h/(h-f),D=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=M,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=D,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=qi,_=!1){const m=this.elements,M=2/(i-e),g=2/(r-u),x=-(i+e)/(i-e),E=-(r+u)/(r-u);let b,D;if(_)b=1/(h-f),D=h/(h-f);else if(d===qi)b=-2/(h-f),D=-(h+f)/(h-f);else if(d===yl)b=-1/(h-f),D=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=M,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=g,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=b,m[14]=D,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Lc.prototype.isMatrix4=!0;let tn=Lc;const qr=new lt,Gi=new tn,HE=new lt(0,0,0),GE=new lt(1,1,1),ds=new lt,Ju=new lt,mi=new lt,Sv=new tn,xv=new co;class Es{constructor(e=0,i=0,r=0,u=Es.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],_=u[1],m=u[5],M=u[9],g=u[2],x=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-M,E),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-be(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(_,m)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,E),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(be(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-M,m),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-M,E),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return xv.setFromEuler(this),this.setFromQuaternion(xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Es.DEFAULT_ORDER="XYZ";class Vp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VE=0;const Mv=new lt,Wr=new co,Ra=new tn,ju=new lt,ll=new lt,XE=new lt,kE=new co,yv=new lt(1,0,0),Ev=new lt(0,1,0),Tv=new lt(0,0,1),bv={type:"added"},qE={type:"removed"},Yr={type:"childadded",child:null},yd={type:"childremoved",child:null};class Hn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new lt,i=new Es,r=new co,u=new lt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new tn},normalMatrix:{value:new le}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(yv,e)}rotateY(e){return this.rotateOnAxis(Ev,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,i){return Mv.copy(e).applyQuaternion(this.quaternion),this.position.add(Mv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(yv,e)}translateY(e){return this.translateOnAxis(Ev,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ju.copy(e):ju.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(ll,ju,this.up):Ra.lookAt(ju,ll,this.up),this.quaternion.setFromRotationMatrix(Ra),u&&(Ra.extractRotation(u.matrixWorld),Wr.setFromRotationMatrix(Ra),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bv),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(qE),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bv),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,XE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,kE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let h=0,d=f.length;h<d;h++)f[h].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,_){return d[_.uuid]===void 0&&(d[_.uuid]=_.toJSON(e)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const _=d.shapes;if(Array.isArray(_))for(let m=0,M=_.length;m<M;m++){const g=_[m];f(e.shapes,g)}else f(e.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let _=0,m=this.material.length;_<m;_++)d.push(f(e.materials,this.material[_]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const _=this.animations[d];u.animations.push(f(e.animations,_))}}if(i){const d=h(e.geometries),_=h(e.materials),m=h(e.textures),M=h(e.images),g=h(e.shapes),x=h(e.skeletons),E=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),_.length>0&&(r.materials=_),m.length>0&&(r.textures=m),M.length>0&&(r.images=M),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),b.length>0&&(r.nodes=b)}return r.object=u,r;function h(d){const _=[];for(const m in d){const M=d[m];delete M.metadata,_.push(M)}return _}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Hn.DEFAULT_UP=new lt(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pl extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WE={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,_=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const D of e.hand.values()){const v=i.getJointPose(D,r),S=this._getHandJoint(m,D);v!==null&&(S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=v.radius),S.visible=v!==null}const M=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=M.position.distanceTo(g.position),E=.02,b=.005;m.inputState.pinching&&x>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else _!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1,_.eventsEnabled&&_.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(WE)))}return d!==null&&(d.visible=u!==null),_!==null&&(_.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new pl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const US={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},$u={h:0,s:0,l:0};function Td(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Re.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Re.workingColorSpace){return this.r=e,this.g=i,this.b=r,Re.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Re.workingColorSpace){if(e=DE(e,1),i=be(i,0,1),r=be(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Td(h,f,e+1/3),this.g=Td(h,f,e),this.b=Td(h,f,e-1/3)}return Re.colorSpaceToWorking(this,u),this}setStyle(e,i=_i){function r(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:oe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=_i){const r=US[e.toLowerCase()];return r!==void 0?this.setHex(r,i):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Re.workingToColorSpace(kn.copy(this),e),Math.round(be(kn.r*255,0,255))*65536+Math.round(be(kn.g*255,0,255))*256+Math.round(be(kn.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Re.workingColorSpace){Re.workingToColorSpace(kn.copy(this),i);const r=kn.r,u=kn.g,f=kn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let _,m;const M=(d+h)/2;if(d===h)_=0,m=0;else{const g=h-d;switch(m=M<=.5?g/(h+d):g/(2-h-d),h){case r:_=(u-f)/g+(u<f?6:0);break;case u:_=(f-r)/g+2;break;case f:_=(r-u)/g+4;break}_/=6}return e.h=_,e.s=m,e.l=M,e}getRGB(e,i=Re.workingColorSpace){return Re.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=_i){Re.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,u=kn.b;return e!==_i?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+i,ps.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ps),e.getHSL($u);const r=_d(ps.h,$u.h,i),u=_d(ps.s,$u.s,i),f=_d(ps.l,$u.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Me;Me.NAMES=US;class YE extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Vi=new lt,Ca=new lt,bd=new lt,wa=new lt,Zr=new lt,Kr=new lt,Av=new lt,Ad=new lt,Rd=new lt,Cd=new lt,wd=new rn,Dd=new rn,Nd=new rn;class Ni{constructor(e=new lt,i=new lt,r=new lt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Vi.subVectors(e,i),u.cross(Vi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Vi.subVectors(u,i),Ca.subVectors(r,i),bd.subVectors(e,i);const h=Vi.dot(Vi),d=Vi.dot(Ca),_=Vi.dot(bd),m=Ca.dot(Ca),M=Ca.dot(bd),g=h*m-d*d;if(g===0)return f.set(0,0,0),null;const x=1/g,E=(m*_-d*M)*x,b=(h*M-d*_)*x;return f.set(1-E-b,b,E)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,r,u,f,h,d,_){return this.getBarycoord(e,i,r,u,wa)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,wa.x),_.addScaledVector(h,wa.y),_.addScaledVector(d,wa.z),_)}static getInterpolatedAttribute(e,i,r,u,f,h){return wd.setScalar(0),Dd.setScalar(0),Nd.setScalar(0),wd.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,r),Nd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(wd,f.x),h.addScaledVector(Dd,f.y),h.addScaledVector(Nd,f.z),h}static isFrontFacing(e,i,r,u){return Vi.subVectors(r,i),Ca.subVectors(e,i),Vi.cross(Ca).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Vi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ni.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Ni.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;Zr.subVectors(u,r),Kr.subVectors(f,r),Ad.subVectors(e,r);const _=Zr.dot(Ad),m=Kr.dot(Ad);if(_<=0&&m<=0)return i.copy(r);Rd.subVectors(e,u);const M=Zr.dot(Rd),g=Kr.dot(Rd);if(M>=0&&g<=M)return i.copy(u);const x=_*g-M*m;if(x<=0&&_>=0&&M<=0&&_-M>0)return h=_/(_-M),i.copy(r).addScaledVector(Zr,h);Cd.subVectors(e,f);const E=Zr.dot(Cd),b=Kr.dot(Cd);if(b>=0&&E<=b)return i.copy(f);const D=E*m-_*b;if(D<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(r).addScaledVector(Kr,d);const v=M*b-E*g;if(v<=0&&g-M>=0&&E-b>=0)return Av.subVectors(f,u),d=(g-M)/(g-M+(E-b)),i.copy(u).addScaledVector(Av,d);const S=1/(v+D+x);return h=D*S,d=x*S,i.copy(r).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bl{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Xi):Xi.fromBufferAttribute(f,h),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),tc.copy(r.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ul),ec.subVectors(this.max,ul),Qr.subVectors(e.a,ul),Jr.subVectors(e.b,ul),jr.subVectors(e.c,ul),ms.subVectors(Jr,Qr),gs.subVectors(jr,Jr),Ws.subVectors(Qr,jr);let i=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ws.z,Ws.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ws.z,0,-Ws.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ws.y,Ws.x,0];return!Ud(i,Qr,Jr,jr,ec)||(i=[1,0,0,0,1,0,0,0,1],!Ud(i,Qr,Jr,jr,ec))?!1:(nc.crossVectors(ms,gs),i=[nc.x,nc.y,nc.z],Ud(i,Qr,Jr,jr,ec))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Da=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Xi=new lt,tc=new bl,Qr=new lt,Jr=new lt,jr=new lt,ms=new lt,gs=new lt,Ws=new lt,ul=new lt,ec=new lt,nc=new lt,Ys=new lt;function Ud(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Ys.fromArray(o,f);const d=u.x*Math.abs(Ys.x)+u.y*Math.abs(Ys.y)+u.z*Math.abs(Ys.z),_=e.dot(Ys),m=i.dot(Ys),M=r.dot(Ys);if(Math.max(-Math.max(_,m,M),Math.min(_,m,M))>d)return!1}return!0}const Sn=new lt,ic=new ye;let ZE=0;class Ia extends $s{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=bE,this.updateRanges=[],this.gpuType=ra,this.version=0,this._normalizationScale=e!==void 0?Hp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):UE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):LE(e,this.array)}}class LS extends Ia{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class OS extends Ia{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ui extends Ia{constructor(e,i,r){super(new Float32Array(e),i,r)}}const KE=new bl,cl=new lt,Ld=new lt;class Xp{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):KE.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);const i=cl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(cl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(Ld)),this.expandByPoint(cl.copy(e.center).sub(Ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let QE=0;const Di=new tn,Od=new Hn,$r=new lt,gi=new bl,fl=new bl,wn=new lt;class za extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(AE(e)?OS:LS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new le().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,i,r){return Di.makeTranslation(e,i,r),this.applyMatrix4(Di),this}scale(e,i,r){return Di.makeScale(e,i,r),this.applyMatrix4(Di),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ui(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const r=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];fl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(gi.min,fl.min),gi.expandByPoint(wn),wn.addVectors(gi.max,fl.max),gi.expandByPoint(wn)):(gi.expandByPoint(fl.min),gi.expandByPoint(fl.max))}gi.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)wn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(wn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],_=this.morphTargetsRelative;for(let m=0,M=d.count;m<M;m++)wn.fromBufferAttribute(d,m),_&&($r.fromBufferAttribute(e,m),wn.add($r)),u=Math.max(u,r.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==r.count)&&(h=new Ia(new Float32Array(4*r.count),4),this.setAttribute("tangent",h));const d=[],_=[],m=new Uint8Array(r.count);for(let $=0;$<r.count;$++)d[$]=new lt,_[$]=new lt;const M=new lt,g=new lt,x=new lt,E=new ye,b=new ye,D=new ye,v=new lt,S=new lt;function C($,X,q){m[$]=m[X]=m[q]=1,M.fromBufferAttribute(r,$),g.fromBufferAttribute(r,X),x.fromBufferAttribute(r,q),E.fromBufferAttribute(f,$),b.fromBufferAttribute(f,X),D.fromBufferAttribute(f,q),g.sub(M),x.sub(M),b.sub(E),D.sub(E);const j=1/(b.x*D.y-D.x*b.y);isFinite(j)&&(v.copy(g).multiplyScalar(D.y).addScaledVector(x,-b.y).multiplyScalar(j),S.copy(x).multiplyScalar(b.x).addScaledVector(g,-D.x).multiplyScalar(j),d[$].add(v),d[X].add(v),d[q].add(v),_[$].add(S),_[X].add(S),_[q].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let $=0,X=O.length;$<X;++$){const q=O[$],j=q.start,ht=q.count;for(let k=j,it=j+ht;k<it;k+=3)C(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const w=new lt,I=new lt,P=new lt,y=new lt;function N($){P.fromBufferAttribute(u,$),y.copy(P);const X=d[$];w.copy(X),w.sub(P.multiplyScalar(P.dot(X))).normalize(),I.crossVectors(y,X);const j=I.dot(_[$])<0?-1:1;h.setXYZW($,w.x,w.y,w.z,j)}for(let $=0,X=r.count;$<X;++$)m[$]&&N($);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ia(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const u=new lt,f=new lt,h=new lt,d=new lt,_=new lt,m=new lt,M=new lt,g=new lt;if(e)for(let x=0,E=e.count;x<E;x+=3){const b=e.getX(x+0),D=e.getX(x+1),v=e.getX(x+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,D),h.fromBufferAttribute(i,v),M.subVectors(h,f),g.subVectors(u,f),M.cross(g),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,D),m.fromBufferAttribute(r,v),d.add(M),_.add(M),m.add(M),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(D,_.x,_.y,_.z),r.setXYZ(v,m.x,m.y,m.z)}else for(let x=0,E=i.count;x<E;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),M.subVectors(h,f),g.subVectors(u,f),M.cross(g),r.setXYZ(x+0,M.x,M.y,M.z),r.setXYZ(x+1,M.x,M.y,M.z),r.setXYZ(x+2,M.x,M.y,M.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,_){const m=d.array,M=d.itemSize,g=d.normalized,x=new m.constructor(_.length*M);let E=0,b=0;for(let D=0,v=_.length;D<v;D++){d.isInterleavedBufferAttribute?E=_[D]*d.data.stride+d.offset:E=_[D]*M;for(let S=0;S<M;S++)x[b++]=m[E++]}return new Ia(x,M,g)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new za,r=this.index.array,u=this.attributes;for(const d in u){const _=u[d],m=e(_,r);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const _=[],m=f[d];for(let M=0,g=m.length;M<g;M++){const x=m[M],E=e(x,r);_.push(E)}i.morphAttributes[d]=_}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,_=h.length;d<_;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const _=this.parameters;for(const m in _)_[m]!==void 0&&(e[m]=_[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const _ in r){const m=r[_];e.data.attributes[_]=m.toJSON(e.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const m=this.morphAttributes[_],M=[];for(let g=0,x=m.length;g<x;g++){const E=m[g];M.push(E.toJSON(e.data))}M.length>0&&(u[_]=M,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const M=u[m];this.setAttribute(m,M.clone(i))}const f=e.morphAttributes;for(const m in f){const M=[],g=f[m];for(let x=0,E=g.length;x<E;x++)M.push(g[x].clone(i));this.morphAttributes[m]=M}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,M=h.length;m<M;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const _=e.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pd=new lt,JE=new lt,jE=new le;class vs{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Pd.subVectors(r,i).cross(JE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Pd),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(u,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||jE.getNormalMatrix(e),u=this.coplanarPoint(Pd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $E=0;class Al extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=gl,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cS,this.blendDst=fS,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=md,this.stencilZFail=md,this.stencilZPass=md,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const _=f[d];delete _.metadata,h.push(_)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new vs().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ye().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Na=new lt,Id=new lt,ac=new lt,sc=new lt;class PS{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Id.copy(e).add(i).multiplyScalar(.5),ac.copy(i).sub(e).normalize(),sc.copy(this.origin).sub(Id);const f=e.distanceTo(i)*.5,h=-this.direction.dot(ac),d=sc.dot(this.direction),_=-sc.dot(ac),m=sc.lengthSq(),M=Math.abs(1-h*h);let g,x,E,b;if(M>0)if(g=h*_-d,x=h*d-_,b=f*M,g>=0)if(x>=-b)if(x<=b){const D=1/M;g*=D,x*=D,E=g*(g+h*x+2*d)+x*(h*g+x+2*_)+m}else x=f,g=Math.max(0,-(h*x+d)),E=-g*g+x*(x+2*_)+m;else x=-f,g=Math.max(0,-(h*x+d)),E=-g*g+x*(x+2*_)+m;else x<=-b?(g=Math.max(0,-(-h*f+d)),x=g>0?-f:Math.min(Math.max(-f,-_),f),E=-g*g+x*(x+2*_)+m):x<=b?(g=0,x=Math.min(Math.max(-f,-_),f),E=x*(x+2*_)+m):(g=Math.max(0,-(h*f+d)),x=g>0?f:Math.min(Math.max(-f,-_),f),E=-g*g+x*(x+2*_)+m);else x=h>0?-f:f,g=Math.max(0,-(h*x+d)),E=-g*g+x*(x+2*_)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(Id).addScaledVector(ac,x),E}intersectSphere(e,i){if(e.radius<0)return null;Na.subVectors(e.center,this.origin);const r=Na.dot(this.direction),u=Na.dot(Na)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,_=r+h;return _<0?null:d<0?this.at(_,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,_;const m=1/this.direction.x,M=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,u=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,u=(e.min.x-x.x)*m),M>=0?(f=(e.min.y-x.y)*M,h=(e.max.y-x.y)*M):(f=(e.max.y-x.y)*M,h=(e.min.y-x.y)*M),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(e.min.z-x.z)*g,_=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,_=(e.min.z-x.z)*g),r>_||d>u)||((d>r||r!==r)&&(r=d),(_<u||u!==u)&&(u=_),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,r,u,f){const h=this.origin,d=this.direction,_=d.x,m=d.y,M=d.z,g=e.x-h.x,x=e.y-h.y,E=e.z-h.z,b=i.x-h.x,D=i.y-h.y,v=i.z-h.z,S=r.x-h.x,C=r.y-h.y,O=r.z-h.z,w=Math.abs(_),I=Math.abs(m),P=Math.abs(M);let y,N,$,X,q,j,ht,k,it,B,V,ut;if(w>=I&&w>=P?($=_,j=g,it=b,ut=S,_>=0?(y=m,N=M,X=x,q=E,ht=D,k=v,B=C,V=O):(y=M,N=m,X=E,q=x,ht=v,k=D,B=O,V=C)):I>=P?($=m,j=x,it=D,ut=C,m>=0?(y=M,N=_,X=E,q=g,ht=v,k=b,B=O,V=S):(y=_,N=M,X=g,q=E,ht=b,k=v,B=S,V=O)):($=M,j=E,it=v,ut=O,M>=0?(y=_,N=m,X=g,q=x,ht=b,k=D,B=S,V=C):(y=m,N=_,X=x,q=g,ht=D,k=b,B=C,V=S)),$===0)return null;const at=y/$,Y=N/$,gt=1/$,Rt=X-at*j,Kt=q-Y*j,U=ht-at*it,K=k-Y*it,St=B-at*ut,yt=V-Y*ut,Mt=St*K-yt*U,Bt=Rt*yt-Kt*St,te=U*Kt-K*Rt;if(u){if(Mt<0||Bt<0||te<0)return null}else if((Mt<0||Bt<0||te<0)&&(Mt>0||Bt>0||te>0))return null;const Et=Mt+Bt+te;if(Et===0)return null;const Gt=gt*(Mt*j+Bt*it+te*ut);return(Et>0?Gt<0:Gt>0)?null:this.at(Gt/Et,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class IS extends Al{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=hS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rv=new tn,Zs=new PS,rc=new Xp,Cv=new lt,oc=new lt,lc=new lt,uc=new lt,zd=new lt,cc=new lt,wv=new lt,fc=new lt;class ua extends Hn{constructor(e=new za,i=new IS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){cc.set(0,0,0);for(let _=0,m=f.length;_<m;_++){const M=d[_],g=f[_];M!==0&&(zd.fromBufferAttribute(g,e),h?cc.addScaledVector(zd,M):cc.addScaledVector(zd.sub(i),M))}i.add(cc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),rc.copy(r.boundingSphere),rc.applyMatrix4(f),Zs.copy(e.ray).recast(e.near),!(rc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(rc,Cv)===null||Zs.origin.distanceToSquared(Cv)>(e.far-e.near)**2))&&(Rv.copy(f).invert(),Zs.copy(e.ray).applyMatrix4(Rv),!(r.boundingBox!==null&&Zs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Zs)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,_=f.attributes.position,m=f.attributes.uv,M=f.attributes.uv1,g=f.attributes.normal,x=f.groups,E=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,D=x.length;b<D;b++){const v=x[b],S=h[v.materialIndex],C=Math.max(v.start,E.start),O=Math.min(d.count,Math.min(v.start+v.count,E.start+E.count));for(let w=C,I=O;w<I;w+=3){const P=d.getX(w),y=d.getX(w+1),N=d.getX(w+2);u=hc(this,S,e,r,m,M,g,P,y,N),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=v.materialIndex,i.push(u))}}else{const b=Math.max(0,E.start),D=Math.min(d.count,E.start+E.count);for(let v=b,S=D;v<S;v+=3){const C=d.getX(v),O=d.getX(v+1),w=d.getX(v+2);u=hc(this,h,e,r,m,M,g,C,O,w),u&&(u.faceIndex=Math.floor(v/3),i.push(u))}}else if(_!==void 0)if(Array.isArray(h))for(let b=0,D=x.length;b<D;b++){const v=x[b],S=h[v.materialIndex],C=Math.max(v.start,E.start),O=Math.min(_.count,Math.min(v.start+v.count,E.start+E.count));for(let w=C,I=O;w<I;w+=3){const P=w,y=w+1,N=w+2;u=hc(this,S,e,r,m,M,g,P,y,N),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=v.materialIndex,i.push(u))}}else{const b=Math.max(0,E.start),D=Math.min(_.count,E.start+E.count);for(let v=b,S=D;v<S;v+=3){const C=v,O=v+1,w=v+2;u=hc(this,h,e,r,m,M,g,C,O,w),u&&(u.faceIndex=Math.floor(v/3),i.push(u))}}}}function tT(o,e,i,r,u,f,h,d){let _;if(e.side===si?_=r.intersectTriangle(h,f,u,!0,d):_=r.intersectTriangle(u,f,h,e.side===Qs,d),_===null)return null;fc.copy(d),fc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(fc);return m<i.near||m>i.far?null:{distance:m,point:fc.clone(),object:o}}function hc(o,e,i,r,u,f,h,d,_,m){o.getVertexPosition(d,oc),o.getVertexPosition(_,lc),o.getVertexPosition(m,uc);const M=tT(o,e,i,r,oc,lc,uc,wv);if(M){const g=new lt;Ni.getBarycoord(wv,oc,lc,uc,g),u&&(M.uv=Ni.getInterpolatedAttribute(u,d,_,m,g,new ye)),f&&(M.uv1=Ni.getInterpolatedAttribute(f,d,_,m,g,new ye)),h&&(M.normal=Ni.getInterpolatedAttribute(h,d,_,m,g,new lt),M.normal.dot(r.direction)>0&&M.normal.multiplyScalar(-1));const x={a:d,b:_,c:m,normal:new lt,materialIndex:0};Ni.getNormal(oc,lc,uc,x.normal),M.face=x,M.barycoord=g}return M}class eT extends Jn{constructor(e=null,i=1,r=1,u,f,h,d,_,m=Bn,M=Bn,g,x){super(null,h,d,_,m,M,u,f,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ks=new Xp,nT=new ye(.5,.5),dc=new lt;class El{constructor(e=new vs,i=new vs,r=new vs,u=new vs,f=new vs,h=new vs){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=qi,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],_=f[2],m=f[3],M=f[4],g=f[5],x=f[6],E=f[7],b=f[8],D=f[9],v=f[10],S=f[11],C=f[12],O=f[13],w=f[14],I=f[15];if(u[0].setComponents(m-h,E-M,S-b,I-C).normalize(),u[1].setComponents(m+h,E+M,S+b,I+C).normalize(),u[2].setComponents(m+d,E+g,S+D,I+O).normalize(),u[3].setComponents(m-d,E-g,S-D,I-O).normalize(),r)u[4].setComponents(_,x,v,w).normalize(),u[5].setComponents(m-_,E-x,S-v,I-w).normalize();else if(u[4].setComponents(m-_,E-x,S-v,I-w).normalize(),i===qi)u[5].setComponents(m+_,E+x,S+v,I+w).normalize();else if(i===yl)u[5].setComponents(_,x,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);const i=nT.distanceTo(e.center);return Ks.radius=.7071067811865476+i,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(dc.x=u.normal.x>0?e.max.x:e.min.x,dc.y=u.normal.y>0?e.max.y:e.min.y,dc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dv=new tn;class kp{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Dv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new El),r[u].setFromProjectionMatrix(Dv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new El),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new kp().copy(this)}}class zS extends Jn{constructor(e=[],i=ro,r,u,f,h,d,_,m,M){super(e,i,r,u,f,h,d,_,m,M),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lo extends Jn{constructor(e,i,r=ca,u,f,h,d=Bn,_=Bn,m,M=ys,g=1){if(M!==ys&&M!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,u,f,h,d,_,M,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class FS extends lo{constructor(e,i=ca,r=ro,u,f,h=Bn,d=Bn,_,m=ys){const M={width:e,height:e,depth:1},g=[M,M,M,M,M,M];super(e,e,i,r,u,f,h,d,_,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class BS extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rl extends za{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const _=[],m=[],M=[],g=[];let x=0,E=0;b("z","y","x",-1,-1,r,i,e,h,f,0),b("z","y","x",1,-1,r,i,-e,h,f,1),b("x","z","y",1,1,e,r,i,u,h,2),b("x","z","y",1,-1,e,r,-i,u,h,3),b("x","y","z",1,-1,e,i,r,u,f,4),b("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(_),this.setAttribute("position",new Ui(m,3)),this.setAttribute("normal",new Ui(M,3)),this.setAttribute("uv",new Ui(g,2));function b(D,v,S,C,O,w,I,P,y,N,$){const X=w/y,q=I/N,j=w/2,ht=I/2,k=P/2,it=y+1,B=N+1;let V=0,ut=0;const at=new lt;for(let Y=0;Y<B;Y++){const gt=Y*q-ht;for(let Rt=0;Rt<it;Rt++){const Kt=Rt*X-j;at[D]=Kt*C,at[v]=gt*O,at[S]=k,m.push(at.x,at.y,at.z),at[D]=0,at[v]=0,at[S]=P>0?1:-1,M.push(at.x,at.y,at.z),g.push(Rt/y),g.push(1-Y/N),V+=1}}for(let Y=0;Y<N;Y++)for(let gt=0;gt<y;gt++){const Rt=x+gt+it*Y,Kt=x+gt+it*(Y+1),U=x+(gt+1)+it*(Y+1),K=x+(gt+1)+it*Y;_.push(Rt,Kt,K),_.push(Kt,U,K),ut+=6}d.addGroup(E,ut,$),E+=ut,x+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class qp extends za{constructor(e=1,i=32,r=0,u=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:u},i=Math.max(3,i);const f=[],h=[],d=[],_=[],m=new lt,M=new ye;h.push(0,0,0),d.push(0,0,1),_.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const E=r+g/i*u;m.x=e*Math.cos(E),m.y=e*Math.sin(E),h.push(m.x,m.y,m.z),d.push(0,0,1),M.x=(h[x]/e+1)/2,M.y=(h[x+1]/e+1)/2,_.push(M.x,M.y)}for(let g=1;g<=i;g++)f.push(g,g+1,0);this.setIndex(f),this.setAttribute("position",new Ui(h,3)),this.setAttribute("normal",new Ui(d,3)),this.setAttribute("uv",new Ui(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Cl extends za{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),_=Math.floor(u),m=d+1,M=_+1,g=e/d,x=i/_,E=[],b=[],D=[],v=[];for(let S=0;S<M;S++){const C=S*x-h;for(let O=0;O<m;O++){const w=O*g-f;b.push(w,-C,0),D.push(0,0,1),v.push(O/d),v.push(1-S/_)}}for(let S=0;S<_;S++)for(let C=0;C<d;C++){const O=C+m*S,w=C+m*(S+1),I=C+1+m*(S+1),P=C+1+m*S;E.push(O,w,P),E.push(w,I,P)}this.setIndex(E),this.setAttribute("position",new Ui(b,3)),this.setAttribute("normal",new Ui(D,3)),this.setAttribute("uv",new Ui(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.width,e.height,e.widthSegments,e.heightSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Nv(u))u.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Nv(u[0])){const f=[];for(let h=0,d=u.length;h<d;h++)f[h]=u[h].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Qn(o){const e={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const u in r)e[u]=r[u]}return e}function Nv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function iT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function HS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Re.workingColorSpace}const aT={clone:uo,merge:Qn};var sT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class js extends Al{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sT,this.fragmentShader=rT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=iT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Me().setHex(u.value);break;case"v2":this.uniforms[r].value=new ye().fromArray(u.value);break;case"v3":this.uniforms[r].value=new lt().fromArray(u.value);break;case"v4":this.uniforms[r].value=new rn().fromArray(u.value);break;case"m3":this.uniforms[r].value=new le().fromArray(u.value);break;case"m4":this.uniforms[r].value=new tn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class oT extends js{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class GS extends Al{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ap,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lT extends GS{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ao('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ao('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class uT extends Al{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cT extends Al{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class VS extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class fT extends VS{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Fd=new tn,Uv=new lt,Lv=new lt;class hT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;Uv.setFromMatrixPosition(e.matrixWorld),i.position.copy(Uv),Lv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Lv),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,r,u){Fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Fd,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,h=u?u.z/f.x:1,d=u?u.w/f.y:1,_=u?u.x/f.x:0,m=u?u.y/f.y:0;e.coordinateSystem===yl||e.reversedDepth?i.set(.5*h,0,0,.5*h+_,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+_,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pc=new lt,mc=new co,ia=new lt;class XS extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ia.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(pc,mc,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _s=new lt,Ov=new ye,Pv=new ye;class ki extends XS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Rp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rp*2*Math.atan(Math.tan(gd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,i){return this.getViewBounds(e,Ov,Pv),i.subVectors(Pv,Ov)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gd*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const _=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/_,i-=h.offsetY*r/m,u*=h.width/_,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class kS extends XS{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,_=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,M=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=M*this.view.offsetY,_=d-M*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class dT extends hT{constructor(){super(new kS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Iv extends VS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new dT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const to=-90,eo=1;class Cp extends Hn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new ki(to,eo,e,i);u.layers=this.layers,this.add(u);const f=new ki(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new ki(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new ki(to,eo,e,i);d.layers=this.layers,this.add(d);const _=new ki(to,eo,e,i);_.layers=this.layers,this.add(_);const m=new ki(to,eo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,_]=i;for(const m of i)this.remove(m);if(e===qi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(e===yl)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,_,m,M]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const D=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,2,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,3,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(r,4,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),r.texture.mipmapsAutoUpdate=D,e.setRenderTarget(r,5,u),v&&e.autoClear===!1&&e.clearDepth(),e.render(i,M),e.setRenderTarget(g,x,E),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class pT extends ki{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const zv=new tn;class mT{constructor(e,i,r=0,u=1/0){this.ray=new PS(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new Vp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Ne("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return zv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zv),this}intersectObject(e,i=!0,r=[]){return wp(e,this,r,i),r.sort(Fv),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)wp(e[u],this,r,i);return r.sort(Fv),r}}function Fv(o,e){return o.distance-e.distance}function wp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)wp(f[h],e,i,!0)}}function Bv(o,e,i,r){const u=gT(r);switch(i){case TS:return o*e;case AS:return o*e/u.components*u.byteLength;case zp:return o*e/u.components*u.byteLength;case Js:return o*e*2/u.components*u.byteLength;case Fp:return o*e*2/u.components*u.byteLength;case bS:return o*e*3/u.components*u.byteLength;case oa:return o*e*4/u.components*u.byteLength;case Bp:return o*e*4/u.components*u.byteLength;case Mc:case yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jd:case $d:return Math.max(o,16)*Math.max(e,8)/4;case Qd:case jd:return Math.max(o,8)*Math.max(e,8)/2;case tp:case ep:case ip:case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case np:case Ac:case sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case lp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case xp:case Mp:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Rc:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gT(o){switch(o){case vi:case xS:return{byteLength:1,components:1};case Ml:case MS:case fa:return{byteLength:2,components:1};case Pp:case Ip:return{byteLength:2,components:4};case ca:case Op:case ra:return{byteLength:4,components:1};case yS:case ES:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Up}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Up);function qS(){let o=null,e=!1,i=null,r=null;function u(f,h){r=o.requestAnimationFrame(u),i(f,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function _T(o){const e=new WeakMap;function i(d,_){const m=d.array,M=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,m,M),d.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,_,m){const M=_.array,g=_.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,M);else{g.sort((E,b)=>E.start-b.start);let x=0;for(let E=1;E<g.length;E++){const b=g[x],D=g[E];D.start<=b.start+b.count+1?b.count=Math.max(b.count,D.start+D.count-b.start):(++x,g[x]=D)}g.length=x+1;for(let E=0,b=g.length;E<b;E++){const D=g[E];o.bufferSubData(m,D.start*M.BYTES_PER_ELEMENT,M,D.start,D.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const _=e.get(d);_&&(o.deleteBuffer(_.buffer),e.delete(d))}function h(d,_){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const M=e.get(d);(!M||M.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,_));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,_),m.version=d.version}}return{get:u,remove:f,update:h}}var vT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ST=`#ifdef USE_ALPHAHASH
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
#endif`,xT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ET=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TT=`#ifdef USE_AOMAP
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
#endif`,bT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AT=`#ifdef USE_BATCHING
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
#endif`,RT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NT=`#ifdef USE_IRIDESCENCE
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
#endif`,UT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GT=`#define PI 3.141592653589793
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
} // validated`,VT=`vec3 transformedNormal = objectNormal;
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
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$T=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,sb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ub=`#ifdef USE_ENVMAP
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
#endif`,cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pb=`PhysicalMaterial material;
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
#endif`,mb=`uniform sampler2D dfgLUT;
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
}`,gb=`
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rb=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ob=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_NORMALMAP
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
#endif`,Gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n1=`float getShadowMask() {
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
}`,i1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,H1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,V1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,k1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:vT,alphahash_pars_fragment:ST,alphamap_fragment:xT,alphamap_pars_fragment:MT,alphatest_fragment:yT,alphatest_pars_fragment:ET,aomap_fragment:TT,aomap_pars_fragment:bT,batching_pars_vertex:AT,batching_vertex:RT,begin_vertex:CT,beginnormal_vertex:wT,bsdfs:DT,iridescence_fragment:NT,bumpmap_pars_fragment:UT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:PT,clipping_planes_vertex:IT,color_fragment:zT,color_pars_fragment:FT,color_pars_vertex:BT,color_vertex:HT,common:GT,defaultnormal_vertex:VT,displacementmap_pars_vertex:XT,displacementmap_vertex:kT,emissivemap_fragment:qT,emissivemap_pars_fragment:WT,colorspace_fragment:YT,colorspace_pars_fragment:ZT,envmap_fragment:KT,envmap_common_pars_fragment:QT,envmap_pars_fragment:JT,envmap_pars_vertex:jT,envmap_physical_pars_fragment:ub,envmap_vertex:$T,fog_vertex:tb,fog_pars_vertex:eb,fog_fragment:nb,fog_pars_fragment:ib,gradientmap_pars_fragment:ab,lightmap_pars_fragment:sb,lights_lambert_fragment:rb,lights_lambert_pars_fragment:ob,lights_pars_begin:lb,lights_toon_fragment:cb,lights_toon_pars_fragment:fb,lights_phong_fragment:hb,lights_phong_pars_fragment:db,lights_physical_fragment:pb,lights_physical_pars_fragment:mb,lights_fragment_begin:gb,lights_fragment_maps:_b,lights_fragment_end:vb,lightprobes_pars_fragment:Sb,logdepthbuf_fragment:xb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:yb,logdepthbuf_vertex:Eb,map_fragment:Tb,map_pars_fragment:bb,map_particle_fragment:Ab,map_particle_pars_fragment:Rb,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:wb,morphinstance_vertex:Db,morphcolor_vertex:Nb,morphnormal_vertex:Ub,morphtarget_pars_vertex:Lb,morphtarget_vertex:Ob,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:zb,normal_pars_vertex:Fb,normal_vertex:Bb,normalmap_pars_fragment:Hb,clearcoat_normal_fragment_begin:Gb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:Xb,iridescence_pars_fragment:kb,opaque_fragment:qb,packing:Wb,premultiplied_alpha_fragment:Yb,project_vertex:Zb,dithering_fragment:Kb,dithering_pars_fragment:Qb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:jb,shadowmap_pars_fragment:$b,shadowmap_pars_vertex:t1,shadowmap_vertex:e1,shadowmask_pars_fragment:n1,skinbase_vertex:i1,skinning_pars_vertex:a1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:l1,tonemapping_fragment:u1,tonemapping_pars_fragment:c1,transmission_fragment:f1,transmission_pars_fragment:h1,uv_pars_fragment:d1,uv_pars_vertex:p1,uv_vertex:m1,worldpos_vertex:g1,background_vert:_1,background_frag:v1,backgroundCube_vert:S1,backgroundCube_frag:x1,cube_vert:M1,cube_frag:y1,depth_vert:E1,depth_frag:T1,distance_vert:b1,distance_frag:A1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:w1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:U1,meshlambert_vert:L1,meshlambert_frag:O1,meshmatcap_vert:P1,meshmatcap_frag:I1,meshnormal_vert:z1,meshnormal_frag:F1,meshphong_vert:B1,meshphong_frag:H1,meshphysical_vert:G1,meshphysical_frag:V1,meshtoon_vert:X1,meshtoon_frag:k1,points_vert:q1,points_frag:W1,shadow_vert:Y1,shadow_frag:Z1,sprite_vert:K1,sprite_frag:Q1},Vt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},sa={basic:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Qn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Qn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Qn([Vt.points,Vt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Qn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Qn([Vt.common,Vt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Qn([Vt.sprite,Vt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Qn([Vt.common,Vt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Qn([Vt.lights,Vt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};sa.physical={uniforms:Qn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const gc={r:0,b:0,g:0},J1=new tn,WS=new le;WS.set(-1,0,0,0,1,0,0,0,1);function j1(o,e,i,r,u,f){const h=new Me(0);let d=u===!0?0:1,_,m,M=null,g=0,x=null;function E(C){let O=C.isScene===!0?C.background:null;if(O&&O.isTexture){const w=C.backgroundBlurriness>0;O=e.get(O,w)}return O}function b(C){let O=!1;const w=E(C);w===null?v(h,d):w&&w.isColor&&(v(w,1),O=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(C,O){const w=E(O);w&&w.isCubeTexture?(m===void 0&&(m=new ua(new Rl(1,1,1),new js({name:"BackgroundCubeMaterial",uniforms:uo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(O.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(WS),m.material.toneMapped=Re.getTransfer(w.colorSpace)!==Ve,(M!==w||g!==w.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,M=w,g=w.version,x=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(_===void 0&&(_=new ua(new Cl(2,2),new js({name:"BackgroundMaterial",uniforms:uo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(_)),_.material.uniforms.t2D.value=w,_.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,_.material.toneMapped=Re.getTransfer(w.colorSpace)!==Ve,w.matrixAutoUpdate===!0&&w.updateMatrix(),_.material.uniforms.uvTransform.value.copy(w.matrix),(M!==w||g!==w.version||x!==o.toneMapping)&&(_.material.needsUpdate=!0,M=w,g=w.version,x=o.toneMapping),_.layers.enableAll(),C.unshift(_,_.geometry,_.material,0,0,null))}function v(C,O){C.getRGB(gc,HS(o)),i.buffers.color.setClear(gc.r,gc.g,gc.b,O,f)}function S(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,O=1){h.set(C),d=O,v(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,v(h,d)},render:b,addToRenderList:D,dispose:S}}function $1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=x(null);let f=u,h=!1;function d(q,j,ht,k,it){let B=!1;const V=g(q,k,ht,j);f!==V&&(f=V,m(f.object)),B=E(q,k,ht,it),B&&b(q,k,ht,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,w(q,j,ht,k),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function _(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function M(q){return o.deleteVertexArray(q)}function g(q,j,ht,k){const it=k.wireframe===!0;let B=r[j.id];B===void 0&&(B={},r[j.id]=B);const V=q.isInstancedMesh===!0?q.id:0;let ut=B[V];ut===void 0&&(ut={},B[V]=ut);let at=ut[ht.id];at===void 0&&(at={},ut[ht.id]=at);let Y=at[it];return Y===void 0&&(Y=x(_()),at[it]=Y),Y}function x(q){const j=[],ht=[],k=[];for(let it=0;it<i;it++)j[it]=0,ht[it]=0,k[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ht,attributeDivisors:k,object:q,attributes:{},index:null}}function E(q,j,ht,k){const it=f.attributes,B=j.attributes;let V=0;const ut=ht.getAttributes();for(const at in ut)if(ut[at].location>=0){const gt=it[at];let Rt=B[at];if(Rt===void 0&&(at==="instanceMatrix"&&q.instanceMatrix&&(Rt=q.instanceMatrix),at==="instanceColor"&&q.instanceColor&&(Rt=q.instanceColor)),gt===void 0||gt.attribute!==Rt||Rt&&gt.data!==Rt.data)return!0;V++}return f.attributesNum!==V||f.index!==k}function b(q,j,ht,k){const it={},B=j.attributes;let V=0;const ut=ht.getAttributes();for(const at in ut)if(ut[at].location>=0){let gt=B[at];gt===void 0&&(at==="instanceMatrix"&&q.instanceMatrix&&(gt=q.instanceMatrix),at==="instanceColor"&&q.instanceColor&&(gt=q.instanceColor));const Rt={};Rt.attribute=gt,gt&&gt.data&&(Rt.data=gt.data),it[at]=Rt,V++}f.attributes=it,f.attributesNum=V,f.index=k}function D(){const q=f.newAttributes;for(let j=0,ht=q.length;j<ht;j++)q[j]=0}function v(q){S(q,0)}function S(q,j){const ht=f.newAttributes,k=f.enabledAttributes,it=f.attributeDivisors;ht[q]=1,k[q]===0&&(o.enableVertexAttribArray(q),k[q]=1),it[q]!==j&&(o.vertexAttribDivisor(q,j),it[q]=j)}function C(){const q=f.newAttributes,j=f.enabledAttributes;for(let ht=0,k=j.length;ht<k;ht++)j[ht]!==q[ht]&&(o.disableVertexAttribArray(ht),j[ht]=0)}function O(q,j,ht,k,it,B,V){V===!0?o.vertexAttribIPointer(q,j,ht,it,B):o.vertexAttribPointer(q,j,ht,k,it,B)}function w(q,j,ht,k){D();const it=k.attributes,B=ht.getAttributes(),V=j.defaultAttributeValues;for(const ut in B){const at=B[ut];if(at.location>=0){let Y=it[ut];if(Y===void 0&&(ut==="instanceMatrix"&&q.instanceMatrix&&(Y=q.instanceMatrix),ut==="instanceColor"&&q.instanceColor&&(Y=q.instanceColor)),Y!==void 0){const gt=Y.normalized,Rt=Y.itemSize,Kt=e.get(Y);if(Kt===void 0)continue;const U=Kt.buffer,K=Kt.type,St=Kt.bytesPerElement,yt=K===o.INT||K===o.UNSIGNED_INT||Y.gpuType===Op;if(Y.isInterleavedBufferAttribute){const Mt=Y.data,Bt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,te=Y.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Et=0;Et<at.locationSize;Et++)S(at.location+Et,Mt.meshPerAttribute);q.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Et=0;Et<at.locationSize;Et++)v(at.location+Et);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Et=0;Et<at.locationSize;Et++)O(at.location+Et,Rt/at.locationSize,K,gt,Bt*St,(te+Rt/at.locationSize*Et)*St,yt)}else{if(Y.isInstancedBufferAttribute){for(let Mt=0;Mt<at.locationSize;Mt++)S(at.location+Mt,Y.meshPerAttribute);q.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Mt=0;Mt<at.locationSize;Mt++)v(at.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Mt=0;Mt<at.locationSize;Mt++)O(at.location+Mt,Rt/at.locationSize,K,gt,Rt*St,Rt/at.locationSize*Mt*St,yt)}}else if(V!==void 0){const gt=V[ut];if(gt!==void 0)switch(gt.length){case 2:o.vertexAttrib2fv(at.location,gt);break;case 3:o.vertexAttrib3fv(at.location,gt);break;case 4:o.vertexAttrib4fv(at.location,gt);break;default:o.vertexAttrib1fv(at.location,gt)}}}}C()}function I(){$();for(const q in r){const j=r[q];for(const ht in j){const k=j[ht];for(const it in k){const B=k[it];for(const V in B)M(B[V].object),delete B[V];delete k[it]}}delete r[q]}}function P(q){if(r[q.id]===void 0)return;const j=r[q.id];for(const ht in j){const k=j[ht];for(const it in k){const B=k[it];for(const V in B)M(B[V].object),delete B[V];delete k[it]}}delete r[q.id]}function y(q){for(const j in r){const ht=r[j];for(const k in ht){const it=ht[k];if(it[q.id]===void 0)continue;const B=it[q.id];for(const V in B)M(B[V].object),delete B[V];delete it[q.id]}}}function N(q){for(const j in r){const ht=r[j],k=q.isInstancedMesh===!0?q.id:0,it=ht[k];if(it!==void 0){for(const B in it){const V=it[B];for(const ut in V)M(V[ut].object),delete V[ut];delete it[B]}delete ht[k],Object.keys(ht).length===0&&delete r[j]}}}function $(){X(),h=!0,f!==u&&(f=u,m(f.object))}function X(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:$,resetDefaultState:X,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:N,releaseStatesOfProgram:y,initAttributes:D,enableAttribute:v,disableUnusedAttributes:C}}function tA(o,e,i){let r;function u(_){r=_}function f(_,m){o.drawArrays(r,_,m),i.update(m,r,1)}function h(_,m,M){M!==0&&(o.drawArraysInstanced(r,_,m,M),i.update(m,r,M))}function d(_,m,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,_,0,m,0,M);let x=0;for(let E=0;E<M;E++)x+=m[E];i.update(x,r,1)}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function eA(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(y){return!(y!==oa&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const N=y===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vi&&y!==ra&&!N&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function _(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const M=_(m);M!==m&&(oe("WebGLRenderer:",m,"not supported, using",M,"instead."),m=M);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),v=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:E,maxVertexTextures:b,maxTextureSize:D,maxCubemapSize:v,maxAttributes:S,maxVertexUniforms:C,maxVaryings:O,maxFragmentUniforms:w,maxSamples:I,samples:P}}function nA(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new vs,d=new le,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const E=g.length!==0||x||r!==0||u;return u=x,r=g.length,E},this.beginShadows=function(){f=!0,M(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,x){i=M(g,x,0)},this.setState=function(g,x,E){const b=g.clippingPlanes,D=g.clipIntersection,v=g.clipShadows,S=o.get(g);if(!u||b===null||b.length===0||f&&!v)f?M(null):m();else{const C=f?0:r,O=C*4;let w=S.clippingState||null;_.value=w,w=M(b,x,O,E);for(let I=0;I!==O;++I)w[I]=i[I];S.clippingState=w,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=C}};function m(){_.value!==i&&(_.value=i,_.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function M(g,x,E,b){const D=g!==null?g.length:0;let v=null;if(D!==0){if(v=_.value,b!==!0||v===null){const S=E+D*4,C=x.matrixWorldInverse;d.getNormalMatrix(C),(v===null||v.length<S)&&(v=new Float32Array(S));for(let O=0,w=E;O!==D;++O,w+=4)h.copy(g[O]).applyMatrix4(C,d),h.normal.toArray(v,w),v[w+3]=h.constant}_.value=v,_.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,v}}class Wp extends la{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new zS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Rl(5,5,5),f=new js({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:si,blending:io});f.uniforms.tEquirect.value=i;const h=new ua(u,f),d=i.minFilter;return i.minFilter===xs&&(i.minFilter=ai),new Cp(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}const Hv=256,iA=3,aA=20,YS=256,ZS=16,sA=3,rA=new lt,oA=new Me;class Nc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cp(1,10,null),this._boxMesh=new ua(new Rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=rA}=f,_=this._renderer;this._setSize(h);const m=this._allocateTarget(),M=this._getSourceTarget(!0);i>0&&(M.texture.mipmapsAutoUpdate=!1);const g=_.autoClear,x=_.autoClearColor,E=_.autoClearDepth,b=_.autoClearStencil,D=e.background;_.autoClear=!0,_.autoClearColor=!0,_.autoClearDepth=!0,_.autoClearStencil=!0,D===null&&(e.background=_.getClearColor(oA));const v=new Cp(r,u,M);return v.position.copy(d),v.update(_,e),_.autoClear=g,_.autoClearColor=x,_.autoClearDepth=E,_.autoClearStencil=b,e.background=D,i>0&&(M.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Hv,NE(e))}_fromTexture(e,i){e.mapping===ro||e.mapping===xl?this._setSize(e.image.length===0?Hv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=Gv(e,!1,!1),r=Math.log2(e)-iA;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Gv(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===ro||e.mapping===xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xv()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vv()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lA(),this._integrationMaterial=uA());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/ZS);for(let h=0;h<=r;h++){const d=Nc.lodToRoughness(h,r);if(h>r-sA)f.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const _=d>0?Math.log2(i)+.5*Math.log2(6/(YS*Math.pow(d,4)))+.5:0;u.roughness.value=d,u.lodBias.value=_,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=cA());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function Gv(o,e,i){return new Wp(o,{minFilter:xs,generateMipmaps:e,type:fa,colorSpace:Cc,depthBuffer:i})}function wl(o,e,i){return new js({name:o,uniforms:e,vertexShader:me.cube_vert,fragmentShader:i,side:si,blending:io,depthTest:!1,depthWrite:!1})}function lA(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${YS}u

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
	`)}function uA(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ZS}},`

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
	`)}function cA(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aA}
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
	`)}function Vv(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xv(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fA(o){let e=new WeakMap,i=new WeakMap,r=null;function u(x,E=!1){return x==null?null:E?h(x):f(x)}function f(x){if(x&&x.isTexture){const E=x.mapping;if(E===hd||E===dd)if(e.has(x)){const b=e.get(x).texture;return d(b,x.mapping)}else{const b=x.image;if(b&&b.height>0){const D=new Wp(b.height);return D.fromEquirectangularTexture(o,x),e.set(x,D),x.addEventListener("dispose",m),d(D.texture,x.mapping)}else return null}}return x}function h(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const E=x.mapping,b=E===hd||E===dd,D=E===ro||E===xl;if(b||D){let v=i.get(x);const S=v!==void 0?v.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return r===null&&(r=new Nc(o)),v=b?r.fromEquirectangular(x,v):r.fromCubemap(x,v),v.texture.pmremVersion=x.pmremVersion,i.set(x,v),v.texture;if(v!==void 0)return v.texture;{const C=x.image;return b&&C&&C.height>0||D&&C&&_(C)?(r===null&&(r=new Nc(o)),v=b?r.fromEquirectangular(x):r.fromCubemap(x),v.texture.pmremVersion=x.pmremVersion,i.set(x,v),x.addEventListener("dispose",M),v.texture):null}}}return x}function d(x,E){return E===hd?x.mapping=ro:E===dd&&(x.mapping=xl),x}function _(x){let E=0;const b=6;for(let D=0;D<b;D++)x[D]!==void 0&&E++;return E===b}function m(x){const E=x.target;E.removeEventListener("dispose",m);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function M(x){const E=x.target;E.removeEventListener("dispose",M);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function g(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:g}}function hA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&ao("WebGLRenderer: "+r+" extension not supported."),u}}}function dA(o,e,i,r){const u={},f=new WeakMap,h=new FinalizationRegistry(b=>delete u[b]);function d(b){_(b.target)}function _(b){b.index!==null&&e.remove(b.index);for(const v in b.attributes)e.remove(b.attributes[v]);b.removeEventListener("dispose",d),delete u[b.id],h.unregister(b);const D=f.get(b);D&&(e.remove(D),f.delete(b)),r.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,D){return u[D.id]!==void 0||(D.addEventListener("dispose",d),u[D.id]=new WeakRef(D),h.register(D,D.id,D),i.memory.geometries++),D}function M(b){const D=b.attributes;for(const v in D)e.update(D[v],o.ARRAY_BUFFER)}function g(b){const D=b.index,v=b.attributes.position;let S=0;if(v===void 0)return;const C=D!==null?D.array.length:v.array.length/3-1,O=v.count>=65535?OS:LS,w=new O(Math.ceil(C/3)*6,1),I=w.array;if(D!==null){const y=D.array;S=D.version;for(let N=0,$=0;N<C;N+=3){const X=y[N+0],q=y[N+1],j=y[N+2];I[$++]=X,I[$++]=q,I[$++]=q,I[$++]=j,I[$++]=j,I[$++]=X}}else{S=v.version;for(let y=0,N=0;y<C;y+=3){const $=y+0,X=y+1,q=y+2;I[N++]=$,I[N++]=X,I[N++]=X,I[N++]=q,I[N++]=q,I[N++]=$}}w.version=S;const P=f.get(b);P&&e.remove(P),f.set(b,w)}function x(b){const D=f.get(b);if(D){const v=b.index;v!==null&&D.version<v.version&&g(b)}else g(b);return f.get(b)}function E(){for(const b in u){const D=u[b].deref();D!==void 0&&_(D)}}return{get:m,update:M,getWireframeAttribute:x,dispose:E}}function pA(o,e,i){let r;function u(g){r=g}let f,h;function d(g){f=g.type,h=g.bytesPerElement}function _(g,x){o.drawElements(r,x,f,g*h),i.update(x,r,1)}function m(g,x,E){E!==0&&(o.drawElementsInstanced(r,x,f,g*h,E),i.update(x,r,E))}function M(g,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,f,g,0,E);let D=0;for(let v=0;v<E;v++)D+=x[v];i.update(D,r,1)}this.setMode=u,this.setIndex=d,this.render=_,this.renderInstances=m,this.renderMultiDraw=M}function mA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:Ne("WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function gA(o,e,i){const r=new WeakMap,u=new rn;function f(h,d,_){const m=h.morphTargetInfluences,M=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=M!==void 0?M.length:0;let x=r.get(d);if(x===void 0||x.count!==g){let X=function(){N.dispose(),r.delete(d),d.removeEventListener("dispose",X)};var E=X;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,v=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let w=0;b===!0&&(w=1),D===!0&&(w=2),v===!0&&(w=3);let I=d.attributes.position.count*w,P=1;I>e.maxTextureSize&&(P=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const y=new Float32Array(I*P*4*g),N=new NS(y,I,P,g);N.type=ra,N.needsUpdate=!0;const $=w*4;for(let q=0;q<g;q++){const j=S[q],ht=C[q],k=O[q],it=I*P*4*q;for(let B=0;B<j.count;B++){const V=B*$;b===!0&&(u.fromBufferAttribute(j,B),y[it+V+0]=u.x,y[it+V+1]=u.y,y[it+V+2]=u.z,y[it+V+3]=0),D===!0&&(u.fromBufferAttribute(ht,B),y[it+V+4]=u.x,y[it+V+5]=u.y,y[it+V+6]=u.z,y[it+V+7]=0),v===!0&&(u.fromBufferAttribute(k,B),y[it+V+8]=u.x,y[it+V+9]=u.y,y[it+V+10]=u.z,y[it+V+11]=k.itemSize===4?u.w:1)}}x={count:g,texture:N,size:new ye(I,P)},r.set(d,x),d.addEventListener("dispose",X)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let v=0;v<m.length;v++)b+=m[v];const D=d.morphTargetsRelative?1:1-b;_.getUniforms().setValue(o,"morphTargetBaseInfluence",D),_.getUniforms().setValue(o,"morphTargetInfluences",m)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function _A(o,e,i,r,u){let f=new WeakMap;function h(m){const M=u.render.frame,g=m.geometry,x=e.get(m,g);if(f.get(x)!==M&&(e.update(x),f.set(x,M)),m.isInstancedMesh&&(m.hasEventListener("dispose",_)===!1&&m.addEventListener("dispose",_),f.get(m)!==M&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,M))),m.isSkinnedMesh){const E=m.skeleton;f.get(E)!==M&&(E.update(),f.set(E,M))}return x}function d(){f=new WeakMap}function _(m){const M=m.target;M.removeEventListener("dispose",_),r.releaseStatesOfObject(M),i.remove(M.instanceMatrix),M.instanceColor!==null&&i.remove(M.instanceColor)}return{update:h,dispose:d}}const vA={[dS]:"LINEAR_TONE_MAPPING",[pS]:"REINHARD_TONE_MAPPING",[mS]:"CINEON_TONE_MAPPING",[Lp]:"ACES_FILMIC_TONE_MAPPING",[_S]:"AGX_TONE_MAPPING",[vS]:"NEUTRAL_TONE_MAPPING",[gS]:"CUSTOM_TONE_MAPPING"};function SA(o,e,i,r,u,f){const h=new la(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,_=null,m=null;const M=new za;M.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),M.setAttribute("uv",new Ui([0,2,0,0,2,0],2));const g=new oT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new ua(M,g),E=new kS(-1,1,1,-1,0,1);let b=null,D=null,v=!1,S,C=null,O=[],w=!1;this.setSize=function(I,P){h.setSize(I,P),d!==null&&d.setSize(I,P),_!==null&&_.setSize(I,P);for(let y=0;y<O.length;y++){const N=O[y];N.setSize&&N.setSize(I,P)}},this.setEffects=function(I){O=I,w=O.length>0&&O[0].isRenderPass===!0;const P=h.width,y=h.height;O.length>0&&d===null&&(d=new la(P,y,{type:fa,depthBuffer:!1,stencilBuffer:!1}),_=new la(P,y,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const N=u===!0&&O.some($=>$.needsDepthTexture===!0);N!==(h.depthTexture!==null)&&(N===!0&&m===null&&(m=new lo(P,y),f===!0&&(m.format=Ms,m.type=oo)),h.dispose(),h.depthTexture=N?m:null,h.resolveDepthBuffer=N,h.storeMultisampledDepthBuffer=N);for(let $=0;$<O.length;$++){const X=O[$];X.setSize&&X.setSize(P,y),N&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(m)}},this.begin=function(I,P){if(v||I.toneMapping===Oa&&O.length===0)return!1;if(C=P,P!==null){const y=P.width,N=P.height;(h.width!==y||h.height!==N)&&this.setSize(y,N)}return w===!1&&I.setRenderTarget(h),S=I.toneMapping,I.toneMapping=Oa,!0},this.hasRenderPass=function(){return w},this.end=function(I,P){I.toneMapping=S,v=!0;let y=h,N=d;for(let $=0;$<O.length;$++){const X=O[$];X.enabled!==!1&&(X.render(I,N,y,P),X.needsSwap!==!1&&(y=N,N=N===d?_:d))}if(b!==I.outputColorSpace||D!==I.toneMapping){b=I.outputColorSpace,D=I.toneMapping,g.defines={},Re.getTransfer(b)===Ve&&(g.defines.SRGB_TRANSFER="");const $=vA[D];$&&(g.defines[$]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(C),I.render(x,E),C=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),_!==null&&_.dispose(),M.dispose(),g.dispose()}}const KS=new Jn,QS=new lo(1,1),JS=new FS(1),jS=new NS,$S=new BE,tx=new zS,kv=[],qv=[],Wv=new Float32Array(16),Yv=new Float32Array(9),Zv=new Float32Array(4);function fo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=kv[u];if(f===void 0&&(f=new Float32Array(u),kv[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function En(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Tn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Oc(o,e){let i=qv[e];i===void 0&&(i=new Int32Array(e),qv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function xA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function MA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2fv(this.addr,e),Tn(i,e)}}function yA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;o.uniform3fv(this.addr,e),Tn(i,e)}}function EA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4fv(this.addr,e),Tn(i,e)}}function TA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;Zv.set(r),o.uniformMatrix2fv(this.addr,!1,Zv),Tn(i,r)}}function bA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;Yv.set(r),o.uniformMatrix3fv(this.addr,!1,Yv),Tn(i,r)}}function AA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;Wv.set(r),o.uniformMatrix4fv(this.addr,!1,Wv),Tn(i,r)}}function RA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function CA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2iv(this.addr,e),Tn(i,e)}}function wA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3iv(this.addr,e),Tn(i,e)}}function DA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4iv(this.addr,e),Tn(i,e)}}function NA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function UA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2uiv(this.addr,e),Tn(i,e)}}function LA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3uiv(this.addr,e),Tn(i,e)}}function OA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4uiv(this.addr,e),Tn(i,e)}}function Pc(o){return o.version===0&&(o.compareFunction=wS,o.needsUpdate=!0),o}function PA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Pc(QS):f=KS,i.setTexture2D(e||f,u)}function IA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||$S,u)}function zA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Pc(JS):f=tx,i.setTextureCube(e||f,u)}function FA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||jS,u)}function BA(o){switch(o){case 5126:return xA;case 35664:return MA;case 35665:return yA;case 35666:return EA;case 35674:return TA;case 35675:return bA;case 35676:return AA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return wA;case 35669:case 35673:return DA;case 5125:return NA;case 36294:return UA;case 36295:return LA;case 36296:return OA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return IA;case 35680:case 36300:case 36308:case 36293:return zA;case 36289:case 36303:case 36311:case 36292:return FA}}function HA(o,e){o.uniform1fv(this.addr,e)}function GA(o,e){const i=fo(e,this.size,2);o.uniform2fv(this.addr,i)}function VA(o,e){const i=fo(e,this.size,3);o.uniform3fv(this.addr,i)}function XA(o,e){const i=fo(e,this.size,4);o.uniform4fv(this.addr,i)}function kA(o,e){const i=fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function qA(o,e){const i=fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function WA(o,e){const i=fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function YA(o,e){o.uniform1iv(this.addr,e)}function ZA(o,e){o.uniform2iv(this.addr,e)}function KA(o,e){o.uniform3iv(this.addr,e)}function QA(o,e){o.uniform4iv(this.addr,e)}function JA(o,e){o.uniform1uiv(this.addr,e)}function jA(o,e){o.uniform2uiv(this.addr,e)}function $A(o,e){o.uniform3uiv(this.addr,e)}function tR(o,e){o.uniform4uiv(this.addr,e)}function eR(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let h;this.type===o.SAMPLER_2D_SHADOW?h=Pc(QS):h=KS;for(let d=0;d!==u;++d)i.setTexture2D(e[d]||h,f[d])}function nR(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||$S,f[h])}function iR(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=Pc(JS):h=tx;for(let d=0;d!==u;++d)i.setTextureCube(e[d]||h,f[d])}function aR(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||jS,f[h])}function sR(o){switch(o){case 5126:return HA;case 35664:return GA;case 35665:return VA;case 35666:return XA;case 35674:return kA;case 35675:return qA;case 35676:return WA;case 5124:case 35670:return YA;case 35667:case 35671:return ZA;case 35668:case 35672:return KA;case 35669:case 35673:return QA;case 5125:return JA;case 36294:return jA;case 36295:return $A;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return nR;case 35680:case 36300:case 36308:case 36293:return iR;case 36289:case 36303:case 36311:case 36292:return aR}}class rR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=BA(i.type)}}class oR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=sR(i.type)}}class lR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const Bd=/(\w+)(\])?(\[|\.)?/g;function Kv(o,e){o.seq.push(e),o.map[e.id]=e}function uR(o,e,i){const r=o.name,u=r.length;for(Bd.lastIndex=0;;){const f=Bd.exec(r),h=Bd.lastIndex;let d=f[1];const _=f[2]==="]",m=f[3];if(_&&(d=d|0),m===void 0||m==="["&&h+2===u){Kv(i,m===void 0?new rR(d,o,e):new oR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new lR(d),Kv(i,g)),i=g}}}class bc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<r;++h){const d=e.getActiveUniform(i,h),_=e.getUniformLocation(i,d.name);uR(d,_,this)}const u=[],f=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(h):f.push(h);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],_=r[d.id];_.needsUpdate!==!1&&d.setValue(e,_.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function Qv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const cR=37297;let fR=0;function hR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Jv=new le;function dR(o){Re._getMatrix(Jv,Re.workingColorSpace,o);const e=`mat3( ${Jv.elements.map(i=>i.toFixed(4))} )`;switch(Re.getTransfer(o)){case wc:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function jv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+hR(o.getShaderSource(e),d)}else return f}function pR(o,e){const i=dR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mR={[dS]:"Linear",[pS]:"Reinhard",[mS]:"Cineon",[Lp]:"ACESFilmic",[_S]:"AgX",[vS]:"Neutral",[gS]:"Custom"};function gR(o,e){const i=mR[e];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _c=new lt;function _R(){Re.getLuminanceCoefficients(_c);const o=_c.x.toFixed(4),e=_c.y.toFixed(4),i=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function SR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function xR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function ml(o){return o!==""}function $v(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const MR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(o){return o.replace(MR,yR)}function yR(o,e){const i=me[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dp(i)}const ER=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eS(o){return o.replace(ER,TR)}function TR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function nS(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const bR={[xc]:"SHADOWMAP_TYPE_PCF",[dl]:"SHADOWMAP_TYPE_VSM"};function AR(o){return bR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const RR={[xl]:"ENVMAP_MODE_REFRACTION"};function CR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":RR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wR={[hS]:"ENVMAP_BLENDING_MULTIPLY",[pE]:"ENVMAP_BLENDING_MIX",[mE]:"ENVMAP_BLENDING_ADD"};function DR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":wR[o.combine]||"ENVMAP_BLENDING_NONE"}function NR(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const _=AR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",M=CR(i),g=DR(i),x=vR(i),E=SR(f),b=u.createProgram();let D,v,S=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ml).join(`
`),D.length>0&&(D+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ml).join(`
`),v.length>0&&(v+=`
`)):(D=[nS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+M:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+_:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),v=[nS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+M:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+_:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Oa?"#define TONE_MAPPING":"",i.toneMapping!==Oa?me.tonemapping_pars_fragment:"",i.toneMapping!==Oa?gR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,pR("linearToOutputTexel",i.outputColorSpace),_R(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ml).join(`
`)),h=Dp(h),h=$v(h,i),h=tS(h,i),d=Dp(d),d=$v(d,i),d=tS(d,i),h=eS(h),d=eS(d),i.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,D=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,v=["#define varying in",i.glslVersion===dv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===dv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const C=S+D+h,O=S+v+d,w=Qv(u,u.VERTEX_SHADER,C),I=Qv(u,u.FRAGMENT_SHADER,O);u.attachShader(b,w),u.attachShader(b,I),i.index0AttributeName!==void 0?u.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function P(X){if(o.debug.checkShaderErrors){const q=u.getProgramInfoLog(b)||"",j=u.getShaderInfoLog(w)||"",ht=u.getShaderInfoLog(I)||"",k=q.trim(),it=j.trim(),B=ht.trim();let V=!0,ut=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,w,I);else{const at=jv(u,w,"vertex"),Y=jv(u,I,"fragment");Ne("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+k+`
`+at+`
`+Y)}else k!==""?oe("WebGLProgram: Program Info Log:",k):(it===""||B==="")&&(ut=!1);ut&&(X.diagnostics={runnable:V,programLog:k,vertexShader:{log:it,prefix:D},fragmentShader:{log:B,prefix:v}})}u.deleteShader(w),u.deleteShader(I),y=new bc(u,b),N=xR(u,b)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let $=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=u.getProgramParameter(b,cR)),$},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=fR++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=I,this}let UR=0;class LR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new OR(e),i.set(e,r)),r}}class OR{constructor(e){this.id=UR++,this.code=e,this.usedTimes=0}}function PR(o){return o===Js||o===Ac||o===Rc}function IR(o,e,i,r,u,f){const h=new Vp,d=new LR,_=new Set,m=[],M=new Map,g=r.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return _.add(y),y===0?"uv":`uv${y}`}function b(y,N,$,X,q,j){const ht=X.fog,k=q.geometry,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?X.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||it,B),ut=x[y.type];let at=r.precision;y.precision!==null&&(at=r.getMaxPrecision(y.precision),at!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));const Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,gt=Y!==void 0?Y.length:0;let Rt=0;k.morphAttributes.position!==void 0&&(Rt=1),k.morphAttributes.normal!==void 0&&(Rt=2),k.morphAttributes.color!==void 0&&(Rt=3);let Kt,U,K,St;if(ut){const Ht=sa[ut];Kt=Ht.vertexShader,U=Ht.fragmentShader}else{Kt=y.vertexShader,U=y.fragmentShader;const Ht=d.getVertexShaderStage(y),Ue=d.getFragmentShaderStage(y);d.update(y,Ht,Ue),K=Ht.id,St=Ue.id}const yt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Bt=q.isInstancedMesh===!0,te=q.isBatchedMesh===!0,Et=!!y.map,Gt=!!y.matcap,ve=!!V,pe=ve&&V.isPMREMTexture===!0,Je=!!y.aoMap,Pe=!!y.lightMap,De=!!y.bumpMap&&y.wireframe===!1,ee=!!y.normalMap,fn=!!y.displacementMap,je=!!y.emissiveMap,hn=!!y.metalnessMap,Dn=!!y.roughnessMap,Nn=y.anisotropy>0,W=y.clearcoat>0,Gn=y.diffuseRoughness>0,ze=y.dispersion>0,Xe=y.retroreflectivity>0,It=y.iridescence>0,ke=y.sheen>0,jt=y.transmission>0,ae=Nn&&!!y.anisotropyMap,L=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,et=W&&!!y.clearcoatRoughnessMap,bt=Gn&&!!y.diffuseRoughnessMap,xt=It&&!!y.iridescenceMap,Dt=It&&!!y.iridescenceThicknessMap,Ot=ke&&!!y.sheenColorMap,ft=ke&&!!y.sheenRoughnessMap,mt=!!y.specularMap,Nt=!!y.specularColorMap,F=!!y.specularIntensityMap,pt=jt&&!!y.transmissionMap,dt=jt&&!!y.thicknessMap,Ut=!!y.gradientMap,At=!!y.alphaMap,Lt=y.alphaTest>0,Qt=!!y.alphaHash,$t=!!y.extensions;let Tt=Oa;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const kt=pe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ue={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:Kt,fragmentShader:U,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:te,batchingColor:te&&q._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&q.instanceColor!==null,instancingMorph:Bt&&q.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:Gt,envMap:ve,envMapMode:ve&&V.mapping,envMapPMREM:pe,envMapMaxLod:pe?kt.length-1:null,envMapSize:pe?kt[0].width:null,aoMap:Je,lightMap:Pe,bumpMap:De,normalMap:ee,displacementMap:fn,emissiveMap:je,normalMapObjectSpace:ee&&y.normalMapType===vE,normalMapTangentSpace:ee&&y.normalMapType===Ap,packedNormalMap:ee&&y.normalMapType===Ap&&PR(y.normalMap.format),metalnessMap:hn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:ae,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:Gn,diffuseRoughnessMap:bt,dispersion:ze,retroreflection:Xe,iridescence:It,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:ke,sheenColorMap:Ot,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:Nt,specularIntensityMap:F,transmission:jt,transmissionMap:pt,thicknessMap:dt,gradientMap:Ut,opaque:y.transparent===!1&&y.blending===gl&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:Lt,alphaHash:Qt,combine:y.combine,mapUv:Et&&E(y.map.channel),aoMapUv:Je&&E(y.aoMap.channel),lightMapUv:Pe&&E(y.lightMap.channel),bumpMapUv:De&&E(y.bumpMap.channel),normalMapUv:ee&&E(y.normalMap.channel),displacementMapUv:fn&&E(y.displacementMap.channel),emissiveMapUv:je&&E(y.emissiveMap.channel),metalnessMapUv:hn&&E(y.metalnessMap.channel),roughnessMapUv:Dn&&E(y.roughnessMap.channel),anisotropyMapUv:ae&&E(y.anisotropyMap.channel),clearcoatMapUv:L&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&E(y.sheenRoughnessMap.channel),specularMapUv:mt&&E(y.specularMap.channel),specularColorMapUv:Nt&&E(y.specularColorMap.channel),specularIntensityMapUv:F&&E(y.specularIntensityMap.channel),transmissionMapUv:pt&&E(y.transmissionMap.channel),thicknessMapUv:dt&&E(y.thicknessMap.channel),alphaMapUv:At&&E(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||Nn),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!k.attributes.uv&&(Et||At),fog:!!ht,useFog:y.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Mt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:j.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&$.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&Re.getTransfer(y.map.colorSpace)===Ve,decodeVideoTextureEmissive:je&&y.emissiveMap.isVideoTexture===!0&&Re.getTransfer(y.emissiveMap.colorSpace)===Ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ua,flipSided:y.side===si,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=_.has(1),ue.vertexUv2s=_.has(2),ue.vertexUv3s=_.has(3),_.clear(),ue}function D(y){const N=[];if(y.shaderID?N.push(y.shaderID):(N.push(y.customVertexShaderID),N.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)N.push($),N.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(v(N,y),S(N,y),N.push(o.outputColorSpace)),N.push(y.customProgramCacheKey),N.join()}function v(y,N){y.push(N.precision),y.push(N.outputColorSpace),y.push(N.envMapMode),y.push(N.envMapPMREM),y.push(N.envMapMaxLod),y.push(N.envMapSize),y.push(N.mapUv),y.push(N.alphaMapUv),y.push(N.lightMapUv),y.push(N.aoMapUv),y.push(N.bumpMapUv),y.push(N.normalMapUv),y.push(N.displacementMapUv),y.push(N.emissiveMapUv),y.push(N.metalnessMapUv),y.push(N.roughnessMapUv),y.push(N.anisotropyMapUv),y.push(N.clearcoatMapUv),y.push(N.clearcoatNormalMapUv),y.push(N.clearcoatRoughnessMapUv),y.push(N.diffuseRoughnessMapUv),y.push(N.iridescenceMapUv),y.push(N.iridescenceThicknessMapUv),y.push(N.sheenColorMapUv),y.push(N.sheenRoughnessMapUv),y.push(N.specularMapUv),y.push(N.specularColorMapUv),y.push(N.specularIntensityMapUv),y.push(N.transmissionMapUv),y.push(N.thicknessMapUv),y.push(N.combine),y.push(N.fogExp2),y.push(N.sizeAttenuation),y.push(N.morphTargetsCount),y.push(N.numSunLights),y.push(N.numDirLights),y.push(N.numPointLights),y.push(N.numSpotLights),y.push(N.numSpotLightMaps),y.push(N.numHemiLights),y.push(N.numRectAreaLights),y.push(N.numSunLightShadows),y.push(N.numDirLightShadows),y.push(N.numPointLightShadows),y.push(N.numSpotLightShadows),y.push(N.numSpotLightShadowsWithMaps),y.push(N.numLightProbes),y.push(N.numLightProbeGrids),y.push(N.shadowMapType),y.push(N.toneMapping),y.push(N.numClippingPlanes),y.push(N.numClipIntersection),y.push(N.depthPacking)}function S(y,N){h.disableAll(),N.instancing&&h.enable(0),N.instancingColor&&h.enable(1),N.instancingMorph&&h.enable(2),N.matcap&&h.enable(3),N.envMap&&h.enable(4),N.normalMapObjectSpace&&h.enable(5),N.normalMapTangentSpace&&h.enable(6),N.clearcoat&&h.enable(7),N.iridescence&&h.enable(8),N.alphaTest&&h.enable(9),N.vertexColors&&h.enable(10),N.vertexAlphas&&h.enable(11),N.vertexUv1s&&h.enable(12),N.vertexUv2s&&h.enable(13),N.vertexUv3s&&h.enable(14),N.vertexTangents&&h.enable(15),N.anisotropy&&h.enable(16),N.alphaHash&&h.enable(17),N.batching&&h.enable(18),N.dispersion&&h.enable(19),N.retroreflection&&h.enable(24),N.diffuseRoughness&&h.enable(25),N.batchingColor&&h.enable(20),N.gradientMap&&h.enable(21),N.packedNormalMap&&h.enable(22),N.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reversedDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),N.numLightProbeGrids>0&&h.enable(22),N.hasPositionAttribute&&h.enable(23),y.push(h.mask)}function C(y){const N=x[y.type];let $;if(N){const X=sa[N];$=aT.clone(X.uniforms)}else $=y.uniforms;return $}function O(y,N){let $=M.get(N);return $!==void 0?++$.usedTimes:($=new NR(o,N,y,u),m.push($),M.set(N,$)),$}function w(y){if(--y.usedTimes===0){const N=m.indexOf(y);m[N]=m[m.length-1],m.pop(),M.delete(y.cacheKey),y.destroy()}}function I(y){d.remove(y)}function P(){d.dispose()}return{getParameters:b,getProgramCacheKey:D,getUniforms:C,acquireProgram:O,releaseProgram:w,releaseShaderCache:I,programs:m,dispose:P}}function zR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,_){o.get(h)[d]=_}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function FR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function iS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function aS(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(x){let E=0;return x.isInstancedMesh&&(E+=2),x.isSkinnedMesh&&(E+=1),E}function d(x,E,b,D,v,S){let C=o[e];return C===void 0?(C={id:x.id,object:x,geometry:E,material:b,materialVariant:h(x),groupOrder:D,renderOrder:x.renderOrder,z:v,group:S},o[e]=C):(C.id=x.id,C.object=x,C.geometry=E,C.material=b,C.materialVariant=h(x),C.groupOrder=D,C.renderOrder=x.renderOrder,C.z=v,C.group=S),e++,C}function _(x,E,b,D,v,S,C){C.reversedDepth===!0&&(v=-v);const O=d(x,E,b,D,v,S);b.transmission>0?r.push(O):b.transparent===!0?u.push(O):i.push(O)}function m(x,E,b,D,v,S){const C=d(x,E,b,D,v,S);b.transmission>0?r.unshift(C):b.transparent===!0?u.unshift(C):i.unshift(C)}function M(x,E){i.length>1&&i.sort(x||FR),r.length>1&&r.sort(E||iS),u.length>1&&u.sort(E||iS)}function g(){for(let x=e,E=o.length;x<E;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:_,unshift:m,finish:g,sort:M}}function BR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new aS,o.set(r,[h])):u>=f.length?(h=new aS,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function HR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new lt,color:new Me};break;case"SpotLight":i={position:new lt,direction:new lt,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function GR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let VR=0;function XR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function kR(o){const e=new HR,i=GR(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new lt);const u=new lt,f=new tn,h=new tn;function d(m){let M=0,g=0,x=0;for(let j=0;j<9;j++)r.probe[j].set(0,0,0);let E=0,b=0,D=0,v=0,S=0,C=0,O=0,w=0,I=0,P=0,y=0,N=0,$=0,X=0;m.sort(XR);for(let j=0,ht=m.length;j<ht;j++){const k=m[j],it=k.color,B=k.intensity,V=k.distance;let ut=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Js?ut=k.shadow.map.texture:ut=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)M+=it.r*B,g+=it.g*B,x+=it.b*B;else if(k.isLightProbe){for(let at=0;at<9;at++)r.probe[at].addScaledVector(k.sh.coefficients[at],B);X++}else if(k.isSunLight){const at=e.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,gt=i.get(k);gt.shadowIntensity=Y.intensity,gt.shadowBias=Y.bias,gt.shadowNormalBias=Y.normalBias,gt.shadowRadius=Y.radius,gt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),r.sunShadow[b]=gt,r.sunShadowMap[b]=ut;const Rt=Y.getViewportCount();for(let Kt=0;Kt<Rt;Kt++)r.sunShadowMatrix[D+Kt]=Y.getMatrix(Kt),r.sunShadowCascade[D+Kt]=Y._cascadeData[Kt];D+=Rt,b++}r.sun[E]=at,E++}else if(k.isDirectionalLight){const at=e.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,gt=i.get(k);gt.shadowIntensity=Y.intensity,gt.shadowBias=Y.bias,gt.shadowNormalBias=Y.normalBias,gt.shadowRadius=Y.radius,gt.shadowMapSize=Y.mapSize,r.directionalShadow[v]=gt,r.directionalShadowMap[v]=ut,r.directionalShadowMatrix[v]=k.shadow.matrix,I++}r.directional[v]=at,v++}else if(k.isSpotLight){const at=e.get(k);at.position.setFromMatrixPosition(k.matrixWorld),at.color.copy(it).multiplyScalar(B),at.distance=V,at.coneCos=Math.cos(k.angle),at.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),at.decay=k.decay,r.spot[C]=at;const Y=k.shadow;if(k.map&&(r.spotLightMap[N]=k.map,N++,Y.updateMatrices(k),k.castShadow&&$++),r.spotLightMatrix[C]=Y.matrix,k.castShadow){const gt=i.get(k);gt.shadowIntensity=Y.intensity,gt.shadowBias=Y.bias,gt.shadowNormalBias=Y.normalBias,gt.shadowRadius=Y.radius,gt.shadowMapSize=Y.mapSize,r.spotShadow[C]=gt,r.spotShadowMap[C]=ut,y++}C++}else if(k.isRectAreaLight){const at=e.get(k);at.color.copy(it).multiplyScalar(B),at.halfWidth.set(k.width*.5,0,0),at.halfHeight.set(0,k.height*.5,0),r.rectArea[O]=at,O++}else if(k.isPointLight){const at=e.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),at.distance=k.distance,at.decay=k.decay,k.castShadow){const Y=k.shadow,gt=i.get(k);gt.shadowIntensity=Y.intensity,gt.shadowBias=Y.bias,gt.shadowNormalBias=Y.normalBias,gt.shadowRadius=Y.radius,gt.shadowMapSize=Y.mapSize,gt.shadowCameraNear=Y.camera.near,gt.shadowCameraFar=Y.camera.far,r.pointShadow[S]=gt,r.pointShadowMap[S]=ut,r.pointShadowMatrix[S]=k.shadow.matrix,P++}r.point[S]=at,S++}else if(k.isHemisphereLight){const at=e.get(k);at.skyColor.copy(k.color).multiplyScalar(B),at.groundColor.copy(k.groundColor).multiplyScalar(B),r.hemi[w]=at,w++}}O>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Vt.LTC_FLOAT_1,r.rectAreaLTC2=Vt.LTC_FLOAT_2):(r.rectAreaLTC1=Vt.LTC_HALF_1,r.rectAreaLTC2=Vt.LTC_HALF_2)),r.ambient[0]=M,r.ambient[1]=g,r.ambient[2]=x;const q=r.hash;(q.sunLength!==E||q.directionalLength!==v||q.pointLength!==S||q.spotLength!==C||q.rectAreaLength!==O||q.hemiLength!==w||q.numSunShadows!==b||q.numDirectionalShadows!==I||q.numPointShadows!==P||q.numSpotShadows!==y||q.numSpotMaps!==N||q.numLightProbes!==X)&&(r.sun.length=E,r.directional.length=v,r.spot.length=C,r.rectArea.length=O,r.point.length=S,r.hemi.length=w,r.sunShadow.length=b,r.sunShadowMap.length=b,r.sunShadowMatrix.length=D,r.sunShadowCascade.length=D,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.directionalShadowMatrix.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+N-$,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=$,r.numLightProbes=X,q.sunLength=E,q.directionalLength=v,q.pointLength=S,q.spotLength=C,q.rectAreaLength=O,q.hemiLength=w,q.numSunShadows=b,q.numDirectionalShadows=I,q.numPointShadows=P,q.numSpotShadows=y,q.numSpotMaps=N,q.numLightProbes=X,r.version=VR++)}function _(m,M){let g=0,x=0,E=0,b=0,D=0,v=0;const S=M.matrixWorldInverse;for(let C=0,O=m.length;C<O;C++){const w=m[C];if(w.isSunLight){const I=r.sun[g];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(S),g++}else if(w.isDirectionalLight){const I=r.directional[x];I.direction.setFromMatrixPosition(w.matrixWorld),u.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(u),I.direction.transformDirection(S),x++}else if(w.isSpotLight){const I=r.spot[b];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(S),I.direction.setFromMatrixPosition(w.matrixWorld),u.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(u),I.direction.transformDirection(S),b++}else if(w.isRectAreaLight){const I=r.rectArea[D];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(S),h.identity(),f.copy(w.matrixWorld),f.premultiply(S),h.extractRotation(f),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(h),I.halfHeight.applyMatrix4(h),D++}else if(w.isPointLight){const I=r.point[E];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(S),E++}else if(w.isHemisphereLight){const I=r.hemi[v];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(S),v++}}}return{setup:d,setupView:_,state:r}}function sS(o){const e=new kR(o),i=[],r=[],u=[];function f(g){M.camera=g,i.length=0,r.length=0,u.length=0}function h(g){g.isLightProbeGrid?u.push(g):i.push(g)}function d(g){r.push(g)}function _(){e.setup(i),u.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function m(g){e.setupView(i,g)}const M={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:M,setupLights:_,setupLightsView:m,pushLight:h,pushShadow:d}}function qR(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new sS(o),e.set(u,[d])):f>=h.length?(d=new sS(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const WR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YR=`uniform sampler2D shadow_pass;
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
}`,ZR=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],KR=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],rS=new tn,hl=new lt,Hd=new lt;function QR(o,e,i){let r=new El;const u=new ye,f=new ye,h=new rn,d=new uT,_=new cT,m={},M=i.maxTextureSize,g={[Qs]:si,[si]:Qs,[Ua]:Ua},x=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:WR,fragmentShader:YR}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const b=new za;b.setAttribute("position",new Ia(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new ua(b,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let S=this.type;this.render=function(P,y,N){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||P.length===0)return;this.type===Ky&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);const $=o.getRenderTarget(),X=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),j=o.state;j.setBlending(io),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const ht=S!==this.type;ht&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(it=>it.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,it=P.length;k<it;k++){const B=P[k],V=B.shadow;if(V===void 0){oe("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;u.copy(V.mapSize);const ut=V.getFrameExtents();u.multiply(ut),f.copy(V.mapSize),(u.x>M||u.y>M)&&(u.x>M&&(f.x=Math.floor(M/ut.x),u.x=f.x*ut.x,V.mapSize.x=f.x),u.y>M&&(f.y=Math.floor(M/ut.y),u.y=f.y*ut.y,V.mapSize.y=f.y));const at=o.state.buffers.depth.getReversed();if(V.camera._reversedDepth=at,V.map===null||ht===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===dl){if(B.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new la(u.x,u.y,{format:Js,type:fa,minFilter:ai,magFilter:ai,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new lo(u.x,u.y,ra),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=ys,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Bn,V.map.depthTexture.magFilter=Bn}else B.isPointLight?(V.map=new Wp(u.x),V.map.depthTexture=new FS(u.x,ca)):(V.map=new la(u.x,u.y),V.map.depthTexture=new lo(u.x,u.y,ca)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=ys,this.type===xc?(V.map.depthTexture.compareFunction=at?CS:RS,V.map.depthTexture.minFilter=ai,V.map.depthTexture.magFilter=ai):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Bn,V.map.depthTexture.magFilter=Bn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==u.x||V.map.height!==u.y)&&V.map.setSize(u.x,u.y);const Y=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();B.isPointLight!==!0&&V.updateMatrices(B,N);const gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:N.layers;for(let Rt=0;Rt<Y;Rt++){const Kt=V.getCamera(Rt);if(B.isPointLight){const U=V.camera,K=V.matrix,St=B.distance||U.far;St!==U.far&&(U.far=St,U.updateProjectionMatrix()),hl.setFromMatrixPosition(B.matrixWorld),U.position.copy(hl),Hd.copy(U.position),Hd.add(ZR[Rt]),U.up.copy(KR[Rt]),U.lookAt(Hd),U.updateMatrixWorld(),K.makeTranslation(-hl.x,-hl.y,-hl.z),rS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rS,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)o.setRenderTarget(V.map,Rt),o.clear();else{Rt===0&&(o.setRenderTarget(V.map),o.clear());const U=V.getViewport(Rt);h.set(f.x*U.x,f.y*U.y,f.x*U.z,f.y*U.w),j.viewport(h)}r=V.getFrustum(Rt),w(y,N,Kt,B,gt,this.type)}V.isPointLightShadow!==!0&&this.type===dl&&C(V,N),V.needsUpdate=!1}S=this.type,v.needsUpdate=!1,o.setRenderTarget($,X,q)};function C(P,y){const N=e.update(D);x.defines.VSM_SAMPLES!==P.blurSamples&&(x.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null?P.mapPass=new la(u.x,u.y,{format:Js,type:fa}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),x.uniforms.shadow_pass.value=P.map.depthTexture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(y,null,N,x,D,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(y,null,N,E,D,null)}function O(P,y,N,$){let X=null;const q=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(q!==void 0)X=q;else if(X=N.isPointLight===!0?_:d,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const j=X.uuid,ht=y.uuid;let k=m[j];k===void 0&&(k={},m[j]=k);let it=k[ht];it===void 0&&(it=X.clone(),k[ht]=it,y.addEventListener("dispose",I)),X=it}if(X.visible=y.visible,X.wireframe=y.wireframe,$===dl?X.side=y.shadowSide!==null?y.shadowSide:y.side:X.side=y.shadowSide!==null?y.shadowSide:g[y.side],X.alphaMap=y.alphaMap,X.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,X.map=y.map,X.clipShadows=y.clipShadows,X.clippingPlanes=y.clippingPlanes,X.clipIntersection=y.clipIntersection,X.displacementMap=y.displacementMap,X.displacementScale=y.displacementScale,X.displacementBias=y.displacementBias,X.wireframeLinewidth=y.wireframeLinewidth,X.linewidth=y.linewidth,N.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const j=o.properties.get(X);j.light=N}return X}function w(P,y,N,$,X,q){if(P.visible===!1)return;if(P.layers.test(X)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&q===dl)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const k=e.update(P),it=P.material;if(Array.isArray(it)){const B=k.groups;for(let V=0,ut=B.length;V<ut;V++){const at=B[V],Y=it[at.materialIndex];if(Y&&Y.visible){const gt=O(P,Y,$,q);P.onBeforeShadow(o,P,y,N,k,gt,at),o.renderBufferDirect(N,null,k,gt,P,at),P.onAfterShadow(o,P,y,N,k,gt,at)}}}else if(it.visible){const B=O(P,it,$,q);P.onBeforeShadow(o,P,y,N,k,B,null),o.renderBufferDirect(N,null,k,B,P,null),P.onAfterShadow(o,P,y,N,k,B,null)}}const ht=P.children;for(let k=0,it=ht.length;k<it;k++)w(ht[k],y,N,$,X,q)}function I(P){P.target.removeEventListener("dispose",I);for(const N in m){const $=m[N],X=P.target.uuid;X in $&&($[X].dispose(),delete $[X])}}}function JR(o,e){function i(){let F=!1;const pt=new rn;let dt=null;const Ut=new rn(0,0,0,0);return{setMask:function(At){dt!==At&&!F&&(o.colorMask(At,At,At,At),dt=At)},setLocked:function(At){F=At},setClear:function(At,Lt,Qt,$t,Tt){Tt===!0&&(At*=$t,Lt*=$t,Qt*=$t),pt.set(At,Lt,Qt,$t),Ut.equals(pt)===!1&&(o.clearColor(At,Lt,Qt,$t),Ut.copy(pt))},reset:function(){F=!1,dt=null,Ut.set(-1,0,0,0)}}}function r(){let F=!1,pt=!1,dt=null,Ut=null,At=null;return{setReversed:function(Lt){if(pt!==Lt){const Qt=e.get("EXT_clip_control");Lt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Lt;const $t=At;At=null,this.setClear($t)}},getReversed:function(){return pt},setTest:function(Lt){Lt?Mt(o.DEPTH_TEST):Bt(o.DEPTH_TEST)},setMask:function(Lt){dt!==Lt&&!F&&(o.depthMask(Lt),dt=Lt)},setFunc:function(Lt){if(pt&&(Lt=wE[Lt]),Ut!==Lt){switch(Lt){case Gd:o.depthFunc(o.NEVER);break;case Vd:o.depthFunc(o.ALWAYS);break;case Xd:o.depthFunc(o.LESS);break;case Sl:o.depthFunc(o.LEQUAL);break;case kd:o.depthFunc(o.EQUAL);break;case qd:o.depthFunc(o.GEQUAL);break;case Wd:o.depthFunc(o.GREATER);break;case Yd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ut=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){At!==Lt&&(At=Lt,pt&&(Lt=1-Lt),o.clearDepth(Lt))},reset:function(){F=!1,dt=null,Ut=null,At=null,pt=!1}}}function u(){let F=!1,pt=null,dt=null,Ut=null,At=null,Lt=null,Qt=null,$t=null,Tt=null;return{setTest:function(kt){F||(kt?Mt(o.STENCIL_TEST):Bt(o.STENCIL_TEST))},setMask:function(kt){pt!==kt&&!F&&(o.stencilMask(kt),pt=kt)},setFunc:function(kt,ue,Ht){(dt!==kt||Ut!==ue||At!==Ht)&&(o.stencilFunc(kt,ue,Ht),dt=kt,Ut=ue,At=Ht)},setOp:function(kt,ue,Ht){(Lt!==kt||Qt!==ue||$t!==Ht)&&(o.stencilOp(kt,ue,Ht),Lt=kt,Qt=ue,$t=Ht)},setLocked:function(kt){F=kt},setClear:function(kt){Tt!==kt&&(o.clearStencil(kt),Tt=kt)},reset:function(){F=!1,pt=null,dt=null,Ut=null,At=null,Lt=null,Qt=null,$t=null,Tt=null}}}const f=new i,h=new r,d=new u;let _={};const m=new WeakMap;let M={},g={},x={},E=new WeakMap,b=[],D=null,v=!1,S=null,C=null,O=null,w=null,I=null,P=null,y=null,N=new Me(0,0,0),$=0,X=!1,q=null,j=null,ht=null,k=null,it=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ut=0;const at=o.getParameter(o.VERSION);at.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(at)[1]),V=ut>=1):at.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),V=ut>=2);let Y=null,gt={};const Rt=o.getParameter(o.SCISSOR_BOX),Kt=o.getParameter(o.VIEWPORT),U=new rn().fromArray(Rt),K=new rn().fromArray(Kt);function St(F,pt,dt,Ut){const At=new Uint8Array(4),Lt=o.createTexture();o.bindTexture(F,Lt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<dt;Qt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Ut,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Lt}const yt={};yt[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Mt(o.DEPTH_TEST),h.setFunc(Sl),De(!1),ee(uv),Mt(o.CULL_FACE),Je(io);function Mt(F){M[F]!==!0&&(o.enable(F),M[F]=!0)}function Bt(F){M[F]!==!1&&(o.disable(F),M[F]=!1)}function te(F,pt){return x[F]!==pt?(o.bindFramebuffer(F,pt),x[F]=pt,F===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=pt),F===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function Et(F,pt){let dt=b,Ut=!1;if(F){dt=E.get(pt),dt===void 0&&(dt=[],E.set(pt,dt));const At=F.textures;if(dt.length!==At.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Lt=0,Qt=At.length;Lt<Qt;Lt++)dt[Lt]=o.COLOR_ATTACHMENT0+Lt;dt.length=At.length,Ut=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Ut=!0);Ut&&o.drawBuffers(dt)}function Gt(F){return D!==F?(o.useProgram(F),D=F,!0):!1}const ve={[no]:o.FUNC_ADD,[Jy]:o.FUNC_SUBTRACT,[jy]:o.FUNC_REVERSE_SUBTRACT};ve[$y]=o.MIN,ve[tE]=o.MAX;const pe={[eE]:o.ZERO,[nE]:o.ONE,[iE]:o.SRC_COLOR,[cS]:o.SRC_ALPHA,[uE]:o.SRC_ALPHA_SATURATE,[oE]:o.DST_COLOR,[sE]:o.DST_ALPHA,[aE]:o.ONE_MINUS_SRC_COLOR,[fS]:o.ONE_MINUS_SRC_ALPHA,[lE]:o.ONE_MINUS_DST_COLOR,[rE]:o.ONE_MINUS_DST_ALPHA,[cE]:o.CONSTANT_COLOR,[fE]:o.ONE_MINUS_CONSTANT_COLOR,[hE]:o.CONSTANT_ALPHA,[dE]:o.ONE_MINUS_CONSTANT_ALPHA};function Je(F,pt,dt,Ut,At,Lt,Qt,$t,Tt,kt){if(F===io){v===!0&&(Bt(o.BLEND),v=!1);return}if(v===!1&&(Mt(o.BLEND),v=!0),F!==Qy){if(F!==S||kt!==X){if((C!==no||I!==no)&&(o.blendEquation(o.FUNC_ADD),C=no,I=no),kt)switch(F){case gl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cv:o.blendFunc(o.ONE,o.ONE);break;case fv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case hv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ne("WebGLState: Invalid blending: ",F);break}else switch(F){case gl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case fv:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hv:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",F);break}O=null,w=null,P=null,y=null,N.set(0,0,0),$=0,S=F,X=kt}return}At=At||pt,Lt=Lt||dt,Qt=Qt||Ut,(pt!==C||At!==I)&&(o.blendEquationSeparate(ve[pt],ve[At]),C=pt,I=At),(dt!==O||Ut!==w||Lt!==P||Qt!==y)&&(o.blendFuncSeparate(pe[dt],pe[Ut],pe[Lt],pe[Qt]),O=dt,w=Ut,P=Lt,y=Qt),($t.equals(N)===!1||Tt!==$)&&(o.blendColor($t.r,$t.g,$t.b,Tt),N.copy($t),$=Tt),S=F,X=!1}function Pe(F,pt){F.side===Ua?Bt(o.CULL_FACE):Mt(o.CULL_FACE);let dt=F.side===si;pt&&(dt=!dt),De(dt),F.blending===gl&&F.transparent===!1?Je(io):Je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Ut=F.stencilWrite;d.setTest(Ut),Ut&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(o.SAMPLE_ALPHA_TO_COVERAGE):Bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){q!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),q=F)}function ee(F){F!==Yy?(Mt(o.CULL_FACE),F!==j&&(F===uv?o.cullFace(o.BACK):F===Zy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Bt(o.CULL_FACE),j=F}function fn(F){F!==ht&&(V&&o.lineWidth(F),ht=F)}function je(F,pt,dt){F?(Mt(o.POLYGON_OFFSET_FILL),(k!==pt||it!==dt)&&(k=pt,it=dt,h.getReversed()&&(pt=-pt,dt=-dt),o.polygonOffset(pt,dt))):Bt(o.POLYGON_OFFSET_FILL)}function hn(F){F?Mt(o.SCISSOR_TEST):Bt(o.SCISSOR_TEST)}function Dn(F){F===void 0&&(F=o.TEXTURE0+B-1),Y!==F&&(o.activeTexture(F),Y=F)}function Nn(F,pt,dt){dt===void 0&&(Y===null?dt=o.TEXTURE0+B-1:dt=Y);let Ut=gt[dt];Ut===void 0&&(Ut={type:void 0,texture:void 0},gt[dt]=Ut),(Ut.type!==F||Ut.texture!==pt)&&(Y!==dt&&(o.activeTexture(dt),Y=dt),o.bindTexture(F,pt||yt[F]),Ut.type=F,Ut.texture=pt)}function W(){const F=gt[Y];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Gn(){try{o.compressedTexImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function ze(){try{o.compressedTexImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function Xe(){try{o.texSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function It(){try{o.texSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function ke(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function ae(){try{o.texStorage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function L(){try{o.texStorage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function T(){try{o.texImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function et(){try{o.texImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function bt(F){return g[F]!==void 0?g[F]:o.getParameter(F)}function xt(F,pt){g[F]!==pt&&(o.pixelStorei(F,pt),g[F]=pt)}function Dt(F){U.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function Ot(F){K.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function ft(F,pt){let dt=m.get(pt);dt===void 0&&(dt=new WeakMap,m.set(pt,dt));let Ut=dt.get(F);Ut===void 0&&(Ut=o.getUniformBlockIndex(pt,F.name),o.uniformBlockBinding(pt,Ut,Ut),dt.set(F,Ut))}function mt(F,pt,dt){const At=m.get(pt).get(F);_[At]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,dt),_[At]=dt)}function Nt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),M={},g={},Y=null,gt={},x={},_={},E=new WeakMap,b=[],D=null,v=!1,S=null,C=null,O=null,w=null,I=null,P=null,y=null,N=new Me(0,0,0),$=0,X=!1,q=null,j=null,ht=null,k=null,it=null,U.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Mt,disable:Bt,bindFramebuffer:te,drawBuffers:Et,useProgram:Gt,setBlending:Je,setMaterial:Pe,setFlipSided:De,setCullFace:ee,setLineWidth:fn,setPolygonOffset:je,setScissorTest:hn,activeTexture:Dn,bindTexture:Nn,unbindTexture:W,compressedTexImage2D:Gn,compressedTexImage3D:ze,texImage2D:T,texImage3D:et,pixelStorei:xt,getParameter:bt,updateUBOMapping:ft,uniformBlockBinding:mt,texStorage2D:ae,texStorage3D:L,texSubImage2D:Xe,texSubImage3D:It,compressedTexSubImage2D:ke,compressedTexSubImage3D:jt,scissor:Dt,viewport:Ot,reset:Nt}}function jR(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ye,M=new WeakMap,g=new Set;let x;const E=new WeakMap,b=new Set,D=new FinalizationRegistry(L=>b.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,T){return v?new OffscreenCanvas(L,T):Dc("canvas")}function C(L,T,et){let bt=1;const xt=ae(L);if((xt.width>et||xt.height>et)&&(bt=et/Math.max(xt.width,xt.height)),bt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Dt=Math.floor(bt*xt.width),Ot=Math.floor(bt*xt.height);x===void 0&&(x=S(Dt,Ot));const ft=T?S(Dt,Ot):x;return ft.width=Dt,ft.height=Ot,ft.getContext("2d").drawImage(L,0,0,Dt,Ot),oe("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Dt+"x"+Ot+")."),ft}else return"data"in L&&oe("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function O(L){return L.generateMipmaps}function w(L){o.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(L,T,et,bt,xt,Dt=!1){if(L!==null){if(o[L]!==void 0)return o[L];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;bt&&(Ot=e.get("EXT_texture_norm16"),Ot||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===o.RED&&(et===o.FLOAT&&(ft=o.R32F),et===o.HALF_FLOAT&&(ft=o.R16F),et===o.UNSIGNED_BYTE&&(ft=o.R8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.R16_EXT),et===o.SHORT&&Ot&&(ft=Ot.R16_SNORM_EXT)),T===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.R8UI),et===o.UNSIGNED_SHORT&&(ft=o.R16UI),et===o.UNSIGNED_INT&&(ft=o.R32UI),et===o.BYTE&&(ft=o.R8I),et===o.SHORT&&(ft=o.R16I),et===o.INT&&(ft=o.R32I)),T===o.RG&&(et===o.FLOAT&&(ft=o.RG32F),et===o.HALF_FLOAT&&(ft=o.RG16F),et===o.UNSIGNED_BYTE&&(ft=o.RG8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RG16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RG8UI),et===o.UNSIGNED_SHORT&&(ft=o.RG16UI),et===o.UNSIGNED_INT&&(ft=o.RG32UI),et===o.BYTE&&(ft=o.RG8I),et===o.SHORT&&(ft=o.RG16I),et===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),et===o.UNSIGNED_INT&&(ft=o.RGB32UI),et===o.BYTE&&(ft=o.RGB8I),et===o.SHORT&&(ft=o.RGB16I),et===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),et===o.UNSIGNED_INT&&(ft=o.RGBA32UI),et===o.BYTE&&(ft=o.RGBA8I),et===o.SHORT&&(ft=o.RGBA16I),et===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&(et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGB16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),T===o.RGBA){const mt=Dt?wc:Re.getTransfer(xt);et===o.FLOAT&&(ft=o.RGBA32F),et===o.HALF_FLOAT&&(ft=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ft=mt===Ve?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGBA16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function y(L,T){let et;return L?T===null||T===ca||T===oo?et=o.DEPTH24_STENCIL8:T===ra?et=o.DEPTH32F_STENCIL8:T===Ml&&(et=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ca||T===oo?et=o.DEPTH_COMPONENT24:T===ra?et=o.DEPTH_COMPONENT32F:T===Ml&&(et=o.DEPTH_COMPONENT16),et}function N(L,T){return O(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bn&&L.minFilter!==ai?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function $(L){const T=new WeakRef(L);r.get(L).__ref=T,b.add(T),D.register(L,T,T)}function X(L){const T=r.get(L).__ref;T!==void 0&&(b.delete(T),D.unregister(T))}function q(L){ht(L.target)}function j(L){k(L.target)}function ht(L){L.removeEventListener("dispose",q),X(L),B(L),L.isVideoTexture&&M.delete(L),L.isHTMLTexture&&g.delete(L)}function k(L){L.removeEventListener("dispose",j),X(L),ut(L)}function it(){for(const L of b){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):ht(T))}b.clear(),g.clear()}function B(L){const T=r.get(L);if(T.__webglInit===void 0)return;const et=L.source,bt=E.get(et);if(bt){const xt=bt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&V(L),Object.keys(bt).length===0&&E.delete(et)}r.remove(L)}function V(L){const T=r.get(L);o.deleteTexture(T.__webglTexture);const et=L.source,bt=E.get(et);delete bt[T.__cacheKey],h.memory.textures--}function ut(L){const T=r.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const et=L.depthTexture;if(et&&et.renderTarget===L&&ht(et),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Dt=0;Dt<T.__webglFramebuffer[xt].length;Dt++)o.deleteFramebuffer(T.__webglFramebuffer[xt][Dt]);else o.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[xt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=L.textures;for(let xt=0,Dt=bt.length;xt<Dt;xt++){const Ot=r.get(bt[xt]);Ot.__webglTexture&&(o.deleteTexture(Ot.__webglTexture),h.memory.textures--),r.remove(bt[xt])}r.remove(L)}let at=0;function Y(){at=0}function gt(){return at}function Rt(L){at=L}function Kt(){const L=at;return L>=u.maxTextures&&oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+u.maxTextures),at+=1,L}function U(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function K(L,T){const et=r.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){const bt=L.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(et,L,T);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+T)}function St(L,T){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){Pe(et,L,T);return}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+T)}function yt(L,T){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){Pe(et,L,T);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+T)}function Mt(L,T){const et=r.get(L);if(L.version>0&&et.__version!==L.version){De(et,L,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+T)}const Bt={[Zd]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[Kd]:o.MIRRORED_REPEAT},te={[Bn]:o.NEAREST,[gE]:o.NEAREST_MIPMAP_NEAREST,[Qu]:o.NEAREST_MIPMAP_LINEAR,[ai]:o.LINEAR,[pd]:o.LINEAR_MIPMAP_NEAREST,[xs]:o.LINEAR_MIPMAP_LINEAR},Et={[xE]:o.NEVER,[wS]:o.ALWAYS,[ME]:o.LESS,[RS]:o.LEQUAL,[yE]:o.EQUAL,[CS]:o.GEQUAL,[EE]:o.GREATER,[TE]:o.NOTEQUAL};function Gt(L,T){if(T.type===ra&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ai||T.magFilter===pd||T.magFilter===Qu||T.magFilter===xs||T.minFilter===ai||T.minFilter===pd||T.minFilter===Qu||T.minFilter===xs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Bt[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Bt[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Bt[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,te[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Et[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==Qu&&T.minFilter!==xs||T.type===ra&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function ve(L,T){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",q),$(T));const bt=T.source;let xt=E.get(bt);xt===void 0&&(xt={},E.set(bt,xt));const Dt=U(T);if(Dt!==L.__cacheKey){xt[Dt]===void 0&&(xt[Dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),xt[Dt].usedTimes++;const Ot=xt[L.__cacheKey];Ot!==void 0&&(xt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&V(T)),L.__cacheKey=Dt,L.__webglTexture=xt[Dt].texture}return et}function pe(L,T,et){return Math.floor(Math.floor(L/et)/T)}function Je(L,T,et,bt){const Dt=L.updateRanges;if(Dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,et,bt,T.data);else{Dt.sort((F,pt)=>F.start-pt.start);let Ot=0;for(let F=1;F<Dt.length;F++){const pt=Dt[Ot],dt=Dt[F],Ut=pt.start+pt.count,At=pe(dt.start,T.width,4),Lt=pe(pt.start,T.width,4);dt.start<=Ut+1&&At===Lt&&pe(dt.start+dt.count-1,T.width,4)===At?pt.count=Math.max(pt.count,dt.start+dt.count-pt.start):(++Ot,Dt[Ot]=dt)}Dt.length=Ot+1;const ft=i.getParameter(o.UNPACK_ROW_LENGTH),mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let F=0,pt=Dt.length;F<pt;F++){const dt=Dt[F],Ut=Math.floor(dt.start/4),At=Math.ceil(dt.count/4),Lt=Ut%T.width,Qt=Math.floor(Ut/T.width),$t=At,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Lt,Qt,$t,Tt,et,bt,T.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ft),i.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function Pe(L,T,et){let bt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=o.TEXTURE_3D);const xt=ve(L,T),Dt=T.source;i.bindTexture(bt,L.__webglTexture,o.TEXTURE0+et);const Ot=r.get(Dt);if(Dt.version!==Ot.__version||xt===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Tt=Re.getPrimaries(Re.workingColorSpace),kt=T.colorSpace===Ss?null:Re.getPrimaries(T.colorSpace),ue=T.colorSpace===Ss||Tt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=C(T.image,!1,u.maxTextureSize);mt=jt(T,mt);const Nt=f.convert(T.format,T.colorSpace),F=f.convert(T.type);let pt=P(T.internalFormat,Nt,F,T.normalized,T.colorSpace,T.isVideoTexture);Gt(bt,T);let dt;const Ut=T.mipmaps,At=T.isVideoTexture!==!0,Lt=Ot.__version===void 0||xt===!0,Qt=Dt.dataReady,$t=N(T,mt);if(T.isDepthTexture)pt=y(T.format===Ms,T.type),Lt&&(At?i.texStorage2D(o.TEXTURE_2D,1,pt,mt.width,mt.height):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Nt,F,null));else if(T.isDataTexture)if(Ut.length>0){At&&Lt&&i.texStorage2D(o.TEXTURE_2D,$t,pt,Ut[0].width,Ut[0].height);for(let Tt=0,kt=Ut.length;Tt<kt;Tt++)dt=Ut[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,F,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Nt,F,dt.data);T.generateMipmaps=!1}else At?(Lt&&i.texStorage2D(o.TEXTURE_2D,$t,pt,mt.width,mt.height),Qt&&Je(T,mt,Nt,F)):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Nt,F,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,$t,pt,Ut[0].width,Ut[0].height,mt.depth);for(let Tt=0,kt=Ut.length;Tt<kt;Tt++)if(dt=Ut[Tt],T.format!==oa)if(Nt!==null)if(At){if(Qt)if(T.layerUpdates.size>0){const ue=Bv(dt.width,dt.height,T.format,T.type);for(const Ht of T.layerUpdates){const Ue=dt.data.subarray(Ht*ue/dt.data.BYTES_PER_ELEMENT,(Ht+1)*ue/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Ht,dt.width,dt.height,1,Nt,Ue)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,mt.depth,Nt,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,mt.depth,0,dt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,mt.depth,Nt,F,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,mt.depth,0,Nt,F,dt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Lt&&i.texStorage2D(o.TEXTURE_2D,$t,pt,Ut[0].width,Ut[0].height);for(let Tt=0,kt=Ut.length;Tt<kt;Tt++)dt=Ut[Tt],T.format!==oa?Nt!==null?At?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,dt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,F,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Nt,F,dt.data)}else if(T.isDataArrayTexture)if(At){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,$t,pt,mt.width,mt.height,mt.depth),Qt)if(T.layerUpdates.size>0){const Tt=Bv(mt.width,mt.height,T.format,T.type);for(const kt of T.layerUpdates){const ue=mt.data.subarray(kt*Tt/mt.data.BYTES_PER_ELEMENT,(kt+1)*Tt/mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,kt,mt.width,mt.height,1,Nt,F,ue)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,F,mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,mt.width,mt.height,mt.depth,0,Nt,F,mt.data);else if(T.isData3DTexture)At?(Lt&&i.texStorage3D(o.TEXTURE_3D,$t,pt,mt.width,mt.height,mt.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,F,mt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,mt.width,mt.height,mt.depth,0,Nt,F,mt.data);else if(T.isFramebufferTexture){if(Lt)if(At)i.texStorage2D(o.TEXTURE_2D,$t,pt,mt.width,mt.height);else{let Tt=mt.width,kt=mt.height;for(let ue=0;ue<$t;ue++)i.texImage2D(o.TEXTURE_2D,ue,pt,Tt,kt,0,Nt,F,null),Tt>>=1,kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),mt.parentNode!==Tt){Tt.appendChild(mt),g.add(T),Tt.onpaint=kt=>{const ue=kt.changedElements;for(const Ht of g)ue.includes(Ht.image)&&(Ht.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,mt);else{const ue=o.RGBA,Ht=o.RGBA,Ue=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ue,Ht,Ue,mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(At&&Lt){const Tt=ae(Ut[0]);i.texStorage2D(o.TEXTURE_2D,$t,pt,Tt.width,Tt.height)}for(let Tt=0,kt=Ut.length;Tt<kt;Tt++)dt=Ut[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Nt,F,dt):i.texImage2D(o.TEXTURE_2D,Tt,pt,Nt,F,dt);T.generateMipmaps=!1}else if(At){if(Lt){const Tt=ae(mt);i.texStorage2D(o.TEXTURE_2D,$t,pt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,F,mt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Nt,F,mt);O(T)&&T.mipmapsAutoUpdate===!0&&w(bt),Ot.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function De(L,T,et){if(T.image.length!==6)return;const bt=ve(L,T),xt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+et);const Dt=r.get(xt);if(xt.version!==Dt.__version||bt===!0){i.activeTexture(o.TEXTURE0+et);const Ot=Re.getPrimaries(Re.workingColorSpace),ft=T.colorSpace===Ss?null:Re.getPrimaries(T.colorSpace),mt=T.colorSpace===Ss||Ot===ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Ht=0;Ht<6;Ht++)!Nt&&!F?pt[Ht]=C(T.image[Ht],!0,u.maxCubemapSize):pt[Ht]=F?T.image[Ht].image:T.image[Ht],pt[Ht]=jt(T,pt[Ht]);const dt=pt[0],Ut=f.convert(T.format,T.colorSpace),At=f.convert(T.type);let Lt=P(T.internalFormat,Ut,At,T.normalized,T.colorSpace);const Qt=T.isVideoTexture!==!0,$t=Dt.__version===void 0||bt===!0,Tt=xt.dataReady;let kt=N(T,dt);Gt(o.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Lt=y(T.format===Ms,T.type),$t)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Lt,dt.width,dt.height);else for(let Ht=0;Ht<6;Ht++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,dt.width,dt.height,0,Ut,At,null)}else if(Nt){Qt&&$t&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Lt,dt.width,dt.height);for(let Ht=0;Ht<6;Ht++){ue=pt[Ht].mipmaps;for(let Ue=0;Ue<ue.length;Ue++){const en=ue[Ue];T.format!==oa?Ut!==null?Qt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,0,0,en.width,en.height,Ut,en.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,Lt,en.width,en.height,0,en.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,0,0,en.width,en.height,Ut,At,en.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,Lt,en.width,en.height,0,Ut,At,en.data)}}}else{if(ue=T.mipmaps,Qt&&$t){ue.length>0&&kt++;const Ht=ae(pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Lt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(F){Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,pt[Ht].width,pt[Ht].height,Ut,At,pt[Ht].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,pt[Ht].width,pt[Ht].height,0,Ut,At,pt[Ht].data);for(let Ue=0;Ue<ue.length;Ue++){const ri=ue[Ue].image[Ht].image;Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,0,0,ri.width,ri.height,Ut,At,ri.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,Lt,ri.width,ri.height,0,Ut,At,ri.data)}}else{Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Ut,At,pt[Ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,Ut,At,pt[Ht]);for(let Ue=0;Ue<ue.length;Ue++){const en=ue[Ue];Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,0,0,Ut,At,en.image[Ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,Lt,Ut,At,en.image[Ht])}}}O(T)&&T.mipmapsAutoUpdate===!0&&w(o.TEXTURE_CUBE_MAP),Dt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ee(L,T,et,bt,xt,Dt){const Ot=f.convert(et.format,et.colorSpace),ft=f.convert(et.type),mt=P(et.internalFormat,Ot,ft,et.normalized,et.colorSpace),Nt=r.get(T),F=r.get(et);if(F.__renderTarget=T,!Nt.__hasExternalTextures){const pt=Math.max(1,T.width>>Dt),dt=Math.max(1,T.height>>Dt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,Dt,mt,pt,dt,T.depth,0,Ot,ft,null):i.texImage2D(xt,Dt,mt,pt,dt,0,Ot,ft,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,xt,F.__webglTexture,0,Xe(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,xt,F.__webglTexture,Dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(L,T,et){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const bt=T.depthTexture,xt=bt&&bt.isDepthTexture?bt.type:null,Dt=y(T.stencilBuffer,xt),Ot=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(T),Dt,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(T),Dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,L)}else{const bt=T.textures;for(let xt=0;xt<bt.length;xt++){const Dt=bt[xt],Ot=f.convert(Dt.format,Dt.colorSpace),ft=f.convert(Dt.type),mt=P(Dt.internalFormat,Ot,ft,Dt.normalized,Dt.colorSpace);It(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(T),mt,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(T),mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function je(L,T,et){const bt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xt=r.get(T.depthTexture);xt.__renderTarget=T;const Dt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Dt.width!==T.width||Dt.height!==T.height)&&(Dt.width=T.width,Dt.height=T.height,T.depthTexture.needsUpdate=!0),bt?Mt(T.depthTexture,0):K(T.depthTexture,0);const Ot=xt.__webglTexture,ft=Xe(T),mt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,Nt=T.depthTexture.format===Ms?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===ys)It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,mt,Ot,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,mt,Ot,0);else if(T.depthTexture.format===Ms)It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,mt,Ot,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,mt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(L){const T=r.get(L),et=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const bt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",xt)};bt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=bt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let bt=0;bt<6;bt++)je(T.__webglFramebuffer[bt],L,bt);else L.texture.mipmaps.length>0?je(T.__webglFramebuffer[0],L,0):je(T.__webglFramebuffer,L,0);else if(et){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=o.createRenderbuffer(),fn(T.__webglDepthbuffer[bt],L,!1);else{const xt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),fn(T.__webglDepthbuffer,L,!1);else{const xt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dn(L,T,et){const bt=r.get(L);T!==void 0&&ee(bt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&hn(L)}function Nn(L){const T=L.texture,et=r.get(L),bt=r.get(T);L.addEventListener("dispose",j),$(L);const xt=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Ot=xt.length>1;if(Ot||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=T.version,h.memory.textures++),Dt){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let mt=0;mt<T.mipmaps.length;mt++)et.__webglFramebuffer[ft][mt]=o.createFramebuffer()}else et.__webglFramebuffer[ft]=o.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)et.__webglFramebuffer[ft]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let ft=0,mt=xt.length;ft<mt;ft++){const Nt=r.get(xt[ft]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&It(L)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<xt.length;ft++){const mt=xt[ft];et.__webglColorRenderbuffer[ft]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);const Nt=f.convert(mt.format,mt.colorSpace),F=f.convert(mt.type),pt=P(mt.internalFormat,Nt,F,mt.normalized,mt.colorSpace,L.isXRRenderTarget===!0),dt=Xe(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ft,o.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(et.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Dt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Gt(o.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ee(et.__webglFramebuffer[ft][mt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else ee(et.__webglFramebuffer[ft],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);O(T)?w(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let ft=0,mt=xt.length;ft<mt;ft++){const Nt=xt[ft],F=r.get(Nt);let pt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,F.__webglTexture),Gt(pt,Nt),ee(et.__webglFramebuffer,L,Nt,o.COLOR_ATTACHMENT0+ft,pt,0),O(Nt)&&w(pt)}i.unbindTexture()}else{let ft=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ft,bt.__webglTexture),Gt(ft,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ee(et.__webglFramebuffer[mt],L,T,o.COLOR_ATTACHMENT0,ft,mt);else ee(et.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,ft,0);O(T)?w(ft):T.mipmaps.length>0&&o.texParameteri(ft,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&hn(L)}function W(L){const T=L.textures;for(let et=0,bt=T.length;et<bt;et++){const xt=T[et];if(O(xt)&&xt.mipmapsAutoUpdate===!0){const Dt=I(L),Ot=r.get(xt).__webglTexture;i.bindTexture(Dt,Ot),w(Dt),i.unbindTexture()}}}const Gn=[];function ze(L){if(L.samples>0){if(It(L)===!1){const T=L.textures,et=L.width,bt=L.height;let xt=o.COLOR_BUFFER_BIT;const Dt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=r.get(L),ft=T.length>1;if(ft)for(let Nt=0;Nt<T.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),ft){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const F=r.get(T[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,et,bt,0,0,et,bt,xt,o.NEAREST),_===!0&&(Gn.length=0,Gn.push(o.COLOR_ATTACHMENT0+Nt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Gn.push(Dt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Gn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ft)for(let Nt=0;Nt<T.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const F=r.get(T[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Xe(L){return Math.min(u.maxSamples,L.samples)}function It(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(L){const T=h.render.frame;M.get(L)!==T&&(M.set(L,T),L.update())}function jt(L,T){const et=L.colorSpace,bt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==Cc&&et!==Ss&&(Re.getTransfer(et)===Ve?(bt!==oa||xt!==vi)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",et)),T}function ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=Kt,this.resetTextureUnits=Y,this.getTextureUnits=gt,this.setTextureUnits=Rt,this.setTexture2D=K,this.setTexture2DArray=St,this.setTexture3D=yt,this.setTextureCube=Mt,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=It,this.dispose=it}function $R(o,e){function i(r,u=Ss){let f;const h=Re.getTransfer(u);if(r===vi)return o.UNSIGNED_BYTE;if(r===Pp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Ip)return o.UNSIGNED_SHORT_5_5_5_1;if(r===yS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===ES)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===xS)return o.BYTE;if(r===MS)return o.SHORT;if(r===Ml)return o.UNSIGNED_SHORT;if(r===Op)return o.INT;if(r===ca)return o.UNSIGNED_INT;if(r===ra)return o.FLOAT;if(r===fa)return o.HALF_FLOAT;if(r===TS)return o.ALPHA;if(r===bS)return o.RGB;if(r===oa)return o.RGBA;if(r===ys)return o.DEPTH_COMPONENT;if(r===Ms)return o.DEPTH_STENCIL;if(r===AS)return o.RED;if(r===zp)return o.RED_INTEGER;if(r===Js)return o.RG;if(r===Fp)return o.RG_INTEGER;if(r===Bp)return o.RGBA_INTEGER;if(r===Mc||r===yc||r===Ec||r===Tc)if(h===Ve)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ec)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ec)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qd||r===Jd||r===jd||r===$d)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Qd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$d)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tp||r===ep||r===np||r===ip||r===ap||r===Ac||r===sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===tp||r===ep)return h===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===np)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===ip)return f.COMPRESSED_R11_EAC;if(r===ap)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Ac)return f.COMPRESSED_RG11_EAC;if(r===sp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===rp||r===op||r===lp||r===up||r===cp||r===fp||r===hp||r===dp||r===pp||r===mp||r===gp||r===_p||r===vp||r===Sp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===rp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===op)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===up)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_p)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Sp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xp||r===Mp||r===yp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===xp)return h===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ep||r===Tp||r===Rc||r===bp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Ep)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Tp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const t3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e3=`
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

}`;class n3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new BS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new js({vertexShader:t3,fragmentShader:e3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ua(new Cl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i3 extends $s{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",_=1,m=null,M=null,g=null,x=null,E=null,b=null;const D=typeof XRWebGLBinding<"u",v=new n3,S={},C=i.getContextAttributes();let O=null,w=null;const I=[],P=[],y=new ye;let N=null,$=null;const X=new ki;X.viewport=new rn;const q=new ki;q.viewport=new rn;const j=[X,q],ht=new pT;let k=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=I[U];return K===void 0&&(K=new Ed,I[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=I[U];return K===void 0&&(K=new Ed,I[U]=K),K.getGripSpace()},this.getHand=function(U){let K=I[U];return K===void 0&&(K=new Ed,I[U]=K),K.getHandSpace()};function B(U){const K=P.indexOf(U.inputSource);if(K===-1)return;const St=I[K];St!==void 0&&(St.update(U.inputSource,U.frame,m||h),St.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){u.removeEventListener("select",B),u.removeEventListener("selectstart",B),u.removeEventListener("selectend",B),u.removeEventListener("squeeze",B),u.removeEventListener("squeezestart",B),u.removeEventListener("squeezeend",B),u.removeEventListener("end",V),u.removeEventListener("inputsourceschange",ut);for(let U=0;U<I.length;U++){const K=P[U];K!==null&&(P[U]=null,I[U].disconnect(K))}k=null,it=null,v.reset();for(const U in S)delete S[U];if(e.setRenderTarget(O),E=null,x=null,g=null,u=null,w=null,Kt.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(y.width,y.height,!1),$!==null){const U=$.camera;U.fov=$.fov,U.zoom=$.zoom,U.updateProjectionMatrix(),$=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,r.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,r.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(u,i)),g},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(U){if(u=U,u!==null){if(O=e.getRenderTarget(),u.addEventListener("select",B),u.addEventListener("selectstart",B),u.addEventListener("selectend",B),u.addEventListener("squeeze",B),u.addEventListener("squeezestart",B),u.addEventListener("squeezeend",B),u.addEventListener("end",V),u.addEventListener("inputsourceschange",ut),C.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(y),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,yt=null,Mt=null;C.depth&&(Mt=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=C.stencil?Ms:ys,yt=C.stencil?oo:ca);const Bt={colorFormat:i.RGBA8,depthFormat:Mt,scaleFactor:f};g=this.getBinding(),x=g.createProjectionLayer(Bt),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),w=new la(x.textureWidth,x.textureHeight,{format:oa,type:vi,depthTexture:new lo(x.textureWidth,x.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const St={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,St),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),w=new la(E.framebufferWidth,E.framebufferHeight,{format:oa,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(_),m=null,h=await u.requestReferenceSpace(d),Kt.setContext(u),Kt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ut(U){for(let K=0;K<U.removed.length;K++){const St=U.removed[K],yt=P.indexOf(St);yt>=0&&(P[yt]=null,I[yt].disconnect(St))}for(let K=0;K<U.added.length;K++){const St=U.added[K];let yt=P.indexOf(St);if(yt===-1){for(let Bt=0;Bt<I.length;Bt++)if(Bt>=P.length){P.push(St),yt=Bt;break}else if(P[Bt]===null){P[Bt]=St,yt=Bt;break}if(yt===-1)break}const Mt=I[yt];Mt&&Mt.connect(St)}}function at(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(u===null)return;let K=U.near,St=U.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(St=v.depthFar)),ht.near=q.near=X.near=K,ht.far=q.far=X.far=St,(k!==ht.near||it!==ht.far)&&(u.updateRenderState({depthNear:ht.near,depthFar:ht.far}),k=ht.near,it=ht.far),ht.layers.mask=U.layers.mask|6,X.layers.mask=ht.layers.mask&-5,q.layers.mask=ht.layers.mask&-3;const yt=U.parent,Mt=ht.cameras;at(ht,yt);for(let Bt=0;Bt<Mt.length;Bt++)at(Mt[Bt],yt);ht.projectionMatrix.copy(X.projectionMatrix),ht.projectionMatrixInverse.copy(X.projectionMatrixInverse),$===null&&U.isPerspectiveCamera&&($={camera:U,fov:U.fov,zoom:U.zoom}),Y(U,ht,yt)};function Y(U,K,St){St===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(St.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Rp*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(x===null&&E===null))return _},this.setFoveation=function(U){_=U,x!==null&&(x.fixedFoveation=U),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ht)},this.getCameraTexture=function(U){return S[U]};let gt=null;function Rt(U,K){if(M=K.getViewerPose(m||h),b=K,M!==null){const St=M.views;E!==null&&(e.setRenderTargetFramebuffer(w,E.framebuffer),e.setRenderTarget(w));let yt=!1;St.length!==ht.cameras.length&&(ht.cameras.length=0,yt=!0);for(let Et=0;Et<St.length;Et++){const Gt=St[Et];let ve=null;if(E!==null)ve=E.getViewport(Gt);else{const Je=g.getViewSubImage(x,Gt);ve=Je.viewport,Et===0&&(e.setRenderTargetTextures(w,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(w))}let pe=j[Et];pe===void 0&&(pe=new ki,pe.layers.enable(Et),pe.viewport=new rn,j[Et]=pe),pe.matrix.fromArray(Gt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Gt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ve.x,ve.y,ve.width,ve.height),Et===0&&(ht.matrix.copy(pe.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),yt===!0&&ht.cameras.push(pe)}const Mt=u.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&D){g=r.getBinding();const Et=g.getDepthInformation(St[0]);Et&&Et.isValid&&Et.texture&&v.init(Et,u.renderState)}if(Mt&&Mt.includes("camera-access")&&D){e.state.unbindTexture(),g=r.getBinding();for(let Et=0;Et<St.length;Et++){const Gt=St[Et].camera;if(Gt){let ve=S[Gt];ve||(ve=new BS,S[Gt]=ve);const pe=g.getCameraImage(Gt);ve.sourceTexture=pe}}}}for(let St=0;St<I.length;St++){const yt=P[St],Mt=I[St];yt!==null&&Mt!==void 0&&Mt.update(yt,K,m||h)}gt&&gt(U,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),b=null}const Kt=new qS;Kt.setAnimationLoop(Rt),this.setAnimationLoop=function(U){gt=U},this.dispose=function(){}}}const a3=new tn,ex=new le;ex.set(-1,0,0,0,1,0,0,0,1);function s3(o,e){function i(v,S){v.matrixAutoUpdate===!0&&v.updateMatrix(),S.value.copy(v.matrix)}function r(v,S){S.color.getRGB(v.fogColor.value,HS(o)),S.isFog?(v.fogNear.value=S.near,v.fogFar.value=S.far):S.isFogExp2&&(v.fogDensity.value=S.density)}function u(v,S,C,O,w){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?f(v,S):S.isMeshLambertMaterial?(f(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(f(v,S),g(v,S)):S.isMeshPhongMaterial?(f(v,S),M(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(f(v,S),x(v,S),S.isMeshPhysicalMaterial&&E(v,S,w)):S.isMeshMatcapMaterial?(f(v,S),b(v,S)):S.isMeshDepthMaterial?f(v,S):S.isMeshDistanceMaterial?(f(v,S),D(v,S)):S.isMeshNormalMaterial?f(v,S):S.isLineBasicMaterial?(h(v,S),S.isLineDashedMaterial&&d(v,S)):S.isPointsMaterial?_(v,S,C,O):S.isSpriteMaterial?m(v,S):S.isShadowMaterial?(v.color.value.copy(S.color),v.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(v,S){v.opacity.value=S.opacity,S.color&&v.diffuse.value.copy(S.color),S.emissive&&v.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(v.map.value=S.map,i(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,i(S.alphaMap,v.alphaMapTransform)),S.bumpMap&&(v.bumpMap.value=S.bumpMap,i(S.bumpMap,v.bumpMapTransform),v.bumpScale.value=S.bumpScale,S.side===si&&(v.bumpScale.value*=-1)),S.normalMap&&(v.normalMap.value=S.normalMap,i(S.normalMap,v.normalMapTransform),v.normalScale.value.copy(S.normalScale),S.side===si&&v.normalScale.value.negate()),S.displacementMap&&(v.displacementMap.value=S.displacementMap,i(S.displacementMap,v.displacementMapTransform),v.displacementScale.value=S.displacementScale,v.displacementBias.value=S.displacementBias),S.emissiveMap&&(v.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,v.emissiveMapTransform)),S.specularMap&&(v.specularMap.value=S.specularMap,i(S.specularMap,v.specularMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest);const C=e.get(S),O=C.envMap,w=C.envMapRotation;O&&(v.envMap.value=O,v.envMapRotation.value.setFromMatrix4(a3.makeRotationFromEuler(w)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ex),v.reflectivity.value=S.reflectivity,v.ior.value=S.ior,v.refractionRatio.value=S.refractionRatio),S.lightMap&&(v.lightMap.value=S.lightMap,v.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,v.lightMapTransform)),S.aoMap&&(v.aoMap.value=S.aoMap,v.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,v.aoMapTransform))}function h(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,S.map&&(v.map.value=S.map,i(S.map,v.mapTransform))}function d(v,S){v.dashSize.value=S.dashSize,v.totalSize.value=S.dashSize+S.gapSize,v.scale.value=S.scale}function _(v,S,C,O){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.size.value=S.size*C,v.scale.value=O*.5,S.map&&(v.map.value=S.map,i(S.map,v.uvTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,i(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function m(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.rotation.value=S.rotation,S.map&&(v.map.value=S.map,i(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,i(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function M(v,S){v.specular.value.copy(S.specular),v.shininess.value=Math.max(S.shininess,1e-4)}function g(v,S){S.gradientMap&&(v.gradientMap.value=S.gradientMap)}function x(v,S){v.metalness.value=S.metalness,S.metalnessMap&&(v.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,v.metalnessMapTransform)),v.roughness.value=S.roughness,S.roughnessMap&&(v.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,v.roughnessMapTransform)),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)}function E(v,S,C){v.ior.value=S.ior,S.diffuseRoughness>0&&(v.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=S.diffuseRoughnessMap,i(S.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),S.sheen>0&&(v.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),v.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(v.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,v.sheenColorMapTransform)),S.sheenRoughnessMap&&(v.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,v.sheenRoughnessMapTransform))),S.clearcoat>0&&(v.clearcoat.value=S.clearcoat,v.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(v.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,v.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(v.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===si&&v.clearcoatNormalScale.value.negate())),S.dispersion>0&&(v.dispersion.value=S.dispersion),S.retroreflectivity>0&&(v.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(v.iridescence.value=S.iridescence,v.iridescenceIOR.value=S.iridescenceIOR,v.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(v.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,v.iridescenceMapTransform)),S.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),S.transmission>0&&(v.transmission.value=S.transmission,v.transmissionSamplerMap.value=C.texture,v.transmissionSamplerSize.value.set(C.width,C.height),S.transmissionMap&&(v.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,v.transmissionMapTransform)),v.thickness.value=S.thickness,S.thicknessMap&&(v.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=S.attenuationDistance,v.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(v.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(v.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=S.specularIntensity,v.specularColor.value.copy(S.specularColor),S.specularColorMap&&(v.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,v.specularColorMapTransform)),S.specularIntensityMap&&(v.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,v.specularIntensityMapTransform))}function b(v,S){S.matcap&&(v.matcap.value=S.matcap)}function D(v,S){const C=e.get(S).light;v.referencePosition.value.setFromMatrixPosition(C.matrixWorld),v.nearDistance.value=C.shadow.camera.near,v.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function r3(o,e,i,r){let u={},f={};function h(C,O){const w=O.program;r.uniformBlockBinding(C,w,u[C.id])}function d(C,O){let w=u[C.id];w===void 0&&(b(C),w=_(C),u[C.id]=w,C.addEventListener("dispose",v));const I=O.program;r.updateUBOMapping(C,I);const P=e.render.frame;f[C.id]!==P&&(m(C),f[C.id]=P)}function _(C){const O=o.createBuffer(),w=C.__size,I=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,w,I),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function m(C){const O=u[C.id],w=C.uniforms,I=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,y=w.length;P<y;P++){const N=w[P];if(Array.isArray(N))for(let $=0,X=N.length;$<X;$++)M(N[$],P,$,I);else M(N,P,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(C,O,w,I){if(x(C,O,w,I)===!0){const P=C.__offset,y=C.value;if(Array.isArray(y)){let N=0;for(let $=0;$<y.length;$++){const X=y[$],q=D(X,!0);g(X,C.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else g(y,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,C.__data)}}function g(C,O,w){typeof C=="number"||typeof C=="boolean"?O[w]=C:C.isMatrix3?(O[w]=C.elements[0],O[w+1]=C.elements[1],O[w+2]=C.elements[2],O[w+3]=0,O[w+4]=C.elements[3],O[w+5]=C.elements[4],O[w+6]=C.elements[5],O[w+7]=0,O[w+8]=C.elements[6],O[w+9]=C.elements[7],O[w+10]=C.elements[8],O[w+11]=0):ArrayBuffer.isView(C)?O.set(C.subarray(0,O.length-w),w):C.toArray(O,w)}function x(C,O,w,I){const P=C.value,y=O+"_"+w;if(Array.isArray(P)){I[y]===void 0&&(I[y]=[]);const N=I[y];let $=!1;for(let X=0;X<P.length;X++)E(P[X],N,X)===!0&&($=!0);return $}return E(P,I,y)}function E(C,O,w){if(O[w]===void 0)return typeof C=="number"||typeof C=="boolean"?O[w]=C:ArrayBuffer.isView(C)?O[w]=C.slice():O[w]=C.clone(),!0;{const I=O[w];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return O[w]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(I.equals(C)===!1)return I.copy(C),!0}}return!1}function b(C){const O=C.uniforms;let w=0;const I=16;for(let y=0,N=O.length;y<N;y++){const $=Array.isArray(O[y])?O[y]:[O[y]];for(let X=0,q=$.length;X<q;X++){const j=$[X],ht=Array.isArray(j.value)?j.value:[j.value],k=Array.isArray(O[y])||Array.isArray(j.value);let it=w;for(let V=0,ut=ht.length;V<ut;V++){const at=ht[V],Y=D(at,k),gt=w%I,Rt=gt%Y.boundary,Kt=gt+Rt;w+=Rt,Kt!==0&&I-Kt<Y.storage&&(w+=I-Kt),V===0&&(it=w),w+=Y.storage}const B=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new B((w-it)/Float32Array.BYTES_PER_ELEMENT),j.__offset=it}}const P=w%I;return P>0&&(w+=I-P),C.__size=w,C.__cache={},this}function D(C,O){const w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=16,w.storage=48):C.isMatrix4?(w.boundary=16,w.storage=64):C.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(w.boundary=16,w.storage=C.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",C),O===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(C){const O=C.target;O.removeEventListener("dispose",v),o.deleteBuffer(u[O.id]),delete u[O.id],delete f[O.id]}function S(){for(const C in u)o.deleteBuffer(u[C]);u={},f={}}return{bind:h,update:d,dispose:S}}const o3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function l3(){return aa===null&&(aa=new eT(o3,16,16,Js,fa),aa.name="DFG_LUT",aa.minFilter=ai,aa.magFilter=ai,aa.wrapS=La,aa.wrapT=La,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class u3{constructor(e={}){const{canvas:i=RE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:m=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:E=vi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=h;const D=E,v=new Set([Bp,Fp,zp]),S=new Set([vi,ca,Ml,oo,Pp,Ip]),C=new Uint32Array(4),O=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let I=null,P=null;const y=[],N=[];let $=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let q=!1,j=null,ht=null,k=null,it=null;this._outputColorSpace=_i;let B=0,V=0,ut=null,at=-1,Y=null;const gt=new rn,Rt=new rn;let Kt=null;const U=new Me(0);let K=0,St=i.width,yt=i.height,Mt=1,Bt=null,te=null;const Et=new rn(0,0,St,yt),Gt=new rn(0,0,St,yt);let ve=!1;const pe=new El,Je=new kp;let Pe=!1,De=!1;const ee=new tn,fn=new lt,je=new rn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function Nn(){return ut===null?Mt:1}let W=r;function Gn(R,H){return i.getContext(R,H)}let ze,Xe,It,ke,jt,ae,L,T,et,bt,xt,Dt,Ot,ft,mt,Nt,F,pt,dt,Ut,At,Lt,Qt;try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:_,preserveDrawingBuffer:m,powerPreference:M,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Up}`),i.addEventListener("webglcontextlost",kt,!1),i.addEventListener("webglcontextrestored",ue,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),W===null){const H="webgl2";if(W=Gn(H,R),W===null)throw Gn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(R){throw i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ue,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),Ne("WebGLRenderer: "+R.message),R}function $t(){ze=new hA(W),ze.init(),At=new $R(W,ze),Xe=new eA(W,ze,e,At),It=new JR(W,ze),Xe.reversedDepthBuffer&&x&&It.buffers.depth.setReversed(!0),ht=W.createFramebuffer(),k=W.createFramebuffer(),it=W.createFramebuffer(),ke=new mA(W),jt=new zR,ae=new jR(W,ze,It,jt,Xe,At,ke),L=new fA(X),T=new _T(W),Lt=new $1(W,T),et=new dA(W,T,ke,Lt),bt=new _A(W,et,T,Lt,ke),pt=new gA(W,Xe,ae),mt=new nA(jt),xt=new IR(X,L,ze,Xe,Lt,mt),Dt=new s3(X,jt),Ot=new BR,ft=new qR(ze),F=new j1(X,L,It,bt,b,_),Nt=new QR(X,bt,Xe),Qt=new r3(W,ke,Xe,It),dt=new tA(W,ze,ke),Ut=new pA(W,ze,ke),ke.programs=xt.programs,X.capabilities=Xe,X.extensions=ze,X.properties=jt,X.renderLists=Ot,X.shadowMap=Nt,X.state=It,X.info=ke}D!==vi&&($=new SA(D,i.width,i.height,d,u,f));const Tt=new i3(X,W);this.xr=Tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R!==void 0&&(Mt=R,this.setSize(St,yt,!1))},this.getSize=function(R){return R.set(St,yt)},this.setSize=function(R,H,ct=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,yt=H,i.width=Math.floor(R*Mt),i.height=Math.floor(H*Mt),ct===!0&&(i.style.width=R+"px",i.style.height=H+"px"),$!==null&&$.setSize(i.width,i.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(St*Mt,yt*Mt).floor()},this.setDrawingBufferSize=function(R,H,ct){St=R,yt=H,Mt=ct,i.width=Math.floor(R*ct),i.height=Math.floor(H*ct),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(D===vi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(gt)},this.getViewport=function(R){return R.copy(Et)},this.setViewport=function(R,H,ct,nt){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,H,ct,nt),It.viewport(gt.copy(Et).multiplyScalar(Nn()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,H,ct,nt){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,H,ct,nt),It.scissor(Rt.copy(Gt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){It.setScissorTest(ve=R)},this.setOpaqueSort=function(R){Bt=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ct=!0){let nt=0;if(R){let st=!1;if(ut!==null){const Ct=ut.texture.format;st=v.has(Ct)}if(st){const Ct=ut.texture.type,Xt=S.has(Ct),wt=F.getClearColor(),zt=F.getClearAlpha(),Wt=wt.r,ne=wt.g,ce=wt.b;Xt?(C[0]=Wt,C[1]=ne,C[2]=ce,C[3]=zt,W.clearBufferuiv(W.COLOR,0,C)):(O[0]=Wt,O[1]=ne,O[2]=ce,O[3]=zt,W.clearBufferiv(W.COLOR,0,O))}else nt|=W.COLOR_BUFFER_BIT}H&&(nt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(nt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&W.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),j=R},this.dispose=function(){i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ue,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),F.dispose(),Ot.dispose(),ft.dispose(),ae.dispose(),jt.dispose(),L.dispose(),bt.dispose(),et.dispose(),Lt.dispose(),Qt.dispose(),xt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Fa),Tt.removeEventListener("sessionend",ho),ha.stop()};function kt(R){R.preventDefault(),mv("WebGLRenderer: Context Lost."),q=!0}function ue(){mv("WebGLRenderer: Context Restored."),q=!1;const R=ke.autoReset,H=Nt.enabled,ct=Nt.autoUpdate,nt=Nt.needsUpdate,st=Nt.type;$t(),ke.autoReset=R,Nt.enabled=H,Nt.autoUpdate=ct,Nt.needsUpdate=nt,Nt.type=st}function Ht(R){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ue(R){const H=R.target;H.removeEventListener("dispose",Ue),en(H)}function en(R){ri(R),jt.remove(R)}function ri(R){const H=jt.get(R).programs;H!==void 0&&(H.forEach(function(ct){xt.releaseProgram(ct)}),R.isShaderMaterial&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ct,nt,st,Ct){H===null&&(H=hn);const Xt=st.isMesh&&st.matrixWorld.determinantAffine()<0,wt=Dl(R,H,ct,nt,st);It.setMaterial(nt,Xt);let zt=ct.index,Wt=1;if(nt.wireframe===!0){if(zt=et.getWireframeAttribute(ct),zt===void 0)return;Wt=2}const ne=ct.drawRange,ce=ct.attributes.position;let Pt=ne.start*Wt,ge=(ne.start+ne.count)*Wt;Ct!==null&&(Pt=Math.max(Pt,Ct.start*Wt),ge=Math.min(ge,(Ct.start+Ct.count)*Wt)),zt!==null?(Pt=Math.max(Pt,0),ge=Math.min(ge,zt.count)):ce!=null&&(Pt=Math.max(Pt,0),ge=Math.min(ge,ce.count));const nn=ge-Pt;if(nn<0||nn===1/0)return;Lt.setup(st,nt,wt,ct,zt);let Fe,Ae=dt;if(zt!==null&&(Fe=T.get(zt),Ae=Ut,Ae.setIndex(Fe)),st.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*Nn()),Ae.setMode(W.LINES)):Ae.setMode(W.TRIANGLES);else if(st.isLine){let an=nt.linewidth;an===void 0&&(an=1),It.setLineWidth(an*Nn()),st.isLineSegments?Ae.setMode(W.LINES):st.isLineLoop?Ae.setMode(W.LINE_LOOP):Ae.setMode(W.LINE_STRIP)}else st.isPoints?Ae.setMode(W.POINTS):st.isSprite&&Ae.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ae.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const an=st._multiDrawStarts,Yt=st._multiDrawCounts,bn=st._multiDrawCount,Ce=zt?T.get(zt).bytesPerElement:1,da=jt.get(nt).currentProgram.getUniforms();for(let se=0;se<bn;se++)da.setValue(W,"_gl_DrawID",se),Ae.render(an[se]/Ce,Yt[se])}else if(st.isInstancedMesh)Ae.renderInstances(Pt,nn,st.count);else if(ct.isInstancedBufferGeometry){const an=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Yt=Math.min(ct.instanceCount,an);Ae.renderInstances(Pt,nn,Yt)}else Ae.render(Pt,nn)};function Ts(R,H,ct,nt){j!==null&&R.isNodeMaterial&&j.setObject(nt,R),Pe===!0&&mt.setState(R,ct,!1),R.transparent===!0&&R.side===Ua&&R.forceSinglePass===!1?(R.side=si,R.needsUpdate=!0,Ha(R,H,nt),R.side=Qs,R.needsUpdate=!0,Ha(R,H,nt),R.side=Ua):Ha(R,H,nt)}this.compile=function(R,H,ct=null){ct===null&&(ct=R),j!==null&&j.renderStart(R,H,ct),P=ft.get(ct),P.init(H),N.push(P),ct.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),R!==ct&&R.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),P.setupLights(),j!==null&&j.updateLights(P.state.lightsArray),De=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,De),Pe===!0&&mt.setGlobalState(this.clippingPlanes,H),j!==null&&Nt.render(P.state.shadowsArray,ct,H);const nt=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ct=st.material;if(Ct)if(Array.isArray(Ct))for(let Xt=0;Xt<Ct.length;Xt++){const wt=Ct[Xt];Ts(wt,ct,H,st),nt.add(wt)}else Ts(Ct,ct,H,st),nt.add(Ct)}),P=N.pop(),j!==null&&j.renderEnd(),nt},this.compileAsync=function(R,H,ct=null){const nt=this.compile(R,H,ct);return new Promise(st=>{function Ct(){if(nt.forEach(function(Xt){const zt=jt.get(Xt).currentProgram;(zt===void 0||zt.isReady())&&nt.delete(Xt)}),nt.size===0){st(R);return}setTimeout(Ct,10)}ze.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Li=null;function tr(R){Li&&Li(R)}function Fa(){ha.stop()}function ho(){ha.start()}const ha=new qS;ha.setAnimationLoop(tr),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(R){Li=R,Tt.setAnimationLoop(R),R===null?ha.stop():ha.start()},Tt.addEventListener("sessionstart",Fa),Tt.addEventListener("sessionend",ho),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;j!==null&&j.renderStart(R,H);const ct=Tt.enabled===!0&&Tt.isPresenting===!0,nt=$!==null&&(ut===null||ct)&&$.begin(X,ut);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(H),H=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(X,R,H,ut),P=ft.get(R,N.length),P.init(H),P.state.textureUnits=ae.getTextureUnits(),N.push(P),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Je.setFromArrayCamera(H):pe.setFromProjectionMatrix(ee,qi,H.reversedDepth),De=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,De),I=Ot.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=X.xr.getDepthSensingMesh();Xt!==null&&er(Xt,H,-1/0,X.sortObjects)}er(R,H,0,X.sortObjects),I.finish(),j!==null&&j.updateLights(P.state.lightsArray),X.sortObjects===!0&&I.sort(Bt,te),Dn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Dn&&F.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&mt.beginShadows();const st=P.state.shadowsArray;if(Nt.render(st,R,H),Pe===!0&&mt.endShadows(),(nt&&$.hasRenderPass())===!1){const Xt=I.opaque,wt=I.transmissive;if(P.setupLights(),H.isArrayCamera){const zt=H.cameras;if(wt.length>0)for(let Wt=0,ne=zt.length;Wt<ne;Wt++){const ce=zt[Wt];Ba(Xt,wt,R,ce)}Dn&&F.render(R);for(let Wt=0,ne=zt.length;Wt<ne;Wt++){const ce=zt[Wt];nr(I,R,ce,ce.viewport)}}else wt.length>0&&Ba(Xt,wt,R,H),Dn&&F.render(R),nr(I,R,H)}ut!==null&&V===0&&(ae.updateMultisampleRenderTarget(ut),ae.updateRenderTargetMipmap(ut)),nt&&$.end(X),R.isScene===!0&&R.onAfterRender(X,R,H),Lt.resetDefaultState(),at=-1,Y=null,N.pop(),N.length>0?(P=N[N.length-1],ae.setTextureUnits(P.state.textureUnits),Pe===!0&&mt.setGlobalState(X.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,j!==null&&j.renderEnd()};function er(R,H,ct,nt){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){const Xt=H.isArrayCamera?Je:pe;if(!R.frustumCulled||R.intersectsFrustum(Xt)){nt&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);const wt=bt.update(R),zt=R.material;zt.visible&&I.push(R,wt,zt,ct,je.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=H.isArrayCamera?Je:pe;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const wt=bt.update(R),zt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),je.copy(wt.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(zt)){const Wt=wt.groups;for(let ne=0,ce=Wt.length;ne<ce;ne++){const Pt=Wt[ne],ge=zt[Pt.materialIndex];ge&&ge.visible&&I.push(R,wt,ge,ct,je.z,Pt,H)}}else zt.visible&&I.push(R,wt,zt,ct,je.z,null,H)}}}const Ct=R.children;for(let Xt=0,wt=Ct.length;Xt<wt;Xt++)er(Ct[Xt],H,ct,nt)}function nr(R,H,ct,nt){const{opaque:st,transmissive:Ct,transparent:Xt}=R;P.setupLightsView(ct),Pe===!0&&mt.setGlobalState(X.clippingPlanes,ct),nt&&It.viewport(gt.copy(nt)),st.length>0&&ir(st,H,ct),Ct.length>0&&ir(Ct,H,ct),Xt.length>0&&ir(Xt,H,ct),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ba(R,H,ct,nt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[nt.id]===void 0){const Pt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[nt.id]=new la(1,1,{generateMipmaps:!0,type:Pt?fa:vi,minFilter:xs,samples:Math.max(4,Xe.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}const Ct=P.state.transmissionRenderTarget[nt.id],Xt=nt.viewport||gt;Ct.setSize(Xt.z*X.transmissionResolutionScale,Xt.w*X.transmissionResolutionScale);const wt=X.getRenderTarget(),zt=X.getActiveCubeFace(),Wt=X.getActiveMipmapLevel();X.setRenderTarget(Ct),X.getClearColor(U),K=X.getClearAlpha(),K<1&&X.setClearColor(16777215,.5),X.clear(),Dn&&F.render(ct);const ne=X.toneMapping;X.toneMapping=Oa;const ce=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),P.setupLightsView(nt),Pe===!0&&mt.setGlobalState(X.clippingPlanes,nt),ir(R,ct,nt),ae.updateMultisampleRenderTarget(Ct),ae.updateRenderTargetMipmap(Ct),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ge=0,nn=H.length;ge<nn;ge++){const Fe=H[ge],{object:Ae,geometry:an,material:Yt,group:bn}=Fe;if(Yt.side===Ua&&Ae.layers.test(nt.layers)){const Ce=Yt.side;Yt.side=si,Yt.needsUpdate=!0,po(Ae,ct,nt,an,Yt,bn),Yt.side=Ce,Yt.needsUpdate=!0,Pt=!0}}Pt===!0&&(ae.updateMultisampleRenderTarget(Ct),ae.updateRenderTargetMipmap(Ct))}X.setRenderTarget(wt,zt,Wt),X.setClearColor(U,K),ce!==void 0&&(nt.viewport=ce),X.toneMapping=ne}function ir(R,H,ct){const nt=H.isScene===!0?H.overrideMaterial:null;for(let st=0,Ct=R.length;st<Ct;st++){const Xt=R[st],{object:wt,geometry:zt,group:Wt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&nt!==null&&(ne=nt),wt.layers.test(ct.layers)&&po(wt,H,ct,zt,ne,Wt)}}function po(R,H,ct,nt,st,Ct){j!==null&&st.isNodeMaterial&&j.setObject(R,st),R.onBeforeRender(X,H,ct,nt,st,Ct),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(X,H,ct,nt,R,Ct),st.transparent===!0&&st.side===Ua&&st.forceSinglePass===!1?(st.side=si,st.needsUpdate=!0,X.renderBufferDirect(ct,H,nt,st,R,Ct),st.side=Qs,st.needsUpdate=!0,X.renderBufferDirect(ct,H,nt,st,R,Ct),st.side=Ua):X.renderBufferDirect(ct,H,nt,st,R,Ct),R.onAfterRender(X,H,ct,nt,st,Ct)}function mo(R){let H=0;for(const ct of R)ct.texture!==null&&H++;return H}function Ha(R,H,ct){H.isScene!==!0&&(H=hn);const nt=jt.get(R),st=P.state.lights,Ct=P.state.shadowsArray,Xt=st.state.version,wt=xt.getParameters(R,st.state,Ct,H,ct,P.state.lightProbeGridArray),zt=xt.getProgramCacheKey(wt);let Wt=nt.programs;nt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,nt.fog=H.fog;const ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;nt.envMap=L.get(R.envMap||nt.environment,ne),nt.envMapRotation=nt.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Ue),Wt=new Map,nt.programs=Wt,nt.programVariants=new Map);let ce=Wt.get(zt);if(ce!==void 0){if(nt.currentProgram===ce&&nt.lightsStateVersion===Xt)return _o(R,wt),ce}else wt.uniforms=xt.getUniforms(R),j!==null&&R.isNodeMaterial&&j.build(R,ct,wt),R.onBeforeCompile(wt,X),ce=xt.acquireProgram(wt,zt),Wt.set(zt,ce),nt.uniforms=wt.uniforms;const Pt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=mt.uniform),_o(R,wt),nt.needsLights=xn(R),nt.lightsStateVersion=Xt,nt.needsLights&&(Pt.ambientLightColor.value=st.state.ambient,Pt.lightProbe.value=st.state.probe,Pt.sunLights.value=st.state.sun,Pt.sunLightShadows.value=st.state.sunShadow,Pt.directionalLights.value=st.state.directional,Pt.directionalLightShadows.value=st.state.directionalShadow,Pt.spotLights.value=st.state.spot,Pt.spotLightShadows.value=st.state.spotShadow,Pt.rectAreaLights.value=st.state.rectArea,Pt.ltc_1.value=st.state.rectAreaLTC1,Pt.ltc_2.value=st.state.rectAreaLTC2,Pt.pointLights.value=st.state.point,Pt.pointLightShadows.value=st.state.pointShadow,Pt.hemisphereLights.value=st.state.hemi,Pt.sunShadowMatrix.value=st.state.sunShadowMatrix,Pt.sunShadowCascade.value=st.state.sunShadowCascade,Pt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Pt.spotLightMatrix.value=st.state.spotLightMatrix,Pt.spotLightMap.value=st.state.spotLightMap,Pt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=mo(P.state.lightProbeGridArray),nt.currentProgram=ce,nt.uniformsList=null,ce}function go(R,H,ct,nt,st){const Ct=jt.get(R),Xt=Ct.currentProgram.id+","+nt+","+st;let wt=Ct.programVariants.get(Xt);return wt===void 0?(wt=Ha(R,H,ct),Ct.programVariants.set(Xt,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=nt,Ct.toneMapping=st),wt}function ar(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=bc.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function _o(R,H){const ct=jt.get(R);ct.outputColorSpace=H.outputColorSpace,ct.batching=H.batching,ct.batchingColor=H.batchingColor,ct.instancing=H.instancing,ct.instancingColor=H.instancingColor,ct.instancingMorph=H.instancingMorph,ct.skinning=H.skinning,ct.morphTargets=H.morphTargets,ct.morphNormals=H.morphNormals,ct.morphColors=H.morphColors,ct.morphTargetsCount=H.morphTargetsCount,ct.numClippingPlanes=H.numClippingPlanes,ct.numIntersection=H.numClipIntersection,ct.vertexAlphas=H.vertexAlphas,ct.vertexTangents=H.vertexTangents,ct.toneMapping=H.toneMapping}function Dl(R,H,ct,nt,st){H.isScene!==!0&&(H=hn),ae.resetTextureUnits();const Ct=H.fog,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?H.environment:null,wt=ut===null?X.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Re.workingColorSpace,zt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Wt=L.get(nt.envMap||Xt,zt),ne=nt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ce=!!ct.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Pt=!!ct.morphAttributes.position,ge=!!ct.morphAttributes.normal,nn=!!ct.morphAttributes.color;let Fe=Oa;nt.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Fe=X.toneMapping);const Ae=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,an=Ae!==void 0?Ae.length:0,Yt=jt.get(nt),bn=P.state.lights;if(Pe===!0&&(De===!0||R!==Y)){const Qe=R===Y&&nt.id===at;mt.setState(nt,R,Qe)}let Ce=!1,da=!1;nt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==bn.state.version||st.isBatchedMesh&&Yt.batching===!1||!st.isBatchedMesh&&Yt.batching===!0||st.isBatchedMesh&&Yt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Yt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Yt.instancing===!1||!st.isInstancedMesh&&Yt.instancing===!0||st.isSkinnedMesh&&Yt.skinning===!1||!st.isSkinnedMesh&&Yt.skinning===!0||st.isInstancedMesh&&Yt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Yt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Yt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Yt.instancingMorph===!1&&st.morphTexture!==null||Yt.envMap!==Wt||nt.fog===!0&&Yt.fog!==Ct||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==ce||Yt.morphTargets!==Pt||Yt.morphNormals!==ge||Yt.morphColors!==nn||Yt.morphTargetsCount!==an||Yt.numLightProbeGrids!==mo(P.state.lightProbeGridArray)?Ce=!0:(Yt.outputColorSpace!==wt||Yt.toneMapping!==Fe)&&(da=!0):(Ce=!0,Yt.__version=nt.version);let se=Yt.currentProgram;(Ce===!0||da===!0)&&(se=da===!0?go(nt,H,st,wt,Fe):Ha(nt,H,st),j&&nt.isNodeMaterial&&j.onUpdateProgram(nt,se,Yt));let bs=!1,oi=!1,Si=!1;const fe=se.getUniforms(),Le=Yt.uniforms;if(It.useProgram(se.program)&&(bs=!0,oi=!0,Si=!0),nt.id!==at&&(at=nt.id,oi=!0),bs||Y!==R){It.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),fe.setValue(W,"projectionMatrix",R.projectionMatrix),fe.setValue(W,"viewMatrix",R.matrixWorldInverse);const on=fe.map.cameraPosition;on!==void 0&&on.setValue(W,fn.setFromMatrixPosition(R.matrixWorld)),Xe.logarithmicDepthBuffer&&fe.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&fe.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,oi=!0,Si=!0)}if(Yt.needsLights&&(bn.state.sunShadowMap.length>0&&fe.setValue(W,"sunShadowMap",bn.state.sunShadowMap,ae),bn.state.directionalShadowMap.length>0&&fe.setValue(W,"directionalShadowMap",bn.state.directionalShadowMap,ae),bn.state.spotShadowMap.length>0&&fe.setValue(W,"spotShadowMap",bn.state.spotShadowMap,ae),bn.state.pointShadowMap.length>0&&fe.setValue(W,"pointShadowMap",bn.state.pointShadowMap,ae)),st.isSkinnedMesh){fe.setOptional(W,st,"bindMatrix"),fe.setOptional(W,st,"bindMatrixInverse");const Qe=st.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),fe.setValue(W,"boneTexture",Qe.boneTexture,ae))}st.isBatchedMesh&&(fe.setOptional(W,st,"batchingTexture"),fe.setValue(W,"batchingTexture",st._matricesTexture,ae),fe.setOptional(W,st,"batchingIdTexture"),fe.setValue(W,"batchingIdTexture",st._indirectTexture,ae),fe.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&fe.setValue(W,"batchingColorTexture",st._colorsTexture,ae));const jn=ct.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&pt.update(st,ct,se),(oi||Yt.receiveShadow!==st.receiveShadow)&&(Yt.receiveShadow=st.receiveShadow,fe.setValue(W,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&H.environment!==null&&(Le.envMapIntensity.value=H.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=l3()),oi){if(fe.setValue(W,"toneMappingExposure",X.toneMappingExposure),Yt.needsLights&&Oi(Le,Si),Ct&&nt.fog===!0&&Dt.refreshFogUniforms(Le,Ct),Dt.refreshMaterialUniforms(Le,nt,Mt,yt,P.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const Qe=w;let on=0;for(const xi of P.state.lightProbeGridArray)xi.texture!==null&&(Qe.textures[on]=xi.texture,Qe.min[on]=xi.boundingBox.min,Qe.max[on]=xi.boundingBox.max,Qe.resolution[on]=xi.resolution,on++);for(const xi in Qe)Qe[xi].length=on;Le.probesSH.value=Qe.textures,Le.probesMin.value=Qe.min,Le.probesMax.value=Qe.max,Le.probesResolution.value=Qe.resolution}bc.upload(W,ar(Yt),Le,ae)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(bc.upload(W,ar(Yt),Le,ae),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&fe.setValue(W,"center",st.center),fe.setValue(W,"modelViewMatrix",st.modelViewMatrix),fe.setValue(W,"normalMatrix",st.normalMatrix),fe.setValue(W,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){const Qe=nt.uniformsGroups;for(let on=0,xi=Qe.length;on<xi;on++){const Nl=Qe[on];Qt.update(Nl,se),Qt.bind(Nl,se)}}return se}function Oi(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function xn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(R,H,ct){const nt=jt.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=H,jt.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ct,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const ct=jt.get(R);ct.__webglFramebuffer=H,ct.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,ct=0){ut=R,B=H,V=ct;let nt=null,st=!1,Ct=!1;if(R){const wt=jt.get(R);if(wt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(W.FRAMEBUFFER,wt.__webglFramebuffer),gt.copy(R.viewport),Rt.copy(R.scissor),Kt=R.scissorTest,It.viewport(gt),It.scissor(Rt),It.setScissorTest(Kt),at=-1;return}else if(wt.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(wt.__hasExternalTextures)ae.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ne=R.depthTexture;if(wt.__boundDepthTexture!==ne){if(ne!==null&&jt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}const zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ct=!0);const Wt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?nt=Wt[H][ct]:nt=Wt[H],st=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?nt=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?nt=Wt[ct]:nt=Wt,gt.copy(R.viewport),Rt.copy(R.scissor),Kt=R.scissorTest}else gt.copy(Et).multiplyScalar(Mt).floor(),Rt.copy(Gt).multiplyScalar(Mt).floor(),Kt=ve;if(ct!==0&&(nt=ht),It.bindFramebuffer(W.FRAMEBUFFER,nt)&&It.drawBuffers(R,nt),It.viewport(gt),It.scissor(Rt),It.setScissorTest(Kt),st){const wt=jt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,ct)}else if(Ct){const wt=H;for(let zt=0;zt<R.textures.length;zt++){const Wt=jt.get(R.textures[zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,ct,wt)}}else if(R!==null&&ct!==0){const wt=jt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,wt.__webglTexture,ct)}at=-1};function Un(R){const H=jt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Xe.textureFormatReadable(R.format),H.__typeReadable=Xe.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,ct,nt,st,Ct,Xt,wt=0){if(!(R&&R.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(zt=zt[Xt],Array.isArray(zt)&&(zt=zt[0])),zt){It.bindFramebuffer(W.FRAMEBUFFER,zt);try{const Wt=R.textures[wt],ne=Wt.format,ce=Wt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+wt);const Pt=Un(Wt);if(Pt.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-nt&&ct>=0&&ct<=R.height-st&&W.readPixels(H,ct,nt,st,At.convert(ne),At.convert(ce),Ct)}finally{const Wt=ut!==null?jt.get(ut).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,H,ct,nt,st,Ct,Xt,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(zt=zt[Xt],Array.isArray(zt)&&(zt=zt[0])),zt)if(H>=0&&H<=R.width-nt&&ct>=0&&ct<=R.height-st){It.bindFramebuffer(W.FRAMEBUFFER,zt);const Wt=R.textures[wt],ne=Wt.format,ce=Wt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+wt);const Pt=Un(Wt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ge),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(H,ct,nt,st,At.convert(ne),At.convert(ce),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const nn=ut!==null?jt.get(ut).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,nn);const Fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await CE(W,Fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ge),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ge),W.deleteSync(Fe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ct=0){const nt=Math.pow(2,-ct),st=Math.floor(R.image.width*nt),Ct=Math.floor(R.image.height*nt),Xt=H!==null?H.x:0,wt=H!==null?H.y:0;ae.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,Xt,wt,st,Ct),It.unbindTexture()},this.copyTextureToTexture=function(R,H,ct=null,nt=null,st=0,Ct=0){let Xt,wt,zt,Wt,ne,ce,Pt,ge,nn;const Fe=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(ct!==null)Xt=ct.max.x-ct.min.x,wt=ct.max.y-ct.min.y,zt=ct.isBox3?ct.max.z-ct.min.z:1,Wt=ct.min.x,ne=ct.min.y,ce=ct.isBox3?ct.min.z:0;else{const fe=Math.pow(2,-st);Xt=Math.floor(Fe.width*fe),wt=Math.floor(Fe.height*fe),R.isDataArrayTexture?zt=Fe.depth:R.isData3DTexture?zt=Math.floor(Fe.depth*fe):zt=1,Wt=0,ne=0,ce=0}nt!==null?(Pt=nt.x,ge=nt.y,nn=nt.z):(Pt=0,ge=0,nn=0);const Ae=At.convert(H.format),an=At.convert(H.type);let Yt;H.isData3DTexture?(ae.setTexture3D(H,0),Yt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ae.setTexture2DArray(H,0),Yt=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(H,0),Yt=W.TEXTURE_2D),It.activeTexture(W.TEXTURE0),It.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),It.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),It.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);const bn=It.getParameter(W.UNPACK_ROW_LENGTH),Ce=It.getParameter(W.UNPACK_IMAGE_HEIGHT),da=It.getParameter(W.UNPACK_SKIP_PIXELS),se=It.getParameter(W.UNPACK_SKIP_ROWS),bs=It.getParameter(W.UNPACK_SKIP_IMAGES);It.pixelStorei(W.UNPACK_ROW_LENGTH,Fe.width),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe.height),It.pixelStorei(W.UNPACK_SKIP_PIXELS,Wt),It.pixelStorei(W.UNPACK_SKIP_ROWS,ne),It.pixelStorei(W.UNPACK_SKIP_IMAGES,ce);const oi=R.isDataArrayTexture||R.isData3DTexture,Si=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const fe=jt.get(R),Le=jt.get(H),jn=jt.get(fe.__renderTarget),Qe=jt.get(Le.__renderTarget);It.bindFramebuffer(W.READ_FRAMEBUFFER,jn.__webglFramebuffer),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let on=0;on<zt;on++)oi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,st,ce+on),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(H).__webglTexture,Ct,nn+on)),W.blitFramebuffer(Wt,ne,Wt+Xt,ne+wt,Pt,ge,Pt+Xt,ge+wt,W.DEPTH_BUFFER_BIT,W.NEAREST);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||jt.has(R)){const fe=jt.get(R),Le=jt.get(H);It.bindFramebuffer(W.READ_FRAMEBUFFER,k),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,it);for(let jn=0;jn<zt;jn++)oi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fe.__webglTexture,st,ce+jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fe.__webglTexture,st),Si?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Le.__webglTexture,Ct,nn+jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Le.__webglTexture,Ct),st!==0?W.blitFramebuffer(Wt,ne,Wt+Xt,ne+wt,Pt,ge,Pt+Xt,ge+wt,W.COLOR_BUFFER_BIT,W.NEAREST):Si?W.copyTexSubImage3D(Yt,Ct,Pt,ge,nn+jn,Wt,ne,Xt,wt):W.copyTexSubImage2D(Yt,Ct,Pt,ge,Wt,ne,Xt,wt);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Si?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Yt,Ct,Pt,ge,nn,Xt,wt,zt,Ae,an,Fe.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Yt,Ct,Pt,ge,nn,Xt,wt,zt,Ae,Fe.data):W.texSubImage3D(Yt,Ct,Pt,ge,nn,Xt,wt,zt,Ae,an,Fe):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,Pt,ge,Xt,wt,Ae,an,Fe.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,Pt,ge,Fe.width,Fe.height,Ae,Fe.data):W.texSubImage2D(W.TEXTURE_2D,Ct,Pt,ge,Xt,wt,Ae,an,Fe);It.pixelStorei(W.UNPACK_ROW_LENGTH,bn),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce),It.pixelStorei(W.UNPACK_SKIP_PIXELS,da),It.pixelStorei(W.UNPACK_SKIP_ROWS,se),It.pixelStorei(W.UNPACK_SKIP_IMAGES,bs),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Yt),It.unbindTexture()},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){B=0,V=0,ut=null,It.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(e),i.unpackColorSpace=Re._getUnpackColorSpace()}}const nx=5,oS={rice:[1.42,.62,.9],strawberry:[1.08,.9,.86],bear:[1.28,.72,.96],cream:[1.36,.72,.94]},c3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function _l(o,e,i,r=nx){const u=r+1;return o+u*(e+u*i)}function f3(o,e,i,r){const u=o*Math.sqrt(Math.max(0,1-e*e/2-i*i/2+e*e*i*i/3)),f=e*Math.sqrt(Math.max(0,1-i*i/2-o*o/2+i*i*o*o/3)),h=i*Math.sqrt(Math.max(0,1-o*o/2-e*e/2+o*o*e*e/3));return[u*r[0],r[1]*(f+1)+.04,h*r[2]]}function ix(o,e,i,r,u="rice"){const f=f3(o,e,i,[1,1,1]),h=f[0],d=f[1]-1.04,_=f[2];if(u==="strawberry"){const m=.62+.38*((d+1)/2);return[h*r[0]*m,(d+1)*r[1]+.04,_*r[2]*m]}if(u==="bear"){const m=Math.exp(-(((h-.58)/.2)**2))+Math.exp(-(((h+.58)/.2)**2));return[h*r[0],(d+1+.22*m*((d+1)/2)**6)*r[1]+.04,_*r[2]]}return[(o*.7+h*.3)*r[0],(e*.7+d*.3+1)*r[1]+.04,(i*.7+_*.3)*r[2]]}function vl(o,e,i,r,u){e*=3,i*=3,r*=3,u*=3;const f=o[i]-o[e],h=o[i+1]-o[e+1],d=o[i+2]-o[e+2],_=o[r]-o[e],m=o[r+1]-o[e+1],M=o[r+2]-o[e+2],g=o[u]-o[e],x=o[u+1]-o[e+1],E=o[u+2]-o[e+2];return(f*(m*E-M*x)+h*(M*g-_*E)+d*(_*x-m*g))/6}function ax(o="rice",e=nx){const i=oS[o]??oS.rice,r=e+1,u=r**3,f=new Float64Array(u*3),h=new Float64Array(u*3),d=new Float64Array(u).fill(1);for(let D=0;D<r;D+=1)for(let v=0;v<r;v+=1)for(let S=0;S<r;S+=1){const C=_l(S,v,D,e),O=[2*S/e-1,2*v/e-1,2*D/e-1];h.set(O,C*3),f.set(ix(...O,i,o),C*3)}const _=Math.min(...Array.from({length:u},(D,v)=>f[v*3+1]));for(let D=0;D<u;D+=1)f[D*3+1]<_+i[1]*.16&&(d[D]=0);const m=[],M=[],g=new Set,x=(D,v)=>g.add([D,v].sort((S,C)=>S-C).join(","));for(let D=0;D<e;D+=1)for(let v=0;v<e;v+=1)for(let S=0;S<e;S+=1)for(const C of c3){const O=[S,v,D],w=[_l(...O,e)];for(const y of C)O[y]+=1,w.push(_l(...O,e));let I=vl(f,...w);const P=vl(h,...w);if(I*P<=0)throw new Error("Folded squishy tetrahedron");if(I<0&&([w[1],w[2]]=[w[2],w[1]],I=-I),!Number.isFinite(I)||I<1e-7)throw new Error("Degenerate squishy tetrahedron");m.push(...w),M.push(I);for(let y=0;y<4;y+=1)for(let N=y+1;N<4;N+=1)x(w[y],w[N])}const E=Uint16Array.from([...g].flatMap(D=>D.split(",").map(Number))),b=new Float64Array(E.length/2);for(let D=0;D<b.length;D+=1){const v=E[D*2]*3,S=E[D*2+1]*3;b[D]=Math.hypot(f[v]-f[S],f[v+1]-f[S+1],f[v+2]-f[S+2])}return{rest:f,logical:h,inverseMass:d,tets:Uint16Array.from(m),volumes:Float64Array.from(M),edges:E,lengths:b,cells:e,radii:i,shape:o}}function h3(o,e=30){const i=[],r=[],u=[],f=[],h=[],d=[0],_=new Map,{cells:m}=o,M=g=>{const x=g.map(w=>Math.round(w*e)).join(","),E=_.get(x);if(E!==void 0)return E;const b=i.length/3;_.set(x,b),i.push(...ix(...g,o.radii,o.shape)),r.push(...g);const D=g.map(w=>(w+1)*m/2),v=D.map(w=>Math.min(m-1,Math.floor(w))),S=D.map((w,I)=>w-v[I]),C=[0,1,2].sort((w,I)=>S[I]-S[w]),O=[...v];f.push(_l(...O,m));for(const w of C)O[w]+=1,f.push(_l(...O,m));return h.push(1-S[C[0]],S[C[0]]-S[C[1]],S[C[1]]-S[C[2]],S[C[2]]),d.push(f.length),b};for(let g=0;g<3;g+=1){const x=[0,1,2].filter(E=>E!==g);for(const E of[-1,1]){const b=[];for(let D=0;D<=e;D+=1)for(let v=0;v<=e;v+=1){const S=[0,0,0];S[g]=E,S[x[0]]=v*2/e-1,S[x[1]]=D*2/e-1,b.push(M(S))}for(let D=0;D<e;D+=1)for(let v=0;v<e;v+=1){const S=b[v+(e+1)*D],C=b[v+1+(e+1)*D],O=b[v+(e+1)*(D+1)],w=b[v+1+(e+1)*(D+1)];(g===1?-1:1)*E>0?u.push(S,C,O,C,w,O):u.push(S,O,C,C,O,w)}}}return{rest:Float32Array.from(i),logical:Float32Array.from(r),indices:Uint16Array.from(u),nodes:Uint16Array.from(f),weights:Float64Array.from(h),offsets:Uint32Array.from(d)}}function d3(o,e,i,r){for(let u=0;u<i.rest.length/3;u+=1)for(let f=0;f<3;f+=1){let h=0;for(let d=i.offsets[u];d<i.offsets[u+1];d+=1){const _=i.nodes[d]*3+f;h+=i.weights[d]*(e[_]-o.rest[_])}r[u*3+f]=i.rest[u*3+f]+h}}function p3(o,e,i,r){let u=0;for(let f=0;f<i.nodes.length;f+=1){const h=i.nodes[f];u+=i.weights[f]*((o.rest[h*3]-e[h*3])*r[0]+(o.rest[h*3+1]-e[h*3+1])*r[1]+(o.rest[h*3+2]-e[h*3+2])*r[2])}return u}const yn=1/120,Kn={edgeCompliance:18e-6,volumeCompliance:4e-6,tetherCompliance:18e-5,contactCompliance:18e-6,compressibility:.18,creepTau:.08,idleCreepTau:9,memoryFraction:.92,plasticLimitFactor:.5,spreadGain:.42,spreadLimitFactor:.3,floorY:.035,barrierFraction:.3,contactDepth:.58,sustainDepth:.55};class m3{constructor(e){this.cage=ax(e),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=new Float64Array(this.positions.length),this.previousMemory=this.memory.slice(),this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=new Float64Array(this.edgeTargets.length),this.volumeLambda=new Float64Array(this.volumeTargets.length),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.spreadAmount=new Float64Array(this.cage.inverseMass.length),this.spreadDirection=new Float64Array(this.cage.inverseMass.length*2),this.contact=null,this.time=0,this.safetyBackoffs=0,this.plasticWork=0}reset(){this.positions.set(this.cage.rest),this.previous.set(this.positions),this.velocity.fill(0),this.memory.fill(0),this.spreadAmount.fill(0),this.spreadDirection.fill(0),this.contact=null,this.time=0,this.safetyBackoffs=0,this.plasticWork=0}setContact(e){if(!e){this.contact=null;return}const i=Math.hypot(...e.normal);if(!Number.isFinite(i)||i<.5){this.contact=null;return}this.contact={point:[...e.point],normal:e.normal.map(r=>r/i),intensity:Math.max(0,Math.min(1,e.intensity)),sustain:Math.max(0,Math.min(1,e.sustain??0))}}step(){const{rest:e,inverseMass:i,edges:r,tets:u,volumes:f}=this.cage,h=this.positions,d=this.previous,_=Math.exp(-7.5*yn),m=1-Math.exp(-yn/Kn.creepTau),M=1-Math.exp(-yn/Kn.idleCreepTau),g=this.contact;d.set(h),this.previousMemory.set(this.memory),this.time+=yn;const x=g?m:M,E=Math.min(...this.cage.radii)*Kn.plasticLimitFactor;let b=0;for(let v=0;v<h.length;v+=3){for(let C=0;C<3;C+=1){const w=(Kn.memoryFraction*(h[v+C]-e[v+C])-this.memory[v+C])*x;this.memory[v+C]+=w,b+=Math.abs(w)}const S=Math.hypot(this.memory[v],this.memory[v+1],this.memory[v+2]);if(S>E){const C=E/S;this.memory[v]*=C,this.memory[v+1]*=C,this.memory[v+2]*=C}}if(g){const v=Math.min(...this.cage.radii)*Kn.spreadLimitFactor,S=Kn.spreadGain*(1+.6*g.sustain),C=1-Math.exp(-1.6*yn);for(let O=0;O<i.length;O+=1){if(!i[O])continue;const w=O*3,I=e[w]-g.point[0],P=e[w+2]-g.point[2],y=Math.hypot(I,P);if(y<1e-6)continue;const N=this.influence[O];if(N<.02)continue;const $=(h[w]-e[w])*g.normal[0]+(h[w+1]-e[w+1])*g.normal[1]+(h[w+2]-e[w+2])*g.normal[2],X=Math.min(v,Math.max(0,-$)*S*N);this.spreadDirection[O*2]=I/y,this.spreadDirection[O*2+1]=P/y,X>this.spreadAmount[O]&&(this.spreadAmount[O]+=(X-this.spreadAmount[O])*C)}}this.plasticWork+=b;for(let v=0;v<h.length;v+=1)this.targets[v]=e[v]+this.memory[v],h[v]+=this.velocity[v]*_*yn;for(let v=0;v<i.length;v+=1){const S=this.spreadAmount[v];S<=0||(this.targets[v*3]+=this.spreadDirection[v*2]*S,this.targets[v*3+2]+=this.spreadDirection[v*2+1]*S)}for(let v=0;v<this.edgeTargets.length;v+=1){const S=r[v*2]*3,C=r[v*2+1]*3,O=this.targets;this.edgeTargets[v]=Math.hypot(O[S]-O[C],O[S+1]-O[C+1],O[S+2]-O[C+2])}for(let v=0;v<f.length;v+=1){const S=v*4,C=vl(this.targets,u[S],u[S+1],u[S+2],u[S+3]);this.volumeTargets[v]=Math.max(f[v]*.4,f[v]+(C-f[v])*Kn.compressibility)}if(g){const v=Math.min(...this.cage.radii)*(.65+.48*Math.sqrt(g.intensity))*(1+.22*g.sustain);for(let S=0;S<i.length;S+=1){const C=S*3,O=e[C]-g.point[0],w=e[C+1]-g.point[1],I=e[C+2]-g.point[2],P=Math.hypot(O,w,I);this.influence[S]=Math.exp(-2.5*P*P/(v*v))}}else this.influence.fill(0);this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let v=0;v<6;v+=1){this.solveEdges(),this.solveVolumes(!1);const C=1/(1+Kn.tetherCompliance/(yn*yn))/6;for(let O=0;O<i.length;O+=1){const w=O*3;if(!i[O]){h[w]=e[w],h[w+1]=e[w+1],h[w+2]=e[w+2];continue}for(let I=0;I<3;I+=1)h[w+I]+=(this.targets[w+I]-h[w+I])*C;if(g&&this.influence[O]>.012){const I=this.influence[O],P=Math.min(this.cage.radii[1]*.72,Math.min(...this.cage.radii)*1.5)*Kn.contactDepth*g.intensity*I*(1+Kn.sustainDepth*g.sustain),y=(h[w]-e[w])*g.normal[0]+(h[w+1]-e[w+1])*g.normal[1]+(h[w+2]-e[w+2])*g.normal[2],N=Math.min(0,-P-y)/(1+Kn.contactCompliance/(yn*yn*I));for(let $=0;$<3;$+=1)h[w+$]+=g.normal[$]*N}h[w+1]=Math.max(Kn.floorY,h[w+1])}this.solveVolumes(!0)}let D=!0;for(let v=0;v<f.length;v+=1){const S=v*4;if(vl(h,u[S],u[S+1],u[S+2],u[S+3])<f[v]*.17){D=!1;break}}for(let v=0;v<h.length;v+=1)if(!Number.isFinite(h[v])||Math.abs(h[v]-e[v])>2.5){D=!1;break}if(!D){h.set(d),this.velocity.fill(0),this.memory.set(this.previousMemory),this.safetyBackoffs+=1;return}for(let v=0;v<h.length;v+=1)this.velocity[v]=(h[v]-d[v])/yn}solveEdges(){const{edges:e,inverseMass:i}=this.cage,r=Kn.edgeCompliance/(yn*yn);for(let u=0;u<this.edgeTargets.length;u+=1){const f=e[u*2],h=e[u*2+1],d=f*3,_=h*3,m=i[f]+i[h];if(!m)continue;const M=this.positions[d]-this.positions[_],g=this.positions[d+1]-this.positions[_+1],x=this.positions[d+2]-this.positions[_+2],E=Math.hypot(M,g,x);if(E<1e-8)continue;const b=(-(E-this.edgeTargets[u])-r*this.edgeLambda[u])/(m+r);this.edgeLambda[u]+=b;const D=b/E;this.positions[d]+=M*D*i[f],this.positions[d+1]+=g*D*i[f],this.positions[d+2]+=x*D*i[f],this.positions[_]-=M*D*i[h],this.positions[_+1]-=g*D*i[h],this.positions[_+2]-=x*D*i[h]}}solveVolumes(e){const{tets:i,volumes:r,inverseMass:u}=this.cage,f=e?0:Kn.volumeCompliance/(yn*yn);for(let h=0;h<r.length;h+=1){const d=h*4,_=i[d],m=i[d+1],M=i[d+2],g=i[d+3],x=vl(this.positions,_,m,M,g),E=e?r[h]*Kn.barrierFraction:this.volumeTargets[h];if(e&&x>=E)continue;const b=_*3,D=m*3,v=M*3,S=g*3,C=this.positions[D]-this.positions[b],O=this.positions[D+1]-this.positions[b+1],w=this.positions[D+2]-this.positions[b+2],I=this.positions[v]-this.positions[b],P=this.positions[v+1]-this.positions[b+1],y=this.positions[v+2]-this.positions[b+2],N=this.positions[S]-this.positions[b],$=this.positions[S+1]-this.positions[b+1],X=this.positions[S+2]-this.positions[b+2],q=1/(6*r[h]),j=this.gradient;j[3]=(P*X-y*$)*q,j[4]=(y*N-I*X)*q,j[5]=(I*$-P*N)*q,j[6]=($*w-X*O)*q,j[7]=(X*C-N*w)*q,j[8]=(N*O-$*C)*q,j[9]=(O*y-w*P)*q,j[10]=(w*I-C*y)*q,j[11]=(C*P-O*I)*q;for(let B=0;B<3;B+=1)j[B]=-j[3+B]-j[6+B]-j[9+B];let ht=f;for(let B=0;B<4;B+=1){const V=u[i[d+B]];ht+=V*(j[B*3]**2+j[B*3+1]**2+j[B*3+2]**2)}if(ht<1e-12)continue;const k=e?0:this.volumeLambda[h],it=(-(x-E)/r[h]-f*k)/ht;e||(this.volumeLambda[h]+=it);for(let B=0;B<4;B+=1){const V=u[i[d+B]],ut=i[d+B]*3;this.positions[ut]+=V*it*j[B*3],this.positions[ut+1]+=V*it*j[B*3+1],this.positions[ut+2]+=V*it*j[B*3+2]}}}maxDisplacement(){let e=0;for(let i=0;i<this.positions.length;i+=3)e=Math.max(e,Math.hypot(this.positions[i]-this.cage.rest[i],this.positions[i+1]-this.cage.rest[i+1],this.positions[i+2]-this.cage.rest[i+2]));return e}}const lS=8,uS=0,cn={barycentric:new lt,vertexA:new lt,vertexB:new lt,vertexC:new lt};function Uc(o,e,i){return Math.min(i,Math.max(e,o))}function g3(o){return o==="strawberry"?"strawberry":o==="bear"?"bear":o==="cream-bun"?"cream":"rice"}function _3(o){return(1-(1-Uc(o/.85,0,1))**2)*.88}function v3(o){const e=Uc((o-1)/5,0,1);return e*e*(3-2*e)}function S3(o){return new lT({color:o,roughness:.76,metalness:0,clearcoat:.12,clearcoatRoughness:.7})}class x3{constructor(e,i){this.canvas=e,this.shape=i,this.shapeId=g3(i.id),this.cage=ax(this.shapeId),this.surface=h3(this.cage,30),this.body=new m3(this.shapeId),this.pointer={active:!1,position:new lt,normal:new lt(0,1,0),pressure:0,moved:0},this.lastContact=null,this.accumulator=0,this.holdTime=0,this.indentation=0,this.contactCount=0,this.raycaster=new mT,this.ndc=new ye,this.scene=new YE,this.camera=new ki(32,1,.1,40),this.camera.position.set(0,5.6,3.9),this.camera.lookAt(0,.72,0),this.renderer=new u3({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=_i,this.renderer.toneMapping=Lp,this.renderer.toneMappingExposure=1.08,this.renderer.setClearColor(0,0),this.world=new pl,this.scene.add(this.world),this.addLights(),this.createMeshes(),this.reset()}addLights(){this.scene.add(new fT(16775405,6582413,1.1));const e=new Iv(16774367,3.4);e.position.set(-3.6,6.5,2.8),this.scene.add(e);const i=new Iv(14477567,.8);i.position.set(3,3.2,4),this.scene.add(i)}createMeshes(){const e=new za;e.setAttribute("position",new Ia(this.surface.rest.slice(),3)),e.setIndex(new Ia(this.surface.indices,1)),e.computeVertexNormals(),this.referenceNormals=e.getAttribute("normal").array.slice(),this.doughMaterial=S3(this.shape.color),this.doughMesh=new ua(e,this.doughMaterial),this.doughMesh.castShadow=!0,this.doughMesh.receiveShadow=!0,this.world.add(this.doughMesh),this.tableMaterial=new GS({color:16118251,roughness:1,metalness:0}),this.table=new ua(new Cl(16,16),this.tableMaterial),this.table.rotation.x=-Math.PI/2,this.table.position.y=uS,this.table.receiveShadow=!0,this.world.add(this.table),this.shadow=new ua(new qp(1,64),new IS({color:3944503,transparent:!0,opacity:.18,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(0,uS+.008,0),this.shadow.scale.set(1.55,.7,1),this.world.add(this.shadow)}setTheme(e){this.tableMaterial.color.set(e?0:16118251),this.shadow.material.opacity=e?.45:.18}setShape(e){this.shape=e,this.doughMaterial.color.set(e.color)}reset(){this.body.reset(),this.pointer.active=!1,this.pointer.pressure=0,this.pointer.moved=0,this.lastContact=null,this.accumulator=0,this.holdTime=0,this.indentation=0,this.contactCount=0,this.refreshSurface()}resize(e,i){this.camera.aspect=e/Math.max(i,1),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i,!1)}projectPointer(e,i){const r=this.canvas.getBoundingClientRect();this.ndc.x=(e-r.left)/Math.max(r.width,1)*2-1,this.ndc.y=-((i-r.top)/Math.max(r.height,1))*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);const u=this.raycaster.intersectObject(this.doughMesh,!1)[0];if(!u?.face)return null;const{a:f,b:h,c:d}=u.face,_=this.doughMesh.geometry.getAttribute("position");cn.vertexA.fromBufferAttribute(_,f),cn.vertexB.fromBufferAttribute(_,h),cn.vertexC.fromBufferAttribute(_,d),Ni.getBarycoord(u.point,cn.vertexA,cn.vertexB,cn.vertexC,cn.barycentric);const m=[0,0,0];for(let g=0;g<3;g+=1)m[g]=this.surface.rest[f*3+g]*cn.barycentric.x+this.surface.rest[h*3+g]*cn.barycentric.y+this.surface.rest[d*3+g]*cn.barycentric.z;const M=new lt(this.referenceNormals[f*3]*cn.barycentric.x+this.referenceNormals[h*3]*cn.barycentric.y+this.referenceNormals[d*3]*cn.barycentric.z,this.referenceNormals[f*3+1]*cn.barycentric.x+this.referenceNormals[h*3+1]*cn.barycentric.y+this.referenceNormals[d*3+1]*cn.barycentric.z,this.referenceNormals[f*3+2]*cn.barycentric.x+this.referenceNormals[h*3+2]*cn.barycentric.y+this.referenceNormals[d*3+2]*cn.barycentric.z).normalize();return{point:m,normal:M.toArray(),world:u.point.clone(),surfacePoint:{nodes:[f,h,d],weights:[cn.barycentric.x,cn.barycentric.y,cn.barycentric.z]}}}pointerDown(e,i){const r=this.projectPointer(e,i);return r?(this.pointer.active=!0,this.pointer.position.copy(r.world),this.pointer.normal.fromArray(r.normal),this.pointer.pressure=0,this.pointer.moved=0,this.holdTime=0,this.lastContact=r,!0):!1}pointerMove(e,i){if(!this.pointer.active)return;const r=this.projectPointer(e,i);r&&(this.pointer.moved+=r.world.distanceTo(this.pointer.position),this.pointer.position.copy(r.world),this.pointer.normal.lerp(new lt().fromArray(r.normal),.25).normalize(),this.lastContact=r)}pointerUp(){this.pointer.active&&(this.pointer.active=!1,this.body.setContact(null))}update(e){const i=Uc(Number.isFinite(e)?e:yn,0,.1);this.accumulator+=i;let r=0;for(;this.accumulator>=yn&&r<lS;)this.step(),this.accumulator-=yn,r+=1;r===lS&&(this.accumulator=0),this.refreshSurface(),this.renderer.render(this.scene,this.camera)}step(){this.pointer.active?(this.holdTime+=yn,this.pointer.pressure=_3(this.holdTime),this.body.setContact({point:this.lastContact.point,normal:this.pointer.normal.toArray(),intensity:this.pointer.pressure,sustain:v3(this.holdTime)})):(this.pointer.pressure=0,this.body.setContact(null)),this.body.step()}refreshSurface(){const e=this.doughMesh.geometry.getAttribute("position");d3(this.cage,this.body.positions,this.surface,e.array),e.needsUpdate=!0,this.doughMesh.geometry.computeVertexNormals(),this.updateDataset()}updateDataset(){if(this.lastContact){const e=this.doughMesh.geometry.getAttribute("position").array;this.indentation=Uc(p3(this.surface,e,this.lastContact.surfacePoint,this.pointer.normal.toArray()),0,.7)}else this.indentation*=.999;this.contactCount=this.body.influence.filter(e=>e>.012).length,this.canvas.dataset.engine="squishy-lab XPBD volume cage",this.canvas.dataset.phase=this.pointer.active?"pressing":this.indentation>.02?"deformed":"idle",this.canvas.dataset.holdTime=this.holdTime.toFixed(3),this.canvas.dataset.pressure=this.pointer.pressure.toFixed(3),this.canvas.dataset.indentation=this.indentation.toFixed(3),this.canvas.dataset.contactCount=String(this.contactCount)}dispose(){this.doughMesh.geometry.dispose(),this.doughMaterial.dispose(),this.table.geometry.dispose(),this.tableMaterial.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.renderer.dispose()}}const vc=[{id:"rice-cake",emoji:"🍘",name:{zh:"脆米团",en:"Rice puff"},note:{zh:"轻轻一捏，先脆后软。",en:"Crisp first, soft after."},color:"#f3ba65",colorDark:"#b7683c",highlight:"#fff1c9",face:"·ᴗ·"},{id:"strawberry",emoji:"🍓",name:{zh:"草莓软糖",en:"Berry gummy"},note:{zh:"圆滚滚的果香外壳。",en:"A round berry shell."},color:"#f7837c",colorDark:"#9d3f56",highlight:"#ffd6b7",face:"˶ᵔ ᵕ ᵔ˶"},{id:"bear",emoji:"🐻",name:{zh:"焦糖小熊",en:"Caramel bear"},note:{zh:"耳朵会随着压力摇晃。",en:"Its ears wobble with pressure."},color:"#c98158",colorDark:"#704239",highlight:"#f7d59f",face:"ᵔᴥᵔ"},{id:"cream-bun",emoji:"🥯",name:{zh:"奶油圈圈",en:"Cream ring"},note:{zh:"软软的中心正在回弹。",en:"The soft center bounces back."},color:"#d9a77b",colorDark:"#765047",highlight:"#fff0c9",face:"◡̈"}],M3={zh:{language:"中文",languageAction:"切换到英文",eyebrow:"一个小小的触感实验",title:"脆皮捏捏",subtitle:"长按，让面团在指尖下慢慢下陷。",stageLabel:"脆皮捏捏互动区",stageHint:"长按并拖动，放开后保留部分形变",reset:"复原",theme:"夜间模式",sound:"声音",fullscreen:"全屏",collection:"选择一个捏捏",collectionNote:"每一种都有自己的脆响和回弹手感。",status:{idle:"等你来捏",pressing:"正在下陷",cracked:"正在下陷",released:"形变保留"},pressure:"压力",count:"捏捏次数",instruction:"按住主体，面团会随着时间逐渐下陷。",made:"一款本地运行的小实验",footer:"Crispy Squishy / 2026"},en:{language:"EN",languageAction:"Switch to Chinese",eyebrow:"A tiny tactile experiment",title:"Crispy Squishy",subtitle:"Hold it down and let the dough slowly sink under your finger.",stageLabel:"Crispy squishy play area",stageHint:"Press and drag. Part of the shape stays deformed.",reset:"Reset",theme:"Night mode",sound:"Sound",fullscreen:"Fullscreen",collection:"Choose a squishy",collectionNote:"Each one has its own crunch and bounce.",status:{idle:"Ready to squish",pressing:"Sinking under pressure",cracked:"Sinking under pressure",released:"The shape stays"},pressure:"Pressure",count:"Squeezes",instruction:"Hold the body and let the dough slowly deform.",made:"A small local experiment",footer:"Crispy Squishy / 2026"}};function y3(){return new URLSearchParams(window.location.search).get("lang")==="en"?"en":"zh"}function Sc({name:o}){const e={moon:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",sun:"M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",volume:"M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",mute:"M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",fullscreen:"M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",arrow:"M5 12h14m-6-6 6 6-6 6",rotate:"M20 11a8 8 0 1 0 1 4m-1-10v6h-6",soundWave:"M4 10v4m4-7v10m4-13v16m4-13v10m4-7v4"};return pn.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:pn.jsx("path",{d:e[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}function E3(){const[o,e]=Ke.useState(y3),[i,r]=Ke.useState(vc[0].id),[u,f]=Ke.useState("idle"),[h,d]=Ke.useState(0),[_,m]=Ke.useState(!1),[M,g]=Ke.useState(!0),[x,E]=Ke.useState(!1),b=Ke.useRef(null),D=Ke.useRef(null),v=Ke.useRef(null),S=Ke.useRef(null),C=Ke.useRef(null),O=Ke.useRef(M),w=Ke.useRef(!1),I=Ke.useRef(null),P=M3[o],y=vc.find(Y=>Y.id===i)??vc[0],N=Ke.useCallback(Y=>{if(!O.current)return;const gt=window.AudioContext||window.webkitAudioContext;if(!gt)return;C.current||(C.current=new gt);const Rt=C.current,Kt=Rt.createOscillator(),U=Rt.createGain(),K=Rt.currentTime;Kt.type=Y==="crack"?"square":"sine",Kt.frequency.setValueAtTime(Y==="crack"?120:210,K),Kt.frequency.exponentialRampToValueAtTime(Y==="crack"?52:150,K+.12),U.gain.setValueAtTime(Y==="crack"?.045:.018,K),U.gain.exponentialRampToValueAtTime(.001,K+.14),Kt.connect(U),U.connect(Rt.destination),Kt.start(K),Kt.stop(K+.16)},[]);Ke.useEffect(()=>{O.current=M},[M]);const $=Ke.useCallback((Y,gt)=>({x:Y,y:gt}),[]),X=Ke.useCallback((Y,gt)=>{window.clearTimeout(S.current);const Rt=$(Y,gt);return v.current?.pointerDown(Rt.x,Rt.y)?(w.current=!0,E(!0),f("pressing"),d(0),N("press"),!0):!1},[$,N]),q=Ke.useCallback((Y,gt)=>{const Rt=$(Y,gt);v.current?.pointerMove(Rt.x,Rt.y),d(Math.round((v.current?.pointer.pressure??0)*100))},[$]),j=Ke.useCallback(()=>{w.current&&(v.current?.pointerUp(),w.current=!1,E(!1),f("released"),S.current=window.setTimeout(()=>{f("idle"),d(0)},760))},[x]),ht=Ke.useCallback(()=>{window.clearTimeout(S.current),v.current?.reset(),w.current=!1,f("idle"),d(0)},[]),k=Y=>{I.current=Y.pointerId,Y.currentTarget.setPointerCapture(Y.pointerId),X(Y.clientX,Y.clientY)},it=Y=>{!w.current||I.current!==Y.pointerId||q(Y.clientX,Y.clientY)},B=Y=>{I.current===Y.pointerId&&(I.current=null,j())},V=Y=>{(Y.key===" "||Y.key==="Enter")&&!x&&(Y.preventDefault(),X(window.innerWidth/2,window.innerHeight/2))},ut=Y=>{(Y.key===" "||Y.key==="Enter")&&(Y.preventDefault(),j())},at=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return Ke.useEffect(()=>{const Y=D.current,gt=b.current;if(!Y||!gt)return;const Rt=new x3(Y,y);Rt.setTheme(_),v.current=Rt;const Kt=()=>{const Mt=gt.getBoundingClientRect();Rt.resize(Mt.width,Mt.height)},U=new ResizeObserver(Kt);U.observe(gt),Kt();let K,St=performance.now();const yt=Mt=>{const Bt=Math.min(.032,(Mt-St)/1e3);St=Mt,Rt.update(Bt),K=requestAnimationFrame(yt)};return K=requestAnimationFrame(yt),()=>{cancelAnimationFrame(K),U.disconnect(),Rt.dispose(),v.current===Rt&&(v.current=null)}},[y]),Ke.useEffect(()=>{v.current?.setTheme(_)},[_]),Ke.useEffect(()=>()=>window.clearTimeout(S.current),[]),pn.jsxs("main",{className:`app-shell ${_?"is-dark":""}`,children:[pn.jsx("section",{ref:b,className:`stage-shell status-${u}`,children:pn.jsx("canvas",{ref:D,className:"stage-surface simulation-canvas",role:"button",tabIndex:"0","aria-label":`${P.stageLabel} · ${P.stageHint}`,onPointerDown:k,onPointerMove:it,onPointerUp:B,onPointerCancel:B,onKeyDown:V,onKeyUp:ut})}),pn.jsxs("nav",{className:"options-bar","aria-label":P.collection,children:[pn.jsx("div",{className:"shape-picker",role:"list",children:vc.map(Y=>pn.jsx("button",{className:`shape-option ${Y.id===i?"is-selected":""}`,type:"button",onClick:()=>{r(Y.id),ht()},"aria-label":Y.name[o],"aria-pressed":Y.id===i,children:pn.jsx("span",{className:`mini-squishy mini-${Y.id}`,style:{"--shape-color":Y.color,"--shape-dark":Y.colorDark},children:pn.jsx("i",{children:Y.emoji})})},Y.id))}),pn.jsxs("div",{className:"option-actions",children:[pn.jsx("button",{className:"icon-button",type:"button",onClick:()=>m(Y=>!Y),"aria-label":P.theme,"aria-pressed":_,children:pn.jsx(Sc,{name:_?"sun":"moon"})}),pn.jsx("button",{className:"icon-button",type:"button",onClick:()=>g(Y=>!Y),"aria-label":P.sound,"aria-pressed":M,children:pn.jsx(Sc,{name:M?"volume":"mute"})}),pn.jsx("button",{className:"icon-button",type:"button",onClick:ht,"aria-label":P.reset,children:pn.jsx(Sc,{name:"rotate"})}),pn.jsx("button",{className:"icon-button",type:"button",onClick:at,"aria-label":P.fullscreen,children:pn.jsx(Sc,{name:"fullscreen"})})]})]})]})}Wy.createRoot(document.getElementById("root")).render(pn.jsx(Ke.StrictMode,{children:pn.jsx(E3,{})}));
