(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var bd={exports:{}},yl={};var Rv;function v1(){if(Rv)return yl;Rv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return yl.Fragment=t,yl.jsx=i,yl.jsxs=i,yl}var Cv;function x1(){return Cv||(Cv=1,bd.exports=v1()),bd.exports}var _t=x1(),Td={exports:{}},ue={};var wv;function M1(){if(wv)return ue;wv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),M=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(P){return P===null||typeof P!="object"?null:(P=E&&P[E]||P["@@iterator"],typeof P=="function"?P:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,v={};function T(P,Q,at){this.props=P,this.context=Q,this.refs=v,this.updater=at||C}T.prototype.isReactComponent={},T.prototype.setState=function(P,Q){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,Q,"setState")},T.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function N(){}N.prototype=T.prototype;function A(P,Q,at){this.props=P,this.context=Q,this.refs=v,this.updater=at||C}var L=A.prototype=new N;L.constructor=A,x(L,T.prototype),L.isPureReactComponent=!0;var O=Array.isArray;function y(){}var R={H:null,A:null,T:null,S:null},B=Object.prototype.hasOwnProperty;function I(P,Q,at){var pt=at.ref;return{$$typeof:o,type:P,key:Q,ref:pt!==void 0?pt:null,props:at}}function V(P,Q){return I(P.type,Q,P.props)}function W(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function it(P){var Q={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(at){return Q[at]})}var G=/\/+/g;function F(P,Q){return typeof P=="object"&&P!==null&&P.key!=null?it(""+P.key):Q.toString(36)}function q(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(y,y):(P.status="pending",P.then(function(Q){P.status==="pending"&&(P.status="fulfilled",P.value=Q)},function(Q){P.status==="pending"&&(P.status="rejected",P.reason=Q)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function X(P,Q,at,pt,gt){var Rt=typeof P;(Rt==="undefined"||Rt==="boolean")&&(P=null);var Wt=!1;if(P===null)Wt=!0;else switch(Rt){case"bigint":case"string":case"number":Wt=!0;break;case"object":switch(P.$$typeof){case o:case t:Wt=!0;break;case _:return Wt=P._init,X(Wt(P._payload),Q,at,pt,gt)}}if(Wt)return gt=gt(P),Wt=pt===""?"."+F(P,0):pt,O(gt)?(at="",Wt!=null&&(at=Wt.replace(G,"$&/")+"/"),X(gt,Q,at,"",function(ce){return ce})):gt!=null&&(W(gt)&&(gt=V(gt,at+(gt.key==null||P&&P.key===gt.key?"":(""+gt.key).replace(G,"$&/")+"/")+Wt)),Q.push(gt)),1;Wt=0;var yt=pt===""?".":pt+":";if(O(P))for(var wt=0;wt<P.length;wt++)pt=P[wt],Rt=yt+F(pt,wt),Wt+=X(pt,Q,at,Rt,gt);else if(wt=b(P),typeof wt=="function")for(P=wt.call(P),wt=0;!(pt=P.next()).done;)pt=pt.value,Rt=yt+F(pt,wt++),Wt+=X(pt,Q,at,Rt,gt);else if(Rt==="object"){if(typeof P.then=="function")return X(q(P),Q,at,pt,gt);throw Q=String(P),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Wt}function st(P,Q,at){if(P==null)return P;var pt=[],gt=0;return X(P,pt,"","",function(Rt){return Q.call(at,Rt,gt++)}),pt}function et(P){if(P._status===-1){var Q=P._result,at=Q();at.then(function(pt){(P._status===0||P._status===-1)&&(P._status=1,P._result=pt,at.status===void 0&&(at.status="fulfilled",at.value=pt))},function(pt){(P._status===0||P._status===-1)&&(P._status=2,P._result=pt,at.status===void 0&&(at.status="rejected",at.reason=pt))}),P._status===-1&&(P._status=0,P._result=at)}if(P._status===1)return P._result.default;throw P._result}var ut=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)};function xt(P){var Q=R.T,at={};at.types=Q!==null?Q.types:null,R.T=at;try{var pt=P(),gt=R.S;gt!==null&&gt(at,pt),typeof pt=="object"&&pt!==null&&typeof pt.then=="function"&&pt.then(y,ut)}catch(Rt){ut(Rt)}finally{Q!==null&&at.types!==null&&(Q.types=at.types),R.T=Q}}function It(P){var Q=R.T;if(Q!==null){var at=Q.types;at===null?Q.types=[P]:at.indexOf(P)===-1&&at.push(P)}else xt(It.bind(null,P))}var Jt={map:st,forEach:function(P,Q,at){st(P,function(){Q.apply(this,arguments)},at)},count:function(P){var Q=0;return st(P,function(){Q++}),Q},toArray:function(P){return st(P,function(Q){return Q})||[]},only:function(P){if(!W(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ue.Activity=m,ue.Children=Jt,ue.Component=T,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=A,ue.StrictMode=s,ue.Suspense=g,ue.ViewTransition=M,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,ue.__COMPILER_RUNTIME={__proto__:null,c:function(P){return R.H.useMemoCache(P)}},ue.addTransitionType=It,ue.cache=function(P){return function(){return P.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(P,Q,at){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var pt=x({},P.props),gt=P.key;if(Q!=null)for(Rt in Q.key!==void 0&&(gt=""+Q.key),Q)!B.call(Q,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&Q.ref===void 0||(pt[Rt]=Q[Rt]);var Rt=arguments.length-2;if(Rt===1)pt.children=at;else if(1<Rt){for(var Wt=Array(Rt),yt=0;yt<Rt;yt++)Wt[yt]=arguments[yt+2];pt.children=Wt}return I(P.type,gt,pt)},ue.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:u,_context:P},P},ue.createElement=function(P,Q,at){var pt,gt={},Rt=null;if(Q!=null)for(pt in Q.key!==void 0&&(Rt=""+Q.key),Q)B.call(Q,pt)&&pt!=="key"&&pt!=="__self"&&pt!=="__source"&&(gt[pt]=Q[pt]);var Wt=arguments.length-2;if(Wt===1)gt.children=at;else if(1<Wt){for(var yt=Array(Wt),wt=0;wt<Wt;wt++)yt[wt]=arguments[wt+2];gt.children=yt}if(P&&P.defaultProps)for(pt in Wt=P.defaultProps,Wt)gt[pt]===void 0&&(gt[pt]=Wt[pt]);return I(P,Rt,gt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(P){return{$$typeof:d,render:P}},ue.isValidElement=W,ue.lazy=function(P){return{$$typeof:_,_payload:{_status:-1,_result:P},_init:et}},ue.memo=function(P,Q){return{$$typeof:p,type:P,compare:Q===void 0?null:Q}},ue.startTransition=xt,ue.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},ue.use=function(P){return R.H.use(P)},ue.useActionState=function(P,Q,at){return R.H.useActionState(P,Q,at)},ue.useCallback=function(P,Q){return R.H.useCallback(P,Q)},ue.useContext=function(P){return R.H.useContext(P)},ue.useDebugValue=function(){},ue.useDeferredValue=function(P,Q){return R.H.useDeferredValue(P,Q)},ue.useEffect=function(P,Q){return R.H.useEffect(P,Q)},ue.useEffectEvent=function(P){return R.H.useEffectEvent(P)},ue.useId=function(){return R.H.useId()},ue.useImperativeHandle=function(P,Q,at){return R.H.useImperativeHandle(P,Q,at)},ue.useInsertionEffect=function(P,Q){return R.H.useInsertionEffect(P,Q)},ue.useLayoutEffect=function(P,Q){return R.H.useLayoutEffect(P,Q)},ue.useMemo=function(P,Q){return R.H.useMemo(P,Q)},ue.useOptimistic=function(P,Q){return R.H.useOptimistic(P,Q)},ue.useReducer=function(P,Q,at){return R.H.useReducer(P,Q,at)},ue.useRef=function(P){return R.H.useRef(P)},ue.useState=function(P){return R.H.useState(P)},ue.useSyncExternalStore=function(P,Q,at){return R.H.useSyncExternalStore(P,Q,at)},ue.useTransition=function(){return R.H.useTransition()},ue.version="19.3.1",ue}var Dv;function jp(){return Dv||(Dv=1,Td.exports=M1()),Td.exports}var ln=jp(),Ad={exports:{}},El={},Rd={exports:{}},Cd={};var Nv;function S1(){return Nv||(Nv=1,(function(o){function t(q,X){var st=q.length;q.push(X);t:for(;0<st;){var et=st-1>>>1,ut=q[et];if(0<l(ut,X))q[et]=X,q[st]=ut,st=et;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var X=q[0],st=q.pop();if(st!==X){q[0]=st;t:for(var et=0,ut=q.length,xt=ut>>>1;et<xt;){var It=2*(et+1)-1,Jt=q[It],P=It+1,Q=q[P];if(0>l(Jt,st))P<ut&&0>l(Q,Jt)?(q[et]=Q,q[P]=st,et=P):(q[et]=Jt,q[It]=st,et=It);else if(P<ut&&0>l(Q,st))q[et]=Q,q[P]=st,et=P;else break t}}return X}function l(q,X){var st=q.sortIndex-X.sortIndex;return st!==0?st:q.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],_=1,m=null,M=3,E=!1,b=!1,C=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(q){for(var X=i(p);X!==null;){if(X.callback===null)s(p);else if(X.startTime<=q)s(p),X.sortIndex=X.expirationTime,t(g,X);else break;X=i(p)}}function L(q){if(C=!1,A(q),!b)if(i(g)!==null)b=!0,O||(O=!0,W());else{var X=i(p);X!==null&&F(L,X.startTime-q)}}var O=!1,y=-1,R=5,B=-1;function I(){return x?!0:!(o.unstable_now()-B<R)}function V(){if(x=!1,O){var q=o.unstable_now();B=q;var X=!0;try{t:{b=!1,C&&(C=!1,T(y),y=-1),E=!0;var st=M;try{e:{for(A(q),m=i(g);m!==null&&!(m.expirationTime>q&&I());){var et=m.callback;if(typeof et=="function"){m.callback=null,M=m.priorityLevel;var ut=et(m.expirationTime<=q);if(q=o.unstable_now(),typeof ut=="function"){m.callback=ut,A(q),X=!0;break e}m===i(g)&&s(g),A(q)}else s(g);m=i(g)}if(m!==null)X=!0;else{var xt=i(p);xt!==null&&F(L,xt.startTime-q),X=!1}}break t}finally{m=null,M=st,E=!1}X=void 0}}finally{X?W():O=!1}}}var W;if(typeof N=="function")W=function(){N(V)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,G=it.port2;it.port1.onmessage=V,W=function(){G.postMessage(null)}}else W=function(){v(V,0)};function F(q,X){y=v(function(){q(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return M},o.unstable_next=function(q){switch(M){case 1:case 2:case 3:var X=3;break;default:X=M}var st=M;M=X;try{return q()}finally{M=st}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(q,X){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var st=M;M=q;try{return X()}finally{M=st}},o.unstable_scheduleCallback=function(q,X,st){var et=o.unstable_now();switch(typeof st=="object"&&st!==null?(st=st.delay,st=typeof st=="number"&&0<st?et+st:et):st=et,q){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=st+ut,q={id:_++,callback:X,priorityLevel:q,startTime:st,expirationTime:ut,sortIndex:-1},st>et?(q.sortIndex=st,t(p,q),i(g)===null&&q===i(p)&&(C?(T(y),y=-1):C=!0,F(L,st-et))):(q.sortIndex=ut,t(g,q),b||E||(b=!0,O||(O=!0,W()))),q},o.unstable_shouldYield=I,o.unstable_wrapCallback=function(q){var X=M;return function(){var st=M;M=X;try{return q.apply(this,arguments)}finally{M=st}}}})(Cd)),Cd}var Uv;function y1(){return Uv||(Uv=1,Rd.exports=S1()),Rd.exports}var wd={exports:{}},Hn={};var Lv;function E1(){if(Lv)return Hn;Lv=1;var o=jp();function t(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var M=2;M<arguments.length;M++)m+="&args[]="+encodeURIComponent(arguments[M])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,M){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===h?h:""+E,children:_,containerInfo:m,implementation:M}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(_){return{$$typeof:u,_reason:_}},Hn.createPortal=function(_,m){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return d(_,m,null,M)},Hn.flushSync=function(_){var m=g.T,M=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=m,s.p=M,s.d.f()}},Hn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Hn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Hn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var M=m.as,E=p(M,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;M==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:C}):M==="script"&&s.d.X(_,{crossOrigin:E,integrity:b,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Hn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var M=p(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Hn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var M=m.as,E=p(M,m.crossOrigin);s.d.L(_,M,{crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Hn.preloadModule=function(_,m){if(typeof _=="string")if(m){var M=p(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Hn.requestFormReset=function(_){s.d.r(_)},Hn.unstable_batchedUpdates=function(_,m){return _(m)},Hn.useFormState=function(_,m,M){return g.H.useFormState(_,m,M)},Hn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var Ov;function b1(){if(Ov)return wd.exports;Ov=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),wd.exports=E1(),wd.exports}var Pv;function T1(){if(Pv)return El;Pv=1;var o=y1(),t=jp(),i=b1();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function g(e){if(u(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return g(c),e;if(f===r)return g(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,D=c.child;D;){if(D===a){S=!0,a=c,r=f;break}if(D===r){S=!0,r=c,a=f;break}D=D.sibling}if(!S){for(D=f.child;D;){if(D===a){S=!0,a=f,r=c;break}if(D===r){S=!0,r=f,a=c;break}D=D.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function m(e,n,a,r,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&m(e.child,n,a,r,c,f))return!0;e=e.sibling}return!1}function M(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=M(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,r))return!0;a=a.sibling}return!1}function x(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,T=null;function N(e,n,a){return e===a?!0:e===n?(v=e,!0):!1}function A(e,n,a){return e===a?(T=e,!1):e===n?(T!==null&&(v=e),!0):!1}function L(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var y=Object.assign,R=Symbol.for("react.element"),B=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),F=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),st=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),It=Symbol.for("react.legacy_hidden"),Jt=Symbol.for("react.memo_cache_sentinel"),P=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),at=Symbol.iterator;function pt(e){return e===null||typeof e!="object"?null:(e=at&&e[at]||e["@@iterator"],typeof e=="function"?e:null)}var gt=Symbol.for("react.client.reference");function Rt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===gt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case it:return"Profiler";case W:return"StrictMode";case X:return"Suspense";case st:return"SuspenseList";case xt:return"Activity";case P:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case I:return"Portal";case F:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case et:return n=e.displayName||null,n!==null?n:Rt(e.type)||"Memo";case ut:n=e._payload,e=e._init;try{return Rt(e(n))}catch{}}return null}var Wt=Array.isArray,yt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},$t=[],qe=-1;function De(e){return{current:e}}function be(e){0>qe||(e.current=$t[qe],$t[qe]=null,qe--)}function ie(e,n){qe++,$t[qe]=e.current,e.current=n}var pn=De(null),en=De(null),mn=De(null),Un=De(null);function Ln(e,n){switch(ie(mn,n),ie(en,e),ie(pn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?I_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=I_(n),e=z_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}be(pn),ie(pn,e)}function K(){be(pn),be(en),be(mn)}function kn(e){var n=e.memoizedState;n!==null&&(Qr._currentValue=n.memoizedState,ie(Un,e)),n=pn.current;var a=z_(n,e.type);n!==a&&(ie(en,e),ie(pn,a))}function Fe(e){en.current===e&&(be(pn),be(en)),Un.current===e&&(be(Un),Qr._currentValue=ce)}var Ye,Ft;function Ze(e){if(Ye===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ye=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+e+Ft}var ee=!1;function re(e,n){if(!e||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(Gt){var j=Gt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(Gt){j=Gt}Et=!1;try{var ct=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new e}finally{Et&&(ct!==void 0?Object.defineProperty(e.prototype,"props",ct):delete e.prototype.props)}}}else{try{throw Error()}catch(Gt){j=Gt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(Gt){if(Gt&&j&&typeof Gt.stack=="string")return[Gt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],D=f[1];if(S&&D){var H=S.split(`
`),tt=D.split(`
`);for(c=r=0;r<H.length&&!H[r].includes("DetermineComponentFrameRoot");)r++;for(;c<tt.length&&!tt[c].includes("DetermineComponentFrameRoot");)c++;if(r===H.length||c===tt.length)for(r=H.length-1,c=tt.length-1;1<=r&&0<=c&&H[r]!==tt[c];)c--;for(;1<=r&&0<=c;r--,c--)if(H[r]!==tt[c]){if(r!==1||c!==1)do if(r--,c--,0>c||H[r]!==tt[c]){var ft=`
`+H[r].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=r&&0<=c);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ze(a):""}function z(e,n){switch(e.tag){case 26:case 27:case 5:return Ze(e.type);case 16:return Ze("Lazy");case 13:return e.child!==n&&n!==null?Ze("Suspense Fallback"):Ze("Suspense");case 19:return Ze("SuspenseList");case 0:case 15:return re(e.type,!1);case 11:return re(e.type.render,!1);case 1:return re(e.type,!0);case 31:return Ze("Activity");case 30:return Ze("ViewTransition");default:return""}}function w(e){try{var n="",a=null;do n+=z(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var rt=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,bt=o.unstable_cancelCallback,Ut=o.unstable_shouldYield,zt=o.unstable_requestPaint,dt=o.unstable_now,Mt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,mt=o.unstable_LowPriority,Ot=o.unstable_IdlePriority,Ct=o.log,Pt=o.unstable_setDisableYieldValue,jt=null,ne=null;function Tt(e){if(typeof Ct=="function"&&Pt(e),ne&&typeof ne.setStrictMode=="function")try{ne.setStrictMode(jt,e)}catch{}}var qt=Math.clz32?Math.clz32:Oe,de=Math.log,Vt=Math.LN2;function Oe(e){return e>>>=0,e===0?32:31-(de(e)/Vt|0)|0}var an=256,li=262144,Ds=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var D=r&134217727;return D!==0?(r=D&~f,r!==0?c=Oi(r):(S&=D,S!==0?c=Oi(S):a||(a=D&~e,a!==0&&(c=Oi(a))))):(D=r&~f,D!==0?c=Oi(D):S!==0?c=Oi(S):a||(a=r&~e,a!==0&&(c=Oi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Fa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function wo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-qt(a),c=1<<r;n|=e[r],a&=~c}return n}function pa(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ur(){var e=Ds;return Ds<<=1,(Ds&62914560)===0&&(Ds=4194304),e}function fr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ha(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hr(e,n,a,r,c,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var D=e.entanglements,H=e.expirationTimes,tt=e.hiddenUpdates;for(a=S&~a;0<a;){var ft=31-qt(a),Et=1<<ft;D[ft]=0,H[ft]=-1;var j=tt[ft];if(j!==null)for(tt[ft]=null,ft=0;ft<j.length;ft++){var ct=j[ft];ct!==null&&(ct.lane&=-536870913)}a&=~Et}r!==0&&Do(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function Do(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-qt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function No(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-qt(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Ga(e,n){var a=n&-n;return a=(a&42)!==0?1:Uo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Uo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Lo(){var e=wt.p;return e!==0?e:(e=window.event,e===void 0?32:Mv(e.type))}function ql(e,n){var a=wt.p;try{return wt.p=e,n()}finally{wt.p=a}}var Pi=Math.random().toString(36).slice(2),yn="__reactFiber$"+Pi,On="__reactProps$"+Pi,U="__reactContainer$"+Pi,Y="__reactEvents$"+Pi,ht="__reactListeners$"+Pi,ot="__reactHandles$"+Pi,lt="__reactResources$"+Pi,Dt="__reactMarker$"+Pi,Xt="__reactLoad$"+Pi;function Nt(e){delete e[yn],delete e[On],delete e[ht],delete e[ot]}function Ht(e){var n;if(n=e[yn])return n;for(var a=e.parentNode;a;){if(n=a[U]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=tv(e);e!==null;){if(a=e[yn])return a;e=tv(e)}return n}e=a,a=e.parentNode}return null}function Zt(e){if(e=e[yn]||e[U]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ae(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function pe(e){var n=e[lt];return n||(n=e[lt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Bt(e){e[Dt]=!0}function Me(e){e[Xt]=void 0}var sn=new Set,He={};function Ce(e,n){rn(e,n),rn(e+"Capture",n)}function rn(e,n){for(He[e]=n,e=0;e<n.length;e++)sn.add(n[e])}var Kt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Ne={};function ma(e){return rt.call(Ne,e)?!0:rt.call(Rn,e)?!1:Kt.test(e)?Ne[e]=!0:(Rn[e]=!0,!1)}var oe=!1;function Ns(){var e=oe;return oe=!1,e}function ci(e,n,a){if(ma(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Mi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function me(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Pe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ei(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function un(e){if(!e._valueTracker){var n=ei(e)?"checked":"value";e._valueTracker=$e(e,n,""+e[n])}}function Si(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ei(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Yl=/[\n"\\]/g;function yi(e){return e.replace(Yl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function tf(e,n,a,r,c,f,S,D){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pe(n)):e.value!==""+Pe(n)&&(e.value=""+Pe(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?ef(e,Pe(e.value)):ef(e,Pe(n)):a!=null?ef(e,Pe(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+Pe(D):e.removeAttribute("name")}function Tm(e,n,a,r,c,f,S,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){un(e);return}a=a!=null?""+Pe(a):"",n=n!=null?""+Pe(n):a,D||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=D?e.checked:!!r,e.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),un(e)}function ef(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function pr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Pe(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Am(e,n,a){if(n!=null&&(n=""+Pe(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pe(a):""}function Rm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Wt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Pe(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),un(e)}function mr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var HM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||HM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function wm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",oe=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Cm(e,c,r),oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Cm(e,f,n[f])}function nf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var GM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),VM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(e){return VM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Qi(){}var af=null;function sf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gr=null,_r=null;function Dm(e){var n=Zt(e);if(n&&(e=n.stateNode)){var a=e[On]||null;t:switch(e=n.stateNode,n.type){case"input":if(tf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[On]||null;if(!c)throw Error(s(90));tf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Si(r)}break t;case"textarea":Am(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&pr(e,!!a.multiple,n,!1)}}}var rf=!1;function Nm(e,n,a){if(rf)return e(n,a);rf=!0;try{var r=e(n);return r}finally{if(rf=!1,(gr!==null||_r!==null)&&(Zc(),gr&&(n=gr,e=_r,_r=gr=null,Dm(n),e)))for(n=0;n<e.length;n++)Dm(e[n])}}function Oo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=!1;if(ga)try{var Po={};Object.defineProperty(Po,"passive",{get:function(){of=!0}}),window.addEventListener("test",Po,Po),window.removeEventListener("test",Po,Po)}catch{of=!1}var Va=null,lf=null,Kl=null;function Um(){if(Kl)return Kl;var e,n=lf,a=n.length,r,c="value"in Va?Va.value:Va.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var S=a-e;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return Kl=c.slice(e,1<r?1-r:void 0)}function Ql(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function jl(){return!0}function Lm(){return!1}function Zn(e){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(a=e[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jl:Lm,this.isPropagationStopped=Lm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=Zn(ka),Io=y({},ka,{view:0,detail:0}),kM=Zn(Io),cf,uf,zo,$l=y({},Io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zo&&(zo&&e.type==="mousemove"?(cf=e.screenX-zo.screenX,uf=e.screenY-zo.screenY):uf=cf=0,zo=e),cf)},movementY:function(e){return"movementY"in e?e.movementY:uf}}),Om=Zn($l),XM=y({},$l,{dataTransfer:0}),WM=Zn(XM),qM=y({},Io,{relatedTarget:0}),ff=Zn(qM),YM=y({},ka,{animationName:0,elapsedTime:0,pseudoElement:0}),ZM=Zn(YM),KM=y({},ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),QM=Zn(KM),jM=y({},ka,{data:0}),Pm=Zn(jM),JM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$M={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function eS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=tS[e])?!!n[e]:!1}function hf(){return eS}var nS=y({},Io,{key:function(e){if(e.key){var n=JM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$M[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hf,charCode:function(e){return e.type==="keypress"?Ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),iS=Zn(nS),aS=y({},$l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Im=Zn(aS),sS=y({},ka,{submitter:0}),rS=Zn(sS),oS=y({},Io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hf}),lS=Zn(oS),cS=y({},ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),uS=Zn(cS),fS=y({},$l,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hS=Zn(fS),dS=y({},ka,{newState:0,oldState:0,source:0}),pS=Zn(dS),mS=[9,13,27,32],df=ga&&"CompositionEvent"in window,Bo=null;ga&&"documentMode"in document&&(Bo=document.documentMode);var gS=ga&&"TextEvent"in window&&!Bo,zm=ga&&(!df||Bo&&8<Bo&&11>=Bo),Bm=" ",Fm=!1;function Hm(e,n){switch(e){case"keyup":return mS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function _S(e,n){switch(e){case"compositionend":return Gm(n);case"keypress":return n.which!==32?null:(Fm=!0,Bm);case"textInput":return e=n.data,e===Bm&&Fm?null:e;default:return null}}function vS(e,n){if(vr)return e==="compositionend"||!df&&Hm(e,n)?(e=Um(),Kl=lf=Va=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return zm&&n.locale!=="ko"?null:n.data;default:return null}}var xS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xS[e.type]:n==="textarea"}function km(e,n,a,r){gr?_r?_r.push(r):_r=[r]:gr=r,n=tu(n,"onChange"),0<n.length&&(a=new Jl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Fo=null,Ho=null;function MS(e){D_(e,0)}function tc(e){var n=ae(e);if(Si(n))return e}function Xm(e,n){if(e==="change")return n}var Wm=!1;if(ga){var pf;if(ga){var mf="oninput"in document;if(!mf){var qm=document.createElement("div");qm.setAttribute("oninput","return;"),mf=typeof qm.oninput=="function"}pf=mf}else pf=!1;Wm=pf&&(!document.documentMode||9<document.documentMode)}function Ym(){Fo&&(Fo.detachEvent("onpropertychange",Zm),Ho=Fo=null)}function Zm(e){if(e.propertyName==="value"&&tc(Ho)){var n=[];km(n,Ho,e,sf(e)),Nm(MS,n)}}function SS(e,n,a){e==="focusin"?(Ym(),Fo=n,Ho=a,Fo.attachEvent("onpropertychange",Zm)):e==="focusout"&&Ym()}function yS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tc(Ho)}function ES(e,n){if(e==="click")return tc(n)}function bS(e,n){if(e==="input"||e==="change")return tc(n)}function TS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ui=typeof Object.is=="function"?Object.is:TS;function Go(e,n){if(ui(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!rt.call(n,c)||!ui(e[c],n[c]))return!1}return!0}function gf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Km(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qm(e,n){var a=Km(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Km(a)}}function jm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?jm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Jm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=gf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=gf(e.document)}return n}function _f(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var AS=ga&&"documentMode"in document&&11>=document.documentMode,xr=null,vf=null,Vo=null,xf=!1;function $m(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xf||xr==null||xr!==gf(r)||(r=xr,"selectionStart"in r&&_f(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Vo&&Go(Vo,r)||(Vo=r,r=tu(vf,"onSelect"),0<r.length&&(n=new Jl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=xr)))}function Us(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Mr={animationend:Us("Animation","AnimationEnd"),animationiteration:Us("Animation","AnimationIteration"),animationstart:Us("Animation","AnimationStart"),transitionrun:Us("Transition","TransitionRun"),transitionstart:Us("Transition","TransitionStart"),transitioncancel:Us("Transition","TransitionCancel"),transitionend:Us("Transition","TransitionEnd")},Mf={},t0={};ga&&(t0=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Ls(e){if(Mf[e])return Mf[e];if(!Mr[e])return e;var n=Mr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in t0)return Mf[e]=n[a];return e}var e0=Ls("animationend"),n0=Ls("animationiteration"),i0=Ls("animationstart"),RS=Ls("transitionrun"),CS=Ls("transitionstart"),wS=Ls("transitioncancel"),a0=Ls("transitionend"),s0=new Map,Sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sf.push("scrollEnd");function Ii(e,n){s0.set(e,n),Ce(n,[e])}var DS=0;function _a(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=DS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function r0(e){if(e==null||typeof e=="string")return e;var n=null,a=Hr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function va(e,n){return e=r0(e),n=r0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ec=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ei=[],Sr=0,yf=0;function nc(){for(var e=Sr,n=yf=Sr=0;n<e;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var c=Ei[n];Ei[n++]=null;var f=Ei[n];if(Ei[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&o0(a,c,f)}}function ic(e,n,a,r){Ei[Sr++]=e,Ei[Sr++]=n,Ei[Sr++]=a,Ei[Sr++]=r,yf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ef(e,n,a,r){return ic(e,n,a,r),ac(e)}function Os(e,n){return ic(e,null,null,n),ac(e)}function o0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-qt(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function ac(e){if(50<ul)throw ul=0,Yc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var yr={};function NS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,n,a,r){return new NS(e,n,a,r)}function bf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=ni(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function l0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function sc(e,n,a,r,c,f){var S=0;if(r=e,typeof r=="function")bf(r)&&(S=1);else if(typeof r=="string")S=s1(e,a,pn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case xt:return e=ni(31,a,n,c),e.elementType=xt,e.lanes=f,e;case V:return Ps(a.children,c,f,n);case W:S=8,c|=24;break;case it:return e=ni(12,a,n,c|2),e.elementType=it,e.lanes=f,e;case X:return e=ni(13,a,n,c),e.elementType=X,e.lanes=f,e;case st:return e=ni(19,a,n,c),e.elementType=st,e.lanes=f,e;case It:case P:return e=c|32,e=ni(30,a,n,e),e.elementType=P,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case F:S=10;break t;case G:S=9;break t;case q:S=11;break t;case et:S=14;break t;case ut:S=16,r=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ni(S,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function Ps(e,n,a,r){return e=ni(7,e,r,n),e.lanes=a,e}function Tf(e,n,a){return e=ni(6,e,null,n),e.lanes=a,e}function c0(e){var n=ni(18,null,null,0);return n.stateNode=e,n}function Af(e,n,a){return n=ni(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var u0=new WeakMap;function bi(e,n){if(typeof e=="object"&&e!==null){var a=u0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:w(n)},u0.set(e,n),n)}return{value:e,source:n,stack:w(n)}}var Er=[],br=0,rc=null,ko=0,Ti=[],Ai=0,Xa=null,ji=1,Ji="";function Ma(e,n){Er[br++]=ko,Er[br++]=rc,rc=e,ko=n}function f0(e,n,a){Ti[Ai++]=ji,Ti[Ai++]=Ji,Ti[Ai++]=Xa,Xa=e;var r=ji;e=Ji;var c=32-qt(r)-1;r&=~(1<<c),a+=1;var f=32-qt(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,ji=1<<32-qt(n)+c|a<<c|r,Ji=f+e}else ji=1<<f|a<<c|r,Ji=e}function oc(e){e.return!==null&&(Ma(e,1),f0(e,1,0))}function Rf(e){for(;e===rc;)rc=Er[--br],Er[br]=null,ko=Er[--br],Er[br]=null;for(;e===Xa;)Xa=Ti[--Ai],Ti[Ai]=null,Ji=Ti[--Ai],Ti[Ai]=null,ji=Ti[--Ai],Ti[Ai]=null}function h0(e,n){Ti[Ai++]=ji,Ti[Ai++]=Ji,Ti[Ai++]=Xa,ji=n.id,Ji=n.overflow,Xa=e}var Cn=null,je=null,Se=!1,Wa=null,Ri=!1,Cf=Error(s(519));function qa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(bi(n,e)),Cf}function d0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[yn]=e,n[On]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<hl.length;a++)Ee(hl[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Tm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Rm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||O_(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||qa(e,!0)}function lc(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Cn=Cn.return}}function Tr(e){if(e!==Cn)return!1;if(!Se)return lc(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ad(e.type,e.memoizedProps)),a=!a),a&&je&&qa(e),lc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));je=$_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));je=$_(e)}else n===27?(n=je,ls(e.type)?(e=dd,dd=null,je=e):je=n):je=Cn?wi(e.stateNode.nextSibling):null;return!0}function Is(){je=Cn=null,Se=!1}function wf(){var e=Wa;return e!==null&&(si===null?si=e:si.push.apply(si,e),Wa=null),e}function Xo(e){Wa===null?Wa=[e]:Wa.push(e)}var Df=De(null),zs=null,Sa=null;function Ya(e,n,a){ie(Df,n._currentValue),n._currentValue=a}function ya(e){e._currentValue=Df.current,be(Df)}function cc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Nf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;t:for(;f!==null;){var D=f;f=c;for(var H=0;H<n.length;H++)if(D.context===n[H]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),cc(f.return,a,e),r||(S=null);break t}f=D.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),cc(S,a,e),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),cc(c.return,a,e),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===e){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Bs(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var D=c.type;ui(c.pendingProps.value,S.value)||(e!==null?e.push(D):e=[D])}}else if(c===Un.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Qr):e=[Qr])}c=c.return}return e!==null&&Nf(n,e,a,r),n.flags|=262144,e!==null}function uc(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fs(e){zs=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return p0(zs,e)}function fc(e,n){return zs===null&&Fs(e),p0(e,n)}function p0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var US=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},LS=o.unstable_scheduleCallback,OS=o.unstable_NormalPriority,_n={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new US,data:new Map,refCount:0}}function Wo(e){e.refCount--,e.refCount===0&&LS(OS,function(){e.controller.abort()})}function m0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var qo=null;function PS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Yo=null,Lf=0,Hs=0,Ar=null;function IS(e,n){if(Yo===null){var a=Yo=[];Lf=0,Hs=Kh(),Ar={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Lf++,n.then(g0,g0),n}function g0(){if(--Lf===0&&(qo=null,Yo!==null)){Ar!==null&&(Ar.status="fulfilled");var e=Yo;Yo=null,Hs=0,Ar=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function zS(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var _0=yt.S;yt.S=function(e,n){if(c_=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&IS(e,n),qo!==null)for(var a=Xr;a!==null;)m0(a,qo),a=a.next;if(a=e.types,a!==null){for(var r=Xr;r!==null;)m0(r,a),r=r.next;if(Hs!==0){r=qo,r===null&&(r=qo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}_0!==null&&_0(e,n)};var Gs=De(null);function Of(){var e=Gs.current;return e!==null?e:Qe.pooledCache}function hc(e,n){n===null?ie(Gs,Gs.current):ie(Gs,n.pool)}function v0(){var e=Of();return e===null?null:{parent:_n._currentValue,pool:e}}var Rr=Error(s(460)),Pf=Error(s(474)),dc=Error(s(542)),pc={then:function(){}};function x0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function M0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,y0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,y0(e),e}throw ks=n,Rr}}function Vs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ks=a,Rr):a}}var ks=null;function S0(){if(ks===null)throw Error(s(459));var e=ks;return ks=null,e}function y0(e){if(e===Rr||e===dc)throw Error(s(483))}var Cr=null,Zo=0;function mc(e){var n=Zo;return Zo+=1,Cr===null&&(Cr=[]),M0(Cr,e,n)}function Za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function gc(e,n){throw n.$$typeof===R?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function E0(e){function n(J,Z){if(e){var nt=J.deletions;nt===null?(J.deletions=[Z],J.flags|=16):nt.push(Z)}}function a(J,Z){if(!e)return null;for(;Z!==null;)n(J,Z),Z=Z.sibling;return null}function r(J){for(var Z=new Map;J!==null;)J.key===null?Z.set(J.index,J):Z.set(J.key,J),J=J.sibling;return Z}function c(J,Z){return J=xa(J,Z),J.index=0,J.sibling=null,J}function f(J,Z,nt){return J.index=nt,e?(nt=J.alternate,nt!==null?(nt=nt.index,nt<Z?(J.flags|=2,Z):nt):(J.flags|=134217730,Z)):(J.flags|=1048576,Z)}function S(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function D(J,Z,nt,St){return Z===null||Z.tag!==6?(Z=Tf(nt,J.mode,St),Z.return=J,Z):(Z=c(Z,nt),Z.return=J,Z)}function H(J,Z,nt,St){var Yt=nt.type;return Yt===V?(J=ft(J,Z,nt.props.children,St,nt.key),Za(J,nt),J):Z!==null&&(Z.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Vs(Yt)===Z.type)?(Z=c(Z,nt.props),Za(Z,nt),Z.return=J,Z):(Z=sc(nt.type,nt.key,nt.props,null,J.mode,St),Za(Z,nt),Z.return=J,Z)}function tt(J,Z,nt,St){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==nt.containerInfo||Z.stateNode.implementation!==nt.implementation?(Z=Af(nt,J.mode,St),Z.return=J,Z):(Z=c(Z,nt.children||[]),Z.return=J,Z)}function ft(J,Z,nt,St,Yt){return Z===null||Z.tag!==7?(Z=Ps(nt,J.mode,St,Yt),Z.return=J,Z):(Z=c(Z,nt),Z.return=J,Z)}function Et(J,Z,nt){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Z=Tf(""+Z,J.mode,nt),Z.return=J,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case B:return nt=sc(Z.type,Z.key,Z.props,null,J.mode,nt),Za(nt,Z),nt.return=J,nt;case I:return Z=Af(Z,J.mode,nt),Z.return=J,Z;case ut:return Z=Vs(Z),Et(J,Z,nt)}if(Wt(Z)||pt(Z))return Z=Ps(Z,J.mode,nt,null),Z.return=J,Z;if(typeof Z.then=="function")return Et(J,mc(Z),nt);if(Z.$$typeof===F)return Et(J,fc(J,Z),nt);gc(J,Z)}return null}function j(J,Z,nt,St){var Yt=Z!==null?Z.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Yt!==null?null:D(J,Z,""+nt,St);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case B:return nt.key===Yt?H(J,Z,nt,St):null;case I:return nt.key===Yt?tt(J,Z,nt,St):null;case ut:return nt=Vs(nt),j(J,Z,nt,St)}if(Wt(nt)||pt(nt))return Yt!==null?null:ft(J,Z,nt,St,null);if(typeof nt.then=="function")return j(J,Z,mc(nt),St);if(nt.$$typeof===F)return j(J,Z,fc(J,nt),St);gc(J,nt)}return null}function ct(J,Z,nt,St,Yt){if(typeof St=="string"&&St!==""||typeof St=="number"||typeof St=="bigint")return J=J.get(nt)||null,D(Z,J,""+St,Yt);if(typeof St=="object"&&St!==null){switch(St.$$typeof){case B:return J=J.get(St.key===null?nt:St.key)||null,H(Z,J,St,Yt);case I:return J=J.get(St.key===null?nt:St.key)||null,tt(Z,J,St,Yt);case ut:return St=Vs(St),ct(J,Z,nt,St,Yt)}if(Wt(St)||pt(St))return J=J.get(nt)||null,ft(Z,J,St,Yt,null);if(typeof St.then=="function")return ct(J,Z,nt,mc(St),Yt);if(St.$$typeof===F)return ct(J,Z,nt,fc(Z,St),Yt);gc(Z,St)}return null}function Gt(J,Z,nt,St){for(var Yt=null,Ae=null,te=Z,se=Z=0,Mn=null;te!==null&&se<nt.length;se++){te.index>se?(Mn=te,te=null):Mn=te.sibling;var Ue=j(J,te,nt[se],St);if(Ue===null){te===null&&(te=Mn);break}e&&te&&Ue.alternate===null&&n(J,te),Z=f(Ue,Z,se),Ae===null?Yt=Ue:Ae.sibling=Ue,Ae=Ue,te=Mn}if(se===nt.length)return a(J,te),Se&&Ma(J,se),Yt;if(te===null){for(;se<nt.length;se++)te=Et(J,nt[se],St),te!==null&&(Z=f(te,Z,se),Ae===null?Yt=te:Ae.sibling=te,Ae=te);return Se&&Ma(J,se),Yt}for(te=r(te);se<nt.length;se++)Mn=ct(te,J,se,nt[se],St),Mn!==null&&(e&&(Ue=Mn.alternate,Ue!==null&&te.delete(Ue.key===null?se:Ue.key)),Z=f(Mn,Z,se),Ae===null?Yt=Mn:Ae.sibling=Mn,Ae=Mn);return e&&te.forEach(function(ds){return n(J,ds)}),Se&&Ma(J,se),Yt}function Qt(J,Z,nt,St){if(nt==null)throw Error(s(151));for(var Yt=null,Ae=null,te=Z,se=Z=0,Mn=null,Ue=nt.next();te!==null&&!Ue.done;se++,Ue=nt.next()){te.index>se?(Mn=te,te=null):Mn=te.sibling;var ds=j(J,te,Ue.value,St);if(ds===null){te===null&&(te=Mn);break}e&&te&&ds.alternate===null&&n(J,te),Z=f(ds,Z,se),Ae===null?Yt=ds:Ae.sibling=ds,Ae=ds,te=Mn}if(Ue.done)return a(J,te),Se&&Ma(J,se),Yt;if(te===null){for(;!Ue.done;se++,Ue=nt.next())Ue=Et(J,Ue.value,St),Ue!==null&&(Z=f(Ue,Z,se),Ae===null?Yt=Ue:Ae.sibling=Ue,Ae=Ue);return Se&&Ma(J,se),Yt}for(te=r(te);!Ue.done;se++,Ue=nt.next())Ue=ct(te,J,se,Ue.value,St),Ue!==null&&(e&&(Mn=Ue.alternate,Mn!==null&&te.delete(Mn.key===null?se:Mn.key)),Z=f(Ue,Z,se),Ae===null?Yt=Ue:Ae.sibling=Ue,Ae=Ue);return e&&te.forEach(function(_1){return n(J,_1)}),Se&&Ma(J,se),Yt}function ve(J,Z,nt,St){if(typeof nt=="object"&&nt!==null&&nt.type===V&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case B:t:{for(var Yt=nt.key;Z!==null;){if(Z.key===Yt){if(Yt=nt.type,Yt===V){if(Z.tag===7){a(J,Z.sibling),St=c(Z,nt.props.children),Za(St,nt),St.return=J,J=St;break t}}else if(Z.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Vs(Yt)===Z.type){a(J,Z.sibling),St=c(Z,nt.props),Za(St,nt),St.return=J,J=St;break t}a(J,Z);break}else n(J,Z);Z=Z.sibling}nt.type===V?(St=Ps(nt.props.children,J.mode,St,nt.key),Za(St,nt),St.return=J,J=St):(St=sc(nt.type,nt.key,nt.props,null,J.mode,St),Za(St,nt),St.return=J,J=St)}return S(J);case I:t:{for(Yt=nt.key;Z!==null;){if(Z.key===Yt)if(Z.tag===4&&Z.stateNode.containerInfo===nt.containerInfo&&Z.stateNode.implementation===nt.implementation){a(J,Z.sibling),St=c(Z,nt.children||[]),St.return=J,J=St;break t}else{a(J,Z);break}else n(J,Z);Z=Z.sibling}St=Af(nt,J.mode,St),St.return=J,J=St}return S(J);case ut:return nt=Vs(nt),ve(J,Z,nt,St)}if(Wt(nt))return Gt(J,Z,nt,St);if(pt(nt)){if(Yt=pt(nt),typeof Yt!="function")throw Error(s(150));return nt=Yt.call(nt),Qt(J,Z,nt,St)}if(typeof nt.then=="function")return ve(J,Z,mc(nt),St);if(nt.$$typeof===F)return ve(J,Z,fc(J,nt),St);gc(J,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,Z!==null&&Z.tag===6?(a(J,Z.sibling),St=c(Z,nt),St.return=J,J=St):(a(J,Z),St=Tf(nt,J.mode,St),St.return=J,J=St),S(J)):a(J,Z)}return function(J,Z,nt,St){try{Zo=0;var Yt=ve(J,Z,nt,St);return Cr=null,Yt}catch(te){if(te===Rr||te===dc)throw te;var Ae=ni(29,te,null,J.mode);return Ae.lanes=St,Ae.return=J,Ae}}}var Xs=E0(!0),b0=E0(!1),Ka=!1;function If(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ja(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ac(e),o0(e,null,a),n}return ic(e,r,n,a),ac(e)}function Ko(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,No(e,a)}}function Bf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Ff=!1;function Qo(){if(Ff){var e=Ar;if(e!==null)throw e}}function jo(e,n,a,r){Ff=!1;var c=e.updateQueue;Ka=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var H=D,tt=H.next;H.next=null,S===null?f=tt:S.next=tt,S=H;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,D=ft.lastBaseUpdate,D!==S&&(D===null?ft.firstBaseUpdate=tt:D.next=tt,ft.lastBaseUpdate=H))}if(f!==null){var Et=c.baseState;S=0,ft=tt=H=null,D=f;do{var j=D.lane&-536870913,ct=j!==D.lane;if(ct?(Te&j)===j:(r&j)===j){j!==0&&j===Hs&&(Ff=!0),ft!==null&&(ft=ft.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});t:{var Gt=e,Qt=D;j=n;var ve=a;switch(Qt.tag){case 1:if(Gt=Qt.payload,typeof Gt=="function"){Et=Gt.call(ve,Et,j);break t}Et=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Qt.payload,j=typeof Gt=="function"?Gt.call(ve,Et,j):Gt,j==null)break t;Et=y({},Et,j);break t;case 2:Ka=!0}}j=D.callback,j!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=c.callbacks,ct===null?c.callbacks=[j]:ct.push(j))}else ct={lane:j,tag:D.tag,payload:D.payload,callback:D.callback,next:null},ft===null?(tt=ft=ct,H=Et):ft=ft.next=ct,S|=j;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;ct=D,D=ct.next,ct.next=null,c.lastBaseUpdate=ct,c.shared.pending=null}}while(!0);ft===null&&(H=Et),c.baseState=H,c.firstBaseUpdate=tt,c.lastBaseUpdate=ft,f===null&&(c.shared.lanes=0),as|=S,e.lanes=S,e.memoizedState=Et}}function T0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function A0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)T0(a[e],n)}var Ja=De(null),_c=De(0);function R0(e,n){e=Ra,ie(_c,e),ie(Ja,n),Ra=e|n.baseLanes}function Hf(){ie(_c,Ra),ie(Ja,Ja.current)}function Gf(){Ra=_c.current,be(Ja),be(_c)}var In=De(null),Xn=null;function $a(e){var n=e.alternate;ie(zn,zn.current&1),ie(In,e),Xn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(Xn=e)}function Vf(e){ie(zn,zn.current),ie(In,e),Xn===null&&(Xn=e)}function C0(e){e.tag===22?(ie(zn,zn.current),ie(In,e),Xn===null&&(Xn=e)):ts()}function ts(){ie(zn,zn.current),ie(In,In.current)}function fi(e){be(In),Xn===e&&(Xn=null),be(zn)}var zn=De(0);function Jo(e,n){ie(In,In.current),ie(zn,n)}function kf(e){be(zn),be(In),Xn===e&&(Xn=null)}function vc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||fd(a)||hd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ea=0,_e=null,Ke=null,vn=null,xc=!1,wr=!1,Ws=!1,Mc=0,$o=0,Dr=null,BS=0;function fn(){throw Error(s(321))}function Xf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ui(e[a],n[a]))return!1;return!0}function Wf(e,n,a,r,c,f){return Ea=f,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=e===null||e.memoizedState===null?fg:hg,Ws=!1,f=a(r,c),Ws=!1,wr&&(f=D0(n,a,r,c)),w0(e),f}function w0(e){yt.H=Rc;var n=Ke!==null&&Ke.next!==null;if(Ea=0,vn=Ke=_e=null,xc=!1,$o=0,Dr=null,n)throw Error(s(300));e===null||xn||(e=e.dependencies,e!==null&&uc(e)&&(xn=!0))}function D0(e,n,a,r){_e=e;var c=0;do{if(wr&&(Dr=null),$o=0,wr=!1,25<=c)throw Error(s(301));if(c+=1,vn=Ke=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}yt.H=qS,f=n(a,r)}while(wr);return f}function FS(){var e=yt.H,n=e.useState()[0];return n=typeof n.then=="function"?tl(n):n,e=e.useState()[0],(Ke!==null?Ke.memoizedState:null)!==e&&(_e.flags|=1024),n}function qf(){var e=Mc!==0;return Mc=0,e}function Yf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Zf(e){if(xc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}xc=!1}Ea=0,vn=Ke=_e=null,wr=!1,$o=Mc=0,Dr=null}function Kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?_e.memoizedState=vn=e:vn=vn.next=e,vn}function gn(){if(Ke===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=Ke.next;var n=vn===null?_e.memoizedState:vn.next;if(n!==null)vn=n,Ke=e;else{if(e===null)throw _e.alternate===null?Error(s(467)):Error(s(310));Ke=e,e={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},vn===null?_e.memoizedState=vn=e:vn=vn.next=e}return vn}function Sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(e){var n=$o;return $o+=1,Dr===null&&(Dr=[]),e=M0(Dr,e,n),n=_e,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?fg:hg),e}function yc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return tl(e);if(e.$$typeof===Q)return;if(e.$$typeof===F)return Pn(e)}throw Error(s(438,String(e)))}function Kf(e){var n=null,a=_e.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=_e.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Sc(),_e.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Jt;return n.index++,a}function ba(e,n){return typeof n=="function"?n(e):n}function Ec(e){var n=gn();return Qf(n,Ke,e)}function Qf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var D=S=null,H=null,tt=n,ft=!1;do{var Et=tt.lane&-536870913;if(Et!==tt.lane?(Te&Et)===Et:(Ea&Et)===Et){var j=tt.revertLane;if(j===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),Et===Hs&&(ft=!0);else if((Ea&j)===j){tt=tt.next,j===Hs&&(ft=!0);continue}else Et={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(D=H=Et,S=f):H=H.next=Et,_e.lanes|=j,as|=j;Et=tt.action,Ws&&a(f,Et),f=tt.hasEagerState?tt.eagerState:a(f,Et)}else j={lane:Et,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(D=H=j,S=f):H=H.next=j,_e.lanes|=Et,as|=Et;tt=tt.next}while(tt!==null&&tt!==n);if(H===null?S=f:H.next=D,!ui(f,e.memoizedState)&&(xn=!0,ft&&(a=Ar,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=H,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function jf(e){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=e(f,S.action),S=S.next;while(S!==c);ui(f,n.memoizedState)||(xn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function N0(e,n,a){var r=_e,c=gn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!ui((Ke||c).memoizedState,a);if(S&&(c.memoizedState=a,xn=!0),c=c.queue,th(O0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||S||vn!==null&&(vn.memoizedState.tag&1)!==0,Nr(e?9:8,{destroy:void 0},L0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,Qe===null)throw Error(s(349));f||(Ea&127)!==0||U0(r,n,a)}return a}function U0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=_e.updateQueue,n===null?(n=Sc(),_e.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function L0(e,n,a,r){n.value=a,n.getSnapshot=r,P0(n)&&I0(e)}function O0(e,n,a){return a(function(){P0(n)&&I0(e)})}function P0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ui(e,a)}catch{return!0}}function I0(e){var n=Os(e,2);n!==null&&ri(n,e,2)}function Jf(e){var n=Kn();if(typeof e=="function"){var a=e;if(e=a(),Ws){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:e},n}function z0(e,n,a,r){return e.baseState=a,Qf(e,Ke,typeof r=="function"?r:ba)}function HS(e,n,a,r,c){if(Ac(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};yt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,B0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function B0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=yt.T,S={};S.types=f!==null?f.types:null,yt.T=S;try{var D=a(c,r),H=yt.S;H!==null&&H(S,D),F0(e,n,D)}catch(tt){$f(e,n,tt)}finally{f!==null&&S.types!==null&&(f.types=S.types),yt.T=f}}else try{f=a(c,r),F0(e,n,f)}catch(tt){$f(e,n,tt)}}function F0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){H0(e,n,r)},function(r){return $f(e,n,r)}):H0(e,n,a)}function H0(e,n,a){n.status="fulfilled",n.value=a,G0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,B0(e,a)))}function $f(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,G0(n),n=n.next;while(n!==r)}e.action=null}function G0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function V0(e,n){return n}function k0(e,n){if(Se){var a=Qe.formState;if(a!==null){t:{var r=_e;if(Se){if(je){e:{for(var c=je,f=Ri;c.nodeType!==8;){if(!f){c=null;break e}if(c=wi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){je=wi(c.nextSibling),r=c.data==="F!";break t}}qa(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:V0,lastRenderedState:n},a.queue=r,a=lg.bind(null,_e,r),r.dispatch=a,r=Jf(!1),f=sh.bind(null,_e,!1,r.queue),r=Kn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=HS.bind(null,_e,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function X0(e){var n=gn();return W0(n,Ke,e)}function W0(e,n,a){if(n=Qf(e,n,V0)[0],e=Ec(ba)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=tl(n)}catch(S){throw S===Rr?dc:S}else r=n;n=gn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(_e.flags|=2048,Nr(9,{destroy:void 0},GS.bind(null,c,a),null)),[r,f,e]}function GS(e,n){e.action=n}function q0(e){var n=gn(),a=Ke;if(a!==null)return W0(n,a,e);gn(),n=n.memoizedState,a=gn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Nr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=_e.updateQueue,n===null&&(n=Sc(),_e.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Y0(){return gn().memoizedState}function bc(e,n,a,r){var c=Kn();_e.flags|=e,c.memoizedState=Nr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Tc(e,n,a,r){var c=gn();r=r===void 0?null:r;var f=c.memoizedState.inst;Ke!==null&&r!==null&&Xf(r,Ke.memoizedState.deps)?c.memoizedState=Nr(n,f,a,r):(_e.flags|=e,c.memoizedState=Nr(1|n,f,a,r))}function Z0(e,n){bc(8390656,8,e,n)}function th(e,n){Tc(2048,8,e,n)}function VS(e){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=Sc(),_e.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function K0(e){var n=gn().memoizedState;return VS({ref:n,nextImpl:e}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Q0(e,n){return Tc(4,2,e,n)}function j0(e,n){return Tc(4,4,e,n)}function J0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function $0(e,n,a){a=a!=null?a.concat([e]):null,Tc(4,4,J0.bind(null,n,e),a)}function eh(){}function tg(e,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Xf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function eg(e,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Xf(n,r[1]))return r[0];if(r=e(),Ws){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function nh(e,n,a){return a===void 0||(Ea&1073741824)!==0&&(Te&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=f_(),_e.lanes|=e,as|=e,a)}function ng(e,n,a,r){return ui(a,n)?a:Ja.current!==null?(e=nh(e,a,r),ui(e,n)||(xn=!0),e):(Ea&106)===0||(Ea&1073741824)!==0&&(Te&261930)===0?(xn=!0,e.memoizedState=a):(e=f_(),_e.lanes|=e,as|=e,n)}function ig(e,n,a,r,c){var f=wt.p;wt.p=f!==0&&8>f?f:8;var S=yt.T,D={};D.types=S!==null?S.types:null,yt.T=D,sh(e,!1,n,a);try{var H=c(),tt=yt.S;if(tt!==null&&tt(D,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ft=zS(H,r);el(e,n,ft,mi(e))}else el(e,n,r,mi(e))}catch(Et){el(e,n,{then:function(){},status:"rejected",reason:Et},mi())}finally{wt.p=f,S!==null&&D.types!==null&&(S.types=D.types),yt.T=S}}function kS(){}function ih(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=ag(e).queue;ig(e,c,n,ce,a===null?kS:function(){return sg(e),a(r)})}function ag(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function sg(e){var n=ag(e);n.next===null&&(n=e.alternate.memoizedState),el(e,n.next.queue,{},mi())}function ah(){return Pn(Qr)}function rg(){return gn().memoizedState}function og(){return gn().memoizedState}function XS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();e=Qa(a);var r=ja(n,e,a);r!==null&&(ri(r,n,a),Ko(r,n,a)),n={cache:Uf()},e.payload=n;return}n=n.return}}function WS(e,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ac(e)?cg(n,a):(a=Ef(e,n,a,r),a!==null&&(ri(a,e,r),ug(a,n,r)))}function lg(e,n,a){var r=mi();el(e,n,a,r)}function el(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ac(e))cg(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,D=f(S,a);if(c.hasEagerState=!0,c.eagerState=D,ui(D,S))return ic(e,n,c,0),Qe===null&&nc(),!1}catch{}if(a=Ef(e,n,c,r),a!==null)return ri(a,e,r),ug(a,n,r),!0}return!1}function sh(e,n,a,r){if(r={lane:2,revertLane:Kh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ac(e)){if(n)throw Error(s(479))}else n=Ef(e,a,r,2),n!==null&&ri(n,e,2)}function Ac(e){var n=e.alternate;return e===_e||n!==null&&n===_e}function cg(e,n){wr=xc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ug(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,No(e,a)}}var Rc={readContext:Pn,use:yc,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},fg={readContext:Pn,use:yc,useCallback:function(e,n){return Kn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:Z0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,bc(4194308,4,J0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return bc(4194308,4,e,n)},useInsertionEffect:function(e,n){bc(4,2,e,n)},useMemo:function(e,n){var a=Kn();n=n===void 0?null:n;var r=e();if(Ws){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Kn();if(a!==void 0){var c=a(n);if(Ws){Tt(!0);try{a(n)}finally{Tt(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=WS.bind(null,_e,e),[r.memoizedState,e]},useRef:function(e){var n=Kn();return e={current:e},n.memoizedState=e},useState:function(e){e=Jf(e);var n=e.queue,a=lg.bind(null,_e,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:eh,useDeferredValue:function(e,n){var a=Kn();return nh(a,e,n)},useTransition:function(){var e=Jf(!1);return e=ig.bind(null,_e,e.queue,!0,!1),Kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=_e,c=Kn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(Te&127)!==0||U0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Z0(O0.bind(null,r,f,e),[e]),r.flags|=2048,Nr(9,{destroy:void 0},L0.bind(null,r,f,a,n),null),a},useId:function(){var e=Kn(),n=Qe.identifierPrefix;if(Se){var a=Ji,r=ji;a=(r&~(1<<32-qt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Mc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=BS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:ah,useFormState:k0,useActionState:k0,useOptimistic:function(e){var n=Kn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sh.bind(null,_e,!0,a),a.dispatch=n,[e,n]},useMemoCache:Kf,useCacheRefresh:function(){return Kn().memoizedState=XS.bind(null,_e)},useEffectEvent:function(e){var n=Kn(),a={impl:e};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},hg={readContext:Pn,use:yc,useCallback:tg,useContext:Pn,useEffect:th,useImperativeHandle:$0,useInsertionEffect:Q0,useLayoutEffect:j0,useMemo:eg,useReducer:Ec,useRef:Y0,useState:function(){return Ec(ba)},useDebugValue:eh,useDeferredValue:function(e,n){var a=gn();return ng(a,Ke.memoizedState,e,n)},useTransition:function(){var e=Ec(ba)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:tl(e),n]},useSyncExternalStore:N0,useId:rg,useHostTransitionStatus:ah,useFormState:X0,useActionState:X0,useOptimistic:function(e,n){var a=gn();return z0(a,Ke,e,n)},useMemoCache:Kf,useCacheRefresh:og,useEffectEvent:K0},qS={readContext:Pn,use:yc,useCallback:tg,useContext:Pn,useEffect:th,useImperativeHandle:$0,useInsertionEffect:Q0,useLayoutEffect:j0,useMemo:eg,useReducer:jf,useRef:Y0,useState:function(){return jf(ba)},useDebugValue:eh,useDeferredValue:function(e,n){var a=gn();return Ke===null?nh(a,e,n):ng(a,Ke.memoizedState,e,n)},useTransition:function(){var e=jf(ba)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:tl(e),n]},useSyncExternalStore:N0,useId:rg,useHostTransitionStatus:ah,useFormState:q0,useActionState:q0,useOptimistic:function(e,n){var a=gn();return Ke!==null?z0(a,Ke,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Kf,useCacheRefresh:og,useEffectEvent:K0};function rh(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var oh={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=mi(),c=Qa(r);c.payload=n,a!=null&&(c.callback=a),n=ja(e,c,r),n!==null&&(ri(n,e,r),Ko(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=mi(),c=Qa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ja(e,c,r),n!==null&&(ri(n,e,r),Ko(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=mi(),r=Qa(a);r.tag=2,n!=null&&(r.callback=n),n=ja(e,r,a),n!==null&&(ri(n,e,a),Ko(n,e,a))}};function dg(e,n,a,r,c,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!Go(a,r)||!Go(c,f):!0}function pg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&oh.enqueueReplaceState(n,n.state,null)}function qs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function mg(e){ec(e)}function gg(e){console.error(e)}function _g(e){ec(e)}function Cc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function vg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function lh(e,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Cc(e,n)},a}function xg(e){return e=Qa(e),e.tag=3,e}function Mg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){vg(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){vg(n,a,r),typeof c!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var D=r.stack;this.componentDidCatch(r.value,{componentStack:D!==null?D:""})})}function YS(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,c,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Xn===null?Kc():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===pc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),qh(e,r,c)),!1;case 22:return a.flags|=65536,r===pc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),qh(e,r,c)),!1}throw Error(s(435,a.tag))}return qh(e,r,c),Kc(),!1}if(Se)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Cf&&(e=Error(s(422),{cause:r}),Xo(bi(e,a)))):(r!==Cf&&(n=Error(s(423),{cause:r}),Xo(bi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=bi(r,a),c=lh(e.stateNode,r,c),Bf(e,c),hn!==4&&(hn=2)),!1;var f=Error(s(520),{cause:r});if(f=bi(f,a),cl===null?cl=[f]:cl.push(f),hn!==4&&(hn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=lh(a.stateNode,r,e),Bf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ss===null||!ss.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=xg(c),Mg(c,e,a,r),Bf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ch=Error(s(461)),xn=!1;function En(e,n,a,r){n.child=e===null?b0(n,null,a,r):Xs(n,e.child,a,r)}function Sg(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var D in r)D!=="ref"&&(S[D]=r[D])}else S=r;return Fs(n),r=Wf(e,n,a,S,f,c),D=qf(),e!==null&&!xn?(Yf(e,n,c),Ta(e,n,c)):(Se&&D&&oc(n),n.flags|=1,En(e,n,r,c),n.child)}function yg(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!bf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Eg(e,n,f,r,c)):(e=sc(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!_h(e,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(S,r)&&e.ref===n.ref)return Ta(e,n,c)}return n.flags|=1,e=xa(f,r),e.ref=n.ref,e.return=n,n.child=e}function Eg(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Go(f,r)&&e.ref===n.ref)if(xn=!1,n.pendingProps=r=f,_h(e,c))(e.flags&131072)!==0&&(xn=!0);else return n.lanes=e.lanes,Ta(e,n,c)}return uh(e,n,a,r,c)}function bg(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Tg(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&hc(n,f!==null?f.cachePool:null),f!==null?R0(n,f):Hf(),C0(n);else return r=n.lanes=536870912,Tg(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(hc(n,f.cachePool),R0(n,f),ts(),n.memoizedState=null):(e!==null&&hc(n,null),Hf(),ts());return En(e,n,c,a),n.child}function nl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Tg(e,n,a,r,c){var f=Of();return f=f===null?null:{parent:_n._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&hc(n,null),Hf(),C0(n),e!==null&&Bs(e,n,r,!0),n.childLanes=c,null}function wc(e,n){return n=Dc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ag(e,n,a){return Xs(n,e.child,null,a),e=wc(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function ZS(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(r.mode==="hidden")return e=wc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},nl(null,e);if(Vf(n),(e=je)?(e=J_(e,Ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=c0(e),a.return=n,n.child=a,Cn=n,je=null)):e=null,e===null)throw qa(n);return n.lanes=536870912,null}return wc(n,r)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Vf(n),c)if(n.flags&256)n.flags&=-257,n=Ag(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Bs(e,n,a,!1),c=(a&e.childLanes)!==0,xn||c){if(Ja.current===null){if(r=Qe,r!==null&&(S=Ga(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,Os(e,S),ri(r,e,S),ch;Kc()}n=Ag(e,n,a)}else e=f.treeContext,je=wi(S.nextSibling),Cn=n,Se=!0,Wa=null,Ri=!1,e!==null&&h0(n,e),n=wc(n,r),n.flags|=134221824;return n}return e=xa(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ur(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function uh(e,n,a,r,c){return Fs(n),a=Wf(e,n,a,r,void 0,c),r=qf(),e!==null&&!xn?(Yf(e,n,c),Ta(e,n,c)):(Se&&r&&oc(n),n.flags|=1,En(e,n,a,c),n.child)}function Rg(e,n,a,r,c,f){return Fs(n),n.updateQueue=null,a=D0(n,r,a,c),w0(e),r=qf(),e!==null&&!xn?(Yf(e,n,f),Ta(e,n,f)):(Se&&r&&oc(n),n.flags|=1,En(e,n,a,f),n.child)}function Cg(e,n,a,r,c){if(Fs(n),n.stateNode===null){var f=yr,S=a.contextType;typeof S=="object"&&S!==null&&(f=Pn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=oh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},If(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Pn(S):yr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(rh(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&oh.enqueueReplaceState(f,f.state,null),jo(n,r,f,c),Qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var D=n.memoizedProps,H=qs(a,D);f.props=H;var tt=f.context,ft=a.contextType;S=yr,typeof ft=="object"&&ft!==null&&(S=Pn(ft));var Et=a.getDerivedStateFromProps;ft=typeof Et=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||tt!==S)&&pg(n,f,r,S),Ka=!1;var j=n.memoizedState;f.state=j,jo(n,r,f,c),Qo(),tt=n.memoizedState,D||j!==tt||Ka?(typeof Et=="function"&&(rh(n,a,Et,r),tt=n.memoizedState),(H=Ka||dg(n,a,H,r,j,tt,S))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=S,r=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,zf(e,n),S=n.memoizedProps,ft=qs(a,S),f.props=ft,Et=n.pendingProps,j=f.context,tt=a.contextType,H=yr,typeof tt=="object"&&tt!==null&&(H=Pn(tt)),D=a.getDerivedStateFromProps,(tt=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Et||j!==H)&&pg(n,f,r,H),Ka=!1,j=n.memoizedState,f.state=j,jo(n,r,f,c),Qo();var ct=n.memoizedState;S!==Et||j!==ct||Ka||e!==null&&e.dependencies!==null&&uc(e.dependencies)?(typeof D=="function"&&(rh(n,a,D,r),ct=n.memoizedState),(ft=Ka||dg(n,a,ft,r,j,ct,H)||e!==null&&e.dependencies!==null&&uc(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ct,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ct,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ct),f.props=r,f.state=ct,f.context=H,r=ft):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ur(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Xs(n,e.child,null,c),n.child=Xs(n,null,a,c)):En(e,n,a,c),n.memoizedState=f.state,e=n.child):e=Ta(e,n,c),e}function wg(e,n,a,r){return Is(),n.flags|=256,En(e,n,a,r),n.child}var fh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hh(e){return{baseLanes:e,cachePool:v0()}}function dh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=pi),e}function Dg(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(zn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(c?$a(n):ts(),(e=je)?(e=J_(e,Ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=c0(e),a.return=n,n.child=a,Cn=n,je=null)):e=null,e===null)throw qa(n);return hd(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ts(),c=n.mode,f=Dc({mode:"hidden",children:f},c),r=Ps(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=hh(a),r.childLanes=dh(e,S,a),n.memoizedState=fh,nl(null,r)):($a(n),ph(n,f))}var D=e.memoizedState;if(D!==null){var H=D.dehydrated;if(H!==null)return KS(e,n,f,S,r,H,D,a)}return c?(ts(),c=r.fallback,f=n.mode,D=e.child,H=D.sibling,r=xa(D,{mode:"hidden",children:r.children}),r.subtreeFlags=D.subtreeFlags&1206910976,H!==null?c=xa(H,c):(c=Ps(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,nl(null,r),r=n.child,c=e.child.memoizedState,c===null?c=hh(a):(f=c.cachePool,f!==null?(D=_n._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=v0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=dh(e,S,a),n.memoizedState=fh,nl(e.child,r)):($a(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function ph(e,n){return n=Dc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Dc(e,n){return e=ni(22,e,null,n),e.lanes=0,e}function Nc(e,n,a){return Xs(n,e.child,null,a),e=ph(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function KS(e,n,a,r,c,f,S,D){if(a)return n.flags&256?($a(n),n.flags&=-257,Nc(e,n,D)):n.memoizedState!==null?(ts(),n.child=e.child,n.flags|=128,null):(ts(),f=c.fallback,S=n.mode,c=Dc({mode:"visible",children:c.children},S),f=Ps(f,S,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Xs(n,e.child,null,D),c=n.child,c.memoizedState=hh(D),c.childLanes=dh(e,r,D),n.memoizedState=fh,nl(null,c));if($a(n),hd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var H=r.dgst;return r=H,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Xo({value:c,source:null,stack:null})),Nc(e,n,D)}if(xn||Bs(e,n,D,!1),r=(D&e.childLanes)!==0,xn||r){if(Ja.current!==null)return Nc(e,n,D);if(r=Qe,r!==null&&(c=Ga(r,D),c!==0&&c!==S.retryLane))throw S.retryLane=c,Os(e,c),ri(r,e,c),ch;return fd(f)||Kc(),Nc(e,n,D)}return fd(f)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,je=wi(f.nextSibling),Cn=n,Se=!0,Wa=null,Ri=!1,e!==null&&h0(n,e),n=ph(n,c.children),n.flags|=134221824,n)}function Ng(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),cc(e.return,n,a)}function Ug(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&vc(a)===null&&(n=e),e=e.sibling}return n}function Uc(e,n,a,r,c,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function mh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function gh(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=zn.current;if(n.flags&128)return Jo(n,S),null;var D=(S&2)!==0;if(D?(S=S&1|2,n.flags|=128):S&=1,Jo(n,S),c==="backwards"&&e!==null?(mh(e),En(e,n,r,a),mh(e)):En(e,n,r,a),r=Se?ko:0,!D&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ng(e,a,n);else if(e.tag===19)Ng(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Ug(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,mh(n)),Uc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&vc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Uc(n,!0,a,null,f,r);break;case"together":Uc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ug(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Uc(n,!1,c,a,f,r)}return n.child}function Lg(e,n,a){var r=n.pendingProps;return Ya(n,n.type,r.value),En(e,n,r.children,a),n.child}function Ta(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),as|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Bs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function _h(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&uc(e)))}function QS(e,n,a){switch(n.tag){case 3:Ln(n,n.stateNode.containerInfo),Ya(n,_n,e.memoizedState.cache),Is();break;case 27:case 5:kn(n);break;case 4:Ln(n,n.stateNode.containerInfo);break;case 10:Ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(n),n.flags|=128,null;r=Bs(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Dg(e,n,a):($a(n),e=Ta(e,n,a),e!==null?e.sibling:null)}$a(n);break;case 19:if(n.flags&128)return gh(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Bs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return gh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Jo(n,zn.current),r)break;return null;case 22:return n.lanes=0,bg(e,n,a,n.pendingProps);case 24:Ya(n,_n,e.memoizedState.cache)}return Ta(e,n,a)}function Og(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)xn=!0;else{if(!_h(e,a)&&(n.flags&128)===0)return xn=!1,QS(e,n,a);xn=(e.flags&131072)!==0}else xn=!1,Se&&(n.flags&1048576)!==0&&f0(n,ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Vs(n.elementType),n.type=e,typeof e=="function")bf(e)?(r=qs(e,r),n.tag=1,n=Cg(null,n,e,r,a)):(n.tag=0,n=uh(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===q){n.tag=11,n=Sg(null,n,e,r,a);break t}else if(c===et){n.tag=14,n=yg(null,n,e,r,a);break t}else if(c===F){n.tag=10,n.type=e,n=Lg(null,n,a);break t}}throw n=Rt(e)||e,Error(s(306,n,""))}}return n;case 0:return uh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=qs(r,n.pendingProps),Cg(e,n,r,c,a);case 3:t:{if(Ln(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,zf(e,n),jo(n,r,null,a);var S=n.memoizedState;if(r=S.cache,Ya(n,_n,r),r!==f.cache&&Nf(n,[_n],a,!0),Qo(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=wg(e,n,r,a);break t}else if(r!==c){c=bi(Error(s(424)),n),Xo(c),n=wg(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,je=wi(e.firstChild),Cn=n,Se=!0,Wa=null,Ri=!0,a=b0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Is(),r===c){n=Ta(e,n,a);break t}En(e,n,r,a)}n=n.child}return n;case 26:return Ur(e,n),e===null?(a=sv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=B_(n.type,n.pendingProps,mn.current,n)):n.memoizedState=sv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return kn(n),e===null&&Se&&(r=n.stateNode=ev(n.type,n.pendingProps,mn.current),Cn=n,Ri=!0,c=je,ls(n.type)?(dd=c,je=wi(r.firstChild)):je=c),En(e,n,n.pendingProps.children,a),Ur(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((c=r=je)&&(r=Xy(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,Cn=n,je=wi(r.firstChild),Ri=!1,c=!0):c=!1),c||qa(n)),kn(n),c=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,r=f.children,ad(c,f)?r=null:S!==null&&ad(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Wf(e,n,FS,null,null,a),Qr._currentValue=c),Ur(e,n),En(e,n,r,a),n.child;case 6:return e===null&&Se&&((e=a=je)&&(a=Wy(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,Cn=n,je=null,e=!0):e=!1),e||qa(n)),null;case 13:return Dg(e,n,a);case 4:return Ln(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Xs(n,null,r,a):En(e,n,r,a),n.child;case 11:return Sg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ur(e,n),En(e,n,r,a),n.child;case 8:return En(e,n,n.pendingProps.children,a),n.child;case 12:return En(e,n,n.pendingProps.children,a),n.child;case 10:return Lg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Fs(n),c=Pn(c),r=r(c),n.flags|=1,En(e,n,r,a),n.child;case 14:return yg(e,n,n.type,n.pendingProps,a);case 15:return Eg(e,n,n.type,n.pendingProps,a);case 19:return gh(e,n,a);case 31:return ZS(e,n,a);case 22:return bg(e,n,a,n.pendingProps);case 24:return Fs(n),r=Pn(_n),e===null?(c=Of(),c===null&&(c=Qe,f=Uf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},If(n),Ya(n,_n,c)):((e.lanes&a)!==0&&(zf(e,n),jo(n,null,null,a),Qo()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ya(n,_n,r)):(r=f.cache,Ya(n,_n,r),r!==c.cache&&Nf(n,[_n],a,!0))),En(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Se&&oc(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Ur(e,n),En(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Aa(e){e.flags|=4}function vh(e,n,a,r,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?cv(n,r):cv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(m_())e.flags|=8192;else throw ks=pc,Pf}else e.flags&=-16777217}function Pg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!uv(n))if(m_())e.flags|=8192;else throw ks=pc,Pf}function Lc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ur():536870912,e.lanes|=n,zr|=n)}function il(e,n){if(!Se)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function jS(e,n,a){var r=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ya(_n),K(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Tr(n)?Aa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wf())),Je(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Aa(n),f!==null?(Je(n),Pg(n,f)):(Je(n),vh(n,c,null,r,a))):f?f!==e.memoizedState?(Aa(n),Je(n),Pg(n,f)):(Je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Aa(n),Je(n),vh(n,c,e,r,a)),null;case 27:if(Fe(n),a=mn.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}e=pn.current,Tr(n)?d0(n):(e=ev(c,r,a),n.stateNode=e,Aa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Fe(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=pn.current,Tr(n))d0(n);else{var S=pl(mn.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[yn]=n,f[On]=r;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(Fn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Aa(n)}}return Je(n),n.subtreeFlags&=-33554433,vh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=mn.current,Tr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Cn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[yn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||O_(e.nodeValue,a)),e||qa(n,!0)}else e=pl(e).createTextNode(r),e[yn]=n,n.stateNode=e}return Je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Tr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[yn]=n}else Is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),e=!1}else a=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Tr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[yn]=n}else Is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),c=!1}else c=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Lc(n,n.updateQueue),Je(n),null);case 4:return K(),e===null&&$h(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ya(n.type),Je(n),null;case 19:if(kf(n),r=n.memoizedState,r===null)return Je(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)il(r,!1);else{if(hn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=vc(e),f!==null){for(n.flags|=128,il(r,!1),e=f.updateQueue,n.updateQueue=e,Lc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)l0(a,e),a=a.sibling;return Jo(n,zn.current&1|2),Se&&Ma(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&dt()>Wc&&(n.flags|=128,c=!0,il(r,!1),n.lanes=4194304)}else{if(!c)if(e=vc(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Lc(n,e),il(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return Je(n),null}else 2*dt()-r.renderingStartTime>Wc&&a!==536870912&&(n.flags|=128,c=!0,il(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,f=zn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Jo(n,f):(a=f,ie(In,n),ie(zn,a),Xn===null&&(Xn=n)),Se&&Ma(n,r.treeForkCount),e}return Je(n),null;case 22:case 23:return fi(n),Gf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Lc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&be(Gs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(_n),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function JS(e,n){switch(Rf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ya(_n),K(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Fe(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return kf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return K(),null;case 10:return ya(n.type),null;case 22:case 23:return fi(n),Gf(),e!==null&&be(Gs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ya(_n),null;case 25:return null;default:return null}}function Ig(e,n){switch(Rf(n),n.tag){case 3:ya(_n),K();break;case 26:case 27:case 5:Fe(n);break;case 4:K();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:kf(n);break;case 10:ya(n.type);break;case 22:case 23:fi(n),Gf(),e!==null&&be(Gs);break;case 24:ya(_n)}}function al(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(D){Ve(n,n.return,D)}}function es(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var S=r.inst,D=S.destroy;if(D!==void 0){S.destroy=void 0,c=n;var H=a,tt=D;try{tt()}catch(ft){Ve(c,H,ft)}}}r=r.next}while(r!==f)}}catch(ft){Ve(n,n.return,ft)}}function zg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{A0(n,a)}catch(r){Ve(e,e.return,r)}}}function Bg(e,n,a){a.props=qs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(e,n,r)}}function $i(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,f=_a(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=W_(f)),r=c.ref;break;case 7:if(e.stateNode===null){var S=new gi(e);m(e.child,!1,Vy,S,void 0,void 0),e.stateNode=S}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(D){Ve(e,n,D)}}function Bn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(e,n,c)}else a.current=null}function Oc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)j_(e.stateNode,n[a])}function Fg(e){for(var n=e.return;n!==null&&(Mh(n)&&j_(e.stateNode,n.stateNode),!xh(n));)n=n.return}function sl(e){for(var n=e.return;n!==null&&(Mh(n)&&ky(e.stateNode,n.stateNode),!xh(n));)n=n.return}function xh(e){return e.tag===5||e.tag===3||e.tag===27}function Mh(e){return e&&e.tag===7&&e.stateNode!==null}function Sh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(e,e.return,c)}}function yh(e,n,a){try{var r=e.stateNode;by(r,e.type,a,n),r[On]=n}catch(c){Ve(e,e.return,c)}}function Hg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ls(e.type)||e.tag===4}function Eh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Hg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ls(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bh(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Oc(e,r),oe=!0;else if(c!==4&&(c===27&&(Oc(e,r),r=null,ls(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(bh(e,n,a,r),e=e.sibling;e!==null;)bh(e,n,a,r),e=e.sibling}function Pc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Oc(e,r),oe=!0;else if(c!==4&&(c===27&&(Oc(e,r),r=null,ls(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Pc(e,n,a,r),e=e.sibling;e!==null;)Pc(e,n,a,r),e=e.sibling}function Gg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,r,a),n[yn]=e,n[On]=a}catch(f){Ve(e,e.return,f)}}var Ic=!1,hi=null;function Vg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ic=!0)}var ta=null;function kg(){var e=ta;return ta=null,e}var ii=0;function Lr(e,n,a,r,c){return ii=0,Xg(e.child,n,a,r,c)}function Xg(e,n,a,r,c){for(var f=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(r!==null){var D=od(S);r.push(D),D.view&&(f=!0)}else f||od(S).view&&(f=!0);Ic=!0,k_(S,ii===0?n:n+"_"+ii,a),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Xg(e.child,n,a,r,c)&&(f=!0));e=e.sibling}return f}function ea(e,n){for(;e!==null;)e.tag===5?X_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ea(e.child,n)),e=e.sibling}function zc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=va(n.default,n.share),n!=="none"&&(Lr(e,a,n,null,!1)||ea(e.child,!1))}e=e.sibling}}function Th(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=_a(r,a),f=va(r.default,a.paired?r.share:r.enter);f!=="none"?Lr(e,c,f,null,!1)?(zc(e),a.paired||n||Gr(e,r.onEnter)):ea(e.child,!1):zc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Th(e,n),e=e.sibling;else zc(e)}function Ah(e){if(hi!==null&&hi.size!==0){var n=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=va(a.default,a.share);if(f!=="none"&&(Lr(e,r,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,Gr(e,a.onShare)):ea(e.child,!1)),n.delete(r),n.size===0)break}}}Ah(e)}e=e.sibling}}}function Rh(e){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode),r=hi!==null?hi.get(a):void 0,c=va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Lr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,hi.delete(a),Gr(e,n.onShare)):Gr(e,n.onExit):ea(e.child,!1)),hi!==null&&Ah(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Rh(e),e=e.sibling;else hi!==null&&Ah(e)}function Wg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&Lr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Wg(e);e=e.sibling}}function Ch(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ea(e.child,!1))}Ch(e)}e=e.sibling}}function Bc(e){if(e.tag===30)e.stateNode.paired=null,ea(e.child,!1),Ch(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bc(e),e=e.sibling;else Ch(e)}function qg(e){for(e=e.child;e!==null;)e.tag===30?ea(e.child,!1):(e.subtreeFlags&33554432)!==0&&qg(e),e=e.sibling}function wh(e,n,a,r,c,f,S){for(var D=!1;n!==null;){if(n.tag===5){var H=n.stateNode;if(f!==null&&ii<f.length){var tt=f[ii],ft=od(H);(tt.view||ft.view)&&(D=!0);var Et;if(Et=(e.flags&4)===0)if(ft.clip)Et=!0;else{Et=tt.rect;var j=ft.rect;Et=Et.y!==j.y||Et.x!==j.x||Et.height!==j.height||Et.width!==j.width}Et&&(e.flags|=4),ft.abs?ft=!tt.abs:(tt=tt.rect,ft=ft.rect,ft=tt.height!==ft.height||tt.width!==ft.width),ft&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&k_(H,ii===0?a:a+"_"+ii,c),D&&(e.flags&4)!==0||(ta===null&&(ta=[]),ta.push(H,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:wh(e,n.child,a,r,c,f,S)&&(D=!0));n=n.sibling}return D}function Yg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=_a(a,r),f=va(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,r=e;var D=e.child;ii=0,c=wh(r,D,c,c,f,S,!1),(e.flags&4)!==0&&c&&Gr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Yg(e);e=e.sibling}}var wn=!1,ze=!1,na=!1,Dh=!1,Zg=typeof WeakSet=="function"?WeakSet:Set,Dn=null,ia=!1,rl=!1,Fc=!1,Nh=!1;function $S(e,n,a){if(e=e.containerInfo,nd=jr,e=Jm(e),_f(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break t}var D=0,H=-1,tt=-1,ft=0,Et=0,j=e,ct=null;e:for(;;){for(var Gt;j!==r||f!==0&&j.nodeType!==3||(H=D+f),j!==S||c!==0&&j.nodeType!==3||(tt=D+c),j.nodeType===3&&(D+=j.nodeValue.length),(Gt=j.firstChild)!==null;)ct=j,j=Gt;for(;;){if(j===e)break e;if(ct===r&&++ft===f&&(H=D),ct===S&&++Et===c&&(tt=D),(Gt=j.nextSibling)!==null)break;j=ct,ct=j.parentNode}j=Gt}r=H===-1||tt===-1?null:{start:H,end:tt}}else r=null}r=r||{start:0,end:0}}else r=null;for(id={focusedElem:e,selectionRange:r},jr=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(e=Dn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&Rh(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Vg(e),Hc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Rh(r),Hc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Vg(e),Hc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Dn=r):(a&&Wg(e),Hc(a))}}hi=null}function Hc(e){for(;Dn!==null;){var n=Dn,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=qs(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){Ve(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ud(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ud(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=_a(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=va(c.default,c.update),c!=="none"&&Lr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function Kg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:aa(e,a),r&4&&al(5,a);break;case 1:if(aa(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Ve(a,a.return,S)}else{var c=qs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Ve(a,a.return,S)}}r&64&&zg(a),r&512&&$i(a,a.return);break;case 3:if(aa(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{A0(e,n)}catch(S){Ve(a,a.return,S)}}break;case 27:n===null&&r&4&&Gg(a);case 26:case 5:aa(e,a),n===null&&r&4&&Sh(a),r&512&&$i(a,a.return);break;case 12:aa(e,a);break;case 31:aa(e,a),r&4&&$g(e,a);break;case 13:aa(e,a),r&4&&t_(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=fy.bind(null,a),qy(e,a))));break;case 22:if(r=a.memoizedState!==null||wn,!r){var f=n!==null&&n.memoizedState!==null||ze;n=wn,c=ze,wn=r,(ze=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Fi(e,a,r)):aa(e,a),wn=n,ze=c}break;case 30:aa(e,a),r&512&&$i(a,a.return);break;case 7:r&512&&$i(a,a.return);default:aa(e,a)}}function Uh(e,n){for(e=e.child;e!==null;)Qg(e,n),e=e.sibling}function Qg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(H){Ve(e,e.return,H)}Lh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,oe=!0}catch(H){Ve(e,e.return,H)}break;case 18:try{var D=e.stateNode;n?V_(D,!0):V_(e.stateNode,!1)}catch(H){Ve(e,e.return,H)}break;case 22:case 23:e.memoizedState===null&&Uh(e,n);break;default:Uh(e,n)}}function Lh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:Qg(a,r);break t;case 22:a.memoizedState===null&&Lh(a,r);break t;default:Lh(a,r)}}e=e.sibling}}function jg(e){var n=e.alternate;n!==null&&(e.alternate=null,jg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Nt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,ai=!1;function zi(e,n,a){for(a=a.child;a!==null;)Jg(e,n,a),a=a.sibling}function Jg(e,n,a){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(jt,a)}catch{}switch(a.tag){case 26:ze||Bn(a,n),zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Bn(a,n),sl(a);var r=nn,c=ai;ls(a.type)&&(nn=a.stateNode,ai=!1),zi(e,n,a),nv(a.stateNode,a.type,a.memoizedProps),nn=r,ai=c;break;case 5:ze||Bn(a,n),sl(a);case 6:if(a.tag===6&&sl(a),r=nn,c=ai,nn=null,zi(e,n,a),nn=r,ai=c,nn!==null)if(ai)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),oe=!0}catch(f){Ve(a,n,f)}else try{nn.removeChild(a.stateNode),oe=!0}catch(f){Ve(a,n,f)}break;case 18:nn!==null&&(ai?(e=nn,G_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Jr(e)):G_(nn,a.stateNode));break;case 4:r=nn,c=ai,nn=a.stateNode.containerInfo,ai=!0,zi(e,n,a),nn=r,ai=c;break;case 0:case 11:case 14:case 15:es(2,a,n),ze||es(4,a,n),zi(e,n,a);break;case 1:ze||(Bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Bg(a,n,r)),zi(e,n,a);break;case 21:zi(e,n,a);break;case 22:ze=(r=ze)||a.memoizedState!==null,zi(e,n,a),ze=r;break;case 30:Bn(a,n),zi(e,n,a);break;case 7:ze||Bn(a,n),zi(e,n,a);break;default:zi(e,n,a)}}function $g(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Jr(e)}catch(a){Ve(n,n.return,a)}}}function t_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jr(e)}catch(a){Ve(n,n.return,a)}}function ty(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Zg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Zg),n;default:throw Error(s(435,e.tag))}}function Gc(e,n){var a=ty(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=hy.bind(null,e,r);r.then(c,c)}})}function Qn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=e,D=n,H=D;t:for(;H!==null;){switch(H.tag){case 27:if(ls(H.type)){nn=H.stateNode,ai=!1;break t}break;case 5:nn=H.stateNode,ai=!1;break t;case 3:case 4:nn=H.stateNode.containerInfo,ai=!0;break t}H=H.return}if(nn===null)throw Error(s(160));Jg(S,D,f),nn=null,ai=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)e_(n,e,a),n=n.sibling}var Bi=null;function e_(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}Qn(n,e,a),jn(e),c&4&&(es(3,e,e.return),al(3,e),es(5,e,e.return));break;case 1:Qn(n,e,a),jn(e),c&512&&(ze||r===null||Bn(r,r.return)),c&64&&wn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Bi,Qn(n,e,a),jn(e),c&512&&(ze||r===null||Bn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(wn)e.stateNode=B_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Dt]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Fn(r,n,a),r[yn]=e,Bt(r),n=r;break t;case"link":if(f=lv("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=lv("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[yn]=e,Bt(r),n=r}e.stateNode=n}else wn||_d(f,e.type,e.stateNode);else e.stateNode=ov(f,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||ze||n.parentNode.removeChild(n)):c.count--,a===null?wn||_d(f,e.type,e.stateNode):ov(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&yh(e,e.memoizedProps,r.memoizedProps);break;case 27:Qn(n,e,a),jn(e),c&512&&(ze||r===null||Bn(r,r.return)),r!==null&&c&4&&yh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=na,na=!1,Qn(n,e,a),na=f,jn(e),c&512&&(ze||r===null||Bn(r,r.return)),e.flags&32){n=e.stateNode;try{mr(n,""),oe=!0}catch(ft){Ve(e,e.return,ft)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,yh(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Dh=!0);break;case 6:if(Qn(n,e,a),jn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,oe=!0}catch(ft){Ve(e,e.return,ft)}}break;case 3:if(oe=!1,nu=null,f=Bi,Bi=ml(n.containerInfo),Qn(n,e,a),Bi=f,jn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(ft){Ve(e,e.return,ft)}Dh&&(Dh=!1,n_(e)),oe=!1;break;case 4:c=na,na=wn,r=Ns(),f=Bi,Bi=ml(e.stateNode.containerInfo),Qn(n,e,a),jn(e),Bi=f,oe&&rl&&(Fc=!0),oe=r,na=c;break;case 12:Qn(n,e,a),jn(e);break;case 31:Qn(n,e,a),jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Gc(e,n)));break;case 13:Qn(n,e,a),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Xc=dt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Gc(e,n)));break;case 22:f=e.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var D=wn,H=ze,tt=na;wn=D||f,na=tt||f,ze=H||S,Qn(n,e,a),ze=H,na=tt,wn=D,jn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||wn||ze||(n=S||ze,a=wn,r=ze,wn=f||wn,ze=n,ns(e,2),wn=a,ze=r),!f&&na||Uh(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(e,a))));break;case 19:Qn(n,e,a),jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Gc(e,n)));break;case 30:c&512&&(ze||r===null||Bn(r,r.return)),c=Ns(),f=rl,S=(a&335544064)===a,D=e.memoizedProps,rl=S&&va(D.default,D.update)!=="none",Qn(n,e,a),jn(e),S&&r!==null&&oe&&(e.flags|=4),rl=f,oe=c;break;case 21:break;case 7:c&512&&(ze||r===null||Bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Qn(n,e,a),jn(e)}}function jn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Hg(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(Mh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(xh(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,H=Eh(e);Pc(e,H,D,S);break;case 5:var tt=a.stateNode;a.flags&32&&(mr(tt,""),a.flags&=-33);var ft=Eh(e);Pc(e,ft,tt,S);break;case 3:case 4:var Et=a.stateNode.containerInfo,j=Eh(e);bh(e,j,Et,S);break;default:throw Error(s(161))}}catch(ct){Ve(e,e.return,ct)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function n_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;n_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,jr=!0,n.reset(),jr=!1),e=e.sibling}}function Or(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)i_(n,e),n=n.sibling;else Yg(n)}function i_(e,n){var a=e.alternate;if(a===null)Th(e,!1);else switch(e.tag){case 3:if(Nh=ia=!1,kg(),Or(n,e),!ia&&!Fc){if(e=ta,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];X_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nh=!0}ta=null;break;case 5:Or(n,e);break;case 4:r=ia,ia=!1,Or(n,e),ia&&(Fc=!0),ia=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Th(e,!1):Or(n,e));break;case 30:r=ia,c=kg(),ia=!1,Or(n,e),ia&&(e.flags|=4);var f=e.memoizedProps,S=e.stateNode;n=_a(f,S),S=_a(a.memoizedProps,S);var D=va(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ii=0,n=wh(e,a,n,S,D,f,!0),ii!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Gr(e,e.memoizedProps.onUpdate),ta=c):c!==null&&(c.push.apply(c,ta),ta=c),ia=(e.flags&32)!==0?!0:r;break;default:Or(n,e)}}function aa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Kg(e,n.alternate,n),n=n.sibling}function ns(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:es(4,a,a.return),ns(a,r);break;case 1:Bn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Bg(a,a.return,c),ns(a,r);break;case 27:(r&2)!==0&&nv(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||sl(a),ns(a,r);break;case 6:sl(a);break;case 26:Bn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||ze||c.parentNode.removeChild(c),ns(a,r);break;case 22:a.memoizedState===null&&ns(a,r);break;case 30:Bn(a,a.return),ns(a,r);break;case 7:Bn(a,a.return);default:ns(a,r)}e=e.sibling}}function Fi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,S=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Fi(c,f,a),al(4,f);break;case 1:if(Fi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ft){Ve(r,r.return,ft)}if(r=f,c=r.updateQueue,c!==null){var H=r.stateNode;try{var tt=c.shared.hiddenCallbacks;if(tt!==null)for(c.shared.hiddenCallbacks=null,c=0;c<tt.length;c++)T0(tt[c],H)}catch(ft){Ve(r,r.return,ft)}}D&&S&64&&zg(f),$i(f,f.return);break;case 27:(a&2)!==0&&Gg(f);case 5:f.tag!==5&&f.tag!==27||Fg(f),Fi(c,f,a),D&&r===null&&S&4&&Sh(f),$i(f,f.return);break;case 6:Fg(f);break;case 26:H=f.stateNode,f.memoizedState!==null||H===null||wn||_d(ml(H.ownerDocument),f.type,H),Fi(c,f,a),D&&r===null&&S&4&&Sh(f),$i(f,f.return);break;case 12:Fi(c,f,a);break;case 31:Fi(c,f,a),D&&S&4&&$g(c,f);break;case 13:Fi(c,f,a),D&&S&4&&t_(c,f);break;case 22:f.memoizedState===null&&Fi(c,f,a),$i(f,f.return);break;case 30:Fi(c,f,a),$i(f,f.return);break;case 7:$i(f,f.return);default:Fi(c,f,a)}n=n.sibling}}function Oh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Wo(a))}function Ph(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Wo(e))}function Ci(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)a_(e,n,a,r),n=n.sibling;else c&&qg(n)}function a_(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(e,n,a,r),f&2048&&al(9,n);break;case 1:Ci(e,n,a,r);break;case 3:Ci(e,n,a,r),c&&Nh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Wo(f)));break;case 12:if(f&2048){Ci(e,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,D=S.id,H=S.onPostCommit;typeof H=="function"&&H(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(tt){Ve(n,n.return,tt)}}else Ci(e,n,a,r);break;case 31:Ci(e,n,a,r);break;case 13:Ci(e,n,a,r);break;case 23:break;case 22:S=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&Bc(D),S._visibility&2?Ci(e,n,a,r):ol(e,n)):(c&&D!==null&&D.memoizedState!==null&&Bc(n),S._visibility&2?Ci(e,n,a,r):(S._visibility|=2,Pr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Oh(D,n);break;case 24:Ci(e,n,a,r),f&2048&&Ph(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ea(f.child,!0),ea(n.child,!0))),Ci(e,n,a,r);break;default:Ci(e,n,a,r)}}function Pr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,D=a,H=r,tt=S.flags;switch(S.tag){case 0:case 11:case 15:Pr(f,S,D,H,c),al(8,S);break;case 23:break;case 22:var ft=S.stateNode;S.memoizedState!==null?ft._visibility&2?Pr(f,S,D,H,c):ol(f,S):(ft._visibility|=2,Pr(f,S,D,H,c)),c&&tt&2048&&Oh(S.alternate,S);break;case 24:Pr(f,S,D,H,c),c&&tt&2048&&Ph(S.alternate,S);break;default:Pr(f,S,D,H,c)}n=n.sibling}}function ol(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:ol(a,r),c&2048&&Oh(r.alternate,r);break;case 24:ol(a,r),c&2048&&Ph(r.alternate,r);break;default:ol(a,r)}n=n.sibling}}var Ys=8192;function Zs(e,n,a){if(e.subtreeFlags&Ys)for(e=e.child;e!==null;)s_(e,n,a),e=e.sibling}function s_(e,n,a){switch(e.tag){case 26:Zs(e,n,a),e.flags&Ys&&(e.memoizedState!==null?r1(a,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&hv(a,e)));break;case 5:Zs(e,n,a),e.flags&Ys&&(e=e.stateNode,(n&335544128)===n&&hv(a,e));break;case 3:case 4:var r=Bi;Bi=ml(e.stateNode.containerInfo),Zs(e,n,a),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ys,Ys=16777216,Zs(e,n,a),Ys=r):Zs(e,n,a));break;case 30:if((e.flags&Ys)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,hi===null&&(hi=new Map),hi.set(r,c)}Zs(e,n,a);break;default:Zs(e,n,a)}}function r_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ll(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,l_(r,e)}r_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)o_(e),e=e.sibling}function o_(e){switch(e.tag){case 0:case 11:case 15:ll(e),e.flags&2048&&es(9,e,e.return);break;case 3:ll(e);break;case 12:ll(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Vc(e)):ll(e);break;default:ll(e)}}function Vc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,l_(r,e)}r_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:es(8,n,n.return),Vc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Vc(n));break;default:Vc(n)}e=e.sibling}}function l_(e,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:es(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Wo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else t:for(a=e;Dn!==null;){r=Dn;var c=r.sibling,f=r.return;if(jg(r),r===a){Dn=null;break t}if(c!==null){c.return=f,Dn=c;break t}Dn=f}}}var ey={getCacheForType:function(e){var n=Pn(_n),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(_n).controller.signal}},ny=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,ye=null,Te=0,Ge=0,di=null,is=!1,Ir=!1,Ih=!1,Ra=0,hn=0,as=0,Ks=0,kc=0,pi=0,zr=0,cl=null,si=null,zh=!1,Xc=0,c_=0,Wc=1/0,qc=null,ss=null,on=0,Hi=null,Qs=null,sa=0,Bh=0,Fh=null,u_=null,Br=null,Fr=null,Hr=null,ul=0,Yc=null;function mi(){return(Ie&2)!==0&&Te!==0?Te&-Te:yt.T!==null?Kh():Lo()}function f_(){if(pi===0)if((Te&536870912)===0||Se){var e=li;li<<=1,(li&3932160)===0&&(li=262144),pi=e}else pi=536870912;return e=In.current,e!==null&&(e.flags|=32),pi}function Gr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=W_(_a(e.memoizedProps,a))),Fr===null&&(Fr=[]),Fr.push(n.bind(null,r))}}function ri(e,n,a){(e===Qe&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),rs(e,Te,pi,!1)),Ha(e,a),((Ie&2)===0||e!==Qe)&&(e===Qe&&((Ie&2)===0&&(Ks|=a),hn===4&&rs(e,Te,pi,!1)),ra(e))}function h_(e,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Fa(e,n),c=r?sy(e,n):Gh(e,n,!0),f=r;do{if(c===0){Ir&&!r&&rs(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!iy(a)){c=Gh(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var D=e;c=cl;var H=D.current.memoizedState.isDehydrated;if(H&&(Vr(D,S).flags|=256),S=Gh(D,S,!1),S!==2&&S!==6){if(Ih&&!H){D.errorRecoveryDisabledLanes|=f,Ks|=f,c=4;break t}f=si,si=c,f!==null&&(si===null?si=f:si.push.apply(si,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){Vr(e,0),rs(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rs(r,n,pi,!is);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Xc+300-dt(),10<c)){if(rs(r,n,pi,!is),cr(r,0,!0)!==0)break t;sa=n,r.timeoutHandle=rd(d_.bind(null,r,a,si,qc,zh,n,pi,Ks,zr,is,f,"Throttled",-0,0),c);break t}d_(r,a,si,qc,zh,n,pi,Ks,zr,is,f,null,-0,0)}}break}while(!0);ra(e)}function d_(e,n,a,r,c,f,S,D,H,tt,ft,Et,j,ct){e.timeoutHandle=-1;var Gt=n.subtreeFlags,Qt=(f&335544064)===f;if(Et=null,(Qt||Gt&8192||(Gt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},hi=null,s_(n,f,Et),Qt&&(Gt=Et,Qt=e.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=vl.bind(Gt),Qt.finished.then(Gt,Gt))),Gt=(f&62914560)===f?Xc-dt():(f&4194048)===f?c_-dt():0,Gt=o1(Et,Gt),Gt!==null)){sa=f,e.cancelPendingCommit=Gt(S_.bind(null,e,n,f,a,r,c,S,D,H,tt,ft,Et,null,j,ct)),rs(e,f,S,!tt);return}S_(e,n,f,a,r,c,S,D,H,tt,ft,Et)}function iy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ui(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rs(e,n,a,r){n=wo(e,n),n&=~kc,n&=~Ks,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-qt(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&Do(e,a,n)}function Zc(){return(Ie&6)===0?(fl(0),!1):!0}function Hh(){if(ye!==null){if(Ge===0)var e=ye.return;else e=ye,Sa=zs=null,Zf(e),Cr=null,Zo=0,e=ye;for(;e!==null;)Ig(e.alternate,e),e=e.return;ye=null}}function Vr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Ry(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),sa=0,Hh(),Qe=e,ye=a=xa(e.current,null),Te=n,Ge=0,di=null,is=!1,Ir=Fa(e,n),Ih=!1,zr=pi=kc=Ks=as=hn=0,si=cl=null,zh=!1,Ra=wo(e,n),nc(),a}function p_(e,n){_e=null,yt.H=Rc,n===Rr||n===dc?(n=S0(),Ge=3):n===Pf?(n=S0(),Ge=4):Ge=n===ch?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,ye===null&&(hn=1,Cc(e,bi(n,e.current)))}function m_(){var e=In.current;return e===null?!0:(Te&4194048)===Te?Xn===null:(Te&62914560)===Te||(Te&536870912)!==0?e===Xn:!1}function g_(){var e=yt.H;return yt.H=Rc,e===null?Rc:e}function __(){var e=yt.A;return yt.A=ey,e}function Kc(){hn=4,is||(Te&4194048)!==Te&&In.current!==null||(Ir=!0),(as&134217727)===0&&(Ks&134217727)===0||Qe===null||rs(Qe,Te,pi,!1)}function Gh(e,n,a){var r=Ie;Ie|=2;var c=g_(),f=__();(Qe!==e||Te!==n)&&(qc=null,Vr(e,n)),n=!1;var S=hn;t:do try{if(Ge!==0&&ye!==null){var D=ye,H=di;switch(Ge){case 8:Hh(),S=6;break t;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var tt=Ge;if(Ge=0,di=null,kr(e,D,H,tt),a&&Ir){S=0;break t}break;default:tt=Ge,Ge=0,di=null,kr(e,D,H,tt)}}ay(),S=hn;break}catch(ft){p_(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Sa=zs=null,Ie=r,yt.H=c,yt.A=f,ye===null&&(Qe=null,Te=0,nc()),S}function ay(){for(;ye!==null;)v_(ye)}function sy(e,n){var a=Ie;Ie|=2;var r=g_(),c=__();Qe!==e||Te!==n?(qc=null,Wc=dt()+500,Vr(e,n)):Ir=Fa(e,n);t:do try{if(Ge!==0&&ye!==null){n=ye;var f=di;e:switch(Ge){case 1:Ge=0,di=null,kr(e,n,f,1);break;case 2:case 9:if(x0(f)){Ge=0,di=null,x_(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==e||(Ge=7),ra(e)},f.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:x0(f)?(Ge=0,di=null,x_(n)):(Ge=0,di=null,kr(e,n,f,7));break;case 5:var S=null;switch(ye.tag){case 26:S=ye.memoizedState;case 5:case 27:var D=ye;if(S?uv(S):D.stateNode.complete){Ge=0,di=null;var H=D.sibling;if(H!==null)ye=H;else{var tt=D.return;tt!==null?(ye=tt,Qc(tt)):ye=null}break e}}Ge=0,di=null,kr(e,n,f,5);break;case 6:Ge=0,di=null,kr(e,n,f,6);break;case 8:Hh(),hn=6;break t;default:throw Error(s(462))}}ry();break}catch(ft){p_(e,ft)}while(!0);return Sa=zs=null,yt.H=r,yt.A=c,Ie=a,ye!==null?0:(Qe=null,Te=0,nc(),hn)}function ry(){for(;ye!==null&&!Ut();)v_(ye)}function v_(e){var n=Og(e.alternate,e,Ra);e.memoizedProps=e.pendingProps,n===null?Qc(e):ye=n}function x_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Rg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=Rg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Zf(n);var r=n;r===Cn&&(Se?(lc(r),r.tag===5&&r.stateNode!=null&&(je=r.stateNode)):(lc(r),Se=!0));default:Ig(a,n),n=ye=l0(n,Ra),n=Og(a,n,Ra)}e.memoizedProps=e.pendingProps,n===null?Qc(e):ye=n}function kr(e,n,a,r){Sa=zs=null,Zf(n),Cr=null,Zo=0;var c=n.return;try{if(YS(e,c,n,a,Te)){hn=1,Cc(e,bi(a,e.current)),ye=null;return}}catch(f){if(c!==null)throw ye=c,f;hn=1,Cc(e,bi(a,e.current)),ye=null;return}n.flags&32768?(Se||r===1?e=!0:Ir||(Te&536870912)!==0?e=!1:(is=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),M_(n,e)):Qc(n)}function Qc(e){var n=e;do{if((n.flags&32768)!==0){M_(n,is);return}e=n.return;var a=jS(n.alternate,n,Ra);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=e}while(n!==null);hn===0&&(hn=5)}function M_(e,n){do{var a=JS(e.alternate,e);if(a!==null){a.flags&=32767,ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ye=e;return}ye=e=a}while(e!==null);hn=6,ye=null}function S_(e,n,a,r,c,f,S,D,H,tt,ft,Et){e.cancelPendingCommit=null;do jc();while(on!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Qe&&(ye=Qe=null,Te=0),Qs=n,Hi=e,sa=a,Fh=c,u_=r,oy(e,n,a,S,D,H,Et)}}function oy(e,n,a,r,c,f,S){var D=n.lanes|n.childLanes;if(Bh=D,D|=yf,hr(e,a,D,r,c,f),Fr=null,(a&335544064)===a?(Hr=PS(e),r=10262):(Hr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,dy(vt,function(){return Wh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ic=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,c=wt.p,wt.p=2,f=Ie,Ie|=4;try{$S(e,n,a)}finally{Ie=f,wt.p=c,yt.T=r}}on=1,Ic?Br=Ly(S,e.containerInfo,Hr,Vh,kh,cy,Xh,Wh,ly):(Vh(),kh(),Xh())}function ly(e){if(on!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function cy(){on===3&&(on=0,i_(Qs,Hi),on=4)}function Vh(){if(on===1){on=0;var e=Hi,n=Qs,a=sa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var c=wt.p;wt.p=2;var f=Ie;Ie|=4;try{rl=Fc=!1,e_(n,e,a),a=id;var S=Jm(e.containerInfo),D=a.focusedElem,H=a.selectionRange;if(S!==D&&D&&D.ownerDocument&&jm(D.ownerDocument.documentElement,D)){if(H!==null&&_f(D)){var tt=H.start,ft=H.end;if(ft===void 0&&(ft=tt),"selectionStart"in D)D.selectionStart=tt,D.selectionEnd=Math.min(ft,D.value.length);else{var Et=D.ownerDocument||document,j=Et&&Et.defaultView||window;if(j.getSelection){var ct=j.getSelection(),Gt=D.textContent.length,Qt=Math.min(H.start,Gt),ve=H.end===void 0?Qt:Math.min(H.end,Gt);!ct.extend&&Qt>ve&&(S=ve,ve=Qt,Qt=S);var J=Qm(D,Qt),Z=Qm(D,ve);if(J&&Z&&(ct.rangeCount!==1||ct.anchorNode!==J.node||ct.anchorOffset!==J.offset||ct.focusNode!==Z.node||ct.focusOffset!==Z.offset)){var nt=Et.createRange();nt.setStart(J.node,J.offset),ct.removeAllRanges(),Qt>ve?(ct.addRange(nt),ct.extend(Z.node,Z.offset)):(nt.setEnd(Z.node,Z.offset),ct.addRange(nt))}}}}for(Et=[],ct=D;ct=ct.parentNode;)ct.nodeType===1&&Et.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Et.length;D++){var St=Et[D];St.element.scrollLeft=St.left,St.element.scrollTop=St.top}}jr=!!nd,id=nd=null}finally{Ie=f,wt.p=c,yt.T=r}}e.current=n,on=2}}function kh(){if(on===2){on=0;var e=Hi,n=Qs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=wt.p;wt.p=2;var c=Ie;Ie|=4;try{Kg(e,n.alternate,n)}finally{Ie=c,wt.p=r,yt.T=a}}on=3}}function Xh(){if(on===4||on===3){on=0;var e=Br;Br=null,zt();var n=Hi,a=Qs,r=sa,c=u_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?on=5:(on=0,Qs=Hi=null,y_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ss=null),dr(r),a=a.stateNode,ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(jt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=yt.T,f=wt.p,wt.p=2,yt.T=null;try{for(var S=n.onRecoverableError,D=0;D<c.length;D++){var H=c[D];S(H.value,{componentStack:H.stack})}}finally{yt.T=a,wt.p=f}}if(c=Fr,S=Hr,Hr=null,c!==null&&(Fr=null,S===null&&(S=[]),e!==null))for(H=0;H<c.length;H++)a=(0,c[H])(S),a!==void 0&&e.finished.finally(a);(sa&3)!==0&&jc(),ra(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Yc?ul++:(ul=0,Yc=n):(ul=0,Yc=null),fl(0)}}function y_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Wo(n)))}function jc(){return Br!==null&&(Br.skipTransition(),Br=null),Vh(),kh(),Xh(),Wh()}function Wh(){if(on!==5)return!1;var e=Hi,n=Bh;Bh=0;var a=dr(sa),r=yt.T,c=wt.p;try{wt.p=32>a?32:a,yt.T=null,a=Fh,Fh=null;var f=Hi,S=sa;if(on=0,Qs=Hi=null,sa=0,(Ie&6)!==0)throw Error(s(331));var D=Ie;if(Ie|=4,o_(f.current),a_(f,f.current,S,a),Ie=D,fl(0,!1),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(jt,f)}catch{}return!0}finally{wt.p=c,yt.T=r,y_(e,n)}}function E_(e,n,a){n=bi(a,n),n=lh(e.stateNode,n,2),e=ja(e,n,2),e!==null&&(Ha(e,2),ra(e))}function Ve(e,n,a){if(e.tag===3)E_(e,e,a);else for(;n!==null;){if(n.tag===3){E_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ss===null||!ss.has(r))){e=bi(a,e),a=xg(2),r=ja(n,a,2),r!==null&&(Mg(a,r,n,e),Ha(r,2),ra(r));break}}n=n.return}}function qh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new ny;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Ih=!0,c.add(a),e=uy.bind(null,e,n,a),n.then(e,e))}function uy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Qe===e&&(Te&a)===a&&((hn===4||hn===3&&(Te&62914560)===Te&&300>dt()-Xc)&&(Ie&2)===0?Vr(e,0):kc|=a,zr===Te&&(zr=0)),ra(e)}function b_(e,n){n===0&&(n=ur()),e=Os(e,n),e!==null&&(Ha(e,n),ra(e))}function fy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),b_(e,a)}function hy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),b_(e,a)}function dy(e,n){return At(e,n)}var Xr=null,Wr=null,Yh=!1,Jc=!1,Zh=!1,os=0;function ra(e){e!==Wr&&e.next===null&&(Wr===null?Xr=Wr=e:Wr=Wr.next=e),Jc=!0,Yh||(Yh=!0,my())}function fl(e,n){if(!Zh&&Jc){Zh=!0;do for(var a=!1,r=Xr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,D=r.pingedLanes;f=(1<<31-qt(42|e)+1)-1,f&=c&~(S&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,C_(r,f))}else f=Te,f=cr(r,r===Qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Fa(r,f)||(a=!0,C_(r,f));r=r.next}while(a);Zh=!1}}function py(){T_()}function T_(){Jc=Yh=!1;var e=0;os!==0&&Ay()&&(e=os);for(var n=dt(),a=null,r=Xr;r!==null;){var c=r.next,f=A_(r,n);f===0?(r.next=null,a===null?Xr=c:a.next=c,c===null&&(Wr=a)):(a=r,(e!==0||(f&3)!==0)&&(Jc=!0)),r=c}on!==0&&on!==5||fl(e),os!==0&&(os=0)}function A_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-qt(f),D=1<<S,H=c[S];H===-1?((D&a)===0||(D&r)!==0)&&(c[S]=pa(D,n)):H<=n&&(e.expiredLanes|=D),f&=~D}if(n=Qe,a=Te,a=cr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Fa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&bt(r),dr(a)){case 2:case 8:a=k;break;case 32:a=vt;break;case 268435456:a=Ot;break;default:a=vt}return r=R_.bind(null,e),a=At(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&bt(r),e.callbackPriority=2,e.callbackNode=null,2}function R_(e,n){if(on!==0&&on!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(jc()&&e.callbackNode!==a)return null;var r=Te;return r=cr(e,e===Qe?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(h_(e,r,n),A_(e,dt()),e.callbackNode!=null&&e.callbackNode===a?R_.bind(null,e):null)}function C_(e,n){if(jc())return null;h_(e,n,!0)}function my(){Cy(function(){(Ie&6)!==0?At(Lt,py):T_()})}function Kh(){if(os===0){var e=Hs;e===0&&(e=an,an<<=1,(an&261888)===0&&(an=256)),os=e}return os}function w_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zl(e)}function gy(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=w_((c[On]||null).action),S=r.submitter;S&&(n=(n=S[On]||null)?w_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var D=new Jl("action","action",null,r,c);e.push({event:D,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(os!==0){var H=new FormData(c,S);ih(a,{pending:!0,data:H,method:c.method,action:f},null,H)}}else typeof f=="function"&&(D.preventDefault(),H=new FormData(c,S),ih(a,{pending:!0,data:H,method:c.method,action:f},f,H))},currentTarget:c}]})}}for(var Qh=0;Qh<Sf.length;Qh++){var jh=Sf[Qh],_y=jh.toLowerCase(),vy=jh[0].toUpperCase()+jh.slice(1);Ii(_y,"on"+vy)}Ii(e0,"onAnimationEnd"),Ii(n0,"onAnimationIteration"),Ii(i0,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(RS,"onTransitionRun"),Ii(CS,"onTransitionStart"),Ii(wS,"onTransitionCancel"),Ii(a0,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),Ce("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ce("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ce("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ce("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hl));function D_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var D=r[S],H=D.instance,tt=D.currentTarget;if(D=D.listener,H!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=tt;try{f(c)}catch(ft){ec(ft)}c.currentTarget=null,f=H}else for(S=0;S<r.length;S++){if(D=r[S],H=D.instance,tt=D.currentTarget,D=D.listener,H!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=tt;try{f(c)}catch(ft){ec(ft)}c.currentTarget=null,f=H}}}}function Ee(e,n){var a=n[Y];a===void 0&&(a=n[Y]=new Set);var r=e+"__bubble";a.has(r)||(N_(n,e,2,!1),a.add(r))}function Jh(e,n,a){var r=0;n&&(r|=4),N_(a,e,r,n)}var $c="_reactListening"+Math.random().toString(36).slice(2);function $h(e){if(!e[$c]){e[$c]=!0,sn.forEach(function(a){a!=="selectionchange"&&(xy.has(a)||Jh(a,!1,e),Jh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[$c]||(n[$c]=!0,Jh("selectionchange",!1,n))}}function N_(e,n,a,r){switch(Mv(n)){case 2:var c=f1;break;case 8:c=h1;break;default:c=xd}a=c.bind(null,n,a,e),c=void 0,!of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function td(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var D=r.stateNode.containerInfo;if(D===c)break;if(S===4)for(S=r.return;S!==null;){var H=S.tag;if((H===3||H===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;D!==null;){if(S=Ht(D),S===null)return;if(H=S.tag,H===5||H===6||H===26||H===27){r=f=S;continue t}D=D.parentNode}}r=r.return}Nm(function(){var tt=f,ft=sf(a),Et=[];t:{var j=s0.get(e);if(j!==void 0){var ct=Jl,Gt=e;switch(e){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":ct=iS;break;case"focusin":Gt="focus",ct=ff;break;case"focusout":Gt="blur",ct=ff;break;case"beforeblur":case"afterblur":ct=ff;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=WM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=lS;break;case e0:case n0:case i0:ct=ZM;break;case a0:ct=uS;break;case"scroll":case"scrollend":ct=kM;break;case"wheel":ct=hS;break;case"copy":case"cut":case"paste":ct=QM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=Im;break;case"submit":ct=rS;break;case"toggle":case"beforetoggle":ct=pS}var Qt=(n&4)!==0,ve=!Qt&&(e==="scroll"||e==="scrollend"),J=Qt?j!==null?j+"Capture":null:j;Qt=[];for(var Z=tt,nt;Z!==null;){var St=Z;if(nt=St.stateNode,St=St.tag,St!==5&&St!==26&&St!==27||nt===null||J===null||(St=Oo(Z,J),St!=null&&Qt.push(dl(Z,St,nt))),ve)break;Z=Z.return}0<Qt.length&&(j=new ct(j,Gt,null,a,ft),Et.push({event:j,listeners:Qt}))}}if((n&7)===0){t:{if(ct=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",ct&&a!==af&&(Gt=a.relatedTarget||a.fromElement)&&(Ht(Gt)||Gt[U]))break t;(j||ct)&&(Gt=ft.window===ft?ft:(ct=ft.ownerDocument)?ct.defaultView||ct.parentWindow:window,j?(ct=a.relatedTarget||a.toElement,j=tt,ct=ct?Ht(ct):null,ct!==null&&(ve=u(ct),Qt=ct.tag,ct!==ve||Qt!==5&&Qt!==27&&Qt!==6)&&(ct=null)):(j=null,ct=tt),j!==ct&&(Qt=Om,St="onMouseLeave",J="onMouseEnter",Z="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=Im,St="onPointerLeave",J="onPointerEnter",Z="pointer"),ve=j==null?Gt:ae(j),nt=ct==null?Gt:ae(ct),Gt=new Qt(St,Z+"leave",j,a,ft),Gt.target=ve,Gt.relatedTarget=nt,St=null,Ht(ft)===tt&&(Qt=new Qt(J,Z+"enter",ct,a,ft),Qt.target=nt,Qt.relatedTarget=ve,St=Qt),ve=St,Qt=j&&ct?O(j,ct,My):null,j!==null&&U_(Et,Gt,j,Qt,!1),ct!==null&&ve!==null&&U_(Et,ve,ct,Qt,!0)))}t:{if(j=tt?ae(tt):window,ct=j.nodeName&&j.nodeName.toLowerCase(),ct==="select"||ct==="input"&&j.type==="file")var Yt=Xm;else if(Vm(j))if(Wm)Yt=bS;else{Yt=yS;var Ae=SS}else ct=j.nodeName,!ct||ct.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?tt&&nf(tt.elementType)&&(Yt=Xm):Yt=ES;if(Yt&&(Yt=Yt(e,tt))){km(Et,Yt,a,ft);break t}Ae&&Ae(e,j,tt)}switch(Ae=tt?ae(tt):window,e){case"focusin":(Vm(Ae)||Ae.contentEditable==="true")&&(xr=Ae,vf=tt,Vo=null);break;case"focusout":Vo=vf=xr=null;break;case"mousedown":xf=!0;break;case"contextmenu":case"mouseup":case"dragend":xf=!1,$m(Et,a,ft);break;case"selectionchange":if(AS)break;case"keydown":case"keyup":$m(Et,a,ft)}var te;if(df)t:{switch(e){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else vr?Hm(e,a)&&(se="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(zm&&a.locale!=="ko"&&(vr||se!=="onCompositionStart"?se==="onCompositionEnd"&&vr&&(te=Um()):(Va=ft,lf="value"in Va?Va.value:Va.textContent,vr=!0)),Ae=tu(tt,se),0<Ae.length&&(se=new Pm(se,e,null,a,ft),Et.push({event:se,listeners:Ae}),te?se.data=te:(te=Gm(a),te!==null&&(se.data=te)))),(te=gS?_S(e,a):vS(e,a))&&(se=tu(tt,"onBeforeInput"),0<se.length&&(Ae=new Pm("onBeforeInput","beforeinput",null,a,ft),Et.push({event:Ae,listeners:se}),Ae.data=te)),gy(Et,e,tt,a,ft)}D_(Et,n)})}function dl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function tu(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Oo(e,a),c!=null&&r.unshift(dl(e,c,f)),c=Oo(e,n),c!=null&&r.push(dl(e,c,f))),e.tag===3)return r;e=e.return}return[]}function My(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function U_(e,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var D=a,H=D.alternate,tt=D.stateNode;if(D=D.tag,H!==null&&H===r)break;D!==5&&D!==26&&D!==27||tt===null||(H=tt,c?(tt=Oo(a,f),tt!=null&&S.unshift(dl(a,tt,H))):c||(tt=Oo(a,f),tt!=null&&S.push(dl(a,tt,H)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var Sy=/\r\n?/g,yy=/\u0000|\uFFFD/g;function L_(e){return(typeof e=="string"?e:""+e).replace(Sy,`
`).replace(yy,"")}function O_(e,n){return n=L_(n),L_(e)===n}function ke(e,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||mr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&mr(e,""+r);else return;break;case"className":Mi(e,"class",r);break;case"tabIndex":Mi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Mi(e,a,r);break;case"style":wm(e,r,f);return;case"data":if(n!=="object"){Mi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Zl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&ke(e,n,"name",c.name,c,null),ke(e,n,"formEncType",c.formEncType,c,null),ke(e,n,"formMethod",c.formMethod,c,null),ke(e,n,"formTarget",c.formTarget,c,null)):(ke(e,n,"encType",c.encType,c,null),ke(e,n,"method",c.method,c,null),ke(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Zl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Qi);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Zl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),ci(e,"popover",r);break;case"xlinkActuate":me(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":me(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":me(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":me(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":me(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":me(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":me(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":me(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":me(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ci(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=GM.get(a)||a,ci(e,a,r);else return}oe=!0}function ed(e,n,a,r,c,f){switch(a){case"style":wm(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")mr(e,r);else if(typeof r=="number"||typeof r=="bigint")mr(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!He.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,c);break t}oe=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ci(e,a,r)}return}oe=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,f,S,a,null)}}c&&ke(e,n,"srcSet",a.srcSet,a,null),r&&ke(e,n,"src",a.src,a,null);return;case"input":Ee("invalid",e);var D=f=S=c=null,H=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var ft=a[r];if(ft!=null)switch(r){case"name":c=ft;break;case"type":S=ft;break;case"checked":H=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":D=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:ke(e,n,r,ft,a,null)}}Tm(e,f,D,H,tt,S,c,!1);return;case"select":Ee("invalid",e),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":S=D;break;case"multiple":r=D;default:ke(e,n,c,D,a,null)}n=f,a=S,e.multiple=!!r,n!=null?pr(e,!!r,n,!1):a!=null&&pr(e,!!r,a,!0);return;case"textarea":Ee("invalid",e),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(D=a[S],D!=null))switch(S){case"value":r=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:ke(e,n,S,D,a,null)}Rm(e,r,c,f);return;case"option":for(H in a)a.hasOwnProperty(H)&&(r=a[H],r!=null)&&(H==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(e,n,H,r,a,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<hl.length;r++)Ee(hl[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,tt,r,a,null)}return;default:if(nf(n)){for(ft in a)a.hasOwnProperty(ft)&&(r=a[ft],r!==void 0&&ed(e,n,ft,r,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(r=a[D],r!=null&&ke(e,n,D,r,a,null))}var Ey={};function by(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,D=null,H=null,tt=null,ft=null;for(ct in a){var Et=a[ct];if(a.hasOwnProperty(ct)&&Et!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":H=Et;default:r.hasOwnProperty(ct)||ke(e,n,ct,null,r,Et)}}for(var j in r){var ct=r[j];if(Et=a[j],r.hasOwnProperty(j)&&(ct!=null||Et!=null))switch(j){case"type":ct!==Et&&(oe=!0),f=ct;break;case"name":ct!==Et&&(oe=!0),c=ct;break;case"checked":ct!==Et&&(oe=!0),tt=ct;break;case"defaultChecked":ct!==Et&&(oe=!0),ft=ct;break;case"value":ct!==Et&&(oe=!0),S=ct;break;case"defaultValue":ct!==Et&&(oe=!0),D=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:ct!==Et&&ke(e,n,j,ct,r,Et)}}tf(e,S,D,H,tt,ft,f,c);return;case"select":ct=S=D=j=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":ct=H;default:r.hasOwnProperty(f)||ke(e,n,f,null,r,H)}for(c in r)if(f=r[c],H=a[c],r.hasOwnProperty(c)&&(f!=null||H!=null))switch(c){case"value":f!==H&&(oe=!0),j=f;break;case"defaultValue":f!==H&&(oe=!0),D=f;break;case"multiple":f!==H&&(oe=!0),S=f;default:f!==H&&ke(e,n,c,f,r,H)}n=D,a=S,r=ct,j!=null?pr(e,!!a,j,!1):!!r!=!!a&&(n!=null?pr(e,!!a,n,!0):pr(e,!!a,a?[]:"",!1));return;case"textarea":ct=j=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!r.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:ke(e,n,D,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(oe=!0),j=c;break;case"defaultValue":c!==f&&(oe=!0),ct=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&ke(e,n,S,c,r,f)}Am(e,j,ct);return;case"option":for(var Gt in a)j=a[Gt],a.hasOwnProperty(Gt)&&j!=null&&!r.hasOwnProperty(Gt)&&(Gt==="selected"?e.selected=!1:ke(e,n,Gt,null,r,j));for(H in r)j=r[H],ct=a[H],r.hasOwnProperty(H)&&j!==ct&&(j!=null||ct!=null)&&(H==="selected"?(j!==ct&&(oe=!0),e.selected=j&&typeof j!="function"&&typeof j!="symbol"):ke(e,n,H,j,r,ct));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)j=a[Qt],a.hasOwnProperty(Qt)&&j!=null&&!r.hasOwnProperty(Qt)&&ke(e,n,Qt,null,r,j);for(tt in r)if(j=r[tt],ct=a[tt],r.hasOwnProperty(tt)&&j!==ct&&(j!=null||ct!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:ke(e,n,tt,j,r,ct)}return;default:if(nf(n)){for(var ve in a)j=a[ve],a.hasOwnProperty(ve)&&j!==void 0&&!r.hasOwnProperty(ve)&&ed(e,n,ve,void 0,r,j);for(ft in r)j=r[ft],ct=a[ft],!r.hasOwnProperty(ft)||j===ct||j===void 0&&ct===void 0||ed(e,n,ft,j,r,ct);return}}for(var J in a)j=a[J],a.hasOwnProperty(J)&&j!=null&&!r.hasOwnProperty(J)&&ke(e,n,J,null,r,j);for(Et in r)j=r[Et],ct=a[Et],!r.hasOwnProperty(Et)||j===ct||j==null&&ct==null||ke(e,n,Et,j,r,ct)}function P_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ty(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,D=c.duration;if(f&&D&&P_(S)){for(S=0,D=c.responseEnd,r+=1;r<a.length;r++){var H=a[r],tt=H.startTime;if(tt>D)break;var ft=H.transferSize,Et=H.initiatorType;ft&&P_(Et)&&(H=H.responseEnd,S+=ft*(H<D?1:(D-tt)/(H-tt)))}if(--r,n+=8*(f+S)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var nd=null,id=null;function pl(e){return e.nodeType===9?e:e.ownerDocument}function I_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function z_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function B_(e,n,a,r){return a=pl(a).createElement(e),a[yn]=r,a[On]=n,Fn(a,e,n),Bt(a),a}function ad(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var sd=null;function Ay(){var e=window.event;return e&&e.type==="popstate"?e===sd?!1:(sd=e,!0):(sd=null,!1)}var rd=typeof setTimeout=="function"?setTimeout:void 0,Ry=typeof clearTimeout=="function"?clearTimeout:void 0,F_=typeof Promise=="function"?Promise:void 0,H_=typeof requestAnimationFrame=="function"?requestAnimationFrame:rd,Cy=typeof queueMicrotask=="function"?queueMicrotask:typeof F_<"u"?function(e){return F_.resolve(null).then(e).catch(wy)}:rd;function wy(e){setTimeout(function(){throw e})}function ls(e){return e==="head"}function G_(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")pd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,pd(a);for(var f=a.firstChild;f;){var S=f.nextSibling,D=f.nodeName;f[Dt]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&pd(e.ownerDocument.body);a=c}while(a);Jr(n)}function V_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function k_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function X_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Dy(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function od(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Dy(n,a,e)}function Ny(e){return e.documentElement.clientHeight}function Uy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ly(e,n,a,r,c,f,S,D,H){var tt=n.nodeType===9?n:n.ownerDocument;try{var ft=tt.startViewTransition({update:function(){var j=tt.defaultView,ct=j.navigation&&j.navigation.transition,Gt=tt.fonts.status;r();var Qt=[];if(Gt==="loaded"&&(Ny(tt),tt.fonts.status==="loading"&&Qt.push(tt.fonts.ready)),Gt=Qt.length,e!==null)for(var ve=e.suspenseyImages,J=0,Z=0;Z<ve.length;Z++){var nt=ve[Z];if(!nt.complete){var St=nt.getBoundingClientRect();if(0<St.bottom&&0<St.right&&St.top<j.innerHeight&&St.left<j.innerWidth){if(J+=fv(nt),J>iu){Qt.length=Gt;break}nt=new Promise(Uy.bind(nt)),Qt.push(nt)}}}if(0<Qt.length)return j=Promise.race([Promise.all(Qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(c,c),(ct?Promise.allSettled([ct.finished,j]):j).then(f,f);if(c(),ct)return ct.finished.then(f,f);f()},types:a});tt.__reactViewTransition=ft;var Et=[];return ft.ready.then(function(){for(var j=tt.documentElement.getAnimations({subtree:!0}),ct=0;ct<j.length;ct++){var Gt=j[ct],Qt=Gt.effect,ve=Qt.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){Et.push(Gt),Gt=Qt.getKeyframes();for(var J=ve=void 0,Z=!0,nt=0;nt<Gt.length;nt++){var St=Gt[nt],Yt=St.width;if(ve===void 0)ve=Yt;else if(ve!==Yt){Z=!1;break}if(Yt=St.height,J===void 0)J=Yt;else if(J!==Yt){Z=!1;break}delete St.width,delete St.height,St.transform==="none"&&delete St.transform}Z&&ve!==void 0&&J!==void 0&&(Qt.setKeyframes(Gt),Z=getComputedStyle(Qt.target,Qt.pseudoElement),Z.width!==ve||Z.height!==J)&&(Z=Gt[0],Z.width=ve,Z.height=J,Z=Gt[Gt.length-1],Z.width=ve,Z.height=J,Qt.setKeyframes(Gt))}}S()},function(j){tt.__reactViewTransition===ft&&(tt.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&H(j)}finally{r(),c(),S()}}),ft.finished.finally(function(){for(var j=0;j<Et.length;j++)Et[j].cancel();tt.__reactViewTransition===ft&&(tt.__reactViewTransition=null),D()}),ft}catch{return r(),c(),S(),null}}function js(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}js.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},js.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[c])}return r},js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function W_(e){return{name:e,group:new js("group",e),imagePair:new js("image-pair",e),old:new js("old",e),new:new js("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Y_(f,e,n,a)===-1){var S=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(H){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,H):n.handleEvent(H)}),r!==null&&(c=S.removeEventListener.bind(S,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=qr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),m(this._fragmentFiber.child,!1,Oy,e,D,r)}this._eventListeners=f}};function Oy(e,n,a,r){return x(e).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Y_(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=qr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Py,e,a,c),r.splice(n,1),f!==null&&f()}};function Py(e,n,a,r){return x(e).removeEventListener(n,a,r),!1}function qr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function q_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Y_(e,n,a,r){if(e.length===0)return-1;r=q_(r);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&q_(f.optionsOrUseCapture)===r)return c}return-1}gi.prototype.dispatchEvent=function(e){var n=M(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,qr(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,qr(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Z_,e,void 0,void 0)};function Z_(e,n){return e.tag===6?!1:(e=x(e),Yy(e,n))}gi.prototype.focusLast=function(e){var n=[];m(this._fragmentFiber.child,!0,ld,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Z_(n[a],e);a--);};function ld(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=M(this._fragmentFiber);e!==null&&(e=x(e),e=pl(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Iy,e,void 0,void 0))};function Iy(e,n){return e.tag===6?!1:(e=x(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,zy,e,void 0,void 0)};function zy(e,n){return e.tag===6||(e=x(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),m(this._fragmentFiber.child,!1,By,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function By(e,n){return e.tag===6||(e=x(e),n.unobserve(e)),!1}var Gi=[],cd=!1;function Fy(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),cd||(cd=!0,Zy(function(){cd=!1;var r=Gi;Gi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Hy,e,void 0,void 0),e};function Hy(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=x(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=M(this._fragmentFiber);return n===null?this:x(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=M(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,ld,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=x(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),c=x(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),D=c.compareDocumentPosition(e),H=S&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&c===e||H||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Gy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Gy(e,n,a,r,c){var f=Ht(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=M(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,L),n===null?n=!1:(m(n,!0,N,f,a),f=v,v=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,L),n===null?n=!1:(m(n,!0,A,f,r),f=v,T=v=null,n=f!==null)),n):!1}function K_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,ld,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||M(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=x(r),K_(e,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=x(c),K_(c,a)):x(c).scrollIntoView(e),r+=a?-1:1}};function Vy(e,n){return e=x(e),Q_(e,n),!1}function Q_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function j_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,D=0;D<Gi.length;D++){var H=Gi[D];(H.fragmentInstance!==n||H.observer!==f||H.instance!==e)&&(Gi[S++]=H)}Gi.length=S,f.observe(e)}),Q_(e,n))}function ky(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Fy(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ud(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ud(a),Nt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Xy(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Dt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function Wy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function J_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function fd(e){return e.data==="$?"||e.data==="$~"}function hd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var dd=null;function $_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function tv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Yy(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Zy(e){H_(function(){H_(function(n){return e(n)})})}function ev(e,n,a){switch(n=pl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function nv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(e,n,r,null,Ey,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Qi&&(e.onclick=null),Nt(e)}function pd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Nt(e)}var Di=new Map,iv=new Set;function ml(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ca=wt.d;wt.d={f:Ky,r:Qy,D:jy,C:Jy,L:$y,m:t1,X:n1,S:e1,M:i1};function Ky(){var e=Ca.f(),n=Zc();return e||n}function Qy(e){var n=Zt(e);n!==null&&n.tag===5&&n.type==="form"?sg(n):Ca.r(e)}var Yr=typeof document>"u"?null:document;function av(e,n,a){var r=Yr;if(r&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),iv.has(c)||(iv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Fn(n,"link",e),Bt(n),r.head.appendChild(n)))}}function jy(e){Ca.D(e),av("dns-prefetch",e,null)}function Jy(e,n){Ca.C(e,n),av("preconnect",e,n)}function $y(e,n,a){Ca.L(e,n,a);var r=Yr;if(r&&e&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(e)+'"]';var f=c;switch(n){case"style":f=Zr(e);break;case"script":f=Kr(e)}if(!(Di.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(gl(f))||n==="script"&&r.querySelector(_l(f))))){var S=r.createElement("link");Fn(S,"link",e),n==="style"&&(S[Xt]=!0,S.onload=S.onerror=function(){Me(S)}),Bt(S),r.head.appendChild(S)}}}function t1(e,n){Ca.m(e,n);var a=Yr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Kr(e)}if(!Di.has(f)&&(e=y({rel:"modulepreload",href:e},n),Di.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_l(f)))return}r=a.createElement("link"),Fn(r,"link",e),Bt(r),a.head.appendChild(r)}}}function e1(e,n,a){Ca.S(e,n,a);var r=Yr;if(r&&e){var c=pe(r).hoistableStyles,f=Zr(e);n=n||"default";var S=c.get(f);if(!S){var D={loading:0,preload:null};if(S=r.querySelector(gl(f)))D.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(f))&&md(e,a);var H=S=r.createElement("link");Bt(H),Fn(H,"link",e),H._p=new Promise(function(tt,ft){H.onload=tt,H.onerror=ft}),H.addEventListener("load",function(){D.loading|=1}),H.addEventListener("error",function(){D.loading|=2}),D.loading|=4,eu(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:D},c.set(f,S)}}}function n1(e,n){Ca.X(e,n);var a=Yr;if(a&&e){var r=pe(a).hoistableScripts,c=Kr(e),f=r.get(c);f||(f=a.querySelector(_l(c)),f||(e=y({src:e,async:!0},n),(n=Di.get(c))&&gd(e,n),f=a.createElement("script"),Bt(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function i1(e,n){Ca.M(e,n);var a=Yr;if(a&&e){var r=pe(a).hoistableScripts,c=Kr(e),f=r.get(c);f||(f=a.querySelector(_l(c)),f||(e=y({src:e,async:!0,type:"module"},n),(n=Di.get(c))&&gd(e,n),f=a.createElement("script"),Bt(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function sv(e,n,a,r){var c=(c=mn.current)?ml(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zr(a.href),n=pe(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Zr(a.href);var f=pe(c).hoistableStyles,S=f.get(e);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=c.querySelector(gl(e)))?f._p||(S.instance=f,S.state.loading=5):(f=Di.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,f)),a1(c,e,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Kr(a),n=pe(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Zr(e){return'href="'+yi(e)+'"'}function gl(e){return'link[rel="stylesheet"]['+e+"]"}function rv(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function a1(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Xt]=!0,n.onload=n.onerror=Me.bind(null,n),Fn(n,"link",a),Bt(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Kr(e){return'[src="'+yi(e)+'"]'}function _l(e){return"script[async]"+e}function ov(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Bt(r),r;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Bt(r),Fn(r,"style",c),eu(r,a.precedence,e),n.instance=r;case"stylesheet":c=Zr(a.href);var f=e.querySelector(gl(c));if(f)return n.state.loading|=4,n.instance=f,Bt(f),f;r=rv(a),(c=Di.get(c))&&md(r,c),f=(e.ownerDocument||e).createElement("link"),Bt(f);var S=f;return S._p=new Promise(function(D,H){S.onload=D,S.onerror=H}),Fn(f,"link",r),n.state.loading|=4,eu(f,a.precedence,e),n.instance=f;case"script":return f=Kr(a.src),(c=e.querySelector(_l(f)))?(n.instance=c,Bt(c),c):(r=a,(c=Di.get(f))&&(r=y({},a),gd(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Bt(c),Fn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,eu(r,a.precedence,e));return n.instance}function eu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var D=r[S];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function md(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function gd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var nu=null;function lv(e,n,a){if(nu===null){var r=new Map,c=nu=new Map;c.set(a,r)}else c=nu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Dt]||f[yn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var D=r.get(S);D?D.push(f):r.set(S,[f])}}return r}function _d(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function s1(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function cv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function uv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function fv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function hv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=fv(n),e.suspenseyImages.push(n)),e=l1.bind(e),n.decode().then(e,e))}function r1(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Zr(r.href),f=n.querySelector(gl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=vl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Bt(f);return}f=n.ownerDocument||n,r=rv(r),(c=Di.get(c))&&md(r,c),f=f.createElement("link"),Bt(f);var S=f;S._p=new Promise(function(D,H){S.onload=D,S.onerror=H}),Fn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=vl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var iu=0;function o1(e,n){return e.stylesheets&&e.count===0&&su(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&su(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&iu===0&&(iu=62500*Ty());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&su(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>iu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function dv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)su(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function vl(){this.count--,dv(this)}function l1(){this.imgCount--,dv(this)}var au=null;function su(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,au=new Map,n.forEach(c1,e),au=null,vl.call(e))}function c1(e,n){if(!(n.state.loading&4)){var a=au.get(e);if(a)var r=a.get(null);else{a=new Map,au.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=vl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Qr={$$typeof:F,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function u1(e,n,a,r,c,f,S,D,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fr(0),this.hiddenUpdates=fr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function pv(e,n,a,r,c,f,S,D,H,tt,ft,Et){return e=new u1(e,n,a,S,H,tt,ft,Et,D),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),e.current=f,f.stateNode=e,n=Uf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},If(f),e}function mv(e){return e?(e=yr,e):yr}function gv(e,n,a,r,c,f){c=mv(c),r.context===null?r.context=c:r.pendingContext=c,r=Qa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ja(e,r,n),a!==null&&(ri(a,e,n),Ko(a,e,n))}function _v(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function vd(e,n){_v(e,n),(e=e.alternate)&&_v(e,n)}function vv(e){if(e.tag===13||e.tag===31){var n=Os(e,67108864);n!==null&&ri(n,e,67108864),vd(e,67108864)}}function xv(e){if(e.tag===13||e.tag===31){var n=mi();n=Uo(n);var a=Os(e,n);a!==null&&ri(a,e,n),vd(e,n)}}var jr=!0;function f1(e,n,a,r){var c=yt.T;yt.T=null;var f=wt.p;try{wt.p=2,xd(e,n,a,r)}finally{wt.p=f,yt.T=c}}function h1(e,n,a,r){var c=yt.T;yt.T=null;var f=wt.p;try{wt.p=8,xd(e,n,a,r)}finally{wt.p=f,yt.T=c}}function xd(e,n,a,r){if(jr){var c=Md(r);if(c===null)td(e,n,r,ru,a),Sv(e,r);else if(p1(c,e,n,a,r))r.stopPropagation();else if(Sv(e,r),n&4&&-1<d1.indexOf(e)){for(;c!==null;){var f=Zt(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Oi(f.pendingLanes);if(S!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;S;){var H=1<<31-qt(S);D.entanglements[1]|=H,S&=~H}ra(f),(Ie&6)===0&&(Wc=dt()+500,fl(0))}}break;case 31:case 13:D=Os(f,2),D!==null&&ri(D,f,2),Zc(),vd(f,2)}if(f=Md(r),f===null&&td(e,n,r,ru,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else td(e,n,r,null,a)}}function Md(e){return e=sf(e),Sd(e)}var ru=null;function Sd(e){if(ru=null,e=Ht(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ru=e,null}function Mv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case Lt:return 2;case k:return 8;case vt:case mt:return 32;case Ot:return 268435456;default:return 32}default:return 32}}var yd=!1,cs=null,us=null,fs=null,xl=new Map,Ml=new Map,hs=[],d1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sv(e,n){switch(e){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":xl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(n.pointerId)}}function Sl(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Zt(n),n!==null&&vv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function p1(e,n,a,r,c){switch(n){case"focusin":return cs=Sl(cs,e,n,a,r,c),!0;case"dragenter":return us=Sl(us,e,n,a,r,c),!0;case"mouseover":return fs=Sl(fs,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return xl.set(f,Sl(xl.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Ml.set(f,Sl(Ml.get(f)||null,e,n,a,r,c)),!0}return!1}function yv(e){var n=Ht(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ql(e.priority,function(){xv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ql(e.priority,function(){xv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ou(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Md(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);af=r,a.target.dispatchEvent(r),af=null}else return n=Zt(a),n!==null&&vv(n),e.blockedOn=a,!1;n.shift()}return!0}function Ev(e,n,a){ou(e)&&a.delete(n)}function m1(){yd=!1,cs!==null&&ou(cs)&&(cs=null),us!==null&&ou(us)&&(us=null),fs!==null&&ou(fs)&&(fs=null),xl.forEach(Ev),Ml.forEach(Ev)}function lu(e,n){e.blockedOn===n&&(e.blockedOn=null,yd||(yd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,m1)))}var cu=null;function bv(e){cu!==e&&(cu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){cu===e&&(cu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Sd(r||a)===null)continue;break}var f=Zt(a);f!==null&&(e.splice(n,3),n-=3,ih(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Jr(e){function n(H){return lu(H,e)}cs!==null&&lu(cs,e),us!==null&&lu(us,e),fs!==null&&lu(fs,e),xl.forEach(n),Ml.forEach(n);for(var a=0;a<hs.length;a++){var r=hs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)yv(a),a.blockedOn===null&&hs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[On]||null;if(typeof f=="function")S||bv(a);else if(S){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[On]||null)D=S.formAction;else if(Sd(c)!==null)continue}else D=S.action;typeof D=="function"?a[r+1]=D:(a.splice(r,3),r-=3),bv(a)}}}function Tv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ed(e){this._internalRoot=e}uu.prototype.render=Ed.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();gv(a,r,e,n,null,null)},uu.prototype.unmount=Ed.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;gv(e.current,2,null,e,null,null),Zc(),n[U]=null}};function uu(e){this._internalRoot=e}uu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Lo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,e),a===0&&yv(e)}};var Av=t.version;if(Av!=="19.3.1")throw Error(s(527,Av,"19.3.1"));wt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var g1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fu.isDisabled&&fu.supportsFiber)try{jt=fu.inject(g1),ne=fu}catch{}}return El.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=mg,f=gg,S=_g;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=pv(e,1,!1,null,null,a,r,null,c,f,S,Tv),e[U]=n.current,$h(e),new Ed(n)},El.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=mg,S=gg,D=_g,H=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=pv(e,1,!0,n,a??null,r,c,H,f,S,D,Tv),n.context=mv(null),a=n.current,r=mi(),r=Uo(r),c=Qa(r),c.callback=null,ja(a,c,r),a=r,n.current.lanes=a,Ha(n,a),ra(n),e[U]=n.current,$h(e),new uu(n)},El.version="19.3.1",El}var Iv;function A1(){if(Iv)return Ad.exports;Iv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Ad.exports=T1(),Ad.exports}var R1=A1();const hu=[{id:"sugar-cube",shape:"sugar-cube",name:"冰糖方块",enName:"Sugar Cube",note:"冰蓝糖衣脆壳，内芯冰沙浅蓝",color:"#76cde0",crispyShellColor:"#54c5de",crispyDoughColor:"#d6f5ff",crispyFractureColor:"#eefcff",hasFace:!1},{id:"berry-drop",shape:"berry-drop",name:"莓果糖滴",enName:"Berry Drop",note:"草莓粉脆壳，内芯樱花奶昔",color:"#f08ea6",crispyShellColor:"#f27895",crispyDoughColor:"#ffe3ec",crispyFractureColor:"#fff4f8",hasFace:!1},{id:"cheese-wedge",shape:"cheese-wedge",name:"芝士脆角",enName:"Cheese Wedge",note:"焦糖金脆壳，带自然凹孔与奶油内芯",color:"#f2bd4e",crispyShellColor:"#ee9d20",crispyDoughColor:"#ffef9e",crispyFractureColor:"#fff8d6",hasFace:!1},{id:"taro-puff",shape:"taro-puff",name:"芋泥糯团",enName:"Taro Puff",note:"香芋紫糖衣，软糯奶白内芯",color:"#a792ed",crispyShellColor:"#9576ef",crispyDoughColor:"#f1e6ff",crispyFractureColor:"#faf6ff",hasFace:!0},{id:"caramel-pudding",shape:"caramel-pudding",name:"焦糖布蕾",enName:"Caramel Pudding",note:"焦糖琥珀脆壳，嫩滑奶黄布丁内芯",color:"#f4cb6a",crispyShellColor:"#c86d28",crispyDoughColor:"#fff2ba",crispyFractureColor:"#ffefd0",hasFace:!1},{id:"kitty-paw",shape:"kitty-paw",name:"奶油猫爪",enName:"Kitty Paw",note:"软萌四趾肉垫，蜜桃粉脆壳与奶油内芯",color:"#f6b9c8",crispyShellColor:"#f08ca4",crispyDoughColor:"#fff0f4",crispyFractureColor:"#fff8fa",hasFace:!1}],C1=[{id:"crispy",label:"脆壳",enLabel:"Crispy"},{id:"sparkle",label:"细闪",enLabel:"Sparkle"},{id:"glass",label:"透亮",enLabel:"Glass"}],w1=[{id:"none",label:"无夹心"},{id:"beads",label:"彩珠"},{id:"duck",label:"小鸭"}],D1={proportions:{width:1.18,height:.88,depth:1.08},finish:"matte",softness:.84,compressibility:.78,recoverySeconds:4.5,damping:.88};function Il(o){const t=o.proportions,i=Math.cbrt(t.width*t.height*t.depth);return{radii:[1.22*t.width/i,.92*t.height/i,1.08*t.depth/i],edgeCompliance:2e-6+o.softness**2*12e-5,volumeCompliance:2e-7+o.compressibility**2*4e-5,tetherCompliance:3e-6+o.softness**2*45e-5,contactCompliance:25e-6+(1-o.softness)**2*.0012,dampingRate:3+o.damping*32,memoryFraction:Math.min(.98,.35+o.recoverySeconds*.14),recoveryTau:o.recoverySeconds/Math.log(10),creepTau:.6,roughness:o.finish==="matte"?.83:.48}}class N1{constructor(){this.enabled=!1,this.mode="crispy",this.context=void 0,this.master=void 0,this.noiseBuffer=void 0,this.nextPulse=0,this.wasPressed=!1,this.mergedRatio=0}ensureContext(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;if(!t)return!1;this.context=new t,this.master=this.context.createGain(),this.master.gain.value=.7,this.master.connect(this.context.destination);const i=Math.floor(this.context.sampleRate*1.5),s=this.context.createBuffer(1,i,this.context.sampleRate),l=s.getChannelData(0);for(let u=0;u<i;u+=1)l[u]=Math.random()*2-1;this.noiseBuffer=s}return!0}async enable(){if(!this.ensureContext())return!1;try{return await this.context.resume(),this.enabled=!0,!0}catch{return this.enabled=!1,!1}}setMode(t){this.mode=t}setMergedRatio(t){this.mergedRatio=Math.max(0,Math.min(1,t))}async disable(t=!0){this.enabled=!1,this.quiet(),t&&await this.context?.suspend().catch(()=>{})}quiet(){this.wasPressed=!1,this.nextPulse=0}resume(){this.context&&this.context.resume().catch(()=>{})}playCrackImpulse(t,i,s,l){const u=this.context;if(!u||!this.noiseBuffer||u.state!=="running"||document.hidden)return;const h=u.currentTime+t,d=u.createBufferSource();d.buffer=this.noiseBuffer;const g=u.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(i,h),g.Q.setValueAtTime(2.6,h);const p=u.createBiquadFilter();p.type="highpass",p.frequency.setValueAtTime(1200,h);const _=u.createGain();_.gain.setValueAtTime(1e-4,h),_.gain.linearRampToValueAtTime(s,h+.004),_.gain.exponentialRampToValueAtTime(1e-4,h+l),d.connect(g),g.connect(p),p.connect(_),_.connect(this.master);const m=Math.random()*Math.max(.1,this.noiseBuffer.duration-l-.05);d.start(h,m,l+.02),d.stop(h+l+.02)}triggerMicroCreak(){!this.enabled||!this.context||this.context.state!=="running"||document.hidden||this.playCrackImpulse(0,4400+Math.random()*2200,.22,.018)}playShellThump(t,i){const s=this.context;if(!s||s.state!=="running"||document.hidden)return;const l=s.currentTime+t,u=s.createOscillator(),h=s.createGain();u.type="triangle",u.frequency.setValueAtTime(195+Math.random()*45,l),u.frequency.exponentialRampToValueAtTime(82,l+.042),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.004),h.gain.exponentialRampToValueAtTime(1e-4,l+.045),u.connect(h),h.connect(this.master),u.start(l),u.stop(l+.05)}triggerCrack(t=1){if(!this.enabled||!this.context||this.context.state!=="running"||document.hidden)return;this.playShellThump(0,Math.min(.24,.12+t*.03));const i=Math.min(4,Math.max(1,t+1));for(let s=0;s<i;s+=1){const l=s*(.016+Math.random()*.02),u=2500+Math.random()*3200,h=Math.max(.2,.56-s*.09),d=.036+Math.random()*.032;this.playCrackImpulse(l,u,h,d)}}playSoftSquish(t,i){const s=this.context;if(!s||!this.noiseBuffer||s.state!=="running"||document.hidden)return;const l=s.currentTime,u=i?.16:.24+.12*t,h=s.createBufferSource();h.buffer=this.noiseBuffer;const d=s.createBiquadFilter();d.type="bandpass";const g=i?460:320+t*260,p=i?280:220+t*140;d.frequency.setValueAtTime(g,l),d.frequency.exponentialRampToValueAtTime(p,l+u),d.Q.setValueAtTime(1.4,l);const _=s.createGain(),m=i?.07:.06+.14*t;_.gain.setValueAtTime(1e-4,l),_.gain.linearRampToValueAtTime(m,l+.03),_.gain.exponentialRampToValueAtTime(1e-4,l+u),h.connect(d),d.connect(_),_.connect(this.master);const M=Math.random()*Math.max(.1,this.noiseBuffer.duration-u-.05);h.start(l,M,u+.02),h.stop(l+u+.02)}update(t){const i=this.context;if(!this.enabled||!i||i.state!=="running"||document.hidden)return;const s=i.currentTime,l=t>0,u=this.wasPressed&&!l;if(this.wasPressed=l,!l&&!u||l&&s<this.nextPulse)return;const h=Math.min(1,Math.max(0,t));this.mode==="crispy"?(this.playSoftSquish(h,u),l&&Math.random()<.6&&(this.playCrackImpulse(.008,3200+Math.random()*2400,.14*h,.026),Math.random()<.5&&this.playCrackImpulse(.045,3800+Math.random()*2e3,.1*h,.022)),this.nextPulse=s+.2):(this.playSoftSquish(h,u),this.nextPulse=s+.28)}}const Jp="187",U1=0,zv=1,L1=2,Ll=1,O1=2,Nl=3,Ba=0,ti=1,qi=2,go=0,Ol=1,Bv=2,Fv=3,Hv=4,P1=5,mo=100,I1=101,z1=102,B1=103,F1=104,H1=200,G1=201,V1=202,k1=203,Yx=204,Zx=205,X1=206,W1=207,q1=208,Y1=209,Z1=210,K1=211,Q1=212,j1=213,J1=214,rp=0,op=1,lp=2,zl=3,cp=4,up=5,fp=6,hp=7,$p=0,$1=1,tE=2,Ia=0,Kx=1,Qx=2,jx=3,tm=4,Jx=5,$x=6,tM=7,eM=300,xo=301,Bl=302,Dd=303,Nd=304,Wi=1e3,Pa=1001,dp=1002,Gn=1003,eE=1004,du=1005,oi=1006,Ud=1007,Es=1008,xi=1009,nM=1010,iM=1011,Fl=1012,em=1013,ha=1014,Yi=1015,da=1016,nm=1017,im=1018,Mo=1020,aM=35902,sM=35899,rM=1021,oM=1022,ua=1023,Rs=1026,bs=1027,am=1028,sm=1029,sr=1030,rm=1031,om=1033,Bu=33776,Fu=33777,Hu=33778,Gu=33779,pp=35840,mp=35841,gp=35842,_p=35843,vp=36196,xp=37492,Mp=37496,Sp=37488,yp=37489,ku=37490,Ep=37491,bp=37808,Tp=37809,Ap=37810,Rp=37811,Cp=37812,wp=37813,Dp=37814,Np=37815,Up=37816,Lp=37817,Op=37818,Pp=37819,Ip=37820,zp=37821,Bp=36492,Fp=36494,Hp=36495,Gp=36283,Vp=36284,Xu=36285,kp=36286,nE=3200,Wu=0,iE=1,ys="",$n="srgb",qu="srgb-linear",Yu="linear",Xe="srgb",Ld=7680,aE=519,sE=512,rE=513,oE=514,lM=515,lE=516,cE=517,cM=518,uM=519,uE=35044,Gv="300 es",Zi=2e3,Hl=2001;function fE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Zu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function hE(){const o=Zu("canvas");return o.style.display="block",o}const Vv={};function kv(...o){const t="THREE."+o.shift();console.log(t,...o)}function fM(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function fe(...o){o=fM(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Le(...o){o=fM(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function _o(...o){const t=o.join(" ");t in Vv||(Vv[t]=!0,fe(...o))}function dE(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const pE={[rp]:rp,[lp]:fp,[cp]:cp,[zl]:up,[op]:op,[fp]:lp,[hp]:hp,[up]:zl};class or{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=Math.PI/180,Xp=180/Math.PI;function Xl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Wn[o&255]+Wn[o>>8&255]+Wn[o>>16&255]+Wn[o>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[i&63|128]+Wn[i>>8&255]+"-"+Wn[i>>16&255]+Wn[i>>24&255]+Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]).toLowerCase()}function Re(o,t,i){return Math.max(t,Math.min(i,o))}function mE(o,t){return(o%t+t)%t}function Pd(o,t,i){return(1-i)*o+i*t}function gE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function lm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _E(o,t){if(t.constructor===Float32Array)return o;const i=lm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function vE(o,t){if(t.constructor===Float32Array)return o;const i=lm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Sm=class Sm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Re(this.x,t.x,i.x),this.y=Re(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Re(this.x,t,i),this.y=Re(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Re(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sm.prototype.isVector2=!0;let ge=Sm;class To{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let g=s[l+0],p=s[l+1],_=s[l+2],m=s[l+3],M=u[h+0],E=u[h+1],b=u[h+2],C=u[h+3];if(m!==C||g!==M||p!==E||_!==b){let x=g*M+p*E+_*b+m*C;x<0&&(M=-M,E=-E,b=-b,C=-C,x=-x);let v=1-d;if(x<.9995){const T=Math.acos(x),N=Math.sin(T);v=Math.sin(v*T)/N,d=Math.sin(d*T)/N,g=g*v+M*d,p=p*v+E*d,_=_*v+b*d,m=m*v+C*d}else{g=g*v+M*d,p=p*v+E*d,_=_*v+b*d,m=m*v+C*d;const T=1/Math.sqrt(g*g+p*p+_*_+m*m);g*=T,p*=T,_*=T,m*=T}}t[i]=g,t[i+1]=p,t[i+2]=_,t[i+3]=m}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],g=s[l+1],p=s[l+2],_=s[l+3],m=u[h],M=u[h+1],E=u[h+2],b=u[h+3];return t[i]=d*b+_*m+g*E-p*M,t[i+1]=g*b+_*M+p*m-d*E,t[i+2]=p*b+_*E+d*M-g*m,t[i+3]=_*b-d*m-g*M-p*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,g=Math.sin,p=d(s/2),_=d(l/2),m=d(u/2),M=g(s/2),E=g(l/2),b=g(u/2);switch(h){case"XYZ":this._x=M*_*m+p*E*b,this._y=p*E*m-M*_*b,this._z=p*_*b+M*E*m,this._w=p*_*m-M*E*b;break;case"YXZ":this._x=M*_*m+p*E*b,this._y=p*E*m-M*_*b,this._z=p*_*b-M*E*m,this._w=p*_*m+M*E*b;break;case"ZXY":this._x=M*_*m-p*E*b,this._y=p*E*m+M*_*b,this._z=p*_*b+M*E*m,this._w=p*_*m-M*E*b;break;case"ZYX":this._x=M*_*m-p*E*b,this._y=p*E*m+M*_*b,this._z=p*_*b-M*E*m,this._w=p*_*m+M*E*b;break;case"YZX":this._x=M*_*m+p*E*b,this._y=p*E*m+M*_*b,this._z=p*_*b-M*E*m,this._w=p*_*m-M*E*b;break;case"XZY":this._x=M*_*m-p*E*b,this._y=p*E*m-M*_*b,this._z=p*_*b+M*E*m,this._w=p*_*m+M*E*b;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],g=i[9],p=i[2],_=i[6],m=i[10],M=s+d+m;if(M>0){const E=.5/Math.sqrt(M+1);this._w=.25/E,this._x=(_-g)*E,this._y=(u-p)*E,this._z=(h-l)*E}else if(s>d&&s>m){const E=2*Math.sqrt(1+s-d-m);this._w=(_-g)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(u+p)/E}else if(d>m){const E=2*Math.sqrt(1+d-s-m);this._w=(u-p)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(g+_)/E}else{const E=2*Math.sqrt(1+m-s-d);this._w=(h-l)/E,this._x=(u+p)/E,this._y=(g+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,g=i._y,p=i._z,_=i._w;return this._x=s*_+h*d+l*p-u*g,this._y=l*_+h*g+u*d-s*p,this._z=u*_+h*p+s*g-l*d,this._w=h*_-s*d-l*g-u*p,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let g=1-i;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);g=Math.sin(g*p)/_,i=Math.sin(i*p)/_,this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+u*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+u*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ym=class ym{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Xv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Xv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,g=t.w,p=2*(h*l-d*s),_=2*(d*i-u*l),m=2*(u*s-h*i);return this.x=i+g*p+h*m-d*_,this.y=s+g*_+d*p-u*m,this.z=l+g*m+u*_-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Re(this.x,t.x,i.x),this.y=Re(this.y,t.y,i.y),this.z=Re(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Re(this.x,t,i),this.y=Re(this.y,t,i),this.z=Re(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-u*d,this.y=u*h-s*g,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Id.copy(this).projectOnVector(t),this.sub(Id)}reflect(t){return this.sub(Id.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Re(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;let $=ym;const Id=new $,Xv=new To,Em=class Em{constructor(t,i,s,l,u,h,d,g,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,g,p)}set(t,i,s,l,u,h,d,g,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=g,_[6]=s,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],g=s[6],p=s[1],_=s[4],m=s[7],M=s[2],E=s[5],b=s[8],C=l[0],x=l[3],v=l[6],T=l[1],N=l[4],A=l[7],L=l[2],O=l[5],y=l[8];return u[0]=h*C+d*T+g*L,u[3]=h*x+d*N+g*O,u[6]=h*v+d*A+g*y,u[1]=p*C+_*T+m*L,u[4]=p*x+_*N+m*O,u[7]=p*v+_*A+m*y,u[2]=M*C+E*T+b*L,u[5]=M*x+E*N+b*O,u[8]=M*v+E*A+b*y,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8];return i*h*_-i*d*p-s*u*_+s*d*g+l*u*p-l*h*g}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8],m=_*h-d*p,M=d*g-_*u,E=p*u-h*g,b=i*m+s*M+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=m*C,t[1]=(l*p-_*s)*C,t[2]=(d*s-l*h)*C,t[3]=M*C,t[4]=(_*i-l*g)*C,t[5]=(l*u-d*i)*C,t[6]=E*C,t[7]=(s*g-p*i)*C,t[8]=(h*i-s*u)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const g=Math.cos(u),p=Math.sin(u);return this.set(s*g,s*p,-s*(g*h+p*d)+h+t,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(t,i){return _o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zd.makeScale(t,i)),this}rotate(t){return _o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zd.makeRotation(-t)),this}translate(t,i){return _o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Em.prototype.isMatrix3=!0;let he=Em;const zd=new he,Wv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xE(){const o={enabled:!0,workingColorSpace:qu,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Xe&&(l.r=za(l.r),l.g=za(l.g),l.b=za(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=vo(l.r),l.g=vo(l.g),l.b=vo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ys?Yu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[qu]:{primaries:t,whitePoint:s,transfer:Yu,toXYZ:Wv,fromXYZ:qv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:s,transfer:Xe,toXYZ:Wv,fromXYZ:qv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const we=xE();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $r;class ME{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{$r===void 0&&($r=Zu("canvas")),$r.width=t.width,$r.height=t.height;const l=$r.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=$r}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Zu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=za(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(za(i[s]/255)*255):i[s]=za(i[s]);return{data:i,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let SE=0;class cm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=Xl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Bd(l[h].image)):u.push(Bd(l[h]))}else u=Bd(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function Bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ME.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let yE=0;const Fd=new $;class Yn extends or{constructor(t=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=Pa,l=Pa,u=oi,h=Es,d=ua,g=xi,p=Yn.DEFAULT_ANISOTROPY,_=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=Xl(),this.name="",this.source=new cm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fd).x}get height(){return this.source.getSize(Fd).y}get depth(){return this.source.getSize(Fd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Pa:t.x=t.x<0?0:1;break;case dp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Pa:t.y=t.y<0?0:1;break;case dp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=eM;Yn.DEFAULT_ANISOTROPY=1;const bm=class bm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const g=t.elements,p=g[0],_=g[4],m=g[8],M=g[1],E=g[5],b=g[9],C=g[2],x=g[6],v=g[10];if(Math.abs(_-M)<.01&&Math.abs(m-C)<.01&&Math.abs(b-x)<.01){if(Math.abs(_+M)<.1&&Math.abs(m+C)<.1&&Math.abs(b+x)<.1&&Math.abs(p+E+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,A=(E+1)/2,L=(v+1)/2,O=(_+M)/4,y=(m+C)/4,R=(b+x)/4;return N>A&&N>L?N<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(N),l=O/s,u=y/s):A>L?A<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(A),s=O/l,u=R/l):L<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(L),s=y/u,l=R/u),this.set(s,l,u,i),this}let T=Math.sqrt((x-b)*(x-b)+(m-C)*(m-C)+(M-_)*(M-_));return Math.abs(T)<.001&&(T=1),this.x=(x-b)/T,this.y=(m-C)/T,this.z=(M-_)/T,this.w=Math.acos((p+E+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Re(this.x,t.x,i.x),this.y=Re(this.y,t.y,i.y),this.z=Re(this.z,t.z,i.z),this.w=Re(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Re(this.x,t,i),this.y=Re(this.y,t,i),this.z=Re(this.z,t,i),this.w=Re(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bm.prototype.isVector4=!0;let cn=bm;class EE extends or{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new cn(0,0,t,i),this.scissorTest=!1,this.viewport=new cn(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Yn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new cm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fa extends EE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class hM extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bE extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Qu=class Qu{constructor(t,i,s,l,u,h,d,g,p,_,m,M,E,b,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,g,p,_,m,M,E,b,C,x)}set(t,i,s,l,u,h,d,g,p,_,m,M,E,b,C,x){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=u,v[5]=h,v[9]=d,v[13]=g,v[2]=p,v[6]=_,v[10]=m,v[14]=M,v[3]=E,v[7]=b,v[11]=C,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/to.setFromMatrixColumn(t,0).length(),u=1/to.setFromMatrixColumn(t,1).length(),h=1/to.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(l),p=Math.sin(l),_=Math.cos(u),m=Math.sin(u);if(t.order==="XYZ"){const M=h*_,E=h*m,b=d*_,C=d*m;i[0]=g*_,i[4]=-g*m,i[8]=p,i[1]=E+b*p,i[5]=M-C*p,i[9]=-d*g,i[2]=C-M*p,i[6]=b+E*p,i[10]=h*g}else if(t.order==="YXZ"){const M=g*_,E=g*m,b=p*_,C=p*m;i[0]=M+C*d,i[4]=b*d-E,i[8]=h*p,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=E*d-b,i[6]=C+M*d,i[10]=h*g}else if(t.order==="ZXY"){const M=g*_,E=g*m,b=p*_,C=p*m;i[0]=M-C*d,i[4]=-h*m,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*_,i[9]=C-M*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(t.order==="ZYX"){const M=h*_,E=h*m,b=d*_,C=d*m;i[0]=g*_,i[4]=b*p-E,i[8]=M*p+C,i[1]=g*m,i[5]=C*p+M,i[9]=E*p-b,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(t.order==="YZX"){const M=h*g,E=h*p,b=d*g,C=d*p;i[0]=g*_,i[4]=C-M*m,i[8]=b*m+E,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=E*m+b,i[10]=M-C*m}else if(t.order==="XZY"){const M=h*g,E=h*p,b=d*g,C=d*p;i[0]=g*_,i[4]=-m,i[8]=p*_,i[1]=M*m+C,i[5]=h*_,i[9]=E*m-b,i[2]=b*m-E,i[6]=d*_,i[10]=C*m+M}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(TE,t,AE)}lookAt(t,i,s){const l=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),ps.crossVectors(s,_i),ps.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),ps.crossVectors(s,_i)),ps.normalize(),pu.crossVectors(_i,ps),l[0]=ps.x,l[4]=pu.x,l[8]=_i.x,l[1]=ps.y,l[5]=pu.y,l[9]=_i.y,l[2]=ps.z,l[6]=pu.z,l[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],g=s[8],p=s[12],_=s[1],m=s[5],M=s[9],E=s[13],b=s[2],C=s[6],x=s[10],v=s[14],T=s[3],N=s[7],A=s[11],L=s[15],O=l[0],y=l[4],R=l[8],B=l[12],I=l[1],V=l[5],W=l[9],it=l[13],G=l[2],F=l[6],q=l[10],X=l[14],st=l[3],et=l[7],ut=l[11],xt=l[15];return u[0]=h*O+d*I+g*G+p*st,u[4]=h*y+d*V+g*F+p*et,u[8]=h*R+d*W+g*q+p*ut,u[12]=h*B+d*it+g*X+p*xt,u[1]=_*O+m*I+M*G+E*st,u[5]=_*y+m*V+M*F+E*et,u[9]=_*R+m*W+M*q+E*ut,u[13]=_*B+m*it+M*X+E*xt,u[2]=b*O+C*I+x*G+v*st,u[6]=b*y+C*V+x*F+v*et,u[10]=b*R+C*W+x*q+v*ut,u[14]=b*B+C*it+x*X+v*xt,u[3]=T*O+N*I+A*G+L*st,u[7]=T*y+N*V+A*F+L*et,u[11]=T*R+N*W+A*q+L*ut,u[15]=T*B+N*it+A*X+L*xt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],g=t[9],p=t[13],_=t[2],m=t[6],M=t[10],E=t[14],b=t[3],C=t[7],x=t[11],v=t[15],T=g*E-p*M,N=d*E-p*m,A=d*M-g*m,L=h*E-p*_,O=h*M-g*_,y=h*m-d*_;return i*(C*T-x*N+v*A)-s*(b*T-x*L+v*O)+l*(b*N-C*L+v*y)-u*(b*A-C*O+x*y)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],h=t[5],d=t[9],g=t[2],p=t[6],_=t[10];return i*(h*_-d*p)-s*(u*_-d*g)+l*(u*p-h*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8],m=t[9],M=t[10],E=t[11],b=t[12],C=t[13],x=t[14],v=t[15],T=i*d-s*h,N=i*g-l*h,A=i*p-u*h,L=s*g-l*d,O=s*p-u*d,y=l*p-u*g,R=_*C-m*b,B=_*x-M*b,I=_*v-E*b,V=m*x-M*C,W=m*v-E*C,it=M*v-E*x,G=T*it-N*W+A*V+L*I-O*B+y*R;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/G;return t[0]=(d*it-g*W+p*V)*F,t[1]=(l*W-s*it-u*V)*F,t[2]=(C*y-x*O+v*L)*F,t[3]=(M*O-m*y-E*L)*F,t[4]=(g*I-h*it-p*B)*F,t[5]=(i*it-l*I+u*B)*F,t[6]=(x*A-b*y-v*N)*F,t[7]=(_*y-M*A+E*N)*F,t[8]=(h*W-d*I+p*R)*F,t[9]=(s*I-i*W-u*R)*F,t[10]=(b*O-C*A+v*T)*F,t[11]=(m*A-_*O-E*T)*F,t[12]=(d*B-h*V-g*R)*F,t[13]=(i*V-s*B+l*R)*F,t[14]=(C*N-b*L-x*T)*F,t[15]=(_*L-m*N+M*T)*F,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,g=t.z,p=u*h,_=u*d;return this.set(p*h+s,p*d-l*g,p*g+l*d,0,p*d+l*g,_*d+s,_*g-l*h,0,p*g-l*d,_*g+l*h,u*g*g+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,g=i._w,p=u+u,_=h+h,m=d+d,M=u*p,E=u*_,b=u*m,C=h*_,x=h*m,v=d*m,T=g*p,N=g*_,A=g*m,L=s.x,O=s.y,y=s.z;return l[0]=(1-(C+v))*L,l[1]=(E+A)*L,l[2]=(b-N)*L,l[3]=0,l[4]=(E-A)*O,l[5]=(1-(M+v))*O,l[6]=(x+T)*O,l[7]=0,l[8]=(b+N)*y,l[9]=(x-T)*y,l[10]=(1-(M+C))*y,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=to.set(l[0],l[1],l[2]).length();const d=to.set(l[4],l[5],l[6]).length(),g=to.set(l[8],l[9],l[10]).length();u<0&&(h=-h),Vi.copy(this);const p=1/h,_=1/d,m=1/g;return Vi.elements[0]*=p,Vi.elements[1]*=p,Vi.elements[2]*=p,Vi.elements[4]*=_,Vi.elements[5]*=_,Vi.elements[6]*=_,Vi.elements[8]*=m,Vi.elements[9]*=m,Vi.elements[10]*=m,i.setFromRotationMatrix(Vi),s.x=h,s.y=d,s.z=g,this}makePerspective(t,i,s,l,u,h,d=Zi,g=!1){const p=this.elements,_=2*u/(i-t),m=2*u/(s-l),M=(i+t)/(i-t),E=(s+l)/(s-l);let b,C;if(g)b=u/(h-u),C=h*u/(h-u);else if(d===Zi)b=-(h+u)/(h-u),C=-2*h*u/(h-u);else if(d===Hl)b=-h/(h-u),C=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=M,p[12]=0,p[1]=0,p[5]=m,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=Zi,g=!1){const p=this.elements,_=2/(i-t),m=2/(s-l),M=-(i+t)/(i-t),E=-(s+l)/(s-l);let b,C;if(g)b=1/(h-u),C=h/(h-u);else if(d===Zi)b=-2/(h-u),C=-(h+u)/(h-u);else if(d===Hl)b=-1/(h-u),C=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=M,p[1]=0,p[5]=m,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=b,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Qu.prototype.isMatrix4=!0;let We=Qu;const to=new $,Vi=new We,TE=new $(0,0,0),AE=new $(1,1,1),ps=new $,pu=new $,_i=new $,Yv=new We,Zv=new To;class Ki{constructor(t=0,i=0,s=0,l=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],g=l[1],p=l[5],_=l[9],m=l[2],M=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(M,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(Re(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(-m,E),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,u));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(M,E),this._z=Math.atan2(g,u)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(M,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,E),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Yv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Zv.setFromEuler(this),this.setFromQuaternion(Zv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class um{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let RE=0;const Kv=new $,eo=new To,wa=new We,mu=new $,bl=new $,CE=new $,wE=new To,Qv=new $(1,0,0),jv=new $(0,1,0),Jv=new $(0,0,1),$v={type:"added"},DE={type:"removed"},no={type:"childadded",child:null},Hd={type:"childremoved",child:null};class dn extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new $,i=new Ki,s=new To,l=new $(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new he}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new um,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return eo.setFromAxisAngle(t,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,i){return eo.setFromAxisAngle(t,i),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Qv,t)}rotateY(t){return this.rotateOnAxis(jv,t)}rotateZ(t){return this.rotateOnAxis(Jv,t)}translateOnAxis(t,i){return Kv.copy(t).applyQuaternion(this.quaternion),this.position.add(Kv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Qv,t)}translateY(t){return this.translateOnAxis(jv,t)}translateZ(t){return this.translateOnAxis(Jv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?mu.copy(t):mu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(bl,mu,this.up):wa.lookAt(mu,bl,this.up),this.quaternion.setFromRotationMatrix(wa),l&&(wa.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(wa),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($v),no.child=t,this.dispatchEvent(no),no.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(DE),Hd.child=t,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wa.multiply(t.parent.matrixWorld)),t.applyMatrix4(wa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($v),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,t,CE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,wE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(t)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,_=g.length;p<_;p++){const m=g[p];u(t.shapes,m)}else u(t.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(u(t.materials,this.material[g]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(u(t.animations,g))}}if(i){const d=h(t.geometries),g=h(t.materials),p=h(t.textures),_=h(t.images),m=h(t.shapes),M=h(t.skeletons),E=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),M.length>0&&(s.skeletons=M),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const g=[];for(const p in d){const _=d[p];delete _.metadata,g.push(_)}return g}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new $(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ts extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NE={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const C of t.hand.values()){const x=i.getJointPose(C,s),v=this._getHandJoint(p,C);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const _=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],M=_.position.distanceTo(m.position),E=.02,b=.005;p.inputState.pinching&&M>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&M<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else g!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,u.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(u.linearVelocity)):g.hasLinearVelocity=!1,u.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(u.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(NE)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=u!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Ts;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const dM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},gu={h:0,s:0,l:0};function Vd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=we.workingColorSpace){return this.r=t,this.g=i,this.b=s,we.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=we.workingColorSpace){if(t=mE(t,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Vd(h,u,t+1/3),this.g=Vd(h,u,t),this.b=Vd(h,u,t-1/3)}return we.colorSpaceToWorking(this,l),this}setStyle(t,i=$n){function s(u){u!==void 0&&parseFloat(u)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:fe("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=$n){const s=dM[t.toLowerCase()];return s!==void 0?this.setHex(s,i):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return we.workingToColorSpace(qn.copy(this),t),Math.round(Re(qn.r*255,0,255))*65536+Math.round(Re(qn.g*255,0,255))*256+Math.round(Re(qn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=we.workingColorSpace){we.workingToColorSpace(qn.copy(this),i);const s=qn.r,l=qn.g,u=qn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let g,p;const _=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=_<=.5?m/(h+d):m/(2-h-d),h){case s:g=(l-u)/m+(l<u?6:0);break;case l:g=(u-s)/m+2;break;case u:g=(s-l)/m+4;break}g/=6}return t.h=g,t.s=p,t.l=_,t}getRGB(t,i=we.workingColorSpace){return we.workingToColorSpace(qn.copy(this),i),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=$n){we.workingToColorSpace(qn.copy(this),t);const i=qn.r,s=qn.g,l=qn.b;return t!==$n?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+i,ms.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ms),t.getHSL(gu);const s=Pd(ms.h,gu.h,i),l=Pd(ms.s,gu.s,i),u=Pd(ms.l,gu.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new le;le.NAMES=dM;class pM extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new $,Da=new $,kd=new $,Na=new $,io=new $,ao=new $,tx=new $,Xd=new $,Wd=new $,qd=new $,Yd=new cn,Zd=new cn,Kd=new cn;class Li{constructor(t=new $,i=new $,s=new $){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){ki.subVectors(l,i),Da.subVectors(s,i),kd.subVectors(t,i);const h=ki.dot(ki),d=ki.dot(Da),g=ki.dot(kd),p=Da.dot(Da),_=Da.dot(kd),m=h*p-d*d;if(m===0)return u.set(0,0,0),null;const M=1/m,E=(p*g-d*_)*M,b=(h*_-d*g)*M;return u.set(1-E-b,b,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(t,i,s,l,u,h,d,g){return this.getBarycoord(t,i,s,l,Na)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(u,Na.x),g.addScaledVector(h,Na.y),g.addScaledVector(d,Na.z),g)}static getInterpolatedAttribute(t,i,s,l,u,h){return Yd.setScalar(0),Zd.setScalar(0),Kd.setScalar(0),Yd.fromBufferAttribute(t,i),Zd.fromBufferAttribute(t,s),Kd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Yd,u.x),h.addScaledVector(Zd,u.y),h.addScaledVector(Kd,u.z),h}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),Da.subVectors(t,i),ki.cross(Da).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),Da.subVectors(this.a,this.b),ki.cross(Da).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Li.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return Li.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;io.subVectors(l,s),ao.subVectors(u,s),Xd.subVectors(t,s);const g=io.dot(Xd),p=ao.dot(Xd);if(g<=0&&p<=0)return i.copy(s);Wd.subVectors(t,l);const _=io.dot(Wd),m=ao.dot(Wd);if(_>=0&&m<=_)return i.copy(l);const M=g*m-_*p;if(M<=0&&g>=0&&_<=0&&g-_>0)return h=g/(g-_),i.copy(s).addScaledVector(io,h);qd.subVectors(t,u);const E=io.dot(qd),b=ao.dot(qd);if(b>=0&&E<=b)return i.copy(u);const C=E*p-g*b;if(C<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(ao,d);const x=_*b-E*m;if(x<=0&&m-_>=0&&E-b>=0)return tx.subVectors(u,l),d=(m-_)/(m-_+(E-b)),i.copy(l).addScaledVector(tx,d);const v=1/(x+C+M);return h=C*v,d=M*v,i.copy(s).addScaledVector(io,h).addScaledVector(ao,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class lr{constructor(t=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Xi):Xi.fromBufferAttribute(u,h),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_u.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),_u.copy(s.boundingBox)),_u.applyMatrix4(t.matrixWorld),this.union(_u)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tl),vu.subVectors(this.max,Tl),so.subVectors(t.a,Tl),ro.subVectors(t.b,Tl),oo.subVectors(t.c,Tl),gs.subVectors(ro,so),_s.subVectors(oo,ro),Js.subVectors(so,oo);let i=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Js.z,Js.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Js.z,0,-Js.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Js.y,Js.x,0];return!Qd(i,so,ro,oo,vu)||(i=[1,0,0,0,1,0,0,0,1],!Qd(i,so,ro,oo,vu))?!1:(xu.crossVectors(gs,_s),i=[xu.x,xu.y,xu.z],Qd(i,so,ro,oo,vu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ua),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ua=[new $,new $,new $,new $,new $,new $,new $,new $],Xi=new $,_u=new lr,so=new $,ro=new $,oo=new $,gs=new $,_s=new $,Js=new $,Tl=new $,vu=new $,xu=new $,$s=new $;function Qd(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){$s.fromArray(o,u);const d=l.x*Math.abs($s.x)+l.y*Math.abs($s.y)+l.z*Math.abs($s.z),g=t.dot($s),p=i.dot($s),_=s.dot($s);if(Math.max(-Math.max(g,p,_),Math.min(g,p,_))>d)return!1}return!0}const Sn=new $,Mu=new ge;let UE=0;class bn extends or{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=uE,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=t!==void 0?lm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(t),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):_E(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):vE(t,this.array)}}class mM extends bn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class gM extends bn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class tn extends bn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const LE=new lr,Al=new $,jd=new $;class Ao{constructor(t=new $,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):LE.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Al.subVectors(t,this.center);const i=Al.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Al,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Al.copy(t.center).add(jd)),this.expandByPoint(Al.copy(t.center).sub(jd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let OE=0;const Ni=new We,Jd=new dn,lo=new $,vi=new lr,Rl=new lr,Nn=new $;class Vn extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=Xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fE(t)?gM:mM)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new he().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,s){return Ni.makeTranslation(t,i,s),this.applyMatrix4(Ni),this}scale(t,i,s){return Ni.makeScale(t,i,s),this.applyMatrix4(Ni),this}lookAt(t){return Jd.lookAt(t),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new tn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];vi.setFromBufferAttribute(u),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Rl.setFromBufferAttribute(d),this.morphTargetsRelative?(Nn.addVectors(vi.min,Rl.min),vi.expandByPoint(Nn),Nn.addVectors(vi.max,Rl.max),vi.expandByPoint(Nn)):(vi.expandByPoint(Rl.min),vi.expandByPoint(Rl.max))}vi.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)Nn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(Nn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],g=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)Nn.fromBufferAttribute(d,p),g&&(lo.fromBufferAttribute(t,p),Nn.add(lo)),l=Math.max(l,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new bn(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],g=[],p=new Uint8Array(s.count);for(let B=0;B<s.count;B++)d[B]=new $,g[B]=new $;const _=new $,m=new $,M=new $,E=new ge,b=new ge,C=new ge,x=new $,v=new $;function T(B,I,V){p[B]=p[I]=p[V]=1,_.fromBufferAttribute(s,B),m.fromBufferAttribute(s,I),M.fromBufferAttribute(s,V),E.fromBufferAttribute(u,B),b.fromBufferAttribute(u,I),C.fromBufferAttribute(u,V),m.sub(_),M.sub(_),b.sub(E),C.sub(E);const W=1/(b.x*C.y-C.x*b.y);isFinite(W)&&(x.copy(m).multiplyScalar(C.y).addScaledVector(M,-b.y).multiplyScalar(W),v.copy(M).multiplyScalar(b.x).addScaledVector(m,-C.x).multiplyScalar(W),d[B].add(x),d[I].add(x),d[V].add(x),g[B].add(v),g[I].add(v),g[V].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let B=0,I=N.length;B<I;++B){const V=N[B],W=V.start,it=V.count;for(let G=W,F=W+it;G<F;G+=3)T(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const A=new $,L=new $,O=new $,y=new $;function R(B){O.fromBufferAttribute(l,B),y.copy(O);const I=d[B];A.copy(I),A.sub(O.multiplyScalar(O.dot(I))).normalize(),L.crossVectors(y,I);const W=L.dot(g[B])<0?-1:1;h.setXYZW(B,A.x,A.y,A.z,W)}for(let B=0,I=s.count;B<I;++B)p[B]&&R(B);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new bn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let M=0,E=s.count;M<E;M++)s.setXYZ(M,0,0,0);const l=new $,u=new $,h=new $,d=new $,g=new $,p=new $,_=new $,m=new $;if(t)for(let M=0,E=t.count;M<E;M+=3){const b=t.getX(M+0),C=t.getX(M+1),x=t.getX(M+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),_.subVectors(h,u),m.subVectors(l,u),_.cross(m),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,C),p.fromBufferAttribute(s,x),d.add(_),g.add(_),p.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(C,g.x,g.y,g.z),s.setXYZ(x,p.x,p.y,p.z)}else for(let M=0,E=i.count;M<E;M+=3)l.fromBufferAttribute(i,M+0),u.fromBufferAttribute(i,M+1),h.fromBufferAttribute(i,M+2),_.subVectors(h,u),m.subVectors(l,u),_.cross(m),s.setXYZ(M+0,_.x,_.y,_.z),s.setXYZ(M+1,_.x,_.y,_.z),s.setXYZ(M+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Nn.fromBufferAttribute(t,i),Nn.normalize(),t.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(d,g){const p=d.array,_=d.itemSize,m=d.normalized,M=new p.constructor(g.length*_);let E=0,b=0;for(let C=0,x=g.length;C<x;C++){d.isInterleavedBufferAttribute?E=g[C]*d.data.stride+d.offset:E=g[C]*_;for(let v=0;v<_;v++)M[b++]=p[E++]}return new bn(M,_,m)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Vn,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=t(g,s);i.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const g=[],p=u[d];for(let _=0,m=p.length;_<m;_++){const M=p[_],E=t(M,s);g.push(E)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(t[p]=g[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const p=s[g];t.data.attributes[g]=p.toJSON(t.data)}const l={};let u=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],_=[];for(let m=0,M=p.length;m<M;m++){const E=p[m];_.push(E.toJSON(t.data))}_.length>0&&(l[g]=_,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const u=t.morphAttributes;for(const p in u){const _=[],m=u[p];for(let M=0,E=m.length;M<E;M++)_.push(m[M].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,_=h.length;p<_;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=t.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $d=new $,PE=new $,IE=new he;class Ss{constructor(t=new $(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=$d.subVectors(s,i).cross(PE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta($d),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||IE.getNormalMatrix(t),l=this.coplanarPoint($d).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let zE=0;class ws extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=Xl(),this.name="",this.type="Material",this.blending=Ol,this.side=Ba,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yx,this.blendDst=Zx,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=zl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ld,this.stencilZFail=Ld,this.stencilZPass=Ld,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const g=u[d];delete g.metadata,h.push(g)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ss().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ge().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const La=new $,tp=new $,Su=new $,yu=new $;class fm{constructor(t=new $,i=new $(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,La)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=La.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){tp.copy(t).add(i).multiplyScalar(.5),Su.copy(i).sub(t).normalize(),yu.copy(this.origin).sub(tp);const u=t.distanceTo(i)*.5,h=-this.direction.dot(Su),d=yu.dot(this.direction),g=-yu.dot(Su),p=yu.lengthSq(),_=Math.abs(1-h*h);let m,M,E,b;if(_>0)if(m=h*g-d,M=h*d-g,b=u*_,m>=0)if(M>=-b)if(M<=b){const C=1/_;m*=C,M*=C,E=m*(m+h*M+2*d)+M*(h*m+M+2*g)+p}else M=u,m=Math.max(0,-(h*M+d)),E=-m*m+M*(M+2*g)+p;else M=-u,m=Math.max(0,-(h*M+d)),E=-m*m+M*(M+2*g)+p;else M<=-b?(m=Math.max(0,-(-h*u+d)),M=m>0?-u:Math.min(Math.max(-u,-g),u),E=-m*m+M*(M+2*g)+p):M<=b?(m=0,M=Math.min(Math.max(-u,-g),u),E=M*(M+2*g)+p):(m=Math.max(0,-(h*u+d)),M=m>0?u:Math.min(Math.max(-u,-g),u),E=-m*m+M*(M+2*g)+p);else M=h>0?-u:u,m=Math.max(0,-(h*M+d)),E=-m*m+M*(M+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(tp).addScaledVector(Su,M),E}intersectSphere(t,i){if(t.radius<0)return null;La.subVectors(t.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,g;const p=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,M=this.origin;return p>=0?(s=(t.min.x-M.x)*p,l=(t.max.x-M.x)*p):(s=(t.max.x-M.x)*p,l=(t.min.x-M.x)*p),_>=0?(u=(t.min.y-M.y)*_,h=(t.max.y-M.y)*_):(u=(t.max.y-M.y)*_,h=(t.min.y-M.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),m>=0?(d=(t.min.z-M.z)*m,g=(t.max.z-M.z)*m):(d=(t.max.z-M.z)*m,g=(t.min.z-M.z)*m),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,La)!==null}intersectTriangle(t,i,s,l,u){const h=this.origin,d=this.direction,g=d.x,p=d.y,_=d.z,m=t.x-h.x,M=t.y-h.y,E=t.z-h.z,b=i.x-h.x,C=i.y-h.y,x=i.z-h.z,v=s.x-h.x,T=s.y-h.y,N=s.z-h.z,A=Math.abs(g),L=Math.abs(p),O=Math.abs(_);let y,R,B,I,V,W,it,G,F,q,X,st;if(A>=L&&A>=O?(B=g,W=m,F=b,st=v,g>=0?(y=p,R=_,I=M,V=E,it=C,G=x,q=T,X=N):(y=_,R=p,I=E,V=M,it=x,G=C,q=N,X=T)):L>=O?(B=p,W=M,F=C,st=T,p>=0?(y=_,R=g,I=E,V=m,it=x,G=b,q=N,X=v):(y=g,R=_,I=m,V=E,it=b,G=x,q=v,X=N)):(B=_,W=E,F=x,st=N,_>=0?(y=g,R=p,I=m,V=M,it=b,G=C,q=v,X=T):(y=p,R=g,I=M,V=m,it=C,G=b,q=T,X=v)),B===0)return null;const et=y/B,ut=R/B,xt=1/B,It=I-et*W,Jt=V-ut*W,P=it-et*F,Q=G-ut*F,at=q-et*st,pt=X-ut*st,gt=at*Q-pt*P,Rt=It*pt-Jt*at,Wt=P*Jt-Q*It;if(l){if(gt<0||Rt<0||Wt<0)return null}else if((gt<0||Rt<0||Wt<0)&&(gt>0||Rt>0||Wt>0))return null;const yt=gt+Rt+Wt;if(yt===0)return null;const wt=xt*(gt*W+Rt*F+Wt*st);return(yt>0?wt<0:wt>0)?null:this.at(wt/yt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gl extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=$p,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ex=new We,tr=new fm,Eu=new Ao,nx=new $,bu=new $,Tu=new $,Au=new $,ep=new $,Ru=new $,ix=new $,Cu=new $;class Be extends dn{constructor(t=new Vn,i=new Gl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){Ru.set(0,0,0);for(let g=0,p=u.length;g<p;g++){const _=d[g],m=u[g];_!==0&&(ep.fromBufferAttribute(m,t),h?Ru.addScaledVector(ep,_):Ru.addScaledVector(ep.sub(i),_))}i.add(Ru)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Eu.copy(s.boundingSphere),Eu.applyMatrix4(u),tr.copy(t.ray).recast(t.near),!(Eu.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Eu,nx)===null||tr.origin.distanceToSquared(nx)>(t.far-t.near)**2))&&(ex.copy(u).invert(),tr.copy(t.ray).applyMatrix4(ex),!(s.boundingBox!==null&&tr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,tr)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,g=u.attributes.position,p=u.attributes.uv,_=u.attributes.uv1,m=u.attributes.normal,M=u.groups,E=u.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,C=M.length;b<C;b++){const x=M[b],v=h[x.materialIndex],T=Math.max(x.start,E.start),N=Math.min(d.count,Math.min(x.start+x.count,E.start+E.count));for(let A=T,L=N;A<L;A+=3){const O=d.getX(A),y=d.getX(A+1),R=d.getX(A+2);l=wu(this,v,t,s,p,_,m,O,y,R),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),C=Math.min(d.count,E.start+E.count);for(let x=b,v=C;x<v;x+=3){const T=d.getX(x),N=d.getX(x+1),A=d.getX(x+2);l=wu(this,h,t,s,p,_,m,T,N,A),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let b=0,C=M.length;b<C;b++){const x=M[b],v=h[x.materialIndex],T=Math.max(x.start,E.start),N=Math.min(g.count,Math.min(x.start+x.count,E.start+E.count));for(let A=T,L=N;A<L;A+=3){const O=A,y=A+1,R=A+2;l=wu(this,v,t,s,p,_,m,O,y,R),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),C=Math.min(g.count,E.start+E.count);for(let x=b,v=C;x<v;x+=3){const T=x,N=x+1,A=x+2;l=wu(this,h,t,s,p,_,m,T,N,A),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function BE(o,t,i,s,l,u,h,d){let g;if(t.side===ti?g=s.intersectTriangle(h,u,l,!0,d):g=s.intersectTriangle(l,u,h,t.side===Ba,d),g===null)return null;Cu.copy(d),Cu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Cu);return p<i.near||p>i.far?null:{distance:p,point:Cu.clone(),object:o}}function wu(o,t,i,s,l,u,h,d,g,p){o.getVertexPosition(d,bu),o.getVertexPosition(g,Tu),o.getVertexPosition(p,Au);const _=BE(o,t,i,s,bu,Tu,Au,ix);if(_){const m=new $;Li.getBarycoord(ix,bu,Tu,Au,m),l&&(_.uv=Li.getInterpolatedAttribute(l,d,g,p,m,new ge)),u&&(_.uv1=Li.getInterpolatedAttribute(u,d,g,p,m,new ge)),h&&(_.normal=Li.getInterpolatedAttribute(h,d,g,p,m,new $),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const M={a:d,b:g,c:p,normal:new $,materialIndex:0};Li.getNormal(bu,Tu,Au,M.normal),_.face=M,_.barycoord=m}return _}class _M extends Yn{constructor(t=null,i=1,s=1,l,u,h,d,g,p=Gn,_=Gn,m,M){super(null,h,d,g,p,_,l,u,m,M),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ax extends bn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const co=new We,sx=new We,Du=[],rx=new lr,FE=new We,Cl=new Be,wl=new Ao;class Ku extends Be{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new ax(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,FE)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new lr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),rx.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(rx)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ao),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),wl.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(wl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,h=t*u+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(Cl.geometry=this.geometry,Cl.material=this.material,Cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),t.ray.intersectsSphere(wl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,co),sx.multiplyMatrices(s,co),Cl.matrixWorld=sx,Cl.raycast(t,Du);for(let h=0,d=Du.length;h<d;h++){const g=Du[h];g.instanceId=u,g.object=this,i.push(g)}Du.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new ax(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new _M(new Float32Array(l*this.count),l,this.count,am,Yi));const u=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,g=l*t;return u[g]=d,u.set(s,g+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const er=new Ao,HE=new ge(.5,.5),Nu=new $;class Vl{constructor(t=new Ss,i=new Ss,s=new Ss,l=new Ss,u=new Ss,h=new Ss){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Zi,s=!1){const l=this.planes,u=t.elements,h=u[0],d=u[1],g=u[2],p=u[3],_=u[4],m=u[5],M=u[6],E=u[7],b=u[8],C=u[9],x=u[10],v=u[11],T=u[12],N=u[13],A=u[14],L=u[15];if(l[0].setComponents(p-h,E-_,v-b,L-T).normalize(),l[1].setComponents(p+h,E+_,v+b,L+T).normalize(),l[2].setComponents(p+d,E+m,v+C,L+N).normalize(),l[3].setComponents(p-d,E-m,v-C,L-N).normalize(),s)l[4].setComponents(g,M,x,A).normalize(),l[5].setComponents(p-g,E-M,v-x,L-A).normalize();else if(l[4].setComponents(p-g,E-M,v-x,L-A).normalize(),i===Zi)l[5].setComponents(p+g,E+M,v+x,L+A).normalize();else if(i===Hl)l[5].setComponents(g,M,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);const i=HE.distanceTo(t.center);return er.radius=.7071067811865476+i,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Nu.x=l.normal.x>0?t.max.x:t.min.x,Nu.y=l.normal.y>0?t.max.y:t.min.y,Nu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Nu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ox=new We;class hm{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];ox.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Vl),s[l].setFromProjectionMatrix(ox,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Vl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new hm().copy(this)}}class vM extends ws{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lx=new We,Wp=new fm,Uu=new Ao,Lu=new $;class GE extends dn{constructor(t=new Vn,i=new vM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Uu.copy(s.boundingSphere),Uu.applyMatrix4(l),Uu.radius+=u,t.ray.intersectsSphere(Uu)===!1)return;lx.copy(l).invert(),Wp.copy(t.ray).applyMatrix4(lx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=s.index,m=s.attributes.position;if(p!==null){const M=Math.max(0,h.start),E=Math.min(p.count,h.start+h.count);for(let b=M,C=E;b<C;b++){const x=p.getX(b);Lu.fromBufferAttribute(m,x),cx(Lu,x,g,l,t,i,this)}}else{const M=Math.max(0,h.start),E=Math.min(m.count,h.start+h.count);for(let b=M,C=E;b<C;b++)Lu.fromBufferAttribute(m,b),cx(Lu,b,g,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function cx(o,t,i,s,l,u,h){const d=Wp.distanceSqToPoint(o);if(d<i){const g=new $;Wp.closestPointToPoint(o,g),g.applyMatrix4(s);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;u.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class xM extends Yn{constructor(t=[],i=xo,s,l,u,h,d,g,p,_){super(t,i,s,l,u,h,d,g,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class As extends Yn{constructor(t,i,s,l,u,h,d,g,p){super(t,i,s,l,u,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends Yn{constructor(t,i,s=ha,l,u,h,d=Gn,g=Gn,p,_=Rs,m=1){if(_!==Rs&&_!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const M={width:t,height:i,depth:m};super(M,l,u,h,d,g,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class MM extends So{constructor(t,i=ha,s=xo,l,u,h=Gn,d=Gn,g,p=Rs){const _={width:t,height:t,depth:1},m=[_,_,_,_,_,_];super(t,t,i,s,l,u,h,d,g,p),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class SM extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ro extends Vn{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const g=[],p=[],_=[],m=[];let M=0,E=0;b("z","y","x",-1,-1,s,i,t,h,u,0),b("z","y","x",1,-1,s,i,-t,h,u,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,u,4),b("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(g),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(m,2));function b(C,x,v,T,N,A,L,O,y,R,B){const I=A/y,V=L/R,W=A/2,it=L/2,G=O/2,F=y+1,q=R+1;let X=0,st=0;const et=new $;for(let ut=0;ut<q;ut++){const xt=ut*V-it;for(let It=0;It<F;It++){const Jt=It*I-W;et[C]=Jt*T,et[x]=xt*N,et[v]=G,p.push(et.x,et.y,et.z),et[C]=0,et[x]=0,et[v]=O>0?1:-1,_.push(et.x,et.y,et.z),m.push(It/y),m.push(1-ut/R),X+=1}}for(let ut=0;ut<R;ut++)for(let xt=0;xt<y;xt++){const It=M+xt+F*ut,Jt=M+xt+F*(ut+1),P=M+(xt+1)+F*(ut+1),Q=M+(xt+1)+F*ut;g.push(It,Jt,Q),g.push(Jt,P,Q),st+=6}d.addGroup(E,st,B),E+=st,M+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class dm extends Vn{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],g=[],p=new $,_=new ge;h.push(0,0,0),d.push(0,0,1),g.push(.5,.5);for(let m=0,M=3;m<=i;m++,M+=3){const E=s+m/i*l;p.x=t*Math.cos(E),p.y=t*Math.sin(E),h.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(h[M]/t+1)/2,_.y=(h[M+1]/t+1)/2,g.push(_.x,_.y)}for(let m=1;m<=i;m++)u.push(m,m+1,0);this.setIndex(u),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(d,3)),this.setAttribute("uv",new tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dm(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ju extends Vn{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:g};const p=this;l=Math.floor(l),u=Math.floor(u);const _=[],m=[],M=[],E=[];let b=0;const C=[],x=s/2;let v=0;T(),h===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(M,3)),this.setAttribute("uv",new tn(E,2));function T(){const A=new $,L=new $;let O=0;const y=(i-t)/s;for(let R=0;R<=u;R++){const B=[],I=R/u,V=I*(i-t)+t;for(let W=0;W<=l;W++){const it=W/l,G=it*g+d,F=Math.sin(G),q=Math.cos(G);L.x=V*F,L.y=-I*s+x,L.z=V*q,m.push(L.x,L.y,L.z),A.set(F,y,q).normalize(),M.push(A.x,A.y,A.z),E.push(it,1-I),B.push(b++)}C.push(B)}for(let R=0;R<l;R++)for(let B=0;B<u;B++){const I=C[B][R],V=C[B+1][R],W=C[B+1][R+1],it=C[B][R+1];(t>0||B!==0)&&(_.push(I,V,it),O+=3),(i>0||B!==u-1)&&(_.push(V,W,it),O+=3)}p.addGroup(v,O,0),v+=O}function N(A){const L=b,O=new ge,y=new $;let R=0;const B=A===!0?t:i,I=A===!0?1:-1;for(let W=1;W<=l;W++)m.push(0,x*I,0),M.push(0,I,0),E.push(.5,.5),b++;const V=b;for(let W=0;W<=l;W++){const G=W/l*g+d,F=Math.cos(G),q=Math.sin(G);y.x=B*q,y.y=x*I,y.z=B*F,m.push(y.x,y.y,y.z),M.push(0,I,0),O.x=F*.5+.5,O.y=q*.5*I+.5,E.push(O.x,O.y),b++}for(let W=0;W<l;W++){const it=L+W,G=V+W;A===!0?_.push(G,G+1,it):_.push(G+1,G,it),R+=3}p.addGroup(v,R,A===!0?1:2),v+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pm extends ju{constructor(t=1,i=1,s=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,t,i,s,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(t){return new pm(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mm extends Vn{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const u=[],h=[];d(l),p(s),_(),this.setAttribute("position",new tn(u,3)),this.setAttribute("normal",new tn(u.slice(),3)),this.setAttribute("uv",new tn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(T){const N=new $,A=new $,L=new $;for(let O=0;O<i.length;O+=3)E(i[O+0],N),E(i[O+1],A),E(i[O+2],L),g(N,A,L,T)}function g(T,N,A,L){const O=L+1,y=[];for(let R=0;R<=O;R++){y[R]=[];const B=T.clone().lerp(A,R/O),I=N.clone().lerp(A,R/O),V=O-R;for(let W=0;W<=V;W++)W===0&&R===O?y[R][W]=B:y[R][W]=B.clone().lerp(I,W/V)}for(let R=0;R<O;R++)for(let B=0;B<2*(O-R)-1;B++){const I=Math.floor(B/2);B%2===0?(M(y[R][I+1]),M(y[R+1][I]),M(y[R][I])):(M(y[R][I+1]),M(y[R+1][I+1]),M(y[R+1][I]))}}function p(T){const N=new $;for(let A=0;A<u.length;A+=3)N.x=u[A+0],N.y=u[A+1],N.z=u[A+2],N.normalize().multiplyScalar(T),u[A+0]=N.x,u[A+1]=N.y,u[A+2]=N.z}function _(){const T=new $;for(let N=0;N<u.length;N+=3){T.x=u[N+0],T.y=u[N+1],T.z=u[N+2];const A=x(T)/2/Math.PI+.5,L=v(T)/Math.PI+.5;h.push(A,1-L)}b(),m()}function m(){for(let T=0;T<h.length;T+=6){const N=h[T+0],A=h[T+2],L=h[T+4],O=Math.max(N,A,L),y=Math.min(N,A,L);O>.9&&y<.1&&(N<.2&&(h[T+0]+=1),A<.2&&(h[T+2]+=1),L<.2&&(h[T+4]+=1))}}function M(T){u.push(T.x,T.y,T.z)}function E(T,N){const A=T*3;N.x=t[A+0],N.y=t[A+1],N.z=t[A+2]}function b(){const T=new $,N=new $,A=new $,L=new $,O=new ge,y=new ge,R=new ge;for(let B=0,I=0;B<u.length;B+=9,I+=6){T.set(u[B+0],u[B+1],u[B+2]),N.set(u[B+3],u[B+4],u[B+5]),A.set(u[B+6],u[B+7],u[B+8]),O.set(h[I+0],h[I+1]),y.set(h[I+2],h[I+3]),R.set(h[I+4],h[I+5]),L.copy(T).add(N).add(A).divideScalar(3);const V=x(L);C(O,I+0,T,V),C(y,I+2,N,V),C(R,I+4,A,V)}}function C(T,N,A,L){L<0&&T.x===1&&(h[N]=T.x-1),A.x===0&&A.z===0&&(h[N]=L/2/Math.PI+.5)}function x(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mm(t.vertices,t.indices,t.radius,t.detail)}}class gm extends mm{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,u=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(u,h,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new gm(t.radius,t.detail)}}class yo extends Vn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),g=Math.floor(l),p=d+1,_=g+1,m=t/d,M=i/g,E=[],b=[],C=[],x=[];for(let v=0;v<_;v++){const T=v*M-h;for(let N=0;N<p;N++){const A=N*m-u;b.push(A,-T,0),C.push(0,0,1),x.push(N/d),x.push(1-v/g)}}for(let v=0;v<g;v++)for(let T=0;T<d;T++){const N=T+p*v,A=T+p*(v+1),L=T+1+p*(v+1),O=T+1+p*v;E.push(N,A,O),E.push(A,L,O)}this.setIndex(E),this.setAttribute("position",new tn(b,3)),this.setAttribute("normal",new tn(C,3)),this.setAttribute("uv",new tn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.width,t.height,t.widthSegments,t.heightSegments)}}class _m extends Vn{constructor(t=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],g=[],p=[],_=[];let m=t;const M=(i-t)/l,E=new $,b=new ge;for(let C=0;C<=l;C++){for(let x=0;x<=s;x++){const v=u+x/s*h;E.x=m*Math.cos(v),E.y=m*Math.sin(v),g.push(E.x,E.y,E.z),p.push(0,0,1),b.x=(E.x/i+1)/2,b.y=(E.y/i+1)/2,_.push(b.x,b.y)}m+=M}for(let C=0;C<l;C++){const x=C*(s+1);for(let v=0;v<s;v++){const T=v+x,N=T,A=T+s+1,L=T+s+2,O=T+1;d.push(N,A,O),d.push(A,L,O)}}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(p,3)),this.setAttribute("uv",new tn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _m(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oa extends Vn{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const g=Math.min(h+d,Math.PI);let p=0;const _=[],m=new $,M=new $,E=[],b=[],C=[],x=[];for(let v=0;v<=s;v++){const T=[],N=v/s,A=h+N*d,L=t*Math.cos(A),O=Math.sqrt(t*t-L*L);let y=0;v===0&&h===0?y=.5/i:v===s&&g===Math.PI&&(y=-.5/i);for(let R=0;R<=i;R++){const B=R/i,I=l+B*u;m.x=-O*Math.cos(I),m.y=L,m.z=O*Math.sin(I),b.push(m.x,m.y,m.z),M.copy(m).normalize(),C.push(M.x,M.y,M.z),x.push(B+y,1-N),T.push(p++)}_.push(T)}for(let v=0;v<s;v++)for(let T=0;T<i;T++){const N=_[v][T+1],A=_[v][T],L=_[v+1][T],O=_[v+1][T+1];(v!==0||h>0)&&E.push(N,A,O),(v!==s-1||g<Math.PI)&&E.push(A,L,O)}this.setIndex(E),this.setAttribute("position",new tn(b,3)),this.setAttribute("normal",new tn(C,3)),this.setAttribute("uv",new tn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class VE extends ws{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Eo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(ux(l))l.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(ux(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Jn(o){const t={};for(let i=0;i<o.length;i++){const s=Eo(o[i]);for(const l in s)t[l]=s[l]}return t}function ux(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function kE(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function yM(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const XE={clone:Eo,merge:Jn};var WE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WE,this.fragmentShader=qE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Eo(t.uniforms),this.uniformsGroups=kE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new le().setHex(l.value);break;case"v2":this.uniforms[s].value=new ge().fromArray(l.value);break;case"v3":this.uniforms[s].value=new $().fromArray(l.value);break;case"v4":this.uniforms[s].value=new cn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new he().fromArray(l.value);break;case"m4":this.uniforms[s].value=new We().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class YE extends rr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bo extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ir extends bo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _o('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_o('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ZE extends ws{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=$p,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class KE extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class QE extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vm extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class jE extends vm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const np=new We,fx=new $,hx=new $;class EM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;fx.setFromMatrixPosition(t.matrixWorld),i.position.copy(fx),hx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(hx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){np.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(np,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,h=l?l.z/u.x:1,d=l?l.w/u.y:1,g=l?l.x/u.x:0,p=l?l.y/u.y:0;t.coordinateSystem===Hl||t.reversedDepth?i.set(.5*h,0,0,.5*h+g,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+g,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),i.multiply(np)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ou=new $,Pu=new To,oa=new $;class bM extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ou,Pu,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,oa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Ou,Pu,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vs=new $,dx=new ge,px=new ge;class Ui extends bM{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Xp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Od*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xp*2*Math.atan(Math.tan(Od*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,i){return this.getViewBounds(t,dx,px),i.subVectors(px,dx)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Od*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;u+=h.offsetX*l/g,i-=h.offsetY*s/p,l*=h.width/g,s*=h.height/p}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class JE extends EM{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}}class $E extends vm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new JE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class TM extends bM{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,h=u+p*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class tb extends EM{constructor(){super(new TM(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ip extends vm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new tb}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const uo=-90,fo=1;class qp extends dn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(uo,fo,t,i);l.layers=this.layers,this.add(l);const u=new Ui(uo,fo,t,i);u.layers=this.layers,this.add(u);const h=new Ui(uo,fo,t,i);h.layers=this.layers,this.add(h);const d=new Ui(uo,fo,t,i);d.layers=this.layers,this.add(d);const g=new Ui(uo,fo,t,i);g.layers=this.layers,this.add(g);const p=new Ui(uo,fo,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,g]=i;for(const p of i)this.remove(p);if(t===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(t===Hl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,g,p,_]=this.children,m=t.getRenderTarget(),M=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),t.setRenderTarget(s,4,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),s.texture.mipmapsAutoUpdate=C,t.setRenderTarget(s,5,l),x&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(m,M,E),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class eb extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const mx=new We;class nb{constructor(t,i,s=0,l=1/0){this.ray=new fm(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new um,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return mx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mx),this}intersectObject(t,i=!0,s=[]){return Yp(t,this,s,i),s.sort(gx),s}intersectObjects(t,i=!0,s=[]){for(let l=0,u=t.length;l<u;l++)Yp(t[l],this,s,i);return s.sort(gx),s}}function gx(o,t){return o.distance-t.distance}function Yp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)Yp(u[h],t,i,!0)}}function _x(o,t,i,s){const l=ib(s);switch(i){case rM:return o*t;case am:return o*t/l.components*l.byteLength;case sm:return o*t/l.components*l.byteLength;case sr:return o*t*2/l.components*l.byteLength;case rm:return o*t*2/l.components*l.byteLength;case oM:return o*t*3/l.components*l.byteLength;case ua:return o*t*4/l.components*l.byteLength;case om:return o*t*4/l.components*l.byteLength;case Bu:case Fu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Hu:case Gu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case mp:case _p:return Math.max(o,16)*Math.max(t,8)/4;case pp:case gp:return Math.max(o,8)*Math.max(t,8)/2;case vp:case xp:case Sp:case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Mp:case ku:case Ep:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Np:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Op:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Bp:case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Xu:case kp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ib(o){switch(o){case xi:case nM:return{byteLength:1,components:1};case Fl:case iM:case da:return{byteLength:2,components:1};case nm:case im:return{byteLength:2,components:4};case ha:case em:case Yi:return{byteLength:4,components:1};case aM:case sM:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jp);function AM(){let o=null,t=!1,i=null,s=null;function l(u,h){s=o.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function ab(o){const t=new WeakMap;function i(d,g){const p=d.array,_=d.usage,m=p.byteLength,M=o.createBuffer();o.bindBuffer(g,M),o.bufferData(g,p,_),d.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:M,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,g,p){const _=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,_);else{m.sort((E,b)=>E.start-b.start);let M=0;for(let E=1;E<m.length;E++){const b=m[M],C=m[E];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++M,m[M]=C)}m.length=M+1;for(let E=0,b=m.length;E<b;E++){const C=m[E];o.bufferSubData(p,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=t.get(d);g&&(o.deleteBuffer(g.buffer),t.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,g),p.version=d.version}}return{get:l,remove:u,update:h}}var sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rb=`#ifdef USE_ALPHAHASH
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
#endif`,ob=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ub=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fb=`#ifdef USE_AOMAP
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
#endif`,hb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,db=`#ifdef USE_BATCHING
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
#endif`,pb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_b=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vb=`#ifdef USE_IRIDESCENCE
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
#endif`,xb=`#ifdef USE_BUMPMAP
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
#endif`,Mb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cb=`#define PI 3.141592653589793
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
} // validated`,wb=`vec3 transformedNormal = objectNormal;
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
#endif`,Db=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ub=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ib=`#ifdef USE_ENVMAP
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
#endif`,zb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bb=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wb=`#ifdef USE_GRADIENTMAP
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
}`,qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qb=`#ifdef USE_ENVMAP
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
#endif`,jb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$b=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eT=`PhysicalMaterial material;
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
#endif`,nT=`uniform sampler2D dfgLUT;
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
}`,iT=`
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
#endif`,aT=`#if defined( RE_IndirectDiffuse )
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
#endif`,sT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pT=`#if defined( USE_POINTS_UV )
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
#endif`,mT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_T=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vT=`#if defined( USE_MORPHCOLORS )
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
#endif`,xT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MT=`#ifdef USE_MORPHTARGETS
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
#endif`,ST=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ET=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RT=`#ifdef USE_NORMALMAP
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
#endif`,CT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kT=`float getShadowMask() {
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
}`,XT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WT=`#ifdef USE_SKINNING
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
#endif`,qT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YT=`#ifdef USE_SKINNING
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
#endif`,ZT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#ifdef USE_TRANSMISSION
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
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const aA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sA=`uniform sampler2D t2D;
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
}`,rA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oA=`uniform float backgroundBlurriness;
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
}`,lA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`#include <common>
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
}`,fA=`#if DEPTH_PACKING == 3200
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
}`,hA=`#define DISTANCE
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
}`,dA=`#define DISTANCE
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`uniform float scale;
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
}`,_A=`uniform vec3 diffuse;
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
}`,vA=`#include <common>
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
}`,xA=`uniform vec3 diffuse;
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
}`,MA=`#define LAMBERT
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
}`,SA=`#define LAMBERT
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
}`,yA=`#define MATCAP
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
}`,EA=`#define MATCAP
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
}`,bA=`#define NORMAL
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
}`,TA=`#define NORMAL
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
}`,AA=`#define PHONG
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
}`,RA=`#define PHONG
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
}`,CA=`#define STANDARD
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
}`,wA=`#define STANDARD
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
}`,DA=`#define TOON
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
}`,NA=`#define TOON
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
}`,UA=`uniform float size;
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
}`,LA=`uniform vec3 diffuse;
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
}`,OA=`#include <common>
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
}`,PA=`uniform vec3 color;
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
}`,IA=`uniform float rotation;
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
}`,zA=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:sb,alphahash_pars_fragment:rb,alphamap_fragment:ob,alphamap_pars_fragment:lb,alphatest_fragment:cb,alphatest_pars_fragment:ub,aomap_fragment:fb,aomap_pars_fragment:hb,batching_pars_vertex:db,batching_vertex:pb,begin_vertex:mb,beginnormal_vertex:gb,bsdfs:_b,iridescence_fragment:vb,bumpmap_pars_fragment:xb,clipping_planes_fragment:Mb,clipping_planes_pars_fragment:Sb,clipping_planes_pars_vertex:yb,clipping_planes_vertex:Eb,color_fragment:bb,color_pars_fragment:Tb,color_pars_vertex:Ab,color_vertex:Rb,common:Cb,defaultnormal_vertex:wb,displacementmap_pars_vertex:Db,displacementmap_vertex:Nb,emissivemap_fragment:Ub,emissivemap_pars_fragment:Lb,colorspace_fragment:Ob,colorspace_pars_fragment:Pb,envmap_fragment:Ib,envmap_common_pars_fragment:zb,envmap_pars_fragment:Bb,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:Qb,envmap_vertex:Hb,fog_vertex:Gb,fog_pars_vertex:Vb,fog_fragment:kb,fog_pars_fragment:Xb,gradientmap_pars_fragment:Wb,lightmap_pars_fragment:qb,lights_lambert_fragment:Yb,lights_lambert_pars_fragment:Zb,lights_pars_begin:Kb,lights_toon_fragment:jb,lights_toon_pars_fragment:Jb,lights_phong_fragment:$b,lights_phong_pars_fragment:tT,lights_physical_fragment:eT,lights_physical_pars_fragment:nT,lights_fragment_begin:iT,lights_fragment_maps:aT,lights_fragment_end:sT,lightprobes_pars_fragment:rT,logdepthbuf_fragment:oT,logdepthbuf_pars_fragment:lT,logdepthbuf_pars_vertex:cT,logdepthbuf_vertex:uT,map_fragment:fT,map_pars_fragment:hT,map_particle_fragment:dT,map_particle_pars_fragment:pT,metalnessmap_fragment:mT,metalnessmap_pars_fragment:gT,morphinstance_vertex:_T,morphcolor_vertex:vT,morphnormal_vertex:xT,morphtarget_pars_vertex:MT,morphtarget_vertex:ST,normal_fragment_begin:yT,normal_fragment_maps:ET,normal_pars_fragment:bT,normal_pars_vertex:TT,normal_vertex:AT,normalmap_pars_fragment:RT,clearcoat_normal_fragment_begin:CT,clearcoat_normal_fragment_maps:wT,clearcoat_pars_fragment:DT,iridescence_pars_fragment:NT,opaque_fragment:UT,packing:LT,premultiplied_alpha_fragment:OT,project_vertex:PT,dithering_fragment:IT,dithering_pars_fragment:zT,roughnessmap_fragment:BT,roughnessmap_pars_fragment:FT,shadowmap_pars_fragment:HT,shadowmap_pars_vertex:GT,shadowmap_vertex:VT,shadowmask_pars_fragment:kT,skinbase_vertex:XT,skinning_pars_vertex:WT,skinning_vertex:qT,skinnormal_vertex:YT,specularmap_fragment:ZT,specularmap_pars_fragment:KT,tonemapping_fragment:QT,tonemapping_pars_fragment:jT,transmission_fragment:JT,transmission_pars_fragment:$T,uv_pars_fragment:tA,uv_pars_vertex:eA,uv_vertex:nA,worldpos_vertex:iA,background_vert:aA,background_frag:sA,backgroundCube_vert:rA,backgroundCube_frag:oA,cube_vert:lA,cube_frag:cA,depth_vert:uA,depth_frag:fA,distance_vert:hA,distance_frag:dA,equirect_vert:pA,equirect_frag:mA,linedashed_vert:gA,linedashed_frag:_A,meshbasic_vert:vA,meshbasic_frag:xA,meshlambert_vert:MA,meshlambert_frag:SA,meshmatcap_vert:yA,meshmatcap_frag:EA,meshnormal_vert:bA,meshnormal_frag:TA,meshphong_vert:AA,meshphong_frag:RA,meshphysical_vert:CA,meshphysical_frag:wA,meshtoon_vert:DA,meshtoon_frag:NA,points_vert:UA,points_frag:LA,shadow_vert:OA,shadow_frag:PA,sprite_vert:IA,sprite_frag:zA},kt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ca={basic:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Jn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Jn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new le(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Jn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Jn([kt.points,kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Jn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Jn([kt.common,kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Jn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Jn([kt.sprite,kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Jn([kt.common,kt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Jn([kt.lights,kt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ca.physical={uniforms:Jn([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Iu={r:0,b:0,g:0},BA=new We,RM=new he;RM.set(-1,0,0,0,1,0,0,0,1);function FA(o,t,i,s,l,u){const h=new le(0);let d=l===!0?0:1,g,p,_=null,m=0,M=null;function E(T){let N=T.isScene===!0?T.background:null;if(N&&N.isTexture){const A=T.backgroundBlurriness>0;N=t.get(N,A)}return N}function b(T){let N=!1;const A=E(T);A===null?x(h,d):A&&A.isColor&&(x(A,1),N=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(T,N){const A=E(N);A&&A.isCubeTexture?(p===void 0&&(p=new Be(new Ro(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:Eo(ca.backgroundCube.uniforms),vertexShader:ca.backgroundCube.vertexShader,fragmentShader:ca.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,O,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(BA.makeRotationFromEuler(N.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(RM),p.material.toneMapped=we.getTransfer(A.colorSpace)!==Xe,(_!==A||m!==A.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,_=A,m=A.version,M=o.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(g===void 0&&(g=new Be(new yo(2,2),new rr({name:"BackgroundMaterial",uniforms:Eo(ca.background.uniforms),vertexShader:ca.background.vertexShader,fragmentShader:ca.background.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=A,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=we.getTransfer(A.colorSpace)!==Xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),g.material.uniforms.uvTransform.value.copy(A.matrix),(_!==A||m!==A.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,_=A,m=A.version,M=o.toneMapping),g.layers.enableAll(),T.unshift(g,g.geometry,g.material,0,0,null))}function x(T,N){T.getRGB(Iu,yM(o)),i.buffers.color.setClear(Iu.r,Iu.g,Iu.b,N,u)}function v(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(T,N=1){h.set(T),d=N,x(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,x(h,d)},render:b,addToRenderList:C,dispose:v}}function HA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=M(null);let u=l,h=!1;function d(V,W,it,G,F){let q=!1;const X=m(V,G,it,W);u!==X&&(u=X,p(u.object)),q=E(V,G,it,F),q&&b(V,G,it,F),F!==null&&t.update(F,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,A(V,W,it,G),F!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function g(){return o.createVertexArray()}function p(V){return o.bindVertexArray(V)}function _(V){return o.deleteVertexArray(V)}function m(V,W,it,G){const F=G.wireframe===!0;let q=s[W.id];q===void 0&&(q={},s[W.id]=q);const X=V.isInstancedMesh===!0?V.id:0;let st=q[X];st===void 0&&(st={},q[X]=st);let et=st[it.id];et===void 0&&(et={},st[it.id]=et);let ut=et[F];return ut===void 0&&(ut=M(g()),et[F]=ut),ut}function M(V){const W=[],it=[],G=[];for(let F=0;F<i;F++)W[F]=0,it[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:it,attributeDivisors:G,object:V,attributes:{},index:null}}function E(V,W,it,G){const F=u.attributes,q=W.attributes;let X=0;const st=it.getAttributes();for(const et in st)if(st[et].location>=0){const xt=F[et];let It=q[et];if(It===void 0&&(et==="instanceMatrix"&&V.instanceMatrix&&(It=V.instanceMatrix),et==="instanceColor"&&V.instanceColor&&(It=V.instanceColor)),xt===void 0||xt.attribute!==It||It&&xt.data!==It.data)return!0;X++}return u.attributesNum!==X||u.index!==G}function b(V,W,it,G){const F={},q=W.attributes;let X=0;const st=it.getAttributes();for(const et in st)if(st[et].location>=0){let xt=q[et];xt===void 0&&(et==="instanceMatrix"&&V.instanceMatrix&&(xt=V.instanceMatrix),et==="instanceColor"&&V.instanceColor&&(xt=V.instanceColor));const It={};It.attribute=xt,xt&&xt.data&&(It.data=xt.data),F[et]=It,X++}u.attributes=F,u.attributesNum=X,u.index=G}function C(){const V=u.newAttributes;for(let W=0,it=V.length;W<it;W++)V[W]=0}function x(V){v(V,0)}function v(V,W){const it=u.newAttributes,G=u.enabledAttributes,F=u.attributeDivisors;it[V]=1,G[V]===0&&(o.enableVertexAttribArray(V),G[V]=1),F[V]!==W&&(o.vertexAttribDivisor(V,W),F[V]=W)}function T(){const V=u.newAttributes,W=u.enabledAttributes;for(let it=0,G=W.length;it<G;it++)W[it]!==V[it]&&(o.disableVertexAttribArray(it),W[it]=0)}function N(V,W,it,G,F,q,X){X===!0?o.vertexAttribIPointer(V,W,it,F,q):o.vertexAttribPointer(V,W,it,G,F,q)}function A(V,W,it,G){C();const F=G.attributes,q=it.getAttributes(),X=W.defaultAttributeValues;for(const st in q){const et=q[st];if(et.location>=0){let ut=F[st];if(ut===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){const xt=ut.normalized,It=ut.itemSize,Jt=t.get(ut);if(Jt===void 0)continue;const P=Jt.buffer,Q=Jt.type,at=Jt.bytesPerElement,pt=Q===o.INT||Q===o.UNSIGNED_INT||ut.gpuType===em;if(ut.isInterleavedBufferAttribute){const gt=ut.data,Rt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Wt=ut.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let yt=0;yt<et.locationSize;yt++)v(et.location+yt,gt.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let yt=0;yt<et.locationSize;yt++)x(et.location+yt);o.bindBuffer(o.ARRAY_BUFFER,P);for(let yt=0;yt<et.locationSize;yt++)N(et.location+yt,It/et.locationSize,Q,xt,Rt*at,(Wt+It/et.locationSize*yt)*at,pt)}else{if(ut.isInstancedBufferAttribute){for(let gt=0;gt<et.locationSize;gt++)v(et.location+gt,ut.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let gt=0;gt<et.locationSize;gt++)x(et.location+gt);o.bindBuffer(o.ARRAY_BUFFER,P);for(let gt=0;gt<et.locationSize;gt++)N(et.location+gt,It/et.locationSize,Q,xt,It*at,It/et.locationSize*gt*at,pt)}}else if(X!==void 0){const xt=X[st];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(et.location,xt);break;case 3:o.vertexAttrib3fv(et.location,xt);break;case 4:o.vertexAttrib4fv(et.location,xt);break;default:o.vertexAttrib1fv(et.location,xt)}}}}T()}function L(){B();for(const V in s){const W=s[V];for(const it in W){const G=W[it];for(const F in G){const q=G[F];for(const X in q)_(q[X].object),delete q[X];delete G[F]}}delete s[V]}}function O(V){if(s[V.id]===void 0)return;const W=s[V.id];for(const it in W){const G=W[it];for(const F in G){const q=G[F];for(const X in q)_(q[X].object),delete q[X];delete G[F]}}delete s[V.id]}function y(V){for(const W in s){const it=s[W];for(const G in it){const F=it[G];if(F[V.id]===void 0)continue;const q=F[V.id];for(const X in q)_(q[X].object),delete q[X];delete F[V.id]}}}function R(V){for(const W in s){const it=s[W],G=V.isInstancedMesh===!0?V.id:0,F=it[G];if(F!==void 0){for(const q in F){const X=F[q];for(const st in X)_(X[st].object),delete X[st];delete F[q]}delete it[G],Object.keys(it).length===0&&delete s[W]}}}function B(){I(),h=!0,u!==l&&(u=l,p(u.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:C,enableAttribute:x,disableUnusedAttributes:T}}function GA(o,t,i){let s;function l(g){s=g}function u(g,p){o.drawArrays(s,g,p),i.update(p,s,1)}function h(g,p,_){_!==0&&(o.drawArraysInstanced(s,g,p,_),i.update(p,s,_))}function d(g,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,p,0,_);let M=0;for(let E=0;E<_;E++)M+=p[E];i.update(M,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function VA(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(y){return!(y!==ua&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const R=y===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==xi&&y!==Yi&&!R&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=g(p);_!==p&&(fe("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const m=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),M=i.logarithmicDepthBuffer===!0&&m===!1;i.reversedDepthBuffer===!0&&m===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&m===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),T=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:M,reversedDepthBuffer:m,maxTextures:E,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:T,maxVaryings:N,maxFragmentUniforms:A,maxSamples:L,samples:O}}function kA(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new Ss,d=new he,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,M){const E=m.length!==0||M||s!==0||l;return l=M,s=m.length,E},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,M){i=_(m,M,0)},this.setState=function(m,M,E){const b=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,v=o.get(m);if(!l||b===null||b.length===0||u&&!x)u?_(null):p();else{const T=u?0:s,N=T*4;let A=v.clippingState||null;g.value=A,A=_(b,M,N,E);for(let L=0;L!==N;++L)A[L]=i[L];v.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=T}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(m,M,E,b){const C=m!==null?m.length:0;let x=null;if(C!==0){if(x=g.value,b!==!0||x===null){const v=E+C*4,T=M.matrixWorldInverse;d.getNormalMatrix(T),(x===null||x.length<v)&&(x=new Float32Array(v));for(let N=0,A=E;N!==C;++N,A+=4)h.copy(m[N]).applyMatrix4(T,d),h.normal.toArray(x,A),x[A+3]=h.constant}g.value=x,g.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,x}}class xm extends fa{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new xM(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ro(5,5,5),u=new rr({name:"CubemapFromEquirect",uniforms:Eo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ti,blending:go});u.uniforms.tEquirect.value=i;const h=new Be(l,u),d=i.minFilter;return i.minFilter===Es&&(i.minFilter=oi),new qp(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}const vx=256,XA=3,WA=20,CM=256,wM=16,qA=3,YA=new $,ZA=new le;class kl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qp(1,10,null),this._boxMesh=new Be(new Ro(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=YA}=u,g=this._renderer;this._setSize(h);const p=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const m=g.autoClear,M=g.autoClearColor,E=g.autoClearDepth,b=g.autoClearStencil,C=t.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,C===null&&(t.background=g.getClearColor(ZA));const x=new qp(s,l,_);return x.position.copy(d),x.update(g,t),g.autoClear=m,g.autoClearColor=M,g.autoClearDepth=E,g.autoClearStencil=b,t.background=C,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(vx,gE(t))}_fromTexture(t,i){t.mapping===xo||t.mapping===Bl?this._setSize(t.image.length===0?vx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=xx(t,!1,!1),s=Math.log2(t)-XA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=xx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===xo||t.mapping===Bl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mx()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=KA(),this._integrationMaterial=QA());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/wM);for(let h=0;h<=s;h++){const d=kl.lodToRoughness(h,s);if(h>s-qA)u.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const g=d>0?Math.log2(i)+.5*Math.log2(6/(CM*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=g,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=jA());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(u,0,s)}}function xx(o,t,i){return new xm(o,{minFilter:Es,generateMipmaps:t,type:da,colorSpace:qu,depthBuffer:i})}function Wl(o,t,i){return new rr({name:o,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:i,side:ti,blending:go,depthTest:!1,depthWrite:!1})}function KA(){return Wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${CM}u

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
	`)}function QA(){return Wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wM}},`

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
	`)}function jA(){return Wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WA}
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
	`)}function Mx(){return Wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sx(){return Wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function JA(o){let t=new WeakMap,i=new WeakMap,s=null;function l(M,E=!1){return M==null?null:E?h(M):u(M)}function u(M){if(M&&M.isTexture){const E=M.mapping;if(E===Dd||E===Nd)if(t.has(M)){const b=t.get(M).texture;return d(b,M.mapping)}else{const b=M.image;if(b&&b.height>0){const C=new xm(b.height);return C.fromEquirectangularTexture(o,M),t.set(M,C),M.addEventListener("dispose",p),d(C.texture,M.mapping)}else return null}}return M}function h(M){if(M&&M.isTexture&&M.isPMREMTexture!==!0){const E=M.mapping,b=E===Dd||E===Nd,C=E===xo||E===Bl;if(b||C){let x=i.get(M);const v=x!==void 0?x.texture.pmremVersion:0;if(M.isRenderTargetTexture&&M.pmremVersion!==v)return s===null&&(s=new kl(o)),x=b?s.fromEquirectangular(M,x):s.fromCubemap(M,x),x.texture.pmremVersion=M.pmremVersion,i.set(M,x),x.texture;if(x!==void 0)return x.texture;{const T=M.image;return b&&T&&T.height>0||C&&T&&g(T)?(s===null&&(s=new kl(o)),x=b?s.fromEquirectangular(M):s.fromCubemap(M),x.texture.pmremVersion=M.pmremVersion,i.set(M,x),M.addEventListener("dispose",_),x.texture):null}}}return M}function d(M,E){return E===Dd?M.mapping=xo:E===Nd&&(M.mapping=Bl),M}function g(M){let E=0;const b=6;for(let C=0;C<b;C++)M[C]!==void 0&&E++;return E===b}function p(M){const E=M.target;E.removeEventListener("dispose",p);const b=t.get(E);b!==void 0&&(t.delete(E),b.dispose())}function _(M){const E=M.target;E.removeEventListener("dispose",_);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function m(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:m}}function $A(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&_o("WebGLRenderer: "+s+" extension not supported."),l}}}function t2(o,t,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){g(b.target)}function g(b){b.index!==null&&t.remove(b.index);for(const x in b.attributes)t.remove(b.attributes[x]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const C=u.get(b);C&&(t.remove(C),u.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,C){return l[C.id]!==void 0||(C.addEventListener("dispose",d),l[C.id]=new WeakRef(C),h.register(C,C.id,C),i.memory.geometries++),C}function _(b){const C=b.attributes;for(const x in C)t.update(C[x],o.ARRAY_BUFFER)}function m(b){const C=b.index,x=b.attributes.position;let v=0;if(x===void 0)return;const T=C!==null?C.array.length:x.array.length/3-1,N=x.count>=65535?gM:mM,A=new N(Math.ceil(T/3)*6,1),L=A.array;if(C!==null){const y=C.array;v=C.version;for(let R=0,B=0;R<T;R+=3){const I=y[R+0],V=y[R+1],W=y[R+2];L[B++]=I,L[B++]=V,L[B++]=V,L[B++]=W,L[B++]=W,L[B++]=I}}else{v=x.version;for(let y=0,R=0;y<T;y+=3){const B=y+0,I=y+1,V=y+2;L[R++]=B,L[R++]=I,L[R++]=I,L[R++]=V,L[R++]=V,L[R++]=B}}A.version=v;const O=u.get(b);O&&t.remove(O),u.set(b,A)}function M(b){const C=u.get(b);if(C){const x=b.index;x!==null&&C.version<x.version&&m(b)}else m(b);return u.get(b)}function E(){for(const b in l){const C=l[b].deref();C!==void 0&&g(C)}}return{get:p,update:_,getWireframeAttribute:M,dispose:E}}function e2(o,t,i){let s;function l(m){s=m}let u,h;function d(m){u=m.type,h=m.bytesPerElement}function g(m,M){o.drawElements(s,M,u,m*h),i.update(M,s,1)}function p(m,M,E){E!==0&&(o.drawElementsInstanced(s,M,u,m*h,E),i.update(M,s,E))}function _(m,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,m,0,E);let C=0;for(let x=0;x<E;x++)C+=M[x];i.update(C,s,1)}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=_}function n2(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:Le("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function i2(o,t,i){const s=new WeakMap,l=new cn;function u(h,d,g){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let M=s.get(d);if(M===void 0||M.count!==m){let I=function(){R.dispose(),s.delete(d),d.removeEventListener("dispose",I)};var E=I;M!==void 0&&M.texture.dispose();const b=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let A=0;b===!0&&(A=1),C===!0&&(A=2),x===!0&&(A=3);let L=d.attributes.position.count*A,O=1;L>t.maxTextureSize&&(O=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const y=new Float32Array(L*O*4*m),R=new hM(y,L,O,m);R.type=Yi,R.needsUpdate=!0;const B=A*4;for(let V=0;V<m;V++){const W=v[V],it=T[V],G=N[V],F=L*O*4*V;for(let q=0;q<W.count;q++){const X=q*B;b===!0&&(l.fromBufferAttribute(W,q),y[F+X+0]=l.x,y[F+X+1]=l.y,y[F+X+2]=l.z,y[F+X+3]=0),C===!0&&(l.fromBufferAttribute(it,q),y[F+X+4]=l.x,y[F+X+5]=l.y,y[F+X+6]=l.z,y[F+X+7]=0),x===!0&&(l.fromBufferAttribute(G,q),y[F+X+8]=l.x,y[F+X+9]=l.y,y[F+X+10]=l.z,y[F+X+11]=G.itemSize===4?l.w:1)}}M={count:m,texture:R,size:new ge(L,O)},s.set(d,M),d.addEventListener("dispose",I)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let x=0;x<p.length;x++)b+=p[x];const C=d.morphTargetsRelative?1:1-b;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",M.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}return{update:u}}function a2(o,t,i,s,l){let u=new WeakMap;function h(p){const _=l.render.frame,m=p.geometry,M=t.get(p,m);if(u.get(M)!==_&&(t.update(M),u.set(M,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",g)===!1&&p.addEventListener("dispose",g),u.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const E=p.skeleton;u.get(E)!==_&&(E.update(),u.set(E,_))}return M}function d(){u=new WeakMap}function g(p){const _=p.target;_.removeEventListener("dispose",g),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:h,dispose:d}}const s2={[Kx]:"LINEAR_TONE_MAPPING",[Qx]:"REINHARD_TONE_MAPPING",[jx]:"CINEON_TONE_MAPPING",[tm]:"ACES_FILMIC_TONE_MAPPING",[$x]:"AGX_TONE_MAPPING",[tM]:"NEUTRAL_TONE_MAPPING",[Jx]:"CUSTOM_TONE_MAPPING"};function r2(o,t,i,s,l,u){const h=new fa(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,g=null,p=null;const _=new Vn;_.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new tn([0,2,0,0,2,0],2));const m=new YE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),M=new Be(_,m),E=new TM(-1,1,1,-1,0,1);let b=null,C=null,x=!1,v,T=null,N=[],A=!1;this.setSize=function(L,O){h.setSize(L,O),d!==null&&d.setSize(L,O),g!==null&&g.setSize(L,O);for(let y=0;y<N.length;y++){const R=N[y];R.setSize&&R.setSize(L,O)}},this.setEffects=function(L){N=L,A=N.length>0&&N[0].isRenderPass===!0;const O=h.width,y=h.height;N.length>0&&d===null&&(d=new fa(O,y,{type:da,depthBuffer:!1,stencilBuffer:!1}),g=new fa(O,y,{type:da,depthBuffer:!1,stencilBuffer:!1}));const R=l===!0&&N.some(B=>B.needsDepthTexture===!0);R!==(h.depthTexture!==null)&&(R===!0&&p===null&&(p=new So(O,y),u===!0&&(p.format=bs,p.type=Mo)),h.dispose(),h.depthTexture=R?p:null,h.resolveDepthBuffer=R,h.storeMultisampledDepthBuffer=R);for(let B=0;B<N.length;B++){const I=N[B];I.setSize&&I.setSize(O,y),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(p)}},this.begin=function(L,O){if(x||L.toneMapping===Ia&&N.length===0)return!1;if(T=O,O!==null){const y=O.width,R=O.height;(h.width!==y||h.height!==R)&&this.setSize(y,R)}return A===!1&&L.setRenderTarget(h),v=L.toneMapping,L.toneMapping=Ia,!0},this.hasRenderPass=function(){return A},this.end=function(L,O){L.toneMapping=v,x=!0;let y=h,R=d;for(let B=0;B<N.length;B++){const I=N[B];I.enabled!==!1&&(I.render(L,R,y,O),I.needsSwap!==!1&&(y=R,R=R===d?g:d))}if(b!==L.outputColorSpace||C!==L.toneMapping){b=L.outputColorSpace,C=L.toneMapping,m.defines={},we.getTransfer(b)===Xe&&(m.defines.SRGB_TRANSFER="");const B=s2[C];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=y.texture,L.setRenderTarget(T),L.render(M,E),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),g!==null&&g.dispose(),_.dispose(),m.dispose()}}const DM=new Yn,NM=new So(1,1),UM=new MM(1),LM=new hM,OM=new bE,PM=new xM,yx=[],Ex=[],bx=new Float32Array(16),Tx=new Float32Array(9),Ax=new Float32Array(4);function Co(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=yx[l];if(u===void 0&&(u=new Float32Array(l),yx[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(u,d)}return u}function Tn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function An(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Ju(o,t){let i=Ex[t];i===void 0&&(i=new Int32Array(t),Ex[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function o2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function l2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2fv(this.addr,t),An(i,t)}}function c2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Tn(i,t))return;o.uniform3fv(this.addr,t),An(i,t)}}function u2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4fv(this.addr,t),An(i,t)}}function f2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,s))return;Ax.set(s),o.uniformMatrix2fv(this.addr,!1,Ax),An(i,s)}}function h2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,s))return;Tx.set(s),o.uniformMatrix3fv(this.addr,!1,Tx),An(i,s)}}function d2(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Tn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,s))return;bx.set(s),o.uniformMatrix4fv(this.addr,!1,bx),An(i,s)}}function p2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function m2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2iv(this.addr,t),An(i,t)}}function g2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3iv(this.addr,t),An(i,t)}}function _2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4iv(this.addr,t),An(i,t)}}function v2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function x2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2uiv(this.addr,t),An(i,t)}}function M2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3uiv(this.addr,t),An(i,t)}}function S2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4uiv(this.addr,t),An(i,t)}}function $u(o){return o.version===0&&(o.compareFunction=uM,o.needsUpdate=!0),o}function y2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=$u(NM):u=DM,i.setTexture2D(t||u,l)}function E2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||OM,l)}function b2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=$u(UM):u=PM,i.setTextureCube(t||u,l)}function T2(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||LM,l)}function A2(o){switch(o){case 5126:return o2;case 35664:return l2;case 35665:return c2;case 35666:return u2;case 35674:return f2;case 35675:return h2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return x2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return T2}}function R2(o,t){o.uniform1fv(this.addr,t)}function C2(o,t){const i=Co(t,this.size,2);o.uniform2fv(this.addr,i)}function w2(o,t){const i=Co(t,this.size,3);o.uniform3fv(this.addr,i)}function D2(o,t){const i=Co(t,this.size,4);o.uniform4fv(this.addr,i)}function N2(o,t){const i=Co(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function U2(o,t){const i=Co(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function L2(o,t){const i=Co(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function O2(o,t){o.uniform1iv(this.addr,t)}function P2(o,t){o.uniform2iv(this.addr,t)}function I2(o,t){o.uniform3iv(this.addr,t)}function z2(o,t){o.uniform4iv(this.addr,t)}function B2(o,t){o.uniform1uiv(this.addr,t)}function F2(o,t){o.uniform2uiv(this.addr,t)}function H2(o,t){o.uniform3uiv(this.addr,t)}function G2(o,t){o.uniform4uiv(this.addr,t)}function V2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));let h;this.type===o.SAMPLER_2D_SHADOW?h=$u(NM):h=DM;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,u[d])}function k2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||OM,u[h])}function X2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=$u(UM):h=PM;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,u[d])}function W2(o,t,i){const s=this.cache,l=t.length,u=Ju(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||LM,u[h])}function q2(o){switch(o){case 5126:return R2;case 35664:return C2;case 35665:return w2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return L2;case 5124:case 35670:return O2;case 35667:case 35671:return P2;case 35668:case 35672:return I2;case 35669:case 35673:return z2;case 5125:return B2;case 36294:return F2;case 36295:return H2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return W2}}class Y2{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=A2(i.type)}}class Z2{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=q2(i.type)}}class K2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const ap=/(\w+)(\])?(\[|\.)?/g;function Rx(o,t){o.seq.push(t),o.map[t.id]=t}function Q2(o,t,i){const s=o.name,l=s.length;for(ap.lastIndex=0;;){const u=ap.exec(s),h=ap.lastIndex;let d=u[1];const g=u[2]==="]",p=u[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){Rx(i,p===void 0?new Y2(d,o,t):new Z2(d,o,t));break}else{let m=i.map[d];m===void 0&&(m=new K2(d),Rx(i,m)),i=m}}}class Vu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),g=t.getUniformLocation(i,d.name);Q2(d,g,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],g=s[d.id];g.needsUpdate!==!1&&d.setValue(t,g.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function Cx(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const j2=37297;let J2=0;function $2(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const wx=new he;function t3(o){we._getMatrix(wx,we.workingColorSpace,o);const t=`mat3( ${wx.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case Yu:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Dx(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+$2(o.getShaderSource(t),d)}else return u}function e3(o,t){const i=t3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const n3={[Kx]:"Linear",[Qx]:"Reinhard",[jx]:"Cineon",[tm]:"ACESFilmic",[$x]:"AgX",[tM]:"Neutral",[Jx]:"Custom"};function i3(o,t){const i=n3[t];return i===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zu=new $;function a3(){we.getLuminanceCoefficients(zu);const o=zu.x.toFixed(4),t=zu.y.toFixed(4),i=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function r3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function o3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function Ul(o){return o!==""}function Nx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ux(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zp(o){return o.replace(l3,c3)}function c3(o,t){const i=xe[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zp(i)}const u3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lx(o){return o.replace(u3,f3)}function f3(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Ox(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const h3={[Ll]:"SHADOWMAP_TYPE_PCF",[Nl]:"SHADOWMAP_TYPE_VSM"};function d3(o){return h3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const p3={[Bl]:"ENVMAP_MODE_REFRACTION"};function m3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":p3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const g3={[$p]:"ENVMAP_BLENDING_MULTIPLY",[$1]:"ENVMAP_BLENDING_MIX",[tE]:"ENVMAP_BLENDING_ADD"};function _3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":g3[o.combine]||"ENVMAP_BLENDING_NONE"}function v3(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=d3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=m3(i),m=_3(i),M=s3(i),E=r3(u),b=l.createProgram();let C,x,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ul).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ul).join(`
`),x.length>0&&(x+=`
`)):(C=[Ox(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),x=[Ox(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ia?"#define TONE_MAPPING":"",i.toneMapping!==Ia?xe.tonemapping_pars_fragment:"",i.toneMapping!==Ia?i3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,e3("linearToOutputTexel",i.outputColorSpace),a3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ul).join(`
`)),h=Zp(h),h=Nx(h,i),h=Ux(h,i),d=Zp(d),d=Nx(d,i),d=Ux(d,i),h=Lx(h),d=Lx(d),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,C=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",i.glslVersion===Gv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Gv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const T=v+C+h,N=v+x+d,A=Cx(l,l.VERTEX_SHADER,T),L=Cx(l,l.FRAGMENT_SHADER,N);l.attachShader(b,A),l.attachShader(b,L),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(I){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(b)||"",W=l.getShaderInfoLog(A)||"",it=l.getShaderInfoLog(L)||"",G=V.trim(),F=W.trim(),q=it.trim();let X=!0,st=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,A,L);else{const et=Dx(l,A,"vertex"),ut=Dx(l,L,"fragment");Le("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+et+`
`+ut)}else G!==""?fe("WebGLProgram: Program Info Log:",G):(F===""||q==="")&&(st=!1);st&&(I.diagnostics={runnable:X,programLog:G,vertexShader:{log:F,prefix:C},fragmentShader:{log:q,prefix:x}})}l.deleteShader(A),l.deleteShader(L),y=new Vu(l,b),R=o3(l,b)}let y;this.getUniforms=function(){return y===void 0&&O(this),y};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let B=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=l.getProgramParameter(b,j2)),B},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=L,this}let x3=0;class M3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new S3(t),i.set(t,s)),s}}class S3{constructor(t){this.id=x3++,this.code=t,this.usedTimes=0}}function y3(o){return o===sr||o===ku||o===Xu}function E3(o,t,i,s,l,u){const h=new um,d=new M3,g=new Set,p=[],_=new Map,m=s.logarithmicDepthBuffer,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return g.add(y),y===0?"uv":`uv${y}`}function b(y,R,B,I,V,W){const it=I.fog,G=V.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=t.get(y.envMap||F,q),st=M[y.type];let et=s.precision;y.precision!==null&&(et=s.getMaxPrecision(y.precision),et!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",et,"instead."));const ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=ut!==void 0?ut.length:0;let It=0;G.morphAttributes.position!==void 0&&(It=1),G.morphAttributes.normal!==void 0&&(It=2),G.morphAttributes.color!==void 0&&(It=3);let Jt,P,Q,at;if(st){const Vt=ca[st];Jt=Vt.vertexShader,P=Vt.fragmentShader}else{Jt=y.vertexShader,P=y.fragmentShader;const Vt=d.getVertexShaderStage(y),Oe=d.getFragmentShaderStage(y);d.update(y,Vt,Oe),Q=Vt.id,at=Oe.id}const pt=o.getRenderTarget(),gt=o.state.buffers.depth.getReversed(),Rt=V.isInstancedMesh===!0,Wt=V.isBatchedMesh===!0,yt=!!y.map,wt=!!y.matcap,ce=!!X,$t=ce&&X.isPMREMTexture===!0,qe=!!y.aoMap,De=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,ie=!!y.normalMap,pn=!!y.displacementMap,en=!!y.emissiveMap,mn=!!y.metalnessMap,Un=!!y.roughnessMap,Ln=y.anisotropy>0,K=y.clearcoat>0,kn=y.diffuseRoughness>0,Fe=y.dispersion>0,Ye=y.retroreflectivity>0,Ft=y.iridescence>0,Ze=y.sheen>0,ee=y.transmission>0,re=Ln&&!!y.anisotropyMap,z=K&&!!y.clearcoatMap,w=K&&!!y.clearcoatNormalMap,rt=K&&!!y.clearcoatRoughnessMap,At=kn&&!!y.diffuseRoughnessMap,bt=Ft&&!!y.iridescenceMap,Ut=Ft&&!!y.iridescenceThicknessMap,zt=Ze&&!!y.sheenColorMap,dt=Ze&&!!y.sheenRoughnessMap,Mt=!!y.specularMap,Lt=!!y.specularColorMap,k=!!y.specularIntensityMap,vt=ee&&!!y.transmissionMap,mt=ee&&!!y.thicknessMap,Ot=!!y.gradientMap,Ct=!!y.alphaMap,Pt=y.alphaTest>0,jt=!!y.alphaHash,ne=!!y.extensions;let Tt=Ia;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const qt=$t?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,de={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:P,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:et,batching:Wt,batchingColor:Wt&&V._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&V.instanceColor!==null,instancingMorph:Rt&&V.morphTexture!==null,outputColorSpace:pt===null?o.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:wt,envMap:ce,envMapMode:ce&&X.mapping,envMapPMREM:$t,envMapMaxLod:$t?qt.length-1:null,envMapSize:$t?qt[0].width:null,aoMap:qe,lightMap:De,bumpMap:be,normalMap:ie,displacementMap:pn,emissiveMap:en,normalMapObjectSpace:ie&&y.normalMapType===iE,normalMapTangentSpace:ie&&y.normalMapType===Wu,packedNormalMap:ie&&y.normalMapType===Wu&&y3(y.normalMap.format),metalnessMap:mn,roughnessMap:Un,anisotropy:Ln,anisotropyMap:re,clearcoat:K,clearcoatMap:z,clearcoatNormalMap:w,clearcoatRoughnessMap:rt,diffuseRoughness:kn,diffuseRoughnessMap:At,dispersion:Fe,retroreflection:Ye,iridescence:Ft,iridescenceMap:bt,iridescenceThicknessMap:Ut,sheen:Ze,sheenColorMap:zt,sheenRoughnessMap:dt,specularMap:Mt,specularColorMap:Lt,specularIntensityMap:k,transmission:ee,transmissionMap:vt,thicknessMap:mt,gradientMap:Ot,opaque:y.transparent===!1&&y.blending===Ol&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Pt,alphaHash:jt,combine:y.combine,mapUv:yt&&E(y.map.channel),aoMapUv:qe&&E(y.aoMap.channel),lightMapUv:De&&E(y.lightMap.channel),bumpMapUv:be&&E(y.bumpMap.channel),normalMapUv:ie&&E(y.normalMap.channel),displacementMapUv:pn&&E(y.displacementMap.channel),emissiveMapUv:en&&E(y.emissiveMap.channel),metalnessMapUv:mn&&E(y.metalnessMap.channel),roughnessMapUv:Un&&E(y.roughnessMap.channel),anisotropyMapUv:re&&E(y.anisotropyMap.channel),clearcoatMapUv:z&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&E(y.sheenRoughnessMap.channel),specularMapUv:Mt&&E(y.specularMap.channel),specularColorMapUv:Lt&&E(y.specularColorMap.channel),specularIntensityMapUv:k&&E(y.specularIntensityMap.channel),transmissionMapUv:vt&&E(y.transmissionMap.channel),thicknessMapUv:mt&&E(y.thicknessMap.channel),alphaMapUv:Ct&&E(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ie||Ln),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(yt||Ct),fog:!!it,useFog:y.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:gt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:W.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===Xe,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===Xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qi,flipSided:y.side===ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return de.vertexUv1s=g.has(1),de.vertexUv2s=g.has(2),de.vertexUv3s=g.has(3),g.clear(),de}function C(y){const R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)R.push(B),R.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(x(R,y),v(R,y),R.push(o.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function x(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function v(y,R){h.disableAll(),R.instancing&&h.enable(0),R.instancingColor&&h.enable(1),R.instancingMorph&&h.enable(2),R.matcap&&h.enable(3),R.envMap&&h.enable(4),R.normalMapObjectSpace&&h.enable(5),R.normalMapTangentSpace&&h.enable(6),R.clearcoat&&h.enable(7),R.iridescence&&h.enable(8),R.alphaTest&&h.enable(9),R.vertexColors&&h.enable(10),R.vertexAlphas&&h.enable(11),R.vertexUv1s&&h.enable(12),R.vertexUv2s&&h.enable(13),R.vertexUv3s&&h.enable(14),R.vertexTangents&&h.enable(15),R.anisotropy&&h.enable(16),R.alphaHash&&h.enable(17),R.batching&&h.enable(18),R.dispersion&&h.enable(19),R.retroreflection&&h.enable(24),R.diffuseRoughness&&h.enable(25),R.batchingColor&&h.enable(20),R.gradientMap&&h.enable(21),R.packedNormalMap&&h.enable(22),R.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reversedDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),R.numLightProbeGrids>0&&h.enable(22),R.hasPositionAttribute&&h.enable(23),y.push(h.mask)}function T(y){const R=M[y.type];let B;if(R){const I=ca[R];B=XE.clone(I.uniforms)}else B=y.uniforms;return B}function N(y,R){let B=_.get(R);return B!==void 0?++B.usedTimes:(B=new v3(o,R,y,l),p.push(B),_.set(R,B)),B}function A(y){if(--y.usedTimes===0){const R=p.indexOf(y);p[R]=p[p.length-1],p.pop(),_.delete(y.cacheKey),y.destroy()}}function L(y){d.remove(y)}function O(){d.dispose()}return{getParameters:b,getProgramCacheKey:C,getUniforms:T,acquireProgram:N,releaseProgram:A,releaseShaderCache:L,programs:p,dispose:O}}function b3(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function T3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Px(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Ix(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(M){let E=0;return M.isInstancedMesh&&(E+=2),M.isSkinnedMesh&&(E+=1),E}function d(M,E,b,C,x,v){let T=o[t];return T===void 0?(T={id:M.id,object:M,geometry:E,material:b,materialVariant:h(M),groupOrder:C,renderOrder:M.renderOrder,z:x,group:v},o[t]=T):(T.id=M.id,T.object=M,T.geometry=E,T.material=b,T.materialVariant=h(M),T.groupOrder=C,T.renderOrder=M.renderOrder,T.z=x,T.group=v),t++,T}function g(M,E,b,C,x,v,T){T.reversedDepth===!0&&(x=-x);const N=d(M,E,b,C,x,v);b.transmission>0?s.push(N):b.transparent===!0?l.push(N):i.push(N)}function p(M,E,b,C,x,v){const T=d(M,E,b,C,x,v);b.transmission>0?s.unshift(T):b.transparent===!0?l.unshift(T):i.unshift(T)}function _(M,E){i.length>1&&i.sort(M||T3),s.length>1&&s.sort(E||Px),l.length>1&&l.sort(E||Px)}function m(){for(let M=t,E=o.length;M<E;M++){const b=o[M];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:g,unshift:p,finish:m,sort:_}}function A3(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new Ix,o.set(s,[h])):l>=u.length?(h=new Ix,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function R3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new $,color:new le};break;case"SpotLight":i={position:new $,direction:new $,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new $,halfWidth:new $,halfHeight:new $};break}return o[t.id]=i,i}}}function C3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let w3=0;function D3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function N3(o){const t=new R3,i=C3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new $);const l=new $,u=new We,h=new We;function d(p){let _=0,m=0,M=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let E=0,b=0,C=0,x=0,v=0,T=0,N=0,A=0,L=0,O=0,y=0,R=0,B=0,I=0;p.sort(D3);for(let W=0,it=p.length;W<it;W++){const G=p[W],F=G.color,q=G.intensity,X=G.distance;let st=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===sr?st=G.shadow.map.texture:st=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=F.r*q,m+=F.g*q,M+=F.b*q;else if(G.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(G.sh.coefficients[et],q);I++}else if(G.isSunLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[b]=xt,s.sunShadowMap[b]=st;const It=ut.getViewportCount();for(let Jt=0;Jt<It;Jt++)s.sunShadowMatrix[C+Jt]=ut.getMatrix(Jt),s.sunShadowCascade[C+Jt]=ut._cascadeData[Jt];C+=It,b++}s.sun[E]=et,E++}else if(G.isDirectionalLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[x]=xt,s.directionalShadowMap[x]=st,s.directionalShadowMatrix[x]=G.shadow.matrix,L++}s.directional[x]=et,x++}else if(G.isSpotLight){const et=t.get(G);et.position.setFromMatrixPosition(G.matrixWorld),et.color.copy(F).multiplyScalar(q),et.distance=X,et.coneCos=Math.cos(G.angle),et.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),et.decay=G.decay,s.spot[T]=et;const ut=G.shadow;if(G.map&&(s.spotLightMap[R]=G.map,R++,ut.updateMatrices(G),G.castShadow&&B++),s.spotLightMatrix[T]=ut.matrix,G.castShadow){const xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[T]=xt,s.spotShadowMap[T]=st,y++}T++}else if(G.isRectAreaLight){const et=t.get(G);et.color.copy(F).multiplyScalar(q),et.halfWidth.set(G.width*.5,0,0),et.halfHeight.set(0,G.height*.5,0),s.rectArea[N]=et,N++}else if(G.isPointLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),et.distance=G.distance,et.decay=G.decay,G.castShadow){const ut=G.shadow,xt=i.get(G);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[v]=xt,s.pointShadowMap[v]=st,s.pointShadowMatrix[v]=G.shadow.matrix,O++}s.point[v]=et,v++}else if(G.isHemisphereLight){const et=t.get(G);et.skyColor.copy(G.color).multiplyScalar(q),et.groundColor.copy(G.groundColor).multiplyScalar(q),s.hemi[A]=et,A++}}N>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=M;const V=s.hash;(V.sunLength!==E||V.directionalLength!==x||V.pointLength!==v||V.spotLength!==T||V.rectAreaLength!==N||V.hemiLength!==A||V.numSunShadows!==b||V.numDirectionalShadows!==L||V.numPointShadows!==O||V.numSpotShadows!==y||V.numSpotMaps!==R||V.numLightProbes!==I)&&(s.sun.length=E,s.directional.length=x,s.spot.length=T,s.rectArea.length=N,s.point.length=v,s.hemi.length=A,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+R-B,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=I,V.sunLength=E,V.directionalLength=x,V.pointLength=v,V.spotLength=T,V.rectAreaLength=N,V.hemiLength=A,V.numSunShadows=b,V.numDirectionalShadows=L,V.numPointShadows=O,V.numSpotShadows=y,V.numSpotMaps=R,V.numLightProbes=I,s.version=w3++)}function g(p,_){let m=0,M=0,E=0,b=0,C=0,x=0;const v=_.matrixWorldInverse;for(let T=0,N=p.length;T<N;T++){const A=p[T];if(A.isSunLight){const L=s.sun[m];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(v),m++}else if(A.isDirectionalLight){const L=s.directional[M];L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(v),M++}else if(A.isSpotLight){const L=s.spot[b];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(v),b++}else if(A.isRectAreaLight){const L=s.rectArea[C];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),h.identity(),u.copy(A.matrixWorld),u.premultiply(v),h.extractRotation(u),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(h),L.halfHeight.applyMatrix4(h),C++}else if(A.isPointLight){const L=s.point[E];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),E++}else if(A.isHemisphereLight){const L=s.hemi[x];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(v),x++}}}return{setup:d,setupView:g,state:s}}function zx(o){const t=new N3(o),i=[],s=[],l=[];function u(m){_.camera=m,i.length=0,s.length=0,l.length=0}function h(m){m.isLightProbeGrid?l.push(m):i.push(m)}function d(m){s.push(m)}function g(){t.setup(i),l.sort((m,M)=>m.priority-M.priority||m.id-M.id)}function p(m){t.setupView(i,m)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:g,setupLightsView:p,pushLight:h,pushShadow:d}}function U3(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new zx(o),t.set(l,[d])):u>=h.length?(d=new zx(o),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const L3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O3=`uniform sampler2D shadow_pass;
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
}`,P3=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],I3=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Bx=new We,Dl=new $,sp=new $;function z3(o,t,i){let s=new Vl;const l=new ge,u=new ge,h=new cn,d=new KE,g=new QE,p={},_=i.maxTextureSize,m={[Ba]:ti,[ti]:Ba,[qi]:qi},M=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:L3,fragmentShader:O3}),E=M.clone();E.defines.HORIZONTAL_PASS=1;const b=new Vn;b.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Be(b,M),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let v=this.type;this.render=function(O,y,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;this.type===O1&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ll);const B=o.getRenderTarget(),I=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),W=o.state;W.setBlending(go),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const it=v!==this.type;it&&y.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(F=>F.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,F=O.length;G<F;G++){const q=O[G],X=q.shadow;if(X===void 0){fe("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const st=X.getFrameExtents();l.multiply(st),u.copy(X.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/st.x),l.x=u.x*st.x,X.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/st.y),l.y=u.y*st.y,X.mapSize.y=u.y));const et=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=et,X.map===null||it===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Nl){if(q.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new fa(l.x,l.y,{format:sr,type:da,minFilter:oi,magFilter:oi,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new So(l.x,l.y,Yi),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=Rs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn}else q.isPointLight?(X.map=new xm(l.x),X.map.depthTexture=new MM(l.x,ha)):(X.map=new fa(l.x,l.y),X.map.depthTexture=new So(l.x,l.y,ha)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=Rs,this.type===Ll?(X.map.depthTexture.compareFunction=et?cM:lM,X.map.depthTexture.minFilter=oi,X.map.depthTexture.magFilter=oi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const ut=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,R);const xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:R.layers;for(let It=0;It<ut;It++){const Jt=X.getCamera(It);if(q.isPointLight){const P=X.camera,Q=X.matrix,at=q.distance||P.far;at!==P.far&&(P.far=at,P.updateProjectionMatrix()),Dl.setFromMatrixPosition(q.matrixWorld),P.position.copy(Dl),sp.copy(P.position),sp.add(P3[It]),P.up.copy(I3[It]),P.lookAt(sp),P.updateMatrixWorld(),Q.makeTranslation(-Dl.x,-Dl.y,-Dl.z),Bx.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Bx,P.coordinateSystem,P.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,It),o.clear();else{It===0&&(o.setRenderTarget(X.map),o.clear());const P=X.getViewport(It);h.set(u.x*P.x,u.y*P.y,u.x*P.z,u.y*P.w),W.viewport(h)}s=X.getFrustum(It),A(y,R,Jt,q,xt,this.type)}X.isPointLightShadow!==!0&&this.type===Nl&&T(X,R),X.needsUpdate=!1}v=this.type,x.needsUpdate=!1,o.setRenderTarget(B,I,V)};function T(O,y){const R=t.update(C);M.defines.VSM_SAMPLES!==O.blurSamples&&(M.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,M.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new fa(l.x,l.y,{format:sr,type:da}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),M.uniforms.shadow_pass.value=O.map.depthTexture,M.uniforms.resolution.value.set(O.map.width,O.map.height),M.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(y,null,R,M,C,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(y,null,R,E,C,null)}function N(O,y,R,B){let I=null;const V=R.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(V!==void 0)I=V;else if(I=R.isPointLight===!0?g:d,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const W=I.uuid,it=y.uuid;let G=p[W];G===void 0&&(G={},p[W]=G);let F=G[it];F===void 0&&(F=I.clone(),G[it]=F,y.addEventListener("dispose",L)),I=F}if(I.visible=y.visible,I.wireframe=y.wireframe,B===Nl?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:m[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,R.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=o.properties.get(I);W.light=R}return I}function A(O,y,R,B,I,V){if(O.visible===!1)return;if(O.layers.test(I)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&V===Nl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,O.matrixWorld);const G=t.update(O),F=O.material;if(Array.isArray(F)){const q=G.groups;for(let X=0,st=q.length;X<st;X++){const et=q[X],ut=F[et.materialIndex];if(ut&&ut.visible){const xt=N(O,ut,B,V);O.onBeforeShadow(o,O,y,R,G,xt,et),o.renderBufferDirect(R,null,G,xt,O,et),O.onAfterShadow(o,O,y,R,G,xt,et)}}}else if(F.visible){const q=N(O,F,B,V);O.onBeforeShadow(o,O,y,R,G,q,null),o.renderBufferDirect(R,null,G,q,O,null),O.onAfterShadow(o,O,y,R,G,q,null)}}const it=O.children;for(let G=0,F=it.length;G<F;G++)A(it[G],y,R,B,I,V)}function L(O){O.target.removeEventListener("dispose",L);for(const R in p){const B=p[R],I=O.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function B3(o,t){function i(){let k=!1;const vt=new cn;let mt=null;const Ot=new cn(0,0,0,0);return{setMask:function(Ct){mt!==Ct&&!k&&(o.colorMask(Ct,Ct,Ct,Ct),mt=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Pt,jt,ne,Tt){Tt===!0&&(Ct*=ne,Pt*=ne,jt*=ne),vt.set(Ct,Pt,jt,ne),Ot.equals(vt)===!1&&(o.clearColor(Ct,Pt,jt,ne),Ot.copy(vt))},reset:function(){k=!1,mt=null,Ot.set(-1,0,0,0)}}}function s(){let k=!1,vt=!1,mt=null,Ot=null,Ct=null;return{setReversed:function(Pt){if(vt!==Pt){const jt=t.get("EXT_clip_control");Pt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),vt=Pt;const ne=Ct;Ct=null,this.setClear(ne)}},getReversed:function(){return vt},setTest:function(Pt){Pt?gt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Pt){mt!==Pt&&!k&&(o.depthMask(Pt),mt=Pt)},setFunc:function(Pt){if(vt&&(Pt=pE[Pt]),Ot!==Pt){switch(Pt){case rp:o.depthFunc(o.NEVER);break;case op:o.depthFunc(o.ALWAYS);break;case lp:o.depthFunc(o.LESS);break;case zl:o.depthFunc(o.LEQUAL);break;case cp:o.depthFunc(o.EQUAL);break;case up:o.depthFunc(o.GEQUAL);break;case fp:o.depthFunc(o.GREATER);break;case hp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ot=Pt}},setLocked:function(Pt){k=Pt},setClear:function(Pt){Ct!==Pt&&(Ct=Pt,vt&&(Pt=1-Pt),o.clearDepth(Pt))},reset:function(){k=!1,mt=null,Ot=null,Ct=null,vt=!1}}}function l(){let k=!1,vt=null,mt=null,Ot=null,Ct=null,Pt=null,jt=null,ne=null,Tt=null;return{setTest:function(qt){k||(qt?gt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(qt){vt!==qt&&!k&&(o.stencilMask(qt),vt=qt)},setFunc:function(qt,de,Vt){(mt!==qt||Ot!==de||Ct!==Vt)&&(o.stencilFunc(qt,de,Vt),mt=qt,Ot=de,Ct=Vt)},setOp:function(qt,de,Vt){(Pt!==qt||jt!==de||ne!==Vt)&&(o.stencilOp(qt,de,Vt),Pt=qt,jt=de,ne=Vt)},setLocked:function(qt){k=qt},setClear:function(qt){Tt!==qt&&(o.clearStencil(qt),Tt=qt)},reset:function(){k=!1,vt=null,mt=null,Ot=null,Ct=null,Pt=null,jt=null,ne=null,Tt=null}}}const u=new i,h=new s,d=new l;let g={};const p=new WeakMap;let _={},m={},M={},E=new WeakMap,b=[],C=null,x=!1,v=null,T=null,N=null,A=null,L=null,O=null,y=null,R=new le(0,0,0),B=0,I=!1,V=null,W=null,it=null,G=null,F=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,st=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(et)[1]),X=st>=1):et.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),X=st>=2);let ut=null,xt={};const It=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),P=new cn().fromArray(It),Q=new cn().fromArray(Jt);function at(k,vt,mt,Ot){const Ct=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(k,Pt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<mt;jt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,Ot,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(vt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Pt}const pt={};pt[o.TEXTURE_2D]=at(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=at(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=at(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=at(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),gt(o.DEPTH_TEST),h.setFunc(zl),be(!1),ie(zv),gt(o.CULL_FACE),qe(go);function gt(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function Rt(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function Wt(k,vt){return M[k]!==vt?(o.bindFramebuffer(k,vt),M[k]=vt,k===o.DRAW_FRAMEBUFFER&&(M[o.FRAMEBUFFER]=vt),k===o.FRAMEBUFFER&&(M[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function yt(k,vt){let mt=b,Ot=!1;if(k){mt=E.get(vt),mt===void 0&&(mt=[],E.set(vt,mt));const Ct=k.textures;if(mt.length!==Ct.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,jt=Ct.length;Pt<jt;Pt++)mt[Pt]=o.COLOR_ATTACHMENT0+Pt;mt.length=Ct.length,Ot=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,Ot=!0);Ot&&o.drawBuffers(mt)}function wt(k){return C!==k?(o.useProgram(k),C=k,!0):!1}const ce={[mo]:o.FUNC_ADD,[I1]:o.FUNC_SUBTRACT,[z1]:o.FUNC_REVERSE_SUBTRACT};ce[B1]=o.MIN,ce[F1]=o.MAX;const $t={[H1]:o.ZERO,[G1]:o.ONE,[V1]:o.SRC_COLOR,[Yx]:o.SRC_ALPHA,[Z1]:o.SRC_ALPHA_SATURATE,[q1]:o.DST_COLOR,[X1]:o.DST_ALPHA,[k1]:o.ONE_MINUS_SRC_COLOR,[Zx]:o.ONE_MINUS_SRC_ALPHA,[Y1]:o.ONE_MINUS_DST_COLOR,[W1]:o.ONE_MINUS_DST_ALPHA,[K1]:o.CONSTANT_COLOR,[Q1]:o.ONE_MINUS_CONSTANT_COLOR,[j1]:o.CONSTANT_ALPHA,[J1]:o.ONE_MINUS_CONSTANT_ALPHA};function qe(k,vt,mt,Ot,Ct,Pt,jt,ne,Tt,qt){if(k===go){x===!0&&(Rt(o.BLEND),x=!1);return}if(x===!1&&(gt(o.BLEND),x=!0),k!==P1){if(k!==v||qt!==I){if((T!==mo||L!==mo)&&(o.blendEquation(o.FUNC_ADD),T=mo,L=mo),qt)switch(k){case Ol:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Bv:o.blendFunc(o.ONE,o.ONE);break;case Fv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Hv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",k);break}else switch(k){case Ol:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Bv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Fv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",k);break}N=null,A=null,O=null,y=null,R.set(0,0,0),B=0,v=k,I=qt}return}Ct=Ct||vt,Pt=Pt||mt,jt=jt||Ot,(vt!==T||Ct!==L)&&(o.blendEquationSeparate(ce[vt],ce[Ct]),T=vt,L=Ct),(mt!==N||Ot!==A||Pt!==O||jt!==y)&&(o.blendFuncSeparate($t[mt],$t[Ot],$t[Pt],$t[jt]),N=mt,A=Ot,O=Pt,y=jt),(ne.equals(R)===!1||Tt!==B)&&(o.blendColor(ne.r,ne.g,ne.b,Tt),R.copy(ne),B=Tt),v=k,I=!1}function De(k,vt){k.side===qi?Rt(o.CULL_FACE):gt(o.CULL_FACE);let mt=k.side===ti;vt&&(mt=!mt),be(mt),k.blending===Ol&&k.transparent===!1?qe(go):qe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const Ot=k.stencilWrite;d.setTest(Ot),Ot&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),en(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){V!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),V=k)}function ie(k){k!==U1?(gt(o.CULL_FACE),k!==W&&(k===zv?o.cullFace(o.BACK):k===L1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),W=k}function pn(k){k!==it&&(X&&o.lineWidth(k),it=k)}function en(k,vt,mt){k?(gt(o.POLYGON_OFFSET_FILL),(G!==vt||F!==mt)&&(G=vt,F=mt,h.getReversed()&&(vt=-vt,mt=-mt),o.polygonOffset(vt,mt))):Rt(o.POLYGON_OFFSET_FILL)}function mn(k){k?gt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function Un(k){k===void 0&&(k=o.TEXTURE0+q-1),ut!==k&&(o.activeTexture(k),ut=k)}function Ln(k,vt,mt){mt===void 0&&(ut===null?mt=o.TEXTURE0+q-1:mt=ut);let Ot=xt[mt];Ot===void 0&&(Ot={type:void 0,texture:void 0},xt[mt]=Ot),(Ot.type!==k||Ot.texture!==vt)&&(ut!==mt&&(o.activeTexture(mt),ut=mt),o.bindTexture(k,vt||pt[k]),Ot.type=k,Ot.texture=vt)}function K(){const k=xt[ut];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function kn(){try{o.compressedTexImage2D(...arguments)}catch(k){Le("WebGLState:",k)}}function Fe(){try{o.compressedTexImage3D(...arguments)}catch(k){Le("WebGLState:",k)}}function Ye(){try{o.texSubImage2D(...arguments)}catch(k){Le("WebGLState:",k)}}function Ft(){try{o.texSubImage3D(...arguments)}catch(k){Le("WebGLState:",k)}}function Ze(){try{o.compressedTexSubImage2D(...arguments)}catch(k){Le("WebGLState:",k)}}function ee(){try{o.compressedTexSubImage3D(...arguments)}catch(k){Le("WebGLState:",k)}}function re(){try{o.texStorage2D(...arguments)}catch(k){Le("WebGLState:",k)}}function z(){try{o.texStorage3D(...arguments)}catch(k){Le("WebGLState:",k)}}function w(){try{o.texImage2D(...arguments)}catch(k){Le("WebGLState:",k)}}function rt(){try{o.texImage3D(...arguments)}catch(k){Le("WebGLState:",k)}}function At(k){return m[k]!==void 0?m[k]:o.getParameter(k)}function bt(k,vt){m[k]!==vt&&(o.pixelStorei(k,vt),m[k]=vt)}function Ut(k){P.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),P.copy(k))}function zt(k){Q.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function dt(k,vt){let mt=p.get(vt);mt===void 0&&(mt=new WeakMap,p.set(vt,mt));let Ot=mt.get(k);Ot===void 0&&(Ot=o.getUniformBlockIndex(vt,k.name),o.uniformBlockBinding(vt,Ot,Ot),mt.set(k,Ot))}function Mt(k,vt,mt){const Ct=p.get(vt).get(k);g[Ct]!==mt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ct,mt),g[Ct]=mt)}function Lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},m={},ut=null,xt={},M={},g={},E=new WeakMap,b=[],C=null,x=!1,v=null,T=null,N=null,A=null,L=null,O=null,y=null,R=new le(0,0,0),B=0,I=!1,V=null,W=null,it=null,G=null,F=null,P.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:gt,disable:Rt,bindFramebuffer:Wt,drawBuffers:yt,useProgram:wt,setBlending:qe,setMaterial:De,setFlipSided:be,setCullFace:ie,setLineWidth:pn,setPolygonOffset:en,setScissorTest:mn,activeTexture:Un,bindTexture:Ln,unbindTexture:K,compressedTexImage2D:kn,compressedTexImage3D:Fe,texImage2D:w,texImage3D:rt,pixelStorei:bt,getParameter:At,updateUBOMapping:dt,uniformBlockBinding:Mt,texStorage2D:re,texStorage3D:z,texSubImage2D:Ye,texSubImage3D:Ft,compressedTexSubImage2D:Ze,compressedTexSubImage3D:ee,scissor:Ut,viewport:zt,reset:Lt}}function F3(o,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ge,_=new WeakMap,m=new Set;let M;const E=new WeakMap,b=new Set,C=new FinalizationRegistry(z=>b.delete(z));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(z,w){return x?new OffscreenCanvas(z,w):Zu("canvas")}function T(z,w,rt){let At=1;const bt=re(z);if((bt.width>rt||bt.height>rt)&&(At=rt/Math.max(bt.width,bt.height)),At<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Ut=Math.floor(At*bt.width),zt=Math.floor(At*bt.height);M===void 0&&(M=v(Ut,zt));const dt=w?v(Ut,zt):M;return dt.width=Ut,dt.height=zt,dt.getContext("2d").drawImage(z,0,0,Ut,zt),fe("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Ut+"x"+zt+")."),dt}else return"data"in z&&fe("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),z;return z}function N(z){return z.generateMipmaps}function A(z){o.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(z,w,rt,At,bt,Ut=!1){if(z!==null){if(o[z]!==void 0)return o[z];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let zt;At&&(zt=t.get("EXT_texture_norm16"),zt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=w;if(w===o.RED&&(rt===o.FLOAT&&(dt=o.R32F),rt===o.HALF_FLOAT&&(dt=o.R16F),rt===o.UNSIGNED_BYTE&&(dt=o.R8),rt===o.UNSIGNED_SHORT&&zt&&(dt=zt.R16_EXT),rt===o.SHORT&&zt&&(dt=zt.R16_SNORM_EXT)),w===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.R8UI),rt===o.UNSIGNED_SHORT&&(dt=o.R16UI),rt===o.UNSIGNED_INT&&(dt=o.R32UI),rt===o.BYTE&&(dt=o.R8I),rt===o.SHORT&&(dt=o.R16I),rt===o.INT&&(dt=o.R32I)),w===o.RG&&(rt===o.FLOAT&&(dt=o.RG32F),rt===o.HALF_FLOAT&&(dt=o.RG16F),rt===o.UNSIGNED_BYTE&&(dt=o.RG8),rt===o.UNSIGNED_SHORT&&zt&&(dt=zt.RG16_EXT),rt===o.SHORT&&zt&&(dt=zt.RG16_SNORM_EXT)),w===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),rt===o.UNSIGNED_INT&&(dt=o.RG32UI),rt===o.BYTE&&(dt=o.RG8I),rt===o.SHORT&&(dt=o.RG16I),rt===o.INT&&(dt=o.RG32I)),w===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),rt===o.UNSIGNED_INT&&(dt=o.RGB32UI),rt===o.BYTE&&(dt=o.RGB8I),rt===o.SHORT&&(dt=o.RGB16I),rt===o.INT&&(dt=o.RGB32I)),w===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),rt===o.BYTE&&(dt=o.RGBA8I),rt===o.SHORT&&(dt=o.RGBA16I),rt===o.INT&&(dt=o.RGBA32I)),w===o.RGB&&(rt===o.UNSIGNED_SHORT&&zt&&(dt=zt.RGB16_EXT),rt===o.SHORT&&zt&&(dt=zt.RGB16_SNORM_EXT),rt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),rt===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),w===o.RGBA){const Mt=Ut?Yu:we.getTransfer(bt);rt===o.FLOAT&&(dt=o.RGBA32F),rt===o.HALF_FLOAT&&(dt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(dt=Mt===Xe?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT&&zt&&(dt=zt.RGBA16_EXT),rt===o.SHORT&&zt&&(dt=zt.RGBA16_SNORM_EXT),rt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function y(z,w){let rt;return z?w===null||w===ha||w===Mo?rt=o.DEPTH24_STENCIL8:w===Yi?rt=o.DEPTH32F_STENCIL8:w===Fl&&(rt=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ha||w===Mo?rt=o.DEPTH_COMPONENT24:w===Yi?rt=o.DEPTH_COMPONENT32F:w===Fl&&(rt=o.DEPTH_COMPONENT16),rt}function R(z,w){return N(z)===!0||z.isFramebufferTexture&&z.minFilter!==Gn&&z.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function B(z){const w=new WeakRef(z);s.get(z).__ref=w,b.add(w),C.register(z,w,w)}function I(z){const w=s.get(z).__ref;w!==void 0&&(b.delete(w),C.unregister(w))}function V(z){it(z.target)}function W(z){G(z.target)}function it(z){z.removeEventListener("dispose",V),I(z),q(z),z.isVideoTexture&&_.delete(z),z.isHTMLTexture&&m.delete(z)}function G(z){z.removeEventListener("dispose",W),I(z),st(z)}function F(){for(const z of b){const w=z.deref();w!==void 0&&(w.isRenderTarget===!0?G(w):it(w))}b.clear(),m.clear()}function q(z){const w=s.get(z);if(w.__webglInit===void 0)return;const rt=z.source,At=E.get(rt);if(At){const bt=At[w.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&X(z),Object.keys(At).length===0&&E.delete(rt)}s.remove(z)}function X(z){const w=s.get(z);o.deleteTexture(w.__webglTexture);const rt=z.source,At=E.get(rt);delete At[w.__cacheKey],h.memory.textures--}function st(z){const w=s.get(z);w.__depthDisposeCallback&&w.__depthDisposeCallback();const rt=z.depthTexture;if(rt&&rt.renderTarget===z&&it(rt),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(w.__webglFramebuffer[bt]))for(let Ut=0;Ut<w.__webglFramebuffer[bt].length;Ut++)o.deleteFramebuffer(w.__webglFramebuffer[bt][Ut]);else o.deleteFramebuffer(w.__webglFramebuffer[bt]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[bt])}else{if(Array.isArray(w.__webglFramebuffer))for(let bt=0;bt<w.__webglFramebuffer.length;bt++)o.deleteFramebuffer(w.__webglFramebuffer[bt]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let bt=0;bt<w.__webglColorRenderbuffer.length;bt++)w.__webglColorRenderbuffer[bt]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[bt]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const At=z.textures;for(let bt=0,Ut=At.length;bt<Ut;bt++){const zt=s.get(At[bt]);zt.__webglTexture&&(o.deleteTexture(zt.__webglTexture),h.memory.textures--),s.remove(At[bt])}s.remove(z)}let et=0;function ut(){et=0}function xt(){return et}function It(z){et=z}function Jt(){const z=et;return z>=l.maxTextures&&fe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+l.maxTextures),et+=1,z}function P(z){const w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.mipmapsAutoUpdate),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function Q(z,w){const rt=s.get(z);if(z.isVideoTexture&&Ze(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&rt.__version!==z.version){const At=z.image;if(At===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{De(rt,z,w);return}}else z.isExternalTexture&&(rt.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+w)}function at(z,w){const rt=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&rt.__version!==z.version){De(rt,z,w);return}else z.isExternalTexture&&(rt.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+w)}function pt(z,w){const rt=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&rt.__version!==z.version){De(rt,z,w);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+w)}function gt(z,w){const rt=s.get(z);if(z.version>0&&rt.__version!==z.version){be(rt,z,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+w)}const Rt={[Wi]:o.REPEAT,[Pa]:o.CLAMP_TO_EDGE,[dp]:o.MIRRORED_REPEAT},Wt={[Gn]:o.NEAREST,[eE]:o.NEAREST_MIPMAP_NEAREST,[du]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Ud]:o.LINEAR_MIPMAP_NEAREST,[Es]:o.LINEAR_MIPMAP_LINEAR},yt={[sE]:o.NEVER,[uM]:o.ALWAYS,[rE]:o.LESS,[lM]:o.LEQUAL,[oE]:o.EQUAL,[cM]:o.GEQUAL,[lE]:o.GREATER,[cE]:o.NOTEQUAL};function wt(z,w){if(w.type===Yi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===Ud||w.magFilter===du||w.magFilter===Es||w.minFilter===oi||w.minFilter===Ud||w.minFilter===du||w.minFilter===Es)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,Rt[w.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,Rt[w.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,Rt[w.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,Wt[w.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,Wt[w.minFilter]),w.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gn||w.minFilter!==du&&w.minFilter!==Es||w.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(z,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function ce(z,w){let rt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",V),B(w));const At=w.source;let bt=E.get(At);bt===void 0&&(bt={},E.set(At,bt));const Ut=P(w);if(Ut!==z.__cacheKey){bt[Ut]===void 0&&(bt[Ut]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),bt[Ut].usedTimes++;const zt=bt[z.__cacheKey];zt!==void 0&&(bt[z.__cacheKey].usedTimes--,zt.usedTimes===0&&X(w)),z.__cacheKey=Ut,z.__webglTexture=bt[Ut].texture}return rt}function $t(z,w,rt){return Math.floor(Math.floor(z/rt)/w)}function qe(z,w,rt,At){const Ut=z.updateRanges;if(Ut.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,w.width,w.height,rt,At,w.data);else{Ut.sort((k,vt)=>k.start-vt.start);let zt=0;for(let k=1;k<Ut.length;k++){const vt=Ut[zt],mt=Ut[k],Ot=vt.start+vt.count,Ct=$t(mt.start,w.width,4),Pt=$t(vt.start,w.width,4);mt.start<=Ot+1&&Ct===Pt&&$t(mt.start+mt.count-1,w.width,4)===Ct?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++zt,Ut[zt]=mt)}Ut.length=zt+1;const dt=i.getParameter(o.UNPACK_ROW_LENGTH),Mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Lt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,w.width);for(let k=0,vt=Ut.length;k<vt;k++){const mt=Ut[k],Ot=Math.floor(mt.start/4),Ct=Math.ceil(mt.count/4),Pt=Ot%w.width,jt=Math.floor(Ot/w.width),ne=Ct,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,jt),i.texSubImage2D(o.TEXTURE_2D,0,Pt,jt,ne,Tt,rt,At,w.data)}z.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,dt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Lt)}}function De(z,w,rt){let At=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(At=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(At=o.TEXTURE_3D);const bt=ce(z,w),Ut=w.source;i.bindTexture(At,z.__webglTexture,o.TEXTURE0+rt);const zt=s.get(Ut);if(Ut.version!==zt.__version||bt===!0){if(i.activeTexture(o.TEXTURE0+rt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Tt=we.getPrimaries(we.workingColorSpace),qt=w.colorSpace===ys?null:we.getPrimaries(w.colorSpace),de=w.colorSpace===ys||Tt===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment);let Mt=T(w.image,!1,l.maxTextureSize);Mt=ee(w,Mt);const Lt=u.convert(w.format,w.colorSpace),k=u.convert(w.type);let vt=O(w.internalFormat,Lt,k,w.normalized,w.colorSpace,w.isVideoTexture);wt(At,w);let mt;const Ot=w.mipmaps,Ct=w.isVideoTexture!==!0,Pt=zt.__version===void 0||bt===!0,jt=Ut.dataReady,ne=R(w,Mt);if(w.isDepthTexture)vt=y(w.format===bs,w.type),Pt&&(Ct?i.texStorage2D(o.TEXTURE_2D,1,vt,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,vt,Mt.width,Mt.height,0,Lt,k,null));else if(w.isDataTexture)if(Ot.length>0){Ct&&Pt&&i.texStorage2D(o.TEXTURE_2D,ne,vt,Ot[0].width,Ot[0].height);for(let Tt=0,qt=Ot.length;Tt<qt;Tt++)mt=Ot[Tt],Ct?jt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Lt,k,mt.data):i.texImage2D(o.TEXTURE_2D,Tt,vt,mt.width,mt.height,0,Lt,k,mt.data);w.generateMipmaps=!1}else Ct?(Pt&&i.texStorage2D(o.TEXTURE_2D,ne,vt,Mt.width,Mt.height),jt&&qe(w,Mt,Lt,k)):i.texImage2D(o.TEXTURE_2D,0,vt,Mt.width,Mt.height,0,Lt,k,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,vt,Ot[0].width,Ot[0].height,Mt.depth);for(let Tt=0,qt=Ot.length;Tt<qt;Tt++)if(mt=Ot[Tt],w.format!==ua)if(Lt!==null)if(Ct){if(jt)if(w.layerUpdates.size>0){const de=_x(mt.width,mt.height,w.format,w.type);for(const Vt of w.layerUpdates){const Oe=mt.data.subarray(Vt*de/mt.data.BYTES_PER_ELEMENT,(Vt+1)*de/mt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Vt,mt.width,mt.height,1,Lt,Oe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,Mt.depth,Lt,mt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,vt,mt.width,mt.height,Mt.depth,0,mt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?jt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,Mt.depth,Lt,k,mt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,vt,mt.width,mt.height,Mt.depth,0,Lt,k,mt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Pt&&i.texStorage2D(o.TEXTURE_2D,ne,vt,Ot[0].width,Ot[0].height);for(let Tt=0,qt=Ot.length;Tt<qt;Tt++)mt=Ot[Tt],w.format!==ua?Lt!==null?Ct?jt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Lt,mt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,vt,mt.width,mt.height,0,mt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?jt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Lt,k,mt.data):i.texImage2D(o.TEXTURE_2D,Tt,vt,mt.width,mt.height,0,Lt,k,mt.data)}else if(w.isDataArrayTexture)if(Ct){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,vt,Mt.width,Mt.height,Mt.depth),jt)if(w.layerUpdates.size>0){const Tt=_x(Mt.width,Mt.height,w.format,w.type);for(const qt of w.layerUpdates){const de=Mt.data.subarray(qt*Tt/Mt.data.BYTES_PER_ELEMENT,(qt+1)*Tt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,Mt.width,Mt.height,1,Lt,k,de)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,k,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,Mt.width,Mt.height,Mt.depth,0,Lt,k,Mt.data);else if(w.isData3DTexture)Ct?(Pt&&i.texStorage3D(o.TEXTURE_3D,ne,vt,Mt.width,Mt.height,Mt.depth),jt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,k,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,vt,Mt.width,Mt.height,Mt.depth,0,Lt,k,Mt.data);else if(w.isFramebufferTexture){if(Pt)if(Ct)i.texStorage2D(o.TEXTURE_2D,ne,vt,Mt.width,Mt.height);else{let Tt=Mt.width,qt=Mt.height;for(let de=0;de<ne;de++)i.texImage2D(o.TEXTURE_2D,de,vt,Tt,qt,0,Lt,k,null),Tt>>=1,qt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),Mt.parentNode!==Tt){Tt.appendChild(Mt),m.add(w),Tt.onpaint=qt=>{const de=qt.changedElements;for(const Vt of m)de.includes(Vt.image)&&(Vt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Mt);else{const de=o.RGBA,Vt=o.RGBA,Oe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,de,Vt,Oe,Mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Ct&&Pt){const Tt=re(Ot[0]);i.texStorage2D(o.TEXTURE_2D,ne,vt,Tt.width,Tt.height)}for(let Tt=0,qt=Ot.length;Tt<qt;Tt++)mt=Ot[Tt],Ct?jt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Lt,k,mt):i.texImage2D(o.TEXTURE_2D,Tt,vt,Lt,k,mt);w.generateMipmaps=!1}else if(Ct){if(Pt){const Tt=re(Mt);i.texStorage2D(o.TEXTURE_2D,ne,vt,Tt.width,Tt.height)}jt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,k,Mt)}else i.texImage2D(o.TEXTURE_2D,0,vt,Lt,k,Mt);N(w)&&w.mipmapsAutoUpdate===!0&&A(At),zt.__version=Ut.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function be(z,w,rt){if(w.image.length!==6)return;const At=ce(z,w),bt=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+rt);const Ut=s.get(bt);if(bt.version!==Ut.__version||At===!0){i.activeTexture(o.TEXTURE0+rt);const zt=we.getPrimaries(we.workingColorSpace),dt=w.colorSpace===ys?null:we.getPrimaries(w.colorSpace),Mt=w.colorSpace===ys||zt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let Vt=0;Vt<6;Vt++)!Lt&&!k?vt[Vt]=T(w.image[Vt],!0,l.maxCubemapSize):vt[Vt]=k?w.image[Vt].image:w.image[Vt],vt[Vt]=ee(w,vt[Vt]);const mt=vt[0],Ot=u.convert(w.format,w.colorSpace),Ct=u.convert(w.type);let Pt=O(w.internalFormat,Ot,Ct,w.normalized,w.colorSpace);const jt=w.isVideoTexture!==!0,ne=Ut.__version===void 0||At===!0,Tt=bt.dataReady;let qt=R(w,mt);wt(o.TEXTURE_CUBE_MAP,w);let de;if(w.isDepthTexture){if(Pt=y(w.format===bs,w.type),ne)if(jt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,mt.width,mt.height);else for(let Vt=0;Vt<6;Vt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,mt.width,mt.height,0,Ot,Ct,null)}else if(Lt){jt&&ne&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,mt.width,mt.height);for(let Vt=0;Vt<6;Vt++){de=vt[Vt].mipmaps;for(let Oe=0;Oe<de.length;Oe++){const an=de[Oe];w.format!==ua?Ot!==null?jt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,0,0,an.width,an.height,Ot,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,Pt,an.width,an.height,0,an.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,0,0,an.width,an.height,Ot,Ct,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe,Pt,an.width,an.height,0,Ot,Ct,an.data)}}}else{if(de=w.mipmaps,jt&&ne){de.length>0&&qt++;const Vt=re(vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(k){jt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,vt[Vt].width,vt[Vt].height,Ot,Ct,vt[Vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,vt[Vt].width,vt[Vt].height,0,Ot,Ct,vt[Vt].data);for(let Oe=0;Oe<de.length;Oe++){const li=de[Oe].image[Vt].image;jt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,0,0,li.width,li.height,Ot,Ct,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,Pt,li.width,li.height,0,Ot,Ct,li.data)}}else{jt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ot,Ct,vt[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,Ot,Ct,vt[Vt]);for(let Oe=0;Oe<de.length;Oe++){const an=de[Oe];jt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,0,0,Ot,Ct,an.image[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Oe+1,Pt,Ot,Ct,an.image[Vt])}}}N(w)&&w.mipmapsAutoUpdate===!0&&A(o.TEXTURE_CUBE_MAP),Ut.__version=bt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function ie(z,w,rt,At,bt,Ut){const zt=u.convert(rt.format,rt.colorSpace),dt=u.convert(rt.type),Mt=O(rt.internalFormat,zt,dt,rt.normalized,rt.colorSpace),Lt=s.get(w),k=s.get(rt);if(k.__renderTarget=w,!Lt.__hasExternalTextures){const vt=Math.max(1,w.width>>Ut),mt=Math.max(1,w.height>>Ut);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,Ut,Mt,vt,mt,w.depth,0,zt,dt,null):i.texImage2D(bt,Ut,Mt,vt,mt,0,zt,dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Ft(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,bt,k.__webglTexture,0,Ye(w)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,At,bt,k.__webglTexture,Ut),i.bindFramebuffer(o.FRAMEBUFFER,null)}function pn(z,w,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,z),w.depthBuffer){const At=w.depthTexture,bt=At&&At.isDepthTexture?At.type:null,Ut=y(w.stencilBuffer,bt),zt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ft(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(w),Ut,w.width,w.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(w),Ut,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ut,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,zt,o.RENDERBUFFER,z)}else{const At=w.textures;for(let bt=0;bt<At.length;bt++){const Ut=At[bt],zt=u.convert(Ut.format,Ut.colorSpace),dt=u.convert(Ut.type),Mt=O(Ut.internalFormat,zt,dt,Ut.normalized,Ut.colorSpace);Ft(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(w),Mt,w.width,w.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(w),Mt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function en(z,w,rt){const At=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const bt=s.get(w.depthTexture);bt.__renderTarget=w;const Ut=At?w.depthTexture.image[0]:w.depthTexture.image;(!bt.__webglTexture||Ut.width!==w.width||Ut.height!==w.height)&&(Ut.width=w.width,Ut.height=w.height,w.depthTexture.needsUpdate=!0),At?gt(w.depthTexture,0):Q(w.depthTexture,0);const zt=bt.__webglTexture,dt=Ye(w),Mt=At?o.TEXTURE_CUBE_MAP_POSITIVE_X+rt:o.TEXTURE_2D,Lt=w.depthTexture.format===bs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(w.depthTexture.format===Rs)Ft(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Lt,Mt,zt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Lt,Mt,zt,0);else if(w.depthTexture.format===bs)Ft(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Lt,Mt,zt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Lt,Mt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(z){const w=s.get(z),rt=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){const At=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),At){const bt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,At.removeEventListener("dispose",bt)};At.addEventListener("dispose",bt),w.__depthDisposeCallback=bt}w.__boundDepthTexture=At}if(z.depthTexture&&!w.__autoAllocateDepthBuffer)if(rt)for(let At=0;At<6;At++)en(w.__webglFramebuffer[At],z,At);else z.texture.mipmaps.length>0?en(w.__webglFramebuffer[0],z,0):en(w.__webglFramebuffer,z,0);else if(rt){w.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[At]),w.__webglDepthbuffer[At]===void 0)w.__webglDepthbuffer[At]=o.createRenderbuffer(),pn(w.__webglDepthbuffer[At],z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer[At];o.bindRenderbuffer(o.RENDERBUFFER,Ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Ut)}}else if(z.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),pn(w.__webglDepthbuffer,z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Ut)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Un(z,w,rt){const At=s.get(z);w!==void 0&&ie(At.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&mn(z)}function Ln(z){const w=z.texture,rt=s.get(z),At=s.get(w);z.addEventListener("dispose",W),B(z);const bt=z.textures,Ut=z.isWebGLCubeRenderTarget===!0,zt=bt.length>1;if(zt||(At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture()),At.__version=w.version,h.memory.textures++),Ut){rt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0){rt.__webglFramebuffer[dt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)rt.__webglFramebuffer[dt][Mt]=o.createFramebuffer()}else rt.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(w.mipmaps.length>0){rt.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)rt.__webglFramebuffer[dt]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(zt)for(let dt=0,Mt=bt.length;dt<Mt;dt++){const Lt=s.get(bt[dt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Ft(z)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let dt=0;dt<bt.length;dt++){const Mt=bt[dt];rt.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[dt]);const Lt=u.convert(Mt.format,Mt.colorSpace),k=u.convert(Mt.type),vt=O(Mt.internalFormat,Lt,k,Mt.normalized,Mt.colorSpace,z.isXRRenderTarget===!0),mt=Ye(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,vt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,rt.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),pn(rt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ut){i.bindTexture(o.TEXTURE_CUBE_MAP,At.__webglTexture),wt(o.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ie(rt.__webglFramebuffer[dt][Mt],z,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Mt);else ie(rt.__webglFramebuffer[dt],z,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);N(w)?A(o.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(zt){for(let dt=0,Mt=bt.length;dt<Mt;dt++){const Lt=bt[dt],k=s.get(Lt);let vt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(vt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,k.__webglTexture),wt(vt,Lt),ie(rt.__webglFramebuffer,z,Lt,o.COLOR_ATTACHMENT0+dt,vt,0),N(Lt)&&A(vt)}i.unbindTexture()}else{let dt=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(dt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(dt,At.__webglTexture),wt(dt,w),w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ie(rt.__webglFramebuffer[Mt],z,w,o.COLOR_ATTACHMENT0,dt,Mt);else ie(rt.__webglFramebuffer,z,w,o.COLOR_ATTACHMENT0,dt,0);N(w)?A(dt):w.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}z.depthBuffer&&mn(z)}function K(z){const w=z.textures;for(let rt=0,At=w.length;rt<At;rt++){const bt=w[rt];if(N(bt)&&bt.mipmapsAutoUpdate===!0){const Ut=L(z),zt=s.get(bt).__webglTexture;i.bindTexture(Ut,zt),A(Ut),i.unbindTexture()}}}const kn=[];function Fe(z){if(z.samples>0){if(Ft(z)===!1){const w=z.textures,rt=z.width,At=z.height;let bt=o.COLOR_BUFFER_BIT;const Ut=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,zt=s.get(z),dt=w.length>1;if(dt)for(let Lt=0;Lt<w.length;Lt++)i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const k=s.get(w[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,k,0)}o.blitFramebuffer(0,0,rt,At,0,0,rt,At,bt,o.NEAREST),g===!0&&(kn.length=0,kn.push(o.COLOR_ATTACHMENT0+Lt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&kn.push(Ut),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,kn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Lt=0;Lt<w.length;Lt++){i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const k=s.get(w[Lt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,k,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&g){const w=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function Ye(z){return Math.min(l.maxSamples,z.samples)}function Ft(z){const w=s.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(z){const w=h.render.frame;_.get(z)!==w&&(_.set(z,w),z.update())}function ee(z,w){const rt=z.colorSpace,At=z.format,bt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||rt!==qu&&rt!==ys&&(we.getTransfer(rt)===Xe?(At!==ua||bt!==xi)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",rt)),w}function re(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(p.width=z.naturalWidth||z.width,p.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(p.width=z.displayWidth,p.height=z.displayHeight):(p.width=z.width,p.height=z.height),p}this.allocateTextureUnit=Jt,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=It,this.setTexture2D=Q,this.setTexture2DArray=at,this.setTexture3D=pt,this.setTextureCube=gt,this.rebindTextures=Un,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ft,this.dispose=F}function H3(o,t){function i(s,l=ys){let u;const h=we.getTransfer(l);if(s===xi)return o.UNSIGNED_BYTE;if(s===nm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===im)return o.UNSIGNED_SHORT_5_5_5_1;if(s===aM)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===sM)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===nM)return o.BYTE;if(s===iM)return o.SHORT;if(s===Fl)return o.UNSIGNED_SHORT;if(s===em)return o.INT;if(s===ha)return o.UNSIGNED_INT;if(s===Yi)return o.FLOAT;if(s===da)return o.HALF_FLOAT;if(s===rM)return o.ALPHA;if(s===oM)return o.RGB;if(s===ua)return o.RGBA;if(s===Rs)return o.DEPTH_COMPONENT;if(s===bs)return o.DEPTH_STENCIL;if(s===am)return o.RED;if(s===sm)return o.RED_INTEGER;if(s===sr)return o.RG;if(s===rm)return o.RG_INTEGER;if(s===om)return o.RGBA_INTEGER;if(s===Bu||s===Fu||s===Hu||s===Gu)if(h===Xe)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Bu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Fu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Gu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Bu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Fu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Gu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===pp||s===mp||s===gp||s===_p)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===pp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===mp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===gp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_p)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vp||s===xp||s===Mp||s===Sp||s===yp||s===ku||s===Ep)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===vp||s===xp)return h===Xe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Mp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Sp)return u.COMPRESSED_R11_EAC;if(s===yp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===ku)return u.COMPRESSED_RG11_EAC;if(s===Ep)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===bp||s===Tp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===Ip||s===zp)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===bp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Rp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Cp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===wp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Np)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Up)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Lp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Op)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Pp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ip)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Bp||s===Fp||s===Hp)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Bp)return h===Xe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Gp||s===Vp||s===Xu||s===kp)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Gp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Vp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xu)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const G3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V3=`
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

}`;class k3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new SM(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new rr({vertexShader:G3,fragmentShader:V3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Be(new yo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X3 extends or{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",g=1,p=null,_=null,m=null,M=null,E=null,b=null;const C=typeof XRWebGLBinding<"u",x=new k3,v={},T=i.getContextAttributes();let N=null,A=null;const L=[],O=[],y=new ge;let R=null,B=null;const I=new Ui;I.viewport=new cn;const V=new Ui;V.viewport=new cn;const W=[I,V],it=new eb;let G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let Q=L[P];return Q===void 0&&(Q=new Gd,L[P]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(P){let Q=L[P];return Q===void 0&&(Q=new Gd,L[P]=Q),Q.getGripSpace()},this.getHand=function(P){let Q=L[P];return Q===void 0&&(Q=new Gd,L[P]=Q),Q.getHandSpace()};function q(P){const Q=O.indexOf(P.inputSource);if(Q===-1)return;const at=L[Q];at!==void 0&&(at.update(P.inputSource,P.frame,p||h),at.dispatchEvent({type:P.type,data:P.inputSource}))}function X(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",st);for(let P=0;P<L.length;P++){const Q=O[P];Q!==null&&(O[P]=null,L[P].disconnect(Q))}G=null,F=null,x.reset();for(const P in v)delete v[P];if(t.setRenderTarget(N),E=null,M=null,m=null,l=null,A=null,Jt.stop(),s.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),B!==null){const P=B.camera;P.fov=B.fov,P.zoom=B.zoom,P.updateProjectionMatrix(),B=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){u=P,s.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){d=P,s.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(P){p=P},this.getBaseLayer=function(){return M!==null?M:E},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(P){if(l=P,l!==null){if(N=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",X),l.addEventListener("inputsourceschange",st),T.xrCompatible!==!0&&await i.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,pt=null,gt=null;T.depth&&(gt=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,at=T.stencil?bs:Rs,pt=T.stencil?Mo:ha);const Rt={colorFormat:i.RGBA8,depthFormat:gt,scaleFactor:u};m=this.getBinding(),M=m.createProjectionLayer(Rt),l.updateRenderState({layers:[M]}),t.setPixelRatio(1),t.setSize(M.textureWidth,M.textureHeight,!1),A=new fa(M.textureWidth,M.textureHeight,{format:ua,type:xi,depthTexture:new So(M.textureWidth,M.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}else{const at={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,at),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),A=new fa(E.framebufferWidth,E.framebufferHeight,{format:ua,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),Jt.setContext(l),Jt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(P){for(let Q=0;Q<P.removed.length;Q++){const at=P.removed[Q],pt=O.indexOf(at);pt>=0&&(O[pt]=null,L[pt].disconnect(at))}for(let Q=0;Q<P.added.length;Q++){const at=P.added[Q];let pt=O.indexOf(at);if(pt===-1){for(let Rt=0;Rt<L.length;Rt++)if(Rt>=O.length){O.push(at),pt=Rt;break}else if(O[Rt]===null){O[Rt]=at,pt=Rt;break}if(pt===-1)break}const gt=L[pt];gt&&gt.connect(at)}}function et(P,Q){Q===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(Q.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(l===null)return;let Q=P.near,at=P.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(at=x.depthFar)),it.near=V.near=I.near=Q,it.far=V.far=I.far=at,(G!==it.near||F!==it.far)&&(l.updateRenderState({depthNear:it.near,depthFar:it.far}),G=it.near,F=it.far),it.layers.mask=P.layers.mask|6,I.layers.mask=it.layers.mask&-5,V.layers.mask=it.layers.mask&-3;const pt=P.parent,gt=it.cameras;et(it,pt);for(let Rt=0;Rt<gt.length;Rt++)et(gt[Rt],pt);it.projectionMatrix.copy(I.projectionMatrix),it.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&P.isPerspectiveCamera&&(B={camera:P,fov:P.fov,zoom:P.zoom}),ut(P,it,pt)};function ut(P,Q,at){at===null?P.matrix.copy(Q.matrixWorld):(P.matrix.copy(at.matrixWorld),P.matrix.invert(),P.matrix.multiply(Q.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Xp*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(M===null&&E===null))return g},this.setFoveation=function(P){g=P,M!==null&&(M.fixedFoveation=P),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=P)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(it)},this.getCameraTexture=function(P){return v[P]};let xt=null;function It(P,Q){if(_=Q.getViewerPose(p||h),b=Q,_!==null){const at=_.views;E!==null&&(t.setRenderTargetFramebuffer(A,E.framebuffer),t.setRenderTarget(A));let pt=!1;at.length!==it.cameras.length&&(it.cameras.length=0,pt=!0);for(let yt=0;yt<at.length;yt++){const wt=at[yt];let ce=null;if(E!==null)ce=E.getViewport(wt);else{const qe=m.getViewSubImage(M,wt);ce=qe.viewport,yt===0&&(t.setRenderTargetTextures(A,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(A))}let $t=W[yt];$t===void 0&&($t=new Ui,$t.layers.enable(yt),$t.viewport=new cn,W[yt]=$t),$t.matrix.fromArray(wt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(wt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ce.x,ce.y,ce.width,ce.height),yt===0&&(it.matrix.copy($t.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),pt===!0&&it.cameras.push($t)}const gt=l.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){m=s.getBinding();const yt=m.getDepthInformation(at[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,l.renderState)}if(gt&&gt.includes("camera-access")&&C){t.state.unbindTexture(),m=s.getBinding();for(let yt=0;yt<at.length;yt++){const wt=at[yt].camera;if(wt){let ce=v[wt];ce||(ce=new SM,v[wt]=ce);const $t=m.getCameraImage(wt);ce.sourceTexture=$t}}}}for(let at=0;at<L.length;at++){const pt=O[at],gt=L[at];pt!==null&&gt!==void 0&&gt.update(pt,Q,p||h)}xt&&xt(P,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),b=null}const Jt=new AM;Jt.setAnimationLoop(It),this.setAnimationLoop=function(P){xt=P},this.dispose=function(){}}}const W3=new We,IM=new he;IM.set(-1,0,0,0,1,0,0,0,1);function q3(o,t){function i(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function s(x,v){v.color.getRGB(x.fogColor.value,yM(o)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function l(x,v,T,N,A){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?u(x,v):v.isMeshLambertMaterial?(u(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(u(x,v),m(x,v)):v.isMeshPhongMaterial?(u(x,v),_(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(u(x,v),M(x,v),v.isMeshPhysicalMaterial&&E(x,v,A)):v.isMeshMatcapMaterial?(u(x,v),b(x,v)):v.isMeshDepthMaterial?u(x,v):v.isMeshDistanceMaterial?(u(x,v),C(x,v)):v.isMeshNormalMaterial?u(x,v):v.isLineBasicMaterial?(h(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?g(x,v,T,N):v.isSpriteMaterial?p(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function u(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,i(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,i(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,i(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===ti&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,i(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===ti&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,i(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,i(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const T=t.get(v),N=T.envMap,A=T.envMapRotation;N&&(x.envMap.value=N,x.envMapRotation.value.setFromMatrix4(W3.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(IM),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,x.aoMapTransform))}function h(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,i(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function g(x,v,T,N){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*T,x.scale.value=N*.5,v.map&&(x.map.value=v.map,i(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,i(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function p(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,i(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,i(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function _(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function m(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function M(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function E(x,v,T){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,i(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ti&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,v){v.matcap&&(x.matcap.value=v.matcap)}function C(x,v){const T=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Y3(o,t,i,s){let l={},u={};function h(T,N){const A=N.program;s.uniformBlockBinding(T,A,l[T.id])}function d(T,N){let A=l[T.id];A===void 0&&(b(T),A=g(T),l[T.id]=A,T.addEventListener("dispose",x));const L=N.program;s.updateUBOMapping(T,L);const O=t.render.frame;u[T.id]!==O&&(p(T),u[T.id]=O)}function g(T){const N=o.createBuffer(),A=T.__size,L=T.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,A,L),o.bindBuffer(o.UNIFORM_BUFFER,null),N}function p(T){const N=l[T.id],A=T.uniforms,L=T.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let O=0,y=A.length;O<y;O++){const R=A[O];if(Array.isArray(R))for(let B=0,I=R.length;B<I;B++)_(R[B],O,B,L);else _(R,O,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(T,N,A,L){if(M(T,N,A,L)===!0){const O=T.__offset,y=T.value;if(Array.isArray(y)){let R=0;for(let B=0;B<y.length;B++){const I=y[B],V=C(I,!0);m(I,T.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,T.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,T.__data)}}function m(T,N,A){typeof T=="number"||typeof T=="boolean"?N[A]=T:T.isMatrix3?(N[A]=T.elements[0],N[A+1]=T.elements[1],N[A+2]=T.elements[2],N[A+3]=0,N[A+4]=T.elements[3],N[A+5]=T.elements[4],N[A+6]=T.elements[5],N[A+7]=0,N[A+8]=T.elements[6],N[A+9]=T.elements[7],N[A+10]=T.elements[8],N[A+11]=0):ArrayBuffer.isView(T)?N.set(T.subarray(0,N.length-A),A):T.toArray(N,A)}function M(T,N,A,L){const O=T.value,y=N+"_"+A;if(Array.isArray(O)){L[y]===void 0&&(L[y]=[]);const R=L[y];let B=!1;for(let I=0;I<O.length;I++)E(O[I],R,I)===!0&&(B=!0);return B}return E(O,L,y)}function E(T,N,A){if(N[A]===void 0)return typeof T=="number"||typeof T=="boolean"?N[A]=T:ArrayBuffer.isView(T)?N[A]=T.slice():N[A]=T.clone(),!0;{const L=N[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return N[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(L.equals(T)===!1)return L.copy(T),!0}}return!1}function b(T){const N=T.uniforms;let A=0;const L=16;for(let y=0,R=N.length;y<R;y++){const B=Array.isArray(N[y])?N[y]:[N[y]];for(let I=0,V=B.length;I<V;I++){const W=B[I],it=Array.isArray(W.value)?W.value:[W.value],G=Array.isArray(N[y])||Array.isArray(W.value);let F=A;for(let X=0,st=it.length;X<st;X++){const et=it[X],ut=C(et,G),xt=A%L,It=xt%ut.boundary,Jt=xt+It;A+=It,Jt!==0&&L-Jt<ut.storage&&(A+=L-Jt),X===0&&(F=A),A+=ut.storage}const q=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new q((A-F)/Float32Array.BYTES_PER_ELEMENT),W.__offset=F}}const O=A%L;return O>0&&(A+=L-O),T.__size=A,T.__cache={},this}function C(T,N){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",T),N===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function x(T){const N=T.target;N.removeEventListener("dispose",x),o.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function v(){for(const T in l)o.deleteBuffer(l[T]);l={},u={}}return{bind:h,update:d,dispose:v}}const Z3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let la=null;function K3(){return la===null&&(la=new _M(Z3,16,16,sr,da),la.name="DFG_LUT",la.minFilter=oi,la.magFilter=oi,la.wrapS=Pa,la.wrapT=Pa,la.generateMipmaps=!1,la.needsUpdate=!0),la}class Q3{constructor(t={}){const{canvas:i=hE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:M=!1,outputBufferType:E=xi}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const C=E,x=new Set([om,rm,sm]),v=new Set([xi,ha,Fl,Mo,nm,im]),T=new Uint32Array(4),N=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]};let L=null,O=null;const y=[],R=[];let B=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ia,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let V=!1,W=null,it=null,G=null,F=null;this._outputColorSpace=$n;let q=0,X=0,st=null,et=-1,ut=null;const xt=new cn,It=new cn;let Jt=null;const P=new le(0);let Q=0,at=i.width,pt=i.height,gt=1,Rt=null,Wt=null;const yt=new cn(0,0,at,pt),wt=new cn(0,0,at,pt);let ce=!1;const $t=new Vl,qe=new hm;let De=!1,be=!1;const ie=new We,pn=new $,en=new cn,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Ln(){return st===null?gt:1}let K=s;function kn(U,Y){return i.getContext(U,Y)}let Fe,Ye,Ft,Ze,ee,re,z,w,rt,At,bt,Ut,zt,dt,Mt,Lt,k,vt,mt,Ot,Ct,Pt,jt;try{const U={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Jp}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",de,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),K===null){const Y="webgl2";if(K=kn(Y,U),K===null)throw kn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(U){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),Le("WebGLRenderer: "+U.message),U}function ne(){Fe=new $A(K),Fe.init(),Ct=new H3(K,Fe),Ye=new VA(K,Fe,t,Ct),Ft=new B3(K,Fe),Ye.reversedDepthBuffer&&M&&Ft.buffers.depth.setReversed(!0),it=K.createFramebuffer(),G=K.createFramebuffer(),F=K.createFramebuffer(),Ze=new n2(K),ee=new b3,re=new F3(K,Fe,Ft,ee,Ye,Ct,Ze),z=new JA(I),w=new ab(K),Pt=new HA(K,w),rt=new t2(K,w,Ze,Pt),At=new a2(K,rt,w,Pt,Ze),vt=new i2(K,Ye,re),Mt=new kA(ee),bt=new E3(I,z,Fe,Ye,Pt,Mt),Ut=new q3(I,ee),zt=new A3,dt=new U3(Fe),k=new FA(I,z,Ft,At,b,g),Lt=new z3(I,At,Ye),jt=new Y3(K,Ze,Ye,Ft),mt=new GA(K,Fe,Ze),Ot=new e2(K,Fe,Ze),Ze.programs=bt.programs,I.capabilities=Ye,I.extensions=Fe,I.properties=ee,I.renderLists=zt,I.shadowMap=Lt,I.state=Ft,I.info=Ze}C!==xi&&(B=new r2(C,i.width,i.height,d,l,u));const Tt=new X3(I,K);this.xr=Tt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const U=Fe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Fe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(U){U!==void 0&&(gt=U,this.setSize(at,pt,!1))},this.getSize=function(U){return U.set(at,pt)},this.setSize=function(U,Y,ht=!0){if(Tt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}at=U,pt=Y,i.width=Math.floor(U*gt),i.height=Math.floor(Y*gt),ht===!0&&(i.style.width=U+"px",i.style.height=Y+"px"),B!==null&&B.setSize(i.width,i.height),this.setViewport(0,0,U,Y)},this.getDrawingBufferSize=function(U){return U.set(at*gt,pt*gt).floor()},this.setDrawingBufferSize=function(U,Y,ht){at=U,pt=Y,gt=ht,i.width=Math.floor(U*ht),i.height=Math.floor(Y*ht),this.setViewport(0,0,U,Y)},this.setEffects=function(U){if(C===xi){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Y=0;Y<U.length;Y++)if(U[Y].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(xt)},this.getViewport=function(U){return U.copy(yt)},this.setViewport=function(U,Y,ht,ot){U.isVector4?yt.set(U.x,U.y,U.z,U.w):yt.set(U,Y,ht,ot),Ft.viewport(xt.copy(yt).multiplyScalar(Ln()).round())},this.getScissor=function(U){return U.copy(wt)},this.setScissor=function(U,Y,ht,ot){U.isVector4?wt.set(U.x,U.y,U.z,U.w):wt.set(U,Y,ht,ot),Ft.scissor(It.copy(wt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(U){Ft.setScissorTest(ce=U)},this.setOpaqueSort=function(U){Rt=U},this.setTransparentSort=function(U){Wt=U},this.getClearColor=function(U){return U.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(U=!0,Y=!0,ht=!0){let ot=0;if(U){let lt=!1;if(st!==null){const Dt=st.texture.format;lt=x.has(Dt)}if(lt){const Dt=st.texture.type,Xt=v.has(Dt),Nt=k.getClearColor(),Ht=k.getClearAlpha(),Zt=Nt.r,ae=Nt.g,pe=Nt.b;Xt?(T[0]=Zt,T[1]=ae,T[2]=pe,T[3]=Ht,K.clearBufferuiv(K.COLOR,0,T)):(N[0]=Zt,N[1]=ae,N[2]=pe,N[3]=Ht,K.clearBufferiv(K.COLOR,0,N))}else ot|=K.COLOR_BUFFER_BIT}Y&&(ot|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(ot|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&K.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),W=U},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),k.dispose(),zt.dispose(),dt.dispose(),re.dispose(),ee.dispose(),z.dispose(),At.dispose(),rt.dispose(),Pt.dispose(),jt.dispose(),bt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Fa),Tt.removeEventListener("sessionend",wo),pa.stop()};function qt(U){U.preventDefault(),kv("WebGLRenderer: Context Lost."),V=!0}function de(){kv("WebGLRenderer: Context Restored."),V=!1;const U=Ze.autoReset,Y=Lt.enabled,ht=Lt.autoUpdate,ot=Lt.needsUpdate,lt=Lt.type;ne(),Ze.autoReset=U,Lt.enabled=Y,Lt.autoUpdate=ht,Lt.needsUpdate=ot,Lt.type=lt}function Vt(U){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Oe(U){const Y=U.target;Y.removeEventListener("dispose",Oe),an(Y)}function an(U){li(U),ee.remove(U)}function li(U){const Y=ee.get(U).programs;Y!==void 0&&(Y.forEach(function(ht){bt.releaseProgram(ht)}),U.isShaderMaterial&&bt.releaseShaderCache(U))}this.renderBufferDirect=function(U,Y,ht,ot,lt,Dt){Y===null&&(Y=mn);const Xt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Nt=ql(U,Y,ht,ot,lt);Ft.setMaterial(ot,Xt);let Ht=ht.index,Zt=1;if(ot.wireframe===!0){if(Ht=rt.getWireframeAttribute(ht),Ht===void 0)return;Zt=2}const ae=ht.drawRange,pe=ht.attributes.position;let Bt=ae.start*Zt,Me=(ae.start+ae.count)*Zt;Dt!==null&&(Bt=Math.max(Bt,Dt.start*Zt),Me=Math.min(Me,(Dt.start+Dt.count)*Zt)),Ht!==null?(Bt=Math.max(Bt,0),Me=Math.min(Me,Ht.count)):pe!=null&&(Bt=Math.max(Bt,0),Me=Math.min(Me,pe.count));const sn=Me-Bt;if(sn<0||sn===1/0)return;Pt.setup(lt,ot,Nt,ht,Ht);let He,Ce=mt;if(Ht!==null&&(He=w.get(Ht),Ce=Ot,Ce.setIndex(He)),lt.isMesh)ot.wireframe===!0?(Ft.setLineWidth(ot.wireframeLinewidth*Ln()),Ce.setMode(K.LINES)):Ce.setMode(K.TRIANGLES);else if(lt.isLine){let rn=ot.linewidth;rn===void 0&&(rn=1),Ft.setLineWidth(rn*Ln()),lt.isLineSegments?Ce.setMode(K.LINES):lt.isLineLoop?Ce.setMode(K.LINE_LOOP):Ce.setMode(K.LINE_STRIP)}else lt.isPoints?Ce.setMode(K.POINTS):lt.isSprite&&Ce.setMode(K.TRIANGLES);if(lt.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const rn=lt._multiDrawStarts,Kt=lt._multiDrawCounts,Rn=lt._multiDrawCount,Ne=Ht?w.get(Ht).bytesPerElement:1,ma=ee.get(ot).currentProgram.getUniforms();for(let oe=0;oe<Rn;oe++)ma.setValue(K,"_gl_DrawID",oe),Ce.render(rn[oe]/Ne,Kt[oe])}else if(lt.isInstancedMesh)Ce.renderInstances(Bt,sn,lt.count);else if(ht.isInstancedBufferGeometry){const rn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Kt=Math.min(ht.instanceCount,rn);Ce.renderInstances(Bt,sn,Kt)}else Ce.render(Bt,sn)};function Ds(U,Y,ht,ot){W!==null&&U.isNodeMaterial&&W.setObject(ot,U),De===!0&&Mt.setState(U,ht,!1),U.transparent===!0&&U.side===qi&&U.forceSinglePass===!1?(U.side=ti,U.needsUpdate=!0,Ga(U,Y,ot),U.side=Ba,U.needsUpdate=!0,Ga(U,Y,ot),U.side=qi):Ga(U,Y,ot)}this.compile=function(U,Y,ht=null){ht===null&&(ht=U),W!==null&&W.renderStart(U,Y,ht),O=dt.get(ht),O.init(Y),R.push(O),ht.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(O.pushLight(lt),lt.castShadow&&O.pushShadow(lt))}),U!==ht&&U.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(O.pushLight(lt),lt.castShadow&&O.pushShadow(lt))}),O.setupLights(),W!==null&&W.updateLights(O.state.lightsArray),be=this.localClippingEnabled,De=Mt.init(this.clippingPlanes,be),De===!0&&Mt.setGlobalState(this.clippingPlanes,Y),W!==null&&Lt.render(O.state.shadowsArray,ht,Y);const ot=new Set;return U.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const Dt=lt.material;if(Dt)if(Array.isArray(Dt))for(let Xt=0;Xt<Dt.length;Xt++){const Nt=Dt[Xt];Ds(Nt,ht,Y,lt),ot.add(Nt)}else Ds(Dt,ht,Y,lt),ot.add(Dt)}),O=R.pop(),W!==null&&W.renderEnd(),ot},this.compileAsync=function(U,Y,ht=null){const ot=this.compile(U,Y,ht);return new Promise(lt=>{function Dt(){if(ot.forEach(function(Xt){const Ht=ee.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&ot.delete(Xt)}),ot.size===0){lt(U);return}setTimeout(Dt,10)}Fe.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Oi=null;function cr(U){Oi&&Oi(U)}function Fa(){pa.stop()}function wo(){pa.start()}const pa=new AM;pa.setAnimationLoop(cr),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(U){Oi=U,Tt.setAnimationLoop(U),U===null?pa.stop():pa.start()},Tt.addEventListener("sessionstart",Fa),Tt.addEventListener("sessionend",wo),this.render=function(U,Y){if(Y!==void 0&&Y.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;W!==null&&W.renderStart(U,Y);const ht=Tt.enabled===!0&&Tt.isPresenting===!0,ot=B!==null&&(st===null||ht)&&B.begin(I,st);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Y),Y=Tt.getCamera()),U.isScene===!0&&U.onBeforeRender(I,U,Y,st),O=dt.get(U,R.length),O.init(Y),O.state.textureUnits=re.getTextureUnits(),R.push(O),ie.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?qe.setFromArrayCamera(Y):$t.setFromProjectionMatrix(ie,Zi,Y.reversedDepth),be=this.localClippingEnabled,De=Mt.init(this.clippingPlanes,be),L=zt.get(U,y.length),L.init(),y.push(L),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=I.xr.getDepthSensingMesh();Xt!==null&&ur(Xt,Y,-1/0,I.sortObjects)}ur(U,Y,0,I.sortObjects),L.finish(),W!==null&&W.updateLights(O.state.lightsArray),I.sortObjects===!0&&L.sort(Rt,Wt),Un=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Un&&k.addToRenderList(L,U),this.info.autoReset===!0&&this.info.reset(),De===!0&&Mt.beginShadows();const lt=O.state.shadowsArray;if(Lt.render(lt,U,Y),De===!0&&Mt.endShadows(),(ot&&B.hasRenderPass())===!1){const Xt=L.opaque,Nt=L.transmissive;if(O.setupLights(),Y.isArrayCamera){const Ht=Y.cameras;if(Nt.length>0)for(let Zt=0,ae=Ht.length;Zt<ae;Zt++){const pe=Ht[Zt];Ha(Xt,Nt,U,pe)}Un&&k.render(U);for(let Zt=0,ae=Ht.length;Zt<ae;Zt++){const pe=Ht[Zt];fr(L,U,pe,pe.viewport)}}else Nt.length>0&&Ha(Xt,Nt,U,Y),Un&&k.render(U),fr(L,U,Y)}st!==null&&X===0&&(re.updateMultisampleRenderTarget(st),re.updateRenderTargetMipmap(st)),ot&&B.end(I),U.isScene===!0&&U.onAfterRender(I,U,Y),Pt.resetDefaultState(),et=-1,ut=null,R.pop(),R.length>0?(O=R[R.length-1],re.setTextureUnits(O.state.textureUnits),De===!0&&Mt.setGlobalState(I.clippingPlanes,O.state.camera)):O=null,y.pop(),y.length>0?L=y[y.length-1]:L=null,W!==null&&W.renderEnd()};function ur(U,Y,ht,ot){if(U.visible===!1)return;if(U.layers.test(Y.layers)){if(U.isGroup)ht=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Y);else if(U.isLight)O.pushLight(U),U.castShadow&&O.pushShadow(U);else if(U.isSprite){const Xt=Y.isArrayCamera?qe:$t;if(!U.frustumCulled||U.intersectsFrustum(Xt)){ot&&en.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ie);const Nt=At.update(U),Ht=U.material;Ht.visible&&L.push(U,Nt,Ht,ht,en.z,null,Y)}}else if(U.isMesh||U.isLine||U.isPoints){const Xt=Y.isArrayCamera?qe:$t;if(!U.frustumCulled||U.intersectsFrustum(Xt)){const Nt=At.update(U),Ht=U.material;if(ot&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),en.copy(U.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),en.copy(Nt.boundingSphere.center)),en.applyMatrix4(U.matrixWorld).applyMatrix4(ie)),Array.isArray(Ht)){const Zt=Nt.groups;for(let ae=0,pe=Zt.length;ae<pe;ae++){const Bt=Zt[ae],Me=Ht[Bt.materialIndex];Me&&Me.visible&&L.push(U,Nt,Me,ht,en.z,Bt,Y)}}else Ht.visible&&L.push(U,Nt,Ht,ht,en.z,null,Y)}}}const Dt=U.children;for(let Xt=0,Nt=Dt.length;Xt<Nt;Xt++)ur(Dt[Xt],Y,ht,ot)}function fr(U,Y,ht,ot){const{opaque:lt,transmissive:Dt,transparent:Xt}=U;O.setupLightsView(ht),De===!0&&Mt.setGlobalState(I.clippingPlanes,ht),ot&&Ft.viewport(xt.copy(ot)),lt.length>0&&hr(lt,Y,ht),Dt.length>0&&hr(Dt,Y,ht),Xt.length>0&&hr(Xt,Y,ht),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Ha(U,Y,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ot.id]===void 0){const Bt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ot.id]=new fa(1,1,{generateMipmaps:!0,type:Bt?da:xi,minFilter:Es,samples:Math.max(4,Ye.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}const Dt=O.state.transmissionRenderTarget[ot.id],Xt=ot.viewport||xt;Dt.setSize(Xt.z*I.transmissionResolutionScale,Xt.w*I.transmissionResolutionScale);const Nt=I.getRenderTarget(),Ht=I.getActiveCubeFace(),Zt=I.getActiveMipmapLevel();I.setRenderTarget(Dt),I.getClearColor(P),Q=I.getClearAlpha(),Q<1&&I.setClearColor(16777215,.5),I.clear(),Un&&k.render(ht);const ae=I.toneMapping;I.toneMapping=Ia;const pe=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),O.setupLightsView(ot),De===!0&&Mt.setGlobalState(I.clippingPlanes,ot),hr(U,ht,ot),re.updateMultisampleRenderTarget(Dt),re.updateRenderTargetMipmap(Dt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Me=0,sn=Y.length;Me<sn;Me++){const He=Y[Me],{object:Ce,geometry:rn,material:Kt,group:Rn}=He;if(Kt.side===qi&&Ce.layers.test(ot.layers)){const Ne=Kt.side;Kt.side=ti,Kt.needsUpdate=!0,Do(Ce,ht,ot,rn,Kt,Rn),Kt.side=Ne,Kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(re.updateMultisampleRenderTarget(Dt),re.updateRenderTargetMipmap(Dt))}I.setRenderTarget(Nt,Ht,Zt),I.setClearColor(P,Q),pe!==void 0&&(ot.viewport=pe),I.toneMapping=ae}function hr(U,Y,ht){const ot=Y.isScene===!0?Y.overrideMaterial:null;for(let lt=0,Dt=U.length;lt<Dt;lt++){const Xt=U[lt],{object:Nt,geometry:Ht,group:Zt}=Xt;let ae=Xt.material;ae.allowOverride===!0&&ot!==null&&(ae=ot),Nt.layers.test(ht.layers)&&Do(Nt,Y,ht,Ht,ae,Zt)}}function Do(U,Y,ht,ot,lt,Dt){W!==null&&lt.isNodeMaterial&&W.setObject(U,lt),U.onBeforeRender(I,Y,ht,ot,lt,Dt),U.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),lt.onBeforeRender(I,Y,ht,ot,U,Dt),lt.transparent===!0&&lt.side===qi&&lt.forceSinglePass===!1?(lt.side=ti,lt.needsUpdate=!0,I.renderBufferDirect(ht,Y,ot,lt,U,Dt),lt.side=Ba,lt.needsUpdate=!0,I.renderBufferDirect(ht,Y,ot,lt,U,Dt),lt.side=qi):I.renderBufferDirect(ht,Y,ot,lt,U,Dt),U.onAfterRender(I,Y,ht,ot,lt,Dt)}function No(U){let Y=0;for(const ht of U)ht.texture!==null&&Y++;return Y}function Ga(U,Y,ht){Y.isScene!==!0&&(Y=mn);const ot=ee.get(U),lt=O.state.lights,Dt=O.state.shadowsArray,Xt=lt.state.version,Nt=bt.getParameters(U,lt.state,Dt,Y,ht,O.state.lightProbeGridArray),Ht=bt.getProgramCacheKey(Nt);let Zt=ot.programs;ot.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Y.environment:null,ot.fog=Y.fog;const ae=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ot.envMap=z.get(U.envMap||ot.environment,ae),ot.envMapRotation=ot.environment!==null&&U.envMap===null?Y.environmentRotation:U.envMapRotation,Zt===void 0&&(U.addEventListener("dispose",Oe),Zt=new Map,ot.programs=Zt,ot.programVariants=new Map);let pe=Zt.get(Ht);if(pe!==void 0){if(ot.currentProgram===pe&&ot.lightsStateVersion===Xt)return Lo(U,Nt),pe}else Nt.uniforms=bt.getUniforms(U),W!==null&&U.isNodeMaterial&&W.build(U,ht,Nt),U.onBeforeCompile(Nt,I),pe=bt.acquireProgram(Nt,Ht),Zt.set(Ht,pe),ot.uniforms=Nt.uniforms;const Bt=ot.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Bt.clippingPlanes=Mt.uniform),Lo(U,Nt),ot.needsLights=yn(U),ot.lightsStateVersion=Xt,ot.needsLights&&(Bt.ambientLightColor.value=lt.state.ambient,Bt.lightProbe.value=lt.state.probe,Bt.sunLights.value=lt.state.sun,Bt.sunLightShadows.value=lt.state.sunShadow,Bt.directionalLights.value=lt.state.directional,Bt.directionalLightShadows.value=lt.state.directionalShadow,Bt.spotLights.value=lt.state.spot,Bt.spotLightShadows.value=lt.state.spotShadow,Bt.rectAreaLights.value=lt.state.rectArea,Bt.ltc_1.value=lt.state.rectAreaLTC1,Bt.ltc_2.value=lt.state.rectAreaLTC2,Bt.pointLights.value=lt.state.point,Bt.pointLightShadows.value=lt.state.pointShadow,Bt.hemisphereLights.value=lt.state.hemi,Bt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Bt.sunShadowCascade.value=lt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=lt.state.spotLightMatrix,Bt.spotLightMap.value=lt.state.spotLightMap,Bt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.numLightProbeGrids=No(O.state.lightProbeGridArray),ot.currentProgram=pe,ot.uniformsList=null,pe}function Uo(U,Y,ht,ot,lt){const Dt=ee.get(U),Xt=Dt.currentProgram.id+","+ot+","+lt;let Nt=Dt.programVariants.get(Xt);return Nt===void 0?(Nt=Ga(U,Y,ht),Dt.programVariants.set(Xt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=ot,Dt.toneMapping=lt),Nt}function dr(U){if(U.uniformsList===null){const Y=U.currentProgram.getUniforms();U.uniformsList=Vu.seqWithValue(Y.seq,U.uniforms)}return U.uniformsList}function Lo(U,Y){const ht=ee.get(U);ht.outputColorSpace=Y.outputColorSpace,ht.batching=Y.batching,ht.batchingColor=Y.batchingColor,ht.instancing=Y.instancing,ht.instancingColor=Y.instancingColor,ht.instancingMorph=Y.instancingMorph,ht.skinning=Y.skinning,ht.morphTargets=Y.morphTargets,ht.morphNormals=Y.morphNormals,ht.morphColors=Y.morphColors,ht.morphTargetsCount=Y.morphTargetsCount,ht.numClippingPlanes=Y.numClippingPlanes,ht.numIntersection=Y.numClipIntersection,ht.vertexAlphas=Y.vertexAlphas,ht.vertexTangents=Y.vertexTangents,ht.toneMapping=Y.toneMapping}function ql(U,Y,ht,ot,lt){Y.isScene!==!0&&(Y=mn),re.resetTextureUnits();const Dt=Y.fog,Xt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?Y.environment:null,Nt=st===null?I.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:we.workingColorSpace,Ht=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Zt=z.get(ot.envMap||Xt,Ht),ae=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pe=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Bt=!!ht.morphAttributes.position,Me=!!ht.morphAttributes.normal,sn=!!ht.morphAttributes.color;let He=Ia;ot.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(He=I.toneMapping);const Ce=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,rn=Ce!==void 0?Ce.length:0,Kt=ee.get(ot),Rn=O.state.lights;if(De===!0&&(be===!0||U!==ut)){const $e=U===ut&&ot.id===et;Mt.setState(ot,U,$e)}let Ne=!1,ma=!1;ot.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Rn.state.version||lt.isBatchedMesh&&Kt.batching===!1||!lt.isBatchedMesh&&Kt.batching===!0||lt.isBatchedMesh&&Kt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Kt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Kt.instancing===!1||!lt.isInstancedMesh&&Kt.instancing===!0||lt.isSkinnedMesh&&Kt.skinning===!1||!lt.isSkinnedMesh&&Kt.skinning===!0||lt.isInstancedMesh&&Kt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Kt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Kt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Kt.instancingMorph===!1&&lt.morphTexture!==null||Kt.envMap!==Zt||ot.fog===!0&&Kt.fog!==Dt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Mt.numPlanes||Kt.numIntersection!==Mt.numIntersection)||Kt.vertexAlphas!==ae||Kt.vertexTangents!==pe||Kt.morphTargets!==Bt||Kt.morphNormals!==Me||Kt.morphColors!==sn||Kt.morphTargetsCount!==rn||Kt.numLightProbeGrids!==No(O.state.lightProbeGridArray)?Ne=!0:(Kt.outputColorSpace!==Nt||Kt.toneMapping!==He)&&(ma=!0):(Ne=!0,Kt.__version=ot.version);let oe=Kt.currentProgram;(Ne===!0||ma===!0)&&(oe=ma===!0?Uo(ot,Y,lt,Nt,He):Ga(ot,Y,lt),W&&ot.isNodeMaterial&&W.onUpdateProgram(ot,oe,Kt));let Ns=!1,ci=!1,Mi=!1;const me=oe.getUniforms(),Pe=Kt.uniforms;if(Ft.useProgram(oe.program)&&(Ns=!0,ci=!0,Mi=!0),ot.id!==et&&(et=ot.id,ci=!0),Ns||ut!==U){Ft.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),me.setValue(K,"projectionMatrix",U.projectionMatrix),me.setValue(K,"viewMatrix",U.matrixWorldInverse);const un=me.map.cameraPosition;un!==void 0&&un.setValue(K,pn.setFromMatrixPosition(U.matrixWorld)),Ye.logarithmicDepthBuffer&&me.setValue(K,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&me.setValue(K,"isOrthographic",U.isOrthographicCamera===!0),ut!==U&&(ut=U,ci=!0,Mi=!0)}if(Kt.needsLights&&(Rn.state.sunShadowMap.length>0&&me.setValue(K,"sunShadowMap",Rn.state.sunShadowMap,re),Rn.state.directionalShadowMap.length>0&&me.setValue(K,"directionalShadowMap",Rn.state.directionalShadowMap,re),Rn.state.spotShadowMap.length>0&&me.setValue(K,"spotShadowMap",Rn.state.spotShadowMap,re),Rn.state.pointShadowMap.length>0&&me.setValue(K,"pointShadowMap",Rn.state.pointShadowMap,re)),lt.isSkinnedMesh){me.setOptional(K,lt,"bindMatrix"),me.setOptional(K,lt,"bindMatrixInverse");const $e=lt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),me.setValue(K,"boneTexture",$e.boneTexture,re))}lt.isBatchedMesh&&(me.setOptional(K,lt,"batchingTexture"),me.setValue(K,"batchingTexture",lt._matricesTexture,re),me.setOptional(K,lt,"batchingIdTexture"),me.setValue(K,"batchingIdTexture",lt._indirectTexture,re),me.setOptional(K,lt,"batchingColorTexture"),lt._colorsTexture!==null&&me.setValue(K,"batchingColorTexture",lt._colorsTexture,re));const ei=ht.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&vt.update(lt,ht,oe),(ci||Kt.receiveShadow!==lt.receiveShadow)&&(Kt.receiveShadow=lt.receiveShadow,me.setValue(K,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&Y.environment!==null&&(Pe.envMapIntensity.value=Y.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=K3()),ci){if(me.setValue(K,"toneMappingExposure",I.toneMappingExposure),Kt.needsLights&&Pi(Pe,Mi),Dt&&ot.fog===!0&&Ut.refreshFogUniforms(Pe,Dt),Ut.refreshMaterialUniforms(Pe,ot,gt,pt,O.state.transmissionRenderTarget[U.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const $e=A;let un=0;for(const Si of O.state.lightProbeGridArray)Si.texture!==null&&($e.textures[un]=Si.texture,$e.min[un]=Si.boundingBox.min,$e.max[un]=Si.boundingBox.max,$e.resolution[un]=Si.resolution,un++);for(const Si in $e)$e[Si].length=un;Pe.probesSH.value=$e.textures,Pe.probesMin.value=$e.min,Pe.probesMax.value=$e.max,Pe.probesResolution.value=$e.resolution}Vu.upload(K,dr(Kt),Pe,re)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Vu.upload(K,dr(Kt),Pe,re),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&me.setValue(K,"center",lt.center),me.setValue(K,"modelViewMatrix",lt.modelViewMatrix),me.setValue(K,"normalMatrix",lt.normalMatrix),me.setValue(K,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){const $e=ot.uniformsGroups;for(let un=0,Si=$e.length;un<Si;un++){const Yl=$e[un];jt.update(Yl,oe),jt.bind(Yl,oe)}}return oe}function Pi(U,Y){U.ambientLightColor.needsUpdate=Y,U.lightProbe.needsUpdate=Y,U.sunLights.needsUpdate=Y,U.sunLightShadows.needsUpdate=Y,U.directionalLights.needsUpdate=Y,U.directionalLightShadows.needsUpdate=Y,U.pointLights.needsUpdate=Y,U.pointLightShadows.needsUpdate=Y,U.spotLights.needsUpdate=Y,U.spotLightShadows.needsUpdate=Y,U.rectAreaLights.needsUpdate=Y,U.hemisphereLights.needsUpdate=Y}function yn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(U,Y,ht){const ot=ee.get(U);ot.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),ee.get(U.texture).__webglTexture=Y,ee.get(U.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Y){const ht=ee.get(U);ht.__webglFramebuffer=Y,ht.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(U,Y=0,ht=0){st=U,q=Y,X=ht;let ot=null,lt=!1,Dt=!1;if(U){const Nt=ee.get(U);if(Nt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(K.FRAMEBUFFER,Nt.__webglFramebuffer),xt.copy(U.viewport),It.copy(U.scissor),Jt=U.scissorTest,Ft.viewport(xt),Ft.scissor(It),Ft.setScissorTest(Jt),et=-1;return}else if(Nt.__webglFramebuffer===void 0)re.setupRenderTarget(U);else if(Nt.__hasExternalTextures)re.rebindTextures(U,ee.get(U.texture).__webglTexture,ee.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ae=U.depthTexture;if(Nt.__boundDepthTexture!==ae){if(ae!==null&&ee.has(ae)&&(U.width!==ae.image.width||U.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(U)}}const Ht=U.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Dt=!0);const Zt=ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Zt[Y])?ot=Zt[Y][ht]:ot=Zt[Y],lt=!0):U.samples>0&&re.useMultisampledRTT(U)===!1?ot=ee.get(U).__webglMultisampledFramebuffer:Array.isArray(Zt)?ot=Zt[ht]:ot=Zt,xt.copy(U.viewport),It.copy(U.scissor),Jt=U.scissorTest}else xt.copy(yt).multiplyScalar(gt).floor(),It.copy(wt).multiplyScalar(gt).floor(),Jt=ce;if(ht!==0&&(ot=it),Ft.bindFramebuffer(K.FRAMEBUFFER,ot)&&Ft.drawBuffers(U,ot),Ft.viewport(xt),Ft.scissor(It),Ft.setScissorTest(Jt),lt){const Nt=ee.get(U.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,ht)}else if(Dt){const Nt=Y;for(let Ht=0;Ht<U.textures.length;Ht++){const Zt=ee.get(U.textures[Ht]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ht,Zt.__webglTexture,ht,Nt)}}else if(U!==null&&ht!==0){const Nt=ee.get(U.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Nt.__webglTexture,ht)}et=-1};function On(U){const Y=ee.get(U);return(Y.__readFormat!==U.format||Y.__readType!==U.type)&&(Y.__readFormat=U.format,Y.__readType=U.type,Y.__formatReadable=Ye.textureFormatReadable(U.format),Y.__typeReadable=Ye.textureTypeReadable(U.type)),Y}this.readRenderTargetPixels=function(U,Y,ht,ot,lt,Dt,Xt,Nt=0){if(!(U&&U.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Ft.bindFramebuffer(K.FRAMEBUFFER,Ht);try{const Zt=U.textures[Nt],ae=Zt.format,pe=Zt.type;U.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);const Bt=On(Zt);if(Bt.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=U.width-ot&&ht>=0&&ht<=U.height-lt&&K.readPixels(Y,ht,ot,lt,Ct.convert(ae),Ct.convert(pe),Dt)}finally{const Zt=st!==null?ee.get(st).__webglFramebuffer:null;Ft.bindFramebuffer(K.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(U,Y,ht,ot,lt,Dt,Xt,Nt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(Y>=0&&Y<=U.width-ot&&ht>=0&&ht<=U.height-lt){Ft.bindFramebuffer(K.FRAMEBUFFER,Ht);const Zt=U.textures[Nt],ae=Zt.format,pe=Zt.type;U.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);const Bt=On(Zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Me),K.bufferData(K.PIXEL_PACK_BUFFER,Dt.byteLength,K.STREAM_READ),K.readPixels(Y,ht,ot,lt,Ct.convert(ae),Ct.convert(pe),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const sn=st!==null?ee.get(st).__webglFramebuffer:null;Ft.bindFramebuffer(K.FRAMEBUFFER,sn);const He=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await dE(K,He,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Me),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Dt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Me),K.deleteSync(He),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Y=null,ht=0){const ot=Math.pow(2,-ht),lt=Math.floor(U.image.width*ot),Dt=Math.floor(U.image.height*ot),Xt=Y!==null?Y.x:0,Nt=Y!==null?Y.y:0;re.setTexture2D(U,0),K.copyTexSubImage2D(K.TEXTURE_2D,ht,0,0,Xt,Nt,lt,Dt),Ft.unbindTexture()},this.copyTextureToTexture=function(U,Y,ht=null,ot=null,lt=0,Dt=0){let Xt,Nt,Ht,Zt,ae,pe,Bt,Me,sn;const He=U.isCompressedTexture?U.mipmaps[Dt]:U.image;if(ht!==null)Xt=ht.max.x-ht.min.x,Nt=ht.max.y-ht.min.y,Ht=ht.isBox3?ht.max.z-ht.min.z:1,Zt=ht.min.x,ae=ht.min.y,pe=ht.isBox3?ht.min.z:0;else{const me=Math.pow(2,-lt);Xt=Math.floor(He.width*me),Nt=Math.floor(He.height*me),U.isDataArrayTexture?Ht=He.depth:U.isData3DTexture?Ht=Math.floor(He.depth*me):Ht=1,Zt=0,ae=0,pe=0}ot!==null?(Bt=ot.x,Me=ot.y,sn=ot.z):(Bt=0,Me=0,sn=0);const Ce=Ct.convert(Y.format),rn=Ct.convert(Y.type);let Kt;Y.isData3DTexture?(re.setTexture3D(Y,0),Kt=K.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(re.setTexture2DArray(Y,0),Kt=K.TEXTURE_2D_ARRAY):(re.setTexture2D(Y,0),Kt=K.TEXTURE_2D),Ft.activeTexture(K.TEXTURE0),Ft.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ft.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ft.pixelStorei(K.UNPACK_ALIGNMENT,Y.unpackAlignment);const Rn=Ft.getParameter(K.UNPACK_ROW_LENGTH),Ne=Ft.getParameter(K.UNPACK_IMAGE_HEIGHT),ma=Ft.getParameter(K.UNPACK_SKIP_PIXELS),oe=Ft.getParameter(K.UNPACK_SKIP_ROWS),Ns=Ft.getParameter(K.UNPACK_SKIP_IMAGES);Ft.pixelStorei(K.UNPACK_ROW_LENGTH,He.width),Ft.pixelStorei(K.UNPACK_IMAGE_HEIGHT,He.height),Ft.pixelStorei(K.UNPACK_SKIP_PIXELS,Zt),Ft.pixelStorei(K.UNPACK_SKIP_ROWS,ae),Ft.pixelStorei(K.UNPACK_SKIP_IMAGES,pe);const ci=U.isDataArrayTexture||U.isData3DTexture,Mi=Y.isDataArrayTexture||Y.isData3DTexture;if(U.isDepthTexture){const me=ee.get(U),Pe=ee.get(Y),ei=ee.get(me.__renderTarget),$e=ee.get(Pe.__renderTarget);Ft.bindFramebuffer(K.READ_FRAMEBUFFER,ei.__webglFramebuffer),Ft.bindFramebuffer(K.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let un=0;un<Ht;un++)ci&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(U).__webglTexture,lt,pe+un),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(Y).__webglTexture,Dt,sn+un)),K.blitFramebuffer(Zt,ae,Zt+Xt,ae+Nt,Bt,Me,Bt+Xt,Me+Nt,K.DEPTH_BUFFER_BIT,K.NEAREST);Ft.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(lt!==0||U.isRenderTargetTexture||ee.has(U)){const me=ee.get(U),Pe=ee.get(Y);Ft.bindFramebuffer(K.READ_FRAMEBUFFER,G),Ft.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let ei=0;ei<Ht;ei++)ci?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,me.__webglTexture,lt,pe+ei):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,me.__webglTexture,lt),Mi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Pe.__webglTexture,Dt,sn+ei):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Pe.__webglTexture,Dt),lt!==0?K.blitFramebuffer(Zt,ae,Zt+Xt,ae+Nt,Bt,Me,Bt+Xt,Me+Nt,K.COLOR_BUFFER_BIT,K.NEAREST):Mi?K.copyTexSubImage3D(Kt,Dt,Bt,Me,sn+ei,Zt,ae,Xt,Nt):K.copyTexSubImage2D(Kt,Dt,Bt,Me,Zt,ae,Xt,Nt);Ft.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Mi?U.isDataTexture||U.isData3DTexture?K.texSubImage3D(Kt,Dt,Bt,Me,sn,Xt,Nt,Ht,Ce,rn,He.data):Y.isCompressedArrayTexture?K.compressedTexSubImage3D(Kt,Dt,Bt,Me,sn,Xt,Nt,Ht,Ce,He.data):K.texSubImage3D(Kt,Dt,Bt,Me,sn,Xt,Nt,Ht,Ce,rn,He):U.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Dt,Bt,Me,Xt,Nt,Ce,rn,He.data):U.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Dt,Bt,Me,He.width,He.height,Ce,He.data):K.texSubImage2D(K.TEXTURE_2D,Dt,Bt,Me,Xt,Nt,Ce,rn,He);Ft.pixelStorei(K.UNPACK_ROW_LENGTH,Rn),Ft.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ne),Ft.pixelStorei(K.UNPACK_SKIP_PIXELS,ma),Ft.pixelStorei(K.UNPACK_SKIP_ROWS,oe),Ft.pixelStorei(K.UNPACK_SKIP_IMAGES,Ns),Dt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&K.generateMipmap(Kt),Ft.unbindTexture()},this.initRenderTarget=function(U){ee.get(U).__webglFramebuffer===void 0&&re.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?re.setTextureCube(U,0):U.isData3DTexture?re.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?re.setTexture2DArray(U,0):re.setTexture2D(U,0),Ft.unbindTexture()},this.resetState=function(){q=0,X=0,st=null,Ft.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),i.unpackColorSpace=we._getUnpackColorSpace()}}class j3 extends pM{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Ro;t.deleteAttribute("uv");const i=new bo({side:ti}),s=new bo,l=new $E(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const u=new Be(t,i);u.position.set(-.757,13.219,.717),u.scale.set(31.713,28.305,28.591),this.add(u);const h=new Ku(t,s,6),d=new dn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const g=new Be(t,ho(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);const p=new Be(t,ho(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const _=new Be(t,ho(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const m=new Be(t,ho(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const M=new Be(t,ho(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,.1),this.add(M);const E=new Be(t,ho(100));E.position.set(0,20,0),E.scale.set(1,.1,1),this.add(E)}dispose(){const t=new Set;this.traverse(i=>{i.isMesh&&(t.add(i.geometry),t.add(i.material))});for(const i of t)i.dispose()}}function ho(o){return new ZE({color:0,emissive:16777215,emissiveIntensity:o})}const po=148,Fx=.054,Hx=-.006;function Kp(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function J3(o,t,i,s,l,u,h){const d=Math.cos(h),g=Math.sin(h),p=o*s+t*l+i*u,_=l*i-u*t,m=u*o-s*i,M=s*t-l*o;return[o*d+_*g+s*p*(1-d),t*d+m*g+l*p*(1-d),i*d+M*g+u*p*(1-d)]}function $3(){const t=document.createElement("canvas");t.width=256,t.height=256;const i=t.getContext("2d"),s=i.createImageData(256,256),l=document.createElement("canvas");l.width=256,l.height=256;const u=l.getContext("2d"),h=u.createImageData(256,256);for(let b=0;b<256;b+=1){const C=b/256*Math.PI*2;for(let x=0;x<256;x+=1){const v=x/256*Math.PI*2,T=Math.sin(v*3+Math.cos(C*2))*Math.cos(C*3-Math.sin(v*2)),N=Math.sin(v*7-C*5)*.5+Math.cos(v*5+C*9)*.5,A=Math.sin(v*19+C*23)*Math.cos(v*29-C*17),L=.5+T*.22+N*.14+A*.08,O=Math.max(0,Math.min(255,Math.round(L*255))),y=Math.max(42,Math.min(92,Math.round(54+(1-L)*34))),R=(b*256+x)*4;s.data[R]=O,s.data[R+1]=O,s.data[R+2]=O,s.data[R+3]=255,h.data[R]=y,h.data[R+1]=y,h.data[R+2]=y,h.data[R+3]=255}}i.putImageData(s,0,0),u.putImageData(h,0,0);const d=new As(t);d.wrapS=Wi,d.wrapT=Wi;const g=new As(l);g.wrapS=Wi,g.wrapT=Wi;const p=document.createElement("canvas");p.width=128,p.height=128;const _=p.getContext("2d"),m=_.createImageData(128,128),M=Kp(5519);for(let b=0;b<m.data.length;b+=4){const C=Math.round(90+M()*145);m.data[b]=C,m.data[b+1]=C,m.data[b+2]=C,m.data[b+3]=255}_.putImageData(m,0,0);const E=new As(p);return E.wrapS=Wi,E.wrapT=Wi,{bumpMap:d,roughnessMap:g,frostBump:E}}class tR{constructor(t,i,s,l,u=null){this.surface=t,this.envMap=u,this.shellColor=new le(i),this.doughColor=new le(s),this.fractureColor=l?new le(l):this.shellColor.clone().lerp(new le("#ffffff"),.58),this.whitenColor=this.shellColor.clone().lerp(new le("#ffffff"),.62),this.creviceColor=this.doughColor.clone().multiplyScalar(.82),this.textures=$3(),this.group=new Ts,this.cells=[],this.vertToCell=new Int16Array(t.rest.length/3).fill(-1),this.isBoundaryVert=new Uint8Array(t.rest.length/3),this.doughMix=new Float32Array(t.rest.length/3),this.speckleNoise=new Float32Array(t.rest.length/3),this.shellColorDirty=!1;const h=Kp(4207);for(let d=0;d<this.speckleNoise.length;d+=1)this.speckleNoise[d]=h();this.buildVoronoiShell(),this.buildTableCrumbs(),this.buildAdheredMicroCrumbs()}buildVoronoiShell(){const{rest:t,logical:i,indices:s}=this.surface,l=t.length/3,u=s.length/3,h=Kp(1777),d=[],g=[],p=[],_=new Float32Array(l).fill(1/0);let m=Math.floor(h()*l);for(let B=0;B<po;B+=1){const I=t[m*3],V=t[m*3+1],W=t[m*3+2];d.push([I,V,W]);const it=B%4===0;g.push(it?.036+h()*.028:-.018+h()*.024),p.push([.82+h()*.38,.82+h()*.38,.82+h()*.38]);let G=0,F=-1;for(let q=0;q<l;q+=1){const X=t[q*3]-I,st=t[q*3+1]-V,et=t[q*3+2]-W,ut=X*X+st*st+et*et;ut<_[q]&&(_[q]=ut);const xt=_[q]*(.68+.64*h());xt>F&&(F=xt,G=q)}m=G}const M=Array.from({length:po},()=>[]);for(let B=0;B<u;B+=1){const I=s[B*3],V=s[B*3+1],W=s[B*3+2],it=(t[I*3]+t[V*3]+t[W*3])/3,G=(t[I*3+1]+t[V*3+1]+t[W*3+1])/3,F=(t[I*3+2]+t[V*3+2]+t[W*3+2])/3;let q=0,X=1/0;for(let st=0;st<po;st+=1){const et=(it-d[st][0])*p[st][0],ut=(G-d[st][1])*p[st][1],xt=(F-d[st][2])*p[st][2],It=et*et+ut*ut+xt*xt-g[st];It<X&&(X=It,q=st)}M[q].push(I,V,W)}const E=Array.from({length:l},()=>new Set);for(let B=0;B<po;B+=1){const I=M[B];for(let V=0;V<I.length;V+=1)E[I[V]].add(B)}const b=new Map,C=(B,I)=>{b.has(B)||b.set(B,new Set),b.get(B).add(I)};for(let B=0;B<po;B+=1){const I=M[B],V=new Set;for(let W=0;W<I.length;W+=3)V.add(`${I[W]},${I[W+1]}`),V.add(`${I[W+1]},${I[W+2]}`),V.add(`${I[W+2]},${I[W]}`);for(let W=0;W<I.length;W+=3)for(const[it,G]of[[I[W],I[W+1]],[I[W+1],I[W+2]],[I[W+2],I[W]]])V.has(`${G},${it}`)||(C(it,G),C(G,it),this.isBoundaryVert[it]=1,this.isBoundaryVert[G]=1)}this.smoothNeighbors=new Array(l).fill(null);for(const[B,I]of b)E[B].size===2&&I.size===2&&(this.smoothNeighbors[B]=[...I]);const x=[],v=[],T=[],N=[],A=[],L=B=>{const I=i[B*3],V=i[B*3+1],W=i[B*3+2];return[(Math.atan2(W,I)/(2*Math.PI)+.5)*3,(V+1)/2*3]},O=this.fractureColor,y=this.fractureColor.clone().lerp(this.shellColor,.28).multiplyScalar(.84);for(let B=0;B<po;B+=1){const I=M[B];if(I.length===0)continue;const V=new Map,W=[],it=new Set,G=[],F=at=>{let pt=V.get(at);return pt===void 0&&(pt=W.length,V.set(at,pt),W.push(at)),pt};for(let at=0;at<I.length;at+=3){const pt=I[at],gt=I[at+1],Rt=I[at+2];F(pt),F(gt),F(Rt),it.add(`${pt},${gt}`),it.add(`${gt},${Rt}`),it.add(`${Rt},${pt}`),G.push([pt,gt],[gt,Rt],[Rt,pt])}const q=[],X=new Set;for(const[at,pt]of G)it.has(`${pt},${at}`)||(q.push([at,pt]),X.add(at),X.add(pt));const st=x.length/3,et=[],ut=[];let xt=0,It=0,Jt=0;for(const at of W){const pt=t[at*3],gt=t[at*3+1],Rt=t[at*3+2];xt+=pt,It+=gt,Jt+=Rt,x.push(pt,gt,Rt),v.push(this.shellColor.r,this.shellColor.g,this.shellColor.b);const[Wt,yt]=L(at);T.push(Wt,yt),et.push(at),ut.push(X.has(at)?1:0),this.vertToCell[at]=this.cells.length}xt/=W.length,It/=W.length,Jt/=W.length;for(let at=0;at<I.length;at+=3)N.push(st+V.get(I[at]),st+V.get(I[at+1]),st+V.get(I[at+2]));const P=x.length/3,Q=[];for(const[at,pt]of q){const gt=x.length/3,Rt=[[at,1,0,1],[pt,1,1,1],[pt,0,1,0],[at,0,0,0]];for(const[Wt,yt,wt,ce]of Rt){x.push(t[Wt*3],t[Wt*3+1],t[Wt*3+2]);const $t=yt?O:y;v.push($t.r,$t.g,$t.b),T.push(wt*2,ce*.5),Q.push(Wt,yt)}A.push(gt,gt+3,gt+2,gt,gt+2,gt+1)}this.cells.push({restCenter:[xt,It,Jt],topStart:st,topBindings:et,topIsEdge:ut,boundaryVerts:[...X],wallStart:P,wallBindings:Q,buckleAxis:[1,0,0],hasBuckleAxis:!1,buckleStrength:.24+h()*.16,hairline:0,damage:0,embed:0,slide:[0,0,0]})}const R=[...N,...A];this.geometry=new Vn,this.geometry.setAttribute("position",new bn(new Float32Array(x),3)),this.geometry.setAttribute("color",new bn(new Float32Array(v),3)),this.geometry.setAttribute("uv",new bn(new Float32Array(T),2)),this.geometry.setIndex(R),this.geometry.addGroup(0,N.length,0),this.geometry.addGroup(N.length,A.length,1),this.geometry.computeVertexNormals(),this.topMaterial=new ir({color:16777215,vertexColors:!0,roughness:.26,roughnessMap:this.textures.roughnessMap,bumpMap:this.textures.bumpMap,bumpScale:.008,metalness:0,clearcoat:.85,clearcoatRoughness:.14,envMap:this.envMap,envMapIntensity:.65,side:Ba}),this.wallMaterial=new bo({color:16777215,vertexColors:!0,roughness:.92,metalness:0,bumpMap:this.textures.frostBump,bumpScale:.015,side:Ba}),this.mesh=new Be(this.geometry,[this.topMaterial,this.wallMaterial]),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.group.add(this.mesh)}buildTableCrumbs(){this.crumbCount=64,this.crumbData=Array.from({length:this.crumbCount},()=>({active:!1,resting:!1,pos:new $(0,-10,0),vel:new $,rot:new Ki,angVel:new $,scale:new $(1,1,1)})),this.crumbCursor=0,this.crumbDummy=new dn;const t=new ju(.038,.032,.013,5,1),i=new ir({color:this.shellColor.clone().lerp(this.fractureColor,.22),roughness:.28,metalness:0,clearcoat:.7,clearcoatRoughness:.18,envMap:this.envMap,envMapIntensity:.55});this.crumbs=new Ku(t,i,this.crumbCount),this.crumbs.castShadow=!0,this.crumbs.receiveShadow=!1,this.crumbs.frustumCulled=!1,this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let s=0;s<this.crumbCount;s+=1)this.crumbs.setMatrixAt(s,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0,this.group.add(this.crumbs)}buildAdheredMicroCrumbs(){this.microCount=120,this.microData=Array.from({length:this.microCount},()=>({active:!1,origVert:0,jitter:[0,0,0],rot:new Ki,scale:new $(1,1,1)})),this.microCursor=0,this.microDummy=new dn;const t=new gm(.015,0),i=new bo({color:this.fractureColor,roughness:.85,metalness:0});this.microCrumbs=new Ku(t,i,this.microCount),this.microCrumbs.frustumCulled=!1,this.microDummy.position.set(0,-10,0),this.microDummy.scale.set(0,0,0),this.microDummy.updateMatrix();for(let s=0;s<this.microCount;s+=1)this.microCrumbs.setMatrixAt(s,this.microDummy.matrix);this.microCrumbs.instanceMatrix.needsUpdate=!0,this.group.add(this.microCrumbs)}spawnTableCrumbs(t,i,s=3){for(let l=0;l<s;l+=1){const u=this.crumbCursor;this.crumbCursor=(this.crumbCursor+1)%this.crumbCount;const h=this.crumbData[u];h.active=!0,h.resting=!1,h.pos.set(t[0]+(Math.random()-.5)*.14,t[1]+.05+Math.random()*.04,t[2]+(Math.random()-.5)*.14),h.vel.set(i[0]*1.05+(Math.random()-.5)*2.1,Math.abs(i[1])*1.45+.95+Math.random()*1,i[2]*1.05+(Math.random()-.5)*2.1),h.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),h.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);const d=.55+Math.random()*.85;h.scale.set(d*(.8+Math.random()*.55),d,d*(.8+Math.random()*.55))}}spawnAdheredCrumbs(t,i=4){if(t.boundaryVerts.length)for(let s=0;s<i;s+=1){const l=this.microCursor;this.microCursor=(this.microCursor+1)%this.microCount;const u=this.microData[l];u.active=!0,u.origVert=t.boundaryVerts[Math.floor(Math.random()*t.boundaryVerts.length)],u.jitter=[(Math.random()-.5)*.032,(Math.random()-.5)*.02,(Math.random()-.5)*.032],u.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const h=.65+Math.random()*.95;u.scale.set(h*1.2,h*.45,h*.95)}}applyContact(t,i,s,l,u=[0,0,0]){if(!t||s<.05)return{newlyCrackedCount:0,microCreaked:!1,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()};const h=.84;let d=0,g=!1;for(const p of this.cells){const _=p.restCenter[0]-t[0],m=p.restCenter[1]-t[1],M=p.restCenter[2]-t[2],E=Math.hypot(_,m,M);if(E>h)continue;const b=1-E/h,C=b*s;if(p.damage===0){if(C>.07){const x=p.hairline;p.hairline=Math.min(1,p.hairline+l*4.2*C),x<.25&&p.hairline>=.25&&(g=!0),this.shellColorDirty=!0}if(C>.21||p.hairline>=.86){if(p.hairline=1,p.damage=Math.min(1,.42+.48*b),this.shellColorDirty=!0,!p.hasBuckleAxis){const x=E>.001?_/E:1,v=E>.001?m/E:0,T=E>.001?M/E:0,N=i[0],A=i[1],L=i[2];let O=v*L-T*A,y=T*N-x*L,R=x*A-v*N;const B=Math.hypot(O,y,R);B>.001&&(p.buckleAxis=[O/B,y/B,R/B],p.hasBuckleAxis=!0)}d+=1,this.spawnTableCrumbs(p.restCenter,i,b>.55?3:2),this.spawnAdheredCrumbs(p,4)}}else{p.damage=Math.min(1,p.damage+l*1.45*b*(.4+s));const x=Math.hypot(u[0],u[1],u[2]);if(x>.06){const v=Math.min(1,x*1.8),T=l*.28*b*(1-p.embed*.6);p.slide[0]=Math.max(-.1,Math.min(.1,p.slide[0]+u[0]*T)),p.slide[1]=Math.max(-.06,Math.min(.06,p.slide[1]+u[1]*T)),p.slide[2]=Math.max(-.1,Math.min(.1,p.slide[2]+u[2]*T)),p.damage>=.5&&(p.embed=Math.min(.52,p.embed+l*.22*b*v))}}}return{newlyCrackedCount:d,microCreaked:g,crackedRatio:this.crackedRatio(),mergedRatio:this.mergedRatio()}}crackedRatio(){let t=0;for(const i of this.cells)i.damage>0&&(t+=1);return this.cells.length?t/this.cells.length:0}mergedRatio(){let t=0;for(const i of this.cells)t+=i.embed;return this.cells.length?t/this.cells.length:0}reset(){for(const t of this.cells)t.hairline=0,t.damage=0,t.embed=0,t.hasBuckleAxis=!1,t.slide[0]=0,t.slide[1]=0,t.slide[2]=0;this.doughMix.fill(0),this.shellColorDirty=!0,this.crumbDummy.position.set(0,-10,0),this.crumbDummy.scale.set(0,0,0),this.crumbDummy.updateMatrix();for(let t=0;t<this.crumbCount;t+=1)this.crumbData[t].active=!1,this.crumbData[t].resting=!1,this.crumbs.setMatrixAt(t,this.crumbDummy.matrix);this.crumbs.instanceMatrix.needsUpdate=!0,this.microDummy.position.set(0,-10,0),this.microDummy.scale.set(0,0,0),this.microDummy.updateMatrix();for(let t=0;t<this.microCount;t+=1)this.microData[t].active=!1,this.microCrumbs.setMatrixAt(t,this.microDummy.matrix);this.microCrumbs.instanceMatrix.needsUpdate=!0}update(t,i,s,l=1/60){const u=this.geometry.getAttribute("position").array,h=this.shellColorDirty?this.geometry.getAttribute("color").array:null;for(const p of this.cells){const{topStart:_,topBindings:m,topIsEdge:M,wallStart:E,wallBindings:b,hairline:C,damage:x,embed:v,slide:T}=p,N=m.length;let A=0,L=0,O=0,y=0,R=0,B=0;for(let P=0;P<N;P+=1){const Q=m[P]*3;A+=t[Q],L+=t[Q+1],O+=t[Q+2],y+=i[Q],R+=i[Q+1],B+=i[Q+2]}A/=N,L/=N,O/=N;const I=Math.hypot(y,R,B)||1;if(y/=I,R/=I,B/=I,h){const P=this.shellColor.r,Q=this.shellColor.g,at=this.shellColor.b,pt=this.whitenColor.r,gt=this.whitenColor.g,Rt=this.whitenColor.b,Wt=Math.min(1,C*.65+x*.35),yt=x*.12;for(let wt=0;wt<N;wt+=1){const ce=M[wt]?Wt:yt,$t=(_+wt)*3;h[$t]=P+(pt-P)*ce,h[$t+1]=Q+(gt-Q)*ce,h[$t+2]=at+(Rt-at)*ce}}const V=x===0&&C===0,W=x>0?Math.min(1,x*2.2):C*.5,G=1-(x>0?.072*x+.15*v:C>0?.02*C:0),F=x>0?x*(1-v*.7)*p.buckleStrength:0,q=x>0?Fx*(1-.48*v)+.012*x*(1-v):Fx+.003*C,X=x>0?Hx-.008*v:Hx,[st,et,ut]=p.buckleAxis,xt=P=>{const Q=P*3,at=t[Q],pt=t[Q+1],gt=t[Q+2];if(W<=0)return[at,pt,gt];const Rt=this.smoothNeighbors[P];if(!Rt)return[at,pt,gt];const Wt=Rt[0]*3,yt=Rt[1]*3,wt=at*.4+(t[Wt]+t[yt])*.3,ce=pt*.4+(t[Wt+1]+t[yt+1])*.3,$t=gt*.4+(t[Wt+2]+t[yt+2])*.3;return[at+(wt-at)*W,pt+(ce-pt)*W,gt+($t-gt)*W]},It=(P,Q,at)=>{const pt=P*3,[gt,Rt,Wt]=xt(P),yt=i[pt],wt=i[pt+1],ce=i[pt+2],$t=Q?q:X;if(V){u[at]=gt+yt*$t,u[at+1]=Rt+wt*$t,u[at+2]=Wt+ce*$t;return}let qe=(gt-A)*G,De=(Rt-L)*G,be=(Wt-O)*G;Math.abs(F)>1e-4&&([qe,De,be]=J3(qe,De,be,st,et,ut,F)),u[at]=A+qe+T[0]*(1-v)+yt*$t,u[at+1]=L+De+T[1]*(1-v)+wt*$t,u[at+2]=O+be+T[2]*(1-v)+ce*$t};for(let P=0;P<N;P+=1)It(m[P],1,(_+P)*3);const Jt=b.length/2;for(let P=0;P<Jt;P+=1)It(b[P*2],b[P*2+1],(E+P)*3)}if(this.geometry.getAttribute("position").needsUpdate=!0,this.shellColorDirty&&(this.geometry.getAttribute("color").needsUpdate=!0,this.shellColorDirty=!1),this.geometry.computeVertexNormals(),s){const p=this.surface.rest.length/3,_=this.shellColor.r,m=this.shellColor.g,M=this.shellColor.b,E=this.doughColor.r,b=this.doughColor.g,C=this.doughColor.b,x=this.creviceColor.r,v=this.creviceColor.g,T=this.creviceColor.b;for(let N=0;N<p;N+=1){const A=this.vertToCell[N],L=A>=0?this.cells[A]:null,O=L?L.embed:0;O>this.doughMix[N]&&(this.doughMix[N]=O);const y=this.doughMix[N],R=L&&L.damage>0&&L.embed<.75&&this.isBoundaryVert[N]?.52*L.damage*(1-L.embed):0;let B=E+(x-E)*R,I=b+(v-b)*R,V=C+(T-C)*R;if(y>.01){const it=this.speckleNoise[N]>.62?y*.85:y*.24;B+=(_-B)*it,I+=(m-I)*it,V+=(M-V)*it}s[N*3]=B,s[N*3+1]=I,s[N*3+2]=V}}let d=!1;for(let p=0;p<this.microCount;p+=1){const _=this.microData[p];if(!_.active)continue;d=!0;const m=_.origVert*3;this.microDummy.position.set(t[m]+i[m]*.011+_.jitter[0],t[m+1]+i[m+1]*.011+_.jitter[1],t[m+2]+i[m+2]*.011+_.jitter[2]),this.microDummy.rotation.copy(_.rot),this.microDummy.scale.copy(_.scale),this.microDummy.updateMatrix(),this.microCrumbs.setMatrixAt(p,this.microDummy.matrix)}d&&(this.microCrumbs.instanceMatrix.needsUpdate=!0);let g=!1;for(let p=0;p<this.crumbCount;p+=1){const _=this.crumbData[p];!_.active||_.resting||(g=!0,_.vel.y-=7.2*l,_.pos.addScaledVector(_.vel,l),_.rot.x+=_.angVel.x*l,_.rot.y+=_.angVel.y*l,_.rot.z+=_.angVel.z*l,_.pos.y<=.022&&(_.pos.y=.022,Math.abs(_.vel.y)>.45?(_.vel.y=-_.vel.y*.32,_.vel.x*=.58,_.vel.z*=.58,_.angVel.multiplyScalar(.5)):(_.vel.set(0,0,0),_.angVel.set(0,0,0),_.rot.x=0,_.rot.z=0,_.resting=!0)),this.crumbDummy.position.copy(_.pos),this.crumbDummy.rotation.copy(_.rot),this.crumbDummy.scale.copy(_.scale),this.crumbDummy.updateMatrix(),this.crumbs.setMatrixAt(p,this.crumbDummy.matrix))}g&&(this.crumbs.instanceMatrix.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.topMaterial.dispose(),this.wallMaterial.dispose(),this.textures.bumpMap.dispose(),this.textures.roughnessMap.dispose(),this.textures.frostBump.dispose(),this.crumbs.geometry.dispose(),this.crumbs.material.dispose(),this.microCrumbs.geometry.dispose(),this.microCrumbs.material.dispose()}}const eR=[{axis:2,u:-.55,v:.38,radius:.23,depth:.24},{axis:2,u:.36,v:.22,radius:.25,depth:.25},{axis:2,u:-.16,v:-.46,radius:.2,depth:.22},{axis:2,u:.68,v:-.48,radius:.14,depth:.16},{axis:1,u:-.34,v:.42,radius:.2,depth:.21},{axis:1,u:.38,v:.62,radius:.17,depth:.19},{axis:1,u:.08,v:-.3,radius:.15,depth:.18}],Gx={"taro-puff":[1,1,1],"sugar-cube":[.84,1.04,.92],"berry-drop":[.88,1.24,.88],"cheese-wedge":[1.06,.68,.96],"caramel-pudding":[.98,.92,.98],"kitty-paw":[1.02,.92,.52]},nR=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function Vx(o,t,i,s){const l=o*Math.sqrt(1-t*t/2-i*i/2+t*t*i*i/3),u=t*Math.sqrt(1-i*i/2-o*o/2+i*i*o*o/3),h=i*Math.sqrt(1-o*o/2-t*t/2+o*o*t*t/3);return[l*s[0],s[1]*(u+1)+.04,h*s[2]]}function Mm(o,t,i,s,l="sugar-cube"){if(l==="taro-puff")return Vx(o,t,i,s);const u=Vx(o,t,i,[1,1,1]),h=u[0],d=u[1]-1.04,g=u[2];if(l==="berry-drop"){const m=1.12-.7*(d+1)/2;return[h*s[0]*m,(d+1)*s[1]+.04,g*s[2]*m]}if(l==="caramel-pudding"){const m=(t+1)/2,M=Math.atan2(g,h),E=Math.hypot(h,g),b=1+.035*Math.cos(10*M)*Math.min(1,E*1.4)*(1-m*.4),C=(1.16-.34*m)*b;return[(o*.16+h*.84)*s[0]*C,(t*.22+d*.78+1)*s[1]+.04,(i*.16+g*.84)*s[2]*C]}if(l==="kitty-paw"){const m=o*Math.sqrt(Math.max(0,1-t*t/2)),M=t*Math.sqrt(Math.max(0,1-o*o/2)),E=Math.hypot(m,M),b=.2*o+.8*m,C=.2*t+.8*M,x=(C+1)/2,v=[-.66,-.24,.24,.66].reduce((N,A)=>N+Math.exp(-(((b-A)/.17)**2)),0),T=1-.1*i*i;return[b*(.8+.2*x)*T*s[0],(C+.44*v*x**5+1)*T*s[1]+.04,i*s[2]*Math.sqrt(Math.max(.15,1-.55*E*E))]}const p=l==="cheese-wedge"?.14:.35,_=[(o*(1-p)+h*p)*s[0],(t*(1-p)+d*p+1)*s[1]+.04,(i*(1-p)+g*p)*s[2]];if(l==="cheese-wedge"){_[0]*=.18+.82*(i+1)/2;for(const m of eR){const M=o,E=m.axis===1?i:t,b=((M-m.u)**2+(E-m.v)**2)/m.radius**2;_[m.axis]-=m.depth*s[m.axis]*Math.exp(-b*2)*(((m.axis===1?t:i)+1)/2)**4}}return _}function Pl(o,t,i,s,l){t*=3,i*=3,s*=3,l*=3;const u=o[i]-o[t],h=o[i+1]-o[t+1],d=o[i+2]-o[t+2],g=o[s]-o[t],p=o[s+1]-o[t+1],_=o[s+2]-o[t+2],m=o[l]-o[t],M=o[l+1]-o[t+1],E=o[l+2]-o[t+2];return(u*(p*E-_*M)+h*(_*m-g*E)+d*(g*M-p*m))/6}function iR(o,t=5,i="sugar-cube"){const s=Gx[i]??Gx["sugar-cube"],l=Il(o).radii.map((x,v)=>x*s[v]),u=t+1,h=u**3,d=new Float64Array(h*3),g=new Float64Array(h*3),p=new Float64Array(h).fill(1),_=(x,v,T)=>x+u*(v+u*T);for(let x=0;x<u;x+=1)for(let v=0;v<u;v+=1)for(let T=0;T<u;T+=1){const N=_(T,v,x),A=[2*T/t-1,2*v/t-1,2*x/t-1];g.set(A,N*3),d.set(Mm(A[0],A[1],A[2],l,i),N*3)}for(let x=0;x<h;x+=1)d[x*3+1]<.04+l[1]*.16&&(p[x]=0);const m=[],M=[],E=new Set;for(let x=0;x<t;x+=1)for(let v=0;v<t;v+=1)for(let T=0;T<t;T+=1)for(const N of nR){const A=[T,v,x],L=[_(A[0],A[1],A[2])];for(const y of N)A[y]+=1,L.push(_(A[0],A[1],A[2]));let O=Pl(d,L[0],L[1],L[2],L[3]);if(O*Pl(g,L[0],L[1],L[2],L[3])<=0)throw new Error("Folded procedural tetrahedron");if(O<0&&([L[1],L[2]]=[L[2],L[1]],O=-O),!Number.isFinite(O)||O<1e-7)throw new Error("Degenerate procedural tetrahedron");m.push(...L),M.push(O);for(let y=0;y<4;y+=1)for(let R=y+1;R<4;R+=1)E.add([L[y],L[R]].sort((B,I)=>B-I).join(","))}const b=Uint16Array.from([...E].flatMap(x=>x.split(",").map(Number))),C=new Float64Array(b.length/2);for(let x=0;x<C.length;x+=1){const v=b[x*2]*3,T=b[x*2+1]*3;C[x]=Math.hypot(d[v]-d[T],d[v+1]-d[T+1],d[v+2]-d[T+2])}return{rest:d,logical:g,inverseMass:p,tets:Uint16Array.from(m),volumes:Float64Array.from(M),edges:b,lengths:C,cells:t,radii:l,shape:i}}function kx(o,t=30){const i=[],s=[],l=[],u=[],h=new Map,d=o.cells+1,g=x=>x[0]+d*(x[1]+d*x[2]),p=x=>x.map(v=>(v+1)*o.cells/2);function _(x){const v=x.map(A=>Math.round(A*t)).join(","),T=h.get(v);if(T!==void 0)return T;const N=s.length/3;return h.set(v,N),s.push(...Mm(x[0],x[1],x[2],o.radii,o.shape)),l.push(...x),N}for(let x=0;x<3;x+=1)for(const v of[-1,1]){const T=[0,1,2].filter(A=>A!==x),N=[];for(let A=0;A<=t;A+=1)for(let L=0;L<=t;L+=1){const O=[0,0,0];O[x]=v,O[T[0]]=L*2/t-1,O[T[1]]=A*2/t-1,N.push(_(O))}i.push({axis:x,sign:v,grid:N});for(let A=0;A<t;A+=1)for(let L=0;L<t;L+=1){const O=N[L+(t+1)*A],y=N[L+1+(t+1)*A],R=N[L+(t+1)*(A+1)],B=N[L+1+(t+1)*(A+1)];(x===1?-1:1)*v>0?u.push(O,y,R,y,B,R):u.push(O,R,y,y,R,B)}}const m=Array.from({length:s.length/3},()=>new Set);for(let x=0;x<u.length;x+=3)for(let v=0;v<3;v+=1)for(let T=0;T<3;T+=1)v!==T&&m[u[x+v]].add(u[x+T]);let M=m.map((x,v)=>{const T=p(Array.from(l.slice(v*3,v*3+3))),N=T.map(O=>Math.min(o.cells-1,Math.floor(O))),A=T.map((O,y)=>O-N[y]),L=new Map;for(let O=0;O<2;O+=1)for(let y=0;y<2;y+=1)for(let R=0;R<2;R+=1){const B=(O?A[0]:1-A[0])*(y?A[1]:1-A[1])*(R?A[2]:1-A[2]);B>0&&L.set(g([N[0]+O,N[1]+y,N[2]+R]),B)}return L});for(let x=0;x<8;x+=1)M=M.map((v,T)=>{const N=new Map,A=(L,O)=>{for(const[y,R]of L)N.set(y,(N.get(y)??0)+R*O)};A(v,.5);for(const L of m[T])A(M[L],.5/m[T].size);return N});const E=[0],b=[],C=[];for(const x of M){const v=[...x.values()].reduce((T,N)=>T+N,0);for(const[T,N]of x)b.push(T),C.push(N/v);E.push(b.length)}return{faceGrids:i,subdivisions:t,rest:Float32Array.from(s),logical:Float32Array.from(l),indices:Uint16Array.from(u),deformationOffsets:Uint32Array.from(E),deformationNodes:Uint16Array.from(b),deformationWeights:Float64Array.from(C)}}function aR(o,t,i,s){const l=i.rest.length/3;for(let u=0;u<l;u+=1){const h=i.deformationOffsets[u],d=i.deformationOffsets[u+1];for(let g=0;g<3;g+=1){let p=0;for(let _=h;_<d;_+=1){const m=i.deformationNodes[_]*3+g;p+=i.deformationWeights[_]*(t[m]-o.rest[m])}s[u*3+g]=i.rest[u*3+g]+p}}}function Qp(o,t,i,s,l){const u=o.faceGrids.find(v=>v.axis===t&&v.sign===i),h=o.subdivisions,d=(Math.max(-1,Math.min(1,s))+1)*h/2,g=(Math.max(-1,Math.min(1,l))+1)*h/2,p=Math.min(h-1,Math.floor(d)),_=Math.min(h-1,Math.floor(g)),m=d-p,M=g-_,E=u.grid[p+(h+1)*_],b=u.grid[p+1+(h+1)*_],C=u.grid[p+(h+1)*(_+1)],x=u.grid[p+1+(h+1)*(_+1)];return m+M<=1?{nodes:[E,b,C],weights:[1-m-M,m,M]}:{nodes:[b,x,C],weights:[1-M,m+M-1,1-m]}}function xs(o,t){const i=t.map(p=>(p+1)*o.cells/2),s=i.map(p=>Math.min(o.cells-1,Math.max(0,Math.floor(p)))),l=i.map((p,_)=>Math.max(0,Math.min(1,p-s[_]))),u=o.cells+1,h=(p,_,m)=>p+u*(_+u*m),d=[],g=[];for(let p=0;p<2;p+=1)for(let _=0;_<2;_+=1)for(let m=0;m<2;m+=1){const M=(p?l[0]:1-l[0])*(_?l[1]:1-l[1])*(m?l[2]:1-l[2]);M>1e-6&&(d.push(h(s[0]+p,s[1]+_,s[2]+m)),g.push(M))}return{nodes:d,weights:g}}function Ms(o,t){let i=0,s=0,l=0;for(let u=0;u<t.nodes.length;u+=1){const h=t.nodes[u]*3,d=t.weights[u];i+=o[h]*d,s+=o[h+1]*d,l+=o[h+2]*d}return[i,s,l]}function Xx(o,t){const i=o.logical,s=(l,u)=>l[0]*u[0]+l[1]*u[1]+l[2]*u[2];for(let l=0;l<o.indices.length;l+=3){const u=[o.indices[l],o.indices[l+1],o.indices[l+2]],[h,d,g]=u.map(L=>L*3),p=[i[d]-i[h],i[d+1]-i[h+1],i[d+2]-i[h+2]],_=[i[g]-i[h],i[g+1]-i[h+1],i[g+2]-i[h+2]],m=[t[0]-i[h],t[1]-i[h+1],t[2]-i[h+2]],M=s(p,p),E=s(p,_),b=s(_,_),C=s(m,p),x=s(m,_),v=M*b-E*E;if(v<1e-12)continue;const T=(b*C-E*x)/v,N=(M*x-E*C)/v,A=1-T-N;if(!(Math.min(A,T,N)<-1e-6||Math.hypot(m[0]-T*p[0]-N*_[0],m[1]-T*p[1]-N*_[1],m[2]-T*p[2]-N*_[2])>1e-5))return{nodes:u,weights:[A,T,N]}}return Qp(o,1,1,.2,.2)}function sR(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function rR(o){const t=new Ts,i=new ir({color:"#ffd43b",roughness:.16,metalness:.02,clearcoat:.9,clearcoatRoughness:.1,envMap:o??null,envMapIntensity:1.3}),s=new ir({color:"#ff7b29",roughness:.2,metalness:0,clearcoat:.8,envMap:o??null,envMapIntensity:1.2}),l=new ir({color:"#1e1928",roughness:.08,metalness:0,clearcoat:1,envMap:o??null,envMapIntensity:1.5}),u=new Gl({color:"#ffffff"}),h=new Be(new Oa(.24,24,18),i);h.scale.set(1.02,.82,1.24),h.position.set(0,-.06,-.02),t.add(h);const d=new Be(new Oa(.185,24,18),i);d.position.set(0,.17,.1),t.add(d);const g=new Be(new pm(.085,.18,14),i);g.rotation.x=-Math.PI*.34,g.position.set(0,.03,-.28),t.add(g);for(const _ of[-1,1]){const m=new Be(new Oa(.11,16,12),i);m.scale.set(.45,.72,1.25),m.position.set(_*.22,-.04,-.02),m.rotation.z=_*-.22,t.add(m)}const p=new Be(new Oa(.085,18,12),s);p.scale.set(1.15,.52,1.32),p.position.set(0,.145,.285),t.add(p);for(const _ of[-1,1]){const m=new Be(new Oa(.028,12,10),l);m.position.set(_*.082,.215,.242),t.add(m);const M=new Be(new Oa(.01,8,8),u);M.position.set(_*.078,.224,.266),t.add(M)}return{root:t,materials:[i,s,l,u]}}class oR{constructor(t,i="none",s=null){this.cage=t,this.type=i,this.envMap=s,this.group=new Ts,this.beadsMesh=void 0,this.beads=[],this.duck=void 0,this.duckMaterials=[],this.duckFrame=void 0,this.dummy=new dn,this.basisMat=new We,this.basisX=new $,this.basisY=new $,this.basisZ=new $,i==="beads"?this.buildBeads():i==="duck"&&this.buildDuck()}buildBeads(){const i=sR(8842),s=["#ff7ea5","#ffd15c","#5be9dc","#c4adff","#fff9f2","#ff9e80","#70d6ff"],l=Math.min(...this.cage.radii);this.baseBeadRadius=Math.max(.072,Math.min(.112,l*.145));const u=new Oa(this.baseBeadRadius,24,18),h=new ir({color:16777215,emissive:new le("#ffffff"),emissiveIntensity:.08,roughness:.07,metalness:.08,clearcoat:1,clearcoatRoughness:.05,iridescence:.92,iridescenceIOR:1.38,iridescenceThicknessRange:[140,420],envMap:this.envMap,envMapIntensity:1.75});this.beadsMesh=new Ku(u,h,24),this.beadsMesh.frustumCulled=!1;const d=[],g=new le;for(let p=0;p<24;p+=1){let _=[0,0,0];for(let E=0;E<28;E+=1){const b=[(i()*2-1)*.64,(i()*2-1)*.56,(i()*2-1)*.64];if(Math.hypot(b[0],b[1],b[2])>.78)continue;if(!d.some(x=>Math.hypot(x[0]-b[0],x[1]-b[1],x[2]-b[2])<.27)){_=b;break}_=b}d.push(_);const m=.78+i()*.44,M=Ms(this.cage.rest,xs(this.cage,_));this.beads.push({q:[..._],homeQ:[..._],pos:[...M],vel:[0,0,0],scale:m,radius:this.baseBeadRadius*m}),g.set(s[p%s.length]),this.beadsMesh.setColorAt(p,g)}this.beadsMesh.instanceColor&&(this.beadsMesh.instanceColor.needsUpdate=!0),this.group.add(this.beadsMesh)}buildDuck(){const t=rR(this.envMap);this.duck=t.root,this.duckMaterials=t.materials;const i=Math.min(...this.cage.radii);this.duckScale=Math.max(.75,Math.min(1.55,i*1.48)),this.duck.scale.setScalar(this.duckScale);const s=-.05;this.duckFrame={center:xs(this.cage,[0,s,0]),right:xs(this.cage,[.24,s,0]),up:xs(this.cage,[0,s+.24,0]),front:xs(this.cage,[0,s,.24])},this.group.add(this.duck)}reset(){for(const t of this.beads)t.q[0]=t.homeQ[0],t.q[1]=t.homeQ[1],t.q[2]=t.homeQ[2],t.vel[0]=0,t.vel[1]=0,t.vel[2]=0}clampLogical(t,i){const s=this.cage.radii,l=Math.max(.25,.84-i/Math.max(.25,s[0])),u=Math.max(.25,.82-i/Math.max(.25,s[1])),h=Math.max(.25,.84-i/Math.max(.25,s[2]));if(t[0]=Math.max(-l,Math.min(l,t[0])),t[1]=Math.max(-u,Math.min(u,t[1])),t[2]=Math.max(-h,Math.min(h,t[2])),this.cage.shape==="taro-puff"||this.cage.shape==="berry-drop"||this.cage.shape==="caramel-pudding"){const d=Math.hypot(t[0]/l,t[1]/u,t[2]/h);d>1&&(t[0]/=d,t[1]/=d,t[2]/=d)}}update(t,i=1/60,s=null){if(this.beadsMesh&&this.beads.length>0){const l=Math.min(.033,Math.max(.001,i)),u=[1/Math.max(.3,this.cage.radii[0]),1/Math.max(.3,this.cage.radii[1]),1/Math.max(.3,this.cage.radii[2])];for(const g of this.beads){const p=Ms(t,xs(this.cage,g.q));g.pos[0]=p[0],g.pos[1]=p[1],g.pos[2]=p[2]}if(s&&s.active&&s.world&&s.intensity>.05){const g=s.normal,p=.14+.34*s.intensity,_=s.world[0]-g[0]*p,m=s.world[1]-g[1]*p,M=s.world[2]-g[2]*p,E=.44+.22*s.intensity,b=s.tangent??[0,0,0];for(const C of this.beads){const x=C.pos[0]-_,v=C.pos[1]-m,T=C.pos[2]-M,N=Math.hypot(x,v,T),A=E+C.radius;if(N<A){const L=A-N;let O=N>1e-4?x/N:1,y=N>1e-4?v/N:0,R=N>1e-4?T/N:0;O+=b[0]*.4,y+=b[1]*.25,R+=b[2]*.4;const B=Math.hypot(O,y,R)||1;O/=B,y/=B,R/=B;const I=L*.22;C.pos[0]+=O*I,C.pos[1]+=y*I,C.pos[2]+=R*I;const V=Math.min(.42,L*1.35);C.vel[0]+=O*V+b[0]*.22,C.vel[1]+=y*V+b[1]*.14,C.vel[2]+=R*V+b[2]*.22}}}const h=Math.exp(-18*l);for(const g of this.beads)g.vel[0]*=h,g.vel[1]*=h,g.vel[2]*=h,g.pos[0]+=g.vel[0]*l,g.pos[1]+=g.vel[1]*l,g.pos[2]+=g.vel[2]*l;const d=this.beads.length;for(let g=0;g<3;g+=1)for(let p=0;p<d;p+=1){const _=this.beads[p];for(let m=p+1;m<d;m+=1){const M=this.beads[m],E=M.pos[0]-_.pos[0],b=M.pos[1]-_.pos[1],C=M.pos[2]-_.pos[2],x=Math.hypot(E,b,C),v=_.radius+M.radius+.006;if(x<v){const T=(v-x)*.42,N=x>1e-4?E/x:1,A=x>1e-4?b/x:0,L=x>1e-4?C/x:0;if(_.pos[0]-=N*T,_.pos[1]-=A*T,_.pos[2]-=L*T,M.pos[0]+=N*T,M.pos[1]+=A*T,M.pos[2]+=L*T,g===0){const O=M.vel[0]-_.vel[0],y=M.vel[1]-_.vel[1],R=M.vel[2]-_.vel[2],B=O*N+y*A+R*L;if(B<0){const I=-.15*B;_.vel[0]-=I*N,_.vel[1]-=I*A,_.vel[2]-=I*L,M.vel[0]+=I*N,M.vel[1]+=I*A,M.vel[2]+=I*L}}}}}for(let g=0;g<d;g+=1){const p=this.beads[g],_=Ms(t,xs(this.cage,p.q));p.q[0]+=(p.pos[0]-_[0])*u[0],p.q[1]+=(p.pos[1]-_[1])*u[1],p.q[2]+=(p.pos[2]-_[2])*u[2],this.clampLogical(p.q,p.radius);const m=Ms(t,xs(this.cage,p.q));p.pos[0]=m[0],p.pos[1]=m[1],p.pos[2]=m[2],this.dummy.position.set(m[0],m[1],m[2]),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(p.scale),this.dummy.updateMatrix(),this.beadsMesh.setMatrixAt(g,this.dummy.matrix)}this.beadsMesh.instanceMatrix.needsUpdate=!0}if(this.duck&&this.duckFrame){const l=Ms(t,this.duckFrame.center),u=Ms(t,this.duckFrame.right),h=Ms(t,this.duckFrame.up),d=Ms(t,this.duckFrame.front);this.duck.position.set(l[0],l[1],l[2]),this.basisX.set(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize(),this.basisY.set(h[0]-l[0],h[1]-l[1],h[2]-l[2]).normalize(),this.basisZ.crossVectors(this.basisX,this.basisY).normalize(),this.basisZ.dot(new $(d[0]-l[0],d[1]-l[1],d[2]-l[2]))<0&&this.basisZ.negate(),this.basisY.crossVectors(this.basisZ,this.basisX).normalize(),this.basisMat.makeBasis(this.basisX,this.basisY,this.basisZ),this.duck.quaternion.setFromRotationMatrix(this.basisMat)}}dispose(){if(this.beadsMesh&&(this.beadsMesh.geometry.dispose(),this.beadsMesh.material.dispose()),this.duck){this.duck.traverse(t=>{t.isMesh&&t.geometry.dispose()});for(const t of this.duckMaterials)t.dispose()}}}function Wx(o,t,i,s){for(let l=0;l<o.length;l+=1){const{nodes:u,weights:h,height:d}=o[l];let g=0,p=0,_=0;for(let E=0;E<3;E+=1){const b=u[E]*3,C=h[E];g+=i[b]*C,p+=i[b+1]*C,_+=i[b+2]*C}const m=Math.hypot(g,p,_)||1,M=[g/m,p/m,_/m];for(let E=0;E<3;E+=1){let b=0;for(let C=0;C<3;C+=1)b+=t[u[C]*3+E]*h[C];s[l*3+E]=b+M[E]*d}}}function lR(){const o=document.createElement("canvas");o.width=512,o.height=256;const t=o.getContext("2d");t.clearRect(0,0,512,256),t.fillStyle="rgba(244, 152, 178, 0.72)",t.beginPath(),t.ellipse(142,160,28,13,0,0,Math.PI*2),t.ellipse(370,160,28,13,0,0,Math.PI*2),t.fill(),t.fillStyle="#33293d",t.beginPath(),t.arc(182,128,18,0,Math.PI*2),t.arc(330,128,18,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(176,122,5.5,0,Math.PI*2),t.arc(324,122,5.5,0,Math.PI*2),t.fill(),t.strokeStyle="#33293d",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(234,150),t.quadraticCurveTo(256,174,278,150),t.stroke();const i=new As(o);return i.colorSpace=$n,i}class cR{constructor(t,{hasFace:i,mode:s}){if(this.group=new Ts,this.faceMesh=void 0,this.faceBindings=[],this.sparkle=void 0,this.sparkleBindings=[],i&&s!=="crispy"){const h=[],d=[];for(let m=0;m<=8;m+=1)for(let M=0;M<=16;M+=1){const E=(M/16-.5)*.92,b=(m/8-.5)*.48-.04;if(this.faceBindings.push({...Qp(t,2,1,E,b),height:.014}),h.push(M/16,m/8),M<16&&m<8){const C=M+m*17;d.push(C,C+1,C+16+1,C+1,C+16+2,C+16+1)}}const g=new Vn;g.setAttribute("position",new bn(new Float32Array(this.faceBindings.length*3),3)),g.setAttribute("uv",new tn(h,2)),g.setIndex(d);const p=lR(),_=new Gl({map:p,transparent:!0,depthWrite:!1,side:qi,polygonOffset:!0,polygonOffsetFactor:-1});this.faceMesh=new Be(g,_),this.faceMesh.frustumCulled=!1,this.group.add(this.faceMesh)}if(s==="sparkle"||s==="glass"){const u=new Float32Array(1020);let h=29;const d=()=>(h=h*1664525+1013904223>>>0,h/4294967296),g=["#fffef6","#fae090","#e9c4ff","#c4f5ff"];for(let E=0;E<340;E+=1){const b=E%3,C=E%7===0?-1:1;this.sparkleBindings.push({...Qp(t,b,C,d()*1.88-.94,d()*1.88-.94),height:.008}),new le(g[E%g.length]).toArray(u,E*3)}const p=new Vn;p.setAttribute("position",new bn(new Float32Array(340*3),3)),p.setAttribute("color",new bn(u,3));const _=document.createElement("canvas");_.width=32,_.height=32;const m=_.getContext("2d");m.fillStyle="#fff",m.beginPath(),m.moveTo(16,2),m.lineTo(20,12),m.lineTo(30,16),m.lineTo(20,20),m.lineTo(16,30),m.lineTo(12,20),m.lineTo(2,16),m.lineTo(12,12),m.closePath(),m.fill();const M=new As(_);this.sparkle=new GE(p,new vM({size:.044,map:M,alphaTest:.12,transparent:!0,vertexColors:!0,sizeAttenuation:!0,depthWrite:!1})),this.sparkle.frustumCulled=!1,this.group.add(this.sparkle)}}update(t,i){if(this.faceMesh){const s=this.faceMesh.geometry.getAttribute("position");Wx(this.faceBindings,t,i,s.array),s.needsUpdate=!0}if(this.sparkle){const s=this.sparkle.geometry.getAttribute("position");Wx(this.sparkleBindings,t,i,s.array),s.needsUpdate=!0}}dispose(){this.faceMesh&&(this.faceMesh.geometry.dispose(),this.faceMesh.material.map?.dispose(),this.faceMesh.material.dispose()),this.sparkle&&(this.sparkle.geometry.dispose(),this.sparkle.material.map?.dispose(),this.sparkle.material.dispose())}}const ar=1/120,Cs={logicalPoint:[.2,1,.2],normal:[0,1,0],rampSeconds:.85,maximumIntensity:.88,sustainStartSeconds:1,sustainRampSeconds:5};function zM(o){const t=Math.max(0,Math.min(1,(o-Cs.sustainStartSeconds)/Cs.sustainRampSeconds));return t*t*(3-2*t)}function BM(o,t=0){const i=Math.max(0,Math.min(1,o/Cs.rampSeconds));return Math.max(0,Math.min(1,(1-(1-i)**2)*Cs.maximumIntensity+t))}function uR(o,t){const i=Cs.logicalPoint;return{point:Mm(i[0],i[1],i[2],o.radii,o.shape),normal:Cs.normal,intensity:BM(t),sustain:zM(t)}}class qx{constructor(t,i="sugar-cube"){this.spec=t,this.config=Il(t),this.cage=iR(t,5,i),this.positions=this.cage.rest.slice(),this.previous=this.positions.slice(),this.velocity=new Float64Array(this.positions.length),this.memory=new Float64Array(this.positions.length),this.previousMemory=new Float64Array(this.positions.length),this.plasticMemory=new Float64Array(this.positions.length),this.previousPlasticMemory=new Float64Array(this.positions.length),this.plasticMode=!1,this.targets=this.positions.slice(),this.edgeTargets=this.cage.lengths.slice(),this.volumeTargets=this.cage.volumes.slice(),this.edgeLambda=this.edgeTargets.slice(),this.volumeLambda=this.volumeTargets.slice(),this.gradient=new Float64Array(12),this.influence=new Float64Array(this.cage.inverseMass.length),this.contact=null,this.time=0,this.safetyBackoffs=0}setMaterial(t){this.spec=t,this.config=Il(t)}setPlasticMode(t){this.plasticMode=!!t}reset(){this.positions.set(this.cage.rest),this.velocity.fill(0),this.memory.fill(0),this.plasticMemory.fill(0),this.previousPlasticMemory.fill(0),this.contact=null,this.time=0}setContact(t){if(t&&(![...t.point,...t.normal,t.intensity,t.sustain??0].every(Number.isFinite)||Math.hypot(...t.normal)<.5)){this.contact=null;return}if(!t){this.contact=null;return}const i=Math.hypot(...t.normal),s=t.tangent&&t.tangent.every(Number.isFinite)?[...t.tangent]:[0,0,0];this.contact={point:[...t.point],normal:t.normal.map(l=>l/i),tangent:s,intensity:Math.max(0,Math.min(1,t.intensity)),sustain:Math.max(0,Math.min(1,t.sustain??0))}}step(t=ar){const{rest:i,inverseMass:s,edges:l,tets:u,volumes:h}=this.cage,d=this.positions,g=this.config;this.previous.set(d),this.previousMemory.set(this.memory),this.previousPlasticMemory.set(this.plasticMemory),this.time+=t;const p=Math.exp(-g.dampingRate*t),_=1-Math.exp(-t/g.creepTau),m=Math.exp(-t/g.recoveryTau),M=1-Math.exp(-t/.14),E=Math.exp(-t/.35);for(let v=0;v<d.length;v+=1){if(this.plasticMode)if(this.contact){const T=d[v]-i[v],N=this.plasticMemory[v]+(.86*T-this.plasticMemory[v])*M;this.plasticMemory[v]=Math.max(-.72,Math.min(.72,N)),this.memory[v]+=(.94*T-this.memory[v])*M}else this.memory[v]=this.plasticMemory[v]+(this.memory[v]-this.plasticMemory[v])*E;else this.contact?this.memory[v]+=(g.memoryFraction*(d[v]-i[v])-this.memory[v])*_:this.memory[v]*=m;this.targets[v]=i[v]+this.memory[v],d[v]+=this.velocity[v]*p*t}for(let v=0;v<this.edgeTargets.length;v+=1){const T=l[v*2]*3,N=l[v*2+1]*3,A=this.targets;this.edgeTargets[v]=Math.hypot(A[T]-A[N],A[T+1]-A[N+1],A[T+2]-A[N+2])}for(let v=0;v<h.length;v+=1){const T=v*4,N=Pl(this.targets,u[T],u[T+1],u[T+2],u[T+3]),A=this.plasticMode?.28:this.spec.compressibility;this.volumeTargets[v]=Math.max(h[v]*.4,h[v]+(N-h[v])*A)}const b=this.contact,C=Math.min(...this.cage.radii);if(b)for(let v=0;v<s.length;v+=1){const T=i[v*3]-b.point[0],N=i[v*3+1]-b.point[1],A=i[v*3+2]-b.point[2],L=T*T+N*N+A*A,O=C*(.65+.48*Math.sqrt(b.intensity))*(1+.22*(b.sustain??0));this.influence[v]=Math.exp(-2.5*L/(O*O))}this.edgeLambda.fill(0),this.volumeLambda.fill(0);for(let v=0;v<6;v+=1){this.solveEdges(t),this.solveVolumes(t,!1);const N=1/(1+g.tetherCompliance/(t*t))/6;for(let A=0;A<s.length;A+=1){const L=A*3;if(!s[A]){d[L]=i[L],d[L+1]=i[L+1],d[L+2]=i[L+2];continue}for(let O=0;O<3;O+=1)d[L+O]+=(this.targets[L+O]-d[L+O])*N;if(b&&this.influence[A]>.012){const O=this.influence[A],y=C*.65*b.intensity*O*(1+.95*(b.sustain??0)),R=(d[L]-i[L])*b.normal[0]+(d[L+1]-i[L+1])*b.normal[1]+(d[L+2]-i[L+2])*b.normal[2],B=Math.min(0,-y-R)/(1+g.contactCompliance/(t*t*O));for(let I=0;I<3;I+=1)d[L+I]+=b.normal[I]*B;if(this.plasticMode&&b.tangent){const I=.045*O*(.4+b.intensity);d[L]+=b.tangent[0]*I,d[L+1]+=b.tangent[1]*I*.35,d[L+2]+=b.tangent[2]*I}}d[L+1]=Math.max(.035,d[L+1])}this.solveVolumes(t,!0)}let x=!0;for(let v=0;v<h.length;v+=1){const T=v*4;if(Pl(d,u[T],u[T+1],u[T+2],u[T+3])<h[v]*.17){x=!1;break}}for(let v=0;v<d.length;v+=1)if(!Number.isFinite(d[v])||Math.abs(d[v]-i[v])>2.5){x=!1;break}if(!x)d.set(this.previous),this.velocity.fill(0),this.memory.set(this.previousMemory),this.plasticMemory.set(this.previousPlasticMemory),this.safetyBackoffs+=1;else for(let v=0;v<d.length;v+=1)this.velocity[v]=(d[v]-this.previous[v])/t}solveEdges(t){const{edges:i,inverseMass:s}=this.cage,l=this.positions,u=this.config.edgeCompliance/(t*t);for(let h=0;h<this.edgeTargets.length;h+=1){const d=i[h*2],g=i[h*2+1],p=d*3,_=g*3,m=s[d]+s[g];if(!m)continue;const M=l[p]-l[_],E=l[p+1]-l[_+1],b=l[p+2]-l[_+2],C=Math.hypot(M,E,b);if(C<1e-8)continue;const x=(-(C-this.edgeTargets[h])-u*this.edgeLambda[h])/(m+u);this.edgeLambda[h]+=x;const v=x/C;l[p]+=M*v*s[d],l[p+1]+=E*v*s[d],l[p+2]+=b*v*s[d],l[_]-=M*v*s[g],l[_+1]-=E*v*s[g],l[_+2]-=b*v*s[g]}}solveVolumes(t,i){const{tets:s,volumes:l,inverseMass:u}=this.cage,h=this.positions,d=this.gradient,g=i?0:this.config.volumeCompliance/(t*t);for(let p=0;p<l.length;p+=1){const _=p*4,m=s[_]*3,M=s[_+1]*3,E=s[_+2]*3,b=s[_+3]*3,C=Pl(h,s[_],s[_+1],s[_+2],s[_+3]),x=i?l[p]*.22:this.volumeTargets[p];if(i&&C>=x)continue;const v=h[M]-h[m],T=h[M+1]-h[m+1],N=h[M+2]-h[m+2],A=h[E]-h[m],L=h[E+1]-h[m+1],O=h[E+2]-h[m+2],y=h[b]-h[m],R=h[b+1]-h[m+1],B=h[b+2]-h[m+2],I=1/(6*l[p]);d[3]=(L*B-O*R)*I,d[4]=(O*y-A*B)*I,d[5]=(A*R-L*y)*I,d[6]=(R*N-B*T)*I,d[7]=(B*v-y*N)*I,d[8]=(y*T-R*v)*I,d[9]=(T*O-N*L)*I,d[10]=(N*A-v*O)*I,d[11]=(v*L-T*A)*I;for(let G=0;G<3;G+=1)d[G]=-d[3+G]-d[6+G]-d[9+G];let V=g;for(let G=0;G<4;G+=1)for(let F=0;F<3;F+=1)V+=u[s[_+G]]*d[G*3+F]**2;if(V<1e-12)continue;const W=i?0:this.volumeLambda[p],it=(-(C-x)/l[p]-g*W)/V;i||(this.volumeLambda[p]+=it);for(let G=0;G<4;G+=1)for(let F=0;F<3;F+=1)h[s[_+G]*3+F]+=u[s[_+G]]*it*d[G*3+F]}}maxDisplacement(){let t=0;for(let i=0;i<this.positions.length;i+=3){const s=Math.hypot(this.positions[i]-this.targets[i],this.positions[i+1]-this.targets[i+1],this.positions[i+2]-this.targets[i+2]),l=this.plasticMode?Math.hypot(this.memory[i]-this.plasticMemory[i],this.memory[i+1]-this.plasticMemory[i+1],this.memory[i+2]-this.plasticMemory[i+2]):Math.hypot(this.memory[i],this.memory[i+1],this.memory[i+2]);t=Math.max(t,s,l)}return t}}class fR{constructor(){this.accumulator=0,this.droppedSeconds=0}advance(t,i){if(!Number.isFinite(t)||t<0)return 0;if(t>.25)return this.accumulator=0,this.droppedSeconds+=t,0;this.accumulator+=t;let s=0;for(;this.accumulator+1e-10>=ar&&s<8;)i(),this.accumulator-=ar,s+=1;return this.accumulator>=ar&&(this.droppedSeconds+=this.accumulator,this.accumulator=0),s}pause(){this.accumulator=0}}function hR(){const o=document.createElement("canvas");o.width=1024,o.height=1024;const t=o.getContext("2d"),i=t.createRadialGradient(512,512,40,512,512,500);i.addColorStop(0,"#ffffff"),i.addColorStop(.72,"#f4f6fa"),i.addColorStop(1,"#e8edf5"),t.fillStyle=i,t.fillRect(0,0,1024,1024),t.strokeStyle="rgba(120, 134, 160, 0.16)",t.lineWidth=2;for(const l of[160,290,410,492])t.beginPath(),t.arc(512,512,l,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(120, 134, 160, 0.1)",t.lineWidth=1.5,t.beginPath(),t.moveTo(512,24),t.lineTo(512,1e3),t.moveTo(24,512),t.lineTo(1e3,512),t.stroke();const s=new As(o);return s.colorSpace=$n,s}class dR{constructor(t,i,s="crispy",l="beads",u=()=>{}){this.canvas=t,this.onState=u,this.soundFeedback=void 0,this.onCrack=void 0,this.onMicroCreak=void 0,this.onMergedChange=void 0,this.disposed=!1,this.environment=void 0,this.clayBumpTexture=void 0,this.surfaceFX=void 0,this.crispyShell=void 0,this.innerCharms=void 0,this.clock=new fR,this.raycaster=new nb,this.angle=.38,this.isDark=!1,this.item=i,this.mode=s,this.inclusion=l,this.spec={...D1,color:i.color},this.held=!1,this.keyboard=!1,this.pressStart=0,this.startY=0,this.currentY=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.pointerNormal=[0,1,0],this.targetNormal=[0,1,0],this.haloEmbedding=null,this.pointer={active:!1,pressure:0},this.scene=new pM,this.camera=new Ui(36,1,.1,40),this.body=new qx(this.spec,i.shape),this.body.setPlasticMode(s==="crispy"),this.surface=kx(this.body.cage,34),this.geometry=this.makeGeometry(),this.visibleProbe=Xx(this.surface,Cs.logicalPoint),this.renderer=new Q3({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ll,this.renderer.outputColorSpace=$n,this.renderer.toneMapping=tm,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.mesh=new Be(this.geometry,new ir({color:this.spec.color,roughness:Il(this.spec).roughness,metalness:0})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.addLightsAndFloor(),this.rebuildCrispyShell(),this.rebuildInnerCharms(),this.rebuildSurfaceFX(),this.updateMaterial(),this.updateCamera(),this.refreshSurface(0)}addLightsAndFloor(){this.scene.add(new jE("#fff9f1","#8594b3",1.05));const t=new ip("#fff5e8",3);t.position.set(-3.8,4.8,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-4,t.shadow.camera.right=4,t.shadow.camera.top=4,t.shadow.camera.bottom=-4,t.shadow.bias=-2e-4,t.shadow.normalBias=.02,t.shadow.radius=3,this.scene.add(t);const i=new ip("#e5eeff",.65);i.position.set(3,2.5,4),this.scene.add(i);const s=new ip("#ece8ff",.9);s.position.set(1,4,-4),this.scene.add(s),this.shadowFloor=new Be(new yo(200,200),new VE({color:"#324c83",opacity:.1})),this.shadowFloor.rotation.x=-Math.PI/2,this.shadowFloor.receiveShadow=!0,this.scene.add(this.shadowFloor);const l=document.createElement("canvas");l.width=128,l.height=128;const u=l.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(49,68,113,.22)"),h.addColorStop(.5,"rgba(49,68,113,.12)"),h.addColorStop(1,"rgba(49,68,113,0)"),u.fillStyle=h,u.fillRect(0,0,128,128);const d=new As(l);this.contactShadow=new Be(new yo(3.5,3.5),new Gl({map:d,transparent:!0,depthWrite:!1})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.scene.add(this.contactShadow),this.glassPlinth=new Be(new dm(3,64),new bo({map:hR(),roughness:.92})),this.glassPlinth.rotation.x=-Math.PI/2,this.glassPlinth.position.y=.018,this.glassPlinth.visible=!1,this.glassPlinth.receiveShadow=!0,this.scene.add(this.glassPlinth),this.halo=new Be(new _m(.18,.19,48,1,Math.PI*.15,Math.PI*1.7),new Gl({color:"#ffffff",transparent:!0,opacity:.55,side:qi,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=3,this.scene.add(this.halo)}makeGeometry(){const t=new Vn;t.setAttribute("position",new bn(this.surface.rest.slice(),3));const i=new Float32Array(this.surface.rest.length).fill(1);t.setAttribute("color",new bn(i,3));const s=this.surface.rest.length/3,l=new Float32Array(s*2);for(let u=0;u<s;u+=1){const h=this.surface.logical[u*3],d=this.surface.logical[u*3+1],g=this.surface.logical[u*3+2];l[u*2]=(Math.atan2(g,h)/(2*Math.PI)+.5)*4,l[u*2+1]=(d+1)/2*4}return t.setAttribute("uv",new bn(l,2)),t.setIndex(new bn(this.surface.indices,1)),t.computeVertexNormals(),this.referenceNormals=t.getAttribute("normal").array.slice(),t.computeBoundingSphere(),t}ensureClayBumpTexture(){if(this.clayBumpTexture)return this.clayBumpTexture;const t=document.createElement("canvas");t.width=256,t.height=256;const i=t.getContext("2d"),s=i.createImageData(256,256);let l=7919;for(let h=0;h<s.data.length;h+=4){l=l*1664525+1013904223>>>0;const d=105+(l>>>24)*.45;s.data[h]=d,s.data[h+1]=d,s.data[h+2]=d,s.data[h+3]=255}i.putImageData(s,0,0);const u=new As(t);return u.wrapS=Wi,u.wrapT=Wi,this.clayBumpTexture=u,u}updateCamera(){const t=this.body.cage.radii[1]*.95,s=this.item.shape==="kitty-paw"?3.15:4.3;this.camera.position.set(Math.sin(this.angle)*5.3,t+(s-t),Math.cos(this.angle)*5.3),this.camera.lookAt(0,t,0),this.camera.updateMatrixWorld()}resize(t,i){!t||!i||(this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.updateCamera())}setTheme(t){this.isDark=t,this.shadowFloor.material.opacity=t?.28:.1,this.contactShadow.material.opacity=t?.45:1}setConfig(t,i,s){const l=this.item.shape!==t.shape,u=this.mode!==i,h=this.inclusion!==s,d=l||this.item.hasFace!==t.hasFace||u;this.item=t,this.mode=i,this.inclusion=s,this.spec={...this.spec,color:t.color},l?this.rebuildBody():(this.body.setMaterial(this.spec),this.body.setPlasticMode(i==="crispy"),u&&(this.body.reset(),this.rebuildCrispyShell()),h&&this.rebuildInnerCharms(),d&&this.rebuildSurfaceFX()),this.updateMaterial(),this.refreshSurface(0)}rebuildBody(){const t=new qx(this.spec,this.item.shape);t.setPlasticMode(this.mode==="crispy");const i=kx(t.cage,34),s=this.geometry;this.pointerUp(),this.body=t,this.surface=i,this.geometry=this.makeGeometry(),this.mesh.geometry=this.geometry,s.dispose(),this.clock.pause(),this.visibleProbe=Xx(this.surface,Cs.logicalPoint),this.updateCamera(),this.rebuildCrispyShell(),this.rebuildInnerCharms(),this.rebuildSurfaceFX()}rebuildInnerCharms(){this.innerCharms&&(this.scene.remove(this.innerCharms.group),this.innerCharms.dispose(),this.innerCharms=void 0),this.inclusion!=="none"&&(this.innerCharms=new oR(this.body.cage,this.inclusion,this.ensureEnvironment()),this.scene.add(this.innerCharms.group),this.innerCharms.update(this.body.positions,0,null))}rebuildCrispyShell(){this.crispyShell&&(this.scene.remove(this.crispyShell.group),this.crispyShell.dispose(),this.crispyShell=void 0),this.mode==="crispy"&&(this.crispyShell=new tR(this.surface,this.item.crispyShellColor??this.item.color,this.item.crispyDoughColor??"#d6f5ff",this.item.crispyFractureColor,this.ensureEnvironment()),this.scene.add(this.crispyShell.group))}rebuildSurfaceFX(){this.surfaceFX&&(this.scene.remove(this.surfaceFX.group),this.surfaceFX.dispose(),this.surfaceFX=void 0),this.mode!=="crispy"&&(this.surfaceFX=new cR(this.surface,{hasFace:this.item.hasFace,mode:this.mode}),this.scene.add(this.surfaceFX.group),this.surfaceFX.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array))}ensureEnvironment(){if(!this.environment){const t=new kl(this.renderer),i=new j3;this.environment=t.fromScene(i,.04),i.dispose(),t.dispose()}return this.environment.texture}updateMaterial(){const t=this.mesh.material,i=this.mode==="crispy",s=this.mode==="glass",l=this.mode==="sparkle",u=this.inclusion!=="none";if(i)this.mesh.receiveShadow=!1,t.color.set("#ffffff"),t.vertexColors=!0,t.emissive.set(this.item.crispyDoughColor??"#d6f5ff"),t.emissiveIntensity=.16,t.roughness=u?.42:.9,t.bumpMap=this.ensureClayBumpTexture(),t.bumpScale=u?.008:.014,t.transmission=u?.46:0,t.ior=1.36,t.thickness=.6,t.attenuationColor.set(this.item.crispyDoughColor??"#d6f5ff"),t.attenuationDistance=u?2.4:1/0,t.clearcoat=0,t.clearcoatRoughness=.8,t.envMap=u?this.ensureEnvironment():null,t.envMapIntensity=u?.55:.18;else{this.mesh.receiveShadow=!0,t.vertexColors=!1,t.emissive.set("#000000"),t.emissiveIntensity=0,t.bumpMap=null,t.color.set(this.spec.color);const h=l&&u;t.roughness=s?.09:h?.22:l?.4:Il(this.spec).roughness,t.transmission=s?.91:h?.62:0,t.ior=1.38,t.thickness=s?.9:.65,t.attenuationColor.set(this.spec.color),t.attenuationDistance=s?2.8:h?2.2:1/0,t.clearcoat=s?1:l?.45:0,t.clearcoatRoughness=.12,t.envMapIntensity=s?1.1:h?.7:.25,t.envMap=s||h?this.ensureEnvironment():null}t.needsUpdate=!0,this.glassPlinth.visible=s}rotate(){this.pointerUp(),this.angle+=Math.PI/2,this.updateCamera()}reset(){this.pointerUp(),this.body.reset(),this.crispyShell?.reset(),this.innerCharms?.reset(),this.clock.pause(),this.refreshSurface(0),this.onState("idle")}hit(t,i){const s=this.canvas.getBoundingClientRect();this.raycaster.setFromCamera(new ge((t-s.left)/Math.max(s.width,1)*2-1,1-(i-s.top)/Math.max(s.height,1)*2),this.camera);const l=this.raycaster.intersectObject(this.mesh,!1)[0];if(!l?.face)return null;const u=this.geometry.getAttribute("position"),{a:h,b:d,c:g}=l.face,p=new $().fromBufferAttribute(u,h),_=new $().fromBufferAttribute(u,d),m=new $().fromBufferAttribute(u,g),M=Li.getBarycoord(l.point,p,_,m,new $);if(!M)return null;const E=[0,0,0];for(let x=0;x<3;x+=1)E[x]=this.surface.rest[h*3+x]*M.x+this.surface.rest[d*3+x]*M.y+this.surface.rest[g*3+x]*M.z;const b=new bn(this.referenceNormals,3),C=new $().fromBufferAttribute(b,h).multiplyScalar(M.x).addScaledVector(new $().fromBufferAttribute(b,d),M.y).addScaledVector(new $().fromBufferAttribute(b,g),M.z).normalize();return{ref:E,normal:C.toArray(),world:l.point.clone(),embedding:{nodes:[h,d,g],weights:[M.x,M.y,M.z]}}}moveHalo(t,i){this.halo.visible=!0;const s=this.crispyShell?.072:.022;this.halo.position.copy(t).addScaledVector(new $(...i),s),this.halo.quaternion.setFromUnitVectors(new $(0,0,1),new $(...i))}pointerDown(t,i){const s=this.hit(t,i);return s?(this.held=!0,this.keyboard=!1,this.pointer.active=!0,this.pressStart=this.body.time,this.startY=i,this.currentY=i,this.pointerPoint=s.ref,this.lastHitWorld=s.world.clone(),this.dragTangent=[0,0,0],this.pointerNormal=s.normal,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,s.normal),this.onState("pressing"),!0):!1}pointerMove(t,i){if(!this.held||this.keyboard)return;this.currentY=i;const s=this.hit(t,i);if(s){if(this.lastHitWorld){const l=s.world.x-this.lastHitWorld.x,u=s.world.y-this.lastHitWorld.y,h=s.world.z-this.lastHitWorld.z,d=this.pointerNormal,g=l*d[0]+u*d[1]+h*d[2],p=Math.max(-.5,Math.min(.5,(l-g*d[0])*6)),_=Math.max(-.5,Math.min(.5,(u-g*d[1])*6)),m=Math.max(-.5,Math.min(.5,(h-g*d[2])*6));this.dragTangent=[this.dragTangent[0]*.45+p*.55,this.dragTangent[1]*.45+_*.55,this.dragTangent[2]*.45+m*.55]}this.lastHitWorld=s.world.clone(),this.pointerPoint=s.ref,this.targetNormal=s.normal,this.haloEmbedding=s.embedding,this.moveHalo(s.world,this.pointerNormal)}}beginStandardPress(){this.held=!0,this.keyboard=!0,this.pointer.active=!0,this.pressStart=this.body.time,this.haloEmbedding=this.visibleProbe,this.onState("pressing")}pointerUp(){this.held=!1,this.keyboard=!1,this.pointer.active=!1,this.pointer.pressure=0,this.pointerPoint=null,this.lastHitWorld=null,this.dragTangent=[0,0,0],this.body.setContact(null),this.halo.visible=!1,this.haloEmbedding=null,this.onState("released")}getBeadContactInfo(){return!this.held||!this.body.contact?null:{active:!0,world:this.lastHitWorld?[this.lastHitWorld.x,this.lastHitWorld.y,this.lastHitWorld.z]:this.body.contact.point,normal:this.body.contact.normal,intensity:this.body.contact.intensity,tangent:this.dragTangent}}refreshSurface(t=1/60){const i=this.geometry.getAttribute("position");aR(this.body.cage,this.body.positions,this.surface,i.array),i.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere();const s=this.geometry.getAttribute("normal").array,l=this.geometry.getAttribute("color");this.crispyShell&&(this.crispyShell.update(i.array,s,l.array,t),l.needsUpdate=!0),this.innerCharms?.update(this.body.positions,t,this.getBeadContactInfo()),this.surfaceFX?.update(i.array,s)}update(t){const i=Number.isFinite(t)?Math.min(.05,Math.max(0,t)):ar,s=this.held||this.body.maxDisplacement()>1e-5;let l=0,u=!1;s?(this.clock.advance(t,()=>{if(this.held){const d=this.body.time-this.pressStart;if(this.keyboard)this.body.setContact(uR(this.body.cage,d));else if(this.pointerPoint){const g=1-Math.exp(-ar/.12),p=this.pointerNormal.map((m,M)=>m+(this.targetNormal[M]-m)*g),_=Math.hypot(...p)||1;this.pointerNormal=p.map(m=>m/_),this.body.setContact({point:this.pointerPoint,normal:this.pointerNormal,tangent:this.dragTangent,intensity:BM(d,(this.currentY-this.startY)/220),sustain:zM(d)})}}if(this.dragTangent[0]*=.92,this.dragTangent[1]*=.92,this.dragTangent[2]*=.92,this.body.step(),this.crispyShell&&this.body.contact){const d=this.crispyShell.applyContact(this.body.contact.point,this.body.contact.normal,this.body.contact.intensity,ar,this.dragTangent);l+=d.newlyCrackedCount,d.microCreaked&&(u=!0),this.onMergedChange?.(d.mergedRatio)}}),this.refreshSurface(i)):this.clock.pause(),s||(this.crispyShell&&this.crispyShell.update(this.geometry.getAttribute("position").array,this.geometry.getAttribute("normal").array,null,i),this.innerCharms&&this.innerCharms.update(this.body.positions,i,null)),l>0?this.onCrack?.(l):u&&this.onMicroCreak?.();const h=this.body.contact?.intensity??0;if(this.pointer.pressure=h,this.soundFeedback?.(h),this.haloEmbedding){const d=new $,g=new $,p=this.geometry.getAttribute("position"),_=this.geometry.getAttribute("normal");for(let m=0;m<3;m+=1)d.addScaledVector(new $().fromBufferAttribute(p,this.haloEmbedding.nodes[m]),this.haloEmbedding.weights[m]),g.addScaledVector(new $().fromBufferAttribute(_,this.haloEmbedding.nodes[m]),this.haloEmbedding.weights[m]);this.moveHalo(d,g.normalize().toArray())}this.renderer.render(this.scene,this.camera),!this.held&&this.body.maxDisplacement()<.009&&this.onState("idle")}dispose(){this.disposed=!0,this.crispyShell?.dispose(),this.innerCharms?.dispose(),this.clayBumpTexture?.dispose(),this.surfaceFX?.dispose(),this.environment?.dispose(),this.shadowFloor.geometry.dispose(),this.shadowFloor.material.dispose(),this.contactShadow.geometry.dispose(),this.contactShadow.material.map?.dispose(),this.contactShadow.material.dispose(),this.glassPlinth.geometry.dispose(),this.glassPlinth.material.map?.dispose(),this.glassPlinth.material.dispose(),this.halo.geometry.dispose(),this.halo.material.dispose(),this.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}function pR({id:o}){return o==="sugar-cube"?_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsxs("defs",{children:[_t.jsxs("linearGradient",{id:"g-cube-top",x1:"0",y1:"0",x2:"1",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#baf1fc"}),_t.jsx("stop",{offset:"100%",stopColor:"#7ad9ec"})]}),_t.jsxs("linearGradient",{id:"g-cube-left",x1:"0",y1:"0",x2:"0",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#65cce2"}),_t.jsx("stop",{offset:"100%",stopColor:"#41acc5"})]}),_t.jsxs("linearGradient",{id:"g-cube-right",x1:"0",y1:"0",x2:"1",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#47b3cc"}),_t.jsx("stop",{offset:"100%",stopColor:"#2e8fa8"})]})]}),_t.jsx("ellipse",{cx:"32",cy:"42",rx:"19",ry:"4",fill:"rgba(40,35,55,0.11)"}),_t.jsx("path",{d:"M13 17 Q32 7 51 17 Q53 18 52 20 L34 28 Q32 29 30 28 L12 20 Q11 18 13 17 Z",fill:"url(#g-cube-top)"}),_t.jsx("path",{d:"M12 19.5 L31 28.2 L31 41.5 Q31 42.5 29.5 42 L13.5 34.5 Q12 33.5 12 31.5 Z",fill:"url(#g-cube-left)"}),_t.jsx("path",{d:"M52 19.5 L31 28.2 L31 41.5 Q31 42.5 32.5 42 L50.5 34.5 Q52 33.5 52 31.5 Z",fill:"url(#g-cube-right)"}),_t.jsx("path",{d:"M21 15 Q31 11 40 15",fill:"none",stroke:"#ffffff",strokeWidth:"2.2",strokeLinecap:"round",opacity:"0.78"}),_t.jsx("path",{d:"M31 28 L35 23 L41 21",fill:"none",stroke:"#eefcff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.9"})]}):o==="berry-drop"?_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsx("defs",{children:_t.jsxs("radialGradient",{id:"g-drop",cx:"38%",cy:"34%",r:"68%",children:[_t.jsx("stop",{offset:"0%",stopColor:"#ffb7c9"}),_t.jsx("stop",{offset:"48%",stopColor:"#f27a96"}),_t.jsx("stop",{offset:"100%",stopColor:"#c94b6b"})]})}),_t.jsx("ellipse",{cx:"32",cy:"42.5",rx:"15",ry:"3.6",fill:"rgba(40,35,55,0.12)"}),_t.jsx("path",{d:"M32 5 C28 13 16 21 16 30.5 C16 38.5 23 42.5 32 42.5 C41 42.5 48 38.5 48 30.5 C48 21 36 13 32 5 Z",fill:"url(#g-drop)"}),_t.jsx("path",{d:"M24.5 23.5 C21.5 28.5 22.5 34 26.5 36.2",fill:"none",stroke:"#fff3f7",strokeWidth:"3.2",strokeLinecap:"round",opacity:"0.82"}),_t.jsx("circle",{cx:"27.5",cy:"18.5",r:"2",fill:"#ffffff",opacity:"0.75"})]}):o==="cheese-wedge"?_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsxs("defs",{children:[_t.jsxs("linearGradient",{id:"g-ch-top",x1:"0",y1:"0",x2:"1",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#ffec99"}),_t.jsx("stop",{offset:"100%",stopColor:"#f5c542"})]}),_t.jsxs("linearGradient",{id:"g-ch-front",x1:"0",y1:"0",x2:"0",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#f2aa24"}),_t.jsx("stop",{offset:"100%",stopColor:"#d48011"})]})]}),_t.jsx("ellipse",{cx:"34",cy:"41.5",rx:"22",ry:"4",fill:"rgba(40,35,55,0.11)"}),_t.jsx("path",{d:"M9 24 L37 9 L55 21 L55 37 L9 39 Z",fill:"url(#g-ch-front)",stroke:"#c7750e",strokeWidth:"0.6",strokeLinejoin:"round"}),_t.jsx("path",{d:"M9 24 L37 9 L55 21 L9 24 Z",fill:"url(#g-ch-top)"}),_t.jsx("path",{d:"M10.5 23.9 L53.5 21.1",fill:"none",stroke:"#fff5cc",strokeWidth:"1.5",strokeLinecap:"round",opacity:"0.85"}),_t.jsx("ellipse",{cx:"35",cy:"17.5",rx:"4.6",ry:"2.2",transform:"rotate(-10 35 17.5)",fill:"#d68b19"}),_t.jsx("ellipse",{cx:"35.3",cy:"17.9",rx:"3.5",ry:"1.4",transform:"rotate(-10 35.3 17.9)",fill:"#e8a42b"}),_t.jsx("circle",{cx:"21.5",cy:"31",r:"4.2",fill:"#ba6a0c"}),_t.jsx("circle",{cx:"22.1",cy:"31.7",r:"3.4",fill:"#d98718"}),_t.jsx("circle",{cx:"38.5",cy:"30",r:"5",fill:"#ba6a0c"}),_t.jsx("circle",{cx:"39.2",cy:"30.8",r:"4.1",fill:"#d98718"}),_t.jsx("circle",{cx:"49",cy:"27.5",r:"2.4",fill:"#ba6a0c"}),_t.jsx("circle",{cx:"49.4",cy:"27.9",r:"1.9",fill:"#d98718"})]}):o==="caramel-pudding"?_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsxs("defs",{children:[_t.jsxs("linearGradient",{id:"g-pud-body",x1:"0",y1:"0",x2:"1",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#fff0a8"}),_t.jsx("stop",{offset:"60%",stopColor:"#f5c95d"}),_t.jsx("stop",{offset:"100%",stopColor:"#dfa436"})]}),_t.jsxs("linearGradient",{id:"g-pud-top",x1:"0",y1:"0",x2:"0",y2:"1",children:[_t.jsx("stop",{offset:"0%",stopColor:"#d97a2b"}),_t.jsx("stop",{offset:"100%",stopColor:"#9e4914"})]})]}),_t.jsx("ellipse",{cx:"32",cy:"41.5",rx:"20",ry:"4",fill:"rgba(40,35,55,0.11)"}),_t.jsx("path",{d:"M13 36.5 L18.5 16 Q32 10 45.5 16 L51 36.5 Q32 43.5 13 36.5 Z",fill:"url(#g-pud-body)"}),_t.jsx("path",{d:"M18.2 17.5 C19.5 10.5 44.5 10.5 45.8 17.5 C44 21.5 40 18.5 37.5 21.5 C34.5 24.2 31.5 19.5 28.5 22 C25.5 24 22.5 19.5 19.8 21 C18.5 20 18 19 18.2 17.5 Z",fill:"url(#g-pud-top)"}),_t.jsx("ellipse",{cx:"28.5",cy:"14.5",rx:"6.5",ry:"2.2",fill:"#ffe1b0",opacity:"0.65"})]}):o==="kitty-paw"?_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsx("defs",{children:_t.jsxs("radialGradient",{id:"g-paw-base",cx:"42%",cy:"32%",r:"70%",children:[_t.jsx("stop",{offset:"0%",stopColor:"#ffdbe5"}),_t.jsx("stop",{offset:"65%",stopColor:"#f4acc0"}),_t.jsx("stop",{offset:"100%",stopColor:"#da7e98"})]})}),_t.jsx("ellipse",{cx:"32",cy:"42",rx:"18",ry:"3.8",fill:"rgba(40,35,55,0.11)"}),_t.jsx("ellipse",{cx:"16.5",cy:"21",rx:"5.6",ry:"6.8",transform:"rotate(-18 16.5 21)",fill:"url(#g-paw-base)"}),_t.jsx("ellipse",{cx:"26.5",cy:"14",rx:"5.8",ry:"7.2",transform:"rotate(-7 26.5 14)",fill:"url(#g-paw-base)"}),_t.jsx("ellipse",{cx:"37.5",cy:"14",rx:"5.8",ry:"7.2",transform:"rotate(7 37.5 14)",fill:"url(#g-paw-base)"}),_t.jsx("ellipse",{cx:"47.5",cy:"21",rx:"5.6",ry:"6.8",transform:"rotate(18 47.5 21)",fill:"url(#g-paw-base)"}),_t.jsx("path",{d:"M16 32 C16 23 24 20 32 20 C40 20 48 23 48 32 C48 39.5 41 42 32 42 C23 42 16 39.5 16 32 Z",fill:"url(#g-paw-base)"}),_t.jsx("ellipse",{cx:"16.8",cy:"21.5",rx:"3",ry:"3.8",transform:"rotate(-18 16.8 21.5)",fill:"#ff85a6",opacity:"0.72"}),_t.jsx("ellipse",{cx:"26.6",cy:"14.6",rx:"3.1",ry:"4",transform:"rotate(-7 26.6 14.6)",fill:"#ff85a6",opacity:"0.72"}),_t.jsx("ellipse",{cx:"37.4",cy:"14.6",rx:"3.1",ry:"4",transform:"rotate(7 37.4 14.6)",fill:"#ff85a6",opacity:"0.72"}),_t.jsx("ellipse",{cx:"47.2",cy:"21.5",rx:"3",ry:"3.8",transform:"rotate(18 47.2 21.5)",fill:"#ff85a6",opacity:"0.72"}),_t.jsx("path",{d:"M23.5 33.5 C23.5 28.5 27.5 26 32 26 C36.5 26 40.5 28.5 40.5 33.5 C40.5 37 36.8 38.2 32 37.4 C27.2 38.2 23.5 37 23.5 33.5 Z",fill:"#ff85a6",opacity:"0.78"}),_t.jsx("ellipse",{cx:"29",cy:"29.5",rx:"3.5",ry:"1.4",fill:"#ffffff",opacity:"0.55"})]}):_t.jsxs("svg",{viewBox:"0 0 64 48","aria-hidden":"true",className:"shape-thumbnail",children:[_t.jsx("defs",{children:_t.jsxs("radialGradient",{id:"g-taro",cx:"38%",cy:"30%",r:"68%",children:[_t.jsx("stop",{offset:"0%",stopColor:"#d6c8ff"}),_t.jsx("stop",{offset:"52%",stopColor:"#a388f0"}),_t.jsx("stop",{offset:"100%",stopColor:"#7758cc"})]})}),_t.jsx("ellipse",{cx:"32",cy:"41.5",rx:"20",ry:"4",fill:"rgba(40,35,55,0.12)"}),_t.jsx("ellipse",{cx:"32",cy:"26.5",rx:"22",ry:"15.5",fill:"url(#g-taro)"}),_t.jsx("ellipse",{cx:"25",cy:"18",rx:"9",ry:"3.8",transform:"rotate(-12 25 18)",fill:"#ffffff",opacity:"0.5"}),_t.jsx("ellipse",{cx:"20.5",cy:"29.5",rx:"3.2",ry:"1.5",fill:"#f79cb8",opacity:"0.75"}),_t.jsx("ellipse",{cx:"43.5",cy:"29.5",rx:"3.2",ry:"1.5",fill:"#f79cb8",opacity:"0.75"}),_t.jsx("circle",{cx:"25",cy:"27",r:"2.1",fill:"#2e233b"}),_t.jsx("circle",{cx:"39",cy:"27",r:"2.1",fill:"#2e233b"}),_t.jsx("circle",{cx:"24.3",cy:"26.3",r:"0.7",fill:"#ffffff"}),_t.jsx("circle",{cx:"38.3",cy:"26.3",r:"0.7",fill:"#ffffff"}),_t.jsx("path",{d:"M29.2 30 Q32 33 34.8 30",fill:"none",stroke:"#2e233b",strokeWidth:"1.8",strokeLinecap:"round"})]})}const FM="crispy-squishy:theme";function mR(){try{const o=document.documentElement.dataset.theme;if(o==="dark"||o==="light")return o==="dark";const t=window.localStorage.getItem(FM);return t==="dark"||t==="light"?t==="dark":!!(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)}catch{return!1}}function nr({name:o}){const t={back:"m12 19-7-7 7-7M19 12H5",moon:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",sun:"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",volume:"M11 5 6 9H2v6h4l5 4V5Zm4.54 3.46a5 5 0 0 1 0 7.07m3.53-10.6a10 10 0 0 1 0 14.14",mute:"M11 5 6 9H2v6h4l5 4V5Zm11 4-6 6m0-6 6 6",fullscreen:"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3",minimize:"M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3",reset:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8m0-5v5h5",rotate:"M21 12c0 1.66-4 3-9 3s-9-1.34-9-3 4-3 9-3c2.5 0 4.76.34 6.39.89M16 7l3 2.89L16 12.5",github:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2"};return _t.jsx("svg",{"aria-hidden":"true",className:"icon",viewBox:"0 0 24 24",fill:"none",children:_t.jsx("path",{d:t[o],stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"})})}function gR(){const[o,t]=ln.useState(hu[0].id),[i,s]=ln.useState("crispy"),[l,u]=ln.useState("beads"),[h,d]=ln.useState("idle"),[g,p]=ln.useState(mR),[_,m]=ln.useState(!0),[M,E]=ln.useState(!1),b=ln.useRef(null),C=ln.useRef(null),x=ln.useRef(null),v=ln.useRef(null),T=ln.useRef(_),N=ln.useRef(!1),A=ln.useRef(null),L=hu.find(F=>F.id===o)??hu[0];ln.useEffect(()=>{T.current=_,v.current&&(_||(v.current.disable(),x.current&&(x.current.soundFeedback=void 0,x.current.onCrack=void 0)))},[_]);const O=ln.useCallback(async()=>{if(!T.current)return;v.current||(v.current=new N1);const F=v.current;F.setMode(i),F.resume(),F.enabled?x.current&&!x.current.soundFeedback&&(x.current.soundFeedback=q=>F.update(q),x.current.onCrack=q=>F.triggerCrack(q),x.current.onMicroCreak=()=>F.triggerMicroCreak(),x.current.onMergedChange=q=>F.setMergedRatio(q)):await F.enable()&&x.current&&(x.current.soundFeedback=X=>F.update(X),x.current.onCrack=X=>F.triggerCrack(X),x.current.onMicroCreak=()=>F.triggerMicroCreak(),x.current.onMergedChange=X=>F.setMergedRatio(X))},[i]),y=F=>{F.button!==0||(O(),!x.current?.pointerDown(F.clientX,F.clientY))||(A.current=F.pointerId,F.currentTarget.setPointerCapture(F.pointerId),N.current=!0)},R=F=>{!N.current||A.current!==F.pointerId||x.current?.pointerMove(F.clientX,F.clientY)},B=F=>{A.current===F.pointerId&&(A.current=null,N.current=!1,x.current?.pointerUp())},I=F=>{(F.key===" "||F.key==="Enter")&&!F.repeat&&!N.current?(F.preventDefault(),O(),N.current=!0,x.current?.beginStandardPress()):F.key==="Escape"&&x.current?.reset()},V=F=>{(F.key===" "||F.key==="Enter")&&(F.preventDefault(),N.current=!1,x.current?.pointerUp())},W=ln.useCallback(()=>{N.current=!1,A.current=null,x.current?.reset()},[]),it=ln.useCallback(()=>{x.current?.rotate()},[]),G=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.()};return ln.useEffect(()=>{const F=C.current,q=b.current;if(!F||!q)return;const X=new dR(F,L,i,l,d);X.setTheme(g),x.current=X;const st=()=>{const P=q.getBoundingClientRect();X.resize(P.width,P.height)},et=new ResizeObserver(st);et.observe(q),st();let ut,xt=performance.now();const It=P=>{const Q=(P-xt)/1e3;xt=P,X.update(Q),ut=requestAnimationFrame(It)};ut=requestAnimationFrame(It);const Jt=()=>{document.hidden&&(v.current?.quiet(),X.pointerUp())};return document.addEventListener("visibilitychange",Jt),()=>{cancelAnimationFrame(ut),et.disconnect(),document.removeEventListener("visibilitychange",Jt),v.current?.quiet(),X.dispose(),x.current===X&&(x.current=null)}},[]),ln.useEffect(()=>{x.current?.setConfig(L,i,l),v.current?.setMode(i)},[L,i,l]),ln.useEffect(()=>{x.current?.setTheme(g);const F=g?"dark":"light";document.documentElement.dataset.theme=F,document.documentElement.classList.toggle("dark",g);const q=document.querySelector('meta[name="theme-color"]');q&&q.setAttribute("content",g?"#050505":"#ffffff");try{window.localStorage.setItem(FM,F)}catch{}},[g]),ln.useEffect(()=>{const F=()=>E(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",F),()=>document.removeEventListener("fullscreenchange",F)},[]),_t.jsxs("main",{className:`app-shell ${g?"is-dark":""}`,children:[_t.jsx("section",{ref:b,className:`stage-shell status-${h}`,children:_t.jsx("canvas",{ref:C,className:"stage-surface simulation-canvas",role:"application",tabIndex:"0","aria-label":`${L.name} (${i}) — 按住或拖动捏捏`,onPointerDown:y,onPointerMove:R,onPointerUp:B,onPointerCancel:B,onKeyDown:I,onKeyUp:V})}),_t.jsxs("nav",{className:"options-bar","aria-label":"造型与材质选择",children:[_t.jsxs("div",{className:"dock-nav-start",children:[_t.jsx("a",{className:"icon-button",href:"https://vintlin.com/","aria-label":"返回 vintlin.com",title:"vintlin.com",children:_t.jsx(nr,{name:"back"})}),_t.jsx("span",{className:"dock-divider","aria-hidden":"true"})]}),_t.jsx("div",{className:"shape-picker",role:"group","aria-label":"选择造型",children:hu.map(F=>_t.jsxs("button",{className:`shape-option ${F.id===o?"is-selected":""}`,type:"button",onClick:()=>t(F.id),title:F.note,"aria-pressed":F.id===o,children:[_t.jsx(pR,{id:F.id}),_t.jsx("span",{className:"shape-name",children:F.name})]},F.id))}),_t.jsx("span",{className:"dock-divider dock-divider-shapes","aria-hidden":"true"}),_t.jsxs("div",{className:"mode-pickers",children:[_t.jsx("div",{className:"finish-picker",role:"group","aria-label":"选择材质形态",children:C1.map(F=>_t.jsx("button",{type:"button",className:`finish-option ${i===F.id?"is-selected":""}`,onClick:()=>s(F.id),"aria-pressed":i===F.id,children:F.label},F.id))}),_t.jsx("span",{className:"dock-divider","aria-hidden":"true"}),_t.jsx("div",{className:"finish-picker inclusion-picker",role:"group","aria-label":"选择内部夹心",children:w1.map(F=>_t.jsx("button",{type:"button",className:`finish-option ${l===F.id?"is-selected":""}`,onClick:()=>u(F.id),"aria-pressed":l===F.id,children:F.label},F.id))})]}),_t.jsx("span",{className:"dock-divider dock-divider-modes","aria-hidden":"true"}),_t.jsxs("div",{className:"option-actions",role:"group","aria-label":"画布操作",children:[_t.jsx("button",{className:"icon-button",type:"button",onClick:it,"aria-label":"旋转视角",title:"旋转",children:_t.jsx(nr,{name:"rotate"})}),_t.jsx("button",{className:"icon-button",type:"button",onClick:()=>m(F=>!F),"aria-label":_?"关闭音效":"开启音效","aria-pressed":_,title:_?"静音":"开启音效",children:_t.jsx(nr,{name:_?"volume":"mute"})}),_t.jsx("button",{className:"icon-button",type:"button",onClick:W,"aria-label":"复原造型",title:"复原",children:_t.jsx(nr,{name:"reset"})}),_t.jsx("button",{className:"icon-button",type:"button",onClick:G,"aria-label":M?"退出全屏":"全屏显示",title:M?"退出全屏":"全屏",children:_t.jsx(nr,{name:M?"minimize":"fullscreen"})})]}),_t.jsxs("div",{className:"dock-nav-end",children:[_t.jsx("span",{className:"dock-divider","aria-hidden":"true"}),_t.jsx("a",{className:"icon-button",href:"https://github.com/VintLin/crispy-squishy",target:"_blank",rel:"noopener noreferrer","aria-label":"在 GitHub 查看 Crispy Squishy",title:"GitHub",children:_t.jsx(nr,{name:"github"})}),_t.jsx("button",{className:"icon-button",type:"button",onClick:()=>p(F=>!F),"aria-label":g?"切换到浅色主题":"切换到深色主题",title:g?"切换到浅色主题":"切换到深色主题",children:_t.jsx(nr,{name:g?"sun":"moon"})})]})]})]})}R1.createRoot(document.getElementById("root")).render(_t.jsx(ln.StrictMode,{children:_t.jsx(gR,{})}));
