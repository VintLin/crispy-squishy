(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Ed={exports:{}},vl={};var bv;function m1(){if(bv)return vl;bv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return vl.Fragment=t,vl.jsx=i,vl.jsxs=i,vl}var Tv;function g1(){return Tv||(Tv=1,Ed.exports=m1()),Ed.exports}var Mt=g1(),bd={exports:{}},ce={};var Av;function _1(){if(Av)return ce;Av=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,_={};function T(U,Z,pt){this.props=U,this.context=Z,this.refs=_,this.updater=pt||C}T.prototype.isReactComponent={},T.prototype.setState=function(U,Z){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Z,"setState")},T.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function O(){}O.prototype=T.prototype;function A(U,Z,pt){this.props=U,this.context=Z,this.refs=_,this.updater=pt||C}var L=A.prototype=new O;L.constructor=A,M(L,T.prototype),L.isPureReactComponent=!0;var P=Array.isArray;function E(){}var R={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function F(U,Z,pt){var yt=pt.ref;return{$$typeof:o,type:U,key:Z,ref:yt!==void 0?yt:null,props:pt}}function V(U,Z){return F(U.type,Z,U.props)}function J(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function k(U){var Z={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pt){return Z[pt]})}var z=/\/+/g;function K(U,Z){return typeof U=="object"&&U!==null&&U.key!=null?k(""+U.key):Z.toString(36)}function Y(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(E,E):(U.status="pending",U.then(function(Z){U.status==="pending"&&(U.status="fulfilled",U.value=Z)},function(Z){U.status==="pending"&&(U.status="rejected",U.reason=Z)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function X(U,Z,pt,yt,Et){var It=typeof U;(It==="undefined"||It==="boolean")&&(U=null);var jt=!1;if(U===null)jt=!0;else switch(It){case"bigint":case"string":case"number":jt=!0;break;case"object":switch(U.$$typeof){case o:case t:jt=!0;break;case v:return jt=U._init,X(jt(U._payload),Z,pt,yt,Et)}}if(jt)return Et=Et(U),jt=yt===""?"."+K(U,0):yt,P(Et)?(pt="",jt!=null&&(pt=jt.replace(z,"$&/")+"/"),X(Et,Z,pt,"",function(le){return le})):Et!=null&&(J(Et)&&(Et=V(Et,pt+(Et.key==null||U&&U.key===Et.key?"":(""+Et.key).replace(z,"$&/")+"/")+jt)),Z.push(Et)),1;jt=0;var bt=yt===""?".":yt+":";if(P(U))for(var zt=0;zt<U.length;zt++)yt=U[zt],It=bt+K(yt,zt),jt+=X(yt,Z,pt,It,Et);else if(zt=b(U),typeof zt=="function")for(U=zt.call(U),zt=0;!(yt=U.next()).done;)yt=yt.value,It=bt+K(yt,zt++),jt+=X(yt,Z,pt,It,Et);else if(It==="object"){if(typeof U.then=="function")return X(Y(U),Z,pt,yt,Et);throw Z=String(U),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return jt}function ct(U,Z,pt){if(U==null)return U;var yt=[],Et=0;return X(U,yt,"","",function(It){return Z.call(pt,It,Et++)}),yt}function nt(U){if(U._status===-1){var Z=U._result,pt=Z();pt.then(function(yt){(U._status===0||U._status===-1)&&(U._status=1,U._result=yt,pt.status===void 0&&(pt.status="fulfilled",pt.value=yt))},function(yt){(U._status===0||U._status===-1)&&(U._status=2,U._result=yt,pt.status===void 0&&(pt.status="rejected",pt.reason=yt))}),U._status===-1&&(U._status=0,U._result=pt)}if(U._status===1)return U._result.default;throw U._result}var ut=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function xt(U){var Z=R.T,pt={};pt.types=Z!==null?Z.types:null,R.T=pt;try{var yt=U(),Et=R.S;Et!==null&&Et(pt,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(E,ut)}catch(It){ut(It)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),R.T=Z}}function Tt(U){var Z=R.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[U]:pt.indexOf(U)===-1&&pt.push(U)}else xt(Tt.bind(null,U))}var Ct={map:ct,forEach:function(U,Z,pt){ct(U,function(){Z.apply(this,arguments)},pt)},count:function(U){var Z=0;return ct(U,function(){Z++}),Z},toArray:function(U){return ct(U,function(Z){return Z})||[]},only:function(U){if(!J(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return ce.Activity=g,ce.Children=Ct,ce.Component=T,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=A,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,ce.__COMPILER_RUNTIME={__proto__:null,c:function(U){return R.H.useMemoCache(U)}},ce.addTransitionType=Tt,ce.cache=function(U){return function(){return U.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(U,Z,pt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var yt=M({},U.props),Et=U.key;if(Z!=null)for(It in Z.key!==void 0&&(Et=""+Z.key),Z)!G.call(Z,It)||It==="key"||It==="__self"||It==="__source"||It==="ref"&&Z.ref===void 0||(yt[It]=Z[It]);var It=arguments.length-2;if(It===1)yt.children=pt;else if(1<It){for(var jt=Array(It),bt=0;bt<It;bt++)jt[bt]=arguments[bt+2];yt.children=jt}return F(U.type,Et,yt)},ce.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},ce.createElement=function(U,Z,pt){var yt,Et={},It=null;if(Z!=null)for(yt in Z.key!==void 0&&(It=""+Z.key),Z)G.call(Z,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=Z[yt]);var jt=arguments.length-2;if(jt===1)Et.children=pt;else if(1<jt){for(var bt=Array(jt),zt=0;zt<jt;zt++)bt[zt]=arguments[zt+2];Et.children=bt}if(U&&U.defaultProps)for(yt in jt=U.defaultProps,jt)Et[yt]===void 0&&(Et[yt]=jt[yt]);return F(U,It,Et)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(U){return{$$typeof:d,render:U}},ce.isValidElement=J,ce.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:nt}},ce.memo=function(U,Z){return{$$typeof:m,type:U,compare:Z===void 0?null:Z}},ce.startTransition=xt,ce.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},ce.use=function(U){return R.H.use(U)},ce.useActionState=function(U,Z,pt){return R.H.useActionState(U,Z,pt)},ce.useCallback=function(U,Z){return R.H.useCallback(U,Z)},ce.useContext=function(U){return R.H.useContext(U)},ce.useDebugValue=function(){},ce.useDeferredValue=function(U,Z){return R.H.useDeferredValue(U,Z)},ce.useEffect=function(U,Z){return R.H.useEffect(U,Z)},ce.useEffectEvent=function(U){return R.H.useEffectEvent(U)},ce.useId=function(){return R.H.useId()},ce.useImperativeHandle=function(U,Z,pt){return R.H.useImperativeHandle(U,Z,pt)},ce.useInsertionEffect=function(U,Z){return R.H.useInsertionEffect(U,Z)},ce.useLayoutEffect=function(U,Z){return R.H.useLayoutEffect(U,Z)},ce.useMemo=function(U,Z){return R.H.useMemo(U,Z)},ce.useOptimistic=function(U,Z){return R.H.useOptimistic(U,Z)},ce.useReducer=function(U,Z,pt){return R.H.useReducer(U,Z,pt)},ce.useRef=function(U){return R.H.useRef(U)},ce.useState=function(U){return R.H.useState(U)},ce.useSyncExternalStore=function(U,Z,pt){return R.H.useSyncExternalStore(U,Z,pt)},ce.useTransition=function(){return R.H.useTransition()},ce.version="19.3.1",ce}var Rv;function Kp(){return Rv||(Rv=1,bd.exports=_1()),bd.exports}var mn=Kp(),Td={exports:{}},xl={},Ad={exports:{}},Rd={};var Cv;function v1(){return Cv||(Cv=1,(function(o){function t(Y,X){var ct=Y.length;Y.push(X);t:for(;0<ct;){var nt=ct-1>>>1,ut=Y[nt];if(0<l(ut,X))Y[nt]=X,Y[ct]=ut,ct=nt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var X=Y[0],ct=Y.pop();if(ct!==X){Y[0]=ct;t:for(var nt=0,ut=Y.length,xt=ut>>>1;nt<xt;){var Tt=2*(nt+1)-1,Ct=Y[Tt],U=Tt+1,Z=Y[U];if(0>l(Ct,ct))U<ut&&0>l(Z,Ct)?(Y[nt]=Z,Y[U]=ct,nt=U):(Y[nt]=Ct,Y[Tt]=ct,nt=Tt);else if(U<ut&&0>l(Z,ct))Y[nt]=Z,Y[U]=ct,nt=U;else break t}}return X}function l(Y,X){var ct=Y.sortIndex-X.sortIndex;return ct!==0?ct:Y.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,x=3,y=!1,b=!1,C=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function A(Y){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=Y)s(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=i(m)}}function L(Y){if(C=!1,A(Y),!b)if(i(p)!==null)b=!0,P||(P=!0,J());else{var X=i(m);X!==null&&K(L,X.startTime-Y)}}var P=!1,E=-1,R=5,G=-1;function F(){return M?!0:!(o.unstable_now()-G<R)}function V(){if(M=!1,P){var Y=o.unstable_now();G=Y;var X=!0;try{t:{b=!1,C&&(C=!1,T(E),E=-1),y=!0;var ct=x;try{e:{for(A(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&F());){var nt=g.callback;if(typeof nt=="function"){g.callback=null,x=g.priorityLevel;var ut=nt(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof ut=="function"){g.callback=ut,A(Y),X=!0;break e}g===i(p)&&s(p),A(Y)}else s(p);g=i(p)}if(g!==null)X=!0;else{var xt=i(m);xt!==null&&K(L,xt.startTime-Y),X=!1}}break t}finally{g=null,x=ct,y=!1}X=void 0}}finally{X?J():P=!1}}}var J;if(typeof O=="function")J=function(){O(V)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,z=k.port2;k.port1.onmessage=V,J=function(){z.postMessage(null)}}else J=function(){_(V,0)};function K(Y,X){E=_(function(){Y(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var X=3;break;default:X=x}var ct=x;x=X;try{return Y()}finally{x=ct}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Y,X){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ct=x;x=Y;try{return X()}finally{x=ct}},o.unstable_scheduleCallback=function(Y,X,ct){var nt=o.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?nt+ct:nt):ct=nt,Y){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=ct+ut,Y={id:v++,callback:X,priorityLevel:Y,startTime:ct,expirationTime:ut,sortIndex:-1},ct>nt?(Y.sortIndex=ct,t(m,Y),i(p)===null&&Y===i(m)&&(C?(T(E),E=-1):C=!0,K(L,ct-nt))):(Y.sortIndex=ut,t(p,Y),b||y||(b=!0,P||(P=!0,J()))),Y},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(Y){var X=x;return function(){var ct=x;x=X;try{return Y.apply(this,arguments)}finally{x=ct}}}})(Rd)),Rd}var wv;function x1(){return wv||(wv=1,Ad.exports=v1()),Ad.exports}var Cd={exports:{}},Hn={};var Dv;function S1(){if(Dv)return Hn;Dv=1;var o=Kp();function t(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:v,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(v){return{$$typeof:u,_reason:v}},Hn.createPortal=function(v,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(v,g,null,x)},Hn.flushSync=function(v){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=x,s.d.f()}},Hn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},Hn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Hn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var x=g.as,y=m(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:C}):x==="script"&&s.d.X(v,{crossOrigin:y,integrity:b,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Hn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},Hn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,y=m(x,g.crossOrigin);s.d.L(v,x,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Hn.preloadModule=function(v,g){if(typeof v=="string")if(g){var x=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},Hn.requestFormReset=function(v){s.d.r(v)},Hn.unstable_batchedUpdates=function(v,g){return v(g)},Hn.useFormState=function(v,g,x){return p.H.useFormState(v,g,x)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var Nv;function M1(){if(Nv)return Cd.exports;Nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Cd.exports=S1(),Cd.exports}var Uv;function y1(){if(Uv)return xl;Uv=1;var o=x1(),t=Kp(),i=M1();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,D=c.child;D;){if(D===a){S=!0,a=c,r=f;break}if(D===r){S=!0,r=c,a=f;break}D=D.sibling}if(!S){for(D=f.child;D;){if(D===a){S=!0,a=f,r=c;break}if(D===r){S=!0,r=f,a=c;break}D=D.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,c,f))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=x(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var _=null,T=null;function O(e,n,a){return e===a?!0:e===n?(_=e,!0):!1}function A(e,n,a){return e===a?(T=e,!1):e===n?(T!==null&&(_=e),!0):!1}function L(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,R=Symbol.for("react.element"),G=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),K=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),Tt=Symbol.for("react.legacy_hidden"),Ct=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function yt(e){return e===null||typeof e!="object"?null:(e=pt&&e[pt]||e["@@iterator"],typeof e=="function"?e:null)}var Et=Symbol.for("react.client.reference");function It(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Et?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case k:return"Profiler";case J:return"StrictMode";case X:return"Suspense";case ct:return"SuspenseList";case xt:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case K:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case nt:return n=e.displayName||null,n!==null?n:It(e.type)||"Memo";case ut:n=e._payload,e=e._init;try{return It(e(n))}catch{}}return null}var jt=Array.isArray,bt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},he=[],qe=-1;function we(e){return{current:e}}function Ue(e){0>qe||(e.current=he[qe],he[qe]=null,qe--)}function ne(e,n){qe++,he[qe]=e.current,e.current=n}var hn=we(null),tn=we(null),dn=we(null),Un=we(null);function Ln(e,n){switch(ne(dn,n),ne(tn,e),ne(hn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?L_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=L_(n),e=O_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ue(hn),ne(hn,e)}function Q(){Ue(hn),Ue(tn),Ue(dn)}function Vn(e){var n=e.memoizedState;n!==null&&(Yr._currentValue=n.memoizedState,ne(Un,e)),n=hn.current;var a=O_(n,e.type);n!==a&&(ne(tn,e),ne(hn,a))}function ze(e){tn.current===e&&(Ue(hn),Ue(tn)),Un.current===e&&(Ue(Un),Yr._currentValue=le)}var Ye,Ht;function Ze(e){if(Ye===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ye=n&&n[1]||"",Ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+e+Ht}var te=!1;function se(e,n){if(!e||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Vt){var j=Vt}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(Vt){j=Vt}vt=!1;try{var ot=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new e}finally{vt&&(ot!==void 0?Object.defineProperty(e.prototype,"props",ot):delete e.prototype.props)}}}else{try{throw Error()}catch(Vt){j=Vt}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Vt){if(Vt&&j&&typeof Vt.stack=="string")return[Vt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],D=f[1];if(S&&D){var B=S.split(`
`),tt=D.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<tt.length&&!tt[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===tt.length)for(r=B.length-1,c=tt.length-1;1<=r&&0<=c&&B[r]!==tt[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==tt[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==tt[c]){var lt=`
`+B[r].replace(" at new "," at ");return e.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",e.displayName)),lt}while(1<=r&&0<=c);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ze(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return Ze(e.type);case 16:return Ze("Lazy");case 13:return e.child!==n&&n!==null?Ze("Suspense Fallback"):Ze("Suspense");case 19:return Ze("SuspenseList");case 0:case 15:return se(e.type,!1);case 11:return se(e.type.render,!1);case 1:return se(e.type,!0);case 31:return Ze("Activity");case 30:return Ze("ViewTransition");default:return""}}function w(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var at=Object.prototype.hasOwnProperty,Rt=o.unstable_scheduleCallback,St=o.unstable_cancelCallback,Ut=o.unstable_shouldYield,Ft=o.unstable_requestPaint,ht=o.unstable_now,gt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,H=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Ot=o.unstable_IdlePriority,wt=o.log,Pt=o.unstable_setDisableYieldValue,Jt=null,ee=null;function At(e){if(typeof wt=="function"&&Pt(e),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(Jt,e)}catch{}}var qt=Math.clz32?Math.clz32:Oe,de=Math.log,kt=Math.LN2;function Oe(e){return e>>>=0,e===0?32:31-(de(e)/kt|0)|0}var nn=256,li=262144,Cs=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var D=r&134217727;return D!==0?(r=D&~f,r!==0?c=Oi(r):(S&=D,S!==0?c=Oi(S):a||(a=D&~e,a!==0&&(c=Oi(a))))):(D=r&~f,D!==0?c=Oi(D):S!==0?c=Oi(S):a||(a=r&~e,a!==0&&(c=Oi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Fa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function To(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-qt(a),c=1<<r;n|=e[r],a&=~c}return n}function da(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function or(){var e=Cs;return Cs<<=1,(Cs&62914560)===0&&(Cs=4194304),e}function lr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ba(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function cr(e,n,a,r,c,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var D=e.entanglements,B=e.expirationTimes,tt=e.hiddenUpdates;for(a=S&~a;0<a;){var lt=31-qt(a),vt=1<<lt;D[lt]=0,B[lt]=-1;var j=tt[lt];if(j!==null)for(tt[lt]=null,lt=0;lt<j.length;lt++){var ot=j[lt];ot!==null&&(ot.lane&=-536870913)}a&=~vt}r!==0&&Ao(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function Ao(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-qt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Ro(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-qt(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function za(e,n){var a=n&-n;return a=(a&42)!==0?1:Co(a),(a&(e.suspendedLanes|n))!==0?0:a}function Co(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ur(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function wo(){var e=zt.p;return e!==0?e:(e=window.event,e===void 0?32:_v(e.type))}function Wl(e,n){var a=zt.p;try{return zt.p=e,n()}finally{zt.p=a}}var Pi=Math.random().toString(36).slice(2),yn="__reactFiber$"+Pi,On="__reactProps$"+Pi,N="__reactContainer$"+Pi,W="__reactEvents$"+Pi,ft="__reactListeners$"+Pi,st="__reactHandles$"+Pi,rt="__reactResources$"+Pi,Dt="__reactMarker$"+Pi,Wt="__reactLoad$"+Pi;function Nt(e){delete e[yn],delete e[On],delete e[ft],delete e[st]}function Gt(e){var n;if(n=e[yn])return n;for(var a=e.parentNode;a;){if(n=a[N]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=J_(e);e!==null;){if(a=e[yn])return a;e=J_(e)}return n}e=a,a=e.parentNode}return null}function Zt(e){if(e=e[yn]||e[N]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ie(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function pe(e){var n=e[rt];return n||(n=e[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Bt(e){e[Dt]=!0}function Se(e){e[Wt]=void 0}var an=new Set,He={};function Re(e,n){sn(e,n),sn(e+"Capture",n)}function sn(e,n){for(He[e]=n,e=0;e<n.length;e++)an.add(n[e])}var Kt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},De={};function pa(e){return at.call(De,e)?!0:at.call(An,e)?!1:Kt.test(e)?De[e]=!0:(An[e]=!0,!1)}var re=!1;function ws(){var e=re;return re=!1,e}function ci(e,n,a){if(pa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Si(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function me(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Pe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ei(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ln(e){if(!e._valueTracker){var n=ei(e)?"checked":"value";e._valueTracker=$e(e,n,""+e[n])}}function Mi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ei(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var ql=/[\n"\\]/g;function yi(e){return e.replace(ql,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function $u(e,n,a,r,c,f,S,D){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pe(n)):e.value!==""+Pe(n)&&(e.value=""+Pe(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?tf(e,Pe(e.value)):tf(e,Pe(n)):a!=null?tf(e,Pe(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+Pe(D):e.removeAttribute("name")}function ym(e,n,a,r,c,f,S,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ln(e);return}a=a!=null?""+Pe(a):"",n=n!=null?""+Pe(n):a,D||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=D?e.checked:!!r,e.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),ln(e)}function tf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function fr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Pe(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Em(e,n,a){if(n!=null&&(n=""+Pe(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pe(a):""}function bm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(jt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Pe(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),ln(e)}function hr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var FS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Tm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||FS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Am(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",re=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Tm(e,c,r),re=!0)}else for(var f in n)n.hasOwnProperty(f)&&Tm(e,f,n[f])}function ef(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var BS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yl(e){return zS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zi(){}var nf=null;function af(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dr=null,pr=null;function Rm(e){var n=Zt(e);if(n&&(e=n.stateNode)){var a=e[On]||null;t:switch(e=n.stateNode,n.type){case"input":if($u(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[On]||null;if(!c)throw Error(s(90));$u(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Mi(r)}break t;case"textarea":Em(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&fr(e,!!a.multiple,n,!1)}}}var sf=!1;function Cm(e,n,a){if(sf)return e(n,a);sf=!0;try{var r=e(n);return r}finally{if(sf=!1,(dr!==null||pr!==null)&&(Yc(),dr&&(n=dr,e=pr,pr=dr=null,Rm(n),e)))for(n=0;n<e.length;n++)Rm(e[n])}}function Do(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rf=!1;if(ma)try{var No={};Object.defineProperty(No,"passive",{get:function(){rf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{rf=!1}var Ha=null,of=null,Zl=null;function wm(){if(Zl)return Zl;var e,n=of,a=n.length,r,c="value"in Ha?Ha.value:Ha.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var S=a-e;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return Zl=c.slice(e,1<r?1-r:void 0)}function Kl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ql(){return!0}function Dm(){return!1}function Zn(e){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(a=e[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ql:Dm,this.isPropagationStopped=Dm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),n}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=Zn(Ga),Uo=E({},Ga,{view:0,detail:0}),HS=Zn(Uo),lf,cf,Lo,jl=E({},Uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ff,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Lo&&(Lo&&e.type==="mousemove"?(lf=e.screenX-Lo.screenX,cf=e.screenY-Lo.screenY):cf=lf=0,Lo=e),lf)},movementY:function(e){return"movementY"in e?e.movementY:cf}}),Nm=Zn(jl),GS=E({},jl,{dataTransfer:0}),VS=Zn(GS),kS=E({},Uo,{relatedTarget:0}),uf=Zn(kS),XS=E({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),WS=Zn(XS),qS=E({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),YS=Zn(qS),ZS=E({},Ga,{data:0}),Um=Zn(ZS),KS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},QS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=JS[e])?!!n[e]:!1}function ff(){return jS}var $S=E({},Uo,{key:function(e){if(e.key){var n=KS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?QS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ff,charCode:function(e){return e.type==="keypress"?Kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),tM=Zn($S),eM=E({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lm=Zn(eM),nM=E({},Ga,{submitter:0}),iM=Zn(nM),aM=E({},Uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ff}),sM=Zn(aM),rM=E({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),oM=Zn(rM),lM=E({},jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cM=Zn(lM),uM=E({},Ga,{newState:0,oldState:0,source:0}),fM=Zn(uM),hM=[9,13,27,32],hf=ma&&"CompositionEvent"in window,Oo=null;ma&&"documentMode"in document&&(Oo=document.documentMode);var dM=ma&&"TextEvent"in window&&!Oo,Om=ma&&(!hf||Oo&&8<Oo&&11>=Oo),Pm=" ",Im=!1;function Fm(e,n){switch(e){case"keyup":return hM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mr=!1;function pM(e,n){switch(e){case"compositionend":return Bm(n);case"keypress":return n.which!==32?null:(Im=!0,Pm);case"textInput":return e=n.data,e===Pm&&Im?null:e;default:return null}}function mM(e,n){if(mr)return e==="compositionend"||!hf&&Fm(e,n)?(e=wm(),Zl=of=Ha=null,mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Om&&n.locale!=="ko"?null:n.data;default:return null}}var gM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!gM[e.type]:n==="textarea"}function Hm(e,n,a,r){dr?pr?pr.push(r):pr=[r]:dr=r,n=$c(n,"onChange"),0<n.length&&(a=new Jl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Po=null,Io=null;function _M(e){R_(e,0)}function $l(e){var n=ie(e);if(Mi(n))return e}function Gm(e,n){if(e==="change")return n}var Vm=!1;if(ma){var df;if(ma){var pf="oninput"in document;if(!pf){var km=document.createElement("div");km.setAttribute("oninput","return;"),pf=typeof km.oninput=="function"}df=pf}else df=!1;Vm=df&&(!document.documentMode||9<document.documentMode)}function Xm(){Po&&(Po.detachEvent("onpropertychange",Wm),Io=Po=null)}function Wm(e){if(e.propertyName==="value"&&$l(Io)){var n=[];Hm(n,Io,e,af(e)),Cm(_M,n)}}function vM(e,n,a){e==="focusin"?(Xm(),Po=n,Io=a,Po.attachEvent("onpropertychange",Wm)):e==="focusout"&&Xm()}function xM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $l(Io)}function SM(e,n){if(e==="click")return $l(n)}function MM(e,n){if(e==="input"||e==="change")return $l(n)}function yM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ui=typeof Object.is=="function"?Object.is:yM;function Fo(e,n){if(ui(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!at.call(n,c)||!ui(e[c],n[c]))return!1}return!0}function mf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ym(e,n){var a=qm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=qm(a)}}function Zm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Zm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Km(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=mf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=mf(e.document)}return n}function gf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var EM=ma&&"documentMode"in document&&11>=document.documentMode,gr=null,_f=null,Bo=null,vf=!1;function Qm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;vf||gr==null||gr!==mf(r)||(r=gr,"selectionStart"in r&&gf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bo&&Fo(Bo,r)||(Bo=r,r=$c(_f,"onSelect"),0<r.length&&(n=new Jl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=gr)))}function Ds(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var _r={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionrun:Ds("Transition","TransitionRun"),transitionstart:Ds("Transition","TransitionStart"),transitioncancel:Ds("Transition","TransitionCancel"),transitionend:Ds("Transition","TransitionEnd")},xf={},Jm={};ma&&(Jm=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Ns(e){if(xf[e])return xf[e];if(!_r[e])return e;var n=_r[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Jm)return xf[e]=n[a];return e}var jm=Ns("animationend"),$m=Ns("animationiteration"),t0=Ns("animationstart"),bM=Ns("transitionrun"),TM=Ns("transitionstart"),AM=Ns("transitioncancel"),e0=Ns("transitionend"),n0=new Map,Sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sf.push("scrollEnd");function Ii(e,n){n0.set(e,n),Re(n,[e])}var RM=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=RM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function i0(e){if(e==null||typeof e=="string")return e;var n=null,a=Fr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function _a(e,n){return e=i0(e),n=i0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var tc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ei=[],vr=0,Mf=0;function ec(){for(var e=vr,n=Mf=vr=0;n<e;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var c=Ei[n];Ei[n++]=null;var f=Ei[n];if(Ei[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&a0(a,c,f)}}function nc(e,n,a,r){Ei[vr++]=e,Ei[vr++]=n,Ei[vr++]=a,Ei[vr++]=r,Mf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function yf(e,n,a,r){return nc(e,n,a,r),ic(e)}function Us(e,n){return nc(e,null,null,n),ic(e)}function a0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-qt(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function ic(e){if(50<rl)throw rl=0,qc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var xr={};function CM(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,n,a,r){return new CM(e,n,a,r)}function Ef(e){return e=e.prototype,!(!e||!e.isReactComponent)}function va(e,n){var a=e.alternate;return a===null?(a=ni(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function s0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function ac(e,n,a,r,c,f){var S=0;if(r=e,typeof r=="function")Ef(r)&&(S=1);else if(typeof r=="string")S=n1(e,a,hn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case xt:return e=ni(31,a,n,c),e.elementType=xt,e.lanes=f,e;case V:return Ls(a.children,c,f,n);case J:S=8,c|=24;break;case k:return e=ni(12,a,n,c|2),e.elementType=k,e.lanes=f,e;case X:return e=ni(13,a,n,c),e.elementType=X,e.lanes=f,e;case ct:return e=ni(19,a,n,c),e.elementType=ct,e.lanes=f,e;case Tt:case U:return e=c|32,e=ni(30,a,n,e),e.elementType=U,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case K:S=10;break t;case z:S=9;break t;case Y:S=11;break t;case nt:S=14;break t;case ut:S=16,r=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ni(S,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function Ls(e,n,a,r){return e=ni(7,e,r,n),e.lanes=a,e}function bf(e,n,a){return e=ni(6,e,null,n),e.lanes=a,e}function r0(e){var n=ni(18,null,null,0);return n.stateNode=e,n}function Tf(e,n,a){return n=ni(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var o0=new WeakMap;function bi(e,n){if(typeof e=="object"&&e!==null){var a=o0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:w(n)},o0.set(e,n),n)}return{value:e,source:n,stack:w(n)}}var Sr=[],Mr=0,sc=null,zo=0,Ti=[],Ai=0,Va=null,Ki=1,Qi="";function xa(e,n){Sr[Mr++]=zo,Sr[Mr++]=sc,sc=e,zo=n}function l0(e,n,a){Ti[Ai++]=Ki,Ti[Ai++]=Qi,Ti[Ai++]=Va,Va=e;var r=Ki;e=Qi;var c=32-qt(r)-1;r&=~(1<<c),a+=1;var f=32-qt(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,Ki=1<<32-qt(n)+c|a<<c|r,Qi=f+e}else Ki=1<<f|a<<c|r,Qi=e}function rc(e){e.return!==null&&(xa(e,1),l0(e,1,0))}function Af(e){for(;e===sc;)sc=Sr[--Mr],Sr[Mr]=null,zo=Sr[--Mr],Sr[Mr]=null;for(;e===Va;)Va=Ti[--Ai],Ti[Ai]=null,Qi=Ti[--Ai],Ti[Ai]=null,Ki=Ti[--Ai],Ti[Ai]=null}function c0(e,n){Ti[Ai++]=Ki,Ti[Ai++]=Qi,Ti[Ai++]=Va,Ki=n.id,Qi=n.overflow,Va=e}var Rn=null,Je=null,Me=!1,ka=null,Ri=!1,Rf=Error(s(519));function Xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ho(bi(n,e)),Rf}function u0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[yn]=e,n[On]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<ll.length;a++)Ee(ll[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),ym(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),bm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||N_(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Xa(e,!0)}function oc(e){for(Rn=e.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Rn=Rn.return}}function yr(e){if(e!==Rn)return!1;if(!Me)return oc(e),Me=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||id(e.type,e.memoizedProps)),a=!a),a&&Je&&Xa(e),oc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Je=Q_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Je=Q_(e)}else n===27?(n=Je,rs(e.type)?(e=hd,hd=null,Je=e):Je=n):Je=Rn?wi(e.stateNode.nextSibling):null;return!0}function Os(){Je=Rn=null,Me=!1}function Cf(){var e=ka;return e!==null&&(si===null?si=e:si.push.apply(si,e),ka=null),e}function Ho(e){ka===null?ka=[e]:ka.push(e)}var wf=we(null),Ps=null,Sa=null;function Wa(e,n,a){ne(wf,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=wf.current,Ue(wf)}function lc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Df(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;t:for(;f!==null;){var D=f;f=c;for(var B=0;B<n.length;B++)if(D.context===n[B]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),lc(f.return,a,e),r||(S=null);break t}f=D.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),lc(S,a,e),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),lc(c.return,a,e),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===e){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Is(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var D=c.type;ui(c.pendingProps.value,S.value)||(e!==null?e.push(D):e=[D])}}else if(c===Un.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Yr):e=[Yr])}c=c.return}return e!==null&&Df(n,e,a,r),n.flags|=262144,e!==null}function cc(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fs(e){Ps=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return f0(Ps,e)}function uc(e,n){return Ps===null&&Fs(e),f0(e,n)}function f0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var wM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},DM=o.unstable_scheduleCallback,NM=o.unstable_NormalPriority,_n={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nf(){return{controller:new wM,data:new Map,refCount:0}}function Go(e){e.refCount--,e.refCount===0&&DM(NM,function(){e.controller.abort()})}function h0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Vo=null;function UM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ko=null,Uf=0,Bs=0,Er=null;function LM(e,n){if(ko===null){var a=ko=[];Uf=0,Bs=Zh(),Er={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Uf++,n.then(d0,d0),n}function d0(){if(--Uf===0&&(Vo=null,ko!==null)){Er!==null&&(Er.status="fulfilled");var e=ko;ko=null,Bs=0,Er=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function OM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var p0=bt.S;bt.S=function(e,n){if(r_=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&LM(e,n),Vo!==null)for(var a=Gr;a!==null;)h0(a,Vo),a=a.next;if(a=e.types,a!==null){for(var r=Gr;r!==null;)h0(r,a),r=r.next;if(Bs!==0){r=Vo,r===null&&(r=Vo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}p0!==null&&p0(e,n)};var zs=we(null);function Lf(){var e=zs.current;return e!==null?e:Qe.pooledCache}function fc(e,n){n===null?ne(zs,zs.current):ne(zs,n.pool)}function m0(){var e=Lf();return e===null?null:{parent:_n._currentValue,pool:e}}var br=Error(s(460)),Of=Error(s(474)),hc=Error(s(542)),dc={then:function(){}};function g0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function _0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,x0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,x0(e),e}throw Gs=n,br}}function Hs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Gs=a,br):a}}var Gs=null;function v0(){if(Gs===null)throw Error(s(459));var e=Gs;return Gs=null,e}function x0(e){if(e===br||e===hc)throw Error(s(483))}var Tr=null,Xo=0;function pc(e){var n=Xo;return Xo+=1,Tr===null&&(Tr=[]),_0(Tr,e,n)}function qa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function mc(e,n){throw n.$$typeof===R?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function S0(e){function n($,q){if(e){var it=$.deletions;it===null?($.deletions=[q],$.flags|=16):it.push(q)}}function a($,q){if(!e)return null;for(;q!==null;)n($,q),q=q.sibling;return null}function r($){for(var q=new Map;$!==null;)$.key===null?q.set($.index,$):q.set($.key,$),$=$.sibling;return q}function c($,q){return $=va($,q),$.index=0,$.sibling=null,$}function f($,q,it){return $.index=it,e?(it=$.alternate,it!==null?(it=it.index,it<q?($.flags|=2,q):it):($.flags|=134217730,q)):($.flags|=1048576,q)}function S($){return e&&$.alternate===null&&($.flags|=134217730),$}function D($,q,it,_t){return q===null||q.tag!==6?(q=bf(it,$.mode,_t),q.return=$,q):(q=c(q,it),q.return=$,q)}function B($,q,it,_t){var Yt=it.type;return Yt===V?($=lt($,q,it.props.children,_t,it.key),qa($,it),$):q!==null&&(q.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Hs(Yt)===q.type)?(q=c(q,it.props),qa(q,it),q.return=$,q):(q=ac(it.type,it.key,it.props,null,$.mode,_t),qa(q,it),q.return=$,q)}function tt($,q,it,_t){return q===null||q.tag!==4||q.stateNode.containerInfo!==it.containerInfo||q.stateNode.implementation!==it.implementation?(q=Tf(it,$.mode,_t),q.return=$,q):(q=c(q,it.children||[]),q.return=$,q)}function lt($,q,it,_t,Yt){return q===null||q.tag!==7?(q=Ls(it,$.mode,_t,Yt),q.return=$,q):(q=c(q,it),q.return=$,q)}function vt($,q,it){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=bf(""+q,$.mode,it),q.return=$,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case G:return it=ac(q.type,q.key,q.props,null,$.mode,it),qa(it,q),it.return=$,it;case F:return q=Tf(q,$.mode,it),q.return=$,q;case ut:return q=Hs(q),vt($,q,it)}if(jt(q)||yt(q))return q=Ls(q,$.mode,it,null),q.return=$,q;if(typeof q.then=="function")return vt($,pc(q),it);if(q.$$typeof===K)return vt($,uc($,q),it);mc($,q)}return null}function j($,q,it,_t){var Yt=q!==null?q.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Yt!==null?null:D($,q,""+it,_t);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case G:return it.key===Yt?B($,q,it,_t):null;case F:return it.key===Yt?tt($,q,it,_t):null;case ut:return it=Hs(it),j($,q,it,_t)}if(jt(it)||yt(it))return Yt!==null?null:lt($,q,it,_t,null);if(typeof it.then=="function")return j($,q,pc(it),_t);if(it.$$typeof===K)return j($,q,uc($,it),_t);mc($,it)}return null}function ot($,q,it,_t,Yt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return $=$.get(it)||null,D(q,$,""+_t,Yt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case G:return $=$.get(_t.key===null?it:_t.key)||null,B(q,$,_t,Yt);case F:return $=$.get(_t.key===null?it:_t.key)||null,tt(q,$,_t,Yt);case ut:return _t=Hs(_t),ot($,q,it,_t,Yt)}if(jt(_t)||yt(_t))return $=$.get(it)||null,lt(q,$,_t,Yt,null);if(typeof _t.then=="function")return ot($,q,it,pc(_t),Yt);if(_t.$$typeof===K)return ot($,q,it,uc(q,_t),Yt);mc(q,_t)}return null}function Vt($,q,it,_t){for(var Yt=null,Te=null,$t=q,ae=q=0,Sn=null;$t!==null&&ae<it.length;ae++){$t.index>ae?(Sn=$t,$t=null):Sn=$t.sibling;var Ne=j($,$t,it[ae],_t);if(Ne===null){$t===null&&($t=Sn);break}e&&$t&&Ne.alternate===null&&n($,$t),q=f(Ne,q,ae),Te===null?Yt=Ne:Te.sibling=Ne,Te=Ne,$t=Sn}if(ae===it.length)return a($,$t),Me&&xa($,ae),Yt;if($t===null){for(;ae<it.length;ae++)$t=vt($,it[ae],_t),$t!==null&&(q=f($t,q,ae),Te===null?Yt=$t:Te.sibling=$t,Te=$t);return Me&&xa($,ae),Yt}for($t=r($t);ae<it.length;ae++)Sn=ot($t,$,ae,it[ae],_t),Sn!==null&&(e&&(Ne=Sn.alternate,Ne!==null&&$t.delete(Ne.key===null?ae:Ne.key)),q=f(Sn,q,ae),Te===null?Yt=Sn:Te.sibling=Sn,Te=Sn);return e&&$t.forEach(function(fs){return n($,fs)}),Me&&xa($,ae),Yt}function Qt($,q,it,_t){if(it==null)throw Error(s(151));for(var Yt=null,Te=null,$t=q,ae=q=0,Sn=null,Ne=it.next();$t!==null&&!Ne.done;ae++,Ne=it.next()){$t.index>ae?(Sn=$t,$t=null):Sn=$t.sibling;var fs=j($,$t,Ne.value,_t);if(fs===null){$t===null&&($t=Sn);break}e&&$t&&fs.alternate===null&&n($,$t),q=f(fs,q,ae),Te===null?Yt=fs:Te.sibling=fs,Te=fs,$t=Sn}if(Ne.done)return a($,$t),Me&&xa($,ae),Yt;if($t===null){for(;!Ne.done;ae++,Ne=it.next())Ne=vt($,Ne.value,_t),Ne!==null&&(q=f(Ne,q,ae),Te===null?Yt=Ne:Te.sibling=Ne,Te=Ne);return Me&&xa($,ae),Yt}for($t=r($t);!Ne.done;ae++,Ne=it.next())Ne=ot($t,$,ae,Ne.value,_t),Ne!==null&&(e&&(Sn=Ne.alternate,Sn!==null&&$t.delete(Sn.key===null?ae:Sn.key)),q=f(Ne,q,ae),Te===null?Yt=Ne:Te.sibling=Ne,Te=Ne);return e&&$t.forEach(function(p1){return n($,p1)}),Me&&xa($,ae),Yt}function _e($,q,it,_t){if(typeof it=="object"&&it!==null&&it.type===V&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case G:t:{for(var Yt=it.key;q!==null;){if(q.key===Yt){if(Yt=it.type,Yt===V){if(q.tag===7){a($,q.sibling),_t=c(q,it.props.children),qa(_t,it),_t.return=$,$=_t;break t}}else if(q.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Hs(Yt)===q.type){a($,q.sibling),_t=c(q,it.props),qa(_t,it),_t.return=$,$=_t;break t}a($,q);break}else n($,q);q=q.sibling}it.type===V?(_t=Ls(it.props.children,$.mode,_t,it.key),qa(_t,it),_t.return=$,$=_t):(_t=ac(it.type,it.key,it.props,null,$.mode,_t),qa(_t,it),_t.return=$,$=_t)}return S($);case F:t:{for(Yt=it.key;q!==null;){if(q.key===Yt)if(q.tag===4&&q.stateNode.containerInfo===it.containerInfo&&q.stateNode.implementation===it.implementation){a($,q.sibling),_t=c(q,it.children||[]),_t.return=$,$=_t;break t}else{a($,q);break}else n($,q);q=q.sibling}_t=Tf(it,$.mode,_t),_t.return=$,$=_t}return S($);case ut:return it=Hs(it),_e($,q,it,_t)}if(jt(it))return Vt($,q,it,_t);if(yt(it)){if(Yt=yt(it),typeof Yt!="function")throw Error(s(150));return it=Yt.call(it),Qt($,q,it,_t)}if(typeof it.then=="function")return _e($,q,pc(it),_t);if(it.$$typeof===K)return _e($,q,uc($,it),_t);mc($,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,q!==null&&q.tag===6?(a($,q.sibling),_t=c(q,it),_t.return=$,$=_t):(a($,q),_t=bf(it,$.mode,_t),_t.return=$,$=_t),S($)):a($,q)}return function($,q,it,_t){try{Xo=0;var Yt=_e($,q,it,_t);return Tr=null,Yt}catch($t){if($t===br||$t===hc)throw $t;var Te=ni(29,$t,null,$.mode);return Te.lanes=_t,Te.return=$,Te}}}var Vs=S0(!0),M0=S0(!1),Ya=!1;function Pf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function If(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ic(e),a0(e,null,a),n}return nc(e,r,n,a),ic(e)}function Wo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ro(e,a)}}function Ff(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Bf=!1;function qo(){if(Bf){var e=Er;if(e!==null)throw e}}function Yo(e,n,a,r){Bf=!1;var c=e.updateQueue;Ya=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var B=D,tt=B.next;B.next=null,S===null?f=tt:S.next=tt,S=B;var lt=e.alternate;lt!==null&&(lt=lt.updateQueue,D=lt.lastBaseUpdate,D!==S&&(D===null?lt.firstBaseUpdate=tt:D.next=tt,lt.lastBaseUpdate=B))}if(f!==null){var vt=c.baseState;S=0,lt=tt=B=null,D=f;do{var j=D.lane&-536870913,ot=j!==D.lane;if(ot?(be&j)===j:(r&j)===j){j!==0&&j===Bs&&(Bf=!0),lt!==null&&(lt=lt.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});t:{var Vt=e,Qt=D;j=n;var _e=a;switch(Qt.tag){case 1:if(Vt=Qt.payload,typeof Vt=="function"){vt=Vt.call(_e,vt,j);break t}vt=Vt;break t;case 3:Vt.flags=Vt.flags&-65537|128;case 0:if(Vt=Qt.payload,j=typeof Vt=="function"?Vt.call(_e,vt,j):Vt,j==null)break t;vt=E({},vt,j);break t;case 2:Ya=!0}}j=D.callback,j!==null&&(e.flags|=64,ot&&(e.flags|=8192),ot=c.callbacks,ot===null?c.callbacks=[j]:ot.push(j))}else ot={lane:j,tag:D.tag,payload:D.payload,callback:D.callback,next:null},lt===null?(tt=lt=ot,B=vt):lt=lt.next=ot,S|=j;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;ot=D,D=ot.next,ot.next=null,c.lastBaseUpdate=ot,c.shared.pending=null}}while(!0);lt===null&&(B=vt),c.baseState=B,c.firstBaseUpdate=tt,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),ns|=S,e.lanes=S,e.memoizedState=vt}}function y0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function E0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)y0(a[e],n)}var Qa=we(null),gc=we(0);function b0(e,n){e=Aa,ne(gc,e),ne(Qa,n),Aa=e|n.baseLanes}function zf(){ne(gc,Aa),ne(Qa,Qa.current)}function Hf(){Aa=gc.current,Ue(Qa),Ue(gc)}var In=we(null),kn=null;function Ja(e){var n=e.alternate;ne(Fn,Fn.current&1),ne(In,e),kn===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(kn=e)}function Gf(e){ne(Fn,Fn.current),ne(In,e),kn===null&&(kn=e)}function T0(e){e.tag===22?(ne(Fn,Fn.current),ne(In,e),kn===null&&(kn=e)):ja()}function ja(){ne(Fn,Fn.current),ne(In,In.current)}function fi(e){Ue(In),kn===e&&(kn=null),Ue(Fn)}var Fn=we(0);function Zo(e,n){ne(In,In.current),ne(Fn,n)}function Vf(e){Ue(Fn),Ue(In),kn===e&&(kn=null)}function _c(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ud(a)||fd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=0,ge=null,Ke=null,vn=null,vc=!1,Ar=!1,ks=!1,xc=0,Ko=0,Rr=null,PM=0;function cn(){throw Error(s(321))}function kf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ui(e[a],n[a]))return!1;return!0}function Xf(e,n,a,r,c,f){return ya=f,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=e===null||e.memoizedState===null?lg:cg,ks=!1,f=a(r,c),ks=!1,Ar&&(f=R0(n,a,r,c)),A0(e),f}function A0(e){bt.H=Ac;var n=Ke!==null&&Ke.next!==null;if(ya=0,vn=Ke=ge=null,vc=!1,Ko=0,Rr=null,n)throw Error(s(300));e===null||xn||(e=e.dependencies,e!==null&&cc(e)&&(xn=!0))}function R0(e,n,a,r){ge=e;var c=0;do{if(Ar&&(Rr=null),Ko=0,Ar=!1,25<=c)throw Error(s(301));if(c+=1,vn=Ke=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=kM,f=n(a,r)}while(Ar);return f}function IM(){var e=bt.H,n=e.useState()[0];return n=typeof n.then=="function"?Qo(n):n,e=e.useState()[0],(Ke!==null?Ke.memoizedState:null)!==e&&(ge.flags|=1024),n}function Wf(){var e=xc!==0;return xc=0,e}function qf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Yf(e){if(vc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}vc=!1}ya=0,vn=Ke=ge=null,Ar=!1,Ko=xc=0,Rr=null}function Kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?ge.memoizedState=vn=e:vn=vn.next=e,vn}function pn(){if(Ke===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ke.next;var n=vn===null?ge.memoizedState:vn.next;if(n!==null)vn=n,Ke=e;else{if(e===null)throw ge.alternate===null?Error(s(467)):Error(s(310));Ke=e,e={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},vn===null?ge.memoizedState=vn=e:vn=vn.next=e}return vn}function Sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(e){var n=Ko;return Ko+=1,Rr===null&&(Rr=[]),e=_0(Rr,e,n),n=ge,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?lg:cg),e}function Mc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Qo(e);if(e.$$typeof===Z)return;if(e.$$typeof===K)return Pn(e)}throw Error(s(438,String(e)))}function Zf(e){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ge.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Sc(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Ct;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function yc(e){var n=pn();return Kf(n,Ke,e)}function Kf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var D=S=null,B=null,tt=n,lt=!1;do{var vt=tt.lane&-536870913;if(vt!==tt.lane?(be&vt)===vt:(ya&vt)===vt){var j=tt.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),vt===Bs&&(lt=!0);else if((ya&j)===j){tt=tt.next,j===Bs&&(lt=!0);continue}else vt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(D=B=vt,S=f):B=B.next=vt,ge.lanes|=j,ns|=j;vt=tt.action,ks&&a(f,vt),f=tt.hasEagerState?tt.eagerState:a(f,vt)}else j={lane:vt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(D=B=j,S=f):B=B.next=j,ge.lanes|=vt,ns|=vt;tt=tt.next}while(tt!==null&&tt!==n);if(B===null?S=f:B.next=D,!ui(f,e.memoizedState)&&(xn=!0,lt&&(a=Er,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Qf(e){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=e(f,S.action),S=S.next;while(S!==c);ui(f,n.memoizedState)||(xn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function C0(e,n,a){var r=ge,c=pn(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!ui((Ke||c).memoizedState,a);if(S&&(c.memoizedState=a,xn=!0),c=c.queue,$f(N0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||S||vn!==null&&(vn.memoizedState.tag&1)!==0,Cr(e?9:8,{destroy:void 0},D0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,Qe===null)throw Error(s(349));f||(ya&127)!==0||w0(r,n,a)}return a}function w0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=Sc(),ge.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function D0(e,n,a,r){n.value=a,n.getSnapshot=r,U0(n)&&L0(e)}function N0(e,n,a){return a(function(){U0(n)&&L0(e)})}function U0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ui(e,a)}catch{return!0}}function L0(e){var n=Us(e,2);n!==null&&ri(n,e,2)}function Jf(e){var n=Kn();if(typeof e=="function"){var a=e;if(e=a(),ks){At(!0);try{a()}finally{At(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function O0(e,n,a,r){return e.baseState=a,Kf(e,Ke,typeof r=="function"?r:Ea)}function FM(e,n,a,r,c){if(Tc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};bt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,P0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function P0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=bt.T,S={};S.types=f!==null?f.types:null,bt.T=S;try{var D=a(c,r),B=bt.S;B!==null&&B(S,D),I0(e,n,D)}catch(tt){jf(e,n,tt)}finally{f!==null&&S.types!==null&&(f.types=S.types),bt.T=f}}else try{f=a(c,r),I0(e,n,f)}catch(tt){jf(e,n,tt)}}function I0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){F0(e,n,r)},function(r){return jf(e,n,r)}):F0(e,n,a)}function F0(e,n,a){n.status="fulfilled",n.value=a,B0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,P0(e,a)))}function jf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,B0(n),n=n.next;while(n!==r)}e.action=null}function B0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function z0(e,n){return n}function H0(e,n){if(Me){var a=Qe.formState;if(a!==null){t:{var r=ge;if(Me){if(Je){e:{for(var c=Je,f=Ri;c.nodeType!==8;){if(!f){c=null;break e}if(c=wi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Je=wi(c.nextSibling),r=c.data==="F!";break t}}Xa(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:z0,lastRenderedState:n},a.queue=r,a=sg.bind(null,ge,r),r.dispatch=a,r=Jf(!1),f=ah.bind(null,ge,!1,r.queue),r=Kn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=FM.bind(null,ge,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function G0(e){var n=pn();return V0(n,Ke,e)}function V0(e,n,a){if(n=Kf(e,n,z0)[0],e=yc(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Qo(n)}catch(S){throw S===br?hc:S}else r=n;n=pn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Cr(9,{destroy:void 0},BM.bind(null,c,a),null)),[r,f,e]}function BM(e,n){e.action=n}function k0(e){var n=pn(),a=Ke;if(a!==null)return V0(n,a,e);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Cr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=ge.updateQueue,n===null&&(n=Sc(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function X0(){return pn().memoizedState}function Ec(e,n,a,r){var c=Kn();ge.flags|=e,c.memoizedState=Cr(1|n,{destroy:void 0},a,r===void 0?null:r)}function bc(e,n,a,r){var c=pn();r=r===void 0?null:r;var f=c.memoizedState.inst;Ke!==null&&r!==null&&kf(r,Ke.memoizedState.deps)?c.memoizedState=Cr(n,f,a,r):(ge.flags|=e,c.memoizedState=Cr(1|n,f,a,r))}function W0(e,n){Ec(8390656,8,e,n)}function $f(e,n){bc(2048,8,e,n)}function zM(e){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=Sc(),ge.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function q0(e){var n=pn().memoizedState;return zM({ref:n,nextImpl:e}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Y0(e,n){return bc(4,2,e,n)}function Z0(e,n){return bc(4,4,e,n)}function K0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Q0(e,n,a){a=a!=null?a.concat([e]):null,bc(4,4,K0.bind(null,n,e),a)}function th(){}function J0(e,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&kf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function j0(e,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&kf(n,r[1]))return r[0];if(r=e(),ks){At(!0);try{e()}finally{At(!1)}}return a.memoizedState=[r,n],r}function eh(e,n,a){return a===void 0||(ya&1073741824)!==0&&(be&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=l_(),ge.lanes|=e,ns|=e,a)}function $0(e,n,a,r){return ui(a,n)?a:Qa.current!==null?(e=eh(e,a,r),ui(e,n)||(xn=!0),e):(ya&106)===0||(ya&1073741824)!==0&&(be&261930)===0?(xn=!0,e.memoizedState=a):(e=l_(),ge.lanes|=e,ns|=e,n)}function tg(e,n,a,r,c){var f=zt.p;zt.p=f!==0&&8>f?f:8;var S=bt.T,D={};D.types=S!==null?S.types:null,bt.T=D,ah(e,!1,n,a);try{var B=c(),tt=bt.S;if(tt!==null&&tt(D,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=OM(B,r);Jo(e,n,lt,mi(e))}else Jo(e,n,r,mi(e))}catch(vt){Jo(e,n,{then:function(){},status:"rejected",reason:vt},mi())}finally{zt.p=f,S!==null&&D.types!==null&&(S.types=D.types),bt.T=S}}function HM(){}function nh(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=eg(e).queue;tg(e,c,n,le,a===null?HM:function(){return ng(e),a(r)})}function eg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function ng(e){var n=eg(e);n.next===null&&(n=e.alternate.memoizedState),Jo(e,n.next.queue,{},mi())}function ih(){return Pn(Yr)}function ig(){return pn().memoizedState}function ag(){return pn().memoizedState}function GM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();e=Za(a);var r=Ka(n,e,a);r!==null&&(ri(r,n,a),Wo(r,n,a)),n={cache:Nf()},e.payload=n;return}n=n.return}}function VM(e,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Tc(e)?rg(n,a):(a=yf(e,n,a,r),a!==null&&(ri(a,e,r),og(a,n,r)))}function sg(e,n,a){var r=mi();Jo(e,n,a,r)}function Jo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Tc(e))rg(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,D=f(S,a);if(c.hasEagerState=!0,c.eagerState=D,ui(D,S))return nc(e,n,c,0),Qe===null&&ec(),!1}catch{}if(a=yf(e,n,c,r),a!==null)return ri(a,e,r),og(a,n,r),!0}return!1}function ah(e,n,a,r){if(r={lane:2,revertLane:Zh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Tc(e)){if(n)throw Error(s(479))}else n=yf(e,a,r,2),n!==null&&ri(n,e,2)}function Tc(e){var n=e.alternate;return e===ge||n!==null&&n===ge}function rg(e,n){Ar=vc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function og(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ro(e,a)}}var Ac={readContext:Pn,use:Mc,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},lg={readContext:Pn,use:Mc,useCallback:function(e,n){return Kn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:W0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Ec(4194308,4,K0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Ec(4194308,4,e,n)},useInsertionEffect:function(e,n){Ec(4,2,e,n)},useMemo:function(e,n){var a=Kn();n=n===void 0?null:n;var r=e();if(ks){At(!0);try{e()}finally{At(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Kn();if(a!==void 0){var c=a(n);if(ks){At(!0);try{a(n)}finally{At(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=VM.bind(null,ge,e),[r.memoizedState,e]},useRef:function(e){var n=Kn();return e={current:e},n.memoizedState=e},useState:function(e){e=Jf(e);var n=e.queue,a=sg.bind(null,ge,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:th,useDeferredValue:function(e,n){var a=Kn();return eh(a,e,n)},useTransition:function(){var e=Jf(!1);return e=tg.bind(null,ge,e.queue,!0,!1),Kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=ge,c=Kn();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(be&127)!==0||w0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,W0(N0.bind(null,r,f,e),[e]),r.flags|=2048,Cr(9,{destroy:void 0},D0.bind(null,r,f,a,n),null),a},useId:function(){var e=Kn(),n=Qe.identifierPrefix;if(Me){var a=Qi,r=Ki;a=(r&~(1<<32-qt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=xc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=PM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:ih,useFormState:H0,useActionState:H0,useOptimistic:function(e){var n=Kn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ah.bind(null,ge,!0,a),a.dispatch=n,[e,n]},useMemoCache:Zf,useCacheRefresh:function(){return Kn().memoizedState=GM.bind(null,ge)},useEffectEvent:function(e){var n=Kn(),a={impl:e};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},cg={readContext:Pn,use:Mc,useCallback:J0,useContext:Pn,useEffect:$f,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:Z0,useMemo:j0,useReducer:yc,useRef:X0,useState:function(){return yc(Ea)},useDebugValue:th,useDeferredValue:function(e,n){var a=pn();return $0(a,Ke.memoizedState,e,n)},useTransition:function(){var e=yc(Ea)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Qo(e),n]},useSyncExternalStore:C0,useId:ig,useHostTransitionStatus:ih,useFormState:G0,useActionState:G0,useOptimistic:function(e,n){var a=pn();return O0(a,Ke,e,n)},useMemoCache:Zf,useCacheRefresh:ag,useEffectEvent:q0},kM={readContext:Pn,use:Mc,useCallback:J0,useContext:Pn,useEffect:$f,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:Z0,useMemo:j0,useReducer:Qf,useRef:X0,useState:function(){return Qf(Ea)},useDebugValue:th,useDeferredValue:function(e,n){var a=pn();return Ke===null?eh(a,e,n):$0(a,Ke.memoizedState,e,n)},useTransition:function(){var e=Qf(Ea)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Qo(e),n]},useSyncExternalStore:C0,useId:ig,useHostTransitionStatus:ih,useFormState:k0,useActionState:k0,useOptimistic:function(e,n){var a=pn();return Ke!==null?O0(a,Ke,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Zf,useCacheRefresh:ag,useEffectEvent:q0};function sh(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var rh={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=mi(),c=Za(r);c.payload=n,a!=null&&(c.callback=a),n=Ka(e,c,r),n!==null&&(ri(n,e,r),Wo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=mi(),c=Za(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ka(e,c,r),n!==null&&(ri(n,e,r),Wo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=mi(),r=Za(a);r.tag=2,n!=null&&(r.callback=n),n=Ka(e,r,a),n!==null&&(ri(n,e,a),Wo(n,e,a))}};function ug(e,n,a,r,c,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!Fo(a,r)||!Fo(c,f):!0}function fg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&rh.enqueueReplaceState(n,n.state,null)}function Xs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function hg(e){tc(e)}function dg(e){console.error(e)}function pg(e){tc(e)}function Rc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function mg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function oh(e,n,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Rc(e,n)},a}function gg(e){return e=Za(e),e.tag=3,e}function _g(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){mg(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){mg(n,a,r),typeof c!="function"&&(is===null?is=new Set([this]):is.add(this));var D=r.stack;this.componentDidCatch(r.value,{componentStack:D!==null?D:""})})}function XM(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Is(n,a,c,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return kn===null?Zc():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===dc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Wh(e,r,c)),!1;case 22:return a.flags|=65536,r===dc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Wh(e,r,c)),!1}throw Error(s(435,a.tag))}return Wh(e,r,c),Zc(),!1}if(Me)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Rf&&(e=Error(s(422),{cause:r}),Ho(bi(e,a)))):(r!==Rf&&(n=Error(s(423),{cause:r}),Ho(bi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=bi(r,a),c=oh(e.stateNode,r,c),Ff(e,c),un!==4&&(un=2)),!1;var f=Error(s(520),{cause:r});if(f=bi(f,a),sl===null?sl=[f]:sl.push(f),un!==4&&(un=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=oh(a.stateNode,r,e),Ff(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(is===null||!is.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=gg(c),_g(c,e,a,r),Ff(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var lh=Error(s(461)),xn=!1;function En(e,n,a,r){n.child=e===null?M0(n,null,a,r):Vs(n,e.child,a,r)}function vg(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var D in r)D!=="ref"&&(S[D]=r[D])}else S=r;return Fs(n),r=Xf(e,n,a,S,f,c),D=Wf(),e!==null&&!xn?(qf(e,n,c),ba(e,n,c)):(Me&&D&&rc(n),n.flags|=1,En(e,n,r,c),n.child)}function xg(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!Ef(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Sg(e,n,f,r,c)):(e=ac(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!gh(e,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(S,r)&&e.ref===n.ref)return ba(e,n,c)}return n.flags|=1,e=va(f,r),e.ref=n.ref,e.return=n,n.child=e}function Sg(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Fo(f,r)&&e.ref===n.ref)if(xn=!1,n.pendingProps=r=f,gh(e,c))(e.flags&131072)!==0&&(xn=!0);else return n.lanes=e.lanes,ba(e,n,c)}return ch(e,n,a,r,c)}function Mg(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return yg(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&fc(n,f!==null?f.cachePool:null),f!==null?b0(n,f):zf(),T0(n);else return r=n.lanes=536870912,yg(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(fc(n,f.cachePool),b0(n,f),ja(),n.memoizedState=null):(e!==null&&fc(n,null),zf(),ja());return En(e,n,c,a),n.child}function jo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function yg(e,n,a,r,c){var f=Lf();return f=f===null?null:{parent:_n._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&fc(n,null),zf(),T0(n),e!==null&&Is(e,n,r,!0),n.childLanes=c,null}function Cc(e,n){return n=wc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Eg(e,n,a){return Vs(n,e.child,null,a),e=Cc(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function WM(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(r.mode==="hidden")return e=Cc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jo(null,e);if(Gf(n),(e=Je)?(e=K_(e,Ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Va!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=r0(e),a.return=n,n.child=a,Rn=n,Je=null)):e=null,e===null)throw Xa(n);return n.lanes=536870912,null}return Cc(n,r)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Gf(n),c)if(n.flags&256)n.flags&=-257,n=Eg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Is(e,n,a,!1),c=(a&e.childLanes)!==0,xn||c){if(Qa.current===null){if(r=Qe,r!==null&&(S=za(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,Us(e,S),ri(r,e,S),lh;Zc()}n=Eg(e,n,a)}else e=f.treeContext,Je=wi(S.nextSibling),Rn=n,Me=!0,ka=null,Ri=!1,e!==null&&c0(n,e),n=Cc(n,r),n.flags|=134221824;return n}return e=va(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function wr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ch(e,n,a,r,c){return Fs(n),a=Xf(e,n,a,r,void 0,c),r=Wf(),e!==null&&!xn?(qf(e,n,c),ba(e,n,c)):(Me&&r&&rc(n),n.flags|=1,En(e,n,a,c),n.child)}function bg(e,n,a,r,c,f){return Fs(n),n.updateQueue=null,a=R0(n,r,a,c),A0(e),r=Wf(),e!==null&&!xn?(qf(e,n,f),ba(e,n,f)):(Me&&r&&rc(n),n.flags|=1,En(e,n,a,f),n.child)}function Tg(e,n,a,r,c){if(Fs(n),n.stateNode===null){var f=xr,S=a.contextType;typeof S=="object"&&S!==null&&(f=Pn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=rh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Pf(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Pn(S):xr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(sh(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&rh.enqueueReplaceState(f,f.state,null),Yo(n,r,f,c),qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var D=n.memoizedProps,B=Xs(a,D);f.props=B;var tt=f.context,lt=a.contextType;S=xr,typeof lt=="object"&&lt!==null&&(S=Pn(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||tt!==S)&&fg(n,f,r,S),Ya=!1;var j=n.memoizedState;f.state=j,Yo(n,r,f,c),qo(),tt=n.memoizedState,D||j!==tt||Ya?(typeof vt=="function"&&(sh(n,a,vt,r),tt=n.memoizedState),(B=Ya||ug(n,a,B,r,j,tt,S))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=S,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,If(e,n),S=n.memoizedProps,lt=Xs(a,S),f.props=lt,vt=n.pendingProps,j=f.context,tt=a.contextType,B=xr,typeof tt=="object"&&tt!==null&&(B=Pn(tt)),D=a.getDerivedStateFromProps,(tt=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==vt||j!==B)&&fg(n,f,r,B),Ya=!1,j=n.memoizedState,f.state=j,Yo(n,r,f,c),qo();var ot=n.memoizedState;S!==vt||j!==ot||Ya||e!==null&&e.dependencies!==null&&cc(e.dependencies)?(typeof D=="function"&&(sh(n,a,D,r),ot=n.memoizedState),(lt=Ya||ug(n,a,lt,r,j,ot,B)||e!==null&&e.dependencies!==null&&cc(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ot,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ot,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ot),f.props=r,f.state=ot,f.context=B,r=lt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,wr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Vs(n,e.child,null,c),n.child=Vs(n,null,a,c)):En(e,n,a,c),n.memoizedState=f.state,e=n.child):e=ba(e,n,c),e}function Ag(e,n,a,r){return Os(),n.flags|=256,En(e,n,a,r),n.child}var uh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fh(e){return{baseLanes:e,cachePool:m0()}}function hh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=pi),e}function Rg(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(Fn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(c?Ja(n):ja(),(e=Je)?(e=K_(e,Ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Va!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=r0(e),a.return=n,n.child=a,Rn=n,Je=null)):e=null,e===null)throw Xa(n);return fd(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ja(),c=n.mode,f=wc({mode:"hidden",children:f},c),r=Ls(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=fh(a),r.childLanes=hh(e,S,a),n.memoizedState=uh,jo(null,r)):(Ja(n),dh(n,f))}var D=e.memoizedState;if(D!==null){var B=D.dehydrated;if(B!==null)return qM(e,n,f,S,r,B,D,a)}return c?(ja(),c=r.fallback,f=n.mode,D=e.child,B=D.sibling,r=va(D,{mode:"hidden",children:r.children}),r.subtreeFlags=D.subtreeFlags&1206910976,B!==null?c=va(B,c):(c=Ls(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,jo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=fh(a):(f=c.cachePool,f!==null?(D=_n._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=m0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=hh(e,S,a),n.memoizedState=uh,jo(e.child,r)):(Ja(n),a=e.child,e=a.sibling,a=va(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function dh(e,n){return n=wc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function wc(e,n){return e=ni(22,e,null,n),e.lanes=0,e}function Dc(e,n,a){return Vs(n,e.child,null,a),e=dh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function qM(e,n,a,r,c,f,S,D){if(a)return n.flags&256?(Ja(n),n.flags&=-257,Dc(e,n,D)):n.memoizedState!==null?(ja(),n.child=e.child,n.flags|=128,null):(ja(),f=c.fallback,S=n.mode,c=wc({mode:"visible",children:c.children},S),f=Ls(f,S,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Vs(n,e.child,null,D),c=n.child,c.memoizedState=fh(D),c.childLanes=hh(e,r,D),n.memoizedState=uh,jo(null,c));if(Ja(n),fd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ho({value:c,source:null,stack:null})),Dc(e,n,D)}if(xn||Is(e,n,D,!1),r=(D&e.childLanes)!==0,xn||r){if(Qa.current!==null)return Dc(e,n,D);if(r=Qe,r!==null&&(c=za(r,D),c!==0&&c!==S.retryLane))throw S.retryLane=c,Us(e,c),ri(r,e,c),lh;return ud(f)||Zc(),Dc(e,n,D)}return ud(f)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,Je=wi(f.nextSibling),Rn=n,Me=!0,ka=null,Ri=!1,e!==null&&c0(n,e),n=dh(n,c.children),n.flags|=134221824,n)}function Cg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),lc(e.return,n,a)}function wg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&_c(a)===null&&(n=e),e=e.sibling}return n}function Nc(e,n,a,r,c,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function ph(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function mh(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=Fn.current;if(n.flags&128)return Zo(n,S),null;var D=(S&2)!==0;if(D?(S=S&1|2,n.flags|=128):S&=1,Zo(n,S),c==="backwards"&&e!==null?(ph(e),En(e,n,r,a),ph(e)):En(e,n,r,a),r=Me?zo:0,!D&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cg(e,a,n);else if(e.tag===19)Cg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=wg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ph(n)),Nc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&_c(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Nc(n,!0,a,null,f,r);break;case"together":Nc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=wg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,f,r)}return n.child}function Dg(e,n,a){var r=n.pendingProps;return Wa(n,n.type,r.value),En(e,n,r.children,a),n.child}function ba(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ns|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Is(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=va(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=va(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function gh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&cc(e)))}function YM(e,n,a){switch(n.tag){case 3:Ln(n,n.stateNode.containerInfo),Wa(n,_n,e.memoizedState.cache),Os();break;case 27:case 5:Vn(n);break;case 4:Ln(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Gf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ja(n),n.flags|=128,null;r=Is(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Rg(e,n,a):(Ja(n),e=ba(e,n,a),e!==null?e.sibling:null)}Ja(n);break;case 19:if(n.flags&128)return mh(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Is(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return mh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Zo(n,Fn.current),r)break;return null;case 22:return n.lanes=0,Mg(e,n,a,n.pendingProps);case 24:Wa(n,_n,e.memoizedState.cache)}return ba(e,n,a)}function Ng(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)xn=!0;else{if(!gh(e,a)&&(n.flags&128)===0)return xn=!1,YM(e,n,a);xn=(e.flags&131072)!==0}else xn=!1,Me&&(n.flags&1048576)!==0&&l0(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Hs(n.elementType),n.type=e,typeof e=="function")Ef(e)?(r=Xs(e,r),n.tag=1,n=Tg(null,n,e,r,a)):(n.tag=0,n=ch(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===Y){n.tag=11,n=vg(null,n,e,r,a);break t}else if(c===nt){n.tag=14,n=xg(null,n,e,r,a);break t}else if(c===K){n.tag=10,n.type=e,n=Dg(null,n,a);break t}}throw n=It(e)||e,Error(s(306,n,""))}}return n;case 0:return ch(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Xs(r,n.pendingProps),Tg(e,n,r,c,a);case 3:t:{if(Ln(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,If(e,n),Yo(n,r,null,a);var S=n.memoizedState;if(r=S.cache,Wa(n,_n,r),r!==f.cache&&Df(n,[_n],a,!0),qo(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Ag(e,n,r,a);break t}else if(r!==c){c=bi(Error(s(424)),n),Ho(c),n=Ag(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Je=wi(e.firstChild),Rn=n,Me=!0,ka=null,Ri=!0,a=M0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Os(),r===c){n=ba(e,n,a);break t}En(e,n,r,a)}n=n.child}return n;case 26:return wr(e,n),e===null?(a=nv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=P_(n.type,n.pendingProps,dn.current,n)):n.memoizedState=nv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Vn(n),e===null&&Me&&(r=n.stateNode=j_(n.type,n.pendingProps,dn.current),Rn=n,Ri=!0,c=Je,rs(n.type)?(hd=c,Je=wi(r.firstChild)):Je=c),En(e,n,n.pendingProps.children,a),wr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((c=r=Je)&&(r=Gy(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,Rn=n,Je=wi(r.firstChild),Ri=!1,c=!0):c=!1),c||Xa(n)),Vn(n),c=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,r=f.children,id(c,f)?r=null:S!==null&&id(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Xf(e,n,IM,null,null,a),Yr._currentValue=c),wr(e,n),En(e,n,r,a),n.child;case 6:return e===null&&Me&&((e=a=Je)&&(a=Vy(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,Rn=n,Je=null,e=!0):e=!1),e||Xa(n)),null;case 13:return Rg(e,n,a);case 4:return Ln(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Vs(n,null,r,a):En(e,n,r,a),n.child;case 11:return vg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,wr(e,n),En(e,n,r,a),n.child;case 8:return En(e,n,n.pendingProps.children,a),n.child;case 12:return En(e,n,n.pendingProps.children,a),n.child;case 10:return Dg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Fs(n),c=Pn(c),r=r(c),n.flags|=1,En(e,n,r,a),n.child;case 14:return xg(e,n,n.type,n.pendingProps,a);case 15:return Sg(e,n,n.type,n.pendingProps,a);case 19:return mh(e,n,a);case 31:return WM(e,n,a);case 22:return Mg(e,n,a,n.pendingProps);case 24:return Fs(n),r=Pn(_n),e===null?(c=Lf(),c===null&&(c=Qe,f=Nf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Pf(n),Wa(n,_n,c)):((e.lanes&a)!==0&&(If(e,n),Yo(n,null,null,a),qo()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Wa(n,_n,r)):(r=f.cache,Wa(n,_n,r),r!==c.cache&&Df(n,[_n],a,!0))),En(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Me&&rc(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:wr(e,n),En(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function _h(e,n,a,r,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?rv(n,r):rv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(h_())e.flags|=8192;else throw Gs=dc,Of}else e.flags&=-16777217}function Ug(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ov(n))if(h_())e.flags|=8192;else throw Gs=dc,Of}function Uc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?or():536870912,e.lanes|=n,Or|=n)}function $o(e,n){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function ZM(e,n,a){var r=n.pendingProps;switch(Af(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ma(_n),Q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(yr(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Cf())),je(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Ta(n),f!==null?(je(n),Ug(n,f)):(je(n),_h(n,c,null,r,a))):f?f!==e.memoizedState?(Ta(n),je(n),Ug(n,f)):(je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),je(n),_h(n,c,e,r,a)),null;case 27:if(ze(n),a=dn.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}e=hn.current,yr(n)?u0(n):(e=j_(c,r,a),n.stateNode=e,Ta(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(ze(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}if(f=hn.current,yr(n))u0(n);else{var S=ul(dn.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[yn]=n,f[On]=r;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(zn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ta(n)}}return je(n),n.subtreeFlags&=-33554433,_h(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=dn.current,yr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Rn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[yn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||N_(e.nodeValue,a)),e||Xa(n,!0)}else e=ul(e).createTextNode(r),e[yn]=n,n.stateNode=e}return je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=yr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[yn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),e=!1}else a=Cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=yr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[yn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),c=!1}else c=Cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Uc(n,n.updateQueue),je(n),null);case 4:return Q(),e===null&&jh(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return Ma(n.type),je(n),null;case 19:if(Vf(n),r=n.memoizedState,r===null)return je(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)$o(r,!1);else{if(un!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=_c(e),f!==null){for(n.flags|=128,$o(r,!1),e=f.updateQueue,n.updateQueue=e,Uc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)s0(a,e),a=a.sibling;return Zo(n,Fn.current&1|2),Me&&xa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ht()>Xc&&(n.flags|=128,c=!0,$o(r,!1),n.lanes=4194304)}else{if(!c)if(e=_c(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Uc(n,e),$o(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Me)return je(n),null}else 2*ht()-r.renderingStartTime>Xc&&a!==536870912&&(n.flags|=128,c=!0,$o(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ht(),e.sibling=null,f=Fn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Me?Zo(n,f):(a=f,ne(In,n),ne(Fn,a),kn===null&&(kn=n)),Me&&xa(n,r.treeForkCount),e}return je(n),null;case 22:case 23:return fi(n),Hf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&Uc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ue(zs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(_n),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(s(156,n.tag))}function KM(e,n){switch(Af(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(_n),Q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ze(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Vf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Q(),null;case 10:return Ma(n.type),null;case 22:case 23:return fi(n),Hf(),e!==null&&Ue(zs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(_n),null;case 25:return null;default:return null}}function Lg(e,n){switch(Af(n),n.tag){case 3:Ma(_n),Q();break;case 26:case 27:case 5:ze(n);break;case 4:Q();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Vf(n);break;case 10:Ma(n.type);break;case 22:case 23:fi(n),Hf(),e!==null&&Ue(zs);break;case 24:Ma(_n)}}function tl(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(D){Ve(n,n.return,D)}}function $a(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var S=r.inst,D=S.destroy;if(D!==void 0){S.destroy=void 0,c=n;var B=a,tt=D;try{tt()}catch(lt){Ve(c,B,lt)}}}r=r.next}while(r!==f)}}catch(lt){Ve(n,n.return,lt)}}function Og(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{E0(n,a)}catch(r){Ve(e,e.return,r)}}}function Pg(e,n,a){a.props=Xs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(e,n,r)}}function Ji(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,f=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=V_(f)),r=c.ref;break;case 7:if(e.stateNode===null){var S=new gi(e);g(e.child,!1,zy,S,void 0,void 0),e.stateNode=S}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(D){Ve(e,n,D)}}function Bn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(e,n,c)}else a.current=null}function Lc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Z_(e.stateNode,n[a])}function Ig(e){for(var n=e.return;n!==null&&(xh(n)&&Z_(e.stateNode,n.stateNode),!vh(n));)n=n.return}function el(e){for(var n=e.return;n!==null&&(xh(n)&&Hy(e.stateNode,n.stateNode),!vh(n));)n=n.return}function vh(e){return e.tag===5||e.tag===3||e.tag===27}function xh(e){return e&&e.tag===7&&e.stateNode!==null}function Sh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(e,e.return,c)}}function Mh(e,n,a){try{var r=e.stateNode;My(r,e.type,a,n),r[On]=n}catch(c){Ve(e,e.return,c)}}function Fg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&rs(e.type)||e.tag===4}function yh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Fg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&rs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Eh(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Lc(e,r),re=!0;else if(c!==4&&(c===27&&(Lc(e,r),r=null,rs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Eh(e,n,a,r),e=e.sibling;e!==null;)Eh(e,n,a,r),e=e.sibling}function Oc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Lc(e,r),re=!0;else if(c!==4&&(c===27&&(Lc(e,r),r=null,rs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Oc(e,n,a,r),e=e.sibling;e!==null;)Oc(e,n,a,r),e=e.sibling}function Bg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);zn(n,r,a),n[yn]=e,n[On]=a}catch(f){Ve(e,e.return,f)}}var Pc=!1,hi=null;function zg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Pc=!0)}var ji=null;function Hg(){var e=ji;return ji=null,e}var ii=0;function Dr(e,n,a,r,c){return ii=0,Gg(e.child,n,a,r,c)}function Gg(e,n,a,r,c){for(var f=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(r!==null){var D=rd(S);r.push(D),D.view&&(f=!0)}else f||rd(S).view&&(f=!0);Pc=!0,H_(S,ii===0?n:n+"_"+ii,a),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Gg(e.child,n,a,r,c)&&(f=!0));e=e.sibling}return f}function $i(e,n){for(;e!==null;)e.tag===5?G_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$i(e.child,n)),e=e.sibling}function Ic(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ic(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=_a(n.default,n.share),n!=="none"&&(Dr(e,a,n,null,!1)||$i(e.child,!1))}e=e.sibling}}function bh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),f=_a(r.default,a.paired?r.share:r.enter);f!=="none"?Dr(e,c,f,null,!1)?(Ic(e),a.paired||n||Br(e,r.onEnter)):$i(e.child,!1):Ic(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bh(e,n),e=e.sibling;else Ic(e)}function Th(e){if(hi!==null&&hi.size!==0){var n=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=_a(a.default,a.share);if(f!=="none"&&(Dr(e,r,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,Br(e,a.onShare)):$i(e.child,!1)),n.delete(r),n.size===0)break}}}Th(e)}e=e.sibling}}}function Ah(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=hi!==null?hi.get(a):void 0,c=_a(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Dr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,hi.delete(a),Br(e,n.onShare)):Br(e,n.onExit):$i(e.child,!1)),hi!==null&&Th(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ah(e),e=e.sibling;else hi!==null&&Th(e)}function Vg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=_a(n.default,n.update),e.flags&=-5,n!=="none"&&Dr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vg(e);e=e.sibling}}function Rh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,$i(e.child,!1))}Rh(e)}e=e.sibling}}function Fc(e){if(e.tag===30)e.stateNode.paired=null,$i(e.child,!1),Rh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fc(e),e=e.sibling;else Rh(e)}function kg(e){for(e=e.child;e!==null;)e.tag===30?$i(e.child,!1):(e.subtreeFlags&33554432)!==0&&kg(e),e=e.sibling}function Ch(e,n,a,r,c,f,S){for(var D=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ii<f.length){var tt=f[ii],lt=rd(B);(tt.view||lt.view)&&(D=!0);var vt;if(vt=(e.flags&4)===0)if(lt.clip)vt=!0;else{vt=tt.rect;var j=lt.rect;vt=vt.y!==j.y||vt.x!==j.x||vt.height!==j.height||vt.width!==j.width}vt&&(e.flags|=4),lt.abs?lt=!tt.abs:(tt=tt.rect,lt=lt.rect,lt=tt.height!==lt.height||tt.width!==lt.width),lt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&H_(B,ii===0?a:a+"_"+ii,c),D&&(e.flags&4)!==0||(ji===null&&(ji=[]),ji.push(B,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:Ch(e,n.child,a,r,c,f,S)&&(D=!0));n=n.sibling}return D}function Xg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),f=_a(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,r=e;var D=e.child;ii=0,c=Ch(r,D,c,c,f,S,!1),(e.flags&4)!==0&&c&&Br(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Xg(e);e=e.sibling}}var Cn=!1,Fe=!1,ta=!1,wh=!1,Wg=typeof WeakSet=="function"?WeakSet:Set,wn=null,ea=!1,nl=!1,Bc=!1,Dh=!1;function QM(e,n,a){if(e=e.containerInfo,ed=Zr,e=Km(e),gf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break t}var D=0,B=-1,tt=-1,lt=0,vt=0,j=e,ot=null;e:for(;;){for(var Vt;j!==r||f!==0&&j.nodeType!==3||(B=D+f),j!==S||c!==0&&j.nodeType!==3||(tt=D+c),j.nodeType===3&&(D+=j.nodeValue.length),(Vt=j.firstChild)!==null;)ot=j,j=Vt;for(;;){if(j===e)break e;if(ot===r&&++lt===f&&(B=D),ot===S&&++vt===c&&(tt=D),(Vt=j.nextSibling)!==null)break;j=ot,ot=j.parentNode}j=Vt}r=B===-1||tt===-1?null:{start:B,end:tt}}else r=null}r=r||{start:0,end:0}}else r=null;for(nd={focusedElem:e,selectionRange:r},Zr=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(e=wn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&Ah(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&zg(e),zc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ah(r),zc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&zg(e),zc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,wn=r):(a&&Vg(e),zc(a))}}hi=null}function zc(e){for(;wn!==null;){var n=wn,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=Xs(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){Ve(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)cd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":cd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=_a(c.default,c.update),c!=="none"&&Dr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,wn=r;break}wn=n.return}}function qg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(e,a),r&4&&tl(5,a);break;case 1:if(na(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Ve(a,a.return,S)}else{var c=Xs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Ve(a,a.return,S)}}r&64&&Og(a),r&512&&Ji(a,a.return);break;case 3:if(na(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{E0(e,n)}catch(S){Ve(a,a.return,S)}}break;case 27:n===null&&r&4&&Bg(a);case 26:case 5:na(e,a),n===null&&r&4&&Sh(a),r&512&&Ji(a,a.return);break;case 12:na(e,a);break;case 31:na(e,a),r&4&&Qg(e,a);break;case 13:na(e,a),r&4&&Jg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ly.bind(null,a),ky(e,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Cn,c=Fe,Cn=r,(Fe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(e,a,r)):na(e,a),Cn=n,Fe=c}break;case 30:na(e,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:na(e,a)}}function Nh(e,n){for(e=e.child;e!==null;)Yg(e,n),e=e.sibling}function Yg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(B){Ve(e,e.return,B)}Uh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,re=!0}catch(B){Ve(e,e.return,B)}break;case 18:try{var D=e.stateNode;n?z_(D,!0):z_(e.stateNode,!1)}catch(B){Ve(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&Nh(e,n);break;default:Nh(e,n)}}function Uh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:Yg(a,r);break t;case 22:a.memoizedState===null&&Uh(a,r);break t;default:Uh(a,r)}}e=e.sibling}}function Zg(e){var n=e.alternate;n!==null&&(e.alternate=null,Zg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Nt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var en=null,ai=!1;function Fi(e,n,a){for(a=a.child;a!==null;)Kg(e,n,a),a=a.sibling}function Kg(e,n,a){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(Jt,a)}catch{}switch(a.tag){case 26:Fe||Bn(a,n),Fi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Bn(a,n),el(a);var r=en,c=ai;rs(a.type)&&(en=a.stateNode,ai=!1),Fi(e,n,a),$_(a.stateNode,a.type,a.memoizedProps),en=r,ai=c;break;case 5:Fe||Bn(a,n),el(a);case 6:if(a.tag===6&&el(a),r=en,c=ai,en=null,Fi(e,n,a),en=r,ai=c,en!==null)if(ai)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),re=!0}catch(f){Ve(a,n,f)}else try{en.removeChild(a.stateNode),re=!0}catch(f){Ve(a,n,f)}break;case 18:en!==null&&(ai?(e=en,B_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Kr(e)):B_(en,a.stateNode));break;case 4:r=en,c=ai,en=a.stateNode.containerInfo,ai=!0,Fi(e,n,a),en=r,ai=c;break;case 0:case 11:case 14:case 15:$a(2,a,n),Fe||$a(4,a,n),Fi(e,n,a);break;case 1:Fe||(Bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Pg(a,n,r)),Fi(e,n,a);break;case 21:Fi(e,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Fi(e,n,a),Fe=r;break;case 30:Bn(a,n),Fi(e,n,a);break;case 7:Fe||Bn(a,n),Fi(e,n,a);break;default:Fi(e,n,a)}}function Qg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Kr(e)}catch(a){Ve(n,n.return,a)}}}function Jg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kr(e)}catch(a){Ve(n,n.return,a)}}function JM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Wg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Wg),n;default:throw Error(s(435,e.tag))}}function Hc(e,n){var a=JM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=cy.bind(null,e,r);r.then(c,c)}})}function Qn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=e,D=n,B=D;t:for(;B!==null;){switch(B.tag){case 27:if(rs(B.type)){en=B.stateNode,ai=!1;break t}break;case 5:en=B.stateNode,ai=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,ai=!0;break t}B=B.return}if(en===null)throw Error(s(160));Kg(S,D,f),en=null,ai=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)jg(n,e,a),n=n.sibling}var Bi=null;function jg(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}Qn(n,e,a),Jn(e),c&4&&($a(3,e,e.return),tl(3,e),$a(5,e,e.return));break;case 1:Qn(n,e,a),Jn(e),c&512&&(Fe||r===null||Bn(r,r.return)),c&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Bi,Qn(n,e,a),Jn(e),c&512&&(Fe||r===null||Bn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Cn)e.stateNode=P_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Dt]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),zn(r,n,a),r[yn]=e,Bt(r),n=r;break t;case"link":if(f=sv("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break e}}r=c.createElement(n),zn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=sv("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break e}}r=c.createElement(n),zn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[yn]=e,Bt(r),n=r}e.stateNode=n}else Cn||gd(f,e.type,e.stateNode);else e.stateNode=av(f,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Cn||gd(f,e.type,e.stateNode):av(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Mh(e,e.memoizedProps,r.memoizedProps);break;case 27:Qn(n,e,a),Jn(e),c&512&&(Fe||r===null||Bn(r,r.return)),r!==null&&c&4&&Mh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ta,ta=!1,Qn(n,e,a),ta=f,Jn(e),c&512&&(Fe||r===null||Bn(r,r.return)),e.flags&32){n=e.stateNode;try{hr(n,""),re=!0}catch(lt){Ve(e,e.return,lt)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Mh(e,n,r!==null?r.memoizedProps:n)),c&1024&&(wh=!0);break;case 6:if(Qn(n,e,a),Jn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,re=!0}catch(lt){Ve(e,e.return,lt)}}break;case 3:if(re=!1,eu=null,f=Bi,Bi=fl(n.containerInfo),Qn(n,e,a),Bi=f,Jn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Kr(n.containerInfo)}catch(lt){Ve(e,e.return,lt)}wh&&(wh=!1,$g(e)),re=!1;break;case 4:c=ta,ta=Cn,r=ws(),f=Bi,Bi=fl(e.stateNode.containerInfo),Qn(n,e,a),Jn(e),Bi=f,re&&nl&&(Bc=!0),re=r,ta=c;break;case 12:Qn(n,e,a),Jn(e);break;case 31:Qn(n,e,a),Jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Hc(e,n)));break;case 13:Qn(n,e,a),Jn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(kc=ht()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Hc(e,n)));break;case 22:f=e.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var D=Cn,B=Fe,tt=ta;Cn=D||f,ta=tt||f,Fe=B||S,Qn(n,e,a),Fe=B,ta=tt,Cn=D,Jn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||Cn||Fe||(n=S||Fe,a=Cn,r=Fe,Cn=f||Cn,Fe=n,ts(e,2),Cn=a,Fe=r),!f&&ta||Nh(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Hc(e,a))));break;case 19:Qn(n,e,a),Jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Hc(e,n)));break;case 30:c&512&&(Fe||r===null||Bn(r,r.return)),c=ws(),f=nl,S=(a&335544064)===a,D=e.memoizedProps,nl=S&&_a(D.default,D.update)!=="none",Qn(n,e,a),Jn(e),S&&r!==null&&re&&(e.flags|=4),nl=f,re=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Qn(n,e,a),Jn(e)}}function Jn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Fg(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(xh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(vh(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,B=yh(e);Oc(e,B,D,S);break;case 5:var tt=a.stateNode;a.flags&32&&(hr(tt,""),a.flags&=-33);var lt=yh(e);Oc(e,lt,tt,S);break;case 3:case 4:var vt=a.stateNode.containerInfo,j=yh(e);Eh(e,j,vt,S);break;default:throw Error(s(161))}}catch(ot){Ve(e,e.return,ot)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function $g(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;$g(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zr=!0,n.reset(),Zr=!1),e=e.sibling}}function Nr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)t_(n,e),n=n.sibling;else Xg(n)}function t_(e,n){var a=e.alternate;if(a===null)bh(e,!1);else switch(e.tag){case 3:if(Dh=ea=!1,Hg(),Nr(n,e),!ea&&!Bc){if(e=ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];G_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dh=!0}ji=null;break;case 5:Nr(n,e);break;case 4:r=ea,ea=!1,Nr(n,e),ea&&(Bc=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?bh(e,!1):Nr(n,e));break;case 30:r=ea,c=Hg(),ea=!1,Nr(n,e),ea&&(e.flags|=4);var f=e.memoizedProps,S=e.stateNode;n=ga(f,S),S=ga(a.memoizedProps,S);var D=_a(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ii=0,n=Ch(e,a,n,S,D,f,!0),ii!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Br(e,e.memoizedProps.onUpdate),ji=c):c!==null&&(c.push.apply(c,ji),ji=c),ea=(e.flags&32)!==0?!0:r;break;default:Nr(n,e)}}function na(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)qg(e,n.alternate,n),n=n.sibling}function ts(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),ts(a,r);break;case 1:Bn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Pg(a,a.return,c),ts(a,r);break;case 27:(r&2)!==0&&$_(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||el(a),ts(a,r);break;case 6:el(a);break;case 26:Bn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),ts(a,r);break;case 22:a.memoizedState===null&&ts(a,r);break;case 30:Bn(a,a.return),ts(a,r);break;case 7:Bn(a,a.return);default:ts(a,r)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,S=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(c,f,a),tl(4,f);break;case 1:if(zi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Ve(r,r.return,lt)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var tt=c.shared.hiddenCallbacks;if(tt!==null)for(c.shared.hiddenCallbacks=null,c=0;c<tt.length;c++)y0(tt[c],B)}catch(lt){Ve(r,r.return,lt)}}D&&S&64&&Og(f),Ji(f,f.return);break;case 27:(a&2)!==0&&Bg(f);case 5:f.tag!==5&&f.tag!==27||Ig(f),zi(c,f,a),D&&r===null&&S&4&&Sh(f),Ji(f,f.return);break;case 6:Ig(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Cn||gd(fl(B.ownerDocument),f.type,B),zi(c,f,a),D&&r===null&&S&4&&Sh(f),Ji(f,f.return);break;case 12:zi(c,f,a);break;case 31:zi(c,f,a),D&&S&4&&Qg(c,f);break;case 13:zi(c,f,a),D&&S&4&&Jg(c,f);break;case 22:f.memoizedState===null&&zi(c,f,a),Ji(f,f.return);break;case 30:zi(c,f,a),Ji(f,f.return);break;case 7:Ji(f,f.return);default:zi(c,f,a)}n=n.sibling}}function Lh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Go(a))}function Oh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Go(e))}function Ci(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)e_(e,n,a,r),n=n.sibling;else c&&kg(n)}function e_(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(e,n,a,r),f&2048&&tl(9,n);break;case 1:Ci(e,n,a,r);break;case 3:Ci(e,n,a,r),c&&Dh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Go(f)));break;case 12:if(f&2048){Ci(e,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,D=S.id,B=S.onPostCommit;typeof B=="function"&&B(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(tt){Ve(n,n.return,tt)}}else Ci(e,n,a,r);break;case 31:Ci(e,n,a,r);break;case 13:Ci(e,n,a,r);break;case 23:break;case 22:S=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&Fc(D),S._visibility&2?Ci(e,n,a,r):il(e,n)):(c&&D!==null&&D.memoizedState!==null&&Fc(n),S._visibility&2?Ci(e,n,a,r):(S._visibility|=2,Ur(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Lh(D,n);break;case 24:Ci(e,n,a,r),f&2048&&Oh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),Ci(e,n,a,r);break;default:Ci(e,n,a,r)}}function Ur(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,D=a,B=r,tt=S.flags;switch(S.tag){case 0:case 11:case 15:Ur(f,S,D,B,c),tl(8,S);break;case 23:break;case 22:var lt=S.stateNode;S.memoizedState!==null?lt._visibility&2?Ur(f,S,D,B,c):il(f,S):(lt._visibility|=2,Ur(f,S,D,B,c)),c&&tt&2048&&Lh(S.alternate,S);break;case 24:Ur(f,S,D,B,c),c&&tt&2048&&Oh(S.alternate,S);break;default:Ur(f,S,D,B,c)}n=n.sibling}}function il(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:il(a,r),c&2048&&Lh(r.alternate,r);break;case 24:il(a,r),c&2048&&Oh(r.alternate,r);break;default:il(a,r)}n=n.sibling}}var Ws=8192;function qs(e,n,a){if(e.subtreeFlags&Ws)for(e=e.child;e!==null;)n_(e,n,a),e=e.sibling}function n_(e,n,a){switch(e.tag){case 26:qs(e,n,a),e.flags&Ws&&(e.memoizedState!==null?i1(a,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&cv(a,e)));break;case 5:qs(e,n,a),e.flags&Ws&&(e=e.stateNode,(n&335544128)===n&&cv(a,e));break;case 3:case 4:var r=Bi;Bi=fl(e.stateNode.containerInfo),qs(e,n,a),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ws,Ws=16777216,qs(e,n,a),Ws=r):qs(e,n,a));break;case 30:if((e.flags&Ws)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,hi===null&&(hi=new Map),hi.set(r,c)}qs(e,n,a);break;default:qs(e,n,a)}}function i_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function al(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,s_(r,e)}i_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)a_(e),e=e.sibling}function a_(e){switch(e.tag){case 0:case 11:case 15:al(e),e.flags&2048&&$a(9,e,e.return);break;case 3:al(e);break;case 12:al(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Gc(e)):al(e);break;default:al(e)}}function Gc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,s_(r,e)}i_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Gc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Gc(n));break;default:Gc(n)}e=e.sibling}}function s_(e,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Go(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,wn=r;else t:for(a=e;wn!==null;){r=wn;var c=r.sibling,f=r.return;if(Zg(r),r===a){wn=null;break t}if(c!==null){c.return=f,wn=c;break t}wn=f}}}var jM={getCacheForType:function(e){var n=Pn(_n),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(_n).controller.signal}},$M=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,ye=null,be=0,Ge=0,di=null,es=!1,Lr=!1,Ph=!1,Aa=0,un=0,ns=0,Ys=0,Vc=0,pi=0,Or=0,sl=null,si=null,Ih=!1,kc=0,r_=0,Xc=1/0,Wc=null,is=null,rn=0,Hi=null,Zs=null,ia=0,Fh=0,Bh=null,o_=null,Pr=null,Ir=null,Fr=null,rl=0,qc=null;function mi(){return(Ie&2)!==0&&be!==0?be&-be:bt.T!==null?Zh():wo()}function l_(){if(pi===0)if((be&536870912)===0||Me){var e=li;li<<=1,(li&3932160)===0&&(li=262144),pi=e}else pi=536870912;return e=In.current,e!==null&&(e.flags|=32),pi}function Br(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=V_(ga(e.memoizedProps,a))),Ir===null&&(Ir=[]),Ir.push(n.bind(null,r))}}function ri(e,n,a){(e===Qe&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(zr(e,0),as(e,be,pi,!1)),Ba(e,a),((Ie&2)===0||e!==Qe)&&(e===Qe&&((Ie&2)===0&&(Ys|=a),un===4&&as(e,be,pi,!1)),aa(e))}function c_(e,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Fa(e,n),c=r?ny(e,n):Hh(e,n,!0),f=r;do{if(c===0){Lr&&!r&&as(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!ty(a)){c=Hh(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var D=e;c=sl;var B=D.current.memoizedState.isDehydrated;if(B&&(zr(D,S).flags|=256),S=Hh(D,S,!1),S!==2&&S!==6){if(Ph&&!B){D.errorRecoveryDisabledLanes|=f,Ys|=f,c=4;break t}f=si,si=c,f!==null&&(si===null?si=f:si.push.apply(si,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){zr(e,0),as(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:as(r,n,pi,!es);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=kc+300-ht(),10<c)){if(as(r,n,pi,!es),rr(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=sd(u_.bind(null,r,a,si,Wc,Ih,n,pi,Ys,Or,es,f,"Throttled",-0,0),c);break t}u_(r,a,si,Wc,Ih,n,pi,Ys,Or,es,f,null,-0,0)}}break}while(!0);aa(e)}function u_(e,n,a,r,c,f,S,D,B,tt,lt,vt,j,ot){e.timeoutHandle=-1;var Vt=n.subtreeFlags,Qt=(f&335544064)===f;if(vt=null,(Qt||Vt&8192||(Vt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},hi=null,n_(n,f,vt),Qt&&(Vt=vt,Qt=e.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Vt.count++,Vt.waitingForViewTransition=!0,Vt=pl.bind(Vt),Qt.finished.then(Vt,Vt))),Vt=(f&62914560)===f?kc-ht():(f&4194048)===f?r_-ht():0,Vt=a1(vt,Vt),Vt!==null)){ia=f,e.cancelPendingCommit=Vt(v_.bind(null,e,n,f,a,r,c,S,D,B,tt,lt,vt,null,j,ot)),as(e,f,S,!tt);return}v_(e,n,f,a,r,c,S,D,B,tt,lt,vt)}function ty(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ui(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function as(e,n,a,r){n=To(e,n),n&=~Vc,n&=~Ys,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-qt(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&Ao(e,a,n)}function Yc(){return(Ie&6)===0?(ol(0),!1):!0}function zh(){if(ye!==null){if(Ge===0)var e=ye.return;else e=ye,Sa=Ps=null,Yf(e),Tr=null,Xo=0,e=ye;for(;e!==null;)Lg(e.alternate,e),e=e.return;ye=null}}function zr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,by(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,zh(),Qe=e,ye=a=va(e.current,null),be=n,Ge=0,di=null,es=!1,Lr=Fa(e,n),Ph=!1,Or=pi=Vc=Ys=ns=un=0,si=sl=null,Ih=!1,Aa=To(e,n),ec(),a}function f_(e,n){ge=null,bt.H=Ac,n===br||n===hc?(n=v0(),Ge=3):n===Of?(n=v0(),Ge=4):Ge=n===lh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,ye===null&&(un=1,Rc(e,bi(n,e.current)))}function h_(){var e=In.current;return e===null?!0:(be&4194048)===be?kn===null:(be&62914560)===be||(be&536870912)!==0?e===kn:!1}function d_(){var e=bt.H;return bt.H=Ac,e===null?Ac:e}function p_(){var e=bt.A;return bt.A=jM,e}function Zc(){un=4,es||(be&4194048)!==be&&In.current!==null||(Lr=!0),(ns&134217727)===0&&(Ys&134217727)===0||Qe===null||as(Qe,be,pi,!1)}function Hh(e,n,a){var r=Ie;Ie|=2;var c=d_(),f=p_();(Qe!==e||be!==n)&&(Wc=null,zr(e,n)),n=!1;var S=un;t:do try{if(Ge!==0&&ye!==null){var D=ye,B=di;switch(Ge){case 8:zh(),S=6;break t;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var tt=Ge;if(Ge=0,di=null,Hr(e,D,B,tt),a&&Lr){S=0;break t}break;default:tt=Ge,Ge=0,di=null,Hr(e,D,B,tt)}}ey(),S=un;break}catch(lt){f_(e,lt)}while(!0);return n&&e.shellSuspendCounter++,Sa=Ps=null,Ie=r,bt.H=c,bt.A=f,ye===null&&(Qe=null,be=0,ec()),S}function ey(){for(;ye!==null;)m_(ye)}function ny(e,n){var a=Ie;Ie|=2;var r=d_(),c=p_();Qe!==e||be!==n?(Wc=null,Xc=ht()+500,zr(e,n)):Lr=Fa(e,n);t:do try{if(Ge!==0&&ye!==null){n=ye;var f=di;e:switch(Ge){case 1:Ge=0,di=null,Hr(e,n,f,1);break;case 2:case 9:if(g0(f)){Ge=0,di=null,g_(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==e||(Ge=7),aa(e)},f.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:g0(f)?(Ge=0,di=null,g_(n)):(Ge=0,di=null,Hr(e,n,f,7));break;case 5:var S=null;switch(ye.tag){case 26:S=ye.memoizedState;case 5:case 27:var D=ye;if(S?ov(S):D.stateNode.complete){Ge=0,di=null;var B=D.sibling;if(B!==null)ye=B;else{var tt=D.return;tt!==null?(ye=tt,Kc(tt)):ye=null}break e}}Ge=0,di=null,Hr(e,n,f,5);break;case 6:Ge=0,di=null,Hr(e,n,f,6);break;case 8:zh(),un=6;break t;default:throw Error(s(462))}}iy();break}catch(lt){f_(e,lt)}while(!0);return Sa=Ps=null,bt.H=r,bt.A=c,Ie=a,ye!==null?0:(Qe=null,be=0,ec(),un)}function iy(){for(;ye!==null&&!Ut();)m_(ye)}function m_(e){var n=Ng(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?Kc(e):ye=n}function g_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=bg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=bg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Yf(n);var r=n;r===Rn&&(Me?(oc(r),r.tag===5&&r.stateNode!=null&&(Je=r.stateNode)):(oc(r),Me=!0));default:Lg(a,n),n=ye=s0(n,Aa),n=Ng(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?Kc(e):ye=n}function Hr(e,n,a,r){Sa=Ps=null,Yf(n),Tr=null,Xo=0;var c=n.return;try{if(XM(e,c,n,a,be)){un=1,Rc(e,bi(a,e.current)),ye=null;return}}catch(f){if(c!==null)throw ye=c,f;un=1,Rc(e,bi(a,e.current)),ye=null;return}n.flags&32768?(Me||r===1?e=!0:Lr||(be&536870912)!==0?e=!1:(es=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),__(n,e)):Kc(n)}function Kc(e){var n=e;do{if((n.flags&32768)!==0){__(n,es);return}e=n.return;var a=ZM(n.alternate,n,Aa);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=e}while(n!==null);un===0&&(un=5)}function __(e,n){do{var a=KM(e.alternate,e);if(a!==null){a.flags&=32767,ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ye=e;return}ye=e=a}while(e!==null);un=6,ye=null}function v_(e,n,a,r,c,f,S,D,B,tt,lt,vt){e.cancelPendingCommit=null;do Qc();while(rn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Qe&&(ye=Qe=null,be=0),Zs=n,Hi=e,ia=a,Bh=c,o_=r,ay(e,n,a,S,D,B,vt)}}function ay(e,n,a,r,c,f,S){var D=n.lanes|n.childLanes;if(Fh=D,D|=Mf,cr(e,a,D,r,c,f),Ir=null,(a&335544064)===a?(Fr=UM(e),r=10262):(Fr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,uy(mt,function(){return Xh(),null})):(e.callbackNode=null,e.callbackPriority=0),Pc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,c=zt.p,zt.p=2,f=Ie,Ie|=4;try{QM(e,n,a)}finally{Ie=f,zt.p=c,bt.T=r}}rn=1,Pc?Pr=Dy(S,e.containerInfo,Fr,Gh,Vh,ry,kh,Xh,sy):(Gh(),Vh(),kh())}function sy(e){if(rn!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function ry(){rn===3&&(rn=0,t_(Zs,Hi),rn=4)}function Gh(){if(rn===1){rn=0;var e=Hi,n=Zs,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var c=zt.p;zt.p=2;var f=Ie;Ie|=4;try{nl=Bc=!1,jg(n,e,a),a=nd;var S=Km(e.containerInfo),D=a.focusedElem,B=a.selectionRange;if(S!==D&&D&&D.ownerDocument&&Zm(D.ownerDocument.documentElement,D)){if(B!==null&&gf(D)){var tt=B.start,lt=B.end;if(lt===void 0&&(lt=tt),"selectionStart"in D)D.selectionStart=tt,D.selectionEnd=Math.min(lt,D.value.length);else{var vt=D.ownerDocument||document,j=vt&&vt.defaultView||window;if(j.getSelection){var ot=j.getSelection(),Vt=D.textContent.length,Qt=Math.min(B.start,Vt),_e=B.end===void 0?Qt:Math.min(B.end,Vt);!ot.extend&&Qt>_e&&(S=_e,_e=Qt,Qt=S);var $=Ym(D,Qt),q=Ym(D,_e);if($&&q&&(ot.rangeCount!==1||ot.anchorNode!==$.node||ot.anchorOffset!==$.offset||ot.focusNode!==q.node||ot.focusOffset!==q.offset)){var it=vt.createRange();it.setStart($.node,$.offset),ot.removeAllRanges(),Qt>_e?(ot.addRange(it),ot.extend(q.node,q.offset)):(it.setEnd(q.node,q.offset),ot.addRange(it))}}}}for(vt=[],ot=D;ot=ot.parentNode;)ot.nodeType===1&&vt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<vt.length;D++){var _t=vt[D];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Zr=!!ed,nd=ed=null}finally{Ie=f,zt.p=c,bt.T=r}}e.current=n,rn=2}}function Vh(){if(rn===2){rn=0;var e=Hi,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=zt.p;zt.p=2;var c=Ie;Ie|=4;try{qg(e,n.alternate,n)}finally{Ie=c,zt.p=r,bt.T=a}}rn=3}}function kh(){if(rn===4||rn===3){rn=0;var e=Pr;Pr=null,Ft();var n=Hi,a=Zs,r=ia,c=o_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?rn=5:(rn=0,Zs=Hi=null,x_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(is=null),ur(r),a=a.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(Jt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=bt.T,f=zt.p,zt.p=2,bt.T=null;try{for(var S=n.onRecoverableError,D=0;D<c.length;D++){var B=c[D];S(B.value,{componentStack:B.stack})}}finally{bt.T=a,zt.p=f}}if(c=Ir,S=Fr,Fr=null,c!==null&&(Ir=null,S===null&&(S=[]),e!==null))for(B=0;B<c.length;B++)a=(0,c[B])(S),a!==void 0&&e.finished.finally(a);(ia&3)!==0&&Qc(),aa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===qc?rl++:(rl=0,qc=n):(rl=0,qc=null),ol(0)}}function x_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Go(n)))}function Qc(){return Pr!==null&&(Pr.skipTransition(),Pr=null),Gh(),Vh(),kh(),Xh()}function Xh(){if(rn!==5)return!1;var e=Hi,n=Fh;Fh=0;var a=ur(ia),r=bt.T,c=zt.p;try{zt.p=32>a?32:a,bt.T=null,a=Bh,Bh=null;var f=Hi,S=ia;if(rn=0,Zs=Hi=null,ia=0,(Ie&6)!==0)throw Error(s(331));var D=Ie;if(Ie|=4,a_(f.current),e_(f,f.current,S,a),Ie=D,ol(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(Jt,f)}catch{}return!0}finally{zt.p=c,bt.T=r,x_(e,n)}}function S_(e,n,a){n=bi(a,n),n=oh(e.stateNode,n,2),e=Ka(e,n,2),e!==null&&(Ba(e,2),aa(e))}function Ve(e,n,a){if(e.tag===3)S_(e,e,a);else for(;n!==null;){if(n.tag===3){S_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(is===null||!is.has(r))){e=bi(a,e),a=gg(2),r=Ka(n,a,2),r!==null&&(_g(a,r,n,e),Ba(r,2),aa(r));break}}n=n.return}}function Wh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new $M;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Ph=!0,c.add(a),e=oy.bind(null,e,n,a),n.then(e,e))}function oy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Qe===e&&(be&a)===a&&((un===4||un===3&&(be&62914560)===be&&300>ht()-kc)&&(Ie&2)===0?zr(e,0):Vc|=a,Or===be&&(Or=0)),aa(e)}function M_(e,n){n===0&&(n=or()),e=Us(e,n),e!==null&&(Ba(e,n),aa(e))}function ly(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),M_(e,a)}function cy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),M_(e,a)}function uy(e,n){return Rt(e,n)}var Gr=null,Vr=null,qh=!1,Jc=!1,Yh=!1,ss=0;function aa(e){e!==Vr&&e.next===null&&(Vr===null?Gr=Vr=e:Vr=Vr.next=e),Jc=!0,qh||(qh=!0,hy())}function ol(e,n){if(!Yh&&Jc){Yh=!0;do for(var a=!1,r=Gr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,D=r.pingedLanes;f=(1<<31-qt(42|e)+1)-1,f&=c&~(S&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,T_(r,f))}else f=be,f=rr(r,r===Qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Fa(r,f)||(a=!0,T_(r,f));r=r.next}while(a);Yh=!1}}function fy(){y_()}function y_(){Jc=qh=!1;var e=0;ss!==0&&Ey()&&(e=ss);for(var n=ht(),a=null,r=Gr;r!==null;){var c=r.next,f=E_(r,n);f===0?(r.next=null,a===null?Gr=c:a.next=c,c===null&&(Vr=a)):(a=r,(e!==0||(f&3)!==0)&&(Jc=!0)),r=c}rn!==0&&rn!==5||ol(e),ss!==0&&(ss=0)}function E_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-qt(f),D=1<<S,B=c[S];B===-1?((D&a)===0||(D&r)!==0)&&(c[S]=da(D,n)):B<=n&&(e.expiredLanes|=D),f&=~D}if(n=Qe,a=be,a=rr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Fa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&St(r),ur(a)){case 2:case 8:a=H;break;case 32:a=mt;break;case 268435456:a=Ot;break;default:a=mt}return r=b_.bind(null,e),a=Rt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&St(r),e.callbackPriority=2,e.callbackNode=null,2}function b_(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Qc()&&e.callbackNode!==a)return null;var r=be;return r=rr(e,e===Qe?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(c_(e,r,n),E_(e,ht()),e.callbackNode!=null&&e.callbackNode===a?b_.bind(null,e):null)}function T_(e,n){if(Qc())return null;c_(e,n,!0)}function hy(){Ty(function(){(Ie&6)!==0?Rt(Lt,fy):y_()})}function Zh(){if(ss===0){var e=Bs;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),ss=e}return ss}function A_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yl(e)}function dy(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=A_((c[On]||null).action),S=r.submitter;S&&(n=(n=S[On]||null)?A_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var D=new Jl("action","action",null,r,c);e.push({event:D,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ss!==0){var B=new FormData(c,S);nh(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(D.preventDefault(),B=new FormData(c,S),nh(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var Kh=0;Kh<Sf.length;Kh++){var Qh=Sf[Kh],py=Qh.toLowerCase(),my=Qh[0].toUpperCase()+Qh.slice(1);Ii(py,"on"+my)}Ii(jm,"onAnimationEnd"),Ii($m,"onAnimationIteration"),Ii(t0,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(bM,"onTransitionRun"),Ii(TM,"onTransitionStart"),Ii(AM,"onTransitionCancel"),Ii(e0,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ll));function R_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var D=r[S],B=D.instance,tt=D.currentTarget;if(D=D.listener,B!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=tt;try{f(c)}catch(lt){tc(lt)}c.currentTarget=null,f=B}else for(S=0;S<r.length;S++){if(D=r[S],B=D.instance,tt=D.currentTarget,D=D.listener,B!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=tt;try{f(c)}catch(lt){tc(lt)}c.currentTarget=null,f=B}}}}function Ee(e,n){var a=n[W];a===void 0&&(a=n[W]=new Set);var r=e+"__bubble";a.has(r)||(C_(n,e,2,!1),a.add(r))}function Jh(e,n,a){var r=0;n&&(r|=4),C_(a,e,r,n)}var jc="_reactListening"+Math.random().toString(36).slice(2);function jh(e){if(!e[jc]){e[jc]=!0,an.forEach(function(a){a!=="selectionchange"&&(gy.has(a)||Jh(a,!1,e),Jh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[jc]||(n[jc]=!0,Jh("selectionchange",!1,n))}}function C_(e,n,a,r){switch(_v(n)){case 2:var c=l1;break;case 8:c=c1;break;default:c=vd}a=c.bind(null,n,a,e),c=void 0,!rf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function $h(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var D=r.stateNode.containerInfo;if(D===c)break;if(S===4)for(S=r.return;S!==null;){var B=S.tag;if((B===3||B===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;D!==null;){if(S=Gt(D),S===null)return;if(B=S.tag,B===5||B===6||B===26||B===27){r=f=S;continue t}D=D.parentNode}}r=r.return}Cm(function(){var tt=f,lt=af(a),vt=[];t:{var j=n0.get(e);if(j!==void 0){var ot=Jl,Vt=e;switch(e){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":ot=tM;break;case"focusin":Vt="focus",ot=uf;break;case"focusout":Vt="blur",ot=uf;break;case"beforeblur":case"afterblur":ot=uf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=Nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=VS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=sM;break;case jm:case $m:case t0:ot=WS;break;case e0:ot=oM;break;case"scroll":case"scrollend":ot=HS;break;case"wheel":ot=cM;break;case"copy":case"cut":case"paste":ot=YS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=Lm;break;case"submit":ot=iM;break;case"toggle":case"beforetoggle":ot=fM}var Qt=(n&4)!==0,_e=!Qt&&(e==="scroll"||e==="scrollend"),$=Qt?j!==null?j+"Capture":null:j;Qt=[];for(var q=tt,it;q!==null;){var _t=q;if(it=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||it===null||$===null||(_t=Do(q,$),_t!=null&&Qt.push(cl(q,_t,it))),_e)break;q=q.return}0<Qt.length&&(j=new ot(j,Vt,null,a,lt),vt.push({event:j,listeners:Qt}))}}if((n&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",ot&&a!==nf&&(Vt=a.relatedTarget||a.fromElement)&&(Gt(Vt)||Vt[N]))break t;(j||ot)&&(Vt=lt.window===lt?lt:(ot=lt.ownerDocument)?ot.defaultView||ot.parentWindow:window,j?(ot=a.relatedTarget||a.toElement,j=tt,ot=ot?Gt(ot):null,ot!==null&&(_e=u(ot),Qt=ot.tag,ot!==_e||Qt!==5&&Qt!==27&&Qt!==6)&&(ot=null)):(j=null,ot=tt),j!==ot&&(Qt=Nm,_t="onMouseLeave",$="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=Lm,_t="onPointerLeave",$="onPointerEnter",q="pointer"),_e=j==null?Vt:ie(j),it=ot==null?Vt:ie(ot),Vt=new Qt(_t,q+"leave",j,a,lt),Vt.target=_e,Vt.relatedTarget=it,_t=null,Gt(lt)===tt&&(Qt=new Qt($,q+"enter",ot,a,lt),Qt.target=it,Qt.relatedTarget=_e,_t=Qt),_e=_t,Qt=j&&ot?P(j,ot,_y):null,j!==null&&w_(vt,Vt,j,Qt,!1),ot!==null&&_e!==null&&w_(vt,_e,ot,Qt,!0)))}t:{if(j=tt?ie(tt):window,ot=j.nodeName&&j.nodeName.toLowerCase(),ot==="select"||ot==="input"&&j.type==="file")var Yt=Gm;else if(zm(j))if(Vm)Yt=MM;else{Yt=xM;var Te=vM}else ot=j.nodeName,!ot||ot.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?tt&&ef(tt.elementType)&&(Yt=Gm):Yt=SM;if(Yt&&(Yt=Yt(e,tt))){Hm(vt,Yt,a,lt);break t}Te&&Te(e,j,tt)}switch(Te=tt?ie(tt):window,e){case"focusin":(zm(Te)||Te.contentEditable==="true")&&(gr=Te,_f=tt,Bo=null);break;case"focusout":Bo=_f=gr=null;break;case"mousedown":vf=!0;break;case"contextmenu":case"mouseup":case"dragend":vf=!1,Qm(vt,a,lt);break;case"selectionchange":if(EM)break;case"keydown":case"keyup":Qm(vt,a,lt)}var $t;if(hf)t:{switch(e){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else mr?Fm(e,a)&&(ae="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(Om&&a.locale!=="ko"&&(mr||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&mr&&($t=wm()):(Ha=lt,of="value"in Ha?Ha.value:Ha.textContent,mr=!0)),Te=$c(tt,ae),0<Te.length&&(ae=new Um(ae,e,null,a,lt),vt.push({event:ae,listeners:Te}),$t?ae.data=$t:($t=Bm(a),$t!==null&&(ae.data=$t)))),($t=dM?pM(e,a):mM(e,a))&&(ae=$c(tt,"onBeforeInput"),0<ae.length&&(Te=new Um("onBeforeInput","beforeinput",null,a,lt),vt.push({event:Te,listeners:ae}),Te.data=$t)),dy(vt,e,tt,a,lt)}R_(vt,n)})}function cl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function $c(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Do(e,a),c!=null&&r.unshift(cl(e,c,f)),c=Do(e,n),c!=null&&r.push(cl(e,c,f))),e.tag===3)return r;e=e.return}return[]}function _y(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function w_(e,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var D=a,B=D.alternate,tt=D.stateNode;if(D=D.tag,B!==null&&B===r)break;D!==5&&D!==26&&D!==27||tt===null||(B=tt,c?(tt=Do(a,f),tt!=null&&S.unshift(cl(a,tt,B))):c||(tt=Do(a,f),tt!=null&&S.push(cl(a,tt,B)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var vy=/\r\n?/g,xy=/\u0000|\uFFFD/g;function D_(e){return(typeof e=="string"?e:""+e).replace(vy,`
`).replace(xy,"")}function N_(e,n){return n=D_(n),D_(e)===n}function ke(e,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||hr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&hr(e,""+r);else return;break;case"className":Si(e,"class",r);break;case"tabIndex":Si(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Si(e,a,r);break;case"style":Am(e,r,f);return;case"data":if(n!=="object"){Si(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Yl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&ke(e,n,"name",c.name,c,null),ke(e,n,"formEncType",c.formEncType,c,null),ke(e,n,"formMethod",c.formMethod,c,null),ke(e,n,"formTarget",c.formTarget,c,null)):(ke(e,n,"encType",c.encType,c,null),ke(e,n,"method",c.method,c,null),ke(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Yl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Zi);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Yl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),ci(e,"popover",r);break;case"xlinkActuate":me(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":me(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":me(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":me(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":me(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":me(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":me(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":me(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":me(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ci(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=BS.get(a)||a,ci(e,a,r);else return}re=!0}function td(e,n,a,r,c,f){switch(a){case"style":Am(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")hr(e,r);else if(typeof r=="number"||typeof r=="bigint")hr(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!He.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,c);break t}re=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ci(e,a,r)}return}re=!0}function zn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,f,S,a,null)}}c&&ke(e,n,"srcSet",a.srcSet,a,null),r&&ke(e,n,"src",a.src,a,null);return;case"input":Ee("invalid",e);var D=f=S=c=null,B=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":S=lt;break;case"checked":B=lt;break;case"defaultChecked":tt=lt;break;case"value":f=lt;break;case"defaultValue":D=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:ke(e,n,r,lt,a,null)}}ym(e,f,D,B,tt,S,c,!1);return;case"select":Ee("invalid",e),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":S=D;break;case"multiple":r=D;default:ke(e,n,c,D,a,null)}n=f,a=S,e.multiple=!!r,n!=null?fr(e,!!r,n,!1):a!=null&&fr(e,!!r,a,!0);return;case"textarea":Ee("invalid",e),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(D=a[S],D!=null))switch(S){case"value":r=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:ke(e,n,S,D,a,null)}bm(e,r,c,f);return;case"option":for(B in a)a.hasOwnProperty(B)&&(r=a[B],r!=null)&&(B==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(e,n,B,r,a,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<ll.length;r++)Ee(ll[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,tt,r,a,null)}return;default:if(ef(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&td(e,n,lt,r,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(r=a[D],r!=null&&ke(e,n,D,r,a,null))}var Sy={};function My(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,D=null,B=null,tt=null,lt=null;for(ot in a){var vt=a[ot];if(a.hasOwnProperty(ot)&&vt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":B=vt;default:r.hasOwnProperty(ot)||ke(e,n,ot,null,r,vt)}}for(var j in r){var ot=r[j];if(vt=a[j],r.hasOwnProperty(j)&&(ot!=null||vt!=null))switch(j){case"type":ot!==vt&&(re=!0),f=ot;break;case"name":ot!==vt&&(re=!0),c=ot;break;case"checked":ot!==vt&&(re=!0),tt=ot;break;case"defaultChecked":ot!==vt&&(re=!0),lt=ot;break;case"value":ot!==vt&&(re=!0),S=ot;break;case"defaultValue":ot!==vt&&(re=!0),D=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ot!==vt&&ke(e,n,j,ot,r,vt)}}$u(e,S,D,B,tt,lt,f,c);return;case"select":ot=S=D=j=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":ot=B;default:r.hasOwnProperty(f)||ke(e,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(re=!0),j=f;break;case"defaultValue":f!==B&&(re=!0),D=f;break;case"multiple":f!==B&&(re=!0),S=f;default:f!==B&&ke(e,n,c,f,r,B)}n=D,a=S,r=ot,j!=null?fr(e,!!a,j,!1):!!r!=!!a&&(n!=null?fr(e,!!a,n,!0):fr(e,!!a,a?[]:"",!1));return;case"textarea":ot=j=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!r.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:ke(e,n,D,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(re=!0),j=c;break;case"defaultValue":c!==f&&(re=!0),ot=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&ke(e,n,S,c,r,f)}Em(e,j,ot);return;case"option":for(var Vt in a)j=a[Vt],a.hasOwnProperty(Vt)&&j!=null&&!r.hasOwnProperty(Vt)&&(Vt==="selected"?e.selected=!1:ke(e,n,Vt,null,r,j));for(B in r)j=r[B],ot=a[B],r.hasOwnProperty(B)&&j!==ot&&(j!=null||ot!=null)&&(B==="selected"?(j!==ot&&(re=!0),e.selected=j&&typeof j!="function"&&typeof j!="symbol"):ke(e,n,B,j,r,ot));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)j=a[Qt],a.hasOwnProperty(Qt)&&j!=null&&!r.hasOwnProperty(Qt)&&ke(e,n,Qt,null,r,j);for(tt in r)if(j=r[tt],ot=a[tt],r.hasOwnProperty(tt)&&j!==ot&&(j!=null||ot!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:ke(e,n,tt,j,r,ot)}return;default:if(ef(n)){for(var _e in a)j=a[_e],a.hasOwnProperty(_e)&&j!==void 0&&!r.hasOwnProperty(_e)&&td(e,n,_e,void 0,r,j);for(lt in r)j=r[lt],ot=a[lt],!r.hasOwnProperty(lt)||j===ot||j===void 0&&ot===void 0||td(e,n,lt,j,r,ot);return}}for(var $ in a)j=a[$],a.hasOwnProperty($)&&j!=null&&!r.hasOwnProperty($)&&ke(e,n,$,null,r,j);for(vt in r)j=r[vt],ot=a[vt],!r.hasOwnProperty(vt)||j===ot||j==null&&ot==null||ke(e,n,vt,j,r,ot)}function U_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,D=c.duration;if(f&&D&&U_(S)){for(S=0,D=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],tt=B.startTime;if(tt>D)break;var lt=B.transferSize,vt=B.initiatorType;lt&&U_(vt)&&(B=B.responseEnd,S+=lt*(B<D?1:(D-tt)/(B-tt)))}if(--r,n+=8*(f+S)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ed=null,nd=null;function ul(e){return e.nodeType===9?e:e.ownerDocument}function L_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function O_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function P_(e,n,a,r){return a=ul(a).createElement(e),a[yn]=r,a[On]=n,zn(a,e,n),Bt(a),a}function id(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ad=null;function Ey(){var e=window.event;return e&&e.type==="popstate"?e===ad?!1:(ad=e,!0):(ad=null,!1)}var sd=typeof setTimeout=="function"?setTimeout:void 0,by=typeof clearTimeout=="function"?clearTimeout:void 0,I_=typeof Promise=="function"?Promise:void 0,F_=typeof requestAnimationFrame=="function"?requestAnimationFrame:sd,Ty=typeof queueMicrotask=="function"?queueMicrotask:typeof I_<"u"?function(e){return I_.resolve(null).then(e).catch(Ay)}:sd;function Ay(e){setTimeout(function(){throw e})}function rs(e){return e==="head"}function B_(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")dd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,dd(a);for(var f=a.firstChild;f;){var S=f.nextSibling,D=f.nodeName;f[Dt]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&dd(e.ownerDocument.body);a=c}while(a);Kr(n)}function z_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function H_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function G_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Ry(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function rd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Ry(n,a,e)}function Cy(e){return e.documentElement.clientHeight}function wy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Dy(e,n,a,r,c,f,S,D,B){var tt=n.nodeType===9?n:n.ownerDocument;try{var lt=tt.startViewTransition({update:function(){var j=tt.defaultView,ot=j.navigation&&j.navigation.transition,Vt=tt.fonts.status;r();var Qt=[];if(Vt==="loaded"&&(Cy(tt),tt.fonts.status==="loading"&&Qt.push(tt.fonts.ready)),Vt=Qt.length,e!==null)for(var _e=e.suspenseyImages,$=0,q=0;q<_e.length;q++){var it=_e[q];if(!it.complete){var _t=it.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<j.innerHeight&&_t.left<j.innerWidth){if($+=lv(it),$>nu){Qt.length=Vt;break}it=new Promise(wy.bind(it)),Qt.push(it)}}}if(0<Qt.length)return j=Promise.race([Promise.all(Qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(c,c),(ot?Promise.allSettled([ot.finished,j]):j).then(f,f);if(c(),ot)return ot.finished.then(f,f);f()},types:a});tt.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var j=tt.documentElement.getAnimations({subtree:!0}),ot=0;ot<j.length;ot++){var Vt=j[ot],Qt=Vt.effect,_e=Qt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){vt.push(Vt),Vt=Qt.getKeyframes();for(var $=_e=void 0,q=!0,it=0;it<Vt.length;it++){var _t=Vt[it],Yt=_t.width;if(_e===void 0)_e=Yt;else if(_e!==Yt){q=!1;break}if(Yt=_t.height,$===void 0)$=Yt;else if($!==Yt){q=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}q&&_e!==void 0&&$!==void 0&&(Qt.setKeyframes(Vt),q=getComputedStyle(Qt.target,Qt.pseudoElement),q.width!==_e||q.height!==$)&&(q=Vt[0],q.width=_e,q.height=$,q=Vt[Vt.length-1],q.width=_e,q.height=$,Qt.setKeyframes(Vt))}}S()},function(j){tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&B(j)}finally{r(),c(),S()}}),lt.finished.finally(function(){for(var j=0;j<vt.length;j++)vt[j].cancel();tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null),D()}),lt}catch{return r(),c(),S(),null}}function Ks(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ks.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ks.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[c])}return r},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function V_(e){return{name:e,group:new Ks("group",e),imagePair:new Ks("image-pair",e),old:new Ks("old",e),new:new Ks("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(X_(f,e,n,a)===-1){var S=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(B){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=S.removeEventListener.bind(S,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=kr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),g(this._fragmentFiber.child,!1,Ny,e,D,r)}this._eventListeners=f}};function Ny(e,n,a,r){return M(e).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=X_(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=kr(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Uy,e,a,c),r.splice(n,1),f!==null&&f()}};function Uy(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function kr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function k_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function X_(e,n,a,r){if(e.length===0)return-1;r=k_(r);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&k_(f.optionsOrUseCapture)===r)return c}return-1}gi.prototype.dispatchEvent=function(e){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,kr(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,kr(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,W_,e,void 0,void 0)};function W_(e,n){return e.tag===6?!1:(e=M(e),Xy(e,n))}gi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,od,n,void 0,void 0);for(var a=n.length-1;0<=a&&!W_(n[a],e);a--);};function od(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=M(e),e=ul(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Ly,e,void 0,void 0))};function Ly(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Oy,e,void 0,void 0)};function Oy(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,Py,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function Py(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Gi=[],ld=!1;function Iy(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),ld||(ld=!0,Wy(function(){ld=!1;var r=Gi;Gi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Fy,e,void 0,void 0),e};function Fy(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,od,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),D=c.compareDocumentPosition(e),B=S&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&c===e||B||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||By(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function By(e,n,a,r,c){var f=Gt(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=P(a,f,L),n===null?n=!1:(g(n,!0,O,f,a),f=_,_=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=P(r,f,L),n===null?n=!1:(g(n,!0,A,f,r),f=_,T=_=null,n=f!==null)),n):!1}function q_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,od,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),q_(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),q_(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function zy(e,n){return e=M(e),Y_(e,n),!1}function Y_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Z_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,D=0;D<Gi.length;D++){var B=Gi[D];(B.fragmentInstance!==n||B.observer!==f||B.instance!==e)&&(Gi[S++]=B)}Gi.length=S,f.observe(e)}),Y_(e,n))}function Hy(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Iy(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function cd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":cd(a),Nt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Gy(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Dt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function Vy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function K_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function ud(e){return e.data==="$?"||e.data==="$~"}function fd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ky(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var hd=null;function Q_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function J_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Xy(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Wy(e){F_(function(){F_(function(n){return e(n)})})}function j_(e,n,a){switch(n=ul(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function $_(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(e,n,r,null,Sy,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Zi&&(e.onclick=null),Nt(e)}function dd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Nt(e)}var Di=new Map,tv=new Set;function fl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=zt.d;zt.d={f:qy,r:Yy,D:Zy,C:Ky,L:Qy,m:Jy,X:$y,S:jy,M:t1};function qy(){var e=Ra.f(),n=Yc();return e||n}function Yy(e){var n=Zt(e);n!==null&&n.tag===5&&n.type==="form"?ng(n):Ra.r(e)}var Xr=typeof document>"u"?null:document;function ev(e,n,a){var r=Xr;if(r&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),tv.has(c)||(tv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),zn(n,"link",e),Bt(n),r.head.appendChild(n)))}}function Zy(e){Ra.D(e),ev("dns-prefetch",e,null)}function Ky(e,n){Ra.C(e,n),ev("preconnect",e,n)}function Qy(e,n,a){Ra.L(e,n,a);var r=Xr;if(r&&e&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(e)+'"]';var f=c;switch(n){case"style":f=Wr(e);break;case"script":f=qr(e)}if(!(Di.has(f)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(hl(f))||n==="script"&&r.querySelector(dl(f))))){var S=r.createElement("link");zn(S,"link",e),n==="style"&&(S[Wt]=!0,S.onload=S.onerror=function(){Se(S)}),Bt(S),r.head.appendChild(S)}}}function Jy(e,n){Ra.m(e,n);var a=Xr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=qr(e)}if(!Di.has(f)&&(e=E({rel:"modulepreload",href:e},n),Di.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(dl(f)))return}r=a.createElement("link"),zn(r,"link",e),Bt(r),a.head.appendChild(r)}}}function jy(e,n,a){Ra.S(e,n,a);var r=Xr;if(r&&e){var c=pe(r).hoistableStyles,f=Wr(e);n=n||"default";var S=c.get(f);if(!S){var D={loading:0,preload:null};if(S=r.querySelector(hl(f)))D.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(f))&&pd(e,a);var B=S=r.createElement("link");Bt(B),zn(B,"link",e),B._p=new Promise(function(tt,lt){B.onload=tt,B.onerror=lt}),B.addEventListener("load",function(){D.loading|=1}),B.addEventListener("error",function(){D.loading|=2}),D.loading|=4,tu(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:D},c.set(f,S)}}}function $y(e,n){Ra.X(e,n);var a=Xr;if(a&&e){var r=pe(a).hoistableScripts,c=qr(e),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(e=E({src:e,async:!0},n),(n=Di.get(c))&&md(e,n),f=a.createElement("script"),Bt(f),zn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function t1(e,n){Ra.M(e,n);var a=Xr;if(a&&e){var r=pe(a).hoistableScripts,c=qr(e),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(e=E({src:e,async:!0,type:"module"},n),(n=Di.get(c))&&md(e,n),f=a.createElement("script"),Bt(f),zn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function nv(e,n,a,r){var c=(c=dn.current)?fl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Wr(a.href),n=pe(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Wr(a.href);var f=pe(c).hoistableStyles,S=f.get(e);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=c.querySelector(hl(e)))?f._p||(S.instance=f,S.state.loading=5):(f=Di.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,f)),e1(c,e,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=qr(a),n=pe(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Wr(e){return'href="'+yi(e)+'"'}function hl(e){return'link[rel="stylesheet"]['+e+"]"}function iv(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function e1(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Wt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Wt]=!0,n.onload=n.onerror=Se.bind(null,n),zn(n,"link",a),Bt(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function qr(e){return'[src="'+yi(e)+'"]'}function dl(e){return"script[async]"+e}function av(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Bt(r),r;var c=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Bt(r),zn(r,"style",c),tu(r,a.precedence,e),n.instance=r;case"stylesheet":c=Wr(a.href);var f=e.querySelector(hl(c));if(f)return n.state.loading|=4,n.instance=f,Bt(f),f;r=iv(a),(c=Di.get(c))&&pd(r,c),f=(e.ownerDocument||e).createElement("link"),Bt(f);var S=f;return S._p=new Promise(function(D,B){S.onload=D,S.onerror=B}),zn(f,"link",r),n.state.loading|=4,tu(f,a.precedence,e),n.instance=f;case"script":return f=qr(a.src),(c=e.querySelector(dl(f)))?(n.instance=c,Bt(c),c):(r=a,(c=Di.get(f))&&(r=E({},a),md(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Bt(c),zn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,tu(r,a.precedence,e));return n.instance}function tu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var D=r[S];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function pd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function md(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var eu=null;function sv(e,n,a){if(eu===null){var r=new Map,c=eu=new Map;c.set(a,r)}else c=eu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Dt]||f[yn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var D=r.get(S);D?D.push(f):r.set(S,[f])}}return r}function gd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function n1(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function rv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ov(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function lv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=lv(n),e.suspenseyImages.push(n)),e=s1.bind(e),n.decode().then(e,e))}function i1(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Wr(r.href),f=n.querySelector(hl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=pl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Bt(f);return}f=n.ownerDocument||n,r=iv(r),(c=Di.get(c))&&pd(r,c),f=f.createElement("link"),Bt(f);var S=f;S._p=new Promise(function(D,B){S.onload=D,S.onerror=B}),zn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=pl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var nu=0;function a1(e,n){return e.stylesheets&&e.count===0&&au(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&au(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&nu===0&&(nu=62500*yy());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&au(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>nu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function uv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)au(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function pl(){this.count--,uv(this)}function s1(){this.imgCount--,uv(this)}var iu=null;function au(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,iu=new Map,n.forEach(r1,e),iu=null,pl.call(e))}function r1(e,n){if(!(n.state.loading&4)){var a=iu.get(e);if(a)var r=a.get(null);else{a=new Map,iu.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=pl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Yr={$$typeof:K,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function o1(e,n,a,r,c,f,S,D,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lr(0),this.hiddenUpdates=lr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function fv(e,n,a,r,c,f,S,D,B,tt,lt,vt){return e=new o1(e,n,a,S,B,tt,lt,vt,D),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),e.current=f,f.stateNode=e,n=Nf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Pf(f),e}function hv(e){return e?(e=xr,e):xr}function dv(e,n,a,r,c,f){c=hv(c),r.context===null?r.context=c:r.pendingContext=c,r=Za(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ka(e,r,n),a!==null&&(ri(a,e,n),Wo(a,e,n))}function pv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function _d(e,n){pv(e,n),(e=e.alternate)&&pv(e,n)}function mv(e){if(e.tag===13||e.tag===31){var n=Us(e,67108864);n!==null&&ri(n,e,67108864),_d(e,67108864)}}function gv(e){if(e.tag===13||e.tag===31){var n=mi();n=Co(n);var a=Us(e,n);a!==null&&ri(a,e,n),_d(e,n)}}var Zr=!0;function l1(e,n,a,r){var c=bt.T;bt.T=null;var f=zt.p;try{zt.p=2,vd(e,n,a,r)}finally{zt.p=f,bt.T=c}}function c1(e,n,a,r){var c=bt.T;bt.T=null;var f=zt.p;try{zt.p=8,vd(e,n,a,r)}finally{zt.p=f,bt.T=c}}function vd(e,n,a,r){if(Zr){var c=xd(r);if(c===null)$h(e,n,r,su,a),vv(e,r);else if(f1(c,e,n,a,r))r.stopPropagation();else if(vv(e,r),n&4&&-1<u1.indexOf(e)){for(;c!==null;){var f=Zt(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Oi(f.pendingLanes);if(S!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;S;){var B=1<<31-qt(S);D.entanglements[1]|=B,S&=~B}aa(f),(Ie&6)===0&&(Xc=ht()+500,ol(0))}}break;case 31:case 13:D=Us(f,2),D!==null&&ri(D,f,2),Yc(),_d(f,2)}if(f=xd(r),f===null&&$h(e,n,r,su,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else $h(e,n,r,null,a)}}function xd(e){return e=af(e),Sd(e)}var su=null;function Sd(e){if(su=null,e=Gt(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return su=e,null}function _v(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Lt:return 2;case H:return 8;case mt:case dt:return 32;case Ot:return 268435456;default:return 32}default:return 32}}var Md=!1,os=null,ls=null,cs=null,ml=new Map,gl=new Map,us=[],u1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vv(e,n){switch(e){case"focusin":case"focusout":os=null;break;case"dragenter":case"dragleave":ls=null;break;case"mouseover":case"mouseout":cs=null;break;case"pointerover":case"pointerout":ml.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":gl.delete(n.pointerId)}}function _l(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Zt(n),n!==null&&mv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function f1(e,n,a,r,c){switch(n){case"focusin":return os=_l(os,e,n,a,r,c),!0;case"dragenter":return ls=_l(ls,e,n,a,r,c),!0;case"mouseover":return cs=_l(cs,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return ml.set(f,_l(ml.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,gl.set(f,_l(gl.get(f)||null,e,n,a,r,c)),!0}return!1}function xv(e){var n=Gt(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Wl(e.priority,function(){gv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Wl(e.priority,function(){gv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ru(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=xd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);nf=r,a.target.dispatchEvent(r),nf=null}else return n=Zt(a),n!==null&&mv(n),e.blockedOn=a,!1;n.shift()}return!0}function Sv(e,n,a){ru(e)&&a.delete(n)}function h1(){Md=!1,os!==null&&ru(os)&&(os=null),ls!==null&&ru(ls)&&(ls=null),cs!==null&&ru(cs)&&(cs=null),ml.forEach(Sv),gl.forEach(Sv)}function ou(e,n){e.blockedOn===n&&(e.blockedOn=null,Md||(Md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,h1)))}var lu=null;function Mv(e){lu!==e&&(lu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lu===e&&(lu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Sd(r||a)===null)continue;break}var f=Zt(a);f!==null&&(e.splice(n,3),n-=3,nh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Kr(e){function n(B){return ou(B,e)}os!==null&&ou(os,e),ls!==null&&ou(ls,e),cs!==null&&ou(cs,e),ml.forEach(n),gl.forEach(n);for(var a=0;a<us.length;a++){var r=us[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)xv(a),a.blockedOn===null&&us.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[On]||null;if(typeof f=="function")S||Mv(a);else if(S){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[On]||null)D=S.formAction;else if(Sd(c)!==null)continue}else D=S.action;typeof D=="function"?a[r+1]=D:(a.splice(r,3),r-=3),Mv(a)}}}function yv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function yd(e){this._internalRoot=e}cu.prototype.render=yd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();dv(a,r,e,n,null,null)},cu.prototype.unmount=yd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;dv(e.current,2,null,e,null,null),Yc(),n[N]=null}};function cu(e){this._internalRoot=e}cu.prototype.unstable_scheduleHydration=function(e){if(e){var n=wo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<us.length&&n!==0&&n<us[a].priority;a++);us.splice(a,0,e),a===0&&xv(e)}};var Ev=t.version;if(Ev!=="19.3.1")throw Error(s(527,Ev,"19.3.1"));zt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var d1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uu.isDisabled&&uu.supportsFiber)try{Jt=uu.inject(d1),ee=uu}catch{}}return xl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=hg,f=dg,S=pg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=fv(e,1,!1,null,null,a,r,null,c,f,S,yv),e[N]=n.current,jh(e),new yd(n)},xl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=hg,S=dg,D=pg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=fv(e,1,!0,n,a??null,r,c,B,f,S,D,yv),n.context=hv(null),a=n.current,r=mi(),r=Co(r),c=Za(r),c.callback=null,Ka(a,c,r),a=r,n.current.lanes=a,Ba(n,a),aa(n),e[N]=n.current,jh(e),new cu(n)},xl.version="19.3.1",xl}var Lv;function E1(){if(Lv)return Td.exports;Lv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Td.exports=y1(),Td.exports}var b1=E1();const fu=[{id:"sugar-cube",shape:"sugar-cube",name:"冰糖方块",enName:"Sugar Cube",note:"冰蓝糖衣脆壳，内芯冰沙浅蓝",color:"#76cde0",crispyShellColor:"#54c5de",crispyDoughColor:"#d6f5ff",crispyFractureColor:"#eefcff",hasFace:!1},{id:"berry-drop",shape:"berry-drop",name:"莓果糖滴",enName:"Berry Drop",note:"草莓粉脆壳，内芯樱花奶昔",color:"#f08ea6",crispyShellColor:"#f27895",crispyDoughColor:"#ffe3ec",crispyFractureColor:"#fff4f8",hasFace:!1},{id:"cheese-wedge",shape:"cheese-wedge",name:"芝士脆角",enName:"Cheese Wedge",note:"焦糖金脆壳，带自然凹孔与奶油内芯",color:"#f2bd4e",crispyShellColor:"#ee9d20",crispyDoughColor:"#ffef9e",crispyFractureColor:"#fff8d6",hasFace:!1},{id:"taro-puff",shape:"taro-puff",name:"芋泥糯团",enName:"Taro Puff",note:"香芋紫糖衣，软糯奶白内芯",color:"#a792ed",crispyShellColor:"#9576ef",crispyDoughColor:"#f1e6ff",crispyFractureColor:"#faf6ff",hasFace:!0},{id:"caramel-pudding",shape:"caramel-pudding",name:"焦糖布蕾",enName:"Caramel Pudding",note:"焦糖琥珀脆壳，嫩滑奶黄布丁内芯",color:"#f4cb6a",crispyShellColor:"#c86d28",crispyDoughColor:"#fff2ba",crispyFractureColor:"#ffefd0",hasFace:!1},{id:"kitty-paw",shape:"kitty-paw",name:"奶油猫爪",enName:"Kitty Paw",note:"软萌四趾肉垫，蜜桃粉脆壳与奶油内芯",color:"#f6b9c8",crispyShellColor:"#f08ca4",crispyDoughColor:"#fff0f4",crispyFractureColor:"#fff8fa",hasFace:!1}],T1=[{id:"crispy",label:"脆壳",enLabel:"Crispy"},{id:"sparkle",label:"细闪",enLabel:"Sparkle"},{id:"glass",label:"透亮",enLabel:"Glass"}],A1=[{id:"none",label:"无夹心"},{id:"beads",label:"彩珠"},{id:"duck",label:"小鸭"}],R1={proportions:{width:1.18,height:.88,depth:1.08},finish:"matte",softness:.84,compressibility:.78,recoverySeconds:4.5,damping:.88};function Ll(o){const t=o.proportions,i=Math.cbrt(t.width*t.height*t.depth);return{radii:[1.22*t.width/i,.92*t.height/i,1.08*t.depth/i],edgeCompliance:2e-6+o.softness**2*12e-5,volumeCompliance:2e-7+o.compressibility**2*4e-5,tetherCompliance:3e-6+o.softness**2*45e-5,contactCompliance:25e-6+(1-o.softness)**2*.0012,dampingRate:3+o.damping*32,memoryFraction:Math.min(.98,.35+o.recoverySeconds*.14),recoveryTau:o.recoverySeconds/Math.log(10),creepTau:.6,roughness:o.finish==="matte"?.83:.48}}class C1{constructor(){this.enabled=!1,this.mode="crispy",this.context=void 0,this.master=void 0,this.noiseBuffer=void 0,this.nextPulse=0,this.wasPressed=!1,this.mergedRatio=0}ensureContext(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;if(!t)return!1;this.context=new t,this.master=this.context.createGain(),this.master.gain.value=.7,this.master.connect(this.context.destination);const i=Math.floor(this.context.sampleRate*1.5),s=this.context.createBuffer(1,i,this.context.sampleRate),l=s.getChannelData(0);for(let u=0;u<i;u+=1)l[u]=Math.random()*2-1;this.noiseBuffer=s}return!0}async enable(){if(!this.ensureContext())return!1;try{return await this.context.resume(),this.enabled=!0,!0}catch{return this.enabled=!1,!1}}setMode(t){this.mode=t}setMergedRatio(t){this.mergedRatio=Math.max(0,Math.min(1,t))}async disable(t=!0){this.enabled=!1,this.quiet(),t&&await this.context?.suspend().catch(()=>{})}quiet(){this.wasPressed=!1,this.nextPulse=0}resume(){this.context&&this.context.resume().catch(()=>{})}playCrackImpulse(t,i,s,l){const u=this.context;if(!u||!this.noiseBuffer||u.state!=="running"||document.hidden)return;const h=u.currentTime+t,d=u.createBufferSource();d.buffer=this.noiseBuffer;const p=u.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(i,h),p.Q.setValueAtTime(2.6,h);const m=u.createBiquadFilter();m.type="highpass",m.frequency.setValueAtTime(1200,h);const v=u.createGain();v.gain.setValueAtTime(1e-4,h),v.gain.linearRampToValueAtTime(s,h+.004),v.gain.exponentialRampToValueAtTime(1e-4,h+l),d.connect(p),p.connect(m),m.connect(v),v.connect(this.master);const g=Math.random()*Math.max(.1,this.noiseBuffer.duration-l-.05);d.start(h,g,l+.02),d.stop(h+l+.02)}triggerCrack(t=1){if(!this.enabled||!this.context||this.context.state!=="running"||document.hidden)return;const i=Math.min(4,Math.max(1,t+1));for(let s=0;s<i;s+=1){const l=s*(.018+Math.random()*.022),u=2400+Math.random()*2800,h=Math.max(.18,.52-s*.09),d=.04+Math.random()*.035;this.playCrackImpulse(l,u,h,d)}}playSoftSquish(t,i){const s=this.context;if(!s||!this.noiseBuffer||s.state!=="running"||document.hidden)return;const l=s.currentTime,u=i?.16:.24+.12*t,h=s.createBufferSource();h.buffer=this.noiseBuffer;const d=s.createBiquadFilter();d.type="bandpass";const p=i?460:320+t*260,m=i?280:220+t*140;d.frequency.setValueAtTime(p,l),d.frequency.exponentialRampToValueAtTime(m,l+u),d.Q.setValueAtTime(1.4,l);const v=s.createGain(),g=i?.07:.06+.14*t;v.gain.setValueAtTime(1e-4,l),v.gain.linearRampToValueAtTime(g,l+.03),v.gain.exponentialRampToValueAtTime(1e-4,l+u),h.connect(d),d.connect(v),v.connect(this.master);const x=Math.random()*Math.max(.1,this.noiseBuffer.duration-u-.05);h.start(l,x,u+.02),h.stop(l+u+.02)}update(t){const i=this.context;if(!this.enabled||!i||i.state!=="running"||document.hidden)return;const s=i.currentTime,l=t>0,u=this.wasPressed&&!l;if(this.wasPressed=l,!l&&!u||l&&s<this.nextPulse)return;const h=Math.min(1,Math.max(0,t));this.mode==="crispy"?(this.playSoftSquish(h,u),l&&Math.random()<.45*(1-this.mergedRatio*.5)&&this.playCrackImpulse(.01,2800+Math.random()*2200,.16*h,.032),this.nextPulse=s+.22):(this.playSoftSquish(h,u),this.nextPulse=s+.28)}}const Qp="187",w1=0,Ov=1,D1=2,Dl=1,N1=2,Cl=3,bs=0,ti=1,Wi=2,ho=0,Nl=1,Pv=2,Iv=3,Fv=4,U1=5,fo=100,L1=101,O1=102,P1=103,I1=104,F1=200,B1=201,z1=202,H1=203,Wx=204,qx=205,G1=206,V1=207,k1=208,X1=209,W1=210,q1=211,Y1=212,Z1=213,K1=214,sp=0,rp=1,op=2,Ol=3,lp=4,cp=5,up=6,fp=7,Jp=0,Q1=1,J1=2,Pa=0,Yx=1,Zx=2,Kx=3,jp=4,Qx=5,Jx=6,jx=7,$x=300,go=301,Pl=302,wd=303,Dd=304,Il=1e3,Oa=1001,hp=1002,Gn=1003,j1=1004,hu=1005,oi=1006,Nd=1007,Ms=1008,xi=1009,tS=1010,eS=1011,Fl=1012,$p=1013,ua=1014,qi=1015,fa=1016,tm=1017,em=1018,_o=1020,nS=35902,iS=35899,aS=1021,sS=1022,la=1023,Ts=1026,ys=1027,nm=1028,im=1029,nr=1030,am=1031,sm=1033,Fu=33776,Bu=33777,zu=33778,Hu=33779,dp=35840,pp=35841,mp=35842,gp=35843,_p=36196,vp=37492,xp=37496,Sp=37488,Mp=37489,Vu=37490,yp=37491,Ep=37808,bp=37809,Tp=37810,Ap=37811,Rp=37812,Cp=37813,wp=37814,Dp=37815,Np=37816,Up=37817,Lp=37818,Op=37819,Pp=37820,Ip=37821,Fp=36492,Bp=36494,zp=36495,Hp=36283,Gp=36284,ku=36285,Vp=36286,$1=3200,Xu=0,tE=1,Ss="",$n="srgb",Wu="srgb-linear",qu="linear",Xe="srgb",Ud=7680,eE=519,nE=512,iE=513,aE=514,rS=515,sE=516,rE=517,oS=518,lS=519,oE=35044,Bv="300 es",Yi=2e3,Bl=2001;function lE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Yu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function cE(){const o=Yu("canvas");return o.style.display="block",o}const zv={};function Hv(...o){const t="THREE."+o.shift();console.log(t,...o)}function cS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ue(...o){o=cS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Le(...o){o=cS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function po(...o){const t=o.join(" ");t in zv||(zv[t]=!0,ue(...o))}function uE(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const fE={[sp]:sp,[op]:up,[lp]:lp,[Ol]:cp,[rp]:rp,[up]:op,[fp]:fp,[cp]:Ol};class ar{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=Math.PI/180,kp=180/Math.PI;function kl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function Ae(o,t,i){return Math.max(t,Math.min(i,o))}function hE(o,t){return(o%t+t)%t}function Od(o,t,i){return(1-i)*o+i*t}function dE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function rm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pE(o,t){if(t.constructor===Float32Array)return o;const i=rm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function mE(o,t){if(t.constructor===Float32Array)return o;const i=rm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const vm=class vm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;let xe=vm;class Mo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3],x=u[h+0],y=u[h+1],b=u[h+2],C=u[h+3];if(g!==C||p!==x||m!==y||v!==b){let M=p*x+m*y+v*b+g*C;M<0&&(x=-x,y=-y,b=-b,C=-C,M=-M);let _=1-d;if(M<.9995){const T=Math.acos(M),O=Math.sin(T);_=Math.sin(_*T)/O,d=Math.sin(d*T)/O,p=p*_+x*d,m=m*_+y*d,v=v*_+b*d,g=g*_+C*d}else{p=p*_+x*d,m=m*_+y*d,v=v*_+b*d,g=g*_+C*d;const T=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=T,m*=T,v*=T,g*=T}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=u[h],x=u[h+1],y=u[h+2],b=u[h+3];return t[i]=d*b+v*g+p*y-m*x,t[i+1]=p*b+v*x+m*g-d*y,t[i+2]=m*b+v*y+d*x-p*g,t[i+3]=v*b-d*g-p*x-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(u/2),x=p(s/2),y=p(l/2),b=p(u/2);switch(h){case"XYZ":this._x=x*v*g+m*y*b,this._y=m*y*g-x*v*b,this._z=m*v*b+x*y*g,this._w=m*v*g-x*y*b;break;case"YXZ":this._x=x*v*g+m*y*b,this._y=m*y*g-x*v*b,this._z=m*v*b-x*y*g,this._w=m*v*g+x*y*b;break;case"ZXY":this._x=x*v*g-m*y*b,this._y=m*y*g+x*v*b,this._z=m*v*b+x*y*g,this._w=m*v*g-x*y*b;break;case"ZYX":this._x=x*v*g-m*y*b,this._y=m*y*g+x*v*b,this._z=m*v*b-x*y*g,this._w=m*v*g+x*y*b;break;case"YZX":this._x=x*v*g+m*y*b,this._y=m*y*g+x*v*b,this._z=m*v*b-x*y*g,this._w=m*v*g-x*y*b;break;case"XZY":this._x=x*v*g-m*y*b,this._y=m*y*g-x*v*b,this._z=m*v*b+x*y*g,this._w=m*v*g+x*y*b;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],x=s+d+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(v-p)*y,this._y=(u-m)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(v-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(u+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(u-m)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+v)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(u+m)/y,this._y=(p+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-u*p,this._y=l*v+h*p+u*d-s*m,this._z=u*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),v=Math.sin(m);p=Math.sin(p*m)/v,i=Math.sin(i*m)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xm=class xm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Gv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Gv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),v=2*(d*i-u*l),g=2*(u*s-h*i);return this.x=i+p*m+h*g-d*v,this.y=s+p*v+d*m-u*g,this.z=l+p*g+u*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Pd.copy(this).projectOnVector(t),this.sub(Pd)}reflect(t){return this.sub(Pd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xm.prototype.isVector3=!0;let et=xm;const Pd=new et,Gv=new Mo,Sm=class Sm{constructor(t,i,s,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m)}set(t,i,s,l,u,h,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=u,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],x=s[2],y=s[5],b=s[8],C=l[0],M=l[3],_=l[6],T=l[1],O=l[4],A=l[7],L=l[2],P=l[5],E=l[8];return u[0]=h*C+d*T+p*L,u[3]=h*M+d*O+p*P,u[6]=h*_+d*A+p*E,u[1]=m*C+v*T+g*L,u[4]=m*M+v*O+g*P,u[7]=m*_+v*A+g*E,u[2]=x*C+y*T+b*L,u[5]=x*M+y*O+b*P,u[8]=x*_+y*A+b*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*d*m-s*u*v+s*d*p+l*u*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=v*h-d*m,x=d*p-v*u,y=m*u-h*p,b=i*g+s*x+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=g*C,t[1]=(l*m-v*s)*C,t[2]=(d*s-l*h)*C,t[3]=x*C,t[4]=(v*i-l*p)*C,t[5]=(l*u-d*i)*C,t[6]=y*C,t[7]=(s*p-m*i)*C,t[8]=(h*i-s*u)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Id.makeScale(t,i)),this}rotate(t){return po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Id.makeRotation(-t)),this}translate(t,i){return po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Id.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;let fe=Sm;const Id=new fe,Vv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gE(){const o={enabled:!0,workingColorSpace:Wu,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Xe&&(l.r=Ia(l.r),l.g=Ia(l.g),l.b=Ia(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=mo(l.r),l.g=mo(l.g),l.b=mo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ss?qu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Wu]:{primaries:t,whitePoint:s,transfer:qu,toXYZ:Vv,fromXYZ:kv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:s,transfer:Xe,toXYZ:Vv,fromXYZ:kv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const Ce=gE();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Qr;class _E{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Qr===void 0&&(Qr=Yu("canvas")),Qr.width=t.width,Qr.height=t.height;const l=Qr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Qr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Yu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Ia(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ia(i[s]/255)*255):i[s]=Ia(i[s]);return{data:i,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vE=0;class om{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=kl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Fd(l[h].image)):u.push(Fd(l[h]))}else u=Fd(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function Fd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?_E.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}let xE=0;const Bd=new et;class qn extends ar{constructor(t=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,s=Oa,l=Oa,u=oi,h=Ms,d=la,p=xi,m=qn.DEFAULT_ANISOTROPY,v=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=kl(),this.name="",this.source=new om(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bd).x}get height(){return this.source.getSize(Bd).y}get depth(){return this.source.getSize(Bd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ue(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$x)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Il:t.x=t.x-Math.floor(t.x);break;case Oa:t.x=t.x<0?0:1;break;case hp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Il:t.y=t.y-Math.floor(t.y);break;case Oa:t.y=t.y<0?0:1;break;case hp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=$x;qn.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,m=p[0],v=p[4],g=p[8],x=p[1],y=p[5],b=p[9],C=p[2],M=p[6],_=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-C)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+C)<.1&&Math.abs(b+M)<.1&&Math.abs(m+y+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,A=(y+1)/2,L=(_+1)/2,P=(v+x)/4,E=(g+C)/4,R=(b+M)/4;return O>A&&O>L?O<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(O),l=P/s,u=E/s):A>L?A<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(A),s=P/l,u=R/l):L<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(L),s=E/u,l=R/u),this.set(s,l,u,i),this}let T=Math.sqrt((M-b)*(M-b)+(g-C)*(g-C)+(x-v)*(x-v));return Math.abs(T)<.001&&(T=1),this.x=(M-b)/T,this.y=(g-C)/T,this.z=(x-v)/T,this.w=Math.acos((m+y+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this.w=Ae(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this.w=Ae(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let on=Mm;class SE extends ar{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new qn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new om(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ca extends SE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class uS extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ME extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ku=class Ku{constructor(t,i,s,l,u,h,d,p,m,v,g,x,y,b,C,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m,v,g,x,y,b,C,M)}set(t,i,s,l,u,h,d,p,m,v,g,x,y,b,C,M){const _=this.elements;return _[0]=t,_[4]=i,_[8]=s,_[12]=l,_[1]=u,_[5]=h,_[9]=d,_[13]=p,_[2]=m,_[6]=v,_[10]=g,_[14]=x,_[3]=y,_[7]=b,_[11]=C,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ku().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Jr.setFromMatrixColumn(t,0).length(),u=1/Jr.setFromMatrixColumn(t,1).length(),h=1/Jr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const x=h*v,y=h*g,b=d*v,C=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=y+b*m,i[5]=x-C*m,i[9]=-d*p,i[2]=C-x*m,i[6]=b+y*m,i[10]=h*p}else if(t.order==="YXZ"){const x=p*v,y=p*g,b=m*v,C=m*g;i[0]=x+C*d,i[4]=b*d-y,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=y*d-b,i[6]=C+x*d,i[10]=h*p}else if(t.order==="ZXY"){const x=p*v,y=p*g,b=m*v,C=m*g;i[0]=x-C*d,i[4]=-h*g,i[8]=b+y*d,i[1]=y+b*d,i[5]=h*v,i[9]=C-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const x=h*v,y=h*g,b=d*v,C=d*g;i[0]=p*v,i[4]=b*m-y,i[8]=x*m+C,i[1]=p*g,i[5]=C*m+x,i[9]=y*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const x=h*p,y=h*m,b=d*p,C=d*m;i[0]=p*v,i[4]=C-x*g,i[8]=b*g+y,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=y*g+b,i[10]=x-C*g}else if(t.order==="XZY"){const x=h*p,y=h*m,b=d*p,C=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=x*g+C,i[5]=h*v,i[9]=y*g-b,i[2]=b*g-y,i[6]=d*v,i[10]=C*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yE,t,EE)}lookAt(t,i,s){const l=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),hs.crossVectors(s,_i),hs.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),hs.crossVectors(s,_i)),hs.normalize(),du.crossVectors(_i,hs),l[0]=hs.x,l[4]=du.x,l[8]=_i.x,l[1]=hs.y,l[5]=du.y,l[9]=_i.y,l[2]=hs.z,l[6]=du.z,l[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],x=s[9],y=s[13],b=s[2],C=s[6],M=s[10],_=s[14],T=s[3],O=s[7],A=s[11],L=s[15],P=l[0],E=l[4],R=l[8],G=l[12],F=l[1],V=l[5],J=l[9],k=l[13],z=l[2],K=l[6],Y=l[10],X=l[14],ct=l[3],nt=l[7],ut=l[11],xt=l[15];return u[0]=h*P+d*F+p*z+m*ct,u[4]=h*E+d*V+p*K+m*nt,u[8]=h*R+d*J+p*Y+m*ut,u[12]=h*G+d*k+p*X+m*xt,u[1]=v*P+g*F+x*z+y*ct,u[5]=v*E+g*V+x*K+y*nt,u[9]=v*R+g*J+x*Y+y*ut,u[13]=v*G+g*k+x*X+y*xt,u[2]=b*P+C*F+M*z+_*ct,u[6]=b*E+C*V+M*K+_*nt,u[10]=b*R+C*J+M*Y+_*ut,u[14]=b*G+C*k+M*X+_*xt,u[3]=T*P+O*F+A*z+L*ct,u[7]=T*E+O*V+A*K+L*nt,u[11]=T*R+O*J+A*Y+L*ut,u[15]=T*G+O*k+A*X+L*xt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],p=t[9],m=t[13],v=t[2],g=t[6],x=t[10],y=t[14],b=t[3],C=t[7],M=t[11],_=t[15],T=p*y-m*x,O=d*y-m*g,A=d*x-p*g,L=h*y-m*v,P=h*x-p*v,E=h*g-d*v;return i*(C*T-M*O+_*A)-s*(b*T-M*L+_*P)+l*(b*O-C*L+_*E)-u*(b*A-C*P+M*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],h=t[5],d=t[9],p=t[2],m=t[6],v=t[10];return i*(h*v-d*m)-s*(u*v-d*p)+l*(u*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=t[9],x=t[10],y=t[11],b=t[12],C=t[13],M=t[14],_=t[15],T=i*d-s*h,O=i*p-l*h,A=i*m-u*h,L=s*p-l*d,P=s*m-u*d,E=l*m-u*p,R=v*C-g*b,G=v*M-x*b,F=v*_-y*b,V=g*M-x*C,J=g*_-y*C,k=x*_-y*M,z=T*k-O*J+A*V+L*F-P*G+E*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/z;return t[0]=(d*k-p*J+m*V)*K,t[1]=(l*J-s*k-u*V)*K,t[2]=(C*E-M*P+_*L)*K,t[3]=(x*P-g*E-y*L)*K,t[4]=(p*F-h*k-m*G)*K,t[5]=(i*k-l*F+u*G)*K,t[6]=(M*A-b*E-_*O)*K,t[7]=(v*E-x*A+y*O)*K,t[8]=(h*J-d*F+m*R)*K,t[9]=(s*F-i*J-u*R)*K,t[10]=(b*P-C*A+_*T)*K,t[11]=(g*A-v*P-y*T)*K,t[12]=(d*G-h*V-p*R)*K,t[13]=(i*V-s*G+l*R)*K,t[14]=(C*O-b*L-M*T)*K,t[15]=(v*L-g*O+x*T)*K,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,p=t.z,m=u*h,v=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,v=h+h,g=d+d,x=u*m,y=u*v,b=u*g,C=h*v,M=h*g,_=d*g,T=p*m,O=p*v,A=p*g,L=s.x,P=s.y,E=s.z;return l[0]=(1-(C+_))*L,l[1]=(y+A)*L,l[2]=(b-O)*L,l[3]=0,l[4]=(y-A)*P,l[5]=(1-(x+_))*P,l[6]=(M+T)*P,l[7]=0,l[8]=(b+O)*E,l[9]=(M-T)*E,l[10]=(1-(x+C))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=Jr.set(l[0],l[1],l[2]).length();const d=Jr.set(l[4],l[5],l[6]).length(),p=Jr.set(l[8],l[9],l[10]).length();u<0&&(h=-h),Vi.copy(this);const m=1/h,v=1/d,g=1/p;return Vi.elements[0]*=m,Vi.elements[1]*=m,Vi.elements[2]*=m,Vi.elements[4]*=v,Vi.elements[5]*=v,Vi.elements[6]*=v,Vi.elements[8]*=g,Vi.elements[9]*=g,Vi.elements[10]*=g,i.setFromRotationMatrix(Vi),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,u,h,d=Yi,p=!1){const m=this.elements,v=2*u/(i-t),g=2*u/(s-l),x=(i+t)/(i-t),y=(s+l)/(s-l);let b,C;if(p)b=u/(h-u),C=h*u/(h-u);else if(d===Yi)b=-(h+u)/(h-u),C=-2*h*u/(h-u);else if(d===Bl)b=-h/(h-u),C=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=Yi,p=!1){const m=this.elements,v=2/(i-t),g=2/(s-l),x=-(i+t)/(i-t),y=-(s+l)/(s-l);let b,C;if(p)b=1/(h-u),C=h/(h-u);else if(d===Yi)b=-2/(h-u),C=-(h+u)/(h-u);else if(d===Bl)b=-1/(h-u),C=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Ku.prototype.isMatrix4=!0;let We=Ku;const Jr=new et,Vi=new We,yE=new et(0,0,0),EE=new et(1,1,1),hs=new et,du=new et,_i=new et,Xv=new We,Wv=new Mo;class ha{constructor(t=0,i=0,s=0,l=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-v,y),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Xv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Wv.setFromEuler(this),this.setFromQuaternion(Wv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class lm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bE=0;const qv=new et,jr=new Mo,Ca=new We,pu=new et,Sl=new et,TE=new et,AE=new Mo,Yv=new et(1,0,0),Zv=new et(0,1,0),Kv=new et(0,0,1),Qv={type:"added"},RE={type:"removed"},$r={type:"childadded",child:null},zd={type:"childremoved",child:null};class gn extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=kl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new et,i=new ha,s=new Mo,l=new et(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new fe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return jr.setFromAxisAngle(t,i),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,i){return jr.setFromAxisAngle(t,i),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Yv,t)}rotateY(t){return this.rotateOnAxis(Zv,t)}rotateZ(t){return this.rotateOnAxis(Kv,t)}translateOnAxis(t,i){return qv.copy(t).applyQuaternion(this.quaternion),this.position.add(qv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Yv,t)}translateY(t){return this.translateOnAxis(Zv,t)}translateZ(t){return this.translateOnAxis(Kv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?pu.copy(t):pu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Sl,pu,this.up):Ca.lookAt(pu,Sl,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),jr.setFromRotationMatrix(Ca),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qv),$r.child=t,this.dispatchEvent($r),$r.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(RE),zd.child=t,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qv),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,t,TE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,AE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),g=h(t.shapes),x=h(t.skeletons),y=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gn.DEFAULT_UP=new et(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Es extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CE={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const C of t.hand.values()){const M=i.getJointPose(C,s),_=this._getHandJoint(m,C);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=v.position.distanceTo(g.position),y=.02,b=.005;m.inputState.pinching&&x>y+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=y-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CE)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Es;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const fS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},mu={h:0,s:0,l:0};function Gd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class oe{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ce.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ce.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ce.workingColorSpace){if(t=hE(t,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Gd(h,u,t+1/3),this.g=Gd(h,u,t),this.b=Gd(h,u,t-1/3)}return Ce.colorSpaceToWorking(this,l),this}setStyle(t,i=$n){function s(u){u!==void 0&&parseFloat(u)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:ue("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=$n){const s=fS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return Ce.workingToColorSpace(Wn.copy(this),t),Math.round(Ae(Wn.r*255,0,255))*65536+Math.round(Ae(Wn.g*255,0,255))*256+Math.round(Ae(Wn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ce.workingColorSpace){Ce.workingToColorSpace(Wn.copy(this),i);const s=Wn.r,l=Wn.g,u=Wn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Wn.copy(this),i),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=$n){Ce.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,s=Wn.g,l=Wn.b;return t!==$n?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+i,ds.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ds),t.getHSL(mu);const s=Od(ds.h,mu.h,i),l=Od(ds.s,mu.s,i),u=Od(ds.l,mu.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new oe;oe.NAMES=fS;class hS extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new et,wa=new et,Vd=new et,Da=new et,to=new et,eo=new et,Jv=new et,kd=new et,Xd=new et,Wd=new et,qd=new on,Yd=new on,Zd=new on;class Li{constructor(t=new et,i=new et,s=new et){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){ki.subVectors(l,i),wa.subVectors(s,i),Vd.subVectors(t,i);const h=ki.dot(ki),d=ki.dot(wa),p=ki.dot(Vd),m=wa.dot(wa),v=wa.dot(Vd),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const x=1/g,y=(m*p-d*v)*x,b=(h*v-d*p)*x;return u.set(1-y-b,b,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(t,i,s,l,u,h,d,p){return this.getBarycoord(t,i,s,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Da.x),p.addScaledVector(h,Da.y),p.addScaledVector(d,Da.z),p)}static getInterpolatedAttribute(t,i,s,l,u,h){return qd.setScalar(0),Yd.setScalar(0),Zd.setScalar(0),qd.fromBufferAttribute(t,i),Yd.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(qd,u.x),h.addScaledVector(Yd,u.y),h.addScaledVector(Zd,u.z),h}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),wa.subVectors(t,i),ki.cross(wa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),ki.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Li.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return Li.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;to.subVectors(l,s),eo.subVectors(u,s),kd.subVectors(t,s);const p=to.dot(kd),m=eo.dot(kd);if(p<=0&&m<=0)return i.copy(s);Xd.subVectors(t,l);const v=to.dot(Xd),g=eo.dot(Xd);if(v>=0&&g<=v)return i.copy(l);const x=p*g-v*m;if(x<=0&&p>=0&&v<=0&&p-v>0)return h=p/(p-v),i.copy(s).addScaledVector(to,h);Wd.subVectors(t,u);const y=to.dot(Wd),b=eo.dot(Wd);if(b>=0&&y<=b)return i.copy(u);const C=y*m-p*b;if(C<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(eo,d);const M=v*b-y*g;if(M<=0&&g-v>=0&&y-b>=0)return Jv.subVectors(u,l),d=(g-v)/(g-v+(y-b)),i.copy(l).addScaledVector(Jv,d);const _=1/(M+C+x);return h=C*_,d=x*_,i.copy(s).addScaledVector(to,h).addScaledVector(eo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sr{constructor(t=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Xi):Xi.fromBufferAttribute(u,h),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gu.copy(s.boundingBox)),gu.applyMatrix4(t.matrixWorld),this.union(gu)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ml),_u.subVectors(this.max,Ml),no.subVectors(t.a,Ml),io.subVectors(t.b,Ml),ao.subVectors(t.c,Ml),ps.subVectors(io,no),ms.subVectors(ao,io),Qs.subVectors(no,ao);let i=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Qs.z,Qs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Qs.z,0,-Qs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Qs.y,Qs.x,0];return!Kd(i,no,io,ao,_u)||(i=[1,0,0,0,1,0,0,0,1],!Kd(i,no,io,ao,_u))?!1:(vu.crossVectors(ps,ms),i=[vu.x,vu.y,vu.z],Kd(i,no,io,ao,_u))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Na),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Na=[new et,new et,new et,new et,new et,new et,new et,new et],Xi=new et,gu=new sr,no=new et,io=new et,ao=new et,ps=new et,ms=new et,Qs=new et,Ml=new et,_u=new et,vu=new et,Js=new et;function Kd(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){Js.fromArray(o,u);const d=l.x*Math.abs(Js.x)+l.y*Math.abs(Js.y)+l.z*Math.abs(Js.z),p=t.dot(Js),m=i.dot(Js),v=s.dot(Js);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const Mn=new et,xu=new xe;let wE=0;class Nn extends ar{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=oE,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?rm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)xu.fromBufferAttribute(this,i),xu.applyMatrix3(t),this.setXY(i,xu.x,xu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix3(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix4(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyNormalMatrix(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.transformDirection(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):pE(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):mE(t,this.array)}}class dS extends Nn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class pS extends Nn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class fn extends Nn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const DE=new sr,yl=new et,Qd=new et;class yo{constructor(t=new et,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):DE.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(yl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(Qd)),this.expandByPoint(yl.copy(t.center).sub(Qd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let NE=0;const Ni=new We,Jd=new gn,so=new et,vi=new sr,El=new sr,Dn=new et;class Yn extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=kl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lE(t)?pS:dS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new fe().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,s){return Ni.makeTranslation(t,i,s),this.applyMatrix4(Ni),this}scale(t,i,s){return Ni.makeScale(t,i,s),this.applyMatrix4(Ni),this}lookAt(t){return Jd.lookAt(t),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new fn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];vi.setFromBufferAttribute(u),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];El.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(vi.min,El.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,El.max),vi.expandByPoint(Dn)):(vi.expandByPoint(El.min),vi.expandByPoint(El.max))}vi.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)Dn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(Dn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)Dn.fromBufferAttribute(d,m),p&&(so.fromBufferAttribute(t,m),Dn.add(so)),l=Math.max(l,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Nn(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let G=0;G<s.count;G++)d[G]=new et,p[G]=new et;const v=new et,g=new et,x=new et,y=new xe,b=new xe,C=new xe,M=new et,_=new et;function T(G,F,V){m[G]=m[F]=m[V]=1,v.fromBufferAttribute(s,G),g.fromBufferAttribute(s,F),x.fromBufferAttribute(s,V),y.fromBufferAttribute(u,G),b.fromBufferAttribute(u,F),C.fromBufferAttribute(u,V),g.sub(v),x.sub(v),b.sub(y),C.sub(y);const J=1/(b.x*C.y-C.x*b.y);isFinite(J)&&(M.copy(g).multiplyScalar(C.y).addScaledVector(x,-b.y).multiplyScalar(J),_.copy(x).multiplyScalar(b.x).addScaledVector(g,-C.x).multiplyScalar(J),d[G].add(M),d[F].add(M),d[V].add(M),p[G].add(_),p[F].add(_),p[V].add(_))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let G=0,F=O.length;G<F;++G){const V=O[G],J=V.start,k=V.count;for(let z=J,K=J+k;z<K;z+=3)T(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const A=new et,L=new et,P=new et,E=new et;function R(G){P.fromBufferAttribute(l,G),E.copy(P);const F=d[G];A.copy(F),A.sub(P.multiplyScalar(P.dot(F))).normalize(),L.crossVectors(E,F);const J=L.dot(p[G])<0?-1:1;h.setXYZW(G,A.x,A.y,A.z,J)}for(let G=0,F=s.count;G<F;++G)m[G]&&R(G);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Nn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const l=new et,u=new et,h=new et,d=new et,p=new et,m=new et,v=new et,g=new et;if(t)for(let x=0,y=t.count;x<y;x+=3){const b=t.getX(x+0),C=t.getX(x+1),M=t.getX(x+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),v.subVectors(h,u),g.subVectors(l,u),v.cross(g),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,M),d.add(v),p.add(v),m.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,u),g.subVectors(l,u),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Dn.fromBufferAttribute(t,i),Dn.normalize(),t.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,g=d.normalized,x=new m.constructor(p.length*v);let y=0,b=0;for(let C=0,M=p.length;C<M;C++){d.isInterleavedBufferAttribute?y=p[C]*d.data.stride+d.offset:y=p[C]*v;for(let _=0;_<v;_++)x[b++]=m[y++]}return new Nn(x,v,g)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Yn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let v=0,g=m.length;v<g;v++){const x=m[v],y=t(x,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,x=m.length;g<x;g++){const y=m[g];v.push(y.toJSON(t.data))}v.length>0&&(l[p]=v,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const u=t.morphAttributes;for(const m in u){const v=[],g=u[m];for(let x=0,y=g.length;x<y;x++)v.push(g[x].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jd=new et,UE=new et,LE=new fe;class xs{constructor(t=new et(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=jd.subVectors(s,i).cross(UE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(jd),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||LE.getNormalMatrix(t),l=this.coplanarPoint(jd).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let OE=0;class Rs extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=kl(),this.name="",this.type="Material",this.blending=Nl,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wx,this.blendDst=qx,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ud,this.stencilZFail=Ud,this.stencilZPass=Ud,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ue(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new xs().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xe().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ua=new et,$d=new et,Su=new et,Mu=new et;class cm{constructor(t=new et,i=new et(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ua)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ua.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){$d.copy(t).add(i).multiplyScalar(.5),Su.copy(i).sub(t).normalize(),Mu.copy(this.origin).sub($d);const u=t.distanceTo(i)*.5,h=-this.direction.dot(Su),d=Mu.dot(this.direction),p=-Mu.dot(Su),m=Mu.lengthSq(),v=Math.abs(1-h*h);let g,x,y,b;if(v>0)if(g=h*p-d,x=h*d-p,b=u*v,g>=0)if(x>=-b)if(x<=b){const C=1/v;g*=C,x*=C,y=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;else x=-u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;else x<=-b?(g=Math.max(0,-(-h*u+d)),x=g>0?-u:Math.min(Math.max(-u,-p),u),y=-g*g+x*(x+2*p)+m):x<=b?(g=0,x=Math.min(Math.max(-u,-p),u),y=x*(x+2*p)+m):(g=Math.max(0,-(h*u+d)),x=g>0?u:Math.min(Math.max(-u,-p),u),y=-g*g+x*(x+2*p)+m);else x=h>0?-u:u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy($d).addScaledVector(Su,x),y}intersectSphere(t,i){if(t.radius<0)return null;Ua.subVectors(t.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(s=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(s=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),v>=0?(u=(t.min.y-x.y)*v,h=(t.max.y-x.y)*v):(u=(t.max.y-x.y)*v,h=(t.min.y-x.y)*v),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-x.z)*g,p=(t.max.z-x.z)*g):(d=(t.max.z-x.z)*g,p=(t.min.z-x.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ua)!==null}intersectTriangle(t,i,s,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,v=d.z,g=t.x-h.x,x=t.y-h.y,y=t.z-h.z,b=i.x-h.x,C=i.y-h.y,M=i.z-h.z,_=s.x-h.x,T=s.y-h.y,O=s.z-h.z,A=Math.abs(p),L=Math.abs(m),P=Math.abs(v);let E,R,G,F,V,J,k,z,K,Y,X,ct;if(A>=L&&A>=P?(G=p,J=g,K=b,ct=_,p>=0?(E=m,R=v,F=x,V=y,k=C,z=M,Y=T,X=O):(E=v,R=m,F=y,V=x,k=M,z=C,Y=O,X=T)):L>=P?(G=m,J=x,K=C,ct=T,m>=0?(E=v,R=p,F=y,V=g,k=M,z=b,Y=O,X=_):(E=p,R=v,F=g,V=y,k=b,z=M,Y=_,X=O)):(G=v,J=y,K=M,ct=O,v>=0?(E=p,R=m,F=g,V=x,k=b,z=C,Y=_,X=T):(E=m,R=p,F=x,V=g,k=C,z=b,Y=T,X=_)),G===0)return null;const nt=E/G,ut=R/G,xt=1/G,Tt=F-nt*J,Ct=V-ut*J,U=k-nt*K,Z=z-ut*K,pt=Y-nt*ct,yt=X-ut*ct,Et=pt*Z-yt*U,It=Tt*yt-Ct*pt,jt=U*Ct-Z*Tt;if(l){if(Et<0||It<0||jt<0)return null}else if((Et<0||It<0||jt<0)&&(Et>0||It>0||jt>0))return null;const bt=Et+It+jt;if(bt===0)return null;const zt=xt*(Et*J+It*K+jt*ct);return(bt>0?zt<0:zt>0)?null:this.at(zt/bt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zl extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jv=new We,js=new cm,yu=new yo,$v=new et,Eu=new et,bu=new et,Tu=new et,tp=new et,Au=new et,tx=new et,Ru=new et;class Be extends gn{constructor(t=new Yn,i=new zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){Au.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const v=d[p],g=u[p];v!==0&&(tp.fromBufferAttribute(g,t),h?Au.addScaledVector(tp,v):Au.addScaledVector(tp.sub(i),v))}i.add(Au)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yu.copy(s.boundingSphere),yu.applyMatrix4(u),js.copy(t.ray).recast(t.near),!(yu.containsPoint(js.origin)===!1&&(js.intersectSphere(yu,$v)===null||js.origin.distanceToSquared($v)>(t.far-t.near)**2))&&(jv.copy(u).invert(),js.copy(t.ray).applyMatrix4(jv),!(s.boundingBox!==null&&js.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,js)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,v=u.attributes.uv1,g=u.attributes.normal,x=u.groups,y=u.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const M=x[b],_=h[M.materialIndex],T=Math.max(M.start,y.start),O=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let A=T,L=O;A<L;A+=3){const P=d.getX(A),E=d.getX(A+1),R=d.getX(A+2);l=Cu(this,_,t,s,m,v,g,P,E,R),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),C=Math.min(d.count,y.start+y.count);for(let M=b,_=C;M<_;M+=3){const T=d.getX(M),O=d.getX(M+1),A=d.getX(M+2);l=Cu(this,h,t,s,m,v,g,T,O,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const M=x[b],_=h[M.materialIndex],T=Math.max(M.start,y.start),O=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let A=T,L=O;A<L;A+=3){const P=A,E=A+1,R=A+2;l=Cu(this,_,t,s,m,v,g,P,E,R),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),C=Math.min(p.count,y.start+y.count);for(let M=b,_=C;M<_;M+=3){const T=M,O=M+1,A=M+2;l=Cu(this,h,t,s,m,v,g,T,O,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function PE(o,t,i,s,l,u,h,d){let p;if(t.side===ti?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,t.side===bs,d),p===null)return null;Ru.copy(d),Ru.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ru);return m<i.near||m>i.far?null:{distance:m,point:Ru.clone(),object:o}}function Cu(o,t,i,s,l,u,h,d,p,m){o.getVertexPosition(d,Eu),o.getVertexPosition(p,bu),o.getVertexPosition(m,Tu);const v=PE(o,t,i,s,Eu,bu,Tu,tx);if(v){const g=new et;Li.getBarycoord(tx,Eu,bu,Tu,g),l&&(v.uv=Li.getInterpolatedAttribute(l,d,p,m,g,new xe)),u&&(v.uv1=Li.getInterpolatedAttribute(u,d,p,m,g,new xe)),h&&(v.normal=Li.getInterpolatedAttribute(h,d,p,m,g,new et),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new et,materialIndex:0};Li.getNormal(Eu,bu,Tu,x.normal),v.face=x,v.barycoord=g}return v}class mS extends qn{constructor(t=null,i=1,s=1,l,u,h,d,p,m=Gn,v=Gn,g,x){super(null,h,d,p,m,v,l,u,g,x),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ex extends Nn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ro=new We,nx=new We,wu=[],ix=new sr,IE=new We,bl=new Be,Tl=new yo;class um extends Be{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new ex(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,IE)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new sr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ro),ix.copy(t.boundingBox).applyMatrix4(ro),this.boundingBox.union(ix)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new yo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ro),Tl.copy(t.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(Tl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,h=t*u+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(s),t.ray.intersectsSphere(Tl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,ro),nx.multiplyMatrices(s,ro),bl.matrixWorld=nx,bl.raycast(t,wu);for(let h=0,d=wu.length;h<d;h++){const p=wu[h];p.instanceId=u,p.object=this,i.push(p)}wu.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new ex(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new mS(new Float32Array(l*this.count),l,this.count,nm,qi));const u=this.morphTexture.source.data.data;let h=0;for(let m=0;m<s.length;m++)h+=s[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*t;return u[p]=d,u.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $s=new yo,FE=new xe(.5,.5),Du=new et;class Hl{constructor(t=new xs,i=new xs,s=new xs,l=new xs,u=new xs,h=new xs){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Yi,s=!1){const l=this.planes,u=t.elements,h=u[0],d=u[1],p=u[2],m=u[3],v=u[4],g=u[5],x=u[6],y=u[7],b=u[8],C=u[9],M=u[10],_=u[11],T=u[12],O=u[13],A=u[14],L=u[15];if(l[0].setComponents(m-h,y-v,_-b,L-T).normalize(),l[1].setComponents(m+h,y+v,_+b,L+T).normalize(),l[2].setComponents(m+d,y+g,_+C,L+O).normalize(),l[3].setComponents(m-d,y-g,_-C,L-O).normalize(),s)l[4].setComponents(p,x,M,A).normalize(),l[5].setComponents(m-p,y-x,_-M,L-A).normalize();else if(l[4].setComponents(m-p,y-x,_-M,L-A).normalize(),i===Yi)l[5].setComponents(m+p,y+x,_+M,L+A).normalize();else if(i===Bl)l[5].setComponents(p,x,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const i=FE.distanceTo(t.center);return $s.radius=.7071067811865476+i,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Du.x=l.normal.x>0?t.max.x:t.min.x,Du.y=l.normal.y>0?t.max.y:t.min.y,Du.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Du)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ax=new We;class fm{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];ax.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Hl),s[l].setFromProjectionMatrix(ax,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Hl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new fm().copy(this)}}class gS extends Rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sx=new We,Xp=new cm,Nu=new yo,Uu=new et;class BE extends gn{constructor(t=new Yn,i=new gS){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nu.copy(s.boundingSphere),Nu.applyMatrix4(l),Nu.radius+=u,t.ray.intersectsSphere(Nu)===!1)return;sx.copy(l).invert(),Xp.copy(t.ray).applyMatrix4(sx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const x=Math.max(0,h.start),y=Math.min(m.count,h.start+h.count);for(let b=x,C=y;b<C;b++){const M=m.getX(b);Uu.fromBufferAttribute(g,M),rx(Uu,M,p,l,t,i,this)}}else{const x=Math.max(0,h.start),y=Math.min(g.count,h.start+h.count);for(let b=x,C=y;b<C;b++)Uu.fromBufferAttribute(g,b),rx(Uu,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function rx(o,t,i,s,l,u,h){const d=Xp.distanceSqToPoint(o);if(d<i){const p=new et;Xp.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class _S extends qn{constructor(t=[],i=go,s,l,u,h,d,p,m,v){super(t,i,s,l,u,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gl extends qn{constructor(t,i,s,l,u,h,d,p,m){super(t,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends qn{constructor(t,i,s=ua,l,u,h,d=Gn,p=Gn,m,v=Ts,g=1){if(v!==Ts&&v!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:i,depth:g};super(x,l,u,h,d,p,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new om(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class vS extends vo{constructor(t,i=ua,s=go,l,u,h=Gn,d=Gn,p,m=Ts){const v={width:t,height:t,depth:1},g=[v,v,v,v,v,v];super(t,t,i,s,l,u,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class xS extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Eo extends Yn{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],v=[],g=[];let x=0,y=0;b("z","y","x",-1,-1,s,i,t,h,u,0),b("z","y","x",1,-1,s,i,-t,h,u,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,u,4),b("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new fn(m,3)),this.setAttribute("normal",new fn(v,3)),this.setAttribute("uv",new fn(g,2));function b(C,M,_,T,O,A,L,P,E,R,G){const F=A/E,V=L/R,J=A/2,k=L/2,z=P/2,K=E+1,Y=R+1;let X=0,ct=0;const nt=new et;for(let ut=0;ut<Y;ut++){const xt=ut*V-k;for(let Tt=0;Tt<K;Tt++){const Ct=Tt*F-J;nt[C]=Ct*T,nt[M]=xt*O,nt[_]=z,m.push(nt.x,nt.y,nt.z),nt[C]=0,nt[M]=0,nt[_]=P>0?1:-1,v.push(nt.x,nt.y,nt.z),g.push(Tt/E),g.push(1-ut/R),X+=1}}for(let ut=0;ut<R;ut++)for(let xt=0;xt<E;xt++){const Tt=x+xt+K*ut,Ct=x+xt+K*(ut+1),U=x+(xt+1)+K*(ut+1),Z=x+(xt+1)+K*ut;p.push(Tt,Ct,Z),p.push(Ct,U,Z),ct+=6}d.addGroup(y,ct,G),y+=ct,x+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class hm extends Yn{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],p=[],m=new et,v=new xe;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const y=s+g/i*l;m.x=t*Math.cos(y),m.y=t*Math.sin(y),h.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(h[x]/t+1)/2,v.y=(h[x+1]/t+1)/2,p.push(v.x,v.y)}for(let g=1;g<=i;g++)u.push(g,g+1,0);this.setIndex(u),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(d,3)),this.setAttribute("uv",new fn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hm(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qu extends Yn{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const v=[],g=[],x=[],y=[];let b=0;const C=[],M=s/2;let _=0;T(),h===!1&&(t>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(x,3)),this.setAttribute("uv",new fn(y,2));function T(){const A=new et,L=new et;let P=0;const E=(i-t)/s;for(let R=0;R<=u;R++){const G=[],F=R/u,V=F*(i-t)+t;for(let J=0;J<=l;J++){const k=J/l,z=k*p+d,K=Math.sin(z),Y=Math.cos(z);L.x=V*K,L.y=-F*s+M,L.z=V*Y,g.push(L.x,L.y,L.z),A.set(K,E,Y).normalize(),x.push(A.x,A.y,A.z),y.push(k,1-F),G.push(b++)}C.push(G)}for(let R=0;R<l;R++)for(let G=0;G<u;G++){const F=C[G][R],V=C[G+1][R],J=C[G+1][R+1],k=C[G][R+1];(t>0||G!==0)&&(v.push(F,V,k),P+=3),(i>0||G!==u-1)&&(v.push(V,J,k),P+=3)}m.addGroup(_,P,0),_+=P}function O(A){const L=b,P=new xe,E=new et;let R=0;const G=A===!0?t:i,F=A===!0?1:-1;for(let J=1;J<=l;J++)g.push(0,M*F,0),x.push(0,F,0),y.push(.5,.5),b++;const V=b;for(let J=0;J<=l;J++){const z=J/l*p+d,K=Math.cos(z),Y=Math.sin(z);E.x=G*Y,E.y=M*F,E.z=G*K,g.push(E.x,E.y,E.z),x.push(0,F,0),P.x=K*.5+.5,P.y=Y*.5*F+.5,y.push(P.x,P.y),b++}for(let J=0;J<l;J++){const k=L+J,z=V+J;A===!0?v.push(z,z+1,k):v.push(z+1,z,k),R+=3}m.addGroup(_,R,A===!0?1:2),_+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dm extends Qu{constructor(t=1,i=1,s=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,t,i,s,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(t){return new dm(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xo extends Yn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=t/d,x=i/p,y=[],b=[],C=[],M=[];for(let _=0;_<v;_++){const T=_*x-h;for(let O=0;O<m;O++){const A=O*g-u;b.push(A,-T,0),C.push(0,0,1),M.push(O/d),M.push(1-_/p)}}for(let _=0;_<p;_++)for(let T=0;T<d;T++){const O=T+m*_,A=T+m*(_+1),L=T+1+m*(_+1),P=T+1+m*_;y.push(O,A,P),y.push(A,L,P)}this.setIndex(y),this.setAttribute("position",new fn(b,3)),this.setAttribute("normal",new fn(C,3)),this.setAttribute("uv",new fn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.width,t.height,t.widthSegments,t.heightSegments)}}class pm extends Yn{constructor(t=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],v=[];let g=t;const x=(i-t)/l,y=new et,b=new xe;for(let C=0;C<=l;C++){for(let M=0;M<=s;M++){const _=u+M/s*h;y.x=g*Math.cos(_),y.y=g*Math.sin(_),p.push(y.x,y.y,y.z),m.push(0,0,1),b.x=(y.x/i+1)/2,b.y=(y.y/i+1)/2,v.push(b.x,b.y)}g+=x}for(let C=0;C<l;C++){const M=C*(s+1);for(let _=0;_<s;_++){const T=_+M,O=T,A=T+s+1,L=T+s+2,P=T+1;d.push(O,A,P),d.push(A,L,P)}}this.setIndex(d),this.setAttribute("position",new fn(p,3)),this.setAttribute("normal",new fn(m,3)),this.setAttribute("uv",new fn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class La extends Yn{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const v=[],g=new et,x=new et,y=[],b=[],C=[],M=[];for(let _=0;_<=s;_++){const T=[],O=_/s,A=h+O*d,L=t*Math.cos(A),P=Math.sqrt(t*t-L*L);let E=0;_===0&&h===0?E=.5/i:_===s&&p===Math.PI&&(E=-.5/i);for(let R=0;R<=i;R++){const G=R/i,F=l+G*u;g.x=-P*Math.cos(F),g.y=L,g.z=P*Math.sin(F),b.push(g.x,g.y,g.z),x.copy(g).normalize(),C.push(x.x,x.y,x.z),M.push(G+E,1-O),T.push(m++)}v.push(T)}for(let _=0;_<s;_++)for(let T=0;T<i;T++){const O=v[_][T+1],A=v[_][T],L=v[_+1][T],P=v[_+1][T+1];(_!==0||h>0)&&y.push(O,A,P),(_!==s-1||p<Math.PI)&&y.push(A,L,P)}this.setIndex(y),this.setAttribute("position",new fn(b,3)),this.setAttribute("normal",new fn(C,3)),this.setAttribute("uv",new fn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zE extends Rs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function So(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(ox(l))l.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(ox(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function jn(o){const t={};for(let i=0;i<o.length;i++){const s=So(o[i]);for(const l in s)t[l]=s[l]}return t}function ox(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function HE(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function SS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const GE={clone:So,merge:jn};var VE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VE,this.fragmentShader=kE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=So(t.uniforms),this.uniformsGroups=HE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new oe().setHex(l.value);break;case"v2":this.uniforms[s].value=new xe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new et().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new fe().fromArray(l.value);break;case"m4":this.uniforms[s].value=new We().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class XE extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zu extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tr extends Zu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class WE extends Rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Jp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qE extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class YE extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mm extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class ZE extends mm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const ep=new We,lx=new et,cx=new et;class MS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;lx.setFromMatrixPosition(t.matrixWorld),i.position.copy(lx),cx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(cx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){ep.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(ep,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,h=l?l.z/u.x:1,d=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;t.coordinateSystem===Bl||t.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(ep)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lu=new et,Ou=new Mo,sa=new et;class yS extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lu,Ou,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Ou,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Lu,Ou,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Ou,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gs=new et,ux=new xe,fx=new xe;class Ui extends yS{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=kp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ld*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kp*2*Math.atan(Math.tan(Ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,i){return this.getViewBounds(t,ux,fx),i.subVectors(fx,ux)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Ld*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class KE extends MS{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}}class QE extends mm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new KE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class ES extends yS{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class JE extends MS{constructor(){super(new ES(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class np extends mm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new JE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const oo=-90,lo=1;class Wp extends gn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(oo,lo,t,i);l.layers=this.layers,this.add(l);const u=new Ui(oo,lo,t,i);u.layers=this.layers,this.add(u);const h=new Ui(oo,lo,t,i);h.layers=this.layers,this.add(h);const d=new Ui(oo,lo,t,i);d.layers=this.layers,this.add(d);const p=new Ui(oo,lo,t,i);p.layers=this.layers,this.add(p);const m=new Ui(oo,lo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(t===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Bl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,v]=this.children,g=t.getRenderTarget(),x=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=C,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(g,x,y),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class jE extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const hx=new We;class $E{constructor(t,i,s=0,l=1/0){this.ray=new cm(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new lm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return hx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hx),this}intersectObject(t,i=!0,s=[]){return qp(t,this,s,i),s.sort(dx),s}intersectObjects(t,i=!0,s=[]){for(let l=0,u=t.length;l<u;l++)qp(t[l],this,s,i);return s.sort(dx),s}}function dx(o,t){return o.distance-t.distance}function qp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)qp(u[h],t,i,!0)}}function px(o,t,i,s){const l=tb(s);switch(i){case aS:return o*t;case nm:return o*t/l.components*l.byteLength;case im:return o*t/l.components*l.byteLength;case nr:return o*t*2/l.components*l.byteLength;case am:return o*t*2/l.components*l.byteLength;case sS:return o*t*3/l.components*l.byteLength;case la:return o*t*4/l.components*l.byteLength;case sm:return o*t*4/l.components*l.byteLength;case Fu:case Bu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case zu:case Hu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pp:case gp:return Math.max(o,16)*Math.max(t,8)/4;case dp:case mp:return Math.max(o,8)*Math.max(t,8)/2;case _p:case vp:case Sp:case Mp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case xp:case Vu:case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ep:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case wp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Up:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Fp:case Bp:case zp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case ku:case Vp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function tb(o){switch(o){case xi:case tS:return{byteLength:1,components:1};case Fl:case eS:case fa:return{byteLength:2,components:1};case tm:case em:return{byteLength:2,components:4};case ua:case $p:case qi:return{byteLength:4,components:1};case nS:case iS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qp}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qp);function bS(){let o=null,t=!1,i=null,s=null;function l(u,h){s=o.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function eb(o){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,v),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,v);else{g.sort((y,b)=>y.start-b.start);let x=0;for(let y=1;y<g.length;y++){const b=g[x],C=g[y];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++x,g[x]=C)}g.length=x+1;for(let y=0,b=g.length;y<b;y++){const C=g[y];o.bufferSubData(m,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var nb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ib=`#ifdef USE_ALPHAHASH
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
#endif`,ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lb=`#ifdef USE_AOMAP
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
#endif`,cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ub=`#ifdef USE_BATCHING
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
#endif`,fb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,db=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mb=`#ifdef USE_IRIDESCENCE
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
#endif`,gb=`#ifdef USE_BUMPMAP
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
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tb=`#define PI 3.141592653589793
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
} // validated`,Ab=`vec3 transformedNormal = objectNormal;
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
#endif`,Rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Db=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fb=`#ifdef USE_ENVMAP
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
#endif`,Bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vb=`#ifdef USE_GRADIENTMAP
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
}`,kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jb=`PhysicalMaterial material;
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
#endif`,$b=`uniform sampler2D dfgLUT;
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
}`,tT=`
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
#endif`,eT=`#if defined( RE_IndirectDiffuse )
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
#endif`,nT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,aT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fT=`#if defined( USE_POINTS_UV )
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
#endif`,hT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mT=`#if defined( USE_MORPHCOLORS )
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
#endif`,gT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_T=`#ifdef USE_MORPHTARGETS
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
#endif`,vT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ST=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ET=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bT=`#ifdef USE_NORMALMAP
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
#endif`,TT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HT=`float getShadowMask() {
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
}`,GT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VT=`#ifdef USE_SKINNING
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
#endif`,kT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XT=`#ifdef USE_SKINNING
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
#endif`,WT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KT=`#ifdef USE_TRANSMISSION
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
#endif`,QT=`#ifdef USE_TRANSMISSION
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
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nA=`uniform sampler2D t2D;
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aA=`uniform float backgroundBlurriness;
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oA=`#include <common>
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
}`,lA=`#if DEPTH_PACKING == 3200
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
}`,cA=`#define DISTANCE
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
}`,uA=`#define DISTANCE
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`uniform float scale;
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
}`,pA=`uniform vec3 diffuse;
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
}`,mA=`#include <common>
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
}`,gA=`uniform vec3 diffuse;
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
}`,_A=`#define LAMBERT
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
}`,vA=`#define LAMBERT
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
}`,xA=`#define MATCAP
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
}`,SA=`#define MATCAP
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
}`,MA=`#define NORMAL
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
}`,yA=`#define NORMAL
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
}`,EA=`#define PHONG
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
}`,bA=`#define PHONG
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
}`,TA=`#define STANDARD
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
}`,AA=`#define STANDARD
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
}`,RA=`#define TOON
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
}`,CA=`#define TOON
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
}`,wA=`uniform float size;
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,UA=`uniform vec3 color;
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
}`,LA=`uniform float rotation;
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
}`,OA=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:nb,alphahash_pars_fragment:ib,alphamap_fragment:ab,alphamap_pars_fragment:sb,alphatest_fragment:rb,alphatest_pars_fragment:ob,aomap_fragment:lb,aomap_pars_fragment:cb,batching_pars_vertex:ub,batching_vertex:fb,begin_vertex:hb,beginnormal_vertex:db,bsdfs:pb,iridescence_fragment:mb,bumpmap_pars_fragment:gb,clipping_planes_fragment:_b,clipping_planes_pars_fragment:vb,clipping_planes_pars_vertex:xb,clipping_planes_vertex:Sb,color_fragment:Mb,color_pars_fragment:yb,color_pars_vertex:Eb,color_vertex:bb,common:Tb,defaultnormal_vertex:Ab,displacementmap_pars_vertex:Rb,displacementmap_vertex:Cb,emissivemap_fragment:wb,emissivemap_pars_fragment:Db,colorspace_fragment:Nb,colorspace_pars_fragment:Ub,envmap_fragment:Lb,envmap_common_pars_fragment:Ob,envmap_pars_fragment:Pb,envmap_pars_vertex:Ib,envmap_physical_pars_fragment:Yb,envmap_vertex:Fb,fog_vertex:Bb,fog_pars_vertex:zb,fog_fragment:Hb,fog_pars_fragment:Gb,gradientmap_pars_fragment:Vb,lightmap_pars_fragment:kb,lights_lambert_fragment:Xb,lights_lambert_pars_fragment:Wb,lights_pars_begin:qb,lights_toon_fragment:Zb,lights_toon_pars_fragment:Kb,lights_phong_fragment:Qb,lights_phong_pars_fragment:Jb,lights_physical_fragment:jb,lights_physical_pars_fragment:$b,lights_fragment_begin:tT,lights_fragment_maps:eT,lights_fragment_end:nT,lightprobes_pars_fragment:iT,logdepthbuf_fragment:aT,logdepthbuf_pars_fragment:sT,logdepthbuf_pars_vertex:rT,logdepthbuf_vertex:oT,map_fragment:lT,map_pars_fragment:cT,map_particle_fragment:uT,map_particle_pars_fragment:fT,metalnessmap_fragment:hT,metalnessmap_pars_fragment:dT,morphinstance_vertex:pT,morphcolor_vertex:mT,morphnormal_vertex:gT,morphtarget_pars_vertex:_T,morphtarget_vertex:vT,normal_fragment_begin:xT,normal_fragment_maps:ST,normal_pars_fragment:MT,normal_pars_vertex:yT,normal_vertex:ET,normalmap_pars_fragment:bT,clearcoat_normal_fragment_begin:TT,clearcoat_normal_fragment_maps:AT,clearcoat_pars_fragment:RT,iridescence_pars_fragment:CT,opaque_fragment:wT,packing:DT,premultiplied_alpha_fragment:NT,project_vertex:UT,dithering_fragment:LT,dithering_pars_fragment:OT,roughnessmap_fragment:PT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:FT,shadowmap_pars_vertex:BT,shadowmap_vertex:zT,shadowmask_pars_fragment:HT,skinbase_vertex:GT,skinning_pars_vertex:VT,skinning_vertex:kT,skinnormal_vertex:XT,specularmap_fragment:WT,specularmap_pars_fragment:qT,tonemapping_fragment:YT,tonemapping_pars_fragment:ZT,transmission_fragment:KT,transmission_pars_fragment:QT,uv_pars_fragment:JT,uv_pars_vertex:jT,uv_vertex:$T,worldpos_vertex:tA,background_vert:eA,background_frag:nA,backgroundCube_vert:iA,backgroundCube_frag:aA,cube_vert:sA,cube_frag:rA,depth_vert:oA,depth_frag:lA,distance_vert:cA,distance_frag:uA,equirect_vert:fA,equirect_frag:hA,linedashed_vert:dA,linedashed_frag:pA,meshbasic_vert:mA,meshbasic_frag:gA,meshlambert_vert:_A,meshlambert_frag:vA,meshmatcap_vert:xA,meshmatcap_frag:SA,meshnormal_vert:MA,meshnormal_frag:yA,meshphong_vert:EA,meshphong_frag:bA,meshphysical_vert:TA,meshphysical_frag:AA,meshtoon_vert:RA,meshtoon_frag:CA,points_vert:wA,points_frag:DA,shadow_vert:NA,shadow_frag:UA,sprite_vert:LA,sprite_frag:OA},Xt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},oa={basic:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:jn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:jn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:jn([Xt.points,Xt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:jn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:jn([Xt.common,Xt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:jn([Xt.sprite,Xt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:jn([Xt.common,Xt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:jn([Xt.lights,Xt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};oa.physical={uniforms:jn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Pu={r:0,b:0,g:0},PA=new We,TS=new fe;TS.set(-1,0,0,0,1,0,0,0,1);function IA(o,t,i,s,l,u){const h=new oe(0);let d=l===!0?0:1,p,m,v=null,g=0,x=null;function y(T){let O=T.isScene===!0?T.background:null;if(O&&O.isTexture){const A=T.backgroundBlurriness>0;O=t.get(O,A)}return O}function b(T){let O=!1;const A=y(T);A===null?M(h,d):A&&A.isColor&&(M(A,1),O=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(T,O){const A=y(O);A&&A.isCubeTexture?(m===void 0&&(m=new Be(new Eo(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:So(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=A,m.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(PA.makeRotationFromEuler(O.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(TS),m.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Xe,(v!==A||g!==A.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,v=A,g=A.version,x=o.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(p===void 0&&(p=new Be(new xo(2,2),new ir({name:"BackgroundMaterial",uniforms:So(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=A,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),p.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||g!==A.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,v=A,g=A.version,x=o.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null))}function M(T,O){T.getRGB(Pu,SS(o)),i.buffers.color.setClear(Pu.r,Pu.g,Pu.b,O,u)}function _(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(T,O=1){h.set(T),d=O,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,M(h,d)},render:b,addToRenderList:C,dispose:_}}function FA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,h=!1;function d(V,J,k,z,K){let Y=!1;const X=g(V,z,k,J);u!==X&&(u=X,m(u.object)),Y=y(V,z,k,K),Y&&b(V,z,k,K),K!==null&&t.update(K,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,A(V,J,k,z),K!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function p(){return o.createVertexArray()}function m(V){return o.bindVertexArray(V)}function v(V){return o.deleteVertexArray(V)}function g(V,J,k,z){const K=z.wireframe===!0;let Y=s[J.id];Y===void 0&&(Y={},s[J.id]=Y);const X=V.isInstancedMesh===!0?V.id:0;let ct=Y[X];ct===void 0&&(ct={},Y[X]=ct);let nt=ct[k.id];nt===void 0&&(nt={},ct[k.id]=nt);let ut=nt[K];return ut===void 0&&(ut=x(p()),nt[K]=ut),ut}function x(V){const J=[],k=[],z=[];for(let K=0;K<i;K++)J[K]=0,k[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:k,attributeDivisors:z,object:V,attributes:{},index:null}}function y(V,J,k,z){const K=u.attributes,Y=J.attributes;let X=0;const ct=k.getAttributes();for(const nt in ct)if(ct[nt].location>=0){const xt=K[nt];let Tt=Y[nt];if(Tt===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(Tt=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(Tt=V.instanceColor)),xt===void 0||xt.attribute!==Tt||Tt&&xt.data!==Tt.data)return!0;X++}return u.attributesNum!==X||u.index!==z}function b(V,J,k,z){const K={},Y=J.attributes;let X=0;const ct=k.getAttributes();for(const nt in ct)if(ct[nt].location>=0){let xt=Y[nt];xt===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(xt=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(xt=V.instanceColor));const Tt={};Tt.attribute=xt,xt&&xt.data&&(Tt.data=xt.data),K[nt]=Tt,X++}u.attributes=K,u.attributesNum=X,u.index=z}function C(){const V=u.newAttributes;for(let J=0,k=V.length;J<k;J++)V[J]=0}function M(V){_(V,0)}function _(V,J){const k=u.newAttributes,z=u.enabledAttributes,K=u.attributeDivisors;k[V]=1,z[V]===0&&(o.enableVertexAttribArray(V),z[V]=1),K[V]!==J&&(o.vertexAttribDivisor(V,J),K[V]=J)}function T(){const V=u.newAttributes,J=u.enabledAttributes;for(let k=0,z=J.length;k<z;k++)J[k]!==V[k]&&(o.disableVertexAttribArray(k),J[k]=0)}function O(V,J,k,z,K,Y,X){X===!0?o.vertexAttribIPointer(V,J,k,K,Y):o.vertexAttribPointer(V,J,k,z,K,Y)}function A(V,J,k,z){C();const K=z.attributes,Y=k.getAttributes(),X=J.defaultAttributeValues;for(const ct in Y){const nt=Y[ct];if(nt.location>=0){let ut=K[ct];if(ut===void 0&&(ct==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),ct==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){const xt=ut.normalized,Tt=ut.itemSize,Ct=t.get(ut);if(Ct===void 0)continue;const U=Ct.buffer,Z=Ct.type,pt=Ct.bytesPerElement,yt=Z===o.INT||Z===o.UNSIGNED_INT||ut.gpuType===$p;if(ut.isInterleavedBufferAttribute){const Et=ut.data,It=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,jt=ut.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let bt=0;bt<nt.locationSize;bt++)_(nt.location+bt,Et.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let bt=0;bt<nt.locationSize;bt++)M(nt.location+bt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let bt=0;bt<nt.locationSize;bt++)O(nt.location+bt,Tt/nt.locationSize,Z,xt,It*pt,(jt+Tt/nt.locationSize*bt)*pt,yt)}else{if(ut.isInstancedBufferAttribute){for(let Et=0;Et<nt.locationSize;Et++)_(nt.location+Et,ut.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<nt.locationSize;Et++)M(nt.location+Et);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Et=0;Et<nt.locationSize;Et++)O(nt.location+Et,Tt/nt.locationSize,Z,xt,Tt*pt,Tt/nt.locationSize*Et*pt,yt)}}else if(X!==void 0){const xt=X[ct];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(nt.location,xt);break;case 3:o.vertexAttrib3fv(nt.location,xt);break;case 4:o.vertexAttrib4fv(nt.location,xt);break;default:o.vertexAttrib1fv(nt.location,xt)}}}}T()}function L(){G();for(const V in s){const J=s[V];for(const k in J){const z=J[k];for(const K in z){const Y=z[K];for(const X in Y)v(Y[X].object),delete Y[X];delete z[K]}}delete s[V]}}function P(V){if(s[V.id]===void 0)return;const J=s[V.id];for(const k in J){const z=J[k];for(const K in z){const Y=z[K];for(const X in Y)v(Y[X].object),delete Y[X];delete z[K]}}delete s[V.id]}function E(V){for(const J in s){const k=s[J];for(const z in k){const K=k[z];if(K[V.id]===void 0)continue;const Y=K[V.id];for(const X in Y)v(Y[X].object),delete Y[X];delete K[V.id]}}}function R(V){for(const J in s){const k=s[J],z=V.isInstancedMesh===!0?V.id:0,K=k[z];if(K!==void 0){for(const Y in K){const X=K[Y];for(const ct in X)v(X[ct].object),delete X[ct];delete K[Y]}delete k[z],Object.keys(k).length===0&&delete s[J]}}}function G(){F(),h=!0,u!==l&&(u=l,m(u.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:F,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:C,enableAttribute:M,disableUnusedAttributes:T}}function BA(o,t,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,v){v!==0&&(o.drawArraysInstanced(s,p,m,v),i.update(m,s,v))}function d(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,v);let x=0;for(let y=0;y<v;y++)x+=m[y];i.update(x,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function zA(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==la&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const R=E===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==xi&&E!==qi&&!R&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(ue("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),T=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:T,maxVaryings:O,maxFragmentUniforms:A,maxSamples:L,samples:P}}function HA(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new xs,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||s!==0||l;return l=x,s=g.length,y},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,x){i=v(g,x,0)},this.setState=function(g,x,y){const b=g.clippingPlanes,C=g.clipIntersection,M=g.clipShadows,_=o.get(g);if(!l||b===null||b.length===0||u&&!M)u?v(null):m();else{const T=u?0:s,O=T*4;let A=_.clippingState||null;p.value=A,A=v(b,x,O,y);for(let L=0;L!==O;++L)A[L]=i[L];_.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=T}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(g,x,y,b){const C=g!==null?g.length:0;let M=null;if(C!==0){if(M=p.value,b!==!0||M===null){const _=y+C*4,T=x.matrixWorldInverse;d.getNormalMatrix(T),(M===null||M.length<_)&&(M=new Float32Array(_));for(let O=0,A=y;O!==C;++O,A+=4)h.copy(g[O]).applyMatrix4(T,d),h.normal.toArray(M,A),M[A+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,M}}class gm extends ca{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new _S(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Eo(5,5,5),u=new ir({name:"CubemapFromEquirect",uniforms:So(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ti,blending:ho});u.uniforms.tEquirect.value=i;const h=new Be(l,u),d=i.minFilter;return i.minFilter===Ms&&(i.minFilter=oi),new Wp(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}const mx=256,GA=3,VA=20,AS=256,RS=16,kA=3,XA=new et,WA=new oe;class Vl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wp(1,10,null),this._boxMesh=new Be(new Eo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=XA}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,x=p.autoClearColor,y=p.autoClearDepth,b=p.autoClearStencil,C=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(t.background=p.getClearColor(WA));const M=new Wp(s,l,v);return M.position.copy(d),M.update(p,t),p.autoClear=g,p.autoClearColor=x,p.autoClearDepth=y,p.autoClearStencil=b,t.background=C,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(mx,dE(t))}_fromTexture(t,i){t.mapping===go||t.mapping===Pl?this._setSize(t.image.length===0?mx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=gx(t,!1,!1),s=Math.log2(t)-GA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=gx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===go||t.mapping===Pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=vx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_x()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qA(),this._integrationMaterial=YA());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/RS);for(let h=0;h<=s;h++){const d=Vl.lodToRoughness(h,s);if(h>s-kA)u.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(AS*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=ZA());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(u,0,s)}}function gx(o,t,i){return new gm(o,{minFilter:Ms,generateMipmaps:t,type:fa,colorSpace:Wu,depthBuffer:i})}function Xl(o,t,i){return new ir({name:o,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:i,side:ti,blending:ho,depthTest:!1,depthWrite:!1})}function qA(){return Xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${AS}u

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
	`)}function YA(){return Xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:RS}},`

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
	`)}function ZA(){return Xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VA}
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
	`)}function _x(){return Xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vx(){return Xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KA(o){let t=new WeakMap,i=new WeakMap,s=null;function l(x,y=!1){return x==null?null:y?h(x):u(x)}function u(x){if(x&&x.isTexture){const y=x.mapping;if(y===wd||y===Dd)if(t.has(x)){const b=t.get(x).texture;return d(b,x.mapping)}else{const b=x.image;if(b&&b.height>0){const C=new gm(b.height);return C.fromEquirectangularTexture(o,x),t.set(x,C),x.addEventListener("dispose",m),d(C.texture,x.mapping)}else return null}}return x}function h(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const y=x.mapping,b=y===wd||y===Dd,C=y===go||y===Pl;if(b||C){let M=i.get(x);const _=M!==void 0?M.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==_)return s===null&&(s=new Vl(o)),M=b?s.fromEquirectangular(x,M):s.fromCubemap(x,M),M.texture.pmremVersion=x.pmremVersion,i.set(x,M),M.texture;if(M!==void 0)return M.texture;{const T=x.image;return b&&T&&T.height>0||C&&T&&p(T)?(s===null&&(s=new Vl(o)),M=b?s.fromEquirectangular(x):s.fromCubemap(x),M.texture.pmremVersion=x.pmremVersion,i.set(x,M),x.addEventListener("dispose",v),M.texture):null}}}return x}function d(x,y){return y===wd?x.mapping=go:y===Dd&&(x.mapping=Pl),x}function p(x){let y=0;const b=6;for(let C=0;C<b;C++)x[C]!==void 0&&y++;return y===b}function m(x){const y=x.target;y.removeEventListener("dispose",m);const b=t.get(y);b!==void 0&&(t.delete(y),b.dispose())}function v(x){const y=x.target;y.removeEventListener("dispose",v);const b=i.get(y);b!==void 0&&(i.delete(y),b.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function QA(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&po("WebGLRenderer: "+s+" extension not supported."),l}}}function JA(o,t,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){p(b.target)}function p(b){b.index!==null&&t.remove(b.index);for(const M in b.attributes)t.remove(b.attributes[M]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const C=u.get(b);C&&(t.remove(C),u.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,C){return l[C.id]!==void 0||(C.addEventListener("dispose",d),l[C.id]=new WeakRef(C),h.register(C,C.id,C),i.memory.geometries++),C}function v(b){const C=b.attributes;for(const M in C)t.update(C[M],o.ARRAY_BUFFER)}function g(b){const C=b.index,M=b.attributes.position;let _=0;if(M===void 0)return;const T=C!==null?C.array.length:M.array.length/3-1,O=M.count>=65535?pS:dS,A=new O(Math.ceil(T/3)*6,1),L=A.array;if(C!==null){const E=C.array;_=C.version;for(let R=0,G=0;R<T;R+=3){const F=E[R+0],V=E[R+1],J=E[R+2];L[G++]=F,L[G++]=V,L[G++]=V,L[G++]=J,L[G++]=J,L[G++]=F}}else{_=M.version;for(let E=0,R=0;E<T;E+=3){const G=E+0,F=E+1,V=E+2;L[R++]=G,L[R++]=F,L[R++]=F,L[R++]=V,L[R++]=V,L[R++]=G}}A.version=_;const P=u.get(b);P&&t.remove(P),u.set(b,A)}function x(b){const C=u.get(b);if(C){const M=b.index;M!==null&&C.version<M.version&&g(b)}else g(b);return u.get(b)}function y(){for(const b in l){const C=l[b].deref();C!==void 0&&p(C)}}return{get:m,update:v,getWireframeAttribute:x,dispose:y}}function jA(o,t,i){let s;function l(g){s=g}let u,h;function d(g){u=g.type,h=g.bytesPerElement}function p(g,x){o.drawElements(s,x,u,g*h),i.update(x,s,1)}function m(g,x,y){y!==0&&(o.drawElementsInstanced(s,x,u,g*h,y),i.update(x,s,y))}function v(g,x,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,g,0,y);let C=0;for(let M=0;M<y;M++)C+=x[M];i.update(C,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function $A(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:Le("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function t2(o,t,i){const s=new WeakMap,l=new on;function u(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let F=function(){R.dispose(),s.delete(d),d.removeEventListener("dispose",F)};var y=F;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let A=0;b===!0&&(A=1),C===!0&&(A=2),M===!0&&(A=3);let L=d.attributes.position.count*A,P=1;L>t.maxTextureSize&&(P=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const E=new Float32Array(L*P*4*g),R=new uS(E,L,P,g);R.type=qi,R.needsUpdate=!0;const G=A*4;for(let V=0;V<g;V++){const J=_[V],k=T[V],z=O[V],K=L*P*4*V;for(let Y=0;Y<J.count;Y++){const X=Y*G;b===!0&&(l.fromBufferAttribute(J,Y),E[K+X+0]=l.x,E[K+X+1]=l.y,E[K+X+2]=l.z,E[K+X+3]=0),C===!0&&(l.fromBufferAttribute(k,Y),E[K+X+4]=l.x,E[K+X+5]=l.y,E[K+X+6]=l.z,E[K+X+7]=0),M===!0&&(l.fromBufferAttribute(z,Y),E[K+X+8]=l.x,E[K+X+9]=l.y,E[K+X+10]=l.z,E[K+X+11]=z.itemSize===4?l.w:1)}}x={count:g,texture:R,size:new xe(L,P)},s.set(d,x),d.addEventListener("dispose",F)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const C=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function e2(o,t,i,s,l){let u=new WeakMap;function h(m){const v=l.render.frame,g=m.geometry,x=t.get(m,g);if(u.get(x)!==v&&(t.update(x),u.set(x,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==v&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,v))),m.isSkinnedMesh){const y=m.skeleton;u.get(y)!==v&&(y.update(),u.set(y,v))}return x}function d(){u=new WeakMap}function p(m){const v=m.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const n2={[Yx]:"LINEAR_TONE_MAPPING",[Zx]:"REINHARD_TONE_MAPPING",[Kx]:"CINEON_TONE_MAPPING",[jp]:"ACES_FILMIC_TONE_MAPPING",[Jx]:"AGX_TONE_MAPPING",[jx]:"NEUTRAL_TONE_MAPPING",[Qx]:"CUSTOM_TONE_MAPPING"};function i2(o,t,i,s,l,u){const h=new ca(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const v=new Yn;v.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new fn([0,2,0,0,2,0],2));const g=new XE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Be(v,g),y=new ES(-1,1,1,-1,0,1);let b=null,C=null,M=!1,_,T=null,O=[],A=!1;this.setSize=function(L,P){h.setSize(L,P),d!==null&&d.setSize(L,P),p!==null&&p.setSize(L,P);for(let E=0;E<O.length;E++){const R=O[E];R.setSize&&R.setSize(L,P)}},this.setEffects=function(L){O=L,A=O.length>0&&O[0].isRenderPass===!0;const P=h.width,E=h.height;O.length>0&&d===null&&(d=new ca(P,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}),p=new ca(P,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const R=l===!0&&O.some(G=>G.needsDepthTexture===!0);R!==(h.depthTexture!==null)&&(R===!0&&m===null&&(m=new vo(P,E),u===!0&&(m.format=ys,m.type=_o)),h.dispose(),h.depthTexture=R?m:null,h.resolveDepthBuffer=R,h.storeMultisampledDepthBuffer=R);for(let G=0;G<O.length;G++){const F=O[G];F.setSize&&F.setSize(P,E),R&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(m)}},this.begin=function(L,P){if(M||L.toneMapping===Pa&&O.length===0)return!1;if(T=P,P!==null){const E=P.width,R=P.height;(h.width!==E||h.height!==R)&&this.setSize(E,R)}return A===!1&&L.setRenderTarget(h),_=L.toneMapping,L.toneMapping=Pa,!0},this.hasRenderPass=function(){return A},this.end=function(L,P){L.toneMapping=_,M=!0;let E=h,R=d;for(let G=0;G<O.length;G++){const F=O[G];F.enabled!==!1&&(F.render(L,R,E,P),F.needsSwap!==!1&&(E=R,R=R===d?p:d))}if(b!==L.outputColorSpace||C!==L.toneMapping){b=L.outputColorSpace,C=L.toneMapping,g.defines={},Ce.getTransfer(b)===Xe&&(g.defines.SRGB_TRANSFER="");const G=n2[C];G&&(g.defines[G]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(T),L.render(x,y),T=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),v.dispose(),g.dispose()}}const CS=new qn,wS=new vo(1,1),DS=new vS(1),NS=new uS,US=new ME,LS=new _S,xx=[],Sx=[],Mx=new Float32Array(16),yx=new Float32Array(9),Ex=new Float32Array(4);function bo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=xx[l];if(u===void 0&&(u=new Float32Array(l),xx[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(u,d)}return u}function bn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Ju(o,t){let i=Sx[t];i===void 0&&(i=new Int32Array(t),Sx[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function a2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function s2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function r2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(bn(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function o2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function l2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;Ex.set(s),o.uniformMatrix2fv(this.addr,!1,Ex),Tn(i,s)}}function c2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;yx.set(s),o.uniformMatrix3fv(this.addr,!1,yx),Tn(i,s)}}function u2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;Mx.set(s),o.uniformMatrix4fv(this.addr,!1,Mx),Tn(i,s)}}function f2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function h2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function d2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function p2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function m2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function g2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function _2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function v2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function ju(o){return o.version===0&&(o.compareFunction=lS,o.needsUpdate=!0),o}function x2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=ju(wS):u=CS,i.setTexture2D(t||u,l)}function S2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||US,l)}function M2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=ju(DS):u=LS,i.setTextureCube(t||u,l)}function y2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||NS,l)}function E2(o){switch(o){case 5126:return a2;case 35664:return s2;case 35665:return r2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return h2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return _2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return y2}}function b2(o,t){o.uniform1fv(this.addr,t)}function T2(o,t){const i=bo(t,this.size,2);o.uniform2fv(this.addr,i)}function A2(o,t){const i=bo(t,this.size,3);o.uniform3fv(this.addr,i)}function R2(o,t){const i=bo(t,this.size,4);o.uniform4fv(this.addr,i)}function C2(o,t){const i=bo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function w2(o,t){const i=bo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function D2(o,t){const i=bo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function N2(o,t){o.uniform1iv(this.addr,t)}function U2(o,t){o.uniform2iv(this.addr,t)}function L2(o,t){o.uniform3iv(this.addr,t)}function O2(o,t){o.uniform4iv(this.addr,t)}function P2(o,t){o.uniform1uiv(this.addr,t)}function I2(o,t){o.uniform2uiv(this.addr,t)}function F2(o,t){o.uniform3uiv(this.addr,t)}function B2(o,t){o.uniform4uiv(this.addr,t)}function z2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),Tn(s,u));let h;this.type===o.SAMPLER_2D_SHADOW?h=ju(wS):h=CS;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,u[d])}function H2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),Tn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||US,u[h])}function G2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),Tn(s,u));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=ju(DS):h=LS;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,u[d])}function V2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),Tn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||NS,u[h])}function k2(o){switch(o){case 5126:return b2;case 35664:return T2;case 35665:return A2;case 35666:return R2;case 35674:return C2;case 35675:return w2;case 35676:return D2;case 5124:case 35670:return N2;case 35667:case 35671:return U2;case 35668:case 35672:return L2;case 35669:case 35673:return O2;case 5125:return P2;case 36294:return I2;case 36295:return F2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return V2}}class X2{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=E2(i.type)}}class W2{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=k2(i.type)}}class q2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const ip=/(\w+)(\])?(\[|\.)?/g;function bx(o,t){o.seq.push(t),o.map[t.id]=t}function Y2(o,t,i){const s=o.name,l=s.length;for(ip.lastIndex=0;;){const u=ip.exec(s),h=ip.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){bx(i,m===void 0?new X2(d,o,t):new W2(d,o,t));break}else{let g=i.map[d];g===void 0&&(g=new q2(d),bx(i,g)),i=g}}}class Gu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);Y2(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function Tx(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const Z2=37297;let K2=0;function Q2(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Ax=new fe;function J2(o){Ce._getMatrix(Ax,Ce.workingColorSpace,o);const t=`mat3( ${Ax.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case qu:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Rx(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+Q2(o.getShaderSource(t),d)}else return u}function j2(o,t){const i=J2(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $2={[Yx]:"Linear",[Zx]:"Reinhard",[Kx]:"Cineon",[jp]:"ACESFilmic",[Jx]:"AgX",[jx]:"Neutral",[Qx]:"Custom"};function t3(o,t){const i=$2[t];return i===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Iu=new et;function e3(){Ce.getLuminanceCoefficients(Iu);const o=Iu.x.toFixed(4),t=Iu.y.toFixed(4),i=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function i3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function a3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function wl(o){return o!==""}function Cx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(o){return o.replace(s3,r3)}function r3(o,t){const i=ve[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yp(i)}const o3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dx(o){return o.replace(o3,l3)}function l3(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Nx(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const c3={[Dl]:"SHADOWMAP_TYPE_PCF",[Cl]:"SHADOWMAP_TYPE_VSM"};function u3(o){return c3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const f3={[Pl]:"ENVMAP_MODE_REFRACTION"};function h3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":f3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const d3={[Jp]:"ENVMAP_BLENDING_MULTIPLY",[Q1]:"ENVMAP_BLENDING_MIX",[J1]:"ENVMAP_BLENDING_ADD"};function p3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":d3[o.combine]||"ENVMAP_BLENDING_NONE"}function m3(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=u3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=h3(i),g=p3(i),x=n3(i),y=i3(u),b=l.createProgram();let C,M,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(wl).join(`
`),C.length>0&&(C+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(wl).join(`
`),M.length>0&&(M+=`
`)):(C=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),M=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pa?"#define TONE_MAPPING":"",i.toneMapping!==Pa?ve.tonemapping_pars_fragment:"",i.toneMapping!==Pa?t3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,j2("linearToOutputTexel",i.outputColorSpace),e3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),h=Yp(h),h=Cx(h,i),h=wx(h,i),d=Yp(d),d=Cx(d,i),d=wx(d,i),h=Dx(h),d=Dx(d),i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,C=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,M=["#define varying in",i.glslVersion===Bv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Bv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const T=_+C+h,O=_+M+d,A=Tx(l,l.VERTEX_SHADER,T),L=Tx(l,l.FRAGMENT_SHADER,O);l.attachShader(b,A),l.attachShader(b,L),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function P(F){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(b)||"",J=l.getShaderInfoLog(A)||"",k=l.getShaderInfoLog(L)||"",z=V.trim(),K=J.trim(),Y=k.trim();let X=!0,ct=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,A,L);else{const nt=Rx(l,A,"vertex"),ut=Rx(l,L,"fragment");Le("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+nt+`
`+ut)}else z!==""?ue("WebGLProgram: Program Info Log:",z):(K===""||Y==="")&&(ct=!1);ct&&(F.diagnostics={runnable:X,programLog:z,vertexShader:{log:K,prefix:C},fragmentShader:{log:Y,prefix:M}})}l.deleteShader(A),l.deleteShader(L),E=new Gu(l,b),R=a3(l,b)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(b,Z2)),G},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=K2++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=L,this}let g3=0;class _3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new v3(t),i.set(t,s)),s}}class v3{constructor(t){this.id=g3++,this.code=t,this.usedTimes=0}}function x3(o){return o===nr||o===Vu||o===ku}function S3(o,t,i,s,l,u){const h=new lm,d=new _3,p=new Set,m=[],v=new Map,g=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return p.add(E),E===0?"uv":`uv${E}`}function b(E,R,G,F,V,J){const k=F.fog,z=V.geometry,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,X=t.get(E.envMap||K,Y),ct=x[E.type];let nt=s.precision;E.precision!==null&&(nt=s.getMaxPrecision(E.precision),nt!==E.precision&&ue("WebGLProgram.getParameters:",E.precision,"not supported, using",nt,"instead."));const ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xt=ut!==void 0?ut.length:0;let Tt=0;z.morphAttributes.position!==void 0&&(Tt=1),z.morphAttributes.normal!==void 0&&(Tt=2),z.morphAttributes.color!==void 0&&(Tt=3);let Ct,U,Z,pt;if(ct){const kt=oa[ct];Ct=kt.vertexShader,U=kt.fragmentShader}else{Ct=E.vertexShader,U=E.fragmentShader;const kt=d.getVertexShaderStage(E),Oe=d.getFragmentShaderStage(E);d.update(E,kt,Oe),Z=kt.id,pt=Oe.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),It=V.isInstancedMesh===!0,jt=V.isBatchedMesh===!0,bt=!!E.map,zt=!!E.matcap,le=!!X,he=le&&X.isPMREMTexture===!0,qe=!!E.aoMap,we=!!E.lightMap,Ue=!!E.bumpMap&&E.wireframe===!1,ne=!!E.normalMap,hn=!!E.displacementMap,tn=!!E.emissiveMap,dn=!!E.metalnessMap,Un=!!E.roughnessMap,Ln=E.anisotropy>0,Q=E.clearcoat>0,Vn=E.diffuseRoughness>0,ze=E.dispersion>0,Ye=E.retroreflectivity>0,Ht=E.iridescence>0,Ze=E.sheen>0,te=E.transmission>0,se=Ln&&!!E.anisotropyMap,I=Q&&!!E.clearcoatMap,w=Q&&!!E.clearcoatNormalMap,at=Q&&!!E.clearcoatRoughnessMap,Rt=Vn&&!!E.diffuseRoughnessMap,St=Ht&&!!E.iridescenceMap,Ut=Ht&&!!E.iridescenceThicknessMap,Ft=Ze&&!!E.sheenColorMap,ht=Ze&&!!E.sheenRoughnessMap,gt=!!E.specularMap,Lt=!!E.specularColorMap,H=!!E.specularIntensityMap,mt=te&&!!E.transmissionMap,dt=te&&!!E.thicknessMap,Ot=!!E.gradientMap,wt=!!E.alphaMap,Pt=E.alphaTest>0,Jt=!!E.alphaHash,ee=!!E.extensions;let At=Pa;E.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(At=o.toneMapping);const qt=he?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,de={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:Ct,fragmentShader:U,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:nt,batching:jt,batchingColor:jt&&V._colorsTexture!==null,instancing:It,instancingColor:It&&V.instanceColor!==null,instancingMorph:It&&V.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:bt,matcap:zt,envMap:le,envMapMode:le&&X.mapping,envMapPMREM:he,envMapMaxLod:he?qt.length-1:null,envMapSize:he?qt[0].width:null,aoMap:qe,lightMap:we,bumpMap:Ue,normalMap:ne,displacementMap:hn,emissiveMap:tn,normalMapObjectSpace:ne&&E.normalMapType===tE,normalMapTangentSpace:ne&&E.normalMapType===Xu,packedNormalMap:ne&&E.normalMapType===Xu&&x3(E.normalMap.format),metalnessMap:dn,roughnessMap:Un,anisotropy:Ln,anisotropyMap:se,clearcoat:Q,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:at,diffuseRoughness:Vn,diffuseRoughnessMap:Rt,dispersion:ze,retroreflection:Ye,iridescence:Ht,iridescenceMap:St,iridescenceThicknessMap:Ut,sheen:Ze,sheenColorMap:Ft,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:Lt,specularIntensityMap:H,transmission:te,transmissionMap:mt,thicknessMap:dt,gradientMap:Ot,opaque:E.transparent===!1&&E.blending===Nl&&E.alphaToCoverage===!1,alphaMap:wt,alphaTest:Pt,alphaHash:Jt,combine:E.combine,mapUv:bt&&y(E.map.channel),aoMapUv:qe&&y(E.aoMap.channel),lightMapUv:we&&y(E.lightMap.channel),bumpMapUv:Ue&&y(E.bumpMap.channel),normalMapUv:ne&&y(E.normalMap.channel),displacementMapUv:hn&&y(E.displacementMap.channel),emissiveMapUv:tn&&y(E.emissiveMap.channel),metalnessMapUv:dn&&y(E.metalnessMap.channel),roughnessMapUv:Un&&y(E.roughnessMap.channel),anisotropyMapUv:se&&y(E.anisotropyMap.channel),clearcoatMapUv:I&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:w&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:St&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:ht&&y(E.sheenRoughnessMap.channel),specularMapUv:gt&&y(E.specularMap.channel),specularColorMapUv:Lt&&y(E.specularColorMap.channel),specularIntensityMapUv:H&&y(E.specularIntensityMap.channel),transmissionMapUv:mt&&y(E.transmissionMap.channel),thicknessMapUv:dt&&y(E.thicknessMap.channel),alphaMapUv:wt&&y(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||Ln),vertexNormals:!!z.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(bt||wt),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||z.attributes.normal===void 0&&ne===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Tt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:J.filter(kt=>kt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,decodeVideoTexture:bt&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===Xe,decodeVideoTextureEmissive:tn&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===Xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wi,flipSided:E.side===ti,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ee&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&E.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=p.has(1),de.vertexUv2s=p.has(2),de.vertexUv3s=p.has(3),p.clear(),de}function C(E){const R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(const G in E.defines)R.push(G),R.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(M(R,E),_(R,E),R.push(o.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function M(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function _(E,R){h.disableAll(),R.instancing&&h.enable(0),R.instancingColor&&h.enable(1),R.instancingMorph&&h.enable(2),R.matcap&&h.enable(3),R.envMap&&h.enable(4),R.normalMapObjectSpace&&h.enable(5),R.normalMapTangentSpace&&h.enable(6),R.clearcoat&&h.enable(7),R.iridescence&&h.enable(8),R.alphaTest&&h.enable(9),R.vertexColors&&h.enable(10),R.vertexAlphas&&h.enable(11),R.vertexUv1s&&h.enable(12),R.vertexUv2s&&h.enable(13),R.vertexUv3s&&h.enable(14),R.vertexTangents&&h.enable(15),R.anisotropy&&h.enable(16),R.alphaHash&&h.enable(17),R.batching&&h.enable(18),R.dispersion&&h.enable(19),R.retroreflection&&h.enable(24),R.diffuseRoughness&&h.enable(25),R.batchingColor&&h.enable(20),R.gradientMap&&h.enable(21),R.packedNormalMap&&h.enable(22),R.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reversedDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),R.numLightProbeGrids>0&&h.enable(22),R.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function T(E){const R=x[E.type];let G;if(R){const F=oa[R];G=GE.clone(F.uniforms)}else G=E.uniforms;return G}function O(E,R){let G=v.get(R);return G!==void 0?++G.usedTimes:(G=new m3(o,R,E,l),m.push(G),v.set(R,G)),G}function A(E){if(--E.usedTimes===0){const R=m.indexOf(E);m[R]=m[m.length-1],m.pop(),v.delete(E.cacheKey),E.destroy()}}function L(E){d.remove(E)}function P(){d.dispose()}return{getParameters:b,getProgramCacheKey:C,getUniforms:T,acquireProgram:O,releaseProgram:A,releaseShaderCache:L,programs:m,dispose:P}}function M3(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function y3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Ux(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Lx(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(x){let y=0;return x.isInstancedMesh&&(y+=2),x.isSkinnedMesh&&(y+=1),y}function d(x,y,b,C,M,_){let T=o[t];return T===void 0?(T={id:x.id,object:x,geometry:y,material:b,materialVariant:h(x),groupOrder:C,renderOrder:x.renderOrder,z:M,group:_},o[t]=T):(T.id=x.id,T.object=x,T.geometry=y,T.material=b,T.materialVariant=h(x),T.groupOrder=C,T.renderOrder=x.renderOrder,T.z=M,T.group=_),t++,T}function p(x,y,b,C,M,_,T){T.reversedDepth===!0&&(M=-M);const O=d(x,y,b,C,M,_);b.transmission>0?s.push(O):b.transparent===!0?l.push(O):i.push(O)}function m(x,y,b,C,M,_){const T=d(x,y,b,C,M,_);b.transmission>0?s.unshift(T):b.transparent===!0?l.unshift(T):i.unshift(T)}function v(x,y){i.length>1&&i.sort(x||y3),s.length>1&&s.sort(y||Ux),l.length>1&&l.sort(y||Ux)}function g(){for(let x=t,y=o.length;x<y;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:g,sort:v}}function E3(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new Lx,o.set(s,[h])):l>=u.length?(h=new Lx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function b3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new et,color:new oe};break;case"SpotLight":i={position:new et,direction:new et,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new oe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":i={color:new oe,position:new et,halfWidth:new et,halfHeight:new et};break}return o[t.id]=i,i}}}function T3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let A3=0;function R3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function C3(o){const t=new b3,i=T3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new et);const l=new et,u=new We,h=new We;function d(m){let v=0,g=0,x=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let y=0,b=0,C=0,M=0,_=0,T=0,O=0,A=0,L=0,P=0,E=0,R=0,G=0,F=0;m.sort(R3);for(let J=0,k=m.length;J<k;J++){const z=m[J],K=z.color,Y=z.intensity,X=z.distance;let ct=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===nr?ct=z.shadow.map.texture:ct=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=K.r*Y,g+=K.g*Y,x+=K.b*Y;else if(z.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(z.sh.coefficients[nt],Y);F++}else if(z.isSunLight){const nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ut=z.shadow,xt=i.get(z);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[b]=xt,s.sunShadowMap[b]=ct;const Tt=ut.getViewportCount();for(let Ct=0;Ct<Tt;Ct++)s.sunShadowMatrix[C+Ct]=ut.getMatrix(Ct),s.sunShadowCascade[C+Ct]=ut._cascadeData[Ct];C+=Tt,b++}s.sun[y]=nt,y++}else if(z.isDirectionalLight){const nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ut=z.shadow,xt=i.get(z);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[M]=xt,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=z.shadow.matrix,L++}s.directional[M]=nt,M++}else if(z.isSpotLight){const nt=t.get(z);nt.position.setFromMatrixPosition(z.matrixWorld),nt.color.copy(K).multiplyScalar(Y),nt.distance=X,nt.coneCos=Math.cos(z.angle),nt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),nt.decay=z.decay,s.spot[T]=nt;const ut=z.shadow;if(z.map&&(s.spotLightMap[R]=z.map,R++,ut.updateMatrices(z),z.castShadow&&G++),s.spotLightMatrix[T]=ut.matrix,z.castShadow){const xt=i.get(z);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[T]=xt,s.spotShadowMap[T]=ct,E++}T++}else if(z.isRectAreaLight){const nt=t.get(z);nt.color.copy(K).multiplyScalar(Y),nt.halfWidth.set(z.width*.5,0,0),nt.halfHeight.set(0,z.height*.5,0),s.rectArea[O]=nt,O++}else if(z.isPointLight){const nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),nt.distance=z.distance,nt.decay=z.decay,z.castShadow){const ut=z.shadow,xt=i.get(z);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[_]=xt,s.pointShadowMap[_]=ct,s.pointShadowMatrix[_]=z.shadow.matrix,P++}s.point[_]=nt,_++}else if(z.isHemisphereLight){const nt=t.get(z);nt.skyColor.copy(z.color).multiplyScalar(Y),nt.groundColor.copy(z.groundColor).multiplyScalar(Y),s.hemi[A]=nt,A++}}O>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const V=s.hash;(V.sunLength!==y||V.directionalLength!==M||V.pointLength!==_||V.spotLength!==T||V.rectAreaLength!==O||V.hemiLength!==A||V.numSunShadows!==b||V.numDirectionalShadows!==L||V.numPointShadows!==P||V.numSpotShadows!==E||V.numSpotMaps!==R||V.numLightProbes!==F)&&(s.sun.length=y,s.directional.length=M,s.spot.length=T,s.rectArea.length=O,s.point.length=_,s.hemi.length=A,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=P,s.pointShadowMap.length=P,s.pointShadowMatrix.length=P,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+R-G,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=F,V.sunLength=y,V.directionalLength=M,V.pointLength=_,V.spotLength=T,V.rectAreaLength=O,V.hemiLength=A,V.numSunShadows=b,V.numDirectionalShadows=L,V.numPointShadows=P,V.numSpotShadows=E,V.numSpotMaps=R,V.numLightProbes=F,s.version=A3++)}function p(m,v){let g=0,x=0,y=0,b=0,C=0,M=0;const _=v.matrixWorldInverse;for(let T=0,O=m.length;T<O;T++){const A=m[T];if(A.isSunLight){const L=s.sun[g];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),g++}else if(A.isDirectionalLight){const L=s.directional[x];L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(_),x++}else if(A.isSpotLight){const L=s.spot[b];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(_),b++}else if(A.isRectAreaLight){const L=s.rectArea[C];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),h.identity(),u.copy(A.matrixWorld),u.premultiply(_),h.extractRotation(u),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(h),L.halfHeight.applyMatrix4(h),C++}else if(A.isPointLight){const L=s.point[y];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),y++}else if(A.isHemisphereLight){const L=s.hemi[M];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),M++}}}return{setup:d,setupView:p,state:s}}function Ox(o){const t=new C3(o),i=[],s=[],l=[];function u(g){v.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){t.setup(i),l.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function m(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function w3(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new Ox(o),t.set(l,[d])):u>=h.length?(d=new Ox(o),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const D3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N3=`uniform sampler2D shadow_pass;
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
}`,U3=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],L3=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Px=new We,Al=new et,ap=new et;function O3(o,t,i){let s=new Hl;const l=new xe,u=new xe,h=new on,d=new qE,p=new YE,m={},v=i.maxTextureSize,g={[bs]:ti,[ti]:bs,[Wi]:Wi},x=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:D3,fragmentShader:N3}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const b=new Yn;b.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Be(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let _=this.type;this.render=function(P,E,R){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===N1&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dl);const G=o.getRenderTarget(),F=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),J=o.state;J.setBlending(ho),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const k=_!==this.type;k&&E.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(K=>K.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,K=P.length;z<K;z++){const Y=P[z],X=Y.shadow;if(X===void 0){ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const ct=X.getFrameExtents();l.multiply(ct),u.copy(X.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/ct.x),l.x=u.x*ct.x,X.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/ct.y),l.y=u.y*ct.y,X.mapSize.y=u.y));const nt=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=nt,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Cl){if(Y.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ca(l.x,l.y,{format:nr,type:fa,minFilter:oi,magFilter:oi,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new vo(l.x,l.y,qi),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Ts,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn}else Y.isPointLight?(X.map=new gm(l.x),X.map.depthTexture=new vS(l.x,ua)):(X.map=new ca(l.x,l.y),X.map.depthTexture=new vo(l.x,l.y,ua)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Ts,this.type===Dl?(X.map.depthTexture.compareFunction=nt?oS:rS,X.map.depthTexture.minFilter=oi,X.map.depthTexture.magFilter=oi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const ut=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,R);const xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:R.layers;for(let Tt=0;Tt<ut;Tt++){const Ct=X.getCamera(Tt);if(Y.isPointLight){const U=X.camera,Z=X.matrix,pt=Y.distance||U.far;pt!==U.far&&(U.far=pt,U.updateProjectionMatrix()),Al.setFromMatrixPosition(Y.matrixWorld),U.position.copy(Al),ap.copy(U.position),ap.add(U3[Tt]),U.up.copy(L3[Tt]),U.lookAt(ap),U.updateMatrixWorld(),Z.makeTranslation(-Al.x,-Al.y,-Al.z),Px.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Px,U.coordinateSystem,U.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,Tt),o.clear();else{Tt===0&&(o.setRenderTarget(X.map),o.clear());const U=X.getViewport(Tt);h.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),J.viewport(h)}s=X.getFrustum(Tt),A(E,R,Ct,Y,xt,this.type)}X.isPointLightShadow!==!0&&this.type===Cl&&T(X,R),X.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(G,F,V)};function T(P,E){const R=t.update(C);x.defines.VSM_SAMPLES!==P.blurSamples&&(x.defines.VSM_SAMPLES=P.blurSamples,y.defines.VSM_SAMPLES=P.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),P.mapPass===null?P.mapPass=new ca(l.x,l.y,{format:nr,type:fa}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),x.uniforms.shadow_pass.value=P.map.depthTexture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(E,null,R,x,C,null),y.uniforms.shadow_pass.value=P.mapPass.texture,y.uniforms.resolution.value.set(P.map.width,P.map.height),y.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(E,null,R,y,C,null)}function O(P,E,R,G){let F=null;const V=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)F=V;else if(F=R.isPointLight===!0?p:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const J=F.uuid,k=E.uuid;let z=m[J];z===void 0&&(z={},m[J]=z);let K=z[k];K===void 0&&(K=F.clone(),z[k]=K,E.addEventListener("dispose",L)),F=K}if(F.visible=E.visible,F.wireframe=E.wireframe,G===Cl?F.side=E.shadowSide!==null?E.shadowSide:E.side:F.side=E.shadowSide!==null?E.shadowSide:g[E.side],F.alphaMap=E.alphaMap,F.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,F.map=E.map,F.clipShadows=E.clipShadows,F.clippingPlanes=E.clippingPlanes,F.clipIntersection=E.clipIntersection,F.displacementMap=E.displacementMap,F.displacementScale=E.displacementScale,F.displacementBias=E.displacementBias,F.wireframeLinewidth=E.wireframeLinewidth,F.linewidth=E.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const J=o.properties.get(F);J.light=R}return F}function A(P,E,R,G,F,V){if(P.visible===!1)return;if(P.layers.test(F)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&V===Cl)&&(!P.frustumCulled||P.intersectsFrustum(s))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);const z=t.update(P),K=P.material;if(Array.isArray(K)){const Y=z.groups;for(let X=0,ct=Y.length;X<ct;X++){const nt=Y[X],ut=K[nt.materialIndex];if(ut&&ut.visible){const xt=O(P,ut,G,V);P.onBeforeShadow(o,P,E,R,z,xt,nt),o.renderBufferDirect(R,null,z,xt,P,nt),P.onAfterShadow(o,P,E,R,z,xt,nt)}}}else if(K.visible){const Y=O(P,K,G,V);P.onBeforeShadow(o,P,E,R,z,Y,null),o.renderBufferDirect(R,null,z,Y,P,null),P.onAfterShadow(o,P,E,R,z,Y,null)}}const k=P.children;for(let z=0,K=k.length;z<K;z++)A(k[z],E,R,G,F,V)}function L(P){P.target.removeEventListener("dispose",L);for(const R in m){const G=m[R],F=P.target.uuid;F in G&&(G[F].dispose(),delete G[F])}}}function P3(o,t){function i(){let H=!1;const mt=new on;let dt=null;const Ot=new on(0,0,0,0);return{setMask:function(wt){dt!==wt&&!H&&(o.colorMask(wt,wt,wt,wt),dt=wt)},setLocked:function(wt){H=wt},setClear:function(wt,Pt,Jt,ee,At){At===!0&&(wt*=ee,Pt*=ee,Jt*=ee),mt.set(wt,Pt,Jt,ee),Ot.equals(mt)===!1&&(o.clearColor(wt,Pt,Jt,ee),Ot.copy(mt))},reset:function(){H=!1,dt=null,Ot.set(-1,0,0,0)}}}function s(){let H=!1,mt=!1,dt=null,Ot=null,wt=null;return{setReversed:function(Pt){if(mt!==Pt){const Jt=t.get("EXT_clip_control");Pt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),mt=Pt;const ee=wt;wt=null,this.setClear(ee)}},getReversed:function(){return mt},setTest:function(Pt){Pt?Et(o.DEPTH_TEST):It(o.DEPTH_TEST)},setMask:function(Pt){dt!==Pt&&!H&&(o.depthMask(Pt),dt=Pt)},setFunc:function(Pt){if(mt&&(Pt=fE[Pt]),Ot!==Pt){switch(Pt){case sp:o.depthFunc(o.NEVER);break;case rp:o.depthFunc(o.ALWAYS);break;case op:o.depthFunc(o.LESS);break;case Ol:o.depthFunc(o.LEQUAL);break;case lp:o.depthFunc(o.EQUAL);break;case cp:o.depthFunc(o.GEQUAL);break;case up:o.depthFunc(o.GREATER);break;case fp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ot=Pt}},setLocked:function(Pt){H=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,mt&&(Pt=1-Pt),o.clearDepth(Pt))},reset:function(){H=!1,dt=null,Ot=null,wt=null,mt=!1}}}function l(){let H=!1,mt=null,dt=null,Ot=null,wt=null,Pt=null,Jt=null,ee=null,At=null;return{setTest:function(qt){H||(qt?Et(o.STENCIL_TEST):It(o.STENCIL_TEST))},setMask:function(qt){mt!==qt&&!H&&(o.stencilMask(qt),mt=qt)},setFunc:function(qt,de,kt){(dt!==qt||Ot!==de||wt!==kt)&&(o.stencilFunc(qt,de,kt),dt=qt,Ot=de,wt=kt)},setOp:function(qt,de,kt){(Pt!==qt||Jt!==de||ee!==kt)&&(o.stencilOp(qt,de,kt),Pt=qt,Jt=de,ee=kt)},setLocked:function(qt){H=qt},setClear:function(qt){At!==qt&&(o.clearStencil(qt),At=qt)},reset:function(){H=!1,mt=null,dt=null,Ot=null,wt=null,Pt=null,Jt=null,ee=null,At=null}}}const u=new i,h=new s,d=new l;let p={};const m=new WeakMap;let v={},g={},x={},y=new WeakMap,b=[],C=null,M=!1,_=null,T=null,O=null,A=null,L=null,P=null,E=null,R=new oe(0,0,0),G=0,F=!1,V=null,J=null,k=null,z=null,K=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ct=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(nt)[1]),X=ct>=1):nt.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),X=ct>=2);let ut=null,xt={};const Tt=o.getParameter(o.SCISSOR_BOX),Ct=o.getParameter(o.VIEWPORT),U=new on().fromArray(Tt),Z=new on().fromArray(Ct);function pt(H,mt,dt,Ot){const wt=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(H,Pt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Jt=0;Jt<dt;Jt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,Ot,0,o.RGBA,o.UNSIGNED_BYTE,wt):o.texImage2D(mt+Jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,wt);return Pt}const yt={};yt[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(o.DEPTH_TEST),h.setFunc(Ol),Ue(!1),ne(Ov),Et(o.CULL_FACE),qe(ho);function Et(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function It(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function jt(H,mt){return x[H]!==mt?(o.bindFramebuffer(H,mt),x[H]=mt,H===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=mt),H===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function bt(H,mt){let dt=b,Ot=!1;if(H){dt=y.get(mt),dt===void 0&&(dt=[],y.set(mt,dt));const wt=H.textures;if(dt.length!==wt.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,Jt=wt.length;Pt<Jt;Pt++)dt[Pt]=o.COLOR_ATTACHMENT0+Pt;dt.length=wt.length,Ot=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Ot=!0);Ot&&o.drawBuffers(dt)}function zt(H){return C!==H?(o.useProgram(H),C=H,!0):!1}const le={[fo]:o.FUNC_ADD,[L1]:o.FUNC_SUBTRACT,[O1]:o.FUNC_REVERSE_SUBTRACT};le[P1]=o.MIN,le[I1]=o.MAX;const he={[F1]:o.ZERO,[B1]:o.ONE,[z1]:o.SRC_COLOR,[Wx]:o.SRC_ALPHA,[W1]:o.SRC_ALPHA_SATURATE,[k1]:o.DST_COLOR,[G1]:o.DST_ALPHA,[H1]:o.ONE_MINUS_SRC_COLOR,[qx]:o.ONE_MINUS_SRC_ALPHA,[X1]:o.ONE_MINUS_DST_COLOR,[V1]:o.ONE_MINUS_DST_ALPHA,[q1]:o.CONSTANT_COLOR,[Y1]:o.ONE_MINUS_CONSTANT_COLOR,[Z1]:o.CONSTANT_ALPHA,[K1]:o.ONE_MINUS_CONSTANT_ALPHA};function qe(H,mt,dt,Ot,wt,Pt,Jt,ee,At,qt){if(H===ho){M===!0&&(It(o.BLEND),M=!1);return}if(M===!1&&(Et(o.BLEND),M=!0),H!==U1){if(H!==_||qt!==F){if((T!==fo||L!==fo)&&(o.blendEquation(o.FUNC_ADD),T=fo,L=fo),qt)switch(H){case Nl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pv:o.blendFunc(o.ONE,o.ONE);break;case Iv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Fv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",H);break}else switch(H){case Nl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Iv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",H);break}O=null,A=null,P=null,E=null,R.set(0,0,0),G=0,_=H,F=qt}return}wt=wt||mt,Pt=Pt||dt,Jt=Jt||Ot,(mt!==T||wt!==L)&&(o.blendEquationSeparate(le[mt],le[wt]),T=mt,L=wt),(dt!==O||Ot!==A||Pt!==P||Jt!==E)&&(o.blendFuncSeparate(he[dt],he[Ot],he[Pt],he[Jt]),O=dt,A=Ot,P=Pt,E=Jt),(ee.equals(R)===!1||At!==G)&&(o.blendColor(ee.r,ee.g,ee.b,At),R.copy(ee),G=At),_=H,F=!1}function we(H,mt){H.side===Wi?It(o.CULL_FACE):Et(o.CULL_FACE);let dt=H.side===ti;mt&&(dt=!dt),Ue(dt),H.blending===Nl&&H.transparent===!1?qe(ho):qe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),u.setMask(H.colorWrite);const Ot=H.stencilWrite;d.setTest(Ot),Ot&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),tn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):It(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(H){V!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),V=H)}function ne(H){H!==w1?(Et(o.CULL_FACE),H!==J&&(H===Ov?o.cullFace(o.BACK):H===D1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):It(o.CULL_FACE),J=H}function hn(H){H!==k&&(X&&o.lineWidth(H),k=H)}function tn(H,mt,dt){H?(Et(o.POLYGON_OFFSET_FILL),(z!==mt||K!==dt)&&(z=mt,K=dt,h.getReversed()&&(mt=-mt,dt=-dt),o.polygonOffset(mt,dt))):It(o.POLYGON_OFFSET_FILL)}function dn(H){H?Et(o.SCISSOR_TEST):It(o.SCISSOR_TEST)}function Un(H){H===void 0&&(H=o.TEXTURE0+Y-1),ut!==H&&(o.activeTexture(H),ut=H)}function Ln(H,mt,dt){dt===void 0&&(ut===null?dt=o.TEXTURE0+Y-1:dt=ut);let Ot=xt[dt];Ot===void 0&&(Ot={type:void 0,texture:void 0},xt[dt]=Ot),(Ot.type!==H||Ot.texture!==mt)&&(ut!==dt&&(o.activeTexture(dt),ut=dt),o.bindTexture(H,mt||yt[H]),Ot.type=H,Ot.texture=mt)}function Q(){const H=xt[ut];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Vn(){try{o.compressedTexImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function ze(){try{o.compressedTexImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function Ye(){try{o.texSubImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function Ht(){try{o.texSubImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function Ze(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function te(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function se(){try{o.texStorage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function I(){try{o.texStorage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function w(){try{o.texImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function at(){try{o.texImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function Rt(H){return g[H]!==void 0?g[H]:o.getParameter(H)}function St(H,mt){g[H]!==mt&&(o.pixelStorei(H,mt),g[H]=mt)}function Ut(H){U.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),U.copy(H))}function Ft(H){Z.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),Z.copy(H))}function ht(H,mt){let dt=m.get(mt);dt===void 0&&(dt=new WeakMap,m.set(mt,dt));let Ot=dt.get(H);Ot===void 0&&(Ot=o.getUniformBlockIndex(mt,H.name),o.uniformBlockBinding(mt,Ot,Ot),dt.set(H,Ot))}function gt(H,mt,dt){const wt=m.get(mt).get(H);p[wt]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,wt,dt),p[wt]=dt)}function Lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},g={},ut=null,xt={},x={},p={},y=new WeakMap,b=[],C=null,M=!1,_=null,T=null,O=null,A=null,L=null,P=null,E=null,R=new oe(0,0,0),G=0,F=!1,V=null,J=null,k=null,z=null,K=null,U.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:Et,disable:It,bindFramebuffer:jt,drawBuffers:bt,useProgram:zt,setBlending:qe,setMaterial:we,setFlipSided:Ue,setCullFace:ne,setLineWidth:hn,setPolygonOffset:tn,setScissorTest:dn,activeTexture:Un,bindTexture:Ln,unbindTexture:Q,compressedTexImage2D:Vn,compressedTexImage3D:ze,texImage2D:w,texImage3D:at,pixelStorei:St,getParameter:Rt,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:se,texStorage3D:I,texSubImage2D:Ye,texSubImage3D:Ht,compressedTexSubImage2D:Ze,compressedTexSubImage3D:te,scissor:Ut,viewport:Ft,reset:Lt}}function I3(o,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new xe,v=new WeakMap,g=new Set;let x;const y=new WeakMap,b=new Set,C=new FinalizationRegistry(I=>b.delete(I));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return M?new OffscreenCanvas(I,w):Yu("canvas")}function T(I,w,at){let Rt=1;const St=se(I);if((St.width>at||St.height>at)&&(Rt=at/Math.max(St.width,St.height)),Rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ut=Math.floor(Rt*St.width),Ft=Math.floor(Rt*St.height);x===void 0&&(x=_(Ut,Ft));const ht=w?_(Ut,Ft):x;return ht.width=Ut,ht.height=Ft,ht.getContext("2d").drawImage(I,0,0,Ut,Ft),ue("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Ut+"x"+Ft+")."),ht}else return"data"in I&&ue("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),I;return I}function O(I){return I.generateMipmaps}function A(I){o.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(I,w,at,Rt,St,Ut=!1){if(I!==null){if(o[I]!==void 0)return o[I];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ft;Rt&&(Ft=t.get("EXT_texture_norm16"),Ft||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=w;if(w===o.RED&&(at===o.FLOAT&&(ht=o.R32F),at===o.HALF_FLOAT&&(ht=o.R16F),at===o.UNSIGNED_BYTE&&(ht=o.R8),at===o.UNSIGNED_SHORT&&Ft&&(ht=Ft.R16_EXT),at===o.SHORT&&Ft&&(ht=Ft.R16_SNORM_EXT)),w===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.R8UI),at===o.UNSIGNED_SHORT&&(ht=o.R16UI),at===o.UNSIGNED_INT&&(ht=o.R32UI),at===o.BYTE&&(ht=o.R8I),at===o.SHORT&&(ht=o.R16I),at===o.INT&&(ht=o.R32I)),w===o.RG&&(at===o.FLOAT&&(ht=o.RG32F),at===o.HALF_FLOAT&&(ht=o.RG16F),at===o.UNSIGNED_BYTE&&(ht=o.RG8),at===o.UNSIGNED_SHORT&&Ft&&(ht=Ft.RG16_EXT),at===o.SHORT&&Ft&&(ht=Ft.RG16_SNORM_EXT)),w===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RG8UI),at===o.UNSIGNED_SHORT&&(ht=o.RG16UI),at===o.UNSIGNED_INT&&(ht=o.RG32UI),at===o.BYTE&&(ht=o.RG8I),at===o.SHORT&&(ht=o.RG16I),at===o.INT&&(ht=o.RG32I)),w===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),at===o.UNSIGNED_INT&&(ht=o.RGB32UI),at===o.BYTE&&(ht=o.RGB8I),at===o.SHORT&&(ht=o.RGB16I),at===o.INT&&(ht=o.RGB32I)),w===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),at===o.UNSIGNED_INT&&(ht=o.RGBA32UI),at===o.BYTE&&(ht=o.RGBA8I),at===o.SHORT&&(ht=o.RGBA16I),at===o.INT&&(ht=o.RGBA32I)),w===o.RGB&&(at===o.UNSIGNED_SHORT&&Ft&&(ht=Ft.RGB16_EXT),at===o.SHORT&&Ft&&(ht=Ft.RGB16_SNORM_EXT),at===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),at===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),w===o.RGBA){const gt=Ut?qu:Ce.getTransfer(St);at===o.FLOAT&&(ht=o.RGBA32F),at===o.HALF_FLOAT&&(ht=o.RGBA16F),at===o.UNSIGNED_BYTE&&(ht=gt===Xe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT&&Ft&&(ht=Ft.RGBA16_EXT),at===o.SHORT&&Ft&&(ht=Ft.RGBA16_SNORM_EXT),at===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function E(I,w){let at;return I?w===null||w===ua||w===_o?at=o.DEPTH24_STENCIL8:w===qi?at=o.DEPTH32F_STENCIL8:w===Fl&&(at=o.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ua||w===_o?at=o.DEPTH_COMPONENT24:w===qi?at=o.DEPTH_COMPONENT32F:w===Fl&&(at=o.DEPTH_COMPONENT16),at}function R(I,w){return O(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function G(I){const w=new WeakRef(I);s.get(I).__ref=w,b.add(w),C.register(I,w,w)}function F(I){const w=s.get(I).__ref;w!==void 0&&(b.delete(w),C.unregister(w))}function V(I){k(I.target)}function J(I){z(I.target)}function k(I){I.removeEventListener("dispose",V),F(I),Y(I),I.isVideoTexture&&v.delete(I),I.isHTMLTexture&&g.delete(I)}function z(I){I.removeEventListener("dispose",J),F(I),ct(I)}function K(){for(const I of b){const w=I.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):k(w))}b.clear(),g.clear()}function Y(I){const w=s.get(I);if(w.__webglInit===void 0)return;const at=I.source,Rt=y.get(at);if(Rt){const St=Rt[w.__cacheKey];St.usedTimes--,St.usedTimes===0&&X(I),Object.keys(Rt).length===0&&y.delete(at)}s.remove(I)}function X(I){const w=s.get(I);o.deleteTexture(w.__webglTexture);const at=I.source,Rt=y.get(at);delete Rt[w.__cacheKey],h.memory.textures--}function ct(I){const w=s.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();const at=I.depthTexture;if(at&&at.renderTarget===I&&k(at),I.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(w.__webglFramebuffer[St]))for(let Ut=0;Ut<w.__webglFramebuffer[St].length;Ut++)o.deleteFramebuffer(w.__webglFramebuffer[St][Ut]);else o.deleteFramebuffer(w.__webglFramebuffer[St]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[St])}else{if(Array.isArray(w.__webglFramebuffer))for(let St=0;St<w.__webglFramebuffer.length;St++)o.deleteFramebuffer(w.__webglFramebuffer[St]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let St=0;St<w.__webglColorRenderbuffer.length;St++)w.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[St]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Rt=I.textures;for(let St=0,Ut=Rt.length;St<Ut;St++){const Ft=s.get(Rt[St]);Ft.__webglTexture&&(o.deleteTexture(Ft.__webglTexture),h.memory.textures--),s.remove(Rt[St])}s.remove(I)}let nt=0;function ut(){nt=0}function xt(){return nt}function Tt(I){nt=I}function Ct(){const I=nt;return I>=l.maxTextures&&ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),nt+=1,I}function U(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Z(I,w){const at=s.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&at.__version!==I.version){const Rt=I.image;if(Rt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{we(at,I,w);return}}else I.isExternalTexture&&(at.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+w)}function pt(I,w){const at=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&at.__version!==I.version){we(at,I,w);return}else I.isExternalTexture&&(at.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+w)}function yt(I,w){const at=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&at.__version!==I.version){we(at,I,w);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+w)}function Et(I,w){const at=s.get(I);if(I.version>0&&at.__version!==I.version){Ue(at,I,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+w)}const It={[Il]:o.REPEAT,[Oa]:o.CLAMP_TO_EDGE,[hp]:o.MIRRORED_REPEAT},jt={[Gn]:o.NEAREST,[j1]:o.NEAREST_MIPMAP_NEAREST,[hu]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Nd]:o.LINEAR_MIPMAP_NEAREST,[Ms]:o.LINEAR_MIPMAP_LINEAR},bt={[nE]:o.NEVER,[lS]:o.ALWAYS,[iE]:o.LESS,[rS]:o.LEQUAL,[aE]:o.EQUAL,[oS]:o.GEQUAL,[sE]:o.GREATER,[rE]:o.NOTEQUAL};function zt(I,w){if(w.type===qi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===Nd||w.magFilter===hu||w.magFilter===Ms||w.minFilter===oi||w.minFilter===Nd||w.minFilter===hu||w.minFilter===Ms)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,It[w.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,It[w.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,It[w.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,jt[w.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,jt[w.minFilter]),w.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gn||w.minFilter!==hu&&w.minFilter!==Ms||w.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function le(I,w){let at=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",V),G(w));const Rt=w.source;let St=y.get(Rt);St===void 0&&(St={},y.set(Rt,St));const Ut=U(w);if(Ut!==I.__cacheKey){St[Ut]===void 0&&(St[Ut]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),St[Ut].usedTimes++;const Ft=St[I.__cacheKey];Ft!==void 0&&(St[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&X(w)),I.__cacheKey=Ut,I.__webglTexture=St[Ut].texture}return at}function he(I,w,at){return Math.floor(Math.floor(I/at)/w)}function qe(I,w,at,Rt){const Ut=I.updateRanges;if(Ut.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,w.width,w.height,at,Rt,w.data);else{Ut.sort((H,mt)=>H.start-mt.start);let Ft=0;for(let H=1;H<Ut.length;H++){const mt=Ut[Ft],dt=Ut[H],Ot=mt.start+mt.count,wt=he(dt.start,w.width,4),Pt=he(mt.start,w.width,4);dt.start<=Ot+1&&wt===Pt&&he(dt.start+dt.count-1,w.width,4)===wt?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++Ft,Ut[Ft]=dt)}Ut.length=Ft+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),gt=i.getParameter(o.UNPACK_SKIP_PIXELS),Lt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,w.width);for(let H=0,mt=Ut.length;H<mt;H++){const dt=Ut[H],Ot=Math.floor(dt.start/4),wt=Math.ceil(dt.count/4),Pt=Ot%w.width,Jt=Math.floor(Ot/w.width),ee=wt,At=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Jt),i.texSubImage2D(o.TEXTURE_2D,0,Pt,Jt,ee,At,at,Rt,w.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Lt)}}function we(I,w,at){let Rt=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Rt=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Rt=o.TEXTURE_3D);const St=le(I,w),Ut=w.source;i.bindTexture(Rt,I.__webglTexture,o.TEXTURE0+at);const Ft=s.get(Ut);if(Ut.version!==Ft.__version||St===!0){if(i.activeTexture(o.TEXTURE0+at),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const At=Ce.getPrimaries(Ce.workingColorSpace),qt=w.colorSpace===Ss?null:Ce.getPrimaries(w.colorSpace),de=w.colorSpace===Ss||At===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment);let gt=T(w.image,!1,l.maxTextureSize);gt=te(w,gt);const Lt=u.convert(w.format,w.colorSpace),H=u.convert(w.type);let mt=P(w.internalFormat,Lt,H,w.normalized,w.colorSpace,w.isVideoTexture);zt(Rt,w);let dt;const Ot=w.mipmaps,wt=w.isVideoTexture!==!0,Pt=Ft.__version===void 0||St===!0,Jt=Ut.dataReady,ee=R(w,gt);if(w.isDepthTexture)mt=E(w.format===ys,w.type),Pt&&(wt?i.texStorage2D(o.TEXTURE_2D,1,mt,gt.width,gt.height):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Lt,H,null));else if(w.isDataTexture)if(Ot.length>0){wt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ee,mt,Ot[0].width,Ot[0].height);for(let At=0,qt=Ot.length;At<qt;At++)dt=Ot[At],wt?Jt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,dt.width,dt.height,Lt,H,dt.data):i.texImage2D(o.TEXTURE_2D,At,mt,dt.width,dt.height,0,Lt,H,dt.data);w.generateMipmaps=!1}else wt?(Pt&&i.texStorage2D(o.TEXTURE_2D,ee,mt,gt.width,gt.height),Jt&&qe(w,gt,Lt,H)):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Lt,H,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){wt&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ee,mt,Ot[0].width,Ot[0].height,gt.depth);for(let At=0,qt=Ot.length;At<qt;At++)if(dt=Ot[At],w.format!==la)if(Lt!==null)if(wt){if(Jt)if(w.layerUpdates.size>0){const de=px(dt.width,dt.height,w.format,w.type);for(const kt of w.layerUpdates){const Oe=dt.data.subarray(kt*de/dt.data.BYTES_PER_ELEMENT,(kt+1)*de/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,kt,dt.width,dt.height,1,Lt,Oe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,dt.width,dt.height,gt.depth,Lt,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,mt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Jt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,dt.width,dt.height,gt.depth,Lt,H,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,At,mt,dt.width,dt.height,gt.depth,0,Lt,H,dt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{wt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ee,mt,Ot[0].width,Ot[0].height);for(let At=0,qt=Ot.length;At<qt;At++)dt=Ot[At],w.format!==la?Lt!==null?wt?Jt&&i.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,dt.width,dt.height,Lt,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,At,mt,dt.width,dt.height,0,dt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Jt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,dt.width,dt.height,Lt,H,dt.data):i.texImage2D(o.TEXTURE_2D,At,mt,dt.width,dt.height,0,Lt,H,dt.data)}else if(w.isDataArrayTexture)if(wt){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ee,mt,gt.width,gt.height,gt.depth),Jt)if(w.layerUpdates.size>0){const At=px(gt.width,gt.height,w.format,w.type);for(const qt of w.layerUpdates){const de=gt.data.subarray(qt*At/gt.data.BYTES_PER_ELEMENT,(qt+1)*At/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,gt.width,gt.height,1,Lt,H,de)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Lt,H,gt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,gt.width,gt.height,gt.depth,0,Lt,H,gt.data);else if(w.isData3DTexture)wt?(Pt&&i.texStorage3D(o.TEXTURE_3D,ee,mt,gt.width,gt.height,gt.depth),Jt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Lt,H,gt.data)):i.texImage3D(o.TEXTURE_3D,0,mt,gt.width,gt.height,gt.depth,0,Lt,H,gt.data);else if(w.isFramebufferTexture){if(Pt)if(wt)i.texStorage2D(o.TEXTURE_2D,ee,mt,gt.width,gt.height);else{let At=gt.width,qt=gt.height;for(let de=0;de<ee;de++)i.texImage2D(o.TEXTURE_2D,de,mt,At,qt,0,Lt,H,null),At>>=1,qt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in o){const At=o.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),gt.parentNode!==At){At.appendChild(gt),g.add(w),At.onpaint=qt=>{const de=qt.changedElements;for(const kt of g)de.includes(kt.image)&&(kt.needsUpdate=!0)},At.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,gt);else{const de=o.RGBA,kt=o.RGBA,Oe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,de,kt,Oe,gt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(wt&&Pt){const At=se(Ot[0]);i.texStorage2D(o.TEXTURE_2D,ee,mt,At.width,At.height)}for(let At=0,qt=Ot.length;At<qt;At++)dt=Ot[At],wt?Jt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Lt,H,dt):i.texImage2D(o.TEXTURE_2D,At,mt,Lt,H,dt);w.generateMipmaps=!1}else if(wt){if(Pt){const At=se(gt);i.texStorage2D(o.TEXTURE_2D,ee,mt,At.width,At.height)}Jt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,H,gt)}else i.texImage2D(o.TEXTURE_2D,0,mt,Lt,H,gt);O(w)&&w.mipmapsAutoUpdate===!0&&A(Rt),Ft.__version=Ut.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ue(I,w,at){if(w.image.length!==6)return;const Rt=le(I,w),St=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+at);const Ut=s.get(St);if(St.version!==Ut.__version||Rt===!0){i.activeTexture(o.TEXTURE0+at);const Ft=Ce.getPrimaries(Ce.workingColorSpace),ht=w.colorSpace===Ss?null:Ce.getPrimaries(w.colorSpace),gt=w.colorSpace===Ss||Ft===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let kt=0;kt<6;kt++)!Lt&&!H?mt[kt]=T(w.image[kt],!0,l.maxCubemapSize):mt[kt]=H?w.image[kt].image:w.image[kt],mt[kt]=te(w,mt[kt]);const dt=mt[0],Ot=u.convert(w.format,w.colorSpace),wt=u.convert(w.type);let Pt=P(w.internalFormat,Ot,wt,w.normalized,w.colorSpace);const Jt=w.isVideoTexture!==!0,ee=Ut.__version===void 0||Rt===!0,At=St.dataReady;let qt=R(w,dt);zt(o.TEXTURE_CUBE_MAP,w);let de;if(w.isDepthTexture){if(Pt=E(w.format===ys,w.type),ee)if(Jt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,dt.width,dt.height);else for(let kt=0;kt<6;kt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,dt.width,dt.height,0,Ot,wt,null)}else if(Lt){Jt&&ee&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,dt.width,dt.height);for(let kt=0;kt<6;kt++){de=mt[kt].mipmaps;for(let Oe=0;Oe<de.length;Oe++){const nn=de[Oe];w.format!==la?Ot!==null?Jt?At&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe,0,0,nn.width,nn.height,Ot,nn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe,Pt,nn.width,nn.height,0,nn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe,0,0,nn.width,nn.height,Ot,wt,nn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe,Pt,nn.width,nn.height,0,Ot,wt,nn.data)}}}else{if(de=w.mipmaps,Jt&&ee){de.length>0&&qt++;const kt=se(mt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(H){Jt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,mt[kt].width,mt[kt].height,Ot,wt,mt[kt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,mt[kt].width,mt[kt].height,0,Ot,wt,mt[kt].data);for(let Oe=0;Oe<de.length;Oe++){const li=de[Oe].image[kt].image;Jt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe+1,0,0,li.width,li.height,Ot,wt,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe+1,Pt,li.width,li.height,0,Ot,wt,li.data)}}else{Jt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ot,wt,mt[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,Ot,wt,mt[kt]);for(let Oe=0;Oe<de.length;Oe++){const nn=de[Oe];Jt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe+1,0,0,Ot,wt,nn.image[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Oe+1,Pt,Ot,wt,nn.image[kt])}}}O(w)&&w.mipmapsAutoUpdate===!0&&A(o.TEXTURE_CUBE_MAP),Ut.__version=St.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ne(I,w,at,Rt,St,Ut){const Ft=u.convert(at.format,at.colorSpace),ht=u.convert(at.type),gt=P(at.internalFormat,Ft,ht,at.normalized,at.colorSpace),Lt=s.get(w),H=s.get(at);if(H.__renderTarget=w,!Lt.__hasExternalTextures){const mt=Math.max(1,w.width>>Ut),dt=Math.max(1,w.height>>Ut);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,Ut,gt,mt,dt,w.depth,0,Ft,ht,null):i.texImage2D(St,Ut,gt,mt,dt,0,Ft,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Ht(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Rt,St,H.__webglTexture,0,Ye(w)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Rt,St,H.__webglTexture,Ut),i.bindFramebuffer(o.FRAMEBUFFER,null)}function hn(I,w,at){if(o.bindRenderbuffer(o.RENDERBUFFER,I),w.depthBuffer){const Rt=w.depthTexture,St=Rt&&Rt.isDepthTexture?Rt.type:null,Ut=E(w.stencilBuffer,St),Ft=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ht(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(w),Ut,w.width,w.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(w),Ut,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ut,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ft,o.RENDERBUFFER,I)}else{const Rt=w.textures;for(let St=0;St<Rt.length;St++){const Ut=Rt[St],Ft=u.convert(Ut.format,Ut.colorSpace),ht=u.convert(Ut.type),gt=P(Ut.internalFormat,Ft,ht,Ut.normalized,Ut.colorSpace);Ht(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(w),gt,w.width,w.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(w),gt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,gt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function tn(I,w,at){const Rt=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=s.get(w.depthTexture);St.__renderTarget=w;const Ut=Rt?w.depthTexture.image[0]:w.depthTexture.image;(!St.__webglTexture||Ut.width!==w.width||Ut.height!==w.height)&&(Ut.width=w.width,Ut.height=w.height,w.depthTexture.needsUpdate=!0),Rt?Et(w.depthTexture,0):Z(w.depthTexture,0);const Ft=St.__webglTexture,ht=Ye(w),gt=Rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+at:o.TEXTURE_2D,Lt=w.depthTexture.format===ys?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ts)Ht(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Lt,gt,Ft,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Lt,gt,Ft,0);else if(w.depthTexture.format===ys)Ht(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Lt,gt,Ft,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Lt,gt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(I){const w=s.get(I),at=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Rt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Rt){const St=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Rt.removeEventListener("dispose",St)};Rt.addEventListener("dispose",St),w.__depthDisposeCallback=St}w.__boundDepthTexture=Rt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(at)for(let Rt=0;Rt<6;Rt++)tn(w.__webglFramebuffer[Rt],I,Rt);else I.texture.mipmaps.length>0?tn(w.__webglFramebuffer[0],I,0):tn(w.__webglFramebuffer,I,0);else if(at){w.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[Rt]),w.__webglDepthbuffer[Rt]===void 0)w.__webglDepthbuffer[Rt]=o.createRenderbuffer(),hn(w.__webglDepthbuffer[Rt],I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer[Rt];o.bindRenderbuffer(o.RENDERBUFFER,Ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Ut)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),hn(w.__webglDepthbuffer,I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Ut)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Un(I,w,at){const Rt=s.get(I);w!==void 0&&ne(Rt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&dn(I)}function Ln(I){const w=I.texture,at=s.get(I),Rt=s.get(w);I.addEventListener("dispose",J),G(I);const St=I.textures,Ut=I.isWebGLCubeRenderTarget===!0,Ft=St.length>1;if(Ft||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=o.createTexture()),Rt.__version=w.version,h.memory.textures++),Ut){at.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps.length>0){at.__webglFramebuffer[ht]=[];for(let gt=0;gt<w.mipmaps.length;gt++)at.__webglFramebuffer[ht][gt]=o.createFramebuffer()}else at.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(w.mipmaps.length>0){at.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)at.__webglFramebuffer[ht]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Ft)for(let ht=0,gt=St.length;ht<gt;ht++){const Lt=s.get(St[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),h.memory.textures++)}if(I.samples>0&&Ht(I)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let ht=0;ht<St.length;ht++){const gt=St[ht];at.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);const Lt=u.convert(gt.format,gt.colorSpace),H=u.convert(gt.type),mt=P(gt.internalFormat,Lt,H,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),dt=Ye(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,mt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,at.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),hn(at.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ut){i.bindTexture(o.TEXTURE_CUBE_MAP,Rt.__webglTexture),zt(o.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)ne(at.__webglFramebuffer[ht][gt],I,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else ne(at.__webglFramebuffer[ht],I,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);O(w)?A(o.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(Ft){for(let ht=0,gt=St.length;ht<gt;ht++){const Lt=St[ht],H=s.get(Lt);let mt=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,H.__webglTexture),zt(mt,Lt),ne(at.__webglFramebuffer,I,Lt,o.COLOR_ATTACHMENT0+ht,mt,0),O(Lt)&&A(mt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,Rt.__webglTexture),zt(ht,w),w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)ne(at.__webglFramebuffer[gt],I,w,o.COLOR_ATTACHMENT0,ht,gt);else ne(at.__webglFramebuffer,I,w,o.COLOR_ATTACHMENT0,ht,0);O(w)?A(ht):w.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&dn(I)}function Q(I){const w=I.textures;for(let at=0,Rt=w.length;at<Rt;at++){const St=w[at];if(O(St)&&St.mipmapsAutoUpdate===!0){const Ut=L(I),Ft=s.get(St).__webglTexture;i.bindTexture(Ut,Ft),A(Ut),i.unbindTexture()}}}const Vn=[];function ze(I){if(I.samples>0){if(Ht(I)===!1){const w=I.textures,at=I.width,Rt=I.height;let St=o.COLOR_BUFFER_BIT;const Ut=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=s.get(I),ht=w.length>1;if(ht)for(let Lt=0;Lt<w.length;Lt++)i.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);const H=s.get(w[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,H,0)}o.blitFramebuffer(0,0,at,Rt,0,0,at,Rt,St,o.NEAREST),p===!0&&(Vn.length=0,Vn.push(o.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Vn.push(Ut),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Vn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<w.length;Lt++){i.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);const H=s.get(w[Lt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,H,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const w=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function Ye(I){return Math.min(l.maxSamples,I.samples)}function Ht(I){const w=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(I){const w=h.render.frame;v.get(I)!==w&&(v.set(I,w),I.update())}function te(I,w){const at=I.colorSpace,Rt=I.format,St=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||at!==Wu&&at!==Ss&&(Ce.getTransfer(at)===Xe?(Rt!==la||St!==xi)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",at)),w}function se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=Ct,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=Tt,this.setTexture2D=Z,this.setTexture2DArray=pt,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=Un,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ht,this.dispose=K}function F3(o,t){function i(s,l=Ss){let u;const h=Ce.getTransfer(l);if(s===xi)return o.UNSIGNED_BYTE;if(s===tm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===em)return o.UNSIGNED_SHORT_5_5_5_1;if(s===nS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===iS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===tS)return o.BYTE;if(s===eS)return o.SHORT;if(s===Fl)return o.UNSIGNED_SHORT;if(s===$p)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===qi)return o.FLOAT;if(s===fa)return o.HALF_FLOAT;if(s===aS)return o.ALPHA;if(s===sS)return o.RGB;if(s===la)return o.RGBA;if(s===Ts)return o.DEPTH_COMPONENT;if(s===ys)return o.DEPTH_STENCIL;if(s===nm)return o.RED;if(s===im)return o.RED_INTEGER;if(s===nr)return o.RG;if(s===am)return o.RG_INTEGER;if(s===sm)return o.RGBA_INTEGER;if(s===Fu||s===Bu||s===zu||s===Hu)if(h===Xe)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Fu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Bu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===zu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Fu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Bu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===zu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dp||s===pp||s===mp||s===gp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===dp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===pp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===mp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_p||s===vp||s===xp||s===Sp||s===Mp||s===Vu||s===yp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===_p||s===vp)return h===Xe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===xp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Sp)return u.COMPRESSED_R11_EAC;if(s===Mp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Vu)return u.COMPRESSED_RG11_EAC;if(s===yp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Ep||s===bp||s===Tp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===Ip)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Ep)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Tp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ap)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Rp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Cp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Up)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Lp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Op)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ip)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Fp||s===Bp||s===zp)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Fp)return h===Xe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===zp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Hp||s===Gp||s===ku||s===Vp)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Hp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Gp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===ku)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===_o?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const B3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z3=`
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

}`;class H3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new xS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ir({vertexShader:B3,fragmentShader:z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Be(new xo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G3 extends ar{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,x=null,y=null,b=null;const C=typeof XRWebGLBinding<"u",M=new H3,_={},T=i.getContextAttributes();let O=null,A=null;const L=[],P=[],E=new xe;let R=null,G=null;const F=new Ui;F.viewport=new on;const V=new Ui;V.viewport=new on;const J=[F,V],k=new jE;let z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=L[U];return Z===void 0&&(Z=new Hd,L[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=L[U];return Z===void 0&&(Z=new Hd,L[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=L[U];return Z===void 0&&(Z=new Hd,L[U]=Z),Z.getHandSpace()};function Y(U){const Z=P.indexOf(U.inputSource);if(Z===-1)return;const pt=L[Z];pt!==void 0&&(pt.update(U.inputSource,U.frame,m||h),pt.dispatchEvent({type:U.type,data:U.inputSource}))}function X(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",ct);for(let U=0;U<L.length;U++){const Z=P[U];Z!==null&&(P[U]=null,L[U].disconnect(Z))}z=null,K=null,M.reset();for(const U in _)delete _[U];if(t.setRenderTarget(O),y=null,x=null,g=null,l=null,A=null,Ct.stop(),s.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),G!==null){const U=G.camera;U.fov=G.fov,U.zoom=G.zoom,U.updateProjectionMatrix(),G=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,s.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(O=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",X),l.addEventListener("inputsourceschange",ct),T.xrCompatible!==!0&&await i.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,yt=null,Et=null;T.depth&&(Et=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=T.stencil?ys:Ts,yt=T.stencil?_o:ua);const It={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:u};g=this.getBinding(),x=g.createProjectionLayer(It),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),A=new ca(x.textureWidth,x.textureHeight,{format:la,type:xi,depthTexture:new vo(x.textureWidth,x.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new ca(y.framebufferWidth,y.framebufferHeight,{format:la,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Ct.setContext(l),Ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ct(U){for(let Z=0;Z<U.removed.length;Z++){const pt=U.removed[Z],yt=P.indexOf(pt);yt>=0&&(P[yt]=null,L[yt].disconnect(pt))}for(let Z=0;Z<U.added.length;Z++){const pt=U.added[Z];let yt=P.indexOf(pt);if(yt===-1){for(let It=0;It<L.length;It++)if(It>=P.length){P.push(pt),yt=It;break}else if(P[It]===null){P[It]=pt,yt=It;break}if(yt===-1)break}const Et=L[yt];Et&&Et.connect(pt)}}function nt(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let Z=U.near,pt=U.far;M.texture!==null&&(M.depthNear>0&&(Z=M.depthNear),M.depthFar>0&&(pt=M.depthFar)),k.near=V.near=F.near=Z,k.far=V.far=F.far=pt,(z!==k.near||K!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),z=k.near,K=k.far),k.layers.mask=U.layers.mask|6,F.layers.mask=k.layers.mask&-5,V.layers.mask=k.layers.mask&-3;const yt=U.parent,Et=k.cameras;nt(k,yt);for(let It=0;It<Et.length;It++)nt(Et[It],yt);k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse),G===null&&U.isPerspectiveCamera&&(G={camera:U,fov:U.fov,zoom:U.zoom}),ut(U,k,yt)};function ut(U,Z,pt){pt===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(pt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=kp*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(U){p=U,x!==null&&(x.fixedFoveation=U),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=U)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(k)},this.getCameraTexture=function(U){return _[U]};let xt=null;function Tt(U,Z){if(v=Z.getViewerPose(m||h),b=Z,v!==null){const pt=v.views;y!==null&&(t.setRenderTargetFramebuffer(A,y.framebuffer),t.setRenderTarget(A));let yt=!1;pt.length!==k.cameras.length&&(k.cameras.length=0,yt=!0);for(let bt=0;bt<pt.length;bt++){const zt=pt[bt];let le=null;if(y!==null)le=y.getViewport(zt);else{const qe=g.getViewSubImage(x,zt);le=qe.viewport,bt===0&&(t.setRenderTargetTextures(A,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(A))}let he=J[bt];he===void 0&&(he=new Ui,he.layers.enable(bt),he.viewport=new on,J[bt]=he),he.matrix.fromArray(zt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(zt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(le.x,le.y,le.width,le.height),bt===0&&(k.matrix.copy(he.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),yt===!0&&k.cameras.push(he)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const bt=g.getDepthInformation(pt[0]);bt&&bt.isValid&&bt.texture&&M.init(bt,l.renderState)}if(Et&&Et.includes("camera-access")&&C){t.state.unbindTexture(),g=s.getBinding();for(let bt=0;bt<pt.length;bt++){const zt=pt[bt].camera;if(zt){let le=_[zt];le||(le=new xS,_[zt]=le);const he=g.getCameraImage(zt);le.sourceTexture=he}}}}for(let pt=0;pt<L.length;pt++){const yt=P[pt],Et=L[pt];yt!==null&&Et!==void 0&&Et.update(yt,Z,m||h)}xt&&xt(U,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),b=null}const Ct=new bS;Ct.setAnimationLoop(Tt),this.setAnimationLoop=function(U){xt=U},this.dispose=function(){}}}const V3=new We,OS=new fe;OS.set(-1,0,0,0,1,0,0,0,1);function k3(o,t){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function s(M,_){_.color.getRGB(M.fogColor.value,SS(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,T,O,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?u(M,_):_.isMeshLambertMaterial?(u(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(u(M,_),g(M,_)):_.isMeshPhongMaterial?(u(M,_),v(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(u(M,_),x(M,_),_.isMeshPhysicalMaterial&&y(M,_,A)):_.isMeshMatcapMaterial?(u(M,_),b(M,_)):_.isMeshDepthMaterial?u(M,_):_.isMeshDistanceMaterial?(u(M,_),C(M,_)):_.isMeshNormalMaterial?u(M,_):_.isLineBasicMaterial?(h(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?p(M,_,T,O):_.isSpriteMaterial?m(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function u(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===ti&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===ti&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const T=t.get(_),O=T.envMap,A=T.envMapRotation;O&&(M.envMap.value=O,M.envMapRotation.value.setFromMatrix4(V3.makeRotationFromEuler(A)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(OS),M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function h(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function p(M,_,T,O){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*T,M.scale.value=O*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function m(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function v(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function g(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function x(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function y(M,_,T){M.ior.value=_.ior,_.diffuseRoughness>0&&(M.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=_.diffuseRoughnessMap,i(_.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ti&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.retroreflectivity>0&&(M.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=T.texture,M.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,_){_.matcap&&(M.matcap.value=_.matcap)}function C(M,_){const T=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(T.matrixWorld),M.nearDistance.value=T.shadow.camera.near,M.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function X3(o,t,i,s){let l={},u={};function h(T,O){const A=O.program;s.uniformBlockBinding(T,A,l[T.id])}function d(T,O){let A=l[T.id];A===void 0&&(b(T),A=p(T),l[T.id]=A,T.addEventListener("dispose",M));const L=O.program;s.updateUBOMapping(T,L);const P=t.render.frame;u[T.id]!==P&&(m(T),u[T.id]=P)}function p(T){const O=o.createBuffer(),A=T.__size,L=T.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,A,L),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function m(T){const O=l[T.id],A=T.uniforms,L=T.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,E=A.length;P<E;P++){const R=A[P];if(Array.isArray(R))for(let G=0,F=R.length;G<F;G++)v(R[G],P,G,L);else v(R,P,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(T,O,A,L){if(x(T,O,A,L)===!0){const P=T.__offset,E=T.value;if(Array.isArray(E)){let R=0;for(let G=0;G<E.length;G++){const F=E[G],V=C(F,!0);g(F,T.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,T.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,T.__data)}}function g(T,O,A){typeof T=="number"||typeof T=="boolean"?O[A]=T:T.isMatrix3?(O[A]=T.elements[0],O[A+1]=T.elements[1],O[A+2]=T.elements[2],O[A+3]=0,O[A+4]=T.elements[3],O[A+5]=T.elements[4],O[A+6]=T.elements[5],O[A+7]=0,O[A+8]=T.elements[6],O[A+9]=T.elements[7],O[A+10]=T.elements[8],O[A+11]=0):ArrayBuffer.isView(T)?O.set(T.subarray(0,O.length-A),A):T.toArray(O,A)}function x(T,O,A,L){const P=T.value,E=O+"_"+A;if(Array.isArray(P)){L[E]===void 0&&(L[E]=[]);const R=L[E];let G=!1;for(let F=0;F<P.length;F++)y(P[F],R,F)===!0&&(G=!0);return G}return y(P,L,E)}function y(T,O,A){if(O[A]===void 0)return typeof T=="number"||typeof T=="boolean"?O[A]=T:ArrayBuffer.isView(T)?O[A]=T.slice():O[A]=T.clone(),!0;{const L=O[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return O[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(L.equals(T)===!1)return L.copy(T),!0}}return!1}function b(T){const O=T.uniforms;let A=0;const L=16;for(let E=0,R=O.length;E<R;E++){const G=Array.isArray(O[E])?O[E]:[O[E]];for(let F=0,V=G.length;F<V;F++){const J=G[F],k=Array.isArray(J.value)?J.value:[J.value],z=Array.isArray(O[E])||Array.isArray(J.value);let K=A;for(let X=0,ct=k.length;X<ct;X++){const nt=k[X],ut=C(nt,z),xt=A%L,Tt=xt%ut.boundary,Ct=xt+Tt;A+=Tt,Ct!==0&&L-Ct<ut.storage&&(A+=L-Ct),X===0&&(K=A),A+=ut.storage}const Y=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Y((A-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}const P=A%L;return P>0&&(A+=L-P),T.__size=A,T.__cache={},this}function C(T,O){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",T),O===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function M(T){const O=T.target;O.removeEventListener("dispose",M),o.deleteBuffer(l[O.id]),delete l[O.id],delete u[O.id]}function _(){for(const T in l)o.deleteBuffer(l[T]);l={},u={}}return{bind:h,update:d,dispose:_}}const W3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function q3(){return ra===null&&(ra=new mS(W3,16,16,nr,fa),ra.name="DFG_LUT",ra.minFilter=oi,ra.magFilter=oi,ra.wrapS=Oa,ra.wrapT=Oa,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class Y3{constructor(t={}){const{canvas:i=cE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:y=xi}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const C=y,M=new Set([sm,am,im]),_=new Set([xi,ua,Fl,_o,tm,em]),T=new Uint32Array(4),O=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]};let L=null,P=null;const E=[],R=[];let G=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let V=!1,J=null,k=null,z=null,K=null;this._outputColorSpace=$n;let Y=0,X=0,ct=null,nt=-1,ut=null;const xt=new on,Tt=new on;let Ct=null;const U=new oe(0);let Z=0,pt=i.width,yt=i.height,Et=1,It=null,jt=null;const bt=new on(0,0,pt,yt),zt=new on(0,0,pt,yt);let le=!1;const he=new Hl,qe=new fm;let we=!1,Ue=!1;const ne=new We,hn=new et,tn=new on,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Ln(){return ct===null?Et:1}let Q=s;function Vn(N,W){return i.getContext(N,W)}let ze,Ye,Ht,Ze,te,se,I,w,at,Rt,St,Ut,Ft,ht,gt,Lt,H,mt,dt,Ot,wt,Pt,Jt;try{const N={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Qp}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",de,!1),i.addEventListener("webglcontextcreationerror",kt,!1),Q===null){const W="webgl2";if(Q=Vn(W,N),Q===null)throw Vn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(N){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),Le("WebGLRenderer: "+N.message),N}function ee(){ze=new QA(Q),ze.init(),wt=new F3(Q,ze),Ye=new zA(Q,ze,t,wt),Ht=new P3(Q,ze),Ye.reversedDepthBuffer&&x&&Ht.buffers.depth.setReversed(!0),k=Q.createFramebuffer(),z=Q.createFramebuffer(),K=Q.createFramebuffer(),Ze=new $A(Q),te=new M3,se=new I3(Q,ze,Ht,te,Ye,wt,Ze),I=new KA(F),w=new eb(Q),Pt=new FA(Q,w),at=new JA(Q,w,Ze,Pt),Rt=new e2(Q,at,w,Pt,Ze),mt=new t2(Q,Ye,se),gt=new HA(te),St=new S3(F,I,ze,Ye,Pt,gt),Ut=new k3(F,te),Ft=new E3,ht=new w3(ze),H=new IA(F,I,Ht,Rt,b,p),Lt=new O3(F,Rt,Ye),Jt=new X3(Q,Ze,Ye,Ht),dt=new BA(Q,ze,Ze),Ot=new jA(Q,ze,Ze),Ze.programs=St.programs,F.capabilities=Ye,F.extensions=ze,F.properties=te,F.renderLists=Ft,F.shadowMap=Lt,F.state=Ht,F.info=Ze}C!==xi&&(G=new i2(C,i.width,i.height,d,l,u));const At=new G3(F,Q);this.xr=At,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const N=ze.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ze.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(N){N!==void 0&&(Et=N,this.setSize(pt,yt,!1))},this.getSize=function(N){return N.set(pt,yt)},this.setSize=function(N,W,ft=!0){if(At.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=N,yt=W,i.width=Math.floor(N*Et),i.height=Math.floor(W*Et),ft===!0&&(i.style.width=N+"px",i.style.height=W+"px"),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,N,W)},this.getDrawingBufferSize=function(N){return N.set(pt*Et,yt*Et).floor()},this.setDrawingBufferSize=function(N,W,ft){pt=N,yt=W,Et=ft,i.width=Math.floor(N*ft),i.height=Math.floor(W*ft),this.setViewport(0,0,N,W)},this.setEffects=function(N){if(C===xi){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let W=0;W<N.length;W++)if(N[W].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(xt)},this.getViewport=function(N){return N.copy(bt)},this.setViewport=function(N,W,ft,st){N.isVector4?bt.set(N.x,N.y,N.z,N.w):bt.set(N,W,ft,st),Ht.viewport(xt.copy(bt).multiplyScalar(Ln()).round())},this.getScissor=function(N){return N.copy(zt)},this.setScissor=function(N,W,ft,st){N.isVector4?zt.set(N.x,N.y,N.z,N.w):zt.set(N,W,ft,st),Ht.scissor(Tt.copy(zt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(N){Ht.setScissorTest(le=N)},this.setOpaqueSort=function(N){It=N},this.setTransparentSort=function(N){jt=N},this.getClearColor=function(N){return N.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(N=!0,W=!0,ft=!0){let st=0;if(N){let rt=!1;if(ct!==null){const Dt=ct.texture.format;rt=M.has(Dt)}if(rt){const Dt=ct.texture.type,Wt=_.has(Dt),Nt=H.getClearColor(),Gt=H.getClearAlpha(),Zt=Nt.r,ie=Nt.g,pe=Nt.b;Wt?(T[0]=Zt,T[1]=ie,T[2]=pe,T[3]=Gt,Q.clearBufferuiv(Q.COLOR,0,T)):(O[0]=Zt,O[1]=ie,O[2]=pe,O[3]=Gt,Q.clearBufferiv(Q.COLOR,0,O))}else st|=Q.COLOR_BUFFER_BIT}W&&(st|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(st|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&Q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),J=N},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),H.dispose(),Ft.dispose(),ht.dispose(),se.dispose(),te.dispose(),I.dispose(),Rt.dispose(),at.dispose(),Pt.dispose(),Jt.dispose(),St.dispose(),At.dispose(),At.removeEventListener("sessionstart",Fa),At.removeEventListener("sessionend",To),da.stop()};function qt(N){N.preventDefault(),Hv("WebGLRenderer: Context Lost."),V=!0}function de(){Hv("WebGLRenderer: Context Restored."),V=!1;const N=Ze.autoReset,W=Lt.enabled,ft=Lt.autoUpdate,st=Lt.needsUpdate,rt=Lt.type;ee(),Ze.autoReset=N,Lt.enabled=W,Lt.autoUpdate=ft,Lt.needsUpdate=st,Lt.type=rt}function kt(N){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Oe(N){const W=N.target;W.removeEventListener("dispose",Oe),nn(W)}function nn(N){li(N),te.remove(N)}function li(N){const W=te.get(N).programs;W!==void 0&&(W.forEach(function(ft){St.releaseProgram(ft)}),N.isShaderMaterial&&St.releaseShaderCache(N))}this.renderBufferDirect=function(N,W,ft,st,rt,Dt){W===null&&(W=dn);const Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Nt=Wl(N,W,ft,st,rt);Ht.setMaterial(st,Wt);let Gt=ft.index,Zt=1;if(st.wireframe===!0){if(Gt=at.getWireframeAttribute(ft),Gt===void 0)return;Zt=2}const ie=ft.drawRange,pe=ft.attributes.position;let Bt=ie.start*Zt,Se=(ie.start+ie.count)*Zt;Dt!==null&&(Bt=Math.max(Bt,Dt.start*Zt),Se=Math.min(Se,(Dt.start+Dt.count)*Zt)),Gt!==null?(Bt=Math.max(Bt,0),Se=Math.min(Se,Gt.count)):pe!=null&&(Bt=Math.max(Bt,0),Se=Math.min(Se,pe.count));const an=Se-Bt;if(an<0||an===1/0)return;Pt.setup(rt,st,Nt,ft,Gt);let He,Re=dt;if(Gt!==null&&(He=w.get(Gt),Re=Ot,Re.setIndex(He)),rt.isMesh)st.wireframe===!0?(Ht.setLineWidth(st.wireframeLinewidth*Ln()),Re.setMode(Q.LINES)):Re.setMode(Q.TRIANGLES);else if(rt.isLine){let sn=st.linewidth;sn===void 0&&(sn=1),Ht.setLineWidth(sn*Ln()),rt.isLineSegments?Re.setMode(Q.LINES):rt.isLineLoop?Re.setMode(Q.LINE_LOOP):Re.setMode(Q.LINE_STRIP)}else rt.isPoints?Re.setMode(Q.POINTS):rt.isSprite&&Re.setMode(Q.TRIANGLES);if(rt.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Re.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const sn=rt._multiDrawStarts,Kt=rt._multiDrawCounts,An=rt._multiDrawCount,De=Gt?w.get(Gt).bytesPerElement:1,pa=te.get(st).currentProgram.getUniforms();for(let re=0;re<An;re++)pa.setValue(Q,"_gl_DrawID",re),Re.render(sn[re]/De,Kt[re])}else if(rt.isInstancedMesh)Re.renderInstances(Bt,an,rt.count);else if(ft.isInstancedBufferGeometry){const sn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Kt=Math.min(ft.instanceCount,sn);Re.renderInstances(Bt,an,Kt)}else Re.render(Bt,an)};function Cs(N,W,ft,st){J!==null&&N.isNodeMaterial&&J.setObject(st,N),we===!0&&gt.setState(N,ft,!1),N.transparent===!0&&N.side===Wi&&N.forceSinglePass===!1?(N.side=ti,N.needsUpdate=!0,za(N,W,st),N.side=bs,N.needsUpdate=!0,za(N,W,st),N.side=Wi):za(N,W,st)}this.compile=function(N,W,ft=null){ft===null&&(ft=N),J!==null&&J.renderStart(N,W,ft),P=ht.get(ft),P.init(W),R.push(P),ft.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),N!==ft&&N.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),J!==null&&J.updateLights(P.state.lightsArray),Ue=this.localClippingEnabled,we=gt.init(this.clippingPlanes,Ue),we===!0&&gt.setGlobalState(this.clippingPlanes,W),J!==null&&Lt.render(P.state.shadowsArray,ft,W);const st=new Set;return N.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){const Nt=Dt[Wt];Cs(Nt,ft,W,rt),st.add(Nt)}else Cs(Dt,ft,W,rt),st.add(Dt)}),P=R.pop(),J!==null&&J.renderEnd(),st},this.compileAsync=function(N,W,ft=null){const st=this.compile(N,W,ft);return new Promise(rt=>{function Dt(){if(st.forEach(function(Wt){const Gt=te.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&st.delete(Wt)}),st.size===0){rt(N);return}setTimeout(Dt,10)}ze.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Oi=null;function rr(N){Oi&&Oi(N)}function Fa(){da.stop()}function To(){da.start()}const da=new bS;da.setAnimationLoop(rr),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(N){Oi=N,At.setAnimationLoop(N),N===null?da.stop():da.start()},At.addEventListener("sessionstart",Fa),At.addEventListener("sessionend",To),this.render=function(N,W){if(W!==void 0&&W.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;J!==null&&J.renderStart(N,W);const ft=At.enabled===!0&&At.isPresenting===!0,st=G!==null&&(ct===null||ft)&&G.begin(F,ct);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(W),W=At.getCamera()),N.isScene===!0&&N.onBeforeRender(F,N,W,ct),P=ht.get(N,R.length),P.init(W),P.state.textureUnits=se.getTextureUnits(),R.push(P),ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?qe.setFromArrayCamera(W):he.setFromProjectionMatrix(ne,Yi,W.reversedDepth),Ue=this.localClippingEnabled,we=gt.init(this.clippingPlanes,Ue),L=Ft.get(N,E.length),L.init(),E.push(L),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){const Wt=F.xr.getDepthSensingMesh();Wt!==null&&or(Wt,W,-1/0,F.sortObjects)}or(N,W,0,F.sortObjects),L.finish(),J!==null&&J.updateLights(P.state.lightsArray),F.sortObjects===!0&&L.sort(It,jt),Un=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Un&&H.addToRenderList(L,N),this.info.autoReset===!0&&this.info.reset(),we===!0&&gt.beginShadows();const rt=P.state.shadowsArray;if(Lt.render(rt,N,W),we===!0&&gt.endShadows(),(st&&G.hasRenderPass())===!1){const Wt=L.opaque,Nt=L.transmissive;if(P.setupLights(),W.isArrayCamera){const Gt=W.cameras;if(Nt.length>0)for(let Zt=0,ie=Gt.length;Zt<ie;Zt++){const pe=Gt[Zt];Ba(Wt,Nt,N,pe)}Un&&H.render(N);for(let Zt=0,ie=Gt.length;Zt<ie;Zt++){const pe=Gt[Zt];lr(L,N,pe,pe.viewport)}}else Nt.length>0&&Ba(Wt,Nt,N,W),Un&&H.render(N),lr(L,N,W)}ct!==null&&X===0&&(se.updateMultisampleRenderTarget(ct),se.updateRenderTargetMipmap(ct)),st&&G.end(F),N.isScene===!0&&N.onAfterRender(F,N,W),Pt.resetDefaultState(),nt=-1,ut=null,R.pop(),R.length>0?(P=R[R.length-1],se.setTextureUnits(P.state.textureUnits),we===!0&&gt.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,J!==null&&J.renderEnd()};function or(N,W,ft,st){if(N.visible===!1)return;if(N.layers.test(W.layers)){if(N.isGroup)ft=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(W);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){const Wt=W.isArrayCamera?qe:he;if(!N.frustumCulled||N.intersectsFrustum(Wt)){st&&tn.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ne);const Nt=Rt.update(N),Gt=N.material;Gt.visible&&L.push(N,Nt,Gt,ft,tn.z,null,W)}}else if(N.isMesh||N.isLine||N.isPoints){const Wt=W.isArrayCamera?qe:he;if(!N.frustumCulled||N.intersectsFrustum(Wt)){const Nt=Rt.update(N),Gt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),tn.copy(N.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),tn.copy(Nt.boundingSphere.center)),tn.applyMatrix4(N.matrixWorld).applyMatrix4(ne)),Array.isArray(Gt)){const Zt=Nt.groups;for(let ie=0,pe=Zt.length;ie<pe;ie++){const Bt=Zt[ie],Se=Gt[Bt.materialIndex];Se&&Se.visible&&L.push(N,Nt,Se,ft,tn.z,Bt,W)}}else Gt.visible&&L.push(N,Nt,Gt,ft,tn.z,null,W)}}}const Dt=N.children;for(let Wt=0,Nt=Dt.length;Wt<Nt;Wt++)or(Dt[Wt],W,ft,st)}function lr(N,W,ft,st){const{opaque:rt,transmissive:Dt,transparent:Wt}=N;P.setupLightsView(ft),we===!0&&gt.setGlobalState(F.clippingPlanes,ft),st&&Ht.viewport(xt.copy(st)),rt.length>0&&cr(rt,W,ft),Dt.length>0&&cr(Dt,W,ft),Wt.length>0&&cr(Wt,W,ft),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ba(N,W,ft,st){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[st.id]===void 0){const Bt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[st.id]=new ca(1,1,{generateMipmaps:!0,type:Bt?fa:xi,minFilter:Ms,samples:Math.max(4,Ye.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Dt=P.state.transmissionRenderTarget[st.id],Wt=st.viewport||xt;Dt.setSize(Wt.z*F.transmissionResolutionScale,Wt.w*F.transmissionResolutionScale);const Nt=F.getRenderTarget(),Gt=F.getActiveCubeFace(),Zt=F.getActiveMipmapLevel();F.setRenderTarget(Dt),F.getClearColor(U),Z=F.getClearAlpha(),Z<1&&F.setClearColor(16777215,.5),F.clear(),Un&&H.render(ft);const ie=F.toneMapping;F.toneMapping=Pa;const pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),P.setupLightsView(st),we===!0&&gt.setGlobalState(F.clippingPlanes,st),cr(N,ft,st),se.updateMultisampleRenderTarget(Dt),se.updateRenderTargetMipmap(Dt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Se=0,an=W.length;Se<an;Se++){const He=W[Se],{object:Re,geometry:sn,material:Kt,group:An}=He;if(Kt.side===Wi&&Re.layers.test(st.layers)){const De=Kt.side;Kt.side=ti,Kt.needsUpdate=!0,Ao(Re,ft,st,sn,Kt,An),Kt.side=De,Kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(se.updateMultisampleRenderTarget(Dt),se.updateRenderTargetMipmap(Dt))}F.setRenderTarget(Nt,Gt,Zt),F.setClearColor(U,Z),pe!==void 0&&(st.viewport=pe),F.toneMapping=ie}function cr(N,W,ft){const st=W.isScene===!0?W.overrideMaterial:null;for(let rt=0,Dt=N.length;rt<Dt;rt++){const Wt=N[rt],{object:Nt,geometry:Gt,group:Zt}=Wt;let ie=Wt.material;ie.allowOverride===!0&&st!==null&&(ie=st),Nt.layers.test(ft.layers)&&Ao(Nt,W,ft,Gt,ie,Zt)}}function Ao(N,W,ft,st,rt,Dt){J!==null&&rt.isNodeMaterial&&J.setObject(N,rt),N.onBeforeRender(F,W,ft,st,rt,Dt),N.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),rt.onBeforeRender(F,W,ft,st,N,Dt),rt.transparent===!0&&rt.side===Wi&&rt.forceSinglePass===!1?(rt.side=ti,rt.needsUpdate=!0,F.renderBufferDirect(ft,W,st,rt,N,Dt),rt.side=bs,rt.needsUpdate=!0,F.renderBufferDirect(ft,W,st,rt,N,Dt),rt.side=Wi):F.renderBufferDirect(ft,W,st,rt,N,Dt),N.onAfterRender(F,W,ft,st,rt,Dt)}function Ro(N){let W=0;for(const ft of N)ft.texture!==null&&W++;return W}function za(N,W,ft){W.isScene!==!0&&(W=dn);const st=te.get(N),rt=P.state.lights,Dt=P.state.shadowsArray,Wt=rt.state.version,Nt=St.getParameters(N,rt.state,Dt,W,ft,P.state.lightProbeGridArray),Gt=St.getProgramCacheKey(Nt);let Zt=st.programs;st.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?W.environment:null,st.fog=W.fog;const ie=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;st.envMap=I.get(N.envMap||st.environment,ie),st.envMapRotation=st.environment!==null&&N.envMap===null?W.environmentRotation:N.envMapRotation,Zt===void 0&&(N.addEventListener("dispose",Oe),Zt=new Map,st.programs=Zt,st.programVariants=new Map);let pe=Zt.get(Gt);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===Wt)return wo(N,Nt),pe}else Nt.uniforms=St.getUniforms(N),J!==null&&N.isNodeMaterial&&J.build(N,ft,Nt),N.onBeforeCompile(Nt,F),pe=St.acquireProgram(Nt,Gt),Zt.set(Gt,pe),st.uniforms=Nt.uniforms;const Bt=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Bt.clippingPlanes=gt.uniform),wo(N,Nt),st.needsLights=yn(N),st.lightsStateVersion=Wt,st.needsLights&&(Bt.ambientLightColor.value=rt.state.ambient,Bt.lightProbe.value=rt.state.probe,Bt.sunLights.value=rt.state.sun,Bt.sunLightShadows.value=rt.state.sunShadow,Bt.directionalLights.value=rt.state.directional,Bt.directionalLightShadows.value=rt.state.directionalShadow,Bt.spotLights.value=rt.state.spot,Bt.spotLightShadows.value=rt.state.spotShadow,Bt.rectAreaLights.value=rt.state.rectArea,Bt.ltc_1.value=rt.state.rectAreaLTC1,Bt.ltc_2.value=rt.state.rectAreaLTC2,Bt.pointLights.value=rt.state.point,Bt.pointLightShadows.value=rt.state.pointShadow,Bt.hemisphereLights.value=rt.state.hemi,Bt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Bt.sunShadowCascade.value=rt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=rt.state.spotLightMatrix,Bt.spotLightMap.value=rt.state.spotLightMap,Bt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Ro(P.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function Co(N,W,ft,st,rt){const Dt=te.get(N),Wt=Dt.currentProgram.id+","+st+","+rt;let Nt=Dt.programVariants.get(Wt);return Nt===void 0?(Nt=za(N,W,ft),Dt.programVariants.set(Wt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=st,Dt.toneMapping=rt),Nt}function ur(N){if(N.uniformsList===null){const W=N.currentProgram.getUniforms();N.uniformsList=Gu.seqWithValue(W.seq,N.uniforms)}return N.uniformsList}function wo(N,W){const ft=te.get(N);ft.outputColorSpace=W.outputColorSpace,ft.batching=W.batching,ft.batchingColor=W.batchingColor,ft.instancing=W.instancing,ft.instancingColor=W.instancingColor,ft.instancingMorph=W.instancingMorph,ft.skinning=W.skinning,ft.morphTargets=W.morphTargets,ft.morphNormals=W.morphNormals,ft.morphColors=W.morphColors,ft.morphTargetsCount=W.morphTargetsCount,ft.numClippingPlanes=W.numClippingPlanes,ft.numIntersection=W.numClipIntersection,ft.vertexAlphas=W.vertexAlphas,ft.vertexTangents=W.vertexTangents,ft.toneMapping=W.toneMapping}function Wl(N,W,ft,st,rt){W.isScene!==!0&&(W=dn),se.resetTextureUnits();const Dt=W.fog,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?W.environment:null,Nt=ct===null?F.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ce.workingColorSpace,Gt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Zt=I.get(st.envMap||Wt,Gt),ie=st.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pe=!!ft.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!ft.morphAttributes.position,Se=!!ft.morphAttributes.normal,an=!!ft.morphAttributes.color;let He=Pa;st.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(He=F.toneMapping);const Re=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,sn=Re!==void 0?Re.length:0,Kt=te.get(st),An=P.state.lights;if(we===!0&&(Ue===!0||N!==ut)){const $e=N===ut&&st.id===nt;gt.setState(st,N,$e)}let De=!1,pa=!1;st.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&Kt.batching===!1||!rt.isBatchedMesh&&Kt.batching===!0||rt.isBatchedMesh&&Kt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Kt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Kt.instancing===!1||!rt.isInstancedMesh&&Kt.instancing===!0||rt.isSkinnedMesh&&Kt.skinning===!1||!rt.isSkinnedMesh&&Kt.skinning===!0||rt.isInstancedMesh&&Kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Kt.instancingMorph===!1&&rt.morphTexture!==null||Kt.envMap!==Zt||st.fog===!0&&Kt.fog!==Dt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==ie||Kt.vertexTangents!==pe||Kt.morphTargets!==Bt||Kt.morphNormals!==Se||Kt.morphColors!==an||Kt.morphTargetsCount!==sn||Kt.numLightProbeGrids!==Ro(P.state.lightProbeGridArray)?De=!0:(Kt.outputColorSpace!==Nt||Kt.toneMapping!==He)&&(pa=!0):(De=!0,Kt.__version=st.version);let re=Kt.currentProgram;(De===!0||pa===!0)&&(re=pa===!0?Co(st,W,rt,Nt,He):za(st,W,rt),J&&st.isNodeMaterial&&J.onUpdateProgram(st,re,Kt));let ws=!1,ci=!1,Si=!1;const me=re.getUniforms(),Pe=Kt.uniforms;if(Ht.useProgram(re.program)&&(ws=!0,ci=!0,Si=!0),st.id!==nt&&(nt=st.id,ci=!0),ws||ut!==N){Ht.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),me.setValue(Q,"projectionMatrix",N.projectionMatrix),me.setValue(Q,"viewMatrix",N.matrixWorldInverse);const ln=me.map.cameraPosition;ln!==void 0&&ln.setValue(Q,hn.setFromMatrixPosition(N.matrixWorld)),Ye.logarithmicDepthBuffer&&me.setValue(Q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&me.setValue(Q,"isOrthographic",N.isOrthographicCamera===!0),ut!==N&&(ut=N,ci=!0,Si=!0)}if(Kt.needsLights&&(An.state.sunShadowMap.length>0&&me.setValue(Q,"sunShadowMap",An.state.sunShadowMap,se),An.state.directionalShadowMap.length>0&&me.setValue(Q,"directionalShadowMap",An.state.directionalShadowMap,se),An.state.spotShadowMap.length>0&&me.setValue(Q,"spotShadowMap",An.state.spotShadowMap,se),An.state.pointShadowMap.length>0&&me.setValue(Q,"pointShadowMap",An.state.pointShadowMap,se)),rt.isSkinnedMesh){me.setOptional(Q,rt,"bindMatrix"),me.setOptional(Q,rt,"bindMatrixInverse");const $e=rt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),me.setValue(Q,"boneTexture",$e.boneTexture,se))}rt.isBatchedMesh&&(me.setOptional(Q,rt,"batchingTexture"),me.setValue(Q,"batchingTexture",rt._matricesTexture,se),me.setOptional(Q,rt,"batchingIdTexture"),me.setValue(Q,"batchingIdTexture",rt._indirectTexture,se),me.setOptional(Q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&me.setValue(Q,"batchingColorTexture",rt._colorsTexture,se));const ei=ft.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&mt.update(rt,ft,re),(ci||Kt.receiveShadow!==rt.receiveShadow)&&(Kt.receiveShadow=rt.receiveShadow,me.setValue(Q,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&W.environment!==null&&(Pe.envMapIntensity.value=W.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=q3()),ci){if(me.setValue(Q,"toneMappingExposure",F.toneMappingExposure),Kt.needsLights&&Pi(Pe,Si),Dt&&st.fog===!0&&Ut.refreshFogUniforms(Pe,Dt),Ut.refreshMaterialUniforms(Pe,st,Et,yt,P.state.transmissionRenderTarget[N.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const $e=A;let ln=0;for(const Mi of P.state.lightProbeGridArray)Mi.texture!==null&&($e.textures[ln]=Mi.texture,$e.min[ln]=Mi.boundingBox.min,$e.max[ln]=Mi.boundingBox.max,$e.resolution[ln]=Mi.resolution,ln++);for(const Mi in $e)$e[Mi].length=ln;Pe.probesSH.value=$e.textures,Pe.probesMin.value=$e.min,Pe.probesMax.value=$e.max,Pe.probesResolution.value=$e.resolution}Gu.upload(Q,ur(Kt),Pe,se)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Gu.upload(Q,ur(Kt),Pe,se),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&me.setValue(Q,"center",rt.center),me.setValue(Q,"modelViewMatrix",rt.modelViewMatrix),me.setValue(Q,"normalMatrix",rt.normalMatrix),me.setValue(Q,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){const $e=st.uniformsGroups;for(let ln=0,Mi=$e.length;ln<Mi;ln++){const ql=$e[ln];Jt.update(ql,re),Jt.bind(ql,re)}}return re}function Pi(N,W){N.ambientLightColor.needsUpdate=W,N.lightProbe.needsUpdate=W,N.sunLights.needsUpdate=W,N.sunLightShadows.needsUpdate=W,N.directionalLights.needsUpdate=W,N.directionalLightShadows.needsUpdate=W,N.pointLights.needsUpdate=W,N.pointLightShadows.needsUpdate=W,N.spotLights.needsUpdate=W,N.spotLightShadows.needsUpdate=W,N.rectAreaLights.needsUpdate=W,N.hemisphereLights.needsUpdate=W}function yn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(N,W,ft){const st=te.get(N);st.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),te.get(N.texture).__webglTexture=W,te.get(N.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ft,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,W){const ft=te.get(N);ft.__webglFramebuffer=W,ft.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(N,W=0,ft=0){ct=N,Y=W,X=ft;let st=null,rt=!1,Dt=!1;if(N){const Nt=te.get(N);if(Nt.__useDefaultFramebuffer!==void 0){Ht.bindFramebuffer(Q.FRAMEBUFFER,Nt.__webglFramebuffer),xt.copy(N.viewport),Tt.copy(N.scissor),Ct=N.scissorTest,Ht.viewport(xt),Ht.scissor(Tt),Ht.setScissorTest(Ct),nt=-1;return}else if(Nt.__webglFramebuffer===void 0)se.setupRenderTarget(N);else if(Nt.__hasExternalTextures)se.rebindTextures(N,te.get(N.texture).__webglTexture,te.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const ie=N.depthTexture;if(Nt.__boundDepthTexture!==ie){if(ie!==null&&te.has(ie)&&(N.width!==ie.image.width||N.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(N)}}const Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);const Zt=te.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?st=Zt[W][ft]:st=Zt[W],rt=!0):N.samples>0&&se.useMultisampledRTT(N)===!1?st=te.get(N).__webglMultisampledFramebuffer:Array.isArray(Zt)?st=Zt[ft]:st=Zt,xt.copy(N.viewport),Tt.copy(N.scissor),Ct=N.scissorTest}else xt.copy(bt).multiplyScalar(Et).floor(),Tt.copy(zt).multiplyScalar(Et).floor(),Ct=le;if(ft!==0&&(st=k),Ht.bindFramebuffer(Q.FRAMEBUFFER,st)&&Ht.drawBuffers(N,st),Ht.viewport(xt),Ht.scissor(Tt),Ht.setScissorTest(Ct),rt){const Nt=te.get(N.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,ft)}else if(Dt){const Nt=W;for(let Gt=0;Gt<N.textures.length;Gt++){const Zt=te.get(N.textures[Gt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Gt,Zt.__webglTexture,ft,Nt)}}else if(N!==null&&ft!==0){const Nt=te.get(N.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Nt.__webglTexture,ft)}nt=-1};function On(N){const W=te.get(N);return(W.__readFormat!==N.format||W.__readType!==N.type)&&(W.__readFormat=N.format,W.__readType=N.type,W.__formatReadable=Ye.textureFormatReadable(N.format),W.__typeReadable=Ye.textureTypeReadable(N.type)),W}this.readRenderTargetPixels=function(N,W,ft,st,rt,Dt,Wt,Nt=0){if(!(N&&N.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){Ht.bindFramebuffer(Q.FRAMEBUFFER,Gt);try{const Zt=N.textures[Nt],ie=Zt.format,pe=Zt.type;N.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Nt);const Bt=On(Zt);if(Bt.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=N.width-st&&ft>=0&&ft<=N.height-rt&&Q.readPixels(W,ft,st,rt,wt.convert(ie),wt.convert(pe),Dt)}finally{const Zt=ct!==null?te.get(ct).__webglFramebuffer:null;Ht.bindFramebuffer(Q.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(N,W,ft,st,rt,Dt,Wt,Nt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(W>=0&&W<=N.width-st&&ft>=0&&ft<=N.height-rt){Ht.bindFramebuffer(Q.FRAMEBUFFER,Gt);const Zt=N.textures[Nt],ie=Zt.format,pe=Zt.type;N.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Nt);const Bt=On(Zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Se),Q.bufferData(Q.PIXEL_PACK_BUFFER,Dt.byteLength,Q.STREAM_READ),Q.readPixels(W,ft,st,rt,wt.convert(ie),wt.convert(pe),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const an=ct!==null?te.get(ct).__webglFramebuffer:null;Ht.bindFramebuffer(Q.FRAMEBUFFER,an);const He=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await uE(Q,He,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Se),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Dt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Se),Q.deleteSync(He),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,W=null,ft=0){const st=Math.pow(2,-ft),rt=Math.floor(N.image.width*st),Dt=Math.floor(N.image.height*st),Wt=W!==null?W.x:0,Nt=W!==null?W.y:0;se.setTexture2D(N,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ft,0,0,Wt,Nt,rt,Dt),Ht.unbindTexture()},this.copyTextureToTexture=function(N,W,ft=null,st=null,rt=0,Dt=0){let Wt,Nt,Gt,Zt,ie,pe,Bt,Se,an;const He=N.isCompressedTexture?N.mipmaps[Dt]:N.image;if(ft!==null)Wt=ft.max.x-ft.min.x,Nt=ft.max.y-ft.min.y,Gt=ft.isBox3?ft.max.z-ft.min.z:1,Zt=ft.min.x,ie=ft.min.y,pe=ft.isBox3?ft.min.z:0;else{const me=Math.pow(2,-rt);Wt=Math.floor(He.width*me),Nt=Math.floor(He.height*me),N.isDataArrayTexture?Gt=He.depth:N.isData3DTexture?Gt=Math.floor(He.depth*me):Gt=1,Zt=0,ie=0,pe=0}st!==null?(Bt=st.x,Se=st.y,an=st.z):(Bt=0,Se=0,an=0);const Re=wt.convert(W.format),sn=wt.convert(W.type);let Kt;W.isData3DTexture?(se.setTexture3D(W,0),Kt=Q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(se.setTexture2DArray(W,0),Kt=Q.TEXTURE_2D_ARRAY):(se.setTexture2D(W,0),Kt=Q.TEXTURE_2D),Ht.activeTexture(Q.TEXTURE0),Ht.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,W.flipY),Ht.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ht.pixelStorei(Q.UNPACK_ALIGNMENT,W.unpackAlignment);const An=Ht.getParameter(Q.UNPACK_ROW_LENGTH),De=Ht.getParameter(Q.UNPACK_IMAGE_HEIGHT),pa=Ht.getParameter(Q.UNPACK_SKIP_PIXELS),re=Ht.getParameter(Q.UNPACK_SKIP_ROWS),ws=Ht.getParameter(Q.UNPACK_SKIP_IMAGES);Ht.pixelStorei(Q.UNPACK_ROW_LENGTH,He.width),Ht.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,He.height),Ht.pixelStorei(Q.UNPACK_SKIP_PIXELS,Zt),Ht.pixelStorei(Q.UNPACK_SKIP_ROWS,ie),Ht.pixelStorei(Q.UNPACK_SKIP_IMAGES,pe);const ci=N.isDataArrayTexture||N.isData3DTexture,Si=W.isDataArrayTexture||W.isData3DTexture;if(N.isDepthTexture){const me=te.get(N),Pe=te.get(W),ei=te.get(me.__renderTarget),$e=te.get(Pe.__renderTarget);Ht.bindFramebuffer(Q.READ_FRAMEBUFFER,ei.__webglFramebuffer),Ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ln=0;ln<Gt;ln++)ci&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,te.get(N).__webglTexture,rt,pe+ln),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,te.get(W).__webglTexture,Dt,an+ln)),Q.blitFramebuffer(Zt,ie,Zt+Wt,ie+Nt,Bt,Se,Bt+Wt,Se+Nt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Ht.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||N.isRenderTargetTexture||te.has(N)){const me=te.get(N),Pe=te.get(W);Ht.bindFramebuffer(Q.READ_FRAMEBUFFER,z),Ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,K);for(let ei=0;ei<Gt;ei++)ci?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,me.__webglTexture,rt,pe+ei):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,me.__webglTexture,rt),Si?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Pe.__webglTexture,Dt,an+ei):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Pe.__webglTexture,Dt),rt!==0?Q.blitFramebuffer(Zt,ie,Zt+Wt,ie+Nt,Bt,Se,Bt+Wt,Se+Nt,Q.COLOR_BUFFER_BIT,Q.NEAREST):Si?Q.copyTexSubImage3D(Kt,Dt,Bt,Se,an+ei,Zt,ie,Wt,Nt):Q.copyTexSubImage2D(Kt,Dt,Bt,Se,Zt,ie,Wt,Nt);Ht.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Si?N.isDataTexture||N.isData3DTexture?Q.texSubImage3D(Kt,Dt,Bt,Se,an,Wt,Nt,Gt,Re,sn,He.data):W.isCompressedArrayTexture?Q.compressedTexSubImage3D(Kt,Dt,Bt,Se,an,Wt,Nt,Gt,Re,He.data):Q.texSubImage3D(Kt,Dt,Bt,Se,an,Wt,Nt,Gt,Re,sn,He):N.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Dt,Bt,Se,Wt,Nt,Re,sn,He.data):N.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Dt,Bt,Se,He.width,He.height,Re,He.data):Q.texSubImage2D(Q.TEXTURE_2D,Dt,Bt,Se,Wt,Nt,Re,sn,He);Ht.pixelStorei(Q.UNPACK_ROW_LENGTH,An),Ht.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,De),Ht.pixelStorei(Q.UNPACK_SKIP_PIXELS,pa),Ht.pixelStorei(Q.UNPACK_SKIP_ROWS,re),Ht.pixelStorei(Q.UNPACK_SKIP_IMAGES,ws),Dt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Q.generateMipmap(Kt),Ht.unbindTexture()},this.initRenderTarget=function(N){te.get(N).__webglFramebuffer===void 0&&se.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?se.setTextureCube(N,0):N.isData3DTexture?se.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?se.setTexture2DArray(N,0):se.setTexture2D(N,0),Ht.unbindTexture()},this.resetState=function(){Y=0,X=0,ct=null,Ht.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ce._getUnpackColorSpace()}}class Z3 extends hS{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Eo;t.deleteAttribute("uv");const i=new Zu({side:ti}),s=new Zu,l=new QE(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const u=new Be(t,i);u.position.set(-.757,13.219,.717),u.scale.set(31.713,28.305,28.591),this.add(u);const h=new um(t,s,6),d=new gn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const p=new Be(t,co(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const m=new Be(t,co(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const v=new Be(t,co(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new Be(t,co(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const x=new Be(t,co(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const y=new Be(t,co(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(i=>{i.isMesh&&(t.add(i.geometry),t.add(i.material))});for(const i of t)i.dispose()}}function co(o){return new WE({color:0,emissive:16777215,emissiveIntensity:o})}const uo=112,Ix=.052,Fx=-.006;function Bx(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function K3(o,t,i,s,l,u,h){const d=Math.cos(h),p=Math.sin(h),m=o*s+t*l+i*u,v=l*i-u*t,g=u*o-s*i,x=s*t-l*o;return[o*d+v*p+s*m*(1-d),t*d+g*p+l*m*(1-d),i*d+x*p+u*m*(1-d)]}class Q3{constructor(t,i,s,l){this.surface=t,this.shellColor=new oe(i),this.doughColor=new oe(s),this.fractureColor=l?new oe(l):this.shellColor.clone().lerp(new oe("#ffffff"),.56),this.creviceColor=this.doughColor.clone().multiplyScalar(.84),this.group=new Es,this.cells=[],this.vertToCell=new Int16Array(t.rest.length/3).fill(-1),this.isBoundaryVert=new Uint8Array(t.rest.length/3),this.doughMix=new Float32Array(t.rest.length/3),this.speckleNoise=new Float32Array(t.rest.length/3);const u=Bx(4207);for(let h=0;h<this.speckleNoise.length;h+=1)this.speckleNoise[h]=u();this.buildVoronoiShell(),this.buildCrumbs()}buildVoronoiShell(){const{rest:t,indices:i}=this.surface,s=t.length/3,l=i.length/3,u=Bx(1337),h=[],d=[],p=new Float32Array(s).fill(1/0);let m=Math.floor(u()*s);for(let _=0;_<uo;_+=1){const T=t[m*3],O=t[m*3+1],A=t[m*3+2];h.push([T,O,A]);const L=_%3===0;d.push(L?.032+u()*.025:-.015+u()*.025);let P=0,E=-1;for(let R=0;R<s;R+=1){const G=t[R*3]-T,F=t[R*3+1]-O,V=t[R*3+2]-A,J=G*G+F*F+V*V;J<p[R]&&(p[R]=J);const k=p[R]*(.72+.56*u());k>E&&(E=k,P=R)}m=P}const v=Array.from({length:uo},()=>[]);for(let _=0;_<l;_+=1){const T=i[_*3],O=i[_*3+1],A=i[_*3+2],L=(t[T*3]+t[O*3]+t[A*3])/3,P=(t[T*3+1]+t[O*3+1]+t[A*3+1])/3,E=(t[T*3+2]+t[O*3+2]+t[A*3+2])/3;let R=0,G=1/0;for(let F=0;F<uo;F+=1){const V=L-h[F][0],J=P-h[F][1],k=E-h[F][2],z=V*V+J*J+k*k-d[F];z<G&&(G=z,R=F)}v[R].push(T,O,A)}const g=Array.from({length:s},()=>new Set);for(let _=0;_<uo;_+=1){const T=v[_];for(let O=0;O<T.length;O+=1)g[T[O]].add(_)}const x=new Map,y=(_,T)=>{x.has(_)||x.set(_,new Set),x.get(_).add(T)};for(let _=0;_<uo;_+=1){const T=v[_],O=new Set;for(let A=0;A<T.length;A+=3)O.add(`${T[A]},${T[A+1]}`),O.add(`${T[A+1]},${T[A+2]}`),O.add(`${T[A+2]},${T[A]}`);for(let A=0;A<T.length;A+=3)for(const[L,P]of[[T[A],T[A+1]],[T[A+1],T[A+2]],[T[A+2],T[A]]])O.has(`${P},${L}`)||(y(L,P),y(P,L),this.isBoundaryVert[L]=1,this.isBoundaryVert[P]=1)}this.smoothNeighbors=new Array(s).fill(null);for(const[_,T]of x)g[_].size===2&&T.size===2&&(this.smoothNeighbors[_]=[...T]);const b=[],C=[],M=[];for(let _=0;_<uo;_+=1){const T=v[_];if(T.length===0)continue;const O=new Map,A=[],L=new Set,P=[],E=Tt=>{let Ct=O.get(Tt);return Ct===void 0&&(Ct=A.length,O.set(Tt,Ct),A.push(Tt)),Ct};for(let Tt=0;Tt<T.length;Tt+=3){const Ct=T[Tt],U=T[Tt+1],Z=T[Tt+2];E(Ct),E(U),E(Z),L.add(`${Ct},${U}`),L.add(`${U},${Z}`),L.add(`${Z},${Ct}`),P.push([Ct,U],[U,Z],[Z,Ct])}const R=[];for(const[Tt,Ct]of P)L.has(`${Ct},${Tt}`)||R.push([Tt,Ct]);const G=b.length/3,F=[];let V=0,J=0,k=0;for(const Tt of A){const Ct=t[Tt*3],U=t[Tt*3+1],Z=t[Tt*3+2];V+=Ct,J+=U,k+=Z,b.push(Ct,U,Z),C.push(this.shellColor.r,this.shellColor.g,this.shellColor.b),F.push(Tt),this.vertToCell[Tt]=this.cells.length}V/=A.length,J/=A.length,k/=A.length;for(let Tt=0;Tt<T.length;Tt+=3)M.push(G+O.get(T[Tt]),G+O.get(T[Tt+1]),G+O.get(T[Tt+2]));const z=b.length/3,K=[],Y=this.fractureColor,X=this.fractureColor.clone().lerp(this.shellColor,.32).multiplyScalar(.84);for(const[Tt,Ct]of R){const U=b.length/3,Z=[[Tt,1],[Ct,1],[Ct,0],[Tt,0]];for(const[pt,yt]of Z){b.push(t[pt*3],t[pt*3+1],t[pt*3+2]);const Et=yt?Y:X;C.push(Et.r,Et.g,Et.b),K.push(pt,yt)}M.push(U,U+3,U+2,U,U+2,U+1)}const ct=u()*2-1,nt=u()*2-1,ut=u()*2-1,xt=Math.hypot(ct,nt,ut)||1;this.cells.push({restCenter:[V,J,k],topStart:G,topBindings:F,wallStart:z,wallBindings:K,tiltAxisSeed:[ct/xt,nt/xt,ut/xt],maxTilt:(.16+u()*.24)*(u()>.5?1:-1),hairline:0,damage:0,embed:0,slide:[0,0,0]})}this.geometry=new Yn,this.geometry.setAttribute("position",new Nn(new Float32Array(b),3)),this.geometry.setAttribute("color",new Nn(new Float32Array(C),3)),this.geometry.setIndex(M),this.geometry.computeVertexNormals(),this.material=new tr({color:16777215,vertexColors:!0,roughness:.22,metalness:0,clearcoat:.8,clearcoatRoughness:.14,side:bs}),this.mesh=new Be(this.geometry,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.group.add(this.mesh)}buildCrumbs(){this.crumbCount=56,this.crumbData=Array.from({length:this.crumbCount},()=>({active:!1,resting:!1,pos:new et(0,-10,0),vel:new et,rot:new ha,angVel:new et,scale:new et(1,1,1)})),this.crumbCursor=0,this.crumbDummy=new gn;const t=new Qu(.042,.036,.014,5,1),i=new tr({color:this.shellColor.clone().lerp(this.fractureColor,.25),roughness:.28,metalness:0,clearcoat:.65,clearcoatRoughness:.2});this.crumbs=new um(t,i,this.crumbCount),this.crumbs.castShadow=!0,this.crumbs.receiveShadow=!1,this.crumbs.frustumCulled=!1,this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let s=0;s<this.crumbCount;s+=1)this.crumbs.setMatrixAt(s,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0,this.group.add(this.crumbs)}spawnCrumbs(t,i,s=3){for(let l=0;l<s;l+=1){const u=this.crumbCursor;this.crumbCursor=(this.crumbCursor+1)%this.crumbCount;const h=this.crumbData[u];h.active=!0,h.resting=!1,h.pos.set(t[0]+(Math.random()-.5)*.14,t[1]+.05+Math.random()*.04,t[2]+(Math.random()-.5)*.14),h.vel.set(i[0]*1.1+(Math.random()-.5)*2.2,Math.abs(i[1])*1.5+1+Math.random()*1.1,i[2]*1.1+(Math.random()-.5)*2.2),h.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),h.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);const d=.65+Math.random()*.9;h.scale.set(d*(.8+Math.random()*.5),d,d*(.8+Math.random()*.5))}}applyContact(t,i,s,l,u=[0,0,0]){if(!t||s<.06)return{newlyCrackedCount:0,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()};const h=.82;let d=0;for(const p of this.cells){if(p.embed>=1)continue;const m=p.restCenter[0]-t[0],v=p.restCenter[1]-t[1],g=p.restCenter[2]-t[2],x=Math.hypot(m,v,g);if(x>h)continue;const y=1-x/h,b=y*s;if(p.damage===0)b>.08&&(p.hairline=Math.min(1,p.hairline+l*4.5*b)),(b>.22||p.hairline>=.85)&&(p.hairline=1,p.damage=Math.min(1,.38+.52*y),d+=1,this.spawnCrumbs(p.restCenter,i,y>.55?3:2));else{p.damage=Math.min(1,p.damage+l*1.45*y*(.4+s));const C=Math.hypot(u[0],u[1],u[2]);if(C>.06){const M=Math.min(1,C*1.8),_=l*.28*y*(1-p.embed*.6);p.slide[0]=Math.max(-.1,Math.min(.1,p.slide[0]+u[0]*_)),p.slide[1]=Math.max(-.06,Math.min(.06,p.slide[1]+u[1]*_)),p.slide[2]=Math.max(-.1,Math.min(.1,p.slide[2]+u[2]*_)),p.damage>=.5&&(p.embed=Math.min(.52,p.embed+l*.22*y*M))}}}return{newlyCrackedCount:d,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()}}crackedRatio(){let t=0;for(const i of this.cells)i.damage>0&&(t+=1);return this.cells.length?t/this.cells.length:0}mergedRatio(){let t=0;for(const i of this.cells)t+=i.embed;return this.cells.length?t/this.cells.length:0}reset(){for(const t of this.cells)t.hairline=0,t.damage=0,t.embed=0,t.slide[0]=0,t.slide[1]=0,t.slide[2]=0;this.doughMix.fill(0),this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let t=0;t<this.crumbCount;t+=1)this.crumbData[t].active=!1,this.crumbData[t].resting=!1,this.crumbs.setMatrixAt(t,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0}update(t,i,s,l=1/60){const u=this.geometry.getAttribute("position").array;for(const d of this.cells){const{topStart:p,topBindings:m,wallStart:v,wallBindings:g,hairline:x,damage:y,embed:b,slide:C}=d,M=m.length;let _=0,T=0,O=0,A=0,L=0,P=0;for(let Ct=0;Ct<M;Ct+=1){const U=m[Ct]*3;_+=t[U],T+=t[U+1],O+=t[U+2],A+=i[U],L+=i[U+1],P+=i[U+2]}_/=M,T/=M,O/=M;const E=Math.hypot(A,L,P)||1;A/=E,L/=E,P/=E;const R=y===0&&x===0,G=y>0?Math.min(1,y*2.2):x*.55,V=1-(y>0?.078*y+.16*b:x>0?.024*x:0),J=y>0?y*(1-b*.75)*d.maxTilt:0,k=y>0?Ix*(1-.52*b)+.01*y*(1-b):Ix+.004*x,z=y>0?Fx-.008*b:Fx;let K=d.tiltAxisSeed[0],Y=d.tiltAxisSeed[1],X=d.tiltAxisSeed[2];const ct=K*A+Y*L+X*P;K-=ct*A,Y-=ct*L,X-=ct*P;const nt=Math.hypot(K,Y,X)||1;K/=nt,Y/=nt,X/=nt;const ut=Ct=>{const U=Ct*3,Z=t[U],pt=t[U+1],yt=t[U+2];if(G<=0)return[Z,pt,yt];const Et=this.smoothNeighbors[Ct];if(!Et)return[Z,pt,yt];const It=Et[0]*3,jt=Et[1]*3,bt=Z*.4+(t[It]+t[jt])*.3,zt=pt*.4+(t[It+1]+t[jt+1])*.3,le=yt*.4+(t[It+2]+t[jt+2])*.3;return[Z+(bt-Z)*G,pt+(zt-pt)*G,yt+(le-yt)*G]},xt=(Ct,U,Z)=>{const pt=Ct*3,[yt,Et,It]=ut(Ct),jt=i[pt],bt=i[pt+1],zt=i[pt+2],le=U?k:z;if(R){u[Z]=yt+jt*le,u[Z+1]=Et+bt*le,u[Z+2]=It+zt*le;return}let he=(yt-_)*V,qe=(Et-T)*V,we=(It-O)*V;Math.abs(J)>1e-4&&([he,qe,we]=K3(he,qe,we,K,Y,X,J)),u[Z]=_+he+C[0]*(1-b)+jt*le,u[Z+1]=T+qe+C[1]*(1-b)+bt*le,u[Z+2]=O+we+C[2]*(1-b)+zt*le};for(let Ct=0;Ct<M;Ct+=1)xt(m[Ct],1,(p+Ct)*3);const Tt=g.length/2;for(let Ct=0;Ct<Tt;Ct+=1)xt(g[Ct*2],g[Ct*2+1],(v+Ct)*3)}if(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.computeVertexNormals(),s){const d=this.surface.rest.length/3,p=this.shellColor.r,m=this.shellColor.g,v=this.shellColor.b,g=this.doughColor.r,x=this.doughColor.g,y=this.doughColor.b,b=this.creviceColor.r,C=this.creviceColor.g,M=this.creviceColor.b;for(let _=0;_<d;_+=1){const T=this.vertToCell[_],O=T>=0?this.cells[T]:null,A=O?O.embed:0;A>this.doughMix[_]&&(this.doughMix[_]=A);const L=this.doughMix[_],P=O&&O.damage>0&&O.embed<.75&&this.isBoundaryVert[_]?.48*O.damage*(1-O.embed):0;let E=g+(b-g)*P,R=x+(C-x)*P,G=y+(M-y)*P;if(L>.01){const V=this.speckleNoise[_]>.62?L*.85:L*.24;E+=(p-E)*V,R+=(m-R)*V,G+=(v-G)*V}s[_*3]=E,s[_*3+1]=R,s[_*3+2]=G}}let h=!1;for(let d=0;d<this.crumbCount;d+=1){const p=this.crumbData[d];!p.active||p.resting||(h=!0,p.vel.y-=7.2*l,p.pos.addScaledVector(p.vel,l),p.rot.x+=p.angVel.x*l,p.rot.y+=p.angVel.y*l,p.rot.z+=p.angVel.z*l,p.pos.y<=.022&&(p.pos.y=.022,Math.abs(p.vel.y)>.45?(p.vel.y=-p.vel.y*.32,p.vel.x*=.58,p.vel.z*=.58,p.angVel.multiplyScalar(.5)):(p.vel.set(0,0,0),p.angVel.set(0,0,0),p.rot.x=0,p.rot.z=0,p.resting=!0)),this.crumbDummy.position.copy(p.pos),this.crumbDummy.rotation.copy(p.rot),this.crumbDummy.scale.copy(p.scale),this.crumbDummy.updateMatrix(),this.crumbs.setMatrixAt(d,this.crumbDummy.matrix))}h&&(this.crumbs.instanceMatrix.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose(),this.crumbs.geometry.dispose(),this.crumbs.material.dispose()}}const J3=[{axis:2,u:-.55,v:.38,radius:.23,depth:.24},{axis:2,u:.36,v:.22,radius:.25,depth:.25},{axis:2,u:-.16,v:-.46,radius:.2,depth:.22},{axis:2,u:.68,v:-.48,radius:.14,depth:.16},{axis:1,u:-.34,v:.42,radius:.2,depth:.21},{axis:1,u:.38,v:.62,radius:.17,depth:.19},{axis:1,u:.08,v:-.3,radius:.15,depth:.18}],zx={"taro-puff":[1,1,1],"sugar-cube":[.84,1.04,.92],"berry-drop":[.88,1.24,.88],"cheese-wedge":[1.06,.68,.96],"caramel-pudding":[.98,.92,.98],"kitty-paw":[1.02,.92,.52]},j3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function Hx(o,t,i,s){const l=o*Math.sqrt(1-t*t/2-i*i/2+t*t*i*i/3),u=t*Math.sqrt(1-i*i/2-o*o/2+i*i*o*o/3),h=i*Math.sqrt(1-o*o/2-t*t/2+o*o*t*t/3);return[l*s[0],s[1]*(u+1)+.04,h*s[2]]}function _m(o,t,i,s,l="sugar-cube"){if(l==="taro-puff")return Hx(o,t,i,s);const u=Hx(o,t,i,[1,1,1]),h=u[0],d=u[1]-1.04,p=u[2];if(l==="berry-drop"){const g=1.12-.7*(d+1)/2;return[h*s[0]*g,(d+1)*s[1]+.04,p*s[2]*g]}if(l==="caramel-pudding"){const g=(t+1)/2,x=Math.atan2(p,h),y=Math.hypot(h,p),b=1+.035*Math.cos(10*x)*Math.min(1,y*1.4)*(1-g*.4),C=(1.16-.34*g)*b;return[(o*.16+h*.84)*s[0]*C,(t*.22+d*.78+1)*s[1]+.04,(i*.16+p*.84)*s[2]*C]}if(l==="kitty-paw"){const g=o*Math.sqrt(Math.max(0,1-t*t/2)),x=t*Math.sqrt(Math.max(0,1-o*o/2)),y=Math.hypot(g,x),b=.2*o+.8*g,C=.2*t+.8*x,M=(C+1)/2,_=[-.66,-.24,.24,.66].reduce((O,A)=>O+Math.exp(-(((b-A)/.17)**2)),0),T=1-.1*i*i;return[b*(.8+.2*M)*T*s[0],(C+.44*_*M**5+1)*T*s[1]+.04,i*s[2]*Math.sqrt(Math.max(.15,1-.55*y*y))]}const m=l==="cheese-wedge"?.14:.35,v=[(o*(1-m)+h*m)*s[0],(t*(1-m)+d*m+1)*s[1]+.04,(i*(1-m)+p*m)*s[2]];if(l==="cheese-wedge"){v[0]*=.18+.82*(i+1)/2;for(const g of J3){const x=o,y=g.axis===1?i:t,b=((x-g.u)**2+(y-g.v)**2)/g.radius**2;v[g.axis]-=g.depth*s[g.axis]*Math.exp(-b*2)*(((g.axis===1?t:i)+1)/2)**4}}return v}function Ul(o,t,i,s,l){t*=3,i*=3,s*=3,l*=3;const u=o[i]-o[t],h=o[i+1]-o[t+1],d=o[i+2]-o[t+2],p=o[s]-o[t],m=o[s+1]-o[t+1],v=o[s+2]-o[t+2],g=o[l]-o[t],x=o[l+1]-o[t+1],y=o[l+2]-o[t+2];return(u*(m*y-v*x)+h*(v*g-p*y)+d*(p*x-m*g))/6}function $3(o,t=5,i="sugar-cube"){const s=zx[i]??zx["sugar-cube"],l=Ll(o).radii.map((M,_)=>M*s[_]),u=t+1,h=u**3,d=new Float64Array(h*3),p=new Float64Array(h*3),m=new Float64Array(h).fill(1),v=(M,_,T)=>M+u*(_+u*T);for(let M=0;M<u;M+=1)for(let _=0;_<u;_+=1)for(let T=0;T<u;T+=1){const O=v(T,_,M),A=[2*T/t-1,2*_/t-1,2*M/t-1];p.set(A,O*3),d.set(_m(A[0],A[1],A[2],l,i),O*3)}for(let M=0;M<h;M+=1)d[M*3+1]<.04+l[1]*.16&&(m[M]=0);const g=[],x=[],y=new Set;for(let M=0;M<t;M+=1)for(let _=0;_<t;_+=1)for(let T=0;T<t;T+=1)for(const O of j3){const A=[T,_,M],L=[v(A[0],A[1],A[2])];for(const E of O)A[E]+=1,L.push(v(A[0],A[1],A[2]));let P=Ul(d,L[0],L[1],L[2],L[3]);if(P*Ul(p,L[0],L[1],L[2],L[3])<=0)throw new Error("Folded procedural tetrahedron");if(P<0&&([L[1],L[2]]=[L[2],L[1]],P=-P),!Number.isFinite(P)||P<1e-7)throw new Error("Degenerate procedural tetrahedron");g.push(...L),x.push(P);for(let E=0;E<4;E+=1)for(let R=E+1;R<4;R+=1)y.add([L[E],L[R]].sort((G,F)=>G-F).join(","))}const b=Uint16Array.from([...y].flatMap(M=>M.split(",").map(Number))),C=new Float64Array(b.length/2);for(let M=0;M<C.length;M+=1){const _=b[M*2]*3,T=b[M*2+1]*3;C[M]=Math.hypot(d[_]-d[T],d[_+1]-d[T+1],d[_+2]-d[T+2])}return{rest:d,logical:p,inverseMass:m,tets:Uint16Array.from(g),volumes:Float64Array.from(x),edges:b,lengths:C,cells:t,radii:l,shape:i}}function Gx(o,t=30){const i=[],s=[],l=[],u=[],h=new Map,d=o.cells+1,p=M=>M[0]+d*(M[1]+d*M[2]),m=M=>M.map(_=>(_+1)*o.cells/2);function v(M){const _=M.map(A=>Math.round(A*t)).join(","),T=h.get(_);if(T!==void 0)return T;const O=s.length/3;return h.set(_,O),s.push(..._m(M[0],M[1],M[2],o.radii,o.shape)),l.push(...M),O}for(let M=0;M<3;M+=1)for(const _ of[-1,1]){const T=[0,1,2].filter(A=>A!==M),O=[];for(let A=0;A<=t;A+=1)for(let L=0;L<=t;L+=1){const P=[0,0,0];P[M]=_,P[T[0]]=L*2/t-1,P[T[1]]=A*2/t-1,O.push(v(P))}i.push({axis:M,sign:_,grid:O});for(let A=0;A<t;A+=1)for(let L=0;L<t;L+=1){const P=O[L+(t+1)*A],E=O[L+1+(t+1)*A],R=O[L+(t+1)*(A+1)],G=O[L+1+(t+1)*(A+1)];(M===1?-1:1)*_>0?u.push(P,E,R,E,G,R):u.push(P,R,E,E,R,G)}}const g=Array.from({length:s.length/3},()=>new Set);for(let M=0;M<u.length;M+=3)for(let _=0;_<3;_+=1)for(let T=0;T<3;T+=1)_!==T&&g[u[M+_]].add(u[M+T]);let x=g.map((M,_)=>{const T=m(Array.from(l.slice(_*3,_*3+3))),O=T.map(P=>Math.min(o.cells-1,Math.floor(P))),A=T.map((P,E)=>P-O[E]),L=new Map;for(let P=0;P<2;P+=1)for(let E=0;E<2;E+=1)for(let R=0;R<2;R+=1){const G=(P?A[0]:1-A[0])*(E?A[1]:1-A[1])*(R?A[2]:1-A[2]);G>0&&L.set(p([O[0]+P,O[1]+E,O[2]+R]),G)}return L});for(let M=0;M<8;M+=1)x=x.map((_,T)=>{const O=new Map,A=(L,P)=>{for(const[E,R]of L)O.set(E,(O.get(E)??0)+R*P)};A(_,.5);for(const L of g[T])A(x[L],.5/g[T].size);return O});const y=[0],b=[],C=[];for(const M of x){const _=[...M.values()].reduce((T,O)=>T+O,0);for(const[T,O]of M)b.push(T),C.push(O/_);y.push(b.length)}return{faceGrids:i,subdivisions:t,rest:Float32Array.from(s),logical:Float32Array.from(l),indices:Uint16Array.from(u),deformationOffsets:Uint32Array.from(y),deformationNodes:Uint16Array.from(b),deformationWeights:Float64Array.from(C)}}function tR(o,t,i,s){const l=i.rest.length/3;for(let u=0;u<l;u+=1){const h=i.deformationOffsets[u],d=i.deformationOffsets[u+1];for(let p=0;p<3;p+=1){let m=0;for(let v=h;v<d;v+=1){const g=i.deformationNodes[v]*3+p;m+=i.deformationWeights[v]*(t[g]-o.rest[g])}s[u*3+p]=i.rest[u*3+p]+m}}}function Zp(o,t,i,s,l){const u=o.faceGrids.find(_=>_.axis===t&&_.sign===i),h=o.subdivisions,d=(Math.max(-1,Math.min(1,s))+1)*h/2,p=(Math.max(-1,Math.min(1,l))+1)*h/2,m=Math.min(h-1,Math.floor(d)),v=Math.min(h-1,Math.floor(p)),g=d-m,x=p-v,y=u.grid[m+(h+1)*v],b=u.grid[m+1+(h+1)*v],C=u.grid[m+(h+1)*(v+1)],M=u.grid[m+1+(h+1)*(v+1)];return g+x<=1?{nodes:[y,b,C],weights:[1-g-x,g,x]}:{nodes:[b,M,C],weights:[1-x,g+x-1,1-g]}}function _s(o,t){const i=t.map(m=>(m+1)*o.cells/2),s=i.map(m=>Math.min(o.cells-1,Math.max(0,Math.floor(m)))),l=i.map((m,v)=>Math.max(0,Math.min(1,m-s[v]))),u=o.cells+1,h=(m,v,g)=>m+u*(v+u*g),d=[],p=[];for(let m=0;m<2;m+=1)for(let v=0;v<2;v+=1)for(let g=0;g<2;g+=1){const x=(m?l[0]:1-l[0])*(v?l[1]:1-l[1])*(g?l[2]:1-l[2]);x>1e-6&&(d.push(h(s[0]+m,s[1]+v,s[2]+g)),p.push(x))}return{nodes:d,weights:p}}function vs(o,t){let i=0,s=0,l=0;for(let u=0;u<t.nodes.length;u+=1){const h=t.nodes[u]*3,d=t.weights[u];i+=o[h]*d,s+=o[h+1]*d,l+=o[h+2]*d}return[i,s,l]}function Vx(o,t){const i=o.logical,s=(l,u)=>l[0]*u[0]+l[1]*u[1]+l[2]*u[2];for(let l=0;l<o.indices.length;l+=3){const u=[o.indices[l],o.indices[l+1],o.indices[l+2]],[h,d,p]=u.map(L=>L*3),m=[i[d]-i[h],i[d+1]-i[h+1],i[d+2]-i[h+2]],v=[i[p]-i[h],i[p+1]-i[h+1],i[p+2]-i[h+2]],g=[t[0]-i[h],t[1]-i[h+1],t[2]-i[h+2]],x=s(m,m),y=s(m,v),b=s(v,v),C=s(g,m),M=s(g,v),_=x*b-y*y;if(_<1e-12)continue;const T=(b*C-y*M)/_,O=(x*M-y*C)/_,A=1-T-O;if(!(Math.min(A,T,O)<-1e-6||Math.hypot(g[0]-T*m[0]-O*v[0],g[1]-T*m[1]-O*v[1],g[2]-T*m[2]-O*v[2])>1e-5))return{nodes:u,weights:[A,T,O]}}return Zp(o,1,1,.2,.2)}function eR(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function nR(o){const t=new Es,i=new tr({color:"#ffd43b",roughness:.16,metalness:.02,clearcoat:.9,clearcoatRoughness:.1,envMap:o??null,envMapIntensity:1.3}),s=new tr({color:"#ff7b29",roughness:.2,metalness:0,clearcoat:.8,envMap:o??null,envMapIntensity:1.2}),l=new tr({color:"#1e1928",roughness:.08,metalness:0,clearcoat:1,envMap:o??null,envMapIntensity:1.5}),u=new zl({color:"#ffffff"}),h=new Be(new La(.24,24,18),i);h.scale.set(1.02,.82,1.24),h.position.set(0,-.06,-.02),t.add(h);const d=new Be(new La(.185,24,18),i);d.position.set(0,.17,.1),t.add(d);const p=new Be(new dm(.085,.18,14),i);p.rotation.x=-Math.PI*.34,p.position.set(0,.03,-.28),t.add(p);for(const v of[-1,1]){const g=new Be(new La(.11,16,12),i);g.scale.set(.45,.72,1.25),g.position.set(v*.22,-.04,-.02),g.rotation.z=v*-.22,t.add(g)}const m=new Be(new La(.085,18,12),s);m.scale.set(1.15,.52,1.32),m.position.set(0,.145,.285),t.add(m);for(const v of[-1,1]){const g=new Be(new La(.028,12,10),l);g.position.set(v*.082,.215,.242),t.add(g);const x=new Be(new La(.01,8,8),u);x.position.set(v*.078,.224,.266),t.add(x)}return{root:t,materials:[i,s,l,u]}}class iR{constructor(t,i="none",s=null){this.cage=t,this.type=i,this.envMap=s,this.group=new Es,this.beadsMesh=void 0,this.beads=[],this.duck=void 0,this.duckMaterials=[],this.duckFrame=void 0,this.dummy=new gn,this.basisMat=new We,this.basisX=new et,this.basisY=new et,this.basisZ=new et,i==="beads"?this.buildBeads():i==="duck"&&this.buildDuck()}buildBeads(){const i=eR(8842),s=["#ff7ea5","#ffd15c","#5be9dc","#c4adff","#fff9f2","#ff9e80","#70d6ff"],l=Math.min(...this.cage.radii);this.baseBeadRadius=Math.max(.072,Math.min(.112,l*.145));const u=new La(this.baseBeadRadius,24,18),h=new tr({color:16777215,emissive:new oe("#ffffff"),emissiveIntensity:.08,roughness:.07,metalness:.08,clearcoat:1,clearcoatRoughness:.05,iridescence:.92,iridescenceIOR:1.38,iridescenceThicknessRange:[140,420],envMap:this.envMap,envMapIntensity:1.75});this.beadsMesh=new um(u,h,24),this.beadsMesh.frustumCulled=!1;const d=[],p=new oe;for(let m=0;m<24;m+=1){let v=[0,0,0];for(let y=0;y<28;y+=1){const b=[(i()*2-1)*.64,(i()*2-1)*.56,(i()*2-1)*.64];if(Math.hypot(b[0],b[1],b[2])>.78)continue;if(!d.some(M=>Math.hypot(M[0]-b[0],M[1]-b[1],M[2]-b[2])<.27)){v=b;break}v=b}d.push(v);const g=.78+i()*.44,x=vs(this.cage.rest,_s(this.cage,v));this.beads.push({q:[...v],homeQ:[...v],pos:[...x],vel:[0,0,0],scale:g,radius:this.baseBeadRadius*g}),p.set(s[m%s.length]),this.beadsMesh.setColorAt(m,p)}this.beadsMesh.instanceColor&&(this.beadsMesh.instanceColor.needsUpdate=!0),this.group.add(this.beadsMesh)}buildDuck(){const t=nR(this.envMap);this.duck=t.root,this.duckMaterials=t.materials;const i=Math.min(...this.cage.radii);this.duckScale=Math.max(.75,Math.min(1.55,i*1.48)),this.duck.scale.setScalar(this.duckScale);const s=-.05;this.duckFrame={center:_s(this.cage,[0,s,0]),right:_s(this.cage,[.24,s,0]),up:_s(this.cage,[0,s+.24,0]),front:_s(this.cage,[0,s,.24])},this.group.add(this.duck)}reset(){for(const t of this.beads)t.q[0]=t.homeQ[0],t.q[1]=t.homeQ[1],t.q[2]=t.homeQ[2],t.vel[0]=0,t.vel[1]=0,t.vel[2]=0}clampLogical(t,i){const s=this.cage.radii,l=Math.max(.25,.84-i/Math.max(.25,s[0])),u=Math.max(.25,.82-i/Math.max(.25,s[1])),h=Math.max(.25,.84-i/Math.max(.25,s[2]));if(t[0]=Math.max(-l,Math.min(l,t[0])),t[1]=Math.max(-u,Math.min(u,t[1])),t[2]=Math.max(-h,Math.min(h,t[2])),this.cage.shape==="taro-puff"||this.cage.shape==="berry-drop"||this.cage.shape==="caramel-pudding"){const d=Math.hypot(t[0]/l,t[1]/u,t[2]/h);d>1&&(t[0]/=d,t[1]/=d,t[2]/=d)}}update(t,i=1/60,s=null){if(this.beadsMesh&&this.beads.length>0){const l=Math.min(.033,Math.max(.001,i)),u=[1/Math.max(.3,this.cage.radii[0]),1/Math.max(.3,this.cage.radii[1]),1/Math.max(.3,this.cage.radii[2])];for(const p of this.beads){const m=vs(t,_s(this.cage,p.q));p.pos[0]=m[0],p.pos[1]=m[1],p.pos[2]=m[2]}if(s&&s.active&&s.world&&s.intensity>.05){const p=s.normal,m=.14+.34*s.intensity,v=s.world[0]-p[0]*m,g=s.world[1]-p[1]*m,x=s.world[2]-p[2]*m,y=.44+.22*s.intensity,b=s.tangent??[0,0,0];for(const C of this.beads){const M=C.pos[0]-v,_=C.pos[1]-g,T=C.pos[2]-x,O=Math.hypot(M,_,T),A=y+C.radius;if(O<A){const L=A-O;let P=O>1e-4?M/O:1,E=O>1e-4?_/O:0,R=O>1e-4?T/O:0;P+=b[0]*.4,E+=b[1]*.25,R+=b[2]*.4;const G=Math.hypot(P,E,R)||1;P/=G,E/=G,R/=G;const F=L*.22;C.pos[0]+=P*F,C.pos[1]+=E*F,C.pos[2]+=R*F;const V=Math.min(.42,L*1.35);C.vel[0]+=P*V+b[0]*.22,C.vel[1]+=E*V+b[1]*.14,C.vel[2]+=R*V+b[2]*.22}}}const h=Math.exp(-18*l);for(const p of this.beads)p.vel[0]*=h,p.vel[1]*=h,p.vel[2]*=h,p.pos[0]+=p.vel[0]*l,p.pos[1]+=p.vel[1]*l,p.pos[2]+=p.vel[2]*l;const d=this.beads.length;for(let p=0;p<3;p+=1)for(let m=0;m<d;m+=1){const v=this.beads[m];for(let g=m+1;g<d;g+=1){const x=this.beads[g],y=x.pos[0]-v.pos[0],b=x.pos[1]-v.pos[1],C=x.pos[2]-v.pos[2],M=Math.hypot(y,b,C),_=v.radius+x.radius+.006;if(M<_){const T=(_-M)*.42,O=M>1e-4?y/M:1,A=M>1e-4?b/M:0,L=M>1e-4?C/M:0;if(v.pos[0]-=O*T,v.pos[1]-=A*T,v.pos[2]-=L*T,x.pos[0]+=O*T,x.pos[1]+=A*T,x.pos[2]+=L*T,p===0){const P=x.vel[0]-v.vel[0],E=x.vel[1]-v.vel[1],R=x.vel[2]-v.vel[2],G=P*O+E*A+R*L;if(G<0){const F=-.15*G;v.vel[0]-=F*O,v.vel[1]-=F*A,v.vel[2]-=F*L,x.vel[0]+=F*O,x.vel[1]+=F*A,x.vel[2]+=F*L}}}}}for(let p=0;p<d;p+=1){const m=this.beads[p],v=vs(t,_s(this.cage,m.q));m.q[0]+=(m.pos[0]-v[0])*u[0],m.q[1]+=(m.pos[1]-v[1])*u[1],m.q[2]+=(m.pos[2]-v[2])*u[2],this.clampLogical(m.q,m.radius);const g=vs(t,_s(this.cage,m.q));m.pos[0]=g[0],m.pos[1]=g[1],m.pos[2]=g[2],this.dummy.position.set(g[0],g[1],g[2]),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(m.scale),this.dummy.updateMatrix(),this.beadsMesh.setMatrixAt(p,this.dummy.matrix)}this.beadsMesh.instanceMatrix.needsUpdate=!0}if(this.duck&&this.duckFrame){const l=vs(t,this.duckFrame.center),u=vs(t,this.duckFrame.right),h=vs(t,this.duckFrame.up),d=vs(t,this.duckFrame.front);this.duck.position.set(l[0],l[1],l[2]),this.basisX.set(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize(),this.basisY.set(h[0]-l[0],h[1]-l[1],h[2]-l[2]).normalize(),this.basisZ.crossVectors(this.basisX,this.basisY).normalize(),this.basisZ.dot(new et(d[0]-l[0],d[1]-l[1],d[2]-l[2]))<0&&this.basisZ.negate(),this.basisY.crossVectors(this.basisZ,this.basisX).normalize(),this.basisMat.makeBasis(this.basisX,this.basisY,this.basisZ),this.duck.quaternion.setFromRotationMatrix(this.basisMat)}}dispose(){if(this.beadsMesh&&(this.beadsMesh.geometry.dispose(),this.beadsMesh.material.dispose()),this.duck){this.duck.traverse(t=>{t.isMesh&&t.geometry.dispose()});for(const t of this.duckMaterials)t.dispose()}}}function kx(o,t,i,s){for(let l=0;l<o.length;l+=1){const{nodes:u,weights:h,height:d}=o[l];let p=0,m=0,v=0;for(let y=0;y<3;y+=1){const b=u[y]*3,C=h[y];p+=i[b]*C,m+=i[b+1]*C,v+=i[b+2]*C}const g=Math.hypot(p,m,v)||1,x=[p/g,m/g,v/g];for(let y=0;y<3;y+=1){let b=0;for(let C=0;C<3;C+=1)b+=t[u[C]*3+y]*h[C];s[l*3+y]=b+x[y]*d}}}function aR(){const o=document.createElement("canvas");o.width=512,o.height=256;const t=o.getContext("2d");t.clearRect(0,0,512,256),t.fillStyle="rgba(244, 152, 178, 0.72)",t.beginPath(),t.ellipse(142,160,28,13,0,0,Math.PI*2),t.ellipse(370,160,28,13,0,0,Math.PI*2),t.fill(),t.fillStyle="#33293d",t.beginPath(),t.arc(182,128,18,0,Math.PI*2),t.arc(330,128,18,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(176,122,5.5,0,Math.PI*2),t.arc(324,122,5.5,0,Math.PI*2),t.fill(),t.strokeStyle="#33293d",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(234,150),t.quadraticCurveTo(256,174,278,150),t.stroke();const i=new Gl(o);return i.colorSpace=$n,i}class sR{constructor(t,{hasFace:i,mode:s}){if(this.group=new Es,this.faceMesh=void 0,this.faceBindings=[],this.sparkle=void 0,this.sparkleBindings=[],i&&s!=="crispy"){const h=[],d=[];for(let g=0;g<=8;g+=1)for(let x=0;x<=16;x+=1){const y=(x/16-.5)*.92,b=(g/8-.5)*.48-.04;if(this.faceBindings.push({...Zp(t,2,1,y,b),height:.014}),h.push(x/16,g/8),x<16&&g<8){const C=x+g*17;d.push(C,C+1,C+16+1,C+1,C+16+2,C+16+1)}}const p=new Yn;p.setAttribute("position",new Nn(new Float32Array(this.faceBindings.length*3),3)),p.setAttribute("uv",new fn(h,2)),p.setIndex(d);const m=aR(),v=new zl({map:m,transparent:!0,depthWrite:!1,side:Wi,polygonOffset:!0,polygonOffsetFactor:-1});this.faceMesh=new Be(p,v),this.faceMesh.frustumCulled=!1,this.group.add(this.faceMesh)}if(s==="sparkle"||s==="glass"){const u=new Float32Array(1020);let h=29;const d=()=>(h=h*1664525+1013904223>>>0,h/4294967296),p=["#fffef6","#fae090","#e9c4ff","#c4f5ff"];for(let y=0;y<340;y+=1){const b=y%3,C=y%7===0?-1:1;this.sparkleBindings.push({...Zp(t,b,C,d()*1.88-.94,d()*1.88-.94),height:.008}),new oe(p[y%p.length]).toArray(u,y*3)}const m=new Yn;m.setAttribute("position",new Nn(new Float32Array(340*3),3)),m.setAttribute("color",new Nn(u,3));const v=document.createElement("canvas");v.width=32,v.height=32;const g=v.getContext("2d");g.fillStyle="#fff",g.beginPath(),g.moveTo(16,2),g.lineTo(20,12),g.lineTo(30,16),g.lineTo(20,20),g.lineTo(16,30),g.lineTo(12,20),g.lineTo(2,16),g.lineTo(12,12),g.closePath(),g.fill();const x=new Gl(v);this.sparkle=new BE(m,new gS({size:.044,map:x,alphaTest:.12,transparent:!0,vertexColors:!0,sizeAttenuation:!0,depthWrite:!1})),this.sparkle.frustumCulled=!1,this.group.add(this.sparkle)}}update(t,i){if(this.faceMesh){const s=this.faceMesh.geometry.getAttribute("position");kx(this.faceBindings,t,i,s.array),s.needsUpdate=!0}if(this.sparkle){const s=this.sparkle.geometry.getAttribute("position");kx(this.sparkleBindings,t,i,s.array),s.needsUpdate=!0}}dispose(){this.faceMesh&&(this.faceMesh.geometry.dispose(),this.faceMesh.material.map?.dispose(),this.faceMesh.material.dispose()),this.sparkle&&(this.sparkle.geometry.dispose(),this.sparkle.material.map?.dispose(),this.sparkle.material.dispose())}}const er=1/120,As={logicalPoint:[.2,1,.2],normal:[0,1,0],rampSeconds:.85,maximumIntensity:.88,sustainStartSeconds:1,sustainRampSeconds:5};function PS(o){const t=Math.max(0,Math.min(1,(o-As.sustainStartSeconds)/As.sustainRampSeconds));return t*t*(3-2*t)}function IS(o,t=0){const i=Math.max(0,Math.min(1,o/As.rampSeconds));return Math.max(0,Math.min(1,(1-(1-i)**2)*As.maximumIntensity+t))}function rR(o,t){const i=As.logicalPoint;return{point:_m(i[0],i[1],i[2],o.radii,o.shape),normal:As.normal,intensity:IS(t),sustain:PS(t)}}class Xx{constructor(t,i="sugar-cube"){this.spec=t,this.config=Ll(t),this.cage=$3(t,5,i),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=new Float64Array(this.positions.length),this.previousMemory=new Float64Array(this.positions.length),this.plasticMemory=new Float64Array(this.positions.length),this.previousPlasticMemory=new Float64Array(this.positions.length),this.plasticMode=!1,this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=this.edgeTargets.slice(),this.volumeLambda=this.volumeTargets.slice(),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.contact=null,this.time=0,this.safetyBackoffs=0}setMaterial(t){this.spec=t,this.config=Ll(t)}setPlasticMode(t){this.plasticMode=!!t}reset(){this.positions.set(this.cage.rest),this.velocity.fill(0),this.memory.fill(0),this.plasticMemory.fill(0),this.previousPlasticMemory.fill(0),this.contact=null,this.time=0}setContact(t){if(t&&(![...t.point,...t.normal,t.intensity,t.sustain??0].every(Number.isFinite)||Math.hypot(...t.normal)<.5)){this.contact=null;return}if(!t){this.contact=null;return}const i=Math.hypot(...t.normal),s=t.tangent&&t.tangent.every(Number.isFinite)?[...t.tangent]:[0,0,0];this.contact={point:[...t.point],normal:t.normal.map(l=>l/i),tangent:s,intensity:Math.max(0,Math.min(1,t.intensity)),sustain:Math.max(0,Math.min(1,t.sustain??0))}}step(t=er){const{rest:i,inverseMass:s,edges:l,tets:u,volumes:h}=this.cage,d=this.positions,p=this.config;this.previous.set(d),this.previousMemory.set(this.memory),this.previousPlasticMemory.set(this.plasticMemory),this.time+=t;const m=Math.exp(-p.dampingRate*t),v=1-Math.exp(-t/p.creepTau),g=Math.exp(-t/p.recoveryTau),x=1-Math.exp(-t/.14),y=Math.exp(-t/.35);for(let _=0;_<d.length;_+=1){if(this.plasticMode)if(this.contact){const T=d[_]-i[_],O=this.plasticMemory[_]+(.86*T-this.plasticMemory[_])*x;this.plasticMemory[_]=Math.max(-.72,Math.min(.72,O)),this.memory[_]+=(.94*T-this.memory[_])*x}else this.memory[_]=this.plasticMemory[_]+(this.memory[_]-this.plasticMemory[_])*y;else this.contact?this.memory[_]+=(p.memoryFraction*(d[_]-i[_])-this.memory[_])*v:this.memory[_]*=g;this.targets[_]=i[_]+this.memory[_],d[_]+=this.velocity[_]*m*t}for(let _=0;_<this.edgeTargets.length;_+=1){const T=l[_*2]*3,O=l[_*2+1]*3,A=this.targets;this.edgeTargets[_]=Math.hypot(A[T]-A[O],A[T+1]-A[O+1],A[T+2]-A[O+2])}for(let _=0;_<h.length;_+=1){const T=_*4,O=Ul(this.targets,u[T],u[T+1],u[T+2],u[T+3]),A=this.plasticMode?.28:this.spec.compressibility;this.volumeTargets[_]=Math.max(h[_]*.4,h[_]+(O-h[_])*A)}const b=this.contact,C=Math.min(...this.cage.radii);if(b)for(let _=0;_<s.length;_+=1){const T=i[_*3]-b.point[0],O=i[_*3+1]-b.point[1],A=i[_*3+2]-b.point[2],L=T*T+O*O+A*A,P=C*(.65+.48*Math.sqrt(b.intensity))*(1+.22*(b.sustain??0));this.influence[_]=Math.exp(-2.5*L/(P*P))}this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let _=0;_<6;_+=1){this.solveEdges(t),this.solveVolumes(t,!1);const O=1/(1+p.tetherCompliance/(t*t))/6;for(let A=0;A<s.length;A+=1){const L=A*3;if(!s[A]){d[L]=i[L],d[L+1]=i[L+1],d[L+2]=i[L+2];continue}for(let P=0;P<3;P+=1)d[L+P]+=(this.targets[L+P]-d[L+P])*O;if(b&&this.influence[A]>.012){const P=this.influence[A],E=C*.65*b.intensity*P*(1+.95*(b.sustain??0)),R=(d[L]-i[L])*b.normal[0]+(d[L+1]-i[L+1])*b.normal[1]+(d[L+2]-i[L+2])*b.normal[2],G=Math.min(0,-E-R)/(1+p.contactCompliance/(t*t*P));for(let F=0;F<3;F+=1)d[L+F]+=b.normal[F]*G;if(this.plasticMode&&b.tangent){const F=.045*P*(.4+b.intensity);d[L]+=b.tangent[0]*F,d[L+1]+=b.tangent[1]*F*.35,d[L+2]+=b.tangent[2]*F}}d[L+1]=Math.max(.035,d[L+1])}this.solveVolumes(t,!0)}let M=!0;for(let _=0;_<h.length;_+=1){const T=_*4;if(Ul(d,u[T],u[T+1],u[T+2],u[T+3])<h[_]*.17){M=!1;break}}for(let _=0;_<d.length;_+=1)if(!Number.isFinite(d[_])||Math.abs(d[_]-i[_])>2.5){M=!1;break}if(!M)d.set(this.previous),this.velocity.fill(0),this.memory.set(this.previousMemory),this.plasticMemory.set(this.previousPlasticMemory),this.safetyBackoffs+=1;else for(let _=0;_<d.length;_+=1)this.velocity[_]=(d[_]-this.previous[_])/t}solveEdges(t){const{edges:i,inverseMass:s}=this.cage,l=this.positions,u=this.config.edgeCompliance/(t*t);for(let h=0;h<this.edgeTargets.length;h+=1){const d=i[h*2],p=i[h*2+1],m=d*3,v=p*3,g=s[d]+s[p];if(!g)continue;const x=l[m]-l[v],y=l[m+1]-l[v+1],b=l[m+2]-l[v+2],C=Math.hypot(x,y,b);if(C<1e-8)continue;const M=(-(C-this.edgeTargets[h])-u*this.edgeLambda[h])/(g+u);this.edgeLambda[h]+=M;const _=M/C;l[m]+=x*_*s[d],l[m+1]+=y*_*s[d],l[m+2]+=b*_*s[d],l[v]-=x*_*s[p],l[v+1]-=y*_*s[p],l[v+2]-=b*_*s[p]}}solveVolumes(t,i){const{tets:s,volumes:l,inverseMass:u}=this.cage,h=this.positions,d=this.gradient,p=i?0:this.config.volumeCompliance/(t*t);for(let m=0;m<l.length;m+=1){const v=m*4,g=s[v]*3,x=s[v+1]*3,y=s[v+2]*3,b=s[v+3]*3,C=Ul(h,s[v],s[v+1],s[v+2],s[v+3]),M=i?l[m]*.22:this.volumeTargets[m];if(i&&C>=M)continue;const _=h[x]-h[g],T=h[x+1]-h[g+1],O=h[x+2]-h[g+2],A=h[y]-h[g],L=h[y+1]-h[g+1],P=h[y+2]-h[g+2],E=h[b]-h[g],R=h[b+1]-h[g+1],G=h[b+2]-h[g+2],F=1/(6*l[m]);d[3]=(L*G-P*R)*F,d[4]=(P*E-A*G)*F,d[5]=(A*R-L*E)*F,d[6]=(R*O-G*T)*F,d[7]=(G*_-E*O)*F,d[8]=(E*T-R*_)*F,d[9]=(T*P-O*L)*F,d[10]=(O*A-_*P)*F,d[11]=(_*L-T*A)*F;for(let z=0;z<3;z+=1)d[z]=-d[3+z]-d[6+z]-d[9+z];let V=p;for(let z=0;z<4;z+=1)for(let K=0;K<3;K+=1)V+=u[s[v+z]]*d[z*3+K]**2;if(V<1e-12)continue;const J=i?0:this.volumeLambda[m],k=(-(C-M)/l[m]-p*J)/V;i||(this.volumeLambda[m]+=k);for(let z=0;z<4;z+=1)for(let K=0;K<3;K+=1)h[s[v+z]*3+K]+=u[s[v+z]]*k*d[z*3+K]}}maxDisplacement(){let t=0;for(let i=0;i<this.positions.length;i+=3){const s=Math.hypot(this.positions[i]-this.targets[i],this.positions[i+1]-this.targets[i+1],this.positions[i+2]-this.targets[i+2]),l=this.plasticMode?Math.hypot(this.memory[i]-this.plasticMemory[i],this.memory[i+1]-this.plasticMemory[i+1],this.memory[i+2]-this.plasticMemory[i+2]):Math.hypot(this.memory[i],this.memory[i+1],this.memory[i+2]);t=Math.max(t,s,l)}return t}}class oR{constructor(){this.accumulator=0,this.droppedSeconds=0}advance(t,i){if(!Number.isFinite(t)||t<0)return 0;if(t>.25)return this.accumulator=0,this.droppedSeconds+=t,0;this.accumulator+=t;let s=0;for(;this.accumulator+1e-10>=er&&s<8;)i(),this.accumulator-=er,s+=1;return this.accumulator>=er&&(this.droppedSeconds+=this.accumulator,this.accumulator=0),s}pause(){this.accumulator=0}}function lR(){const o=document.createElement("canvas");o.width=1024,o.height=1024;const t=o.getContext("2d"),i=t.createRadialGradient(512,512,40,512,512,500);i.addColorStop(0,"#ffffff"),i.addColorStop(.72,"#f4f6fa"),i.addColorStop(1,"#e8edf5"),t.fillStyle=i,t.fillRect(0,0,1024,1024),t.strokeStyle="rgba(120, 134, 160, 0.16)",t.lineWidth=2;for(const l of[160,290,410,492])t.beginPath(),t.arc(512,512,l,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(120, 134, 160, 0.1)",t.lineWidth=1.5,t.beginPath(),t.moveTo(512,24),t.lineTo(512,1e3),t.moveTo(24,512),t.lineTo(1e3,512),t.stroke();const s=new Gl(o);return s.colorSpace=$n,s}class cR{constructor(t,i,s="crispy",l="beads",u=()=>{}){this.canvas=t,this.onState=u,this.soundFeedback=void 0,this.onCrack=void 0,this.onMergedChange=void 0,this.disposed=!1,this.environment=void 0,this.clayBumpTexture=void 0,this.surfaceFX=void 0,this.crispyShell=void 0,this.innerCharms=void 0,this.clock=new oR,this.raycaster=new $E,this.angle=.38,this.isDark=!1,this.item=i,this.mode=s,this.inclusion=l,this.spec={...R1,color:i.color},this.held=!1,this.keyboard=!1,this.pressStart=0,this.startY=0,this.currentY=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.pointerNormal=[0,1,0],this.targetNormal=[0,1,0],this.haloEmbedding=null,this.pointer={active:!1,pressure:0},this.scene=new hS,this.camera=new Ui(36,1,.1,40),this.body=new Xx(this.spec,i.shape),this.body.setPlasticMode(s==="crispy"),this.surface=Gx(this.body.cage,30),this.geometry=this.makeGeometry(),this.visibleProbe=Vx(this.surface,As.logicalPoint),this.renderer=new Y3({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dl,this.renderer.outputColorSpace=$n,this.renderer.toneMapping=jp,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.mesh=new Be(this.geometry,new tr({color:this.spec.color,roughness:Ll(this.spec).roughness,metalness:0})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.addLightsAndFloor(),this.rebuildCrispyShell(),this.rebuildInnerCharms(),this.rebuildSurfaceFX(),this.updateMaterial(),this.updateCamera(),this.refreshSurface(0)}addLightsAndFloor(){this.scene.add(new ZE("#fff9f1","#8594b3",1.05));const t=new np("#fff5e8",3);t.position.set(-3.8,4.8,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-4,t.shadow.camera.right=4,t.shadow.camera.top=4,t.shadow.camera.bottom=-4,t.shadow.bias=-2e-4,t.shadow.normalBias=.02,t.shadow.radius=3,this.scene.add(t);const i=new np("#e5eeff",.65);i.position.set(3,2.5,4),this.scene.add(i);const s=new np("#ece8ff",.9);s.position.set(1,4,-4),this.scene.add(s),this.shadowFloor=new Be(new xo(200,200),new zE({color:"#324c83",opacity:.1})),this.shadowFloor.rotation.x=-Math.PI/2,this.shadowFloor.receiveShadow=!0,this.scene.add(this.shadowFloor);const l=document.createElement("canvas");l.width=128,l.height=128;const u=l.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(49,68,113,.22)"),h.addColorStop(.5,"rgba(49,68,113,.12)"),h.addColorStop(1,"rgba(49,68,113,0)"),u.fillStyle=h,u.fillRect(0,0,128,128);const d=new Gl(l);this.contactShadow=new Be(new xo(3.5,3.5),new zl({map:d,transparent:!0,depthWrite:!1})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.scene.add(this.contactShadow),this.glassPlinth=new Be(new hm(3,64),new Zu({map:lR(),roughness:.92})),this.glassPlinth.rotation.x=-Math.PI/2,this.glassPlinth.position.y=.018,this.glassPlinth.visible=!1,this.glassPlinth.receiveShadow=!0,this.scene.add(this.glassPlinth),this.halo=new Be(new pm(.18,.19,48,1,Math.PI*.15,Math.PI*1.7),new zl({color:"#ffffff",transparent:!0,opacity:.55,side:Wi,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=3,this.scene.add(this.halo)}makeGeometry(){const t=new Yn;t.setAttribute("position",new Nn(this.surface.rest.slice(),3));const i=new Float32Array(this.surface.rest.length).fill(1);t.setAttribute("color",new Nn(i,3));const s=this.surface.rest.length/3,l=new Float32Array(s*2);for(let u=0;u<s;u+=1){const h=this.surface.logical[u*3],d=this.surface.logical[u*3+1],p=this.surface.logical[u*3+2];l[u*2]=(Math.atan2(p,h)/(2*Math.PI)+.5)*4,l[u*2+1]=(d+1)/2*4}return t.setAttribute("uv",new Nn(l,2)),t.setIndex(new Nn(this.surface.indices,1)),t.computeVertexNormals(),this.referenceNormals=t.getAttribute("normal").array.slice(),t.computeBoundingSphere(),t}ensureClayBumpTexture(){if(this.clayBumpTexture)return this.clayBumpTexture;const t=document.createElement("canvas");t.width=256,t.height=256;const i=t.getContext("2d"),s=i.createImageData(256,256);let l=7919;for(let h=0;h<s.data.length;h+=4){l=l*1664525+1013904223>>>0;const d=105+(l>>>24)*.45;s.data[h]=d,s.data[h+1]=d,s.data[h+2]=d,s.data[h+3]=255}i.putImageData(s,0,0);const u=new Gl(t);return u.wrapS=Il,u.wrapT=Il,this.clayBumpTexture=u,u}updateCamera(){const t=this.body.cage.radii[1]*.95,s=this.item.shape==="kitty-paw"?3.15:4.3;this.camera.position.set(Math.sin(this.angle)*5.3,t+(s-t),Math.cos(this.angle)*5.3),this.camera.lookAt(0,t,0),this.camera.updateMatrixWorld()}resize(t,i){!t||!i||(this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.updateCamera())}setTheme(t){this.isDark=t,this.shadowFloor.material.opacity=t?.28:.1,this.contactShadow.material.opacity=t?.45:1}setConfig(t,i,s){const l=this.item.shape!==t.shape,u=this.mode!==i,h=this.inclusion!==s,d=l||this.item.hasFace!==t.hasFace||u;this.item=t,this.mode=i,this.inclusion=s,this.spec={...this.spec,color:t.color},l?this.rebuildBody():(this.body.setMaterial(this.spec),this.body.setPlasticMode(i==="crispy"),u&&(this.body.reset(),this.rebuildCrispyShell()),h&&this.rebuildInnerCharms(),d&&this.rebuildSurfaceFX()),this.updateMaterial(),this.refreshSurface(0)}rebuildBody(){const t=new Xx(this.spec,this.item.shape);t.setPlasticMode(this.mode==="crispy");const i=Gx(t.cage,30),s=this.geometry;this.pointerUp(),this.body=t,this.surface=i,this.geometry=this.makeGeometry(),this.mesh.geometry=this.geometry,s.dispose(),this.clock.pause(),this.visibleProbe=Vx(this.surface,As.logicalPoint),this.updateCamera(),this.rebuildCrispyShell(),this.rebuildInnerCharms(),this.rebuildSurfaceFX()}rebuildInnerCharms(){this.innerCharms&&(this.scene.remove(this.innerCharms.group),this.innerCharms.dispose(),this.innerCharms=void 0),this.inclusion!=="none"&&(this.innerCharms=new iR(this.body.cage,this.inclusion,this.ensureEnvironment()),this.scene.add(this.innerCharms.group),this.innerCharms.update(this.body.positions,0,null))}rebuildCrispyShell(){this.crispyShell&&(this.scene.remove(this.crispyShell.group),this.crispyShell.dispose(),this.crispyShell=void 0),this.mode==="crispy"&&(this.crispyShell=new Q3(this.surface,this.item.crispyShellColor??this.item.color,this.item.crispyDoughColor??"#d6f5ff",this.item.crispyFractureColor),this.scene.add(this.crispyShell.group))}rebuildSurfaceFX(){this.surfaceFX&&(this.scene.remove(this.surfaceFX.group),this.surfaceFX.dispose(),this.surfaceFX=void 0),this.mode!=="crispy"&&(this.surfaceFX=new sR(this.surface,{hasFace:this.item.hasFace,mode:this.mode}),this.scene.add(this.surfaceFX.group),this.surfaceFX.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array))}ensureEnvironment(){if(!this.environment){const t=new Vl(this.renderer),i=new Z3;this.environment=t.fromScene(i,.04),i.dispose(),t.dispose()}return this.environment.texture}updateMaterial(){const t=this.mesh.material,i=this.mode==="crispy",s=this.mode==="glass",l=this.mode==="sparkle",u=this.inclusion!=="none";if(i)this.mesh.receiveShadow=!1,t.color.set("#ffffff"),t.vertexColors=!0,t.emissive.set(this.item.crispyDoughColor??"#d6f5ff"),t.emissiveIntensity=.16,t.roughness=u?.42:.9,t.bumpMap=this.ensureClayBumpTexture(),t.bumpScale=u?.008:.014,t.transmission=u?.46:0,t.ior=1.36,t.thickness=.6,t.attenuationColor.set(this.item.crispyDoughColor??"#d6f5ff"),t.attenuationDistance=u?2.4:1/0,t.clearcoat=0,t.clearcoatRoughness=.8,t.envMap=u?this.ensureEnvironment():null,t.envMapIntensity=u?.55:.18;else{this.mesh.receiveShadow=!0,t.vertexColors=!1,t.emissive.set("#000000"),t.emissiveIntensity=0,t.bumpMap=null,t.color.set(this.spec.color);const h=l&&u;t.roughness=s?.09:h?.22:l?.4:Ll(this.spec).roughness,t.transmission=s?.91:h?.62:0,t.ior=1.38,t.thickness=s?.9:.65,t.attenuationColor.set(this.spec.color),t.attenuationDistance=s?2.8:h?2.2:1/0,t.clearcoat=s?1:l?.45:0,t.clearcoatRoughness=.12,t.envMapIntensity=s?1.1:h?.7:.25,t.envMap=s||h?this.ensureEnvironment():null}t.needsUpdate=!0,this.glassPlinth.visible=s}rotate(){this.pointerUp(),this.angle+=Math.PI/2,this.updateCamera()}reset(){this.pointerUp(),this.body.reset(),this.crispyShell?.reset(),this.innerCharms?.reset(),this.clock.pause(),this.refreshSurface(0),this.onState("idle")}hit(t,i){const s=this.canvas.getBoundingClientRect();this.raycaster.setFromCamera(new xe((t-s.left)/Math.max(s.width,1)*2-1,1-(i-s.top)/Math.max(s.height,1)*2),this.camera);const l=this.raycaster.intersectObject(this.mesh,!1)[0];if(!l?.face)return null;const u=this.geometry.getAttribute("position"),{a:h,b:d,c:p}=l.face,m=new et().fromBufferAttribute(u,h),v=new et().fromBufferAttribute(u,d),g=new et().fromBufferAttribute(u,p),x=Li.getBarycoord(l.point,m,v,g,new et);if(!x)return null;const y=[0,0,0];for(let M=0;M<3;M+=1)y[M]=this.surface.rest[h*3+M]*x.x+this.surface.rest[d*3+M]*x.y+this.surface.rest[p*3+M]*x.z;const b=new Nn(this.referenceNormals,3),C=new et().fromBufferAttribute(b,h).multiplyScalar(x.x).addScaledVector(new et().fromBufferAttribute(b,d),x.y).addScaledVector(new et().fromBufferAttribute(b,p),x.z).normalize();return{ref:y,normal:C.toArray(),world:l.point.clone(),embedding:{nodes:[h,d,p],weights:[x.x,x.y,x.z]}}}moveHalo(t,i){this.halo.visible=!0;const s=this.crispyShell?.072:.022;this.halo.position.copy(t).addScaledVector(new et(...i),s),this.halo.quaternion.setFromUnitVectors(new et(0,0,1),new et(...i))}pointerDown(t,i){const s=this.hit(t,i);return s?(this.held=!0,this.keyboard=!1,this.pointer.active=!0,this.pressStart=this.body.time,this.startY=i,this.currentY=i,this.pointerPoint=s.ref,this.lastHitWorld=s.world.clone(),this.dragTangent=[0,0,0],this.pointerNormal=s.normal,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,s.normal),this.onState("pressing"),!0):!1}pointerMove(t,i){if(!this.held||this.keyboard)return;this.currentY=i;const s=this.hit(t,i);if(s){if(this.lastHitWorld){const l=s.world.x-this.lastHitWorld.x,u=s.world.y-this.lastHitWorld.y,h=s.world.z-this.lastHitWorld.z,d=this.pointerNormal,p=l*d[0]+u*d[1]+h*d[2],m=Math.max(-.5,Math.min(.5,(l-p*d[0])*6)),v=Math.max(-.5,Math.min(.5,(u-p*d[1])*6)),g=Math.max(-.5,Math.min(.5,(h-p*d[2])*6));this.dragTangent=[this.dragTangent[0]*.45+m*.55,this.dragTangent[1]*.45+v*.55,this.dragTangent[2]*.45+g*.55]}this.lastHitWorld=s.world.clone(),this.pointerPoint=s.ref,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,this.pointerNormal)}}beginStandardPress(){this.held=!0,this.keyboard=!0,this.pointer.active=!0,this.pressStart=this.body.time,this.haloEmbedding=this.visibleProbe,this.onState("pressing")}pointerUp(){this.held=!1,this.keyboard=!1,this.pointer.active=!1,this.pointer.pressure=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.body.setContact(null),this.halo.visible=!1,this.haloEmbedding=null,this.onState("released")}getBeadContactInfo(){return!this.held||!this.body.contact?null:{active:!0,world:this.lastHitWorld?[this.lastHitWorld.x,this.lastHitWorld.y,this.lastHitWorld.z]:this.body.contact.point,normal:this.body.contact.normal,intensity:this.body.contact.intensity,tangent:this.dragTangent}}refreshSurface(t=1/60){const i=this.geometry.getAttribute("position");tR(this.body.cage,this.body.positions,this.surface,i.array),i.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere();const s=this.geometry.getAttribute("normal").array,l=this.geometry.getAttribute("color");this.crispyShell&&(this.crispyShell.update(i.array,s,l.array,t),l.needsUpdate=!0),this.innerCharms?.update(this.body.positions,t,this.getBeadContactInfo()),this.surfaceFX?.update(i.array,s)}update(t){const i=Number.isFinite(t)?Math.min(.05,Math.max(0,t)):er,s=this.held||this.body.maxDisplacement()>1e-5;let l=0;s?(this.clock.advance(t,()=>{if(this.held){const h=this.body.time-this.pressStart;if(this.keyboard)this.body.setContact(rR(this.body.cage,h));else if(this.pointerPoint){const d=1-Math.exp(-er/.12),p=this.pointerNormal.map((v,g)=>v+(this.targetNormal[g]-v)*d),m=Math.hypot(...p)||1;this.pointerNormal=p.map(v=>v/m),this.body.setContact({point:this.pointerPoint,normal:this.pointerNormal,tangent:this.dragTangent,intensity:IS(h,(this.currentY-this.startY)/220),sustain:PS(h)})}}if(this.dragTangent[0]*=.92,this.dragTangent[1]*=.92,this.dragTangent[2]*=.92,this.body.step(),this.crispyShell&&this.body.contact){const h=this.crispyShell.applyContact(this.body.contact.point,this.body.contact.normal,this.body.contact.intensity,er,this.dragTangent);l+=h.newlyCrackedCount,this.onMergedChange?.(h.mergedRatio)}}),this.refreshSurface(i)):this.clock.pause(),s||(this.crispyShell&&this.crispyShell.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array,null,i),this.innerCharms&&this.innerCharms.update(this.body.positions,i,null)),l>0&&this.onCrack?.(l);const u=this.body.contact?.intensity??0;if(this.pointer.pressure=u,this.soundFeedback?.(u),this.haloEmbedding){const h=new et,d=new et,p=this.geometry.getAttribute("position"),m=this.geometry.getAttribute("normal");for(let v=0;v<3;v+=1)h.addScaledVector(new et().fromBufferAttribute(p,this.haloEmbedding.nodes[v]),this.haloEmbedding.weights[v]),d.addScaledVector(new et().fromBufferAttribute(m,this.haloEmbedding.nodes[v]),this.haloEmbedding.weights[v]);this.moveHalo(h,d.normalize().toArray())}this.renderer.render(this.scene,this.camera),!this.held&&this.body.maxDisplacement()<.009&&this.onState("idle")}dispose(){this.disposed=!0,this.crispyShell?.dispose(),this.innerCharms?.dispose(),this.clayBumpTexture?.dispose(),this.surfaceFX?.dispose(),this.environment?.dispose(),this.shadowFloor.geometry.dispose(),this.shadowFloor.material.dispose(),this.contactShadow.geometry.dispose(),this.contactShadow.material.map?.dispose(),this.contactShadow.material.dispose(),this.glassPlinth.geometry.dispose(),this.glassPlinth.material.map?.dispose(),this.glassPlinth.material.dispose(),this.halo.geometry.dispose(),this.halo.material.dispose(),this.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}function uR({id:o}){return o==="sugar-cube"?Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsxs("defs",{children:[Mt.jsxs("linearGradient",{id:"g-cube-top",x1:"0",y1:"0",x2:"1",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#baf1fc"}),Mt.jsx("stop",{offset:"100%",stopColor:"#7ad9ec"})]}),Mt.jsxs("linearGradient",{id:"g-cube-left",x1:"0",y1:"0",x2:"0",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#65cce2"}),Mt.jsx("stop",{offset:"100%",stopColor:"#41acc5"})]}),Mt.jsxs("linearGradient",{id:"g-cube-right",x1:"0",y1:"0",x2:"1",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#47b3cc"}),Mt.jsx("stop",{offset:"100%",stopColor:"#2e8fa8"})]})]}),Mt.jsx("ellipse",{cx:"32",cy:"42",rx:"19",ry:"4",fill:"rgba(40,35,55,0.11)"}),Mt.jsx("path",{d:"M13 17 Q32 7 51 17 Q53 18 52 20 L34 28 Q32 29 30 28 L12 20 Q11 18 13 17 Z",fill:"url(#g-cube-top)"}),Mt.jsx("path",{d:"M12 19.5 L31 28.2 L31 41.5 Q31 42.5 29.5 42 L13.5 34.5 Q12 33.5 12 31.5 Z",fill:"url(#g-cube-left)"}),Mt.jsx("path",{d:"M52 19.5 L31 28.2 L31 41.5 Q31 42.5 32.5 42 L50.5 34.5 Q52 33.5 52 31.5 Z",fill:"url(#g-cube-right)"}),Mt.jsx("path",{d:"M21 15 Q31 11 40 15",fill:"none",stroke:"#ffffff",strokeWidth:"2.2",strokeLinecap:"round",opacity:"0.78"}),Mt.jsx("path",{d:"M31 28 L35 23 L41 21",fill:"none",stroke:"#eefcff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.9"})]}):o==="berry-drop"?Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsx("defs",{children:Mt.jsxs("radialGradient",{id:"g-drop",cx:"38%",cy:"34%",r:"68%",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#ffb7c9"}),Mt.jsx("stop",{offset:"48%",stopColor:"#f27a96"}),Mt.jsx("stop",{offset:"100%",stopColor:"#c94b6b"})]})}),Mt.jsx("ellipse",{cx:"32",cy:"42.5",rx:"15",ry:"3.6",fill:"rgba(40,35,55,0.12)"}),Mt.jsx("path",{d:"M32 5 C28 13 16 21 16 30.5 C16 38.5 23 42.5 32 42.5 C41 42.5 48 38.5 48 30.5 C48 21 36 13 32 5 Z",fill:"url(#g-drop)"}),Mt.jsx("path",{d:"M24.5 23.5 C21.5 28.5 22.5 34 26.5 36.2",fill:"none",stroke:"#fff3f7",strokeWidth:"3.2",strokeLinecap:"round",opacity:"0.82"}),Mt.jsx("circle",{cx:"27.5",cy:"18.5",r:"2",fill:"#ffffff",opacity:"0.75"})]}):o==="cheese-wedge"?Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsxs("defs",{children:[Mt.jsxs("linearGradient",{id:"g-ch-top",x1:"0",y1:"0",x2:"1",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#ffec99"}),Mt.jsx("stop",{offset:"100%",stopColor:"#f5c542"})]}),Mt.jsxs("linearGradient",{id:"g-ch-front",x1:"0",y1:"0",x2:"0",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#f2aa24"}),Mt.jsx("stop",{offset:"100%",stopColor:"#d48011"})]})]}),Mt.jsx("ellipse",{cx:"34",cy:"41.5",rx:"22",ry:"4",fill:"rgba(40,35,55,0.11)"}),Mt.jsx("path",{d:"M9 24 L37 9 L55 21 L55 37 L9 39 Z",fill:"url(#g-ch-front)",stroke:"#c7750e",strokeWidth:"0.6",strokeLinejoin:"round"}),Mt.jsx("path",{d:"M9 24 L37 9 L55 21 L9 24 Z",fill:"url(#g-ch-top)"}),Mt.jsx("path",{d:"M10.5 23.9 L53.5 21.1",fill:"none",stroke:"#fff5cc",strokeWidth:"1.5",strokeLinecap:"round",opacity:"0.85"}),Mt.jsx("ellipse",{cx:"35",cy:"17.5",rx:"4.6",ry:"2.2",transform:"rotate(-10 35 17.5)",fill:"#d68b19"}),Mt.jsx("ellipse",{cx:"35.3",cy:"17.9",rx:"3.5",ry:"1.4",transform:"rotate(-10 35.3 17.9)",fill:"#e8a42b"}),Mt.jsx("circle",{cx:"21.5",cy:"31",r:"4.2",fill:"#ba6a0c"}),Mt.jsx("circle",{cx:"22.1",cy:"31.7",r:"3.4",fill:"#d98718"}),Mt.jsx("circle",{cx:"38.5",cy:"30",r:"5",fill:"#ba6a0c"}),Mt.jsx("circle",{cx:"39.2",cy:"30.8",r:"4.1",fill:"#d98718"}),Mt.jsx("circle",{cx:"49",cy:"27.5",r:"2.4",fill:"#ba6a0c"}),Mt.jsx("circle",{cx:"49.4",cy:"27.9",r:"1.9",fill:"#d98718"})]}):o==="caramel-pudding"?Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsxs("defs",{children:[Mt.jsxs("linearGradient",{id:"g-pud-body",x1:"0",y1:"0",x2:"1",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#fff0a8"}),Mt.jsx("stop",{offset:"60%",stopColor:"#f5c95d"}),Mt.jsx("stop",{offset:"100%",stopColor:"#dfa436"})]}),Mt.jsxs("linearGradient",{id:"g-pud-top",x1:"0",y1:"0",x2:"0",y2:"1",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#d97a2b"}),Mt.jsx("stop",{offset:"100%",stopColor:"#9e4914"})]})]}),Mt.jsx("ellipse",{cx:"32",cy:"41.5",rx:"20",ry:"4",fill:"rgba(40,35,55,0.11)"}),Mt.jsx("path",{d:"M13 36.5 L18.5 16 Q32 10 45.5 16 L51 36.5 Q32 43.5 13 36.5 Z",fill:"url(#g-pud-body)"}),Mt.jsx("path",{d:"M18.2 17.5 C19.5 10.5 44.5 10.5 45.8 17.5 C44 21.5 40 18.5 37.5 21.5 C34.5 24.2 31.5 19.5 28.5 22 C25.5 24 22.5 19.5 19.8 21 C18.5 20 18 19 18.2 17.5 Z",fill:"url(#g-pud-top)"}),Mt.jsx("ellipse",{cx:"28.5",cy:"14.5",rx:"6.5",ry:"2.2",fill:"#ffe1b0",opacity:"0.65"})]}):o==="kitty-paw"?Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsx("defs",{children:Mt.jsxs("radialGradient",{id:"g-paw-base",cx:"42%",cy:"32%",r:"70%",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#ffdbe5"}),Mt.jsx("stop",{offset:"65%",stopColor:"#f4acc0"}),Mt.jsx("stop",{offset:"100%",stopColor:"#da7e98"})]})}),Mt.jsx("ellipse",{cx:"32",cy:"42",rx:"18",ry:"3.8",fill:"rgba(40,35,55,0.11)"}),Mt.jsx("ellipse",{cx:"16.5",cy:"21",rx:"5.6",ry:"6.8",transform:"rotate(-18 16.5 21)",fill:"url(#g-paw-base)"}),Mt.jsx("ellipse",{cx:"26.5",cy:"14",rx:"5.8",ry:"7.2",transform:"rotate(-7 26.5 14)",fill:"url(#g-paw-base)"}),Mt.jsx("ellipse",{cx:"37.5",cy:"14",rx:"5.8",ry:"7.2",transform:"rotate(7 37.5 14)",fill:"url(#g-paw-base)"}),Mt.jsx("ellipse",{cx:"47.5",cy:"21",rx:"5.6",ry:"6.8",transform:"rotate(18 47.5 21)",fill:"url(#g-paw-base)"}),Mt.jsx("path",{d:"M16 32 C16 23 24 20 32 20 C40 20 48 23 48 32 C48 39.5 41 42 32 42 C23 42 16 39.5 16 32 Z",fill:"url(#g-paw-base)"}),Mt.jsx("ellipse",{cx:"16.8",cy:"21.5",rx:"3",ry:"3.8",transform:"rotate(-18 16.8 21.5)",fill:"#ff85a6",opacity:"0.72"}),Mt.jsx("ellipse",{cx:"26.6",cy:"14.6",rx:"3.1",ry:"4",transform:"rotate(-7 26.6 14.6)",fill:"#ff85a6",opacity:"0.72"}),Mt.jsx("ellipse",{cx:"37.4",cy:"14.6",rx:"3.1",ry:"4",transform:"rotate(7 37.4 14.6)",fill:"#ff85a6",opacity:"0.72"}),Mt.jsx("ellipse",{cx:"47.2",cy:"21.5",rx:"3",ry:"3.8",transform:"rotate(18 47.2 21.5)",fill:"#ff85a6",opacity:"0.72"}),Mt.jsx("path",{d:"M23.5 33.5 C23.5 28.5 27.5 26 32 26 C36.5 26 40.5 28.5 40.5 33.5 C40.5 37 36.8 38.2 32 37.4 C27.2 38.2 23.5 37 23.5 33.5 Z",fill:"#ff85a6",opacity:"0.78"}),Mt.jsx("ellipse",{cx:"29",cy:"29.5",rx:"3.5",ry:"1.4",fill:"#ffffff",opacity:"0.55"})]}):Mt.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[Mt.jsx("defs",{children:Mt.jsxs("radialGradient",{id:"g-taro",cx:"38%",cy:"30%",r:"68%",children:[Mt.jsx("stop",{offset:"0%",stopColor:"#d6c8ff"}),Mt.jsx("stop",{offset:"52%",stopColor:"#a388f0"}),Mt.jsx("stop",{offset:"100%",stopColor:"#7758cc"})]})}),Mt.jsx("ellipse",{cx:"32",cy:"41.5",rx:"20",ry:"4",fill:"rgba(40,35,55,0.12)"}),Mt.jsx("ellipse",{cx:"32",cy:"26.5",rx:"22",ry:"15.5",fill:"url(#g-taro)"}),Mt.jsx("ellipse",{cx:"25",cy:"18",rx:"9",ry:"3.8",transform:"rotate(-12 25 18)",fill:"#ffffff",opacity:"0.5"}),Mt.jsx("ellipse",{cx:"20.5",cy:"29.5",rx:"3.2",ry:"1.5",fill:"#f79cb8",opacity:"0.75"}),Mt.jsx("ellipse",{cx:"43.5",cy:"29.5",rx:"3.2",ry:"1.5",fill:"#f79cb8",opacity:"0.75"}),Mt.jsx("circle",{cx:"25",cy:"27",r:"2.1",fill:"#2e233b"}),Mt.jsx("circle",{cx:"39",cy:"27",r:"2.1",fill:"#2e233b"}),Mt.jsx("circle",{cx:"24.3",cy:"26.3",r:"0.7",fill:"#ffffff"}),Mt.jsx("circle",{cx:"38.3",cy:"26.3",r:"0.7",fill:"#ffffff"}),Mt.jsx("path",{d:"M29.2 30 Q32 33 34.8 30",fill:"none",stroke:"#2e233b",strokeWidth:"1.8",strokeLinecap:"round"})]})}function Rl({name:o}){const t={moon:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",sun:"M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",volume:"M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",mute:"M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",fullscreen:"M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",reset:"M4 10a8 8 0 1 1 2 7M4 4v6h6",rotate:"M19 9c-1-3-13-3-14 0s12 6 14 2M16 7l3 2-3 3M5 15v2c0 4 14 4 14 0v-2"};return Mt.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:Mt.jsx("path",{d:t[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}function fR(){const[o,t]=mn.useState(fu[0].id),[i,s]=mn.useState("crispy"),[l,u]=mn.useState("beads"),[h,d]=mn.useState("idle"),[p,m]=mn.useState(!1),[v,g]=mn.useState(!0),x=mn.useRef(null),y=mn.useRef(null),b=mn.useRef(null),C=mn.useRef(null),M=mn.useRef(v),_=mn.useRef(!1),T=mn.useRef(null),O=fu.find(k=>k.id===o)??fu[0];mn.useEffect(()=>{M.current=v,C.current&&(v||(C.current.disable(),b.current&&(b.current.soundFeedback=void 0,b.current.onCrack=void 0)))},[v]);const A=mn.useCallback(async()=>{if(!M.current)return;C.current||(C.current=new C1);const k=C.current;k.setMode(i),k.resume(),k.enabled?b.current&&!b.current.soundFeedback&&(b.current.soundFeedback=z=>k.update(z),b.current.onCrack=z=>k.triggerCrack(z),b.current.onMergedChange=z=>k.setMergedRatio(z)):await k.enable()&&b.current&&(b.current.soundFeedback=K=>k.update(K),b.current.onCrack=K=>k.triggerCrack(K),b.current.onMergedChange=K=>k.setMergedRatio(K))},[i]),L=k=>{k.button!==0||(A(),!b.current?.pointerDown(k.clientX,k.clientY))||(T.current=k.pointerId,k.currentTarget.setPointerCapture(k.pointerId),_.current=!0)},P=k=>{!_.current||T.current!==k.pointerId||b.current?.pointerMove(k.clientX,k.clientY)},E=k=>{T.current===k.pointerId&&(T.current=null,_.current=!1,b.current?.pointerUp())},R=k=>{(k.key===" "||k.key==="Enter")&&!k.repeat&&!_.current?(k.preventDefault(),A(),_.current=!0,b.current?.beginStandardPress()):k.key==="Escape"&&b.current?.reset()},G=k=>{(k.key===" "||k.key==="Enter")&&(k.preventDefault(),_.current=!1,b.current?.pointerUp())},F=mn.useCallback(()=>{_.current=!1,T.current=null,b.current?.reset()},[]),V=mn.useCallback(()=>{b.current?.rotate()},[]),J=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return mn.useEffect(()=>{const k=y.current,z=x.current;if(!k||!z)return;const K=new cR(k,O,i,l,d);K.setTheme(p),b.current=K;const Y=()=>{const Tt=z.getBoundingClientRect();K.resize(Tt.width,Tt.height)},X=new ResizeObserver(Y);X.observe(z),Y();let ct,nt=performance.now();const ut=Tt=>{const Ct=(Tt-nt)/1e3;nt=Tt,K.update(Ct),ct=requestAnimationFrame(ut)};ct=requestAnimationFrame(ut);const xt=()=>{document.hidden&&(C.current?.quiet(),K.pointerUp())};return document.addEventListener("visibilitychange",xt),()=>{cancelAnimationFrame(ct),X.disconnect(),document.removeEventListener("visibilitychange",xt),C.current?.quiet(),K.dispose(),b.current===K&&(b.current=null)}},[]),mn.useEffect(()=>{b.current?.setConfig(O,i,l),C.current?.setMode(i)},[O,i,l]),mn.useEffect(()=>{b.current?.setTheme(p)},[p]),Mt.jsxs("main",{className:`app-shell ${p?"is-dark":""}`,children:[Mt.jsx("section",{ref:x,className:`stage-shell status-${h}`,children:Mt.jsx("canvas",{ref:y,className:"stage-surface simulation-canvas",role:"application",tabIndex:"0","aria-label":`${O.name} (${i}) — 按住或拖动捏捏`,onPointerDown:L,onPointerMove:P,onPointerUp:E,onPointerCancel:E,onKeyDown:R,onKeyUp:G})}),Mt.jsxs("nav",{className:"options-bar","aria-label":"造型与材质选择",children:[Mt.jsx("div",{className:"shape-picker",role:"group","aria-label":"选择造型",children:fu.map(k=>Mt.jsxs("button",{className:`shape-option ${k.id===o?"is-selected":""}`,type:"button",onClick:()=>t(k.id),title:k.note,"aria-pressed":k.id===o,children:[Mt.jsx(uR,{id:k.id}),Mt.jsx("span",{className:"shape-name",children:k.name})]},k.id))}),Mt.jsx("div",{className:"finish-picker",role:"group","aria-label":"选择材质形态",children:T1.map(k=>Mt.jsx("button",{type:"button",className:`finish-option ${i===k.id?"is-selected":""}`,onClick:()=>s(k.id),"aria-pressed":i===k.id,children:k.label},k.id))}),Mt.jsx("div",{className:"finish-picker inclusion-picker",role:"group","aria-label":"选择内部夹心",children:A1.map(k=>Mt.jsx("button",{type:"button",className:`finish-option ${l===k.id?"is-selected":""}`,onClick:()=>u(k.id),"aria-pressed":l===k.id,children:k.label},k.id))}),Mt.jsxs("div",{className:"option-actions",children:[Mt.jsx("button",{className:"icon-button",type:"button",onClick:V,"aria-label":"旋转视角",title:"旋转",children:Mt.jsx(Rl,{name:"rotate"})}),Mt.jsx("button",{className:"icon-button",type:"button",onClick:()=>m(k=>!k),"aria-label":"切换明暗主题","aria-pressed":p,title:"主题",children:Mt.jsx(Rl,{name:p?"sun":"moon"})}),Mt.jsx("button",{className:"icon-button",type:"button",onClick:()=>g(k=>!k),"aria-label":"切换音效","aria-pressed":v,title:"音效",children:Mt.jsx(Rl,{name:v?"volume":"mute"})}),Mt.jsx("button",{className:"icon-button",type:"button",onClick:F,"aria-label":"复原造型",title:"复原",children:Mt.jsx(Rl,{name:"reset"})}),Mt.jsx("button",{className:"icon-button",type:"button",onClick:J,"aria-label":"全屏显示",title:"全屏",children:Mt.jsx(Rl,{name:"fullscreen"})})]})]})]})}b1.createRoot(document.getElementById("root")).render(Mt.jsx(mn.StrictMode,{children:Mt.jsx(fR,{})}));
