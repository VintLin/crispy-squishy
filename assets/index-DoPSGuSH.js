(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var pd={exports:{}},fl={};var _v;function sE(){if(_v)return fl;_v=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return fl.Fragment=e,fl.jsx=i,fl.jsxs=i,fl}var vv;function rE(){return vv||(vv=1,pd.exports=sE()),pd.exports}var ue=rE(),md={exports:{}},re={};var Sv;function oE(){if(Sv)return re;Sv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function C(U,J,St){this.props=U,this.context=J,this.refs=M,this.updater=St||D}C.prototype.isReactComponent={},C.prototype.setState=function(U,J){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,J,"setState")},C.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function I(){}I.prototype=C.prototype;function N(U,J,St){this.props=U,this.context=J,this.refs=M,this.updater=St||D}var L=N.prototype=new I;L.constructor=N,S(L,C.prototype),L.isPureReactComponent=!0;var O=Array.isArray;function E(){}var w={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function H(U,J,St){var yt=St.ref;return{$$typeof:o,type:U,key:J,ref:yt!==void 0?yt:null,props:St}}function F(U,J){return H(U.type,J,U.props)}function j(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function lt(U){var J={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(St){return J[St]})}var G=/\/+/g;function $(U,J){return typeof U=="object"&&U!==null&&U.key!=null?lt(""+U.key):J.toString(36)}function Y(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(E,E):(U.status="pending",U.then(function(J){U.status==="pending"&&(U.status="fulfilled",U.value=J)},function(J){U.status==="pending"&&(U.status="rejected",U.reason=J)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function k(U,J,St,yt,Et){var zt=typeof U;(zt==="undefined"||zt==="boolean")&&(U=null);var te=!1;if(U===null)te=!0;else switch(zt){case"bigint":case"string":case"number":te=!0;break;case"object":switch(U.$$typeof){case o:case e:te=!0;break;case x:return te=U._init,k(te(U._payload),J,St,yt,Et)}}if(te)return Et=Et(U),te=yt===""?"."+$(U,0):yt,O(Et)?(St="",te!=null&&(St=te.replace(G,"$&/")+"/"),k(Et,J,St,"",function(Me){return Me})):Et!=null&&(j(Et)&&(Et=F(Et,St+(Et.key==null||U&&U.key===Et.key?"":(""+Et.key).replace(G,"$&/")+"/")+te)),J.push(Et)),1;te=0;var Mt=yt===""?".":yt+":";if(O(U))for(var Ht=0;Ht<U.length;Ht++)yt=U[Ht],zt=Mt+$(yt,Ht),te+=k(yt,J,St,zt,Et);else if(Ht=T(U),typeof Ht=="function")for(U=Ht.call(U),Ht=0;!(yt=U.next()).done;)yt=yt.value,zt=Mt+$(yt,Ht++),te+=k(yt,J,St,zt,Et);else if(zt==="object"){if(typeof U.then=="function")return k(Y(U),J,St,yt,Et);throw J=String(U),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return te}function ft(U,J,St){if(U==null)return U;var yt=[],Et=0;return k(U,yt,"","",function(zt){return J.call(St,zt,Et++)}),yt}function it(U){if(U._status===-1){var J=U._result,St=J();St.then(function(yt){(U._status===0||U._status===-1)&&(U._status=1,U._result=yt,St.status===void 0&&(St.status="fulfilled",St.value=yt))},function(yt){(U._status===0||U._status===-1)&&(U._status=2,U._result=yt,St.status===void 0&&(St.status="rejected",St.reason=yt))}),U._status===-1&&(U._status=0,U._result=St)}if(U._status===1)return U._result.default;throw U._result}var ut=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function xt(U){var J=w.T,St={};St.types=J!==null?J.types:null,w.T=St;try{var yt=U(),Et=w.S;Et!==null&&Et(St,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(E,ut)}catch(zt){ut(zt)}finally{J!==null&&St.types!==null&&(J.types=St.types),w.T=J}}function Vt(U){var J=w.T;if(J!==null){var St=J.types;St===null?J.types=[U]:St.indexOf(U)===-1&&St.push(U)}else xt(Vt.bind(null,U))}var $t={map:ft,forEach:function(U,J,St){ft(U,function(){J.apply(this,arguments)},St)},count:function(U){var J=0;return ft(U,function(){J++}),J},toArray:function(U){return ft(U,function(J){return J})||[]},only:function(U){if(!j(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return re.Activity=g,re.Children=$t,re.Component=C,re.Fragment=i,re.Profiler=l,re.PureComponent=N,re.StrictMode=s,re.Suspense=m,re.ViewTransition=_,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,re.__COMPILER_RUNTIME={__proto__:null,c:function(U){return w.H.useMemoCache(U)}},re.addTransitionType=Vt,re.cache=function(U){return function(){return U.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(U,J,St){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var yt=S({},U.props),Et=U.key;if(J!=null)for(zt in J.key!==void 0&&(Et=""+J.key),J)!W.call(J,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&J.ref===void 0||(yt[zt]=J[zt]);var zt=arguments.length-2;if(zt===1)yt.children=St;else if(1<zt){for(var te=Array(zt),Mt=0;Mt<zt;Mt++)te[Mt]=arguments[Mt+2];yt.children=te}return H(U.type,Et,yt)},re.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},re.createElement=function(U,J,St){var yt,Et={},zt=null;if(J!=null)for(yt in J.key!==void 0&&(zt=""+J.key),J)W.call(J,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=J[yt]);var te=arguments.length-2;if(te===1)Et.children=St;else if(1<te){for(var Mt=Array(te),Ht=0;Ht<te;Ht++)Mt[Ht]=arguments[Ht+2];Et.children=Mt}if(U&&U.defaultProps)for(yt in te=U.defaultProps,te)Et[yt]===void 0&&(Et[yt]=te[yt]);return H(U,zt,Et)},re.createRef=function(){return{current:null}},re.forwardRef=function(U){return{$$typeof:d,render:U}},re.isValidElement=j,re.lazy=function(U){return{$$typeof:x,_payload:{_status:-1,_result:U},_init:it}},re.memo=function(U,J){return{$$typeof:p,type:U,compare:J===void 0?null:J}},re.startTransition=xt,re.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},re.use=function(U){return w.H.use(U)},re.useActionState=function(U,J,St){return w.H.useActionState(U,J,St)},re.useCallback=function(U,J){return w.H.useCallback(U,J)},re.useContext=function(U){return w.H.useContext(U)},re.useDebugValue=function(){},re.useDeferredValue=function(U,J){return w.H.useDeferredValue(U,J)},re.useEffect=function(U,J){return w.H.useEffect(U,J)},re.useEffectEvent=function(U){return w.H.useEffectEvent(U)},re.useId=function(){return w.H.useId()},re.useImperativeHandle=function(U,J,St){return w.H.useImperativeHandle(U,J,St)},re.useInsertionEffect=function(U,J){return w.H.useInsertionEffect(U,J)},re.useLayoutEffect=function(U,J){return w.H.useLayoutEffect(U,J)},re.useMemo=function(U,J){return w.H.useMemo(U,J)},re.useOptimistic=function(U,J){return w.H.useOptimistic(U,J)},re.useReducer=function(U,J,St){return w.H.useReducer(U,J,St)},re.useRef=function(U){return w.H.useRef(U)},re.useState=function(U){return w.H.useState(U)},re.useSyncExternalStore=function(U,J,St){return w.H.useSyncExternalStore(U,J,St)},re.useTransition=function(){return w.H.useTransition()},re.version="19.3.1",re}var xv;function Xp(){return xv||(xv=1,md.exports=oE()),md.exports}var Sn=Xp(),gd={exports:{}},hl={},_d={exports:{}},vd={};var Mv;function lE(){return Mv||(Mv=1,(function(o){function e(Y,k){var ft=Y.length;Y.push(k);t:for(;0<ft;){var it=ft-1>>>1,ut=Y[it];if(0<l(ut,k))Y[it]=k,Y[ft]=ut,ft=it;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var k=Y[0],ft=Y.pop();if(ft!==k){Y[0]=ft;t:for(var it=0,ut=Y.length,xt=ut>>>1;it<xt;){var Vt=2*(it+1)-1,$t=Y[Vt],U=Vt+1,J=Y[U];if(0>l($t,ft))U<ut&&0>l(J,$t)?(Y[it]=J,Y[U]=ft,it=U):(Y[it]=$t,Y[Vt]=ft,it=Vt);else if(U<ut&&0>l(J,ft))Y[it]=J,Y[U]=ft,it=U;else break t}}return k}function l(Y,k){var ft=Y.sortIndex-k.sortIndex;return ft!==0?ft:Y.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],x=1,g=null,_=3,y=!1,T=!1,D=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function N(Y){for(var k=i(p);k!==null;){if(k.callback===null)s(p);else if(k.startTime<=Y)s(p),k.sortIndex=k.expirationTime,e(m,k);else break;k=i(p)}}function L(Y){if(D=!1,N(Y),!T)if(i(m)!==null)T=!0,O||(O=!0,j());else{var k=i(p);k!==null&&$(L,k.startTime-Y)}}var O=!1,E=-1,w=5,W=-1;function H(){return S?!0:!(o.unstable_now()-W<w)}function F(){if(S=!1,O){var Y=o.unstable_now();W=Y;var k=!0;try{t:{T=!1,D&&(D=!1,C(E),E=-1),y=!0;var ft=_;try{e:{for(N(Y),g=i(m);g!==null&&!(g.expirationTime>Y&&H());){var it=g.callback;if(typeof it=="function"){g.callback=null,_=g.priorityLevel;var ut=it(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof ut=="function"){g.callback=ut,N(Y),k=!0;break e}g===i(m)&&s(m),N(Y)}else s(m);g=i(m)}if(g!==null)k=!0;else{var xt=i(p);xt!==null&&$(L,xt.startTime-Y),k=!1}}break t}finally{g=null,_=ft,y=!1}k=void 0}}finally{k?j():O=!1}}}var j;if(typeof I=="function")j=function(){I(F)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,G=lt.port2;lt.port1.onmessage=F,j=function(){G.postMessage(null)}}else j=function(){M(F,0)};function $(Y,k){E=M(function(){Y(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(Y){switch(_){case 1:case 2:case 3:var k=3;break;default:k=_}var ft=_;_=k;try{return Y()}finally{_=ft}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Y,k){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ft=_;_=Y;try{return k()}finally{_=ft}},o.unstable_scheduleCallback=function(Y,k,ft){var it=o.unstable_now();switch(typeof ft=="object"&&ft!==null?(ft=ft.delay,ft=typeof ft=="number"&&0<ft?it+ft:it):ft=it,Y){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=ft+ut,Y={id:x++,callback:k,priorityLevel:Y,startTime:ft,expirationTime:ut,sortIndex:-1},ft>it?(Y.sortIndex=ft,e(p,Y),i(m)===null&&Y===i(p)&&(D?(C(E),E=-1):D=!0,$(L,ft-it))):(Y.sortIndex=ut,e(m,Y),T||y||(T=!0,O||(O=!0,j()))),Y},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(Y){var k=_;return function(){var ft=_;_=k;try{return Y.apply(this,arguments)}finally{_=ft}}}})(vd)),vd}var yv;function uE(){return yv||(yv=1,_d.exports=lE()),_d.exports}var Sd={exports:{}},Bn={};var Ev;function cE(){if(Ev)return Bn;Ev=1;var o=Xp();function e(x){var g="https://react.dev/errors/"+x;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+x+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(x,g,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:x,containerInfo:g,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(x,g){if(x==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(x){return{$$typeof:f,_reason:x}},Bn.createPortal=function(x,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(x,g,null,_)},Bn.flushSync=function(x){var g=m.T,_=s.p;try{if(m.T=null,s.p=2,x)return x()}finally{m.T=g,s.p=_,s.d.f()}},Bn.preconnect=function(x,g){typeof x=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(x,g))},Bn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},Bn.preinit=function(x,g){if(typeof x=="string"&&g&&typeof g.as=="string"){var _=g.as,y=p(_,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(x,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:D}):_==="script"&&s.d.X(x,{crossOrigin:y,integrity:T,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Bn.preinitModule=function(x,g){if(typeof x=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=p(g.as,g.crossOrigin);s.d.M(x,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(x)},Bn.preload=function(x,g){if(typeof x=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,y=p(_,g.crossOrigin);s.d.L(x,_,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Bn.preloadModule=function(x,g){if(typeof x=="string")if(g){var _=p(g.as,g.crossOrigin);s.d.m(x,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(x)},Bn.requestFormReset=function(x){s.d.r(x)},Bn.unstable_batchedUpdates=function(x,g){return x(g)},Bn.useFormState=function(x,g,_){return m.H.useFormState(x,g,_)},Bn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var Tv;function fE(){if(Tv)return Sd.exports;Tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sd.exports=cE(),Sd.exports}var bv;function hE(){if(bv)return hl;bv=1;var o=uE(),e=Xp(),i=fE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return m(u),t;if(c===r)return m(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var v=!1,A=u.child;A;){if(A===a){v=!0,a=u,r=c;break}if(A===r){v=!0,r=u,a=c;break}A=A.sibling}if(!v){for(A=c.child;A;){if(A===a){v=!0,a=c,r=u;break}if(A===r){v=!0,r=c,a=u;break}A=A.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=_(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,C=null;function I(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function N(t,n,a){return t===a?(C=t,!1):t===n?(C!==null&&(M=t),!0):!1}function L(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var E=Object.assign,w=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),$=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ft=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),$t=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),St=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case lt:return"Profiler";case j:return"StrictMode";case k:return"Suspense";case ft:return"SuspenseList";case xt:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case H:return"Portal";case $:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case it:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case ut:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var te=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Me={pending:!1,data:null,method:null,action:null},ge=[],je=-1;function Ie(t){return{current:t}}function Ne(t){0>je||(t.current=ge[je],ge[je]=null,je--)}function ee(t,n){je++,ge[je]=t.current,t.current=n}var fn=Ie(null),$e=Ie(null),hn=Ie(null),Dn=Ie(null);function Nn(t,n){switch(ee(hn,n),ee($e,t),ee(fn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?A_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=A_(n),t=R_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ne(fn),ee(fn,t)}function q(){Ne(fn),Ne($e),Ne(hn)}function Hn(t){var n=t.memoizedState;n!==null&&(Gr._currentValue=n.memoizedState,ee(Dn,t)),n=fn.current;var a=R_(n,t.type);n!==a&&(ee($e,t),ee(fn,a))}function Be(t){$e.current===t&&(Ne(fn),Ne($e)),Dn.current===t&&(Ne(Dn),Gr._currentValue=Me)}var ke,Pt;function We(t){if(ke===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ke=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ke+t+Pt}var Jt=!1;function ae(t,n){if(!t||Jt)return"";Jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ft){var Z=Ft}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ft){Z=Ft}_t=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Ft){Z=Ft}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ft){if(Ft&&Z&&typeof Ft.stack=="string")return[Ft.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),v=c[0],A=c[1];if(v&&A){var B=v.split(`
`),Q=A.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===Q.length)for(r=B.length-1,u=Q.length-1;1<=r&&0<=u&&B[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==Q[u]){var ot=`
`+B[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=u);break}}}finally{Jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?We(a):""}function P(t,n){switch(t.tag){case 26:case 27:case 5:return We(t.type);case 16:return We("Lazy");case 13:return t.child!==n&&n!==null?We("Suspense Fallback"):We("Suspense");case 19:return We("SuspenseList");case 0:case 15:return ae(t.type,!1);case 11:return ae(t.type.render,!1);case 1:return ae(t.type,!0);case 31:return We("Activity");case 30:return We("ViewTransition");default:return""}}function b(t){try{var n="",a=null;do n+=P(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var et=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,vt=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Lt=o.unstable_requestPaint,ht=o.unstable_now,mt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,z=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Nt=o.unstable_IdlePriority,At=o.log,Ut=o.unstable_setDisableYieldValue,Kt=null,jt=null;function Tt(t){if(typeof At=="function"&&Ut(t),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(Kt,t)}catch{}}var kt=Math.clz32?Math.clz32:Le,ce=Math.log,Bt=Math.LN2;function Le(t){return t>>>=0,t===0?32:31-(ce(t)/Bt|0)|0}var en=256,oi=262144,Es=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function tr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~c,r!==0?u=Oi(r):(v&=A,v!==0?u=Oi(v):a||(a=A&~t,a!==0&&(u=Oi(a))))):(A=r&~c,A!==0?u=Oi(A):v!==0?u=Oi(v):a||(a=r&~t,a!==0&&(u=Oi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ia(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-kt(a),u=1<<r;n|=t[r],a&=~u}return n}function ha(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function er(){var t=Es;return Es<<=1,(Es&62914560)===0&&(Es=4194304),t}function nr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Fa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ir(t,n,a,r,u,c){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,B=t.expirationTimes,Q=t.hiddenUpdates;for(a=v&~a;0<a;){var ot=31-kt(a),_t=1<<ot;A[ot]=0,B[ot]=-1;var Z=Q[ot];if(Z!==null)for(Q[ot]=null,ot=0;ot<Z.length;ot++){var st=Z[ot];st!==null&&(st.lane&=-536870913)}a&=~_t}r!==0&&So(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(v&~n))}function So(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-kt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function xo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-kt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Ba(t,n){var a=n&-n;return a=(a&42)!==0?1:Mo(a),(a&(t.suspendedLanes|n))!==0?0:a}function Mo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ar(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function yo(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:cv(t.type))}function Bl(t,n){var a=Ht.p;try{return Ht.p=t,n()}finally{Ht.p=a}}var Pi=Math.random().toString(36).slice(2),xn="__reactFiber$"+Pi,Un="__reactProps$"+Pi,R="__reactContainer$"+Pi,V="__reactEvents$"+Pi,ct="__reactListeners$"+Pi,nt="__reactHandles$"+Pi,at="__reactResources$"+Pi,Rt="__reactMarker$"+Pi,Xt="__reactLoad$"+Pi;function Ct(t){delete t[xn],delete t[Un],delete t[ct],delete t[nt]}function It(t){var n;if(n=t[xn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[xn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=k_(t);t!==null;){if(a=t[xn])return a;t=k_(t)}return n}t=a,a=t.parentNode}return null}function qt(t){if(t=t[xn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ne(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function fe(t){var n=t[at];return n||(n=t[at]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ot(t){t[Rt]=!0}function ve(t){t[Xt]=void 0}var nn=new Set,ze={};function Re(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(ze[t]=n,t=0;t<n.length;t++)nn.add(n[t])}var Yt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},we={};function da(t){return et.call(we,t)?!0:et.call(bn,t)?!1:Yt.test(t)?we[t]=!0:(bn[t]=!0,!1)}var se=!1;function Ts(){var t=se;return se=!1,t}function li(t,n,a){if(da(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function xi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function he(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Oe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Je(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,c.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function on(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=Je(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var zl=/[\n"\\]/g;function yi(t){return t.replace(zl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function kc(t,n,a,r,u,c,v,A){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Oe(n)):t.value!==""+Oe(n)&&(t.value=""+Oe(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Wc(t,Oe(t.value)):Wc(t,Oe(n)):a!=null?Wc(t,Oe(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Oe(A):t.removeAttribute("name")}function mm(t,n,a,r,u,c,v,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){on(t);return}a=a!=null?""+Oe(a):"",n=n!=null?""+Oe(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),on(t)}function Wc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function sr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Oe(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function gm(t,n,a){if(n!=null&&(n=""+Oe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Oe(a):""}function _m(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(te(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Oe(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),on(t)}function rr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Rx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Rx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(vm(t,u,r),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&vm(t,c,n[c])}function qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hl(t){return wx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var Yc=null;function Zc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var or=null,lr=null;function xm(t){var n=qt(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(kc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Un]||null;if(!u)throw Error(s(90));kc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Mi(r)}break t;case"textarea":gm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&sr(t,!!a.multiple,n,!1)}}}var Kc=!1;function Mm(t,n,a){if(Kc)return t(n,a);Kc=!0;try{var r=t(n);return r}finally{if(Kc=!1,(or!==null||lr!==null)&&(Hu(),or&&(n=or,t=lr,lr=or=null,xm(n),t)))for(n=0;n<t.length;n++)xm(t[n])}}function Eo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qc=!1;if(pa)try{var To={};Object.defineProperty(To,"passive",{get:function(){Qc=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Qc=!1}var za=null,Jc=null,Gl=null;function ym(){if(Gl)return Gl;var t,n=Jc,a=n.length,r,u="value"in za?za.value:za.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===u[c-r];r++);return Gl=u.slice(t,1<r?1-r:void 0)}function Vl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Xl(){return!0}function Em(){return!1}function Wn(t){function n(a,r,u,c,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=v,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Xl:Em,this.isPropagationStopped=Em,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Xl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Xl)},persist:function(){},isPersistent:Xl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kl=Wn(Ha),bo=E({},Ha,{view:0,detail:0}),Dx=Wn(bo),jc,$c,Ao,Wl=E({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(jc=t.screenX-Ao.screenX,$c=t.screenY-Ao.screenY):$c=jc=0,Ao=t),jc)},movementY:function(t){return"movementY"in t?t.movementY:$c}}),Tm=Wn(Wl),Nx=E({},Wl,{dataTransfer:0}),Ux=Wn(Nx),Lx=E({},bo,{relatedTarget:0}),tf=Wn(Lx),Ox=E({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),Px=Wn(Ox),Ix=E({},Ha,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fx=Wn(Ix),Bx=E({},Ha,{data:0}),bm=Wn(Bx),zx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Gx[t])?!!n[t]:!1}function ef(){return Vx}var Xx=E({},bo,{key:function(t){if(t.key){var n=zx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Vl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Hx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(t){return t.type==="keypress"?Vl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Vl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kx=Wn(Xx),Wx=E({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=Wn(Wx),qx=E({},Ha,{submitter:0}),Yx=Wn(qx),Zx=E({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Kx=Wn(Zx),Qx=E({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jx=Wn(Qx),jx=E({},Wl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$x=Wn(jx),tM=E({},Ha,{newState:0,oldState:0,source:0}),eM=Wn(tM),nM=[9,13,27,32],nf=pa&&"CompositionEvent"in window,Ro=null;pa&&"documentMode"in document&&(Ro=document.documentMode);var iM=pa&&"TextEvent"in window&&!Ro,Rm=pa&&(!nf||Ro&&8<Ro&&11>=Ro),Cm=" ",wm=!1;function Dm(t,n){switch(t){case"keyup":return nM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ur=!1;function aM(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(wm=!0,Cm);case"textInput":return t=n.data,t===Cm&&wm?null:t;default:return null}}function sM(t,n){if(ur)return t==="compositionend"||!nf&&Dm(t,n)?(t=ym(),Gl=Jc=za=null,ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var rM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!rM[t.type]:n==="textarea"}function Lm(t,n,a,r){or?lr?lr.push(r):lr=[r]:or=r,n=qu(n,"onChange"),0<n.length&&(a=new kl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Co=null,wo=null;function oM(t){x_(t,0)}function ql(t){var n=ne(t);if(Mi(n))return t}function Om(t,n){if(t==="change")return n}var Pm=!1;if(pa){var af;if(pa){var sf="oninput"in document;if(!sf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),sf=typeof Im.oninput=="function"}af=sf}else af=!1;Pm=af&&(!document.documentMode||9<document.documentMode)}function Fm(){Co&&(Co.detachEvent("onpropertychange",Bm),wo=Co=null)}function Bm(t){if(t.propertyName==="value"&&ql(wo)){var n=[];Lm(n,wo,t,Zc(t)),Mm(oM,n)}}function lM(t,n,a){t==="focusin"?(Fm(),Co=n,wo=a,Co.attachEvent("onpropertychange",Bm)):t==="focusout"&&Fm()}function uM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ql(wo)}function cM(t,n){if(t==="click")return ql(n)}function fM(t,n){if(t==="input"||t==="change")return ql(n)}function hM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ui=typeof Object.is=="function"?Object.is:hM;function Do(t,n){if(ui(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!et.call(n,u)||!ui(t[u],n[u]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,n){var a=zm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=zm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=rf(t.document)}return n}function of(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var dM=pa&&"documentMode"in document&&11>=document.documentMode,cr=null,lf=null,No=null,uf=!1;function Xm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||cr==null||cr!==rf(r)||(r=cr,"selectionStart"in r&&of(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Do(No,r)||(No=r,r=qu(lf,"onSelect"),0<r.length&&(n=new kl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=cr)))}function bs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var fr={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},cf={},km={};pa&&(km=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function As(t){if(cf[t])return cf[t];if(!fr[t])return t;var n=fr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in km)return cf[t]=n[a];return t}var Wm=As("animationend"),qm=As("animationiteration"),Ym=As("animationstart"),pM=As("transitionrun"),mM=As("transitionstart"),gM=As("transitioncancel"),Zm=As("transitionend"),Km=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Ii(t,n){Km.set(t,n),Re(n,[t])}var _M=0;function ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=_M++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Nr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ga(t,n){return t=Qm(t),n=Qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ei=[],hr=0,hf=0;function Zl(){for(var t=hr,n=hf=hr=0;n<t;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var u=Ei[n];Ei[n++]=null;var c=Ei[n];if(Ei[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}c!==0&&Jm(a,u,c)}}function Kl(t,n,a,r){Ei[hr++]=t,Ei[hr++]=n,Ei[hr++]=a,Ei[hr++]=r,hf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,n,a,r){return Kl(t,n,a,r),Ql(t)}function Rs(t,n){return Kl(t,null,null,n),Ql(t)}function Jm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-kt(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function Ql(t){if(50<$o)throw $o=0,zu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var dr={};function vM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,r){return new vM(t,n,a,r)}function pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _a(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Jl(t,n,a,r,u,c){var v=0;if(r=t,typeof r=="function")pf(r)&&(v=1);else if(typeof r=="string")v=qy(t,a,fn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case xt:return t=$n(31,a,n,u),t.elementType=xt,t.lanes=c,t;case F:return Cs(a.children,u,c,n);case j:v=8,u|=24;break;case lt:return t=$n(12,a,n,u|2),t.elementType=lt,t.lanes=c,t;case k:return t=$n(13,a,n,u),t.elementType=k,t.lanes=c,t;case ft:return t=$n(19,a,n,u),t.elementType=ft,t.lanes=c,t;case Vt:case U:return t=u|32,t=$n(30,a,n,t),t.elementType=U,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case $:v=10;break t;case G:v=9;break t;case Y:v=11;break t;case it:v=14;break t;case ut:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=$n(v,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Cs(t,n,a,r){return t=$n(7,t,r,n),t.lanes=a,t}function mf(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function $m(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function gf(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var tg=new WeakMap;function Ti(t,n){if(typeof t=="object"&&t!==null){var a=tg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:b(n)},tg.set(t,n),n)}return{value:t,source:n,stack:b(n)}}var pr=[],mr=0,jl=null,Uo=0,bi=[],Ai=0,Ga=null,Ki=1,Qi="";function va(t,n){pr[mr++]=Uo,pr[mr++]=jl,jl=t,Uo=n}function eg(t,n,a){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ga=t;var r=Ki;t=Qi;var u=32-kt(r)-1;r&=~(1<<u),a+=1;var c=32-kt(n)+u;if(30<c){var v=u-u%5;c=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Ki=1<<32-kt(n)+u|a<<u|r,Qi=c+t}else Ki=1<<c|a<<u|r,Qi=t}function $l(t){t.return!==null&&(va(t,1),eg(t,1,0))}function _f(t){for(;t===jl;)jl=pr[--mr],pr[mr]=null,Uo=pr[--mr],pr[mr]=null;for(;t===Ga;)Ga=bi[--Ai],bi[Ai]=null,Qi=bi[--Ai],bi[Ai]=null,Ki=bi[--Ai],bi[Ai]=null}function ng(t,n){bi[Ai++]=Ki,bi[Ai++]=Qi,bi[Ai++]=Ga,Ki=n.id,Qi=n.overflow,Ga=t}var An=null,Ke=null,Se=!1,Va=null,Ri=!1,vf=Error(s(519));function Xa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(Ti(n,t)),vf}function ig(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[xn]=t,n[Un]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<el.length;a++)Ee(el[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),mm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),_m(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||T_(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Xa(t,!0)}function tu(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:An=An.return}}function gr(t){if(t!==An)return!1;if(!Se)return tu(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zh(t.type,t.memoizedProps)),a=!a),a&&Ke&&Xa(t),tu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=X_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=X_(t)}else n===27?(n=Ke,ss(t.type)?(t=id,id=null,Ke=t):Ke=n):Ke=An?wi(t.stateNode.nextSibling):null;return!0}function ws(){Ke=An=null,Se=!1}function Sf(){var t=Va;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),Va=null),t}function Lo(t){Va===null?Va=[t]:Va.push(t)}var xf=Ie(null),Ds=null,Sa=null;function ka(t,n,a){ee(xf,n._currentValue),n._currentValue=a}function xa(t){t._currentValue=xf.current,Ne(xf)}function eu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Mf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var v=u.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=u;for(var B=0;B<n.length;B++)if(A.context===n[B]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),eu(c.return,a,t),r||(v=null);break t}c=A.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,c=v.alternate,c!==null&&(c.lanes|=a),eu(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),eu(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Ns(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var A=u.type;ui(u.pendingProps.value,v.value)||(t!==null?t.push(A):t=[A])}}else if(u===Dn.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Gr):t=[Gr])}u=u.return}return t!==null&&Mf(n,t,a,r),n.flags|=262144,t!==null}function nu(t){for(t=t.firstContext;t!==null;){if(!ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Us(t){Ds=t,Sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return ag(Ds,t)}function iu(t,n){return Ds===null&&Us(t),ag(t,n)}function ag(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(t===null)throw Error(s(308));Sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Sa=Sa.next=n;return a}var SM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},xM=o.unstable_scheduleCallback,MM=o.unstable_NormalPriority,pn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new SM,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&xM(MM,function(){t.controller.abort()})}function sg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Po=null;function yM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Ef=0,Ls=0,_r=null;function EM(t,n){if(Io===null){var a=Io=[];Ef=0,Ls=zh(),_r={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Ef++,n.then(rg,rg),n}function rg(){if(--Ef===0&&(Po=null,Io!==null)){_r!==null&&(_r.status="fulfilled");var t=Io;Io=null,Ls=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function TM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var og=Mt.S;Mt.S=function(t,n){if($0=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&EM(t,n),Po!==null)for(var a=Pr;a!==null;)sg(a,Po),a=a.next;if(a=t.types,a!==null){for(var r=Pr;r!==null;)sg(r,a),r=r.next;if(Ls!==0){r=Po,r===null&&(r=Po=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}og!==null&&og(t,n)};var Os=Ie(null);function Tf(){var t=Os.current;return t!==null?t:Ze.pooledCache}function au(t,n){n===null?ee(Os,Os.current):ee(Os,n.pool)}function lg(){var t=Tf();return t===null?null:{parent:pn._currentValue,pool:t}}var vr=Error(s(460)),bf=Error(s(474)),su=Error(s(542)),ru={then:function(){}};function ug(t){return t=t.status,t==="fulfilled"||t==="rejected"}function cg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t}throw Is=n,vr}}function Ps(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Is=a,vr):a}}var Is=null;function fg(){if(Is===null)throw Error(s(459));var t=Is;return Is=null,t}function hg(t){if(t===vr||t===su)throw Error(s(483))}var Sr=null,Fo=0;function ou(t){var n=Fo;return Fo+=1,Sr===null&&(Sr=[]),cg(Sr,t,n)}function Wa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function lu(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function dg(t){function n(K,X){if(t){var tt=K.deletions;tt===null?(K.deletions=[X],K.flags|=16):tt.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function u(K,X){return K=_a(K,X),K.index=0,K.sibling=null,K}function c(K,X,tt){return K.index=tt,t?(tt=K.alternate,tt!==null?(tt=tt.index,tt<X?(K.flags|=2,X):tt):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function v(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,X,tt,gt){return X===null||X.tag!==6?(X=mf(tt,K.mode,gt),X.return=K,X):(X=u(X,tt),X.return=K,X)}function B(K,X,tt,gt){var Wt=tt.type;return Wt===F?(K=ot(K,X,tt.props.children,gt,tt.key),Wa(K,tt),K):X!==null&&(X.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ut&&Ps(Wt)===X.type)?(X=u(X,tt.props),Wa(X,tt),X.return=K,X):(X=Jl(tt.type,tt.key,tt.props,null,K.mode,gt),Wa(X,tt),X.return=K,X)}function Q(K,X,tt,gt){return X===null||X.tag!==4||X.stateNode.containerInfo!==tt.containerInfo||X.stateNode.implementation!==tt.implementation?(X=gf(tt,K.mode,gt),X.return=K,X):(X=u(X,tt.children||[]),X.return=K,X)}function ot(K,X,tt,gt,Wt){return X===null||X.tag!==7?(X=Cs(tt,K.mode,gt,Wt),X.return=K,X):(X=u(X,tt),X.return=K,X)}function _t(K,X,tt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=mf(""+X,K.mode,tt),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case W:return tt=Jl(X.type,X.key,X.props,null,K.mode,tt),Wa(tt,X),tt.return=K,tt;case H:return X=gf(X,K.mode,tt),X.return=K,X;case ut:return X=Ps(X),_t(K,X,tt)}if(te(X)||yt(X))return X=Cs(X,K.mode,tt,null),X.return=K,X;if(typeof X.then=="function")return _t(K,ou(X),tt);if(X.$$typeof===$)return _t(K,iu(K,X),tt);lu(K,X)}return null}function Z(K,X,tt,gt){var Wt=X!==null?X.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Wt!==null?null:A(K,X,""+tt,gt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case W:return tt.key===Wt?B(K,X,tt,gt):null;case H:return tt.key===Wt?Q(K,X,tt,gt):null;case ut:return tt=Ps(tt),Z(K,X,tt,gt)}if(te(tt)||yt(tt))return Wt!==null?null:ot(K,X,tt,gt,null);if(typeof tt.then=="function")return Z(K,X,ou(tt),gt);if(tt.$$typeof===$)return Z(K,X,iu(K,tt),gt);lu(K,tt)}return null}function st(K,X,tt,gt,Wt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(tt)||null,A(X,K,""+gt,Wt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case W:return K=K.get(gt.key===null?tt:gt.key)||null,B(X,K,gt,Wt);case H:return K=K.get(gt.key===null?tt:gt.key)||null,Q(X,K,gt,Wt);case ut:return gt=Ps(gt),st(K,X,tt,gt,Wt)}if(te(gt)||yt(gt))return K=K.get(tt)||null,ot(X,K,gt,Wt,null);if(typeof gt.then=="function")return st(K,X,tt,ou(gt),Wt);if(gt.$$typeof===$)return st(K,X,tt,iu(X,gt),Wt);lu(X,gt)}return null}function Ft(K,X,tt,gt){for(var Wt=null,be=null,Qt=X,ie=X=0,_n=null;Qt!==null&&ie<tt.length;ie++){Qt.index>ie?(_n=Qt,Qt=null):_n=Qt.sibling;var De=Z(K,Qt,tt[ie],gt);if(De===null){Qt===null&&(Qt=_n);break}t&&Qt&&De.alternate===null&&n(K,Qt),X=c(De,X,ie),be===null?Wt=De:be.sibling=De,be=De,Qt=_n}if(ie===tt.length)return a(K,Qt),Se&&va(K,ie),Wt;if(Qt===null){for(;ie<tt.length;ie++)Qt=_t(K,tt[ie],gt),Qt!==null&&(X=c(Qt,X,ie),be===null?Wt=Qt:be.sibling=Qt,be=Qt);return Se&&va(K,ie),Wt}for(Qt=r(Qt);ie<tt.length;ie++)_n=st(Qt,K,ie,tt[ie],gt),_n!==null&&(t&&(De=_n.alternate,De!==null&&Qt.delete(De.key===null?ie:De.key)),X=c(_n,X,ie),be===null?Wt=_n:be.sibling=_n,be=_n);return t&&Qt.forEach(function(cs){return n(K,cs)}),Se&&va(K,ie),Wt}function Zt(K,X,tt,gt){if(tt==null)throw Error(s(151));for(var Wt=null,be=null,Qt=X,ie=X=0,_n=null,De=tt.next();Qt!==null&&!De.done;ie++,De=tt.next()){Qt.index>ie?(_n=Qt,Qt=null):_n=Qt.sibling;var cs=Z(K,Qt,De.value,gt);if(cs===null){Qt===null&&(Qt=_n);break}t&&Qt&&cs.alternate===null&&n(K,Qt),X=c(cs,X,ie),be===null?Wt=cs:be.sibling=cs,be=cs,Qt=_n}if(De.done)return a(K,Qt),Se&&va(K,ie),Wt;if(Qt===null){for(;!De.done;ie++,De=tt.next())De=_t(K,De.value,gt),De!==null&&(X=c(De,X,ie),be===null?Wt=De:be.sibling=De,be=De);return Se&&va(K,ie),Wt}for(Qt=r(Qt);!De.done;ie++,De=tt.next())De=st(Qt,K,ie,De.value,gt),De!==null&&(t&&(_n=De.alternate,_n!==null&&Qt.delete(_n.key===null?ie:_n.key)),X=c(De,X,ie),be===null?Wt=De:be.sibling=De,be=De);return t&&Qt.forEach(function(aE){return n(K,aE)}),Se&&va(K,ie),Wt}function pe(K,X,tt,gt){if(typeof tt=="object"&&tt!==null&&tt.type===F&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case W:t:{for(var Wt=tt.key;X!==null;){if(X.key===Wt){if(Wt=tt.type,Wt===F){if(X.tag===7){a(K,X.sibling),gt=u(X,tt.props.children),Wa(gt,tt),gt.return=K,K=gt;break t}}else if(X.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ut&&Ps(Wt)===X.type){a(K,X.sibling),gt=u(X,tt.props),Wa(gt,tt),gt.return=K,K=gt;break t}a(K,X);break}else n(K,X);X=X.sibling}tt.type===F?(gt=Cs(tt.props.children,K.mode,gt,tt.key),Wa(gt,tt),gt.return=K,K=gt):(gt=Jl(tt.type,tt.key,tt.props,null,K.mode,gt),Wa(gt,tt),gt.return=K,K=gt)}return v(K);case H:t:{for(Wt=tt.key;X!==null;){if(X.key===Wt)if(X.tag===4&&X.stateNode.containerInfo===tt.containerInfo&&X.stateNode.implementation===tt.implementation){a(K,X.sibling),gt=u(X,tt.children||[]),gt.return=K,K=gt;break t}else{a(K,X);break}else n(K,X);X=X.sibling}gt=gf(tt,K.mode,gt),gt.return=K,K=gt}return v(K);case ut:return tt=Ps(tt),pe(K,X,tt,gt)}if(te(tt))return Ft(K,X,tt,gt);if(yt(tt)){if(Wt=yt(tt),typeof Wt!="function")throw Error(s(150));return tt=Wt.call(tt),Zt(K,X,tt,gt)}if(typeof tt.then=="function")return pe(K,X,ou(tt),gt);if(tt.$$typeof===$)return pe(K,X,iu(K,tt),gt);lu(K,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,X!==null&&X.tag===6?(a(K,X.sibling),gt=u(X,tt),gt.return=K,K=gt):(a(K,X),gt=mf(tt,K.mode,gt),gt.return=K,K=gt),v(K)):a(K,X)}return function(K,X,tt,gt){try{Fo=0;var Wt=pe(K,X,tt,gt);return Sr=null,Wt}catch(Qt){if(Qt===vr||Qt===su)throw Qt;var be=$n(29,Qt,null,K.mode);return be.lanes=gt,be.return=K,be}}}var Fs=dg(!0),pg=dg(!1),qa=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Ql(t),Jm(t,null,a),n}return Kl(t,r,n,a),Ql(t)}function Bo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,xo(t,a)}}function Cf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=v:c=c.next=v,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wf=!1;function zo(){if(wf){var t=_r;if(t!==null)throw t}}function Ho(t,n,a,r){wf=!1;var u=t.updateQueue;qa=!1;var c=u.firstBaseUpdate,v=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var B=A,Q=B.next;B.next=null,v===null?c=Q:v.next=Q,v=B;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,A=ot.lastBaseUpdate,A!==v&&(A===null?ot.firstBaseUpdate=Q:A.next=Q,ot.lastBaseUpdate=B))}if(c!==null){var _t=u.baseState;v=0,ot=Q=B=null,A=c;do{var Z=A.lane&-536870913,st=Z!==A.lane;if(st?(Te&Z)===Z:(r&Z)===Z){Z!==0&&Z===Ls&&(wf=!0),ot!==null&&(ot=ot.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ft=t,Zt=A;Z=n;var pe=a;switch(Zt.tag){case 1:if(Ft=Zt.payload,typeof Ft=="function"){_t=Ft.call(pe,_t,Z);break t}_t=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Zt.payload,Z=typeof Ft=="function"?Ft.call(pe,_t,Z):Ft,Z==null)break t;_t=E({},_t,Z);break t;case 2:qa=!0}}Z=A.callback,Z!==null&&(t.flags|=64,st&&(t.flags|=8192),st=u.callbacks,st===null?u.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ot===null?(Q=ot=st,B=_t):ot=ot.next=st,v|=Z;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;st=A,A=st.next,st.next=null,u.lastBaseUpdate=st,u.shared.pending=null}}while(!0);ot===null&&(B=_t),u.baseState=B,u.firstBaseUpdate=Q,u.lastBaseUpdate=ot,c===null&&(u.shared.lanes=0),es|=v,t.lanes=v,t.memoizedState=_t}}function mg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function gg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)mg(a[t],n)}var Ka=Ie(null),uu=Ie(0);function _g(t,n){t=ba,ee(uu,t),ee(Ka,n),ba=t|n.baseLanes}function Df(){ee(uu,ba),ee(Ka,Ka.current)}function Nf(){ba=uu.current,Ne(Ka),Ne(uu)}var On=Ie(null),Gn=null;function Qa(t){var n=t.alternate;ee(Pn,Pn.current&1),ee(On,t),Gn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Gn=t)}function Uf(t){ee(Pn,Pn.current),ee(On,t),Gn===null&&(Gn=t)}function vg(t){t.tag===22?(ee(Pn,Pn.current),ee(On,t),Gn===null&&(Gn=t)):Ja()}function Ja(){ee(Pn,Pn.current),ee(On,On.current)}function ci(t){Ne(On),Gn===t&&(Gn=null),Ne(Pn)}var Pn=Ie(0);function Go(t,n){ee(On,On.current),ee(Pn,n)}function Lf(t){Ne(Pn),Ne(On),Gn===t&&(Gn=null)}function cu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ed(a)||nd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,de=null,qe=null,mn=null,fu=!1,xr=!1,Bs=!1,hu=0,Vo=0,Mr=null,bM=0;function ln(){throw Error(s(321))}function Of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ui(t[a],n[a]))return!1;return!0}function Pf(t,n,a,r,u,c){return Ma=c,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?e0:n0,Bs=!1,c=a(r,u),Bs=!1,xr&&(c=xg(n,a,r,u)),Sg(t),c}function Sg(t){Mt.H=Su;var n=qe!==null&&qe.next!==null;if(Ma=0,mn=qe=de=null,fu=!1,Vo=0,Mr=null,n)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&nu(t)&&(gn=!0))}function xg(t,n,a,r){de=t;var u=0;do{if(xr&&(Mr=null),Vo=0,xr=!1,25<=u)throw Error(s(301));if(u+=1,mn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=LM,c=n(a,r)}while(xr);return c}function AM(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(de.flags|=1024),n}function If(){var t=hu!==0;return hu=0,t}function Ff(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Bf(t){if(fu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}fu=!1}Ma=0,mn=qe=de=null,xr=!1,Vo=hu=0,Mr=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?de.memoizedState=mn=t:mn=mn.next=t,mn}function dn(){if(qe===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=mn===null?de.memoizedState:mn.next;if(n!==null)mn=n,qe=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},mn===null?de.memoizedState=mn=t:mn=mn.next=t}return mn}function du(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=Vo;return Vo+=1,Mr===null&&(Mr=[]),t=cg(Mr,t,n),n=de,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?e0:n0),t}function pu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===J)return;if(t.$$typeof===$)return Ln(t)}throw Error(s(438,String(t)))}function zf(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=du(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=$t;return n.index++,a}function ya(t,n){return typeof n=="function"?n(t):n}function mu(t){var n=dn();return Hf(n,qe,t)}function Hf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var v=u.next;u.next=c.next,c.next=v}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var A=v=null,B=null,Q=n,ot=!1;do{var _t=Q.lane&-536870913;if(_t!==Q.lane?(Te&_t)===_t:(Ma&_t)===_t){var Z=Q.revertLane;if(Z===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),_t===Ls&&(ot=!0);else if((Ma&Z)===Z){Q=Q.next,Z===Ls&&(ot=!0);continue}else _t={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},B===null?(A=B=_t,v=c):B=B.next=_t,de.lanes|=Z,es|=Z;_t=Q.action,Bs&&a(c,_t),c=Q.hasEagerState?Q.eagerState:a(c,_t)}else Z={lane:_t,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},B===null?(A=B=Z,v=c):B=B.next=Z,de.lanes|=_t,es|=_t;Q=Q.next}while(Q!==null&&Q!==n);if(B===null?v=c:B.next=A,!ui(c,t.memoizedState)&&(gn=!0,ot&&(a=_r,a!==null)))throw a;t.memoizedState=c,t.baseState=v,t.baseQueue=B,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Gf(t){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do c=t(c,v.action),v=v.next;while(v!==u);ui(c,n.memoizedState)||(gn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Mg(t,n,a){var r=de,u=dn(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ui((qe||u).memoizedState,a);if(v&&(u.memoizedState=a,gn=!0),u=u.queue,kf(Tg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||v||mn!==null&&(mn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},Eg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));c||(Ma&127)!==0||yg(r,n,a)}return a}function yg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=du(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Eg(t,n,a,r){n.value=a,n.getSnapshot=r,bg(n)&&Ag(t)}function Tg(t,n,a){return a(function(){bg(n)&&Ag(t)})}function bg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ui(t,a)}catch{return!0}}function Ag(t){var n=Rs(t,2);n!==null&&ii(n,t,2)}function Vf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Bs){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},n}function Rg(t,n,a,r){return t.baseState=a,Hf(t,qe,typeof r=="function"?r:ya)}function RM(t,n,a,r,u){if(vu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){c.listeners.push(v)}};Mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Cg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Cg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Mt.T,v={};v.types=c!==null?c.types:null,Mt.T=v;try{var A=a(u,r),B=Mt.S;B!==null&&B(v,A),wg(t,n,A)}catch(Q){Xf(t,n,Q)}finally{c!==null&&v.types!==null&&(c.types=v.types),Mt.T=c}}else try{c=a(u,r),wg(t,n,c)}catch(Q){Xf(t,n,Q)}}function wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Dg(t,n,r)},function(r){return Xf(t,n,r)}):Dg(t,n,a)}function Dg(t,n,a){n.status="fulfilled",n.value=a,Ng(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Cg(t,a)))}function Xf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Ng(n),n=n.next;while(n!==r)}t.action=null}function Ng(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ug(t,n){return n}function Lg(t,n){if(Se){var a=Ze.formState;if(a!==null){t:{var r=de;if(Se){if(Ke){e:{for(var u=Ke,c=Ri;u.nodeType!==8;){if(!c){u=null;break e}if(u=wi(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Ke=wi(u.nextSibling),r=u.data==="F!";break t}}Xa(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ug,lastRenderedState:n},a.queue=r,a=jg.bind(null,de,r),r.dispatch=a,r=Vf(!1),c=Kf.bind(null,de,!1,r.queue),r=qn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=RM.bind(null,de,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Og(t){var n=dn();return Pg(n,qe,t)}function Pg(t,n,a){if(n=Hf(t,n,Ug)[0],t=mu(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Xo(n)}catch(v){throw v===vr?su:v}else r=n;n=dn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,yr(9,{destroy:void 0},CM.bind(null,u,a),null)),[r,c,t]}function CM(t,n){t.action=n}function Ig(t){var n=dn(),a=qe;if(a!==null)return Pg(n,a,t);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=du(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Fg(){return dn().memoizedState}function gu(t,n,a,r){var u=qn();de.flags|=t,u.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function _u(t,n,a,r){var u=dn();r=r===void 0?null:r;var c=u.memoizedState.inst;qe!==null&&r!==null&&Of(r,qe.memoizedState.deps)?u.memoizedState=yr(n,c,a,r):(de.flags|=t,u.memoizedState=yr(1|n,c,a,r))}function Bg(t,n){gu(8390656,8,t,n)}function kf(t,n){_u(2048,8,t,n)}function wM(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=du(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function zg(t){var n=dn().memoizedState;return wM({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Hg(t,n){return _u(4,2,t,n)}function Gg(t,n){return _u(4,4,t,n)}function Vg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Xg(t,n,a){a=a!=null?a.concat([t]):null,_u(4,4,Vg.bind(null,n,t),a)}function Wf(){}function kg(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Of(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Wg(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Of(n,r[1]))return r[0];if(r=t(),Bs){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function qf(t,n,a){return a===void 0||(Ma&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=e_(),de.lanes|=t,es|=t,a)}function qg(t,n,a,r){return ui(a,n)?a:Ka.current!==null?(t=qf(t,a,r),ui(t,n)||(gn=!0),t):(Ma&106)===0||(Ma&1073741824)!==0&&(Te&261930)===0?(gn=!0,t.memoizedState=a):(t=e_(),de.lanes|=t,es|=t,n)}function Yg(t,n,a,r,u){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var v=Mt.T,A={};A.types=v!==null?v.types:null,Mt.T=A,Kf(t,!1,n,a);try{var B=u(),Q=Mt.S;if(Q!==null&&Q(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ot=TM(B,r);ko(t,n,ot,pi(t))}else ko(t,n,r,pi(t))}catch(_t){ko(t,n,{then:function(){},status:"rejected",reason:_t},pi())}finally{Ht.p=c,v!==null&&A.types!==null&&(v.types=A.types),Mt.T=v}}function DM(){}function Yf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Zg(t).queue;Yg(t,u,n,Me,a===null?DM:function(){return Kg(t),a(r)})}function Zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Me,baseState:Me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:Me},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Kg(t){var n=Zg(t);n.next===null&&(n=t.alternate.memoizedState),ko(t,n.next.queue,{},pi())}function Zf(){return Ln(Gr)}function Qg(){return dn().memoizedState}function Jg(){return dn().memoizedState}function NM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();t=Ya(a);var r=Za(n,t,a);r!==null&&(ii(r,n,a),Bo(r,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function UM(t,n,a){var r=pi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},vu(t)?$g(n,a):(a=df(t,n,a,r),a!==null&&(ii(a,t,r),t0(a,n,r)))}function jg(t,n,a){var r=pi();ko(t,n,a,r)}function ko(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(vu(t))$g(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var v=n.lastRenderedState,A=c(v,a);if(u.hasEagerState=!0,u.eagerState=A,ui(A,v))return Kl(t,n,u,0),Ze===null&&Zl(),!1}catch{}if(a=df(t,n,u,r),a!==null)return ii(a,t,r),t0(a,n,r),!0}return!1}function Kf(t,n,a,r){if(r={lane:2,revertLane:zh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},vu(t)){if(n)throw Error(s(479))}else n=df(t,a,r,2),n!==null&&ii(n,t,2)}function vu(t){var n=t.alternate;return t===de||n!==null&&n===de}function $g(t,n){xr=fu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function t0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,xo(t,a)}}var Su={readContext:Ln,use:pu,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},e0={readContext:Ln,use:pu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:Bg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,gu(4194308,4,Vg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return gu(4194308,4,t,n)},useInsertionEffect:function(t,n){gu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Bs){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var u=a(n);if(Bs){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=UM.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=jg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=qn();return qf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=Yg.bind(null,de,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=qn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Te&127)!==0||yg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Bg(Tg.bind(null,r,c,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},Eg.bind(null,r,c,a,n),null),a},useId:function(){var t=qn(),n=Ze.identifierPrefix;if(Se){var a=Qi,r=Ki;a=(r&~(1<<32-kt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=hu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=bM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Zf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Kf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:zf,useCacheRefresh:function(){return qn().memoizedState=NM.bind(null,de)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},n0={readContext:Ln,use:pu,useCallback:kg,useContext:Ln,useEffect:kf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:mu,useRef:Fg,useState:function(){return mu(ya)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=dn();return qg(a,qe.memoizedState,t,n)},useTransition:function(){var t=mu(ya)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Zf,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=dn();return Rg(a,qe,t,n)},useMemoCache:zf,useCacheRefresh:Jg,useEffectEvent:zg},LM={readContext:Ln,use:pu,useCallback:kg,useContext:Ln,useEffect:kf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:Gf,useRef:Fg,useState:function(){return Gf(ya)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=dn();return qe===null?qf(a,t,n):qg(a,qe.memoizedState,t,n)},useTransition:function(){var t=Gf(ya)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Zf,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=dn();return qe!==null?Rg(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:Jg,useEffectEvent:zg};function Qf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=pi(),u=Ya(r);u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,r),n!==null&&(ii(n,t,r),Bo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=pi(),u=Ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,r),n!==null&&(ii(n,t,r),Bo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=pi(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Za(t,r,a),n!==null&&(ii(n,t,a),Bo(n,t,a))}};function i0(t,n,a,r,u,c,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,v):n.prototype&&n.prototype.isPureReactComponent?!Do(a,r)||!Do(u,c):!0}function a0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Jf.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=E({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function s0(t){Yl(t)}function r0(t){console.error(t)}function o0(t){Yl(t)}function xu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function l0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function jf(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){xu(t,n)},a}function u0(t){return t=Ya(t),t.tag=3,t}function c0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){l0(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){l0(n,a,r),typeof u!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function OM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ns(n,a,u,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Gu():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ih(t,r,u)),!1;case 22:return a.flags|=65536,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ih(t,r,u)),!1}throw Error(s(435,a.tag))}return Ih(t,r,u),Gu(),!1}if(Se)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==vf&&(t=Error(s(422),{cause:r}),Lo(Ti(t,a)))):(r!==vf&&(n=Error(s(423),{cause:r}),Lo(Ti(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=Ti(r,a),u=jf(t.stateNode,r,u),Cf(t,u),un!==4&&(un=2)),!1;var c=Error(s(520),{cause:r});if(c=Ti(c,a),jo===null?jo=[c]:jo.push(c),un!==4&&(un=2),n===null)return!0;r=Ti(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=jf(a.stateNode,r,t),Cf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ns===null||!ns.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=u0(u),c0(u,t,a,r),Cf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(s(461)),gn=!1;function Mn(t,n,a,r){n.child=t===null?pg(n,null,a,r):Fs(n,t.child,a,r)}function f0(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var v={};for(var A in r)A!=="ref"&&(v[A]=r[A])}else v=r;return Us(n),r=Pf(t,n,a,v,c,u),A=If(),t!==null&&!gn?(Ff(t,n,u),Ea(t,n,u)):(Se&&A&&$l(n),n.flags|=1,Mn(t,n,r,u),n.child)}function h0(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!pf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,d0(t,n,c,r,u)):(t=Jl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!oh(t,u)){var v=c.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(v,r)&&t.ref===n.ref)return Ea(t,n,u)}return n.flags|=1,t=_a(c,r),t.ref=n.ref,t.return=n,n.child=t}function d0(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Do(c,r)&&t.ref===n.ref)if(gn=!1,n.pendingProps=r=c,oh(t,u))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,Ea(t,n,u)}return th(t,n,a,r,u)}function p0(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return m0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&au(n,c!==null?c.cachePool:null),c!==null?_g(n,c):Df(),vg(n);else return r=n.lanes=536870912,m0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(au(n,c.cachePool),_g(n,c),Ja(),n.memoizedState=null):(t!==null&&au(n,null),Df(),Ja());return Mn(t,n,u,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function m0(t,n,a,r,u){var c=Tf();return c=c===null?null:{parent:pn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&au(n,null),Df(),vg(n),t!==null&&Ns(t,n,r,!0),n.childLanes=u,null}function Mu(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function g0(t,n,a){return Fs(n,t.child,null,a),t=Mu(n,n.pendingProps),t.flags|=2,ci(n),n.memoizedState=null,t}function PM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=Mu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Uf(n),(t=Ke)?(t=V_(t,Ri),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,An=n,Ke=null)):t=null,t===null)throw Xa(n);return n.lanes=536870912,null}return Mu(n,r)}var c=t.memoizedState;if(c!==null){var v=c.dehydrated;if(Uf(n),u)if(n.flags&256)n.flags&=-257,n=g0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Ns(t,n,a,!1),u=(a&t.childLanes)!==0,gn||u){if(Ka.current===null){if(r=Ze,r!==null&&(v=Ba(r,a),v!==0&&v!==c.retryLane))throw c.retryLane=v,Rs(t,v),ii(r,t,v),$f;Gu()}n=g0(t,n,a)}else t=c.treeContext,Ke=wi(v.nextSibling),An=n,Se=!0,Va=null,Ri=!1,t!==null&&ng(n,t),n=Mu(n,r),n.flags|=134221824;return n}return t=_a(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Er(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function th(t,n,a,r,u){return Us(n),a=Pf(t,n,a,r,void 0,u),r=If(),t!==null&&!gn?(Ff(t,n,u),Ea(t,n,u)):(Se&&r&&$l(n),n.flags|=1,Mn(t,n,a,u),n.child)}function _0(t,n,a,r,u,c){return Us(n),n.updateQueue=null,a=xg(n,r,a,u),Sg(t),r=If(),t!==null&&!gn?(Ff(t,n,c),Ea(t,n,c)):(Se&&r&&$l(n),n.flags|=1,Mn(t,n,a,c),n.child)}function v0(t,n,a,r,u){if(Us(n),n.stateNode===null){var c=dr,v=a.contextType;typeof v=="object"&&v!==null&&(c=Ln(v)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Jf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Af(n),v=a.contextType,c.context=typeof v=="object"&&v!==null?Ln(v):dr,c.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Qf(n,a,v,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(v=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),v!==c.state&&Jf.enqueueReplaceState(c,c.state,null),Ho(n,r,c,u),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,B=zs(a,A);c.props=B;var Q=c.context,ot=a.contextType;v=dr,typeof ot=="object"&&ot!==null&&(v=Ln(ot));var _t=a.getDerivedStateFromProps;ot=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||Q!==v)&&a0(n,c,r,v),qa=!1;var Z=n.memoizedState;c.state=Z,Ho(n,r,c,u),zo(),Q=n.memoizedState,A||Z!==Q||qa?(typeof _t=="function"&&(Qf(n,a,_t,r),Q=n.memoizedState),(B=qa||i0(n,a,B,r,Z,Q,v))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=v,r=B):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Rf(t,n),v=n.memoizedProps,ot=zs(a,v),c.props=ot,_t=n.pendingProps,Z=c.context,Q=a.contextType,B=dr,typeof Q=="object"&&Q!==null&&(B=Ln(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v!==_t||Z!==B)&&a0(n,c,r,B),qa=!1,Z=n.memoizedState,c.state=Z,Ho(n,r,c,u),zo();var st=n.memoizedState;v!==_t||Z!==st||qa||t!==null&&t.dependencies!==null&&nu(t.dependencies)?(typeof A=="function"&&(Qf(n,a,A,r),st=n.memoizedState),(ot=qa||i0(n,a,ot,r,Z,st,B)||t!==null&&t.dependencies!==null&&nu(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,st,B),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,st,B)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=st),c.props=r,c.state=st,c.context=B,r=ot):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Er(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Fs(n,t.child,null,u),n.child=Fs(n,null,a,u)):Mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=Ea(t,n,u),t}function S0(t,n,a,r){return ws(),n.flags|=256,Mn(t,n,a,r),n.child}var eh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nh(t){return{baseLanes:t,cachePool:lg()}}function ih(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=di),t}function x0(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,v;if((v=c)||(v=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?Qa(n):Ja(),(t=Ke)?(t=V_(t,Ri),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,An=n,Ke=null)):t=null,t===null)throw Xa(n);return nd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Ja(),u=n.mode,c=yu({mode:"hidden",children:c},u),r=Cs(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=nh(a),r.childLanes=ih(t,v,a),n.memoizedState=eh,Wo(null,r)):(Qa(n),ah(n,c))}var A=t.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return IM(t,n,c,v,r,B,A,a)}return u?(Ja(),u=r.fallback,c=n.mode,A=t.child,B=A.sibling,r=_a(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,B!==null?u=_a(B,u):(u=Cs(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Wo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=nh(a):(c=u.cachePool,c!==null?(A=pn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=lg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=ih(t,v,a),n.memoizedState=eh,Wo(t.child,r)):(Qa(n),a=t.child,t=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ah(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function Eu(t,n,a){return Fs(n,t.child,null,a),t=ah(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function IM(t,n,a,r,u,c,v,A){if(a)return n.flags&256?(Qa(n),n.flags&=-257,Eu(t,n,A)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),c=u.fallback,v=n.mode,u=yu({mode:"visible",children:u.children},v),c=Cs(c,v,A,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Fs(n,t.child,null,A),u=n.child,u.memoizedState=nh(A),u.childLanes=ih(t,r,A),n.memoizedState=eh,Wo(null,u));if(Qa(n),nd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Lo({value:u,source:null,stack:null})),Eu(t,n,A)}if(gn||Ns(t,n,A,!1),r=(A&t.childLanes)!==0,gn||r){if(Ka.current!==null)return Eu(t,n,A);if(r=Ze,r!==null&&(u=Ba(r,A),u!==0&&u!==v.retryLane))throw v.retryLane=u,Rs(t,u),ii(r,t,u),$f;return ed(c)||Gu(),Eu(t,n,A)}return ed(c)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=wi(c.nextSibling),An=n,Se=!0,Va=null,Ri=!1,t!==null&&ng(n,t),n=ah(n,u.children),n.flags|=134221824,n)}function M0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),eu(t.return,n,a)}function y0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&cu(a)===null&&(n=t),t=t.sibling}return n}function Tu(t,n,a,r,u,c){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=c)}function sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function rh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var v=Pn.current;if(n.flags&128)return Go(n,v),null;var A=(v&2)!==0;if(A?(v=v&1|2,n.flags|=128):v&=1,Go(n,v),u==="backwards"&&t!==null?(sh(t),Mn(t,n,r,a),sh(t)):Mn(t,n,r,a),r=Se?Uo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&M0(t,a,n);else if(t.tag===19)M0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=y0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,sh(n)),Tu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&cu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Tu(n,!0,a,null,c,r);break;case"together":Tu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=y0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Tu(n,!1,u,a,c,r)}return n.child}function E0(t,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),Mn(t,n,r.children,a),n.child}function Ea(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),es|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ns(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=_a(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=_a(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function oh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&nu(t)))}function FM(t,n,a){switch(n.tag){case 3:Nn(n,n.stateNode.containerInfo),ka(n,pn,t.memoizedState.cache),ws();break;case 27:case 5:Hn(n);break;case 4:Nn(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Ns(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?x0(t,n,a):(Qa(n),t=Ea(t,n,a),t!==null?t.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return rh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ns(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return rh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Go(n,Pn.current),r)break;return null;case 22:return n.lanes=0,p0(t,n,a,n.pendingProps);case 24:ka(n,pn,t.memoizedState.cache)}return Ea(t,n,a)}function T0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!oh(t,a)&&(n.flags&128)===0)return gn=!1,FM(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,Se&&(n.flags&1048576)!==0&&eg(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ps(n.elementType),n.type=t,typeof t=="function")pf(t)?(r=zs(t,r),n.tag=1,n=v0(null,n,t,r,a)):(n.tag=0,n=th(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===Y){n.tag=11,n=f0(null,n,t,r,a);break t}else if(u===it){n.tag=14,n=h0(null,n,t,r,a);break t}else if(u===$){n.tag=10,n.type=t,n=E0(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return th(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=zs(r,n.pendingProps),v0(t,n,r,u,a);case 3:t:{if(Nn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Rf(t,n),Ho(n,r,null,a);var v=n.memoizedState;if(r=v.cache,ka(n,pn,r),r!==c.cache&&Mf(n,[pn],a,!0),zo(),r=v.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=S0(t,n,r,a);break t}else if(r!==u){u=Ti(Error(s(424)),n),Lo(u),n=S0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=wi(t.firstChild),An=n,Se=!0,Va=null,Ri=!0,a=pg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(ws(),r===u){n=Ea(t,n,a);break t}Mn(t,n,r,a)}n=n.child}return n;case 26:return Er(t,n),t===null?(a=K_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=C_(n.type,n.pendingProps,hn.current,n)):n.memoizedState=K_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Hn(n),t===null&&Se&&(r=n.stateNode=W_(n.type,n.pendingProps,hn.current),An=n,Ri=!0,u=Ke,ss(n.type)?(id=u,Ke=wi(r.firstChild)):Ke=u),Mn(t,n,n.pendingProps.children,a),Er(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=r=Ke)&&(r=Ny(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,An=n,Ke=wi(r.firstChild),Ri=!1,u=!0):u=!1),u||Xa(n)),Hn(n),u=n.type,c=n.pendingProps,v=t!==null?t.memoizedProps:null,r=c.children,Zh(u,c)?r=null:v!==null&&Zh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Pf(t,n,AM,null,null,a),Gr._currentValue=u),Er(t,n),Mn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Ke)&&(a=Uy(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,An=n,Ke=null,t=!0):t=!1),t||Xa(n)),null;case 13:return x0(t,n,a);case 4:return Nn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Fs(n,null,r,a):Mn(t,n,r,a),n.child;case 11:return f0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Er(t,n),Mn(t,n,r,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return E0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Us(n),u=Ln(u),r=r(u),n.flags|=1,Mn(t,n,r,a),n.child;case 14:return h0(t,n,n.type,n.pendingProps,a);case 15:return d0(t,n,n.type,n.pendingProps,a);case 19:return rh(t,n,a);case 31:return PM(t,n,a);case 22:return p0(t,n,a,n.pendingProps);case 24:return Us(n),r=Ln(pn),t===null?(u=Tf(),u===null&&(u=Ze,c=yf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Af(n),ka(n,pn,u)):((t.lanes&a)!==0&&(Rf(t,n),Ho(n,null,null,a),zo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,pn,r)):(r=c.cache,ka(n,pn,r),r!==u.cache&&Mf(n,[pn],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&$l(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Er(t,n),Mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(t){t.flags|=4}function lh(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?$_(n,r):$_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(s_())t.flags|=8192;else throw Is=ru,bf}else t.flags&=-16777217}function b0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!tv(n))if(s_())t.flags|=8192;else throw Is=ru,bf}function bu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?er():536870912,t.lanes|=n,Cr|=n)}function qo(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function BM(t,n,a){var r=n.pendingProps;switch(_f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),xa(pn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(gr(n)?Ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sf())),Qe(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(Ta(n),c!==null?(Qe(n),b0(n,c)):(Qe(n),lh(n,u,null,r,a))):c?c!==t.memoizedState?(Ta(n),Qe(n),b0(n,c)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ta(n),Qe(n),lh(n,u,t,r,a)),null;case 27:if(Be(n),a=hn.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=fn.current,gr(n)?ig(n):(t=W_(u,r,a),n.stateNode=t,Ta(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(Be(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(c=fn.current,gr(n))ig(n);else{var v=il(hn.current);switch(c){case 1:c=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=v.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}c[xn]=n,c[Un]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)c.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=c;t:switch(Fn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ta(n)}}return Qe(n),n.subtreeFlags&=-33554433,lh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=hn.current,gr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=An,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[xn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||T_(t.nodeValue,a)),t||Xa(n,!0)}else t=il(t).createTextNode(r),t[xn]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=gr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[xn]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=Sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=gr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[xn]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=Sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),bu(n,n.updateQueue),Qe(n),null);case 4:return q(),t===null&&Xh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return xa(n.type),Qe(n),null;case 19:if(Lf(n),r=n.memoizedState,r===null)return Qe(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)qo(r,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=cu(t),c!==null){for(n.flags|=128,qo(r,!1),t=c.updateQueue,n.updateQueue=t,bu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)jm(a,t),a=a.sibling;return Go(n,Pn.current&1|2),Se&&va(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ht()>Fu&&(n.flags|=128,u=!0,qo(r,!1),n.lanes=4194304)}else{if(!u)if(t=cu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,bu(n,t),qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Qe(n),null}else 2*ht()-r.renderingStartTime>Fu&&a!==536870912&&(n.flags|=128,u=!0,qo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ht(),t.sibling=null,c=Pn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Go(n,c):(a=c,ee(On,n),ee(Pn,a),Gn===null&&(Gn=n)),Se&&va(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ci(n),Nf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&bu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ne(Os),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),xa(pn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function zM(t,n){switch(_f(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return xa(pn),q(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Be(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(s(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ci(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Lf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return xa(n.type),null;case 22:case 23:return ci(n),Nf(),t!==null&&Ne(Os),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return xa(pn),null;case 25:return null;default:return null}}function A0(t,n){switch(_f(n),n.tag){case 3:xa(pn),q();break;case 26:case 27:case 5:Be(n);break;case 4:q();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Lf(n);break;case 10:xa(n.type);break;case 22:case 23:ci(n),Nf(),t!==null&&Ne(Os);break;case 24:xa(pn)}}function Yo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,v=a.inst;r=c(),v.destroy=r}a=a.next}while(a!==u)}}catch(A){Ge(n,n.return,A)}}function ja(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var v=r.inst,A=v.destroy;if(A!==void 0){v.destroy=void 0,u=n;var B=a,Q=A;try{Q()}catch(ot){Ge(u,B,ot)}}}r=r.next}while(r!==c)}}catch(ot){Ge(n,n.return,ot)}}function R0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{gg(n,a)}catch(r){Ge(t,t.return,r)}}}function C0(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function Ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=ma(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=P_(c)),r=u.ref;break;case 7:if(t.stateNode===null){var v=new mi(t);g(t.child,!1,wy,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Ge(t,n,A)}}function In(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ge(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(t,n,u)}else a.current=null}function Au(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)G_(t.stateNode,n[a])}function w0(t){for(var n=t.return;n!==null&&(ch(n)&&G_(t.stateNode,n.stateNode),!uh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(ch(n)&&Dy(t.stateNode,n.stateNode),!uh(n));)n=n.return}function uh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function fh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ge(t,t.return,u)}}function hh(t,n,a){try{var r=t.stateNode;fy(r,t.type,a,n),r[Un]=n}catch(u){Ge(t,t.return,u)}}function D0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ss(t.type)||t.tag===4}function dh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||D0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ss(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ph(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Au(t,r),se=!0;else if(u!==4&&(u===27&&(Au(t,r),r=null,ss(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ph(t,n,a,r),t=t.sibling;t!==null;)ph(t,n,a,r),t=t.sibling}function Ru(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Au(t,r),se=!0;else if(u!==4&&(u===27&&(Au(t,r),r=null,ss(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Ru(t,n,a,r),t=t.sibling;t!==null;)Ru(t,n,a,r),t=t.sibling}function N0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,r,a),n[xn]=t,n[Un]=a}catch(c){Ge(t,t.return,c)}}var Cu=!1,fi=null;function U0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Cu=!0)}var ji=null;function L0(){var t=ji;return ji=null,t}var ti=0;function Tr(t,n,a,r,u){return ti=0,O0(t.child,n,a,r,u)}function O0(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var A=Jh(v);r.push(A),A.view&&(c=!0)}else c||Jh(v).view&&(c=!0);Cu=!0,L_(v,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||O0(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function $i(t,n){for(;t!==null;)t.tag===5?O_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||$i(t.child,n)),t=t.sibling}function wu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(wu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(Tr(t,a,n,null,!1)||$i(t.child,!1))}t=t.sibling}}function mh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=ma(r,a),c=ga(r.default,a.paired?r.share:r.enter);c!=="none"?Tr(t,u,c,null,!1)?(wu(t),a.paired||n||Ur(t,r.onEnter)):$i(t.child,!1):wu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mh(t,n),t=t.sibling;else wu(t)}function gh(t){if(fi!==null&&fi.size!==0){var n=fi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=ga(a.default,a.share);if(c!=="none"&&(Tr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Ur(t,a.onShare)):$i(t.child,!1)),n.delete(r),n.size===0)break}}}gh(t)}t=t.sibling}}}function _h(t){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode),r=fi!==null?fi.get(a):void 0,u=ga(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Tr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,fi.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):$i(t.child,!1)),fi!==null&&gh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t),t=t.sibling;else fi!==null&&gh(t)}function P0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode);n=ga(n.default,n.update),t.flags&=-5,n!=="none"&&Tr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}function vh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,$i(t.child,!1))}vh(t)}t=t.sibling}}function Du(t){if(t.tag===30)t.stateNode.paired=null,$i(t.child,!1),vh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Du(t),t=t.sibling;else vh(t)}function I0(t){for(t=t.child;t!==null;)t.tag===30?$i(t.child,!1):(t.subtreeFlags&33554432)!==0&&I0(t),t=t.sibling}function Sh(t,n,a,r,u,c,v){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(c!==null&&ti<c.length){var Q=c[ti],ot=Jh(B);(Q.view||ot.view)&&(A=!0);var _t;if(_t=(t.flags&4)===0)if(ot.clip)_t=!0;else{_t=Q.rect;var Z=ot.rect;_t=_t.y!==Z.y||_t.x!==Z.x||_t.height!==Z.height||_t.width!==Z.width}_t&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&L_(B,ti===0?a:a+"_"+ti,u),A&&(t.flags&4)!==0||(ji===null&&(ji=[]),ji.push(B,ti===0?r:r+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Sh(t,n.child,a,r,u,c,v)&&(A=!0));n=n.sibling}return A}function F0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=ma(a,r),c=ga(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ti=0,u=Sh(r,A,u,u,c,v,!1),(t.flags&4)!==0&&u&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&F0(t);t=t.sibling}}var Rn=!1,Fe=!1,ta=!1,xh=!1,B0=typeof WeakSet=="function"?WeakSet:Set,Cn=null,ea=!1,Ko=!1,Nu=!1,Mh=!1;function HM(t,n,a){if(t=t.containerInfo,qh=Vr,t=Vm(t),of(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var A=0,B=-1,Q=-1,ot=0,_t=0,Z=t,st=null;e:for(;;){for(var Ft;Z!==r||c!==0&&Z.nodeType!==3||(B=A+c),Z!==v||u!==0&&Z.nodeType!==3||(Q=A+u),Z.nodeType===3&&(A+=Z.nodeValue.length),(Ft=Z.firstChild)!==null;)st=Z,Z=Ft;for(;;){if(Z===t)break e;if(st===r&&++ot===c&&(B=A),st===v&&++_t===u&&(Q=A),(Ft=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=Ft}r=B===-1||Q===-1?null:{start:B,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yh={focusedElem:t,selectionRange:r},Vr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(t=Cn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&_h(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&U0(t),Uu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&_h(r),Uu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&U0(t),Uu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Cn=r):(a&&P0(t),Uu(a))}}fi=null}function Uu(t){for(;Cn!==null;){var n=Cn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var v=zs(n.type,u);a=c.getSnapshotBeforeUpdate(v,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ge(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)td(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":td(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ma(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ga(u.default,u.update),u!=="none"&&Tr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Cn=r;break}Cn=n.return}}function z0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(t,a),r&4&&Yo(5,a);break;case 1:if(na(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ge(a,a.return,v)}else{var u=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ge(a,a.return,v)}}r&64&&R0(a),r&512&&Ji(a,a.return);break;case 3:if(na(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{gg(t,n)}catch(v){Ge(a,a.return,v)}}break;case 27:n===null&&r&4&&N0(a);case 26:case 5:na(t,a),n===null&&r&4&&fh(a),r&512&&Ji(a,a.return);break;case 12:na(t,a);break;case 31:na(t,a),r&4&&X0(t,a);break;case 13:na(t,a),r&4&&k0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=jM.bind(null,a),Ly(t,a))));break;case 22:if(r=a.memoizedState!==null||Rn,!r){var c=n!==null&&n.memoizedState!==null||Fe;n=Rn,u=Fe,Rn=r,(Fe=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(t,a,r)):na(t,a),Rn=n,Fe=u}break;case 30:na(t,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:na(t,a)}}function yh(t,n){for(t=t.child;t!==null;)H0(t,n),t=t.sibling}function H0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,v=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){Ge(t,t.return,B)}Eh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(B){Ge(t,t.return,B)}break;case 18:try{var A=t.stateNode;n?U_(A,!0):U_(t.stateNode,!1)}catch(B){Ge(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function Eh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:H0(a,r);break t;case 22:a.memoizedState===null&&Eh(a,r);break t;default:Eh(a,r)}}t=t.sibling}}function G0(t){var n=t.alternate;n!==null&&(t.alternate=null,G0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ct(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,ei=!1;function Fi(t,n,a){for(a=a.child;a!==null;)V0(t,n,a),a=a.sibling}function V0(t,n,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:Fe||In(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||In(a,n),Zo(a);var r=tn,u=ei;ss(a.type)&&(tn=a.stateNode,ei=!1),Fi(t,n,a),q_(a.stateNode,a.type,a.memoizedProps),tn=r,ei=u;break;case 5:Fe||In(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=tn,u=ei,tn=null,Fi(t,n,a),tn=r,ei=u,tn!==null)if(ei)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),se=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),se=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(ei?(t=tn,N_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Xr(t)):N_(tn,a.stateNode));break;case 4:r=tn,u=ei,tn=a.stateNode.containerInfo,ei=!0,Fi(t,n,a),tn=r,ei=u;break;case 0:case 11:case 14:case 15:ja(2,a,n),Fe||ja(4,a,n),Fi(t,n,a);break;case 1:Fe||(In(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&C0(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Fi(t,n,a),Fe=r;break;case 30:In(a,n),Fi(t,n,a);break;case 7:Fe||In(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xr(t)}catch(a){Ge(n,n.return,a)}}}function k0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xr(t)}catch(a){Ge(n,n.return,a)}}function GM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new B0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new B0),n;default:throw Error(s(435,t.tag))}}function Lu(t,n){var a=GM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=$M.bind(null,t,r);r.then(u,u)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],v=t,A=n,B=A;t:for(;B!==null;){switch(B.tag){case 27:if(ss(B.type)){tn=B.stateNode,ei=!1;break t}break;case 5:tn=B.stateNode,ei=!1;break t;case 3:case 4:tn=B.stateNode.containerInfo,ei=!0;break t}B=B.return}if(tn===null)throw Error(s(160));V0(v,A,c),tn=null,ei=!1,v=c.alternate,v!==null&&(v.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)W0(n,t,a),n=n.sibling}var Bi=null;function W0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var v=r[c];v.ref.impl=v.nextImpl}Yn(n,t,a),Zn(t),u&4&&(ja(3,t,t.return),Yo(3,t),ja(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),u&512&&(Fe||r===null||In(r,r.return)),u&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Bi,Yn(n,t,a),Zn(t),u&512&&(Fe||r===null||In(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=C_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Rt]||r[xn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Fn(r,n,a),r[xn]=t,Ot(r),n=r;break t;case"link":if(c=j_("link","href",u).get(n+(a.href||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(v,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=j_("meta","content",u).get(n+(a.content||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(v,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[xn]=t,Ot(r),n=r}t.stateNode=n}else Rn||od(c,t.type,t.stateNode);else t.stateNode=J_(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):u.count--,a===null?Rn||od(c,t.type,t.stateNode):J_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&hh(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),u&512&&(Fe||r===null||In(r,r.return)),r!==null&&u&4&&hh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ta,ta=!1,Yn(n,t,a),ta=c,Zn(t),u&512&&(Fe||r===null||In(r,r.return)),t.flags&32){n=t.stateNode;try{rr(n,""),se=!0}catch(ot){Ge(t,t.return,ot)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,hh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(xh=!0);break;case 6:if(Yn(n,t,a),Zn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(ot){Ge(t,t.return,ot)}}break;case 3:if(se=!1,Zu=null,c=Bi,Bi=al(n.containerInfo),Yn(n,t,a),Bi=c,Zn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Xr(n.containerInfo)}catch(ot){Ge(t,t.return,ot)}xh&&(xh=!1,q0(t)),se=!1;break;case 4:u=ta,ta=Rn,r=Ts(),c=Bi,Bi=al(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Bi=c,se&&Ko&&(Nu=!0),se=r,ta=u;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Lu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Iu=ht()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Lu(t,n)));break;case 22:c=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var A=Rn,B=Fe,Q=ta;Rn=A||c,ta=Q||c,Fe=B||v,Yn(n,t,a),Fe=B,ta=Q,Rn=A,Zn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||v||Rn||Fe||(n=v||Fe,a=Rn,r=Fe,Rn=c||Rn,Fe=n,$a(t,2),Rn=a,Fe=r),!c&&ta||yh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Lu(t,a))));break;case 19:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Lu(t,n)));break;case 30:u&512&&(Fe||r===null||In(r,r.return)),u=Ts(),c=Ko,v=(a&335544064)===a,A=t.memoizedProps,Ko=v&&ga(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),v&&r!==null&&se&&(t.flags|=4),Ko=c,se=u;break;case 21:break;case 7:u&512&&(Fe||r===null||In(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(D0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(ch(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(uh(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,B=dh(t);Ru(t,B,A,v);break;case 5:var Q=a.stateNode;a.flags&32&&(rr(Q,""),a.flags&=-33);var ot=dh(t);Ru(t,ot,Q,v);break;case 3:case 4:var _t=a.stateNode.containerInfo,Z=dh(t);ph(t,Z,_t,v);break;default:throw Error(s(161))}}catch(st){Ge(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function q0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;q0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vr=!0,n.reset(),Vr=!1),t=t.sibling}}function br(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Y0(n,t),n=n.sibling;else F0(n)}function Y0(t,n){var a=t.alternate;if(a===null)mh(t,!1);else switch(t.tag){case 3:if(Mh=ea=!1,L0(),br(n,t),!ea&&!Nu){if(t=ji,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];O_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mh=!0}ji=null;break;case 5:br(n,t);break;case 4:r=ea,ea=!1,br(n,t),ea&&(Nu=!0),ea=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?mh(t,!1):br(n,t));break;case 30:r=ea,u=L0(),ea=!1,br(n,t),ea&&(t.flags|=4);var c=t.memoizedProps,v=t.stateNode;n=ma(c,v),v=ma(a.memoizedProps,v);var A=ga(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=Sh(t,a,n,v,A,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),ea=(t.flags&32)!==0?!0:r;break;default:br(n,t)}}function na(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)z0(t,n.alternate,n),n=n.sibling}function $a(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),$a(a,r);break;case 1:In(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&C0(a,a.return,u),$a(a,r);break;case 27:(r&2)!==0&&q_(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),$a(a,r);break;case 6:Zo(a);break;case 26:In(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Fe||u.parentNode.removeChild(u),$a(a,r);break;case 22:a.memoizedState===null&&$a(a,r);break;case 30:In(a,a.return),$a(a,r);break;case 7:In(a,a.return);default:$a(a,r)}t=t.sibling}}function zi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,v=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:zi(u,c,a),Yo(4,c);break;case 1:if(zi(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ot){Ge(r,r.return,ot)}if(r=c,u=r.updateQueue,u!==null){var B=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)mg(Q[u],B)}catch(ot){Ge(r,r.return,ot)}}A&&v&64&&R0(c),Ji(c,c.return);break;case 27:(a&2)!==0&&N0(c);case 5:c.tag!==5&&c.tag!==27||w0(c),zi(u,c,a),A&&r===null&&v&4&&fh(c),Ji(c,c.return);break;case 6:w0(c);break;case 26:B=c.stateNode,c.memoizedState!==null||B===null||Rn||od(al(B.ownerDocument),c.type,B),zi(u,c,a),A&&r===null&&v&4&&fh(c),Ji(c,c.return);break;case 12:zi(u,c,a);break;case 31:zi(u,c,a),A&&v&4&&X0(u,c);break;case 13:zi(u,c,a),A&&v&4&&k0(u,c);break;case 22:c.memoizedState===null&&zi(u,c,a),Ji(c,c.return);break;case 30:zi(u,c,a),Ji(c,c.return);break;case 7:Ji(c,c.return);default:zi(u,c,a)}n=n.sibling}}function Th(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Oo(a))}function bh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Oo(t))}function Ci(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Z0(t,n,a,r),n=n.sibling;else u&&I0(n)}function Z0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Du(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(t,n,a,r),c&2048&&Yo(9,n);break;case 1:Ci(t,n,a,r);break;case 3:Ci(t,n,a,r),u&&Mh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Oo(c)));break;case 12:if(c&2048){Ci(t,n,a,r),c=n.stateNode;try{var v=n.memoizedProps,A=v.id,B=v.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Ge(n,n.return,Q)}}else Ci(t,n,a,r);break;case 31:Ci(t,n,a,r);break;case 13:Ci(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Du(A),v._visibility&2?Ci(t,n,a,r):Qo(t,n)):(u&&A!==null&&A.memoizedState!==null&&Du(n),v._visibility&2?Ci(t,n,a,r):(v._visibility|=2,Ar(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Th(A,n);break;case 24:Ci(t,n,a,r),c&2048&&bh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&($i(c.child,!0),$i(n.child,!0))),Ci(t,n,a,r);break;default:Ci(t,n,a,r)}}function Ar(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,v=n,A=a,B=r,Q=v.flags;switch(v.tag){case 0:case 11:case 15:Ar(c,v,A,B,u),Yo(8,v);break;case 23:break;case 22:var ot=v.stateNode;v.memoizedState!==null?ot._visibility&2?Ar(c,v,A,B,u):Qo(c,v):(ot._visibility|=2,Ar(c,v,A,B,u)),u&&Q&2048&&Th(v.alternate,v);break;case 24:Ar(c,v,A,B,u),u&&Q&2048&&bh(v.alternate,v);break;default:Ar(c,v,A,B,u)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Qo(a,r),u&2048&&Th(r.alternate,r);break;case 24:Qo(a,r),u&2048&&bh(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var Hs=8192;function Gs(t,n,a){if(t.subtreeFlags&Hs)for(t=t.child;t!==null;)K0(t,n,a),t=t.sibling}function K0(t,n,a){switch(t.tag){case 26:Gs(t,n,a),t.flags&Hs&&(t.memoizedState!==null?Yy(a,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&nv(a,t)));break;case 5:Gs(t,n,a),t.flags&Hs&&(t=t.stateNode,(n&335544128)===n&&nv(a,t));break;case 3:case 4:var r=Bi;Bi=al(t.stateNode.containerInfo),Gs(t,n,a),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Hs,Hs=16777216,Gs(t,n,a),Hs=r):Gs(t,n,a));break;case 30:if((t.flags&Hs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,fi===null&&(fi=new Map),fi.set(r,u)}Gs(t,n,a);break;default:Gs(t,n,a)}}function Q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,j0(r,t)}Q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)J0(t),t=t.sibling}function J0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&ja(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ou(t)):Jo(t);break;default:Jo(t)}}function Ou(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,j0(r,t)}Q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Ou(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ou(n));break;default:Ou(n)}t=t.sibling}}function j0(t,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Cn=r;else t:for(a=t;Cn!==null;){r=Cn;var u=r.sibling,c=r.return;if(G0(r),r===a){Cn=null;break t}if(u!==null){u.return=c,Cn=u;break t}Cn=c}}}var VM={getCacheForType:function(t){var n=Ln(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(pn).controller.signal}},XM=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ze=null,ye=null,Te=0,He=0,hi=null,ts=!1,Rr=!1,Ah=!1,ba=0,un=0,es=0,Vs=0,Pu=0,di=0,Cr=0,jo=null,ni=null,Rh=!1,Iu=0,$0=0,Fu=1/0,Bu=null,ns=null,sn=0,Hi=null,Xs=null,ia=0,Ch=0,wh=null,t_=null,wr=null,Dr=null,Nr=null,$o=0,zu=null;function pi(){return(Pe&2)!==0&&Te!==0?Te&-Te:Mt.T!==null?zh():yo()}function e_(){if(di===0)if((Te&536870912)===0||Se){var t=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),di=t}else di=536870912;return t=On.current,t!==null&&(t.flags|=32),di}function Ur(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=P_(ma(t.memoizedProps,a))),Dr===null&&(Dr=[]),Dr.push(n.bind(null,r))}}function ii(t,n,a){(t===Ze&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Lr(t,0),is(t,Te,di,!1)),Fa(t,a),((Pe&2)===0||t!==Ze)&&(t===Ze&&((Pe&2)===0&&(Vs|=a),un===4&&is(t,Te,di,!1)),aa(t))}function n_(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ia(t,n),u=r?qM(t,n):Nh(t,n,!0),c=r;do{if(u===0){Rr&&!r&&is(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!kM(a)){u=Nh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var A=t;u=jo;var B=A.current.memoizedState.isDehydrated;if(B&&(Lr(A,v).flags|=256),v=Nh(A,v,!1),v!==2&&v!==6){if(Ah&&!B){A.errorRecoveryDisabledLanes|=c,Vs|=c,u=4;break t}c=ni,ni=u,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}u=v}if(c=!1,u!==2)continue}}if(u===1){Lr(t,0),is(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:is(r,n,di,!ts);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Iu+300-ht(),10<u)){if(is(r,n,di,!ts),tr(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=Qh(i_.bind(null,r,a,ni,Bu,Rh,n,di,Vs,Cr,ts,c,"Throttled",-0,0),u);break t}i_(r,a,ni,Bu,Rh,n,di,Vs,Cr,ts,c,null,-0,0)}}break}while(!0);aa(t)}function i_(t,n,a,r,u,c,v,A,B,Q,ot,_t,Z,st){t.timeoutHandle=-1;var Ft=n.subtreeFlags,Zt=(c&335544064)===c;if(_t=null,(Zt||Ft&8192||(Ft&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},fi=null,K0(n,c,_t),Zt&&(Ft=_t,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=ol.bind(Ft),Zt.finished.then(Ft,Ft))),Ft=(c&62914560)===c?Iu-ht():(c&4194048)===c?$0-ht():0,Ft=Zy(_t,Ft),Ft!==null)){ia=c,t.cancelPendingCommit=Ft(f_.bind(null,t,n,c,a,r,u,v,A,B,Q,ot,_t,null,Z,st)),is(t,c,v,!Q);return}f_(t,n,c,a,r,u,v,A,B,Q,ot,_t)}function kM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ui(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function is(t,n,a,r){n=vo(t,n),n&=~Pu,n&=~Vs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-kt(u),v=1<<c;r[c]=-1,u&=~v}a!==0&&So(t,a,n)}function Hu(){return(Pe&6)===0?(tl(0),!1):!0}function Dh(){if(ye!==null){if(He===0)var t=ye.return;else t=ye,Sa=Ds=null,Bf(t),Sr=null,Fo=0,t=ye;for(;t!==null;)A0(t.alternate,t),t=t.return;ye=null}}function Lr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,py(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Dh(),Ze=t,ye=a=_a(t.current,null),Te=n,He=0,hi=null,ts=!1,Rr=Ia(t,n),Ah=!1,Cr=di=Pu=Vs=es=un=0,ni=jo=null,Rh=!1,ba=vo(t,n),Zl(),a}function a_(t,n){de=null,Mt.H=Su,n===vr||n===su?(n=fg(),He=3):n===bf?(n=fg(),He=4):He=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,ye===null&&(un=1,xu(t,Ti(n,t.current)))}function s_(){var t=On.current;return t===null?!0:(Te&4194048)===Te?Gn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Gn:!1}function r_(){var t=Mt.H;return Mt.H=Su,t===null?Su:t}function o_(){var t=Mt.A;return Mt.A=VM,t}function Gu(){un=4,ts||(Te&4194048)!==Te&&On.current!==null||(Rr=!0),(es&134217727)===0&&(Vs&134217727)===0||Ze===null||is(Ze,Te,di,!1)}function Nh(t,n,a){var r=Pe;Pe|=2;var u=r_(),c=o_();(Ze!==t||Te!==n)&&(Bu=null,Lr(t,n)),n=!1;var v=un;t:do try{if(He!==0&&ye!==null){var A=ye,B=hi;switch(He){case 8:Dh(),v=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=He;if(He=0,hi=null,Or(t,A,B,Q),a&&Rr){v=0;break t}break;default:Q=He,He=0,hi=null,Or(t,A,B,Q)}}WM(),v=un;break}catch(ot){a_(t,ot)}while(!0);return n&&t.shellSuspendCounter++,Sa=Ds=null,Pe=r,Mt.H=u,Mt.A=c,ye===null&&(Ze=null,Te=0,Zl()),v}function WM(){for(;ye!==null;)l_(ye)}function qM(t,n){var a=Pe;Pe|=2;var r=r_(),u=o_();Ze!==t||Te!==n?(Bu=null,Fu=ht()+500,Lr(t,n)):Rr=Ia(t,n);t:do try{if(He!==0&&ye!==null){n=ye;var c=hi;e:switch(He){case 1:He=0,hi=null,Or(t,n,c,1);break;case 2:case 9:if(ug(c)){He=0,hi=null,u_(n);break}n=function(){He!==2&&He!==9||Ze!==t||(He=7),aa(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:ug(c)?(He=0,hi=null,u_(n)):(He=0,hi=null,Or(t,n,c,7));break;case 5:var v=null;switch(ye.tag){case 26:v=ye.memoizedState;case 5:case 27:var A=ye;if(v?tv(v):A.stateNode.complete){He=0,hi=null;var B=A.sibling;if(B!==null)ye=B;else{var Q=A.return;Q!==null?(ye=Q,Vu(Q)):ye=null}break e}}He=0,hi=null,Or(t,n,c,5);break;case 6:He=0,hi=null,Or(t,n,c,6);break;case 8:Dh(),un=6;break t;default:throw Error(s(462))}}YM();break}catch(ot){a_(t,ot)}while(!0);return Sa=Ds=null,Mt.H=r,Mt.A=u,Pe=a,ye!==null?0:(Ze=null,Te=0,Zl(),un)}function YM(){for(;ye!==null&&!wt();)l_(ye)}function l_(t){var n=T0(t.alternate,t,ba);t.memoizedProps=t.pendingProps,n===null?Vu(t):ye=n}function u_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=_0(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=_0(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Bf(n);var r=n;r===An&&(Se?(tu(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(tu(r),Se=!0));default:A0(a,n),n=ye=jm(n,ba),n=T0(a,n,ba)}t.memoizedProps=t.pendingProps,n===null?Vu(t):ye=n}function Or(t,n,a,r){Sa=Ds=null,Bf(n),Sr=null,Fo=0;var u=n.return;try{if(OM(t,u,n,a,Te)){un=1,xu(t,Ti(a,t.current)),ye=null;return}}catch(c){if(u!==null)throw ye=u,c;un=1,xu(t,Ti(a,t.current)),ye=null;return}n.flags&32768?(Se||r===1?t=!0:Rr||(Te&536870912)!==0?t=!1:(ts=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),c_(n,t)):Vu(n)}function Vu(t){var n=t;do{if((n.flags&32768)!==0){c_(n,ts);return}t=n.return;var a=BM(n.alternate,n,ba);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);un===0&&(un=5)}function c_(t,n){do{var a=zM(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);un=6,ye=null}function f_(t,n,a,r,u,c,v,A,B,Q,ot,_t){t.cancelPendingCommit=null;do Xu();while(sn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(ye=Ze=null,Te=0),Xs=n,Hi=t,ia=a,wh=u,t_=r,ZM(t,n,a,v,A,B,_t)}}function ZM(t,n,a,r,u,c,v){var A=n.lanes|n.childLanes;if(Ch=A,A|=hf,ir(t,a,A,r,u,c),Dr=null,(a&335544064)===a?(Nr=yM(t),r=10262):(Nr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ty(pt,function(){return Ph(),null})):(t.callbackNode=null,t.callbackPriority=0),Cu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,u=Ht.p,Ht.p=2,c=Pe,Pe|=4;try{HM(t,n,a)}finally{Pe=c,Ht.p=u,Mt.T=r}}sn=1,Cu?wr=xy(v,t.containerInfo,Nr,Uh,Lh,QM,Oh,Ph,KM):(Uh(),Lh(),Oh())}function KM(t){if(sn!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function QM(){sn===3&&(sn=0,Y0(Xs,Hi),sn=4)}function Uh(){if(sn===1){sn=0;var t=Hi,n=Xs,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var u=Ht.p;Ht.p=2;var c=Pe;Pe|=4;try{Ko=Nu=!1,W0(n,t,a),a=Yh;var v=Vm(t.containerInfo),A=a.focusedElem,B=a.selectionRange;if(v!==A&&A&&A.ownerDocument&&Gm(A.ownerDocument.documentElement,A)){if(B!==null&&of(A)){var Q=B.start,ot=B.end;if(ot===void 0&&(ot=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(ot,A.value.length);else{var _t=A.ownerDocument||document,Z=_t&&_t.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),Ft=A.textContent.length,Zt=Math.min(B.start,Ft),pe=B.end===void 0?Zt:Math.min(B.end,Ft);!st.extend&&Zt>pe&&(v=pe,pe=Zt,Zt=v);var K=Hm(A,Zt),X=Hm(A,pe);if(K&&X&&(st.rangeCount!==1||st.anchorNode!==K.node||st.anchorOffset!==K.offset||st.focusNode!==X.node||st.focusOffset!==X.offset)){var tt=_t.createRange();tt.setStart(K.node,K.offset),st.removeAllRanges(),Zt>pe?(st.addRange(tt),st.extend(X.node,X.offset)):(tt.setEnd(X.node,X.offset),st.addRange(tt))}}}}for(_t=[],st=A;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var gt=_t[A];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Vr=!!qh,Yh=qh=null}finally{Pe=c,Ht.p=u,Mt.T=r}}t.current=n,sn=2}}function Lh(){if(sn===2){sn=0;var t=Hi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=Ht.p;Ht.p=2;var u=Pe;Pe|=4;try{z0(t,n.alternate,n)}finally{Pe=u,Ht.p=r,Mt.T=a}}sn=3}}function Oh(){if(sn===4||sn===3){sn=0;var t=wr;wr=null,Lt();var n=Hi,a=Xs,r=ia,u=t_,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?sn=5:(sn=0,Xs=Hi=null,h_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ns=null),ar(r),a=a.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Kt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Mt.T,c=Ht.p,Ht.p=2,Mt.T=null;try{for(var v=n.onRecoverableError,A=0;A<u.length;A++){var B=u[A];v(B.value,{componentStack:B.stack})}}finally{Mt.T=a,Ht.p=c}}if(u=Dr,v=Nr,Nr=null,u!==null&&(Dr=null,v===null&&(v=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(v),a!==void 0&&t.finished.finally(a);(ia&3)!==0&&Xu(),aa(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===zu?$o++:($o=0,zu=n):($o=0,zu=null),tl(0)}}function h_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Oo(n)))}function Xu(){return wr!==null&&(wr.skipTransition(),wr=null),Uh(),Lh(),Oh(),Ph()}function Ph(){if(sn!==5)return!1;var t=Hi,n=Ch;Ch=0;var a=ar(ia),r=Mt.T,u=Ht.p;try{Ht.p=32>a?32:a,Mt.T=null,a=wh,wh=null;var c=Hi,v=ia;if(sn=0,Xs=Hi=null,ia=0,(Pe&6)!==0)throw Error(s(331));var A=Pe;if(Pe|=4,J0(c.current),Z0(c,c.current,v,a),Pe=A,tl(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Kt,c)}catch{}return!0}finally{Ht.p=u,Mt.T=r,h_(t,n)}}function d_(t,n,a){n=Ti(a,n),n=jf(t.stateNode,n,2),t=Za(t,n,2),t!==null&&(Fa(t,2),aa(t))}function Ge(t,n,a){if(t.tag===3)d_(t,t,a);else for(;n!==null;){if(n.tag===3){d_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ns===null||!ns.has(r))){t=Ti(a,t),a=u0(2),r=Za(n,a,2),r!==null&&(c0(a,r,n,t),Fa(r,2),aa(r));break}}n=n.return}}function Ih(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new XM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Ah=!0,u.add(a),t=JM.bind(null,t,n,a),n.then(t,t))}function JM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Te&a)===a&&((un===4||un===3&&(Te&62914560)===Te&&300>ht()-Iu)&&(Pe&2)===0?Lr(t,0):Pu|=a,Cr===Te&&(Cr=0)),aa(t)}function p_(t,n){n===0&&(n=er()),t=Rs(t,n),t!==null&&(Fa(t,n),aa(t))}function jM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),p_(t,a)}function $M(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),p_(t,a)}function ty(t,n){return bt(t,n)}var Pr=null,Ir=null,Fh=!1,ku=!1,Bh=!1,as=0;function aa(t){t!==Ir&&t.next===null&&(Ir===null?Pr=Ir=t:Ir=Ir.next=t),ku=!0,Fh||(Fh=!0,ny())}function tl(t,n){if(!Bh&&ku){Bh=!0;do for(var a=!1,r=Pr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var v=r.suspendedLanes,A=r.pingedLanes;c=(1<<31-kt(42|t)+1)-1,c&=u&~(v&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,v_(r,c))}else c=Te,c=tr(r,r===Ze?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ia(r,c)||(a=!0,v_(r,c));r=r.next}while(a);Bh=!1}}function ey(){m_()}function m_(){ku=Fh=!1;var t=0;as!==0&&dy()&&(t=as);for(var n=ht(),a=null,r=Pr;r!==null;){var u=r.next,c=g_(r,n);c===0?(r.next=null,a===null?Pr=u:a.next=u,u===null&&(Ir=a)):(a=r,(t!==0||(c&3)!==0)&&(ku=!0)),r=u}sn!==0&&sn!==5||tl(t),as!==0&&(as=0)}function g_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var v=31-kt(c),A=1<<v,B=u[v];B===-1?((A&a)===0||(A&r)!==0)&&(u[v]=ha(A,n)):B<=n&&(t.expiredLanes|=A),c&=~A}if(n=Ze,a=Te,a=tr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&vt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ia(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&vt(r),ar(a)){case 2:case 8:a=z;break;case 32:a=pt;break;case 268435456:a=Nt;break;default:a=pt}return r=__.bind(null,t),a=bt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&vt(r),t.callbackPriority=2,t.callbackNode=null,2}function __(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Xu()&&t.callbackNode!==a)return null;var r=Te;return r=tr(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(n_(t,r,n),g_(t,ht()),t.callbackNode!=null&&t.callbackNode===a?__.bind(null,t):null)}function v_(t,n){if(Xu())return null;n_(t,n,!0)}function ny(){my(function(){(Pe&6)!==0?bt(Dt,ey):m_()})}function zh(){if(as===0){var t=Ls;t===0&&(t=en,en<<=1,(en&261888)===0&&(en=256)),as=t}return as}function S_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Hl(t)}function iy(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=S_((u[Un]||null).action),v=r.submitter;v&&(n=(n=v[Un]||null)?S_(n.formAction):v.getAttribute("formAction"),n!==null&&(c=n,v=null));var A=new kl("action","action",null,r,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(as!==0){var B=new FormData(u,v);Yf(a,{pending:!0,data:B,method:u.method,action:c},null,B)}}else typeof c=="function"&&(A.preventDefault(),B=new FormData(u,v),Yf(a,{pending:!0,data:B,method:u.method,action:c},c,B))},currentTarget:u}]})}}for(var Hh=0;Hh<ff.length;Hh++){var Gh=ff[Hh],ay=Gh.toLowerCase(),sy=Gh[0].toUpperCase()+Gh.slice(1);Ii(ay,"on"+sy)}Ii(Wm,"onAnimationEnd"),Ii(qm,"onAnimationIteration"),Ii(Ym,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(pM,"onTransitionRun"),Ii(mM,"onTransitionStart"),Ii(gM,"onTransitionCancel"),Ii(Zm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ry=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function x_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var v=r.length-1;0<=v;v--){var A=r[v],B=A.instance,Q=A.currentTarget;if(A=A.listener,B!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=Q;try{c(u)}catch(ot){Yl(ot)}u.currentTarget=null,c=B}else for(v=0;v<r.length;v++){if(A=r[v],B=A.instance,Q=A.currentTarget,A=A.listener,B!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=Q;try{c(u)}catch(ot){Yl(ot)}u.currentTarget=null,c=B}}}}function Ee(t,n){var a=n[V];a===void 0&&(a=n[V]=new Set);var r=t+"__bubble";a.has(r)||(M_(n,t,2,!1),a.add(r))}function Vh(t,n,a){var r=0;n&&(r|=4),M_(a,t,r,n)}var Wu="_reactListening"+Math.random().toString(36).slice(2);function Xh(t){if(!t[Wu]){t[Wu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(ry.has(a)||Vh(a,!1,t),Vh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Wu]||(n[Wu]=!0,Vh("selectionchange",!1,n))}}function M_(t,n,a,r){switch(cv(n)){case 2:var u=jy;break;case 8:u=$y;break;default:u=ud}a=u.bind(null,n,a,t),u=void 0,!Qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function kh(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var A=r.stateNode.containerInfo;if(A===u)break;if(v===4)for(v=r.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;A!==null;){if(v=It(A),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){r=c=v;continue t}A=A.parentNode}}r=r.return}Mm(function(){var Q=c,ot=Zc(a),_t=[];t:{var Z=Km.get(t);if(Z!==void 0){var st=kl,Ft=t;switch(t){case"keypress":if(Vl(a)===0)break t;case"keydown":case"keyup":st=kx;break;case"focusin":Ft="focus",st=tf;break;case"focusout":Ft="blur",st=tf;break;case"beforeblur":case"afterblur":st=tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=Ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=Kx;break;case Wm:case qm:case Ym:st=Px;break;case Zm:st=Jx;break;case"scroll":case"scrollend":st=Dx;break;case"wheel":st=$x;break;case"copy":case"cut":case"paste":st=Fx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Am;break;case"submit":st=Yx;break;case"toggle":case"beforetoggle":st=eM}var Zt=(n&4)!==0,pe=!Zt&&(t==="scroll"||t==="scrollend"),K=Zt?Z!==null?Z+"Capture":null:Z;Zt=[];for(var X=Q,tt;X!==null;){var gt=X;if(tt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||tt===null||K===null||(gt=Eo(X,K),gt!=null&&Zt.push(nl(X,gt,tt))),pe)break;X=X.return}0<Zt.length&&(Z=new st(Z,Ft,null,a,ot),_t.push({event:Z,listeners:Zt}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",st&&a!==Yc&&(Ft=a.relatedTarget||a.fromElement)&&(It(Ft)||Ft[R]))break t;(Z||st)&&(Ft=ot.window===ot?ot:(st=ot.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=Q,st=st?It(st):null,st!==null&&(pe=f(st),Zt=st.tag,st!==pe||Zt!==5&&Zt!==27&&Zt!==6)&&(st=null)):(Z=null,st=Q),Z!==st&&(Zt=Tm,gt="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Am,gt="onPointerLeave",K="onPointerEnter",X="pointer"),pe=Z==null?Ft:ne(Z),tt=st==null?Ft:ne(st),Ft=new Zt(gt,X+"leave",Z,a,ot),Ft.target=pe,Ft.relatedTarget=tt,gt=null,It(ot)===Q&&(Zt=new Zt(K,X+"enter",st,a,ot),Zt.target=tt,Zt.relatedTarget=pe,gt=Zt),pe=gt,Zt=Z&&st?O(Z,st,oy):null,Z!==null&&y_(_t,Ft,Z,Zt,!1),st!==null&&pe!==null&&y_(_t,pe,st,Zt,!0)))}t:{if(Z=Q?ne(Q):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var Wt=Om;else if(Um(Z))if(Pm)Wt=fM;else{Wt=uM;var be=lM}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&qc(Q.elementType)&&(Wt=Om):Wt=cM;if(Wt&&(Wt=Wt(t,Q))){Lm(_t,Wt,a,ot);break t}be&&be(t,Z,Q)}switch(be=Q?ne(Q):window,t){case"focusin":(Um(be)||be.contentEditable==="true")&&(cr=be,lf=Q,No=null);break;case"focusout":No=lf=cr=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,Xm(_t,a,ot);break;case"selectionchange":if(dM)break;case"keydown":case"keyup":Xm(_t,a,ot)}var Qt;if(nf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ur?Dm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Rm&&a.locale!=="ko"&&(ur||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ur&&(Qt=ym()):(za=ot,Jc="value"in za?za.value:za.textContent,ur=!0)),be=qu(Q,ie),0<be.length&&(ie=new bm(ie,t,null,a,ot),_t.push({event:ie,listeners:be}),Qt?ie.data=Qt:(Qt=Nm(a),Qt!==null&&(ie.data=Qt)))),(Qt=iM?aM(t,a):sM(t,a))&&(ie=qu(Q,"onBeforeInput"),0<ie.length&&(be=new bm("onBeforeInput","beforeinput",null,a,ot),_t.push({event:be,listeners:ie}),be.data=Qt)),iy(_t,t,Q,a,ot)}x_(_t,n)})}function nl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function qu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Eo(t,a),u!=null&&r.unshift(nl(t,u,c)),u=Eo(t,n),u!=null&&r.push(nl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function y_(t,n,a,r,u){for(var c=n._reactName,v=[];a!==null&&a!==r;){var A=a,B=A.alternate,Q=A.stateNode;if(A=A.tag,B!==null&&B===r)break;A!==5&&A!==26&&A!==27||Q===null||(B=Q,u?(Q=Eo(a,c),Q!=null&&v.unshift(nl(a,Q,B))):u||(Q=Eo(a,c),Q!=null&&v.push(nl(a,Q,B)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function E_(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function T_(t,n){return n=E_(n),E_(t)===n}function Ve(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||rr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&rr(t,""+r);else return;break;case"className":xi(t,"class",r);break;case"tabIndex":xi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(t,a,r);break;case"style":Sm(t,r,c);return;case"data":if(n!=="object"){xi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Hl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",u.name,u,null),Ve(t,n,"formEncType",u.formEncType,u,null),Ve(t,n,"formMethod",u.formMethod,u,null),Ve(t,n,"formTarget",u.formTarget,u,null)):(Ve(t,n,"encType",u.encType,u,null),Ve(t,n,"method",u.method,u,null),Ve(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Hl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Zi);return;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Hl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),li(t,"popover",r);break;case"xlinkActuate":he(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":he(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":he(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":he(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":he(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":he(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":he(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":he(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":he(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":li(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Cx.get(a)||a,li(t,a,r);else return}se=!0}function Wh(t,n,a,r,u,c){switch(a){case"style":Sm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")rr(t,r);else if(typeof r=="number"||typeof r=="bigint")rr(t,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ze.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}se=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):li(t,a,r)}return}se=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var v=a[c];if(v!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,c,v,a,null)}}u&&Ve(t,n,"srcSet",a.srcSet,a,null),r&&Ve(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var A=c=v=u=null,B=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":u=ot;break;case"type":v=ot;break;case"checked":B=ot;break;case"defaultChecked":Q=ot;break;case"value":c=ot;break;case"defaultValue":A=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:Ve(t,n,r,ot,a,null)}}mm(t,c,A,B,Q,v,u,!1);return;case"select":Ee("invalid",t),r=v=c=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":c=A;break;case"defaultValue":v=A;break;case"multiple":r=A;default:Ve(t,n,u,A,a,null)}n=c,a=v,t.multiple=!!r,n!=null?sr(t,!!r,n,!1):a!=null&&sr(t,!!r,a,!0);return;case"textarea":Ee("invalid",t),c=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(A=a[v],A!=null))switch(v){case"value":r=A;break;case"defaultValue":u=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Ve(t,n,v,A,a,null)}_m(t,r,u,c);return;case"option":for(B in a)a.hasOwnProperty(B)&&(r=a[B],r!=null)&&(B==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(t,n,B,r,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(r=0;r<el.length;r++)Ee(el[r],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,Q,r,a,null)}return;default:if(qc(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&Wh(t,n,ot,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Ve(t,n,A,r,a,null))}var cy={};function fy(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,v=null,A=null,B=null,Q=null,ot=null;for(st in a){var _t=a[st];if(a.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":B=_t;default:r.hasOwnProperty(st)||Ve(t,n,st,null,r,_t)}}for(var Z in r){var st=r[Z];if(_t=a[Z],r.hasOwnProperty(Z)&&(st!=null||_t!=null))switch(Z){case"type":st!==_t&&(se=!0),c=st;break;case"name":st!==_t&&(se=!0),u=st;break;case"checked":st!==_t&&(se=!0),Q=st;break;case"defaultChecked":st!==_t&&(se=!0),ot=st;break;case"value":st!==_t&&(se=!0),v=st;break;case"defaultValue":st!==_t&&(se=!0),A=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==_t&&Ve(t,n,Z,st,r,_t)}}kc(t,v,A,B,Q,ot,c,u);return;case"select":st=v=A=Z=null;for(c in a)if(B=a[c],a.hasOwnProperty(c)&&B!=null)switch(c){case"value":break;case"multiple":st=B;default:r.hasOwnProperty(c)||Ve(t,n,c,null,r,B)}for(u in r)if(c=r[u],B=a[u],r.hasOwnProperty(u)&&(c!=null||B!=null))switch(u){case"value":c!==B&&(se=!0),Z=c;break;case"defaultValue":c!==B&&(se=!0),A=c;break;case"multiple":c!==B&&(se=!0),v=c;default:c!==B&&Ve(t,n,u,c,r,B)}n=A,a=v,r=st,Z!=null?sr(t,!!a,Z,!1):!!r!=!!a&&(n!=null?sr(t,!!a,n,!0):sr(t,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ve(t,n,A,null,r,u)}for(v in r)if(u=r[v],c=a[v],r.hasOwnProperty(v)&&(u!=null||c!=null))switch(v){case"value":u!==c&&(se=!0),Z=u;break;case"defaultValue":u!==c&&(se=!0),st=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Ve(t,n,v,u,r,c)}gm(t,Z,st);return;case"option":for(var Ft in a)Z=a[Ft],a.hasOwnProperty(Ft)&&Z!=null&&!r.hasOwnProperty(Ft)&&(Ft==="selected"?t.selected=!1:Ve(t,n,Ft,null,r,Z));for(B in r)Z=r[B],st=a[B],r.hasOwnProperty(B)&&Z!==st&&(Z!=null||st!=null)&&(B==="selected"?(Z!==st&&(se=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Ve(t,n,B,Z,r,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)Z=a[Zt],a.hasOwnProperty(Zt)&&Z!=null&&!r.hasOwnProperty(Zt)&&Ve(t,n,Zt,null,r,Z);for(Q in r)if(Z=r[Q],st=a[Q],r.hasOwnProperty(Q)&&Z!==st&&(Z!=null||st!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:Ve(t,n,Q,Z,r,st)}return;default:if(qc(n)){for(var pe in a)Z=a[pe],a.hasOwnProperty(pe)&&Z!==void 0&&!r.hasOwnProperty(pe)&&Wh(t,n,pe,void 0,r,Z);for(ot in r)Z=r[ot],st=a[ot],!r.hasOwnProperty(ot)||Z===st||Z===void 0&&st===void 0||Wh(t,n,ot,Z,r,st);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&Ve(t,n,K,null,r,Z);for(_t in r)Z=r[_t],st=a[_t],!r.hasOwnProperty(_t)||Z===st||Z==null&&st==null||Ve(t,n,_t,Z,r,st)}function b_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,v=u.initiatorType,A=u.duration;if(c&&A&&b_(v)){for(v=0,A=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],Q=B.startTime;if(Q>A)break;var ot=B.transferSize,_t=B.initiatorType;ot&&b_(_t)&&(B=B.responseEnd,v+=ot*(B<A?1:(A-Q)/(B-Q)))}if(--r,n+=8*(c+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function A_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function R_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function C_(t,n,a,r){return a=il(a).createElement(t),a[xn]=r,a[Un]=n,Fn(a,t,n),Ot(a),a}function Zh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kh=null;function dy(){var t=window.event;return t&&t.type==="popstate"?t===Kh?!1:(Kh=t,!0):(Kh=null,!1)}var Qh=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,w_=typeof Promise=="function"?Promise:void 0,D_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qh,my=typeof queueMicrotask=="function"?queueMicrotask:typeof w_<"u"?function(t){return w_.resolve(null).then(t).catch(gy)}:Qh;function gy(t){setTimeout(function(){throw t})}function ss(t){return t==="head"}function N_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Xr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ad(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ad(a);for(var c=a.firstChild;c;){var v=c.nextSibling,A=c.nodeName;c[Rt]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=v}}else a==="body"&&ad(t.ownerDocument.body);a=u}while(a);Xr(n)}function U_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function L_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function O_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _y(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Jh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _y(n,a,t)}function vy(t){return t.documentElement.clientHeight}function Sy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xy(t,n,a,r,u,c,v,A,B){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var Z=Q.defaultView,st=Z.navigation&&Z.navigation.transition,Ft=Q.fonts.status;r();var Zt=[];if(Ft==="loaded"&&(vy(Q),Q.fonts.status==="loading"&&Zt.push(Q.fonts.ready)),Ft=Zt.length,t!==null)for(var pe=t.suspenseyImages,K=0,X=0;X<pe.length;X++){var tt=pe[X];if(!tt.complete){var gt=tt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Z.innerHeight&&gt.left<Z.innerWidth){if(K+=ev(tt),K>Ku){Zt.length=Ft;break}tt=new Promise(Sy.bind(tt)),Zt.push(tt)}}}if(0<Zt.length)return Z=Promise.race([Promise.all(Zt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(u,u),(st?Promise.allSettled([st.finished,Z]):Z).then(c,c);if(u(),st)return st.finished.then(c,c);c()},types:a});Q.__reactViewTransition=ot;var _t=[];return ot.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var Ft=Z[st],Zt=Ft.effect,pe=Zt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){_t.push(Ft),Ft=Zt.getKeyframes();for(var K=pe=void 0,X=!0,tt=0;tt<Ft.length;tt++){var gt=Ft[tt],Wt=gt.width;if(pe===void 0)pe=Wt;else if(pe!==Wt){X=!1;break}if(Wt=gt.height,K===void 0)K=Wt;else if(K!==Wt){X=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}X&&pe!==void 0&&K!==void 0&&(Zt.setKeyframes(Ft),X=getComputedStyle(Zt.target,Zt.pseudoElement),X.width!==pe||X.height!==K)&&(X=Ft[0],X.width=pe,X.height=K,X=Ft[Ft.length-1],X.width=pe,X.height=K,Zt.setKeyframes(Ft))}}v()},function(Z){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&B(Z)}finally{r(),u(),v()}}),ot.finished.finally(function(){for(var Z=0;Z<_t.length;Z++)_t[Z].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),A()}),ot}catch{return r(),u(),v(),null}}function ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function P_(t){return{name:t,group:new ks("group",t),imagePair:new ks("image-pair",t),old:new ks("old",t),new:new ks("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(F_(c,t,n,a)===-1){var v=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(B){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Fr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),g(this._fragmentFiber.child,!1,My,t,A,r)}this._eventListeners=c}};function My(t,n,a,r){return S(t).addEventListener(n,a,r),!1}mi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=F_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Fr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,yy,t,a,u),r.splice(n,1),c!==null&&c()}};function yy(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Fr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function I_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function F_(t,n,a,r){if(t.length===0)return-1;r=I_(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&I_(c.optionsOrUseCapture)===r)return u}return-1}mi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},mi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,B_,t,void 0,void 0)};function B_(t,n){return t.tag===6?!1:(t=S(t),Oy(t,n))}mi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!B_(n[a],t);a--);};function jh(t,n){return n.push(t),!1}mi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=S(t),t=il(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,Ey,t,void 0,void 0))};function Ey(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,Ty,t,void 0,void 0)};function Ty(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,by,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function by(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Gi=[],$h=!1;function Ay(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),$h||($h=!0,Py(function(){$h=!1;var r=Gi;Gi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Ry,t,void 0,void 0),t};function Ry(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,jh,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=y(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&c&&v&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cy(t,n,a,r,u){var c=It(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=_(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,L),n===null?n=!1:(g(n,!0,I,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,L),n===null?n=!1:(g(n,!0,N,c,r),c=M,C=M=null,n=c!==null)),n):!1}function z_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),z_(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),z_(u,a)):S(u).scrollIntoView(t),r+=a?-1:1}};function wy(t,n){return t=S(t),H_(t,n),!1}function H_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function G_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Fr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var v=0,A=0;A<Gi.length;A++){var B=Gi[A];(B.fragmentInstance!==n||B.observer!==c||B.instance!==t)&&(Gi[v++]=B)}Gi.length=v,c.observe(t)}),H_(t,n))}function Dy(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Fr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Ay(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function td(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":td(a),Ct(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Ny(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=wi(t.nextSibling),t===null)break}return null}function Uy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=wi(t.nextSibling),t===null))return null;return t}function V_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=wi(t.nextSibling),t===null))return null;return t}function ed(t){return t.data==="$?"||t.data==="$~"}function nd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ly(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function wi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var id=null;function X_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return wi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function k_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Oy(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function Py(t){D_(function(){D_(function(n){return t(n)})})}function W_(t,n,a){switch(n=il(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function q_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ve(t,n,r,null,cy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),Ct(t)}function ad(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ct(t)}var Di=new Map,Y_=new Set;function al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Aa=Ht.d;Ht.d={f:Iy,r:Fy,D:By,C:zy,L:Hy,m:Gy,X:Xy,S:Vy,M:ky};function Iy(){var t=Aa.f(),n=Hu();return t||n}function Fy(t){var n=qt(t);n!==null&&n.tag===5&&n.type==="form"?Kg(n):Aa.r(t)}var Br=typeof document>"u"?null:document;function Z_(t,n,a){var r=Br;if(r&&typeof n=="string"&&n){var u=yi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Y_.has(u)||(Y_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Fn(n,"link",t),Ot(n),r.head.appendChild(n)))}}function By(t){Aa.D(t),Z_("dns-prefetch",t,null)}function zy(t,n){Aa.C(t,n),Z_("preconnect",t,n)}function Hy(t,n,a){Aa.L(t,n,a);var r=Br;if(r&&t&&n){var u='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+yi(a.imageSizes)+'"]')):u+='[href="'+yi(t)+'"]';var c=u;switch(n){case"style":c=zr(t);break;case"script":c=Hr(t)}if(!(Di.has(c)||(t=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(sl(c))||n==="script"&&r.querySelector(rl(c))))){var v=r.createElement("link");Fn(v,"link",t),n==="style"&&(v[Xt]=!0,v.onload=v.onerror=function(){ve(v)}),Ot(v),r.head.appendChild(v)}}}function Gy(t,n){Aa.m(t,n);var a=Br;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Hr(t)}if(!Di.has(c)&&(t=E({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(c)))return}r=a.createElement("link"),Fn(r,"link",t),Ot(r),a.head.appendChild(r)}}}function Vy(t,n,a){Aa.S(t,n,a);var r=Br;if(r&&t){var u=fe(r).hoistableStyles,c=zr(t);n=n||"default";var v=u.get(c);if(!v){var A={loading:0,preload:null};if(v=r.querySelector(sl(c)))A.loading=5;else{t=E({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&sd(t,a);var B=v=r.createElement("link");Ot(B),Fn(B,"link",t),B._p=new Promise(function(Q,ot){B.onload=Q,B.onerror=ot}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Yu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:A},u.set(c,v)}}}function Xy(t,n){Aa.X(t,n);var a=Br;if(a&&t){var r=fe(a).hoistableScripts,u=Hr(t),c=r.get(u);c||(c=a.querySelector(rl(u)),c||(t=E({src:t,async:!0},n),(n=Di.get(u))&&rd(t,n),c=a.createElement("script"),Ot(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function ky(t,n){Aa.M(t,n);var a=Br;if(a&&t){var r=fe(a).hoistableScripts,u=Hr(t),c=r.get(u);c||(c=a.querySelector(rl(u)),c||(t=E({src:t,async:!0,type:"module"},n),(n=Di.get(u))&&rd(t,n),c=a.createElement("script"),Ot(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function K_(t,n,a,r){var u=(u=hn.current)?al(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zr(a.href),n=fe(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zr(a.href);var c=fe(u).hoistableStyles,v=c.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,v),(c=u.querySelector(sl(t)))?c._p||(v.instance=c,v.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),Wy(u,t,c,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Hr(a),n=fe(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function zr(t){return'href="'+yi(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function Q_(t){return E({},t,{"data-precedence":t.precedence,precedence:null})}function Wy(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=ve.bind(null,n),Fn(n,"link",a),Ot(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Hr(t){return'[src="'+yi(t)+'"]'}function rl(t){return"script[async]"+t}function J_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Ot(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ot(r),Fn(r,"style",u),Yu(r,a.precedence,t),n.instance=r;case"stylesheet":u=zr(a.href);var c=t.querySelector(sl(u));if(c)return n.state.loading|=4,n.instance=c,Ot(c),c;r=Q_(a),(u=Di.get(u))&&sd(r,u),c=(t.ownerDocument||t).createElement("link"),Ot(c);var v=c;return v._p=new Promise(function(A,B){v.onload=A,v.onerror=B}),Fn(c,"link",r),n.state.loading|=4,Yu(c,a.precedence,t),n.instance=c;case"script":return c=Hr(a.src),(u=t.querySelector(rl(c)))?(n.instance=u,Ot(u),u):(r=a,(u=Di.get(c))&&(r=E({},a),rd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ot(u),Fn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yu(r,a.precedence,t));return n.instance}function Yu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,v=0;v<r.length;v++){var A=r[v];if(A.dataset.precedence===n)c=A;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Zu=null;function j_(t,n,a){if(Zu===null){var r=new Map,u=Zu=new Map;u.set(a,r)}else u=Zu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Rt]||c[xn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var v=c.getAttribute(n)||"";v=t+v;var A=r.get(v);A?A.push(c):r.set(v,[c])}}return r}function od(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function qy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ev(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=ev(n),t.suspenseyImages.push(n)),t=Ky.bind(t),n.decode().then(t,t))}function Yy(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=zr(r.href),c=n.querySelector(sl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ol.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ot(c);return}c=n.ownerDocument||n,r=Q_(r),(u=Di.get(u))&&sd(r,u),c=c.createElement("link"),Ot(c);var v=c;v._p=new Promise(function(A,B){v.onload=A,v.onerror=B}),Fn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ol.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ku=0;function Zy(t,n){return t.stylesheets&&t.count===0&&Ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Ku===0&&(Ku=62500*hy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ku?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function iv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ol(){this.count--,iv(this)}function Ky(){this.imgCount--,iv(this)}var Qu=null;function Ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qu=new Map,n.forEach(Qy,t),Qu=null,ol.call(t))}function Qy(t,n){if(!(n.state.loading&4)){var a=Qu.get(t);if(a)var r=a.get(null);else{a=new Map,Qu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var v=u[c];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),c=a.get(v)||r,c===r&&a.set(null,u),a.set(v,u),this.count++,r=ol.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Gr={$$typeof:$,Provider:null,Consumer:null,_currentValue:Me,_currentValue2:Me,_threadCount:0};function Jy(t,n,a,r,u,c,v,A,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nr(0),this.hiddenUpdates=nr(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function av(t,n,a,r,u,c,v,A,B,Q,ot,_t){return t=new Jy(t,n,a,v,B,Q,ot,_t,A),n=1,c===!0&&(n|=24),c=$n(3,null,null,n),t.current=c,c.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Af(c),t}function sv(t){return t?(t=dr,t):dr}function rv(t,n,a,r,u,c){u=sv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ya(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Za(t,r,n),a!==null&&(ii(a,t,n),Bo(a,t,n))}function ov(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ld(t,n){ov(t,n),(t=t.alternate)&&ov(t,n)}function lv(t){if(t.tag===13||t.tag===31){var n=Rs(t,67108864);n!==null&&ii(n,t,67108864),ld(t,67108864)}}function uv(t){if(t.tag===13||t.tag===31){var n=pi();n=Mo(n);var a=Rs(t,n);a!==null&&ii(a,t,n),ld(t,n)}}var Vr=!0;function jy(t,n,a,r){var u=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=2,ud(t,n,a,r)}finally{Ht.p=c,Mt.T=u}}function $y(t,n,a,r){var u=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=8,ud(t,n,a,r)}finally{Ht.p=c,Mt.T=u}}function ud(t,n,a,r){if(Vr){var u=cd(r);if(u===null)kh(t,n,r,ju,a),fv(t,r);else if(eE(u,t,n,a,r))r.stopPropagation();else if(fv(t,r),n&4&&-1<tE.indexOf(t)){for(;u!==null;){var c=qt(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var v=Oi(c.pendingLanes);if(v!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;v;){var B=1<<31-kt(v);A.entanglements[1]|=B,v&=~B}aa(c),(Pe&6)===0&&(Fu=ht()+500,tl(0))}}break;case 31:case 13:A=Rs(c,2),A!==null&&ii(A,c,2),Hu(),ld(c,2)}if(c=cd(r),c===null&&kh(t,n,r,ju,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else kh(t,n,r,null,a)}}function cd(t){return t=Zc(t),fd(t)}var ju=null;function fd(t){if(ju=null,t=It(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ju=t,null}function cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Dt:return 2;case z:return 8;case pt:case dt:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var hd=!1,rs=null,os=null,ls=null,ll=new Map,ul=new Map,us=[],tE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fv(t,n){switch(t){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":ll.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function cl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=qt(n),n!==null&&lv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function eE(t,n,a,r,u){switch(n){case"focusin":return rs=cl(rs,t,n,a,r,u),!0;case"dragenter":return os=cl(os,t,n,a,r,u),!0;case"mouseover":return ls=cl(ls,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return ll.set(c,cl(ll.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,ul.set(c,cl(ul.get(c)||null,t,n,a,r,u)),!0}return!1}function hv(t){var n=It(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bl(t.priority,function(){uv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bl(t.priority,function(){uv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $u(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Yc=r,a.target.dispatchEvent(r),Yc=null}else return n=qt(a),n!==null&&lv(n),t.blockedOn=a,!1;n.shift()}return!0}function dv(t,n,a){$u(t)&&a.delete(n)}function nE(){hd=!1,rs!==null&&$u(rs)&&(rs=null),os!==null&&$u(os)&&(os=null),ls!==null&&$u(ls)&&(ls=null),ll.forEach(dv),ul.forEach(dv)}function tc(t,n){t.blockedOn===n&&(t.blockedOn=null,hd||(hd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nE)))}var ec=null;function pv(t){ec!==t&&(ec=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ec===t&&(ec=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(fd(r||a)===null)continue;break}var c=qt(a);c!==null&&(t.splice(n,3),n-=3,Yf(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Xr(t){function n(B){return tc(B,t)}rs!==null&&tc(rs,t),os!==null&&tc(os,t),ls!==null&&tc(ls,t),ll.forEach(n),ul.forEach(n);for(var a=0;a<us.length;a++){var r=us[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)hv(a),a.blockedOn===null&&us.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],v=u[Un]||null;if(typeof c=="function")v||pv(a);else if(v){var A=null;if(c&&c.hasAttribute("formAction")){if(u=c,v=c[Un]||null)A=v.formAction;else if(fd(u)!==null)continue}else A=v.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),pv(a)}}}function mv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dd(t){this._internalRoot=t}nc.prototype.render=dd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=pi();rv(a,r,t,n,null,null)},nc.prototype.unmount=dd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;rv(t.current,2,null,t,null,null),Hu(),n[R]=null}};function nc(t){this._internalRoot=t}nc.prototype.unstable_scheduleHydration=function(t){if(t){var n=yo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<us.length&&n!==0&&n<us[a].priority;a++);us.splice(a,0,t),a===0&&hv(t)}};var gv=e.version;if(gv!=="19.3.1")throw Error(s(527,gv,"19.3.1"));Ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var iE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ic=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ic.isDisabled&&ic.supportsFiber)try{Kt=ic.inject(iE),jt=ic}catch{}}return hl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=s0,c=r0,v=o0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=av(t,1,!1,null,null,a,r,null,u,c,v,mv),t[R]=n.current,Xh(t),new dd(n)},hl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=s0,v=r0,A=o0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=av(t,1,!0,n,a??null,r,u,B,c,v,A,mv),n.context=sv(null),a=n.current,r=pi(),r=Mo(r),u=Ya(r),u.callback=null,Za(a,u,r),a=r,n.current.lanes=a,Fa(n,a),aa(n),t[R]=n.current,Xh(t),new nc(n)},hl.version="19.3.1",hl}var Av;function dE(){if(Av)return gd.exports;Av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=hE(),gd.exports}var pE=dE();const ac=[{id:"jelly",shape:"cube",name:"Jelly cube",note:"Clear with glitter",color:"#87cdda",face:!1,defaultEffect:"clear"},{id:"drop",shape:"drop",name:"Jelly Drop",note:"A sparkling teardrop with a soft rounded tip",color:"#92cde3",face:!1,defaultEffect:"clear"},{id:"cheese",shape:"cheese",name:"Cheese",note:"A cheese wedge with little holes",color:"#f3be4d",face:!1,defaultEffect:"glitter"},{id:"mochi",shape:"mochi",name:"Mochi",note:"The original little cloud",color:"#a996ee",face:!0,defaultEffect:"glitter"}],mE=[{id:"glitter",label:"✦ Glitter"},{id:"clear",label:"Clear ✦"}],gE={version:1,archetype:"mochi",proportions:{width:1.18,height:.88,depth:1.08},color:"#87cdda",finish:"matte",softness:.84,compressibility:.78,recoverySeconds:4.5,damping:.88};function Cl(o){const e=o.proportions,i=Math.cbrt(e.width*e.height*e.depth);return{radii:[1.22*e.width/i,.92*e.height/i,1.08*e.depth/i],edgeCompliance:2e-6+o.softness**2*12e-5,volumeCompliance:2e-7+o.compressibility**2*4e-5,tetherCompliance:3e-6+o.softness**2*45e-5,contactCompliance:25e-6+(1-o.softness)**2*.0012,dampingRate:3+o.damping*32,memoryFraction:Math.min(.98,.35+o.recoverySeconds*.14),recoveryTau:o.recoverySeconds/Math.log(10),creepTau:.6,roughness:o.finish==="matte"?.83:.48}}class _E{constructor(){this.enabled=!1,this.mode="gel",this.recordings=new Map,this.context=void 0,this.recording=void 0,this.master=void 0,this.sources=new Set,this.generation=0,this.nextPulse=0,this.wasPressed=!1}async enable(){const e=++this.generation,i=this.mode;try{if(!this.context){const s=window.AudioContext??window.webkitAudioContext;if(!s)return!1;this.context=new s,this.master=this.context.createGain(),this.master.gain.value=.65,this.master.connect(this.context.destination)}if(this.context.resume().catch(()=>{}),this.recording=this.recordings.get(i),!this.recording){const l=await fetch(`/crispy-squishy/audio/${i==="gel"?"gel.mp3":"crinkle.mp3"}`,{signal:AbortSignal.timeout(15e3)});if(!l.ok)throw new Error("Recording unavailable");const f=await this.context.decodeAudioData(await l.arrayBuffer());if(f.duration<2)throw new Error("Recording too short");if(this.recordings.set(i,f),e!==this.generation)return!1;this.recording=f}return e!==this.generation?!1:(this.enabled=!0,!0)}catch{return e!==this.generation||(this.enabled=!1,this.quiet(),await this.context?.suspend().catch(()=>{})),!1}}async disable(e=!0){this.generation+=1,this.enabled=!1,this.quiet(),e&&await this.context?.suspend().catch(()=>{})}quiet(){for(const e of this.sources)try{e.stop()}catch{}this.sources.clear(),this.wasPressed=!1,this.nextPulse=0}resume(){this.context&&this.context.resume().catch(()=>{})}update(e,i){const s=this.context;if(!this.enabled||!s||!this.recording||s.state!=="running"||document.hidden)return;const l=s.currentTime,f=i>0,h=this.wasPressed&&!f;if(this.wasPressed=f,!f&&!h||f&&l<this.nextPulse||this.sources.size>=2)return;const d=Math.min(1,Math.max(0,i)),m=s.createBufferSource(),p=s.createGain(),x=h?.28:this.mode==="gel"?1.1+.25*d:.65+.18*d,g=this.mode==="gel"?1:.92;m.buffer=this.recording,m.playbackRate.value=g;const _=h?.12:.2+.5*d;p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(_,l+.035),p.gain.setValueAtTime(_,l+x-.12),p.gain.linearRampToValueAtTime(0,l+x),m.connect(p),p.connect(this.master),this.sources.add(m),m.onended=()=>{this.sources.delete(m),m.disconnect(),p.disconnect()};const y=Math.max(0,this.recording.duration-x*g);m.start(l,Math.random()*y,x*g),this.nextPulse=l+x-.08}}const kp="187",vE=0,Rv=1,SE=2,Tl=1,xE=2,Ml=3,Ks=0,Qn=1,Wi=2,so=0,bl=1,Cv=2,wv=3,Dv=4,ME=5,ao=100,yE=101,EE=102,TE=103,bE=104,AE=200,RE=201,CE=202,wE=203,PS=204,IS=205,DE=206,NE=207,UE=208,LE=209,OE=210,PE=211,IE=212,FE=213,BE=214,Jd=0,jd=1,$d=2,wl=3,tp=4,ep=5,np=6,ip=7,Wp=0,zE=1,HE=2,La=0,FS=1,BS=2,zS=3,qp=4,HS=5,GS=6,VS=7,XS=300,lo=301,Dl=302,xd=303,Md=304,ap=1e3,Ua=1001,sp=1002,zn=1003,GE=1004,sc=1005,si=1006,yd=1007,vs=1008,vi=1009,kS=1010,WS=1011,Nl=1012,Yp=1013,ca=1014,qi=1015,fa=1016,Zp=1017,Kp=1018,uo=1020,qS=35902,YS=35899,ZS=1021,KS=1022,la=1023,xs=1026,Ss=1027,Qp=1028,Jp=1029,Qs=1030,jp=1031,$p=1033,Dc=33776,Nc=33777,Uc=33778,Lc=33779,rp=35840,op=35841,lp=35842,up=35843,cp=36196,fp=37492,hp=37496,dp=37488,pp=37489,Pc=37490,mp=37491,gp=37808,_p=37809,vp=37810,Sp=37811,xp=37812,Mp=37813,yp=37814,Ep=37815,Tp=37816,bp=37817,Ap=37818,Rp=37819,Cp=37820,wp=37821,Dp=36492,Np=36494,Up=36495,Lp=36283,Op=36284,Ic=36285,Pp=36286,VE=3200,Fc=0,XE=1,_s="",ai="srgb",Bc="srgb-linear",zc="linear",Xe="srgb",Ed=7680,kE=519,WE=512,qE=513,YE=514,QS=515,ZE=516,KE=517,JS=518,jS=519,QE=35044,Nv="300 es",Yi=2e3,Ul=2001;function JE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Hc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function jE(){const o=Hc("canvas");return o.style.display="block",o}const Uv={};function Lv(...o){const e="THREE."+o.shift();console.log(e,...o)}function $S(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=$S(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ue(...o){o=$S(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function ro(...o){const e=o.join(" ");e in Uv||(Uv[e]=!0,oe(...o))}function $E(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const tT={[Jd]:Jd,[$d]:np,[tp]:tp,[wl]:ep,[jd]:jd,[np]:$d,[ip]:ip,[ep]:wl};class js{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=Math.PI/180,Ip=180/Math.PI;function Il(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function eT(o,e){return(o%e+e)%e}function bd(o,e,i){return(1-i)*o+i*e}function nT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function tm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iT(o,e){if(e.constructor===Float32Array)return o;const i=tm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function aT(o,e){if(e.constructor===Float32Array)return o;const i=tm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const fm=class fm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fm.prototype.isVector2=!0;let xe=fm;class po{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let m=s[l+0],p=s[l+1],x=s[l+2],g=s[l+3],_=f[h+0],y=f[h+1],T=f[h+2],D=f[h+3];if(g!==D||m!==_||p!==y||x!==T){let S=m*_+p*y+x*T+g*D;S<0&&(_=-_,y=-y,T=-T,D=-D,S=-S);let M=1-d;if(S<.9995){const C=Math.acos(S),I=Math.sin(C);M=Math.sin(M*C)/I,d=Math.sin(d*C)/I,m=m*M+_*d,p=p*M+y*d,x=x*M+T*d,g=g*M+D*d}else{m=m*M+_*d,p=p*M+y*d,x=x*M+T*d,g=g*M+D*d;const C=1/Math.sqrt(m*m+p*p+x*x+g*g);m*=C,p*=C,x*=C,g*=C}}e[i]=m,e[i+1]=p,e[i+2]=x,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],m=s[l+1],p=s[l+2],x=s[l+3],g=f[h],_=f[h+1],y=f[h+2],T=f[h+3];return e[i]=d*T+x*g+m*y-p*_,e[i+1]=m*T+x*_+p*g-d*y,e[i+2]=p*T+x*y+d*_-m*g,e[i+3]=x*T-d*g-m*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),x=d(l/2),g=d(f/2),_=m(s/2),y=m(l/2),T=m(f/2);switch(h){case"XYZ":this._x=_*x*g+p*y*T,this._y=p*y*g-_*x*T,this._z=p*x*T+_*y*g,this._w=p*x*g-_*y*T;break;case"YXZ":this._x=_*x*g+p*y*T,this._y=p*y*g-_*x*T,this._z=p*x*T-_*y*g,this._w=p*x*g+_*y*T;break;case"ZXY":this._x=_*x*g-p*y*T,this._y=p*y*g+_*x*T,this._z=p*x*T+_*y*g,this._w=p*x*g-_*y*T;break;case"ZYX":this._x=_*x*g-p*y*T,this._y=p*y*g+_*x*T,this._z=p*x*T-_*y*g,this._w=p*x*g+_*y*T;break;case"YZX":this._x=_*x*g+p*y*T,this._y=p*y*g+_*x*T,this._z=p*x*T-_*y*g,this._w=p*x*g-_*y*T;break;case"XZY":this._x=_*x*g-p*y*T,this._y=p*y*g-_*x*T,this._z=p*x*T+_*y*g,this._w=p*x*g+_*y*T;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],m=i[9],p=i[2],x=i[6],g=i[10],_=s+d+g;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(x-m)*y,this._y=(f-p)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(x-m)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(f+p)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(f-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(m+x)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(f+p)/y,this._y=(m+x)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,m=i._y,p=i._z,x=i._w;return this._x=s*x+h*d+l*p-f*m,this._y=l*x+h*m+f*d-s*p,this._z=f*x+h*p+s*m-l*d,this._w=h*x-s*d-l*m-f*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,f=-f,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),x=Math.sin(p);m=Math.sin(m*p)/x,i=Math.sin(i*p)/x,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hm=class hm{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Ov.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Ov.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),x=2*(d*i-f*l),g=2*(f*s-h*i);return this.x=i+m*p+h*g-d*x,this.y=s+m*x+d*p-f*g,this.z=l+m*g+f*x-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-f*d,this.y=f*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hm.prototype.isVector3=!0;let rt=hm;const Ad=new rt,Ov=new po,dm=class dm{constructor(e,i,s,l,f,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,p)}set(e,i,s,l,f,h,d,m,p){const x=this.elements;return x[0]=e,x[1]=l,x[2]=d,x[3]=i,x[4]=f,x[5]=m,x[6]=s,x[7]=h,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],x=s[4],g=s[7],_=s[2],y=s[5],T=s[8],D=l[0],S=l[3],M=l[6],C=l[1],I=l[4],N=l[7],L=l[2],O=l[5],E=l[8];return f[0]=h*D+d*C+m*L,f[3]=h*S+d*I+m*O,f[6]=h*M+d*N+m*E,f[1]=p*D+x*C+g*L,f[4]=p*S+x*I+g*O,f[7]=p*M+x*N+g*E,f[2]=_*D+y*C+T*L,f[5]=_*S+y*I+T*O,f[8]=_*M+y*N+T*E,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],x=e[8];return i*h*x-i*d*p-s*f*x+s*d*m+l*f*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],x=e[8],g=x*h-d*p,_=d*m-x*f,y=p*f-h*m,T=i*g+s*_+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return e[0]=g*D,e[1]=(l*p-x*s)*D,e[2]=(d*s-l*h)*D,e[3]=_*D,e[4]=(x*i-l*m)*D,e[5]=(l*f-d*i)*D,e[6]=y*D,e[7]=(s*m-p*i)*D,e[8]=(h*i-s*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const m=Math.cos(f),p=Math.sin(f);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rd.makeScale(e,i)),this}rotate(e){return ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rd.makeRotation(-e)),this}translate(e,i){return ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dm.prototype.isMatrix3=!0;let le=dm;const Rd=new le,Pv=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iv=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sT(){const o={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Xe&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?zc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Bc]:{primaries:e,whitePoint:s,transfer:zc,toXYZ:Pv,fromXYZ:Iv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:Pv,fromXYZ:Iv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),o}const Ce=sT();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class rT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{kr===void 0&&(kr=Hc("canvas")),kr.width=e.width,kr.height=e.height;const l=kr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=kr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Hc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Oa(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oT=0;class em{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Il(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Cd(l[h].image)):f.push(Cd(l[h]))}else f=Cd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let lT=0;const wd=new rt;class kn extends js{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,s=Ua,l=Ua,f=si,h=vs,d=la,m=vi,p=kn.DEFAULT_ANISOTROPY,x=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=Il(),this.name="",this.source=new em(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wd).x}get height(){return this.source.getSize(wd).y}get depth(){return this.source.getSize(wd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==XS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ap:e.x=e.x-Math.floor(e.x);break;case Ua:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ap:e.y=e.y-Math.floor(e.y);break;case Ua:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=XS;kn.DEFAULT_ANISOTROPY=1;const pm=class pm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const m=e.elements,p=m[0],x=m[4],g=m[8],_=m[1],y=m[5],T=m[9],D=m[2],S=m[6],M=m[10];if(Math.abs(x-_)<.01&&Math.abs(g-D)<.01&&Math.abs(T-S)<.01){if(Math.abs(x+_)<.1&&Math.abs(g+D)<.1&&Math.abs(T+S)<.1&&Math.abs(p+y+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(p+1)/2,N=(y+1)/2,L=(M+1)/2,O=(x+_)/4,E=(g+D)/4,w=(T+S)/4;return I>N&&I>L?I<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(I),l=O/s,f=E/s):N>L?N<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(N),s=O/l,f=w/l):L<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(L),s=E/f,l=w/f),this.set(s,l,f,i),this}let C=Math.sqrt((S-T)*(S-T)+(g-D)*(g-D)+(_-x)*(_-x));return Math.abs(C)<.001&&(C=1),this.x=(S-T)/C,this.y=(g-D)/C,this.z=(_-x)/C,this.w=Math.acos((p+y+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pm.prototype.isVector4=!0;let rn=pm;class uT extends js{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new kn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new em(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends uT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class tx extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cT extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gc=class Gc{constructor(e,i,s,l,f,h,d,m,p,x,g,_,y,T,D,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,p,x,g,_,y,T,D,S)}set(e,i,s,l,f,h,d,m,p,x,g,_,y,T,D,S){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=f,M[5]=h,M[9]=d,M[13]=m,M[2]=p,M[6]=x,M[10]=g,M[14]=_,M[3]=y,M[7]=T,M[11]=D,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),x=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const _=h*x,y=h*g,T=d*x,D=d*g;i[0]=m*x,i[4]=-m*g,i[8]=p,i[1]=y+T*p,i[5]=_-D*p,i[9]=-d*m,i[2]=D-_*p,i[6]=T+y*p,i[10]=h*m}else if(e.order==="YXZ"){const _=m*x,y=m*g,T=p*x,D=p*g;i[0]=_+D*d,i[4]=T*d-y,i[8]=h*p,i[1]=h*g,i[5]=h*x,i[9]=-d,i[2]=y*d-T,i[6]=D+_*d,i[10]=h*m}else if(e.order==="ZXY"){const _=m*x,y=m*g,T=p*x,D=p*g;i[0]=_-D*d,i[4]=-h*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*x,i[9]=D-_*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const _=h*x,y=h*g,T=d*x,D=d*g;i[0]=m*x,i[4]=T*p-y,i[8]=_*p+D,i[1]=m*g,i[5]=D*p+_,i[9]=y*p-T,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const _=h*m,y=h*p,T=d*m,D=d*p;i[0]=m*x,i[4]=D-_*g,i[8]=T*g+y,i[1]=g,i[5]=h*x,i[9]=-d*x,i[2]=-p*x,i[6]=y*g+T,i[10]=_-D*g}else if(e.order==="XZY"){const _=h*m,y=h*p,T=d*m,D=d*p;i[0]=m*x,i[4]=-g,i[8]=p*x,i[1]=_*g+D,i[5]=h*x,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*x,i[10]=D*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fT,e,hT)}lookAt(e,i,s){const l=this.elements;return gi.subVectors(e,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),fs.crossVectors(s,gi),fs.lengthSq()===0&&(Math.abs(s.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),fs.crossVectors(s,gi)),fs.normalize(),rc.crossVectors(gi,fs),l[0]=fs.x,l[4]=rc.x,l[8]=gi.x,l[1]=fs.y,l[5]=rc.y,l[9]=gi.y,l[2]=fs.z,l[6]=rc.z,l[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],x=s[1],g=s[5],_=s[9],y=s[13],T=s[2],D=s[6],S=s[10],M=s[14],C=s[3],I=s[7],N=s[11],L=s[15],O=l[0],E=l[4],w=l[8],W=l[12],H=l[1],F=l[5],j=l[9],lt=l[13],G=l[2],$=l[6],Y=l[10],k=l[14],ft=l[3],it=l[7],ut=l[11],xt=l[15];return f[0]=h*O+d*H+m*G+p*ft,f[4]=h*E+d*F+m*$+p*it,f[8]=h*w+d*j+m*Y+p*ut,f[12]=h*W+d*lt+m*k+p*xt,f[1]=x*O+g*H+_*G+y*ft,f[5]=x*E+g*F+_*$+y*it,f[9]=x*w+g*j+_*Y+y*ut,f[13]=x*W+g*lt+_*k+y*xt,f[2]=T*O+D*H+S*G+M*ft,f[6]=T*E+D*F+S*$+M*it,f[10]=T*w+D*j+S*Y+M*ut,f[14]=T*W+D*lt+S*k+M*xt,f[3]=C*O+I*H+N*G+L*ft,f[7]=C*E+I*F+N*$+L*it,f[11]=C*w+I*j+N*Y+L*ut,f[15]=C*W+I*lt+N*k+L*xt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],m=e[9],p=e[13],x=e[2],g=e[6],_=e[10],y=e[14],T=e[3],D=e[7],S=e[11],M=e[15],C=m*y-p*_,I=d*y-p*g,N=d*_-m*g,L=h*y-p*x,O=h*_-m*x,E=h*g-d*x;return i*(D*C-S*I+M*N)-s*(T*C-S*L+M*O)+l*(T*I-D*L+M*E)-f*(T*N-D*O+S*E)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[1],h=e[5],d=e[9],m=e[2],p=e[6],x=e[10];return i*(h*x-d*p)-s*(f*x-d*m)+l*(f*p-h*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],x=e[8],g=e[9],_=e[10],y=e[11],T=e[12],D=e[13],S=e[14],M=e[15],C=i*d-s*h,I=i*m-l*h,N=i*p-f*h,L=s*m-l*d,O=s*p-f*d,E=l*p-f*m,w=x*D-g*T,W=x*S-_*T,H=x*M-y*T,F=g*S-_*D,j=g*M-y*D,lt=_*M-y*S,G=C*lt-I*j+N*F+L*H-O*W+E*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/G;return e[0]=(d*lt-m*j+p*F)*$,e[1]=(l*j-s*lt-f*F)*$,e[2]=(D*E-S*O+M*L)*$,e[3]=(_*O-g*E-y*L)*$,e[4]=(m*H-h*lt-p*W)*$,e[5]=(i*lt-l*H+f*W)*$,e[6]=(S*N-T*E-M*I)*$,e[7]=(x*E-_*N+y*I)*$,e[8]=(h*j-d*H+p*w)*$,e[9]=(s*H-i*j-f*w)*$,e[10]=(T*O-D*N+M*C)*$,e[11]=(g*N-x*O-y*C)*$,e[12]=(d*W-h*F-m*w)*$,e[13]=(i*F-s*W+l*w)*$,e[14]=(D*I-T*L-S*C)*$,e[15]=(x*L-g*I+_*C)*$,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,m=e.z,p=f*h,x=f*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,x*d+s,x*m-l*h,0,p*m-l*d,x*m+l*h,f*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,m=i._w,p=f+f,x=h+h,g=d+d,_=f*p,y=f*x,T=f*g,D=h*x,S=h*g,M=d*g,C=m*p,I=m*x,N=m*g,L=s.x,O=s.y,E=s.z;return l[0]=(1-(D+M))*L,l[1]=(y+N)*L,l[2]=(T-I)*L,l[3]=0,l[4]=(y-N)*O,l[5]=(1-(_+M))*O,l[6]=(S+C)*O,l[7]=0,l[8]=(T+I)*E,l[9]=(S-C)*E,l[10]=(1-(_+D))*E,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let h=Wr.set(l[0],l[1],l[2]).length();const d=Wr.set(l[4],l[5],l[6]).length(),m=Wr.set(l[8],l[9],l[10]).length();f<0&&(h=-h),Vi.copy(this);const p=1/h,x=1/d,g=1/m;return Vi.elements[0]*=p,Vi.elements[1]*=p,Vi.elements[2]*=p,Vi.elements[4]*=x,Vi.elements[5]*=x,Vi.elements[6]*=x,Vi.elements[8]*=g,Vi.elements[9]*=g,Vi.elements[10]*=g,i.setFromRotationMatrix(Vi),s.x=h,s.y=d,s.z=m,this}makePerspective(e,i,s,l,f,h,d=Yi,m=!1){const p=this.elements,x=2*f/(i-e),g=2*f/(s-l),_=(i+e)/(i-e),y=(s+l)/(s-l);let T,D;if(m)T=f/(h-f),D=h*f/(h-f);else if(d===Yi)T=-(h+f)/(h-f),D=-2*h*f/(h-f);else if(d===Ul)T=-h/(h-f),D=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Yi,m=!1){const p=this.elements,x=2/(i-e),g=2/(s-l),_=-(i+e)/(i-e),y=-(s+l)/(s-l);let T,D;if(m)T=1/(h-f),D=h/(h-f);else if(d===Yi)T=-2/(h-f),D=-(h+f)/(h-f);else if(d===Ul)T=-1/(h-f),D=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Gc.prototype.isMatrix4=!0;let Ye=Gc;const Wr=new rt,Vi=new Ye,fT=new rt(0,0,0),hT=new rt(1,1,1),fs=new rt,rc=new rt,gi=new rt,Fv=new Ye,Bv=new po;class Pa{constructor(e=0,i=0,s=0,l=Pa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],m=l[1],p=l[5],x=l[9],g=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,y),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-x,y),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Fv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Bv.setFromEuler(this),this.setFromQuaternion(Bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pa.DEFAULT_ORDER="XYZ";class nm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dT=0;const zv=new rt,qr=new po,Ra=new Ye,oc=new rt,dl=new rt,pT=new rt,mT=new po,Hv=new rt(1,0,0),Gv=new rt(0,1,0),Vv=new rt(0,0,1),Xv={type:"added"},gT={type:"removed"},Yr={type:"childadded",child:null},Dd={type:"childremoved",child:null};class yn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=Il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new rt,i=new Pa,s=new po,l=new rt(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new le}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Hv,e)}rotateY(e){return this.rotateOnAxis(Gv,e)}rotateZ(e){return this.rotateOnAxis(Vv,e)}translateOnAxis(e,i){return zv.copy(e).applyQuaternion(this.quaternion),this.position.add(zv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Hv,e)}translateY(e){return this.translateOnAxis(Gv,e)}translateZ(e){return this.translateOnAxis(Vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?oc.copy(e):oc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(dl,oc,this.up):Ra.lookAt(oc,dl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),qr.setFromRotationMatrix(Ra),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xv),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(gT),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xv),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,pT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,mT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let h=0,d=f.length;h<d;h++)f[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const g=m[p];f(e.shapes,g)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(f(e.materials,this.material[m]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(f(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),x=h(e.images),g=h(e.shapes),_=h(e.skeletons),y=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),x.length>0&&(s.images=x),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const m=[];for(const p in d){const x=d[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new rt(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yl extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _T={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const D of e.hand.values()){const S=i.getJointPose(D,s),M=this._getHandJoint(p,D);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const x=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],_=x.position.distanceTo(g.position),y=.02,T=.005;p.inputState.pinching&&_>y+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(_T)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new yl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},lc={h:0,s:0,l:0};function Ud(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ce.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Ce.workingColorSpace){if(e=eT(e,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Ud(h,f,e+1/3),this.g=Ud(h,f,e),this.b=Ud(h,f,e-1/3)}return Ce.colorSpaceToWorking(this,l),this}setStyle(e,i=ai){function s(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:oe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ai){const s=ex[e.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return Ce.workingToColorSpace(Xn.copy(this),e),Math.round(Ae(Xn.r*255,0,255))*65536+Math.round(Ae(Xn.g*255,0,255))*256+Math.round(Ae(Xn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,f=Xn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let m,p;const x=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=x<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-f)/g+(l<f?6:0);break;case l:m=(f-s)/g+2;break;case f:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ai){Ce.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,s=Xn.g,l=Xn.b;return e!==ai?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+i,hs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(hs),e.getHSL(lc);const s=bd(hs.h,lc.h,i),l=bd(hs.s,lc.s,i),f=bd(hs.l,lc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new me;me.NAMES=ex;class nx extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pa,this.environmentIntensity=1,this.environmentRotation=new Pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xi=new rt,Ca=new rt,Ld=new rt,wa=new rt,Zr=new rt,Kr=new rt,kv=new rt,Od=new rt,Pd=new rt,Id=new rt,Fd=new rn,Bd=new rn,zd=new rn;class Li{constructor(e=new rt,i=new rt,s=new rt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Xi.subVectors(e,i),l.cross(Xi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Xi.subVectors(l,i),Ca.subVectors(s,i),Ld.subVectors(e,i);const h=Xi.dot(Xi),d=Xi.dot(Ca),m=Xi.dot(Ld),p=Ca.dot(Ca),x=Ca.dot(Ld),g=h*p-d*d;if(g===0)return f.set(0,0,0),null;const _=1/g,y=(p*m-d*x)*_,T=(h*x-d*m)*_;return f.set(1-y-T,T,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,s,l,f,h,d,m){return this.getBarycoord(e,i,s,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,wa.x),m.addScaledVector(h,wa.y),m.addScaledVector(d,wa.z),m)}static getInterpolatedAttribute(e,i,s,l,f,h){return Fd.setScalar(0),Bd.setScalar(0),zd.setScalar(0),Fd.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Fd,f.x),h.addScaledVector(Bd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,s,l){return Xi.subVectors(s,i),Ca.subVectors(e,i),Xi.cross(Ca).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Xi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Zr.subVectors(l,s),Kr.subVectors(f,s),Od.subVectors(e,s);const m=Zr.dot(Od),p=Kr.dot(Od);if(m<=0&&p<=0)return i.copy(s);Pd.subVectors(e,l);const x=Zr.dot(Pd),g=Kr.dot(Pd);if(x>=0&&g<=x)return i.copy(l);const _=m*g-x*p;if(_<=0&&m>=0&&x<=0&&m-x>0)return h=m/(m-x),i.copy(s).addScaledVector(Zr,h);Id.subVectors(e,f);const y=Zr.dot(Id),T=Kr.dot(Id);if(T>=0&&y<=T)return i.copy(f);const D=y*p-m*T;if(D<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(Kr,d);const S=x*T-y*g;if(S<=0&&g-x>=0&&y-T>=0)return kv.subVectors(f,l),d=(g-x)/(g-x+(y-T)),i.copy(l).addScaledVector(kv,d);const M=1/(S+D+_);return h=D*M,d=_*M,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $s{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ki.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ki.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ki.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,ki):ki.fromBufferAttribute(f,h),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),cc.subVectors(this.max,pl),Qr.subVectors(e.a,pl),Jr.subVectors(e.b,pl),jr.subVectors(e.c,pl),ds.subVectors(Jr,Qr),ps.subVectors(jr,Jr),Ws.subVectors(Qr,jr);let i=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ws.z,Ws.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ws.z,0,-Ws.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ws.y,Ws.x,0];return!Hd(i,Qr,Jr,jr,cc)||(i=[1,0,0,0,1,0,0,0,1],!Hd(i,Qr,Jr,jr,cc))?!1:(fc.crossVectors(ds,ps),i=[fc.x,fc.y,fc.z],Hd(i,Qr,Jr,jr,cc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Da=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ki=new rt,uc=new $s,Qr=new rt,Jr=new rt,jr=new rt,ds=new rt,ps=new rt,Ws=new rt,pl=new rt,cc=new rt,fc=new rt,qs=new rt;function Hd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){qs.fromArray(o,f);const d=l.x*Math.abs(qs.x)+l.y*Math.abs(qs.y)+l.z*Math.abs(qs.z),m=e.dot(qs),p=i.dot(qs),x=s.dot(qs);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>d)return!1}return!0}const vn=new rt,hc=new xe;let vT=0;class ri extends js{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=QE,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)hc.fromBufferAttribute(this,i),hc.applyMatrix3(e),this.setXY(i,hc.x,hc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):iT(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):aT(e,this.array)}}class ix extends ri{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ax extends ri{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Jn extends ri{constructor(e,i,s){super(new Float32Array(e),i,s)}}const ST=new $s,ml=new rt,Gd=new rt;class mo{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ST.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Gd)),this.expandByPoint(ml.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xT=0;const Ni=new Ye,Vd=new yn,$r=new rt,_i=new $s,gl=new $s,wn=new rt;class Si extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(JE(e)?ax:ix)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new le().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,i,s){return Ni.makeTranslation(e,i,s),this.applyMatrix4(Ni),this}scale(e,i,s){return Ni.makeScale(e,i,s),this.applyMatrix4(Ni),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Jn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];_i.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const s=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(_i.min,gl.min),_i.expandByPoint(wn),wn.addVectors(_i.max,gl.max),_i.expandByPoint(wn)):(_i.expandByPoint(gl.min),_i.expandByPoint(gl.max))}_i.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)wn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(wn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],m=this.morphTargetsRelative;for(let p=0,x=d.count;p<x;p++)wn.fromBufferAttribute(d,p),m&&($r.fromBufferAttribute(e,p),wn.add($r)),l=Math.max(l,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new ri(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],m=[],p=new Uint8Array(s.count);for(let W=0;W<s.count;W++)d[W]=new rt,m[W]=new rt;const x=new rt,g=new rt,_=new rt,y=new xe,T=new xe,D=new xe,S=new rt,M=new rt;function C(W,H,F){p[W]=p[H]=p[F]=1,x.fromBufferAttribute(s,W),g.fromBufferAttribute(s,H),_.fromBufferAttribute(s,F),y.fromBufferAttribute(f,W),T.fromBufferAttribute(f,H),D.fromBufferAttribute(f,F),g.sub(x),_.sub(x),T.sub(y),D.sub(y);const j=1/(T.x*D.y-D.x*T.y);isFinite(j)&&(S.copy(g).multiplyScalar(D.y).addScaledVector(_,-T.y).multiplyScalar(j),M.copy(_).multiplyScalar(T.x).addScaledVector(g,-D.x).multiplyScalar(j),d[W].add(S),d[H].add(S),d[F].add(S),m[W].add(M),m[H].add(M),m[F].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,H=I.length;W<H;++W){const F=I[W],j=F.start,lt=F.count;for(let G=j,$=j+lt;G<$;G+=3)C(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const N=new rt,L=new rt,O=new rt,E=new rt;function w(W){O.fromBufferAttribute(l,W),E.copy(O);const H=d[W];N.copy(H),N.sub(O.multiplyScalar(O.dot(H))).normalize(),L.crossVectors(E,H);const j=L.dot(m[W])<0?-1:1;h.setXYZW(W,N.x,N.y,N.z,j)}for(let W=0,H=s.count;W<H;++W)p[W]&&w(W);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ri(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new rt,f=new rt,h=new rt,d=new rt,m=new rt,p=new rt,x=new rt,g=new rt;if(e)for(let _=0,y=e.count;_<y;_+=3){const T=e.getX(_+0),D=e.getX(_+1),S=e.getX(_+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),h.fromBufferAttribute(i,S),x.subVectors(h,f),g.subVectors(l,f),x.cross(g),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),d.add(x),m.add(x),p.add(x),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(D,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),f.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),x.subVectors(h,f),g.subVectors(l,f),x.cross(g),s.setXYZ(_+0,x.x,x.y,x.z),s.setXYZ(_+1,x.x,x.y,x.z),s.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,m){const p=d.array,x=d.itemSize,g=d.normalized,_=new p.constructor(m.length*x);let y=0,T=0;for(let D=0,S=m.length;D<S;D++){d.isInterleavedBufferAttribute?y=m[D]*d.data.stride+d.offset:y=m[D]*x;for(let M=0;M<x;M++)_[T++]=p[y++]}return new ri(_,x,g)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Si,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const m=[],p=f[d];for(let x=0,g=p.length;x<g;x++){const _=p[x],y=e(_,s);m.push(y)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let g=0,_=p.length;g<_;g++){const y=p[g];x.push(y.toJSON(e.data))}x.length>0&&(l[m]=x,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const x=l[p];this.setAttribute(p,x.clone(i))}const f=e.morphAttributes;for(const p in f){const x=[],g=f[p];for(let _=0,y=g.length;_<y;_++)x.push(g[_].clone(i));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,x=h.length;p<x;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xd=new rt,MT=new rt,yT=new le;class gs{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Xd.subVectors(s,i).cross(MT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Xd),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||yT.getNormalMatrix(e),l=this.coplanarPoint(Xd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ET=0;class ys extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=Il(),this.name="",this.type="Material",this.blending=bl,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=PS,this.blendDst=IS,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=wl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ed,this.stencilZFail=Ed,this.stencilZPass=Ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new gs().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Na=new rt,kd=new rt,dc=new rt,pc=new rt;class im{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){kd.copy(e).add(i).multiplyScalar(.5),dc.copy(i).sub(e).normalize(),pc.copy(this.origin).sub(kd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(dc),d=pc.dot(this.direction),m=-pc.dot(dc),p=pc.lengthSq(),x=Math.abs(1-h*h);let g,_,y,T;if(x>0)if(g=h*m-d,_=h*d-m,T=f*x,g>=0)if(_>=-T)if(_<=T){const D=1/x;g*=D,_*=D,y=g*(g+h*_+2*d)+_*(h*g+_+2*m)+p}else _=f,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;else _=-f,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;else _<=-T?(g=Math.max(0,-(-h*f+d)),_=g>0?-f:Math.min(Math.max(-f,-m),f),y=-g*g+_*(_+2*m)+p):_<=T?(g=0,_=Math.min(Math.max(-f,-m),f),y=_*(_+2*m)+p):(g=Math.max(0,-(h*f+d)),_=g>0?f:Math.min(Math.max(-f,-m),f),y=-g*g+_*(_+2*m)+p);else _=h>0?-f:f,g=Math.max(0,-(h*_+d)),y=-g*g+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(kd).addScaledVector(dc,_),y}intersectSphere(e,i){if(e.radius<0)return null;Na.subVectors(e.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,m;const p=1/this.direction.x,x=1/this.direction.y,g=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),x>=0?(f=(e.min.y-_.y)*x,h=(e.max.y-_.y)*x):(f=(e.max.y-_.y)*x,h=(e.min.y-_.y)*x),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-_.z)*g,m=(e.max.z-_.z)*g):(d=(e.max.z-_.z)*g,m=(e.min.z-_.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,s,l,f){const h=this.origin,d=this.direction,m=d.x,p=d.y,x=d.z,g=e.x-h.x,_=e.y-h.y,y=e.z-h.z,T=i.x-h.x,D=i.y-h.y,S=i.z-h.z,M=s.x-h.x,C=s.y-h.y,I=s.z-h.z,N=Math.abs(m),L=Math.abs(p),O=Math.abs(x);let E,w,W,H,F,j,lt,G,$,Y,k,ft;if(N>=L&&N>=O?(W=m,j=g,$=T,ft=M,m>=0?(E=p,w=x,H=_,F=y,lt=D,G=S,Y=C,k=I):(E=x,w=p,H=y,F=_,lt=S,G=D,Y=I,k=C)):L>=O?(W=p,j=_,$=D,ft=C,p>=0?(E=x,w=m,H=y,F=g,lt=S,G=T,Y=I,k=M):(E=m,w=x,H=g,F=y,lt=T,G=S,Y=M,k=I)):(W=x,j=y,$=S,ft=I,x>=0?(E=m,w=p,H=g,F=_,lt=T,G=D,Y=M,k=C):(E=p,w=m,H=_,F=g,lt=D,G=T,Y=C,k=M)),W===0)return null;const it=E/W,ut=w/W,xt=1/W,Vt=H-it*j,$t=F-ut*j,U=lt-it*$,J=G-ut*$,St=Y-it*ft,yt=k-ut*ft,Et=St*J-yt*U,zt=Vt*yt-$t*St,te=U*$t-J*Vt;if(l){if(Et<0||zt<0||te<0)return null}else if((Et<0||zt<0||te<0)&&(Et>0||zt>0||te>0))return null;const Mt=Et+zt+te;if(Mt===0)return null;const Ht=xt*(Et*j+zt*$+te*ft);return(Mt>0?Ht<0:Ht>0)?null:this.at(Ht/Mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fp extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wv=new Ye,Ys=new im,mc=new mo,qv=new rt,gc=new rt,_c=new rt,vc=new rt,Wd=new rt,Sc=new rt,Yv=new rt,xc=new rt;class cn extends yn{constructor(e=new Si,i=new Fp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Sc.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const x=d[m],g=f[m];x!==0&&(Wd.fromBufferAttribute(g,e),h?Sc.addScaledVector(Wd,x):Sc.addScaledVector(Wd.sub(i),x))}i.add(Sc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(f),Ys.copy(e.ray).recast(e.near),!(mc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(mc,qv)===null||Ys.origin.distanceToSquared(qv)>(e.far-e.near)**2))&&(Wv.copy(f).invert(),Ys.copy(e.ray).applyMatrix4(Wv),!(s.boundingBox!==null&&Ys.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ys)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,p=f.attributes.uv,x=f.attributes.uv1,g=f.attributes.normal,_=f.groups,y=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,D=_.length;T<D;T++){const S=_[T],M=h[S.materialIndex],C=Math.max(S.start,y.start),I=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let N=C,L=I;N<L;N+=3){const O=d.getX(N),E=d.getX(N+1),w=d.getX(N+2);l=Mc(this,M,e,s,p,x,g,O,E,w),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),D=Math.min(d.count,y.start+y.count);for(let S=T,M=D;S<M;S+=3){const C=d.getX(S),I=d.getX(S+1),N=d.getX(S+2);l=Mc(this,h,e,s,p,x,g,C,I,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,D=_.length;T<D;T++){const S=_[T],M=h[S.materialIndex],C=Math.max(S.start,y.start),I=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let N=C,L=I;N<L;N+=3){const O=N,E=N+1,w=N+2;l=Mc(this,M,e,s,p,x,g,O,E,w),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),D=Math.min(m.count,y.start+y.count);for(let S=T,M=D;S<M;S+=3){const C=S,I=S+1,N=S+2;l=Mc(this,h,e,s,p,x,g,C,I,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function TT(o,e,i,s,l,f,h,d){let m;if(e.side===Qn?m=s.intersectTriangle(h,f,l,!0,d):m=s.intersectTriangle(l,f,h,e.side===Ks,d),m===null)return null;xc.copy(d),xc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(xc);return p<i.near||p>i.far?null:{distance:p,point:xc.clone(),object:o}}function Mc(o,e,i,s,l,f,h,d,m,p){o.getVertexPosition(d,gc),o.getVertexPosition(m,_c),o.getVertexPosition(p,vc);const x=TT(o,e,i,s,gc,_c,vc,Yv);if(x){const g=new rt;Li.getBarycoord(Yv,gc,_c,vc,g),l&&(x.uv=Li.getInterpolatedAttribute(l,d,m,p,g,new xe)),f&&(x.uv1=Li.getInterpolatedAttribute(f,d,m,p,g,new xe)),h&&(x.normal=Li.getInterpolatedAttribute(h,d,m,p,g,new rt),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const _={a:d,b:m,c:p,normal:new rt,materialIndex:0};Li.getNormal(gc,_c,vc,_.normal),x.face=_,x.barycoord=g}return x}class sx extends kn{constructor(e=null,i=1,s=1,l,f,h,d,m,p=zn,x=zn,g,_){super(null,h,d,m,p,x,l,f,g,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zv extends ri{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const to=new Ye,Kv=new Ye,yc=[],Qv=new $s,bT=new Ye,_l=new cn,vl=new mo;class AT extends cn{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Zv(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,bT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new $s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,to),Qv.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Qv)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,to),vl.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(vl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,f=s.length+1,h=e*f+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(s),e.ray.intersectsSphere(vl)!==!1))for(let f=0;f<l;f++){this.getMatrixAt(f,to),Kv.multiplyMatrices(s,to),_l.matrixWorld=Kv,_l.raycast(e,yc);for(let h=0,d=yc.length;h<d;h++){const m=yc[h];m.instanceId=f,m.object=this,i.push(m)}yc.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new Zv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new sx(new Float32Array(l*this.count),l,this.count,Qp,qi));const f=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*e;return f[m]=d,f.set(s,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zs=new mo,RT=new xe(.5,.5),Ec=new rt;class Ll{constructor(e=new gs,i=new gs,s=new gs,l=new gs,f=new gs,h=new gs){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Yi,s=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],m=f[2],p=f[3],x=f[4],g=f[5],_=f[6],y=f[7],T=f[8],D=f[9],S=f[10],M=f[11],C=f[12],I=f[13],N=f[14],L=f[15];if(l[0].setComponents(p-h,y-x,M-T,L-C).normalize(),l[1].setComponents(p+h,y+x,M+T,L+C).normalize(),l[2].setComponents(p+d,y+g,M+D,L+I).normalize(),l[3].setComponents(p-d,y-g,M-D,L-I).normalize(),s)l[4].setComponents(m,_,S,N).normalize(),l[5].setComponents(p-m,y-_,M-S,L-N).normalize();else if(l[4].setComponents(p-m,y-_,M-S,L-N).normalize(),i===Yi)l[5].setComponents(p+m,y+_,M+S,L+N).normalize();else if(i===Ul)l[5].setComponents(m,_,S,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);const i=RT.distanceTo(e.center);return Zs.radius=.7071067811865476+i,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Ec.x=l.normal.x>0?e.max.x:e.min.x,Ec.y=l.normal.y>0?e.max.y:e.min.y,Ec.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Jv=new Ye;class am{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];Jv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new Ll),s[l].setFromProjectionMatrix(Jv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new Ll),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new am().copy(this)}}class rx extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jv=new Ye,Bp=new im,Tc=new mo,bc=new rt;class CT extends yn{constructor(e=new Si,i=new rx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Tc.copy(s.boundingSphere),Tc.applyMatrix4(l),Tc.radius+=f,e.ray.intersectsSphere(Tc)===!1)return;jv.copy(l).invert(),Bp.copy(e.ray).applyMatrix4(jv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,g=s.attributes.position;if(p!==null){const _=Math.max(0,h.start),y=Math.min(p.count,h.start+h.count);for(let T=_,D=y;T<D;T++){const S=p.getX(T);bc.fromBufferAttribute(g,S),$v(bc,S,m,l,e,i,this)}}else{const _=Math.max(0,h.start),y=Math.min(g.count,h.start+h.count);for(let T=_,D=y;T<D;T++)bc.fromBufferAttribute(g,T),$v(bc,T,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function $v(o,e,i,s,l,f,h){const d=Bp.distanceSqToPoint(o);if(d<i){const m=new rt;Bp.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;f.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class ox extends kn{constructor(e=[],i=lo,s,l,f,h,d,m,p,x){super(e,i,s,l,f,h,d,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zp extends kn{constructor(e,i,s,l,f,h,d,m,p){super(e,i,s,l,f,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class co extends kn{constructor(e,i,s=ca,l,f,h,d=zn,m=zn,p,x=xs,g=1){if(x!==xs&&x!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:g};super(_,l,f,h,d,m,x,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class lx extends co{constructor(e,i=ca,s=lo,l,f,h=zn,d=zn,m,p=xs){const x={width:e,height:e,depth:1},g=[x,x,x,x,x,x];super(e,e,i,s,l,f,h,d,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ux extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class go extends Si{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const m=[],p=[],x=[],g=[];let _=0,y=0;T("z","y","x",-1,-1,s,i,e,h,f,0),T("z","y","x",1,-1,s,i,-e,h,f,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,f,4),T("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(m),this.setAttribute("position",new Jn(p,3)),this.setAttribute("normal",new Jn(x,3)),this.setAttribute("uv",new Jn(g,2));function T(D,S,M,C,I,N,L,O,E,w,W){const H=N/E,F=L/w,j=N/2,lt=L/2,G=O/2,$=E+1,Y=w+1;let k=0,ft=0;const it=new rt;for(let ut=0;ut<Y;ut++){const xt=ut*F-lt;for(let Vt=0;Vt<$;Vt++){const $t=Vt*H-j;it[D]=$t*C,it[S]=xt*I,it[M]=G,p.push(it.x,it.y,it.z),it[D]=0,it[S]=0,it[M]=O>0?1:-1,x.push(it.x,it.y,it.z),g.push(Vt/E),g.push(1-ut/w),k+=1}}for(let ut=0;ut<w;ut++)for(let xt=0;xt<E;xt++){const Vt=_+xt+$*ut,$t=_+xt+$*(ut+1),U=_+(xt+1)+$*(ut+1),J=_+(xt+1)+$*ut;m.push(Vt,$t,J),m.push($t,U,J),ft+=6}d.addGroup(y,ft,W),y+=ft,_+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sm extends Si{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const f=[],h=[],d=[],m=[],p=new rt,x=new xe;h.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const y=s+g/i*l;p.x=e*Math.cos(y),p.y=e*Math.sin(y),h.push(p.x,p.y,p.z),d.push(0,0,1),x.x=(h[_]/e+1)/2,x.y=(h[_+1]/e+1)/2,m.push(x.x,x.y)}for(let g=1;g<=i;g++)f.push(g,g+1,0);this.setIndex(f),this.setAttribute("position",new Jn(h,3)),this.setAttribute("normal",new Jn(d,3)),this.setAttribute("uv",new Jn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fo extends Si{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,x=m+1,g=e/d,_=i/m,y=[],T=[],D=[],S=[];for(let M=0;M<x;M++){const C=M*_-h;for(let I=0;I<p;I++){const N=I*g-f;T.push(N,-C,0),D.push(0,0,1),S.push(I/d),S.push(1-M/m)}}for(let M=0;M<m;M++)for(let C=0;C<d;C++){const I=C+p*M,N=C+p*(M+1),L=C+1+p*(M+1),O=C+1+p*M;y.push(I,N,O),y.push(N,L,O)}this.setIndex(y),this.setAttribute("position",new Jn(T,3)),this.setAttribute("normal",new Jn(D,3)),this.setAttribute("uv",new Jn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class rm extends Si{constructor(e=.5,i=1,s=32,l=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:f,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],m=[],p=[],x=[];let g=e;const _=(i-e)/l,y=new rt,T=new xe;for(let D=0;D<=l;D++){for(let S=0;S<=s;S++){const M=f+S/s*h;y.x=g*Math.cos(M),y.y=g*Math.sin(M),m.push(y.x,y.y,y.z),p.push(0,0,1),T.x=(y.x/i+1)/2,T.y=(y.y/i+1)/2,x.push(T.x,T.y)}g+=_}for(let D=0;D<l;D++){const S=D*(s+1);for(let M=0;M<s;M++){const C=M+S,I=C,N=C+s+1,L=C+s+2,O=C+1;d.push(I,N,O),d.push(N,L,O)}}this.setIndex(d),this.setAttribute("position",new Jn(m,3)),this.setAttribute("normal",new Jn(p,3)),this.setAttribute("uv",new Jn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class wT extends ys{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function ho(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(tS(l))l.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(tS(l[0])){const f=[];for(let h=0,d=l.length;h<d;h++)f[h]=l[h].clone();e[i][s]=f}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=ho(o[i]);for(const l in s)e[l]=s[l]}return e}function tS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function DT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function cx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const NT={clone:ho,merge:Kn};var UT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Js extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UT,this.fragmentShader=LT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=DT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new me().setHex(l.value);break;case"v2":this.uniforms[s].value=new xe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new rt().fromArray(l.value);break;case"v4":this.uniforms[s].value=new rn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new le().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Ye().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class OT extends Js{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ol extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class PT extends Ol{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class IT extends ys{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=Wp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class FT extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=VE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class BT extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class om extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class zT extends om{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const qd=new Ye,eS=new rt,nS=new rt;class fx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;eS.setFromMatrixPosition(e.matrixWorld),i.position.copy(eS),nS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(nS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){qd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(qd,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,h=l?l.z/f.x:1,d=l?l.w/f.y:1,m=l?l.x/f.x:0,p=l?l.y/f.y:0;e.coordinateSystem===Ul||e.reversedDepth?i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),i.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ac=new rt,Rc=new po,sa=new rt;class hx extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Rc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,sa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Ac,Rc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new rt,iS=new xe,aS=new xe;class Ui extends hx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ip*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ip*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,i){return this.getViewBounds(e,iS,aS),i.subVectors(aS,iS)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Td*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;f+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class HT extends fx{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}}class GT extends om{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new HT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class dx extends hx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=x*this.view.offsetY,m=d-x*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class VT extends fx{constructor(){super(new dx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yd extends om{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new VT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const eo=-90,no=1;class Hp extends yn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(eo,no,e,i);l.layers=this.layers,this.add(l);const f=new Ui(eo,no,e,i);f.layers=this.layers,this.add(f);const h=new Ui(eo,no,e,i);h.layers=this.layers,this.add(h);const d=new Ui(eo,no,e,i);d.layers=this.layers,this.add(d);const m=new Ui(eo,no,e,i);m.layers=this.layers,this.add(m);const p=new Ui(eo,no,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,m]=i;for(const p of i)this.remove(p);if(e===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ul)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,p,x]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=D,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(g,_,y),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class XT extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const sS=new Ye;class kT{constructor(e,i,s=0,l=1/0){this.ray=new im(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new nm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Ue("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return sS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sS),this}intersectObject(e,i=!0,s=[]){return Gp(e,this,s,i),s.sort(rS),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)Gp(e[l],this,s,i);return s.sort(rS),s}}function rS(o,e){return o.distance-e.distance}function Gp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Gp(f[h],e,i,!0)}}function oS(o,e,i,s){const l=WT(s);switch(i){case ZS:return o*e;case Qp:return o*e/l.components*l.byteLength;case Jp:return o*e/l.components*l.byteLength;case Qs:return o*e*2/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case KS:return o*e*3/l.components*l.byteLength;case la:return o*e*4/l.components*l.byteLength;case $p:return o*e*4/l.components*l.byteLength;case Dc:case Nc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:case up:return Math.max(o,16)*Math.max(e,8)/4;case rp:case lp:return Math.max(o,8)*Math.max(e,8)/2;case cp:case fp:case dp:case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hp:case Pc:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Dp:case Np:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ic:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function WT(o){switch(o){case vi:case kS:return{byteLength:1,components:1};case Nl:case WS:case fa:return{byteLength:2,components:1};case Zp:case Kp:return{byteLength:2,components:4};case ca:case Yp:case qi:return{byteLength:4,components:1};case qS:case YS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kp}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kp);function px(){let o=null,e=!1,i=null,s=null;function l(f,h){s=o.requestAnimationFrame(l),i(f,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function qT(o){const e=new WeakMap;function i(d,m){const p=d.array,x=d.usage,g=p.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,p,x),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const x=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,x);else{g.sort((y,T)=>y.start-T.start);let _=0;for(let y=1;y<g.length;y++){const T=g[_],D=g[y];D.start<=T.start+T.count+1?T.count=Math.max(T.count,D.start+D.count-T.start):(++_,g[_]=D)}g.length=_+1;for(let y=0,T=g.length;y<T;y++){const D=g[y];o.bufferSubData(p,D.start*x.BYTES_PER_ELEMENT,x,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:f,update:h}}var YT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZT=`#ifdef USE_ALPHAHASH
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
#endif`,KT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$T=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,_1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,k1=`uniform sampler2D dfgLUT;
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
}`,W1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nb=`#if defined( USE_POINTS_UV )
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
#endif`,ib=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lb=`#ifdef USE_MORPHTARGETS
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
#endif`,ub=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mb=`#ifdef USE_NORMALMAP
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
#endif`,gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_b=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ab=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nb=`float getShadowMask() {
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
}`,Ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lb=`#ifdef USE_SKINNING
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
#endif`,Ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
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
#endif`,Ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hb=`#ifdef USE_TRANSMISSION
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
#endif`,Gb=`#ifdef USE_TRANSMISSION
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
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yb=`uniform sampler2D t2D;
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kb=`uniform float backgroundBlurriness;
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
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
}`,$b=`#if DEPTH_PACKING == 3200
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
}`,tA=`#define DISTANCE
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
}`,eA=`#define DISTANCE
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
}`,nA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`uniform float scale;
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
}`,sA=`uniform vec3 diffuse;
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
}`,rA=`#include <common>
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
}`,oA=`uniform vec3 diffuse;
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
}`,lA=`#define LAMBERT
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
}`,uA=`#define LAMBERT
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
}`,cA=`#define MATCAP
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
}`,fA=`#define MATCAP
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
}`,hA=`#define NORMAL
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
}`,dA=`#define NORMAL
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
}`,pA=`#define PHONG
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
}`,mA=`#define PHONG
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
}`,gA=`#define STANDARD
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
}`,_A=`#define STANDARD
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
}`,vA=`#define TOON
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
}`,SA=`#define TOON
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
}`,xA=`uniform float size;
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
}`,MA=`uniform vec3 diffuse;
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
}`,yA=`#include <common>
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
}`,EA=`uniform vec3 color;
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
}`,TA=`uniform float rotation;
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
}`,bA=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:YT,alphahash_pars_fragment:ZT,alphamap_fragment:KT,alphamap_pars_fragment:QT,alphatest_fragment:JT,alphatest_pars_fragment:jT,aomap_fragment:$T,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:n1,begin_vertex:i1,beginnormal_vertex:a1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:f1,color_fragment:h1,color_pars_fragment:d1,color_pars_vertex:p1,color_vertex:m1,common:g1,defaultnormal_vertex:_1,displacementmap_pars_vertex:v1,displacementmap_vertex:S1,emissivemap_fragment:x1,emissivemap_pars_fragment:M1,colorspace_fragment:y1,colorspace_pars_fragment:E1,envmap_fragment:T1,envmap_common_pars_fragment:b1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:B1,envmap_vertex:C1,fog_vertex:w1,fog_pars_vertex:D1,fog_fragment:N1,fog_pars_fragment:U1,gradientmap_pars_fragment:L1,lightmap_pars_fragment:O1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:I1,lights_pars_begin:F1,lights_toon_fragment:z1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:V1,lights_physical_fragment:X1,lights_physical_pars_fragment:k1,lights_fragment_begin:W1,lights_fragment_maps:q1,lights_fragment_end:Y1,lightprobes_pars_fragment:Z1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:j1,map_fragment:$1,map_pars_fragment:tb,map_particle_fragment:eb,map_particle_pars_fragment:nb,metalnessmap_fragment:ib,metalnessmap_pars_fragment:ab,morphinstance_vertex:sb,morphcolor_vertex:rb,morphnormal_vertex:ob,morphtarget_pars_vertex:lb,morphtarget_vertex:ub,normal_fragment_begin:cb,normal_fragment_maps:fb,normal_pars_fragment:hb,normal_pars_vertex:db,normal_vertex:pb,normalmap_pars_fragment:mb,clearcoat_normal_fragment_begin:gb,clearcoat_normal_fragment_maps:_b,clearcoat_pars_fragment:vb,iridescence_pars_fragment:Sb,opaque_fragment:xb,packing:Mb,premultiplied_alpha_fragment:yb,project_vertex:Eb,dithering_fragment:Tb,dithering_pars_fragment:bb,roughnessmap_fragment:Ab,roughnessmap_pars_fragment:Rb,shadowmap_pars_fragment:Cb,shadowmap_pars_vertex:wb,shadowmap_vertex:Db,shadowmask_pars_fragment:Nb,skinbase_vertex:Ub,skinning_pars_vertex:Lb,skinning_vertex:Ob,skinnormal_vertex:Pb,specularmap_fragment:Ib,specularmap_pars_fragment:Fb,tonemapping_fragment:Bb,tonemapping_pars_fragment:zb,transmission_fragment:Hb,transmission_pars_fragment:Gb,uv_pars_fragment:Vb,uv_pars_vertex:Xb,uv_vertex:kb,worldpos_vertex:Wb,background_vert:qb,background_frag:Yb,backgroundCube_vert:Zb,backgroundCube_frag:Kb,cube_vert:Qb,cube_frag:Jb,depth_vert:jb,depth_frag:$b,distance_vert:tA,distance_frag:eA,equirect_vert:nA,equirect_frag:iA,linedashed_vert:aA,linedashed_frag:sA,meshbasic_vert:rA,meshbasic_frag:oA,meshlambert_vert:lA,meshlambert_frag:uA,meshmatcap_vert:cA,meshmatcap_frag:fA,meshnormal_vert:hA,meshnormal_frag:dA,meshphong_vert:pA,meshphong_frag:mA,meshphysical_vert:gA,meshphysical_frag:_A,meshtoon_vert:vA,meshtoon_frag:SA,points_vert:xA,points_frag:MA,shadow_vert:yA,shadow_frag:EA,sprite_vert:TA,sprite_frag:bA},Gt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},oa={basic:{uniforms:Kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Kn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Kn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new me(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Kn([Gt.points,Gt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Kn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Kn([Gt.common,Gt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Kn([Gt.sprite,Gt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Kn([Gt.common,Gt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Kn([Gt.lights,Gt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};oa.physical={uniforms:Kn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Cc={r:0,b:0,g:0},AA=new Ye,mx=new le;mx.set(-1,0,0,0,1,0,0,0,1);function RA(o,e,i,s,l,f){const h=new me(0);let d=l===!0?0:1,m,p,x=null,g=0,_=null;function y(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){const N=C.backgroundBlurriness>0;I=e.get(I,N)}return I}function T(C){let I=!1;const N=y(C);N===null?S(h,d):N&&N.isColor&&(S(N,1),I=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,f):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(C,I){const N=y(I);N&&N.isCubeTexture?(p===void 0&&(p=new cn(new go(1,1,1),new Js({name:"BackgroundCubeMaterial",uniforms:ho(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=N,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(AA.makeRotationFromEuler(I.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(mx),p.material.toneMapped=Ce.getTransfer(N.colorSpace)!==Xe,(x!==N||g!==N.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,x=N,g=N.version,_=o.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)):N&&N.isTexture&&(m===void 0&&(m=new cn(new fo(2,2),new Js({name:"BackgroundMaterial",uniforms:ho(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=N,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.toneMapped=Ce.getTransfer(N.colorSpace)!==Xe,N.matrixAutoUpdate===!0&&N.updateMatrix(),m.material.uniforms.uvTransform.value.copy(N.matrix),(x!==N||g!==N.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,x=N,g=N.version,_=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function S(C,I){C.getRGB(Cc,cx(o)),i.buffers.color.setClear(Cc.r,Cc.g,Cc.b,I,f)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,I=1){h.set(C),d=I,S(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,S(h,d)},render:T,addToRenderList:D,dispose:M}}function CA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let f=l,h=!1;function d(F,j,lt,G,$){let Y=!1;const k=g(F,G,lt,j);f!==k&&(f=k,p(f.object)),Y=y(F,G,lt,$),Y&&T(F,G,lt,$),$!==null&&e.update($,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,N(F,j,lt,G),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function m(){return o.createVertexArray()}function p(F){return o.bindVertexArray(F)}function x(F){return o.deleteVertexArray(F)}function g(F,j,lt,G){const $=G.wireframe===!0;let Y=s[j.id];Y===void 0&&(Y={},s[j.id]=Y);const k=F.isInstancedMesh===!0?F.id:0;let ft=Y[k];ft===void 0&&(ft={},Y[k]=ft);let it=ft[lt.id];it===void 0&&(it={},ft[lt.id]=it);let ut=it[$];return ut===void 0&&(ut=_(m()),it[$]=ut),ut}function _(F){const j=[],lt=[],G=[];for(let $=0;$<i;$++)j[$]=0,lt[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:lt,attributeDivisors:G,object:F,attributes:{},index:null}}function y(F,j,lt,G){const $=f.attributes,Y=j.attributes;let k=0;const ft=lt.getAttributes();for(const it in ft)if(ft[it].location>=0){const xt=$[it];let Vt=Y[it];if(Vt===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(Vt=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(Vt=F.instanceColor)),xt===void 0||xt.attribute!==Vt||Vt&&xt.data!==Vt.data)return!0;k++}return f.attributesNum!==k||f.index!==G}function T(F,j,lt,G){const $={},Y=j.attributes;let k=0;const ft=lt.getAttributes();for(const it in ft)if(ft[it].location>=0){let xt=Y[it];xt===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));const Vt={};Vt.attribute=xt,xt&&xt.data&&(Vt.data=xt.data),$[it]=Vt,k++}f.attributes=$,f.attributesNum=k,f.index=G}function D(){const F=f.newAttributes;for(let j=0,lt=F.length;j<lt;j++)F[j]=0}function S(F){M(F,0)}function M(F,j){const lt=f.newAttributes,G=f.enabledAttributes,$=f.attributeDivisors;lt[F]=1,G[F]===0&&(o.enableVertexAttribArray(F),G[F]=1),$[F]!==j&&(o.vertexAttribDivisor(F,j),$[F]=j)}function C(){const F=f.newAttributes,j=f.enabledAttributes;for(let lt=0,G=j.length;lt<G;lt++)j[lt]!==F[lt]&&(o.disableVertexAttribArray(lt),j[lt]=0)}function I(F,j,lt,G,$,Y,k){k===!0?o.vertexAttribIPointer(F,j,lt,$,Y):o.vertexAttribPointer(F,j,lt,G,$,Y)}function N(F,j,lt,G){D();const $=G.attributes,Y=lt.getAttributes(),k=j.defaultAttributeValues;for(const ft in Y){const it=Y[ft];if(it.location>=0){let ut=$[ft];if(ut===void 0&&(ft==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),ft==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor)),ut!==void 0){const xt=ut.normalized,Vt=ut.itemSize,$t=e.get(ut);if($t===void 0)continue;const U=$t.buffer,J=$t.type,St=$t.bytesPerElement,yt=J===o.INT||J===o.UNSIGNED_INT||ut.gpuType===Yp;if(ut.isInterleavedBufferAttribute){const Et=ut.data,zt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,te=ut.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Mt=0;Mt<it.locationSize;Mt++)M(it.location+Mt,Et.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Mt=0;Mt<it.locationSize;Mt++)S(it.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Mt=0;Mt<it.locationSize;Mt++)I(it.location+Mt,Vt/it.locationSize,J,xt,zt*St,(te+Vt/it.locationSize*Mt)*St,yt)}else{if(ut.isInstancedBufferAttribute){for(let Et=0;Et<it.locationSize;Et++)M(it.location+Et,ut.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<it.locationSize;Et++)S(it.location+Et);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Et=0;Et<it.locationSize;Et++)I(it.location+Et,Vt/it.locationSize,J,xt,Vt*St,Vt/it.locationSize*Et*St,yt)}}else if(k!==void 0){const xt=k[ft];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(it.location,xt);break;case 3:o.vertexAttrib3fv(it.location,xt);break;case 4:o.vertexAttrib4fv(it.location,xt);break;default:o.vertexAttrib1fv(it.location,xt)}}}}C()}function L(){W();for(const F in s){const j=s[F];for(const lt in j){const G=j[lt];for(const $ in G){const Y=G[$];for(const k in Y)x(Y[k].object),delete Y[k];delete G[$]}}delete s[F]}}function O(F){if(s[F.id]===void 0)return;const j=s[F.id];for(const lt in j){const G=j[lt];for(const $ in G){const Y=G[$];for(const k in Y)x(Y[k].object),delete Y[k];delete G[$]}}delete s[F.id]}function E(F){for(const j in s){const lt=s[j];for(const G in lt){const $=lt[G];if($[F.id]===void 0)continue;const Y=$[F.id];for(const k in Y)x(Y[k].object),delete Y[k];delete $[F.id]}}}function w(F){for(const j in s){const lt=s[j],G=F.isInstancedMesh===!0?F.id:0,$=lt[G];if($!==void 0){for(const Y in $){const k=$[Y];for(const ft in k)x(k[ft].object),delete k[ft];delete $[Y]}delete lt[G],Object.keys(lt).length===0&&delete s[j]}}}function W(){H(),h=!0,f!==l&&(f=l,p(f.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:W,resetDefaultState:H,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:E,initAttributes:D,enableAttribute:S,disableUnusedAttributes:C}}function wA(o,e,i){let s;function l(m){s=m}function f(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function h(m,p,x){x!==0&&(o.drawArraysInstanced(s,m,p,x),i.update(p,s,x))}function d(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,x);let _=0;for(let y=0;y<x;y++)_+=p[y];i.update(_,s,1)}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function DA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==la&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const w=E===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==vi&&E!==qi&&!w&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const x=m(p);x!==p&&(oe("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:C,maxVaryings:I,maxFragmentUniforms:N,maxSamples:L,samples:O}}function NA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new gs,d=new le,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const y=g.length!==0||_||s!==0||l;return l=_,s=g.length,y},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,_){i=x(g,_,0)},this.setState=function(g,_,y){const T=g.clippingPlanes,D=g.clipIntersection,S=g.clipShadows,M=o.get(g);if(!l||T===null||T.length===0||f&&!S)f?x(null):p();else{const C=f?0:s,I=C*4;let N=M.clippingState||null;m.value=N,N=x(T,_,I,y);for(let L=0;L!==I;++L)N[L]=i[L];M.clippingState=N,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=C}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(g,_,y,T){const D=g!==null?g.length:0;let S=null;if(D!==0){if(S=m.value,T!==!0||S===null){const M=y+D*4,C=_.matrixWorldInverse;d.getNormalMatrix(C),(S===null||S.length<M)&&(S=new Float32Array(M));for(let I=0,N=y;I!==D;++I,N+=4)h.copy(g[I]).applyMatrix4(C,d),h.normal.toArray(S,N),S[N+3]=h.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,S}}class lm extends ua{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ox(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new go(5,5,5),f=new Js({name:"CubemapFromEquirect",uniforms:ho(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Qn,blending:so});f.uniforms.tEquirect.value=i;const h=new cn(l,f),d=i.minFilter;return i.minFilter===vs&&(i.minFilter=si),new Hp(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const lS=256,UA=3,LA=20,gx=256,_x=16,OA=3,PA=new rt,IA=new me;class Pl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hp(1,10,null),this._boxMesh=new cn(new go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=PA}=f,m=this._renderer;this._setSize(h);const p=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const g=m.autoClear,_=m.autoClearColor,y=m.autoClearDepth,T=m.autoClearStencil,D=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,D===null&&(e.background=m.getClearColor(IA));const S=new Hp(s,l,x);return S.position.copy(d),S.update(m,e),m.autoClear=g,m.autoClearColor=_,m.autoClearDepth=y,m.autoClearStencil=T,e.background=D,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(lS,nT(e))}_fromTexture(e,i){e.mapping===lo||e.mapping===Dl?this._setSize(e.image.length===0?lS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=uS(e,!1,!1),s=Math.log2(e)-UA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=uS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),f.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===lo||e.mapping===Dl?(this._cubemapMaterial===null&&(this._cubemapMaterial=fS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FA(),this._integrationMaterial=BA());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/_x);for(let h=0;h<=s;h++){const d=Pl.lodToRoughness(h,s);if(h>s-OA)f.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const m=d>0?Math.log2(i)+.5*Math.log2(6/(gx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=m,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=zA());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(f,0,s)}}function uS(o,e,i){return new lm(o,{minFilter:vs,generateMipmaps:e,type:fa,colorSpace:Bc,depthBuffer:i})}function Fl(o,e,i){return new Js({name:o,uniforms:e,vertexShader:_e.cube_vert,fragmentShader:i,side:Qn,blending:so,depthTest:!1,depthWrite:!1})}function FA(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gx}u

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
	`)}function BA(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_x}},`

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
	`)}function zA(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LA}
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
	`)}function cS(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fS(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function HA(o){let e=new WeakMap,i=new WeakMap,s=null;function l(_,y=!1){return _==null?null:y?h(_):f(_)}function f(_){if(_&&_.isTexture){const y=_.mapping;if(y===xd||y===Md)if(e.has(_)){const T=e.get(_).texture;return d(T,_.mapping)}else{const T=_.image;if(T&&T.height>0){const D=new lm(T.height);return D.fromEquirectangularTexture(o,_),e.set(_,D),_.addEventListener("dispose",p),d(D.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const y=_.mapping,T=y===xd||y===Md,D=y===lo||y===Dl;if(T||D){let S=i.get(_);const M=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return s===null&&(s=new Pl(o)),S=T?s.fromEquirectangular(_,S):s.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),S.texture;if(S!==void 0)return S.texture;{const C=_.image;return T&&C&&C.height>0||D&&C&&m(C)?(s===null&&(s=new Pl(o)),S=T?s.fromEquirectangular(_):s.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),_.addEventListener("dispose",x),S.texture):null}}}return _}function d(_,y){return y===xd?_.mapping=lo:y===Md&&(_.mapping=Dl),_}function m(_){let y=0;const T=6;for(let D=0;D<T;D++)_[D]!==void 0&&y++;return y===T}function p(_){const y=_.target;y.removeEventListener("dispose",p);const T=e.get(y);T!==void 0&&(e.delete(y),T.dispose())}function x(_){const y=_.target;y.removeEventListener("dispose",x);const T=i.get(y);T!==void 0&&(i.delete(y),T.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function GA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ro("WebGLRenderer: "+s+" extension not supported."),l}}}function VA(o,e,i,s){const l={},f=new WeakMap,h=new FinalizationRegistry(T=>delete l[T]);function d(T){m(T.target)}function m(T){T.index!==null&&e.remove(T.index);for(const S in T.attributes)e.remove(T.attributes[S]);T.removeEventListener("dispose",d),delete l[T.id],h.unregister(T);const D=f.get(T);D&&(e.remove(D),f.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,D){return l[D.id]!==void 0||(D.addEventListener("dispose",d),l[D.id]=new WeakRef(D),h.register(D,D.id,D),i.memory.geometries++),D}function x(T){const D=T.attributes;for(const S in D)e.update(D[S],o.ARRAY_BUFFER)}function g(T){const D=T.index,S=T.attributes.position;let M=0;if(S===void 0)return;const C=D!==null?D.array.length:S.array.length/3-1,I=S.count>=65535?ax:ix,N=new I(Math.ceil(C/3)*6,1),L=N.array;if(D!==null){const E=D.array;M=D.version;for(let w=0,W=0;w<C;w+=3){const H=E[w+0],F=E[w+1],j=E[w+2];L[W++]=H,L[W++]=F,L[W++]=F,L[W++]=j,L[W++]=j,L[W++]=H}}else{M=S.version;for(let E=0,w=0;E<C;E+=3){const W=E+0,H=E+1,F=E+2;L[w++]=W,L[w++]=H,L[w++]=H,L[w++]=F,L[w++]=F,L[w++]=W}}N.version=M;const O=f.get(T);O&&e.remove(O),f.set(T,N)}function _(T){const D=f.get(T);if(D){const S=T.index;S!==null&&D.version<S.version&&g(T)}else g(T);return f.get(T)}function y(){for(const T in l){const D=l[T].deref();D!==void 0&&m(D)}}return{get:p,update:x,getWireframeAttribute:_,dispose:y}}function XA(o,e,i){let s;function l(g){s=g}let f,h;function d(g){f=g.type,h=g.bytesPerElement}function m(g,_){o.drawElements(s,_,f,g*h),i.update(_,s,1)}function p(g,_,y){y!==0&&(o.drawElementsInstanced(s,_,f,g*h,y),i.update(_,s,y))}function x(g,_,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,f,g,0,y);let D=0;for(let S=0;S<y;S++)D+=_[S];i.update(D,s,1)}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=x}function kA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:Ue("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function WA(o,e,i){const s=new WeakMap,l=new rn;function f(h,d,m){const p=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=x!==void 0?x.length:0;let _=s.get(d);if(_===void 0||_.count!==g){let H=function(){w.dispose(),s.delete(d),d.removeEventListener("dispose",H)};var y=H;_!==void 0&&_.texture.dispose();const T=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let N=0;T===!0&&(N=1),D===!0&&(N=2),S===!0&&(N=3);let L=d.attributes.position.count*N,O=1;L>e.maxTextureSize&&(O=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const E=new Float32Array(L*O*4*g),w=new tx(E,L,O,g);w.type=qi,w.needsUpdate=!0;const W=N*4;for(let F=0;F<g;F++){const j=M[F],lt=C[F],G=I[F],$=L*O*4*F;for(let Y=0;Y<j.count;Y++){const k=Y*W;T===!0&&(l.fromBufferAttribute(j,Y),E[$+k+0]=l.x,E[$+k+1]=l.y,E[$+k+2]=l.z,E[$+k+3]=0),D===!0&&(l.fromBufferAttribute(lt,Y),E[$+k+4]=l.x,E[$+k+5]=l.y,E[$+k+6]=l.z,E[$+k+7]=0),S===!0&&(l.fromBufferAttribute(G,Y),E[$+k+8]=l.x,E[$+k+9]=l.y,E[$+k+10]=l.z,E[$+k+11]=G.itemSize===4?l.w:1)}}_={count:g,texture:w,size:new xe(L,O)},s.set(d,_),d.addEventListener("dispose",H)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const D=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",D),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function qA(o,e,i,s,l){let f=new WeakMap;function h(p){const x=l.render.frame,g=p.geometry,_=e.get(p,g);if(f.get(_)!==x&&(e.update(_),f.set(_,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==x&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,x))),p.isSkinnedMesh){const y=p.skeleton;f.get(y)!==x&&(y.update(),f.set(y,x))}return _}function d(){f=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:h,dispose:d}}const YA={[FS]:"LINEAR_TONE_MAPPING",[BS]:"REINHARD_TONE_MAPPING",[zS]:"CINEON_TONE_MAPPING",[qp]:"ACES_FILMIC_TONE_MAPPING",[GS]:"AGX_TONE_MAPPING",[VS]:"NEUTRAL_TONE_MAPPING",[HS]:"CUSTOM_TONE_MAPPING"};function ZA(o,e,i,s,l,f){const h=new ua(e,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const x=new Si;x.setAttribute("position",new Jn([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new Jn([0,2,0,0,2,0],2));const g=new OT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new cn(x,g),y=new dx(-1,1,1,-1,0,1);let T=null,D=null,S=!1,M,C=null,I=[],N=!1;this.setSize=function(L,O){h.setSize(L,O),d!==null&&d.setSize(L,O),m!==null&&m.setSize(L,O);for(let E=0;E<I.length;E++){const w=I[E];w.setSize&&w.setSize(L,O)}},this.setEffects=function(L){I=L,N=I.length>0&&I[0].isRenderPass===!0;const O=h.width,E=h.height;I.length>0&&d===null&&(d=new ua(O,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}),m=new ua(O,E,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&I.some(W=>W.needsDepthTexture===!0);w!==(h.depthTexture!==null)&&(w===!0&&p===null&&(p=new co(O,E),f===!0&&(p.format=Ss,p.type=uo)),h.dispose(),h.depthTexture=w?p:null,h.resolveDepthBuffer=w,h.storeMultisampledDepthBuffer=w);for(let W=0;W<I.length;W++){const H=I[W];H.setSize&&H.setSize(O,E),w&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(L,O){if(S||L.toneMapping===La&&I.length===0)return!1;if(C=O,O!==null){const E=O.width,w=O.height;(h.width!==E||h.height!==w)&&this.setSize(E,w)}return N===!1&&L.setRenderTarget(h),M=L.toneMapping,L.toneMapping=La,!0},this.hasRenderPass=function(){return N},this.end=function(L,O){L.toneMapping=M,S=!0;let E=h,w=d;for(let W=0;W<I.length;W++){const H=I[W];H.enabled!==!1&&(H.render(L,w,E,O),H.needsSwap!==!1&&(E=w,w=w===d?m:d))}if(T!==L.outputColorSpace||D!==L.toneMapping){T=L.outputColorSpace,D=L.toneMapping,g.defines={},Ce.getTransfer(T)===Xe&&(g.defines.SRGB_TRANSFER="");const W=YA[D];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(C),L.render(_,y),C=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),x.dispose(),g.dispose()}}const vx=new kn,Sx=new co(1,1),xx=new lx(1),Mx=new tx,yx=new cT,Ex=new ox,hS=[],dS=[],pS=new Float32Array(16),mS=new Float32Array(9),gS=new Float32Array(4);function _o(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=hS[l];if(f===void 0&&(f=new Float32Array(l),hS[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function En(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Tn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Vc(o,e){let i=dS[e];i===void 0&&(i=new Int32Array(e),dS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function KA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function QA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2fv(this.addr,e),Tn(i,e)}}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;o.uniform3fv(this.addr,e),Tn(i,e)}}function jA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4fv(this.addr,e),Tn(i,e)}}function $A(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;gS.set(s),o.uniformMatrix2fv(this.addr,!1,gS),Tn(i,s)}}function tR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;mS.set(s),o.uniformMatrix3fv(this.addr,!1,mS),Tn(i,s)}}function eR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;pS.set(s),o.uniformMatrix4fv(this.addr,!1,pS),Tn(i,s)}}function nR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function iR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2iv(this.addr,e),Tn(i,e)}}function aR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3iv(this.addr,e),Tn(i,e)}}function sR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4iv(this.addr,e),Tn(i,e)}}function rR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function oR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2uiv(this.addr,e),Tn(i,e)}}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3uiv(this.addr,e),Tn(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4uiv(this.addr,e),Tn(i,e)}}function Xc(o){return o.version===0&&(o.compareFunction=jS,o.needsUpdate=!0),o}function cR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Xc(Sx):f=vx,i.setTexture2D(e||f,l)}function fR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||yx,l)}function hR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Xc(xx):f=Ex,i.setTextureCube(e||f,l)}function dR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Mx,l)}function pR(o){switch(o){case 5126:return KA;case 35664:return QA;case 35665:return JA;case 35666:return jA;case 35674:return $A;case 35675:return tR;case 35676:return eR;case 5124:case 35670:return nR;case 35667:case 35671:return iR;case 35668:case 35672:return aR;case 35669:case 35673:return sR;case 5125:return rR;case 36294:return oR;case 36295:return lR;case 36296:return uR;case 35678:case 36198:case 36298:case 36306:case 35682:return cR;case 35679:case 36299:case 36307:return fR;case 35680:case 36300:case 36308:case 36293:return hR;case 36289:case 36303:case 36311:case 36292:return dR}}function mR(o,e){o.uniform1fv(this.addr,e)}function gR(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function _R(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function vR(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function SR(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function xR(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function MR(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yR(o,e){o.uniform1iv(this.addr,e)}function ER(o,e){o.uniform2iv(this.addr,e)}function TR(o,e){o.uniform3iv(this.addr,e)}function bR(o,e){o.uniform4iv(this.addr,e)}function AR(o,e){o.uniform1uiv(this.addr,e)}function RR(o,e){o.uniform2uiv(this.addr,e)}function CR(o,e){o.uniform3uiv(this.addr,e)}function wR(o,e){o.uniform4uiv(this.addr,e)}function DR(o,e,i){const s=this.cache,l=e.length,f=Vc(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let h;this.type===o.SAMPLER_2D_SHADOW?h=Xc(Sx):h=vx;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,f[d])}function NR(o,e,i){const s=this.cache,l=e.length,f=Vc(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||yx,f[h])}function UR(o,e,i){const s=this.cache,l=e.length,f=Vc(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=Xc(xx):h=Ex;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,f[d])}function LR(o,e,i){const s=this.cache,l=e.length,f=Vc(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Mx,f[h])}function OR(o){switch(o){case 5126:return mR;case 35664:return gR;case 35665:return _R;case 35666:return vR;case 35674:return SR;case 35675:return xR;case 35676:return MR;case 5124:case 35670:return yR;case 35667:case 35671:return ER;case 35668:case 35672:return TR;case 35669:case 35673:return bR;case 5125:return AR;case 36294:return RR;case 36295:return CR;case 36296:return wR;case 35678:case 36198:case 36298:case 36306:case 35682:return DR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return UR;case 36289:case 36303:case 36311:case 36292:return LR}}class PR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=pR(i.type)}}class IR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=OR(i.type)}}class FR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const Zd=/(\w+)(\])?(\[|\.)?/g;function _S(o,e){o.seq.push(e),o.map[e.id]=e}function BR(o,e,i){const s=o.name,l=s.length;for(Zd.lastIndex=0;;){const f=Zd.exec(s),h=Zd.lastIndex;let d=f[1];const m=f[2]==="]",p=f[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){_S(i,p===void 0?new PR(d,o,e):new IR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new FR(d),_S(i,g)),i=g}}}class Oc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),m=e.getUniformLocation(i,d.name);BR(d,m,this)}const l=[],f=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):f.push(h);l.length>0&&(this.seq=l.concat(f))}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function vS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const zR=37297;let HR=0;function GR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const SS=new le;function VR(o){Ce._getMatrix(SS,Ce.workingColorSpace,o);const e=`mat3( ${SS.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case zc:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function xS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+GR(o.getShaderSource(e),d)}else return f}function XR(o,e){const i=VR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kR={[FS]:"Linear",[BS]:"Reinhard",[zS]:"Cineon",[qp]:"ACESFilmic",[GS]:"AgX",[VS]:"Neutral",[HS]:"Custom"};function WR(o,e){const i=kR[e];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const wc=new rt;function qR(){Ce.getLuminanceCoefficients(wc);const o=wc.x.toFixed(4),e=wc.y.toFixed(4),i=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function ZR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function KR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function El(o){return o!==""}function MS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(o){return o.replace(QR,JR)}function JR(o,e){const i=_e[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vp(i)}const jR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ES(o){return o.replace(jR,$R)}function $R(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function TS(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const t3={[Tl]:"SHADOWMAP_TYPE_PCF",[Ml]:"SHADOWMAP_TYPE_VSM"};function e3(o){return t3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n3={[Dl]:"ENVMAP_MODE_REFRACTION"};function i3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":n3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a3={[Wp]:"ENVMAP_BLENDING_MULTIPLY",[zE]:"ENVMAP_BLENDING_MIX",[HE]:"ENVMAP_BLENDING_ADD"};function s3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":a3[o.combine]||"ENVMAP_BLENDING_NONE"}function r3(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=e3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=i3(i),g=s3(i),_=YR(i),y=ZR(f),T=l.createProgram();let D,S,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(El).join(`
`),D.length>0&&(D+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(El).join(`
`),S.length>0&&(S+=`
`)):(D=[TS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),S=[TS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+x:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==La?"#define TONE_MAPPING":"",i.toneMapping!==La?_e.tonemapping_pars_fragment:"",i.toneMapping!==La?WR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,XR("linearToOutputTexel",i.outputColorSpace),qR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(El).join(`
`)),h=Vp(h),h=MS(h,i),h=yS(h,i),d=Vp(d),d=MS(d,i),d=yS(d,i),h=ES(h),d=ES(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,D=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,S=["#define varying in",i.glslVersion===Nv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Nv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const C=M+D+h,I=M+S+d,N=vS(l,l.VERTEX_SHADER,C),L=vS(l,l.FRAGMENT_SHADER,I);l.attachShader(T,N),l.attachShader(T,L),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(o.debug.checkShaderErrors){const F=l.getProgramInfoLog(T)||"",j=l.getShaderInfoLog(N)||"",lt=l.getShaderInfoLog(L)||"",G=F.trim(),$=j.trim(),Y=lt.trim();let k=!0,ft=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,N,L);else{const it=xS(l,N,"vertex"),ut=xS(l,L,"fragment");Ue("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+G+`
`+it+`
`+ut)}else G!==""?oe("WebGLProgram: Program Info Log:",G):($===""||Y==="")&&(ft=!1);ft&&(H.diagnostics={runnable:k,programLog:G,vertexShader:{log:$,prefix:D},fragmentShader:{log:Y,prefix:S}})}l.deleteShader(N),l.deleteShader(L),E=new Oc(l,T),w=KR(l,T)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(T,zR)),W},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=HR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=N,this.fragmentShader=L,this}let o3=0;class l3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new u3(e),i.set(e,s)),s}}class u3{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}}function c3(o){return o===Qs||o===Pc||o===Ic}function f3(o,e,i,s,l,f){const h=new nm,d=new l3,m=new Set,p=[],x=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return m.add(E),E===0?"uv":`uv${E}`}function T(E,w,W,H,F,j){const lt=H.fog,G=F.geometry,$=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,k=e.get(E.envMap||$,Y),ft=_[E.type];let it=s.precision;E.precision!==null&&(it=s.getMaxPrecision(E.precision),it!==E.precision&&oe("WebGLProgram.getParameters:",E.precision,"not supported, using",it,"instead."));const ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=ut!==void 0?ut.length:0;let Vt=0;G.morphAttributes.position!==void 0&&(Vt=1),G.morphAttributes.normal!==void 0&&(Vt=2),G.morphAttributes.color!==void 0&&(Vt=3);let $t,U,J,St;if(ft){const Bt=oa[ft];$t=Bt.vertexShader,U=Bt.fragmentShader}else{$t=E.vertexShader,U=E.fragmentShader;const Bt=d.getVertexShaderStage(E),Le=d.getFragmentShaderStage(E);d.update(E,Bt,Le),J=Bt.id,St=Le.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,Mt=!!E.map,Ht=!!E.matcap,Me=!!k,ge=Me&&k.isPMREMTexture===!0,je=!!E.aoMap,Ie=!!E.lightMap,Ne=!!E.bumpMap&&E.wireframe===!1,ee=!!E.normalMap,fn=!!E.displacementMap,$e=!!E.emissiveMap,hn=!!E.metalnessMap,Dn=!!E.roughnessMap,Nn=E.anisotropy>0,q=E.clearcoat>0,Hn=E.diffuseRoughness>0,Be=E.dispersion>0,ke=E.retroreflectivity>0,Pt=E.iridescence>0,We=E.sheen>0,Jt=E.transmission>0,ae=Nn&&!!E.anisotropyMap,P=q&&!!E.clearcoatMap,b=q&&!!E.clearcoatNormalMap,et=q&&!!E.clearcoatRoughnessMap,bt=Hn&&!!E.diffuseRoughnessMap,vt=Pt&&!!E.iridescenceMap,wt=Pt&&!!E.iridescenceThicknessMap,Lt=We&&!!E.sheenColorMap,ht=We&&!!E.sheenRoughnessMap,mt=!!E.specularMap,Dt=!!E.specularColorMap,z=!!E.specularIntensityMap,pt=Jt&&!!E.transmissionMap,dt=Jt&&!!E.thicknessMap,Nt=!!E.gradientMap,At=!!E.alphaMap,Ut=E.alphaTest>0,Kt=!!E.alphaHash,jt=!!E.extensions;let Tt=La;E.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const kt=ge?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ce={shaderID:ft,shaderType:E.type,shaderName:E.name,vertexShader:$t,fragmentShader:U,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:it,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Mt,matcap:Ht,envMap:Me,envMapMode:Me&&k.mapping,envMapPMREM:ge,envMapMaxLod:ge?kt.length-1:null,envMapSize:ge?kt[0].width:null,aoMap:je,lightMap:Ie,bumpMap:Ne,normalMap:ee,displacementMap:fn,emissiveMap:$e,normalMapObjectSpace:ee&&E.normalMapType===XE,normalMapTangentSpace:ee&&E.normalMapType===Fc,packedNormalMap:ee&&E.normalMapType===Fc&&c3(E.normalMap.format),metalnessMap:hn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:ae,clearcoat:q,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:et,diffuseRoughness:Hn,diffuseRoughnessMap:bt,dispersion:Be,retroreflection:ke,iridescence:Pt,iridescenceMap:vt,iridescenceThicknessMap:wt,sheen:We,sheenColorMap:Lt,sheenRoughnessMap:ht,specularMap:mt,specularColorMap:Dt,specularIntensityMap:z,transmission:Jt,transmissionMap:pt,thicknessMap:dt,gradientMap:Nt,opaque:E.transparent===!1&&E.blending===bl&&E.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Kt,combine:E.combine,mapUv:Mt&&y(E.map.channel),aoMapUv:je&&y(E.aoMap.channel),lightMapUv:Ie&&y(E.lightMap.channel),bumpMapUv:Ne&&y(E.bumpMap.channel),normalMapUv:ee&&y(E.normalMap.channel),displacementMapUv:fn&&y(E.displacementMap.channel),emissiveMapUv:$e&&y(E.emissiveMap.channel),metalnessMapUv:hn&&y(E.metalnessMap.channel),roughnessMapUv:Dn&&y(E.roughnessMap.channel),anisotropyMapUv:ae&&y(E.anisotropyMap.channel),clearcoatMapUv:P&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:b&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:ht&&y(E.sheenRoughnessMap.channel),specularMapUv:mt&&y(E.specularMap.channel),specularColorMapUv:Dt&&y(E.specularColorMap.channel),specularIntensityMapUv:z&&y(E.specularIntensityMap.channel),transmissionMapUv:pt&&y(E.transmissionMap.channel),thicknessMapUv:dt&&y(E.thicknessMap.channel),alphaMapUv:At&&y(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ee||Nn),vertexNormals:!!G.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Mt||At),fog:!!lt,useFog:E.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||G.attributes.normal===void 0&&ee===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:j.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===Xe,decodeVideoTextureEmissive:$e&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===Xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wi,flipSided:E.side===Qn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:jt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&E.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ce.vertexUv1s=m.has(1),ce.vertexUv2s=m.has(2),ce.vertexUv3s=m.has(3),m.clear(),ce}function D(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const W in E.defines)w.push(W),w.push(E.defines[W]);return E.isRawShaderMaterial===!1&&(S(w,E),M(w,E),w.push(o.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function S(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapPMREM),E.push(w.envMapMaxLod),E.push(w.envMapSize),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.diffuseRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.numSunLights),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numSunLightShadows),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.numLightProbeGrids),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){h.disableAll(),w.instancing&&h.enable(0),w.instancingColor&&h.enable(1),w.instancingMorph&&h.enable(2),w.matcap&&h.enable(3),w.envMap&&h.enable(4),w.normalMapObjectSpace&&h.enable(5),w.normalMapTangentSpace&&h.enable(6),w.clearcoat&&h.enable(7),w.iridescence&&h.enable(8),w.alphaTest&&h.enable(9),w.vertexColors&&h.enable(10),w.vertexAlphas&&h.enable(11),w.vertexUv1s&&h.enable(12),w.vertexUv2s&&h.enable(13),w.vertexUv3s&&h.enable(14),w.vertexTangents&&h.enable(15),w.anisotropy&&h.enable(16),w.alphaHash&&h.enable(17),w.batching&&h.enable(18),w.dispersion&&h.enable(19),w.retroreflection&&h.enable(24),w.diffuseRoughness&&h.enable(25),w.batchingColor&&h.enable(20),w.gradientMap&&h.enable(21),w.packedNormalMap&&h.enable(22),w.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reversedDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),w.numLightProbeGrids>0&&h.enable(22),w.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function C(E){const w=_[E.type];let W;if(w){const H=oa[w];W=NT.clone(H.uniforms)}else W=E.uniforms;return W}function I(E,w){let W=x.get(w);return W!==void 0?++W.usedTimes:(W=new r3(o,w,E,l),p.push(W),x.set(w,W)),W}function N(E){if(--E.usedTimes===0){const w=p.indexOf(E);p[w]=p[p.length-1],p.pop(),x.delete(E.cacheKey),E.destroy()}}function L(E){d.remove(E)}function O(){d.dispose()}return{getParameters:T,getProgramCacheKey:D,getUniforms:C,acquireProgram:I,releaseProgram:N,releaseShaderCache:L,programs:p,dispose:O}}function h3(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function d3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function bS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function AS(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(_){let y=0;return _.isInstancedMesh&&(y+=2),_.isSkinnedMesh&&(y+=1),y}function d(_,y,T,D,S,M){let C=o[e];return C===void 0?(C={id:_.id,object:_,geometry:y,material:T,materialVariant:h(_),groupOrder:D,renderOrder:_.renderOrder,z:S,group:M},o[e]=C):(C.id=_.id,C.object=_,C.geometry=y,C.material=T,C.materialVariant=h(_),C.groupOrder=D,C.renderOrder=_.renderOrder,C.z=S,C.group=M),e++,C}function m(_,y,T,D,S,M,C){C.reversedDepth===!0&&(S=-S);const I=d(_,y,T,D,S,M);T.transmission>0?s.push(I):T.transparent===!0?l.push(I):i.push(I)}function p(_,y,T,D,S,M){const C=d(_,y,T,D,S,M);T.transmission>0?s.unshift(C):T.transparent===!0?l.unshift(C):i.unshift(C)}function x(_,y){i.length>1&&i.sort(_||d3),s.length>1&&s.sort(y||bS),l.length>1&&l.sort(y||bS)}function g(){for(let _=e,y=o.length;_<y;_++){const T=o[_];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:m,unshift:p,finish:g,sort:x}}function p3(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new AS,o.set(s,[h])):l>=f.length?(h=new AS,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function m3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new rt,color:new me};break;case"SpotLight":i={position:new rt,direction:new rt,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new me,groundColor:new me};break;case"RectAreaLight":i={color:new me,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[e.id]=i,i}}}function g3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let _3=0;function v3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function S3(o){const e=new m3,i=g3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new rt);const l=new rt,f=new Ye,h=new Ye;function d(p){let x=0,g=0,_=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let y=0,T=0,D=0,S=0,M=0,C=0,I=0,N=0,L=0,O=0,E=0,w=0,W=0,H=0;p.sort(v3);for(let j=0,lt=p.length;j<lt;j++){const G=p[j],$=G.color,Y=G.intensity,k=G.distance;let ft=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Qs?ft=G.shadow.map.texture:ft=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)x+=$.r*Y,g+=$.g*Y,_+=$.b*Y;else if(G.isLightProbe){for(let it=0;it<9;it++)s.probe[it].addScaledVector(G.sh.coefficients[it],Y);H++}else if(G.isSunLight){const it=e.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[T]=xt,s.sunShadowMap[T]=ft;const Vt=ut.getViewportCount();for(let $t=0;$t<Vt;$t++)s.sunShadowMatrix[D+$t]=ut.getMatrix($t),s.sunShadowCascade[D+$t]=ut._cascadeData[$t];D+=Vt,T++}s.sun[y]=it,y++}else if(G.isDirectionalLight){const it=e.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[S]=xt,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=G.shadow.matrix,L++}s.directional[S]=it,S++}else if(G.isSpotLight){const it=e.get(G);it.position.setFromMatrixPosition(G.matrixWorld),it.color.copy($).multiplyScalar(Y),it.distance=k,it.coneCos=Math.cos(G.angle),it.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),it.decay=G.decay,s.spot[C]=it;const ut=G.shadow;if(G.map&&(s.spotLightMap[w]=G.map,w++,ut.updateMatrices(G),G.castShadow&&W++),s.spotLightMatrix[C]=ut.matrix,G.castShadow){const xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[C]=xt,s.spotShadowMap[C]=ft,E++}C++}else if(G.isRectAreaLight){const it=e.get(G);it.color.copy($).multiplyScalar(Y),it.halfWidth.set(G.width*.5,0,0),it.halfHeight.set(0,G.height*.5,0),s.rectArea[I]=it,I++}else if(G.isPointLight){const it=e.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),it.distance=G.distance,it.decay=G.decay,G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[M]=xt,s.pointShadowMap[M]=ft,s.pointShadowMatrix[M]=G.shadow.matrix,O++}s.point[M]=it,M++}else if(G.isHemisphereLight){const it=e.get(G);it.skyColor.copy(G.color).multiplyScalar(Y),it.groundColor.copy(G.groundColor).multiplyScalar(Y),s.hemi[N]=it,N++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=g,s.ambient[2]=_;const F=s.hash;(F.sunLength!==y||F.directionalLength!==S||F.pointLength!==M||F.spotLength!==C||F.rectAreaLength!==I||F.hemiLength!==N||F.numSunShadows!==T||F.numDirectionalShadows!==L||F.numPointShadows!==O||F.numSpotShadows!==E||F.numSpotMaps!==w||F.numLightProbes!==H)&&(s.sun.length=y,s.directional.length=S,s.spot.length=C,s.rectArea.length=I,s.point.length=M,s.hemi.length=N,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+w-W,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=H,F.sunLength=y,F.directionalLength=S,F.pointLength=M,F.spotLength=C,F.rectAreaLength=I,F.hemiLength=N,F.numSunShadows=T,F.numDirectionalShadows=L,F.numPointShadows=O,F.numSpotShadows=E,F.numSpotMaps=w,F.numLightProbes=H,s.version=_3++)}function m(p,x){let g=0,_=0,y=0,T=0,D=0,S=0;const M=x.matrixWorldInverse;for(let C=0,I=p.length;C<I;C++){const N=p[C];if(N.isSunLight){const L=s.sun[g];L.direction.setFromMatrixPosition(N.matrixWorld),L.direction.transformDirection(M),g++}else if(N.isDirectionalLight){const L=s.directional[_];L.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(M),_++}else if(N.isSpotLight){const L=s.spot[T];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(M),L.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(M),T++}else if(N.isRectAreaLight){const L=s.rectArea[D];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(M),h.identity(),f.copy(N.matrixWorld),f.premultiply(M),h.extractRotation(f),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),L.halfWidth.applyMatrix4(h),L.halfHeight.applyMatrix4(h),D++}else if(N.isPointLight){const L=s.point[y];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const L=s.hemi[S];L.direction.setFromMatrixPosition(N.matrixWorld),L.direction.transformDirection(M),S++}}}return{setup:d,setupView:m,state:s}}function RS(o){const e=new S3(o),i=[],s=[],l=[];function f(g){x.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function m(){e.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function p(g){e.setupView(i,g)}const x={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:x,setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function x3(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new RS(o),e.set(l,[d])):f>=h.length?(d=new RS(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const M3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y3=`uniform sampler2D shadow_pass;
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
}`,E3=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],T3=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],CS=new Ye,Sl=new rt,Kd=new rt;function b3(o,e,i){let s=new Ll;const l=new xe,f=new xe,h=new rn,d=new FT,m=new BT,p={},x=i.maxTextureSize,g={[Ks]:Qn,[Qn]:Ks,[Wi]:Wi},_=new Js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:M3,fragmentShader:y3}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const T=new Si;T.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new cn(T,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let M=this.type;this.render=function(O,E,w){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===xE&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tl);const W=o.getRenderTarget(),H=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),j=o.state;j.setBlending(so),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const lt=M!==this.type;lt&&E.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach($=>$.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,$=O.length;G<$;G++){const Y=O[G],k=Y.shadow;if(k===void 0){oe("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ft=k.getFrameExtents();l.multiply(ft),f.copy(k.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(f.x=Math.floor(x/ft.x),l.x=f.x*ft.x,k.mapSize.x=f.x),l.y>x&&(f.y=Math.floor(x/ft.y),l.y=f.y*ft.y,k.mapSize.y=f.y));const it=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=it,k.map===null||lt===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ml){if(Y.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ua(l.x,l.y,{format:Qs,type:fa,minFilter:si,magFilter:si,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new co(l.x,l.y,qi),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=xs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zn,k.map.depthTexture.magFilter=zn}else Y.isPointLight?(k.map=new lm(l.x),k.map.depthTexture=new lx(l.x,ca)):(k.map=new ua(l.x,l.y),k.map.depthTexture=new co(l.x,l.y,ca)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=xs,this.type===Tl?(k.map.depthTexture.compareFunction=it?JS:QS,k.map.depthTexture.minFilter=si,k.map.depthTexture.magFilter=si):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zn,k.map.depthTexture.magFilter=zn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==l.x||k.map.height!==l.y)&&k.map.setSize(l.x,l.y);const ut=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,w);const xt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Vt=0;Vt<ut;Vt++){const $t=k.getCamera(Vt);if(Y.isPointLight){const U=k.camera,J=k.matrix,St=Y.distance||U.far;St!==U.far&&(U.far=St,U.updateProjectionMatrix()),Sl.setFromMatrixPosition(Y.matrixWorld),U.position.copy(Sl),Kd.copy(U.position),Kd.add(E3[Vt]),U.up.copy(T3[Vt]),U.lookAt(Kd),U.updateMatrixWorld(),J.makeTranslation(-Sl.x,-Sl.y,-Sl.z),CS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),k._frustum.setFromProjectionMatrix(CS,U.coordinateSystem,U.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(k.map),o.clear());const U=k.getViewport(Vt);h.set(f.x*U.x,f.y*U.y,f.x*U.z,f.y*U.w),j.viewport(h)}s=k.getFrustum(Vt),N(E,w,$t,Y,xt,this.type)}k.isPointLightShadow!==!0&&this.type===Ml&&C(k,w),k.needsUpdate=!1}M=this.type,S.needsUpdate=!1,o.setRenderTarget(W,H,F)};function C(O,E){const w=e.update(D);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null?O.mapPass=new ua(l.x,l.y,{format:Qs,type:fa}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),_.uniforms.shadow_pass.value=O.map.depthTexture,_.uniforms.resolution.value.set(O.map.width,O.map.height),_.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(E,null,w,_,D,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(E,null,w,y,D,null)}function I(O,E,w,W){let H=null;const F=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)H=F;else if(H=w.isPointLight===!0?m:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const j=H.uuid,lt=E.uuid;let G=p[j];G===void 0&&(G={},p[j]=G);let $=G[lt];$===void 0&&($=H.clone(),G[lt]=$,E.addEventListener("dispose",L)),H=$}if(H.visible=E.visible,H.wireframe=E.wireframe,W===Ml?H.side=E.shadowSide!==null?E.shadowSide:E.side:H.side=E.shadowSide!==null?E.shadowSide:g[E.side],H.alphaMap=E.alphaMap,H.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,H.map=E.map,H.clipShadows=E.clipShadows,H.clippingPlanes=E.clippingPlanes,H.clipIntersection=E.clipIntersection,H.displacementMap=E.displacementMap,H.displacementScale=E.displacementScale,H.displacementBias=E.displacementBias,H.wireframeLinewidth=E.wireframeLinewidth,H.linewidth=E.linewidth,w.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const j=o.properties.get(H);j.light=w}return H}function N(O,E,w,W,H,F){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&F===Ml)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const G=e.update(O),$=O.material;if(Array.isArray($)){const Y=G.groups;for(let k=0,ft=Y.length;k<ft;k++){const it=Y[k],ut=$[it.materialIndex];if(ut&&ut.visible){const xt=I(O,ut,W,F);O.onBeforeShadow(o,O,E,w,G,xt,it),o.renderBufferDirect(w,null,G,xt,O,it),O.onAfterShadow(o,O,E,w,G,xt,it)}}}else if($.visible){const Y=I(O,$,W,F);O.onBeforeShadow(o,O,E,w,G,Y,null),o.renderBufferDirect(w,null,G,Y,O,null),O.onAfterShadow(o,O,E,w,G,Y,null)}}const lt=O.children;for(let G=0,$=lt.length;G<$;G++)N(lt[G],E,w,W,H,F)}function L(O){O.target.removeEventListener("dispose",L);for(const w in p){const W=p[w],H=O.target.uuid;H in W&&(W[H].dispose(),delete W[H])}}}function A3(o,e){function i(){let z=!1;const pt=new rn;let dt=null;const Nt=new rn(0,0,0,0);return{setMask:function(At){dt!==At&&!z&&(o.colorMask(At,At,At,At),dt=At)},setLocked:function(At){z=At},setClear:function(At,Ut,Kt,jt,Tt){Tt===!0&&(At*=jt,Ut*=jt,Kt*=jt),pt.set(At,Ut,Kt,jt),Nt.equals(pt)===!1&&(o.clearColor(At,Ut,Kt,jt),Nt.copy(pt))},reset:function(){z=!1,dt=null,Nt.set(-1,0,0,0)}}}function s(){let z=!1,pt=!1,dt=null,Nt=null,At=null;return{setReversed:function(Ut){if(pt!==Ut){const Kt=e.get("EXT_clip_control");Ut?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ut;const jt=At;At=null,this.setClear(jt)}},getReversed:function(){return pt},setTest:function(Ut){Ut?Et(o.DEPTH_TEST):zt(o.DEPTH_TEST)},setMask:function(Ut){dt!==Ut&&!z&&(o.depthMask(Ut),dt=Ut)},setFunc:function(Ut){if(pt&&(Ut=tT[Ut]),Nt!==Ut){switch(Ut){case Jd:o.depthFunc(o.NEVER);break;case jd:o.depthFunc(o.ALWAYS);break;case $d:o.depthFunc(o.LESS);break;case wl:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=Ut}},setLocked:function(Ut){z=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,pt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){z=!1,dt=null,Nt=null,At=null,pt=!1}}}function l(){let z=!1,pt=null,dt=null,Nt=null,At=null,Ut=null,Kt=null,jt=null,Tt=null;return{setTest:function(kt){z||(kt?Et(o.STENCIL_TEST):zt(o.STENCIL_TEST))},setMask:function(kt){pt!==kt&&!z&&(o.stencilMask(kt),pt=kt)},setFunc:function(kt,ce,Bt){(dt!==kt||Nt!==ce||At!==Bt)&&(o.stencilFunc(kt,ce,Bt),dt=kt,Nt=ce,At=Bt)},setOp:function(kt,ce,Bt){(Ut!==kt||Kt!==ce||jt!==Bt)&&(o.stencilOp(kt,ce,Bt),Ut=kt,Kt=ce,jt=Bt)},setLocked:function(kt){z=kt},setClear:function(kt){Tt!==kt&&(o.clearStencil(kt),Tt=kt)},reset:function(){z=!1,pt=null,dt=null,Nt=null,At=null,Ut=null,Kt=null,jt=null,Tt=null}}}const f=new i,h=new s,d=new l;let m={};const p=new WeakMap;let x={},g={},_={},y=new WeakMap,T=[],D=null,S=!1,M=null,C=null,I=null,N=null,L=null,O=null,E=null,w=new me(0,0,0),W=0,H=!1,F=null,j=null,lt=null,G=null,$=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ft=0;const it=o.getParameter(o.VERSION);it.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(it)[1]),k=ft>=1):it.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),k=ft>=2);let ut=null,xt={};const Vt=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),U=new rn().fromArray(Vt),J=new rn().fromArray($t);function St(z,pt,dt,Nt){const At=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(z,Ut),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<dt;Kt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Ut}const yt={};yt[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(o.DEPTH_TEST),h.setFunc(wl),Ne(!1),ee(Rv),Et(o.CULL_FACE),je(so);function Et(z){x[z]!==!0&&(o.enable(z),x[z]=!0)}function zt(z){x[z]!==!1&&(o.disable(z),x[z]=!1)}function te(z,pt){return _[z]!==pt?(o.bindFramebuffer(z,pt),_[z]=pt,z===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=pt),z===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(z,pt){let dt=T,Nt=!1;if(z){dt=y.get(pt),dt===void 0&&(dt=[],y.set(pt,dt));const At=z.textures;if(dt.length!==At.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Kt=At.length;Ut<Kt;Ut++)dt[Ut]=o.COLOR_ATTACHMENT0+Ut;dt.length=At.length,Nt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(dt)}function Ht(z){return D!==z?(o.useProgram(z),D=z,!0):!1}const Me={[ao]:o.FUNC_ADD,[yE]:o.FUNC_SUBTRACT,[EE]:o.FUNC_REVERSE_SUBTRACT};Me[TE]=o.MIN,Me[bE]=o.MAX;const ge={[AE]:o.ZERO,[RE]:o.ONE,[CE]:o.SRC_COLOR,[PS]:o.SRC_ALPHA,[OE]:o.SRC_ALPHA_SATURATE,[UE]:o.DST_COLOR,[DE]:o.DST_ALPHA,[wE]:o.ONE_MINUS_SRC_COLOR,[IS]:o.ONE_MINUS_SRC_ALPHA,[LE]:o.ONE_MINUS_DST_COLOR,[NE]:o.ONE_MINUS_DST_ALPHA,[PE]:o.CONSTANT_COLOR,[IE]:o.ONE_MINUS_CONSTANT_COLOR,[FE]:o.CONSTANT_ALPHA,[BE]:o.ONE_MINUS_CONSTANT_ALPHA};function je(z,pt,dt,Nt,At,Ut,Kt,jt,Tt,kt){if(z===so){S===!0&&(zt(o.BLEND),S=!1);return}if(S===!1&&(Et(o.BLEND),S=!0),z!==ME){if(z!==M||kt!==H){if((C!==ao||L!==ao)&&(o.blendEquation(o.FUNC_ADD),C=ao,L=ao),kt)switch(z){case bl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.ONE,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Dv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ue("WebGLState: Invalid blending: ",z);break}else switch(z){case bl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case wv:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dv:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",z);break}I=null,N=null,O=null,E=null,w.set(0,0,0),W=0,M=z,H=kt}return}At=At||pt,Ut=Ut||dt,Kt=Kt||Nt,(pt!==C||At!==L)&&(o.blendEquationSeparate(Me[pt],Me[At]),C=pt,L=At),(dt!==I||Nt!==N||Ut!==O||Kt!==E)&&(o.blendFuncSeparate(ge[dt],ge[Nt],ge[Ut],ge[Kt]),I=dt,N=Nt,O=Ut,E=Kt),(jt.equals(w)===!1||Tt!==W)&&(o.blendColor(jt.r,jt.g,jt.b,Tt),w.copy(jt),W=Tt),M=z,H=!1}function Ie(z,pt){z.side===Wi?zt(o.CULL_FACE):Et(o.CULL_FACE);let dt=z.side===Qn;pt&&(dt=!dt),Ne(dt),z.blending===bl&&z.transparent===!1?je(so):je(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),h.setFunc(z.depthFunc),h.setTest(z.depthTest),h.setMask(z.depthWrite),f.setMask(z.colorWrite);const Nt=z.stencilWrite;d.setTest(Nt),Nt&&(d.setMask(z.stencilWriteMask),d.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),d.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),$e(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):zt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(z){F!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),F=z)}function ee(z){z!==vE?(Et(o.CULL_FACE),z!==j&&(z===Rv?o.cullFace(o.BACK):z===SE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):zt(o.CULL_FACE),j=z}function fn(z){z!==lt&&(k&&o.lineWidth(z),lt=z)}function $e(z,pt,dt){z?(Et(o.POLYGON_OFFSET_FILL),(G!==pt||$!==dt)&&(G=pt,$=dt,h.getReversed()&&(pt=-pt,dt=-dt),o.polygonOffset(pt,dt))):zt(o.POLYGON_OFFSET_FILL)}function hn(z){z?Et(o.SCISSOR_TEST):zt(o.SCISSOR_TEST)}function Dn(z){z===void 0&&(z=o.TEXTURE0+Y-1),ut!==z&&(o.activeTexture(z),ut=z)}function Nn(z,pt,dt){dt===void 0&&(ut===null?dt=o.TEXTURE0+Y-1:dt=ut);let Nt=xt[dt];Nt===void 0&&(Nt={type:void 0,texture:void 0},xt[dt]=Nt),(Nt.type!==z||Nt.texture!==pt)&&(ut!==dt&&(o.activeTexture(dt),ut=dt),o.bindTexture(z,pt||yt[z]),Nt.type=z,Nt.texture=pt)}function q(){const z=xt[ut];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Hn(){try{o.compressedTexImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Be(){try{o.compressedTexImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ke(){try{o.texSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Pt(){try{o.texSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function We(){try{o.compressedTexSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Jt(){try{o.compressedTexSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ae(){try{o.texStorage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function P(){try{o.texStorage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function b(){try{o.texImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function et(){try{o.texImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function bt(z){return g[z]!==void 0?g[z]:o.getParameter(z)}function vt(z,pt){g[z]!==pt&&(o.pixelStorei(z,pt),g[z]=pt)}function wt(z){U.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),U.copy(z))}function Lt(z){J.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function ht(z,pt){let dt=p.get(pt);dt===void 0&&(dt=new WeakMap,p.set(pt,dt));let Nt=dt.get(z);Nt===void 0&&(Nt=o.getUniformBlockIndex(pt,z.name),o.uniformBlockBinding(pt,Nt,Nt),dt.set(z,Nt))}function mt(z,pt,dt){const At=p.get(pt).get(z);m[At]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,dt),m[At]=dt)}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},g={},ut=null,xt={},_={},m={},y=new WeakMap,T=[],D=null,S=!1,M=null,C=null,I=null,N=null,L=null,O=null,E=null,w=new me(0,0,0),W=0,H=!1,F=null,j=null,lt=null,G=null,$=null,U.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Et,disable:zt,bindFramebuffer:te,drawBuffers:Mt,useProgram:Ht,setBlending:je,setMaterial:Ie,setFlipSided:Ne,setCullFace:ee,setLineWidth:fn,setPolygonOffset:$e,setScissorTest:hn,activeTexture:Dn,bindTexture:Nn,unbindTexture:q,compressedTexImage2D:Hn,compressedTexImage3D:Be,texImage2D:b,texImage3D:et,pixelStorei:vt,getParameter:bt,updateUBOMapping:ht,uniformBlockBinding:mt,texStorage2D:ae,texStorage3D:P,texSubImage2D:ke,texSubImage3D:Pt,compressedTexSubImage2D:We,compressedTexSubImage3D:Jt,scissor:wt,viewport:Lt,reset:Dt}}function R3(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,x=new WeakMap,g=new Set;let _;const y=new WeakMap,T=new Set,D=new FinalizationRegistry(P=>T.delete(P));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,b){return S?new OffscreenCanvas(P,b):Hc("canvas")}function C(P,b,et){let bt=1;const vt=ae(P);if((vt.width>et||vt.height>et)&&(bt=et/Math.max(vt.width,vt.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const wt=Math.floor(bt*vt.width),Lt=Math.floor(bt*vt.height);_===void 0&&(_=M(wt,Lt));const ht=b?M(wt,Lt):_;return ht.width=wt,ht.height=Lt,ht.getContext("2d").drawImage(P,0,0,wt,Lt),oe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+wt+"x"+Lt+")."),ht}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),P;return P}function I(P){return P.generateMipmaps}function N(P){o.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,b,et,bt,vt,wt=!1){if(P!==null){if(o[P]!==void 0)return o[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Lt;bt&&(Lt=e.get("EXT_texture_norm16"),Lt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=b;if(b===o.RED&&(et===o.FLOAT&&(ht=o.R32F),et===o.HALF_FLOAT&&(ht=o.R16F),et===o.UNSIGNED_BYTE&&(ht=o.R8),et===o.UNSIGNED_SHORT&&Lt&&(ht=Lt.R16_EXT),et===o.SHORT&&Lt&&(ht=Lt.R16_SNORM_EXT)),b===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.R8UI),et===o.UNSIGNED_SHORT&&(ht=o.R16UI),et===o.UNSIGNED_INT&&(ht=o.R32UI),et===o.BYTE&&(ht=o.R8I),et===o.SHORT&&(ht=o.R16I),et===o.INT&&(ht=o.R32I)),b===o.RG&&(et===o.FLOAT&&(ht=o.RG32F),et===o.HALF_FLOAT&&(ht=o.RG16F),et===o.UNSIGNED_BYTE&&(ht=o.RG8),et===o.UNSIGNED_SHORT&&Lt&&(ht=Lt.RG16_EXT),et===o.SHORT&&Lt&&(ht=Lt.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RG8UI),et===o.UNSIGNED_SHORT&&(ht=o.RG16UI),et===o.UNSIGNED_INT&&(ht=o.RG32UI),et===o.BYTE&&(ht=o.RG8I),et===o.SHORT&&(ht=o.RG16I),et===o.INT&&(ht=o.RG32I)),b===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),et===o.UNSIGNED_INT&&(ht=o.RGB32UI),et===o.BYTE&&(ht=o.RGB8I),et===o.SHORT&&(ht=o.RGB16I),et===o.INT&&(ht=o.RGB32I)),b===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),et===o.UNSIGNED_INT&&(ht=o.RGBA32UI),et===o.BYTE&&(ht=o.RGBA8I),et===o.SHORT&&(ht=o.RGBA16I),et===o.INT&&(ht=o.RGBA32I)),b===o.RGB&&(et===o.UNSIGNED_SHORT&&Lt&&(ht=Lt.RGB16_EXT),et===o.SHORT&&Lt&&(ht=Lt.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),b===o.RGBA){const mt=wt?zc:Ce.getTransfer(vt);et===o.FLOAT&&(ht=o.RGBA32F),et===o.HALF_FLOAT&&(ht=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ht=mt===Xe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Lt&&(ht=Lt.RGBA16_EXT),et===o.SHORT&&Lt&&(ht=Lt.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function E(P,b){let et;return P?b===null||b===ca||b===uo?et=o.DEPTH24_STENCIL8:b===qi?et=o.DEPTH32F_STENCIL8:b===Nl&&(et=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ca||b===uo?et=o.DEPTH_COMPONENT24:b===qi?et=o.DEPTH_COMPONENT32F:b===Nl&&(et=o.DEPTH_COMPONENT16),et}function w(P,b){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==si?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function W(P){const b=new WeakRef(P);s.get(P).__ref=b,T.add(b),D.register(P,b,b)}function H(P){const b=s.get(P).__ref;b!==void 0&&(T.delete(b),D.unregister(b))}function F(P){lt(P.target)}function j(P){G(P.target)}function lt(P){P.removeEventListener("dispose",F),H(P),Y(P),P.isVideoTexture&&x.delete(P),P.isHTMLTexture&&g.delete(P)}function G(P){P.removeEventListener("dispose",j),H(P),ft(P)}function $(){for(const P of T){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):lt(b))}T.clear(),g.clear()}function Y(P){const b=s.get(P);if(b.__webglInit===void 0)return;const et=P.source,bt=y.get(et);if(bt){const vt=bt[b.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&k(P),Object.keys(bt).length===0&&y.delete(et)}s.remove(P)}function k(P){const b=s.get(P);o.deleteTexture(b.__webglTexture);const et=P.source,bt=y.get(et);delete bt[b.__cacheKey],h.memory.textures--}function ft(P){const b=s.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const et=P.depthTexture;if(et&&et.renderTarget===P&&lt(et),P.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(b.__webglFramebuffer[vt]))for(let wt=0;wt<b.__webglFramebuffer[vt].length;wt++)o.deleteFramebuffer(b.__webglFramebuffer[vt][wt]);else o.deleteFramebuffer(b.__webglFramebuffer[vt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[vt])}else{if(Array.isArray(b.__webglFramebuffer))for(let vt=0;vt<b.__webglFramebuffer.length;vt++)o.deleteFramebuffer(b.__webglFramebuffer[vt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let vt=0;vt<b.__webglColorRenderbuffer.length;vt++)b.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[vt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const bt=P.textures;for(let vt=0,wt=bt.length;vt<wt;vt++){const Lt=s.get(bt[vt]);Lt.__webglTexture&&(o.deleteTexture(Lt.__webglTexture),h.memory.textures--),s.remove(bt[vt])}s.remove(P)}let it=0;function ut(){it=0}function xt(){return it}function Vt(P){it=P}function $t(){const P=it;return P>=l.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),it+=1,P}function U(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function J(P,b){const et=s.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&et.__version!==P.version){const bt=P.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(et,P,b);return}}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+b)}function St(P,b){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){Ie(et,P,b);return}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+b)}function yt(P,b){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){Ie(et,P,b);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+b)}function Et(P,b){const et=s.get(P);if(P.version>0&&et.__version!==P.version){Ne(et,P,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+b)}const zt={[ap]:o.REPEAT,[Ua]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},te={[zn]:o.NEAREST,[GE]:o.NEAREST_MIPMAP_NEAREST,[sc]:o.NEAREST_MIPMAP_LINEAR,[si]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[vs]:o.LINEAR_MIPMAP_LINEAR},Mt={[WE]:o.NEVER,[jS]:o.ALWAYS,[qE]:o.LESS,[QS]:o.LEQUAL,[YE]:o.EQUAL,[JS]:o.GEQUAL,[ZE]:o.GREATER,[KE]:o.NOTEQUAL};function Ht(P,b){if(b.type===qi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===si||b.magFilter===yd||b.magFilter===sc||b.magFilter===vs||b.minFilter===si||b.minFilter===yd||b.minFilter===sc||b.minFilter===vs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,zt[b.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,zt[b.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,zt[b.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,te[b.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==sc&&b.minFilter!==vs||b.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Me(P,b){let et=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",F),W(b));const bt=b.source;let vt=y.get(bt);vt===void 0&&(vt={},y.set(bt,vt));const wt=U(b);if(wt!==P.__cacheKey){vt[wt]===void 0&&(vt[wt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),vt[wt].usedTimes++;const Lt=vt[P.__cacheKey];Lt!==void 0&&(vt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&k(b)),P.__cacheKey=wt,P.__webglTexture=vt[wt].texture}return et}function ge(P,b,et){return Math.floor(Math.floor(P/et)/b)}function je(P,b,et,bt){const wt=P.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,et,bt,b.data);else{wt.sort((z,pt)=>z.start-pt.start);let Lt=0;for(let z=1;z<wt.length;z++){const pt=wt[Lt],dt=wt[z],Nt=pt.start+pt.count,At=ge(dt.start,b.width,4),Ut=ge(pt.start,b.width,4);dt.start<=Nt+1&&At===Ut&&ge(dt.start+dt.count-1,b.width,4)===At?pt.count=Math.max(pt.count,dt.start+dt.count-pt.start):(++Lt,wt[Lt]=dt)}wt.length=Lt+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Dt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let z=0,pt=wt.length;z<pt;z++){const dt=wt[z],Nt=Math.floor(dt.start/4),At=Math.ceil(dt.count/4),Ut=Nt%b.width,Kt=Math.floor(Nt/b.width),jt=At,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Kt),i.texSubImage2D(o.TEXTURE_2D,0,Ut,Kt,jt,Tt,et,bt,b.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Dt)}}function Ie(P,b,et){let bt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(bt=o.TEXTURE_3D);const vt=Me(P,b),wt=b.source;i.bindTexture(bt,P.__webglTexture,o.TEXTURE0+et);const Lt=s.get(wt);if(wt.version!==Lt.__version||vt===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Tt=Ce.getPrimaries(Ce.workingColorSpace),kt=b.colorSpace===_s?null:Ce.getPrimaries(b.colorSpace),ce=b.colorSpace===_s||Tt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let mt=C(b.image,!1,l.maxTextureSize);mt=Jt(b,mt);const Dt=f.convert(b.format,b.colorSpace),z=f.convert(b.type);let pt=O(b.internalFormat,Dt,z,b.normalized,b.colorSpace,b.isVideoTexture);Ht(bt,b);let dt;const Nt=b.mipmaps,At=b.isVideoTexture!==!0,Ut=Lt.__version===void 0||vt===!0,Kt=wt.dataReady,jt=w(b,mt);if(b.isDepthTexture)pt=E(b.format===Ss,b.type),Ut&&(At?i.texStorage2D(o.TEXTURE_2D,1,pt,mt.width,mt.height):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,z,null));else if(b.isDataTexture)if(Nt.length>0){At&&Ut&&i.texStorage2D(o.TEXTURE_2D,jt,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,z,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Dt,z,dt.data);b.generateMipmaps=!1}else At?(Ut&&i.texStorage2D(o.TEXTURE_2D,jt,pt,mt.width,mt.height),Kt&&je(b,mt,Dt,z)):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,z,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){At&&Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,jt,pt,Nt[0].width,Nt[0].height,mt.depth);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)if(dt=Nt[Tt],b.format!==la)if(Dt!==null)if(At){if(Kt)if(b.layerUpdates.size>0){const ce=oS(dt.width,dt.height,b.format,b.type);for(const Bt of b.layerUpdates){const Le=dt.data.subarray(Bt*ce/dt.data.BYTES_PER_ELEMENT,(Bt+1)*ce/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Bt,dt.width,dt.height,1,Dt,Le)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,mt.depth,Dt,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,mt.depth,0,dt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Kt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,mt.depth,Dt,z,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,mt.depth,0,Dt,z,dt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{At&&Ut&&i.texStorage2D(o.TEXTURE_2D,jt,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],b.format!==la?Dt!==null?At?Kt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,dt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,z,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Dt,z,dt.data)}else if(b.isDataArrayTexture)if(At){if(Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,jt,pt,mt.width,mt.height,mt.depth),Kt)if(b.layerUpdates.size>0){const Tt=oS(mt.width,mt.height,b.format,b.type);for(const kt of b.layerUpdates){const ce=mt.data.subarray(kt*Tt/mt.data.BYTES_PER_ELEMENT,(kt+1)*Tt/mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,kt,mt.width,mt.height,1,Dt,z,ce)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,z,mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,mt.width,mt.height,mt.depth,0,Dt,z,mt.data);else if(b.isData3DTexture)At?(Ut&&i.texStorage3D(o.TEXTURE_3D,jt,pt,mt.width,mt.height,mt.depth),Kt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,z,mt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,mt.width,mt.height,mt.depth,0,Dt,z,mt.data);else if(b.isFramebufferTexture){if(Ut)if(At)i.texStorage2D(o.TEXTURE_2D,jt,pt,mt.width,mt.height);else{let Tt=mt.width,kt=mt.height;for(let ce=0;ce<jt;ce++)i.texImage2D(o.TEXTURE_2D,ce,pt,Tt,kt,0,Dt,z,null),Tt>>=1,kt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),mt.parentNode!==Tt){Tt.appendChild(mt),g.add(b),Tt.onpaint=kt=>{const ce=kt.changedElements;for(const Bt of g)ce.includes(Bt.image)&&(Bt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,mt);else{const ce=o.RGBA,Bt=o.RGBA,Le=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ce,Bt,Le,mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(At&&Ut){const Tt=ae(Nt[0]);i.texStorage2D(o.TEXTURE_2D,jt,pt,Tt.width,Tt.height)}for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Dt,z,dt):i.texImage2D(o.TEXTURE_2D,Tt,pt,Dt,z,dt);b.generateMipmaps=!1}else if(At){if(Ut){const Tt=ae(mt);i.texStorage2D(o.TEXTURE_2D,jt,pt,Tt.width,Tt.height)}Kt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,z,mt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Dt,z,mt);I(b)&&b.mipmapsAutoUpdate===!0&&N(bt),Lt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ne(P,b,et){if(b.image.length!==6)return;const bt=Me(P,b),vt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+et);const wt=s.get(vt);if(vt.version!==wt.__version||bt===!0){i.activeTexture(o.TEXTURE0+et);const Lt=Ce.getPrimaries(Ce.workingColorSpace),ht=b.colorSpace===_s?null:Ce.getPrimaries(b.colorSpace),mt=b.colorSpace===_s||Lt===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let Bt=0;Bt<6;Bt++)!Dt&&!z?pt[Bt]=C(b.image[Bt],!0,l.maxCubemapSize):pt[Bt]=z?b.image[Bt].image:b.image[Bt],pt[Bt]=Jt(b,pt[Bt]);const dt=pt[0],Nt=f.convert(b.format,b.colorSpace),At=f.convert(b.type);let Ut=O(b.internalFormat,Nt,At,b.normalized,b.colorSpace);const Kt=b.isVideoTexture!==!0,jt=wt.__version===void 0||bt===!0,Tt=vt.dataReady;let kt=w(b,dt);Ht(o.TEXTURE_CUBE_MAP,b);let ce;if(b.isDepthTexture){if(Ut=E(b.format===Ss,b.type),jt)if(Kt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,dt.width,dt.height);else for(let Bt=0;Bt<6;Bt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,dt.width,dt.height,0,Nt,At,null)}else if(Dt){Kt&&jt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,dt.width,dt.height);for(let Bt=0;Bt<6;Bt++){ce=pt[Bt].mipmaps;for(let Le=0;Le<ce.length;Le++){const en=ce[Le];b.format!==la?Nt!==null?Kt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le,0,0,en.width,en.height,Nt,en.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le,Ut,en.width,en.height,0,en.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le,0,0,en.width,en.height,Nt,At,en.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le,Ut,en.width,en.height,0,Nt,At,en.data)}}}else{if(ce=b.mipmaps,Kt&&jt){ce.length>0&&kt++;const Bt=ae(pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(z){Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,pt[Bt].width,pt[Bt].height,Nt,At,pt[Bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,pt[Bt].width,pt[Bt].height,0,Nt,At,pt[Bt].data);for(let Le=0;Le<ce.length;Le++){const oi=ce[Le].image[Bt].image;Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le+1,0,0,oi.width,oi.height,Nt,At,oi.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le+1,Ut,oi.width,oi.height,0,Nt,At,oi.data)}}else{Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Nt,At,pt[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,Nt,At,pt[Bt]);for(let Le=0;Le<ce.length;Le++){const en=ce[Le];Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le+1,0,0,Nt,At,en.image[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Le+1,Ut,Nt,At,en.image[Bt])}}}I(b)&&b.mipmapsAutoUpdate===!0&&N(o.TEXTURE_CUBE_MAP),wt.__version=vt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ee(P,b,et,bt,vt,wt){const Lt=f.convert(et.format,et.colorSpace),ht=f.convert(et.type),mt=O(et.internalFormat,Lt,ht,et.normalized,et.colorSpace),Dt=s.get(b),z=s.get(et);if(z.__renderTarget=b,!Dt.__hasExternalTextures){const pt=Math.max(1,b.width>>wt),dt=Math.max(1,b.height>>wt);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,wt,mt,pt,dt,b.depth,0,Lt,ht,null):i.texImage2D(vt,wt,mt,pt,dt,0,Lt,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Pt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,vt,z.__webglTexture,0,ke(b)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,vt,z.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(P,b,et){if(o.bindRenderbuffer(o.RENDERBUFFER,P),b.depthBuffer){const bt=b.depthTexture,vt=bt&&bt.isDepthTexture?bt.type:null,wt=E(b.stencilBuffer,vt),Lt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Pt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(b),wt,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(b),wt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,wt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Lt,o.RENDERBUFFER,P)}else{const bt=b.textures;for(let vt=0;vt<bt.length;vt++){const wt=bt[vt],Lt=f.convert(wt.format,wt.colorSpace),ht=f.convert(wt.type),mt=O(wt.internalFormat,Lt,ht,wt.normalized,wt.colorSpace);Pt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(b),mt,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(b),mt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,mt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $e(P,b,et){const bt=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=s.get(b.depthTexture);vt.__renderTarget=b;const wt=bt?b.depthTexture.image[0]:b.depthTexture.image;(!vt.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),bt?Et(b.depthTexture,0):J(b.depthTexture,0);const Lt=vt.__webglTexture,ht=ke(b),mt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,Dt=b.depthTexture.format===Ss?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===xs)Pt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Lt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Lt,0);else if(b.depthTexture.format===Ss)Pt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Lt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(P){const b=s.get(P),et=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const bt=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),bt){const vt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,bt.removeEventListener("dispose",vt)};bt.addEventListener("dispose",vt),b.__depthDisposeCallback=vt}b.__boundDepthTexture=bt}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(et)for(let bt=0;bt<6;bt++)$e(b.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?$e(b.__webglFramebuffer[0],P,0):$e(b.__webglFramebuffer,P,0);else if(et){b.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[bt]),b.__webglDepthbuffer[bt]===void 0)b.__webglDepthbuffer[bt]=o.createRenderbuffer(),fn(b.__webglDepthbuffer[bt],P,!1);else{const vt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),fn(b.__webglDepthbuffer,P,!1);else{const vt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,wt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dn(P,b,et){const bt=s.get(P);b!==void 0&&ee(bt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&hn(P)}function Nn(P){const b=P.texture,et=s.get(P),bt=s.get(b);P.addEventListener("dispose",j),W(P);const vt=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Lt=vt.length>1;if(Lt||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=b.version,h.memory.textures++),wt){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let mt=0;mt<b.mipmaps.length;mt++)et.__webglFramebuffer[ht][mt]=o.createFramebuffer()}else et.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(b.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)et.__webglFramebuffer[ht]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Lt)for(let ht=0,mt=vt.length;ht<mt;ht++){const Dt=s.get(vt[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Pt(P)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<vt.length;ht++){const mt=vt[ht];et.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);const Dt=f.convert(mt.format,mt.colorSpace),z=f.convert(mt.type),pt=O(mt.internalFormat,Dt,z,mt.normalized,mt.colorSpace,P.isXRRenderTarget===!0),dt=ke(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,pt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(et.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ee(et.__webglFramebuffer[ht][mt],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else ee(et.__webglFramebuffer[ht],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);I(b)?N(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(Lt){for(let ht=0,mt=vt.length;ht<mt;ht++){const Dt=vt[ht],z=s.get(Dt);let pt=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,z.__webglTexture),Ht(pt,Dt),ee(et.__webglFramebuffer,P,Dt,o.COLOR_ATTACHMENT0+ht,pt,0),I(Dt)&&N(pt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,bt.__webglTexture),Ht(ht,b),b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ee(et.__webglFramebuffer[mt],P,b,o.COLOR_ATTACHMENT0,ht,mt);else ee(et.__webglFramebuffer,P,b,o.COLOR_ATTACHMENT0,ht,0);I(b)?N(ht):b.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&hn(P)}function q(P){const b=P.textures;for(let et=0,bt=b.length;et<bt;et++){const vt=b[et];if(I(vt)&&vt.mipmapsAutoUpdate===!0){const wt=L(P),Lt=s.get(vt).__webglTexture;i.bindTexture(wt,Lt),N(wt),i.unbindTexture()}}}const Hn=[];function Be(P){if(P.samples>0){if(Pt(P)===!1){const b=P.textures,et=P.width,bt=P.height;let vt=o.COLOR_BUFFER_BIT;const wt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=s.get(P),ht=b.length>1;if(ht)for(let Dt=0;Dt<b.length;Dt++)i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const z=s.get(b[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,z,0)}o.blitFramebuffer(0,0,et,bt,0,0,et,bt,vt,o.NEAREST),m===!0&&(Hn.length=0,Hn.push(o.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Hn.push(wt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Hn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<b.length;Dt++){i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const z=s.get(b[Dt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,z,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const b=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ke(P){return Math.min(l.maxSamples,P.samples)}function Pt(P){const b=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function We(P){const b=h.render.frame;x.get(P)!==b&&(x.set(P,b),P.update())}function Jt(P,b){const et=P.colorSpace,bt=P.format,vt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||et!==Bc&&et!==_s&&(Ce.getTransfer(et)===Xe?(bt!==la||vt!==vi)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",et)),b}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=$t,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=Vt,this.setTexture2D=J,this.setTexture2DArray=St,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Pt,this.dispose=$}function C3(o,e){function i(s,l=_s){let f;const h=Ce.getTransfer(l);if(s===vi)return o.UNSIGNED_BYTE;if(s===Zp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Kp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===qS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===YS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===kS)return o.BYTE;if(s===WS)return o.SHORT;if(s===Nl)return o.UNSIGNED_SHORT;if(s===Yp)return o.INT;if(s===ca)return o.UNSIGNED_INT;if(s===qi)return o.FLOAT;if(s===fa)return o.HALF_FLOAT;if(s===ZS)return o.ALPHA;if(s===KS)return o.RGB;if(s===la)return o.RGBA;if(s===xs)return o.DEPTH_COMPONENT;if(s===Ss)return o.DEPTH_STENCIL;if(s===Qp)return o.RED;if(s===Jp)return o.RED_INTEGER;if(s===Qs)return o.RG;if(s===jp)return o.RG_INTEGER;if(s===$p)return o.RGBA_INTEGER;if(s===Dc||s===Nc||s===Uc||s===Lc)if(h===Xe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rp||s===op||s===lp||s===up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===rp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===op)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cp||s===fp||s===hp||s===dp||s===pp||s===Pc||s===mp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===cp||s===fp)return h===Xe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===hp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===dp)return f.COMPRESSED_R11_EAC;if(s===pp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Pc)return f.COMPRESSED_RG11_EAC;if(s===mp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===gp||s===_p||s===vp||s===Sp||s===xp||s===Mp||s===yp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===gp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_p)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ep)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Tp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ap)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Cp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Dp||s===Np||s===Up)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Dp)return h===Xe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Lp||s===Op||s===Ic||s===Pp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Lp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Op)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ic)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===uo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D3=`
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

}`;class N3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new ux(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Js({vertexShader:w3,fragmentShader:D3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new cn(new fo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U3 extends js{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",m=1,p=null,x=null,g=null,_=null,y=null,T=null;const D=typeof XRWebGLBinding<"u",S=new N3,M={},C=i.getContextAttributes();let I=null,N=null;const L=[],O=[],E=new xe;let w=null,W=null;const H=new Ui;H.viewport=new rn;const F=new Ui;F.viewport=new rn;const j=[H,F],lt=new XT;let G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let J=L[U];return J===void 0&&(J=new Nd,L[U]=J),J.getTargetRaySpace()},this.getControllerGrip=function(U){let J=L[U];return J===void 0&&(J=new Nd,L[U]=J),J.getGripSpace()},this.getHand=function(U){let J=L[U];return J===void 0&&(J=new Nd,L[U]=J),J.getHandSpace()};function Y(U){const J=O.indexOf(U.inputSource);if(J===-1)return;const St=L[J];St!==void 0&&(St.update(U.inputSource,U.frame,p||h),St.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ft);for(let U=0;U<L.length;U++){const J=O[U];J!==null&&(O[U]=null,L[U].disconnect(J))}G=null,$=null,S.reset();for(const U in M)delete M[U];if(e.setRenderTarget(I),y=null,_=null,g=null,l=null,N=null,$t.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),W!==null){const U=W.camera;U.fov=W.fov,U.zoom=W.zoom,U.updateProjectionMatrix(),W=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(U){p=U},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(I=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ft),C.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,yt=null,Et=null;C.depth&&(Et=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=C.stencil?Ss:xs,yt=C.stencil?uo:ca);const zt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:f};g=this.getBinding(),_=g.createProjectionLayer(zt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),N=new ua(_.textureWidth,_.textureHeight,{format:la,type:vi,depthTexture:new co(_.textureWidth,_.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const St={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(l,i,St),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new ua(y.framebufferWidth,y.framebufferHeight,{format:la,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),$t.setContext(l),$t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ft(U){for(let J=0;J<U.removed.length;J++){const St=U.removed[J],yt=O.indexOf(St);yt>=0&&(O[yt]=null,L[yt].disconnect(St))}for(let J=0;J<U.added.length;J++){const St=U.added[J];let yt=O.indexOf(St);if(yt===-1){for(let zt=0;zt<L.length;zt++)if(zt>=O.length){O.push(St),yt=zt;break}else if(O[zt]===null){O[zt]=St,yt=zt;break}if(yt===-1)break}const Et=L[yt];Et&&Et.connect(St)}}function it(U,J){J===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(J.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let J=U.near,St=U.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(St=S.depthFar)),lt.near=F.near=H.near=J,lt.far=F.far=H.far=St,(G!==lt.near||$!==lt.far)&&(l.updateRenderState({depthNear:lt.near,depthFar:lt.far}),G=lt.near,$=lt.far),lt.layers.mask=U.layers.mask|6,H.layers.mask=lt.layers.mask&-5,F.layers.mask=lt.layers.mask&-3;const yt=U.parent,Et=lt.cameras;it(lt,yt);for(let zt=0;zt<Et.length;zt++)it(Et[zt],yt);lt.projectionMatrix.copy(H.projectionMatrix),lt.projectionMatrixInverse.copy(H.projectionMatrixInverse),W===null&&U.isPerspectiveCamera&&(W={camera:U,fov:U.fov,zoom:U.zoom}),ut(U,lt,yt)};function ut(U,J,St){St===null?U.matrix.copy(J.matrixWorld):(U.matrix.copy(St.matrixWorld),U.matrix.invert(),U.matrix.multiply(J.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ip*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(U){m=U,_!==null&&(_.fixedFoveation=U),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=U)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(lt)},this.getCameraTexture=function(U){return M[U]};let xt=null;function Vt(U,J){if(x=J.getViewerPose(p||h),T=J,x!==null){const St=x.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let yt=!1;St.length!==lt.cameras.length&&(lt.cameras.length=0,yt=!0);for(let Mt=0;Mt<St.length;Mt++){const Ht=St[Mt];let Me=null;if(y!==null)Me=y.getViewport(Ht);else{const je=g.getViewSubImage(_,Ht);Me=je.viewport,Mt===0&&(e.setRenderTargetTextures(N,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(N))}let ge=j[Mt];ge===void 0&&(ge=new Ui,ge.layers.enable(Mt),ge.viewport=new rn,j[Mt]=ge),ge.matrix.fromArray(Ht.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ht.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Me.x,Me.y,Me.width,Me.height),Mt===0&&(lt.matrix.copy(ge.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),yt===!0&&lt.cameras.push(ge)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){g=s.getBinding();const Mt=g.getDepthInformation(St[0]);Mt&&Mt.isValid&&Mt.texture&&S.init(Mt,l.renderState)}if(Et&&Et.includes("camera-access")&&D){e.state.unbindTexture(),g=s.getBinding();for(let Mt=0;Mt<St.length;Mt++){const Ht=St[Mt].camera;if(Ht){let Me=M[Ht];Me||(Me=new ux,M[Ht]=Me);const ge=g.getCameraImage(Ht);Me.sourceTexture=ge}}}}for(let St=0;St<L.length;St++){const yt=O[St],Et=L[St];yt!==null&&Et!==void 0&&Et.update(yt,J,p||h)}xt&&xt(U,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),T=null}const $t=new px;$t.setAnimationLoop(Vt),this.setAnimationLoop=function(U){xt=U},this.dispose=function(){}}}const L3=new Ye,Tx=new le;Tx.set(-1,0,0,0,1,0,0,0,1);function O3(o,e){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function s(S,M){M.color.getRGB(S.fogColor.value,cx(o)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,C,I,N){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(S,M):M.isMeshLambertMaterial?(f(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(S,M),g(S,M)):M.isMeshPhongMaterial?(f(S,M),x(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(S,M),_(S,M),M.isMeshPhysicalMaterial&&y(S,M,N)):M.isMeshMatcapMaterial?(f(S,M),T(S,M)):M.isMeshDepthMaterial?f(S,M):M.isMeshDistanceMaterial?(f(S,M),D(S,M)):M.isMeshNormalMaterial?f(S,M):M.isLineBasicMaterial?(h(S,M),M.isLineDashedMaterial&&d(S,M)):M.isPointsMaterial?m(S,M,C,I):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===Qn&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===Qn&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const C=e.get(M),I=C.envMap,N=C.envMapRotation;I&&(S.envMap.value=I,S.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(N)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Tx),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function h(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function d(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function m(S,M,C,I){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*C,S.scale.value=I*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function x(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function g(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function _(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function y(S,M,C){S.ior.value=M.ior,M.diffuseRoughness>0&&(S.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Qn&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=C.texture,S.transmissionSamplerSize.value.set(C.width,C.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,M){M.matcap&&(S.matcap.value=M.matcap)}function D(S,M){const C=e.get(M).light;S.referencePosition.value.setFromMatrixPosition(C.matrixWorld),S.nearDistance.value=C.shadow.camera.near,S.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function P3(o,e,i,s){let l={},f={};function h(C,I){const N=I.program;s.uniformBlockBinding(C,N,l[C.id])}function d(C,I){let N=l[C.id];N===void 0&&(T(C),N=m(C),l[C.id]=N,C.addEventListener("dispose",S));const L=I.program;s.updateUBOMapping(C,L);const O=e.render.frame;f[C.id]!==O&&(p(C),f[C.id]=O)}function m(C){const I=o.createBuffer(),N=C.__size,L=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,N,L),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function p(C){const I=l[C.id],N=C.uniforms,L=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,E=N.length;O<E;O++){const w=N[O];if(Array.isArray(w))for(let W=0,H=w.length;W<H;W++)x(w[W],O,W,L);else x(w,O,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(C,I,N,L){if(_(C,I,N,L)===!0){const O=C.__offset,E=C.value;if(Array.isArray(E)){let w=0;for(let W=0;W<E.length;W++){const H=E[W],F=D(H,!0);g(H,C.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,C.__data)}}function g(C,I,N){typeof C=="number"||typeof C=="boolean"?I[N]=C:C.isMatrix3?(I[N]=C.elements[0],I[N+1]=C.elements[1],I[N+2]=C.elements[2],I[N+3]=0,I[N+4]=C.elements[3],I[N+5]=C.elements[4],I[N+6]=C.elements[5],I[N+7]=0,I[N+8]=C.elements[6],I[N+9]=C.elements[7],I[N+10]=C.elements[8],I[N+11]=0):ArrayBuffer.isView(C)?I.set(C.subarray(0,I.length-N),N):C.toArray(I,N)}function _(C,I,N,L){const O=C.value,E=I+"_"+N;if(Array.isArray(O)){L[E]===void 0&&(L[E]=[]);const w=L[E];let W=!1;for(let H=0;H<O.length;H++)y(O[H],w,H)===!0&&(W=!0);return W}return y(O,L,E)}function y(C,I,N){if(I[N]===void 0)return typeof C=="number"||typeof C=="boolean"?I[N]=C:ArrayBuffer.isView(C)?I[N]=C.slice():I[N]=C.clone(),!0;{const L=I[N];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[N]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(L.equals(C)===!1)return L.copy(C),!0}}return!1}function T(C){const I=C.uniforms;let N=0;const L=16;for(let E=0,w=I.length;E<w;E++){const W=Array.isArray(I[E])?I[E]:[I[E]];for(let H=0,F=W.length;H<F;H++){const j=W[H],lt=Array.isArray(j.value)?j.value:[j.value],G=Array.isArray(I[E])||Array.isArray(j.value);let $=N;for(let k=0,ft=lt.length;k<ft;k++){const it=lt[k],ut=D(it,G),xt=N%L,Vt=xt%ut.boundary,$t=xt+Vt;N+=Vt,$t!==0&&L-$t<ut.storage&&(N+=L-$t),k===0&&($=N),N+=ut.storage}const Y=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new Y((N-$)/Float32Array.BYTES_PER_ELEMENT),j.__offset=$}}const O=N%L;return O>0&&(N+=L-O),C.__size=N,C.__cache={},this}function D(C,I){const N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=16,N.storage=48):C.isMatrix4?(N.boundary=16,N.storage=64):C.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(N.boundary=16,N.storage=C.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",C),I===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function S(C){const I=C.target;I.removeEventListener("dispose",S),o.deleteBuffer(l[I.id]),delete l[I.id],delete f[I.id]}function M(){for(const C in l)o.deleteBuffer(l[C]);l={},f={}}return{bind:h,update:d,dispose:M}}const I3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function F3(){return ra===null&&(ra=new sx(I3,16,16,Qs,fa),ra.name="DFG_LUT",ra.minFilter=si,ra.magFilter=si,ra.wrapS=Ua,ra.wrapT=Ua,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class B3{constructor(e={}){const{canvas:i=jE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:y=vi}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const D=y,S=new Set([$p,jp,Jp]),M=new Set([vi,ca,Nl,uo,Zp,Kp]),C=new Uint32Array(4),I=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[]};let L=null,O=null;const E=[],w=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=La,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let F=!1,j=null,lt=null,G=null,$=null;this._outputColorSpace=ai;let Y=0,k=0,ft=null,it=-1,ut=null;const xt=new rn,Vt=new rn;let $t=null;const U=new me(0);let J=0,St=i.width,yt=i.height,Et=1,zt=null,te=null;const Mt=new rn(0,0,St,yt),Ht=new rn(0,0,St,yt);let Me=!1;const ge=new Ll,je=new am;let Ie=!1,Ne=!1;const ee=new Ye,fn=new rt,$e=new rn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function Nn(){return ft===null?Et:1}let q=s;function Hn(R,V){return i.getContext(R,V)}let Be,ke,Pt,We,Jt,ae,P,b,et,bt,vt,wt,Lt,ht,mt,Dt,z,pt,dt,Nt,At,Ut,Kt;try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kp}`),i.addEventListener("webglcontextlost",kt,!1),i.addEventListener("webglcontextrestored",ce,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),q===null){const V="webgl2";if(q=Hn(V,R),q===null)throw Hn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Ue("WebGLRenderer: "+R.message),R}function jt(){Be=new GA(q),Be.init(),At=new C3(q,Be),ke=new DA(q,Be,e,At),Pt=new A3(q,Be),ke.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),lt=q.createFramebuffer(),G=q.createFramebuffer(),$=q.createFramebuffer(),We=new kA(q),Jt=new h3,ae=new R3(q,Be,Pt,Jt,ke,At,We),P=new HA(H),b=new qT(q),Ut=new CA(q,b),et=new VA(q,b,We,Ut),bt=new qA(q,et,b,Ut,We),pt=new WA(q,ke,ae),mt=new NA(Jt),vt=new f3(H,P,Be,ke,Ut,mt),wt=new O3(H,Jt),Lt=new p3,ht=new x3(Be),z=new RA(H,P,Pt,bt,T,m),Dt=new b3(H,bt,ke),Kt=new P3(q,We,ke,Pt),dt=new wA(q,Be,We),Nt=new XA(q,Be,We),We.programs=vt.programs,H.capabilities=ke,H.extensions=Be,H.properties=Jt,H.renderLists=Lt,H.shadowMap=Dt,H.state=Pt,H.info=We}D!==vi&&(W=new ZA(D,i.width,i.height,d,l,f));const Tt=new U3(H,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=Be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(St,yt,!1))},this.getSize=function(R){return R.set(St,yt)},this.setSize=function(R,V,ct=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,yt=V,i.width=Math.floor(R*Et),i.height=Math.floor(V*Et),ct===!0&&(i.style.width=R+"px",i.style.height=V+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(St*Et,yt*Et).floor()},this.setDrawingBufferSize=function(R,V,ct){St=R,yt=V,Et=ct,i.width=Math.floor(R*ct),i.height=Math.floor(V*ct),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(D===vi){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,V,ct,nt){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,V,ct,nt),Pt.viewport(xt.copy(Mt).multiplyScalar(Nn()).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,V,ct,nt){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,V,ct,nt),Pt.scissor(Vt.copy(Ht).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Pt.setScissorTest(Me=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ct=!0){let nt=0;if(R){let at=!1;if(ft!==null){const Rt=ft.texture.format;at=S.has(Rt)}if(at){const Rt=ft.texture.type,Xt=M.has(Rt),Ct=z.getClearColor(),It=z.getClearAlpha(),qt=Ct.r,ne=Ct.g,fe=Ct.b;Xt?(C[0]=qt,C[1]=ne,C[2]=fe,C[3]=It,q.clearBufferuiv(q.COLOR,0,C)):(I[0]=qt,I[1]=ne,I[2]=fe,I[3]=It,q.clearBufferiv(q.COLOR,0,I))}else nt|=q.COLOR_BUFFER_BIT}V&&(nt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(nt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&q.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),j=R},this.dispose=function(){i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),z.dispose(),Lt.dispose(),ht.dispose(),ae.dispose(),Jt.dispose(),P.dispose(),bt.dispose(),et.dispose(),Ut.dispose(),Kt.dispose(),vt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ia),Tt.removeEventListener("sessionend",vo),ha.stop()};function kt(R){R.preventDefault(),Lv("WebGLRenderer: Context Lost."),F=!0}function ce(){Lv("WebGLRenderer: Context Restored."),F=!1;const R=We.autoReset,V=Dt.enabled,ct=Dt.autoUpdate,nt=Dt.needsUpdate,at=Dt.type;jt(),We.autoReset=R,Dt.enabled=V,Dt.autoUpdate=ct,Dt.needsUpdate=nt,Dt.type=at}function Bt(R){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Le(R){const V=R.target;V.removeEventListener("dispose",Le),en(V)}function en(R){oi(R),Jt.remove(R)}function oi(R){const V=Jt.get(R).programs;V!==void 0&&(V.forEach(function(ct){vt.releaseProgram(ct)}),R.isShaderMaterial&&vt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ct,nt,at,Rt){V===null&&(V=hn);const Xt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ct=Bl(R,V,ct,nt,at);Pt.setMaterial(nt,Xt);let It=ct.index,qt=1;if(nt.wireframe===!0){if(It=et.getWireframeAttribute(ct),It===void 0)return;qt=2}const ne=ct.drawRange,fe=ct.attributes.position;let Ot=ne.start*qt,ve=(ne.start+ne.count)*qt;Rt!==null&&(Ot=Math.max(Ot,Rt.start*qt),ve=Math.min(ve,(Rt.start+Rt.count)*qt)),It!==null?(Ot=Math.max(Ot,0),ve=Math.min(ve,It.count)):fe!=null&&(Ot=Math.max(Ot,0),ve=Math.min(ve,fe.count));const nn=ve-Ot;if(nn<0||nn===1/0)return;Ut.setup(at,nt,Ct,ct,It);let ze,Re=dt;if(It!==null&&(ze=b.get(It),Re=Nt,Re.setIndex(ze)),at.isMesh)nt.wireframe===!0?(Pt.setLineWidth(nt.wireframeLinewidth*Nn()),Re.setMode(q.LINES)):Re.setMode(q.TRIANGLES);else if(at.isLine){let an=nt.linewidth;an===void 0&&(an=1),Pt.setLineWidth(an*Nn()),at.isLineSegments?Re.setMode(q.LINES):at.isLineLoop?Re.setMode(q.LINE_LOOP):Re.setMode(q.LINE_STRIP)}else at.isPoints?Re.setMode(q.POINTS):at.isSprite&&Re.setMode(q.TRIANGLES);if(at.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Re.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const an=at._multiDrawStarts,Yt=at._multiDrawCounts,bn=at._multiDrawCount,we=It?b.get(It).bytesPerElement:1,da=Jt.get(nt).currentProgram.getUniforms();for(let se=0;se<bn;se++)da.setValue(q,"_gl_DrawID",se),Re.render(an[se]/we,Yt[se])}else if(at.isInstancedMesh)Re.renderInstances(Ot,nn,at.count);else if(ct.isInstancedBufferGeometry){const an=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Yt=Math.min(ct.instanceCount,an);Re.renderInstances(Ot,nn,Yt)}else Re.render(Ot,nn)};function Es(R,V,ct,nt){j!==null&&R.isNodeMaterial&&j.setObject(nt,R),Ie===!0&&mt.setState(R,ct,!1),R.transparent===!0&&R.side===Wi&&R.forceSinglePass===!1?(R.side=Qn,R.needsUpdate=!0,Ba(R,V,nt),R.side=Ks,R.needsUpdate=!0,Ba(R,V,nt),R.side=Wi):Ba(R,V,nt)}this.compile=function(R,V,ct=null){ct===null&&(ct=R),j!==null&&j.renderStart(R,V,ct),O=ht.get(ct),O.init(V),w.push(O),ct.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),R!==ct&&R.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),O.setupLights(),j!==null&&j.updateLights(O.state.lightsArray),Ne=this.localClippingEnabled,Ie=mt.init(this.clippingPlanes,Ne),Ie===!0&&mt.setGlobalState(this.clippingPlanes,V),j!==null&&Dt.render(O.state.shadowsArray,ct,V);const nt=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Rt=at.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){const Ct=Rt[Xt];Es(Ct,ct,V,at),nt.add(Ct)}else Es(Rt,ct,V,at),nt.add(Rt)}),O=w.pop(),j!==null&&j.renderEnd(),nt},this.compileAsync=function(R,V,ct=null){const nt=this.compile(R,V,ct);return new Promise(at=>{function Rt(){if(nt.forEach(function(Xt){const It=Jt.get(Xt).currentProgram;(It===void 0||It.isReady())&&nt.delete(Xt)}),nt.size===0){at(R);return}setTimeout(Rt,10)}Be.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Oi=null;function tr(R){Oi&&Oi(R)}function Ia(){ha.stop()}function vo(){ha.start()}const ha=new px;ha.setAnimationLoop(tr),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(R){Oi=R,Tt.setAnimationLoop(R),R===null?ha.stop():ha.start()},Tt.addEventListener("sessionstart",Ia),Tt.addEventListener("sessionend",vo),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;j!==null&&j.renderStart(R,V);const ct=Tt.enabled===!0&&Tt.isPresenting===!0,nt=W!==null&&(ft===null||ct)&&W.begin(H,ft);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(V),V=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,V,ft),O=ht.get(R,w.length),O.init(V),O.state.textureUnits=ae.getTextureUnits(),w.push(O),ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?je.setFromArrayCamera(V):ge.setFromProjectionMatrix(ee,Yi,V.reversedDepth),Ne=this.localClippingEnabled,Ie=mt.init(this.clippingPlanes,Ne),L=Lt.get(R,E.length),L.init(),E.push(L),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=H.xr.getDepthSensingMesh();Xt!==null&&er(Xt,V,-1/0,H.sortObjects)}er(R,V,0,H.sortObjects),L.finish(),j!==null&&j.updateLights(O.state.lightsArray),H.sortObjects===!0&&L.sort(zt,te),Dn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Dn&&z.addToRenderList(L,R),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&mt.beginShadows();const at=O.state.shadowsArray;if(Dt.render(at,R,V),Ie===!0&&mt.endShadows(),(nt&&W.hasRenderPass())===!1){const Xt=L.opaque,Ct=L.transmissive;if(O.setupLights(),V.isArrayCamera){const It=V.cameras;if(Ct.length>0)for(let qt=0,ne=It.length;qt<ne;qt++){const fe=It[qt];Fa(Xt,Ct,R,fe)}Dn&&z.render(R);for(let qt=0,ne=It.length;qt<ne;qt++){const fe=It[qt];nr(L,R,fe,fe.viewport)}}else Ct.length>0&&Fa(Xt,Ct,R,V),Dn&&z.render(R),nr(L,R,V)}ft!==null&&k===0&&(ae.updateMultisampleRenderTarget(ft),ae.updateRenderTargetMipmap(ft)),nt&&W.end(H),R.isScene===!0&&R.onAfterRender(H,R,V),Ut.resetDefaultState(),it=-1,ut=null,w.pop(),w.length>0?(O=w[w.length-1],ae.setTextureUnits(O.state.textureUnits),Ie===!0&&mt.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,j!==null&&j.renderEnd()};function er(R,V,ct,nt){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const Xt=V.isArrayCamera?je:ge;if(!R.frustumCulled||R.intersectsFrustum(Xt)){nt&&$e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);const Ct=bt.update(R),It=R.material;It.visible&&L.push(R,Ct,It,ct,$e.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=V.isArrayCamera?je:ge;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const Ct=bt.update(R),It=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$e.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),$e.copy(Ct.boundingSphere.center)),$e.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(It)){const qt=Ct.groups;for(let ne=0,fe=qt.length;ne<fe;ne++){const Ot=qt[ne],ve=It[Ot.materialIndex];ve&&ve.visible&&L.push(R,Ct,ve,ct,$e.z,Ot,V)}}else It.visible&&L.push(R,Ct,It,ct,$e.z,null,V)}}}const Rt=R.children;for(let Xt=0,Ct=Rt.length;Xt<Ct;Xt++)er(Rt[Xt],V,ct,nt)}function nr(R,V,ct,nt){const{opaque:at,transmissive:Rt,transparent:Xt}=R;O.setupLightsView(ct),Ie===!0&&mt.setGlobalState(H.clippingPlanes,ct),nt&&Pt.viewport(xt.copy(nt)),at.length>0&&ir(at,V,ct),Rt.length>0&&ir(Rt,V,ct),Xt.length>0&&ir(Xt,V,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Fa(R,V,ct,nt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[nt.id]===void 0){const Ot=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[nt.id]=new ua(1,1,{generateMipmaps:!0,type:Ot?fa:vi,minFilter:vs,samples:Math.max(4,ke.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Rt=O.state.transmissionRenderTarget[nt.id],Xt=nt.viewport||xt;Rt.setSize(Xt.z*H.transmissionResolutionScale,Xt.w*H.transmissionResolutionScale);const Ct=H.getRenderTarget(),It=H.getActiveCubeFace(),qt=H.getActiveMipmapLevel();H.setRenderTarget(Rt),H.getClearColor(U),J=H.getClearAlpha(),J<1&&H.setClearColor(16777215,.5),H.clear(),Dn&&z.render(ct);const ne=H.toneMapping;H.toneMapping=La;const fe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),O.setupLightsView(nt),Ie===!0&&mt.setGlobalState(H.clippingPlanes,nt),ir(R,ct,nt),ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ve=0,nn=V.length;ve<nn;ve++){const ze=V[ve],{object:Re,geometry:an,material:Yt,group:bn}=ze;if(Yt.side===Wi&&Re.layers.test(nt.layers)){const we=Yt.side;Yt.side=Qn,Yt.needsUpdate=!0,So(Re,ct,nt,an,Yt,bn),Yt.side=we,Yt.needsUpdate=!0,Ot=!0}}Ot===!0&&(ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt))}H.setRenderTarget(Ct,It,qt),H.setClearColor(U,J),fe!==void 0&&(nt.viewport=fe),H.toneMapping=ne}function ir(R,V,ct){const nt=V.isScene===!0?V.overrideMaterial:null;for(let at=0,Rt=R.length;at<Rt;at++){const Xt=R[at],{object:Ct,geometry:It,group:qt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&nt!==null&&(ne=nt),Ct.layers.test(ct.layers)&&So(Ct,V,ct,It,ne,qt)}}function So(R,V,ct,nt,at,Rt){j!==null&&at.isNodeMaterial&&j.setObject(R,at),R.onBeforeRender(H,V,ct,nt,at,Rt),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(H,V,ct,nt,R,Rt),at.transparent===!0&&at.side===Wi&&at.forceSinglePass===!1?(at.side=Qn,at.needsUpdate=!0,H.renderBufferDirect(ct,V,nt,at,R,Rt),at.side=Ks,at.needsUpdate=!0,H.renderBufferDirect(ct,V,nt,at,R,Rt),at.side=Wi):H.renderBufferDirect(ct,V,nt,at,R,Rt),R.onAfterRender(H,V,ct,nt,at,Rt)}function xo(R){let V=0;for(const ct of R)ct.texture!==null&&V++;return V}function Ba(R,V,ct){V.isScene!==!0&&(V=hn);const nt=Jt.get(R),at=O.state.lights,Rt=O.state.shadowsArray,Xt=at.state.version,Ct=vt.getParameters(R,at.state,Rt,V,ct,O.state.lightProbeGridArray),It=vt.getProgramCacheKey(Ct);let qt=nt.programs;nt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,nt.fog=V.fog;const ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;nt.envMap=P.get(R.envMap||nt.environment,ne),nt.envMapRotation=nt.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",Le),qt=new Map,nt.programs=qt,nt.programVariants=new Map);let fe=qt.get(It);if(fe!==void 0){if(nt.currentProgram===fe&&nt.lightsStateVersion===Xt)return yo(R,Ct),fe}else Ct.uniforms=vt.getUniforms(R),j!==null&&R.isNodeMaterial&&j.build(R,ct,Ct),R.onBeforeCompile(Ct,H),fe=vt.acquireProgram(Ct,It),qt.set(It,fe),nt.uniforms=Ct.uniforms;const Ot=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=mt.uniform),yo(R,Ct),nt.needsLights=xn(R),nt.lightsStateVersion=Xt,nt.needsLights&&(Ot.ambientLightColor.value=at.state.ambient,Ot.lightProbe.value=at.state.probe,Ot.sunLights.value=at.state.sun,Ot.sunLightShadows.value=at.state.sunShadow,Ot.directionalLights.value=at.state.directional,Ot.directionalLightShadows.value=at.state.directionalShadow,Ot.spotLights.value=at.state.spot,Ot.spotLightShadows.value=at.state.spotShadow,Ot.rectAreaLights.value=at.state.rectArea,Ot.ltc_1.value=at.state.rectAreaLTC1,Ot.ltc_2.value=at.state.rectAreaLTC2,Ot.pointLights.value=at.state.point,Ot.pointLightShadows.value=at.state.pointShadow,Ot.hemisphereLights.value=at.state.hemi,Ot.sunShadowMatrix.value=at.state.sunShadowMatrix,Ot.sunShadowCascade.value=at.state.sunShadowCascade,Ot.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Ot.spotLightMatrix.value=at.state.spotLightMatrix,Ot.spotLightMap.value=at.state.spotLightMap,Ot.pointShadowMatrix.value=at.state.pointShadowMatrix),nt.numLightProbeGrids=xo(O.state.lightProbeGridArray),nt.currentProgram=fe,nt.uniformsList=null,fe}function Mo(R,V,ct,nt,at){const Rt=Jt.get(R),Xt=Rt.currentProgram.id+","+nt+","+at;let Ct=Rt.programVariants.get(Xt);return Ct===void 0?(Ct=Ba(R,V,ct),Rt.programVariants.set(Xt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=nt,Rt.toneMapping=at),Ct}function ar(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Oc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function yo(R,V){const ct=Jt.get(R);ct.outputColorSpace=V.outputColorSpace,ct.batching=V.batching,ct.batchingColor=V.batchingColor,ct.instancing=V.instancing,ct.instancingColor=V.instancingColor,ct.instancingMorph=V.instancingMorph,ct.skinning=V.skinning,ct.morphTargets=V.morphTargets,ct.morphNormals=V.morphNormals,ct.morphColors=V.morphColors,ct.morphTargetsCount=V.morphTargetsCount,ct.numClippingPlanes=V.numClippingPlanes,ct.numIntersection=V.numClipIntersection,ct.vertexAlphas=V.vertexAlphas,ct.vertexTangents=V.vertexTangents,ct.toneMapping=V.toneMapping}function Bl(R,V,ct,nt,at){V.isScene!==!0&&(V=hn),ae.resetTextureUnits();const Rt=V.fog,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?V.environment:null,Ct=ft===null?H.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ce.workingColorSpace,It=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,qt=P.get(nt.envMap||Xt,It),ne=nt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,fe=!!ct.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ot=!!ct.morphAttributes.position,ve=!!ct.morphAttributes.normal,nn=!!ct.morphAttributes.color;let ze=La;nt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ze=H.toneMapping);const Re=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,an=Re!==void 0?Re.length:0,Yt=Jt.get(nt),bn=O.state.lights;if(Ie===!0&&(Ne===!0||R!==ut)){const Je=R===ut&&nt.id===it;mt.setState(nt,R,Je)}let we=!1,da=!1;nt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==bn.state.version||at.isBatchedMesh&&Yt.batching===!1||!at.isBatchedMesh&&Yt.batching===!0||at.isBatchedMesh&&Yt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Yt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Yt.instancing===!1||!at.isInstancedMesh&&Yt.instancing===!0||at.isSkinnedMesh&&Yt.skinning===!1||!at.isSkinnedMesh&&Yt.skinning===!0||at.isInstancedMesh&&Yt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Yt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Yt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Yt.instancingMorph===!1&&at.morphTexture!==null||Yt.envMap!==qt||nt.fog===!0&&Yt.fog!==Rt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==fe||Yt.morphTargets!==Ot||Yt.morphNormals!==ve||Yt.morphColors!==nn||Yt.morphTargetsCount!==an||Yt.numLightProbeGrids!==xo(O.state.lightProbeGridArray)?we=!0:(Yt.outputColorSpace!==Ct||Yt.toneMapping!==ze)&&(da=!0):(we=!0,Yt.__version=nt.version);let se=Yt.currentProgram;(we===!0||da===!0)&&(se=da===!0?Mo(nt,V,at,Ct,ze):Ba(nt,V,at),j&&nt.isNodeMaterial&&j.onUpdateProgram(nt,se,Yt));let Ts=!1,li=!1,xi=!1;const he=se.getUniforms(),Oe=Yt.uniforms;if(Pt.useProgram(se.program)&&(Ts=!0,li=!0,xi=!0),nt.id!==it&&(it=nt.id,li=!0),Ts||ut!==R){Pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(q,"projectionMatrix",R.projectionMatrix),he.setValue(q,"viewMatrix",R.matrixWorldInverse);const on=he.map.cameraPosition;on!==void 0&&on.setValue(q,fn.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&he.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&he.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),ut!==R&&(ut=R,li=!0,xi=!0)}if(Yt.needsLights&&(bn.state.sunShadowMap.length>0&&he.setValue(q,"sunShadowMap",bn.state.sunShadowMap,ae),bn.state.directionalShadowMap.length>0&&he.setValue(q,"directionalShadowMap",bn.state.directionalShadowMap,ae),bn.state.spotShadowMap.length>0&&he.setValue(q,"spotShadowMap",bn.state.spotShadowMap,ae),bn.state.pointShadowMap.length>0&&he.setValue(q,"pointShadowMap",bn.state.pointShadowMap,ae)),at.isSkinnedMesh){he.setOptional(q,at,"bindMatrix"),he.setOptional(q,at,"bindMatrixInverse");const Je=at.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),he.setValue(q,"boneTexture",Je.boneTexture,ae))}at.isBatchedMesh&&(he.setOptional(q,at,"batchingTexture"),he.setValue(q,"batchingTexture",at._matricesTexture,ae),he.setOptional(q,at,"batchingIdTexture"),he.setValue(q,"batchingIdTexture",at._indirectTexture,ae),he.setOptional(q,at,"batchingColorTexture"),at._colorsTexture!==null&&he.setValue(q,"batchingColorTexture",at._colorsTexture,ae));const jn=ct.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&pt.update(at,ct,se),(li||Yt.receiveShadow!==at.receiveShadow)&&(Yt.receiveShadow=at.receiveShadow,he.setValue(q,"receiveShadow",at.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&V.environment!==null&&(Oe.envMapIntensity.value=V.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=F3()),li){if(he.setValue(q,"toneMappingExposure",H.toneMappingExposure),Yt.needsLights&&Pi(Oe,xi),Rt&&nt.fog===!0&&wt.refreshFogUniforms(Oe,Rt),wt.refreshMaterialUniforms(Oe,nt,Et,yt,O.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const Je=N;let on=0;for(const Mi of O.state.lightProbeGridArray)Mi.texture!==null&&(Je.textures[on]=Mi.texture,Je.min[on]=Mi.boundingBox.min,Je.max[on]=Mi.boundingBox.max,Je.resolution[on]=Mi.resolution,on++);for(const Mi in Je)Je[Mi].length=on;Oe.probesSH.value=Je.textures,Oe.probesMin.value=Je.min,Oe.probesMax.value=Je.max,Oe.probesResolution.value=Je.resolution}Oc.upload(q,ar(Yt),Oe,ae)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Oc.upload(q,ar(Yt),Oe,ae),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&he.setValue(q,"center",at.center),he.setValue(q,"modelViewMatrix",at.modelViewMatrix),he.setValue(q,"normalMatrix",at.normalMatrix),he.setValue(q,"modelMatrix",at.matrixWorld),nt.uniformsGroups!==void 0){const Je=nt.uniformsGroups;for(let on=0,Mi=Je.length;on<Mi;on++){const zl=Je[on];Kt.update(zl,se),Kt.bind(zl,se)}}return se}function Pi(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function xn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(R,V,ct){const nt=Jt.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Jt.get(R.texture).__webglTexture=V,Jt.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ct,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ct=Jt.get(R);ct.__webglFramebuffer=V,ct.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ct=0){ft=R,Y=V,k=ct;let nt=null,at=!1,Rt=!1;if(R){const Ct=Jt.get(R);if(Ct.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),xt.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest,Pt.viewport(xt),Pt.scissor(Vt),Pt.setScissorTest($t),it=-1;return}else if(Ct.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(Ct.__hasExternalTextures)ae.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ne=R.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Jt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}const It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Rt=!0);const qt=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?nt=qt[V][ct]:nt=qt[V],at=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?nt=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?nt=qt[ct]:nt=qt,xt.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest}else xt.copy(Mt).multiplyScalar(Et).floor(),Vt.copy(Ht).multiplyScalar(Et).floor(),$t=Me;if(ct!==0&&(nt=lt),Pt.bindFramebuffer(q.FRAMEBUFFER,nt)&&Pt.drawBuffers(R,nt),Pt.viewport(xt),Pt.scissor(Vt),Pt.setScissorTest($t),at){const Ct=Jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,ct)}else if(Rt){const Ct=V;for(let It=0;It<R.textures.length;It++){const qt=Jt.get(R.textures[It]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+It,qt.__webglTexture,ct,Ct)}}else if(R!==null&&ct!==0){const Ct=Jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,ct)}it=-1};function Un(R){const V=Jt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ke.textureFormatReadable(R.format),V.__typeReadable=ke.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ct,nt,at,Rt,Xt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt],Array.isArray(It)&&(It=It[0])),It){Pt.bindFramebuffer(q.FRAMEBUFFER,It);try{const qt=R.textures[Ct],ne=qt.format,fe=qt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Ot=Un(qt);if(Ot.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-nt&&ct>=0&&ct<=R.height-at&&q.readPixels(V,ct,nt,at,At.convert(ne),At.convert(fe),Rt)}finally{const qt=ft!==null?Jt.get(ft).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,ct,nt,at,Rt,Xt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt],Array.isArray(It)&&(It=It[0])),It)if(V>=0&&V<=R.width-nt&&ct>=0&&ct<=R.height-at){Pt.bindFramebuffer(q.FRAMEBUFFER,It);const qt=R.textures[Ct],ne=qt.format,fe=qt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Ot=Un(qt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ve),q.bufferData(q.PIXEL_PACK_BUFFER,Rt.byteLength,q.STREAM_READ),q.readPixels(V,ct,nt,at,At.convert(ne),At.convert(fe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const nn=ft!==null?Jt.get(ft).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,nn);const ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await $E(q,ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ve),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Rt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ve),q.deleteSync(ze),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ct=0){const nt=Math.pow(2,-ct),at=Math.floor(R.image.width*nt),Rt=Math.floor(R.image.height*nt),Xt=V!==null?V.x:0,Ct=V!==null?V.y:0;ae.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ct,0,0,Xt,Ct,at,Rt),Pt.unbindTexture()},this.copyTextureToTexture=function(R,V,ct=null,nt=null,at=0,Rt=0){let Xt,Ct,It,qt,ne,fe,Ot,ve,nn;const ze=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ct!==null)Xt=ct.max.x-ct.min.x,Ct=ct.max.y-ct.min.y,It=ct.isBox3?ct.max.z-ct.min.z:1,qt=ct.min.x,ne=ct.min.y,fe=ct.isBox3?ct.min.z:0;else{const he=Math.pow(2,-at);Xt=Math.floor(ze.width*he),Ct=Math.floor(ze.height*he),R.isDataArrayTexture?It=ze.depth:R.isData3DTexture?It=Math.floor(ze.depth*he):It=1,qt=0,ne=0,fe=0}nt!==null?(Ot=nt.x,ve=nt.y,nn=nt.z):(Ot=0,ve=0,nn=0);const Re=At.convert(V.format),an=At.convert(V.type);let Yt;V.isData3DTexture?(ae.setTexture3D(V,0),Yt=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Yt=q.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Yt=q.TEXTURE_2D),Pt.activeTexture(q.TEXTURE0),Pt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),Pt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Pt.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);const bn=Pt.getParameter(q.UNPACK_ROW_LENGTH),we=Pt.getParameter(q.UNPACK_IMAGE_HEIGHT),da=Pt.getParameter(q.UNPACK_SKIP_PIXELS),se=Pt.getParameter(q.UNPACK_SKIP_ROWS),Ts=Pt.getParameter(q.UNPACK_SKIP_IMAGES);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,qt),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,ne),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,fe);const li=R.isDataArrayTexture||R.isData3DTexture,xi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const he=Jt.get(R),Oe=Jt.get(V),jn=Jt.get(he.__renderTarget),Je=Jt.get(Oe.__renderTarget);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,jn.__webglFramebuffer),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let on=0;on<It;on++)li&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,at,fe+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(V).__webglTexture,Rt,nn+on)),q.blitFramebuffer(qt,ne,qt+Xt,ne+Ct,Ot,ve,Ot+Xt,ve+Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||Jt.has(R)){const he=Jt.get(R),Oe=Jt.get(V);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,G),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,$);for(let jn=0;jn<It;jn++)li?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,he.__webglTexture,at,fe+jn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,he.__webglTexture,at),xi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Oe.__webglTexture,Rt,nn+jn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Oe.__webglTexture,Rt),at!==0?q.blitFramebuffer(qt,ne,qt+Xt,ne+Ct,Ot,ve,Ot+Xt,ve+Ct,q.COLOR_BUFFER_BIT,q.NEAREST):xi?q.copyTexSubImage3D(Yt,Rt,Ot,ve,nn+jn,qt,ne,Xt,Ct):q.copyTexSubImage2D(Yt,Rt,Ot,ve,qt,ne,Xt,Ct);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Yt,Rt,Ot,ve,nn,Xt,Ct,It,Re,an,ze.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(Yt,Rt,Ot,ve,nn,Xt,Ct,It,Re,ze.data):q.texSubImage3D(Yt,Rt,Ot,ve,nn,Xt,Ct,It,Re,an,ze):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Rt,Ot,ve,Xt,Ct,Re,an,ze.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Rt,Ot,ve,ze.width,ze.height,Re,ze.data):q.texSubImage2D(q.TEXTURE_2D,Rt,Ot,ve,Xt,Ct,Re,an,ze);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,bn),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,we),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,da),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,se),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,Ts),Rt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(Yt),Pt.unbindTexture()},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){Y=0,k=0,ft=null,Pt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}class z3 extends nx{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new go;e.deleteAttribute("uv");const i=new Ol({side:Qn}),s=new Ol,l=new GT(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const f=new cn(e,i);f.position.set(-.757,13.219,.717),f.scale.set(31.713,28.305,28.591),this.add(f);const h=new AT(e,s,6),d=new yn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const m=new cn(e,io(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new cn(e,io(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const x=new cn(e,io(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);const g=new cn(e,io(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const _=new cn(e,io(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);const y=new cn(e,io(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function io(o){return new IT({color:0,emissive:16777215,emissiveIntensity:o})}const H3=[{axis:2,u:-.57,v:.4,radius:.23,depth:.23},{axis:2,u:.38,v:.24,radius:.26,depth:.25},{axis:2,u:-.18,v:-.48,radius:.2,depth:.22},{axis:2,u:.71,v:-.5,radius:.13,depth:.15},{axis:1,u:-.36,v:.43,radius:.2,depth:.2},{axis:1,u:.39,v:.65,radius:.17,depth:.19},{axis:1,u:.1,v:-.32,radius:.15,depth:.17}],wS={mochi:[1,1,1],cube:[.82,1.05,.93],drop:[.88,1.25,.88],cheese:[1.05,.68,.96]},G3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function DS(o,e,i,s){const l=o*Math.sqrt(1-e*e/2-i*i/2+e*e*i*i/3),f=e*Math.sqrt(1-i*i/2-o*o/2+i*i*o*o/3),h=i*Math.sqrt(1-o*o/2-e*e/2+o*o*e*e/3);return[l*s[0],s[1]*(f+1)+.04,h*s[2]]}function um(o,e,i,s,l="mochi"){if(l==="mochi")return DS(o,e,i,s);const f=DS(o,e,i,[1,1,1]),h=f[0],d=f[1]-1.04,m=f[2];if(l==="drop"){const g=1.12-.7*(d+1)/2;return[h*s[0]*g,(d+1)*s[1]+.04,m*s[2]*g]}const p=l==="cheese"?.14:.35,x=[(o*(1-p)+h*p)*s[0],(e*(1-p)+d*p+1)*s[1]+.04,(i*(1-p)+m*p)*s[2]];if(l==="cheese"){x[0]*=.18+.82*(i+1)/2;for(const g of H3){const _=o,y=g.axis===1?i:e,T=((_-g.u)**2+(y-g.v)**2)/g.radius**2;x[g.axis]-=g.depth*s[g.axis]*Math.exp(-T*2)*(((g.axis===1?e:i)+1)/2)**4}}return x}function Al(o,e,i,s,l){e*=3,i*=3,s*=3,l*=3;const f=o[i]-o[e],h=o[i+1]-o[e+1],d=o[i+2]-o[e+2],m=o[s]-o[e],p=o[s+1]-o[e+1],x=o[s+2]-o[e+2],g=o[l]-o[e],_=o[l+1]-o[e+1],y=o[l+2]-o[e+2];return(f*(p*y-x*_)+h*(x*g-m*y)+d*(m*_-p*g))/6}function V3(o,e=5,i="mochi"){const s=wS[i]??wS.mochi,l=Cl(o).radii.map((S,M)=>S*s[M]),f=e+1,h=f**3,d=new Float64Array(h*3),m=new Float64Array(h*3),p=new Float64Array(h).fill(1),x=(S,M,C)=>S+f*(M+f*C);for(let S=0;S<f;S+=1)for(let M=0;M<f;M+=1)for(let C=0;C<f;C+=1){const I=x(C,M,S),N=[2*C/e-1,2*M/e-1,2*S/e-1];m.set(N,I*3),d.set(um(N[0],N[1],N[2],l,i),I*3)}for(let S=0;S<h;S+=1)d[S*3+1]<.04+l[1]*.16&&(p[S]=0);const g=[],_=[],y=new Set;for(let S=0;S<e;S+=1)for(let M=0;M<e;M+=1)for(let C=0;C<e;C+=1)for(const I of G3){const N=[C,M,S],L=[x(N[0],N[1],N[2])];for(const E of I)N[E]+=1,L.push(x(N[0],N[1],N[2]));let O=Al(d,L[0],L[1],L[2],L[3]);if(O*Al(m,L[0],L[1],L[2],L[3])<=0)throw new Error("Folded procedural tetrahedron");if(O<0&&([L[1],L[2]]=[L[2],L[1]],O=-O),!Number.isFinite(O)||O<1e-7)throw new Error("Degenerate procedural tetrahedron");g.push(...L),_.push(O);for(let E=0;E<4;E+=1)for(let w=E+1;w<4;w+=1)y.add([L[E],L[w]].sort((W,H)=>W-H).join(","))}const T=Uint16Array.from([...y].flatMap(S=>S.split(",").map(Number))),D=new Float64Array(T.length/2);for(let S=0;S<D.length;S+=1){const M=T[S*2]*3,C=T[S*2+1]*3;D[S]=Math.hypot(d[M]-d[C],d[M+1]-d[C+1],d[M+2]-d[C+2])}return{rest:d,logical:m,inverseMass:p,tets:Uint16Array.from(g),volumes:Float64Array.from(_),edges:T,lengths:D,cells:e,radii:l,shape:i}}function NS(o,e=30){const i=[],s=[],l=[],f=[],h=[],d=[],m=new Map,p=o.cells+1,x=C=>C[0]+p*(C[1]+p*C[2]),g=C=>C.map(I=>(I+1)*o.cells/2);function _(C){const I=C.map(F=>Math.round(F*e)).join(","),N=m.get(I);if(N!==void 0)return N;const L=s.length/3;m.set(I,L),s.push(...um(C[0],C[1],C[2],o.radii,o.shape)),l.push(...C);const O=g(C),E=O.map(F=>Math.min(o.cells-1,Math.floor(F))),w=O.map((F,j)=>F-E[j]),W=[0,1,2].sort((F,j)=>w[j]-w[F]),H=[...E];h.push(x(H));for(const F of W)H[F]+=1,h.push(x(H));return d.push(1-w[W[0]],w[W[0]]-w[W[1]],w[W[1]]-w[W[2]],w[W[2]]),L}for(let C=0;C<3;C+=1)for(const I of[-1,1]){const N=[0,1,2].filter(O=>O!==C),L=[];for(let O=0;O<=e;O+=1)for(let E=0;E<=e;E+=1){const w=[0,0,0];w[C]=I,w[N[0]]=E*2/e-1,w[N[1]]=O*2/e-1,L.push(_(w))}i.push({axis:C,sign:I,grid:L});for(let O=0;O<e;O+=1)for(let E=0;E<e;E+=1){const w=L[E+(e+1)*O],W=L[E+1+(e+1)*O],H=L[E+(e+1)*(O+1)],F=L[E+1+(e+1)*(O+1)];(C===1?-1:1)*I>0?f.push(w,W,H,W,F,H):f.push(w,H,W,W,H,F)}}const y=Array.from({length:s.length/3},()=>new Set);for(let C=0;C<f.length;C+=3)for(let I=0;I<3;I+=1)for(let N=0;N<3;N+=1)I!==N&&y[f[C+I]].add(f[C+N]);let T=y.map((C,I)=>{const N=g(Array.from(l.slice(I*3,I*3+3))),L=N.map(w=>Math.min(o.cells-1,Math.floor(w))),O=N.map((w,W)=>w-L[W]),E=new Map;for(let w=0;w<2;w+=1)for(let W=0;W<2;W+=1)for(let H=0;H<2;H+=1){const F=(w?O[0]:1-O[0])*(W?O[1]:1-O[1])*(H?O[2]:1-O[2]);F>0&&E.set(x([L[0]+w,L[1]+W,L[2]+H]),F)}return E});for(let C=0;C<8;C+=1)T=T.map((I,N)=>{const L=new Map,O=(E,w)=>{for(const[W,H]of E)L.set(W,(L.get(W)??0)+H*w)};O(I,.5);for(const E of y[N])O(T[E],.5/y[N].size);return L});const D=[0],S=[],M=[];for(const C of T){const I=[...C.values()].reduce((N,L)=>N+L,0);for(const[N,L]of C)S.push(N),M.push(L/I);D.push(S.length)}return{faceGrids:i,subdivisions:e,rest:Float32Array.from(s),logical:Float32Array.from(l),indices:Uint16Array.from(f),nodes:Uint16Array.from(h),weights:Float64Array.from(d),deformationOffsets:Uint32Array.from(D),deformationNodes:Uint16Array.from(S),deformationWeights:Float64Array.from(M)}}function X3(o,e,i,s){const l=i.rest.length/3;for(let f=0;f<l;f+=1){const h=i.deformationOffsets[f],d=i.deformationOffsets[f+1];for(let m=0;m<3;m+=1){let p=0;for(let x=h;x<d;x+=1){const g=i.deformationNodes[x]*3+m;p+=i.deformationWeights[x]*(e[g]-o.rest[g])}s[f*3+m]=i.rest[f*3+m]+p}}}function cm(o,e,i,s,l){const f=o.faceGrids.find(M=>M.axis===e&&M.sign===i),h=o.subdivisions,d=(Math.max(-1,Math.min(1,s))+1)*h/2,m=(Math.max(-1,Math.min(1,l))+1)*h/2,p=Math.min(h-1,Math.floor(d)),x=Math.min(h-1,Math.floor(m)),g=d-p,_=m-x,y=f.grid[p+(h+1)*x],T=f.grid[p+1+(h+1)*x],D=f.grid[p+(h+1)*(x+1)],S=f.grid[p+1+(h+1)*(x+1)];return g+_<=1?{nodes:[y,T,D],weights:[1-g-_,g,_]}:{nodes:[T,S,D],weights:[1-_,g+_-1,1-g]}}function US(o,e){const i=o.logical,s=(l,f)=>l[0]*f[0]+l[1]*f[1]+l[2]*f[2];for(let l=0;l<o.indices.length;l+=3){const f=[o.indices[l],o.indices[l+1],o.indices[l+2]],[h,d,m]=f.map(L=>L*3),p=[i[d]-i[h],i[d+1]-i[h+1],i[d+2]-i[h+2]],x=[i[m]-i[h],i[m+1]-i[h+1],i[m+2]-i[h+2]],g=[e[0]-i[h],e[1]-i[h+1],e[2]-i[h+2]],_=s(p,p),y=s(p,x),T=s(x,x),D=s(g,p),S=s(g,x),M=_*T-y*y;if(M<1e-12)continue;const C=(T*D-y*S)/M,I=(_*S-y*D)/M,N=1-C-I;if(!(Math.min(N,C,I)<-1e-6||Math.hypot(g[0]-C*p[0]-I*x[0],g[1]-C*p[1]-I*x[1],g[2]-C*p[2]-I*x[2])>1e-5))return{nodes:f,weights:[N,C,I]}}return cm(o,1,1,.2,.2)}let Qd;function k3(){return Qd||(Qd=fetch("/crispy-squishy/assets/collection-details.json").then(o=>{if(!o.ok)throw new Error("Details unavailable");return o.json()})),Qd}function W3(o,e){const i=[];for(let s=0;s<e.positions.length;s+=3)i.push({...cm(o,e.axis,e.sign,e.positions[s],e.positions[s+1]),height:e.positions[s+2]});return i}function LS(o,e,i,s){for(let l=0;l<o.length;l+=1){const{nodes:f,weights:h,height:d}=o[l];let m=0,p=0,x=0;for(let y=0;y<3;y+=1){const T=f[y]*3,D=h[y];m+=i[T]*D,p+=i[T+1]*D,x+=i[T+2]*D}const g=Math.hypot(m,p,x)||1,_=[m/g,p/g,x/g];for(let y=0;y<3;y+=1){let T=0;for(let D=0;D<3;D+=1)T+=e[f[D]*3+y]*h[D];s[l*3+y]=T+_[y]*d}}}class q3{constructor(e,i,s){this.group=new yl,this.meshes=[],this.sparkle=void 0,this.sparkleBindings=[];const l=[];i.face&&l.push("face"),i.shape==="cheese"&&l.push("cheese");const f=new Map;for(const h of l)for(const d of s.groups[h]??[]){let m=f.get(d.color);m||(m={positions:[],indices:[],bindings:[]},f.set(d.color,m));const p=m.bindings.length;m.bindings.push(...W3(e,d)),m.positions.push(...d.positions),m.indices.push(...d.indices.map(x=>x+p))}for(const[h,d]of f){const m=new Si;m.setAttribute("position",new ri(new Float32Array(d.positions.length),3)),m.setIndex(d.indices);const p=new cn(m,new Ol({color:h,roughness:.62,side:Wi}));p.frustumCulled=!1,this.meshes.push({mesh:p,bindings:d.bindings}),this.group.add(p)}if(i.effect==="glitter"||i.effect==="clear"){const d=new Float32Array(1080);let m=19;const p=()=>(m=m*1664525+1013904223>>>0,m/4294967296),x=["#fffef3","#f7d782","#e6aaff","#bbf4ff"];for(let D=0;D<360;D+=1){const S=D%3,M=D%7===0?-1:1;this.sparkleBindings.push({...cm(e,S,M,p()*1.88-.94,p()*1.88-.94),height:.008}),new me(x[D%x.length]).toArray(d,D*3)}const g=new Si;g.setAttribute("position",new ri(new Float32Array(360*3),3)),g.setAttribute("color",new ri(d,3));const _=document.createElement("canvas");_.width=32,_.height=32;const y=_.getContext("2d");y.fillStyle="#fff",y.beginPath(),y.moveTo(16,1),y.lineTo(22,12),y.lineTo(31,16),y.lineTo(22,20),y.lineTo(16,31),y.lineTo(11,21),y.lineTo(1,16),y.lineTo(11,11),y.closePath(),y.fill();const T=new zp(_);this.sparkle=new CT(g,new rx({size:.045,map:T,alphaTest:.12,transparent:!0,vertexColors:!0,sizeAttenuation:!0,depthWrite:!1})),this.sparkle.frustumCulled=!1,this.group.add(this.sparkle)}}update(e,i){for(const{mesh:s,bindings:l}of this.meshes){const f=s.geometry.getAttribute("position");LS(l,e,i,f.array),f.needsUpdate=!0,s.geometry.computeVertexNormals()}if(this.sparkle){const s=this.sparkle.geometry.getAttribute("position");LS(this.sparkleBindings,e,i,s.array),s.needsUpdate=!0}}dispose(){for(const{mesh:e}of this.meshes)e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose();this.sparkle&&(this.sparkle.geometry.dispose(),this.sparkle.material.map?.dispose(),this.sparkle.material.dispose())}}const Rl=1/120,Ms={logicalPoint:[.2,1,.2],normal:[0,1,0],rampSeconds:.85,maximumIntensity:.88,sustainStartSeconds:1,sustainRampSeconds:5};function bx(o){const e=Math.max(0,Math.min(1,(o-Ms.sustainStartSeconds)/Ms.sustainRampSeconds));return e*e*(3-2*e)}function Ax(o,e=0){const i=Math.max(0,Math.min(1,o/Ms.rampSeconds));return Math.max(0,Math.min(1,(1-(1-i)**2)*Ms.maximumIntensity+e))}function Y3(o,e,i=1/0){if(e<0||e+1e-10>=i)return null;const s=Ms.logicalPoint;return{point:um(s[0],s[1],s[2],o.radii,o.shape),normal:Ms.normal,intensity:Ax(e),sustain:bx(e)}}class OS{constructor(e,i="mochi"){this.spec=e,this.config=Cl(e),this.cage=V3(e,5,i),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=this.velocity.slice(),this.previousMemory=this.memory.slice(),this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=this.edgeTargets.slice(),this.volumeLambda=this.volumeTargets.slice(),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.contact=null,this.time=0,this.safetyBackoffs=0}setMaterial(e){this.spec=e,this.config=Cl(e)}reset(){this.positions.set(this.cage.rest),this.velocity.fill(0),this.memory.fill(0),this.contact=null,this.time=0}setContact(e){if(e&&(![...e.point,...e.normal,e.intensity,e.sustain??0].every(Number.isFinite)||Math.hypot(...e.normal)<.5)){this.contact=null;return}if(!e){this.contact=null;return}const i=Math.hypot(...e.normal);this.contact={point:[...e.point],normal:e.normal.map(s=>s/i),intensity:Math.max(0,Math.min(1,e.intensity)),sustain:Math.max(0,Math.min(1,e.sustain??0))}}step(e=Rl){const{rest:i,inverseMass:s,edges:l,tets:f,volumes:h}=this.cage,d=this.positions,m=this.config;this.previous.set(d),this.previousMemory.set(this.memory),this.time+=e;const p=Math.exp(-m.dampingRate*e),x=1-Math.exp(-e/m.creepTau),g=Math.exp(-e/m.recoveryTau);for(let S=0;S<d.length;S+=1)this.contact?this.memory[S]+=(m.memoryFraction*(d[S]-i[S])-this.memory[S])*x:this.memory[S]*=g,this.targets[S]=i[S]+this.memory[S],d[S]+=this.velocity[S]*p*e;for(let S=0;S<this.edgeTargets.length;S+=1){const M=l[S*2]*3,C=l[S*2+1]*3,I=this.targets;this.edgeTargets[S]=Math.hypot(I[M]-I[C],I[M+1]-I[C+1],I[M+2]-I[C+2])}for(let S=0;S<h.length;S+=1){const M=S*4,C=Al(this.targets,f[M],f[M+1],f[M+2],f[M+3]);this.volumeTargets[S]=Math.max(h[S]*.4,h[S]+(C-h[S])*this.spec.compressibility)}const _=this.contact,y=Math.min(...this.cage.radii),T=y;if(_)for(let S=0;S<s.length;S+=1){const M=i[S*3]-_.point[0],C=i[S*3+1]-_.point[1],I=i[S*3+2]-_.point[2],N=M*M+C*C+I*I,L=y*(.65+.48*Math.sqrt(_.intensity))*(1+.22*(_.sustain??0));this.influence[S]=Math.exp(-2.5*N/(L*L))}this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let S=0;S<6;S+=1){this.solveEdges(e),this.solveVolumes(e,!1);const C=1/(1+m.tetherCompliance/(e*e))/6;for(let I=0;I<s.length;I+=1){const N=I*3;if(!s[I]){d[N]=i[N],d[N+1]=i[N+1],d[N+2]=i[N+2];continue}for(let L=0;L<3;L+=1)d[N+L]+=(this.targets[N+L]-d[N+L])*C;if(_&&this.influence[I]>.012){const L=this.influence[I],O=T*.65*_.intensity*L*(1+.95*(_.sustain??0)),E=(d[N]-i[N])*_.normal[0]+(d[N+1]-i[N+1])*_.normal[1]+(d[N+2]-i[N+2])*_.normal[2],w=Math.min(0,-O-E)/(1+m.contactCompliance/(e*e*L));for(let W=0;W<3;W+=1)d[N+W]+=_.normal[W]*w}d[N+1]=Math.max(.035,d[N+1])}this.solveVolumes(e,!0)}let D=!0;for(let S=0;S<h.length;S+=1){const M=S*4;if(Al(d,f[M],f[M+1],f[M+2],f[M+3])<h[S]*.17){D=!1;break}}for(let S=0;S<d.length;S+=1)if(!Number.isFinite(d[S])||Math.abs(d[S]-i[S])>2.5){D=!1;break}if(!D)d.set(this.previous),this.velocity.fill(0),this.memory.set(this.previousMemory),this.safetyBackoffs+=1;else for(let S=0;S<d.length;S+=1)this.velocity[S]=(d[S]-this.previous[S])/e}solveEdges(e){const{edges:i,inverseMass:s}=this.cage,l=this.positions,f=this.config.edgeCompliance/(e*e);for(let h=0;h<this.edgeTargets.length;h+=1){const d=i[h*2],m=i[h*2+1],p=d*3,x=m*3,g=s[d]+s[m];if(!g)continue;const _=l[p]-l[x],y=l[p+1]-l[x+1],T=l[p+2]-l[x+2],D=Math.hypot(_,y,T);if(D<1e-8)continue;const S=(-(D-this.edgeTargets[h])-f*this.edgeLambda[h])/(g+f);this.edgeLambda[h]+=S;const M=S/D;l[p]+=_*M*s[d],l[p+1]+=y*M*s[d],l[p+2]+=T*M*s[d],l[x]-=_*M*s[m],l[x+1]-=y*M*s[m],l[x+2]-=T*M*s[m]}}solveVolumes(e,i){const{tets:s,volumes:l,inverseMass:f}=this.cage,h=this.positions,d=this.gradient,m=i?0:this.config.volumeCompliance/(e*e);for(let p=0;p<l.length;p+=1){const x=p*4,g=s[x]*3,_=s[x+1]*3,y=s[x+2]*3,T=s[x+3]*3,D=Al(h,s[x],s[x+1],s[x+2],s[x+3]),S=i?l[p]*.22:this.volumeTargets[p];if(i&&D>=S)continue;const M=h[_]-h[g],C=h[_+1]-h[g+1],I=h[_+2]-h[g+2],N=h[y]-h[g],L=h[y+1]-h[g+1],O=h[y+2]-h[g+2],E=h[T]-h[g],w=h[T+1]-h[g+1],W=h[T+2]-h[g+2],H=1/(6*l[p]);d[3]=(L*W-O*w)*H,d[4]=(O*E-N*W)*H,d[5]=(N*w-L*E)*H,d[6]=(w*I-W*C)*H,d[7]=(W*M-E*I)*H,d[8]=(E*C-w*M)*H,d[9]=(C*O-I*L)*H,d[10]=(I*N-M*O)*H,d[11]=(M*L-C*N)*H;for(let G=0;G<3;G+=1)d[G]=-d[3+G]-d[6+G]-d[9+G];let F=m;for(let G=0;G<4;G+=1)for(let $=0;$<3;$+=1)F+=f[s[x+G]]*d[G*3+$]**2;if(F<1e-12)continue;const j=i?0:this.volumeLambda[p],lt=(-(D-S)/l[p]-m*j)/F;i||(this.volumeLambda[p]+=lt);for(let G=0;G<4;G+=1)for(let $=0;$<3;$+=1)h[s[x+G]*3+$]+=f[s[x+G]]*lt*d[G*3+$]}}maxDisplacement(){let e=0;for(let i=0;i<this.positions.length;i+=3)e=Math.max(e,Math.hypot(this.positions[i]-this.cage.rest[i],this.positions[i+1]-this.cage.rest[i+1],this.positions[i+2]-this.cage.rest[i+2]));return e}}class Z3{constructor(){this.accumulator=0,this.droppedSeconds=0}advance(e,i){if(!Number.isFinite(e)||e<0)return 0;if(e>.25)return this.accumulator=0,this.droppedSeconds+=e,0;this.accumulator+=e;let s=0;for(;this.accumulator+1e-10>=Rl&&s<8;)i(),this.accumulator-=Rl,s+=1;return this.accumulator>=Rl&&(this.droppedSeconds+=this.accumulator,this.accumulator=0),s}pause(){this.accumulator=0}}class K3{constructor(e,i,s="clear",l=()=>{}){this.canvas=e,this.onState=l,this.soundFeedback=void 0,this.disposed=!1,this.needsRender=!0,this.environment=void 0,this.detailLibrary=void 0,this.decorations=void 0,this.clock=new Z3,this.raycaster=new kT,this.angle=.38,this.isDark=!1,this.spec={...gE,color:i.color},this.appearance={shape:i.shape,face:i.face,effect:s},this.held=!1,this.keyboard=!1,this.pressStart=0,this.startY=0,this.currentY=0,this.pointerPoint=null,this.pointerNormal=[0,1,0],this.targetNormal=[0,1,0],this.haloEmbedding=null,this.pointer={active:!1,pressure:0},this.scene=new nx,this.camera=new Ui(36,1,.1,40),this.body=new OS(this.spec,this.appearance.shape),this.surface=NS(this.body.cage,30),this.geometry=this.makeGeometry(),this.visibleProbe=US(this.surface,Ms.logicalPoint),this.renderer=new B3({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tl,this.renderer.outputColorSpace=ai,this.renderer.toneMapping=qp,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.mesh=new cn(this.geometry,new PT({color:this.spec.color,roughness:Cl(this.spec).roughness,metalness:0})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.addLightsAndFloor(),this.updateMaterial(),this.updateCamera(),this.refreshSurface(),k3().then(f=>{this.disposed||(this.detailLibrary=f,this.rebuildDecorations())}).catch(()=>{})}addLightsAndFloor(){this.scene.add(new zT("#fff9f1","#8594b3",1.05));const e=new Yd("#fff5e8",3);e.position.set(-3.8,4.8,1.8),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-4,e.shadow.camera.right=4,e.shadow.camera.top=4,e.shadow.camera.bottom=-4,e.shadow.bias=-2e-4,e.shadow.normalBias=.02,e.shadow.radius=3,this.scene.add(e);const i=new Yd("#e5eeff",.65);i.position.set(3,2.5,4),this.scene.add(i);const s=new Yd("#ece8ff",.9);s.position.set(1,4,-4),this.scene.add(s),this.shadowFloor=new cn(new fo(200,200),new wT({color:"#324c83",opacity:.1})),this.shadowFloor.rotation.x=-Math.PI/2,this.shadowFloor.receiveShadow=!0,this.scene.add(this.shadowFloor);const l=document.createElement("canvas");l.width=128,l.height=128;const f=l.getContext("2d"),h=f.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(49,68,113,.22)"),h.addColorStop(.5,"rgba(49,68,113,.12)"),h.addColorStop(1,"rgba(49,68,113,0)"),f.fillStyle=h,f.fillRect(0,0,128,128);const d=new zp(l);this.contactShadow=new cn(new fo(3.5,3.5),new Fp({map:d,transparent:!0,depthWrite:!1})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.scene.add(this.contactShadow);const m=document.createElement("canvas");m.width=1024,m.height=1024;const p=m.getContext("2d");p.fillStyle="#fff3df",p.fillRect(0,0,1024,1024);const x=["#e4d8f8","#cde6d8","#f7cdd1","#f6dda1"];for(let _=0;_<70;_+=1){const y=(_*283+91)%1024,T=(_*419+173)%1024;p.fillStyle=x[_%4],p.beginPath(),p.ellipse(y,T,9+_%11,6+_%7,_*.7,0,Math.PI*2),p.fill()}p.strokeStyle="#d9c7ec",p.lineWidth=9,p.beginPath(),p.arc(512,512,486,0,Math.PI*2),p.stroke();const g=new zp(m);g.colorSpace=ai,this.clearFloor=new cn(new sm(3.1,64),new Ol({map:g,roughness:1})),this.clearFloor.rotation.x=-Math.PI/2,this.clearFloor.position.y=.018,this.clearFloor.visible=!1,this.clearFloor.receiveShadow=!0,this.scene.add(this.clearFloor),this.halo=new cn(new rm(.18,.19,48,1,Math.PI*.15,Math.PI*1.7),new Fp({color:"#ffffff",transparent:!0,opacity:.55,side:Wi,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=3,this.scene.add(this.halo)}makeGeometry(){const e=new Si;return e.setAttribute("position",new ri(this.surface.rest.slice(),3)),e.setIndex(new ri(this.surface.indices,1)),e.computeVertexNormals(),this.referenceNormals=e.getAttribute("normal").array.slice(),e.computeBoundingSphere(),e}updateCamera(){const e=this.body.cage.radii[1]*.95,i=1;this.camera.position.set(Math.sin(this.angle)*5.3*i,e+(4.3-e)*i,Math.cos(this.angle)*5.3*i),this.camera.lookAt(0,e,0),this.camera.updateMatrixWorld(),this.needsRender=!0}resize(e,i){!e||!i||(this.renderer.setSize(e,i,!1),this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.updateCamera())}setTheme(e){this.isDark=e,this.shadowFloor.material.opacity=e?.28:.1,this.contactShadow.material.opacity=e?.45:1,this.needsRender=!0}setItemAndEffect(e,i){const s=this.appearance.shape!==e.shape,l=s||this.appearance.face!==e.face||this.appearance.effect!==i;this.spec={...this.spec,color:e.color},this.appearance={shape:e.shape,face:e.face,effect:i},s?this.rebuildBody():(this.body.setMaterial(this.spec),l&&this.rebuildDecorations()),this.updateMaterial(),this.refreshSurface()}rebuildBody(){const e=new OS(this.spec,this.appearance.shape),i=NS(e.cage,30),s=this.geometry;this.pointerUp(),this.body=e,this.surface=i,this.geometry=this.makeGeometry(),this.mesh.geometry=this.geometry,s.dispose(),this.clock.pause(),this.visibleProbe=US(this.surface,Ms.logicalPoint),this.updateCamera(),this.rebuildDecorations()}rebuildDecorations(){this.needsRender=!0,this.decorations&&(this.scene.remove(this.decorations.group),this.decorations.dispose(),this.decorations=void 0),this.detailLibrary&&(this.decorations=new q3(this.surface,this.appearance,this.detailLibrary),this.scene.add(this.decorations.group),this.decorations.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array))}updateMaterial(){const e=this.mesh.material,i=this.appearance.effect==="clear",s=this.appearance.effect==="glitter";if(e.color.set(this.spec.color),e.roughness=i?.09:s?.4:Cl(this.spec).roughness,e.transmission=i?.91:0,e.ior=1.38,e.thickness=.9,e.attenuationColor.set(this.spec.color),e.attenuationDistance=i?2.8:1/0,e.clearcoat=i?1:s?.35:0,e.clearcoatRoughness=.12,e.envMapIntensity=i?1.1:.25,i&&!this.environment){const l=new Pl(this.renderer),f=new z3;this.environment=l.fromScene(f,.04),f.dispose(),l.dispose()}e.envMap=i?this.environment.texture:null,e.needsUpdate=!0,this.clearFloor.visible=i,this.needsRender=!0}rotate(){this.pointerUp(),this.angle+=Math.PI/2,this.updateCamera()}reset(){this.pointerUp(),this.body.reset(),this.clock.pause(),this.refreshSurface(),this.onState("idle")}hit(e,i){const s=this.canvas.getBoundingClientRect();this.raycaster.setFromCamera(new xe((e-s.left)/Math.max(s.width,1)*2-1,1-(i-s.top)/Math.max(s.height,1)*2),this.camera);const l=this.raycaster.intersectObject(this.mesh,!1)[0];if(!l?.face)return null;const f=this.geometry.getAttribute("position"),{a:h,b:d,c:m}=l.face,p=new rt().fromBufferAttribute(f,h),x=new rt().fromBufferAttribute(f,d),g=new rt().fromBufferAttribute(f,m),_=Li.getBarycoord(l.point,p,x,g,new rt);if(!_)return null;const y=[0,0,0];for(let S=0;S<3;S+=1)y[S]=this.surface.rest[h*3+S]*_.x+this.surface.rest[d*3+S]*_.y+this.surface.rest[m*3+S]*_.z;const T=new ri(this.referenceNormals,3),D=new rt().fromBufferAttribute(T,h).multiplyScalar(_.x).addScaledVector(new rt().fromBufferAttribute(T,d),_.y).addScaledVector(new rt().fromBufferAttribute(T,m),_.z).normalize();return{ref:y,normal:D.toArray(),world:l.point.clone(),embedding:{nodes:[h,d,m],weights:[_.x,_.y,_.z]}}}moveHalo(e,i){this.halo.visible=!0,this.halo.position.copy(e).addScaledVector(new rt(...i),.022),this.halo.quaternion.setFromUnitVectors(new rt(0,0,1),new rt(...i))}pointerDown(e,i){const s=this.hit(e,i);return s?(this.held=!0,this.keyboard=!1,this.pointer.active=!0,this.pressStart=this.body.time,this.startY=i,this.currentY=i,this.pointerPoint=s.ref,this.pointerNormal=s.normal,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,s.normal),this.onState("pressing"),!0):!1}pointerMove(e,i){if(!this.held||this.keyboard)return;this.currentY=i;const s=this.hit(e,i);s&&(this.pointerPoint=s.ref,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,this.pointerNormal))}beginStandardPress(){this.held=!0,this.keyboard=!0,this.pointer.active=!0,this.pressStart=this.body.time,this.haloEmbedding=this.visibleProbe,this.onState("pressing")}pointerUp(){this.held=!1,this.keyboard=!1,this.pointer.active=!1,this.pointer.pressure=0,this.pointerPoint=null,this.body.setContact(null),this.halo.visible=!1,this.haloEmbedding=null,this.needsRender=!0,this.onState("released")}refreshSurface(){this.needsRender=!0,X3(this.body.cage,this.body.positions,this.surface,this.geometry.getAttribute("position").array),this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere(),this.decorations?.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array)}update(e){this.held||this.body.maxDisplacement()>1e-5?(this.clock.advance(e,()=>{if(this.held){const l=this.body.time-this.pressStart;if(this.keyboard)this.body.setContact(Y3(this.body.cage,l));else if(this.pointerPoint){const f=1-Math.exp(-Rl/.12),h=this.pointerNormal.map((m,p)=>m+(this.targetNormal[p]-m)*f),d=Math.hypot(...h)||1;this.pointerNormal=h.map(m=>m/d),this.body.setContact({point:this.pointerPoint,normal:this.pointerNormal,intensity:Ax(l,(this.currentY-this.startY)/220),sustain:bx(l)})}}this.body.step()}),this.refreshSurface()):this.clock.pause();const s=this.body.contact?.intensity??0;if(this.pointer.pressure=s,this.soundFeedback?.(this.appearance.shape,s),this.haloEmbedding){const l=new rt,f=new rt,h=this.geometry.getAttribute("position"),d=this.geometry.getAttribute("normal");for(let m=0;m<3;m+=1)l.addScaledVector(new rt().fromBufferAttribute(h,this.haloEmbedding.nodes[m]),this.haloEmbedding.weights[m]),f.addScaledVector(new rt().fromBufferAttribute(d,this.haloEmbedding.nodes[m]),this.haloEmbedding.weights[m]);this.moveHalo(l,f.normalize().toArray())}this.renderer.render(this.scene,this.camera),this.needsRender=!1,!this.held&&this.body.maxDisplacement()<.009&&this.onState("idle")}dispose(){this.disposed=!0,this.decorations?.dispose(),this.environment?.dispose(),this.shadowFloor.geometry.dispose(),this.shadowFloor.material.dispose(),this.contactShadow.geometry.dispose(),this.contactShadow.material.map?.dispose(),this.contactShadow.material.dispose(),this.clearFloor.geometry.dispose(),this.clearFloor.material.map?.dispose(),this.clearFloor.material.dispose(),this.halo.geometry.dispose(),this.halo.material.dispose(),this.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}function Q3({id:o}){return o==="jelly"?ue.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ue.jsx("path",{d:"M10 18L25 9L69 13L69 36L53 45L10 40Z",fill:"#96d5e4"}),ue.jsx("path",{d:"M10 18L25 9L69 13L53 23Z",fill:"#c9eef3"}),ue.jsx("path",{d:"M53 23L69 13L69 36L53 45Z",fill:"#ffffff",opacity:"0.16"}),ue.jsx("path",{d:"M28 18L31 25L38 27L31 29L28 36L26 29L19 27L26 25Z",fill:"#fff"}),ue.jsx("circle",{cx:"49",cy:"17",r:"2",fill:"#fff"})]}):o==="drop"?ue.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ue.jsx("path",{d:"M40 4C36 14 17 25 18 35C19 53 61 53 62 35C63 25 44 14 40 4Z",fill:"#92cde3"}),ue.jsx("path",{d:"M31 26Q23 34 29 40",fill:"none",stroke:"#e9fcff",strokeWidth:"4",strokeLinecap:"round"}),ue.jsx("path",{d:"M49 28L51 33L56 35L51 37L49 42L47 37L42 35L47 33Z",fill:"#fff9ef"})]}):o==="cheese"?ue.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ue.jsx("path",{d:"M10 25L42 9L69 24V43L10 43Z",fill:"#e2a83b"}),ue.jsx("path",{d:"M10 25L42 9L69 24Z",fill:"#ffe087"}),ue.jsx("circle",{cx:"24",cy:"33",r:"5",fill:"#b7802c"}),ue.jsx("circle",{cx:"51",cy:"35",r:"6",fill:"#b7802c"}),ue.jsx("ellipse",{cx:"41",cy:"21",rx:"5",ry:"2.7",fill:"#d79730"})]}):ue.jsxs("svg",{viewBox:"0 0 80 52","aria-hidden":"true",className:"shape-thumbnail",children:[ue.jsx("ellipse",{cx:"40",cy:"29",rx:"28",ry:"18",fill:"#b8a5ef"}),ue.jsx("ellipse",{cx:"32",cy:"21",rx:"16",ry:"7",fill:"#d7c7ff",opacity:"0.5"})]})}function xl({name:o}){const e={moon:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",sun:"M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",volume:"M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",mute:"M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",fullscreen:"M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",reset:"M4 10a8 8 0 1 1 2 7M4 4v6h6",rotate:"M19 9c-1-3-13-3-14 0s12 6 14 2M16 7l3 2-3 3M5 15v2c0 4 14 4 14 0v-2"};return ue.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:ue.jsx("path",{d:e[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}function J3(){const[o,e]=Sn.useState(ac[0].id),[i,s]=Sn.useState("clear"),[l,f]=Sn.useState("idle"),[h,d]=Sn.useState(!1),[m,p]=Sn.useState(!0),x=Sn.useRef(null),g=Sn.useRef(null),_=Sn.useRef(null),y=Sn.useRef(null),T=Sn.useRef(m),D=Sn.useRef(!1),S=Sn.useRef(null),M=ac.find(F=>F.id===o)??ac[0];Sn.useEffect(()=>{T.current=m,y.current&&(m||(y.current.disable(),_.current&&(_.current.soundFeedback=void 0)))},[m]);const C=Sn.useCallback(async()=>{if(!T.current)return;y.current||(y.current=new _E);const F=y.current;F.resume(),F.enabled?_.current&&!_.current.soundFeedback&&(_.current.soundFeedback=(j,lt)=>F.update(j,lt)):await F.enable()&&_.current&&(_.current.soundFeedback=(lt,G)=>F.update(lt,G))},[]),I=F=>{F.button!==0||(C(),!_.current?.pointerDown(F.clientX,F.clientY))||(S.current=F.pointerId,F.currentTarget.setPointerCapture(F.pointerId),D.current=!0)},N=F=>{!D.current||S.current!==F.pointerId||_.current?.pointerMove(F.clientX,F.clientY)},L=F=>{S.current===F.pointerId&&(S.current=null,D.current=!1,_.current?.pointerUp())},O=F=>{(F.key===" "||F.key==="Enter")&&!F.repeat&&!D.current?(F.preventDefault(),C(),D.current=!0,_.current?.beginStandardPress()):F.key==="Escape"&&_.current?.reset()},E=F=>{(F.key===" "||F.key==="Enter")&&(F.preventDefault(),D.current=!1,_.current?.pointerUp())},w=Sn.useCallback(()=>{D.current=!1,S.current=null,_.current?.reset()},[]),W=Sn.useCallback(()=>{_.current?.rotate()},[]),H=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return Sn.useEffect(()=>{const F=g.current,j=x.current;if(!F||!j)return;const lt=new K3(F,M,i,f);lt.setTheme(h),_.current=lt;const G=()=>{const ut=j.getBoundingClientRect();lt.resize(ut.width,ut.height)},$=new ResizeObserver(G);$.observe(j),G();let Y,k=performance.now();const ft=ut=>{const xt=(ut-k)/1e3;k=ut,lt.update(xt),Y=requestAnimationFrame(ft)};Y=requestAnimationFrame(ft);const it=()=>{document.hidden&&(y.current?.quiet(),lt.pointerUp())};return document.addEventListener("visibilitychange",it),()=>{cancelAnimationFrame(Y),$.disconnect(),document.removeEventListener("visibilitychange",it),y.current?.quiet(),lt.dispose(),_.current===lt&&(_.current=null)}},[]),Sn.useEffect(()=>{_.current?.setItemAndEffect(M,i)},[M,i]),Sn.useEffect(()=>{_.current?.setTheme(h)},[h]),ue.jsxs("main",{className:`app-shell ${h?"is-dark":""}`,children:[ue.jsx("section",{ref:x,className:`stage-shell status-${l}`,children:ue.jsx("canvas",{ref:g,className:"stage-surface simulation-canvas",role:"application",tabIndex:"0","aria-label":`${M.name} (${i}) — hold or drag to squish`,onPointerDown:I,onPointerMove:N,onPointerUp:L,onPointerCancel:L,onKeyDown:O,onKeyUp:E})}),ue.jsxs("nav",{className:"options-bar","aria-label":"Shapes and finishes",children:[ue.jsx("div",{className:"shape-picker",role:"group","aria-label":"Pick a shape",children:ac.map(F=>ue.jsxs("button",{className:`shape-option ${F.id===o?"is-selected":""}`,type:"button",onClick:()=>e(F.id),title:F.note,"aria-pressed":F.id===o,children:[ue.jsx(Q3,{id:F.id}),ue.jsx("span",{className:"shape-name",children:F.name})]},F.id))}),ue.jsx("div",{className:"finish-picker",role:"group","aria-label":"Surface finish",children:mE.map(F=>ue.jsx("button",{type:"button",className:`finish-option ${i===F.id?"is-selected":""}`,onClick:()=>s(F.id),"aria-pressed":i===F.id,children:F.label},F.id))}),ue.jsxs("div",{className:"option-actions",children:[ue.jsx("button",{className:"icon-button",type:"button",onClick:W,"aria-label":"Rotate view",title:"Rotate",children:ue.jsx(xl,{name:"rotate"})}),ue.jsx("button",{className:"icon-button",type:"button",onClick:()=>d(F=>!F),"aria-label":"Toggle theme","aria-pressed":h,title:"Theme",children:ue.jsx(xl,{name:h?"sun":"moon"})}),ue.jsx("button",{className:"icon-button",type:"button",onClick:()=>p(F=>!F),"aria-label":"Toggle sound","aria-pressed":m,title:"Sound",children:ue.jsx(xl,{name:m?"volume":"mute"})}),ue.jsx("button",{className:"icon-button",type:"button",onClick:w,"aria-label":"Reset shape",title:"Reset",children:ue.jsx(xl,{name:"reset"})}),ue.jsx("button",{className:"icon-button",type:"button",onClick:H,"aria-label":"Fullscreen",title:"Fullscreen",children:ue.jsx(xl,{name:"fullscreen"})})]})]})]})}pE.createRoot(document.getElementById("root")).render(ue.jsx(Sn.StrictMode,{children:ue.jsx(J3,{})}));
