(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var vd={exports:{}},pl={};var Sv;function fE(){if(Sv)return pl;Sv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return pl.Fragment=t,pl.jsx=i,pl.jsxs=i,pl}var xv;function hE(){return xv||(xv=1,vd.exports=fE()),vd.exports}var he=hE(),Sd={exports:{}},oe={};var Mv;function dE(){if(Mv)return oe;Mv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,_={};function b(U,Z,pt){this.props=U,this.context=Z,this.refs=_,this.updater=pt||N}b.prototype.isReactComponent={},b.prototype.setState=function(U,Z){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Z,"setState")},b.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function P(){}P.prototype=b.prototype;function A(U,Z,pt){this.props=U,this.context=Z,this.refs=_,this.updater=pt||N}var L=A.prototype=new P;L.constructor=A,M(L,b.prototype),L.isPureReactComponent=!0;var O=Array.isArray;function E(){}var w={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function B(U,Z,pt){var Mt=pt.ref;return{$$typeof:o,type:U,key:Z,ref:Mt!==void 0?Mt:null,props:pt}}function F(U,Z){return B(U.type,Z,U.props)}function Y(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function tt(U){var Z={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pt){return Z[pt]})}var H=/\/+/g;function J(U,Z){return typeof U=="object"&&U!==null&&U.key!=null?tt(""+U.key):Z.toString(36)}function q(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(E,E):(U.status="pending",U.then(function(Z){U.status==="pending"&&(U.status="fulfilled",U.value=Z)},function(Z){U.status==="pending"&&(U.status="rejected",U.reason=Z)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function X(U,Z,pt,Mt,yt){var Pt=typeof U;(Pt==="undefined"||Pt==="boolean")&&(U=null);var Jt=!1;if(U===null)Jt=!0;else switch(Pt){case"bigint":case"string":case"number":Jt=!0;break;case"object":switch(U.$$typeof){case o:case t:Jt=!0;break;case S:return Jt=U._init,X(Jt(U._payload),Z,pt,Mt,yt)}}if(Jt)return yt=yt(U),Jt=Mt===""?"."+J(U,0):Mt,O(yt)?(pt="",Jt!=null&&(pt=Jt.replace(H,"$&/")+"/"),X(yt,Z,pt,"",function(re){return re})):yt!=null&&(Y(yt)&&(yt=F(yt,pt+(yt.key==null||U&&U.key===yt.key?"":(""+yt.key).replace(H,"$&/")+"/")+Jt)),Z.push(yt)),1;Jt=0;var Et=Mt===""?".":Mt+":";if(O(U))for(var Bt=0;Bt<U.length;Bt++)Mt=U[Bt],Pt=Et+J(Mt,Bt),Jt+=X(Mt,Z,pt,Pt,yt);else if(Bt=T(U),typeof Bt=="function")for(U=Bt.call(U),Bt=0;!(Mt=U.next()).done;)Mt=Mt.value,Pt=Et+J(Mt,Bt++),Jt+=X(Mt,Z,pt,Pt,yt);else if(Pt==="object"){if(typeof U.then=="function")return X(q(U),Z,pt,Mt,yt);throw Z=String(U),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Jt}function ct(U,Z,pt){if(U==null)return U;var Mt=[],yt=0;return X(U,Mt,"","",function(Pt){return Z.call(pt,Pt,yt++)}),Mt}function et(U){if(U._status===-1){var Z=U._result,pt=Z();pt.then(function(Mt){(U._status===0||U._status===-1)&&(U._status=1,U._result=Mt,pt.status===void 0&&(pt.status="fulfilled",pt.value=Mt))},function(Mt){(U._status===0||U._status===-1)&&(U._status=2,U._result=Mt,pt.status===void 0&&(pt.status="rejected",pt.reason=Mt))}),U._status===-1&&(U._status=0,U._result=pt)}if(U._status===1)return U._result.default;throw U._result}var ut=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function xt(U){var Z=w.T,pt={};pt.types=Z!==null?Z.types:null,w.T=pt;try{var Mt=U(),yt=w.S;yt!==null&&yt(pt,Mt),typeof Mt=="object"&&Mt!==null&&typeof Mt.then=="function"&&Mt.then(E,ut)}catch(Pt){ut(Pt)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),w.T=Z}}function bt(U){var Z=w.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[U]:pt.indexOf(U)===-1&&pt.push(U)}else xt(bt.bind(null,U))}var Rt={map:ct,forEach:function(U,Z,pt){ct(U,function(){Z.apply(this,arguments)},pt)},count:function(U){var Z=0;return ct(U,function(){Z++}),Z},toArray:function(U){return ct(U,function(Z){return Z})||[]},only:function(U){if(!Y(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return oe.Activity=g,oe.Children=Rt,oe.Component=b,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=A,oe.StrictMode=s,oe.Suspense=p,oe.ViewTransition=v,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,oe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return w.H.useMemoCache(U)}},oe.addTransitionType=bt,oe.cache=function(U){return function(){return U.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(U,Z,pt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Mt=M({},U.props),yt=U.key;if(Z!=null)for(Pt in Z.key!==void 0&&(yt=""+Z.key),Z)!V.call(Z,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&Z.ref===void 0||(Mt[Pt]=Z[Pt]);var Pt=arguments.length-2;if(Pt===1)Mt.children=pt;else if(1<Pt){for(var Jt=Array(Pt),Et=0;Et<Pt;Et++)Jt[Et]=arguments[Et+2];Mt.children=Jt}return B(U.type,yt,Mt)},oe.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},oe.createElement=function(U,Z,pt){var Mt,yt={},Pt=null;if(Z!=null)for(Mt in Z.key!==void 0&&(Pt=""+Z.key),Z)V.call(Z,Mt)&&Mt!=="key"&&Mt!=="__self"&&Mt!=="__source"&&(yt[Mt]=Z[Mt]);var Jt=arguments.length-2;if(Jt===1)yt.children=pt;else if(1<Jt){for(var Et=Array(Jt),Bt=0;Bt<Jt;Bt++)Et[Bt]=arguments[Bt+2];yt.children=Et}if(U&&U.defaultProps)for(Mt in Jt=U.defaultProps,Jt)yt[Mt]===void 0&&(yt[Mt]=Jt[Mt]);return B(U,Pt,yt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(U){return{$$typeof:d,render:U}},oe.isValidElement=Y,oe.lazy=function(U){return{$$typeof:S,_payload:{_status:-1,_result:U},_init:et}},oe.memo=function(U,Z){return{$$typeof:m,type:U,compare:Z===void 0?null:Z}},oe.startTransition=xt,oe.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},oe.use=function(U){return w.H.use(U)},oe.useActionState=function(U,Z,pt){return w.H.useActionState(U,Z,pt)},oe.useCallback=function(U,Z){return w.H.useCallback(U,Z)},oe.useContext=function(U){return w.H.useContext(U)},oe.useDebugValue=function(){},oe.useDeferredValue=function(U,Z){return w.H.useDeferredValue(U,Z)},oe.useEffect=function(U,Z){return w.H.useEffect(U,Z)},oe.useEffectEvent=function(U){return w.H.useEffectEvent(U)},oe.useId=function(){return w.H.useId()},oe.useImperativeHandle=function(U,Z,pt){return w.H.useImperativeHandle(U,Z,pt)},oe.useInsertionEffect=function(U,Z){return w.H.useInsertionEffect(U,Z)},oe.useLayoutEffect=function(U,Z){return w.H.useLayoutEffect(U,Z)},oe.useMemo=function(U,Z){return w.H.useMemo(U,Z)},oe.useOptimistic=function(U,Z){return w.H.useOptimistic(U,Z)},oe.useReducer=function(U,Z,pt){return w.H.useReducer(U,Z,pt)},oe.useRef=function(U){return w.H.useRef(U)},oe.useState=function(U){return w.H.useState(U)},oe.useSyncExternalStore=function(U,Z,pt){return w.H.useSyncExternalStore(U,Z,pt)},oe.useTransition=function(){return w.H.useTransition()},oe.version="19.3.1",oe}var yv;function Wp(){return yv||(yv=1,Sd.exports=dE()),Sd.exports}var Sn=Wp(),xd={exports:{}},ml={},Md={exports:{}},yd={};var Ev;function pE(){return Ev||(Ev=1,(function(o){function t(q,X){var ct=q.length;q.push(X);t:for(;0<ct;){var et=ct-1>>>1,ut=q[et];if(0<l(ut,X))q[et]=X,q[ct]=ut,ct=et;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var X=q[0],ct=q.pop();if(ct!==X){q[0]=ct;t:for(var et=0,ut=q.length,xt=ut>>>1;et<xt;){var bt=2*(et+1)-1,Rt=q[bt],U=bt+1,Z=q[U];if(0>l(Rt,ct))U<ut&&0>l(Z,Rt)?(q[et]=Z,q[U]=ct,et=U):(q[et]=Rt,q[bt]=ct,et=bt);else if(U<ut&&0>l(Z,ct))q[et]=Z,q[U]=ct,et=U;else break t}}return X}function l(q,X){var ct=q.sortIndex-X.sortIndex;return ct!==0?ct:q.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],S=1,g=null,v=3,y=!1,T=!1,N=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,b=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function A(q){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=q)s(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=i(m)}}function L(q){if(N=!1,A(q),!T)if(i(p)!==null)T=!0,O||(O=!0,Y());else{var X=i(m);X!==null&&J(L,X.startTime-q)}}var O=!1,E=-1,w=5,V=-1;function B(){return M?!0:!(o.unstable_now()-V<w)}function F(){if(M=!1,O){var q=o.unstable_now();V=q;var X=!0;try{t:{T=!1,N&&(N=!1,b(E),E=-1),y=!0;var ct=v;try{e:{for(A(q),g=i(p);g!==null&&!(g.expirationTime>q&&B());){var et=g.callback;if(typeof et=="function"){g.callback=null,v=g.priorityLevel;var ut=et(g.expirationTime<=q);if(q=o.unstable_now(),typeof ut=="function"){g.callback=ut,A(q),X=!0;break e}g===i(p)&&s(p),A(q)}else s(p);g=i(p)}if(g!==null)X=!0;else{var xt=i(m);xt!==null&&J(L,xt.startTime-q),X=!1}}break t}finally{g=null,v=ct,y=!1}X=void 0}}finally{X?Y():O=!1}}}var Y;if(typeof P=="function")Y=function(){P(F)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,H=tt.port2;tt.port1.onmessage=F,Y=function(){H.postMessage(null)}}else Y=function(){_(F,0)};function J(q,X){E=_(function(){q(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(q){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var ct=v;v=X;try{return q()}finally{v=ct}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,X){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ct=v;v=q;try{return X()}finally{v=ct}},o.unstable_scheduleCallback=function(q,X,ct){var et=o.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?et+ct:et):ct=et,q){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=ct+ut,q={id:S++,callback:X,priorityLevel:q,startTime:ct,expirationTime:ut,sortIndex:-1},ct>et?(q.sortIndex=ct,t(m,q),i(p)===null&&q===i(m)&&(N?(b(E),E=-1):N=!0,J(L,ct-et))):(q.sortIndex=ut,t(p,q),T||y||(T=!0,O||(O=!0,Y()))),q},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(q){var X=v;return function(){var ct=v;v=X;try{return q.apply(this,arguments)}finally{v=ct}}}})(yd)),yd}var Tv;function mE(){return Tv||(Tv=1,Md.exports=pE()),Md.exports}var Ed={exports:{}},Hn={};var bv;function gE(){if(bv)return Hn;bv=1;var o=Wp();function t(S){var g="https://react.dev/errors/"+S;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,g,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:S,containerInfo:g,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,g){if(S==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(S){return{$$typeof:c,_reason:S}},Hn.createPortal=function(S,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(S,g,null,v)},Hn.flushSync=function(S){var g=p.T,v=s.p;try{if(p.T=null,s.p=2,S)return S()}finally{p.T=g,s.p=v,s.d.f()}},Hn.preconnect=function(S,g){typeof S=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(S,g))},Hn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},Hn.preinit=function(S,g){if(typeof S=="string"&&g&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,N=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(S,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:N}):v==="script"&&s.d.X(S,{crossOrigin:y,integrity:T,fetchPriority:N,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Hn.preinitModule=function(S,g){if(typeof S=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(S)},Hn.preload=function(S,g){if(typeof S=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin);s.d.L(S,v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Hn.preloadModule=function(S,g){if(typeof S=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(S,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(S)},Hn.requestFormReset=function(S){s.d.r(S)},Hn.unstable_batchedUpdates=function(S,g){return S(g)},Hn.useFormState=function(S,g,v){return p.H.useFormState(S,g,v)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var Av;function _E(){if(Av)return Ed.exports;Av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Ed.exports=gE(),Ed.exports}var Rv;function vE(){if(Rv)return ml;Rv=1;var o=mE(),t=Wp(),i=_E();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,C=u.child;C;){if(C===a){x=!0,a=u,r=f;break}if(C===r){x=!0,r=u,a=f;break}C=C.sibling}if(!x){for(C=f.child;C;){if(C===a){x=!0,a=f,r=u;break}if(C===r){x=!0,r=f,a=u;break}C=C.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=v(e);return a===null||N(n,e,a.child,{foundSelf:!1}),n}function N(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var _=null,b=null;function P(e,n,a){return e===a?!0:e===n?(_=e,!0):!1}function A(e,n,a){return e===a?(b=e,!1):e===n?(b!==null&&(_=e),!0):!1}function L(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,w=Symbol.for("react.element"),V=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),J=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),bt=Symbol.for("react.legacy_hidden"),Rt=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function Mt(e){return e===null||typeof e!="object"?null:(e=pt&&e[pt]||e["@@iterator"],typeof e=="function"?e:null)}var yt=Symbol.for("react.client.reference");function Pt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===yt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case F:return"Fragment";case tt:return"Profiler";case Y:return"StrictMode";case X:return"Suspense";case ct:return"SuspenseList";case xt:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case J:return e.displayName||"Context";case H:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case et:return n=e.displayName||null,n!==null?n:Pt(e.type)||"Memo";case ut:n=e._payload,e=e._init;try{return Pt(e(n))}catch{}}return null}var Jt=Array.isArray,Et=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},fe=[],ke=-1;function we(e){return{current:e}}function Ue(e){0>ke||(e.current=fe[ke],fe[ke]=null,ke--)}function ee(e,n){ke++,fe[ke]=e.current,e.current=n}var fn=we(null),$e=we(null),hn=we(null),Un=we(null);function Ln(e,n){switch(ee(hn,n),ee($e,e),ee(fn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?C_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=C_(n),e=w_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ue(fn),ee(fn,e)}function K(){Ue(fn),Ue($e),Ue(hn)}function Vn(e){var n=e.memoizedState;n!==null&&(Vr._currentValue=n.memoizedState,ee(Un,e)),n=fn.current;var a=w_(n,e.type);n!==a&&(ee($e,e),ee(fn,a))}function Be(e){$e.current===e&&(Ue(fn),Ue($e)),Un.current===e&&(Ue(Un),Vr._currentValue=re)}var We,zt;function qe(e){if(We===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);We=n&&n[1]||"",zt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+e+zt}var $t=!1;function ae(e,n){if(!e||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Gt){var Q=Gt}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(Gt){Q=Gt}vt=!1;try{var ot=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new e}finally{vt&&(ot!==void 0?Object.defineProperty(e.prototype,"props",ot):delete e.prototype.props)}}}else{try{throw Error()}catch(Gt){Q=Gt}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Gt){if(Gt&&Q&&typeof Gt.stack=="string")return[Gt.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],C=f[1];if(x&&C){var z=x.split(`
`),$=C.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===$.length)for(r=z.length-1,u=$.length-1;1<=r&&0<=u&&z[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==$[u]){var lt=`
`+z[r].replace(" at new "," at ");return e.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",e.displayName)),lt}while(1<=r&&0<=u);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?qe(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return qe(e.type);case 16:return qe("Lazy");case 13:return e.child!==n&&n!==null?qe("Suspense Fallback"):qe("Suspense");case 19:return qe("SuspenseList");case 0:case 15:return ae(e.type,!1);case 11:return ae(e.type.render,!1);case 1:return ae(e.type,!0);case 31:return qe("Activity");case 30:return qe("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var at=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,St=o.unstable_cancelCallback,Nt=o.unstable_shouldYield,It=o.unstable_requestPaint,ht=o.unstable_now,gt=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,G=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Lt=o.unstable_IdlePriority,Ct=o.log,Ot=o.unstable_setDisableYieldValue,Qt=null,te=null;function Tt(e){if(typeof Ct=="function"&&Ot(e),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Qt,e)}catch{}}var Wt=Math.clz32?Math.clz32:Oe,de=Math.log,Vt=Math.LN2;function Oe(e){return e>>>=0,e===0?32:31-(de(e)/Vt|0)|0}var en=256,li=262144,Ts=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function er(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var C=r&134217727;return C!==0?(r=C&~f,r!==0?u=Oi(r):(x&=C,x!==0?u=Oi(x):a||(a=C&~e,a!==0&&(u=Oi(a))))):(C=r&~f,C!==0?u=Oi(C):x!==0?u=Oi(x):a||(a=r&~e,a!==0&&(u=Oi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ia(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Mo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Wt(a),u=1<<r;n|=e[r],a&=~u}return n}function da(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nr(){var e=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),e}function ir(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Fa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ar(e,n,a,r,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,z=e.expirationTimes,$=e.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Wt(a),vt=1<<lt;C[lt]=0,z[lt]=-1;var Q=$[lt];if(Q!==null)for($[lt]=null,lt=0;lt<Q.length;lt++){var ot=Q[lt];ot!==null&&(ot.lane&=-536870913)}a&=~vt}r!==0&&yo(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function yo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Wt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Eo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Wt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Ba(e,n){var a=n&-n;return a=(a&42)!==0?1:To(a),(a&(e.suspendedLanes|n))!==0?0:a}function To(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function sr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function bo(){var e=Bt.p;return e!==0?e:(e=window.event,e===void 0?32:hv(e.type))}function Hl(e,n){var a=Bt.p;try{return Bt.p=e,n()}finally{Bt.p=a}}var Pi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Pi,On="__reactProps$"+Pi,D="__reactContainer$"+Pi,k="__reactEvents$"+Pi,ft="__reactListeners$"+Pi,st="__reactHandles$"+Pi,rt="__reactResources$"+Pi,wt="__reactMarker$"+Pi,kt="__reactLoad$"+Pi;function Dt(e){delete e[Mn],delete e[On],delete e[ft],delete e[st]}function Ht(e){var n;if(n=e[Mn])return n;for(var a=e.parentNode;a;){if(n=a[D]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=q_(e);e!==null;){if(a=e[Mn])return a;e=q_(e)}return n}e=a,a=e.parentNode}return null}function Yt(e){if(e=e[Mn]||e[D]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ne(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function pe(e){var n=e[rt];return n||(n=e[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ft(e){e[wt]=!0}function xe(e){e[kt]=void 0}var nn=new Set,ze={};function Re(e,n){an(e,n),an(e+"Capture",n)}function an(e,n){for(ze[e]=n,e=0;e<n.length;e++)nn.add(n[e])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},De={};function pa(e){return at.call(De,e)?!0:at.call(An,e)?!1:Zt.test(e)?De[e]=!0:(An[e]=!0,!1)}var se=!1;function bs(){var e=se;return se=!1,e}function ui(e,n,a){if(pa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function xi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function me(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Pe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ei(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function je(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ln(e){if(!e._valueTracker){var n=ei(e)?"checked":"value";e._valueTracker=je(e,n,""+e[n])}}function Mi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ei(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Gl=/[\n"\\]/g;function yi(e){return e.replace(Gl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(e,n,a,r,u,f,x,C){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pe(n)):e.value!==""+Pe(n)&&(e.value=""+Pe(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?Kc(e,Pe(e.value)):Kc(e,Pe(n)):a!=null?Kc(e,Pe(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+Pe(C):e.removeAttribute("name")}function _m(e,n,a,r,u,f,x,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ln(e);return}a=a!=null?""+Pe(a):"",n=n!=null?""+Pe(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=C?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),ln(e)}function Kc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function rr(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Pe(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function vm(e,n,a){if(n!=null&&(n=""+Pe(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pe(a):""}function Sm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Jt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Pe(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),ln(e)}function or(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Lx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Lx.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Mm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(xm(e,u,r),se=!0)}else for(var f in n)n.hasOwnProperty(f)&&xm(e,f,n[f])}function Qc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ox=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Px=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Vl(e){return Px.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zi(){}var Jc=null;function jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var lr=null,ur=null;function ym(e){var n=Yt(e);if(n&&(e=n.stateNode)){var a=e[On]||null;t:switch(e=n.stateNode,n.type){case"input":if(Zc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[On]||null;if(!u)throw Error(s(90));Zc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Mi(r)}break t;case"textarea":vm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&rr(e,!!a.multiple,n,!1)}}}var $c=!1;function Em(e,n,a){if($c)return e(n,a);$c=!0;try{var r=e(n);return r}finally{if($c=!1,(lr!==null||ur!==null)&&(Vu(),lr&&(n=lr,e=ur,ur=lr=null,ym(n),e)))for(n=0;n<e.length;n++)ym(e[n])}}function Ao(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(ma)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){tf=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{tf=!1}var za=null,ef=null,Xl=null;function Tm(){if(Xl)return Xl;var e,n=ef,a=n.length,r,u="value"in za?za.value:za.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return Xl=u.slice(e,1<r?1-r:void 0)}function kl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Wl(){return!0}function bm(){return!1}function Yn(e){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Wl:bm,this.isPropagationStopped=bm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ql=Yn(Ha),Co=E({},Ha,{view:0,detail:0}),Ix=Yn(Co),nf,af,wo,Yl=E({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wo&&(wo&&e.type==="mousemove"?(nf=e.screenX-wo.screenX,af=e.screenY-wo.screenY):af=nf=0,wo=e),nf)},movementY:function(e){return"movementY"in e?e.movementY:af}}),Am=Yn(Yl),Fx=E({},Yl,{dataTransfer:0}),Bx=Yn(Fx),zx=E({},Co,{relatedTarget:0}),sf=Yn(zx),Hx=E({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=Yn(Hx),Vx=E({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xx=Yn(Vx),kx=E({},Ha,{data:0}),Rm=Yn(kx),Wx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Yx[e])?!!n[e]:!1}function rf(){return Zx}var Kx=E({},Co,{key:function(e){if(e.key){var n=Wx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(e){return e.type==="keypress"?kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qx=Yn(Kx),Jx=E({},Yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=Yn(Jx),jx=E({},Ha,{submitter:0}),$x=Yn(jx),tM=E({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),eM=Yn(tM),nM=E({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=Yn(nM),aM=E({},Yl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=Yn(aM),rM=E({},Ha,{newState:0,oldState:0,source:0}),oM=Yn(rM),lM=[9,13,27,32],of=ma&&"CompositionEvent"in window,Do=null;ma&&"documentMode"in document&&(Do=document.documentMode);var uM=ma&&"TextEvent"in window&&!Do,wm=ma&&(!of||Do&&8<Do&&11>=Do),Dm=" ",Nm=!1;function Um(e,n){switch(e){case"keyup":return lM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var cr=!1;function cM(e,n){switch(e){case"compositionend":return Lm(n);case"keypress":return n.which!==32?null:(Nm=!0,Dm);case"textInput":return e=n.data,e===Dm&&Nm?null:e;default:return null}}function fM(e,n){if(cr)return e==="compositionend"||!of&&Um(e,n)?(e=Tm(),Xl=ef=za=null,cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wm&&n.locale!=="ko"?null:n.data;default:return null}}var hM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!hM[e.type]:n==="textarea"}function Pm(e,n,a,r){lr?ur?ur.push(r):ur=[r]:lr=r,n=Zu(n,"onChange"),0<n.length&&(a=new ql("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var No=null,Uo=null;function dM(e){y_(e,0)}function Zl(e){var n=ne(e);if(Mi(n))return e}function Im(e,n){if(e==="change")return n}var Fm=!1;if(ma){var lf;if(ma){var uf="oninput"in document;if(!uf){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),uf=typeof Bm.oninput=="function"}lf=uf}else lf=!1;Fm=lf&&(!document.documentMode||9<document.documentMode)}function zm(){No&&(No.detachEvent("onpropertychange",Hm),Uo=No=null)}function Hm(e){if(e.propertyName==="value"&&Zl(Uo)){var n=[];Pm(n,Uo,e,jc(e)),Em(dM,n)}}function pM(e,n,a){e==="focusin"?(zm(),No=n,Uo=a,No.attachEvent("onpropertychange",Hm)):e==="focusout"&&zm()}function mM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zl(Uo)}function gM(e,n){if(e==="click")return Zl(n)}function _M(e,n){if(e==="input"||e==="change")return Zl(n)}function vM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ci=typeof Object.is=="function"?Object.is:vM;function Lo(e,n){if(ci(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!at.call(n,u)||!ci(e[u],n[u]))return!1}return!0}function cf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Gm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vm(e,n){var a=Gm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gm(a)}}function Xm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Xm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function km(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=cf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=cf(e.document)}return n}function ff(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var SM=ma&&"documentMode"in document&&11>=document.documentMode,fr=null,hf=null,Oo=null,df=!1;function Wm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;df||fr==null||fr!==cf(r)||(r=fr,"selectionStart"in r&&ff(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Oo&&Lo(Oo,r)||(Oo=r,r=Zu(hf,"onSelect"),0<r.length&&(n=new ql("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=fr)))}function As(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var hr={animationend:As("Animation","AnimationEnd"),animationiteration:As("Animation","AnimationIteration"),animationstart:As("Animation","AnimationStart"),transitionrun:As("Transition","TransitionRun"),transitionstart:As("Transition","TransitionStart"),transitioncancel:As("Transition","TransitionCancel"),transitionend:As("Transition","TransitionEnd")},pf={},qm={};ma&&(qm=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function Rs(e){if(pf[e])return pf[e];if(!hr[e])return e;var n=hr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in qm)return pf[e]=n[a];return e}var Ym=Rs("animationend"),Zm=Rs("animationiteration"),Km=Rs("animationstart"),xM=Rs("transitionrun"),MM=Rs("transitionstart"),yM=Rs("transitioncancel"),Qm=Rs("transitionend"),Jm=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ii(e,n){Jm.set(e,n),Re(n,[e])}var EM=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=EM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function jm(e){if(e==null||typeof e=="string")return e;var n=null,a=Ur;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function _a(e,n){return e=jm(e),n=jm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Kl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ei=[],dr=0,gf=0;function Ql(){for(var e=dr,n=gf=dr=0;n<e;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var u=Ei[n];Ei[n++]=null;var f=Ei[n];if(Ei[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&$m(a,u,f)}}function Jl(e,n,a,r){Ei[dr++]=e,Ei[dr++]=n,Ei[dr++]=a,Ei[dr++]=r,gf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function _f(e,n,a,r){return Jl(e,n,a,r),jl(e)}function Cs(e,n){return Jl(e,null,null,n),jl(e)}function $m(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Wt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function jl(e){if(50<nl)throw nl=0,Gu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var pr={};function TM(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,n,a,r){return new TM(e,n,a,r)}function vf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function va(e,n){var a=e.alternate;return a===null?(a=ni(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function t0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function $l(e,n,a,r,u,f){var x=0;if(r=e,typeof r=="function")vf(r)&&(x=1);else if(typeof r=="string")x=jy(e,a,fn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case xt:return e=ni(31,a,n,u),e.elementType=xt,e.lanes=f,e;case F:return ws(a.children,u,f,n);case Y:x=8,u|=24;break;case tt:return e=ni(12,a,n,u|2),e.elementType=tt,e.lanes=f,e;case X:return e=ni(13,a,n,u),e.elementType=X,e.lanes=f,e;case ct:return e=ni(19,a,n,u),e.elementType=ct,e.lanes=f,e;case bt:case U:return e=u|32,e=ni(30,a,n,e),e.elementType=U,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case J:x=10;break t;case H:x=9;break t;case q:x=11;break t;case et:x=14;break t;case ut:x=16,r=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ni(x,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function ws(e,n,a,r){return e=ni(7,e,r,n),e.lanes=a,e}function Sf(e,n,a){return e=ni(6,e,null,n),e.lanes=a,e}function e0(e){var n=ni(18,null,null,0);return n.stateNode=e,n}function xf(e,n,a){return n=ni(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var n0=new WeakMap;function Ti(e,n){if(typeof e=="object"&&e!==null){var a=n0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},n0.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var mr=[],gr=0,tu=null,Po=0,bi=[],Ai=0,Ga=null,Ki=1,Qi="";function Sa(e,n){mr[gr++]=Po,mr[gr++]=tu,tu=e,Po=n}function i0(e,n,a){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ga=e;var r=Ki;e=Qi;var u=32-Wt(r)-1;r&=~(1<<u),a+=1;var f=32-Wt(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,Ki=1<<32-Wt(n)+u|a<<u|r,Qi=f+e}else Ki=1<<f|a<<u|r,Qi=e}function eu(e){e.return!==null&&(Sa(e,1),i0(e,1,0))}function Mf(e){for(;e===tu;)tu=mr[--gr],mr[gr]=null,Po=mr[--gr],mr[gr]=null;for(;e===Ga;)Ga=bi[--Ai],bi[Ai]=null,Qi=bi[--Ai],bi[Ai]=null,Ki=bi[--Ai],bi[Ai]=null}function a0(e,n){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ki=n.id,Qi=n.overflow,Ga=e}var Rn=null,Qe=null,Me=!1,Va=null,Ri=!1,yf=Error(s(519));function Xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(Ti(n,e)),yf}function s0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Mn]=e,n[On]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<al.length;a++)Ee(al[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),_m(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Sm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||A_(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Xa(e,!0)}function nu(e){for(Rn=e.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Rn=Rn.return}}function _r(e){if(e!==Rn)return!1;if(!Me)return nu(e),Me=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||jh(e.type,e.memoizedProps)),a=!a),a&&Qe&&Xa(e),nu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=W_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=W_(e)}else n===27?(n=Qe,ss(e.type)?(e=od,od=null,Qe=e):Qe=n):Qe=Rn?wi(e.stateNode.nextSibling):null;return!0}function Ds(){Qe=Rn=null,Me=!1}function Ef(){var e=Va;return e!==null&&(si===null?si=e:si.push.apply(si,e),Va=null),e}function Io(e){Va===null?Va=[e]:Va.push(e)}var Tf=we(null),Ns=null,xa=null;function ka(e,n,a){ee(Tf,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=Tf.current,Ue(Tf)}function iu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function bf(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=u;for(var z=0;z<n.length;z++)if(C.context===n[z]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),iu(f.return,a,e),r||(x=null);break t}f=C.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),iu(x,a,e),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),iu(u.return,a,e),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Us(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var C=u.type;ci(u.pendingProps.value,x.value)||(e!==null?e.push(C):e=[C])}}else if(u===Un.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Vr):e=[Vr])}u=u.return}return e!==null&&bf(n,e,a,r),n.flags|=262144,e!==null}function au(e){for(e=e.firstContext;e!==null;){if(!ci(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ls(e){Ns=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return r0(Ns,e)}function su(e,n){return Ns===null&&Ls(e),r0(e,n)}function r0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(s(308));xa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else xa=xa.next=n;return a}var bM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},AM=o.unstable_scheduleCallback,RM=o.unstable_NormalPriority,pn={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new bM,data:new Map,refCount:0}}function Fo(e){e.refCount--,e.refCount===0&&AM(RM,function(){e.controller.abort()})}function o0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Bo=null;function CM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var zo=null,Rf=0,Os=0,vr=null;function wM(e,n){if(zo===null){var a=zo=[];Rf=0,Os=Xh(),vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Rf++,n.then(l0,l0),n}function l0(){if(--Rf===0&&(Bo=null,zo!==null)){vr!==null&&(vr.status="fulfilled");var e=zo;zo=null,Os=0,vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function DM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var u0=Et.S;Et.S=function(e,n){if(e_=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&wM(e,n),Bo!==null)for(var a=Ir;a!==null;)o0(a,Bo),a=a.next;if(a=e.types,a!==null){for(var r=Ir;r!==null;)o0(r,a),r=r.next;if(Os!==0){r=Bo,r===null&&(r=Bo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}u0!==null&&u0(e,n)};var Ps=we(null);function Cf(){var e=Ps.current;return e!==null?e:Ke.pooledCache}function ru(e,n){n===null?ee(Ps,Ps.current):ee(Ps,n.pool)}function c0(){var e=Cf();return e===null?null:{parent:pn._currentValue,pool:e}}var Sr=Error(s(460)),wf=Error(s(474)),ou=Error(s(542)),lu={then:function(){}};function f0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function h0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,p0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,p0(e),e}throw Fs=n,Sr}}function Is(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,Sr):a}}var Fs=null;function d0(){if(Fs===null)throw Error(s(459));var e=Fs;return Fs=null,e}function p0(e){if(e===Sr||e===ou)throw Error(s(483))}var xr=null,Ho=0;function uu(e){var n=Ho;return Ho+=1,xr===null&&(xr=[]),h0(xr,e,n)}function Wa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cu(e,n){throw n.$$typeof===w?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function m0(e){function n(j,W){if(e){var nt=j.deletions;nt===null?(j.deletions=[W],j.flags|=16):nt.push(W)}}function a(j,W){if(!e)return null;for(;W!==null;)n(j,W),W=W.sibling;return null}function r(j){for(var W=new Map;j!==null;)j.key===null?W.set(j.index,j):W.set(j.key,j),j=j.sibling;return W}function u(j,W){return j=va(j,W),j.index=0,j.sibling=null,j}function f(j,W,nt){return j.index=nt,e?(nt=j.alternate,nt!==null?(nt=nt.index,nt<W?(j.flags|=2,W):nt):(j.flags|=134217730,W)):(j.flags|=1048576,W)}function x(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function C(j,W,nt,_t){return W===null||W.tag!==6?(W=Sf(nt,j.mode,_t),W.return=j,W):(W=u(W,nt),W.return=j,W)}function z(j,W,nt,_t){var qt=nt.type;return qt===F?(j=lt(j,W,nt.props.children,_t,nt.key),Wa(j,nt),j):W!==null&&(W.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ut&&Is(qt)===W.type)?(W=u(W,nt.props),Wa(W,nt),W.return=j,W):(W=$l(nt.type,nt.key,nt.props,null,j.mode,_t),Wa(W,nt),W.return=j,W)}function $(j,W,nt,_t){return W===null||W.tag!==4||W.stateNode.containerInfo!==nt.containerInfo||W.stateNode.implementation!==nt.implementation?(W=xf(nt,j.mode,_t),W.return=j,W):(W=u(W,nt.children||[]),W.return=j,W)}function lt(j,W,nt,_t,qt){return W===null||W.tag!==7?(W=ws(nt,j.mode,_t,qt),W.return=j,W):(W=u(W,nt),W.return=j,W)}function vt(j,W,nt){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Sf(""+W,j.mode,nt),W.return=j,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case V:return nt=$l(W.type,W.key,W.props,null,j.mode,nt),Wa(nt,W),nt.return=j,nt;case B:return W=xf(W,j.mode,nt),W.return=j,W;case ut:return W=Is(W),vt(j,W,nt)}if(Jt(W)||Mt(W))return W=ws(W,j.mode,nt,null),W.return=j,W;if(typeof W.then=="function")return vt(j,uu(W),nt);if(W.$$typeof===J)return vt(j,su(j,W),nt);cu(j,W)}return null}function Q(j,W,nt,_t){var qt=W!==null?W.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return qt!==null?null:C(j,W,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case V:return nt.key===qt?z(j,W,nt,_t):null;case B:return nt.key===qt?$(j,W,nt,_t):null;case ut:return nt=Is(nt),Q(j,W,nt,_t)}if(Jt(nt)||Mt(nt))return qt!==null?null:lt(j,W,nt,_t,null);if(typeof nt.then=="function")return Q(j,W,uu(nt),_t);if(nt.$$typeof===J)return Q(j,W,su(j,nt),_t);cu(j,nt)}return null}function ot(j,W,nt,_t,qt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return j=j.get(nt)||null,C(W,j,""+_t,qt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case V:return j=j.get(_t.key===null?nt:_t.key)||null,z(W,j,_t,qt);case B:return j=j.get(_t.key===null?nt:_t.key)||null,$(W,j,_t,qt);case ut:return _t=Is(_t),ot(j,W,nt,_t,qt)}if(Jt(_t)||Mt(_t))return j=j.get(nt)||null,lt(W,j,_t,qt,null);if(typeof _t.then=="function")return ot(j,W,nt,uu(_t),qt);if(_t.$$typeof===J)return ot(j,W,nt,su(W,_t),qt);cu(W,_t)}return null}function Gt(j,W,nt,_t){for(var qt=null,be=null,jt=W,ie=W=0,_n=null;jt!==null&&ie<nt.length;ie++){jt.index>ie?(_n=jt,jt=null):_n=jt.sibling;var Ne=Q(j,jt,nt[ie],_t);if(Ne===null){jt===null&&(jt=_n);break}e&&jt&&Ne.alternate===null&&n(j,jt),W=f(Ne,W,ie),be===null?qt=Ne:be.sibling=Ne,be=Ne,jt=_n}if(ie===nt.length)return a(j,jt),Me&&Sa(j,ie),qt;if(jt===null){for(;ie<nt.length;ie++)jt=vt(j,nt[ie],_t),jt!==null&&(W=f(jt,W,ie),be===null?qt=jt:be.sibling=jt,be=jt);return Me&&Sa(j,ie),qt}for(jt=r(jt);ie<nt.length;ie++)_n=ot(jt,j,ie,nt[ie],_t),_n!==null&&(e&&(Ne=_n.alternate,Ne!==null&&jt.delete(Ne.key===null?ie:Ne.key)),W=f(_n,W,ie),be===null?qt=_n:be.sibling=_n,be=_n);return e&&jt.forEach(function(cs){return n(j,cs)}),Me&&Sa(j,ie),qt}function Kt(j,W,nt,_t){if(nt==null)throw Error(s(151));for(var qt=null,be=null,jt=W,ie=W=0,_n=null,Ne=nt.next();jt!==null&&!Ne.done;ie++,Ne=nt.next()){jt.index>ie?(_n=jt,jt=null):_n=jt.sibling;var cs=Q(j,jt,Ne.value,_t);if(cs===null){jt===null&&(jt=_n);break}e&&jt&&cs.alternate===null&&n(j,jt),W=f(cs,W,ie),be===null?qt=cs:be.sibling=cs,be=cs,jt=_n}if(Ne.done)return a(j,jt),Me&&Sa(j,ie),qt;if(jt===null){for(;!Ne.done;ie++,Ne=nt.next())Ne=vt(j,Ne.value,_t),Ne!==null&&(W=f(Ne,W,ie),be===null?qt=Ne:be.sibling=Ne,be=Ne);return Me&&Sa(j,ie),qt}for(jt=r(jt);!Ne.done;ie++,Ne=nt.next())Ne=ot(jt,j,ie,Ne.value,_t),Ne!==null&&(e&&(_n=Ne.alternate,_n!==null&&jt.delete(_n.key===null?ie:_n.key)),W=f(Ne,W,ie),be===null?qt=Ne:be.sibling=Ne,be=Ne);return e&&jt.forEach(function(cE){return n(j,cE)}),Me&&Sa(j,ie),qt}function _e(j,W,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===F&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case V:t:{for(var qt=nt.key;W!==null;){if(W.key===qt){if(qt=nt.type,qt===F){if(W.tag===7){a(j,W.sibling),_t=u(W,nt.props.children),Wa(_t,nt),_t.return=j,j=_t;break t}}else if(W.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ut&&Is(qt)===W.type){a(j,W.sibling),_t=u(W,nt.props),Wa(_t,nt),_t.return=j,j=_t;break t}a(j,W);break}else n(j,W);W=W.sibling}nt.type===F?(_t=ws(nt.props.children,j.mode,_t,nt.key),Wa(_t,nt),_t.return=j,j=_t):(_t=$l(nt.type,nt.key,nt.props,null,j.mode,_t),Wa(_t,nt),_t.return=j,j=_t)}return x(j);case B:t:{for(qt=nt.key;W!==null;){if(W.key===qt)if(W.tag===4&&W.stateNode.containerInfo===nt.containerInfo&&W.stateNode.implementation===nt.implementation){a(j,W.sibling),_t=u(W,nt.children||[]),_t.return=j,j=_t;break t}else{a(j,W);break}else n(j,W);W=W.sibling}_t=xf(nt,j.mode,_t),_t.return=j,j=_t}return x(j);case ut:return nt=Is(nt),_e(j,W,nt,_t)}if(Jt(nt))return Gt(j,W,nt,_t);if(Mt(nt)){if(qt=Mt(nt),typeof qt!="function")throw Error(s(150));return nt=qt.call(nt),Kt(j,W,nt,_t)}if(typeof nt.then=="function")return _e(j,W,uu(nt),_t);if(nt.$$typeof===J)return _e(j,W,su(j,nt),_t);cu(j,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,W!==null&&W.tag===6?(a(j,W.sibling),_t=u(W,nt),_t.return=j,j=_t):(a(j,W),_t=Sf(nt,j.mode,_t),_t.return=j,j=_t),x(j)):a(j,W)}return function(j,W,nt,_t){try{Ho=0;var qt=_e(j,W,nt,_t);return xr=null,qt}catch(jt){if(jt===Sr||jt===ou)throw jt;var be=ni(29,jt,null,j.mode);return be.lanes=_t,be.return=j,be}}}var Bs=m0(!0),g0=m0(!1),qa=!1;function Df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Za(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=jl(e),$m(e,null,a),n}return Jl(e,r,n,a),jl(e)}function Go(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Eo(e,a)}}function Uf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Lf=!1;function Vo(){if(Lf){var e=vr;if(e!==null)throw e}}function Xo(e,n,a,r){Lf=!1;var u=e.updateQueue;qa=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var z=C,$=z.next;z.next=null,x===null?f=$:x.next=$,x=z;var lt=e.alternate;lt!==null&&(lt=lt.updateQueue,C=lt.lastBaseUpdate,C!==x&&(C===null?lt.firstBaseUpdate=$:C.next=$,lt.lastBaseUpdate=z))}if(f!==null){var vt=u.baseState;x=0,lt=$=z=null,C=f;do{var Q=C.lane&-536870913,ot=Q!==C.lane;if(ot?(Te&Q)===Q:(r&Q)===Q){Q!==0&&Q===Os&&(Lf=!0),lt!==null&&(lt=lt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Gt=e,Kt=C;Q=n;var _e=a;switch(Kt.tag){case 1:if(Gt=Kt.payload,typeof Gt=="function"){vt=Gt.call(_e,vt,Q);break t}vt=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Kt.payload,Q=typeof Gt=="function"?Gt.call(_e,vt,Q):Gt,Q==null)break t;vt=E({},vt,Q);break t;case 2:qa=!0}}Q=C.callback,Q!==null&&(e.flags|=64,ot&&(e.flags|=8192),ot=u.callbacks,ot===null?u.callbacks=[Q]:ot.push(Q))}else ot={lane:Q,tag:C.tag,payload:C.payload,callback:C.callback,next:null},lt===null?($=lt=ot,z=vt):lt=lt.next=ot,x|=Q;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;ot=C,C=ot.next,ot.next=null,u.lastBaseUpdate=ot,u.shared.pending=null}}while(!0);lt===null&&(z=vt),u.baseState=z,u.firstBaseUpdate=$,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),es|=x,e.lanes=x,e.memoizedState=vt}}function _0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function v0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)_0(a[e],n)}var Ka=we(null),fu=we(0);function S0(e,n){e=Aa,ee(fu,e),ee(Ka,n),Aa=e|n.baseLanes}function Of(){ee(fu,Aa),ee(Ka,Ka.current)}function Pf(){Aa=fu.current,Ue(Ka),Ue(fu)}var In=we(null),Xn=null;function Qa(e){var n=e.alternate;ee(Fn,Fn.current&1),ee(In,e),Xn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Xn=e)}function If(e){ee(Fn,Fn.current),ee(In,e),Xn===null&&(Xn=e)}function x0(e){e.tag===22?(ee(Fn,Fn.current),ee(In,e),Xn===null&&(Xn=e)):Ja()}function Ja(){ee(Fn,Fn.current),ee(In,In.current)}function fi(e){Ue(In),Xn===e&&(Xn=null),Ue(Fn)}var Fn=we(0);function ko(e,n){ee(In,In.current),ee(Fn,n)}function Ff(e){Ue(Fn),Ue(In),Xn===e&&(Xn=null)}function hu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sd(a)||rd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=0,ge=null,Ye=null,mn=null,du=!1,Mr=!1,zs=!1,pu=0,Wo=0,yr=null,NM=0;function un(){throw Error(s(321))}function Bf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ci(e[a],n[a]))return!1;return!0}function zf(e,n,a,r,u,f){return ya=f,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=e===null||e.memoizedState===null?ig:ag,zs=!1,f=a(r,u),zs=!1,Mr&&(f=y0(n,a,r,u)),M0(e),f}function M0(e){Et.H=Mu;var n=Ye!==null&&Ye.next!==null;if(ya=0,mn=Ye=ge=null,du=!1,Wo=0,yr=null,n)throw Error(s(300));e===null||gn||(e=e.dependencies,e!==null&&au(e)&&(gn=!0))}function y0(e,n,a,r){ge=e;var u=0;do{if(Mr&&(yr=null),Wo=0,Mr=!1,25<=u)throw Error(s(301));if(u+=1,mn=Ye=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Et.H=zM,f=n(a,r)}while(Mr);return f}function UM(){var e=Et.H,n=e.useState()[0];return n=typeof n.then=="function"?qo(n):n,e=e.useState()[0],(Ye!==null?Ye.memoizedState:null)!==e&&(ge.flags|=1024),n}function Hf(){var e=pu!==0;return pu=0,e}function Gf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Vf(e){if(du){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}du=!1}ya=0,mn=Ye=ge=null,Mr=!1,Wo=pu=0,yr=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?ge.memoizedState=mn=e:mn=mn.next=e,mn}function dn(){if(Ye===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var n=mn===null?ge.memoizedState:mn.next;if(n!==null)mn=n,Ye=e;else{if(e===null)throw ge.alternate===null?Error(s(467)):Error(s(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},mn===null?ge.memoizedState=mn=e:mn=mn.next=e}return mn}function mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(e){var n=Wo;return Wo+=1,yr===null&&(yr=[]),e=h0(yr,e,n),n=ge,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?ig:ag),e}function gu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return qo(e);if(e.$$typeof===Z)return;if(e.$$typeof===J)return Pn(e)}throw Error(s(438,String(e)))}function Xf(e){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ge.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=mu(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Rt;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function _u(e){var n=dn();return kf(n,Ye,e)}function kf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var C=x=null,z=null,$=n,lt=!1;do{var vt=$.lane&-536870913;if(vt!==$.lane?(Te&vt)===vt:(ya&vt)===vt){var Q=$.revertLane;if(Q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),vt===Os&&(lt=!0);else if((ya&Q)===Q){$=$.next,Q===Os&&(lt=!0);continue}else vt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(C=z=vt,x=f):z=z.next=vt,ge.lanes|=Q,es|=Q;vt=$.action,zs&&a(f,vt),f=$.hasEagerState?$.eagerState:a(f,vt)}else Q={lane:vt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(C=z=Q,x=f):z=z.next=Q,ge.lanes|=vt,es|=vt;$=$.next}while($!==null&&$!==n);if(z===null?x=f:z.next=C,!ci(f,e.memoizedState)&&(gn=!0,lt&&(a=vr,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=z,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Wf(e){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);ci(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function E0(e,n,a){var r=ge,u=dn(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ci((Ye||u).memoizedState,a);if(x&&(u.memoizedState=a,gn=!0),u=u.queue,Zf(A0.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||x||mn!==null&&(mn.memoizedState.tag&1)!==0,Er(e?9:8,{destroy:void 0},b0.bind(null,r,u,a,n),null),e){if(r.flags|=2048,Ke===null)throw Error(s(349));f||(ya&127)!==0||T0(r,n,a)}return a}function T0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=mu(),ge.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function b0(e,n,a,r){n.value=a,n.getSnapshot=r,R0(n)&&C0(e)}function A0(e,n,a){return a(function(){R0(n)&&C0(e)})}function R0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ci(e,a)}catch{return!0}}function C0(e){var n=Cs(e,2);n!==null&&ri(n,e,2)}function qf(e){var n=Zn();if(typeof e=="function"){var a=e;if(e=a(),zs){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function w0(e,n,a,r){return e.baseState=a,kf(e,Ye,typeof r=="function"?r:Ea)}function LM(e,n,a,r,u){if(xu(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Et.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,D0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function D0(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=Et.T,x={};x.types=f!==null?f.types:null,Et.T=x;try{var C=a(u,r),z=Et.S;z!==null&&z(x,C),N0(e,n,C)}catch($){Yf(e,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),Et.T=f}}else try{f=a(u,r),N0(e,n,f)}catch($){Yf(e,n,$)}}function N0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){U0(e,n,r)},function(r){return Yf(e,n,r)}):U0(e,n,a)}function U0(e,n,a){n.status="fulfilled",n.value=a,L0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,D0(e,a)))}function Yf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,L0(n),n=n.next;while(n!==r)}e.action=null}function L0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function O0(e,n){return n}function P0(e,n){if(Me){var a=Ke.formState;if(a!==null){t:{var r=ge;if(Me){if(Qe){e:{for(var u=Qe,f=Ri;u.nodeType!==8;){if(!f){u=null;break e}if(u=wi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=wi(u.nextSibling),r=u.data==="F!";break t}}Xa(r)}r=!1}r&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:O0,lastRenderedState:n},a.queue=r,a=tg.bind(null,ge,r),r.dispatch=a,r=qf(!1),f=$f.bind(null,ge,!1,r.queue),r=Zn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=LM.bind(null,ge,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function I0(e){var n=dn();return F0(n,Ye,e)}function F0(e,n,a){if(n=kf(e,n,O0)[0],e=_u(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=qo(n)}catch(x){throw x===Sr?ou:x}else r=n;n=dn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Er(9,{destroy:void 0},OM.bind(null,u,a),null)),[r,f,e]}function OM(e,n){e.action=n}function B0(e){var n=dn(),a=Ye;if(a!==null)return F0(n,a,e);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Er(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=ge.updateQueue,n===null&&(n=mu(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function z0(){return dn().memoizedState}function vu(e,n,a,r){var u=Zn();ge.flags|=e,u.memoizedState=Er(1|n,{destroy:void 0},a,r===void 0?null:r)}function Su(e,n,a,r){var u=dn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ye!==null&&r!==null&&Bf(r,Ye.memoizedState.deps)?u.memoizedState=Er(n,f,a,r):(ge.flags|=e,u.memoizedState=Er(1|n,f,a,r))}function H0(e,n){vu(8390656,8,e,n)}function Zf(e,n){Su(2048,8,e,n)}function PM(e){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=mu(),ge.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function G0(e){var n=dn().memoizedState;return PM({ref:n,nextImpl:e}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function V0(e,n){return Su(4,2,e,n)}function X0(e,n){return Su(4,4,e,n)}function k0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function W0(e,n,a){a=a!=null?a.concat([e]):null,Su(4,4,k0.bind(null,n,e),a)}function Kf(){}function q0(e,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Bf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Y0(e,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Bf(n,r[1]))return r[0];if(r=e(),zs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function Qf(e,n,a){return a===void 0||(ya&1073741824)!==0&&(Te&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=i_(),ge.lanes|=e,es|=e,a)}function Z0(e,n,a,r){return ci(a,n)?a:Ka.current!==null?(e=Qf(e,a,r),ci(e,n)||(gn=!0),e):(ya&106)===0||(ya&1073741824)!==0&&(Te&261930)===0?(gn=!0,e.memoizedState=a):(e=i_(),ge.lanes|=e,es|=e,n)}function K0(e,n,a,r,u){var f=Bt.p;Bt.p=f!==0&&8>f?f:8;var x=Et.T,C={};C.types=x!==null?x.types:null,Et.T=C,$f(e,!1,n,a);try{var z=u(),$=Et.S;if($!==null&&$(C,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var lt=DM(z,r);Yo(e,n,lt,mi(e))}else Yo(e,n,r,mi(e))}catch(vt){Yo(e,n,{then:function(){},status:"rejected",reason:vt},mi())}finally{Bt.p=f,x!==null&&C.types!==null&&(x.types=C.types),Et.T=x}}function IM(){}function Jf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Q0(e).queue;K0(e,u,n,re,a===null?IM:function(){return J0(e),a(r)})}function Q0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function J0(e){var n=Q0(e);n.next===null&&(n=e.alternate.memoizedState),Yo(e,n.next.queue,{},mi())}function jf(){return Pn(Vr)}function j0(){return dn().memoizedState}function $0(){return dn().memoizedState}function FM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();e=Ya(a);var r=Za(n,e,a);r!==null&&(ri(r,n,a),Go(r,n,a)),n={cache:Af()},e.payload=n;return}n=n.return}}function BM(e,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xu(e)?eg(n,a):(a=_f(e,n,a,r),a!==null&&(ri(a,e,r),ng(a,n,r)))}function tg(e,n,a){var r=mi();Yo(e,n,a,r)}function Yo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xu(e))eg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,C=f(x,a);if(u.hasEagerState=!0,u.eagerState=C,ci(C,x))return Jl(e,n,u,0),Ke===null&&Ql(),!1}catch{}if(a=_f(e,n,u,r),a!==null)return ri(a,e,r),ng(a,n,r),!0}return!1}function $f(e,n,a,r){if(r={lane:2,revertLane:Xh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xu(e)){if(n)throw Error(s(479))}else n=_f(e,a,r,2),n!==null&&ri(n,e,2)}function xu(e){var n=e.alternate;return e===ge||n!==null&&n===ge}function eg(e,n){Mr=du=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ng(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Eo(e,a)}}var Mu={readContext:Pn,use:gu,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},ig={readContext:Pn,use:gu,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:H0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,vu(4194308,4,k0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return vu(4194308,4,e,n)},useInsertionEffect:function(e,n){vu(4,2,e,n)},useMemo:function(e,n){var a=Zn();n=n===void 0?null:n;var r=e();if(zs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Zn();if(a!==void 0){var u=a(n);if(zs){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=BM.bind(null,ge,e),[r.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=qf(e);var n=e.queue,a=tg.bind(null,ge,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(e,n){var a=Zn();return Qf(a,e,n)},useTransition:function(){var e=qf(!1);return e=K0.bind(null,ge,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=ge,u=Zn();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(Te&127)!==0||T0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,H0(A0.bind(null,r,f,e),[e]),r.flags|=2048,Er(9,{destroy:void 0},b0.bind(null,r,f,a,n),null),a},useId:function(){var e=Zn(),n=Ke.identifierPrefix;if(Me){var a=Qi,r=Ki;a=(r&~(1<<32-Wt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=pu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=NM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:jf,useFormState:P0,useActionState:P0,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,ge,!0,a),a.dispatch=n,[e,n]},useMemoCache:Xf,useCacheRefresh:function(){return Zn().memoizedState=FM.bind(null,ge)},useEffectEvent:function(e){var n=Zn(),a={impl:e};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ag={readContext:Pn,use:gu,useCallback:q0,useContext:Pn,useEffect:Zf,useImperativeHandle:W0,useInsertionEffect:V0,useLayoutEffect:X0,useMemo:Y0,useReducer:_u,useRef:z0,useState:function(){return _u(Ea)},useDebugValue:Kf,useDeferredValue:function(e,n){var a=dn();return Z0(a,Ye.memoizedState,e,n)},useTransition:function(){var e=_u(Ea)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:qo(e),n]},useSyncExternalStore:E0,useId:j0,useHostTransitionStatus:jf,useFormState:I0,useActionState:I0,useOptimistic:function(e,n){var a=dn();return w0(a,Ye,e,n)},useMemoCache:Xf,useCacheRefresh:$0,useEffectEvent:G0},zM={readContext:Pn,use:gu,useCallback:q0,useContext:Pn,useEffect:Zf,useImperativeHandle:W0,useInsertionEffect:V0,useLayoutEffect:X0,useMemo:Y0,useReducer:Wf,useRef:z0,useState:function(){return Wf(Ea)},useDebugValue:Kf,useDeferredValue:function(e,n){var a=dn();return Ye===null?Qf(a,e,n):Z0(a,Ye.memoizedState,e,n)},useTransition:function(){var e=Wf(Ea)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:qo(e),n]},useSyncExternalStore:E0,useId:j0,useHostTransitionStatus:jf,useFormState:B0,useActionState:B0,useOptimistic:function(e,n){var a=dn();return Ye!==null?w0(a,Ye,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Xf,useCacheRefresh:$0,useEffectEvent:G0};function th(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var eh={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=mi(),u=Ya(r);u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(ri(n,e,r),Go(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=mi(),u=Ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(ri(n,e,r),Go(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=mi(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Za(e,r,a),n!==null&&(ri(n,e,a),Go(n,e,a))}};function sg(e,n,a,r,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Lo(a,r)||!Lo(u,f):!0}function rg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&eh.enqueueReplaceState(n,n.state,null)}function Hs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function og(e){Kl(e)}function lg(e){console.error(e)}function ug(e){Kl(e)}function yu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function cg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function nh(e,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){yu(e,n)},a}function fg(e){return e=Ya(e),e.tag=3,e}function hg(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){cg(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){cg(n,a,r),typeof u!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function HM(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,u,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Xn===null?Xu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===lu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Hh(e,r,u)),!1;case 22:return a.flags|=65536,r===lu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Hh(e,r,u)),!1}throw Error(s(435,a.tag))}return Hh(e,r,u),Xu(),!1}if(Me)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==yf&&(e=Error(s(422),{cause:r}),Io(Ti(e,a)))):(r!==yf&&(n=Error(s(423),{cause:r}),Io(Ti(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Ti(r,a),u=nh(e.stateNode,r,u),Uf(e,u),cn!==4&&(cn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ti(f,a),el===null?el=[f]:el.push(f),cn!==4&&(cn=2),n===null)return!0;r=Ti(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=nh(a.stateNode,r,e),Uf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ns===null||!ns.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=fg(u),hg(u,e,a,r),Uf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ih=Error(s(461)),gn=!1;function yn(e,n,a,r){n.child=e===null?g0(n,null,a,r):Bs(n,e.child,a,r)}function dg(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var C in r)C!=="ref"&&(x[C]=r[C])}else x=r;return Ls(n),r=zf(e,n,a,x,f,u),C=Hf(),e!==null&&!gn?(Gf(e,n,u),Ta(e,n,u)):(Me&&C&&eu(n),n.flags|=1,yn(e,n,r,u),n.child)}function pg(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!vf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,mg(e,n,f,r,u)):(e=$l(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!fh(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Lo,a(x,r)&&e.ref===n.ref)return Ta(e,n,u)}return n.flags|=1,e=va(f,r),e.ref=n.ref,e.return=n,n.child=e}function mg(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Lo(f,r)&&e.ref===n.ref)if(gn=!1,n.pendingProps=r=f,fh(e,u))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,Ta(e,n,u)}return ah(e,n,a,r,u)}function gg(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return _g(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ru(n,f!==null?f.cachePool:null),f!==null?S0(n,f):Of(),x0(n);else return r=n.lanes=536870912,_g(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ru(n,f.cachePool),S0(n,f),Ja(),n.memoizedState=null):(e!==null&&ru(n,null),Of(),Ja());return yn(e,n,u,a),n.child}function Zo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _g(e,n,a,r,u){var f=Cf();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&ru(n,null),Of(),x0(n),e!==null&&Us(e,n,r,!0),n.childLanes=u,null}function Eu(e,n){return n=Tu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function vg(e,n,a){return Bs(n,e.child,null,a),e=Eu(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function GM(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(r.mode==="hidden")return e=Eu(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Zo(null,e);if(If(n),(e=Qe)?(e=k_(e,Ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=e0(e),a.return=n,n.child=a,Rn=n,Qe=null)):e=null,e===null)throw Xa(n);return n.lanes=536870912,null}return Eu(n,r)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(If(n),u)if(n.flags&256)n.flags&=-257,n=vg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Us(e,n,a,!1),u=(a&e.childLanes)!==0,gn||u){if(Ka.current===null){if(r=Ke,r!==null&&(x=Ba(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Cs(e,x),ri(r,e,x),ih;Xu()}n=vg(e,n,a)}else e=f.treeContext,Qe=wi(x.nextSibling),Rn=n,Me=!0,Va=null,Ri=!1,e!==null&&a0(n,e),n=Eu(n,r),n.flags|=134221824;return n}return e=va(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Tr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ah(e,n,a,r,u){return Ls(n),a=zf(e,n,a,r,void 0,u),r=Hf(),e!==null&&!gn?(Gf(e,n,u),Ta(e,n,u)):(Me&&r&&eu(n),n.flags|=1,yn(e,n,a,u),n.child)}function Sg(e,n,a,r,u,f){return Ls(n),n.updateQueue=null,a=y0(n,r,a,u),M0(e),r=Hf(),e!==null&&!gn?(Gf(e,n,f),Ta(e,n,f)):(Me&&r&&eu(n),n.flags|=1,yn(e,n,a,f),n.child)}function xg(e,n,a,r,u){if(Ls(n),n.stateNode===null){var f=pr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Pn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=eh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Df(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Pn(x):pr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(th(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&eh.enqueueReplaceState(f,f.state,null),Xo(n,r,f,u),Vo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,z=Hs(a,C);f.props=z;var $=f.context,lt=a.contextType;x=pr,typeof lt=="object"&&lt!==null&&(x=Pn(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||$!==x)&&rg(n,f,r,x),qa=!1;var Q=n.memoizedState;f.state=Q,Xo(n,r,f,u),Vo(),$=n.memoizedState,C||Q!==$||qa?(typeof vt=="function"&&(th(n,a,vt,r),$=n.memoizedState),(z=qa||sg(n,a,z,r,Q,$,x))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Nf(e,n),x=n.memoizedProps,lt=Hs(a,x),f.props=lt,vt=n.pendingProps,Q=f.context,$=a.contextType,z=pr,typeof $=="object"&&$!==null&&(z=Pn($)),C=a.getDerivedStateFromProps,($=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==vt||Q!==z)&&rg(n,f,r,z),qa=!1,Q=n.memoizedState,f.state=Q,Xo(n,r,f,u),Vo();var ot=n.memoizedState;x!==vt||Q!==ot||qa||e!==null&&e.dependencies!==null&&au(e.dependencies)?(typeof C=="function"&&(th(n,a,C,r),ot=n.memoizedState),(lt=qa||sg(n,a,lt,r,Q,ot,z)||e!==null&&e.dependencies!==null&&au(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ot,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ot,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ot),f.props=r,f.state=ot,f.context=z,r=lt):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Tr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Bs(n,e.child,null,u),n.child=Bs(n,null,a,u)):yn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ta(e,n,u),e}function Mg(e,n,a,r){return Ds(),n.flags|=256,yn(e,n,a,r),n.child}var sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rh(e){return{baseLanes:e,cachePool:c0()}}function oh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=pi),e}function yg(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Fn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(u?Qa(n):Ja(),(e=Qe)?(e=k_(e,Ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=e0(e),a.return=n,n.child=a,Rn=n,Qe=null)):e=null,e===null)throw Xa(n);return rd(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Ja(),u=n.mode,f=Tu({mode:"hidden",children:f},u),r=ws(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=rh(a),r.childLanes=oh(e,x,a),n.memoizedState=sh,Zo(null,r)):(Qa(n),lh(n,f))}var C=e.memoizedState;if(C!==null){var z=C.dehydrated;if(z!==null)return VM(e,n,f,x,r,z,C,a)}return u?(Ja(),u=r.fallback,f=n.mode,C=e.child,z=C.sibling,r=va(C,{mode:"hidden",children:r.children}),r.subtreeFlags=C.subtreeFlags&1206910976,z!==null?u=va(z,u):(u=ws(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Zo(null,r),r=n.child,u=e.child.memoizedState,u===null?u=rh(a):(f=u.cachePool,f!==null?(C=pn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=c0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=oh(e,x,a),n.memoizedState=sh,Zo(e.child,r)):(Qa(n),a=e.child,e=a.sibling,a=va(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function lh(e,n){return n=Tu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Tu(e,n){return e=ni(22,e,null,n),e.lanes=0,e}function bu(e,n,a){return Bs(n,e.child,null,a),e=lh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function VM(e,n,a,r,u,f,x,C){if(a)return n.flags&256?(Qa(n),n.flags&=-257,bu(e,n,C)):n.memoizedState!==null?(Ja(),n.child=e.child,n.flags|=128,null):(Ja(),f=u.fallback,x=n.mode,u=Tu({mode:"visible",children:u.children},x),f=ws(f,x,C,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Bs(n,e.child,null,C),u=n.child,u.memoizedState=rh(C),u.childLanes=oh(e,r,C),n.memoizedState=sh,Zo(null,u));if(Qa(n),rd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Io({value:u,source:null,stack:null})),bu(e,n,C)}if(gn||Us(e,n,C,!1),r=(C&e.childLanes)!==0,gn||r){if(Ka.current!==null)return bu(e,n,C);if(r=Ke,r!==null&&(u=Ba(r,C),u!==0&&u!==x.retryLane))throw x.retryLane=u,Cs(e,u),ri(r,e,u),ih;return sd(f)||Xu(),bu(e,n,C)}return sd(f)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,Qe=wi(f.nextSibling),Rn=n,Me=!0,Va=null,Ri=!1,e!==null&&a0(n,e),n=lh(n,u.children),n.flags|=134221824,n)}function Eg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),iu(e.return,n,a)}function Tg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&hu(a)===null&&(n=e),e=e.sibling}return n}function Au(e,n,a,r,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function uh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function ch(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=Fn.current;if(n.flags&128)return ko(n,x),null;var C=(x&2)!==0;if(C?(x=x&1|2,n.flags|=128):x&=1,ko(n,x),u==="backwards"&&e!==null?(uh(e),yn(e,n,r,a),uh(e)):yn(e,n,r,a),r=Me?Po:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Eg(e,a,n);else if(e.tag===19)Eg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=Tg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,uh(n)),Au(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&hu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Au(n,!0,a,null,f,r);break;case"together":Au(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Tg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Au(n,!1,u,a,f,r)}return n.child}function bg(e,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),yn(e,n,r.children,a),n.child}function Ta(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),es|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Us(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=va(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=va(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function fh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&au(e)))}function XM(e,n,a){switch(n.tag){case 3:Ln(n,n.stateNode.containerInfo),ka(n,pn,e.memoizedState.cache),Ds();break;case 27:case 5:Vn(n);break;case 4:Ln(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Us(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?yg(e,n,a):(Qa(n),e=Ta(e,n,a),e!==null?e.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return ch(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Us(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return ch(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ko(n,Fn.current),r)break;return null;case 22:return n.lanes=0,gg(e,n,a,n.pendingProps);case 24:ka(n,pn,e.memoizedState.cache)}return Ta(e,n,a)}function Ag(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!fh(e,a)&&(n.flags&128)===0)return gn=!1,XM(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,Me&&(n.flags&1048576)!==0&&i0(n,Po,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Is(n.elementType),n.type=e,typeof e=="function")vf(e)?(r=Hs(e,r),n.tag=1,n=xg(null,n,e,r,a)):(n.tag=0,n=ah(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===q){n.tag=11,n=dg(null,n,e,r,a);break t}else if(u===et){n.tag=14,n=pg(null,n,e,r,a);break t}else if(u===J){n.tag=10,n.type=e,n=bg(null,n,a);break t}}throw n=Pt(e)||e,Error(s(306,n,""))}}return n;case 0:return ah(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Hs(r,n.pendingProps),xg(e,n,r,u,a);case 3:t:{if(Ln(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Nf(e,n),Xo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,ka(n,pn,r),r!==f.cache&&bf(n,[pn],a,!0),Vo(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Mg(e,n,r,a);break t}else if(r!==u){u=Ti(Error(s(424)),n),Io(u),n=Mg(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=wi(e.firstChild),Rn=n,Me=!0,Va=null,Ri=!0,a=g0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ds(),r===u){n=Ta(e,n,a);break t}yn(e,n,r,a)}n=n.child}return n;case 26:return Tr(e,n),e===null?(a=J_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=D_(n.type,n.pendingProps,hn.current,n)):n.memoizedState=J_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Vn(n),e===null&&Me&&(r=n.stateNode=Y_(n.type,n.pendingProps,hn.current),Rn=n,Ri=!0,u=Qe,ss(n.type)?(od=u,Qe=wi(r.firstChild)):Qe=u),yn(e,n,n.pendingProps.children,a),Tr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((u=r=Qe)&&(r=Fy(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,Rn=n,Qe=wi(r.firstChild),Ri=!1,u=!0):u=!1),u||Xa(n)),Vn(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,r=f.children,jh(u,f)?r=null:x!==null&&jh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=zf(e,n,UM,null,null,a),Vr._currentValue=u),Tr(e,n),yn(e,n,r,a),n.child;case 6:return e===null&&Me&&((e=a=Qe)&&(a=By(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,Rn=n,Qe=null,e=!0):e=!1),e||Xa(n)),null;case 13:return yg(e,n,a);case 4:return Ln(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Bs(n,null,r,a):yn(e,n,r,a),n.child;case 11:return dg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Tr(e,n),yn(e,n,r,a),n.child;case 8:return yn(e,n,n.pendingProps.children,a),n.child;case 12:return yn(e,n,n.pendingProps.children,a),n.child;case 10:return bg(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ls(n),u=Pn(u),r=r(u),n.flags|=1,yn(e,n,r,a),n.child;case 14:return pg(e,n,n.type,n.pendingProps,a);case 15:return mg(e,n,n.type,n.pendingProps,a);case 19:return ch(e,n,a);case 31:return GM(e,n,a);case 22:return gg(e,n,a,n.pendingProps);case 24:return Ls(n),r=Pn(pn),e===null?(u=Cf(),u===null&&(u=Ke,f=Af(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Df(n),ka(n,pn,u)):((e.lanes&a)!==0&&(Nf(e,n),Xo(n,null,null,a),Vo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,pn,r)):(r=f.cache,ka(n,pn,r),r!==u.cache&&bf(n,[pn],a,!0))),yn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Me&&eu(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Tr(e,n),yn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ba(e){e.flags|=4}function hh(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?ev(n,r):ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(o_())e.flags|=8192;else throw Fs=lu,wf}else e.flags&=-16777217}function Rg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!nv(n))if(o_())e.flags|=8192;else throw Fs=lu,wf}function Ru(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?nr():536870912,e.lanes|=n,wr|=n)}function Ko(e,n){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function kM(e,n,a){var r=n.pendingProps;switch(Mf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ma(pn),K(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(_r(n)?ba(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ba(n),f!==null?(Je(n),Rg(n,f)):(Je(n),hh(n,u,null,r,a))):f?f!==e.memoizedState?(ba(n),Je(n),Rg(n,f)):(Je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&ba(n),Je(n),hh(n,u,e,r,a)),null;case 27:if(Be(n),a=hn.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}e=fn.current,_r(n)?s0(n):(e=Y_(u,r,a),n.stateNode=e,ba(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Be(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=fn.current,_r(n))s0(n);else{var x=rl(hn.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[Mn]=n,f[On]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(zn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ba(n)}}return Je(n),n.subtreeFlags&=-33554433,hh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=hn.current,_r(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Mn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||A_(e.nodeValue,a)),e||Xa(n,!0)}else e=rl(e).createTextNode(r),e[Mn]=n,n.stateNode=e}return Je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=_r(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Mn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),e=!1}else a=Ef(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=_r(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Mn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Ef(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ru(n,n.updateQueue),Je(n),null);case 4:return K(),e===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ma(n.type),Je(n),null;case 19:if(Ff(n),r=n.memoizedState,r===null)return Je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Ko(r,!1);else{if(cn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=hu(e),f!==null){for(n.flags|=128,Ko(r,!1),e=f.updateQueue,n.updateQueue=e,Ru(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)t0(a,e),a=a.sibling;return ko(n,Fn.current&1|2),Me&&Sa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ht()>zu&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304)}else{if(!u)if(e=hu(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Ru(n,e),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Me)return Je(n),null}else 2*ht()-r.renderingStartTime>zu&&a!==536870912&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ht(),e.sibling=null,f=Fn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Me?ko(n,f):(a=f,ee(In,n),ee(Fn,a),Xn===null&&(Xn=n)),Me&&Sa(n,r.treeForkCount),e}return Je(n),null;case 22:case 23:return fi(n),Pf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Ru(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ue(Ps),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(pn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function WM(e,n){switch(Mf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(pn),K(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Be(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ff(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return K(),null;case 10:return Ma(n.type),null;case 22:case 23:return fi(n),Pf(),e!==null&&Ue(Ps),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(pn),null;case 25:return null;default:return null}}function Cg(e,n){switch(Mf(n),n.tag){case 3:Ma(pn),K();break;case 26:case 27:case 5:Be(n);break;case 4:K();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Ff(n);break;case 10:Ma(n.type);break;case 22:case 23:fi(n),Pf(),e!==null&&Ue(Ps);break;case 24:Ma(pn)}}function Qo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(C){Ge(n,n.return,C)}}function ja(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var x=r.inst,C=x.destroy;if(C!==void 0){x.destroy=void 0,u=n;var z=a,$=C;try{$()}catch(lt){Ge(u,z,lt)}}}r=r.next}while(r!==f)}}catch(lt){Ge(n,n.return,lt)}}function wg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{v0(n,a)}catch(r){Ge(e,e.return,r)}}}function Dg(e,n,a){a.props=Hs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(e,n,r)}}function Ji(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=ga(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=F_(f)),r=u.ref;break;case 7:if(e.stateNode===null){var x=new gi(e);g(e.child,!1,Py,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(C){Ge(e,n,C)}}function Bn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ge(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(e,n,u)}else a.current=null}function Cu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)X_(e.stateNode,n[a])}function Ng(e){for(var n=e.return;n!==null&&(ph(n)&&X_(e.stateNode,n.stateNode),!dh(n));)n=n.return}function Jo(e){for(var n=e.return;n!==null&&(ph(n)&&Iy(e.stateNode,n.stateNode),!dh(n));)n=n.return}function dh(e){return e.tag===5||e.tag===3||e.tag===27}function ph(e){return e&&e.tag===7&&e.stateNode!==null}function mh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ge(e,e.return,u)}}function gh(e,n,a){try{var r=e.stateNode;_y(r,e.type,a,n),r[On]=n}catch(u){Ge(e,e.return,u)}}function Ug(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ss(e.type)||e.tag===4}function _h(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Ug(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ss(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vh(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Cu(e,r),se=!0;else if(u!==4&&(u===27&&(Cu(e,r),r=null,ss(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(vh(e,n,a,r),e=e.sibling;e!==null;)vh(e,n,a,r),e=e.sibling}function wu(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Cu(e,r),se=!0;else if(u!==4&&(u===27&&(Cu(e,r),r=null,ss(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(wu(e,n,a,r),e=e.sibling;e!==null;)wu(e,n,a,r),e=e.sibling}function Lg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);zn(n,r,a),n[Mn]=e,n[On]=a}catch(f){Ge(e,e.return,f)}}var Du=!1,hi=null;function Og(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Du=!0)}var ji=null;function Pg(){var e=ji;return ji=null,e}var ii=0;function br(e,n,a,r,u){return ii=0,Ig(e.child,n,a,r,u)}function Ig(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var C=ed(x);r.push(C),C.view&&(f=!0)}else f||ed(x).view&&(f=!0);Du=!0,P_(x,ii===0?n:n+"_"+ii,a),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Ig(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function $i(e,n){for(;e!==null;)e.tag===5?I_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$i(e.child,n)),e=e.sibling}function Nu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Nu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=_a(n.default,n.share),n!=="none"&&(br(e,a,n,null,!1)||$i(e.child,!1))}e=e.sibling}}function Sh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=ga(r,a),f=_a(r.default,a.paired?r.share:r.enter);f!=="none"?br(e,u,f,null,!1)?(Nu(e),a.paired||n||Lr(e,r.onEnter)):$i(e.child,!1):Nu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Sh(e,n),e=e.sibling;else Nu(e)}function xh(e){if(hi!==null&&hi.size!==0){var n=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=_a(a.default,a.share);if(f!=="none"&&(br(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Lr(e,a.onShare)):$i(e.child,!1)),n.delete(r),n.size===0)break}}}xh(e)}e=e.sibling}}}function Mh(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=hi!==null?hi.get(a):void 0,u=_a(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(br(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,hi.delete(a),Lr(e,n.onShare)):Lr(e,n.onExit):$i(e.child,!1)),hi!==null&&xh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Mh(e),e=e.sibling;else hi!==null&&xh(e)}function Fg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=_a(n.default,n.update),e.flags&=-5,n!=="none"&&br(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fg(e);e=e.sibling}}function yh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,$i(e.child,!1))}yh(e)}e=e.sibling}}function Uu(e){if(e.tag===30)e.stateNode.paired=null,$i(e.child,!1),yh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Uu(e),e=e.sibling;else yh(e)}function Bg(e){for(e=e.child;e!==null;)e.tag===30?$i(e.child,!1):(e.subtreeFlags&33554432)!==0&&Bg(e),e=e.sibling}function Eh(e,n,a,r,u,f,x){for(var C=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&ii<f.length){var $=f[ii],lt=ed(z);($.view||lt.view)&&(C=!0);var vt;if(vt=(e.flags&4)===0)if(lt.clip)vt=!0;else{vt=$.rect;var Q=lt.rect;vt=vt.y!==Q.y||vt.x!==Q.x||vt.height!==Q.height||vt.width!==Q.width}vt&&(e.flags|=4),lt.abs?lt=!$.abs:($=$.rect,lt=lt.rect,lt=$.height!==lt.height||$.width!==lt.width),lt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&P_(z,ii===0?a:a+"_"+ii,u),C&&(e.flags&4)!==0||(ji===null&&(ji=[]),ji.push(z,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Eh(e,n.child,a,r,u,f,x)&&(C=!0));n=n.sibling}return C}function zg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=ga(a,r),f=_a(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var C=e.child;ii=0,u=Eh(r,C,u,u,f,x,!1),(e.flags&4)!==0&&u&&Lr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&zg(e);e=e.sibling}}var Cn=!1,Fe=!1,ta=!1,Th=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,wn=null,ea=!1,jo=!1,Lu=!1,bh=!1;function qM(e,n,a){if(e=e.containerInfo,Qh=Xr,e=km(e),ff(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var C=0,z=-1,$=-1,lt=0,vt=0,Q=e,ot=null;e:for(;;){for(var Gt;Q!==r||f!==0&&Q.nodeType!==3||(z=C+f),Q!==x||u!==0&&Q.nodeType!==3||($=C+u),Q.nodeType===3&&(C+=Q.nodeValue.length),(Gt=Q.firstChild)!==null;)ot=Q,Q=Gt;for(;;){if(Q===e)break e;if(ot===r&&++lt===f&&(z=C),ot===x&&++vt===u&&($=C),(Gt=Q.nextSibling)!==null)break;Q=ot,ot=Q.parentNode}Q=Gt}r=z===-1||$===-1?null:{start:z,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Jh={focusedElem:e,selectionRange:r},Xr=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(e=wn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&Mh(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Og(e),Ou(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Mh(r),Ou(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Og(e),Ou(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,wn=r):(a&&Fg(e),Ou(a))}}hi=null}function Ou(e){for(;wn!==null;){var n=wn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Hs(n.type,u);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Ge(n,n.return,C)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ad(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ad(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=_a(u.default,u.update),u!=="none"&&br(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,wn=r;break}wn=n.return}}function Gg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(e,a),r&4&&Qo(5,a);break;case 1:if(na(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Ge(a,a.return,x)}else{var u=Hs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Ge(a,a.return,x)}}r&64&&wg(a),r&512&&Ji(a,a.return);break;case 3:if(na(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{v0(e,n)}catch(x){Ge(a,a.return,x)}}break;case 27:n===null&&r&4&&Lg(a);case 26:case 5:na(e,a),n===null&&r&4&&mh(a),r&512&&Ji(a,a.return);break;case 12:na(e,a);break;case 31:na(e,a),r&4&&Wg(e,a);break;case 13:na(e,a),r&4&&qg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ay.bind(null,a),zy(e,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Cn,u=Fe,Cn=r,(Fe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(e,a,r)):na(e,a),Cn=n,Fe=u}break;case 30:na(e,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:na(e,a)}}function Ah(e,n){for(e=e.child;e!==null;)Vg(e,n),e=e.sibling}function Vg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Ge(e,e.return,z)}Rh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,se=!0}catch(z){Ge(e,e.return,z)}break;case 18:try{var C=e.stateNode;n?O_(C,!0):O_(e.stateNode,!1)}catch(z){Ge(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Ah(e,n);break;default:Ah(e,n)}}function Rh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:Vg(a,r);break t;case 22:a.memoizedState===null&&Rh(a,r);break t;default:Rh(a,r)}}e=e.sibling}}function Xg(e){var n=e.alternate;n!==null&&(e.alternate=null,Xg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Dt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,ai=!1;function Fi(e,n,a){for(a=a.child;a!==null;)kg(e,n,a),a=a.sibling}function kg(e,n,a){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:Fe||Bn(a,n),Fi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Bn(a,n),Jo(a);var r=tn,u=ai;ss(a.type)&&(tn=a.stateNode,ai=!1),Fi(e,n,a),Z_(a.stateNode,a.type,a.memoizedProps),tn=r,ai=u;break;case 5:Fe||Bn(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=tn,u=ai,tn=null,Fi(e,n,a),tn=r,ai=u,tn!==null)if(ai)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),se=!0}catch(f){Ge(a,n,f)}else try{tn.removeChild(a.stateNode),se=!0}catch(f){Ge(a,n,f)}break;case 18:tn!==null&&(ai?(e=tn,L_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),kr(e)):L_(tn,a.stateNode));break;case 4:r=tn,u=ai,tn=a.stateNode.containerInfo,ai=!0,Fi(e,n,a),tn=r,ai=u;break;case 0:case 11:case 14:case 15:ja(2,a,n),Fe||ja(4,a,n),Fi(e,n,a);break;case 1:Fe||(Bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Dg(a,n,r)),Fi(e,n,a);break;case 21:Fi(e,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Fi(e,n,a),Fe=r;break;case 30:Bn(a,n),Fi(e,n,a);break;case 7:Fe||Bn(a,n),Fi(e,n,a);break;default:Fi(e,n,a)}}function Wg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kr(e)}catch(a){Ge(n,n.return,a)}}}function qg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kr(e)}catch(a){Ge(n,n.return,a)}}function YM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Hg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Hg),n;default:throw Error(s(435,e.tag))}}function Pu(e,n){var a=YM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=sy.bind(null,e,r);r.then(u,u)}})}function Kn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],x=e,C=n,z=C;t:for(;z!==null;){switch(z.tag){case 27:if(ss(z.type)){tn=z.stateNode,ai=!1;break t}break;case 5:tn=z.stateNode,ai=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,ai=!0;break t}z=z.return}if(tn===null)throw Error(s(160));kg(x,C,f),tn=null,ai=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Yg(n,e,a),n=n.sibling}var Bi=null;function Yg(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}Kn(n,e,a),Qn(e),u&4&&(ja(3,e,e.return),Qo(3,e),ja(5,e,e.return));break;case 1:Kn(n,e,a),Qn(e),u&512&&(Fe||r===null||Bn(r,r.return)),u&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Bi,Kn(n,e,a),Qn(e),u&512&&(Fe||r===null||Bn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Cn)e.stateNode=D_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[wt]||r[Mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),zn(r,n,a),r[Mn]=e,Ft(r),n=r;break t;case"link":if(f=tv("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=u.createElement(n),zn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=tv("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=u.createElement(n),zn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Mn]=e,Ft(r),n=r}e.stateNode=n}else Cn||fd(f,e.type,e.stateNode);else e.stateNode=$_(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):u.count--,a===null?Cn||fd(f,e.type,e.stateNode):$_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&gh(e,e.memoizedProps,r.memoizedProps);break;case 27:Kn(n,e,a),Qn(e),u&512&&(Fe||r===null||Bn(r,r.return)),r!==null&&u&4&&gh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ta,ta=!1,Kn(n,e,a),ta=f,Qn(e),u&512&&(Fe||r===null||Bn(r,r.return)),e.flags&32){n=e.stateNode;try{or(n,""),se=!0}catch(lt){Ge(e,e.return,lt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,gh(e,n,r!==null?r.memoizedProps:n)),u&1024&&(Th=!0);break;case 6:if(Kn(n,e,a),Qn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,se=!0}catch(lt){Ge(e,e.return,lt)}}break;case 3:if(se=!1,Qu=null,f=Bi,Bi=ol(n.containerInfo),Kn(n,e,a),Bi=f,Qn(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{kr(n.containerInfo)}catch(lt){Ge(e,e.return,lt)}Th&&(Th=!1,Zg(e)),se=!1;break;case 4:u=ta,ta=Cn,r=bs(),f=Bi,Bi=ol(e.stateNode.containerInfo),Kn(n,e,a),Qn(e),Bi=f,se&&jo&&(Lu=!0),se=r,ta=u;break;case 12:Kn(n,e,a),Qn(e);break;case 31:Kn(n,e,a),Qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Pu(e,n)));break;case 13:Kn(n,e,a),Qn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Bu=ht()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Pu(e,n)));break;case 22:f=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var C=Cn,z=Fe,$=ta;Cn=C||f,ta=$||f,Fe=z||x,Kn(n,e,a),Fe=z,ta=$,Cn=C,Qn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Cn||Fe||(n=x||Fe,a=Cn,r=Fe,Cn=f||Cn,Fe=n,$a(e,2),Cn=a,Fe=r),!f&&ta||Ah(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Pu(e,a))));break;case 19:Kn(n,e,a),Qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Pu(e,n)));break;case 30:u&512&&(Fe||r===null||Bn(r,r.return)),u=bs(),f=jo,x=(a&335544064)===a,C=e.memoizedProps,jo=x&&_a(C.default,C.update)!=="none",Kn(n,e,a),Qn(e),x&&r!==null&&se&&(e.flags|=4),jo=f,se=u;break;case 21:break;case 7:u&512&&(Fe||r===null||Bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Kn(n,e,a),Qn(e)}}function Qn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Ug(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(ph(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(dh(u))break;u=u.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,z=_h(e);wu(e,z,C,x);break;case 5:var $=a.stateNode;a.flags&32&&(or($,""),a.flags&=-33);var lt=_h(e);wu(e,lt,$,x);break;case 3:case 4:var vt=a.stateNode.containerInfo,Q=_h(e);vh(e,Q,vt,x);break;default:throw Error(s(161))}}catch(ot){Ge(e,e.return,ot)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Zg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Zg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Xr=!0,n.reset(),Xr=!1),e=e.sibling}}function Ar(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Kg(n,e),n=n.sibling;else zg(n)}function Kg(e,n){var a=e.alternate;if(a===null)Sh(e,!1);else switch(e.tag){case 3:if(bh=ea=!1,Pg(),Ar(n,e),!ea&&!Lu){if(e=ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];I_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bh=!0}ji=null;break;case 5:Ar(n,e);break;case 4:r=ea,ea=!1,Ar(n,e),ea&&(Lu=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Sh(e,!1):Ar(n,e));break;case 30:r=ea,u=Pg(),ea=!1,Ar(n,e),ea&&(e.flags|=4);var f=e.memoizedProps,x=e.stateNode;n=ga(f,x),x=ga(a.memoizedProps,x);var C=_a(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ii=0,n=Eh(e,a,n,x,C,f,!0),ii!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Lr(e,e.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),ea=(e.flags&32)!==0?!0:r;break;default:Ar(n,e)}}function na(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Gg(e,n.alternate,n),n=n.sibling}function $a(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),$a(a,r);break;case 1:Bn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Dg(a,a.return,u),$a(a,r);break;case 27:(r&2)!==0&&Z_(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),$a(a,r);break;case 6:Jo(a);break;case 26:Bn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Fe||u.parentNode.removeChild(u),$a(a,r);break;case 22:a.memoizedState===null&&$a(a,r);break;case 30:Bn(a,a.return),$a(a,r);break;case 7:Bn(a,a.return);default:$a(a,r)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,x=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(u,f,a),Qo(4,f);break;case 1:if(zi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Ge(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var z=r.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)_0($[u],z)}catch(lt){Ge(r,r.return,lt)}}C&&x&64&&wg(f),Ji(f,f.return);break;case 27:(a&2)!==0&&Lg(f);case 5:f.tag!==5&&f.tag!==27||Ng(f),zi(u,f,a),C&&r===null&&x&4&&mh(f),Ji(f,f.return);break;case 6:Ng(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Cn||fd(ol(z.ownerDocument),f.type,z),zi(u,f,a),C&&r===null&&x&4&&mh(f),Ji(f,f.return);break;case 12:zi(u,f,a);break;case 31:zi(u,f,a),C&&x&4&&Wg(u,f);break;case 13:zi(u,f,a),C&&x&4&&qg(u,f);break;case 22:f.memoizedState===null&&zi(u,f,a),Ji(f,f.return);break;case 30:zi(u,f,a),Ji(f,f.return);break;case 7:Ji(f,f.return);default:zi(u,f,a)}n=n.sibling}}function Ch(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Fo(a))}function wh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Fo(e))}function Ci(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Qg(e,n,a,r),n=n.sibling;else u&&Bg(n)}function Qg(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Uu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(e,n,a,r),f&2048&&Qo(9,n);break;case 1:Ci(e,n,a,r);break;case 3:Ci(e,n,a,r),u&&bh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Fo(f)));break;case 12:if(f&2048){Ci(e,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,C=x.id,z=x.onPostCommit;typeof z=="function"&&z(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){Ge(n,n.return,$)}}else Ci(e,n,a,r);break;case 31:Ci(e,n,a,r);break;case 13:Ci(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,C=n.alternate,n.memoizedState!==null?(u&&C!==null&&C.memoizedState===null&&Uu(C),x._visibility&2?Ci(e,n,a,r):$o(e,n)):(u&&C!==null&&C.memoizedState!==null&&Uu(n),x._visibility&2?Ci(e,n,a,r):(x._visibility|=2,Rr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Ch(C,n);break;case 24:Ci(e,n,a,r),f&2048&&wh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),Ci(e,n,a,r);break;default:Ci(e,n,a,r)}}function Rr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,C=a,z=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:Rr(f,x,C,z,u),Qo(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Rr(f,x,C,z,u):$o(f,x):(lt._visibility|=2,Rr(f,x,C,z,u)),u&&$&2048&&Ch(x.alternate,x);break;case 24:Rr(f,x,C,z,u),u&&$&2048&&wh(x.alternate,x);break;default:Rr(f,x,C,z,u)}n=n.sibling}}function $o(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:$o(a,r),u&2048&&Ch(r.alternate,r);break;case 24:$o(a,r),u&2048&&wh(r.alternate,r);break;default:$o(a,r)}n=n.sibling}}var Gs=8192;function Vs(e,n,a){if(e.subtreeFlags&Gs)for(e=e.child;e!==null;)Jg(e,n,a),e=e.sibling}function Jg(e,n,a){switch(e.tag){case 26:Vs(e,n,a),e.flags&Gs&&(e.memoizedState!==null?$y(a,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&av(a,e)));break;case 5:Vs(e,n,a),e.flags&Gs&&(e=e.stateNode,(n&335544128)===n&&av(a,e));break;case 3:case 4:var r=Bi;Bi=ol(e.stateNode.containerInfo),Vs(e,n,a),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gs,Gs=16777216,Vs(e,n,a),Gs=r):Vs(e,n,a));break;case 30:if((e.flags&Gs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,hi===null&&(hi=new Map),hi.set(r,u)}Vs(e,n,a);break;default:Vs(e,n,a)}}function jg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function tl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,t_(r,e)}jg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$g(e),e=e.sibling}function $g(e){switch(e.tag){case 0:case 11:case 15:tl(e),e.flags&2048&&ja(9,e,e.return);break;case 3:tl(e);break;case 12:tl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Iu(e)):tl(e);break;default:tl(e)}}function Iu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,t_(r,e)}jg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Iu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Iu(n));break;default:Iu(n)}e=e.sibling}}function t_(e,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,wn=r;else t:for(a=e;wn!==null;){r=wn;var u=r.sibling,f=r.return;if(Xg(r),r===a){wn=null;break t}if(u!==null){u.return=f,wn=u;break t}wn=f}}}var ZM={getCacheForType:function(e){var n=Pn(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(pn).controller.signal}},KM=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Ke=null,ye=null,Te=0,He=0,di=null,ts=!1,Cr=!1,Dh=!1,Aa=0,cn=0,es=0,Xs=0,Fu=0,pi=0,wr=0,el=null,si=null,Nh=!1,Bu=0,e_=0,zu=1/0,Hu=null,ns=null,sn=0,Hi=null,ks=null,ia=0,Uh=0,Lh=null,n_=null,Dr=null,Nr=null,Ur=null,nl=0,Gu=null;function mi(){return(Ie&2)!==0&&Te!==0?Te&-Te:Et.T!==null?Xh():bo()}function i_(){if(pi===0)if((Te&536870912)===0||Me){var e=li;li<<=1,(li&3932160)===0&&(li=262144),pi=e}else pi=536870912;return e=In.current,e!==null&&(e.flags|=32),pi}function Lr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=F_(ga(e.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,r))}}function ri(e,n,a){(e===Ke&&(He===2||He===9)||e.cancelPendingCommit!==null)&&(Or(e,0),is(e,Te,pi,!1)),Fa(e,a),((Ie&2)===0||e!==Ke)&&(e===Ke&&((Ie&2)===0&&(Xs|=a),cn===4&&is(e,Te,pi,!1)),aa(e))}function a_(e,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ia(e,n),u=r?jM(e,n):Ph(e,n,!0),f=r;do{if(u===0){Cr&&!r&&is(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!QM(a)){u=Ph(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var C=e;u=el;var z=C.current.memoizedState.isDehydrated;if(z&&(Or(C,x).flags|=256),x=Ph(C,x,!1),x!==2&&x!==6){if(Dh&&!z){C.errorRecoveryDisabledLanes|=f,Xs|=f,u=4;break t}f=si,si=u,f!==null&&(si===null?si=f:si.push.apply(si,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Or(e,0),is(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:is(r,n,pi,!ts);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Bu+300-ht(),10<u)){if(is(r,n,pi,!ts),er(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=td(s_.bind(null,r,a,si,Hu,Nh,n,pi,Xs,wr,ts,f,"Throttled",-0,0),u);break t}s_(r,a,si,Hu,Nh,n,pi,Xs,wr,ts,f,null,-0,0)}}break}while(!0);aa(e)}function s_(e,n,a,r,u,f,x,C,z,$,lt,vt,Q,ot){e.timeoutHandle=-1;var Gt=n.subtreeFlags,Kt=(f&335544064)===f;if(vt=null,(Kt||Gt&8192||(Gt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},hi=null,Jg(n,f,vt),Kt&&(Gt=vt,Kt=e.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=cl.bind(Gt),Kt.finished.then(Gt,Gt))),Gt=(f&62914560)===f?Bu-ht():(f&4194048)===f?e_-ht():0,Gt=tE(vt,Gt),Gt!==null)){ia=f,e.cancelPendingCommit=Gt(d_.bind(null,e,n,f,a,r,u,x,C,z,$,lt,vt,null,Q,ot)),is(e,f,x,!$);return}d_(e,n,f,a,r,u,x,C,z,$,lt,vt)}function QM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ci(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function is(e,n,a,r){n=Mo(e,n),n&=~Fu,n&=~Xs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Wt(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&yo(e,a,n)}function Vu(){return(Ie&6)===0?(il(0),!1):!0}function Oh(){if(ye!==null){if(He===0)var e=ye.return;else e=ye,xa=Ns=null,Vf(e),xr=null,Ho=0,e=ye;for(;e!==null;)Cg(e.alternate,e),e=e.return;ye=null}}function Or(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,xy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,Oh(),Ke=e,ye=a=va(e.current,null),Te=n,He=0,di=null,ts=!1,Cr=Ia(e,n),Dh=!1,wr=pi=Fu=Xs=es=cn=0,si=el=null,Nh=!1,Aa=Mo(e,n),Ql(),a}function r_(e,n){ge=null,Et.H=Mu,n===Sr||n===ou?(n=d0(),He=3):n===wf?(n=d0(),He=4):He=n===ih?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,ye===null&&(cn=1,yu(e,Ti(n,e.current)))}function o_(){var e=In.current;return e===null?!0:(Te&4194048)===Te?Xn===null:(Te&62914560)===Te||(Te&536870912)!==0?e===Xn:!1}function l_(){var e=Et.H;return Et.H=Mu,e===null?Mu:e}function u_(){var e=Et.A;return Et.A=ZM,e}function Xu(){cn=4,ts||(Te&4194048)!==Te&&In.current!==null||(Cr=!0),(es&134217727)===0&&(Xs&134217727)===0||Ke===null||is(Ke,Te,pi,!1)}function Ph(e,n,a){var r=Ie;Ie|=2;var u=l_(),f=u_();(Ke!==e||Te!==n)&&(Hu=null,Or(e,n)),n=!1;var x=cn;t:do try{if(He!==0&&ye!==null){var C=ye,z=di;switch(He){case 8:Oh(),x=6;break t;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var $=He;if(He=0,di=null,Pr(e,C,z,$),a&&Cr){x=0;break t}break;default:$=He,He=0,di=null,Pr(e,C,z,$)}}JM(),x=cn;break}catch(lt){r_(e,lt)}while(!0);return n&&e.shellSuspendCounter++,xa=Ns=null,Ie=r,Et.H=u,Et.A=f,ye===null&&(Ke=null,Te=0,Ql()),x}function JM(){for(;ye!==null;)c_(ye)}function jM(e,n){var a=Ie;Ie|=2;var r=l_(),u=u_();Ke!==e||Te!==n?(Hu=null,zu=ht()+500,Or(e,n)):Cr=Ia(e,n);t:do try{if(He!==0&&ye!==null){n=ye;var f=di;e:switch(He){case 1:He=0,di=null,Pr(e,n,f,1);break;case 2:case 9:if(f0(f)){He=0,di=null,f_(n);break}n=function(){He!==2&&He!==9||Ke!==e||(He=7),aa(e)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:f0(f)?(He=0,di=null,f_(n)):(He=0,di=null,Pr(e,n,f,7));break;case 5:var x=null;switch(ye.tag){case 26:x=ye.memoizedState;case 5:case 27:var C=ye;if(x?nv(x):C.stateNode.complete){He=0,di=null;var z=C.sibling;if(z!==null)ye=z;else{var $=C.return;$!==null?(ye=$,ku($)):ye=null}break e}}He=0,di=null,Pr(e,n,f,5);break;case 6:He=0,di=null,Pr(e,n,f,6);break;case 8:Oh(),cn=6;break t;default:throw Error(s(462))}}$M();break}catch(lt){r_(e,lt)}while(!0);return xa=Ns=null,Et.H=r,Et.A=u,Ie=a,ye!==null?0:(Ke=null,Te=0,Ql(),cn)}function $M(){for(;ye!==null&&!Nt();)c_(ye)}function c_(e){var n=Ag(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?ku(e):ye=n}function f_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Sg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=Sg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Vf(n);var r=n;r===Rn&&(Me?(nu(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(nu(r),Me=!0));default:Cg(a,n),n=ye=t0(n,Aa),n=Ag(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?ku(e):ye=n}function Pr(e,n,a,r){xa=Ns=null,Vf(n),xr=null,Ho=0;var u=n.return;try{if(HM(e,u,n,a,Te)){cn=1,yu(e,Ti(a,e.current)),ye=null;return}}catch(f){if(u!==null)throw ye=u,f;cn=1,yu(e,Ti(a,e.current)),ye=null;return}n.flags&32768?(Me||r===1?e=!0:Cr||(Te&536870912)!==0?e=!1:(ts=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),h_(n,e)):ku(n)}function ku(e){var n=e;do{if((n.flags&32768)!==0){h_(n,ts);return}e=n.return;var a=kM(n.alternate,n,Aa);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=e}while(n!==null);cn===0&&(cn=5)}function h_(e,n){do{var a=WM(e.alternate,e);if(a!==null){a.flags&=32767,ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ye=e;return}ye=e=a}while(e!==null);cn=6,ye=null}function d_(e,n,a,r,u,f,x,C,z,$,lt,vt){e.cancelPendingCommit=null;do Wu();while(sn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Ke&&(ye=Ke=null,Te=0),ks=n,Hi=e,ia=a,Lh=u,n_=r,ty(e,n,a,x,C,z,vt)}}function ty(e,n,a,r,u,f,x){var C=n.lanes|n.childLanes;if(Uh=C,C|=gf,ar(e,a,C,r,u,f),Nr=null,(a&335544064)===a?(Ur=CM(e),r=10262):(Ur=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,ry(mt,function(){return zh(),null})):(e.callbackNode=null,e.callbackPriority=0),Du=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,u=Bt.p,Bt.p=2,f=Ie,Ie|=4;try{qM(e,n,a)}finally{Ie=f,Bt.p=u,Et.T=r}}sn=1,Du?Dr=Ay(x,e.containerInfo,Ur,Ih,Fh,ny,Bh,zh,ey):(Ih(),Fh(),Bh())}function ey(e){if(sn!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function ny(){sn===3&&(sn=0,Kg(ks,Hi),sn=4)}function Ih(){if(sn===1){sn=0;var e=Hi,n=ks,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var u=Bt.p;Bt.p=2;var f=Ie;Ie|=4;try{jo=Lu=!1,Yg(n,e,a),a=Jh;var x=km(e.containerInfo),C=a.focusedElem,z=a.selectionRange;if(x!==C&&C&&C.ownerDocument&&Xm(C.ownerDocument.documentElement,C)){if(z!==null&&ff(C)){var $=z.start,lt=z.end;if(lt===void 0&&(lt=$),"selectionStart"in C)C.selectionStart=$,C.selectionEnd=Math.min(lt,C.value.length);else{var vt=C.ownerDocument||document,Q=vt&&vt.defaultView||window;if(Q.getSelection){var ot=Q.getSelection(),Gt=C.textContent.length,Kt=Math.min(z.start,Gt),_e=z.end===void 0?Kt:Math.min(z.end,Gt);!ot.extend&&Kt>_e&&(x=_e,_e=Kt,Kt=x);var j=Vm(C,Kt),W=Vm(C,_e);if(j&&W&&(ot.rangeCount!==1||ot.anchorNode!==j.node||ot.anchorOffset!==j.offset||ot.focusNode!==W.node||ot.focusOffset!==W.offset)){var nt=vt.createRange();nt.setStart(j.node,j.offset),ot.removeAllRanges(),Kt>_e?(ot.addRange(nt),ot.extend(W.node,W.offset)):(nt.setEnd(W.node,W.offset),ot.addRange(nt))}}}}for(vt=[],ot=C;ot=ot.parentNode;)ot.nodeType===1&&vt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<vt.length;C++){var _t=vt[C];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Xr=!!Qh,Jh=Qh=null}finally{Ie=f,Bt.p=u,Et.T=r}}e.current=n,sn=2}}function Fh(){if(sn===2){sn=0;var e=Hi,n=ks,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var r=Bt.p;Bt.p=2;var u=Ie;Ie|=4;try{Gg(e,n.alternate,n)}finally{Ie=u,Bt.p=r,Et.T=a}}sn=3}}function Bh(){if(sn===4||sn===3){sn=0;var e=Dr;Dr=null,It();var n=Hi,a=ks,r=ia,u=n_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,ks=Hi=null,p_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ns=null),sr(r),a=a.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Et.T,f=Bt.p,Bt.p=2,Et.T=null;try{for(var x=n.onRecoverableError,C=0;C<u.length;C++){var z=u[C];x(z.value,{componentStack:z.stack})}}finally{Et.T=a,Bt.p=f}}if(u=Nr,x=Ur,Ur=null,u!==null&&(Nr=null,x===null&&(x=[]),e!==null))for(z=0;z<u.length;z++)a=(0,u[z])(x),a!==void 0&&e.finished.finally(a);(ia&3)!==0&&Wu(),aa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Gu?nl++:(nl=0,Gu=n):(nl=0,Gu=null),il(0)}}function p_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Fo(n)))}function Wu(){return Dr!==null&&(Dr.skipTransition(),Dr=null),Ih(),Fh(),Bh(),zh()}function zh(){if(sn!==5)return!1;var e=Hi,n=Uh;Uh=0;var a=sr(ia),r=Et.T,u=Bt.p;try{Bt.p=32>a?32:a,Et.T=null,a=Lh,Lh=null;var f=Hi,x=ia;if(sn=0,ks=Hi=null,ia=0,(Ie&6)!==0)throw Error(s(331));var C=Ie;if(Ie|=4,$g(f.current),Qg(f,f.current,x,a),Ie=C,il(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Qt,f)}catch{}return!0}finally{Bt.p=u,Et.T=r,p_(e,n)}}function m_(e,n,a){n=Ti(a,n),n=nh(e.stateNode,n,2),e=Za(e,n,2),e!==null&&(Fa(e,2),aa(e))}function Ge(e,n,a){if(e.tag===3)m_(e,e,a);else for(;n!==null;){if(n.tag===3){m_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ns===null||!ns.has(r))){e=Ti(a,e),a=fg(2),r=Za(n,a,2),r!==null&&(hg(a,r,n,e),Fa(r,2),aa(r));break}}n=n.return}}function Hh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new KM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Dh=!0,u.add(a),e=iy.bind(null,e,n,a),n.then(e,e))}function iy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ke===e&&(Te&a)===a&&((cn===4||cn===3&&(Te&62914560)===Te&&300>ht()-Bu)&&(Ie&2)===0?Or(e,0):Fu|=a,wr===Te&&(wr=0)),aa(e)}function g_(e,n){n===0&&(n=nr()),e=Cs(e,n),e!==null&&(Fa(e,n),aa(e))}function ay(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),g_(e,a)}function sy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),g_(e,a)}function ry(e,n){return At(e,n)}var Ir=null,Fr=null,Gh=!1,qu=!1,Vh=!1,as=0;function aa(e){e!==Fr&&e.next===null&&(Fr===null?Ir=Fr=e:Fr=Fr.next=e),qu=!0,Gh||(Gh=!0,ly())}function il(e,n){if(!Vh&&qu){Vh=!0;do for(var a=!1,r=Ir;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,C=r.pingedLanes;f=(1<<31-Wt(42|e)+1)-1,f&=u&~(x&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,x_(r,f))}else f=Te,f=er(r,r===Ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ia(r,f)||(a=!0,x_(r,f));r=r.next}while(a);Vh=!1}}function oy(){__()}function __(){qu=Gh=!1;var e=0;as!==0&&Sy()&&(e=as);for(var n=ht(),a=null,r=Ir;r!==null;){var u=r.next,f=v_(r,n);f===0?(r.next=null,a===null?Ir=u:a.next=u,u===null&&(Fr=a)):(a=r,(e!==0||(f&3)!==0)&&(qu=!0)),r=u}sn!==0&&sn!==5||il(e),as!==0&&(as=0)}function v_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-Wt(f),C=1<<x,z=u[x];z===-1?((C&a)===0||(C&r)!==0)&&(u[x]=da(C,n)):z<=n&&(e.expiredLanes|=C),f&=~C}if(n=Ke,a=Te,a=er(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(He===2||He===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&St(r),sr(a)){case 2:case 8:a=G;break;case 32:a=mt;break;case 268435456:a=Lt;break;default:a=mt}return r=S_.bind(null,e),a=At(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&St(r),e.callbackPriority=2,e.callbackNode=null,2}function S_(e,n){if(sn!==0&&sn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Wu()&&e.callbackNode!==a)return null;var r=Te;return r=er(e,e===Ke?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(a_(e,r,n),v_(e,ht()),e.callbackNode!=null&&e.callbackNode===a?S_.bind(null,e):null)}function x_(e,n){if(Wu())return null;a_(e,n,!0)}function ly(){My(function(){(Ie&6)!==0?At(Ut,oy):__()})}function Xh(){if(as===0){var e=Os;e===0&&(e=en,en<<=1,(en&261888)===0&&(en=256)),as=e}return as}function M_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Vl(e)}function uy(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=M_((u[On]||null).action),x=r.submitter;x&&(n=(n=x[On]||null)?M_(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var C=new ql("action","action",null,r,u);e.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(as!==0){var z=new FormData(u,x);Jf(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(C.preventDefault(),z=new FormData(u,x),Jf(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var kh=0;kh<mf.length;kh++){var Wh=mf[kh],cy=Wh.toLowerCase(),fy=Wh[0].toUpperCase()+Wh.slice(1);Ii(cy,"on"+fy)}Ii(Ym,"onAnimationEnd"),Ii(Zm,"onAnimationIteration"),Ii(Km,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(xM,"onTransitionRun"),Ii(MM,"onTransitionStart"),Ii(yM,"onTransitionCancel"),Ii(Qm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var al="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(al));function y_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var C=r[x],z=C.instance,$=C.currentTarget;if(C=C.listener,z!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=$;try{f(u)}catch(lt){Kl(lt)}u.currentTarget=null,f=z}else for(x=0;x<r.length;x++){if(C=r[x],z=C.instance,$=C.currentTarget,C=C.listener,z!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=$;try{f(u)}catch(lt){Kl(lt)}u.currentTarget=null,f=z}}}}function Ee(e,n){var a=n[k];a===void 0&&(a=n[k]=new Set);var r=e+"__bubble";a.has(r)||(E_(n,e,2,!1),a.add(r))}function qh(e,n,a){var r=0;n&&(r|=4),E_(a,e,r,n)}var Yu="_reactListening"+Math.random().toString(36).slice(2);function Yh(e){if(!e[Yu]){e[Yu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(hy.has(a)||qh(a,!1,e),qh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Yu]||(n[Yu]=!0,qh("selectionchange",!1,n))}}function E_(e,n,a,r){switch(hv(n)){case 2:var u=aE;break;case 8:u=sE;break;default:u=dd}a=u.bind(null,n,a,e),u=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Zh(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var C=r.stateNode.containerInfo;if(C===u)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;C!==null;){if(x=Ht(C),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=f=x;continue t}C=C.parentNode}}r=r.return}Em(function(){var $=f,lt=jc(a),vt=[];t:{var Q=Jm.get(e);if(Q!==void 0){var ot=ql,Gt=e;switch(e){case"keypress":if(kl(a)===0)break t;case"keydown":case"keyup":ot=Qx;break;case"focusin":Gt="focus",ot=sf;break;case"focusout":Gt="blur",ot=sf;break;case"beforeblur":case"afterblur":ot=sf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=Bx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=eM;break;case Ym:case Zm:case Km:ot=Gx;break;case Qm:ot=iM;break;case"scroll":case"scrollend":ot=Ix;break;case"wheel":ot=sM;break;case"copy":case"cut":case"paste":ot=Xx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=Cm;break;case"submit":ot=$x;break;case"toggle":case"beforetoggle":ot=oM}var Kt=(n&4)!==0,_e=!Kt&&(e==="scroll"||e==="scrollend"),j=Kt?Q!==null?Q+"Capture":null:Q;Kt=[];for(var W=$,nt;W!==null;){var _t=W;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||j===null||(_t=Ao(W,j),_t!=null&&Kt.push(sl(W,_t,nt))),_e)break;W=W.return}0<Kt.length&&(Q=new ot(Q,Gt,null,a,lt),vt.push({event:Q,listeners:Kt}))}}if((n&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",ot&&a!==Jc&&(Gt=a.relatedTarget||a.fromElement)&&(Ht(Gt)||Gt[D]))break t;(Q||ot)&&(Gt=lt.window===lt?lt:(ot=lt.ownerDocument)?ot.defaultView||ot.parentWindow:window,Q?(ot=a.relatedTarget||a.toElement,Q=$,ot=ot?Ht(ot):null,ot!==null&&(_e=c(ot),Kt=ot.tag,ot!==_e||Kt!==5&&Kt!==27&&Kt!==6)&&(ot=null)):(Q=null,ot=$),Q!==ot&&(Kt=Am,_t="onMouseLeave",j="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=Cm,_t="onPointerLeave",j="onPointerEnter",W="pointer"),_e=Q==null?Gt:ne(Q),nt=ot==null?Gt:ne(ot),Gt=new Kt(_t,W+"leave",Q,a,lt),Gt.target=_e,Gt.relatedTarget=nt,_t=null,Ht(lt)===$&&(Kt=new Kt(j,W+"enter",ot,a,lt),Kt.target=nt,Kt.relatedTarget=_e,_t=Kt),_e=_t,Kt=Q&&ot?O(Q,ot,dy):null,Q!==null&&T_(vt,Gt,Q,Kt,!1),ot!==null&&_e!==null&&T_(vt,_e,ot,Kt,!0)))}t:{if(Q=$?ne($):window,ot=Q.nodeName&&Q.nodeName.toLowerCase(),ot==="select"||ot==="input"&&Q.type==="file")var qt=Im;else if(Om(Q))if(Fm)qt=_M;else{qt=mM;var be=pM}else ot=Q.nodeName,!ot||ot.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?$&&Qc($.elementType)&&(qt=Im):qt=gM;if(qt&&(qt=qt(e,$))){Pm(vt,qt,a,lt);break t}be&&be(e,Q,$)}switch(be=$?ne($):window,e){case"focusin":(Om(be)||be.contentEditable==="true")&&(fr=be,hf=$,Oo=null);break;case"focusout":Oo=hf=fr=null;break;case"mousedown":df=!0;break;case"contextmenu":case"mouseup":case"dragend":df=!1,Wm(vt,a,lt);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":Wm(vt,a,lt)}var jt;if(of)t:{switch(e){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else cr?Um(e,a)&&(ie="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(wm&&a.locale!=="ko"&&(cr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&cr&&(jt=Tm()):(za=lt,ef="value"in za?za.value:za.textContent,cr=!0)),be=Zu($,ie),0<be.length&&(ie=new Rm(ie,e,null,a,lt),vt.push({event:ie,listeners:be}),jt?ie.data=jt:(jt=Lm(a),jt!==null&&(ie.data=jt)))),(jt=uM?cM(e,a):fM(e,a))&&(ie=Zu($,"onBeforeInput"),0<ie.length&&(be=new Rm("onBeforeInput","beforeinput",null,a,lt),vt.push({event:be,listeners:ie}),be.data=jt)),uy(vt,e,$,a,lt)}y_(vt,n)})}function sl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Zu(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ao(e,a),u!=null&&r.unshift(sl(e,u,f)),u=Ao(e,n),u!=null&&r.push(sl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function dy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function T_(e,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var C=a,z=C.alternate,$=C.stateNode;if(C=C.tag,z!==null&&z===r)break;C!==5&&C!==26&&C!==27||$===null||(z=$,u?($=Ao(a,f),$!=null&&x.unshift(sl(a,$,z))):u||($=Ao(a,f),$!=null&&x.push(sl(a,$,z)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var py=/\r\n?/g,my=/\u0000|\uFFFD/g;function b_(e){return(typeof e=="string"?e:""+e).replace(py,`
`).replace(my,"")}function A_(e,n){return n=b_(n),b_(e)===n}function Ve(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||or(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&or(e,""+r);else return;break;case"className":xi(e,"class",r);break;case"tabIndex":xi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(e,a,r);break;case"style":Mm(e,r,f);return;case"data":if(n!=="object"){xi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Vl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ve(e,n,"name",u.name,u,null),Ve(e,n,"formEncType",u.formEncType,u,null),Ve(e,n,"formMethod",u.formMethod,u,null),Ve(e,n,"formTarget",u.formTarget,u,null)):(Ve(e,n,"encType",u.encType,u,null),Ve(e,n,"method",u.method,u,null),Ve(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Vl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Zi);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Vl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),ui(e,"popover",r);break;case"xlinkActuate":me(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":me(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":me(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":me(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":me(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":me(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":me(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":me(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":me(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ui(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ox.get(a)||a,ui(e,a,r);else return}se=!0}function Kh(e,n,a,r,u,f){switch(a){case"style":Mm(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")or(e,r);else if(typeof r=="number"||typeof r=="bigint")or(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ze.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}se=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ui(e,a,r)}return}se=!0}function zn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,f,x,a,null)}}u&&Ve(e,n,"srcSet",a.srcSet,a,null),r&&Ve(e,n,"src",a.src,a,null);return;case"input":Ee("invalid",e);var C=f=x=u=null,z=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":x=lt;break;case"checked":z=lt;break;case"defaultChecked":$=lt;break;case"value":f=lt;break;case"defaultValue":C=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ve(e,n,r,lt,a,null)}}_m(e,f,C,z,$,x,u,!1);return;case"select":Ee("invalid",e),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":f=C;break;case"defaultValue":x=C;break;case"multiple":r=C;default:Ve(e,n,u,C,a,null)}n=f,a=x,e.multiple=!!r,n!=null?rr(e,!!r,n,!1):a!=null&&rr(e,!!r,a,!0);return;case"textarea":Ee("invalid",e),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(C=a[x],C!=null))switch(x){case"value":r=C;break;case"defaultValue":u=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:Ve(e,n,x,C,a,null)}Sm(e,r,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(e,n,z,r,a,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<al.length;r++)Ee(al[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,$,r,a,null)}return;default:if(Qc(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Kh(e,n,lt,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&Ve(e,n,C,r,a,null))}var gy={};function _y(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,C=null,z=null,$=null,lt=null;for(ot in a){var vt=a[ot];if(a.hasOwnProperty(ot)&&vt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":z=vt;default:r.hasOwnProperty(ot)||Ve(e,n,ot,null,r,vt)}}for(var Q in r){var ot=r[Q];if(vt=a[Q],r.hasOwnProperty(Q)&&(ot!=null||vt!=null))switch(Q){case"type":ot!==vt&&(se=!0),f=ot;break;case"name":ot!==vt&&(se=!0),u=ot;break;case"checked":ot!==vt&&(se=!0),$=ot;break;case"defaultChecked":ot!==vt&&(se=!0),lt=ot;break;case"value":ot!==vt&&(se=!0),x=ot;break;case"defaultValue":ot!==vt&&(se=!0),C=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ot!==vt&&Ve(e,n,Q,ot,r,vt)}}Zc(e,x,C,z,$,lt,f,u);return;case"select":ot=x=C=Q=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":ot=z;default:r.hasOwnProperty(f)||Ve(e,n,f,null,r,z)}for(u in r)if(f=r[u],z=a[u],r.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(se=!0),Q=f;break;case"defaultValue":f!==z&&(se=!0),C=f;break;case"multiple":f!==z&&(se=!0),x=f;default:f!==z&&Ve(e,n,u,f,r,z)}n=C,a=x,r=ot,Q!=null?rr(e,!!a,Q,!1):!!r!=!!a&&(n!=null?rr(e,!!a,n,!0):rr(e,!!a,a?[]:"",!1));return;case"textarea":ot=Q=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ve(e,n,C,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(se=!0),Q=u;break;case"defaultValue":u!==f&&(se=!0),ot=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ve(e,n,x,u,r,f)}vm(e,Q,ot);return;case"option":for(var Gt in a)Q=a[Gt],a.hasOwnProperty(Gt)&&Q!=null&&!r.hasOwnProperty(Gt)&&(Gt==="selected"?e.selected=!1:Ve(e,n,Gt,null,r,Q));for(z in r)Q=r[z],ot=a[z],r.hasOwnProperty(z)&&Q!==ot&&(Q!=null||ot!=null)&&(z==="selected"?(Q!==ot&&(se=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol"):Ve(e,n,z,Q,r,ot));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)Q=a[Kt],a.hasOwnProperty(Kt)&&Q!=null&&!r.hasOwnProperty(Kt)&&Ve(e,n,Kt,null,r,Q);for($ in r)if(Q=r[$],ot=a[$],r.hasOwnProperty($)&&Q!==ot&&(Q!=null||ot!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Ve(e,n,$,Q,r,ot)}return;default:if(Qc(n)){for(var _e in a)Q=a[_e],a.hasOwnProperty(_e)&&Q!==void 0&&!r.hasOwnProperty(_e)&&Kh(e,n,_e,void 0,r,Q);for(lt in r)Q=r[lt],ot=a[lt],!r.hasOwnProperty(lt)||Q===ot||Q===void 0&&ot===void 0||Kh(e,n,lt,Q,r,ot);return}}for(var j in a)Q=a[j],a.hasOwnProperty(j)&&Q!=null&&!r.hasOwnProperty(j)&&Ve(e,n,j,null,r,Q);for(vt in r)Q=r[vt],ot=a[vt],!r.hasOwnProperty(vt)||Q===ot||Q==null&&ot==null||Ve(e,n,vt,Q,r,ot)}function R_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,C=u.duration;if(f&&C&&R_(x)){for(x=0,C=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],$=z.startTime;if($>C)break;var lt=z.transferSize,vt=z.initiatorType;lt&&R_(vt)&&(z=z.responseEnd,x+=lt*(z<C?1:(C-$)/(z-$)))}if(--r,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qh=null,Jh=null;function rl(e){return e.nodeType===9?e:e.ownerDocument}function C_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function w_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function D_(e,n,a,r){return a=rl(a).createElement(e),a[Mn]=r,a[On]=n,zn(a,e,n),Ft(a),a}function jh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $h=null;function Sy(){var e=window.event;return e&&e.type==="popstate"?e===$h?!1:($h=e,!0):($h=null,!1)}var td=typeof setTimeout=="function"?setTimeout:void 0,xy=typeof clearTimeout=="function"?clearTimeout:void 0,N_=typeof Promise=="function"?Promise:void 0,U_=typeof requestAnimationFrame=="function"?requestAnimationFrame:td,My=typeof queueMicrotask=="function"?queueMicrotask:typeof N_<"u"?function(e){return N_.resolve(null).then(e).catch(yy)}:td;function yy(e){setTimeout(function(){throw e})}function ss(e){return e==="head"}function L_(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ld(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ld(a);for(var f=a.firstChild;f;){var x=f.nextSibling,C=f.nodeName;f[wt]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&ld(e.ownerDocument.body);a=u}while(a);kr(n)}function O_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function P_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function I_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Ey(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function ed(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Ey(n,a,e)}function Ty(e){return e.documentElement.clientHeight}function by(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ay(e,n,a,r,u,f,x,C,z){var $=n.nodeType===9?n:n.ownerDocument;try{var lt=$.startViewTransition({update:function(){var Q=$.defaultView,ot=Q.navigation&&Q.navigation.transition,Gt=$.fonts.status;r();var Kt=[];if(Gt==="loaded"&&(Ty($),$.fonts.status==="loading"&&Kt.push($.fonts.ready)),Gt=Kt.length,e!==null)for(var _e=e.suspenseyImages,j=0,W=0;W<_e.length;W++){var nt=_e[W];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Q.innerHeight&&_t.left<Q.innerWidth){if(j+=iv(nt),j>Ju){Kt.length=Gt;break}nt=new Promise(by.bind(nt)),Kt.push(nt)}}}if(0<Kt.length)return Q=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(ot?Promise.allSettled([ot.finished,Q]):Q).then(f,f);if(u(),ot)return ot.finished.then(f,f);f()},types:a});$.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var Q=$.documentElement.getAnimations({subtree:!0}),ot=0;ot<Q.length;ot++){var Gt=Q[ot],Kt=Gt.effect,_e=Kt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){vt.push(Gt),Gt=Kt.getKeyframes();for(var j=_e=void 0,W=!0,nt=0;nt<Gt.length;nt++){var _t=Gt[nt],qt=_t.width;if(_e===void 0)_e=qt;else if(_e!==qt){W=!1;break}if(qt=_t.height,j===void 0)j=qt;else if(j!==qt){W=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}W&&_e!==void 0&&j!==void 0&&(Kt.setKeyframes(Gt),W=getComputedStyle(Kt.target,Kt.pseudoElement),W.width!==_e||W.height!==j)&&(W=Gt[0],W.width=_e,W.height=j,W=Gt[Gt.length-1],W.width=_e,W.height=j,Kt.setKeyframes(Gt))}}x()},function(Q){$.__reactViewTransition===lt&&($.__reactViewTransition=null);try{typeof Q=="object"&&Q!==null&&Q.name==="InvalidStateError"&&(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null),Q!==null&&z(Q)}finally{r(),u(),x()}}),lt.finished.finally(function(){for(var Q=0;Q<vt.length;Q++)vt[Q].cancel();$.__reactViewTransition===lt&&($.__reactViewTransition=null),C()}),lt}catch{return r(),u(),x(),null}}function Ws(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ws.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ws.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function F_(e){return{name:e,group:new Ws("group",e),imagePair:new Ws("image-pair",e),old:new Ws("old",e),new:new Ws("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(z_(f,e,n,a)===-1){var x=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(z){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(u=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Br(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:u}),g(this._fragmentFiber.child,!1,Ry,e,C,r)}this._eventListeners=f}};function Ry(e,n,a,r){return M(e).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=z_(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Br(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Cy,e,a,u),r.splice(n,1),f!==null&&f()}};function Cy(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Br(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function B_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function z_(e,n,a,r){if(e.length===0)return-1;r=B_(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&B_(f.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,H_,e,void 0,void 0)};function H_(e,n){return e.tag===6?!1:(e=M(e),Hy(e,n))}gi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,nd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!H_(n[a],e);a--);};function nd(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=rl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,wy,e,void 0,void 0))};function wy(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Dy,e,void 0,void 0)};function Dy(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,Ny,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function Ny(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Gi=[],id=!1;function Uy(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),id||(id=!0,Gy(function(){id=!1;var r=Gi;Gi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Ly,e,void 0,void 0),e};function Ly(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,nd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),C=u.compareDocumentPosition(e),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||z||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Oy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Oy(e,n,a,r,u){var f=Ht(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,L),n===null?n=!1:(g(n,!0,P,f,a),f=_,_=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,L),n===null?n=!1:(g(n,!0,A,f,r),f=_,b=_=null,n=f!==null)),n):!1}function G_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,nd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),G_(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),G_(u,a)):M(u).scrollIntoView(e),r+=a?-1:1}};function Py(e,n){return e=M(e),V_(e,n),!1}function V_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function X_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,Br(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,C=0;C<Gi.length;C++){var z=Gi[C];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(Gi[x++]=z)}Gi.length=x,f.observe(e)}),V_(e,n))}function Iy(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,Br(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Uy(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ad(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ad(a),Dt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Fy(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[wt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function By(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function k_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function sd(e){return e.data==="$?"||e.data==="$~"}function rd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var od=null;function W_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function q_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Hy(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Gy(e){U_(function(){U_(function(n){return e(n)})})}function Y_(e,n,a){switch(n=rl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Z_(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ve(e,n,r,null,gy,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Zi&&(e.onclick=null),Dt(e)}function ld(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Dt(e)}var Di=new Map,K_=new Set;function ol(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=Bt.d;Bt.d={f:Vy,r:Xy,D:ky,C:Wy,L:qy,m:Yy,X:Ky,S:Zy,M:Qy};function Vy(){var e=Ra.f(),n=Vu();return e||n}function Xy(e){var n=Yt(e);n!==null&&n.tag===5&&n.type==="form"?J0(n):Ra.r(e)}var zr=typeof document>"u"?null:document;function Q_(e,n,a){var r=zr;if(r&&typeof n=="string"&&n){var u=yi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),K_.has(u)||(K_.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),zn(n,"link",e),Ft(n),r.head.appendChild(n)))}}function ky(e){Ra.D(e),Q_("dns-prefetch",e,null)}function Wy(e,n){Ra.C(e,n),Q_("preconnect",e,n)}function qy(e,n,a){Ra.L(e,n,a);var r=zr;if(r&&e&&n){var u='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+yi(a.imageSizes)+'"]')):u+='[href="'+yi(e)+'"]';var f=u;switch(n){case"style":f=Hr(e);break;case"script":f=Gr(e)}if(!(Di.has(f)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(ll(f))||n==="script"&&r.querySelector(ul(f))))){var x=r.createElement("link");zn(x,"link",e),n==="style"&&(x[kt]=!0,x.onload=x.onerror=function(){xe(x)}),Ft(x),r.head.appendChild(x)}}}function Yy(e,n){Ra.m(e,n);var a=zr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Gr(e)}if(!Di.has(f)&&(e=E({rel:"modulepreload",href:e},n),Di.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ul(f)))return}r=a.createElement("link"),zn(r,"link",e),Ft(r),a.head.appendChild(r)}}}function Zy(e,n,a){Ra.S(e,n,a);var r=zr;if(r&&e){var u=pe(r).hoistableStyles,f=Hr(e);n=n||"default";var x=u.get(f);if(!x){var C={loading:0,preload:null};if(x=r.querySelector(ll(f)))C.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(f))&&ud(e,a);var z=x=r.createElement("link");Ft(z),zn(z,"link",e),z._p=new Promise(function($,lt){z.onload=$,z.onerror=lt}),z.addEventListener("load",function(){C.loading|=1}),z.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Ku(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:C},u.set(f,x)}}}function Ky(e,n){Ra.X(e,n);var a=zr;if(a&&e){var r=pe(a).hoistableScripts,u=Gr(e),f=r.get(u);f||(f=a.querySelector(ul(u)),f||(e=E({src:e,async:!0},n),(n=Di.get(u))&&cd(e,n),f=a.createElement("script"),Ft(f),zn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Qy(e,n){Ra.M(e,n);var a=zr;if(a&&e){var r=pe(a).hoistableScripts,u=Gr(e),f=r.get(u);f||(f=a.querySelector(ul(u)),f||(e=E({src:e,async:!0,type:"module"},n),(n=Di.get(u))&&cd(e,n),f=a.createElement("script"),Ft(f),zn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function J_(e,n,a,r){var u=(u=hn.current)?ol(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hr(a.href),n=pe(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Hr(a.href);var f=pe(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(ll(e)))?f._p||(x.instance=f,x.state.loading=5):(f=Di.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,f)),Jy(u,e,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gr(a),n=pe(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Hr(e){return'href="'+yi(e)+'"'}function ll(e){return'link[rel="stylesheet"]['+e+"]"}function j_(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Jy(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[kt]=!0,n.onload=n.onerror=xe.bind(null,n),zn(n,"link",a),Ft(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Gr(e){return'[src="'+yi(e)+'"]'}function ul(e){return"script[async]"+e}function $_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Ft(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ft(r),zn(r,"style",u),Ku(r,a.precedence,e),n.instance=r;case"stylesheet":u=Hr(a.href);var f=e.querySelector(ll(u));if(f)return n.state.loading|=4,n.instance=f,Ft(f),f;r=j_(a),(u=Di.get(u))&&ud(r,u),f=(e.ownerDocument||e).createElement("link"),Ft(f);var x=f;return x._p=new Promise(function(C,z){x.onload=C,x.onerror=z}),zn(f,"link",r),n.state.loading|=4,Ku(f,a.precedence,e),n.instance=f;case"script":return f=Gr(a.src),(u=e.querySelector(ul(f)))?(n.instance=u,Ft(u),u):(r=a,(u=Di.get(f))&&(r=E({},a),cd(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ft(u),zn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Ku(r,a.precedence,e));return n.instance}function Ku(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var C=r[x];if(C.dataset.precedence===n)f=C;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function ud(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function cd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Qu=null;function tv(e,n,a){if(Qu===null){var r=new Map,u=Qu=new Map;u.set(a,r)}else u=Qu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[wt]||f[Mn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var C=r.get(x);C?C.push(f):r.set(x,[f])}}return r}function fd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function jy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ev(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function nv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function iv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function av(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=iv(n),e.suspenseyImages.push(n)),e=eE.bind(e),n.decode().then(e,e))}function $y(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hr(r.href),f=n.querySelector(ll(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=cl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ft(f);return}f=n.ownerDocument||n,r=j_(r),(u=Di.get(u))&&ud(r,u),f=f.createElement("link"),Ft(f);var x=f;x._p=new Promise(function(C,z){x.onload=C,x.onerror=z}),zn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ju=0;function tE(e,n){return e.stylesheets&&e.count===0&&$u(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&$u(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Ju===0&&(Ju=62500*vy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$u(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Ju?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function sv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)$u(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function cl(){this.count--,sv(this)}function eE(){this.imgCount--,sv(this)}var ju=null;function $u(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ju=new Map,n.forEach(nE,e),ju=null,cl.call(e))}function nE(e,n){if(!(n.state.loading&4)){var a=ju.get(e);if(a)var r=a.get(null);else{a=new Map,ju.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=cl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Vr={$$typeof:J,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function iE(e,n,a,r,u,f,x,C,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ir(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ir(0),this.hiddenUpdates=ir(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function rv(e,n,a,r,u,f,x,C,z,$,lt,vt){return e=new iE(e,n,a,x,z,$,lt,vt,C),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),e.current=f,f.stateNode=e,n=Af(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Df(f),e}function ov(e){return e?(e=pr,e):pr}function lv(e,n,a,r,u,f){u=ov(u),r.context===null?r.context=u:r.pendingContext=u,r=Ya(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Za(e,r,n),a!==null&&(ri(a,e,n),Go(a,e,n))}function uv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function hd(e,n){uv(e,n),(e=e.alternate)&&uv(e,n)}function cv(e){if(e.tag===13||e.tag===31){var n=Cs(e,67108864);n!==null&&ri(n,e,67108864),hd(e,67108864)}}function fv(e){if(e.tag===13||e.tag===31){var n=mi();n=To(n);var a=Cs(e,n);a!==null&&ri(a,e,n),hd(e,n)}}var Xr=!0;function aE(e,n,a,r){var u=Et.T;Et.T=null;var f=Bt.p;try{Bt.p=2,dd(e,n,a,r)}finally{Bt.p=f,Et.T=u}}function sE(e,n,a,r){var u=Et.T;Et.T=null;var f=Bt.p;try{Bt.p=8,dd(e,n,a,r)}finally{Bt.p=f,Et.T=u}}function dd(e,n,a,r){if(Xr){var u=pd(r);if(u===null)Zh(e,n,r,tc,a),dv(e,r);else if(oE(u,e,n,a,r))r.stopPropagation();else if(dv(e,r),n&4&&-1<rE.indexOf(e)){for(;u!==null;){var f=Yt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Oi(f.pendingLanes);if(x!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;x;){var z=1<<31-Wt(x);C.entanglements[1]|=z,x&=~z}aa(f),(Ie&6)===0&&(zu=ht()+500,il(0))}}break;case 31:case 13:C=Cs(f,2),C!==null&&ri(C,f,2),Vu(),hd(f,2)}if(f=pd(r),f===null&&Zh(e,n,r,tc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Zh(e,n,r,null,a)}}function pd(e){return e=jc(e),md(e)}var tc=null;function md(e){if(tc=null,e=Ht(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return tc=e,null}function hv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Ut:return 2;case G:return 8;case mt:case dt:return 32;case Lt:return 268435456;default:return 32}default:return 32}}var gd=!1,rs=null,os=null,ls=null,fl=new Map,hl=new Map,us=[],rE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dv(e,n){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":fl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(n.pointerId)}}function dl(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Yt(n),n!==null&&cv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function oE(e,n,a,r,u){switch(n){case"focusin":return rs=dl(rs,e,n,a,r,u),!0;case"dragenter":return os=dl(os,e,n,a,r,u),!0;case"mouseover":return ls=dl(ls,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return fl.set(f,dl(fl.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,hl.set(f,dl(hl.get(f)||null,e,n,a,r,u)),!0}return!1}function pv(e){var n=Ht(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Hl(e.priority,function(){fv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Hl(e.priority,function(){fv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ec(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=pd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Jc=r,a.target.dispatchEvent(r),Jc=null}else return n=Yt(a),n!==null&&cv(n),e.blockedOn=a,!1;n.shift()}return!0}function mv(e,n,a){ec(e)&&a.delete(n)}function lE(){gd=!1,rs!==null&&ec(rs)&&(rs=null),os!==null&&ec(os)&&(os=null),ls!==null&&ec(ls)&&(ls=null),fl.forEach(mv),hl.forEach(mv)}function nc(e,n){e.blockedOn===n&&(e.blockedOn=null,gd||(gd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,lE)))}var ic=null;function gv(e){ic!==e&&(ic=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ic===e&&(ic=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(md(r||a)===null)continue;break}var f=Yt(a);f!==null&&(e.splice(n,3),n-=3,Jf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function kr(e){function n(z){return nc(z,e)}rs!==null&&nc(rs,e),os!==null&&nc(os,e),ls!==null&&nc(ls,e),fl.forEach(n),hl.forEach(n);for(var a=0;a<us.length;a++){var r=us[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)pv(a),a.blockedOn===null&&us.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[On]||null;if(typeof f=="function")x||gv(a);else if(x){var C=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[On]||null)C=x.formAction;else if(md(u)!==null)continue}else C=x.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),gv(a)}}}function _v(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function _d(e){this._internalRoot=e}ac.prototype.render=_d.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();lv(a,r,e,n,null,null)},ac.prototype.unmount=_d.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;lv(e.current,2,null,e,null,null),Vu(),n[D]=null}};function ac(e){this._internalRoot=e}ac.prototype.unstable_scheduleHydration=function(e){if(e){var n=bo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<us.length&&n!==0&&n<us[a].priority;a++);us.splice(a,0,e),a===0&&pv(e)}};var vv=t.version;if(vv!=="19.3.1")throw Error(s(527,vv,"19.3.1"));Bt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var uE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sc.isDisabled&&sc.supportsFiber)try{Qt=sc.inject(uE),te=sc}catch{}}return ml.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=og,f=lg,x=ug;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=rv(e,1,!1,null,null,a,r,null,u,f,x,_v),e[D]=n.current,Yh(e),new _d(n)},ml.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=og,x=lg,C=ug,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=rv(e,1,!0,n,a??null,r,u,z,f,x,C,_v),n.context=ov(null),a=n.current,r=mi(),r=To(r),u=Ya(r),u.callback=null,Za(a,u,r),a=r,n.current.lanes=a,Fa(n,a),aa(n),e[D]=n.current,Yh(e),new ac(n)},ml.version="19.3.1",ml}var Cv;function SE(){if(Cv)return xd.exports;Cv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),xd.exports=vE(),xd.exports}var xE=SE();const rc=[{id:"sugar-cube",shape:"sugar-cube",name:"冰糖方块",enName:"Sugar Cube",note:"冰蓝糖衣脆壳，内芯冰沙浅蓝",color:"#76cde0",crispyShellColor:"#54c5de",crispyDoughColor:"#d6f5ff",crispyFractureColor:"#eefcff",hasFace:!1},{id:"berry-drop",shape:"berry-drop",name:"莓果糖滴",enName:"Berry Drop",note:"草莓粉脆壳，内芯樱花奶昔",color:"#f08ea6",crispyShellColor:"#f27895",crispyDoughColor:"#ffe3ec",crispyFractureColor:"#fff4f8",hasFace:!1},{id:"cheese-wedge",shape:"cheese-wedge",name:"芝士脆角",enName:"Cheese Wedge",note:"焦糖金脆壳，带自然凹孔与奶油内芯",color:"#f2bd4e",crispyShellColor:"#ee9d20",crispyDoughColor:"#ffef9e",crispyFractureColor:"#fff8d6",hasFace:!1},{id:"taro-puff",shape:"taro-puff",name:"芋泥糯团",enName:"Taro Puff",note:"香芋紫糖衣，软糯奶白内芯",color:"#a792ed",crispyShellColor:"#9576ef",crispyDoughColor:"#f1e6ff",crispyFractureColor:"#faf6ff",hasFace:!0}],ME=[{id:"crispy",label:"脆壳",enLabel:"Crispy"},{id:"sparkle",label:"细闪",enLabel:"Sparkle"},{id:"glass",label:"透亮",enLabel:"Glass"}],yE={proportions:{width:1.18,height:.88,depth:1.08},finish:"matte",softness:.84,compressibility:.78,recoverySeconds:4.5,damping:.88};function wl(o){const t=o.proportions,i=Math.cbrt(t.width*t.height*t.depth);return{radii:[1.22*t.width/i,.92*t.height/i,1.08*t.depth/i],edgeCompliance:2e-6+o.softness**2*12e-5,volumeCompliance:2e-7+o.compressibility**2*4e-5,tetherCompliance:3e-6+o.softness**2*45e-5,contactCompliance:25e-6+(1-o.softness)**2*.0012,dampingRate:3+o.damping*32,memoryFraction:Math.min(.98,.35+o.recoverySeconds*.14),recoveryTau:o.recoverySeconds/Math.log(10),creepTau:.6,roughness:o.finish==="matte"?.83:.48}}class EE{constructor(){this.enabled=!1,this.mode="crispy",this.context=void 0,this.master=void 0,this.noiseBuffer=void 0,this.nextPulse=0,this.wasPressed=!1,this.mergedRatio=0}ensureContext(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;if(!t)return!1;this.context=new t,this.master=this.context.createGain(),this.master.gain.value=.7,this.master.connect(this.context.destination);const i=Math.floor(this.context.sampleRate*1.5),s=this.context.createBuffer(1,i,this.context.sampleRate),l=s.getChannelData(0);for(let c=0;c<i;c+=1)l[c]=Math.random()*2-1;this.noiseBuffer=s}return!0}async enable(){if(!this.ensureContext())return!1;try{return await this.context.resume(),this.enabled=!0,!0}catch{return this.enabled=!1,!1}}setMode(t){this.mode=t}setMergedRatio(t){this.mergedRatio=Math.max(0,Math.min(1,t))}async disable(t=!0){this.enabled=!1,this.quiet(),t&&await this.context?.suspend().catch(()=>{})}quiet(){this.wasPressed=!1,this.nextPulse=0}resume(){this.context&&this.context.resume().catch(()=>{})}playCrackImpulse(t,i,s,l){const c=this.context;if(!c||!this.noiseBuffer||c.state!=="running"||document.hidden)return;const h=c.currentTime+t,d=c.createBufferSource();d.buffer=this.noiseBuffer;const p=c.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(i,h),p.Q.setValueAtTime(2.6,h);const m=c.createBiquadFilter();m.type="highpass",m.frequency.setValueAtTime(1200,h);const S=c.createGain();S.gain.setValueAtTime(1e-4,h),S.gain.linearRampToValueAtTime(s,h+.004),S.gain.exponentialRampToValueAtTime(1e-4,h+l),d.connect(p),p.connect(m),m.connect(S),S.connect(this.master);const g=Math.random()*Math.max(.1,this.noiseBuffer.duration-l-.05);d.start(h,g,l+.02),d.stop(h+l+.02)}triggerCrack(t=1){if(!this.enabled||!this.context||this.context.state!=="running"||document.hidden)return;const i=Math.min(4,Math.max(1,t+1));for(let s=0;s<i;s+=1){const l=s*(.018+Math.random()*.022),c=2400+Math.random()*2800,h=Math.max(.18,.52-s*.09),d=.04+Math.random()*.035;this.playCrackImpulse(l,c,h,d)}}playSoftSquish(t,i){const s=this.context;if(!s||!this.noiseBuffer||s.state!=="running"||document.hidden)return;const l=s.currentTime,c=i?.16:.24+.12*t,h=s.createBufferSource();h.buffer=this.noiseBuffer;const d=s.createBiquadFilter();d.type="bandpass";const p=i?460:320+t*260,m=i?280:220+t*140;d.frequency.setValueAtTime(p,l),d.frequency.exponentialRampToValueAtTime(m,l+c),d.Q.setValueAtTime(1.4,l);const S=s.createGain(),g=i?.07:.06+.14*t;S.gain.setValueAtTime(1e-4,l),S.gain.linearRampToValueAtTime(g,l+.03),S.gain.exponentialRampToValueAtTime(1e-4,l+c),h.connect(d),d.connect(S),S.connect(this.master);const v=Math.random()*Math.max(.1,this.noiseBuffer.duration-c-.05);h.start(l,v,c+.02),h.stop(l+c+.02)}update(t){const i=this.context;if(!this.enabled||!i||i.state!=="running"||document.hidden)return;const s=i.currentTime,l=t>0,c=this.wasPressed&&!l;if(this.wasPressed=l,!l&&!c||l&&s<this.nextPulse)return;const h=Math.min(1,Math.max(0,t));this.mode==="crispy"?(this.playSoftSquish(h,c),l&&Math.random()<.45*(1-this.mergedRatio*.5)&&this.playCrackImpulse(.01,2800+Math.random()*2200,.16*h,.032),this.nextPulse=s+.22):(this.playSoftSquish(h,c),this.nextPulse=s+.28)}}const qp="187",TE=0,wv=1,bE=2,Al=1,AE=2,Tl=3,xs=0,$n=1,Wi=2,lo=0,Rl=1,Dv=2,Nv=3,Uv=4,RE=5,ro=100,CE=101,wE=102,DE=103,NE=104,UE=200,LE=201,OE=202,PE=203,HS=204,GS=205,IE=206,FE=207,BE=208,zE=209,HE=210,GE=211,VE=212,XE=213,kE=214,tp=0,ep=1,np=2,Dl=3,ip=4,ap=5,sp=6,rp=7,Yp=0,WE=1,qE=2,Oa=0,VS=1,XS=2,kS=3,Zp=4,WS=5,qS=6,YS=7,ZS=300,fo=301,Nl=302,Td=303,bd=304,Ul=1e3,La=1001,op=1002,Gn=1003,YE=1004,oc=1005,oi=1006,Ad=1007,vs=1008,Si=1009,KS=1010,QS=1011,Ll=1012,Kp=1013,ca=1014,qi=1015,fa=1016,Qp=1017,Jp=1018,ho=1020,JS=35902,jS=35899,$S=1021,tx=1022,la=1023,Ms=1026,Ss=1027,jp=1028,$p=1029,Js=1030,tm=1031,em=1033,Uc=33776,Lc=33777,Oc=33778,Pc=33779,lp=35840,up=35841,cp=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37488,gp=37489,Fc=37490,_p=37491,vp=37808,Sp=37809,xp=37810,Mp=37811,yp=37812,Ep=37813,Tp=37814,bp=37815,Ap=37816,Rp=37817,Cp=37818,wp=37819,Dp=37820,Np=37821,Up=36492,Lp=36494,Op=36495,Pp=36283,Ip=36284,Bc=36285,Fp=36286,ZE=3200,zc=0,KE=1,_s="",jn="srgb",Hc="srgb-linear",Gc="linear",Xe="srgb",Rd=7680,QE=519,JE=512,jE=513,$E=514,ex=515,t1=516,e1=517,nx=518,ix=519,n1=35044,Lv="300 es",Yi=2e3,Ol=2001;function i1(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Vc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function a1(){const o=Vc("canvas");return o.style.display="block",o}const Ov={};function Pv(...o){const t="THREE."+o.shift();console.log(t,...o)}function ax(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function le(...o){o=ax(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Le(...o){o=ax(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function uo(...o){const t=o.join(" ");t in Ov||(Ov[t]=!0,le(...o))}function s1(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const r1={[tp]:tp,[np]:sp,[ip]:ip,[Dl]:ap,[ep]:ep,[sp]:np,[rp]:rp,[ap]:Dl};class $s{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=Math.PI/180,Bp=180/Math.PI;function Bl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Ae(o,t,i){return Math.max(t,Math.min(i,o))}function o1(o,t){return(o%t+t)%t}function wd(o,t,i){return(1-i)*o+i*t}function l1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function nm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u1(o,t){if(t.constructor===Float32Array)return o;const i=nm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function c1(o,t){if(t.constructor===Float32Array)return o;const i=nm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const dm=class dm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let Se=dm;class _o{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],S=s[l+2],g=s[l+3],v=c[h+0],y=c[h+1],T=c[h+2],N=c[h+3];if(g!==N||p!==v||m!==y||S!==T){let M=p*v+m*y+S*T+g*N;M<0&&(v=-v,y=-y,T=-T,N=-N,M=-M);let _=1-d;if(M<.9995){const b=Math.acos(M),P=Math.sin(b);_=Math.sin(_*b)/P,d=Math.sin(d*b)/P,p=p*_+v*d,m=m*_+y*d,S=S*_+T*d,g=g*_+N*d}else{p=p*_+v*d,m=m*_+y*d,S=S*_+T*d,g=g*_+N*d;const b=1/Math.sqrt(p*p+m*m+S*S+g*g);p*=b,m*=b,S*=b,g*=b}}t[i]=p,t[i+1]=m,t[i+2]=S,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],S=s[l+3],g=c[h],v=c[h+1],y=c[h+2],T=c[h+3];return t[i]=d*T+S*g+p*y-m*v,t[i+1]=p*T+S*v+m*g-d*y,t[i+2]=m*T+S*y+d*v-p*g,t[i+3]=S*T-d*g-p*v-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),S=d(l/2),g=d(c/2),v=p(s/2),y=p(l/2),T=p(c/2);switch(h){case"XYZ":this._x=v*S*g+m*y*T,this._y=m*y*g-v*S*T,this._z=m*S*T+v*y*g,this._w=m*S*g-v*y*T;break;case"YXZ":this._x=v*S*g+m*y*T,this._y=m*y*g-v*S*T,this._z=m*S*T-v*y*g,this._w=m*S*g+v*y*T;break;case"ZXY":this._x=v*S*g-m*y*T,this._y=m*y*g+v*S*T,this._z=m*S*T+v*y*g,this._w=m*S*g-v*y*T;break;case"ZYX":this._x=v*S*g-m*y*T,this._y=m*y*g+v*S*T,this._z=m*S*T-v*y*g,this._w=m*S*g+v*y*T;break;case"YZX":this._x=v*S*g+m*y*T,this._y=m*y*g+v*S*T,this._z=m*S*T-v*y*g,this._w=m*S*g-v*y*T;break;case"XZY":this._x=v*S*g-m*y*T,this._y=m*y*g-v*S*T,this._z=m*S*T+v*y*g,this._w=m*S*g+v*y*T;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],S=i[6],g=i[10],v=s+d+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(S-p)*y,this._y=(c-m)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(S-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(c-m)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+S)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(c+m)/y,this._y=(p+S)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,S=i._w;return this._x=s*S+h*d+l*m-c*p,this._y=l*S+h*p+c*d-s*m,this._z=c*S+h*m+s*p-l*d,this._w=h*S-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),S=Math.sin(m);p=Math.sin(p*m)/S,i=Math.sin(i*m)/S,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pm=class pm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Iv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Iv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),S=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*S,this.y=s+p*S+d*m-c*g,this.z=l+p*g+c*S-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Dd.copy(this).projectOnVector(t),this.sub(Dd)}reflect(t){return this.sub(Dd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pm.prototype.isVector3=!0;let it=pm;const Dd=new it,Iv=new _o,mm=class mm{constructor(t,i,s,l,c,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const S=this.elements;return S[0]=t,S[1]=l,S[2]=d,S[3]=i,S[4]=c,S[5]=p,S[6]=s,S[7]=h,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],S=s[4],g=s[7],v=s[2],y=s[5],T=s[8],N=l[0],M=l[3],_=l[6],b=l[1],P=l[4],A=l[7],L=l[2],O=l[5],E=l[8];return c[0]=h*N+d*b+p*L,c[3]=h*M+d*P+p*O,c[6]=h*_+d*A+p*E,c[1]=m*N+S*b+g*L,c[4]=m*M+S*P+g*O,c[7]=m*_+S*A+g*E,c[2]=v*N+y*b+T*L,c[5]=v*M+y*P+T*O,c[8]=v*_+y*A+T*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],S=t[8];return i*h*S-i*d*m-s*c*S+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],S=t[8],g=S*h-d*m,v=d*p-S*c,y=m*c-h*p,T=i*g+s*v+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/T;return t[0]=g*N,t[1]=(l*m-S*s)*N,t[2]=(d*s-l*h)*N,t[3]=v*N,t[4]=(S*i-l*p)*N,t[5]=(l*c-d*i)*N,t[6]=y*N,t[7]=(s*p-m*i)*N,t[8]=(h*i-s*c)*N,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nd.makeScale(t,i)),this}rotate(t){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nd.makeRotation(-t)),this}translate(t,i){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mm.prototype.isMatrix3=!0;let ce=mm;const Nd=new ce,Fv=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bv=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){const o={enabled:!0,workingColorSpace:Hc,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Xe&&(l.r=Pa(l.r),l.g=Pa(l.g),l.b=Pa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=co(l.r),l.g=co(l.g),l.b=co(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?Gc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Hc]:{primaries:t,whitePoint:s,transfer:Gc,toXYZ:Fv,fromXYZ:Bv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:t,whitePoint:s,transfer:Xe,toXYZ:Fv,fromXYZ:Bv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),o}const Ce=f1();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Wr;class h1{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Wr===void 0&&(Wr=Vc("canvas")),Wr.width=t.width,Wr.height=t.height;const l=Wr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Wr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Vc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Pa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Pa(i[s]/255)*255):i[s]=Pa(i[s]);return{data:i,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let d1=0;class im{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Bl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Ud(l[h].image)):c.push(Ud(l[h]))}else c=Ud(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Ud(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?h1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let p1=0;const Ld=new it;class qn extends $s{constructor(t=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,s=La,l=La,c=oi,h=vs,d=la,p=Si,m=qn.DEFAULT_ANISOTROPY,S=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Bl(),this.name="",this.source=new im(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ZS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ul:t.x=t.x-Math.floor(t.x);break;case La:t.x=t.x<0?0:1;break;case op:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ul:t.y=t.y-Math.floor(t.y);break;case La:t.y=t.y<0?0:1;break;case op:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=ZS;qn.DEFAULT_ANISOTROPY=1;const gm=class gm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],S=p[4],g=p[8],v=p[1],y=p[5],T=p[9],N=p[2],M=p[6],_=p[10];if(Math.abs(S-v)<.01&&Math.abs(g-N)<.01&&Math.abs(T-M)<.01){if(Math.abs(S+v)<.1&&Math.abs(g+N)<.1&&Math.abs(T+M)<.1&&Math.abs(m+y+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(m+1)/2,A=(y+1)/2,L=(_+1)/2,O=(S+v)/4,E=(g+N)/4,w=(T+M)/4;return P>A&&P>L?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=O/s,c=E/s):A>L?A<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(A),s=O/l,c=w/l):L<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(L),s=E/c,l=w/c),this.set(s,l,c,i),this}let b=Math.sqrt((M-T)*(M-T)+(g-N)*(g-N)+(v-S)*(v-S));return Math.abs(b)<.001&&(b=1),this.x=(M-T)/b,this.y=(g-N)/b,this.z=(v-S)/b,this.w=Math.acos((m+y+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this.w=Ae(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this.w=Ae(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gm.prototype.isVector4=!0;let on=gm;class m1 extends $s{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new qn({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new im(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends m1{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class sx extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class g1 extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wc=class Wc{constructor(t,i,s,l,c,h,d,p,m,S,g,v,y,T,N,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,S,g,v,y,T,N,M)}set(t,i,s,l,c,h,d,p,m,S,g,v,y,T,N,M){const _=this.elements;return _[0]=t,_[4]=i,_[8]=s,_[12]=l,_[1]=c,_[5]=h,_[9]=d,_[13]=p,_[2]=m,_[6]=S,_[10]=g,_[14]=v,_[3]=y,_[7]=T,_[11]=N,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wc().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/qr.setFromMatrixColumn(t,0).length(),c=1/qr.setFromMatrixColumn(t,1).length(),h=1/qr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),S=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const v=h*S,y=h*g,T=d*S,N=d*g;i[0]=p*S,i[4]=-p*g,i[8]=m,i[1]=y+T*m,i[5]=v-N*m,i[9]=-d*p,i[2]=N-v*m,i[6]=T+y*m,i[10]=h*p}else if(t.order==="YXZ"){const v=p*S,y=p*g,T=m*S,N=m*g;i[0]=v+N*d,i[4]=T*d-y,i[8]=h*m,i[1]=h*g,i[5]=h*S,i[9]=-d,i[2]=y*d-T,i[6]=N+v*d,i[10]=h*p}else if(t.order==="ZXY"){const v=p*S,y=p*g,T=m*S,N=m*g;i[0]=v-N*d,i[4]=-h*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*S,i[9]=N-v*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const v=h*S,y=h*g,T=d*S,N=d*g;i[0]=p*S,i[4]=T*m-y,i[8]=v*m+N,i[1]=p*g,i[5]=N*m+v,i[9]=y*m-T,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const v=h*p,y=h*m,T=d*p,N=d*m;i[0]=p*S,i[4]=N-v*g,i[8]=T*g+y,i[1]=g,i[5]=h*S,i[9]=-d*S,i[2]=-m*S,i[6]=y*g+T,i[10]=v-N*g}else if(t.order==="XZY"){const v=h*p,y=h*m,T=d*p,N=d*m;i[0]=p*S,i[4]=-g,i[8]=m*S,i[1]=v*g+N,i[5]=h*S,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*S,i[10]=N*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_1,t,v1)}lookAt(t,i,s){const l=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),fs.crossVectors(s,_i),fs.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),fs.crossVectors(s,_i)),fs.normalize(),lc.crossVectors(_i,fs),l[0]=fs.x,l[4]=lc.x,l[8]=_i.x,l[1]=fs.y,l[5]=lc.y,l[9]=_i.y,l[2]=fs.z,l[6]=lc.z,l[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],S=s[1],g=s[5],v=s[9],y=s[13],T=s[2],N=s[6],M=s[10],_=s[14],b=s[3],P=s[7],A=s[11],L=s[15],O=l[0],E=l[4],w=l[8],V=l[12],B=l[1],F=l[5],Y=l[9],tt=l[13],H=l[2],J=l[6],q=l[10],X=l[14],ct=l[3],et=l[7],ut=l[11],xt=l[15];return c[0]=h*O+d*B+p*H+m*ct,c[4]=h*E+d*F+p*J+m*et,c[8]=h*w+d*Y+p*q+m*ut,c[12]=h*V+d*tt+p*X+m*xt,c[1]=S*O+g*B+v*H+y*ct,c[5]=S*E+g*F+v*J+y*et,c[9]=S*w+g*Y+v*q+y*ut,c[13]=S*V+g*tt+v*X+y*xt,c[2]=T*O+N*B+M*H+_*ct,c[6]=T*E+N*F+M*J+_*et,c[10]=T*w+N*Y+M*q+_*ut,c[14]=T*V+N*tt+M*X+_*xt,c[3]=b*O+P*B+A*H+L*ct,c[7]=b*E+P*F+A*J+L*et,c[11]=b*w+P*Y+A*q+L*ut,c[15]=b*V+P*tt+A*X+L*xt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],S=t[2],g=t[6],v=t[10],y=t[14],T=t[3],N=t[7],M=t[11],_=t[15],b=p*y-m*v,P=d*y-m*g,A=d*v-p*g,L=h*y-m*S,O=h*v-p*S,E=h*g-d*S;return i*(N*b-M*P+_*A)-s*(T*b-M*L+_*O)+l*(T*P-N*L+_*E)-c*(T*A-N*O+M*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],h=t[5],d=t[9],p=t[2],m=t[6],S=t[10];return i*(h*S-d*m)-s*(c*S-d*p)+l*(c*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],S=t[8],g=t[9],v=t[10],y=t[11],T=t[12],N=t[13],M=t[14],_=t[15],b=i*d-s*h,P=i*p-l*h,A=i*m-c*h,L=s*p-l*d,O=s*m-c*d,E=l*m-c*p,w=S*N-g*T,V=S*M-v*T,B=S*_-y*T,F=g*M-v*N,Y=g*_-y*N,tt=v*_-y*M,H=b*tt-P*Y+A*F+L*B-O*V+E*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/H;return t[0]=(d*tt-p*Y+m*F)*J,t[1]=(l*Y-s*tt-c*F)*J,t[2]=(N*E-M*O+_*L)*J,t[3]=(v*O-g*E-y*L)*J,t[4]=(p*B-h*tt-m*V)*J,t[5]=(i*tt-l*B+c*V)*J,t[6]=(M*A-T*E-_*P)*J,t[7]=(S*E-v*A+y*P)*J,t[8]=(h*Y-d*B+m*w)*J,t[9]=(s*B-i*Y-c*w)*J,t[10]=(T*O-N*A+_*b)*J,t[11]=(g*A-S*O-y*b)*J,t[12]=(d*V-h*F-p*w)*J,t[13]=(i*F-s*V+l*w)*J,t[14]=(N*P-T*L-M*b)*J,t[15]=(S*L-g*P+v*b)*J,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,S=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,S*d+s,S*p-l*h,0,m*p-l*d,S*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,S=h+h,g=d+d,v=c*m,y=c*S,T=c*g,N=h*S,M=h*g,_=d*g,b=p*m,P=p*S,A=p*g,L=s.x,O=s.y,E=s.z;return l[0]=(1-(N+_))*L,l[1]=(y+A)*L,l[2]=(T-P)*L,l[3]=0,l[4]=(y-A)*O,l[5]=(1-(v+_))*O,l[6]=(M+b)*O,l[7]=0,l[8]=(T+P)*E,l[9]=(M-b)*E,l[10]=(1-(v+N))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=qr.set(l[0],l[1],l[2]).length();const d=qr.set(l[4],l[5],l[6]).length(),p=qr.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Vi.copy(this);const m=1/h,S=1/d,g=1/p;return Vi.elements[0]*=m,Vi.elements[1]*=m,Vi.elements[2]*=m,Vi.elements[4]*=S,Vi.elements[5]*=S,Vi.elements[6]*=S,Vi.elements[8]*=g,Vi.elements[9]*=g,Vi.elements[10]*=g,i.setFromRotationMatrix(Vi),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,c,h,d=Yi,p=!1){const m=this.elements,S=2*c/(i-t),g=2*c/(s-l),v=(i+t)/(i-t),y=(s+l)/(s-l);let T,N;if(p)T=c/(h-c),N=h*c/(h-c);else if(d===Yi)T=-(h+c)/(h-c),N=-2*h*c/(h-c);else if(d===Ol)T=-h/(h-c),N=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=S,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=N,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=Yi,p=!1){const m=this.elements,S=2/(i-t),g=2/(s-l),v=-(i+t)/(i-t),y=-(s+l)/(s-l);let T,N;if(p)T=1/(h-c),N=h/(h-c);else if(d===Yi)T=-2/(h-c),N=-(h+c)/(h-c);else if(d===Ol)T=-1/(h-c),N=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=S,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=T,m[14]=N,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Wc.prototype.isMatrix4=!0;let Ze=Wc;const qr=new it,Vi=new Ze,_1=new it(0,0,0),v1=new it(1,1,1),fs=new it,lc=new it,_i=new it,zv=new Ze,Hv=new _o;class ha{constructor(t=0,i=0,s=0,l=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],S=l[9],g=l[2],v=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-S,y),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return zv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Hv.setFromEuler(this),this.setFromQuaternion(Hv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class am{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let S1=0;const Gv=new it,Yr=new _o,Ca=new Ze,uc=new it,gl=new it,x1=new it,M1=new _o,Vv=new it(1,0,0),Xv=new it(0,1,0),kv=new it(0,0,1),Wv={type:"added"},y1={type:"removed"},Zr={type:"childadded",child:null},Od={type:"childremoved",child:null};class xn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new it,i=new ha,s=new _o,l=new it(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ce}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new am,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(Vv,t)}rotateY(t){return this.rotateOnAxis(Xv,t)}rotateZ(t){return this.rotateOnAxis(kv,t)}translateOnAxis(t,i){return Gv.copy(t).applyQuaternion(this.quaternion),this.position.add(Gv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Vv,t)}translateY(t){return this.translateOnAxis(Xv,t)}translateZ(t){return this.translateOnAxis(kv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?uc.copy(t):uc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(gl,uc,this.up):Ca.lookAt(uc,gl,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),Yr.setFromRotationMatrix(Ca),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wv),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(y1),Od.child=t,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wv),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,t,x1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,M1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,S=p.length;m<S;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),S=h(t.images),g=h(t.shapes),v=h(t.skeletons),y=h(t.animations),T=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),S.length>0&&(s.images=S),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const m in d){const S=d[m];delete S.metadata,p.push(S)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new it(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oo extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E1={type:"move"};class Pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const N of t.hand.values()){const M=i.getJointPose(N,s),_=this._getHandJoint(m,N);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const S=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=S.position.distanceTo(g.position),y=.02,T=.005;m.inputState.pinching&&v>y+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=y-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new oo;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Id(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ue{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ce.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ce.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ce.workingColorSpace){if(t=o1(t,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Id(h,c,t+1/3),this.g=Id(h,c,t),this.b=Id(h,c,t-1/3)}return Ce.colorSpaceToWorking(this,l),this}setStyle(t,i=jn){function s(c){c!==void 0&&parseFloat(c)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:le("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=jn){const s=rx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return Ce.workingToColorSpace(Wn.copy(this),t),Math.round(Ae(Wn.r*255,0,255))*65536+Math.round(Ae(Wn.g*255,0,255))*256+Math.round(Ae(Wn.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ce.workingColorSpace){Ce.workingToColorSpace(Wn.copy(this),i);const s=Wn.r,l=Wn.g,c=Wn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const S=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=S<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=S,t}getRGB(t,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Wn.copy(this),i),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=jn){Ce.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,s=Wn.g,l=Wn.b;return t!==jn?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+i,hs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(hs),t.getHSL(cc);const s=wd(hs.h,cc.h,i),l=wd(hs.s,cc.s,i),c=wd(hs.l,cc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new ue;ue.NAMES=rx;class ox extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xi=new it,wa=new it,Fd=new it,Da=new it,Kr=new it,Qr=new it,qv=new it,Bd=new it,zd=new it,Hd=new it,Gd=new on,Vd=new on,Xd=new on;class Li{constructor(t=new it,i=new it,s=new it){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Xi.subVectors(t,i),l.cross(Xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Xi.subVectors(l,i),wa.subVectors(s,i),Fd.subVectors(t,i);const h=Xi.dot(Xi),d=Xi.dot(wa),p=Xi.dot(Fd),m=wa.dot(wa),S=wa.dot(Fd),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const v=1/g,y=(m*p-d*S)*v,T=(h*S-d*p)*v;return c.set(1-y-T,T,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Da.x),p.addScaledVector(h,Da.y),p.addScaledVector(d,Da.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return Gd.setScalar(0),Vd.setScalar(0),Xd.setScalar(0),Gd.fromBufferAttribute(t,i),Vd.fromBufferAttribute(t,s),Xd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Gd,c.x),h.addScaledVector(Vd,c.y),h.addScaledVector(Xd,c.z),h}static isFrontFacing(t,i,s,l){return Xi.subVectors(s,i),wa.subVectors(t,i),Xi.cross(wa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Xi.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Li.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Li.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;Kr.subVectors(l,s),Qr.subVectors(c,s),Bd.subVectors(t,s);const p=Kr.dot(Bd),m=Qr.dot(Bd);if(p<=0&&m<=0)return i.copy(s);zd.subVectors(t,l);const S=Kr.dot(zd),g=Qr.dot(zd);if(S>=0&&g<=S)return i.copy(l);const v=p*g-S*m;if(v<=0&&p>=0&&S<=0&&p-S>0)return h=p/(p-S),i.copy(s).addScaledVector(Kr,h);Hd.subVectors(t,c);const y=Kr.dot(Hd),T=Qr.dot(Hd);if(T>=0&&y<=T)return i.copy(c);const N=y*m-p*T;if(N<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(s).addScaledVector(Qr,d);const M=S*T-y*g;if(M<=0&&g-S>=0&&y-T>=0)return qv.subVectors(c,l),d=(g-S)/(g-S+(y-T)),i.copy(l).addScaledVector(qv,d);const _=1/(M+N+v);return h=N*_,d=v*_,i.copy(s).addScaledVector(Kr,h).addScaledVector(Qr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class tr{constructor(t=new it(1/0,1/0,1/0),i=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ki.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ki.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ki.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,ki):ki.fromBufferAttribute(c,h),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fc.copy(s.boundingBox)),fc.applyMatrix4(t.matrixWorld),this.union(fc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_l),hc.subVectors(this.max,_l),Jr.subVectors(t.a,_l),jr.subVectors(t.b,_l),$r.subVectors(t.c,_l),ds.subVectors(jr,Jr),ps.subVectors($r,jr),qs.subVectors(Jr,$r);let i=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-qs.z,qs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return!kd(i,Jr,jr,$r,hc)||(i=[1,0,0,0,1,0,0,0,1],!kd(i,Jr,jr,$r,hc))?!1:(dc.crossVectors(ds,ps),i=[dc.x,dc.y,dc.z],kd(i,Jr,jr,$r,hc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Na),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Na=[new it,new it,new it,new it,new it,new it,new it,new it],ki=new it,fc=new tr,Jr=new it,jr=new it,$r=new it,ds=new it,ps=new it,qs=new it,_l=new it,hc=new it,dc=new it,Ys=new it;function kd(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ys.fromArray(o,c);const d=l.x*Math.abs(Ys.x)+l.y*Math.abs(Ys.y)+l.z*Math.abs(Ys.z),p=t.dot(Ys),m=i.dot(Ys),S=s.dot(Ys);if(Math.max(-Math.max(p,m,S),Math.min(p,m,S))>d)return!1}return!0}const vn=new it,pc=new Se;let T1=0;class Nn extends $s{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=n1,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?nm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)pc.fromBufferAttribute(this,i),pc.applyMatrix3(t),this.setXY(i,pc.x,pc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(t),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):u1(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):c1(t,this.array)}}class lx extends Nn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class ux extends Nn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class En extends Nn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const b1=new tr,vl=new it,Wd=new it;class vo{constructor(t=new it,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):b1.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(Wd)),this.expandByPoint(vl.copy(t.center).sub(Wd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let A1=0;const Ni=new Ze,qd=new xn,to=new it,vi=new tr,Sl=new tr,Dn=new it;class ti extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i1(t)?ux:lx)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ce().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,s){return Ni.makeTranslation(t,i,s),this.applyMatrix4(Ni),this}scale(t,i,s){return Ni.makeScale(t,i,s),this.applyMatrix4(Ni),this}lookAt(t){return qd.lookAt(t),qd.updateMatrix(),this.applyMatrix4(qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new En(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];vi.setFromBufferAttribute(c),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Sl.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(vi.min,Sl.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,Sl.max),vi.expandByPoint(Dn)):(vi.expandByPoint(Sl.min),vi.expandByPoint(Sl.max))}vi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Dn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Dn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,S=d.count;m<S;m++)Dn.fromBufferAttribute(d,m),p&&(to.fromBufferAttribute(t,m),Dn.add(to)),l=Math.max(l,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Nn(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let V=0;V<s.count;V++)d[V]=new it,p[V]=new it;const S=new it,g=new it,v=new it,y=new Se,T=new Se,N=new Se,M=new it,_=new it;function b(V,B,F){m[V]=m[B]=m[F]=1,S.fromBufferAttribute(s,V),g.fromBufferAttribute(s,B),v.fromBufferAttribute(s,F),y.fromBufferAttribute(c,V),T.fromBufferAttribute(c,B),N.fromBufferAttribute(c,F),g.sub(S),v.sub(S),T.sub(y),N.sub(y);const Y=1/(T.x*N.y-N.x*T.y);isFinite(Y)&&(M.copy(g).multiplyScalar(N.y).addScaledVector(v,-T.y).multiplyScalar(Y),_.copy(v).multiplyScalar(T.x).addScaledVector(g,-N.x).multiplyScalar(Y),d[V].add(M),d[B].add(M),d[F].add(M),p[V].add(_),p[B].add(_),p[F].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let V=0,B=P.length;V<B;++V){const F=P[V],Y=F.start,tt=F.count;for(let H=Y,J=Y+tt;H<J;H+=3)b(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const A=new it,L=new it,O=new it,E=new it;function w(V){O.fromBufferAttribute(l,V),E.copy(O);const B=d[V];A.copy(B),A.sub(O.multiplyScalar(O.dot(B))).normalize(),L.crossVectors(E,B);const Y=L.dot(p[V])<0?-1:1;h.setXYZW(V,A.x,A.y,A.z,Y)}for(let V=0,B=s.count;V<B;++V)m[V]&&w(V);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Nn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,y=s.count;v<y;v++)s.setXYZ(v,0,0,0);const l=new it,c=new it,h=new it,d=new it,p=new it,m=new it,S=new it,g=new it;if(t)for(let v=0,y=t.count;v<y;v+=3){const T=t.getX(v+0),N=t.getX(v+1),M=t.getX(v+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,M),S.subVectors(h,c),g.subVectors(l,c),S.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,N),m.fromBufferAttribute(s,M),d.add(S),p.add(S),m.add(S),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(N,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let v=0,y=i.count;v<y;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),S.subVectors(h,c),g.subVectors(l,c),S.cross(g),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Dn.fromBufferAttribute(t,i),Dn.normalize(),t.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(d,p){const m=d.array,S=d.itemSize,g=d.normalized,v=new m.constructor(p.length*S);let y=0,T=0;for(let N=0,M=p.length;N<M;N++){d.isInterleavedBufferAttribute?y=p[N]*d.data.stride+d.offset:y=p[N]*S;for(let _=0;_<S;_++)v[T++]=m[y++]}return new Nn(v,S,g)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ti,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let S=0,g=m.length;S<g;S++){const v=m[S],y=t(v,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],S=[];for(let g=0,v=m.length;g<v;g++){const y=m[g];S.push(y.toJSON(t.data))}S.length>0&&(l[p]=S,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const S=l[m];this.setAttribute(m,S.clone(i))}const c=t.morphAttributes;for(const m in c){const S=[],g=c[m];for(let v=0,y=g.length;v<y;v++)S.push(g[v].clone(i));this.morphAttributes[m]=S}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,S=h.length;m<S;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yd=new it,R1=new it,C1=new ce;class gs{constructor(t=new it(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Yd.subVectors(s,i).cross(R1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Yd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||C1.getNormalMatrix(t),l=this.coplanarPoint(Yd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let w1=0;class Es extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Bl(),this.name="",this.type="Material",this.blending=Rl,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=HS,this.blendDst=GS,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=QE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rd,this.stencilZFail=Rd,this.stencilZPass=Rd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){le(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new gs().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Se().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ua=new it,Zd=new it,mc=new it,gc=new it;class sm{constructor(t=new it,i=new it(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ua)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ua.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Zd.copy(t).add(i).multiplyScalar(.5),mc.copy(i).sub(t).normalize(),gc.copy(this.origin).sub(Zd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(mc),d=gc.dot(this.direction),p=-gc.dot(mc),m=gc.lengthSq(),S=Math.abs(1-h*h);let g,v,y,T;if(S>0)if(g=h*p-d,v=h*d-p,T=c*S,g>=0)if(v>=-T)if(v<=T){const N=1/S;g*=N,v*=N,y=g*(g+h*v+2*d)+v*(h*g+v+2*p)+m}else v=c,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;else v=-c,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-h*c+d)),v=g>0?-c:Math.min(Math.max(-c,-p),c),y=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-c,-p),c),y=v*(v+2*p)+m):(g=Math.max(0,-(h*c+d)),v=g>0?c:Math.min(Math.max(-c,-p),c),y=-g*g+v*(v+2*p)+m);else v=h>0?-c:c,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Zd).addScaledVector(mc,v),y}intersectSphere(t,i){if(t.radius<0)return null;Ua.subVectors(t.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,S=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(t.min.x-v.x)*m,l=(t.max.x-v.x)*m):(s=(t.max.x-v.x)*m,l=(t.min.x-v.x)*m),S>=0?(c=(t.min.y-v.y)*S,h=(t.max.y-v.y)*S):(c=(t.max.y-v.y)*S,h=(t.min.y-v.y)*S),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ua)!==null}intersectTriangle(t,i,s,l,c){const h=this.origin,d=this.direction,p=d.x,m=d.y,S=d.z,g=t.x-h.x,v=t.y-h.y,y=t.z-h.z,T=i.x-h.x,N=i.y-h.y,M=i.z-h.z,_=s.x-h.x,b=s.y-h.y,P=s.z-h.z,A=Math.abs(p),L=Math.abs(m),O=Math.abs(S);let E,w,V,B,F,Y,tt,H,J,q,X,ct;if(A>=L&&A>=O?(V=p,Y=g,J=T,ct=_,p>=0?(E=m,w=S,B=v,F=y,tt=N,H=M,q=b,X=P):(E=S,w=m,B=y,F=v,tt=M,H=N,q=P,X=b)):L>=O?(V=m,Y=v,J=N,ct=b,m>=0?(E=S,w=p,B=y,F=g,tt=M,H=T,q=P,X=_):(E=p,w=S,B=g,F=y,tt=T,H=M,q=_,X=P)):(V=S,Y=y,J=M,ct=P,S>=0?(E=p,w=m,B=g,F=v,tt=T,H=N,q=_,X=b):(E=m,w=p,B=v,F=g,tt=N,H=T,q=b,X=_)),V===0)return null;const et=E/V,ut=w/V,xt=1/V,bt=B-et*Y,Rt=F-ut*Y,U=tt-et*J,Z=H-ut*J,pt=q-et*ct,Mt=X-ut*ct,yt=pt*Z-Mt*U,Pt=bt*Mt-Rt*pt,Jt=U*Rt-Z*bt;if(l){if(yt<0||Pt<0||Jt<0)return null}else if((yt<0||Pt<0||Jt<0)&&(yt>0||Pt>0||Jt>0))return null;const Et=yt+Pt+Jt;if(Et===0)return null;const Bt=xt*(yt*Y+Pt*J+Jt*ct);return(Et>0?Bt<0:Bt>0)?null:this.at(Bt/Et,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xc extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Yv=new Ze,Zs=new sm,_c=new vo,Zv=new it,vc=new it,Sc=new it,xc=new it,Kd=new it,Mc=new it,Kv=new it,yc=new it;class rn extends xn{constructor(t=new ti,i=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Mc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const S=d[p],g=c[p];S!==0&&(Kd.fromBufferAttribute(g,t),h?Mc.addScaledVector(Kd,S):Mc.addScaledVector(Kd.sub(i),S))}i.add(Mc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),_c.copy(s.boundingSphere),_c.applyMatrix4(c),Zs.copy(t.ray).recast(t.near),!(_c.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(_c,Zv)===null||Zs.origin.distanceToSquared(Zv)>(t.far-t.near)**2))&&(Yv.copy(c).invert(),Zs.copy(t.ray).applyMatrix4(Yv),!(s.boundingBox!==null&&Zs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Zs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,S=c.attributes.uv1,g=c.attributes.normal,v=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,N=v.length;T<N;T++){const M=v[T],_=h[M.materialIndex],b=Math.max(M.start,y.start),P=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let A=b,L=P;A<L;A+=3){const O=d.getX(A),E=d.getX(A+1),w=d.getX(A+2);l=Ec(this,_,t,s,m,S,g,O,E,w),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),N=Math.min(d.count,y.start+y.count);for(let M=T,_=N;M<_;M+=3){const b=d.getX(M),P=d.getX(M+1),A=d.getX(M+2);l=Ec(this,h,t,s,m,S,g,b,P,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,N=v.length;T<N;T++){const M=v[T],_=h[M.materialIndex],b=Math.max(M.start,y.start),P=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let A=b,L=P;A<L;A+=3){const O=A,E=A+1,w=A+2;l=Ec(this,_,t,s,m,S,g,O,E,w),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),N=Math.min(p.count,y.start+y.count);for(let M=T,_=N;M<_;M+=3){const b=M,P=M+1,A=M+2;l=Ec(this,h,t,s,m,S,g,b,P,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function D1(o,t,i,s,l,c,h,d){let p;if(t.side===$n?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===xs,d),p===null)return null;yc.copy(d),yc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(yc);return m<i.near||m>i.far?null:{distance:m,point:yc.clone(),object:o}}function Ec(o,t,i,s,l,c,h,d,p,m){o.getVertexPosition(d,vc),o.getVertexPosition(p,Sc),o.getVertexPosition(m,xc);const S=D1(o,t,i,s,vc,Sc,xc,Kv);if(S){const g=new it;Li.getBarycoord(Kv,vc,Sc,xc,g),l&&(S.uv=Li.getInterpolatedAttribute(l,d,p,m,g,new Se)),c&&(S.uv1=Li.getInterpolatedAttribute(c,d,p,m,g,new Se)),h&&(S.normal=Li.getInterpolatedAttribute(h,d,p,m,g,new it),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new it,materialIndex:0};Li.getNormal(vc,Sc,xc,v.normal),S.face=v,S.barycoord=g}return S}class cx extends qn{constructor(t=null,i=1,s=1,l,c,h,d,p,m=Gn,S=Gn,g,v){super(null,h,d,p,m,S,l,c,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qv extends Nn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new Ze,Jv=new Ze,Tc=[],jv=new tr,N1=new Ze,xl=new rn,Ml=new vo;class fx extends rn{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Qv(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,N1)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,eo),jv.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(jv)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,eo),Ml.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Ml)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=t*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),t.ray.intersectsSphere(Ml)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,eo),Jv.multiplyMatrices(s,eo),xl.matrixWorld=Jv,xl.raycast(t,Tc);for(let h=0,d=Tc.length;h<d;h++){const p=Tc[h];p.instanceId=c,p.object=this,i.push(p)}Tc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Qv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new cx(new Float32Array(l*this.count),l,this.count,jp,qi));const c=this.morphTexture.source.data.data;let h=0;for(let m=0;m<s.length;m++)h+=s[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*t;return c[p]=d,c.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ks=new vo,U1=new Se(.5,.5),bc=new it;class Pl{constructor(t=new gs,i=new gs,s=new gs,l=new gs,c=new gs,h=new gs){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Yi,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],p=c[2],m=c[3],S=c[4],g=c[5],v=c[6],y=c[7],T=c[8],N=c[9],M=c[10],_=c[11],b=c[12],P=c[13],A=c[14],L=c[15];if(l[0].setComponents(m-h,y-S,_-T,L-b).normalize(),l[1].setComponents(m+h,y+S,_+T,L+b).normalize(),l[2].setComponents(m+d,y+g,_+N,L+P).normalize(),l[3].setComponents(m-d,y-g,_-N,L-P).normalize(),s)l[4].setComponents(p,v,M,A).normalize(),l[5].setComponents(m-p,y-v,_-M,L-A).normalize();else if(l[4].setComponents(m-p,y-v,_-M,L-A).normalize(),i===Yi)l[5].setComponents(m+p,y+v,_+M,L+A).normalize();else if(i===Ol)l[5].setComponents(p,v,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);const i=U1.distanceTo(t.center);return Ks.radius=.7071067811865476+i,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(bc.x=l.normal.x>0?t.max.x:t.min.x,bc.y=l.normal.y>0?t.max.y:t.min.y,bc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $v=new Ze;class rm{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];$v.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Pl),s[l].setFromProjectionMatrix($v,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Pl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new rm().copy(this)}}class hx extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const tS=new Ze,zp=new sm,Ac=new vo,Rc=new it;class L1 extends xn{constructor(t=new ti,i=new hx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ac.copy(s.boundingSphere),Ac.applyMatrix4(l),Ac.radius+=c,t.ray.intersectsSphere(Ac)===!1)return;tS.copy(l).invert(),zp.copy(t.ray).applyMatrix4(tS);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const v=Math.max(0,h.start),y=Math.min(m.count,h.start+h.count);for(let T=v,N=y;T<N;T++){const M=m.getX(T);Rc.fromBufferAttribute(g,M),eS(Rc,M,p,l,t,i,this)}}else{const v=Math.max(0,h.start),y=Math.min(g.count,h.start+h.count);for(let T=v,N=y;T<N;T++)Rc.fromBufferAttribute(g,T),eS(Rc,T,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function eS(o,t,i,s,l,c,h){const d=zp.distanceSqToPoint(o);if(d<i){const p=new it;zp.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class dx extends qn{constructor(t=[],i=fo,s,l,c,h,d,p,m,S){super(t,i,s,l,c,h,d,p,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Il extends qn{constructor(t,i,s,l,c,h,d,p,m){super(t,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class po extends qn{constructor(t,i,s=ca,l,c,h,d=Gn,p=Gn,m,S=Ms,g=1){if(S!==Ms&&S!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,c,h,d,p,S,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new im(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class px extends po{constructor(t,i=ca,s=fo,l,c,h=Gn,d=Gn,p,m=Ms){const S={width:t,height:t,depth:1},g=[S,S,S,S,S,S];super(t,t,i,s,l,c,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class mx extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class So extends ti{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],S=[],g=[];let v=0,y=0;T("z","y","x",-1,-1,s,i,t,h,c,0),T("z","y","x",1,-1,s,i,-t,h,c,1),T("x","z","y",1,1,t,s,i,l,h,2),T("x","z","y",1,-1,t,s,-i,l,h,3),T("x","y","z",1,-1,t,i,s,l,c,4),T("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new En(m,3)),this.setAttribute("normal",new En(S,3)),this.setAttribute("uv",new En(g,2));function T(N,M,_,b,P,A,L,O,E,w,V){const B=A/E,F=L/w,Y=A/2,tt=L/2,H=O/2,J=E+1,q=w+1;let X=0,ct=0;const et=new it;for(let ut=0;ut<q;ut++){const xt=ut*F-tt;for(let bt=0;bt<J;bt++){const Rt=bt*B-Y;et[N]=Rt*b,et[M]=xt*P,et[_]=H,m.push(et.x,et.y,et.z),et[N]=0,et[M]=0,et[_]=O>0?1:-1,S.push(et.x,et.y,et.z),g.push(bt/E),g.push(1-ut/w),X+=1}}for(let ut=0;ut<w;ut++)for(let xt=0;xt<E;xt++){const bt=v+xt+J*ut,Rt=v+xt+J*(ut+1),U=v+(xt+1)+J*(ut+1),Z=v+(xt+1)+J*ut;p.push(bt,Rt,Z),p.push(Rt,U,Z),ct+=6}d.addGroup(y,ct,V),y+=ct,v+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class om extends ti{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],p=[],m=new it,S=new Se;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,v=3;g<=i;g++,v+=3){const y=s+g/i*l;m.x=t*Math.cos(y),m.y=t*Math.sin(y),h.push(m.x,m.y,m.z),d.push(0,0,1),S.x=(h[v]/t+1)/2,S.y=(h[v+1]/t+1)/2,p.push(S.x,S.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new En(h,3)),this.setAttribute("normal",new En(d,3)),this.setAttribute("uv",new En(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new om(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class lm extends ti{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const S=[],g=[],v=[],y=[];let T=0;const N=[],M=s/2;let _=0;b(),h===!1&&(t>0&&P(!0),i>0&&P(!1)),this.setIndex(S),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(v,3)),this.setAttribute("uv",new En(y,2));function b(){const A=new it,L=new it;let O=0;const E=(i-t)/s;for(let w=0;w<=c;w++){const V=[],B=w/c,F=B*(i-t)+t;for(let Y=0;Y<=l;Y++){const tt=Y/l,H=tt*p+d,J=Math.sin(H),q=Math.cos(H);L.x=F*J,L.y=-B*s+M,L.z=F*q,g.push(L.x,L.y,L.z),A.set(J,E,q).normalize(),v.push(A.x,A.y,A.z),y.push(tt,1-B),V.push(T++)}N.push(V)}for(let w=0;w<l;w++)for(let V=0;V<c;V++){const B=N[V][w],F=N[V+1][w],Y=N[V+1][w+1],tt=N[V][w+1];(t>0||V!==0)&&(S.push(B,F,tt),O+=3),(i>0||V!==c-1)&&(S.push(F,Y,tt),O+=3)}m.addGroup(_,O,0),_+=O}function P(A){const L=T,O=new Se,E=new it;let w=0;const V=A===!0?t:i,B=A===!0?1:-1;for(let Y=1;Y<=l;Y++)g.push(0,M*B,0),v.push(0,B,0),y.push(.5,.5),T++;const F=T;for(let Y=0;Y<=l;Y++){const H=Y/l*p+d,J=Math.cos(H),q=Math.sin(H);E.x=V*q,E.y=M*B,E.z=V*J,g.push(E.x,E.y,E.z),v.push(0,B,0),O.x=J*.5+.5,O.y=q*.5*B+.5,y.push(O.x,O.y),T++}for(let Y=0;Y<l;Y++){const tt=L+Y,H=F+Y;A===!0?S.push(H,H+1,tt):S.push(H+1,H,tt),w+=3}m.addGroup(_,w,A===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mo extends ti{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,S=p+1,g=t/d,v=i/p,y=[],T=[],N=[],M=[];for(let _=0;_<S;_++){const b=_*v-h;for(let P=0;P<m;P++){const A=P*g-c;T.push(A,-b,0),N.push(0,0,1),M.push(P/d),M.push(1-_/p)}}for(let _=0;_<p;_++)for(let b=0;b<d;b++){const P=b+m*_,A=b+m*(_+1),L=b+1+m*(_+1),O=b+1+m*_;y.push(P,A,O),y.push(A,L,O)}this.setIndex(y),this.setAttribute("position",new En(T,3)),this.setAttribute("normal",new En(N,3)),this.setAttribute("uv",new En(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}class um extends ti{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],S=[];let g=t;const v=(i-t)/l,y=new it,T=new Se;for(let N=0;N<=l;N++){for(let M=0;M<=s;M++){const _=c+M/s*h;y.x=g*Math.cos(_),y.y=g*Math.sin(_),p.push(y.x,y.y,y.z),m.push(0,0,1),T.x=(y.x/i+1)/2,T.y=(y.y/i+1)/2,S.push(T.x,T.y)}g+=v}for(let N=0;N<l;N++){const M=N*(s+1);for(let _=0;_<s;_++){const b=_+M,P=b,A=b+s+1,L=b+s+2,O=b+1;d.push(P,A,O),d.push(A,L,O)}}this.setIndex(d),this.setAttribute("position",new En(p,3)),this.setAttribute("normal",new En(m,3)),this.setAttribute("uv",new En(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new um(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class O1 extends Es{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function go(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(nS(l))l.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(nS(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Jn(o){const t={};for(let i=0;i<o.length;i++){const s=go(o[i]);for(const l in s)t[l]=s[l]}return t}function nS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function P1(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function gx(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const I1={clone:go,merge:Jn};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class js extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=go(t.uniforms),this.uniformsGroups=P1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new ue().setHex(l.value);break;case"v2":this.uniforms[s].value=new Se().fromArray(l.value);break;case"v3":this.uniforms[s].value=new it().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ce().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Ze().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class z1 extends js{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kc extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hp extends kc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class H1 extends Es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Yp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G1 extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V1 extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cm extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class X1 extends cm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Qd=new Ze,iS=new it,aS=new it;class _x{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;iS.setFromMatrixPosition(t.matrixWorld),i.position.copy(iS),aS.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(aS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Qd,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,h=l?l.z/c.x:1,d=l?l.w/c.y:1,p=l?l.x/c.x:0,m=l?l.y/c.y:0;t.coordinateSystem===Ol||t.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Qd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cc=new it,wc=new _o,sa=new it;class vx extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cc,wc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Cc,wc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new it,sS=new Se,rS=new Se;class Ui extends vx{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Cd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,i){return this.getViewBounds(t,sS,rS),i.subVectors(rS,sS)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Cd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class k1 extends _x{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}}class W1 extends cm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new k1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Sx extends vx{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=S*this.view.offsetY,p=d-S*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class q1 extends _x{constructor(){super(new Sx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends cm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new q1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const no=-90,io=1;class Gp extends xn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(no,io,t,i);l.layers=this.layers,this.add(l);const c=new Ui(no,io,t,i);c.layers=this.layers,this.add(c);const h=new Ui(no,io,t,i);h.layers=this.layers,this.add(h);const d=new Ui(no,io,t,i);d.layers=this.layers,this.add(d);const p=new Ui(no,io,t,i);p.layers=this.layers,this.add(p);const m=new Ui(no,io,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Ol)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,S]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const N=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=N,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(g,v,y),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Y1 extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const oS=new Ze;class Z1{constructor(t,i,s=0,l=1/0){this.ray=new sm(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new am,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return oS.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oS),this}intersectObject(t,i=!0,s=[]){return Vp(t,this,s,i),s.sort(lS),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)Vp(t[l],this,s,i);return s.sort(lS),s}}function lS(o,t){return o.distance-t.distance}function Vp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Vp(c[h],t,i,!0)}}function uS(o,t,i,s){const l=K1(s);switch(i){case $S:return o*t;case jp:return o*t/l.components*l.byteLength;case $p:return o*t/l.components*l.byteLength;case Js:return o*t*2/l.components*l.byteLength;case tm:return o*t*2/l.components*l.byteLength;case tx:return o*t*3/l.components*l.byteLength;case la:return o*t*4/l.components*l.byteLength;case em:return o*t*4/l.components*l.byteLength;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Pc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(t,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(t,8)/2;case hp:case dp:case mp:case gp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case pp:case Fc:case _p:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Np:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Up:case Lp:case Op:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Bc:case Fp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function K1(o){switch(o){case Si:case KS:return{byteLength:1,components:1};case Ll:case QS:case fa:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case ca:case Kp:case qi:return{byteLength:4,components:1};case JS:case jS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);function xx(){let o=null,t=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Q1(o){const t=new WeakMap;function i(d,p){const m=d.array,S=d.usage,g=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,S),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const S=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,S);else{g.sort((y,T)=>y.start-T.start);let v=0;for(let y=1;y<g.length;y++){const T=g[v],N=g[y];N.start<=T.start+T.count+1?T.count=Math.max(T.count,N.start+N.count-T.start):(++v,g[v]=N)}g.length=v+1;for(let y=0,T=g.length;y<T;y++){const N=g[y];o.bufferSubData(m,N.start*S.BYTES_PER_ELEMENT,S,N.start,N.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=t.get(d);(!S||S.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var J1=`#ifdef USE_ALPHAHASH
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
#endif`,UT=`#ifdef USE_ENVMAP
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
#endif`,LT=`#ifdef USE_FOG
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
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,ve={alphahash_fragment:J1,alphahash_pars_fragment:j1,alphamap_fragment:$1,alphamap_pars_fragment:tT,alphatest_fragment:eT,alphatest_pars_fragment:nT,aomap_fragment:iT,aomap_pars_fragment:aT,batching_pars_vertex:sT,batching_vertex:rT,begin_vertex:oT,beginnormal_vertex:lT,bsdfs:uT,iridescence_fragment:cT,bumpmap_pars_fragment:fT,clipping_planes_fragment:hT,clipping_planes_pars_fragment:dT,clipping_planes_pars_vertex:pT,clipping_planes_vertex:mT,color_fragment:gT,color_pars_fragment:_T,color_pars_vertex:vT,color_vertex:ST,common:xT,defaultnormal_vertex:MT,displacementmap_pars_vertex:yT,displacementmap_vertex:ET,emissivemap_fragment:TT,emissivemap_pars_fragment:bT,colorspace_fragment:AT,colorspace_pars_fragment:RT,envmap_fragment:CT,envmap_common_pars_fragment:wT,envmap_pars_fragment:DT,envmap_pars_vertex:NT,envmap_physical_pars_fragment:VT,envmap_vertex:UT,fog_vertex:LT,fog_pars_vertex:OT,fog_fragment:PT,fog_pars_fragment:IT,gradientmap_pars_fragment:FT,lightmap_pars_fragment:BT,lights_lambert_fragment:zT,lights_lambert_pars_fragment:HT,lights_pars_begin:GT,lights_toon_fragment:XT,lights_toon_pars_fragment:kT,lights_phong_fragment:WT,lights_phong_pars_fragment:qT,lights_physical_fragment:YT,lights_physical_pars_fragment:ZT,lights_fragment_begin:KT,lights_fragment_maps:QT,lights_fragment_end:JT,lightprobes_pars_fragment:jT,logdepthbuf_fragment:$T,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:ab,map_particle_fragment:sb,map_particle_pars_fragment:rb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:lb,morphinstance_vertex:ub,morphcolor_vertex:cb,morphnormal_vertex:fb,morphtarget_pars_vertex:hb,morphtarget_vertex:db,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:_b,normal_vertex:vb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:xb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:yb,iridescence_pars_fragment:Eb,opaque_fragment:Tb,packing:bb,premultiplied_alpha_fragment:Ab,project_vertex:Rb,dithering_fragment:Cb,dithering_pars_fragment:wb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:Lb,shadowmap_vertex:Ob,shadowmask_pars_fragment:Pb,skinbase_vertex:Ib,skinning_pars_vertex:Fb,skinning_vertex:Bb,skinnormal_vertex:zb,specularmap_fragment:Hb,specularmap_pars_fragment:Gb,tonemapping_fragment:Vb,tonemapping_pars_fragment:Xb,transmission_fragment:kb,transmission_pars_fragment:Wb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:Zb,worldpos_vertex:Kb,background_vert:Qb,background_frag:Jb,backgroundCube_vert:jb,backgroundCube_frag:$b,cube_vert:tA,cube_frag:eA,depth_vert:nA,depth_frag:iA,distance_vert:aA,distance_frag:sA,equirect_vert:rA,equirect_frag:oA,linedashed_vert:lA,linedashed_frag:uA,meshbasic_vert:cA,meshbasic_frag:fA,meshlambert_vert:hA,meshlambert_frag:dA,meshmatcap_vert:pA,meshmatcap_frag:mA,meshnormal_vert:gA,meshnormal_frag:_A,meshphong_vert:vA,meshphong_frag:SA,meshphysical_vert:xA,meshphysical_frag:MA,meshtoon_vert:yA,meshtoon_frag:EA,points_vert:TA,points_frag:bA,shadow_vert:AA,shadow_frag:RA,sprite_vert:CA,sprite_frag:wA},Xt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},oa={basic:{uniforms:Jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Jn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Jn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Jn([Xt.points,Xt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Jn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Jn([Xt.common,Xt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Jn([Xt.sprite,Xt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Jn([Xt.common,Xt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Jn([Xt.lights,Xt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};oa.physical={uniforms:Jn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Dc={r:0,b:0,g:0},DA=new Ze,Mx=new ce;Mx.set(-1,0,0,0,1,0,0,0,1);function NA(o,t,i,s,l,c){const h=new ue(0);let d=l===!0?0:1,p,m,S=null,g=0,v=null;function y(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){const A=b.backgroundBlurriness>0;P=t.get(P,A)}return P}function T(b){let P=!1;const A=y(b);A===null?M(h,d):A&&A.isColor&&(M(A,1),P=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(b,P){const A=y(P);A&&A.isCubeTexture?(m===void 0&&(m=new rn(new So(1,1,1),new js({name:"BackgroundCubeMaterial",uniforms:go(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=A,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(DA.makeRotationFromEuler(P.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(Mx),m.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Xe,(S!==A||g!==A.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=A,g=A.version,v=o.toneMapping),m.layers.enableAll(),b.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(p===void 0&&(p=new rn(new mo(2,2),new js({name:"BackgroundMaterial",uniforms:go(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=A,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),p.material.uniforms.uvTransform.value.copy(A.matrix),(S!==A||g!==A.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,S=A,g=A.version,v=o.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null))}function M(b,P){b.getRGB(Dc,gx(o)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,P,c)}function _(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(b,P=1){h.set(b),d=P,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(b){d=b,M(h,d)},render:T,addToRenderList:N,dispose:_}}function UA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let c=l,h=!1;function d(F,Y,tt,H,J){let q=!1;const X=g(F,H,tt,Y);c!==X&&(c=X,m(c.object)),q=y(F,H,tt,J),q&&T(F,H,tt,J),J!==null&&t.update(J,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,A(F,Y,tt,H),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function p(){return o.createVertexArray()}function m(F){return o.bindVertexArray(F)}function S(F){return o.deleteVertexArray(F)}function g(F,Y,tt,H){const J=H.wireframe===!0;let q=s[Y.id];q===void 0&&(q={},s[Y.id]=q);const X=F.isInstancedMesh===!0?F.id:0;let ct=q[X];ct===void 0&&(ct={},q[X]=ct);let et=ct[tt.id];et===void 0&&(et={},ct[tt.id]=et);let ut=et[J];return ut===void 0&&(ut=v(p()),et[J]=ut),ut}function v(F){const Y=[],tt=[],H=[];for(let J=0;J<i;J++)Y[J]=0,tt[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:tt,attributeDivisors:H,object:F,attributes:{},index:null}}function y(F,Y,tt,H){const J=c.attributes,q=Y.attributes;let X=0;const ct=tt.getAttributes();for(const et in ct)if(ct[et].location>=0){const xt=J[et];let bt=q[et];if(bt===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor)),xt===void 0||xt.attribute!==bt||bt&&xt.data!==bt.data)return!0;X++}return c.attributesNum!==X||c.index!==H}function T(F,Y,tt,H){const J={},q=Y.attributes;let X=0;const ct=tt.getAttributes();for(const et in ct)if(ct[et].location>=0){let xt=q[et];xt===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));const bt={};bt.attribute=xt,xt&&xt.data&&(bt.data=xt.data),J[et]=bt,X++}c.attributes=J,c.attributesNum=X,c.index=H}function N(){const F=c.newAttributes;for(let Y=0,tt=F.length;Y<tt;Y++)F[Y]=0}function M(F){_(F,0)}function _(F,Y){const tt=c.newAttributes,H=c.enabledAttributes,J=c.attributeDivisors;tt[F]=1,H[F]===0&&(o.enableVertexAttribArray(F),H[F]=1),J[F]!==Y&&(o.vertexAttribDivisor(F,Y),J[F]=Y)}function b(){const F=c.newAttributes,Y=c.enabledAttributes;for(let tt=0,H=Y.length;tt<H;tt++)Y[tt]!==F[tt]&&(o.disableVertexAttribArray(tt),Y[tt]=0)}function P(F,Y,tt,H,J,q,X){X===!0?o.vertexAttribIPointer(F,Y,tt,J,q):o.vertexAttribPointer(F,Y,tt,H,J,q)}function A(F,Y,tt,H){N();const J=H.attributes,q=tt.getAttributes(),X=Y.defaultAttributeValues;for(const ct in q){const et=q[ct];if(et.location>=0){let ut=J[ct];if(ut===void 0&&(ct==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),ct==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor)),ut!==void 0){const xt=ut.normalized,bt=ut.itemSize,Rt=t.get(ut);if(Rt===void 0)continue;const U=Rt.buffer,Z=Rt.type,pt=Rt.bytesPerElement,Mt=Z===o.INT||Z===o.UNSIGNED_INT||ut.gpuType===Kp;if(ut.isInterleavedBufferAttribute){const yt=ut.data,Pt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Jt=ut.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Et=0;Et<et.locationSize;Et++)_(et.location+Et,yt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Et=0;Et<et.locationSize;Et++)M(et.location+Et);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Et=0;Et<et.locationSize;Et++)P(et.location+Et,bt/et.locationSize,Z,xt,Pt*pt,(Jt+bt/et.locationSize*Et)*pt,Mt)}else{if(ut.isInstancedBufferAttribute){for(let yt=0;yt<et.locationSize;yt++)_(et.location+yt,ut.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let yt=0;yt<et.locationSize;yt++)M(et.location+yt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let yt=0;yt<et.locationSize;yt++)P(et.location+yt,bt/et.locationSize,Z,xt,bt*pt,bt/et.locationSize*yt*pt,Mt)}}else if(X!==void 0){const xt=X[ct];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(et.location,xt);break;case 3:o.vertexAttrib3fv(et.location,xt);break;case 4:o.vertexAttrib4fv(et.location,xt);break;default:o.vertexAttrib1fv(et.location,xt)}}}}b()}function L(){V();for(const F in s){const Y=s[F];for(const tt in Y){const H=Y[tt];for(const J in H){const q=H[J];for(const X in q)S(q[X].object),delete q[X];delete H[J]}}delete s[F]}}function O(F){if(s[F.id]===void 0)return;const Y=s[F.id];for(const tt in Y){const H=Y[tt];for(const J in H){const q=H[J];for(const X in q)S(q[X].object),delete q[X];delete H[J]}}delete s[F.id]}function E(F){for(const Y in s){const tt=s[Y];for(const H in tt){const J=tt[H];if(J[F.id]===void 0)continue;const q=J[F.id];for(const X in q)S(q[X].object),delete q[X];delete J[F.id]}}}function w(F){for(const Y in s){const tt=s[Y],H=F.isInstancedMesh===!0?F.id:0,J=tt[H];if(J!==void 0){for(const q in J){const X=J[q];for(const ct in X)S(X[ct].object),delete X[ct];delete J[q]}delete tt[H],Object.keys(tt).length===0&&delete s[Y]}}}function V(){B(),h=!0,c!==l&&(c=l,m(c.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:E,initAttributes:N,enableAttribute:M,disableUnusedAttributes:b}}function LA(o,t,i){let s;function l(p){s=p}function c(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,S){S!==0&&(o.drawArraysInstanced(s,p,m,S),i.update(m,s,S))}function d(p,m,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,S);let v=0;for(let y=0;y<S;y++)v+=m[y];i.update(v,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function OA(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==la&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const w=E===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Si&&E!==qi&&!w&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const S=p(m);S!==m&&(le("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),b=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:T,maxTextureSize:N,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:A,maxSamples:L,samples:O}}function PA(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new gs,d=new ce,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||s!==0||l;return l=v,s=g.length,y},this.beginShadows=function(){c=!0,S(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,v){i=S(g,v,0)},this.setState=function(g,v,y){const T=g.clippingPlanes,N=g.clipIntersection,M=g.clipShadows,_=o.get(g);if(!l||T===null||T.length===0||c&&!M)c?S(null):m();else{const b=c?0:s,P=b*4;let A=_.clippingState||null;p.value=A,A=S(T,v,P,y);for(let L=0;L!==P;++L)A[L]=i[L];_.clippingState=A,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=b}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function S(g,v,y,T){const N=g!==null?g.length:0;let M=null;if(N!==0){if(M=p.value,T!==!0||M===null){const _=y+N*4,b=v.matrixWorldInverse;d.getNormalMatrix(b),(M===null||M.length<_)&&(M=new Float32Array(_));for(let P=0,A=y;P!==N;++P,A+=4)h.copy(g[P]).applyMatrix4(b,d),h.normal.toArray(M,A),M[A+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=N,t.numIntersection=0,M}}class fm extends ua{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new dx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new So(5,5,5),c=new js({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:lo});c.uniforms.tEquirect.value=i;const h=new rn(l,c),d=i.minFilter;return i.minFilter===vs&&(i.minFilter=oi),new Gp(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const cS=256,IA=3,FA=20,yx=256,Ex=16,BA=3,zA=new it,HA=new ue;class Fl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new rn(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=zA}=c,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,v=p.autoClearColor,y=p.autoClearDepth,T=p.autoClearStencil,N=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,N===null&&(t.background=p.getClearColor(HA));const M=new Gp(s,l,S);return M.position.copy(d),M.update(p,t),p.autoClear=g,p.autoClearColor=v,p.autoClearDepth=y,p.autoClearStencil=T,t.background=N,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(cS,l1(t))}_fromTexture(t,i){t.mapping===fo||t.mapping===Nl?this._setSize(t.image.length===0?cS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=fS(t,!1,!1),s=Math.log2(t)-IA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=fS(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===fo||t.mapping===Nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=dS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hS()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=GA(),this._integrationMaterial=VA());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/Ex);for(let h=0;h<=s;h++){const d=Fl.lodToRoughness(h,s);if(h>s-BA)c.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(yx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=XA());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function fS(o,t,i){return new fm(o,{minFilter:vs,generateMipmaps:t,type:fa,colorSpace:Hc,depthBuffer:i})}function zl(o,t,i){return new js({name:o,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:i,side:$n,blending:lo,depthTest:!1,depthWrite:!1})}function GA(){return zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function VA(){return zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ex}},`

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
	`)}function XA(){return zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function hS(){return zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dS(){return zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kA(o){let t=new WeakMap,i=new WeakMap,s=null;function l(v,y=!1){return v==null?null:y?h(v):c(v)}function c(v){if(v&&v.isTexture){const y=v.mapping;if(y===Td||y===bd)if(t.has(v)){const T=t.get(v).texture;return d(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const N=new fm(T.height);return N.fromEquirectangularTexture(o,v),t.set(v,N),v.addEventListener("dispose",m),d(N.texture,v.mapping)}else return null}}return v}function h(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const y=v.mapping,T=y===Td||y===bd,N=y===fo||y===Nl;if(T||N){let M=i.get(v);const _=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==_)return s===null&&(s=new Fl(o)),M=T?s.fromEquirectangular(v,M):s.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),M.texture;if(M!==void 0)return M.texture;{const b=v.image;return T&&b&&b.height>0||N&&b&&p(b)?(s===null&&(s=new Fl(o)),M=T?s.fromEquirectangular(v):s.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),v.addEventListener("dispose",S),M.texture):null}}}return v}function d(v,y){return y===Td?v.mapping=fo:y===bd&&(v.mapping=Nl),v}function p(v){let y=0;const T=6;for(let N=0;N<T;N++)v[N]!==void 0&&y++;return y===T}function m(v){const y=v.target;y.removeEventListener("dispose",m);const T=t.get(y);T!==void 0&&(t.delete(y),T.dispose())}function S(v){const y=v.target;y.removeEventListener("dispose",S);const T=i.get(y);T!==void 0&&(i.delete(y),T.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function WA(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&uo("WebGLRenderer: "+s+" extension not supported."),l}}}function qA(o,t,i,s){const l={},c=new WeakMap,h=new FinalizationRegistry(T=>delete l[T]);function d(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const M in T.attributes)t.remove(T.attributes[M]);T.removeEventListener("dispose",d),delete l[T.id],h.unregister(T);const N=c.get(T);N&&(t.remove(N),c.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function m(T,N){return l[N.id]!==void 0||(N.addEventListener("dispose",d),l[N.id]=new WeakRef(N),h.register(N,N.id,N),i.memory.geometries++),N}function S(T){const N=T.attributes;for(const M in N)t.update(N[M],o.ARRAY_BUFFER)}function g(T){const N=T.index,M=T.attributes.position;let _=0;if(M===void 0)return;const b=N!==null?N.array.length:M.array.length/3-1,P=M.count>=65535?ux:lx,A=new P(Math.ceil(b/3)*6,1),L=A.array;if(N!==null){const E=N.array;_=N.version;for(let w=0,V=0;w<b;w+=3){const B=E[w+0],F=E[w+1],Y=E[w+2];L[V++]=B,L[V++]=F,L[V++]=F,L[V++]=Y,L[V++]=Y,L[V++]=B}}else{_=M.version;for(let E=0,w=0;E<b;E+=3){const V=E+0,B=E+1,F=E+2;L[w++]=V,L[w++]=B,L[w++]=B,L[w++]=F,L[w++]=F,L[w++]=V}}A.version=_;const O=c.get(T);O&&t.remove(O),c.set(T,A)}function v(T){const N=c.get(T);if(N){const M=T.index;M!==null&&N.version<M.version&&g(T)}else g(T);return c.get(T)}function y(){for(const T in l){const N=l[T].deref();N!==void 0&&p(N)}}return{get:m,update:S,getWireframeAttribute:v,dispose:y}}function YA(o,t,i){let s;function l(g){s=g}let c,h;function d(g){c=g.type,h=g.bytesPerElement}function p(g,v){o.drawElements(s,v,c,g*h),i.update(v,s,1)}function m(g,v,y){y!==0&&(o.drawElementsInstanced(s,v,c,g*h,y),i.update(v,s,y))}function S(g,v,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,c,g,0,y);let N=0;for(let M=0;M<y;M++)N+=v[M];i.update(N,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=S}function ZA(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:Le("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function KA(o,t,i){const s=new WeakMap,l=new on;function c(h,d,p){const m=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=S!==void 0?S.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let B=function(){w.dispose(),s.delete(d),d.removeEventListener("dispose",B)};var y=B;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let A=0;T===!0&&(A=1),N===!0&&(A=2),M===!0&&(A=3);let L=d.attributes.position.count*A,O=1;L>t.maxTextureSize&&(O=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const E=new Float32Array(L*O*4*g),w=new sx(E,L,O,g);w.type=qi,w.needsUpdate=!0;const V=A*4;for(let F=0;F<g;F++){const Y=_[F],tt=b[F],H=P[F],J=L*O*4*F;for(let q=0;q<Y.count;q++){const X=q*V;T===!0&&(l.fromBufferAttribute(Y,q),E[J+X+0]=l.x,E[J+X+1]=l.y,E[J+X+2]=l.z,E[J+X+3]=0),N===!0&&(l.fromBufferAttribute(tt,q),E[J+X+4]=l.x,E[J+X+5]=l.y,E[J+X+6]=l.z,E[J+X+7]=0),M===!0&&(l.fromBufferAttribute(H,q),E[J+X+8]=l.x,E[J+X+9]=l.y,E[J+X+10]=l.z,E[J+X+11]=H.itemSize===4?l.w:1)}}v={count:g,texture:w,size:new Se(L,O)},s.set(d,v),d.addEventListener("dispose",B)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const N=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",N),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:c}}function QA(o,t,i,s,l){let c=new WeakMap;function h(m){const S=l.render.frame,g=m.geometry,v=t.get(m,g);if(c.get(v)!==S&&(t.update(v),c.set(v,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==S&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,S))),m.isSkinnedMesh){const y=m.skeleton;c.get(y)!==S&&(y.update(),c.set(y,S))}return v}function d(){c=new WeakMap}function p(m){const S=m.target;S.removeEventListener("dispose",p),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:h,dispose:d}}const JA={[VS]:"LINEAR_TONE_MAPPING",[XS]:"REINHARD_TONE_MAPPING",[kS]:"CINEON_TONE_MAPPING",[Zp]:"ACES_FILMIC_TONE_MAPPING",[qS]:"AGX_TONE_MAPPING",[YS]:"NEUTRAL_TONE_MAPPING",[WS]:"CUSTOM_TONE_MAPPING"};function jA(o,t,i,s,l,c){const h=new ua(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const S=new ti;S.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new En([0,2,0,0,2,0],2));const g=new z1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new rn(S,g),y=new Sx(-1,1,1,-1,0,1);let T=null,N=null,M=!1,_,b=null,P=[],A=!1;this.setSize=function(L,O){h.setSize(L,O),d!==null&&d.setSize(L,O),p!==null&&p.setSize(L,O);for(let E=0;E<P.length;E++){const w=P[E];w.setSize&&w.setSize(L,O)}},this.setEffects=function(L){P=L,A=P.length>0&&P[0].isRenderPass===!0;const O=h.width,E=h.height;P.length>0&&d===null&&(d=new ua(O,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}),p=new ua(O,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&P.some(V=>V.needsDepthTexture===!0);w!==(h.depthTexture!==null)&&(w===!0&&m===null&&(m=new po(O,E),c===!0&&(m.format=Ss,m.type=ho)),h.dispose(),h.depthTexture=w?m:null,h.resolveDepthBuffer=w,h.storeMultisampledDepthBuffer=w);for(let V=0;V<P.length;V++){const B=P[V];B.setSize&&B.setSize(O,E),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(L,O){if(M||L.toneMapping===Oa&&P.length===0)return!1;if(b=O,O!==null){const E=O.width,w=O.height;(h.width!==E||h.height!==w)&&this.setSize(E,w)}return A===!1&&L.setRenderTarget(h),_=L.toneMapping,L.toneMapping=Oa,!0},this.hasRenderPass=function(){return A},this.end=function(L,O){L.toneMapping=_,M=!0;let E=h,w=d;for(let V=0;V<P.length;V++){const B=P[V];B.enabled!==!1&&(B.render(L,w,E,O),B.needsSwap!==!1&&(E=w,w=w===d?p:d))}if(T!==L.outputColorSpace||N!==L.toneMapping){T=L.outputColorSpace,N=L.toneMapping,g.defines={},Ce.getTransfer(T)===Xe&&(g.defines.SRGB_TRANSFER="");const V=JA[N];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(b),L.render(v,y),b=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),S.dispose(),g.dispose()}}const Tx=new qn,bx=new po(1,1),Ax=new px(1),Rx=new sx,Cx=new g1,wx=new dx,pS=[],mS=[],gS=new Float32Array(16),_S=new Float32Array(9),vS=new Float32Array(4);function xo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=pS[l];if(c===void 0&&(c=new Float32Array(l),pS[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function Tn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function bn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function qc(o,t){let i=mS[t];i===void 0&&(i=new Int32Array(t),mS[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function $A(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function tR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2fv(this.addr,t),bn(i,t)}}function eR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Tn(i,t))return;o.uniform3fv(this.addr,t),bn(i,t)}}function nR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4fv(this.addr,t),bn(i,t)}}function iR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),bn(i,t)}else{if(Tn(i,s))return;vS.set(s),o.uniformMatrix2fv(this.addr,!1,vS),bn(i,s)}}function aR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),bn(i,t)}else{if(Tn(i,s))return;_S.set(s),o.uniformMatrix3fv(this.addr,!1,_S),bn(i,s)}}function sR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),bn(i,t)}else{if(Tn(i,s))return;gS.set(s),o.uniformMatrix4fv(this.addr,!1,gS),bn(i,s)}}function rR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function oR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2iv(this.addr,t),bn(i,t)}}function lR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3iv(this.addr,t),bn(i,t)}}function uR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4iv(this.addr,t),bn(i,t)}}function cR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function fR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2uiv(this.addr,t),bn(i,t)}}function hR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3uiv(this.addr,t),bn(i,t)}}function dR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4uiv(this.addr,t),bn(i,t)}}function Yc(o){return o.version===0&&(o.compareFunction=ix,o.needsUpdate=!0),o}function pR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=Yc(bx):c=Tx,i.setTexture2D(t||c,l)}function mR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Cx,l)}function gR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=Yc(Ax):c=wx,i.setTextureCube(t||c,l)}function _R(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Rx,l)}function vR(o){switch(o){case 5126:return $A;case 35664:return tR;case 35665:return eR;case 35666:return nR;case 35674:return iR;case 35675:return aR;case 35676:return sR;case 5124:case 35670:return rR;case 35667:case 35671:return oR;case 35668:case 35672:return lR;case 35669:case 35673:return uR;case 5125:return cR;case 36294:return fR;case 36295:return hR;case 36296:return dR;case 35678:case 36198:case 36298:case 36306:case 35682:return pR;case 35679:case 36299:case 36307:return mR;case 35680:case 36300:case 36308:case 36293:return gR;case 36289:case 36303:case 36311:case 36292:return _R}}function SR(o,t){o.uniform1fv(this.addr,t)}function xR(o,t){const i=xo(t,this.size,2);o.uniform2fv(this.addr,i)}function MR(o,t){const i=xo(t,this.size,3);o.uniform3fv(this.addr,i)}function yR(o,t){const i=xo(t,this.size,4);o.uniform4fv(this.addr,i)}function ER(o,t){const i=xo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function TR(o,t){const i=xo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function bR(o,t){const i=xo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function AR(o,t){o.uniform1iv(this.addr,t)}function RR(o,t){o.uniform2iv(this.addr,t)}function CR(o,t){o.uniform3iv(this.addr,t)}function wR(o,t){o.uniform4iv(this.addr,t)}function DR(o,t){o.uniform1uiv(this.addr,t)}function NR(o,t){o.uniform2uiv(this.addr,t)}function UR(o,t){o.uniform3uiv(this.addr,t)}function LR(o,t){o.uniform4uiv(this.addr,t)}function OR(o,t,i){const s=this.cache,l=t.length,c=qc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=Yc(bx):h=Tx;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function PR(o,t,i){const s=this.cache,l=t.length,c=qc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||Cx,c[h])}function IR(o,t,i){const s=this.cache,l=t.length,c=qc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=Yc(Ax):h=wx;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,c[d])}function FR(o,t,i){const s=this.cache,l=t.length,c=qc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||Rx,c[h])}function BR(o){switch(o){case 5126:return SR;case 35664:return xR;case 35665:return MR;case 35666:return yR;case 35674:return ER;case 35675:return TR;case 35676:return bR;case 5124:case 35670:return AR;case 35667:case 35671:return RR;case 35668:case 35672:return CR;case 35669:case 35673:return wR;case 5125:return DR;case 36294:return NR;case 36295:return UR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return IR;case 36289:case 36303:case 36311:case 36292:return FR}}class zR{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=vR(i.type)}}class HR{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=BR(i.type)}}class GR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function SS(o,t){o.seq.push(t),o.map[t.id]=t}function VR(o,t,i){const s=o.name,l=s.length;for(jd.lastIndex=0;;){const c=jd.exec(s),h=jd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){SS(i,m===void 0?new zR(d,o,t):new HR(d,o,t));break}else{let g=i.map[d];g===void 0&&(g=new GR(d),SS(i,g)),i=g}}}class Ic{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);VR(d,p,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function xS(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const XR=37297;let kR=0;function WR(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const MS=new ce;function qR(o){Ce._getMatrix(MS,Ce.workingColorSpace,o);const t=`mat3( ${MS.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Gc:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function yS(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+WR(o.getShaderSource(t),d)}else return c}function YR(o,t){const i=qR(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ZR={[VS]:"Linear",[XS]:"Reinhard",[kS]:"Cineon",[Zp]:"ACESFilmic",[qS]:"AgX",[YS]:"Neutral",[WS]:"Custom"};function KR(o,t){const i=ZR[t];return i===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nc=new it;function QR(){Ce.getLuminanceCoefficients(Nc);const o=Nc.x.toFixed(4),t=Nc.y.toFixed(4),i=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function jR(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function $R(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function bl(o){return o!==""}function ES(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function TS(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(t3,e3)}function e3(o,t){const i=ve[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xp(i)}const n3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bS(o){return o.replace(n3,i3)}function i3(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function AS(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const a3={[Al]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function s3(o){return a3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const r3={[Nl]:"ENVMAP_MODE_REFRACTION"};function o3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":r3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l3={[Yp]:"ENVMAP_BLENDING_MULTIPLY",[WE]:"ENVMAP_BLENDING_MIX",[qE]:"ENVMAP_BLENDING_ADD"};function u3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":l3[o.combine]||"ENVMAP_BLENDING_NONE"}function c3(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=s3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=o3(i),g=u3(i),v=JR(i),y=jR(c),T=l.createProgram();let N,M,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(bl).join(`
`),N.length>0&&(N+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(bl).join(`
`),M.length>0&&(M+=`
`)):(N=[AS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),M=[AS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+S:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Oa?"#define TONE_MAPPING":"",i.toneMapping!==Oa?ve.tonemapping_pars_fragment:"",i.toneMapping!==Oa?KR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,YR("linearToOutputTexel",i.outputColorSpace),QR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),h=Xp(h),h=ES(h,i),h=TS(h,i),d=Xp(d),d=ES(d,i),d=TS(d,i),h=bS(h),d=bS(d),i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,N=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,M=["#define varying in",i.glslVersion===Lv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Lv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const b=_+N+h,P=_+M+d,A=xS(l,l.VERTEX_SHADER,b),L=xS(l,l.FRAGMENT_SHADER,P);l.attachShader(T,A),l.attachShader(T,L),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(B){if(o.debug.checkShaderErrors){const F=l.getProgramInfoLog(T)||"",Y=l.getShaderInfoLog(A)||"",tt=l.getShaderInfoLog(L)||"",H=F.trim(),J=Y.trim(),q=tt.trim();let X=!0,ct=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,A,L);else{const et=yS(l,A,"vertex"),ut=yS(l,L,"fragment");Le("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+H+`
`+et+`
`+ut)}else H!==""?le("WebGLProgram: Program Info Log:",H):(J===""||q==="")&&(ct=!1);ct&&(B.diagnostics={runnable:X,programLog:H,vertexShader:{log:J,prefix:N},fragmentShader:{log:q,prefix:M}})}l.deleteShader(A),l.deleteShader(L),E=new Ic(l,T),w=$R(l,T)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let V=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=l.getProgramParameter(T,XR)),V},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=kR++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=A,this.fragmentShader=L,this}let f3=0;class h3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new d3(t),i.set(t,s)),s}}class d3{constructor(t){this.id=f3++,this.code=t,this.usedTimes=0}}function p3(o){return o===Js||o===Fc||o===Bc}function m3(o,t,i,s,l,c){const h=new am,d=new h3,p=new Set,m=[],S=new Map,g=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return p.add(E),E===0?"uv":`uv${E}`}function T(E,w,V,B,F,Y){const tt=B.fog,H=F.geometry,J=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,q=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,X=t.get(E.envMap||J,q),ct=v[E.type];let et=s.precision;E.precision!==null&&(et=s.getMaxPrecision(E.precision),et!==E.precision&&le("WebGLProgram.getParameters:",E.precision,"not supported, using",et,"instead."));const ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=ut!==void 0?ut.length:0;let bt=0;H.morphAttributes.position!==void 0&&(bt=1),H.morphAttributes.normal!==void 0&&(bt=2),H.morphAttributes.color!==void 0&&(bt=3);let Rt,U,Z,pt;if(ct){const Vt=oa[ct];Rt=Vt.vertexShader,U=Vt.fragmentShader}else{Rt=E.vertexShader,U=E.fragmentShader;const Vt=d.getVertexShaderStage(E),Oe=d.getFragmentShaderStage(E);d.update(E,Vt,Oe),Z=Vt.id,pt=Oe.id}const Mt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,Jt=F.isBatchedMesh===!0,Et=!!E.map,Bt=!!E.matcap,re=!!X,fe=re&&X.isPMREMTexture===!0,ke=!!E.aoMap,we=!!E.lightMap,Ue=!!E.bumpMap&&E.wireframe===!1,ee=!!E.normalMap,fn=!!E.displacementMap,$e=!!E.emissiveMap,hn=!!E.metalnessMap,Un=!!E.roughnessMap,Ln=E.anisotropy>0,K=E.clearcoat>0,Vn=E.diffuseRoughness>0,Be=E.dispersion>0,We=E.retroreflectivity>0,zt=E.iridescence>0,qe=E.sheen>0,$t=E.transmission>0,ae=Ln&&!!E.anisotropyMap,I=K&&!!E.clearcoatMap,R=K&&!!E.clearcoatNormalMap,at=K&&!!E.clearcoatRoughnessMap,At=Vn&&!!E.diffuseRoughnessMap,St=zt&&!!E.iridescenceMap,Nt=zt&&!!E.iridescenceThicknessMap,It=qe&&!!E.sheenColorMap,ht=qe&&!!E.sheenRoughnessMap,gt=!!E.specularMap,Ut=!!E.specularColorMap,G=!!E.specularIntensityMap,mt=$t&&!!E.transmissionMap,dt=$t&&!!E.thicknessMap,Lt=!!E.gradientMap,Ct=!!E.alphaMap,Ot=E.alphaTest>0,Qt=!!E.alphaHash,te=!!E.extensions;let Tt=Oa;E.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const Wt=fe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,de={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:U,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:et,batching:Jt,batchingColor:Jt&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,outputColorSpace:Mt===null?o.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Et,matcap:Bt,envMap:re,envMapMode:re&&X.mapping,envMapPMREM:fe,envMapMaxLod:fe?Wt.length-1:null,envMapSize:fe?Wt[0].width:null,aoMap:ke,lightMap:we,bumpMap:Ue,normalMap:ee,displacementMap:fn,emissiveMap:$e,normalMapObjectSpace:ee&&E.normalMapType===KE,normalMapTangentSpace:ee&&E.normalMapType===zc,packedNormalMap:ee&&E.normalMapType===zc&&p3(E.normalMap.format),metalnessMap:hn,roughnessMap:Un,anisotropy:Ln,anisotropyMap:ae,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:at,diffuseRoughness:Vn,diffuseRoughnessMap:At,dispersion:Be,retroreflection:We,iridescence:zt,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:qe,sheenColorMap:It,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:Ut,specularIntensityMap:G,transmission:$t,transmissionMap:mt,thicknessMap:dt,gradientMap:Lt,opaque:E.transparent===!1&&E.blending===Rl&&E.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Ot,alphaHash:Qt,combine:E.combine,mapUv:Et&&y(E.map.channel),aoMapUv:ke&&y(E.aoMap.channel),lightMapUv:we&&y(E.lightMap.channel),bumpMapUv:Ue&&y(E.bumpMap.channel),normalMapUv:ee&&y(E.normalMap.channel),displacementMapUv:fn&&y(E.displacementMap.channel),emissiveMapUv:$e&&y(E.emissiveMap.channel),metalnessMapUv:hn&&y(E.metalnessMap.channel),roughnessMapUv:Un&&y(E.roughnessMap.channel),anisotropyMapUv:ae&&y(E.anisotropyMap.channel),clearcoatMapUv:I&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:St&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:It&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:ht&&y(E.sheenRoughnessMap.channel),specularMapUv:gt&&y(E.specularMap.channel),specularColorMapUv:Ut&&y(E.specularColorMap.channel),specularIntensityMapUv:G&&y(E.specularIntensityMap.channel),transmissionMapUv:mt&&y(E.transmissionMap.channel),thicknessMapUv:dt&&y(E.thicknessMap.channel),alphaMapUv:Ct&&y(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Ln),vertexNormals:!!H.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Et||Ct),fog:!!tt,useFog:E.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||H.attributes.normal===void 0&&ee===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Y.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Et&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===Xe,decodeVideoTextureEmissive:$e&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===Xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wi,flipSided:E.side===$n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=p.has(1),de.vertexUv2s=p.has(2),de.vertexUv3s=p.has(3),p.clear(),de}function N(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const V in E.defines)w.push(V),w.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(M(w,E),_(w,E),w.push(o.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function M(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapPMREM),E.push(w.envMapMaxLod),E.push(w.envMapSize),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.diffuseRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.numSunLights),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numSunLightShadows),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.numLightProbeGrids),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function _(E,w){h.disableAll(),w.instancing&&h.enable(0),w.instancingColor&&h.enable(1),w.instancingMorph&&h.enable(2),w.matcap&&h.enable(3),w.envMap&&h.enable(4),w.normalMapObjectSpace&&h.enable(5),w.normalMapTangentSpace&&h.enable(6),w.clearcoat&&h.enable(7),w.iridescence&&h.enable(8),w.alphaTest&&h.enable(9),w.vertexColors&&h.enable(10),w.vertexAlphas&&h.enable(11),w.vertexUv1s&&h.enable(12),w.vertexUv2s&&h.enable(13),w.vertexUv3s&&h.enable(14),w.vertexTangents&&h.enable(15),w.anisotropy&&h.enable(16),w.alphaHash&&h.enable(17),w.batching&&h.enable(18),w.dispersion&&h.enable(19),w.retroreflection&&h.enable(24),w.diffuseRoughness&&h.enable(25),w.batchingColor&&h.enable(20),w.gradientMap&&h.enable(21),w.packedNormalMap&&h.enable(22),w.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reversedDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),w.numLightProbeGrids>0&&h.enable(22),w.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function b(E){const w=v[E.type];let V;if(w){const B=oa[w];V=I1.clone(B.uniforms)}else V=E.uniforms;return V}function P(E,w){let V=S.get(w);return V!==void 0?++V.usedTimes:(V=new c3(o,w,E,l),m.push(V),S.set(w,V)),V}function A(E){if(--E.usedTimes===0){const w=m.indexOf(E);m[w]=m[m.length-1],m.pop(),S.delete(E.cacheKey),E.destroy()}}function L(E){d.remove(E)}function O(){d.dispose()}return{getParameters:T,getProgramCacheKey:N,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:L,programs:m,dispose:O}}function g3(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function _3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function RS(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function CS(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function d(v,y,T,N,M,_){let b=o[t];return b===void 0?(b={id:v.id,object:v,geometry:y,material:T,materialVariant:h(v),groupOrder:N,renderOrder:v.renderOrder,z:M,group:_},o[t]=b):(b.id=v.id,b.object=v,b.geometry=y,b.material=T,b.materialVariant=h(v),b.groupOrder=N,b.renderOrder=v.renderOrder,b.z=M,b.group=_),t++,b}function p(v,y,T,N,M,_,b){b.reversedDepth===!0&&(M=-M);const P=d(v,y,T,N,M,_);T.transmission>0?s.push(P):T.transparent===!0?l.push(P):i.push(P)}function m(v,y,T,N,M,_){const b=d(v,y,T,N,M,_);T.transmission>0?s.unshift(b):T.transparent===!0?l.unshift(b):i.unshift(b)}function S(v,y){i.length>1&&i.sort(v||_3),s.length>1&&s.sort(y||RS),l.length>1&&l.sort(y||RS)}function g(){for(let v=t,y=o.length;v<y;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:g,sort:S}}function v3(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new CS,o.set(s,[h])):l>=c.length?(h=new CS,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function S3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new it,color:new ue};break;case"SpotLight":i={position:new it,direction:new it,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new it,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new it,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new it,halfWidth:new it,halfHeight:new it};break}return o[t.id]=i,i}}}function x3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let M3=0;function y3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function E3(o){const t=new S3,i=x3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new it);const l=new it,c=new Ze,h=new Ze;function d(m){let S=0,g=0,v=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let y=0,T=0,N=0,M=0,_=0,b=0,P=0,A=0,L=0,O=0,E=0,w=0,V=0,B=0;m.sort(y3);for(let Y=0,tt=m.length;Y<tt;Y++){const H=m[Y],J=H.color,q=H.intensity,X=H.distance;let ct=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Js?ct=H.shadow.map.texture:ct=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)S+=J.r*q,g+=J.g*q,v+=J.b*q;else if(H.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(H.sh.coefficients[et],q);B++}else if(H.isSunLight){const et=t.get(H);if(et.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,xt=i.get(H);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[T]=xt,s.sunShadowMap[T]=ct;const bt=ut.getViewportCount();for(let Rt=0;Rt<bt;Rt++)s.sunShadowMatrix[N+Rt]=ut.getMatrix(Rt),s.sunShadowCascade[N+Rt]=ut._cascadeData[Rt];N+=bt,T++}s.sun[y]=et,y++}else if(H.isDirectionalLight){const et=t.get(H);if(et.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,xt=i.get(H);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[M]=xt,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=H.shadow.matrix,L++}s.directional[M]=et,M++}else if(H.isSpotLight){const et=t.get(H);et.position.setFromMatrixPosition(H.matrixWorld),et.color.copy(J).multiplyScalar(q),et.distance=X,et.coneCos=Math.cos(H.angle),et.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),et.decay=H.decay,s.spot[b]=et;const ut=H.shadow;if(H.map&&(s.spotLightMap[w]=H.map,w++,ut.updateMatrices(H),H.castShadow&&V++),s.spotLightMatrix[b]=ut.matrix,H.castShadow){const xt=i.get(H);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[b]=xt,s.spotShadowMap[b]=ct,E++}b++}else if(H.isRectAreaLight){const et=t.get(H);et.color.copy(J).multiplyScalar(q),et.halfWidth.set(H.width*.5,0,0),et.halfHeight.set(0,H.height*.5,0),s.rectArea[P]=et,P++}else if(H.isPointLight){const et=t.get(H);if(et.color.copy(H.color).multiplyScalar(H.intensity),et.distance=H.distance,et.decay=H.decay,H.castShadow){const ut=H.shadow,xt=i.get(H);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[_]=xt,s.pointShadowMap[_]=ct,s.pointShadowMatrix[_]=H.shadow.matrix,O++}s.point[_]=et,_++}else if(H.isHemisphereLight){const et=t.get(H);et.skyColor.copy(H.color).multiplyScalar(q),et.groundColor.copy(H.groundColor).multiplyScalar(q),s.hemi[A]=et,A++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=g,s.ambient[2]=v;const F=s.hash;(F.sunLength!==y||F.directionalLength!==M||F.pointLength!==_||F.spotLength!==b||F.rectAreaLength!==P||F.hemiLength!==A||F.numSunShadows!==T||F.numDirectionalShadows!==L||F.numPointShadows!==O||F.numSpotShadows!==E||F.numSpotMaps!==w||F.numLightProbes!==B)&&(s.sun.length=y,s.directional.length=M,s.spot.length=b,s.rectArea.length=P,s.point.length=_,s.hemi.length=A,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=N,s.sunShadowCascade.length=N,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+w-V,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=V,s.numLightProbes=B,F.sunLength=y,F.directionalLength=M,F.pointLength=_,F.spotLength=b,F.rectAreaLength=P,F.hemiLength=A,F.numSunShadows=T,F.numDirectionalShadows=L,F.numPointShadows=O,F.numSpotShadows=E,F.numSpotMaps=w,F.numLightProbes=B,s.version=M3++)}function p(m,S){let g=0,v=0,y=0,T=0,N=0,M=0;const _=S.matrixWorldInverse;for(let b=0,P=m.length;b<P;b++){const A=m[b];if(A.isSunLight){const L=s.sun[g];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),g++}else if(A.isDirectionalLight){const L=s.directional[v];L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(_),v++}else if(A.isSpotLight){const L=s.spot[T];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(_),T++}else if(A.isRectAreaLight){const L=s.rectArea[N];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),h.identity(),c.copy(A.matrixWorld),c.premultiply(_),h.extractRotation(c),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(h),L.halfHeight.applyMatrix4(h),N++}else if(A.isPointLight){const L=s.point[y];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),y++}else if(A.isHemisphereLight){const L=s.hemi[M];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),M++}}}return{setup:d,setupView:p,state:s}}function wS(o){const t=new E3(o),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){t.setup(i),l.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function m(g){t.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function T3(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new wS(o),t.set(l,[d])):c>=h.length?(d=new wS(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const b3=`void main() {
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
}`,R3=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],C3=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],DS=new Ze,yl=new it,$d=new it;function w3(o,t,i){let s=new Pl;const l=new Se,c=new Se,h=new on,d=new G1,p=new V1,m={},S=i.maxTextureSize,g={[xs]:$n,[$n]:xs,[Wi]:Wi},v=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:b3,fragmentShader:A3}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const T=new ti;T.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new rn(T,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let _=this.type;this.render=function(O,E,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;this.type===AE&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Al);const V=o.getRenderTarget(),B=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),Y=o.state;Y.setBlending(lo),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const tt=_!==this.type;tt&&E.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(J=>J.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,J=O.length;H<J;H++){const q=O[H],X=q.shadow;if(X===void 0){le("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const ct=X.getFrameExtents();l.multiply(ct),c.copy(X.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(c.x=Math.floor(S/ct.x),l.x=c.x*ct.x,X.mapSize.x=c.x),l.y>S&&(c.y=Math.floor(S/ct.y),l.y=c.y*ct.y,X.mapSize.y=c.y));const et=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=et,X.map===null||tt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Tl){if(q.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ua(l.x,l.y,{format:Js,type:fa,minFilter:oi,magFilter:oi,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new po(l.x,l.y,qi),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=Ms,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn}else q.isPointLight?(X.map=new fm(l.x),X.map.depthTexture=new px(l.x,ca)):(X.map=new ua(l.x,l.y),X.map.depthTexture=new po(l.x,l.y,ca)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=Ms,this.type===Al?(X.map.depthTexture.compareFunction=et?nx:ex,X.map.depthTexture.minFilter=oi,X.map.depthTexture.magFilter=oi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const ut=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,w);const xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let bt=0;bt<ut;bt++){const Rt=X.getCamera(bt);if(q.isPointLight){const U=X.camera,Z=X.matrix,pt=q.distance||U.far;pt!==U.far&&(U.far=pt,U.updateProjectionMatrix()),yl.setFromMatrixPosition(q.matrixWorld),U.position.copy(yl),$d.copy(U.position),$d.add(R3[bt]),U.up.copy(C3[bt]),U.lookAt($d),U.updateMatrixWorld(),Z.makeTranslation(-yl.x,-yl.y,-yl.z),DS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X._frustum.setFromProjectionMatrix(DS,U.coordinateSystem,U.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,bt),o.clear();else{bt===0&&(o.setRenderTarget(X.map),o.clear());const U=X.getViewport(bt);h.set(c.x*U.x,c.y*U.y,c.x*U.z,c.y*U.w),Y.viewport(h)}s=X.getFrustum(bt),A(E,w,Rt,q,xt,this.type)}X.isPointLightShadow!==!0&&this.type===Tl&&b(X,w),X.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(V,B,F)};function b(O,E){const w=t.update(N);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null?O.mapPass=new ua(l.x,l.y,{format:Js,type:fa}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(E,null,w,v,N,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(E,null,w,y,N,null)}function P(O,E,w,V){let B=null;const F=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)B=F;else if(B=w.isPointLight===!0?p:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const Y=B.uuid,tt=E.uuid;let H=m[Y];H===void 0&&(H={},m[Y]=H);let J=H[tt];J===void 0&&(J=B.clone(),H[tt]=J,E.addEventListener("dispose",L)),B=J}if(B.visible=E.visible,B.wireframe=E.wireframe,V===Tl?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:g[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Y=o.properties.get(B);Y.light=w}return B}function A(O,E,w,V,B,F){if(O.visible===!1)return;if(O.layers.test(B)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&F===Tl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const H=t.update(O),J=O.material;if(Array.isArray(J)){const q=H.groups;for(let X=0,ct=q.length;X<ct;X++){const et=q[X],ut=J[et.materialIndex];if(ut&&ut.visible){const xt=P(O,ut,V,F);O.onBeforeShadow(o,O,E,w,H,xt,et),o.renderBufferDirect(w,null,H,xt,O,et),O.onAfterShadow(o,O,E,w,H,xt,et)}}}else if(J.visible){const q=P(O,J,V,F);O.onBeforeShadow(o,O,E,w,H,q,null),o.renderBufferDirect(w,null,H,q,O,null),O.onAfterShadow(o,O,E,w,H,q,null)}}const tt=O.children;for(let H=0,J=tt.length;H<J;H++)A(tt[H],E,w,V,B,F)}function L(O){O.target.removeEventListener("dispose",L);for(const w in m){const V=m[w],B=O.target.uuid;B in V&&(V[B].dispose(),delete V[B])}}}function D3(o,t){function i(){let G=!1;const mt=new on;let dt=null;const Lt=new on(0,0,0,0);return{setMask:function(Ct){dt!==Ct&&!G&&(o.colorMask(Ct,Ct,Ct,Ct),dt=Ct)},setLocked:function(Ct){G=Ct},setClear:function(Ct,Ot,Qt,te,Tt){Tt===!0&&(Ct*=te,Ot*=te,Qt*=te),mt.set(Ct,Ot,Qt,te),Lt.equals(mt)===!1&&(o.clearColor(Ct,Ot,Qt,te),Lt.copy(mt))},reset:function(){G=!1,dt=null,Lt.set(-1,0,0,0)}}}function s(){let G=!1,mt=!1,dt=null,Lt=null,Ct=null;return{setReversed:function(Ot){if(mt!==Ot){const Qt=t.get("EXT_clip_control");Ot?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),mt=Ot;const te=Ct;Ct=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(Ot){Ot?yt(o.DEPTH_TEST):Pt(o.DEPTH_TEST)},setMask:function(Ot){dt!==Ot&&!G&&(o.depthMask(Ot),dt=Ot)},setFunc:function(Ot){if(mt&&(Ot=r1[Ot]),Lt!==Ot){switch(Ot){case tp:o.depthFunc(o.NEVER);break;case ep:o.depthFunc(o.ALWAYS);break;case np:o.depthFunc(o.LESS);break;case Dl:o.depthFunc(o.LEQUAL);break;case ip:o.depthFunc(o.EQUAL);break;case ap:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=Ot}},setLocked:function(Ot){G=Ot},setClear:function(Ot){Ct!==Ot&&(Ct=Ot,mt&&(Ot=1-Ot),o.clearDepth(Ot))},reset:function(){G=!1,dt=null,Lt=null,Ct=null,mt=!1}}}function l(){let G=!1,mt=null,dt=null,Lt=null,Ct=null,Ot=null,Qt=null,te=null,Tt=null;return{setTest:function(Wt){G||(Wt?yt(o.STENCIL_TEST):Pt(o.STENCIL_TEST))},setMask:function(Wt){mt!==Wt&&!G&&(o.stencilMask(Wt),mt=Wt)},setFunc:function(Wt,de,Vt){(dt!==Wt||Lt!==de||Ct!==Vt)&&(o.stencilFunc(Wt,de,Vt),dt=Wt,Lt=de,Ct=Vt)},setOp:function(Wt,de,Vt){(Ot!==Wt||Qt!==de||te!==Vt)&&(o.stencilOp(Wt,de,Vt),Ot=Wt,Qt=de,te=Vt)},setLocked:function(Wt){G=Wt},setClear:function(Wt){Tt!==Wt&&(o.clearStencil(Wt),Tt=Wt)},reset:function(){G=!1,mt=null,dt=null,Lt=null,Ct=null,Ot=null,Qt=null,te=null,Tt=null}}}const c=new i,h=new s,d=new l;let p={};const m=new WeakMap;let S={},g={},v={},y=new WeakMap,T=[],N=null,M=!1,_=null,b=null,P=null,A=null,L=null,O=null,E=null,w=new ue(0,0,0),V=0,B=!1,F=null,Y=null,tt=null,H=null,J=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ct=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(et)[1]),X=ct>=1):et.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),X=ct>=2);let ut=null,xt={};const bt=o.getParameter(o.SCISSOR_BOX),Rt=o.getParameter(o.VIEWPORT),U=new on().fromArray(bt),Z=new on().fromArray(Rt);function pt(G,mt,dt,Lt){const Ct=new Uint8Array(4),Ot=o.createTexture();o.bindTexture(G,Ot),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<dt;Qt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(mt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Ot}const Mt={};Mt[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),Mt[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Mt[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),yt(o.DEPTH_TEST),h.setFunc(Dl),Ue(!1),ee(wv),yt(o.CULL_FACE),ke(lo);function yt(G){S[G]!==!0&&(o.enable(G),S[G]=!0)}function Pt(G){S[G]!==!1&&(o.disable(G),S[G]=!1)}function Jt(G,mt){return v[G]!==mt?(o.bindFramebuffer(G,mt),v[G]=mt,G===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=mt),G===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function Et(G,mt){let dt=T,Lt=!1;if(G){dt=y.get(mt),dt===void 0&&(dt=[],y.set(mt,dt));const Ct=G.textures;if(dt.length!==Ct.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ot=0,Qt=Ct.length;Ot<Qt;Ot++)dt[Ot]=o.COLOR_ATTACHMENT0+Ot;dt.length=Ct.length,Lt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(dt)}function Bt(G){return N!==G?(o.useProgram(G),N=G,!0):!1}const re={[ro]:o.FUNC_ADD,[CE]:o.FUNC_SUBTRACT,[wE]:o.FUNC_REVERSE_SUBTRACT};re[DE]=o.MIN,re[NE]=o.MAX;const fe={[UE]:o.ZERO,[LE]:o.ONE,[OE]:o.SRC_COLOR,[HS]:o.SRC_ALPHA,[HE]:o.SRC_ALPHA_SATURATE,[BE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[PE]:o.ONE_MINUS_SRC_COLOR,[GS]:o.ONE_MINUS_SRC_ALPHA,[zE]:o.ONE_MINUS_DST_COLOR,[FE]:o.ONE_MINUS_DST_ALPHA,[GE]:o.CONSTANT_COLOR,[VE]:o.ONE_MINUS_CONSTANT_COLOR,[XE]:o.CONSTANT_ALPHA,[kE]:o.ONE_MINUS_CONSTANT_ALPHA};function ke(G,mt,dt,Lt,Ct,Ot,Qt,te,Tt,Wt){if(G===lo){M===!0&&(Pt(o.BLEND),M=!1);return}if(M===!1&&(yt(o.BLEND),M=!0),G!==RE){if(G!==_||Wt!==B){if((b!==ro||L!==ro)&&(o.blendEquation(o.FUNC_ADD),b=ro,L=ro),Wt)switch(G){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dv:o.blendFunc(o.ONE,o.ONE);break;case Nv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Uv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",G);break}else switch(G){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Nv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",G);break}P=null,A=null,O=null,E=null,w.set(0,0,0),V=0,_=G,B=Wt}return}Ct=Ct||mt,Ot=Ot||dt,Qt=Qt||Lt,(mt!==b||Ct!==L)&&(o.blendEquationSeparate(re[mt],re[Ct]),b=mt,L=Ct),(dt!==P||Lt!==A||Ot!==O||Qt!==E)&&(o.blendFuncSeparate(fe[dt],fe[Lt],fe[Ot],fe[Qt]),P=dt,A=Lt,O=Ot,E=Qt),(te.equals(w)===!1||Tt!==V)&&(o.blendColor(te.r,te.g,te.b,Tt),w.copy(te),V=Tt),_=G,B=!1}function we(G,mt){G.side===Wi?Pt(o.CULL_FACE):yt(o.CULL_FACE);let dt=G.side===$n;mt&&(dt=!dt),Ue(dt),G.blending===Rl&&G.transparent===!1?ke(lo):ke(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),c.setMask(G.colorWrite);const Lt=G.stencilWrite;d.setTest(Lt),Lt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),$e(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?yt(o.SAMPLE_ALPHA_TO_COVERAGE):Pt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(G){F!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),F=G)}function ee(G){G!==TE?(yt(o.CULL_FACE),G!==Y&&(G===wv?o.cullFace(o.BACK):G===bE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Pt(o.CULL_FACE),Y=G}function fn(G){G!==tt&&(X&&o.lineWidth(G),tt=G)}function $e(G,mt,dt){G?(yt(o.POLYGON_OFFSET_FILL),(H!==mt||J!==dt)&&(H=mt,J=dt,h.getReversed()&&(mt=-mt,dt=-dt),o.polygonOffset(mt,dt))):Pt(o.POLYGON_OFFSET_FILL)}function hn(G){G?yt(o.SCISSOR_TEST):Pt(o.SCISSOR_TEST)}function Un(G){G===void 0&&(G=o.TEXTURE0+q-1),ut!==G&&(o.activeTexture(G),ut=G)}function Ln(G,mt,dt){dt===void 0&&(ut===null?dt=o.TEXTURE0+q-1:dt=ut);let Lt=xt[dt];Lt===void 0&&(Lt={type:void 0,texture:void 0},xt[dt]=Lt),(Lt.type!==G||Lt.texture!==mt)&&(ut!==dt&&(o.activeTexture(dt),ut=dt),o.bindTexture(G,mt||Mt[G]),Lt.type=G,Lt.texture=mt)}function K(){const G=xt[ut];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Vn(){try{o.compressedTexImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function Be(){try{o.compressedTexImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function We(){try{o.texSubImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function zt(){try{o.texSubImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function qe(){try{o.compressedTexSubImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function ae(){try{o.texStorage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function I(){try{o.texStorage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function R(){try{o.texImage2D(...arguments)}catch(G){Le("WebGLState:",G)}}function at(){try{o.texImage3D(...arguments)}catch(G){Le("WebGLState:",G)}}function At(G){return g[G]!==void 0?g[G]:o.getParameter(G)}function St(G,mt){g[G]!==mt&&(o.pixelStorei(G,mt),g[G]=mt)}function Nt(G){U.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),U.copy(G))}function It(G){Z.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function ht(G,mt){let dt=m.get(mt);dt===void 0&&(dt=new WeakMap,m.set(mt,dt));let Lt=dt.get(G);Lt===void 0&&(Lt=o.getUniformBlockIndex(mt,G.name),o.uniformBlockBinding(mt,Lt,Lt),dt.set(G,Lt))}function gt(G,mt,dt){const Ct=m.get(mt).get(G);p[Ct]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ct,dt),p[Ct]=dt)}function Ut(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},g={},ut=null,xt={},v={},p={},y=new WeakMap,T=[],N=null,M=!1,_=null,b=null,P=null,A=null,L=null,O=null,E=null,w=new ue(0,0,0),V=0,B=!1,F=null,Y=null,tt=null,H=null,J=null,U.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:yt,disable:Pt,bindFramebuffer:Jt,drawBuffers:Et,useProgram:Bt,setBlending:ke,setMaterial:we,setFlipSided:Ue,setCullFace:ee,setLineWidth:fn,setPolygonOffset:$e,setScissorTest:hn,activeTexture:Un,bindTexture:Ln,unbindTexture:K,compressedTexImage2D:Vn,compressedTexImage3D:Be,texImage2D:R,texImage3D:at,pixelStorei:St,getParameter:At,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:ae,texStorage3D:I,texSubImage2D:We,texSubImage3D:zt,compressedTexSubImage2D:qe,compressedTexSubImage3D:$t,scissor:Nt,viewport:It,reset:Ut}}function N3(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Se,S=new WeakMap,g=new Set;let v;const y=new WeakMap,T=new Set,N=new FinalizationRegistry(I=>T.delete(I));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,R){return M?new OffscreenCanvas(I,R):Vc("canvas")}function b(I,R,at){let At=1;const St=ae(I);if((St.width>at||St.height>at)&&(At=at/Math.max(St.width,St.height)),At<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Nt=Math.floor(At*St.width),It=Math.floor(At*St.height);v===void 0&&(v=_(Nt,It));const ht=R?_(Nt,It):v;return ht.width=Nt,ht.height=It,ht.getContext("2d").drawImage(I,0,0,Nt,It),le("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Nt+"x"+It+")."),ht}else return"data"in I&&le("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),I;return I}function P(I){return I.generateMipmaps}function A(I){o.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,R,at,At,St,Nt=!1){if(I!==null){if(o[I]!==void 0)return o[I];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let It;At&&(It=t.get("EXT_texture_norm16"),It||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=R;if(R===o.RED&&(at===o.FLOAT&&(ht=o.R32F),at===o.HALF_FLOAT&&(ht=o.R16F),at===o.UNSIGNED_BYTE&&(ht=o.R8),at===o.UNSIGNED_SHORT&&It&&(ht=It.R16_EXT),at===o.SHORT&&It&&(ht=It.R16_SNORM_EXT)),R===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.R8UI),at===o.UNSIGNED_SHORT&&(ht=o.R16UI),at===o.UNSIGNED_INT&&(ht=o.R32UI),at===o.BYTE&&(ht=o.R8I),at===o.SHORT&&(ht=o.R16I),at===o.INT&&(ht=o.R32I)),R===o.RG&&(at===o.FLOAT&&(ht=o.RG32F),at===o.HALF_FLOAT&&(ht=o.RG16F),at===o.UNSIGNED_BYTE&&(ht=o.RG8),at===o.UNSIGNED_SHORT&&It&&(ht=It.RG16_EXT),at===o.SHORT&&It&&(ht=It.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RG8UI),at===o.UNSIGNED_SHORT&&(ht=o.RG16UI),at===o.UNSIGNED_INT&&(ht=o.RG32UI),at===o.BYTE&&(ht=o.RG8I),at===o.SHORT&&(ht=o.RG16I),at===o.INT&&(ht=o.RG32I)),R===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),at===o.UNSIGNED_INT&&(ht=o.RGB32UI),at===o.BYTE&&(ht=o.RGB8I),at===o.SHORT&&(ht=o.RGB16I),at===o.INT&&(ht=o.RGB32I)),R===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),at===o.UNSIGNED_INT&&(ht=o.RGBA32UI),at===o.BYTE&&(ht=o.RGBA8I),at===o.SHORT&&(ht=o.RGBA16I),at===o.INT&&(ht=o.RGBA32I)),R===o.RGB&&(at===o.UNSIGNED_SHORT&&It&&(ht=It.RGB16_EXT),at===o.SHORT&&It&&(ht=It.RGB16_SNORM_EXT),at===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),at===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),R===o.RGBA){const gt=Nt?Gc:Ce.getTransfer(St);at===o.FLOAT&&(ht=o.RGBA32F),at===o.HALF_FLOAT&&(ht=o.RGBA16F),at===o.UNSIGNED_BYTE&&(ht=gt===Xe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT&&It&&(ht=It.RGBA16_EXT),at===o.SHORT&&It&&(ht=It.RGBA16_SNORM_EXT),at===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function E(I,R){let at;return I?R===null||R===ca||R===ho?at=o.DEPTH24_STENCIL8:R===qi?at=o.DEPTH32F_STENCIL8:R===Ll&&(at=o.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ca||R===ho?at=o.DEPTH_COMPONENT24:R===qi?at=o.DEPTH_COMPONENT32F:R===Ll&&(at=o.DEPTH_COMPONENT16),at}function w(I,R){return P(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==oi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function V(I){const R=new WeakRef(I);s.get(I).__ref=R,T.add(R),N.register(I,R,R)}function B(I){const R=s.get(I).__ref;R!==void 0&&(T.delete(R),N.unregister(R))}function F(I){tt(I.target)}function Y(I){H(I.target)}function tt(I){I.removeEventListener("dispose",F),B(I),q(I),I.isVideoTexture&&S.delete(I),I.isHTMLTexture&&g.delete(I)}function H(I){I.removeEventListener("dispose",Y),B(I),ct(I)}function J(){for(const I of T){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?H(R):tt(R))}T.clear(),g.clear()}function q(I){const R=s.get(I);if(R.__webglInit===void 0)return;const at=I.source,At=y.get(at);if(At){const St=At[R.__cacheKey];St.usedTimes--,St.usedTimes===0&&X(I),Object.keys(At).length===0&&y.delete(at)}s.remove(I)}function X(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const at=I.source,At=y.get(at);delete At[R.__cacheKey],h.memory.textures--}function ct(I){const R=s.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const at=I.depthTexture;if(at&&at.renderTarget===I&&tt(at),I.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(R.__webglFramebuffer[St]))for(let Nt=0;Nt<R.__webglFramebuffer[St].length;Nt++)o.deleteFramebuffer(R.__webglFramebuffer[St][Nt]);else o.deleteFramebuffer(R.__webglFramebuffer[St]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[St])}else{if(Array.isArray(R.__webglFramebuffer))for(let St=0;St<R.__webglFramebuffer.length;St++)o.deleteFramebuffer(R.__webglFramebuffer[St]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let St=0;St<R.__webglColorRenderbuffer.length;St++)R.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[St]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const At=I.textures;for(let St=0,Nt=At.length;St<Nt;St++){const It=s.get(At[St]);It.__webglTexture&&(o.deleteTexture(It.__webglTexture),h.memory.textures--),s.remove(At[St])}s.remove(I)}let et=0;function ut(){et=0}function xt(){return et}function bt(I){et=I}function Rt(){const I=et;return I>=l.maxTextures&&le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),et+=1,I}function U(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function Z(I,R){const at=s.get(I);if(I.isVideoTexture&&qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&at.__version!==I.version){const At=I.image;if(At===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{we(at,I,R);return}}else I.isExternalTexture&&(at.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+R)}function pt(I,R){const at=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&at.__version!==I.version){we(at,I,R);return}else I.isExternalTexture&&(at.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+R)}function Mt(I,R){const at=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&at.__version!==I.version){we(at,I,R);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+R)}function yt(I,R){const at=s.get(I);if(I.version>0&&at.__version!==I.version){Ue(at,I,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+R)}const Pt={[Ul]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Jt={[Gn]:o.NEAREST,[YE]:o.NEAREST_MIPMAP_NEAREST,[oc]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Ad]:o.LINEAR_MIPMAP_NEAREST,[vs]:o.LINEAR_MIPMAP_LINEAR},Et={[JE]:o.NEVER,[ix]:o.ALWAYS,[jE]:o.LESS,[ex]:o.LEQUAL,[$E]:o.EQUAL,[nx]:o.GEQUAL,[t1]:o.GREATER,[e1]:o.NOTEQUAL};function Bt(I,R){if(R.type===qi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===oi||R.magFilter===Ad||R.magFilter===oc||R.magFilter===vs||R.minFilter===oi||R.minFilter===Ad||R.minFilter===oc||R.minFilter===vs)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,Pt[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,Pt[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,Pt[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Jt[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Jt[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==oc&&R.minFilter!==vs||R.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function re(I,R){let at=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",F),V(R));const At=R.source;let St=y.get(At);St===void 0&&(St={},y.set(At,St));const Nt=U(R);if(Nt!==I.__cacheKey){St[Nt]===void 0&&(St[Nt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),St[Nt].usedTimes++;const It=St[I.__cacheKey];It!==void 0&&(St[I.__cacheKey].usedTimes--,It.usedTimes===0&&X(R)),I.__cacheKey=Nt,I.__webglTexture=St[Nt].texture}return at}function fe(I,R,at){return Math.floor(Math.floor(I/at)/R)}function ke(I,R,at,At){const Nt=I.updateRanges;if(Nt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,at,At,R.data);else{Nt.sort((G,mt)=>G.start-mt.start);let It=0;for(let G=1;G<Nt.length;G++){const mt=Nt[It],dt=Nt[G],Lt=mt.start+mt.count,Ct=fe(dt.start,R.width,4),Ot=fe(mt.start,R.width,4);dt.start<=Lt+1&&Ct===Ot&&fe(dt.start+dt.count-1,R.width,4)===Ct?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++It,Nt[It]=dt)}Nt.length=It+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),gt=i.getParameter(o.UNPACK_SKIP_PIXELS),Ut=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let G=0,mt=Nt.length;G<mt;G++){const dt=Nt[G],Lt=Math.floor(dt.start/4),Ct=Math.ceil(dt.count/4),Ot=Lt%R.width,Qt=Math.floor(Lt/R.width),te=Ct,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Ot,Qt,te,Tt,at,At,R.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ut)}}function we(I,R,at){let At=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(At=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(At=o.TEXTURE_3D);const St=re(I,R),Nt=R.source;i.bindTexture(At,I.__webglTexture,o.TEXTURE0+at);const It=s.get(Nt);if(Nt.version!==It.__version||St===!0){if(i.activeTexture(o.TEXTURE0+at),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Tt=Ce.getPrimaries(Ce.workingColorSpace),Wt=R.colorSpace===_s?null:Ce.getPrimaries(R.colorSpace),de=R.colorSpace===_s||Tt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let gt=b(R.image,!1,l.maxTextureSize);gt=$t(R,gt);const Ut=c.convert(R.format,R.colorSpace),G=c.convert(R.type);let mt=O(R.internalFormat,Ut,G,R.normalized,R.colorSpace,R.isVideoTexture);Bt(At,R);let dt;const Lt=R.mipmaps,Ct=R.isVideoTexture!==!0,Ot=It.__version===void 0||St===!0,Qt=Nt.dataReady,te=w(R,gt);if(R.isDepthTexture)mt=E(R.format===Ss,R.type),Ot&&(Ct?i.texStorage2D(o.TEXTURE_2D,1,mt,gt.width,gt.height):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Ut,G,null));else if(R.isDataTexture)if(Lt.length>0){Ct&&Ot&&i.texStorage2D(o.TEXTURE_2D,te,mt,Lt[0].width,Lt[0].height);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)dt=Lt[Tt],Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Ut,G,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,mt,dt.width,dt.height,0,Ut,G,dt.data);R.generateMipmaps=!1}else Ct?(Ot&&i.texStorage2D(o.TEXTURE_2D,te,mt,gt.width,gt.height),Qt&&ke(R,gt,Ut,G)):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Ut,G,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ct&&Ot&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,Lt[0].width,Lt[0].height,gt.depth);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)if(dt=Lt[Tt],R.format!==la)if(Ut!==null)if(Ct){if(Qt)if(R.layerUpdates.size>0){const de=uS(dt.width,dt.height,R.format,R.type);for(const Vt of R.layerUpdates){const Oe=dt.data.subarray(Vt*de/dt.data.BYTES_PER_ELEMENT,(Vt+1)*de/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Vt,dt.width,dt.height,1,Ut,Oe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Ut,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,mt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Ut,G,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,mt,dt.width,dt.height,gt.depth,0,Ut,G,dt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ct&&Ot&&i.texStorage2D(o.TEXTURE_2D,te,mt,Lt[0].width,Lt[0].height);for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)dt=Lt[Tt],R.format!==la?Ut!==null?Ct?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Ut,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,mt,dt.width,dt.height,0,dt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Ut,G,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,mt,dt.width,dt.height,0,Ut,G,dt.data)}else if(R.isDataArrayTexture)if(Ct){if(Ot&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,gt.width,gt.height,gt.depth),Qt)if(R.layerUpdates.size>0){const Tt=uS(gt.width,gt.height,R.format,R.type);for(const Wt of R.layerUpdates){const de=gt.data.subarray(Wt*Tt/gt.data.BYTES_PER_ELEMENT,(Wt+1)*Tt/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Wt,gt.width,gt.height,1,Ut,G,de)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ut,G,gt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,gt.width,gt.height,gt.depth,0,Ut,G,gt.data);else if(R.isData3DTexture)Ct?(Ot&&i.texStorage3D(o.TEXTURE_3D,te,mt,gt.width,gt.height,gt.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ut,G,gt.data)):i.texImage3D(o.TEXTURE_3D,0,mt,gt.width,gt.height,gt.depth,0,Ut,G,gt.data);else if(R.isFramebufferTexture){if(Ot)if(Ct)i.texStorage2D(o.TEXTURE_2D,te,mt,gt.width,gt.height);else{let Tt=gt.width,Wt=gt.height;for(let de=0;de<te;de++)i.texImage2D(o.TEXTURE_2D,de,mt,Tt,Wt,0,Ut,G,null),Tt>>=1,Wt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),g.add(R),Tt.onpaint=Wt=>{const de=Wt.changedElements;for(const Vt of g)de.includes(Vt.image)&&(Vt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,gt);else{const de=o.RGBA,Vt=o.RGBA,Oe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,de,Vt,Oe,gt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Ct&&Ot){const Tt=ae(Lt[0]);i.texStorage2D(o.TEXTURE_2D,te,mt,Tt.width,Tt.height)}for(let Tt=0,Wt=Lt.length;Tt<Wt;Tt++)dt=Lt[Tt],Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut,G,dt):i.texImage2D(o.TEXTURE_2D,Tt,mt,Ut,G,dt);R.generateMipmaps=!1}else if(Ct){if(Ot){const Tt=ae(gt);i.texStorage2D(o.TEXTURE_2D,te,mt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ut,G,gt)}else i.texImage2D(o.TEXTURE_2D,0,mt,Ut,G,gt);P(R)&&R.mipmapsAutoUpdate===!0&&A(At),It.__version=Nt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Ue(I,R,at){if(R.image.length!==6)return;const At=re(I,R),St=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+at);const Nt=s.get(St);if(St.version!==Nt.__version||At===!0){i.activeTexture(o.TEXTURE0+at);const It=Ce.getPrimaries(Ce.workingColorSpace),ht=R.colorSpace===_s?null:Ce.getPrimaries(R.colorSpace),gt=R.colorSpace===_s||It===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Ut=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,mt=[];for(let Vt=0;Vt<6;Vt++)!Ut&&!G?mt[Vt]=b(R.image[Vt],!0,l.maxCubemapSize):mt[Vt]=G?R.image[Vt].image:R.image[Vt],mt[Vt]=$t(R,mt[Vt]);const dt=mt[0],Lt=c.convert(R.format,R.colorSpace),Ct=c.convert(R.type);let Ot=O(R.internalFormat,Lt,Ct,R.normalized,R.colorSpace);const Qt=R.isVideoTexture!==!0,te=Nt.__version===void 0||At===!0,Tt=St.dataReady;let Wt=w(R,dt);Bt(o.TEXTURE_CUBE_MAP,R);let de;if(R.isDepthTexture){if(Ot=E(R.format===Ss,R.type),te)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ot,dt.width,dt.height);else for(let Vt=0;Vt<6;Vt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,dt.width,dt.height,0,Lt,Ct,null)}else if(Ut){Qt&&te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ot,dt.width,dt.height);for(let Vt=0;Vt<6;Vt++){de=mt[Vt].mipmaps;for(let Oe=0;Oe<de.length;Oe++){const en=de[Oe];R.format!==la?Lt!==null?Qt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,0,0,en.width,en.height,Lt,en.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,Ot,en.width,en.height,0,en.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,0,0,en.width,en.height,Lt,Ct,en.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,Ot,en.width,en.height,0,Lt,Ct,en.data)}}}else{if(de=R.mipmaps,Qt&&te){de.length>0&&Wt++;const Vt=ae(mt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ot,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(G){Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,mt[Vt].width,mt[Vt].height,Lt,Ct,mt[Vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,mt[Vt].width,mt[Vt].height,0,Lt,Ct,mt[Vt].data);for(let Oe=0;Oe<de.length;Oe++){const li=de[Oe].image[Vt].image;Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,0,0,li.width,li.height,Lt,Ct,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,Ot,li.width,li.height,0,Lt,Ct,li.data)}}else{Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Lt,Ct,mt[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,Lt,Ct,mt[Vt]);for(let Oe=0;Oe<de.length;Oe++){const en=de[Oe];Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,0,0,Lt,Ct,en.image[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,Ot,Lt,Ct,en.image[Vt])}}}P(R)&&R.mipmapsAutoUpdate===!0&&A(o.TEXTURE_CUBE_MAP),Nt.__version=St.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ee(I,R,at,At,St,Nt){const It=c.convert(at.format,at.colorSpace),ht=c.convert(at.type),gt=O(at.internalFormat,It,ht,at.normalized,at.colorSpace),Ut=s.get(R),G=s.get(at);if(G.__renderTarget=R,!Ut.__hasExternalTextures){const mt=Math.max(1,R.width>>Nt),dt=Math.max(1,R.height>>Nt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,Nt,gt,mt,dt,R.depth,0,It,ht,null):i.texImage2D(St,Nt,gt,mt,dt,0,It,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,St,G.__webglTexture,0,We(R)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,At,St,G.__webglTexture,Nt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(I,R,at){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const At=R.depthTexture,St=At&&At.isDepthTexture?At.type:null,Nt=E(R.stencilBuffer,St),It=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;zt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(R),Nt,R.width,R.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(R),Nt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,It,o.RENDERBUFFER,I)}else{const At=R.textures;for(let St=0;St<At.length;St++){const Nt=At[St],It=c.convert(Nt.format,Nt.colorSpace),ht=c.convert(Nt.type),gt=O(Nt.internalFormat,It,ht,Nt.normalized,Nt.colorSpace);zt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(R),gt,R.width,R.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(R),gt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,gt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $e(I,R,at){const At=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=s.get(R.depthTexture);St.__renderTarget=R;const Nt=At?R.depthTexture.image[0]:R.depthTexture.image;(!St.__webglTexture||Nt.width!==R.width||Nt.height!==R.height)&&(Nt.width=R.width,Nt.height=R.height,R.depthTexture.needsUpdate=!0),At?yt(R.depthTexture,0):Z(R.depthTexture,0);const It=St.__webglTexture,ht=We(R),gt=At?o.TEXTURE_CUBE_MAP_POSITIVE_X+at:o.TEXTURE_2D,Ut=R.depthTexture.format===Ss?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ms)zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ut,gt,It,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Ut,gt,It,0);else if(R.depthTexture.format===Ss)zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ut,gt,It,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Ut,gt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(I){const R=s.get(I),at=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const At=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),At){const St=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,At.removeEventListener("dispose",St)};At.addEventListener("dispose",St),R.__depthDisposeCallback=St}R.__boundDepthTexture=At}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(at)for(let At=0;At<6;At++)$e(R.__webglFramebuffer[At],I,At);else I.texture.mipmaps.length>0?$e(R.__webglFramebuffer[0],I,0):$e(R.__webglFramebuffer,I,0);else if(at){R.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[At]),R.__webglDepthbuffer[At]===void 0)R.__webglDepthbuffer[At]=o.createRenderbuffer(),fn(R.__webglDepthbuffer[At],I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=R.__webglDepthbuffer[At];o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Nt)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),fn(R.__webglDepthbuffer,I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Nt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Un(I,R,at){const At=s.get(I);R!==void 0&&ee(At.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&hn(I)}function Ln(I){const R=I.texture,at=s.get(I),At=s.get(R);I.addEventListener("dispose",Y),V(I);const St=I.textures,Nt=I.isWebGLCubeRenderTarget===!0,It=St.length>1;if(It||(At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture()),At.__version=R.version,h.memory.textures++),Nt){at.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(R.mipmaps.length>0){at.__webglFramebuffer[ht]=[];for(let gt=0;gt<R.mipmaps.length;gt++)at.__webglFramebuffer[ht][gt]=o.createFramebuffer()}else at.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(R.mipmaps.length>0){at.__webglFramebuffer=[];for(let ht=0;ht<R.mipmaps.length;ht++)at.__webglFramebuffer[ht]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(It)for(let ht=0,gt=St.length;ht<gt;ht++){const Ut=s.get(St[ht]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=o.createTexture(),h.memory.textures++)}if(I.samples>0&&zt(I)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let ht=0;ht<St.length;ht++){const gt=St[ht];at.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);const Ut=c.convert(gt.format,gt.colorSpace),G=c.convert(gt.type),mt=O(gt.internalFormat,Ut,G,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),dt=We(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,mt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,at.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(at.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Nt){i.bindTexture(o.TEXTURE_CUBE_MAP,At.__webglTexture),Bt(o.TEXTURE_CUBE_MAP,R);for(let ht=0;ht<6;ht++)if(R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)ee(at.__webglFramebuffer[ht][gt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else ee(at.__webglFramebuffer[ht],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);P(R)?A(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(It){for(let ht=0,gt=St.length;ht<gt;ht++){const Ut=St[ht],G=s.get(Ut);let mt=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,G.__webglTexture),Bt(mt,Ut),ee(at.__webglFramebuffer,I,Ut,o.COLOR_ATTACHMENT0+ht,mt,0),P(Ut)&&A(mt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,At.__webglTexture),Bt(ht,R),R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)ee(at.__webglFramebuffer[gt],I,R,o.COLOR_ATTACHMENT0,ht,gt);else ee(at.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,ht,0);P(R)?A(ht):R.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&hn(I)}function K(I){const R=I.textures;for(let at=0,At=R.length;at<At;at++){const St=R[at];if(P(St)&&St.mipmapsAutoUpdate===!0){const Nt=L(I),It=s.get(St).__webglTexture;i.bindTexture(Nt,It),A(Nt),i.unbindTexture()}}}const Vn=[];function Be(I){if(I.samples>0){if(zt(I)===!1){const R=I.textures,at=I.width,At=I.height;let St=o.COLOR_BUFFER_BIT;const Nt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=s.get(I),ht=R.length>1;if(ht)for(let Ut=0;Ut<R.length;Ut++)i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ut=0;Ut<R.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);const G=s.get(R[Ut]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,G,0)}o.blitFramebuffer(0,0,at,At,0,0,at,At,St,o.NEAREST),p===!0&&(Vn.length=0,Vn.push(o.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Vn.push(Nt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Vn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Ut=0;Ut<R.length;Ut++){i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);const G=s.get(R[Ut]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,G,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function We(I){return Math.min(l.maxSamples,I.samples)}function zt(I){const R=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function qe(I){const R=h.render.frame;S.get(I)!==R&&(S.set(I,R),I.update())}function $t(I,R){const at=I.colorSpace,At=I.format,St=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||at!==Hc&&at!==_s&&(Ce.getTransfer(at)===Xe?(At!==la||St!==Si)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",at)),R}function ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=Rt,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=bt,this.setTexture2D=Z,this.setTexture2DArray=pt,this.setTexture3D=Mt,this.setTextureCube=yt,this.rebindTextures=Un,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=zt,this.dispose=J}function U3(o,t){function i(s,l=_s){let c;const h=Ce.getTransfer(l);if(s===Si)return o.UNSIGNED_BYTE;if(s===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===JS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===jS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===KS)return o.BYTE;if(s===QS)return o.SHORT;if(s===Ll)return o.UNSIGNED_SHORT;if(s===Kp)return o.INT;if(s===ca)return o.UNSIGNED_INT;if(s===qi)return o.FLOAT;if(s===fa)return o.HALF_FLOAT;if(s===$S)return o.ALPHA;if(s===tx)return o.RGB;if(s===la)return o.RGBA;if(s===Ms)return o.DEPTH_COMPONENT;if(s===Ss)return o.DEPTH_STENCIL;if(s===jp)return o.RED;if(s===$p)return o.RED_INTEGER;if(s===Js)return o.RG;if(s===tm)return o.RG_INTEGER;if(s===em)return o.RGBA_INTEGER;if(s===Uc||s===Lc||s===Oc||s===Pc)if(h===Xe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Uc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Uc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Oc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===lp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===up)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hp||s===dp||s===pp||s===mp||s===gp||s===Fc||s===_p)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===hp||s===dp)return h===Xe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===pp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===mp)return c.COMPRESSED_R11_EAC;if(s===gp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Fc)return c.COMPRESSED_RG11_EAC;if(s===_p)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===vp||s===Sp||s===xp||s===Mp||s===yp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===vp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Sp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===xp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Mp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===yp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ep)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Tp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ap)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Rp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Cp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Dp)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Np)return h===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Up||s===Lp||s===Op)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Up)return h===Xe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Lp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Op)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Pp||s===Ip||s===Bc||s===Fp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Pp)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Ip)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Fp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const L3=`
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

}`;class P3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new mx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new js({vertexShader:L3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new rn(new mo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I3 extends $s{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,S=null,g=null,v=null,y=null,T=null;const N=typeof XRWebGLBinding<"u",M=new P3,_={},b=i.getContextAttributes();let P=null,A=null;const L=[],O=[],E=new Se;let w=null,V=null;const B=new Ui;B.viewport=new on;const F=new Ui;F.viewport=new on;const Y=[B,F],tt=new Y1;let H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=L[U];return Z===void 0&&(Z=new Pd,L[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=L[U];return Z===void 0&&(Z=new Pd,L[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=L[U];return Z===void 0&&(Z=new Pd,L[U]=Z),Z.getHandSpace()};function q(U){const Z=O.indexOf(U.inputSource);if(Z===-1)return;const pt=L[Z];pt!==void 0&&(pt.update(U.inputSource,U.frame,m||h),pt.dispatchEvent({type:U.type,data:U.inputSource}))}function X(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",ct);for(let U=0;U<L.length;U++){const Z=O[U];Z!==null&&(O[U]=null,L[U].disconnect(Z))}H=null,J=null,M.reset();for(const U in _)delete _[U];if(t.setRenderTarget(P),y=null,v=null,g=null,l=null,A=null,Rt.stop(),s.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),V!==null){const U=V.camera;U.fov=V.fov,U.zoom=V.zoom,U.updateProjectionMatrix(),V=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){c=U,s.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g===null&&N&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(P=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",X),l.addEventListener("inputsourceschange",ct),b.xrCompatible!==!0&&await i.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Mt=null,yt=null;b.depth&&(yt=b.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=b.stencil?Ss:Ms,Mt=b.stencil?ho:ca);const Pt={colorFormat:i.RGBA8,depthFormat:yt,scaleFactor:c};g=this.getBinding(),v=g.createProjectionLayer(Pt),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),A=new ua(v.textureWidth,v.textureHeight,{format:la,type:Si,depthTexture:new po(v.textureWidth,v.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new ua(y.framebufferWidth,y.framebufferHeight,{format:la,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Rt.setContext(l),Rt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ct(U){for(let Z=0;Z<U.removed.length;Z++){const pt=U.removed[Z],Mt=O.indexOf(pt);Mt>=0&&(O[Mt]=null,L[Mt].disconnect(pt))}for(let Z=0;Z<U.added.length;Z++){const pt=U.added[Z];let Mt=O.indexOf(pt);if(Mt===-1){for(let Pt=0;Pt<L.length;Pt++)if(Pt>=O.length){O.push(pt),Mt=Pt;break}else if(O[Pt]===null){O[Pt]=pt,Mt=Pt;break}if(Mt===-1)break}const yt=L[Mt];yt&&yt.connect(pt)}}function et(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let Z=U.near,pt=U.far;M.texture!==null&&(M.depthNear>0&&(Z=M.depthNear),M.depthFar>0&&(pt=M.depthFar)),tt.near=F.near=B.near=Z,tt.far=F.far=B.far=pt,(H!==tt.near||J!==tt.far)&&(l.updateRenderState({depthNear:tt.near,depthFar:tt.far}),H=tt.near,J=tt.far),tt.layers.mask=U.layers.mask|6,B.layers.mask=tt.layers.mask&-5,F.layers.mask=tt.layers.mask&-3;const Mt=U.parent,yt=tt.cameras;et(tt,Mt);for(let Pt=0;Pt<yt.length;Pt++)et(yt[Pt],Mt);tt.projectionMatrix.copy(B.projectionMatrix),tt.projectionMatrixInverse.copy(B.projectionMatrixInverse),V===null&&U.isPerspectiveCamera&&(V={camera:U,fov:U.fov,zoom:U.zoom}),ut(U,tt,Mt)};function ut(U,Z,pt){pt===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(pt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Bp*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(v===null&&y===null))return p},this.setFoveation=function(U){p=U,v!==null&&(v.fixedFoveation=U),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=U)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(tt)},this.getCameraTexture=function(U){return _[U]};let xt=null;function bt(U,Z){if(S=Z.getViewerPose(m||h),T=Z,S!==null){const pt=S.views;y!==null&&(t.setRenderTargetFramebuffer(A,y.framebuffer),t.setRenderTarget(A));let Mt=!1;pt.length!==tt.cameras.length&&(tt.cameras.length=0,Mt=!0);for(let Et=0;Et<pt.length;Et++){const Bt=pt[Et];let re=null;if(y!==null)re=y.getViewport(Bt);else{const ke=g.getViewSubImage(v,Bt);re=ke.viewport,Et===0&&(t.setRenderTargetTextures(A,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(A))}let fe=Y[Et];fe===void 0&&(fe=new Ui,fe.layers.enable(Et),fe.viewport=new on,Y[Et]=fe),fe.matrix.fromArray(Bt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Bt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(re.x,re.y,re.width,re.height),Et===0&&(tt.matrix.copy(fe.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Mt===!0&&tt.cameras.push(fe)}const yt=l.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&N){g=s.getBinding();const Et=g.getDepthInformation(pt[0]);Et&&Et.isValid&&Et.texture&&M.init(Et,l.renderState)}if(yt&&yt.includes("camera-access")&&N){t.state.unbindTexture(),g=s.getBinding();for(let Et=0;Et<pt.length;Et++){const Bt=pt[Et].camera;if(Bt){let re=_[Bt];re||(re=new mx,_[Bt]=re);const fe=g.getCameraImage(Bt);re.sourceTexture=fe}}}}for(let pt=0;pt<L.length;pt++){const Mt=O[pt],yt=L[pt];Mt!==null&&yt!==void 0&&yt.update(Mt,Z,m||h)}xt&&xt(U,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),T=null}const Rt=new xx;Rt.setAnimationLoop(bt),this.setAnimationLoop=function(U){xt=U},this.dispose=function(){}}}const F3=new Ze,Dx=new ce;Dx.set(-1,0,0,0,1,0,0,0,1);function B3(o,t){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function s(M,_){_.color.getRGB(M.fogColor.value,gx(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,b,P,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?c(M,_):_.isMeshLambertMaterial?(c(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(c(M,_),g(M,_)):_.isMeshPhongMaterial?(c(M,_),S(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(c(M,_),v(M,_),_.isMeshPhysicalMaterial&&y(M,_,A)):_.isMeshMatcapMaterial?(c(M,_),T(M,_)):_.isMeshDepthMaterial?c(M,_):_.isMeshDistanceMaterial?(c(M,_),N(M,_)):_.isMeshNormalMaterial?c(M,_):_.isLineBasicMaterial?(h(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?p(M,_,b,P):_.isSpriteMaterial?m(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===$n&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===$n&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const b=t.get(_),P=b.envMap,A=b.envMapRotation;P&&(M.envMap.value=P,M.envMapRotation.value.setFromMatrix4(F3.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Dx),M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function h(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function p(M,_,b,P){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*b,M.scale.value=P*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function m(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function S(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function g(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function v(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function y(M,_,b){M.ior.value=_.ior,_.diffuseRoughness>0&&(M.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=_.diffuseRoughnessMap,i(_.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===$n&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.retroreflectivity>0&&(M.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=b.texture,M.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,_){_.matcap&&(M.matcap.value=_.matcap)}function N(M,_){const b=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(b.matrixWorld),M.nearDistance.value=b.shadow.camera.near,M.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function z3(o,t,i,s){let l={},c={};function h(b,P){const A=P.program;s.uniformBlockBinding(b,A,l[b.id])}function d(b,P){let A=l[b.id];A===void 0&&(T(b),A=p(b),l[b.id]=A,b.addEventListener("dispose",M));const L=P.program;s.updateUBOMapping(b,L);const O=t.render.frame;c[b.id]!==O&&(m(b),c[b.id]=O)}function p(b){const P=o.createBuffer(),A=b.__size,L=b.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,A,L),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function m(b){const P=l[b.id],A=b.uniforms,L=b.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,E=A.length;O<E;O++){const w=A[O];if(Array.isArray(w))for(let V=0,B=w.length;V<B;V++)S(w[V],O,V,L);else S(w,O,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(b,P,A,L){if(v(b,P,A,L)===!0){const O=b.__offset,E=b.value;if(Array.isArray(E)){let w=0;for(let V=0;V<E.length;V++){const B=E[V],F=N(B,!0);g(B,b.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,b.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,b.__data)}}function g(b,P,A){typeof b=="number"||typeof b=="boolean"?P[A]=b:b.isMatrix3?(P[A]=b.elements[0],P[A+1]=b.elements[1],P[A+2]=b.elements[2],P[A+3]=0,P[A+4]=b.elements[3],P[A+5]=b.elements[4],P[A+6]=b.elements[5],P[A+7]=0,P[A+8]=b.elements[6],P[A+9]=b.elements[7],P[A+10]=b.elements[8],P[A+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-A),A):b.toArray(P,A)}function v(b,P,A,L){const O=b.value,E=P+"_"+A;if(Array.isArray(O)){L[E]===void 0&&(L[E]=[]);const w=L[E];let V=!1;for(let B=0;B<O.length;B++)y(O[B],w,B)===!0&&(V=!0);return V}return y(O,L,E)}function y(b,P,A){if(P[A]===void 0)return typeof b=="number"||typeof b=="boolean"?P[A]=b:ArrayBuffer.isView(b)?P[A]=b.slice():P[A]=b.clone(),!0;{const L=P[A];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return P[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function T(b){const P=b.uniforms;let A=0;const L=16;for(let E=0,w=P.length;E<w;E++){const V=Array.isArray(P[E])?P[E]:[P[E]];for(let B=0,F=V.length;B<F;B++){const Y=V[B],tt=Array.isArray(Y.value)?Y.value:[Y.value],H=Array.isArray(P[E])||Array.isArray(Y.value);let J=A;for(let X=0,ct=tt.length;X<ct;X++){const et=tt[X],ut=N(et,H),xt=A%L,bt=xt%ut.boundary,Rt=xt+bt;A+=bt,Rt!==0&&L-Rt<ut.storage&&(A+=L-Rt),X===0&&(J=A),A+=ut.storage}const q=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new q((A-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}const O=A%L;return O>0&&(A+=L-O),b.__size=A,b.__cache={},this}function N(b,P){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):le("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function M(b){const P=b.target;P.removeEventListener("dispose",M),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function _(){for(const b in l)o.deleteBuffer(l[b]);l={},c={}}return{bind:h,update:d,dispose:_}}const H3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function G3(){return ra===null&&(ra=new cx(H3,16,16,Js,fa),ra.name="DFG_LUT",ra.minFilter=oi,ra.magFilter=oi,ra.wrapS=La,ra.wrapT=La,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class V3{constructor(t={}){const{canvas:i=a1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:y=Si}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const N=y,M=new Set([em,tm,$p]),_=new Set([Si,ca,Ll,ho,Qp,Jp]),b=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]};let L=null,O=null;const E=[],w=[];let V=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let F=!1,Y=null,tt=null,H=null,J=null;this._outputColorSpace=jn;let q=0,X=0,ct=null,et=-1,ut=null;const xt=new on,bt=new on;let Rt=null;const U=new ue(0);let Z=0,pt=i.width,Mt=i.height,yt=1,Pt=null,Jt=null;const Et=new on(0,0,pt,Mt),Bt=new on(0,0,pt,Mt);let re=!1;const fe=new Pl,ke=new rm;let we=!1,Ue=!1;const ee=new Ze,fn=new it,$e=new on,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Ln(){return ct===null?yt:1}let K=s;function Vn(D,k){return i.getContext(D,k)}let Be,We,zt,qe,$t,ae,I,R,at,At,St,Nt,It,ht,gt,Ut,G,mt,dt,Lt,Ct,Ot,Qt;try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",de,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),K===null){const k="webgl2";if(K=Vn(k,D),K===null)throw Vn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(D){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),Le("WebGLRenderer: "+D.message),D}function te(){Be=new WA(K),Be.init(),Ct=new U3(K,Be),We=new OA(K,Be,t,Ct),zt=new D3(K,Be),We.reversedDepthBuffer&&v&&zt.buffers.depth.setReversed(!0),tt=K.createFramebuffer(),H=K.createFramebuffer(),J=K.createFramebuffer(),qe=new ZA(K),$t=new g3,ae=new N3(K,Be,zt,$t,We,Ct,qe),I=new kA(B),R=new Q1(K),Ot=new UA(K,R),at=new qA(K,R,qe,Ot),At=new QA(K,at,R,Ot,qe),mt=new KA(K,We,ae),gt=new PA($t),St=new m3(B,I,Be,We,Ot,gt),Nt=new B3(B,$t),It=new v3,ht=new T3(Be),G=new NA(B,I,zt,At,T,p),Ut=new w3(B,At,We),Qt=new z3(K,qe,We,zt),dt=new LA(K,Be,qe),Lt=new YA(K,Be,qe),qe.programs=St.programs,B.capabilities=We,B.extensions=Be,B.properties=$t,B.renderLists=It,B.shadowMap=Ut,B.state=zt,B.info=qe}N!==Si&&(V=new jA(N,i.width,i.height,d,l,c));const Tt=new I3(B,K);this.xr=Tt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const D=Be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(D){D!==void 0&&(yt=D,this.setSize(pt,Mt,!1))},this.getSize=function(D){return D.set(pt,Mt)},this.setSize=function(D,k,ft=!0){if(Tt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=D,Mt=k,i.width=Math.floor(D*yt),i.height=Math.floor(k*yt),ft===!0&&(i.style.width=D+"px",i.style.height=k+"px"),V!==null&&V.setSize(i.width,i.height),this.setViewport(0,0,D,k)},this.getDrawingBufferSize=function(D){return D.set(pt*yt,Mt*yt).floor()},this.setDrawingBufferSize=function(D,k,ft){pt=D,Mt=k,yt=ft,i.width=Math.floor(D*ft),i.height=Math.floor(k*ft),this.setViewport(0,0,D,k)},this.setEffects=function(D){if(N===Si){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let k=0;k<D.length;k++)if(D[k].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(xt)},this.getViewport=function(D){return D.copy(Et)},this.setViewport=function(D,k,ft,st){D.isVector4?Et.set(D.x,D.y,D.z,D.w):Et.set(D,k,ft,st),zt.viewport(xt.copy(Et).multiplyScalar(Ln()).round())},this.getScissor=function(D){return D.copy(Bt)},this.setScissor=function(D,k,ft,st){D.isVector4?Bt.set(D.x,D.y,D.z,D.w):Bt.set(D,k,ft,st),zt.scissor(bt.copy(Bt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(D){zt.setScissorTest(re=D)},this.setOpaqueSort=function(D){Pt=D},this.setTransparentSort=function(D){Jt=D},this.getClearColor=function(D){return D.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(D=!0,k=!0,ft=!0){let st=0;if(D){let rt=!1;if(ct!==null){const wt=ct.texture.format;rt=M.has(wt)}if(rt){const wt=ct.texture.type,kt=_.has(wt),Dt=G.getClearColor(),Ht=G.getClearAlpha(),Yt=Dt.r,ne=Dt.g,pe=Dt.b;kt?(b[0]=Yt,b[1]=ne,b[2]=pe,b[3]=Ht,K.clearBufferuiv(K.COLOR,0,b)):(P[0]=Yt,P[1]=ne,P[2]=pe,P[3]=Ht,K.clearBufferiv(K.COLOR,0,P))}else st|=K.COLOR_BUFFER_BIT}k&&(st|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(st|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&K.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Y=D},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),G.dispose(),It.dispose(),ht.dispose(),ae.dispose(),$t.dispose(),I.dispose(),At.dispose(),at.dispose(),Ot.dispose(),Qt.dispose(),St.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ia),Tt.removeEventListener("sessionend",Mo),da.stop()};function Wt(D){D.preventDefault(),Pv("WebGLRenderer: Context Lost."),F=!0}function de(){Pv("WebGLRenderer: Context Restored."),F=!1;const D=qe.autoReset,k=Ut.enabled,ft=Ut.autoUpdate,st=Ut.needsUpdate,rt=Ut.type;te(),qe.autoReset=D,Ut.enabled=k,Ut.autoUpdate=ft,Ut.needsUpdate=st,Ut.type=rt}function Vt(D){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Oe(D){const k=D.target;k.removeEventListener("dispose",Oe),en(k)}function en(D){li(D),$t.remove(D)}function li(D){const k=$t.get(D).programs;k!==void 0&&(k.forEach(function(ft){St.releaseProgram(ft)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,k,ft,st,rt,wt){k===null&&(k=hn);const kt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=Hl(D,k,ft,st,rt);zt.setMaterial(st,kt);let Ht=ft.index,Yt=1;if(st.wireframe===!0){if(Ht=at.getWireframeAttribute(ft),Ht===void 0)return;Yt=2}const ne=ft.drawRange,pe=ft.attributes.position;let Ft=ne.start*Yt,xe=(ne.start+ne.count)*Yt;wt!==null&&(Ft=Math.max(Ft,wt.start*Yt),xe=Math.min(xe,(wt.start+wt.count)*Yt)),Ht!==null?(Ft=Math.max(Ft,0),xe=Math.min(xe,Ht.count)):pe!=null&&(Ft=Math.max(Ft,0),xe=Math.min(xe,pe.count));const nn=xe-Ft;if(nn<0||nn===1/0)return;Ot.setup(rt,st,Dt,ft,Ht);let ze,Re=dt;if(Ht!==null&&(ze=R.get(Ht),Re=Lt,Re.setIndex(ze)),rt.isMesh)st.wireframe===!0?(zt.setLineWidth(st.wireframeLinewidth*Ln()),Re.setMode(K.LINES)):Re.setMode(K.TRIANGLES);else if(rt.isLine){let an=st.linewidth;an===void 0&&(an=1),zt.setLineWidth(an*Ln()),rt.isLineSegments?Re.setMode(K.LINES):rt.isLineLoop?Re.setMode(K.LINE_LOOP):Re.setMode(K.LINE_STRIP)}else rt.isPoints?Re.setMode(K.POINTS):rt.isSprite&&Re.setMode(K.TRIANGLES);if(rt.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Re.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const an=rt._multiDrawStarts,Zt=rt._multiDrawCounts,An=rt._multiDrawCount,De=Ht?R.get(Ht).bytesPerElement:1,pa=$t.get(st).currentProgram.getUniforms();for(let se=0;se<An;se++)pa.setValue(K,"_gl_DrawID",se),Re.render(an[se]/De,Zt[se])}else if(rt.isInstancedMesh)Re.renderInstances(Ft,nn,rt.count);else if(ft.isInstancedBufferGeometry){const an=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Zt=Math.min(ft.instanceCount,an);Re.renderInstances(Ft,nn,Zt)}else Re.render(Ft,nn)};function Ts(D,k,ft,st){Y!==null&&D.isNodeMaterial&&Y.setObject(st,D),we===!0&&gt.setState(D,ft,!1),D.transparent===!0&&D.side===Wi&&D.forceSinglePass===!1?(D.side=$n,D.needsUpdate=!0,Ba(D,k,st),D.side=xs,D.needsUpdate=!0,Ba(D,k,st),D.side=Wi):Ba(D,k,st)}this.compile=function(D,k,ft=null){ft===null&&(ft=D),Y!==null&&Y.renderStart(D,k,ft),O=ht.get(ft),O.init(k),w.push(O),ft.traverseVisible(function(rt){rt.isLight&&rt.layers.test(k.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),D!==ft&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(k.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),O.setupLights(),Y!==null&&Y.updateLights(O.state.lightsArray),Ue=this.localClippingEnabled,we=gt.init(this.clippingPlanes,Ue),we===!0&&gt.setGlobalState(this.clippingPlanes,k),Y!==null&&Ut.render(O.state.shadowsArray,ft,k);const st=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const wt=rt.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){const Dt=wt[kt];Ts(Dt,ft,k,rt),st.add(Dt)}else Ts(wt,ft,k,rt),st.add(wt)}),O=w.pop(),Y!==null&&Y.renderEnd(),st},this.compileAsync=function(D,k,ft=null){const st=this.compile(D,k,ft);return new Promise(rt=>{function wt(){if(st.forEach(function(kt){const Ht=$t.get(kt).currentProgram;(Ht===void 0||Ht.isReady())&&st.delete(kt)}),st.size===0){rt(D);return}setTimeout(wt,10)}Be.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Oi=null;function er(D){Oi&&Oi(D)}function Ia(){da.stop()}function Mo(){da.start()}const da=new xx;da.setAnimationLoop(er),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(D){Oi=D,Tt.setAnimationLoop(D),D===null?da.stop():da.start()},Tt.addEventListener("sessionstart",Ia),Tt.addEventListener("sessionend",Mo),this.render=function(D,k){if(k!==void 0&&k.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(D,k);const ft=Tt.enabled===!0&&Tt.isPresenting===!0,st=V!==null&&(ct===null||ft)&&V.begin(B,ct);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(k),k=Tt.getCamera()),D.isScene===!0&&D.onBeforeRender(B,D,k,ct),O=ht.get(D,w.length),O.init(k),O.state.textureUnits=ae.getTextureUnits(),w.push(O),ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ke.setFromArrayCamera(k):fe.setFromProjectionMatrix(ee,Yi,k.reversedDepth),Ue=this.localClippingEnabled,we=gt.init(this.clippingPlanes,Ue),L=It.get(D,E.length),L.init(),E.push(L),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const kt=B.xr.getDepthSensingMesh();kt!==null&&nr(kt,k,-1/0,B.sortObjects)}nr(D,k,0,B.sortObjects),L.finish(),Y!==null&&Y.updateLights(O.state.lightsArray),B.sortObjects===!0&&L.sort(Pt,Jt),Un=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Un&&G.addToRenderList(L,D),this.info.autoReset===!0&&this.info.reset(),we===!0&&gt.beginShadows();const rt=O.state.shadowsArray;if(Ut.render(rt,D,k),we===!0&&gt.endShadows(),(st&&V.hasRenderPass())===!1){const kt=L.opaque,Dt=L.transmissive;if(O.setupLights(),k.isArrayCamera){const Ht=k.cameras;if(Dt.length>0)for(let Yt=0,ne=Ht.length;Yt<ne;Yt++){const pe=Ht[Yt];Fa(kt,Dt,D,pe)}Un&&G.render(D);for(let Yt=0,ne=Ht.length;Yt<ne;Yt++){const pe=Ht[Yt];ir(L,D,pe,pe.viewport)}}else Dt.length>0&&Fa(kt,Dt,D,k),Un&&G.render(D),ir(L,D,k)}ct!==null&&X===0&&(ae.updateMultisampleRenderTarget(ct),ae.updateRenderTargetMipmap(ct)),st&&V.end(B),D.isScene===!0&&D.onAfterRender(B,D,k),Ot.resetDefaultState(),et=-1,ut=null,w.pop(),w.length>0?(O=w[w.length-1],ae.setTextureUnits(O.state.textureUnits),we===!0&&gt.setGlobalState(B.clippingPlanes,O.state.camera)):O=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,Y!==null&&Y.renderEnd()};function nr(D,k,ft,st){if(D.visible===!1)return;if(D.layers.test(k.layers)){if(D.isGroup)ft=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(k);else if(D.isLight)O.pushLight(D),D.castShadow&&O.pushShadow(D);else if(D.isSprite){const kt=k.isArrayCamera?ke:fe;if(!D.frustumCulled||D.intersectsFrustum(kt)){st&&$e.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ee);const Dt=At.update(D),Ht=D.material;Ht.visible&&L.push(D,Dt,Ht,ft,$e.z,null,k)}}else if(D.isMesh||D.isLine||D.isPoints){const kt=k.isArrayCamera?ke:fe;if(!D.frustumCulled||D.intersectsFrustum(kt)){const Dt=At.update(D),Ht=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),$e.copy(D.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$e.copy(Dt.boundingSphere.center)),$e.applyMatrix4(D.matrixWorld).applyMatrix4(ee)),Array.isArray(Ht)){const Yt=Dt.groups;for(let ne=0,pe=Yt.length;ne<pe;ne++){const Ft=Yt[ne],xe=Ht[Ft.materialIndex];xe&&xe.visible&&L.push(D,Dt,xe,ft,$e.z,Ft,k)}}else Ht.visible&&L.push(D,Dt,Ht,ft,$e.z,null,k)}}}const wt=D.children;for(let kt=0,Dt=wt.length;kt<Dt;kt++)nr(wt[kt],k,ft,st)}function ir(D,k,ft,st){const{opaque:rt,transmissive:wt,transparent:kt}=D;O.setupLightsView(ft),we===!0&&gt.setGlobalState(B.clippingPlanes,ft),st&&zt.viewport(xt.copy(st)),rt.length>0&&ar(rt,k,ft),wt.length>0&&ar(wt,k,ft),kt.length>0&&ar(kt,k,ft),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Fa(D,k,ft,st){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[st.id]===void 0){const Ft=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[st.id]=new ua(1,1,{generateMipmaps:!0,type:Ft?fa:Si,minFilter:vs,samples:Math.max(4,We.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const wt=O.state.transmissionRenderTarget[st.id],kt=st.viewport||xt;wt.setSize(kt.z*B.transmissionResolutionScale,kt.w*B.transmissionResolutionScale);const Dt=B.getRenderTarget(),Ht=B.getActiveCubeFace(),Yt=B.getActiveMipmapLevel();B.setRenderTarget(wt),B.getClearColor(U),Z=B.getClearAlpha(),Z<1&&B.setClearColor(16777215,.5),B.clear(),Un&&G.render(ft);const ne=B.toneMapping;B.toneMapping=Oa;const pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),O.setupLightsView(st),we===!0&&gt.setGlobalState(B.clippingPlanes,st),ar(D,ft,st),ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let xe=0,nn=k.length;xe<nn;xe++){const ze=k[xe],{object:Re,geometry:an,material:Zt,group:An}=ze;if(Zt.side===Wi&&Re.layers.test(st.layers)){const De=Zt.side;Zt.side=$n,Zt.needsUpdate=!0,yo(Re,ft,st,an,Zt,An),Zt.side=De,Zt.needsUpdate=!0,Ft=!0}}Ft===!0&&(ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt))}B.setRenderTarget(Dt,Ht,Yt),B.setClearColor(U,Z),pe!==void 0&&(st.viewport=pe),B.toneMapping=ne}function ar(D,k,ft){const st=k.isScene===!0?k.overrideMaterial:null;for(let rt=0,wt=D.length;rt<wt;rt++){const kt=D[rt],{object:Dt,geometry:Ht,group:Yt}=kt;let ne=kt.material;ne.allowOverride===!0&&st!==null&&(ne=st),Dt.layers.test(ft.layers)&&yo(Dt,k,ft,Ht,ne,Yt)}}function yo(D,k,ft,st,rt,wt){Y!==null&&rt.isNodeMaterial&&Y.setObject(D,rt),D.onBeforeRender(B,k,ft,st,rt,wt),D.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(B,k,ft,st,D,wt),rt.transparent===!0&&rt.side===Wi&&rt.forceSinglePass===!1?(rt.side=$n,rt.needsUpdate=!0,B.renderBufferDirect(ft,k,st,rt,D,wt),rt.side=xs,rt.needsUpdate=!0,B.renderBufferDirect(ft,k,st,rt,D,wt),rt.side=Wi):B.renderBufferDirect(ft,k,st,rt,D,wt),D.onAfterRender(B,k,ft,st,rt,wt)}function Eo(D){let k=0;for(const ft of D)ft.texture!==null&&k++;return k}function Ba(D,k,ft){k.isScene!==!0&&(k=hn);const st=$t.get(D),rt=O.state.lights,wt=O.state.shadowsArray,kt=rt.state.version,Dt=St.getParameters(D,rt.state,wt,k,ft,O.state.lightProbeGridArray),Ht=St.getProgramCacheKey(Dt);let Yt=st.programs;st.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?k.environment:null,st.fog=k.fog;const ne=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;st.envMap=I.get(D.envMap||st.environment,ne),st.envMapRotation=st.environment!==null&&D.envMap===null?k.environmentRotation:D.envMapRotation,Yt===void 0&&(D.addEventListener("dispose",Oe),Yt=new Map,st.programs=Yt,st.programVariants=new Map);let pe=Yt.get(Ht);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===kt)return bo(D,Dt),pe}else Dt.uniforms=St.getUniforms(D),Y!==null&&D.isNodeMaterial&&Y.build(D,ft,Dt),D.onBeforeCompile(Dt,B),pe=St.acquireProgram(Dt,Ht),Yt.set(Ht,pe),st.uniforms=Dt.uniforms;const Ft=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ft.clippingPlanes=gt.uniform),bo(D,Dt),st.needsLights=Mn(D),st.lightsStateVersion=kt,st.needsLights&&(Ft.ambientLightColor.value=rt.state.ambient,Ft.lightProbe.value=rt.state.probe,Ft.sunLights.value=rt.state.sun,Ft.sunLightShadows.value=rt.state.sunShadow,Ft.directionalLights.value=rt.state.directional,Ft.directionalLightShadows.value=rt.state.directionalShadow,Ft.spotLights.value=rt.state.spot,Ft.spotLightShadows.value=rt.state.spotShadow,Ft.rectAreaLights.value=rt.state.rectArea,Ft.ltc_1.value=rt.state.rectAreaLTC1,Ft.ltc_2.value=rt.state.rectAreaLTC2,Ft.pointLights.value=rt.state.point,Ft.pointLightShadows.value=rt.state.pointShadow,Ft.hemisphereLights.value=rt.state.hemi,Ft.sunShadowMatrix.value=rt.state.sunShadowMatrix,Ft.sunShadowCascade.value=rt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=rt.state.spotLightMatrix,Ft.spotLightMap.value=rt.state.spotLightMap,Ft.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Eo(O.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function To(D,k,ft,st,rt){const wt=$t.get(D),kt=wt.currentProgram.id+","+st+","+rt;let Dt=wt.programVariants.get(kt);return Dt===void 0?(Dt=Ba(D,k,ft),wt.programVariants.set(kt,Dt)):(wt.currentProgram=Dt,wt.uniformsList=null,wt.outputColorSpace=st,wt.toneMapping=rt),Dt}function sr(D){if(D.uniformsList===null){const k=D.currentProgram.getUniforms();D.uniformsList=Ic.seqWithValue(k.seq,D.uniforms)}return D.uniformsList}function bo(D,k){const ft=$t.get(D);ft.outputColorSpace=k.outputColorSpace,ft.batching=k.batching,ft.batchingColor=k.batchingColor,ft.instancing=k.instancing,ft.instancingColor=k.instancingColor,ft.instancingMorph=k.instancingMorph,ft.skinning=k.skinning,ft.morphTargets=k.morphTargets,ft.morphNormals=k.morphNormals,ft.morphColors=k.morphColors,ft.morphTargetsCount=k.morphTargetsCount,ft.numClippingPlanes=k.numClippingPlanes,ft.numIntersection=k.numClipIntersection,ft.vertexAlphas=k.vertexAlphas,ft.vertexTangents=k.vertexTangents,ft.toneMapping=k.toneMapping}function Hl(D,k,ft,st,rt){k.isScene!==!0&&(k=hn),ae.resetTextureUnits();const wt=k.fog,kt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?k.environment:null,Dt=ct===null?B.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ce.workingColorSpace,Ht=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Yt=I.get(st.envMap||kt,Ht),ne=st.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pe=!!ft.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ft=!!ft.morphAttributes.position,xe=!!ft.morphAttributes.normal,nn=!!ft.morphAttributes.color;let ze=Oa;st.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ze=B.toneMapping);const Re=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,an=Re!==void 0?Re.length:0,Zt=$t.get(st),An=O.state.lights;if(we===!0&&(Ue===!0||D!==ut)){const je=D===ut&&st.id===et;gt.setState(st,D,je)}let De=!1,pa=!1;st.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&Zt.batching===!1||!rt.isBatchedMesh&&Zt.batching===!0||rt.isBatchedMesh&&Zt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Zt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Zt.instancing===!1||!rt.isInstancedMesh&&Zt.instancing===!0||rt.isSkinnedMesh&&Zt.skinning===!1||!rt.isSkinnedMesh&&Zt.skinning===!0||rt.isInstancedMesh&&Zt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Zt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Zt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Zt.instancingMorph===!1&&rt.morphTexture!==null||Zt.envMap!==Yt||st.fog===!0&&Zt.fog!==wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==pe||Zt.morphTargets!==Ft||Zt.morphNormals!==xe||Zt.morphColors!==nn||Zt.morphTargetsCount!==an||Zt.numLightProbeGrids!==Eo(O.state.lightProbeGridArray)?De=!0:(Zt.outputColorSpace!==Dt||Zt.toneMapping!==ze)&&(pa=!0):(De=!0,Zt.__version=st.version);let se=Zt.currentProgram;(De===!0||pa===!0)&&(se=pa===!0?To(st,k,rt,Dt,ze):Ba(st,k,rt),Y&&st.isNodeMaterial&&Y.onUpdateProgram(st,se,Zt));let bs=!1,ui=!1,xi=!1;const me=se.getUniforms(),Pe=Zt.uniforms;if(zt.useProgram(se.program)&&(bs=!0,ui=!0,xi=!0),st.id!==et&&(et=st.id,ui=!0),bs||ut!==D){zt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),me.setValue(K,"projectionMatrix",D.projectionMatrix),me.setValue(K,"viewMatrix",D.matrixWorldInverse);const ln=me.map.cameraPosition;ln!==void 0&&ln.setValue(K,fn.setFromMatrixPosition(D.matrixWorld)),We.logarithmicDepthBuffer&&me.setValue(K,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&me.setValue(K,"isOrthographic",D.isOrthographicCamera===!0),ut!==D&&(ut=D,ui=!0,xi=!0)}if(Zt.needsLights&&(An.state.sunShadowMap.length>0&&me.setValue(K,"sunShadowMap",An.state.sunShadowMap,ae),An.state.directionalShadowMap.length>0&&me.setValue(K,"directionalShadowMap",An.state.directionalShadowMap,ae),An.state.spotShadowMap.length>0&&me.setValue(K,"spotShadowMap",An.state.spotShadowMap,ae),An.state.pointShadowMap.length>0&&me.setValue(K,"pointShadowMap",An.state.pointShadowMap,ae)),rt.isSkinnedMesh){me.setOptional(K,rt,"bindMatrix"),me.setOptional(K,rt,"bindMatrixInverse");const je=rt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),me.setValue(K,"boneTexture",je.boneTexture,ae))}rt.isBatchedMesh&&(me.setOptional(K,rt,"batchingTexture"),me.setValue(K,"batchingTexture",rt._matricesTexture,ae),me.setOptional(K,rt,"batchingIdTexture"),me.setValue(K,"batchingIdTexture",rt._indirectTexture,ae),me.setOptional(K,rt,"batchingColorTexture"),rt._colorsTexture!==null&&me.setValue(K,"batchingColorTexture",rt._colorsTexture,ae));const ei=ft.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&mt.update(rt,ft,se),(ui||Zt.receiveShadow!==rt.receiveShadow)&&(Zt.receiveShadow=rt.receiveShadow,me.setValue(K,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&k.environment!==null&&(Pe.envMapIntensity.value=k.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=G3()),ui){if(me.setValue(K,"toneMappingExposure",B.toneMappingExposure),Zt.needsLights&&Pi(Pe,xi),wt&&st.fog===!0&&Nt.refreshFogUniforms(Pe,wt),Nt.refreshMaterialUniforms(Pe,st,yt,Mt,O.state.transmissionRenderTarget[D.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const je=A;let ln=0;for(const Mi of O.state.lightProbeGridArray)Mi.texture!==null&&(je.textures[ln]=Mi.texture,je.min[ln]=Mi.boundingBox.min,je.max[ln]=Mi.boundingBox.max,je.resolution[ln]=Mi.resolution,ln++);for(const Mi in je)je[Mi].length=ln;Pe.probesSH.value=je.textures,Pe.probesMin.value=je.min,Pe.probesMax.value=je.max,Pe.probesResolution.value=je.resolution}Ic.upload(K,sr(Zt),Pe,ae)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ic.upload(K,sr(Zt),Pe,ae),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&me.setValue(K,"center",rt.center),me.setValue(K,"modelViewMatrix",rt.modelViewMatrix),me.setValue(K,"normalMatrix",rt.normalMatrix),me.setValue(K,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){const je=st.uniformsGroups;for(let ln=0,Mi=je.length;ln<Mi;ln++){const Gl=je[ln];Qt.update(Gl,se),Qt.bind(Gl,se)}}return se}function Pi(D,k){D.ambientLightColor.needsUpdate=k,D.lightProbe.needsUpdate=k,D.sunLights.needsUpdate=k,D.sunLightShadows.needsUpdate=k,D.directionalLights.needsUpdate=k,D.directionalLightShadows.needsUpdate=k,D.pointLights.needsUpdate=k,D.pointLightShadows.needsUpdate=k,D.spotLights.needsUpdate=k,D.spotLightShadows.needsUpdate=k,D.rectAreaLights.needsUpdate=k,D.hemisphereLights.needsUpdate=k}function Mn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(D,k,ft){const st=$t.get(D);st.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),$t.get(D.texture).__webglTexture=k,$t.get(D.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ft,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,k){const ft=$t.get(D);ft.__webglFramebuffer=k,ft.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(D,k=0,ft=0){ct=D,q=k,X=ft;let st=null,rt=!1,wt=!1;if(D){const Dt=$t.get(D);if(Dt.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer(K.FRAMEBUFFER,Dt.__webglFramebuffer),xt.copy(D.viewport),bt.copy(D.scissor),Rt=D.scissorTest,zt.viewport(xt),zt.scissor(bt),zt.setScissorTest(Rt),et=-1;return}else if(Dt.__webglFramebuffer===void 0)ae.setupRenderTarget(D);else if(Dt.__hasExternalTextures)ae.rebindTextures(D,$t.get(D.texture).__webglTexture,$t.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ne=D.depthTexture;if(Dt.__boundDepthTexture!==ne){if(ne!==null&&$t.has(ne)&&(D.width!==ne.image.width||D.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(D)}}const Ht=D.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(wt=!0);const Yt=$t.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?st=Yt[k][ft]:st=Yt[k],rt=!0):D.samples>0&&ae.useMultisampledRTT(D)===!1?st=$t.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?st=Yt[ft]:st=Yt,xt.copy(D.viewport),bt.copy(D.scissor),Rt=D.scissorTest}else xt.copy(Et).multiplyScalar(yt).floor(),bt.copy(Bt).multiplyScalar(yt).floor(),Rt=re;if(ft!==0&&(st=tt),zt.bindFramebuffer(K.FRAMEBUFFER,st)&&zt.drawBuffers(D,st),zt.viewport(xt),zt.scissor(bt),zt.setScissorTest(Rt),rt){const Dt=$t.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,ft)}else if(wt){const Dt=k;for(let Ht=0;Ht<D.textures.length;Ht++){const Yt=$t.get(D.textures[Ht]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,ft,Dt)}}else if(D!==null&&ft!==0){const Dt=$t.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Dt.__webglTexture,ft)}et=-1};function On(D){const k=$t.get(D);return(k.__readFormat!==D.format||k.__readType!==D.type)&&(k.__readFormat=D.format,k.__readType=D.type,k.__formatReadable=We.textureFormatReadable(D.format),k.__typeReadable=We.textureTypeReadable(D.type)),k}this.readRenderTargetPixels=function(D,k,ft,st,rt,wt,kt,Dt=0){if(!(D&&D.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=$t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){zt.bindFramebuffer(K.FRAMEBUFFER,Ht);try{const Yt=D.textures[Dt],ne=Yt.format,pe=Yt.type;D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Dt);const Ft=On(Yt);if(Ft.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=D.width-st&&ft>=0&&ft<=D.height-rt&&K.readPixels(k,ft,st,rt,Ct.convert(ne),Ct.convert(pe),wt)}finally{const Yt=ct!==null?$t.get(ct).__webglFramebuffer:null;zt.bindFramebuffer(K.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(D,k,ft,st,rt,wt,kt,Dt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=$t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(k>=0&&k<=D.width-st&&ft>=0&&ft<=D.height-rt){zt.bindFramebuffer(K.FRAMEBUFFER,Ht);const Yt=D.textures[Dt],ne=Yt.format,pe=Yt.type;D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Dt);const Ft=On(Yt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,xe),K.bufferData(K.PIXEL_PACK_BUFFER,wt.byteLength,K.STREAM_READ),K.readPixels(k,ft,st,rt,Ct.convert(ne),Ct.convert(pe),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const nn=ct!==null?$t.get(ct).__webglFramebuffer:null;zt.bindFramebuffer(K.FRAMEBUFFER,nn);const ze=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await s1(K,ze,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,xe),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,wt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(xe),K.deleteSync(ze),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,k=null,ft=0){const st=Math.pow(2,-ft),rt=Math.floor(D.image.width*st),wt=Math.floor(D.image.height*st),kt=k!==null?k.x:0,Dt=k!==null?k.y:0;ae.setTexture2D(D,0),K.copyTexSubImage2D(K.TEXTURE_2D,ft,0,0,kt,Dt,rt,wt),zt.unbindTexture()},this.copyTextureToTexture=function(D,k,ft=null,st=null,rt=0,wt=0){let kt,Dt,Ht,Yt,ne,pe,Ft,xe,nn;const ze=D.isCompressedTexture?D.mipmaps[wt]:D.image;if(ft!==null)kt=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Ht=ft.isBox3?ft.max.z-ft.min.z:1,Yt=ft.min.x,ne=ft.min.y,pe=ft.isBox3?ft.min.z:0;else{const me=Math.pow(2,-rt);kt=Math.floor(ze.width*me),Dt=Math.floor(ze.height*me),D.isDataArrayTexture?Ht=ze.depth:D.isData3DTexture?Ht=Math.floor(ze.depth*me):Ht=1,Yt=0,ne=0,pe=0}st!==null?(Ft=st.x,xe=st.y,nn=st.z):(Ft=0,xe=0,nn=0);const Re=Ct.convert(k.format),an=Ct.convert(k.type);let Zt;k.isData3DTexture?(ae.setTexture3D(k,0),Zt=K.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ae.setTexture2DArray(k,0),Zt=K.TEXTURE_2D_ARRAY):(ae.setTexture2D(k,0),Zt=K.TEXTURE_2D),zt.activeTexture(K.TEXTURE0),zt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,k.flipY),zt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),zt.pixelStorei(K.UNPACK_ALIGNMENT,k.unpackAlignment);const An=zt.getParameter(K.UNPACK_ROW_LENGTH),De=zt.getParameter(K.UNPACK_IMAGE_HEIGHT),pa=zt.getParameter(K.UNPACK_SKIP_PIXELS),se=zt.getParameter(K.UNPACK_SKIP_ROWS),bs=zt.getParameter(K.UNPACK_SKIP_IMAGES);zt.pixelStorei(K.UNPACK_ROW_LENGTH,ze.width),zt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ze.height),zt.pixelStorei(K.UNPACK_SKIP_PIXELS,Yt),zt.pixelStorei(K.UNPACK_SKIP_ROWS,ne),zt.pixelStorei(K.UNPACK_SKIP_IMAGES,pe);const ui=D.isDataArrayTexture||D.isData3DTexture,xi=k.isDataArrayTexture||k.isData3DTexture;if(D.isDepthTexture){const me=$t.get(D),Pe=$t.get(k),ei=$t.get(me.__renderTarget),je=$t.get(Pe.__renderTarget);zt.bindFramebuffer(K.READ_FRAMEBUFFER,ei.__webglFramebuffer),zt.bindFramebuffer(K.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ln=0;ln<Ht;ln++)ui&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get(D).__webglTexture,rt,pe+ln),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get(k).__webglTexture,wt,nn+ln)),K.blitFramebuffer(Yt,ne,Yt+kt,ne+Dt,Ft,xe,Ft+kt,xe+Dt,K.DEPTH_BUFFER_BIT,K.NEAREST);zt.bindFramebuffer(K.READ_FRAMEBUFFER,null),zt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||$t.has(D)){const me=$t.get(D),Pe=$t.get(k);zt.bindFramebuffer(K.READ_FRAMEBUFFER,H),zt.bindFramebuffer(K.DRAW_FRAMEBUFFER,J);for(let ei=0;ei<Ht;ei++)ui?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,me.__webglTexture,rt,pe+ei):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,me.__webglTexture,rt),xi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Pe.__webglTexture,wt,nn+ei):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Pe.__webglTexture,wt),rt!==0?K.blitFramebuffer(Yt,ne,Yt+kt,ne+Dt,Ft,xe,Ft+kt,xe+Dt,K.COLOR_BUFFER_BIT,K.NEAREST):xi?K.copyTexSubImage3D(Zt,wt,Ft,xe,nn+ei,Yt,ne,kt,Dt):K.copyTexSubImage2D(Zt,wt,Ft,xe,Yt,ne,kt,Dt);zt.bindFramebuffer(K.READ_FRAMEBUFFER,null),zt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else xi?D.isDataTexture||D.isData3DTexture?K.texSubImage3D(Zt,wt,Ft,xe,nn,kt,Dt,Ht,Re,an,ze.data):k.isCompressedArrayTexture?K.compressedTexSubImage3D(Zt,wt,Ft,xe,nn,kt,Dt,Ht,Re,ze.data):K.texSubImage3D(Zt,wt,Ft,xe,nn,kt,Dt,Ht,Re,an,ze):D.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,wt,Ft,xe,kt,Dt,Re,an,ze.data):D.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,wt,Ft,xe,ze.width,ze.height,Re,ze.data):K.texSubImage2D(K.TEXTURE_2D,wt,Ft,xe,kt,Dt,Re,an,ze);zt.pixelStorei(K.UNPACK_ROW_LENGTH,An),zt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,De),zt.pixelStorei(K.UNPACK_SKIP_PIXELS,pa),zt.pixelStorei(K.UNPACK_SKIP_ROWS,se),zt.pixelStorei(K.UNPACK_SKIP_IMAGES,bs),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&K.generateMipmap(Zt),zt.unbindTexture()},this.initRenderTarget=function(D){$t.get(D).__webglFramebuffer===void 0&&ae.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ae.setTextureCube(D,0):D.isData3DTexture?ae.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ae.setTexture2DArray(D,0):ae.setTexture2D(D,0),zt.unbindTexture()},this.resetState=function(){q=0,X=0,ct=null,zt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ce._getUnpackColorSpace()}}class X3 extends ox{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new So;t.deleteAttribute("uv");const i=new kc({side:$n}),s=new kc,l=new W1(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new rn(t,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const h=new fx(t,s,6),d=new xn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const p=new rn(t,ao(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const m=new rn(t,ao(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const S=new rn(t,ao(17));S.position.set(14.904,12.198,-1.832),S.scale.set(.15,4.265,6.331),this.add(S);const g=new rn(t,ao(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const v=new rn(t,ao(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const y=new rn(t,ao(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(i=>{i.isMesh&&(t.add(i.geometry),t.add(i.material))});for(const i of t)i.dispose()}}function ao(o){return new H1({color:0,emissive:16777215,emissiveIntensity:o})}const so=112,NS=.052,US=-.006;function LS(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function k3(o,t,i,s,l,c,h){const d=Math.cos(h),p=Math.sin(h),m=o*s+t*l+i*c,S=l*i-c*t,g=c*o-s*i,v=s*t-l*o;return[o*d+S*p+s*m*(1-d),t*d+g*p+l*m*(1-d),i*d+v*p+c*m*(1-d)]}class W3{constructor(t,i,s,l){this.surface=t,this.shellColor=new ue(i),this.doughColor=new ue(s),this.fractureColor=l?new ue(l):this.shellColor.clone().lerp(new ue("#ffffff"),.56),this.creviceColor=this.doughColor.clone().multiplyScalar(.84),this.group=new oo,this.cells=[],this.vertToCell=new Int16Array(t.rest.length/3).fill(-1),this.isBoundaryVert=new Uint8Array(t.rest.length/3),this.doughMix=new Float32Array(t.rest.length/3),this.speckleNoise=new Float32Array(t.rest.length/3);const c=LS(4207);for(let h=0;h<this.speckleNoise.length;h+=1)this.speckleNoise[h]=c();this.buildVoronoiShell(),this.buildCrumbs()}buildVoronoiShell(){const{rest:t,indices:i}=this.surface,s=t.length/3,l=i.length/3,c=LS(1337),h=[],d=[],p=new Float32Array(s).fill(1/0);let m=Math.floor(c()*s);for(let _=0;_<so;_+=1){const b=t[m*3],P=t[m*3+1],A=t[m*3+2];h.push([b,P,A]);const L=_%3===0;d.push(L?.032+c()*.025:-.015+c()*.025);let O=0,E=-1;for(let w=0;w<s;w+=1){const V=t[w*3]-b,B=t[w*3+1]-P,F=t[w*3+2]-A,Y=V*V+B*B+F*F;Y<p[w]&&(p[w]=Y);const tt=p[w]*(.72+.56*c());tt>E&&(E=tt,O=w)}m=O}const S=Array.from({length:so},()=>[]);for(let _=0;_<l;_+=1){const b=i[_*3],P=i[_*3+1],A=i[_*3+2],L=(t[b*3]+t[P*3]+t[A*3])/3,O=(t[b*3+1]+t[P*3+1]+t[A*3+1])/3,E=(t[b*3+2]+t[P*3+2]+t[A*3+2])/3;let w=0,V=1/0;for(let B=0;B<so;B+=1){const F=L-h[B][0],Y=O-h[B][1],tt=E-h[B][2],H=F*F+Y*Y+tt*tt-d[B];H<V&&(V=H,w=B)}S[w].push(b,P,A)}const g=Array.from({length:s},()=>new Set);for(let _=0;_<so;_+=1){const b=S[_];for(let P=0;P<b.length;P+=1)g[b[P]].add(_)}const v=new Map,y=(_,b)=>{v.has(_)||v.set(_,new Set),v.get(_).add(b)};for(let _=0;_<so;_+=1){const b=S[_],P=new Set;for(let A=0;A<b.length;A+=3)P.add(`${b[A]},${b[A+1]}`),P.add(`${b[A+1]},${b[A+2]}`),P.add(`${b[A+2]},${b[A]}`);for(let A=0;A<b.length;A+=3)for(const[L,O]of[[b[A],b[A+1]],[b[A+1],b[A+2]],[b[A+2],b[A]]])P.has(`${O},${L}`)||(y(L,O),y(O,L),this.isBoundaryVert[L]=1,this.isBoundaryVert[O]=1)}this.smoothNeighbors=new Array(s).fill(null);for(const[_,b]of v)g[_].size===2&&b.size===2&&(this.smoothNeighbors[_]=[...b]);const T=[],N=[],M=[];for(let _=0;_<so;_+=1){const b=S[_];if(b.length===0)continue;const P=new Map,A=[],L=new Set,O=[],E=bt=>{let Rt=P.get(bt);return Rt===void 0&&(Rt=A.length,P.set(bt,Rt),A.push(bt)),Rt};for(let bt=0;bt<b.length;bt+=3){const Rt=b[bt],U=b[bt+1],Z=b[bt+2];E(Rt),E(U),E(Z),L.add(`${Rt},${U}`),L.add(`${U},${Z}`),L.add(`${Z},${Rt}`),O.push([Rt,U],[U,Z],[Z,Rt])}const w=[];for(const[bt,Rt]of O)L.has(`${Rt},${bt}`)||w.push([bt,Rt]);const V=T.length/3,B=[];let F=0,Y=0,tt=0;for(const bt of A){const Rt=t[bt*3],U=t[bt*3+1],Z=t[bt*3+2];F+=Rt,Y+=U,tt+=Z,T.push(Rt,U,Z),N.push(this.shellColor.r,this.shellColor.g,this.shellColor.b),B.push(bt),this.vertToCell[bt]=this.cells.length}F/=A.length,Y/=A.length,tt/=A.length;for(let bt=0;bt<b.length;bt+=3)M.push(V+P.get(b[bt]),V+P.get(b[bt+1]),V+P.get(b[bt+2]));const H=T.length/3,J=[],q=this.fractureColor,X=this.fractureColor.clone().lerp(this.shellColor,.32).multiplyScalar(.84);for(const[bt,Rt]of w){const U=T.length/3,Z=[[bt,1],[Rt,1],[Rt,0],[bt,0]];for(const[pt,Mt]of Z){T.push(t[pt*3],t[pt*3+1],t[pt*3+2]);const yt=Mt?q:X;N.push(yt.r,yt.g,yt.b),J.push(pt,Mt)}M.push(U,U+3,U+2,U,U+2,U+1)}const ct=c()*2-1,et=c()*2-1,ut=c()*2-1,xt=Math.hypot(ct,et,ut)||1;this.cells.push({restCenter:[F,Y,tt],topStart:V,topBindings:B,wallStart:H,wallBindings:J,tiltAxisSeed:[ct/xt,et/xt,ut/xt],maxTilt:(.16+c()*.24)*(c()>.5?1:-1),hairline:0,damage:0,embed:0,slide:[0,0,0]})}this.geometry=new ti,this.geometry.setAttribute("position",new Nn(new Float32Array(T),3)),this.geometry.setAttribute("color",new Nn(new Float32Array(N),3)),this.geometry.setIndex(M),this.geometry.computeVertexNormals(),this.material=new Hp({color:16777215,vertexColors:!0,roughness:.22,metalness:0,clearcoat:.8,clearcoatRoughness:.14,side:xs}),this.mesh=new rn(this.geometry,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.group.add(this.mesh)}buildCrumbs(){this.crumbCount=56,this.crumbData=Array.from({length:this.crumbCount},()=>({active:!1,resting:!1,pos:new it(0,-10,0),vel:new it,rot:new ha,angVel:new it,scale:new it(1,1,1)})),this.crumbCursor=0,this.crumbDummy=new xn;const t=new lm(.042,.036,.014,5,1),i=new Hp({color:this.shellColor.clone().lerp(this.fractureColor,.25),roughness:.28,metalness:0,clearcoat:.65,clearcoatRoughness:.2});this.crumbs=new fx(t,i,this.crumbCount),this.crumbs.castShadow=!0,this.crumbs.receiveShadow=!1,this.crumbs.frustumCulled=!1,this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let s=0;s<this.crumbCount;s+=1)this.crumbs.setMatrixAt(s,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0,this.group.add(this.crumbs)}spawnCrumbs(t,i,s=3){for(let l=0;l<s;l+=1){const c=this.crumbCursor;this.crumbCursor=(this.crumbCursor+1)%this.crumbCount;const h=this.crumbData[c];h.active=!0,h.resting=!1,h.pos.set(t[0]+(Math.random()-.5)*.14,t[1]+.05+Math.random()*.04,t[2]+(Math.random()-.5)*.14),h.vel.set(i[0]*1.1+(Math.random()-.5)*2.2,Math.abs(i[1])*1.5+1+Math.random()*1.1,i[2]*1.1+(Math.random()-.5)*2.2),h.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),h.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);const d=.65+Math.random()*.9;h.scale.set(d*(.8+Math.random()*.5),d,d*(.8+Math.random()*.5))}}applyContact(t,i,s,l,c=[0,0,0]){if(!t||s<.06)return{newlyCrackedCount:0,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()};const h=.82;let d=0;for(const p of this.cells){if(p.embed>=1)continue;const m=p.restCenter[0]-t[0],S=p.restCenter[1]-t[1],g=p.restCenter[2]-t[2],v=Math.hypot(m,S,g);if(v>h)continue;const y=1-v/h,T=y*s;if(p.damage===0)T>.08&&(p.hairline=Math.min(1,p.hairline+l*4.5*T)),(T>.22||p.hairline>=.85)&&(p.hairline=1,p.damage=Math.min(1,.38+.52*y),d+=1,this.spawnCrumbs(p.restCenter,i,y>.55?3:2));else{p.damage=Math.min(1,p.damage+l*1.45*y*(.4+s));const N=Math.hypot(c[0],c[1],c[2]);if(N>.06){const M=Math.min(1,N*1.8),_=l*.28*y*(1-p.embed*.6);p.slide[0]=Math.max(-.1,Math.min(.1,p.slide[0]+c[0]*_)),p.slide[1]=Math.max(-.06,Math.min(.06,p.slide[1]+c[1]*_)),p.slide[2]=Math.max(-.1,Math.min(.1,p.slide[2]+c[2]*_)),p.damage>=.5&&(p.embed=Math.min(.52,p.embed+l*.22*y*M))}}}return{newlyCrackedCount:d,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()}}crackedRatio(){let t=0;for(const i of this.cells)i.damage>0&&(t+=1);return this.cells.length?t/this.cells.length:0}mergedRatio(){let t=0;for(const i of this.cells)t+=i.embed;return this.cells.length?t/this.cells.length:0}reset(){for(const t of this.cells)t.hairline=0,t.damage=0,t.embed=0,t.slide[0]=0,t.slide[1]=0,t.slide[2]=0;this.doughMix.fill(0),this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let t=0;t<this.crumbCount;t+=1)this.crumbData[t].active=!1,this.crumbData[t].resting=!1,this.crumbs.setMatrixAt(t,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0}update(t,i,s,l=1/60){const c=this.geometry.getAttribute("position").array;for(const d of this.cells){const{topStart:p,topBindings:m,wallStart:S,wallBindings:g,hairline:v,damage:y,embed:T,slide:N}=d,M=m.length;let _=0,b=0,P=0,A=0,L=0,O=0;for(let Rt=0;Rt<M;Rt+=1){const U=m[Rt]*3;_+=t[U],b+=t[U+1],P+=t[U+2],A+=i[U],L+=i[U+1],O+=i[U+2]}_/=M,b/=M,P/=M;const E=Math.hypot(A,L,O)||1;A/=E,L/=E,O/=E;const w=y===0&&v===0,V=y>0?Math.min(1,y*2.2):v*.55,F=1-(y>0?.078*y+.16*T:v>0?.024*v:0),Y=y>0?y*(1-T*.75)*d.maxTilt:0,tt=y>0?NS*(1-.52*T)+.01*y*(1-T):NS+.004*v,H=y>0?US-.008*T:US;let J=d.tiltAxisSeed[0],q=d.tiltAxisSeed[1],X=d.tiltAxisSeed[2];const ct=J*A+q*L+X*O;J-=ct*A,q-=ct*L,X-=ct*O;const et=Math.hypot(J,q,X)||1;J/=et,q/=et,X/=et;const ut=Rt=>{const U=Rt*3,Z=t[U],pt=t[U+1],Mt=t[U+2];if(V<=0)return[Z,pt,Mt];const yt=this.smoothNeighbors[Rt];if(!yt)return[Z,pt,Mt];const Pt=yt[0]*3,Jt=yt[1]*3,Et=Z*.4+(t[Pt]+t[Jt])*.3,Bt=pt*.4+(t[Pt+1]+t[Jt+1])*.3,re=Mt*.4+(t[Pt+2]+t[Jt+2])*.3;return[Z+(Et-Z)*V,pt+(Bt-pt)*V,Mt+(re-Mt)*V]},xt=(Rt,U,Z)=>{const pt=Rt*3,[Mt,yt,Pt]=ut(Rt),Jt=i[pt],Et=i[pt+1],Bt=i[pt+2],re=U?tt:H;if(w){c[Z]=Mt+Jt*re,c[Z+1]=yt+Et*re,c[Z+2]=Pt+Bt*re;return}let fe=(Mt-_)*F,ke=(yt-b)*F,we=(Pt-P)*F;Math.abs(Y)>1e-4&&([fe,ke,we]=k3(fe,ke,we,J,q,X,Y)),c[Z]=_+fe+N[0]*(1-T)+Jt*re,c[Z+1]=b+ke+N[1]*(1-T)+Et*re,c[Z+2]=P+we+N[2]*(1-T)+Bt*re};for(let Rt=0;Rt<M;Rt+=1)xt(m[Rt],1,(p+Rt)*3);const bt=g.length/2;for(let Rt=0;Rt<bt;Rt+=1)xt(g[Rt*2],g[Rt*2+1],(S+Rt)*3)}if(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.computeVertexNormals(),s){const d=this.surface.rest.length/3,p=this.shellColor.r,m=this.shellColor.g,S=this.shellColor.b,g=this.doughColor.r,v=this.doughColor.g,y=this.doughColor.b,T=this.creviceColor.r,N=this.creviceColor.g,M=this.creviceColor.b;for(let _=0;_<d;_+=1){const b=this.vertToCell[_],P=b>=0?this.cells[b]:null,A=P?P.embed:0;A>this.doughMix[_]&&(this.doughMix[_]=A);const L=this.doughMix[_],O=P&&P.damage>0&&P.embed<.75&&this.isBoundaryVert[_]?.48*P.damage*(1-P.embed):0;let E=g+(T-g)*O,w=v+(N-v)*O,V=y+(M-y)*O;if(L>.01){const F=this.speckleNoise[_]>.62?L*.85:L*.24;E+=(p-E)*F,w+=(m-w)*F,V+=(S-V)*F}s[_*3]=E,s[_*3+1]=w,s[_*3+2]=V}}let h=!1;for(let d=0;d<this.crumbCount;d+=1){const p=this.crumbData[d];!p.active||p.resting||(h=!0,p.vel.y-=7.2*l,p.pos.addScaledVector(p.vel,l),p.rot.x+=p.angVel.x*l,p.rot.y+=p.angVel.y*l,p.rot.z+=p.angVel.z*l,p.pos.y<=.022&&(p.pos.y=.022,Math.abs(p.vel.y)>.45?(p.vel.y=-p.vel.y*.32,p.vel.x*=.58,p.vel.z*=.58,p.angVel.multiplyScalar(.5)):(p.vel.set(0,0,0),p.angVel.set(0,0,0),p.rot.x=0,p.rot.z=0,p.resting=!0)),this.crumbDummy.position.copy(p.pos),this.crumbDummy.rotation.copy(p.rot),this.crumbDummy.scale.copy(p.scale),this.crumbDummy.updateMatrix(),this.crumbs.setMatrixAt(d,this.crumbDummy.matrix))}h&&(this.crumbs.instanceMatrix.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose(),this.crumbs.geometry.dispose(),this.crumbs.material.dispose()}}const q3=[{axis:2,u:-.55,v:.38,radius:.23,depth:.24},{axis:2,u:.36,v:.22,radius:.25,depth:.25},{axis:2,u:-.16,v:-.46,radius:.2,depth:.22},{axis:2,u:.68,v:-.48,radius:.14,depth:.16},{axis:1,u:-.34,v:.42,radius:.2,depth:.21},{axis:1,u:.38,v:.62,radius:.17,depth:.19},{axis:1,u:.08,v:-.3,radius:.15,depth:.18}],OS={"taro-puff":[1,1,1],"sugar-cube":[.84,1.04,.92],"berry-drop":[.88,1.24,.88],"cheese-wedge":[1.06,.68,.96]},Y3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function PS(o,t,i,s){const l=o*Math.sqrt(1-t*t/2-i*i/2+t*t*i*i/3),c=t*Math.sqrt(1-i*i/2-o*o/2+i*i*o*o/3),h=i*Math.sqrt(1-o*o/2-t*t/2+o*o*t*t/3);return[l*s[0],s[1]*(c+1)+.04,h*s[2]]}function hm(o,t,i,s,l="sugar-cube"){if(l==="taro-puff")return PS(o,t,i,s);const c=PS(o,t,i,[1,1,1]),h=c[0],d=c[1]-1.04,p=c[2];if(l==="berry-drop"){const g=1.12-.7*(d+1)/2;return[h*s[0]*g,(d+1)*s[1]+.04,p*s[2]*g]}const m=l==="cheese-wedge"?.14:.35,S=[(o*(1-m)+h*m)*s[0],(t*(1-m)+d*m+1)*s[1]+.04,(i*(1-m)+p*m)*s[2]];if(l==="cheese-wedge"){S[0]*=.18+.82*(i+1)/2;for(const g of q3){const v=o,y=g.axis===1?i:t,T=((v-g.u)**2+(y-g.v)**2)/g.radius**2;S[g.axis]-=g.depth*s[g.axis]*Math.exp(-T*2)*(((g.axis===1?t:i)+1)/2)**4}}return S}function Cl(o,t,i,s,l){t*=3,i*=3,s*=3,l*=3;const c=o[i]-o[t],h=o[i+1]-o[t+1],d=o[i+2]-o[t+2],p=o[s]-o[t],m=o[s+1]-o[t+1],S=o[s+2]-o[t+2],g=o[l]-o[t],v=o[l+1]-o[t+1],y=o[l+2]-o[t+2];return(c*(m*y-S*v)+h*(S*g-p*y)+d*(p*v-m*g))/6}function Z3(o,t=5,i="sugar-cube"){const s=OS[i]??OS["sugar-cube"],l=wl(o).radii.map((M,_)=>M*s[_]),c=t+1,h=c**3,d=new Float64Array(h*3),p=new Float64Array(h*3),m=new Float64Array(h).fill(1),S=(M,_,b)=>M+c*(_+c*b);for(let M=0;M<c;M+=1)for(let _=0;_<c;_+=1)for(let b=0;b<c;b+=1){const P=S(b,_,M),A=[2*b/t-1,2*_/t-1,2*M/t-1];p.set(A,P*3),d.set(hm(A[0],A[1],A[2],l,i),P*3)}for(let M=0;M<h;M+=1)d[M*3+1]<.04+l[1]*.16&&(m[M]=0);const g=[],v=[],y=new Set;for(let M=0;M<t;M+=1)for(let _=0;_<t;_+=1)for(let b=0;b<t;b+=1)for(const P of Y3){const A=[b,_,M],L=[S(A[0],A[1],A[2])];for(const E of P)A[E]+=1,L.push(S(A[0],A[1],A[2]));let O=Cl(d,L[0],L[1],L[2],L[3]);if(O*Cl(p,L[0],L[1],L[2],L[3])<=0)throw new Error("Folded procedural tetrahedron");if(O<0&&([L[1],L[2]]=[L[2],L[1]],O=-O),!Number.isFinite(O)||O<1e-7)throw new Error("Degenerate procedural tetrahedron");g.push(...L),v.push(O);for(let E=0;E<4;E+=1)for(let w=E+1;w<4;w+=1)y.add([L[E],L[w]].sort((V,B)=>V-B).join(","))}const T=Uint16Array.from([...y].flatMap(M=>M.split(",").map(Number))),N=new Float64Array(T.length/2);for(let M=0;M<N.length;M+=1){const _=T[M*2]*3,b=T[M*2+1]*3;N[M]=Math.hypot(d[_]-d[b],d[_+1]-d[b+1],d[_+2]-d[b+2])}return{rest:d,logical:p,inverseMass:m,tets:Uint16Array.from(g),volumes:Float64Array.from(v),edges:T,lengths:N,cells:t,radii:l,shape:i}}function IS(o,t=30){const i=[],s=[],l=[],c=[],h=new Map,d=o.cells+1,p=M=>M[0]+d*(M[1]+d*M[2]),m=M=>M.map(_=>(_+1)*o.cells/2);function S(M){const _=M.map(A=>Math.round(A*t)).join(","),b=h.get(_);if(b!==void 0)return b;const P=s.length/3;return h.set(_,P),s.push(...hm(M[0],M[1],M[2],o.radii,o.shape)),l.push(...M),P}for(let M=0;M<3;M+=1)for(const _ of[-1,1]){const b=[0,1,2].filter(A=>A!==M),P=[];for(let A=0;A<=t;A+=1)for(let L=0;L<=t;L+=1){const O=[0,0,0];O[M]=_,O[b[0]]=L*2/t-1,O[b[1]]=A*2/t-1,P.push(S(O))}i.push({axis:M,sign:_,grid:P});for(let A=0;A<t;A+=1)for(let L=0;L<t;L+=1){const O=P[L+(t+1)*A],E=P[L+1+(t+1)*A],w=P[L+(t+1)*(A+1)],V=P[L+1+(t+1)*(A+1)];(M===1?-1:1)*_>0?c.push(O,E,w,E,V,w):c.push(O,w,E,E,w,V)}}const g=Array.from({length:s.length/3},()=>new Set);for(let M=0;M<c.length;M+=3)for(let _=0;_<3;_+=1)for(let b=0;b<3;b+=1)_!==b&&g[c[M+_]].add(c[M+b]);let v=g.map((M,_)=>{const b=m(Array.from(l.slice(_*3,_*3+3))),P=b.map(O=>Math.min(o.cells-1,Math.floor(O))),A=b.map((O,E)=>O-P[E]),L=new Map;for(let O=0;O<2;O+=1)for(let E=0;E<2;E+=1)for(let w=0;w<2;w+=1){const V=(O?A[0]:1-A[0])*(E?A[1]:1-A[1])*(w?A[2]:1-A[2]);V>0&&L.set(p([P[0]+O,P[1]+E,P[2]+w]),V)}return L});for(let M=0;M<8;M+=1)v=v.map((_,b)=>{const P=new Map,A=(L,O)=>{for(const[E,w]of L)P.set(E,(P.get(E)??0)+w*O)};A(_,.5);for(const L of g[b])A(v[L],.5/g[b].size);return P});const y=[0],T=[],N=[];for(const M of v){const _=[...M.values()].reduce((b,P)=>b+P,0);for(const[b,P]of M)T.push(b),N.push(P/_);y.push(T.length)}return{faceGrids:i,subdivisions:t,rest:Float32Array.from(s),logical:Float32Array.from(l),indices:Uint16Array.from(c),deformationOffsets:Uint32Array.from(y),deformationNodes:Uint16Array.from(T),deformationWeights:Float64Array.from(N)}}function K3(o,t,i,s){const l=i.rest.length/3;for(let c=0;c<l;c+=1){const h=i.deformationOffsets[c],d=i.deformationOffsets[c+1];for(let p=0;p<3;p+=1){let m=0;for(let S=h;S<d;S+=1){const g=i.deformationNodes[S]*3+p;m+=i.deformationWeights[S]*(t[g]-o.rest[g])}s[c*3+p]=i.rest[c*3+p]+m}}}function kp(o,t,i,s,l){const c=o.faceGrids.find(_=>_.axis===t&&_.sign===i),h=o.subdivisions,d=(Math.max(-1,Math.min(1,s))+1)*h/2,p=(Math.max(-1,Math.min(1,l))+1)*h/2,m=Math.min(h-1,Math.floor(d)),S=Math.min(h-1,Math.floor(p)),g=d-m,v=p-S,y=c.grid[m+(h+1)*S],T=c.grid[m+1+(h+1)*S],N=c.grid[m+(h+1)*(S+1)],M=c.grid[m+1+(h+1)*(S+1)];return g+v<=1?{nodes:[y,T,N],weights:[1-g-v,g,v]}:{nodes:[T,M,N],weights:[1-v,g+v-1,1-g]}}function FS(o,t){const i=o.logical,s=(l,c)=>l[0]*c[0]+l[1]*c[1]+l[2]*c[2];for(let l=0;l<o.indices.length;l+=3){const c=[o.indices[l],o.indices[l+1],o.indices[l+2]],[h,d,p]=c.map(L=>L*3),m=[i[d]-i[h],i[d+1]-i[h+1],i[d+2]-i[h+2]],S=[i[p]-i[h],i[p+1]-i[h+1],i[p+2]-i[h+2]],g=[t[0]-i[h],t[1]-i[h+1],t[2]-i[h+2]],v=s(m,m),y=s(m,S),T=s(S,S),N=s(g,m),M=s(g,S),_=v*T-y*y;if(_<1e-12)continue;const b=(T*N-y*M)/_,P=(v*M-y*N)/_,A=1-b-P;if(!(Math.min(A,b,P)<-1e-6||Math.hypot(g[0]-b*m[0]-P*S[0],g[1]-b*m[1]-P*S[1],g[2]-b*m[2]-P*S[2])>1e-5))return{nodes:c,weights:[A,b,P]}}return kp(o,1,1,.2,.2)}function BS(o,t,i,s){for(let l=0;l<o.length;l+=1){const{nodes:c,weights:h,height:d}=o[l];let p=0,m=0,S=0;for(let y=0;y<3;y+=1){const T=c[y]*3,N=h[y];p+=i[T]*N,m+=i[T+1]*N,S+=i[T+2]*N}const g=Math.hypot(p,m,S)||1,v=[p/g,m/g,S/g];for(let y=0;y<3;y+=1){let T=0;for(let N=0;N<3;N+=1)T+=t[c[N]*3+y]*h[N];s[l*3+y]=T+v[y]*d}}}function Q3(){const o=document.createElement("canvas");o.width=512,o.height=256;const t=o.getContext("2d");t.clearRect(0,0,512,256),t.fillStyle="rgba(244, 152, 178, 0.72)",t.beginPath(),t.ellipse(142,160,28,13,0,0,Math.PI*2),t.ellipse(370,160,28,13,0,0,Math.PI*2),t.fill(),t.fillStyle="#33293d",t.beginPath(),t.arc(182,128,18,0,Math.PI*2),t.arc(330,128,18,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(176,122,5.5,0,Math.PI*2),t.arc(324,122,5.5,0,Math.PI*2),t.fill(),t.strokeStyle="#33293d",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(234,150),t.quadraticCurveTo(256,174,278,150),t.stroke();const i=new Il(o);return i.colorSpace=jn,i}class J3{constructor(t,{hasFace:i,mode:s}){if(this.group=new oo,this.faceMesh=void 0,this.faceBindings=[],this.sparkle=void 0,this.sparkleBindings=[],i&&s!=="crispy"){const h=[],d=[];for(let g=0;g<=8;g+=1)for(let v=0;v<=16;v+=1){const y=(v/16-.5)*.92,T=(g/8-.5)*.48-.04;if(this.faceBindings.push({...kp(t,2,1,y,T),height:.014}),h.push(v/16,g/8),v<16&&g<8){const N=v+g*17;d.push(N,N+1,N+16+1,N+1,N+16+2,N+16+1)}}const p=new ti;p.setAttribute("position",new Nn(new Float32Array(this.faceBindings.length*3),3)),p.setAttribute("uv",new En(h,2)),p.setIndex(d);const m=Q3(),S=new Xc({map:m,transparent:!0,depthWrite:!1,side:Wi,polygonOffset:!0,polygonOffsetFactor:-1});this.faceMesh=new rn(p,S),this.faceMesh.frustumCulled=!1,this.group.add(this.faceMesh)}if(s==="sparkle"||s==="glass"){const c=new Float32Array(1020);let h=29;const d=()=>(h=h*1664525+1013904223>>>0,h/4294967296),p=["#fffef6","#fae090","#e9c4ff","#c4f5ff"];for(let y=0;y<340;y+=1){const T=y%3,N=y%7===0?-1:1;this.sparkleBindings.push({...kp(t,T,N,d()*1.88-.94,d()*1.88-.94),height:.008}),new ue(p[y%p.length]).toArray(c,y*3)}const m=new ti;m.setAttribute("position",new Nn(new Float32Array(340*3),3)),m.setAttribute("color",new Nn(c,3));const S=document.createElement("canvas");S.width=32,S.height=32;const g=S.getContext("2d");g.fillStyle="#fff",g.beginPath(),g.moveTo(16,2),g.lineTo(20,12),g.lineTo(30,16),g.lineTo(20,20),g.lineTo(16,30),g.lineTo(12,20),g.lineTo(2,16),g.lineTo(12,12),g.closePath(),g.fill();const v=new Il(S);this.sparkle=new L1(m,new hx({size:.044,map:v,alphaTest:.12,transparent:!0,vertexColors:!0,sizeAttenuation:!0,depthWrite:!1})),this.sparkle.frustumCulled=!1,this.group.add(this.sparkle)}}update(t,i){if(this.faceMesh){const s=this.faceMesh.geometry.getAttribute("position");BS(this.faceBindings,t,i,s.array),s.needsUpdate=!0}if(this.sparkle){const s=this.sparkle.geometry.getAttribute("position");BS(this.sparkleBindings,t,i,s.array),s.needsUpdate=!0}}dispose(){this.faceMesh&&(this.faceMesh.geometry.dispose(),this.faceMesh.material.map?.dispose(),this.faceMesh.material.dispose()),this.sparkle&&(this.sparkle.geometry.dispose(),this.sparkle.material.map?.dispose(),this.sparkle.material.dispose())}}const Qs=1/120,ys={logicalPoint:[.2,1,.2],normal:[0,1,0],rampSeconds:.85,maximumIntensity:.88,sustainStartSeconds:1,sustainRampSeconds:5};function Nx(o){const t=Math.max(0,Math.min(1,(o-ys.sustainStartSeconds)/ys.sustainRampSeconds));return t*t*(3-2*t)}function Ux(o,t=0){const i=Math.max(0,Math.min(1,o/ys.rampSeconds));return Math.max(0,Math.min(1,(1-(1-i)**2)*ys.maximumIntensity+t))}function j3(o,t){const i=ys.logicalPoint;return{point:hm(i[0],i[1],i[2],o.radii,o.shape),normal:ys.normal,intensity:Ux(t),sustain:Nx(t)}}class zS{constructor(t,i="sugar-cube"){this.spec=t,this.config=wl(t),this.cage=Z3(t,5,i),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=new Float64Array(this.positions.length),this.previousMemory=new Float64Array(this.positions.length),this.plasticMemory=new Float64Array(this.positions.length),this.previousPlasticMemory=new Float64Array(this.positions.length),this.plasticMode=!1,this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=this.edgeTargets.slice(),this.volumeLambda=this.volumeTargets.slice(),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.contact=null,this.time=0,this.safetyBackoffs=0}setMaterial(t){this.spec=t,this.config=wl(t)}setPlasticMode(t){this.plasticMode=!!t}reset(){this.positions.set(this.cage.rest),this.velocity.fill(0),this.memory.fill(0),this.plasticMemory.fill(0),this.previousPlasticMemory.fill(0),this.contact=null,this.time=0}setContact(t){if(t&&(![...t.point,...t.normal,t.intensity,t.sustain??0].every(Number.isFinite)||Math.hypot(...t.normal)<.5)){this.contact=null;return}if(!t){this.contact=null;return}const i=Math.hypot(...t.normal),s=t.tangent&&t.tangent.every(Number.isFinite)?[...t.tangent]:[0,0,0];this.contact={point:[...t.point],normal:t.normal.map(l=>l/i),tangent:s,intensity:Math.max(0,Math.min(1,t.intensity)),sustain:Math.max(0,Math.min(1,t.sustain??0))}}step(t=Qs){const{rest:i,inverseMass:s,edges:l,tets:c,volumes:h}=this.cage,d=this.positions,p=this.config;this.previous.set(d),this.previousMemory.set(this.memory),this.previousPlasticMemory.set(this.plasticMemory),this.time+=t;const m=Math.exp(-p.dampingRate*t),S=1-Math.exp(-t/p.creepTau),g=Math.exp(-t/p.recoveryTau),v=1-Math.exp(-t/.14),y=Math.exp(-t/.35);for(let _=0;_<d.length;_+=1){if(this.plasticMode)if(this.contact){const b=d[_]-i[_],P=this.plasticMemory[_]+(.86*b-this.plasticMemory[_])*v;this.plasticMemory[_]=Math.max(-.72,Math.min(.72,P)),this.memory[_]+=(.94*b-this.memory[_])*v}else this.memory[_]=this.plasticMemory[_]+(this.memory[_]-this.plasticMemory[_])*y;else this.contact?this.memory[_]+=(p.memoryFraction*(d[_]-i[_])-this.memory[_])*S:this.memory[_]*=g;this.targets[_]=i[_]+this.memory[_],d[_]+=this.velocity[_]*m*t}for(let _=0;_<this.edgeTargets.length;_+=1){const b=l[_*2]*3,P=l[_*2+1]*3,A=this.targets;this.edgeTargets[_]=Math.hypot(A[b]-A[P],A[b+1]-A[P+1],A[b+2]-A[P+2])}for(let _=0;_<h.length;_+=1){const b=_*4,P=Cl(this.targets,c[b],c[b+1],c[b+2],c[b+3]),A=this.plasticMode?.28:this.spec.compressibility;this.volumeTargets[_]=Math.max(h[_]*.4,h[_]+(P-h[_])*A)}const T=this.contact,N=Math.min(...this.cage.radii);if(T)for(let _=0;_<s.length;_+=1){const b=i[_*3]-T.point[0],P=i[_*3+1]-T.point[1],A=i[_*3+2]-T.point[2],L=b*b+P*P+A*A,O=N*(.65+.48*Math.sqrt(T.intensity))*(1+.22*(T.sustain??0));this.influence[_]=Math.exp(-2.5*L/(O*O))}this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let _=0;_<6;_+=1){this.solveEdges(t),this.solveVolumes(t,!1);const P=1/(1+p.tetherCompliance/(t*t))/6;for(let A=0;A<s.length;A+=1){const L=A*3;if(!s[A]){d[L]=i[L],d[L+1]=i[L+1],d[L+2]=i[L+2];continue}for(let O=0;O<3;O+=1)d[L+O]+=(this.targets[L+O]-d[L+O])*P;if(T&&this.influence[A]>.012){const O=this.influence[A],E=N*.65*T.intensity*O*(1+.95*(T.sustain??0)),w=(d[L]-i[L])*T.normal[0]+(d[L+1]-i[L+1])*T.normal[1]+(d[L+2]-i[L+2])*T.normal[2],V=Math.min(0,-E-w)/(1+p.contactCompliance/(t*t*O));for(let B=0;B<3;B+=1)d[L+B]+=T.normal[B]*V;if(this.plasticMode&&T.tangent){const B=.045*O*(.4+T.intensity);d[L]+=T.tangent[0]*B,d[L+1]+=T.tangent[1]*B*.35,d[L+2]+=T.tangent[2]*B}}d[L+1]=Math.max(.035,d[L+1])}this.solveVolumes(t,!0)}let M=!0;for(let _=0;_<h.length;_+=1){const b=_*4;if(Cl(d,c[b],c[b+1],c[b+2],c[b+3])<h[_]*.17){M=!1;break}}for(let _=0;_<d.length;_+=1)if(!Number.isFinite(d[_])||Math.abs(d[_]-i[_])>2.5){M=!1;break}if(!M)d.set(this.previous),this.velocity.fill(0),this.memory.set(this.previousMemory),this.plasticMemory.set(this.previousPlasticMemory),this.safetyBackoffs+=1;else for(let _=0;_<d.length;_+=1)this.velocity[_]=(d[_]-this.previous[_])/t}solveEdges(t){const{edges:i,inverseMass:s}=this.cage,l=this.positions,c=this.config.edgeCompliance/(t*t);for(let h=0;h<this.edgeTargets.length;h+=1){const d=i[h*2],p=i[h*2+1],m=d*3,S=p*3,g=s[d]+s[p];if(!g)continue;const v=l[m]-l[S],y=l[m+1]-l[S+1],T=l[m+2]-l[S+2],N=Math.hypot(v,y,T);if(N<1e-8)continue;const M=(-(N-this.edgeTargets[h])-c*this.edgeLambda[h])/(g+c);this.edgeLambda[h]+=M;const _=M/N;l[m]+=v*_*s[d],l[m+1]+=y*_*s[d],l[m+2]+=T*_*s[d],l[S]-=v*_*s[p],l[S+1]-=y*_*s[p],l[S+2]-=T*_*s[p]}}solveVolumes(t,i){const{tets:s,volumes:l,inverseMass:c}=this.cage,h=this.positions,d=this.gradient,p=i?0:this.config.volumeCompliance/(t*t);for(let m=0;m<l.length;m+=1){const S=m*4,g=s[S]*3,v=s[S+1]*3,y=s[S+2]*3,T=s[S+3]*3,N=Cl(h,s[S],s[S+1],s[S+2],s[S+3]),M=i?l[m]*.22:this.volumeTargets[m];if(i&&N>=M)continue;const _=h[v]-h[g],b=h[v+1]-h[g+1],P=h[v+2]-h[g+2],A=h[y]-h[g],L=h[y+1]-h[g+1],O=h[y+2]-h[g+2],E=h[T]-h[g],w=h[T+1]-h[g+1],V=h[T+2]-h[g+2],B=1/(6*l[m]);d[3]=(L*V-O*w)*B,d[4]=(O*E-A*V)*B,d[5]=(A*w-L*E)*B,d[6]=(w*P-V*b)*B,d[7]=(V*_-E*P)*B,d[8]=(E*b-w*_)*B,d[9]=(b*O-P*L)*B,d[10]=(P*A-_*O)*B,d[11]=(_*L-b*A)*B;for(let H=0;H<3;H+=1)d[H]=-d[3+H]-d[6+H]-d[9+H];let F=p;for(let H=0;H<4;H+=1)for(let J=0;J<3;J+=1)F+=c[s[S+H]]*d[H*3+J]**2;if(F<1e-12)continue;const Y=i?0:this.volumeLambda[m],tt=(-(N-M)/l[m]-p*Y)/F;i||(this.volumeLambda[m]+=tt);for(let H=0;H<4;H+=1)for(let J=0;J<3;J+=1)h[s[S+H]*3+J]+=c[s[S+H]]*tt*d[H*3+J]}}maxDisplacement(){let t=0;for(let i=0;i<this.positions.length;i+=3){const s=Math.hypot(this.positions[i]-this.targets[i],this.positions[i+1]-this.targets[i+1],this.positions[i+2]-this.targets[i+2]),l=this.plasticMode?Math.hypot(this.memory[i]-this.plasticMemory[i],this.memory[i+1]-this.plasticMemory[i+1],this.memory[i+2]-this.plasticMemory[i+2]):Math.hypot(this.memory[i],this.memory[i+1],this.memory[i+2]);t=Math.max(t,s,l)}return t}}class $3{constructor(){this.accumulator=0,this.droppedSeconds=0}advance(t,i){if(!Number.isFinite(t)||t<0)return 0;if(t>.25)return this.accumulator=0,this.droppedSeconds+=t,0;this.accumulator+=t;let s=0;for(;this.accumulator+1e-10>=Qs&&s<8;)i(),this.accumulator-=Qs,s+=1;return this.accumulator>=Qs&&(this.droppedSeconds+=this.accumulator,this.accumulator=0),s}pause(){this.accumulator=0}}function t2(){const o=document.createElement("canvas");o.width=1024,o.height=1024;const t=o.getContext("2d"),i=t.createRadialGradient(512,512,40,512,512,500);i.addColorStop(0,"#ffffff"),i.addColorStop(.72,"#f4f6fa"),i.addColorStop(1,"#e8edf5"),t.fillStyle=i,t.fillRect(0,0,1024,1024),t.strokeStyle="rgba(120, 134, 160, 0.16)",t.lineWidth=2;for(const l of[160,290,410,492])t.beginPath(),t.arc(512,512,l,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(120, 134, 160, 0.1)",t.lineWidth=1.5,t.beginPath(),t.moveTo(512,24),t.lineTo(512,1e3),t.moveTo(24,512),t.lineTo(1e3,512),t.stroke();const s=new Il(o);return s.colorSpace=jn,s}class e2{constructor(t,i,s="crispy",l=()=>{}){this.canvas=t,this.onState=l,this.soundFeedback=void 0,this.onCrack=void 0,this.onMergedChange=void 0,this.disposed=!1,this.environment=void 0,this.clayBumpTexture=void 0,this.surfaceFX=void 0,this.crispyShell=void 0,this.clock=new $3,this.raycaster=new Z1,this.angle=.38,this.isDark=!1,this.item=i,this.mode=s,this.spec={...yE,color:i.color},this.held=!1,this.keyboard=!1,this.pressStart=0,this.startY=0,this.currentY=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.pointerNormal=[0,1,0],this.targetNormal=[0,1,0],this.haloEmbedding=null,this.pointer={active:!1,pressure:0},this.scene=new ox,this.camera=new Ui(36,1,.1,40),this.body=new zS(this.spec,i.shape),this.body.setPlasticMode(s==="crispy"),this.surface=IS(this.body.cage,30),this.geometry=this.makeGeometry(),this.visibleProbe=FS(this.surface,ys.logicalPoint),this.renderer=new V3({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Al,this.renderer.outputColorSpace=jn,this.renderer.toneMapping=Zp,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.mesh=new rn(this.geometry,new Hp({color:this.spec.color,roughness:wl(this.spec).roughness,metalness:0})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.addLightsAndFloor(),this.rebuildCrispyShell(),this.rebuildSurfaceFX(),this.updateMaterial(),this.updateCamera(),this.refreshSurface(0)}addLightsAndFloor(){this.scene.add(new X1("#fff9f1","#8594b3",1.05));const t=new Jd("#fff5e8",3);t.position.set(-3.8,4.8,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-4,t.shadow.camera.right=4,t.shadow.camera.top=4,t.shadow.camera.bottom=-4,t.shadow.bias=-2e-4,t.shadow.normalBias=.02,t.shadow.radius=3,this.scene.add(t);const i=new Jd("#e5eeff",.65);i.position.set(3,2.5,4),this.scene.add(i);const s=new Jd("#ece8ff",.9);s.position.set(1,4,-4),this.scene.add(s),this.shadowFloor=new rn(new mo(200,200),new O1({color:"#324c83",opacity:.1})),this.shadowFloor.rotation.x=-Math.PI/2,this.shadowFloor.receiveShadow=!0,this.scene.add(this.shadowFloor);const l=document.createElement("canvas");l.width=128,l.height=128;const c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(49,68,113,.22)"),h.addColorStop(.5,"rgba(49,68,113,.12)"),h.addColorStop(1,"rgba(49,68,113,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);const d=new Il(l);this.contactShadow=new rn(new mo(3.5,3.5),new Xc({map:d,transparent:!0,depthWrite:!1})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.scene.add(this.contactShadow),this.glassPlinth=new rn(new om(3,64),new kc({map:t2(),roughness:.92})),this.glassPlinth.rotation.x=-Math.PI/2,this.glassPlinth.position.y=.018,this.glassPlinth.visible=!1,this.glassPlinth.receiveShadow=!0,this.scene.add(this.glassPlinth),this.halo=new rn(new um(.18,.19,48,1,Math.PI*.15,Math.PI*1.7),new Xc({color:"#ffffff",transparent:!0,opacity:.55,side:Wi,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=3,this.scene.add(this.halo)}makeGeometry(){const t=new ti;t.setAttribute("position",new Nn(this.surface.rest.slice(),3));const i=new Float32Array(this.surface.rest.length).fill(1);t.setAttribute("color",new Nn(i,3));const s=this.surface.rest.length/3,l=new Float32Array(s*2);for(let c=0;c<s;c+=1){const h=this.surface.logical[c*3],d=this.surface.logical[c*3+1],p=this.surface.logical[c*3+2];l[c*2]=(Math.atan2(p,h)/(2*Math.PI)+.5)*4,l[c*2+1]=(d+1)/2*4}return t.setAttribute("uv",new Nn(l,2)),t.setIndex(new Nn(this.surface.indices,1)),t.computeVertexNormals(),this.referenceNormals=t.getAttribute("normal").array.slice(),t.computeBoundingSphere(),t}ensureClayBumpTexture(){if(this.clayBumpTexture)return this.clayBumpTexture;const t=document.createElement("canvas");t.width=256,t.height=256;const i=t.getContext("2d"),s=i.createImageData(256,256);let l=7919;for(let h=0;h<s.data.length;h+=4){l=l*1664525+1013904223>>>0;const d=105+(l>>>24)*.45;s.data[h]=d,s.data[h+1]=d,s.data[h+2]=d,s.data[h+3]=255}i.putImageData(s,0,0);const c=new Il(t);return c.wrapS=Ul,c.wrapT=Ul,this.clayBumpTexture=c,c}updateCamera(){const t=this.body.cage.radii[1]*.95;this.camera.position.set(Math.sin(this.angle)*5.3,t+(4.3-t),Math.cos(this.angle)*5.3),this.camera.lookAt(0,t,0),this.camera.updateMatrixWorld()}resize(t,i){!t||!i||(this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.updateCamera())}setTheme(t){this.isDark=t,this.shadowFloor.material.opacity=t?.28:.1,this.contactShadow.material.opacity=t?.45:1}setItemAndMode(t,i){const s=this.item.shape!==t.shape,l=this.mode!==i,c=s||this.item.hasFace!==t.hasFace||l;this.item=t,this.mode=i,this.spec={...this.spec,color:t.color},s?this.rebuildBody():(this.body.setMaterial(this.spec),this.body.setPlasticMode(i==="crispy"),l&&(this.body.reset(),this.rebuildCrispyShell()),c&&this.rebuildSurfaceFX()),this.updateMaterial(),this.refreshSurface(0)}rebuildBody(){const t=new zS(this.spec,this.item.shape);t.setPlasticMode(this.mode==="crispy");const i=IS(t.cage,30),s=this.geometry;this.pointerUp(),this.body=t,this.surface=i,this.geometry=this.makeGeometry(),this.mesh.geometry=this.geometry,s.dispose(),this.clock.pause(),this.visibleProbe=FS(this.surface,ys.logicalPoint),this.updateCamera(),this.rebuildCrispyShell(),this.rebuildSurfaceFX()}rebuildCrispyShell(){this.crispyShell&&(this.scene.remove(this.crispyShell.group),this.crispyShell.dispose(),this.crispyShell=void 0),this.mode==="crispy"&&(this.crispyShell=new W3(this.surface,this.item.crispyShellColor??this.item.color,this.item.crispyDoughColor??"#d6f5ff",this.item.crispyFractureColor),this.scene.add(this.crispyShell.group))}rebuildSurfaceFX(){this.surfaceFX&&(this.scene.remove(this.surfaceFX.group),this.surfaceFX.dispose(),this.surfaceFX=void 0),this.mode!=="crispy"&&(this.surfaceFX=new J3(this.surface,{hasFace:this.item.hasFace,mode:this.mode}),this.scene.add(this.surfaceFX.group),this.surfaceFX.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array))}updateMaterial(){const t=this.mesh.material,i=this.mode==="crispy",s=this.mode==="glass",l=this.mode==="sparkle";if(i)this.mesh.receiveShadow=!1,t.color.set("#ffffff"),t.vertexColors=!0,t.emissive.set(this.item.crispyDoughColor??"#d6f5ff"),t.emissiveIntensity=.16,t.roughness=.9,t.bumpMap=this.ensureClayBumpTexture(),t.bumpScale=.014,t.transmission=0,t.clearcoat=0,t.clearcoatRoughness=.8,t.envMap=null,t.envMapIntensity=.18,t.attenuationDistance=1/0;else{if(this.mesh.receiveShadow=!0,t.vertexColors=!1,t.emissive.set("#000000"),t.emissiveIntensity=0,t.bumpMap=null,t.color.set(this.spec.color),t.roughness=s?.09:l?.4:wl(this.spec).roughness,t.transmission=s?.91:0,t.ior=1.38,t.thickness=.9,t.attenuationColor.set(this.spec.color),t.attenuationDistance=s?2.8:1/0,t.clearcoat=s?1:l?.35:0,t.clearcoatRoughness=.12,t.envMapIntensity=s?1.1:.25,s&&!this.environment){const c=new Fl(this.renderer),h=new X3;this.environment=c.fromScene(h,.04),h.dispose(),c.dispose()}t.envMap=s?this.environment.texture:null}t.needsUpdate=!0,this.glassPlinth.visible=s}rotate(){this.pointerUp(),this.angle+=Math.PI/2,this.updateCamera()}reset(){this.pointerUp(),this.body.reset(),this.crispyShell?.reset(),this.clock.pause(),this.refreshSurface(0),this.onState("idle")}hit(t,i){const s=this.canvas.getBoundingClientRect();this.raycaster.setFromCamera(new Se((t-s.left)/Math.max(s.width,1)*2-1,1-(i-s.top)/Math.max(s.height,1)*2),this.camera);const l=this.raycaster.intersectObject(this.mesh,!1)[0];if(!l?.face)return null;const c=this.geometry.getAttribute("position"),{a:h,b:d,c:p}=l.face,m=new it().fromBufferAttribute(c,h),S=new it().fromBufferAttribute(c,d),g=new it().fromBufferAttribute(c,p),v=Li.getBarycoord(l.point,m,S,g,new it);if(!v)return null;const y=[0,0,0];for(let M=0;M<3;M+=1)y[M]=this.surface.rest[h*3+M]*v.x+this.surface.rest[d*3+M]*v.y+this.surface.rest[p*3+M]*v.z;const T=new Nn(this.referenceNormals,3),N=new it().fromBufferAttribute(T,h).multiplyScalar(v.x).addScaledVector(new it().fromBufferAttribute(T,d),v.y).addScaledVector(new it().fromBufferAttribute(T,p),v.z).normalize();return{ref:y,normal:N.toArray(),world:l.point.clone(),embedding:{nodes:[h,d,p],weights:[v.x,v.y,v.z]}}}moveHalo(t,i){this.halo.visible=!0;const s=this.crispyShell?.072:.022;this.halo.position.copy(t).addScaledVector(new it(...i),s),this.halo.quaternion.setFromUnitVectors(new it(0,0,1),new it(...i))}pointerDown(t,i){const s=this.hit(t,i);return s?(this.held=!0,this.keyboard=!1,this.pointer.active=!0,this.pressStart=this.body.time,this.startY=i,this.currentY=i,this.pointerPoint=s.ref,this.lastHitWorld=s.world.clone(),this.dragTangent=[0,0,0],this.pointerNormal=s.normal,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,s.normal),this.onState("pressing"),!0):!1}pointerMove(t,i){if(!this.held||this.keyboard)return;this.currentY=i;const s=this.hit(t,i);if(s){if(this.lastHitWorld){const l=s.world.x-this.lastHitWorld.x,c=s.world.y-this.lastHitWorld.y,h=s.world.z-this.lastHitWorld.z,d=this.pointerNormal,p=l*d[0]+c*d[1]+h*d[2],m=Math.max(-.5,Math.min(.5,(l-p*d[0])*6)),S=Math.max(-.5,Math.min(.5,(c-p*d[1])*6)),g=Math.max(-.5,Math.min(.5,(h-p*d[2])*6));this.dragTangent=[this.dragTangent[0]*.45+m*.55,this.dragTangent[1]*.45+S*.55,this.dragTangent[2]*.45+g*.55]}this.lastHitWorld=s.world.clone(),this.pointerPoint=s.ref,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,this.pointerNormal)}}beginStandardPress(){this.held=!0,this.keyboard=!0,this.pointer.active=!0,this.pressStart=this.body.time,this.haloEmbedding=this.visibleProbe,this.onState("pressing")}pointerUp(){this.held=!1,this.keyboard=!1,this.pointer.active=!1,this.pointer.pressure=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.body.setContact(null),this.halo.visible=!1,this.haloEmbedding=null,this.onState("released")}refreshSurface(t=1/60){const i=this.geometry.getAttribute("position");K3(this.body.cage,this.body.positions,this.surface,i.array),i.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere();const s=this.geometry.getAttribute("normal").array,l=this.geometry.getAttribute("color");this.crispyShell&&(this.crispyShell.update(i.array,s,l.array,t),l.needsUpdate=!0),this.surfaceFX?.update(i.array,s)}update(t){const i=Number.isFinite(t)?Math.min(.05,Math.max(0,t)):Qs,s=this.held||this.body.maxDisplacement()>1e-5;let l=0;s?(this.clock.advance(t,()=>{if(this.held){const h=this.body.time-this.pressStart;if(this.keyboard)this.body.setContact(j3(this.body.cage,h));else if(this.pointerPoint){const d=1-Math.exp(-Qs/.12),p=this.pointerNormal.map((S,g)=>S+(this.targetNormal[g]-S)*d),m=Math.hypot(...p)||1;this.pointerNormal=p.map(S=>S/m),this.body.setContact({point:this.pointerPoint,normal:this.pointerNormal,tangent:this.dragTangent,intensity:Ux(h,(this.currentY-this.startY)/220),sustain:Nx(h)})}}if(this.dragTangent[0]*=.92,this.dragTangent[1]*=.92,this.dragTangent[2]*=.92,this.body.step(),this.crispyShell&&this.body.contact){const h=this.crispyShell.applyContact(this.body.contact.point,this.body.contact.normal,this.body.contact.intensity,Qs,this.dragTangent);l+=h.newlyCrackedCount,this.onMergedChange?.(h.mergedRatio)}}),this.refreshSurface(i)):this.clock.pause(),!s&&this.crispyShell&&this.crispyShell.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array,null,i),l>0&&this.onCrack?.(l);const c=this.body.contact?.intensity??0;if(this.pointer.pressure=c,this.soundFeedback?.(c),this.haloEmbedding){const h=new it,d=new it,p=this.geometry.getAttribute("position"),m=this.geometry.getAttribute("normal");for(let S=0;S<3;S+=1)h.addScaledVector(new it().fromBufferAttribute(p,this.haloEmbedding.nodes[S]),this.haloEmbedding.weights[S]),d.addScaledVector(new it().fromBufferAttribute(m,this.haloEmbedding.nodes[S]),this.haloEmbedding.weights[S]);this.moveHalo(h,d.normalize().toArray())}this.renderer.render(this.scene,this.camera),!this.held&&this.body.maxDisplacement()<.009&&this.onState("idle")}dispose(){this.disposed=!0,this.crispyShell?.dispose(),this.clayBumpTexture?.dispose(),this.surfaceFX?.dispose(),this.environment?.dispose(),this.shadowFloor.geometry.dispose(),this.shadowFloor.material.dispose(),this.contactShadow.geometry.dispose(),this.contactShadow.material.map?.dispose(),this.contactShadow.material.dispose(),this.glassPlinth.geometry.dispose(),this.glassPlinth.material.map?.dispose(),this.glassPlinth.material.dispose(),this.halo.geometry.dispose(),this.halo.material.dispose(),this.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}function n2({id:o}){return o==="sugar-cube"?he.jsxs("svg",{viewBox:"0 0 64 44","aria-hidden":"true",className:"shape-thumbnail",children:[he.jsx("rect",{x:"14",y:"8",width:"36",height:"28",rx:"9",fill:"#5ccae2"}),he.jsx("rect",{x:"19",y:"12",width:"16",height:"7",rx:"3.5",fill:"#d8f7ff",opacity:"0.72"}),he.jsx("path",{d:"M36 16 L41 24 L34 31",fill:"none",stroke:"#eefcff",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]}):o==="berry-drop"?he.jsxs("svg",{viewBox:"0 0 64 44","aria-hidden":"true",className:"shape-thumbnail",children:[he.jsx("path",{d:"M32 4 C24 14 16 21 16 29 C16 36.5 23 41 32 41 C41 41 48 36.5 48 29 C48 21 40 14 32 4 Z",fill:"#f27a96"}),he.jsx("path",{d:"M24 23 C22 28 24 33 28 34",fill:"none",stroke:"#ffe5ed",strokeWidth:"3",strokeLinecap:"round"}),he.jsx("circle",{cx:"38",cy:"24",r:"2.2",fill:"#fff4f8"})]}):o==="cheese-wedge"?he.jsxs("svg",{viewBox:"0 0 64 44","aria-hidden":"true",className:"shape-thumbnail",children:[he.jsx("path",{d:"M10 34 L34 9 L54 22 L54 36 L10 36 Z",fill:"#ef9e24"}),he.jsx("path",{d:"M10 23 L34 9 L54 22 L32 27 Z",fill:"#ffdf7d"}),he.jsx("circle",{cx:"23",cy:"30",r:"3.4",fill:"#c97b14"}),he.jsx("circle",{cx:"42",cy:"31",r:"4",fill:"#c97b14"})]}):he.jsxs("svg",{viewBox:"0 0 64 44","aria-hidden":"true",className:"shape-thumbnail",children:[he.jsx("ellipse",{cx:"32",cy:"24",rx:"22",ry:"15",fill:"#9c7ef0"}),he.jsx("ellipse",{cx:"26",cy:"17",rx:"10",ry:"4.5",fill:"#ede4ff",opacity:"0.55"}),he.jsx("circle",{cx:"25",cy:"24",r:"2",fill:"#2e233b"}),he.jsx("circle",{cx:"39",cy:"24",r:"2",fill:"#2e233b"}),he.jsx("path",{d:"M29 27 Q32 30.5 35 27",fill:"none",stroke:"#2e233b",strokeWidth:"1.8",strokeLinecap:"round"})]})}function El({name:o}){const t={moon:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",sun:"M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",volume:"M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",mute:"M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",fullscreen:"M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",reset:"M4 10a8 8 0 1 1 2 7M4 4v6h6",rotate:"M19 9c-1-3-13-3-14 0s12 6 14 2M16 7l3 2-3 3M5 15v2c0 4 14 4 14 0v-2"};return he.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:he.jsx("path",{d:t[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}function i2(){const[o,t]=Sn.useState(rc[0].id),[i,s]=Sn.useState("crispy"),[l,c]=Sn.useState("idle"),[h,d]=Sn.useState(!1),[p,m]=Sn.useState(!0),S=Sn.useRef(null),g=Sn.useRef(null),v=Sn.useRef(null),y=Sn.useRef(null),T=Sn.useRef(p),N=Sn.useRef(!1),M=Sn.useRef(null),_=rc.find(F=>F.id===o)??rc[0];Sn.useEffect(()=>{T.current=p,y.current&&(p||(y.current.disable(),v.current&&(v.current.soundFeedback=void 0,v.current.onCrack=void 0)))},[p]);const b=Sn.useCallback(async()=>{if(!T.current)return;y.current||(y.current=new EE);const F=y.current;F.setMode(i),F.resume(),F.enabled?v.current&&!v.current.soundFeedback&&(v.current.soundFeedback=Y=>F.update(Y),v.current.onCrack=Y=>F.triggerCrack(Y),v.current.onMergedChange=Y=>F.setMergedRatio(Y)):await F.enable()&&v.current&&(v.current.soundFeedback=tt=>F.update(tt),v.current.onCrack=tt=>F.triggerCrack(tt),v.current.onMergedChange=tt=>F.setMergedRatio(tt))},[i]),P=F=>{F.button!==0||(b(),!v.current?.pointerDown(F.clientX,F.clientY))||(M.current=F.pointerId,F.currentTarget.setPointerCapture(F.pointerId),N.current=!0)},A=F=>{!N.current||M.current!==F.pointerId||v.current?.pointerMove(F.clientX,F.clientY)},L=F=>{M.current===F.pointerId&&(M.current=null,N.current=!1,v.current?.pointerUp())},O=F=>{(F.key===" "||F.key==="Enter")&&!F.repeat&&!N.current?(F.preventDefault(),b(),N.current=!0,v.current?.beginStandardPress()):F.key==="Escape"&&v.current?.reset()},E=F=>{(F.key===" "||F.key==="Enter")&&(F.preventDefault(),N.current=!1,v.current?.pointerUp())},w=Sn.useCallback(()=>{N.current=!1,M.current=null,v.current?.reset()},[]),V=Sn.useCallback(()=>{v.current?.rotate()},[]),B=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return Sn.useEffect(()=>{const F=g.current,Y=S.current;if(!F||!Y)return;const tt=new e2(F,_,i,c);tt.setTheme(h),v.current=tt;const H=()=>{const ut=Y.getBoundingClientRect();tt.resize(ut.width,ut.height)},J=new ResizeObserver(H);J.observe(Y),H();let q,X=performance.now();const ct=ut=>{const xt=(ut-X)/1e3;X=ut,tt.update(xt),q=requestAnimationFrame(ct)};q=requestAnimationFrame(ct);const et=()=>{document.hidden&&(y.current?.quiet(),tt.pointerUp())};return document.addEventListener("visibilitychange",et),()=>{cancelAnimationFrame(q),J.disconnect(),document.removeEventListener("visibilitychange",et),y.current?.quiet(),tt.dispose(),v.current===tt&&(v.current=null)}},[]),Sn.useEffect(()=>{v.current?.setItemAndMode(_,i),y.current?.setMode(i)},[_,i]),Sn.useEffect(()=>{v.current?.setTheme(h)},[h]),he.jsxs("main",{className:`app-shell ${h?"is-dark":""}`,children:[he.jsx("section",{ref:S,className:`stage-shell status-${l}`,children:he.jsx("canvas",{ref:g,className:"stage-surface simulation-canvas",role:"application",tabIndex:"0","aria-label":`${_.name} (${i}) — 按住或拖动捏捏`,onPointerDown:P,onPointerMove:A,onPointerUp:L,onPointerCancel:L,onKeyDown:O,onKeyUp:E})}),he.jsxs("nav",{className:"options-bar","aria-label":"造型与材质选择",children:[he.jsx("div",{className:"shape-picker",role:"group","aria-label":"选择造型",children:rc.map(F=>he.jsxs("button",{className:`shape-option ${F.id===o?"is-selected":""}`,type:"button",onClick:()=>t(F.id),title:F.note,"aria-pressed":F.id===o,children:[he.jsx(n2,{id:F.id}),he.jsx("span",{className:"shape-name",children:F.name})]},F.id))}),he.jsx("div",{className:"finish-picker",role:"group","aria-label":"选择材质形态",children:ME.map(F=>he.jsx("button",{type:"button",className:`finish-option ${i===F.id?"is-selected":""}`,onClick:()=>s(F.id),"aria-pressed":i===F.id,children:F.label},F.id))}),he.jsxs("div",{className:"option-actions",children:[he.jsx("button",{className:"icon-button",type:"button",onClick:V,"aria-label":"旋转视角",title:"旋转",children:he.jsx(El,{name:"rotate"})}),he.jsx("button",{className:"icon-button",type:"button",onClick:()=>d(F=>!F),"aria-label":"切换明暗主题","aria-pressed":h,title:"主题",children:he.jsx(El,{name:h?"sun":"moon"})}),he.jsx("button",{className:"icon-button",type:"button",onClick:()=>m(F=>!F),"aria-label":"切换音效","aria-pressed":p,title:"音效",children:he.jsx(El,{name:p?"volume":"mute"})}),he.jsx("button",{className:"icon-button",type:"button",onClick:w,"aria-label":"复原造型",title:"复原",children:he.jsx(El,{name:"reset"})}),he.jsx("button",{className:"icon-button",type:"button",onClick:B,"aria-label":"全屏显示",title:"全屏",children:he.jsx(El,{name:"fullscreen"})})]})]})]})}xE.createRoot(document.getElementById("root")).render(he.jsx(Sn.StrictMode,{children:he.jsx(i2,{})}));
