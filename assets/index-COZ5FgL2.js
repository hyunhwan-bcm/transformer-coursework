var o=Object.create,h=Object.defineProperty,v=Object.getOwnPropertyDescriptor,it=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of it(t))!a.call(e,i)&&i!==n&&(r=v(t,i),h(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&D(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function te(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&D(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(te)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,E=re.port2;re.port1.onmessage=te,ne=function(){E.postMessage(null)}}else ne=function(){_(te,0)};function D(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,D(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),l=e(((e,t)=>{t.exports=c()})),u=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function ee(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function E(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,E(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),E(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=function(e,t){return ee(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=E(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=E(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return E(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function D(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ie(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var O=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ae(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,O)}catch(e){O(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function oe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ae(oe.bind(null,e))}var se={map:D,forEach:function(e,t,n){D(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return D(e,function(){t++}),t},toArray:function(e){return D(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=se,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=oe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ee(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return ee(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ie}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ae,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),p=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=f()})),m=e((e=>{var t=l(),n=d(),r=p();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function x(e,t,n){return e===n||e===t&&(y=e,!0)}function S(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ee=Symbol.for(`react.element`),te=Symbol.for(`react.transitional.element`),ne=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),E=Symbol.for(`react.strict_mode`),D=Symbol.for(`react.profiler`),ie=Symbol.for(`react.consumer`),O=Symbol.for(`react.context`),ae=Symbol.for(`react.forward_ref`),oe=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:typeof(e=he&&e[he]||e[`@@iterator`])==`function`?e:null}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case D:return`Profiler`;case E:return`StrictMode`;case oe:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ne:return`Portal`;case O:return e.displayName||`Context`;case ie:return(e._context.displayName||`Context`)+`.Consumer`;case ae:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ce:return(t=e.displayName||null)===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,k=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},Se=[],Ce=-1;function we(e){return{current:e}}function Te(e){0>Ce||(e.current=Se[Ce],Se[Ce]=null,Ce--)}function Ee(e,t){Ce++,Se[Ce]=e.current,e.current=t}var et=we(null),tt=we(null),nt=we(null),rt=we(null);function it(e,t){switch(Ee(nt,t),Ee(tt,e),Ee(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Te(et),Ee(et,e)}function A(){Te(et),Te(tt),Te(nt)}function j(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,Ee(rt,e)),t=et.current;var n=_6(t,e.type);t!==n&&(Ee(tt,e),Ee(et,n))}function at(e){tt.current===e&&(Te(et),Te(tt)),rt.current===e&&(Te(rt),Cx._currentValue=xe)}var ot,st;function ct(e){if(ot===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ot=t&&t[1]||``,st=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ot+e+st}var lt=!1;function ut(e,t){if(!e||lt)return``;lt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{lt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ct(n):``}function dt(e,t){switch(e.tag){case 26:case 27:case 5:return ct(e.type);case 16:return ct(`Lazy`);case 13:return e.child!==t&&t!==null?ct(`Suspense Fallback`):ct(`Suspense`);case 19:return ct(`SuspenseList`);case 0:case 15:return ut(e.type,!1);case 11:return ut(e.type.render,!1);case 1:return ut(e.type,!0);case 31:return ct(`Activity`);case 30:return ct(`ViewTransition`);default:return``}}function ft(e){try{var t=``,n=null;do t+=dt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var pt=Object.prototype.hasOwnProperty,mt=t.unstable_scheduleCallback,ht=t.unstable_cancelCallback,gt=t.unstable_shouldYield,_t=t.unstable_requestPaint,vt=t.unstable_now,yt=t.unstable_getCurrentPriorityLevel,bt=t.unstable_ImmediatePriority,xt=t.unstable_UserBlockingPriority,St=t.unstable_NormalPriority,Ct=t.unstable_LowPriority,wt=t.unstable_IdlePriority,Tt=t.log,Et=t.unstable_setDisableYieldValue,en=null,tn=null;function nn(e){if(typeof Tt==`function`&&Et(e),tn&&typeof tn.setStrictMode==`function`)try{tn.setStrictMode(en,e)}catch{}}var rn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(an(e)/on|0)|0},an=Math.log,on=Math.LN2,sn=256,cn=262144,ln=4194304;function un(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function dn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=un(n)):i=un(o):i=un(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=un(n)):i=un(o):i=un(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function fn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-rn(n),i=1<<r;t|=e[r],n&=~i}return t}function mn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function hn(){var e=ln;return!((ln<<=1)&62914560)&&(ln=4194304),e}function gn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _n(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-rn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function yn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-rn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bn(e,t){var n=t&-t;return((n=n&42?1:xn(n))&(e.suspendedLanes|t))===0?n:0}function xn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Sn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Cn(){var e=be.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function wn(e,t){var n=be.p;try{return be.p=e,t()}finally{be.p=n}}var Tn=Math.random().toString(36).slice(2),En=`__reactFiber$`+Tn,er=`__reactProps$`+Tn,tr=`__reactContainer$`+Tn,nr=`__reactEvents$`+Tn,rr=`__reactListeners$`+Tn,ir=`__reactHandles$`+Tn,ar=`__reactResources$`+Tn,or=`__reactMarker$`+Tn,sr=`__reactLoad$`+Tn;function cr(e){delete e[En],delete e[er],delete e[rr],delete e[ir]}function lr(e){var t;if(t=e[En])return t;for(var n=e.parentNode;n;){if(t=n[tr]||n[En]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[En])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function ur(e){if(e=e[En]||e[tr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function dr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function fr(e){var t=e[ar];return t||=e[ar]={hoistableStyles:new Map,hoistableScripts:new Map}}function pr(e){e[or]=!0}function mr(e){e[sr]=void 0}var hr=new Set,gr={};function _r(e,t){M(e,t),M(e+`Capture`,t)}function M(e,t){for(gr[e]=t,e=0;e<t.length;e++)hr.add(t[e])}var vr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),yr={},br={},xr=!1;function Sr(){var e=xr;return xr=!1,e}function N(e,t,n){if(pt.call(br,t)||!pt.call(yr,t)&&(vr.test(t)?br[t]=!0:(yr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Cr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function wr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Tr(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Er(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ei(e){if(!e._valueTracker){var t=Er(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function ti(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Er(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ni=/[\n"\\]/g;function ri(e){return e.replace(ni,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ii(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Tr(t)):e.value!==``+Tr(t)&&(e.value=``+Tr(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):oi(e,Tr(n)):o===`number`&&e.value==t?oi(e,Tr(e.value)):oi(e,Tr(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Tr(s):e.removeAttribute(`name`)}function ai(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ei(e);return}n=n==null?``:``+Tr(n),t=t==null?n:``+Tr(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ei(e)}function oi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function si(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Tr(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ci(e,t,n){t!=null&&((t=``+Tr(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Tr(n)}function li(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=Tr(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ei(e)}function ui(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var di=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function fi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||di.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function pi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,xr=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(fi(e,a,r),xr=!0)}else for(var o in t)t.hasOwnProperty(o)&&fi(e,o,t[o])}function mi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var hi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),P=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gi(e){return P.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function _i(){}var vi=null;function yi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bi=null,xi=null;function Si(e){var t=ur(e);if(t&&(e=t.stateNode)){var n=e[er]||null;switch(e=t.stateNode,t.type){case`input`:if(ii(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ri(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[er]||null;if(!a)throw Error(i(90));ii(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ti(r)}break;case`textarea`:ci(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&si(e,!!n.multiple,t,!1)}}}var Ci=!1;function wi(e,t,n){if(Ci)return e(t,n);Ci=!0;try{return e(t)}finally{if(Ci=!1,(bi!==null||xi!==null)&&(S2(),bi&&(t=bi,e=xi,xi=bi=null,Si(t),e)))for(t=0;t<e.length;t++)Si(e[t])}}function Ti(e,t){var n=e.stateNode;if(n===null)return null;var r=n[er]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Ei=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ea=!1;if(Ei)try{var ta={};Object.defineProperty(ta,"passive",{get:function(){ea=!0}}),window.addEventListener(`test`,ta,ta),window.removeEventListener(`test`,ta,ta)}catch{ea=!1}var na=null,ra=null,ia=null;function aa(){if(ia)return ia;var e,t=ra,n=t.length,r,i=`value`in na?na.value:na.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ia=i.slice(e,1<r?1-r:void 0)}function oa(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function sa(){return!0}function ca(){return!1}function la(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?sa:ca,this.isPropagationStopped=ca,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=sa)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=sa)},persist:function(){},isPersistent:sa}),t}var F={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ua=la(F),da=T({},F,{view:0,detail:0}),fa=la(da),pa,ma,ha,ga=T({},da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ha&&(ha&&e.type===`mousemove`?(pa=e.screenX-ha.screenX,ma=e.screenY-ha.screenY):ma=pa=0,ha=e),pa)},movementY:function(e){return`movementY`in e?e.movementY:ma}}),_a=la(ga),va=la(T({},ga,{dataTransfer:0})),ya=la(T({},da,{relatedTarget:0})),ba=la(T({},F,{animationName:0,elapsedTime:0,pseudoElement:0})),xa=la(T({},F,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Sa=la(T({},F,{data:0})),Ca={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},wa={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Ta={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Ea(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ta[e])?!!t[e]:!1}function eo(){return Ea}var to=la(T({},da,{key:function(e){if(e.key){var t=Ca[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=oa(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?wa[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eo,charCode:function(e){return e.type===`keypress`?oa(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?oa(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),no=la(T({},ga,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),I=la(T({},F,{submitter:0})),L=la(T({},da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eo})),R=la(T({},F,{propertyName:0,elapsedTime:0,pseudoElement:0})),z=la(T({},ga,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ro=la(T({},F,{newState:0,oldState:0,source:0})),io=[9,13,27,32],ao=Ei&&`CompositionEvent`in window,B=null;Ei&&`documentMode`in document&&(B=document.documentMode);var oo=Ei&&`TextEvent`in window&&!B,so=Ei&&(!ao||B&&8<B&&11>=B),co=` `,lo=!1;function V(e,t){switch(e){case`keyup`:return io.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function uo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var fo=!1,po={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!po[e.type]:t===`textarea`}function ho(e,t,n,r){bi?xi?xi.push(r):xi=[r]:bi=r,t=e6(t,`onChange`),0<t.length&&(n=new ua(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var go=null,_o=null;function vo(e){y3(e,0)}function yo(e){if(ti(dr(e)))return e}function bo(e,t){if(e===`change`)return t}var H=!1;if(Ei){var xo;if(Ei){var So=`oninput`in document;if(!So){var Co=document.createElement(`div`);Co.setAttribute(`oninput`,`return;`),So=typeof Co.oninput==`function`}xo=So}else xo=!1;H=xo&&(!document.documentMode||9<document.documentMode)}function wo(){go&&(go.detachEvent(`onpropertychange`,To),_o=go=null)}function To(e){if(e.propertyName===`value`&&yo(_o)){var t=[];ho(t,_o,e,yi(e)),wi(vo,t)}}function Eo(e,t,n){e===`focusin`?(wo(),go=t,_o=n,go.attachEvent(`onpropertychange`,To)):e===`focusout`&&wo()}function es(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yo(_o)}function ts(e,t){if(e===`click`)return yo(t)}function ns(e,t){if(e===`input`||e===`change`)return yo(t)}var rs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function is(e,t){if(rs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!pt.call(t,i)||!rs(e[i],t[i]))return!1}return!0}function as(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function os(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ss(e,t){var n=os(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=os(n)}}function cs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?cs(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ls(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=as(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=as(e.document)}return t}function us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ds=Ei&&`documentMode`in document&&11>=document.documentMode,fs=null,ps=null,ms=null,hs=!1;function gs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;hs||fs==null||fs!==as(r)||(r=fs,`selectionStart`in r&&us(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ms&&is(ms,r)||(ms=r,r=e6(ps,`onSelect`),0<r.length&&(t=new ua(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=fs)))}function _s(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var vs={animationend:_s(`Animation`,`AnimationEnd`),animationiteration:_s(`Animation`,`AnimationIteration`),animationstart:_s(`Animation`,`AnimationStart`),transitionrun:_s(`Transition`,`TransitionRun`),transitionstart:_s(`Transition`,`TransitionStart`),transitioncancel:_s(`Transition`,`TransitionCancel`),transitionend:_s(`Transition`,`TransitionEnd`)},ys={},bs={};Ei&&(bs=document.createElement(`div`).style,`AnimationEvent`in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),`TransitionEvent`in window||delete vs.transitionend.transition);function xs(e){if(ys[e])return ys[e];if(!vs[e])return e;var t=vs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in bs)return ys[e]=t[n];return e}var Ss=xs(`animationend`),Cs=xs(`animationiteration`),U=xs(`animationstart`),ws=xs(`transitionrun`),Ts=xs(`transitionstart`),Es=xs(`transitioncancel`),ec=xs(`transitionend`),tc=new Map,nc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);nc.push(`scrollEnd`);function W(e,t){tc.set(e,t),_r(t,[e])}var rc=0;function ic(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=r2.identifierPrefix;var n=rc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ac(e){if(e==null||typeof e==`string`)return e;var t=null,n=d2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function oc(e,t){return e=ac(e),(t=ac(t))==null?e===`auto`?null:e:t===`auto`?null:t}var sc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},cc=[],lc=0,uc=0;function dc(){for(var e=lc,t=uc=lc=0;t<e;){var n=cc[t];cc[t++]=null;var r=cc[t];cc[t++]=null;var i=cc[t];cc[t++]=null;var a=cc[t];if(cc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&hc(n,i,a)}}function fc(e,t,n,r){cc[lc++]=e,cc[lc++]=t,cc[lc++]=n,cc[lc++]=r,uc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function pc(e,t,n,r){return fc(e,t,n,r),G(e)}function mc(e,t){return fc(e,null,null,t),G(e)}function hc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-rn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function G(e){if(50<f2)throw f2=0,p2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var gc={};function _c(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vc(e,t,n,r){return new _c(e,t,n,r)}function yc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function bc(e,t){var n=e.alternate;return n===null?(n=vc(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function xc(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Sc(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)yc(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,et.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=vc(31,n,t,a),e.elementType=ue,e.lanes=o,e;case re:return Cc(n.children,a,o,t);case E:s=8,a|=24;break;case D:return e=vc(12,n,t,a|2),e.elementType=D,e.lanes=o,e;case oe:return e=vc(13,n,t,a),e.elementType=oe,e.lanes=o,e;case se:return e=vc(19,n,t,a),e.elementType=se,e.lanes=o,e;case de:case pe:return e=a|32,e=vc(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case O:s=10;break e;case ie:s=9;break e;case ae:s=11;break e;case ce:s=14;break e;case le:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=vc(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Cc(e,t,n,r){return e=vc(7,e,r,t),e.lanes=n,e}function wc(e,t,n){return e=vc(6,e,null,t),e.lanes=n,e}function Tc(e){var t=vc(18,null,null,0);return t.stateNode=e,t}function Ec(e,t,n){return t=vc(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var el=new WeakMap;function tl(e,t){if(typeof e==`object`&&e){var n=el.get(e);return n===void 0?(t={value:e,source:t,stack:ft(t)},el.set(e,t),t):n}return{value:e,source:t,stack:ft(t)}}var nl=[],rl=0,il=null,al=0,K=[],ol=0,sl=null,cl=1,ll=``;function ul(e,t){nl[rl++]=al,nl[rl++]=il,il=e,al=t}function dl(e,t,n){K[ol++]=cl,K[ol++]=ll,K[ol++]=sl,sl=e;var r=cl;e=ll;var i=32-rn(r)-1;r&=~(1<<i),n+=1;var a=32-rn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,cl=1<<32-rn(t)+i|n<<i|r,ll=a+e}else cl=1<<a|n<<i|r,ll=e}function fl(e){e.return!==null&&(ul(e,1),dl(e,1,0))}function pl(e){for(;e===il;)il=nl[--rl],nl[rl]=null,al=nl[--rl],nl[rl]=null;for(;e===sl;)sl=K[--ol],K[ol]=null,ll=K[--ol],K[ol]=null,cl=K[--ol],K[ol]=null}function ml(e,t){K[ol++]=cl,K[ol++]=ll,K[ol++]=sl,cl=t.id,ll=t.overflow,sl=e}var hl=null,gl=null,q=!1,_l=null,vl=!1,yl=Error(i(519));function bl(e){throw El(tl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),yl}function xl(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[En]=e,t[er]=r,n){case`dialog`:b3(`cancel`,t),b3(`close`,t);break;case`iframe`:case`object`:case`embed`:b3(`load`,t);break;case`video`:case`audio`:for(n=0;n<_3.length;n++)b3(_3[n],t);break;case`source`:b3(`error`,t);break;case`img`:case`image`:case`link`:b3(`error`,t),b3(`load`,t);break;case`details`:b3(`toggle`,t);break;case`input`:b3(`invalid`,t),ai(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:b3(`invalid`,t);break;case`textarea`:b3(`invalid`,t),li(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||o6(t.textContent,n)?(r.popover!=null&&(b3(`beforetoggle`,t),b3(`toggle`,t)),r.onScroll!=null&&b3(`scroll`,t),r.onScrollEnd!=null&&b3(`scrollend`,t),r.onClick!=null&&(t.onclick=_i),t=!0):t=!1,t||bl(e,!0)}function Sl(e){for(hl=e.return;hl;)switch(hl.tag){case 5:case 31:case 13:vl=!1;return;case 27:case 3:vl=!0;return;default:hl=hl.return}}function Cl(e){if(e!==hl)return!1;if(!q)return Sl(e),q=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&gl&&bl(e),Sl(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));gl=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));gl=p8(e)}else t===27?(t=gl,eb(e.type)?(e=f8,f8=null,gl=e):gl=t):gl=hl?d8(e.stateNode.nextSibling):null;return!0}function wl(){gl=hl=null,q=!1}function Tl(){var e=_l;return e!==null&&(Sy===null?Sy=e:Sy.push.apply(Sy,e),_l=null),e}function El(e){_l===null?_l=[e]:_l.push(e)}var eu=we(null),tu=null,nu=null;function ru(e,t,n){Ee(eu,t._currentValue),t._currentValue=n}function iu(e){e._currentValue=eu.current,Te(eu)}function au(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ou(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),au(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),au(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),au(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function su(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;rs(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===rt.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}a=a.return}return e!==null&&ou(t,e,n,r),t.flags|=262144,e!==null}function cu(e){for(e=e.firstContext;e!==null;){if(!rs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function J(e){tu=e,nu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function lu(e){return du(tu,e)}function uu(e,t){return tu===null&&J(e),du(e,t)}function du(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},nu===null){if(e===null)throw Error(i(308));nu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else nu=nu.next=t;return n}var fu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},pu=t.unstable_scheduleCallback,mu=t.unstable_NormalPriority,hu={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gu(){return{controller:new fu,data:new Map,refCount:0}}function _u(e){e.refCount--,e.refCount===0&&pu(mu,function(){e.controller.abort()})}function vu(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var yu=null,bu=null,xu=0,Su=0,Cu=null;function wu(){if(--xu===0&&(yu=null,bu!==null)){Cu!==null&&(Cu.status=`fulfilled`);var e=bu;bu=null,Su=0,Cu=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Tu(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Eu=k.S;k.S=function(e,t){if(Ty=vt(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(bu===null){var n=bu=[];xu=0,Su=p3(),Cu={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return xu++,t.then(wu,wu),t}(e,t),yu!==null)for(var n=e3;n!==null;)vu(n,yu),n=n.next;if((n=e.types)!==null){for(var r=e3;r!==null;)vu(r,n),r=r.next;if(Su!==0){(r=yu)===null&&(r=yu=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Eu!==null&&Eu(e,t)};var ed=we(null);function td(){var e=ed.current;return e===null?cy.pooledCache:e}function nd(e,t){t===null?Ee(ed,ed.current):Ee(ed,t.pool)}function rd(){var e=td();return e===null?null:{parent:hu._currentValue,pool:e}}var id=Error(i(460)),ad=Error(i(474)),od=Error(i(542)),sd={then:function(){}};function cd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function ld(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(_i,_i),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,pd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(_i,_i);else{if((e=cy)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,pd(e),e}throw dd=t,id}}function ud(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(dd=e,id):e}}var dd=null;function fd(){if(dd===null)throw Error(i(459));var e=dd;return dd=null,e}function pd(e){if(e===id||e===od)throw Error(i(483))}var md=null,hd=0;function gd(e){var t=hd;return hd+=1,md===null&&(md=[]),ld(md,e,t)}function _d(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function vd(e,t){throw t.$$typeof===ee?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function yd(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=bc(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?wc(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){var i=n.type;return i===re?(e=d(e,t,n.props.children,r,n.key),_d(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&ud(i)===t.type)?a(t,n.props):Sc(n.type,n.key,n.props,null,e.mode,r),_d(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?Ec(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?Cc(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=wc(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case te:return n=Sc(t.type,t.key,t.props,null,e.mode,n),_d(n,t),n.return=e,n;case ne:return t=Ec(t,e.mode,n),t.return=e,t;case le:return t=ud(t),f(e,t,n)}if(ye(t)||ge(t))return t=Cc(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,gd(t),n);if(t.$$typeof===O)return f(e,uu(e,t),n);vd(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case te:return n.key===i?l(e,t,n,r):null;case ne:return n.key===i?u(e,t,n,r):null;case le:return n=ud(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,gd(n),r);if(n.$$typeof===O)return p(e,t,uu(e,n),r);vd(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case te:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ne:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=ud(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,gd(r),i);if(r.$$typeof===O)return m(e,t,n,uu(t,r),i);vd(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===re&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case te:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===re){if(l.tag===7){n(c,l.sibling),d=a(l,u.props.children),_d(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===le&&ud(g)===l.type){n(c,l.sibling),d=a(l,u.props),_d(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===re?Cc(u.props.children,c.mode,d,u.key):Sc(u.type,u.key,u.props,null,c.mode,d),_d(d,u),d.return=c,c=d}return s(c);case ne:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=a(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=Ec(u,c.mode,d),d.return=c,c=d}return s(c);case le:return u=ud(u),h(c,l,u,d)}if(ye(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),q&&ul(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return q&&ul(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),q&&ul(i,h),l}(c,l,u,d);if(ge(u)){if(typeof(g=ge(u))!=`function`)throw Error(i(150));return u=g.call(u),function(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),q&&ul(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return q&&ul(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),q&&ul(a,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,gd(u),d);if(u.$$typeof===O)return h(c,l,uu(c,u),d);vd(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=a(l,u)):(n(c,l),d=wc(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{hd=0;var i=h(e,t,n,r);return md=null,i}catch(t){if(t===id||t===od)throw t;var a=vc(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var bd=yd(!0),xd=yd(!1),Sd=!1;function Cd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Td(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ed(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,sy&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=G(e),hc(e,null,n),t}return fc(e,r,t,n),G(e)}function ef(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yn(e,n)}}function tf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var nf=!1;function rf(){if(nf){var e=Cu;if(e!==null)throw e}}function af(e,t,n,r){nf=!1;var i=e.updateQueue;Sd=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?($&f)===f:(r&f)===f){f!==0&&f===Su&&(nf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=T({},d,f);break e;case 2:Sd=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),gy|=o,e.lanes=o,e.memoizedState=d}}function of(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function sf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)of(n[e],t)}var cf=we(null),lf=we(0);function Y(e,t){e=my,Ee(lf,e),Ee(cf,t),my=e|t.baseLanes}function uf(){Ee(lf,my),Ee(cf,cf.current)}function df(){my=lf.current,Te(cf),Te(lf)}var ff=we(null),pf=null;function mf(e){var t=e.alternate;Ee(yf,yf.current&1),Ee(ff,e),pf===null&&(t===null||cf.current!==null||t.memoizedState!==null)&&(pf=e)}function hf(e){Ee(yf,yf.current),Ee(ff,e),pf===null&&(pf=e)}function gf(e){e.tag===22?(Ee(yf,yf.current),Ee(ff,e),pf===null&&(pf=e)):_f()}function _f(){Ee(yf,yf.current),Ee(ff,ff.current)}function vf(e){Te(ff),pf===e&&(pf=null),Te(yf)}var yf=we(0);function bf(e,t){Ee(ff,ff.current),Ee(yf,t)}function xf(e){Te(yf),Te(ff),pf===e&&(pf=null)}function Sf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Cf=0,X=null,wf=null,Tf=null,Ef=!1,ep=!1,tp=!1,np=0,rp=0,ip=null,ap=0;function op(){throw Error(i(321))}function sp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!rs(e[n],t[n]))return!1;return!0}function cp(e,t,n,r,i,a){return Cf=a,X=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,k.H=e===null||e.memoizedState===null?Ch:wh,tp=!1,a=n(r,i),tp=!1,ep&&(a=up(t,n,r,i)),lp(e),a}function lp(e){k.H=Sh;var t=wf!==null&&wf.next!==null;if(Cf=0,Tf=wf=X=null,Ef=!1,rp=0,ip=null,t)throw Error(i(300));e===null||mg||(e=e.dependencies)!==null&&cu(e)&&(mg=!0)}function up(e,t,n,r){X=e;var a=0;do{if(ep&&(ip=null),rp=0,ep=!1,25<=a)throw Error(i(301));if(a+=1,Tf=wf=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}k.H=Th,o=t(n,r)}while(ep);return o}function dp(){var e=k.H,t=e.useState()[0];return t=typeof t.then==`function`?vp(t):t,e=e.useState()[0],(wf===null?null:wf.memoizedState)!==e&&(X.flags|=1024),t}function fp(){var e=np!==0;return np=0,e}function pp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function mp(e){if(Ef){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ef=!1}Cf=0,Tf=wf=X=null,ep=!1,rp=np=0,ip=null}function hp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tf===null?X.memoizedState=Tf=e:Tf=Tf.next=e,Tf}function gp(){if(wf===null){var e=X.alternate;e=e===null?null:e.memoizedState}else e=wf.next;var t=Tf===null?X.memoizedState:Tf.next;if(t!==null)Tf=t,wf=e;else{if(e===null)throw X.alternate===null?Error(i(467)):Error(i(310));wf=e,e={memoizedState:wf.memoizedState,baseState:wf.baseState,baseQueue:wf.baseQueue,queue:wf.queue,next:null},Tf===null?X.memoizedState=Tf=e:Tf=Tf.next=e}return Tf}function _p(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vp(e){var t=rp;return rp+=1,ip===null&&(ip=[]),e=ld(ip,e,t),t=X,(Tf===null?t.memoizedState:Tf.next)===null&&(t=t.alternate,k.H=t===null||t.memoizedState===null?Ch:wh),e}function yp(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return vp(e);if(e.$$typeof===me)return;if(e.$$typeof===O)return lu(e)}throw Error(i(438,String(e)))}function bp(e){var t=null,n=X.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=X.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=_p(),X.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function xp(e,t){return typeof t==`function`?t(e):t}function Sp(e){return Cp(gp(),wf,e)}function Cp(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Cf&f)===f:($&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Su&&(d=!0);else if((Cf&p)===p){u=u.next,p===Su&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,X.lanes|=p,gy|=p;f=u.action,tp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,X.lanes|=f,gy|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!rs(o,e.memoizedState)&&(mg=!0,d&&(n=Cu)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function wp(e){var t=gp(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);rs(o,t.memoizedState)||(mg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Tp(e,t,n){var r=X,a=gp(),o=q;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!rs((wf||a).memoizedState,n);if(s&&(a.memoizedState=n,mg=!0),a=a.queue,Cm(tm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Tf!==null&&!!(Tf.memoizedState.tag&1),vm(e?9:8,{destroy:void 0},em.bind(null,r,a,n,t),null),e){if(r.flags|=2048,cy===null)throw Error(i(349));o||Cf&127||Ep(r,t,n)}return n}function Ep(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=X.updateQueue)===null?(t=_p(),X.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function em(e,t,n,r){t.value=n,t.getSnapshot=r,nm(t)&&rm(e)}function tm(e,t,n){return n(function(){nm(t)&&rm(e)})}function nm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rs(e,n)}catch{return!0}}function rm(e){var t=mc(e,2);t!==null&&_2(t,e,2)}function im(e){var t=hp();if(typeof e==`function`){var n=e;if(e=n(),tp){nn(!0);try{n()}finally{nn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xp,lastRenderedState:e},t}function am(e,t,n,r){return e.baseState=n,Cp(e,wf,typeof r==`function`?r:xp)}function om(e,t,n,r,a){if(yh(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};k.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,sm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function sm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=k.T,o={};o.types=a===null?null:a.types,k.T=o;try{var s=n(i,r),c=k.S;c!==null&&c(o,s),cm(e,t,s)}catch(n){um(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),k.T=a}}else try{a=n(i,r),cm(e,t,a)}catch(n){um(e,t,n)}}function cm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){lm(e,t,n)},function(n){return um(e,t,n)}):lm(e,t,n)}function lm(e,t,n){t.status=`fulfilled`,t.value=n,dm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,sm(e,n)))}function um(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,dm(t),t=t.next;while(t!==r)}e.action=null}function dm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function fm(e,t){return t}function pm(e,t){if(q){var n=cy.formState;if(n!==null){e:{var r=X;if(q){if(gl){t:{for(var i=gl,a=vl;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){gl=d8(i.nextSibling),r=i.data===`F!`;break e}}bl(r)}r=!1}r&&(t=n[0])}}return n=hp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:t},n.queue=r,n=gh.bind(null,X,r),r.dispatch=n,r=im(!1),a=vh.bind(null,X,!1,r.queue),r=hp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=om.bind(null,X,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function mm(e){return hm(gp(),wf,e)}function hm(e,t,n){if(t=Cp(e,t,fm)[0],e=Sp(xp)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=vp(t)}catch(e){throw e===id?od:e}else r=t;t=gp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(X.flags|=2048,vm(9,{destroy:void 0},gm.bind(null,i,n),null)),[r,a,e]}function gm(e,t){e.action=t}function _m(e){var t=gp(),n=wf;if(n!==null)return hm(t,n,e);gp(),t=t.memoizedState,n=gp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function vm(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=X.updateQueue)===null&&(t=_p(),X.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ym(){return gp().memoizedState}function bm(e,t,n,r){var i=hp();X.flags|=e,i.memoizedState=vm(1|t,{destroy:void 0},n,r===void 0?null:r)}function xm(e,t,n,r){var i=gp();r=r===void 0?null:r;var a=i.memoizedState.inst;wf!==null&&r!==null&&sp(r,wf.memoizedState.deps)?i.memoizedState=vm(t,a,n,r):(X.flags|=e,i.memoizedState=vm(1|t,a,n,r))}function Sm(e,t){bm(8390656,8,e,t)}function Cm(e,t){xm(2048,8,e,t)}function wm(e){var t=gp().memoizedState;return function(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=_p(),X.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(sy&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Tm(e,t){return xm(4,2,e,t)}function Em(e,t){return xm(4,4,e,t)}function eh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function th(e,t,n){n=n==null?null:n.concat([e]),xm(4,4,eh.bind(null,t,e),n)}function nh(){}function rh(e,t){var n=gp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&sp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ih(e,t){var n=gp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&sp(t,r[1]))return r[0];if(r=e(),tp){nn(!0);try{e()}finally{nn(!1)}}return n.memoizedState=[r,t],r}function ah(e,t,n){return n===void 0||Cf&0x40000000&&!($&261930)?e.memoizedState=t:(e.memoizedState=n,e=h2(),X.lanes|=e,gy|=e,n)}function oh(e,t,n,r){return rs(n,t)?n:cf.current===null?!(Cf&106)||Cf&0x40000000&&!($&261930)?(mg=!0,e.memoizedState=n):(e=h2(),X.lanes|=e,gy|=e,t):(e=ah(e,n,r),rs(e,t)||(mg=!0),e)}function sh(e,t,n,r,i){var a=be.p;be.p=a!==0&&8>a?a:8;var o=k.T,s={};s.types=o===null?null:o.types,k.T=s,vh(e,!1,t,n);try{var c=i(),l=k.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?_h(e,t,Tu(c,r),m2(e)):_h(e,t,r,m2(e))}catch(n){_h(e,t,{then:function(){},status:`rejected`,reason:n},m2())}finally{be.p=a,o!==null&&s.types!==null&&(o.types=s.types),k.T=o}}function ch(){}function Z(e,t,n,r){if(e.tag!==5)throw Error(i(476));sh(e,lh(e).queue,t,xe,n===null?ch:function(){return uh(e),n(r)})}function lh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xp,lastRenderedState:xe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xp,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function uh(e){var t=lh(e);t.next===null&&(t=e.alternate.memoizedState),_h(e,t.next.queue,{},m2())}function dh(){return lu(Cx)}function fh(){return gp().memoizedState}function ph(){return gp().memoizedState}function mh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=m2();e=Td(n);var r=Ed(t,e,n);r!==null&&(_2(r,t,n),ef(r,t,n)),t={cache:gu()},e.payload=t;return}t=t.return}}function hh(e,t,n){var r=m2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},yh(e)?bh(t,n):(n=pc(e,t,n,r))!==null&&(_2(n,e,r),xh(n,t,r))}function gh(e,t,n){_h(e,t,n,m2())}function _h(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(yh(e))bh(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,rs(s,o))return fc(e,t,i,0),cy===null&&dc(),!1}catch{}if((n=pc(e,t,i,r))!==null)return _2(n,e,r),xh(n,t,r),!0}return!1}function vh(e,t,n,r){if(r={lane:2,revertLane:p3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},yh(e)){if(t)throw Error(i(479))}else(t=pc(e,n,r,2))!==null&&_2(t,e,2)}function yh(e){var t=e.alternate;return e===X||t!==null&&t===X}function bh(e,t){ep=Ef=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function xh(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yn(e,n)}}var Sh={readContext:lu,use:yp,useCallback:op,useContext:op,useEffect:op,useImperativeHandle:op,useLayoutEffect:op,useInsertionEffect:op,useMemo:op,useReducer:op,useRef:op,useState:op,useDebugValue:op,useDeferredValue:op,useTransition:op,useSyncExternalStore:op,useId:op,useHostTransitionStatus:op,useFormState:op,useActionState:op,useOptimistic:op,useMemoCache:op,useCacheRefresh:op,useEffectEvent:op},Ch={readContext:lu,use:yp,useCallback:function(e,t){return hp().memoizedState=[e,t===void 0?null:t],e},useContext:lu,useEffect:Sm,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),bm(4194308,4,eh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return bm(4194308,4,e,t)},useInsertionEffect:function(e,t){bm(4,2,e,t)},useMemo:function(e,t){var n=hp();t=t===void 0?null:t;var r=e();if(tp){nn(!0);try{e()}finally{nn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=hp();if(n!==void 0){var i=n(t);if(tp){nn(!0);try{n(t)}finally{nn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=hh.bind(null,X,e),[r.memoizedState,e]},useRef:function(e){var t=hp();return e={current:e},t.memoizedState=e},useState:function(e){e=im(e);var t=e.queue,n=gh.bind(null,X,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:nh,useDeferredValue:function(e,t){return ah(hp(),e,t)},useTransition:function(){var e=im(!1);return e=sh.bind(null,X,e.queue,!0,!1),hp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=X,a=hp();if(q){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),cy===null)throw Error(i(349));$&127||Ep(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Sm(tm.bind(null,r,o,e),[e]),r.flags|=2048,vm(9,{destroy:void 0},em.bind(null,r,o,n,t),null),n},useId:function(){var e=hp(),t=cy.identifierPrefix;if(q){var n=ll,r=cl;n=(r&~(1<<32-rn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=np++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ap++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:dh,useFormState:pm,useActionState:pm,useOptimistic:function(e){var t=hp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=vh.bind(null,X,!0,n),n.dispatch=t,[e,t]},useMemoCache:bp,useCacheRefresh:function(){return hp().memoizedState=mh.bind(null,X)},useEffectEvent:function(e){var t=hp(),n={impl:e};return t.memoizedState=n,function(){if(sy&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},wh={readContext:lu,use:yp,useCallback:rh,useContext:lu,useEffect:Cm,useImperativeHandle:th,useInsertionEffect:Tm,useLayoutEffect:Em,useMemo:ih,useReducer:Sp,useRef:ym,useState:function(){return Sp(xp)},useDebugValue:nh,useDeferredValue:function(e,t){return oh(gp(),wf.memoizedState,e,t)},useTransition:function(){var e=Sp(xp)[0],t=gp().memoizedState;return[typeof e==`boolean`?e:vp(e),t]},useSyncExternalStore:Tp,useId:fh,useHostTransitionStatus:dh,useFormState:mm,useActionState:mm,useOptimistic:function(e,t){return am(gp(),wf,e,t)},useMemoCache:bp,useCacheRefresh:ph,useEffectEvent:wm},Th={readContext:lu,use:yp,useCallback:rh,useContext:lu,useEffect:Cm,useImperativeHandle:th,useInsertionEffect:Tm,useLayoutEffect:Em,useMemo:ih,useReducer:wp,useRef:ym,useState:function(){return wp(xp)},useDebugValue:nh,useDeferredValue:function(e,t){var n=gp();return wf===null?ah(n,e,t):oh(n,wf.memoizedState,e,t)},useTransition:function(){var e=wp(xp)[0],t=gp().memoizedState;return[typeof e==`boolean`?e:vp(e),t]},useSyncExternalStore:Tp,useId:fh,useHostTransitionStatus:dh,useFormState:_m,useActionState:_m,useOptimistic:function(e,t){var n=gp();return wf===null?(n.baseState=e,[e,n.queue.dispatch]):am(n,wf,e,t)},useMemoCache:bp,useCacheRefresh:ph,useEffectEvent:wm};function Eh(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var eg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=m2(),i=Td(r);i.payload=t,n!=null&&(i.callback=n),(t=Ed(e,i,r))!==null&&(_2(t,e,r),ef(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=m2(),i=Td(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=Ed(e,i,r))!==null&&(_2(t,e,r),ef(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=m2(),r=Td(n);r.tag=2,t!=null&&(r.callback=t),(t=Ed(e,r,n))!==null&&(_2(t,e,n),ef(t,e,n))}};function tg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!is(n,r)||!is(i,a):!0}function ng(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&eg.enqueueReplaceState(t,t.state,null)}function rg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function ig(e){sc(e)}function ag(e){console.error(e)}function og(e){sc(e)}function sg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function cg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function lg(e,t,n){return n=Td(n),n.tag=3,n.payload={element:null},n.callback=function(){sg(e,t)},n}function ug(e){return e=Td(e),e.tag=3,e}function dg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){cg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){cg(t,n,r),typeof i!=`function`&&(t2===null?t2=new Set([this]):t2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function fg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&su(t,n,a,!0),(n=ff.current)!==null){switch(n.tag){case 31:case 13:case 19:return pf===null?n4():n.alternate===null&&hy===0&&(hy=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===sd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),S4(e,r,a)),!1;case 22:return n.flags|=65536,r===sd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),S4(e,r,a)),!1}throw Error(i(435,n.tag))}return S4(e,r,a),n4(),!1}if(q)return(t=ff.current)===null?(r!==yl&&(t=Error(i(423),{cause:r}),El(tl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=tl(r,n),a=lg(e.stateNode,r,a),tf(e,a),hy!==4&&(hy=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==yl&&(e=Error(i(422),{cause:r}),El(tl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=tl(o,n),xy===null?xy=[o]:xy.push(o),hy!==4&&(hy=2),t===null)return!0;r=tl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=lg(n.stateNode,r,e),tf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(t2===null||!t2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ug(a),dg(a,e,n,r),tf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var pg=Error(i(461)),mg=!1;function hg(e,t,n,r){t.child=e===null?xd(t,null,n,r):bd(t,e.child,n,r)}function gg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return J(t),r=cp(e,t,n,o,a,i),s=fp(),e!==null&&!mg?(pp(e,t,i),g_(e,t,i)):(q&&s&&fl(t),t.flags|=1,hg(e,t,r,i),t.child)}function _g(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!yc(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,vg(e,t,a,r,i)):(e=Sc(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!__(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?is:n,n(o,r)&&e.ref===t.ref)return g_(e,t,i)}return t.flags|=1,e=bc(a,r),e.ref=t.ref,e.return=t,t.child=e}function vg(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(is(a,r)&&e.ref===t.ref){if(mg=!1,t.pendingProps=r=a,__(e,i))e.flags&131072&&(mg=!0);else return t.lanes=e.lanes,g_(e,t,i)}}return Eg(e,t,n,r,i)}function yg(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return xg(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&nd(t,a===null?null:a.cachePool),a===null?uf():Y(t,a),gf(t);else return r=t.lanes=536870912,xg(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&nd(t,null),uf(),_f()):(nd(t,a.cachePool),Y(t,a),_f(),t.memoizedState=null);return hg(e,t,i,n),t.child}function bg(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xg(e,t,n,r,i){var a=td();return a=a===null?null:{parent:hu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&nd(t,null),uf(),gf(t),e!==null&&su(e,t,r,!0),t.childLanes=i,null}function Sg(e,t){return t=c_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Cg(e,t,n){return bd(t,e.child,null,n),e=Sg(t,t.pendingProps),e.flags|=2,vf(t),t.memoizedState=null,e}function wg(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(q){if(r.mode===`hidden`)return e=Sg(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},bg(null,e);if(hf(t),(e=gl)?(e=s8(e,vl),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:sl===null?null:{id:cl,overflow:ll},retryLane:536870912,hydrationErrors:null},n=Tc(e),n.return=t,t.child=n,hl=t,gl=null)):e=null,e===null)throw bl(t);return t.lanes=536870912,null}return Sg(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(hf(t),a){if(t.flags&256)t.flags&=-257,t=Cg(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(mg||su(e,t,n,!1),a=(n&e.childLanes)!==0,mg||a){if(cf.current===null){if((r=cy)!==null&&(s=bn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,mc(e,s),_2(r,e,s),pg;n4()}t=Cg(e,t,n)}else e=o.treeContext,gl=d8(s.nextSibling),hl=t,q=!0,_l=null,vl=!1,e!==null&&ml(t,e),t=Sg(t,r),t.flags|=0x8001000;return t}return e=bc(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Tg(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Eg(e,t,n,r,i){return J(t),n=cp(e,t,n,r,void 0,i),r=fp(),e!==null&&!mg?(pp(e,t,i),g_(e,t,i)):(q&&r&&fl(t),t.flags|=1,hg(e,t,n,i),t.child)}function e_(e,t,n,r,i,a){return J(t),t.updateQueue=null,n=up(t,r,n,i),lp(e),r=fp(),e!==null&&!mg?(pp(e,t,a),g_(e,t,a)):(q&&r&&fl(t),t.flags|=1,hg(e,t,n,a),t.child)}function t_(e,t,n,r,i){if(J(t),t.stateNode===null){var a=gc,o=n.contextType;typeof o==`object`&&o&&(a=lu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=eg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Cd(t),o=n.contextType,a.context=typeof o==`object`&&o?lu(o):gc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(Eh(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&eg.enqueueReplaceState(a,a.state,null),af(t,r,a,i),rf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=rg(n,s);a.props=c;var l=a.context,u=n.contextType;o=gc,typeof u==`object`&&u&&(o=lu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&ng(t,a,r,o),Sd=!1;var f=t.memoizedState;a.state=f,af(t,r,a,i),rf(),l=t.memoizedState,s||f!==l||Sd?(typeof d==`function`&&(Eh(t,n,d,r),l=t.memoizedState),(c=Sd||tg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,wd(e,t),o=t.memoizedProps,u=rg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=gc,typeof l==`object`&&l&&(c=lu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&ng(t,a,r,c),Sd=!1,f=t.memoizedState,a.state=f,af(t,r,a,i),rf();var p=t.memoizedState;o!==d||f!==p||Sd||e!==null&&e.dependencies!==null&&cu(e.dependencies)?(typeof s==`function`&&(Eh(t,n,s,r),p=t.memoizedState),(u=Sd||tg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&cu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Tg(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=bd(t,e.child,null,i),t.child=bd(t,null,n,i)):hg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=g_(e,t,i),e}function n_(e,t,n,r){return wl(),t.flags|=256,hg(e,t,n,r),t.child}var r_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function i_(e){return{baseLanes:e,cachePool:rd()}}function a_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=yy),e}function o_(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(yf.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(q){if(a?mf(t):_f(),(e=gl)?(e=s8(e,vl),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:sl===null?null:{id:cl,overflow:ll},retryLane:536870912,hydrationErrors:null},n=Tc(e),n.return=t,t.child=n,hl=t,gl=null)):e=null,e===null)throw bl(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,a?(_f(),a=t.mode,o=c_({mode:`hidden`,children:o},a),r=Cc(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=i_(n),r.childLanes=a_(e,s,n),t.memoizedState=r_,bg(null,r)):(mf(t),s_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(mf(t),t.flags&=-257,l_(e,t,c)):t.memoizedState===null?(_f(),o=a.fallback,s=t.mode,a=c_({mode:`visible`,children:a.children},s),o=Cc(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,bd(t,e.child,null,c),a=t.child,a.memoizedState=i_(c),a.childLanes=a_(e,r,c),t.memoizedState=r_,bg(null,a)):(_f(),t.child=e.child,t.flags|=128,null);if(mf(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,El({value:a,source:null,stack:null})),l_(e,t,c)}if(mg||su(e,t,c,!1),r=(c&e.childLanes)!==0,mg||r){if(cf.current!==null)return l_(e,t,c);if((r=cy)!==null&&(a=bn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,mc(e,a),_2(r,e,a),pg;return c8(o)||n4(),l_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,gl=d8(o.nextSibling),hl=t,q=!0,_l=null,vl=!1,e!==null&&ml(t,e),t=s_(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return a?(_f(),a=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=bc(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=Cc(a,o,n,null),a.flags|=2):a=bc(l,a),a.return=t,r.return=t,r.sibling=a,t.child=r,bg(null,r),r=t.child,(a=e.child.memoizedState)===null?a=i_(n):((o=a.cachePool)===null?o=rd():(c=hu._currentValue,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=a_(e,s,n),t.memoizedState=r_,bg(e.child,r)):(mf(t),n=e.child,e=n.sibling,n=bc(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function s_(e,t){return t=c_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function c_(e,t){return e=vc(22,e,null,t),e.lanes=0,e}function l_(e,t,n){return bd(t,e.child,null,n),e=s_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function u_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),au(e.return,t,n)}function d_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Sf(n)===null&&(t=e),e=e.sibling}return t}function f_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function p_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function m_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=yf.current;if(t.flags&128)return bf(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,bf(t,o),i===`backwards`&&e!==null?(p_(e),hg(e,t,r,n),p_(e)):hg(e,t,r,n),r=q?al:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&u_(e,n,t);else if(e.tag===19)u_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=d_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,p_(t)),f_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&Sf(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}f_(t,!0,n,null,a,r);break;case`together`:f_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=d_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),f_(t,!1,i,n,a,r)}return t.child}function h_(e,t,n){var r=t.pendingProps;return ru(t,t.type,r.value),hg(e,t,r.children,n),t.child}function g_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),gy|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(su(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=bc(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bc(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function __(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&cu(e))}function v_(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)mg=!0;else{if(!__(e,n)&&!(t.flags&128))return mg=!1,function(e,t,n){switch(t.tag){case 3:it(t,t.stateNode.containerInfo),ru(t,hu,e.memoizedState.cache),wl();break;case 27:case 5:j(t);break;case 4:it(t,t.stateNode.containerInfo);break;case 10:ru(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,hf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return mf(t),t.flags|=128,null;r=su(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?o_(e,t,n):(mf(t),(e=g_(e,t,n))===null?null:e.sibling)}mf(t);break;case 19:if(t.flags&128)return m_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(su(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return m_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),bf(t,yf.current),r)break;return null;case 22:return t.lanes=0,yg(e,t,n,t.pendingProps);case 24:ru(t,hu,e.memoizedState.cache)}return g_(e,t,n)}(e,t,n);mg=!!(e.flags&131072)}}else mg=!1,q&&t.flags&1048576&&dl(t,al,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ud(t.elementType),t.type=e,typeof e==`function`)yc(e)?(r=rg(e,r),t.tag=1,t=t_(null,t,e,r,n)):(t.tag=0,t=Eg(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ae){t.tag=11,t=gg(null,t,e,r,n);break e}if(a===ce){t.tag=14,t=_g(null,t,e,r,n);break e}if(a===O){t.tag=10,t.type=e,t=h_(null,t,n);break e}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return Eg(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=rg(r,t.pendingProps),t_(e,t,r,a,n);case 3:e:{if(it(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,wd(e,t),af(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ru(t,hu,r),r!==o.cache&&ou(t,[hu],n,!0),rf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=n_(e,t,r,n);break e}if(r!==a){a=tl(Error(i(424)),t),El(a),t=n_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,gl=d8(e.firstChild),hl=t,q=!0,_l=null,vl=!0,n=xd(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(wl(),r===a){t=g_(e,t,n);break e}hg(e,t,r,n)}t=t.child}return t;case 26:return Tg(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:q||(t.stateNode=v6(t.type,t.pendingProps,nt.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return j(t),e===null&&q&&(r=t.stateNode=h8(t.type,t.pendingProps,nt.current),hl=t,vl=!0,a=gl,eb(t.type)?(f8=a,gl=d8(r.firstChild)):gl=a),hg(e,t,t.pendingProps.children,n),Tg(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&q&&((a=r=gl)&&((r=a8(r,t.type,t.pendingProps,vl))===null?a=!1:(t.stateNode=r,hl=t,gl=d8(r.firstChild),vl=!1,a=!0)),a||bl(t)),j(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(a,o)?r=null:s!==null&&y6(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=cp(e,t,dp,null,null,n),Cx._currentValue=a),Tg(e,t),hg(e,t,r,n),t.child;case 6:return e===null&&q&&((e=n=gl)&&((n=o8(n,t.pendingProps,vl))===null?e=!1:(t.stateNode=n,hl=t,gl=null,e=!0)),e||bl(t)),null;case 13:return o_(e,t,n);case 4:return it(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bd(t,null,r,n):hg(e,t,r,n),t.child;case 11:return gg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Tg(e,t),hg(e,t,r,n),t.child;case 8:case 12:return hg(e,t,t.pendingProps.children,n),t.child;case 10:return h_(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,J(t),a=lu(a),r=r(a),t.flags|=1,hg(e,t,r,n),t.child;case 14:return _g(e,t,t.type,t.pendingProps,n);case 15:return vg(e,t,t.type,t.pendingProps,n);case 19:return m_(e,t,n);case 31:return wg(e,t,n);case 22:return yg(e,t,n,t.pendingProps);case 24:return J(t),r=lu(hu),e===null?((a=td())===null&&(a=cy,o=gu(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Cd(t),ru(t,hu,a)):((e.lanes&n)!==0&&(wd(e,t),af(t,null,null,n),rf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ru(t,hu,r),r!==a.cache&&ou(t,[hu],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ru(t,hu,r))),hg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:q&&fl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Tg(e,t),hg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function y_(e){e.flags|=4}function b_(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(E2())e.flags|=8192;else throw dd=sd,ad}}else e.flags&=-16777217}function x_(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(E2())e.flags|=8192;else throw dd=sd,ad}}function S_(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:hn(),e.lanes|=t,by|=t)}function C_(e,t){if(!q)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function w_(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function T_(e,t,n){var r=t.pendingProps;switch(pl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return w_(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),iu(hu),A(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Cl(t)?y_(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Tl())),w_(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(y_(t),o===null?(w_(t),b_(t,a,null,r,n)):(w_(t),x_(t,o))):o?o===e.memoizedState?(w_(t),t.flags&=-16777217):(y_(t),w_(t),x_(t,o)):((e=e.memoizedProps)!==r&&y_(t),w_(t),b_(t,a,e,r,n)),null;case 27:if(at(t),n=nt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&y_(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return w_(t),t.subtreeFlags&=-33554433,null}e=et.current,Cl(t)?xl(t,e):(e=h8(a,r,n),t.stateNode=e,y_(t))}return w_(t),t.subtreeFlags&=-33554433,null;case 5:if(at(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&y_(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return w_(t),t.subtreeFlags&=-33554433,null}if(o=et.current,Cl(t))xl(t,o);else{var s=h6(nt.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[En]=t,o[er]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&y_(t)}}return w_(t),t.subtreeFlags&=-33554433,b_(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&y_(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=nt.current,Cl(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=hl)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[En]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||o6(e.nodeValue,n)))||bl(t,!0)}else e=h6(e).createTextNode(r),e[En]=t,t.stateNode=e}return w_(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Cl(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[En]=t}else wl(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;w_(t),e=!1}else n=Tl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(vf(t),t):(vf(t),null);if(t.flags&128)throw Error(i(558))}return w_(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Cl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[En]=t}else wl(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;w_(t),a=!1}else a=Tl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(vf(t),t):(vf(t),null)}return vf(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),S_(t,t.updateQueue),w_(t),null);case 4:return A(),e===null&&C3(t.stateNode.containerInfo),t.flags|=67108864,w_(t),null;case 10:return iu(t.type),w_(t),null;case 19:if(xf(t),(r=t.memoizedState)===null)return w_(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)C_(r,!1);else{if(hy!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=Sf(e))!==null){for(t.flags|=128,C_(r,!1),e=o.updateQueue,t.updateQueue=e,S_(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)xc(n,e),n=n.sibling;return bf(t,yf.current&1|2),q&&ul(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&vt()>Ey&&(t.flags|=128,a=!0,C_(r,!1),t.lanes=4194304)}}else{if(!a){if((e=Sf(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,S_(t,e),C_(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!q)return w_(t),null}else 2*vt()-r.renderingStartTime>Ey&&n!==536870912&&(t.flags|=128,a=!0,C_(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=vt(),e.sibling=null,o=yf.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||q?bf(t,o):(n=o,Ee(ff,t),Ee(yf,n),pf===null&&(pf=t)),q&&ul(t,r.treeForkCount),e}return w_(t),null;case 22:case 23:return vf(t),df(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(w_(t),t.subtreeFlags&6&&(t.flags|=8192)):w_(t),(n=t.updateQueue)!==null&&S_(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Te(ed),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),iu(hu),w_(t),null;case 25:return null;case 30:return t.flags|=33554432,w_(t),null}throw Error(i(156,t.tag))}function E_(e,t){switch(pl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return iu(hu),A(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return at(t),null;case 31:if(t.memoizedState!==null){if(vf(t),t.alternate===null)throw Error(i(340));wl()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(vf(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));wl()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return xf(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return A(),null;case 10:return iu(t.type),null;case 22:case 23:return vf(t),df(),e!==null&&Te(ed),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return iu(hu),null;default:return null}}function e1(e,t){switch(pl(t),t.tag){case 3:iu(hu),A();break;case 26:case 27:case 5:at(t);break;case 4:A();break;case 31:t.memoizedState!==null&&vf(t);break;case 13:vf(t);break;case 19:xf(t);break;case 10:iu(t.type);break;case 22:case 23:vf(t),df(),e!==null&&Te(ed);break;case 24:iu(hu)}}function t1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){x4(t,t.return,e)}}function n1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){x4(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){x4(t,t.return,e)}}function r1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sf(t,n)}catch(t){x4(e,e.return,t)}}}function i1(e,t,n){n.props=rg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){x4(e,t,n)}}function a1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=ic(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);f(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){x4(e,t,n)}}function o1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){x4(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){x4(e,t,n)}else n.current=null}}function s1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function c1(e){for(var t=e.return;t!==null&&(d1(t)&&n8(e.stateNode,t.stateNode),!u1(t));)t=t.return}function l1(e){for(var t=e.return;t!==null&&(d1(t)&&r8(e.stateNode,t.stateNode),!u1(t));)t=t.return}function u1(e){return e.tag===5||e.tag===3||e.tag===27}function d1(e){return e&&e.tag===7&&e.stateNode!==null}function f1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){x4(e,e.return,t)}}function p1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[er]=t}catch(t){x4(e,e.return,t)}}function m1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function h1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||m1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function g1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=_i)),s1(e,r),xr=!0;else if(i!==4&&(i===27&&(s1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(g1(e,t,n,r),e=e.sibling;e!==null;)g1(e,t,n,r),e=e.sibling}function _1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),s1(e,r),xr=!0;else if(i!==4&&(i===27&&(s1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(_1(e,t,n,r),e=e.sibling;e!==null;)_1(e,t,n,r),e=e.sibling}function v1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[En]=e,t[er]=n}catch(t){x4(e,e.return,t)}}var y1=!1,b1=null;function x1(e){(e.tag===30||e.subtreeFlags&33554432)&&(y1=!0)}var S1=null;function C1(){var e=S1;return S1=null,e}var w1=0;function T1(e,t,n,r,i){return w1=0,E1(e.child,t,n,r,i)}function E1(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);y1=!0,rb(o,w1===0?t:t+`_`+w1,n),w1++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||E1(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function e0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||e0(e.child,t),e=e.sibling}function t0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(t0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=oc(t.default,t.share))!==`none`&&(T1(e,n,t,null,!1)||e0(e.child,!1))}e=e.sibling}}function n0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ic(r,n),a=oc(r.default,n.paired?r.share:r.enter);a===`none`?t0(e):T1(e,i,a,null,!1)?(t0(e),n.paired||t||g2(e,r.onEnter)):e0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)n0(e,t),e=e.sibling;else t0(e)}function r0(e){if(b1!==null&&b1.size!==0){var t=b1;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=oc(n.default,n.share);if(a!==`none`&&(T1(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,g2(e,n.onShare)):e0(e.child,!1)),t.delete(r),t.size===0)break}}}r0(e)}e=e.sibling}}}function i0(e){if(e.tag===30){var t=e.memoizedProps,n=ic(t,e.stateNode),r=b1===null?void 0:b1.get(n),i=oc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(T1(e,n,i,null,!1)?r===void 0?g2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,b1.delete(n),g2(e,t.onShare)):e0(e.child,!1)),b1!==null&&r0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)i0(e),e=e.sibling;else b1!==null&&r0(e)}function a0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ic(t,e.stateNode);t=oc(t.default,t.update),e.flags&=-5,t!==`none`&&T1(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&a0(e);e=e.sibling}}function o0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,e0(e.child,!1))}o0(e)}e=e.sibling}}function s0(e){if(e.tag===30)e.stateNode.paired=null,e0(e.child,!1),o0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)s0(e),e=e.sibling;else o0(e)}function c0(e){for(e=e.child;e!==null;)e.tag===30?e0(e.child,!1):e.subtreeFlags&33554432&&c0(e),e=e.sibling}function l0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&w1<a.length){var l=a[w1],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,w1===0?n:n+`_`+w1,i),s&&e.flags&4||(S1===null&&(S1=[]),S1.push(c,w1===0?r:r+`_`+w1,t.memoizedProps)),w1++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:l0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function u0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ic(n,r),a=oc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;w1=0,i=l0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||g2(e,n.onUpdate))}else e.subtreeFlags&33554432&&u0(e,t);e=e.sibling}}var d0=!1,f0=!1,p0=!1,m0=!1,h0=typeof WeakSet==`function`?WeakSet:Set,g0=null,_0=!1,v0=!1,y0=!1,b0=!1;function x0(e,t,n){if(e=e.containerInfo,p6=r5,e=ls(e),us(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,g0=t,t=n?9270:1024;g0!==null;){if(e=g0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&i0(r[a]);if(e.alternate===null&&e.flags&2)n&&x1(e),S0(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&i0(r),S0(n);continue}if(r!==null&&r.memoizedState!==null){n&&x1(e),S0(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,g0=r):(n&&a0(e),S0(n))}}b1=null}function S0(e){for(;g0!==null;){var t=g0,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=rg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){x4(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=ic(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=oc(a.default,a.update))!==`none`&&T1(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,g0=r;break}g0=t.return}}function C0(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:hv(e,n),r&4&&t1(5,n);break;case 1:if(hv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){x4(n,n.return,e)}else{var i=rg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){x4(n,n.return,e)}}}r&64&&r1(n),r&512&&a1(n,n.return);break;case 3:if(hv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{sf(e,t)}catch(e){x4(n,n.return,e)}}break;case 27:t===null&&r&4&&v1(n);case 26:case 5:hv(e,n),t===null&&r&4&&f1(n),r&512&&a1(n,n.return);break;case 12:hv(e,n);break;case 31:hv(e,n),r&4&&av(e,n);break;case 13:hv(e,n),r&4&&ov(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=T4.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||d0)){var a=t!==null&&t.memoizedState!==null||f0;t=d0,i=f0,d0=r,(f0=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),_v(e,n,r)):hv(e,n),d0=t,f0=i}break;case 30:hv(e,n),r&512&&a1(n,n.return);break;case 7:r&512&&a1(n,n.return);default:hv(e,n)}}function w0(e,t){for(e=e.child;e!==null;)T0(e,t),e=e.sibling}function T0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){x4(e,e.return,t)}E0(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,xr=!0}catch(t){x4(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){x4(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&w0(e,t);break;default:w0(e,t)}}function E0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:T0(n,r);break e;case 22:n.memoizedState===null&&E0(n,r);break e;default:E0(n,r)}}e=e.sibling}}function ev(e){var t=e.alternate;t!==null&&(e.alternate=null,ev(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&cr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tv=null,nv=!1;function rv(e,t,n){for(n=n.child;n!==null;)iv(e,t,n),n=n.sibling}function iv(e,t,n){if(tn&&typeof tn.onCommitFiberUnmount==`function`)try{tn.onCommitFiberUnmount(en,n)}catch{}switch(n.tag){case 26:f0||o1(n,t),rv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!f0&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:f0||o1(n,t),l1(n);var r=tv,i=nv;eb(n.type)&&(tv=n.stateNode,nv=!1),rv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),tv=r,nv=i;break;case 5:f0||o1(n,t),l1(n);case 6:if(n.tag===6&&l1(n),r=tv,i=nv,tv=null,rv(e,t,n),tv=r,nv=i,tv!==null){if(nv)try{(tv.nodeType===9?tv.body:tv.nodeName===`HTML`?tv.ownerDocument.body:tv).removeChild(n.stateNode),xr=!0}catch(e){x4(n,t,e)}else try{tv.removeChild(n.stateNode),xr=!0}catch(e){x4(n,t,e)}}break;case 18:tv!==null&&(nv?(e=tv,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(tv,n.stateNode));break;case 4:r=tv,i=nv,tv=n.stateNode.containerInfo,nv=!0,rv(e,t,n),tv=r,nv=i;break;case 0:case 11:case 14:case 15:n1(2,n,t),f0||n1(4,n,t),rv(e,t,n);break;case 1:f0||(o1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&i1(n,t,r)),rv(e,t,n);break;case 21:rv(e,t,n);break;case 22:f0=(r=f0)||n.memoizedState!==null,rv(e,t,n),f0=r;break;case 30:o1(n,t),rv(e,t,n);break;case 7:f0||o1(n,t),rv(e,t,n);break;default:rv(e,t,n)}}function av(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){x4(t,t.return,e)}}}function ov(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){x4(t,t.return,e)}}function sv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new h0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new h0),t;default:throw Error(i(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=E4.bind(null,e,t);t.then(r,r)}})}function cv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){tv=l.stateNode,nv=!1;break e}break;case 5:tv=l.stateNode,nv=!1;break e;case 3:case 4:tv=l.stateNode.containerInfo,nv=!0;break e}l=l.return}if(tv===null)throw Error(i(160));iv(s,c,o),tv=null,nv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)uv(t,e,n),t=t.sibling}var lv=null;function uv(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}cv(t,e,n),dv(e),a&4&&(n1(3,e,e.return),t1(3,e),n1(5,e,e.return));break;case 1:cv(t,e,n),dv(e),a&512&&(f0||r===null||o1(r,r.return)),a&64&&d0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=lv,cv(t,e,n),dv(e),a&512&&(f0||r===null||o1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(d0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[or]||r[En]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),l6(r,t,n),r[En]=e,pr(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[En]=e,pr(r),t=r}e.stateNode=t}}else d0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&p1(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||f0||t.parentNode.removeChild(t):a.count--,n===null?d0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:cv(t,e,n),dv(e),a&512&&(f0||r===null||o1(r,r.return)),r!==null&&a&4&&p1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=p0,p0=!1,cv(t,e,n),p0=o,dv(e),a&512&&(f0||r===null||o1(r,r.return)),e.flags&32){t=e.stateNode;try{ui(t,``),xr=!0}catch(t){x4(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,p1(e,t,r===null?t:r.memoizedProps)),a&1024&&(m0=!0);break;case 6:if(cv(t,e,n),dv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,xr=!0}catch(t){x4(e,e.return,t)}}break;case 3:if(xr=!1,cx=null,o=lv,lv=b8(t.containerInfo),cv(t,e,n),lv=o,dv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){x4(e,e.return,t)}m0&&(m0=!1,fv(e)),xr=!1;break;case 4:a=p0,p0=d0,r=Sr(),o=lv,lv=b8(e.stateNode.containerInfo),cv(t,e,n),dv(e),lv=o,xr&&v0&&(y0=!0),xr=r,p0=a;break;case 12:cv(t,e,n),dv(e);break;case 31:cv(t,e,n),dv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,sv(e,t));break;case 13:cv(t,e,n),dv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(wy=vt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,sv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=d0,l=f0,u=p0;d0=c||o,p0=u||o,f0=l||s,cv(t,e,n),f0=l,p0=u,d0=c,dv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||d0||f0||(t=s||f0,n=d0,r=f0,d0=o||d0,f0=t,gv(e,2),d0=n,f0=r),!o&&p0||w0(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,sv(e,n));break;case 19:cv(t,e,n),dv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,sv(e,t));break;case 30:a&512&&(f0||r===null||o1(r,r.return)),a=Sr(),o=v0,s=(n&335544064)===n,c=e.memoizedProps,v0=s&&oc(c.default,c.update)!==`none`,cv(t,e,n),dv(e),s&&r!==null&&xr&&(e.flags|=4),v0=o,xr=a;break;case 21:break;case 7:a&512&&(f0||r===null||o1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:cv(t,e,n),dv(e)}}function dv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(m1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(d1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(u1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;_1(e,h1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ui(l,``),n.flags&=-33),_1(e,h1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;g1(e,h1(e),u,s);break;default:throw Error(i(161))}}catch(t){x4(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;fv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function pv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)mv(t,e),t=t.sibling;else u0(t,!1)}function mv(e,t){var n=e.alternate;if(n===null)n0(e,!1);else switch(e.tag){case 3:if(b0=_0=!1,C1(),pv(t,e),!_0&&!y0){if((e=S1)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),b0=!0}S1=null;break;case 5:pv(t,e);break;case 4:r=_0,_0=!1,pv(t,e),_0&&(y0=!0),_0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?pv(t,e):n0(e,!1));break;case 30:r=_0,i=C1(),_0=!1,pv(t,e),_0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ic(a,o),o=ic(n.memoizedProps,o);var s=oc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,w1=0,t=l0(e,n,t,o,s,a,!0),w1!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(g2(e,e.memoizedProps.onUpdate),S1=i):i!==null&&(i.push.apply(i,S1),S1=i),_0=e.flags&32?!0:r;break;default:pv(t,e)}}function hv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)C0(e,t.alternate,t),t=t.sibling}function gv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:n1(4,n,n.return),gv(n,r);break;case 1:o1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&i1(n,n.return,i),gv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:o1(n,n.return),n.tag!==5&&n.tag!==27||l1(n),gv(n,r);break;case 6:l1(n);break;case 26:o1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||f0||i.parentNode.removeChild(i),gv(n,r);break;case 22:n.memoizedState===null&&gv(n,r);break;case 30:o1(n,n.return),gv(n,r);break;case 7:o1(n,n.return);default:gv(n,r)}e=e.sibling}}function _v(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:_v(i,a,n),t1(4,a);break;case 1:if(_v(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){x4(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)of(l[i],c)}catch(e){x4(r,r.return,e)}}s&&o&64&&r1(a),a1(a,a.return);break;case 27:n&2&&v1(a);case 5:a.tag!==5&&a.tag!==27||c1(a),_v(i,a,n),s&&r===null&&o&4&&f1(a),a1(a,a.return);break;case 6:c1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||d0||ux(b8(c.ownerDocument),a.type,c),_v(i,a,n),s&&r===null&&o&4&&f1(a),a1(a,a.return);break;case 12:_v(i,a,n);break;case 31:_v(i,a,n),s&&o&4&&av(i,a);break;case 13:_v(i,a,n),s&&o&4&&ov(i,a);break;case 22:a.memoizedState===null&&_v(i,a,n),a1(a,a.return);break;case 30:_v(i,a,n),a1(a,a.return);break;case 7:a1(a,a.return);default:_v(i,a,n)}t=t.sibling}}function vv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&_u(n))}function yv(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&_u(e))}function bv(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)xv(e,t,n,r),t=t.sibling;else i&&c0(t)}function xv(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&s0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:bv(e,t,n,r),a&2048&&t1(9,t);break;case 1:bv(e,t,n,r);break;case 3:bv(e,t,n,r),i&&b0&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&_u(a)));break;case 12:if(a&2048){bv(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){x4(t,t.return,e)}}else bv(e,t,n,r);break;case 31:case 13:bv(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&s0(t),o._visibility&2?bv(e,t,n,r):(o._visibility|=2,Sv(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&s0(s),o._visibility&2?bv(e,t,n,r):Cv(e,t)),a&2048&&vv(s,t);break;case 24:bv(e,t,n,r),a&2048&&yv(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(e0(a.child,!0),e0(t.child,!0)),bv(e,t,n,r);break;default:bv(e,t,n,r)}}function Sv(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Sv(a,o,s,c,i),t1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Sv(a,o,s,c,i)):u._visibility&2?Sv(a,o,s,c,i):Cv(a,o),i&&l&2048&&vv(o.alternate,o);break;case 24:Sv(a,o,s,c,i),i&&l&2048&&yv(o.alternate,o);break;default:Sv(a,o,s,c,i)}t=t.sibling}}function Cv(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Cv(n,r),i&2048&&vv(r.alternate,r);break;case 24:Cv(n,r),i&2048&&yv(r.alternate,r);break;default:Cv(n,r)}t=t.sibling}}var wv=8192;function Tv(e,t,n){if(e.subtreeFlags&wv)for(e=e.child;e!==null;)Ev(e,t,n),e=e.sibling}function Ev(e,t,n){switch(e.tag){case 26:Tv(e,t,n),e.flags&wv&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,lv,e.memoizedState,e.memoizedProps));break;case 5:Tv(e,t,n),e.flags&wv&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=lv;lv=b8(e.stateNode.containerInfo),Tv(e,t,n),lv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=wv,wv=16777216,Tv(e,t,n),wv=r):Tv(e,t,n));break;case 30:if((e.flags&wv)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,b1===null&&(b1=new Map),b1.set(r,i)}Tv(e,t,n);break;default:Tv(e,t,n)}}function ey(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ty(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];g0=r,iy(r,e)}ey(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ny(e),e=e.sibling}function ny(e){switch(e.tag){case 0:case 11:case 15:ty(e),e.flags&2048&&n1(9,e,e.return);break;case 3:case 12:ty(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ry(e)):ty(e);break;default:ty(e)}}function ry(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];g0=r,iy(r,e)}ey(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:n1(8,t,t.return),ry(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,ry(t));break;default:ry(t)}e=e.sibling}}function iy(e,t){for(;g0!==null;){var n=g0;switch(n.tag){case 0:case 11:case 15:n1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:_u(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,g0=r;else for(n=e;g0!==null;){r=g0;var i=r.sibling,a=r.return;if(ev(r),r===n){g0=null;break}if(i!==null){i.return=a,g0=i;break}g0=a}}}var ay={getCacheForType:function(e){var t=lu(hu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return lu(hu).controller.signal}},oy=typeof WeakMap==`function`?WeakMap:Map,sy=0,cy=null,Q=null,$=0,ly=0,uy=null,dy=!1,fy=!1,py=!1,my=0,hy=0,gy=0,_y=0,vy=0,yy=0,by=0,xy=null,Sy=null,Cy=!1,wy=0,Ty=0,Ey=1/0,e2=null,t2=null,n2=0,r2=null,i2=null,a2=0,o2=0,s2=null,c2=null,l2=null,u2=null,d2=null,f2=0,p2=null;function m2(){return sy&2&&$!==0?$&-$:k.T===null?Cn():p3()}function h2(){if(yy===0){if(!($&536870912)||q){var e=cn;!((cn<<=1)&3932160)&&(cn=262144),yy=e}else yy=536870912}return(e=ff.current)!==null&&(e.flags|=32),yy}function g2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(ic(e.memoizedProps,n))),u2===null&&(u2=[]),u2.push(t.bind(null,r))}}function _2(e,t,n){(e===cy&&(ly===2||ly===9)||e.cancelPendingCommit!==null)&&(w2(e,0),x2(e,$,yy,!1)),_n(e,n),sy&2&&e===cy||(e===cy&&(!(sy&2)&&(_y|=n),hy===4&&x2(e,$,yy,!1)),o3(e))}function v2(e,t,n){if(sy&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||fn(e,t),a=r?function(e,t){var n=sy;sy|=2;var r=e4(),a=t4();cy!==e||$!==t?(e2=null,Ey=vt()+500,w2(e,t)):fy=fn(e,t);e:do try{if(ly!==0&&Q!==null){t=Q;var o=uy;t:switch(ly){case 1:ly=0,uy=null,c4(e,t,o,1);break;case 2:case 9:if(cd(o)){ly=0,uy=null,s4(t);break}t=function(){ly!==2&&ly!==9||cy!==e||(ly=7),o3(e)},o.then(t,t);break e;case 3:ly=7;break e;case 4:ly=5;break e;case 7:cd(o)?(ly=0,uy=null,s4(t)):(ly=0,uy=null,c4(e,t,o,7));break;case 5:var s=null;switch(Q.tag){case 26:s=Q.memoizedState;case 5:case 27:var c=Q;if(s?fx(s):c.stateNode.complete){ly=0,uy=null;var l=c.sibling;if(l!==null)Q=l;else{var u=c.return;u===null?Q=null:(Q=u,l4(u))}break t}}ly=0,uy=null,c4(e,t,o,5);break;case 6:ly=0,uy=null,c4(e,t,o,6);break;case 8:C2(),hy=6;break e;default:throw Error(i(462))}}a4();break}catch(t){T2(e,t)}while(1);return nu=tu=null,k.H=r,k.A=a,sy=n,Q===null?(cy=null,$=0,dc(),hy):0}(e,t):r4(e,t,!0),o=r;do{if(a===0){fy&&!r&&x2(e,t,0,!1);break}if(n=e.current.alternate,o&&!b2(n))a=r4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=xy;var l=c.current.memoizedState.isDehydrated;if(l&&(w2(c,s).flags|=256),(s=r4(c,s,!1))!==2&&s!==6){if(py&&!l){c.errorRecoveryDisabledLanes|=o,_y|=o,a=4;break e}o=Sy,Sy=a,o!==null&&(Sy===null?Sy=o:Sy.push.apply(Sy,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){w2(e,0),x2(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:x2(r,t,yy,!dy);break e;case 2:Sy=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=wy+300-vt(),10<a)){if(x2(r,t,yy,!dy),dn(r,0,!0)!==0)break e;a2=t,r.timeoutHandle=x6(y2.bind(null,r,n,Sy,e2,Cy,t,yy,_y,by,dy,o,`Throttled`,-0,0),a);break e}y2(r,n,Sy,e2,Cy,t,yy,_y,by,dy,o,null,-0,0)}break}}while(1);o3(e)}function y2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_i},b1=null,Ev(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?wy-vt():(a&4194048)===a?Ty-vt():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(a2=a,e.cancelPendingCommit=m(d4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),x2(e,a,o,!l)):d4(e,t,a,n,r,i,o,s,c,l,u,d)}function b2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!rs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function x2(e,t,n,r){t=pn(e,t),t&=~vy,t&=~_y,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-rn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vn(e,n,t)}function S2(){return sy&6?!0:(s3(0,!1),!1)}function C2(){if(Q!==null){if(ly===0)var e=Q.return;else e=Q,nu=tu=null,mp(e),md=null,hd=0,e=Q;for(;e!==null;)e1(e.alternate,e),e=e.return;Q=null}}function w2(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),a2=0,C2(),cy=e,Q=n=bc(e.current,null),$=t,ly=0,uy=null,dy=!1,fy=fn(e,t),py=!1,by=yy=vy=_y=gy=hy=0,Sy=xy=null,Cy=!1,my=pn(e,t),dc(),n}function T2(e,t){X=null,k.H=Sh,t===id||t===od?(t=fd(),ly=3):t===ad?(t=fd(),ly=4):ly=t===pg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,uy=t,Q===null&&(hy=1,sg(e,tl(t,e.current)))}function E2(){var e=ff.current;return e===null?!0:($&4194048)===$?pf===null:($&62914560)===$||$&536870912?e===pf:!1}function e4(){var e=k.H;return k.H=Sh,e===null?Sh:e}function t4(){var e=k.A;return k.A=ay,e}function n4(){hy=4,dy||($&4194048)!==$&&ff.current!==null||(fy=!0),!(gy&0x7ffffff)&&!(_y&0x7ffffff)||cy===null||x2(cy,$,yy,!1)}function r4(e,t,n){var r=sy;sy|=2;var i=e4(),a=t4();(cy!==e||$!==t)&&(e2=null,w2(e,t)),t=!1;var o=hy;e:do try{if(ly!==0&&Q!==null){var s=Q,c=uy;switch(ly){case 8:C2(),o=6;break e;case 3:case 2:case 9:case 6:ff.current===null&&(t=!0);var l=ly;if(ly=0,uy=null,c4(e,s,c,l),n&&fy){o=0;break e}break;default:l=ly,ly=0,uy=null,c4(e,s,c,l)}}i4(),o=hy;break}catch(t){T2(e,t)}while(1);return t&&e.shellSuspendCounter++,nu=tu=null,sy=r,k.H=i,k.A=a,Q===null&&(cy=null,$=0,dc()),o}function i4(){for(;Q!==null;)o4(Q)}function a4(){for(;Q!==null&&!gt();)o4(Q)}function o4(e){var t=v_(e.alternate,e,my);e.memoizedProps=e.pendingProps,t===null?l4(e):Q=t}function s4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=e_(n,t,t.pendingProps,t.type,void 0,$);break;case 11:t=e_(n,t,t.pendingProps,t.type.render,t.ref,$);break;case 5:mp(t);var r=t;r===hl&&(q?(Sl(r),r.tag===5&&r.stateNode!=null&&(gl=r.stateNode)):(Sl(r),q=!0));default:e1(n,t),t=Q=xc(t,my),t=v_(n,t,my)}e.memoizedProps=e.pendingProps,t===null?l4(e):Q=t}function c4(e,t,n,r){nu=tu=null,mp(t),md=null,hd=0;var i=t.return;try{if(fg(e,i,t,n,$)){hy=1,sg(e,tl(n,e.current)),Q=null;return}}catch(t){if(i!==null)throw Q=i,t;hy=1,sg(e,tl(n,e.current)),Q=null;return}t.flags&32768?(q||r===1?e=!0:fy||$&536870912?e=!1:(dy=e=!0,(r===2||r===9||r===3||r===6)&&(r=ff.current)!==null&&r.tag===13&&(r.flags|=16384)),u4(t,e)):l4(t)}function l4(e){var t=e;do{if(t.flags&32768){u4(t,dy);return}e=t.return;var n=T_(t.alternate,t,my);if(n!==null){Q=n;return}if((t=t.sibling)!==null){Q=t;return}Q=t=e}while(t!==null);hy===0&&(hy=5)}function u4(e,t){do{var n=E_(e.alternate,e);if(n!==null){n.flags&=32767,Q=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){Q=e;return}Q=e=n}while(e!==null);hy=6,Q=null}function d4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do v4();while(n2!==0);if(sy&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===cy&&(Q=cy=null,$=0),i2=t,r2=e,a2=n,s2=a,c2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(o2=s,s|=uc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-rn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),u2=null,(n&335544064)===n?(d2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(d2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return mt(e,t)}(St,function(){return y4(),null})):(e.callbackNode=null,e.callbackPriority=0),y1=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=k.T,k.T=null,i=be.p,be.p=2,a=sy,sy|=4;try{x0(e,t,n)}finally{sy=a,be.p=i,k.T=r}}n2=1,y1?l2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,d2,m4,h4,p4,g4,y4,f4,null,null):(m4(),h4(),g4())}(e,t,n,s,c,l,f)}}function f4(e){n2!==0&&(0,r2.onRecoverableError)(e,{componentStack:null})}function p4(){n2===3&&(n2=0,mv(i2,r2),n2=4)}function m4(){if(n2===1){n2=0;var e=r2,t=i2,n=a2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=k.T,k.T=null;var i=be.p;be.p=2;var a=sy;sy|=4;try{v0=y0=!1,uv(t,e,n),n=m6;var o=ls(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&cs(s.ownerDocument.documentElement,s)){if(c!==null&&us(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ss(s,h),v=ss(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{sy=a,be.p=i,k.T=r}}e.current=t,n2=2}}function h4(){if(n2===2){n2=0;var e=r2,t=i2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=k.T,k.T=null;var r=be.p;be.p=2;var i=sy;sy|=4;try{C0(e,t.alternate,t)}finally{sy=i,be.p=r,k.T=n}}n2=3}}function g4(){if(n2===4||n2===3){n2=0;var e=l2;l2=null,_t();var t=r2,n=i2,r=a2,i=c2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?n2=5:(n2=0,i2=r2=null,_4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(t2=null),Sn(r),n=n.stateNode,tn&&typeof tn.onCommitFiberRoot==`function`)try{tn.onCommitFiberRoot(en,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=k.T,a=be.p,be.p=2,k.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{k.T=n,be.p=a}}if(i=u2,o=d2,d2=null,i!==null&&(u2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);a2&3&&v4(),o3(t),a=t.pendingLanes,r&261930&&a&42?t===p2?f2++:(f2=0,p2=t):(f2=0,p2=null),s3(0,!1)}}function _4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,_u(t))}function v4(){return l2!==null&&(l2.skipTransition(),l2=null),m4(),h4(),g4(),y4()}function y4(){if(n2!==5)return!1;var e=r2,t=o2;o2=0;var n=Sn(a2),r=k.T,a=be.p;try{be.p=32>n?32:n,k.T=null,n=s2,s2=null;var o=r2,s=a2;if(n2=0,i2=r2=null,a2=0,sy&6)throw Error(i(331));var c=sy;if(sy|=4,ny(o.current),xv(o,o.current,s,n),sy=c,s3(0,!1),tn&&typeof tn.onPostCommitFiberRoot==`function`)try{tn.onPostCommitFiberRoot(en,o)}catch{}return!0}finally{be.p=a,k.T=r,_4(e,t)}}function b4(e,t,n){t=tl(n,t),t=lg(e.stateNode,t,2),(e=Ed(e,t,2))!==null&&(_n(e,2),o3(e))}function x4(e,t,n){if(e.tag===3)b4(e,e,n);else for(;t!==null;){if(t.tag===3){b4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(t2===null||!t2.has(r))){e=tl(n,e),n=ug(2),(r=Ed(t,n,2))!==null&&(dg(n,r,t,e),_n(r,2),o3(r));break}}t=t.return}}function S4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new oy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(py=!0,i.add(n),e=C4.bind(null,e,t,n),t.then(e,e))}function C4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,cy===e&&($&n)===n&&(hy===4||hy===3&&($&62914560)===$&&300>vt()-wy?sy&2?vy|=n:w2(e,0):vy|=n,by===$&&(by=0)),o3(e)}function w4(e,t){t===0&&(t=hn()),(e=mc(e,t))!==null&&(_n(e,t),o3(e))}function T4(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),w4(e,n)}function E4(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),w4(e,n)}var e3=null,t3=null,n3=!1,r3=!1,i3=!1,a3=0;function o3(e){e!==t3&&e.next===null&&(t3===null?e3=t3=e:t3=t3.next=e),r3=!0,n3||(n3=!0,T6(function(){sy&6?mt(bt,c3):l3()}))}function s3(e,t){if(!i3&&r3){i3=!0;do for(var n=!1,r=e3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-rn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,f3(r,a))}else a=$,!((a=dn(r,r===cy?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||fn(r,a)||(n=!0,f3(r,a))}r=r.next}while(n);i3=!1}}function c3(){l3()}function l3(){r3=n3=!1;var e=0;a3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=a3);for(var t=vt(),n=null,r=e3;r!==null;){var i=r.next,a=u3(r,t);a===0?(r.next=null,n===null?e3=i:n.next=i,i===null&&(t3=n)):(n=r,(e!==0||a&3)&&(r3=!0)),r=i}n2!==0&&n2!==5||s3(e,!1),a3!==0&&(a3=0)}function u3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-rn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=mn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=cy,n=$,n=dn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(ly===2||ly===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ht(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||fn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&ht(r),Sn(n)){case 2:case 8:n=xt;break;case 32:n=St;break;case 268435456:n=wt;break;default:n=St}return r=d3.bind(null,e),n=mt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ht(r),e.callbackPriority=2,e.callbackNode=null,2}function d3(e,t){if(n2!==0&&n2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(v4()&&e.callbackNode!==n)return null;var r=$;return(r=dn(e,e===cy?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(v2(e,r,t),u3(e,vt()),e.callbackNode!=null&&e.callbackNode===n?d3.bind(null,e):null)}function f3(e,t){if(v4())return null;v2(e,t,!0)}function p3(){if(a3===0){var e=Su;e===0&&(e=sn,!((sn<<=1)&261888)&&(sn=256)),a3=e}return a3}function m3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:gi(e)}for(var h3=0;h3<nc.length;h3++){var g3=nc[h3];W(g3.toLowerCase(),`on`+(g3[0].toUpperCase()+g3.slice(1)))}W(Ss,`onAnimationEnd`),W(Cs,`onAnimationIteration`),W(U,`onAnimationStart`),W(`dblclick`,`onDoubleClick`),W(`focusin`,`onFocus`),W(`focusout`,`onBlur`),W(ws,`onTransitionRun`),W(Ts,`onTransitionStart`),W(Es,`onTransitionCancel`),W(ec,`onTransitionEnd`),M(`onMouseEnter`,[`mouseout`,`mouseover`]),M(`onMouseLeave`,[`mouseout`,`mouseover`]),M(`onPointerEnter`,[`pointerout`,`pointerover`]),M(`onPointerLeave`,[`pointerout`,`pointerover`]),_r(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),_r(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),_r(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),_r(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),_r(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),_r(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),v3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_3));function y3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){sc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){sc(e)}i.currentTarget=null,a=c}}}}function b3(e,t){var n=t[nr];n===void 0&&(n=t[nr]=new Set);var r=e+`__bubble`;n.has(r)||(w3(t,e,2,!1),n.add(r))}function x3(e,t,n){var r=0;t&&(r|=4),w3(n,e,r,t)}var S3=`_reactListening`+Math.random().toString(36).slice(2);function C3(e){if(!e[S3]){e[S3]=!0,hr.forEach(function(t){t!==`selectionchange`&&(v3.has(t)||x3(t,!1,e),x3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[S3]||(t[S3]=!0,x3(`selectionchange`,!1,t))}}function w3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!ea||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function T3(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=lr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}wi(function(){var r=o,i=yi(n),s=[];e:{var c=tc.get(e);if(c!==void 0){var l=ua,u=e;switch(e){case`keypress`:if(oa(n)===0)break e;case`keydown`:case`keyup`:l=to;break;case`focusin`:u=`focus`,l=ya;break;case`focusout`:u=`blur`,l=ya;break;case`beforeblur`:case`afterblur`:l=ya;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=_a;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=va;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=L;break;case Ss:case Cs:case U:l=ba;break;case ec:l=R;break;case`scroll`:case`scrollend`:l=fa;break;case`wheel`:l=z;break;case`copy`:case`cut`:case`paste`:l=xa;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=no;break;case`submit`:l=I;break;case`toggle`:case`beforetoggle`:l=ro}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=Ti(m,p))!=null&&d.push(E3(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==vi&&(u=n.relatedTarget||n.fromElement)&&(lr(u)||u[tr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?lr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=_a,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=no,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:dr(c),h=l==null?u:dr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,lr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?w(c,l,t6):null,c!==null&&n6(s,u,c,d,!1),l!==null&&f!==null&&n6(s,f,l,d,!0)))}e:{if(c=r?dr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=bo;else if(mo(c)){if(H)_=ns;else{_=es;var v=Eo}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&mi(r.elementType)&&(_=bo):_=ts;if(_&&=_(e,r)){ho(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?dr(r):window,e){case`focusin`:(mo(v)||v.contentEditable===`true`)&&(fs=v,ps=r,ms=null);break;case`focusout`:ms=ps=fs=null;break;case`mousedown`:hs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:hs=!1,gs(s,n,i);break;case`selectionchange`:if(ds)break;case`keydown`:case`keyup`:gs(s,n,i)}var y;if(ao)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else fo?V(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(so&&n.locale!==`ko`&&(fo||b!==`onCompositionStart`?b===`onCompositionEnd`&&fo&&(y=aa()):(na=i,ra=`value`in na?na.value:na.textContent,fo=!0)),v=e6(r,b),0<v.length&&(b=new Sa(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=uo(n))!==null)&&(b.data=y))),(y=oo?function(e,t){switch(e){case`compositionend`:return uo(t);case`keypress`:return t.which===32?(lo=!0,co):null;case`textInput`:return(e=t.data)===co&&lo?null:e;default:return null}}(e,n):function(e,t){if(fo)return e===`compositionend`||!ao&&V(e,t)?(e=aa(),ia=ra=na=null,fo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return so&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=e6(r,`onBeforeInput`),0<b.length&&(v=new Sa(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=m3((i[er]||null).action),o=r.submitter;o&&(t=(t=o[er]||null)?m3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ua(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(a3!==0){var e=new FormData(i,o);Z(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Z(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(s,e,r,n,i)}y3(s,t)})}function E3(e,t,n){return{instance:e,listener:t,currentTarget:n}}function e6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=Ti(e,n))!=null&&r.unshift(E3(e,i,a)),(i=Ti(e,t))!=null&&r.push(E3(e,i,a))),e.tag===3)return r;e=e.return}return[]}function t6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function n6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ti(n,a))!=null&&o.unshift(E3(n,l,c)):i||(l=Ti(n,a))!=null&&o.push(E3(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var r6=/\r\n?/g,i6=/\u0000|\uFFFD/g;function a6(e){return(typeof e==`string`?e:``+e).replace(r6,`
`).replace(i6,``)}function o6(e,t){return t=a6(t),a6(e)===t}function s6(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ui(e,``+r);else return;break;case`className`:Cr(e,`class`,r);break;case`tabIndex`:Cr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Cr(e,n,r);break;case`style`:pi(e,r,o);return;case`data`:if(t!==`object`){Cr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&s6(e,t,`name`,a.name,a,null),s6(e,t,`formEncType`,a.formEncType,a,null),s6(e,t,`formMethod`,a.formMethod,a,null),s6(e,t,`formTarget`,a.formTarget,a,null)):(s6(e,t,`encType`,a.encType,a,null),s6(e,t,`method`,a.method,a,null),s6(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=_i);return;case`onScroll`:r!=null&&b3(`scroll`,e);return;case`onScrollEnd`:r!=null&&b3(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=gi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:b3(`beforetoggle`,e),b3(`toggle`,e),N(e,`popover`,r);break;case`xlinkActuate`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:wr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:wr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:wr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:wr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:N(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=hi.get(n)||n,N(e,n,r);else return}xr=!0}function c6(e,t,n,r,a,o){switch(n){case`style`:pi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)ui(e,``+r);else return;break;case`onScroll`:r!=null&&b3(`scroll`,e);return;case`onScrollEnd`:r!=null&&b3(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=_i);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!gr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[er]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}xr=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):N(e,n,r)}return}xr=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:b3(`error`,e),b3(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:s6(e,t,o,s,n,null)}}a&&s6(e,t,`srcSet`,n.srcSet,n,null),r&&s6(e,t,`src`,n.src,n,null);return;case`input`:b3(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:s6(e,t,r,d,n,null)}}ai(e,o,c,l,u,s,a,!1);return;case`select`:for(a in b3(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:s6(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&si(e,!!r,n,!0):si(e,!!r,t,!1);return;case`textarea`:for(s in b3(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:s6(e,t,s,c,n,null)}li(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:s6(e,t,l,r,n,null));return;case`dialog`:b3(`beforetoggle`,e),b3(`toggle`,e),b3(`cancel`,e),b3(`close`,e);break;case`iframe`:case`object`:b3(`load`,e);break;case`video`:case`audio`:for(r=0;r<_3.length;r++)b3(_3[r],e);break;case`image`:b3(`error`,e),b3(`load`,e);break;case`details`:b3(`toggle`,e);break;case`embed`:case`source`:case`link`:b3(`error`,e),b3(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:s6(e,t,u,r,n,null)}return;default:if(mi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&s6(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||s6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(xr=!0),o=m;break;case`name`:m!==f&&(xr=!0),a=m;break;case`checked`:m!==f&&(xr=!0),u=m;break;case`defaultChecked`:m!==f&&(xr=!0),d=m;break;case`value`:m!==f&&(xr=!0),s=m;break;case`defaultValue`:m!==f&&(xr=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&s6(e,t,p,m,r,f)}}ii(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||s6(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(xr=!0),p=o;break;case`defaultValue`:o!==l&&(xr=!0),c=o;break;case`multiple`:o!==l&&(xr=!0),s=o;default:o!==l&&s6(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?si(e,!!n,n?[]:``,!1):si(e,!!n,t,!0)):si(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:s6(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(xr=!0),p=a;break;case`defaultValue`:a!==o&&(xr=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&s6(e,t,s,a,r,o)}ci(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:s6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(xr=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):s6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&s6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:s6(e,t,u,p,r,m)}return;default:if(mi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&s6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||s6(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[En]=r,n[er]=t,l6(n,e,t),pr(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[or]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){f(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=lr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=w(n,a,C))===null?t=!1:(f(t,!0,x,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=w(r,a,C))===null?t=!1:(f(t,!0,S,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Eb(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),cr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[or])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&s6(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===_i&&(e.onclick=null),cr(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);cr(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=be.d;be.d={f:function(){var e=x8.f(),t=S2();return e||t},r:function(e){var t=ur(e);t!==null&&t.tag===5&&t.type===`form`?uh(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+ri(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ri(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ri(n.imageSizes)+`"]`)):i+=`[href="`+ri(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[sr]=!0,o.onload=o.onerror=function(){mr(o)}),pr(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ri(r)+`"][href="`+ri(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=T({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),pr(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=fr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=T({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),pr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=fr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);pr(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=fr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=T({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),pr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=ri(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),pr(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var a=(a=nt.current)?b8(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=fr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=fr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=fr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function T8(e){return`href="`+ri(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[sr]){r.loading=1;return}}else t=e.createElement(`link`),t[sr]=!0,t.onload=t.onerror=mr.bind(null,t),l6(t,`link`,n),pr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+ri(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ri(n.href)+`"]`);if(r)return t.instance=r,pr(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),pr(r),l6(r,`style`,a),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:a=T8(n.href);var o=e.querySelector(E8(a));if(o)return t.state.loading|=4,t.instance=o,pr(o),o;r=ex(n),(a=v8.get(a))&&ox(r,a),o=(e.ownerDocument||e).createElement(`link`),pr(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(a=e.querySelector(rx(o)))?(t.instance=a,pr(a),a):(r=n,(a=v8.get(o))&&(r=T({},n),sx(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),pr(a),l6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[or]||a[En]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,pr(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),pr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:O,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gn(0),this.hiddenUpdates=gn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=gc:gc}(i),r.context===null?r.context=i:r.pendingContext=i,r=Td(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=Ed(e,r,t))!==null&&(_2(n,e,t),ef(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=mc(e,67108864);t!==null&&_2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=m2();t=xn(t);var n=mc(e,t);n!==null&&_2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=k.T;k.T=null;var a=be.p;try{be.p=2,o5(e,t,n,r)}finally{be.p=a,k.T=i}}function a5(e,t,n,r){var i=k.T;k.T=null;var a=be.p;try{be.p=8,o5(e,t,n,r)}finally{be.p=a,k.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)T3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=ur(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=un(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-rn(o);s.entanglements[1]|=c,o&=~c}o3(a),!(sy&6)&&(Ey=vt()+500,s3(0,!1))}}break;case 31:case 13:(s=mc(a,2))!==null&&_2(s,a,2),S2(),e5(a,2)}if((a=s5(r))===null&&T3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else T3(e,t,r,null,n)}}function s5(e){return e=yi(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=lr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(yt()){case bt:return 2;case xt:return 8;case St:case Ct:return 32;case wt:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ur(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=lr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,wn(e.priority,function(){n5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,wn(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);vi=r,n.target.dispatchEvent(r),vi=null}else return(t=ur(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=ur(n);a!==null&&(e.splice(t,3),t-=3,Z(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[er]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[er]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Tx(t.current,m2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),S2(),t[tr]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(i(527,a7,`19.3.1`));be.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:k,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{en=s7.inject(o7),tn=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=ig,o=ag,s=og;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=vc(3,null,null,t),e.current=a,a.stateNode=e,t=gu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Cd(a),e}(e,1,!1,null,null,n,r,null,a,o,s,n7),e[tr]=t.current,C3(e),new r7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=d(),_=p(),n=t();function y(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296},r=(e,t)=>e+Math.floor(n()*(t-e+1));return{next:n,int:r,pick:e=>e[r(0,e.length-1)],shuffle:e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=r(0,e);[t[e],t[n]]=[t[n],t[e]]}return t}}}var b=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0};function x(e,t,n,r=[]){let i=y(n),a=new Set(r),o=[];for(let n of e.modules)for(let r of[`concept`,`numeric`,`code`]){let s=i.shuffle(t[n].filter(e=>e.kind===r));s.sort((e,t)=>Number(a.has(e.id))-Number(a.has(t.id))),o.push(...s.slice(0,e.mix[r]).map(e=>e.id))}return i.shuffle(o)}function S(e,t){let n=y((t^b(e.id))>>>0),r={id:e.id,lesson:e.lesson,kind:e.kind};if(e.kind===`numeric`)return{...r,...e.make(n)};let i=n.shuffle(e.options.map((e,t)=>t));return{...r,prompt:e.prompt,code:e.code,why:e.why,options:i.map(t=>e.options[t]),correct:i.flatMap((t,n)=>e.correct.includes(t)?[n]:[])}}var C=e=>String(Number.isInteger(e)?e:+e.toPrecision(6));function w(e,t){if(e.kind===`numeric`){let n=typeof t==`string`?function(e){let t=e.trim().replace(/,/g,``).replace(/−/g,`-`),n=t.match(/^(-?\d*\.?\d+)\s*\/\s*(\d*\.?\d+)$/);return n?Number(n[1])/Number(n[2]):t===``?NaN:Number(t)}(t):NaN;return Number.isFinite(n)&&Math.abs(n-e.answer)<=e.tol+1e-9}return Array.isArray(t)?t.length===e.correct.length&&e.correct.every(e=>t.includes(e)):!1}var T=`coursework-lang`,ee=typeof document<`u`,te=function(){if(!ee)return`en`;try{let e=localStorage.getItem(T);if(e===`en`||e===`ko`)return e}catch{}return navigator.language.toLowerCase().startsWith(`ko`)?`ko`:`en`}();ee&&(document.documentElement.lang=te);var ne=()=>te;function re(e){if(te=e,ee){document.documentElement.lang=e;try{localStorage.setItem(T,e)}catch{}}}var E=(e,t)=>te===`ko`?t:e,D=`modulepreload`,ie={},O={},ae=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oe=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ae(ie,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?O[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:D,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete O[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(O[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},se=()=>({version:1,name:``,lessons:{},results:{},active:null}),ce=`coursework-progress`,le=()=>`__TAURI_INTERNALS__`in window;async function ue(){let e;if(le()){let{invoke:t}=await oe(async()=>{let{invoke:e}=await import(`./core-CwxXejkd.js`);return{invoke:e}},[],import.meta.url);e=await t(`load_progress`)}else e=localStorage.getItem(ce);return e?fe(e):se()}var de=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function fe(e){let t=JSON.parse(e);if(!de(t)||t.version!==1)throw Error(E(`This is not progress from this course, or it comes from another version.`,`이 코스의 진도 데이터가 아니거나 다른 버전에서 만든 데이터입니다.`));if(!(typeof t.name==`string`&&de(t.lessons)&&Object.values(t.lessons).every(e=>typeof e==`number`)&&de(t.results)&&Object.values(t.results).every(e=>Array.isArray(e)&&e.every(e=>de(e)&&typeof e.score==`number`&&typeof e.passed==`boolean`&&typeof e.at==`number`&&Array.isArray(e.ids)))&&(t.active===null||de(t.active)&&typeof t.active.spec==`string`&&typeof t.active.seed==`number`&&typeof t.active.startedAt==`number`&&Array.isArray(t.active.ids)&&de(t.active.responses))))throw Error(E(`The progress data is incomplete or damaged.`,`진도 데이터가 불완전하거나 손상되었습니다.`));let{version:n,name:r,lessons:i,results:a,active:o}=t;return{version:n,name:r,lessons:i,results:a,active:o}}var pe=Promise.resolve(),me=(e,t)=>(e.results[t]??[]).some(e=>e.passed),he=(e,t)=>(e.results[t]??[]).reduce((e,t)=>Math.max(e??0,t.score),null),ge=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0);function _e(e,t=1){let n=e.map(e=>e/t),r=Math.max(...n),i=n.map(e=>Math.exp(e-r)),a=i.reduce((e,t)=>e+t,0);return i.map(e=>e/a)}var ve=e=>-e.reduce((e,t)=>e+(t>0?t*Math.log2(t):0),0);function ye(e,t,n,r,i=!0){let a=i?Math.sqrt(e.length):1,o=t.map((t,n)=>r&&!r[n]?-1/0:ge(e,t)/a),s=_e(o);return{scores:o,weights:s,out:n[0].map((e,t)=>s.reduce((e,r,i)=>e+r*n[i][t],0))}}var k=([e,t],n)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n)],be=(e,t=1e4)=>Array.from({length:e/2},(n,r)=>t**(-2*r/e));function xe(e,t,n,{alpha:r=1,beta:i=1,erase:a=!0}={}){let o=e.map(e=>ge(e,t));return e.map((e,s)=>e.map((e,c)=>r*(e-(a?i*o[s]*t[c]:0))+i*n[s]*t[c]))}var Se=(e,t)=>e.map(e=>ge(e,t)),Ce=(e,t)=>Array.from({length:e},()=>Array(t).fill(0));function we(e,t,n){if(n){let n=2**(t-1)-1;return{scale:Math.max(...e.map(Math.abs))/n||1,zero:0,qmin:-n,qmax:n}}let r=Math.min(0,...e),i=Math.max(0,...e),a=2**t-1,o=(i-r)/a||1;return{scale:o,zero:Math.round(-r/o),qmin:0,qmax:a}}var Te=(e,t)=>Math.min(t.qmax,Math.max(t.qmin,Math.round(e/t.scale)+t.zero)),Ee=(e,t)=>(e-t.zero)*t.scale,et=(e,t)=>Ee(Te(e,t),t),tt=(e,t)=>e.reduce((e,n,r)=>e+(n-t[r])**2,0)/e.length,nt=(e,t,n,r,i=2,a=1)=>2*e*t*n*r*i*a,rt=e=>({options:e.map(e=>e.startsWith(`*`)?e.slice(1):e),correct:e.flatMap((e,t)=>e.startsWith(`*`)?[t]:[])}),r=(e,t,n,r,i)=>({id:e,lesson:t,kind:`concept`,prompt:n,...rt(r),why:i}),A=(e,t,n,r,i,a)=>({id:e,lesson:t,kind:`code`,prompt:n,code:r.trim(),...rt(i),why:a}),j=(e,t,n)=>({id:e,lesson:t,kind:`numeric`,make:n}),at=[r(`m1-c1`,`m1-l1`,`Which statement best describes the roles of query, key and value?`,[`*The query is compared with the keys, and the resulting weights blend the values`,`The query is compared with the values, and the resulting weights blend the keys`,`The key is compared with the values, and the best match becomes the query`,`All three are averaged, and softmax picks the largest of the three results`],`Scores come from query–key comparison. Values are only used in the final weighted sum.`),r(`m1-c2`,`m1-l1`,`A single attention head has values 2, 5 and 9 (plain numbers). Which output is impossible?`,[`*11`,`2.1`,`5`,`8.9`],`The output is a weighted average with positive weights that sum to 1, so it must lie between 2 and 9.`),r(`m1-c3`,`m1-l1`,`You double the length of a query without changing its direction. What happens to its attention weights?`,[`*They become sharper, because all scores double`,`They stay the same, because only direction matters`,`They become flatter, because softmax renormalizes`,`They all double, and then sum to 2`],`Doubling every score is like halving the temperature. The differences between scores grow, so softmax becomes more peaked.`),r(`m1-c4`,`m1-l2`,`Why are scores divided by $\\sqrt{d_k}$ and not by $d_k$?`,[`*The standard deviation of the dot product grows like $\\sqrt{d_k}$`,`The mean of the dot product grows like $\\sqrt{d_k}$`,`The square root is cheaper to compute on a GPU`,`Softmax requires inputs whose squares sum to 1, and $\\sqrt{d_k}$ guarantees that`],`The variance is $d_k$, so the typical size is $\\sqrt{d_k}$. Dividing by that gives unit spread. Dividing by $d_k$ would make scores too small and attention too flat.`),r(`m1-c5`,`m1-l2`,`At initialization, softmax weights are almost one-hot. What is the main training problem?`,[`*Gradients through the softmax are close to zero`,`The weights no longer sum to 1`,`The value vectors stop receiving any gradient at all`,`The score matrix becomes singular`],`The derivative $a_i(\\delta_{ij} - a_j)$ is near zero when each weight is near 0 or 1. Values still receive gradient through the weighted sum.`),r(`m1-c6`,`m1-l3`,`In $\\text{softmax}(QK^T)$ with rows as queries, what sums to 1?`,[`*Each row: one query's weights over all keys`,`Each column: one key's weights over all queries`,`The whole matrix`,`Each row and each column`],`Every query distributes one unit of attention over the keys. Columns can sum to anything, so a popular token can receive a lot.`),r(`m1-c7`,`m1-l3`,`Why can the same attention weights ($W_Q, W_K, W_V$) process sequences of any length?`,[`*None of their shapes depend on the sequence length`,`They are resized by interpolation at run time`,`Sequences are always padded to the training length`,`Softmax removes any tokens beyond the training length`],`The projections act on the feature dimension. The $T \\times T$ matrix is computed from the input and is not a parameter.`),r(`m1-c8`,`m1-l4`,`Why is a mask applied to the scores before softmax and not to the weights after it?`,[`*Otherwise hidden tokens still affect the denominator, and rows do not sum to 1`,`Otherwise the visible tokens would have no gradient, and training would stop at once`,`Because softmax cannot accept zeros as input`,`Because masking after softmax takes quadratic memory`],`Setting scores to $-\\infty$ removes the token from both numerator and denominator.`),r(`m1-c9`,`m1-l4`,`One row of a mask blocks every key. What does softmax return for that row?`,[`*NaN, since it computes 0/0`,`All zeros`,`Uniform weights`,`A one-hot vector on the first key`],`All exponentials are zero, so the sum is zero. Real code must make sure each row keeps at least one visible key, or handle this case.`),r(`m1-c10`,`m1-l5`,`The model width stays at $d$ and you go from 4 heads to 16 (with $d_{head} = d/h$, no biases). What happens to the parameter count?`,[`*It does not change`,`It becomes 4 times larger`,`It becomes 4 times smaller`,`It becomes 16 times larger`],`The four projection matrices are $d \\times d$ whatever the number of heads.`),r(`m1-c11`,`m1-l5`,`What is the job of the output projection $W_O$ in multi-head attention?`,[`*To mix information between heads after concatenation`,`To normalize the attention weights across heads`,`To choose which single head is used for each token`,`To restore the order of the tokens`],`After concatenation, each head's output sits in its own slice. $W_O$ is the first place they can interact.`),r(`m1-c12`,`m1-l5`,`Which costs grow with the square of the sequence length $T$? Select all that apply.`,[`*Computing the score matrix`,`*Storing the full attention weights`,`Computing the Q, K and V projections`,`The number of parameters`],`Scores and stored weights are $T \\times T$. Projections are linear in $T$, and parameters do not depend on $T$.`),r(`m1-c13`,`m1-l5`,`FlashAttention-style kernels avoid storing the $T \\times T$ matrix. What remains quadratic?`,[`*The amount of computation`,`The memory for the weights`,`The parameter count`,`Nothing, attention becomes linear`],`They compute the exact same result in small blocks. Memory falls, but every query–key pair is still scored.`),j(`m1-n1`,`m1-l1`,e=>{let t=e.int(1,6),n=e.int(1,5),r=e.int(2,9),i=e.int(10,20),a=(t*r+n*i)/(t+n);return{prompt:`Two tokens have scores ln ${t} and ln ${n} (already scaled), and values ${r} and ${i}. What is the attention output?`,answer:a,tol:.02,why:`The exponentials are ${t} and ${n}, so the weights are ${t}/${t+n} and ${n}/${t+n}. Output = (${t}·${r} + ${n}·${i})/${t+n} = ${a.toFixed(3)}.`}}),j(`m1-n2`,`m1-l1`,e=>{let t=[e.int(1,3),e.int(0,3),1,e.int(0,2)],n=[[1,0,1,0],[0,1,0,1]],{scores:r,weights:i}=ye(t,n,[[1],[0]]);return{prompt:`$d_k = 4$. The query is (${t.join(`, `)}) and the keys are $k_1$ = (${n[0].join(`, `)}) and $k_2$ = (${n[1].join(`, `)}). Using scaled dot-product attention, what weight does $k_1$ get? (2 decimals)`,answer:i[0],tol:.012,why:`Dividing by √4 = 2 gives scores ${r.map(e=>e.toFixed(2)).join(` and `)}. Softmax gives ${i[0].toFixed(3)} for the first key.`}}),j(`m1-n3`,`m1-l2`,e=>{let t=e.pick([16,64,144,256,400,1024]);return{prompt:`The components of q and k are independent with mean 0 and variance 1, and $d_k$ = ${t}. What is the standard deviation of the **unscaled** dot product?`,answer:Math.sqrt(t),tol:.01,why:`The variances add up to ${t}, so the standard deviation is √${t} = ${Math.sqrt(t)}.`}}),j(`m1-n4`,`m1-l4`,e=>{let t=e.int(7,24);return{prompt:`How many (query, key) pairs does a causal mask **allow** for a sequence of ${t} tokens? Each token may see itself.`,answer:t*(t+1)/2,tol:0,why:`1 + 2 + … + ${t} = ${t}·${t+1}/2 = ${t*(t+1)/2}.`}}),j(`m1-n5`,`m1-l5`,e=>{let t=e.pick([128,256,384,512,768]),n=e.pick([4,8,16]);return{prompt:`Multi-head attention with model width ${t}, ${n} heads, $d_{head}$ = ${t/n} and no biases. How many parameters are in $W_Q, W_K, W_V$ and $W_O$ together?`,answer:4*t*t,tol:0,why:`Each matrix is ${t} × ${t}, so 4·${t}² = ${(4*t*t).toLocaleString(`en-US`)}. The number of heads does not matter.`}}),j(`m1-n6`,`m1-l4`,e=>{let t=[e.int(0,2),e.int(0,2),e.int(3,5)],n=_e(t.slice(0,2));return{prompt:`Token 2 of a 3-token sequence has scores [${t.join(`, `)}] for tokens 1, 2 and 3 (already scaled). With a **causal** mask, what weight does token 1 get? (2 decimals)`,answer:n[0],tol:.012,why:`Token 3 is in the future, so its score becomes −∞. Softmax over [${t[0]}, ${t[1]}] gives ${n[0].toFixed(3)} for token 1.`}}),A(`m1-k1`,`m1-l3`,"`q` and `k` have shape (B, T, d). What is wrong with this line?",`
scores = q @ k.T / math.sqrt(k.size(-1))`,["*`.T` reverses all axes, including the batch axis; use `transpose(-2, -1)`","The scale must use `k.size(0)`, because scores are averaged over the whole batch","`@` does not support tensors with a batch axis",`The division must come after the softmax`],"For a 3D tensor, `.T` gives (d, T, B). You only want to swap the last two axes."),A(`m1-k2`,`m1-l3`,"`scores` has shape (B, T, T) with queries on the second-to-last axis. Which line belongs in the gap?",`
scores = q @ k.transpose(-2, -1) / math.sqrt(k.size(-1))
# ???
out = weights @ v`,["*`weights = scores.softmax(dim=-1)`","`weights = scores.softmax(dim=-2)`","`weights = scores.softmax(dim=0)`","`weights = scores.sigmoid()`"],`Each query (row) must distribute weight over keys, which are on the last axis.`),A(`m1-k3`,`m1-l4`,`What does this mask do?`,`
m = torch.ones(T, T, dtype=torch.bool).tril()
scores = scores.masked_fill(m, float("-inf"))`,[`*It blocks the past and present, which is the wrong way round`,`It is a correct causal mask`,`It blocks only the padding tokens`,"It has no effect, because `masked_fill` returns a new tensor"],"`masked_fill` writes where the mask is True. `tril()` is True for the allowed positions, so it needs `~m`. The last row also becomes all $-\\infty$ and gives NaN."),A(`m1-k4`,`m1-l5`,"`q` has shape (B, T, d). Which line splits it correctly into h heads of shape (B, h, T, d // h)?",`
B, T, d = q.shape
# ???`,["*`q = q.view(B, T, h, d // h).transpose(1, 2)`","`q = q.view(B, h, T, d // h)`","`q = q.view(B, T, h, d // h)`","`q = q.transpose(1, 2).view(B, h, T, d // h)`"],`First split the feature axis, then move the head axis. A direct view to (B, h, T, d // h) has the right shape but mixes tokens with features.`),A(`m1-k5`,`m1-l5`,"What is the shape of `w`?",`
B, h, T, S, dh = 2, 8, 10, 15, 64
q = torch.randn(B, h, T, dh)
k = torch.randn(B, h, S, dh)
w = (q @ k.transpose(-2, -1)).softmax(-1)`,[`*(2, 8, 10, 15)`,`(2, 8, 15, 10)`,`(2, 8, 64, 64)`,`(2, 8, 10, 64)`],`(T, dh) @ (dh, S) = (T, S). Rows are queries and columns are keys.`),A(`m1-k6`,`m1-l2`,`What does this print, approximately?`,`
q = torch.randn(100_000, 256)
k = torch.randn(100_000, 256)
s = (q * k).sum(-1)
print(s.std(), (s / 256 ** 0.5).std())`,[`*16 and 1`,`256 and 16`,`1 and 0.06`,`256 and 1`],`The standard deviation is √256 = 16 before scaling, and 1 after dividing by 16.`)],ot=[r(`m2-c1`,`m2-l1`,`In a transformer block, which part moves information between tokens?`,[`*Attention`,`The feed-forward network`,`Layer normalization`,`The residual connection`],`The FFN, the norm and the residual all act on each token separately. Only attention mixes positions.`),r(`m2-c2`,`m2-l1`,`Why do residual connections help train deep stacks?`,[`*They give gradients a direct path, since the derivative of x + f(x) contains a 1`,`They reduce the number of parameters, since neighbouring layers share their weights`,`They keep activations bounded, since addition acts as a normalizer`,`They let the layers be trained one at a time, from the bottom up`],`The derivative is $1 + f'(x)$. Residuals do not bound activations; that is the job of normalization.`),r(`m2-c3`,`m2-l1`,`Which expression is a **pre-norm** sublayer?`,[`*$x + f(\\text{Norm}(x))$`,`$\\text{Norm}(x + f(x))$`,`$\\text{Norm}(x) + f(x)$`,`$f(\\text{Norm}(x))$`],`Pre-norm normalizes the sublayer's input and leaves the residual path untouched. Applying the norm to the sum gives post-norm.`),r(`m2-c4`,`m2-l1`,`In a classic block (4x FFN, no biases), roughly what share of the parameters is in the FFN?`,[`*Two thirds`,`One third`,`One half`,`Nine tenths`],`$8d^2$ out of $12d^2$.`),r(`m2-c5`,`m2-l2`,`Why is a bidirectional encoder not trained with ordinary next-token prediction?`,[`*Each position could already see the token it must predict`,`Encoders have no output vectors to predict from`,`The loss would need a separate decoder for every token`,`Next-token prediction requires positional embeddings`],`With no causal mask the answer is visible in the input. Masked language modeling hides the target instead.`),r(`m2-c6`,`m2-l3`,`Your language model's training loss drops to nearly 0 within minutes. What are likely causes? Select all that apply.`,[`*The causal mask is missing`,`*The targets were not shifted by one position`,`The learning rate is too low`,`The vocabulary is too large`],`Both let the model copy the answer. A low learning rate or a large vocabulary makes the loss fall more slowly.`),r(`m2-c7`,`m2-l3`,`What is teacher forcing?`,[`*Feeding the true previous tokens during training, whatever the model predicted`,`Feeding the model's own predictions back in during training, to prepare it for generation`,`Training a small model on the outputs of a larger one`,`Raising the loss weight on tokens the model gets wrong`],`It is what makes parallel training over positions possible. Training on a larger model's outputs is distillation.`),r(`m2-c8`,`m2-l4`,`In the cross-attention of a translation model, where do Q, K and V come from?`,[`*Q from the decoder, K and V from the encoder`,`Q and K from the decoder, V from the encoder`,`Q from the encoder, K and V from the decoder`,`All three from the encoder`],`The decoder asks questions about the source, and the encoder output supplies both the index (K) and the content (V).`),r(`m2-c9`,`m2-l4`,`Why does cross-attention not need a causal mask?`,[`*The whole source sequence is known before decoding begins`,`The decoder's self-attention has already hidden the source`,`The score matrix is not square, so a mask cannot be applied`,`The encoder's outputs do not depend on token order`],`Causality matters only for the sequence being generated. Looking anywhere in the source is legitimate.`),r(`m2-c10`,`m2-l4`,`You need sentence embeddings for semantic search. Which is the most natural architecture?`,[`*Encoder-only`,`Decoder-only, sampling with high temperature`,`Encoder–decoder with beam search`,`Any model with its attention removed`],`The whole sentence is available, and you need a representation and not generated text.`),r(`m2-c11`,`m2-l5`,`Why are cached keys and values still valid after a new token is generated?`,[`*With a causal mask, earlier positions never depend on later ones`,`The softmax rescales old keys and values to match the new token`,`The residual stream is normalized at each step`,`Softmax gives old tokens a weight of zero`],`The past is frozen, so the stored K and V are exactly what a full recomputation would give.`),r(`m2-c12`,`m2-l5`,`With a KV cache, how does the attention cost of generating **one** token grow with context length T?`,[`*Linearly, since the new query reads every cached key`,`It is constant, since only one token is processed`,`Quadratically, since all pairs are scored again`,`Logarithmically, since the cache is sorted`],`One query is scored against T keys. Summed over a whole generation this is still quadratic.`),r(`m2-c13`,`m2-l5`,`Grouped-query attention reduces which quantity directly?`,[`*The number of K and V heads`,`The number of query heads`,`The number of layers`,`The context length`],`Several query heads share one K/V head, so the cache shrinks by the group size.`),j(`m2-n1`,`m2-l1`,e=>{let t=e.pick([256,512,768,1024]);return{prompt:`A classic block has width ${t}, an FFN that expands 4x, and no biases. How many parameters are in attention and FFN together? Ignore the norms.`,answer:12*t*t,tol:0,why:`Attention 4d² plus FFN 8d² is 12·${t}² = ${(12*t*t).toLocaleString(`en-US`)}.`}}),j(`m2-n2`,`m2-l3`,e=>{let t=[e.int(1,3),e.int(1,4),e.int(2,5)],n=2**((t[0]+t[1]+t[2])/3);return{prompt:`A model gives the three correct next tokens probabilities ${t.map(e=>`1/${2**e}`).join(`, `)}. What is the perplexity? (2 decimals)`,answer:n,tol:.03,why:`Perplexity is the inverse of the geometric mean of the probabilities: (${t.map(e=>2**e).join(`·`)})^(1/3) = ${n.toFixed(3)}.`}}),j(`m2-n3`,`m2-l5`,e=>{let t=e.pick([16,24,32,40]),n=e.pick([4,8,16]),r=e.pick([4096,8192,16384]),i=nt(t,n,128,r)/2**30;return{prompt:`KV cache size in **GiB** (2³⁰ bytes) for one sequence: ${t} layers, ${n} KV heads of size 128, 16-bit values, ${r.toLocaleString(`en-US`)} tokens?`,answer:i,tol:i*.02,unit:`GiB`,why:`2·${t}·${n}·128·${r}·2 bytes = ${i} GiB. The first 2 is for K and V, the last for 2 bytes per value.`}}),j(`m2-n4`,`m2-l5`,e=>{let t=e.int(20,100);return{prompt:`You generate ${t} tokens starting from an empty prompt, **without** a cache, so step t re-processes t tokens. How many tokens are processed in total?`,answer:t*(t+1)/2,tol:0,why:`1 + 2 + … + ${t} = ${t*(t+1)/2}. With a cache it would be ${t}.`}}),j(`m2-n5`,`m2-l4`,e=>{let t=e.int(12,40),n=e.int(5,11),r=e.pick([4,8,12]);return{prompt:`Cross-attention with ${r} heads, a source of ${t} tokens and a target of ${n} tokens. How many attention weights does one example have in one layer?`,answer:r*t*n,tol:0,why:`Shape (${r}, ${n}, ${t}), so ${r}·${n}·${t} = ${r*t*n}.`}}),j(`m2-n6`,`m2-l5`,e=>{let t=e.pick([1,2,4,8]),n=e.pick([8,16,32]);return{prompt:`A model with 32 query heads uses full multi-head attention and has a ${n} GiB cache. You switch to ${t} KV head${t>1?`s`:``} of the same size. How large is the cache now, in GiB?`,answer:n*t/32,tol:.001,unit:`GiB`,why:`The cache scales with the number of KV heads: ${n}·${t}/32 = ${n*t/32} GiB.`}}),A(`m2-k1`,`m2-l1`,`Which kind of block is this?`,`
def forward(self, x):
    x = self.norm1(x + self.attn(x))
    x = self.norm2(x + self.ffn(x))
    return x`,[`*Post-norm`,`Pre-norm`,`A block without residuals`,`An RMSNorm block`],`The norm is applied after the addition, as in the original 2017 transformer.`),A(`m2-k2`,`m2-l3`,`Which line computes the language-modeling loss correctly?`,`
logits = model(tokens)   # (B, T, V)
# ???`,["*`F.cross_entropy(logits[:, :-1].reshape(-1, V), tokens[:, 1:].reshape(-1))`","`F.cross_entropy(logits.reshape(-1, V), tokens.reshape(-1))`","`F.cross_entropy(logits[:, 1:].reshape(-1, V), tokens[:, :-1].reshape(-1))`","`F.cross_entropy(logits[:, :-1].reshape(-1, V), tokens[:, :-1].reshape(-1))`"],`The output at position t predicts token t+1. Shifting the other way trains the model to predict the past.`),A(`m2-k3`,`m2-l5`,`Which line belongs in the gap of this generation step?`,`
# x: (B, 1, d), the newest token
q, k, v = split_heads(W_q(x)), split_heads(W_k(x)), split_heads(W_v(x))
# ???                       # K, V: (B, h, t, d_head)
out = F.scaled_dot_product_attention(q, K, V)`,["*`K = torch.cat([K, k], dim=2); V = torch.cat([V, v], dim=2)`","`K = torch.cat([K, k], dim=1); V = torch.cat([V, v], dim=1)`","`K, V = k, v`","`K = K + k; V = V + v`"],`The cache grows along the time axis, dim 2. Dim 1 is the heads. Adding would merge all tokens together.`),A(`m2-k4`,`m2-l5`,"A colleague adds `is_causal=True` to the cached step below, where q has length 1 and K has length t. What goes wrong?",`
out = F.scaled_dot_product_attention(q, K, V, is_causal=True)`,[`*The new token may attend only to the first cached token`,`Nothing; everything cached is in the past, so the mask is harmless`,`The new token attends to future tokens`,`The cache is cleared at every step`],`The causal mask for a 1 × t matrix is its lower triangle, whose first row allows only column 0. No mask is needed here, because everything in the cache is in the past.`),A(`m2-k5`,`m2-l4`,`This is meant to be cross-attention. What is the bug?`,`
q = W_q(x_dec)
k = W_k(x_enc)
v = W_v(x_dec)
out = (q @ k.transpose(-2, -1) / d ** 0.5).softmax(-1) @ v`,["*`v` must come from the encoder, like `k`","`q` must come from the encoder, not the decoder","`k` must come from the decoder",`A causal mask is missing`],`Weights over source positions must be applied to source values. Unless the lengths happen to match, this also fails with a shape error.`),A(`m2-k6`,`m2-l1`,`What does this function compute?`,`
def f(x, g, eps=1e-6):
    return g * x / (x.pow(2).mean(-1, keepdim=True) + eps).sqrt()`,[`*RMSNorm over the features of each token`,`LayerNorm over the features of each token`,`BatchNorm over the batch`,`L2 normalization to length 1`],`It divides by the root mean square and does not subtract the mean. L2 normalization would use the sum of squares, not the mean.`)],st=[r(`m3-c1`,`m3-l1`,`You remove all position information from a bidirectional self-attention layer and shuffle the input tokens. What happens to the outputs?`,[`*They are the same vectors, shuffled in the same way`,`They are the same vectors, in the original order`,`They all change, because the scores change`,`They all become equal to the mean value`],`This is permutation equivariance. Each token still sees the same set of keys and values.`),r(`m3-c2`,`m3-l1`,`What is a practical limit of **learned** absolute position embeddings?`,[`*There is no vector for positions beyond the training length`,`They cannot be added to token embeddings`,`They only work with causal masks`,`They add a separate matrix product per layer for each position`],`The table has a fixed number of rows.`),r(`m3-c3`,`m3-l2`,`RoPE scores depend only on the relative position. Which fact about rotations makes this true?`,[`*$R(a)^T R(b) = R(b - a)$`,`$R(a) R(b) = R(ab)$`,`$R(a) + R(b) = R(a + b)$`,`$R(a)^T = R(a)$`],`The transpose rotates backwards and angles add, so only the difference is left.`),r(`m3-c4`,`m3-l2`,`To which tensors is RoPE applied?`,[`*Queries and keys`,`Queries, keys and values`,`Values only`,`The token embeddings, once`],`Position should influence who attends to whom. The content passed along (V) is left alone.`),r(`m3-c5`,`m3-l2`,`What does RoPE do to the length (norm) of a key?`,[`*Nothing`,`It grows with position`,`It shrinks with position`,`It is set to 1`],`Rotations are orthogonal, so they preserve length.`),r(`m3-c6`,`m3-l3`,`Why does RoPE use many frequencies and not a single one?`,[`*A single rotation repeats, so far tokens would look near`,`A single rotation cannot be computed for even dimensions`,`Different heads must have different base values`,`More frequencies reduce the number of parameters`],`One angle wraps around after a full turn. Fast pairs give precision, and slow pairs give range.`),r(`m3-c7`,`m3-l3`,`Which dimension pairs tell apart **neighbouring** tokens most clearly?`,[`*Those with the highest frequency`,`Those with the lowest frequency`,`All pairs equally`,`Only the last pair`],`Pair 0 turns a full radian per token. The slowest pairs barely move between neighbours.`),r(`m3-c8`,`m3-l4`,`A model trains well, but generation with a KV cache gives nonsense after the first token. Which RoPE bug fits?`,[`*New tokens are always given position 0`,`The base is 10,000, as in the original paper`,`Values are not being rotated`,`The angles are computed in 32-bit`],`With a length-1 input, code that counts positions from 0 gives the wrong angle. The other options are normal or harmless.`),r(`m3-c9`,`m3-l4`,`Why can rotated keys be stored in the KV cache for good?`,[`*A key's rotation depends only on its own position`,`The rotation is undone before each read`,`All keys share the same rotation`,`The query absorbs all changes in position embeddings at training time`],`Position $n$ never changes, so $R(n\\theta)k$ never changes. The relative effect appears when the query is multiplied in.`),r(`m3-c10`,`m3-l5`,`Position interpolation stretches 4k to 16k by dividing positions by 4. What is the main side effect?`,[`*Nearby tokens become harder to tell apart`,`Distant tokens become impossible to attend to`,`The KV cache becomes 4 times larger per token`,`The vectors become 4 times longer`],`Every pair slows down, including the fast ones that provide local precision.`),r(`m3-c11`,`m3-l5`,`You raise the RoPE base from 10,000 to 1,000,000. Which pair changes **least**?`,[`*Pair 0, the fastest`,`The last pair, the slowest`,`The middle pair`,`All change by the same factor`],`$\\theta_0 = \\text{base}^0 = 1$ for any base. The slowest pair changes the most.`),r(`m3-c12`,`m3-l5`,"A config has `head_dim = 256` and `partial_rotary_factor = 0.25`. What does this mean?",[`*64 dimensions per head are rotated, and 192 carry no position`,`Every angle is multiplied by 0.25`,`A quarter of the heads use RoPE, and the others use learned positions`,`RoPE is used in a quarter of the layers`],`Only a fraction of each head's dimensions is rotated.`),r(`m3-c13`,`m3-l5`,`Which statements about RoPE are true? Select all that apply.`,[`*It has no learned parameters`,`*It is applied in every attention layer`,`It guarantees good quality at any context length`,`It requires storing a T × T table of distances`],`RoPE is defined at any position, but the weights were trained on a limited range of angles, so quality beyond it is not guaranteed.`),j(`m3-n1`,`m3-l2`,e=>{let t=e.int(2,40),n=e.int(1,5),r=e.pick([10,15,20,30]),i=Math.cos(n*r*Math.PI/180);return{prompt:`One 2D pair with q = k = (1, 0) and θ = ${r}° per position. The query is at position ${t} and the key at position ${t+n}. What is the score after RoPE, without scaling? (2 decimals)`,answer:i,tol:.012,why:`Only the gap matters: ${n}·${r}° = ${n*r}°, and cos ${n*r}° = ${i.toFixed(3)}.`}}),j(`m3-n2`,`m3-l3`,e=>{let t=e.pick([8,16]),n=e.int(1,t/2-1),r=be(t)[n];return{prompt:`RoPE with head size d = ${t} and base 10,000. What is $\\theta_i$ for pair i = ${n} (counting from 0)? Give at least 2 significant digits.`,answer:r,tol:r*.04,unit:`rad`,why:`10000^(−2·${n}/${t}) = ${r.toPrecision(3)}.`}}),j(`m3-n3`,`m3-l3`,e=>{let t=e.pick([1,.5,.1,.05,.01]),n=2*Math.PI/t;return{prompt:`A RoPE pair turns by θ = ${t} rad per token. After how many tokens has it made one full turn? (1 decimal)`,answer:n,tol:n*.01,unit:`tokens`,why:`2π/${t} = ${n.toFixed(1)}.`}}),j(`m3-n4`,`m3-l4`,e=>{let[t,n]=[e.int(1,4),e.int(1,4)],r=e.pick([90,180,270,60,30]),i=k([t,n],r*Math.PI/180);return{prompt:`Rotate the pair (${t}, ${n}) by ${r}° counter-clockwise, as RoPE does. What is the **first** component of the result? (2 decimals)`,answer:i[0],tol:.02,why:`x₁cos φ − x₂sin φ = ${t}·cos ${r}° − ${n}·sin ${r}° = ${i[0].toFixed(3)}.`}}),j(`m3-n5`,`m3-l5`,e=>{let t=e.pick([2,4,8]),n=e.pick([2048,4096,8192]),r=t*e.int(100,900);return{prompt:`A model trained on ${n.toLocaleString(`en-US`)} tokens is extended to ${(n*t).toLocaleString(`en-US`)} with position interpolation. Which position value is used for the token at position ${r}?`,answer:r/t,tol:.001,why:`The stretch factor is ${t}, so the token uses ${r}/${t} = ${r/t}.`}}),j(`m3-n6`,`m3-l5`,e=>{let t=e.pick([64,128,256]),n=e.pick([.25,.5]);return{prompt:`head_dim = ${t} and partial_rotary_factor = ${n}. How many different frequencies $\\theta_i$ does each head use?`,answer:t*n/2,tol:0,why:`${t}·${n} = ${t*n} rotated dimensions, which form ${t*n/2} pairs with one frequency each.`}}),A(`m3-k1`,`m3-l4`,`What is wrong with this rotation?`,`
x1, x2 = x[..., 0::2], x[..., 1::2]
out = torch.stack((x1 * cos - x2 * sin,
                   x1 * cos + x2 * sin), dim=-1).flatten(-2)`,["*The second component should be `x1 * sin + x2 * cos`","The first component should be `x1 * cos + x2 * cos`","`x1` and `x2` must come from different heads","`flatten` should be applied before `stack`"],`As written this is not a rotation: it does not preserve length, and the relative-position property is lost.`),A(`m3-k2`,`m3-l4`,"Which line gives the RoPE frequencies for head size `d`?",`
# result shape: (d // 2,)`,["*`base ** (-torch.arange(0, d, 2).float() / d)`","`base ** (torch.arange(0, d, 2).float() / d)`","`base ** (-torch.arange(0, d).float() / d)`","`torch.arange(0, d, 2).float() / base`"],"The exponents are $-2i/d$ for $i = 0 .. d/2-1$. Without the minus sign you get speeds that increase to nearly `base` radians per token."),A(`m3-k3`,`m3-l4`,"`t` tokens are already cached. Which call is right for the next single token?",`
def rope_cache(T, d_head, base=10000.0, start=0): ...`,["*`rope_cache(1, d_head, start=t)`","`rope_cache(1, d_head)`","`rope_cache(t, d_head)`","`rope_cache(t, d_head, start=1)`"],"One token, at position t. Leaving out `start` gives it position 0."),A(`m3-k4`,`m3-l4`,`Which test checks the **relative position** property of RoPE?`,`
def rot(x, pos): ...   # applies RoPE at integer position pos`,["*`rot(q, 3) @ rot(k, 7)` equals `rot(q, 13) @ rot(k, 17)`","`rot(q, 3).norm()` equals `q.norm()`","`rot(q, 3) @ rot(k, 7)` equals `rot(q, 6) @ rot(k, 14)`","`rot(q, 0)` equals `q`"],`Both have a gap of 4. The norm test and the position-0 test are also true, but they check other properties.`),A(`m3-k5`,`m3-l2`,"Which line belongs in place of `# ???`?",`
q, k, v = W_q(x), W_k(x), W_v(x)
q, k, v = split_heads(q), split_heads(k), split_heads(v)
# ???
out = F.scaled_dot_product_attention(q, k, v, is_causal=True)`,["*`q, k = rope(q), rope(k)`","`q, k, v = rope(q), rope(k), rope(v)`","`v = rope(v)`","`q = rope(q)`"],`Rotate both q and k. If only q is rotated, the score depends on the absolute position of the query.`),A(`m3-k6`,`m3-l5`,`What does this change do?`,`
pos = torch.arange(T).float() / 4      # was: torch.arange(T).float()
angles = torch.outer(pos, inv_freq)`,[`*Position interpolation: every pair turns 4 times more slowly`,`NTK-aware scaling: only the slowest pairs change their speed`,`Partial rotary: only a quarter of the pairs turn`,`It makes the context 4 times shorter`],`Dividing all positions by 4 scales every angle by the same factor, so 4 times more tokens fit in the trained range.`)],ct=[r(`m4-c1`,`m4-l1`,`How does the memory of a linear-attention layer grow with context length during generation?`,[`*It does not grow`,`Linearly`,`Quadratically`,`Logarithmically`],`The state is a fixed-size matrix. A KV cache grows linearly.`),r(`m4-c2`,`m4-l1`,`For a very **short** prompt, how do a linear layer's state and a KV cache compare?`,[`*The fixed state can be larger than the cache`,`The fixed state is always smaller`,`They are always equal`,`The cache stays empty until the prompt has ended`],`The state has full size from the first token. The saving begins only beyond the crossover length.`),r(`m4-c3`,`m4-l2`,`What prevents standard attention from computing $K^T V$ first?`,[`*Softmax acts on the entries of $QK^T$, so that matrix must exist`,`Matrix multiplication is not associative`,`$K^T V$ has incompatible shapes`,`The causal mask requires $K$ and $V$ to be stored separately on disk`],`Matrix multiplication is associative. The nonlinearity in the middle is what blocks the regrouping.`),r(`m4-c4`,`m4-l2`,`What must a similarity function look like for linear attention to work?`,[`*A dot product of features: $\\phi(q)^T \\phi(k)$`,`An exponential of a dot product: $\\exp(q^T k)$`,`A learned network over the pair $(q, k)$`,`A distance between positions: $|m - n|$`],`The query part and the key part must separate, so that the keys can be summed before the query is known.`),r(`m4-c5`,`m4-l2`,`Why is softmax attention better at finding one relevant item among thousands?`,[`*The exponential lets one strong match dominate many weak ones`,`It uses more parameters for each head`,`It normalizes the keys to unit length`,`It stores each key twice, so that a strong match counts double`],`With a plain dot product, many weak matches can add up to more than one strong match.`),r(`m4-c6`,`m4-l3`,`What does adding the outer product $v k^T$ to the state $S$ do?`,[`*Stores the association: asked about k, answer v`,`Removes the association that was stored under k`,`Reads the value stored under k`,`Normalizes the key k`],`Later, $S q$ includes the term $v (k^T q)$, which returns v in proportion to how well q matches k.`),r(`m4-c7`,`m4-l3`,`Under which condition does reading with $q = k_j$ from an additive memory return exactly $v_j$?`,[`*All keys are mutually orthogonal unit vectors`,`All values are unit vectors`,`Fewer than $d_v$ different items have been stored`,`The item j was stored last`],`Then every other term $v_i (k_i^T k_j)$ is zero. In an additive memory, being last gives no advantage.`),r(`m4-c8`,`m4-l3`,`Linear attention has a parallel form and a recurrent form. What are they used for?`,[`*Parallel for training, recurrent for generation`,`Recurrent for training, parallel for generation`,`Parallel for encoders, recurrent for decoders`,`They give different results, so one must be chosen`],`They are mathematically identical. Each suits a different phase.`),r(`m4-c9`,`m4-l4`,`An additive memory stores x = 3 and later x = 7 under the same unit key. What does a read of x return?`,[`*10`,`7`,`3`,`5`],`Additive writes pile up. Returning 7 would require erasing the old value first.`),r(`m4-c10`,`m4-l5`,`A scalar decay is applied to the state. What can it **not** do?`,[`*Forget one item and keep the others`,`Reduce the influence of old items`,`Clear the memory at a topic change`,`Be computed from the current token`],`One scalar scales the entire matrix. Selective removal needs something that knows about keys.`),r(`m4-c11`,`m4-l5`,`How does Mamba2's gate differ from RetNet's decay, seen as linear attention?`,[`*Mamba2 computes it from the input; RetNet uses a fixed value per head`,`Mamba2 uses a fixed value per head; RetNet computes it from the input`,`Mamba2 applies it to the queries; RetNet to the values`,`Mamba2 has no decay at all`],`Data-dependence lets the model hold on or let go depending on content.`),r(`m4-c12`,`m4-l5`,`Why does scalar gating keep training parallel?`,[`*Scalars commute, so cumulative products give every decay factor at once`,`The gates are the same for every token`,`The gates are applied after training`,`Gates are computed from the current token, so old tokens never affect the output`],`The weight from token j to token i is a ratio of two cumulative products.`),r(`m4-c13`,`m4-l4`,`Which statements about the capacity of an additive memory with $d_k$-dimensional keys are true? Select all that apply.`,[`*At most $d_k$ keys can be mutually orthogonal`,`*With random keys, read noise grows gradually as more is stored`,`Storing item $d_k + 1$ deletes the first item`,`Capacity is unlimited if values are normalized`],`Nothing is deleted. Interference grows roughly like $\\sqrt{n/d_k}$.`),j(`m4-n1`,`m4-l3`,e=>{let t=e.int(2,9),n=e.int(2,9),[r,i]=e.pick([[.6,.8],[.8,.6]]),a=t+n*r;return{prompt:`An additive memory starts at zero. Write $v_1$ = ${t} under $k_1$ = (1, 0), then $v_2$ = ${n} under $k_2$ = (${r}, ${i}). What does the query $q = k_1$ return?`,answer:a,tol:.01,why:`${t}·1 + ${n}·${r} = ${a.toFixed(2)}. The second term is interference.`}}),j(`m4-n2`,`m4-l5`,e=>{let t=e.pick([.5,.8,.9]),n=e.int(2,5),r=e.int(4,20),i=r*t**n;return{prompt:`The state is multiplied by α = ${t} before every write. The value ${r} was written, followed by ${n} more writes under orthogonal keys. What does it read as now? (2 decimals)`,answer:i,tol:.02,why:`${r}·${t}^${n} = ${i.toFixed(3)}.`}}),j(`m4-n3`,`m4-l5`,e=>{let t=e.pick([.9,.95,.98,.99,.995]),n=Math.log(.5)/Math.log(t);return{prompt:`What is the half-life, in tokens, of a memory with constant decay α = ${t}? (1 decimal)`,answer:n,tol:n*.015,unit:`tokens`,why:`ln 0.5 / ln ${t} = ${n.toFixed(1)}.`}}),j(`m4-n4`,`m4-l2`,e=>{let t=e.pick([2e3,5e3,1e4,2e4]),n=e.pick([50,100,200]);return{prompt:`T = ${t.toLocaleString(`en-US`)} tokens and d = ${n}. By what factor does computing Q(KᵀV) reduce the multiplications compared with (QKᵀ)V, if softmax is ignored?`,answer:t/n,tol:.01,why:`2T²d against 2Td² is a factor T/d = ${t/n}.`}}),j(`m4-n5`,`m4-l1`,e=>{let t=e.pick([2,4,8]),n=e.pick([8,16,32]),r=n*128*128/(2*t*128);return{prompt:`An attention layer caches K and V for ${t} heads of size 128. A linear layer stores ${n} states of 128 × 128. Both use the same precision. At how many tokens are they equal in size?`,answer:r,tol:0,unit:`tokens`,why:`${n}·128² = ${n*16384} values against 2·${t}·128 = ${2*t*128} per token, so ${r} tokens.`}}),j(`m4-n6`,`m4-l5`,e=>{let t=Array.from({length:4},()=>e.pick([1,.5,.8,.25])),n=t[1]*t[2]*t[3];return{prompt:`Gates for steps 1–4 are [${t.join(`, `)}], applied to the old state **before** each write. By what factor has the write from step 1 been scaled after step 4? (3 decimals)`,answer:n,tol:.0015,why:`Only later gates apply: ${t.slice(1).join(`·`)} = ${+n.toFixed(4)}.`}}),A(`m4-k1`,`m4-l2`,"`q`, `k` and `v` have shape (B, T, d) with d much smaller than T. Which version is linear in T?",`
# (A)
out = (q @ k.transpose(-2, -1)) @ v
# (B)
out = q @ (k.transpose(-2, -1) @ v)`,[`*Only B`,`Only A`,`Both`,`Neither`],`The results are equal, but A creates a T × T matrix and B creates a d × d matrix.`),A(`m4-k2`,`m4-l3`,"Which line writes one token into the memory? `S` is (d_v, d_k), `v` is (d_v,), `k` is (d_k,).",`
# ???
o = S @ q`,["*`S = S + torch.outer(v, k)`","`S = S + torch.outer(k, v)`","`S = S + v @ k`","`S = torch.outer(v, k)`"],"`outer(v, k)` has shape (d_v, d_k). Assigning without adding the old S forgets everything stored before."),A(`m4-k3`,`m4-l5`,`What does this print?`,`
S, a = torch.zeros(1, 2), 0.5
e = torch.eye(2)
for v, k in [(8.0, e[0]), (4.0, e[1]), (2.0, e[1])]:
    S = a * S + v * k[None]
print(S)`,[`*[[2., 4.]]`,`[[8., 6.]]`,`[[2., 2.]]`,`[[4., 4.]]`],`First slot: 8 → 4 → 2. Second slot: 4, then 0.5·4 + 2 = 4.`),A(`m4-k4`,`m4-l2`,`This is meant to be **causal** linear attention. What is wrong?`,`
def causal_linear(q, k, v):              # (B, T, d)
    context = k.transpose(-2, -1) @ v    # (B, d, d)
    return q @ context`,[`*Every token reads a context that includes future tokens`,"The matrix `context` is T × T",`It must divide by the square root of d before the product`,"`q` must be transposed as well"],"`context` sums over all T tokens. A causal version needs a running sum, one state per position."),A(`m4-k5`,`m4-l5`,"Which line gives, for every step t, the product `alpha[0] * ... * alpha[t]`?",`
alpha = torch.sigmoid(gate(x))   # (T,)`,["*`alpha.cumprod(0)`","`alpha.cumsum(0)`","`alpha.prod()`","`alpha ** torch.arange(T)`"],"`cumprod` gives all prefix products at once. The power formula works only if alpha is constant."),A(`m4-k6`,`m4-l3`,"How does the time to generate one token change as `t` grows?",`
def step(S, x):
    q, k, v = W_q(x), W_k(x), W_v(x)
    S = S + torch.outer(v, k)
    return S, S @ q`,[`*It stays constant`,`It grows linearly`,`It grows quadratically`,`It shrinks`],`All shapes are fixed. This is the main advantage over a KV cache, whose length grows with t.`)],lt=[r(`m5-c1`,`m5-l1`,`What does the delta rule write into memory?`,[`*The difference between the new value and what memory already returns`,`The new value, added on top of the old one`,`The average of the new value and all values seen earlier under this key`,`The difference between the query and the key`],`It reads first, then writes $\\beta(v - S k)k^T$.`),r(`m5-c2`,`m5-l1`,`Memory already returns exactly $v$ for the unit key $k$. You apply the delta rule with $(k, v)$ and β = 0.7. What changes?`,[`*Nothing`,`The stored value becomes 1.7v`,`The stored value becomes 0.7v`,`All other keys fade by 0.7`],`The error is zero, so the update is zero for any β.`),r(`m5-c3`,`m5-l1`,`Geometrically, what does $I - k k^T$ do for a unit vector $k$ (β = 1)?`,[`*It removes the component along k and keeps the rest`,`It keeps the component along k and removes the rest`,`It rotates every vector towards k`,`It halves the length of every vector`],`It is a projection onto the subspace orthogonal to k.`),r(`m5-c4`,`m5-l1`,`Why are keys L2-normalized in Gated DeltaNet?`,[`*So that β is a true blend factor and repeated writes stay stable`,`So that all keys become orthogonal and no longer interfere at all`,`So that the state matrix becomes smaller`,`So that the values keep unit length`],`The old content is scaled by $1 - \\beta\\|k\\|^2$. Unit keys keep it between 0 and 1. Normalizing does not make keys orthogonal.`),r(`m5-c5`,`m5-l2`,`The delta rule is one step of gradient descent on which loss?`,[`*$\\frac{1}{2}\\|S k - v\\|^2$`,`$-\\langle S k, v \\rangle$`,`$\\|S\\|^2$`,`Cross-entropy on the next token`],`The gradient is $(Sk - v)k^T$. The negative dot product gives the purely additive rule.`),r(`m5-c6`,`m5-l2`,`In the gradient-descent view, what is $\\beta_t$?`,[`*A learning rate chosen for each token`,`A momentum term`,`The batch size`,`A regularization strength for the state`],`The network outputs β for every token, so it decides how strongly to update.`),r(`m5-c7`,`m5-l3`,`In Gated DeltaNet, which parameter handles which job?`,[`*α fades the whole memory; β controls the edit at the current key`,`α controls the edit at the current key; β fades the whole memory`,`Both fade the whole memory, at different speeds`,`α scales queries; β scales values`],`Gating is global, and the delta rule is targeted.`),r(`m5-c8`,`m5-l3`,`A document ends and an unrelated one begins. What is the most efficient action?`,[`*Set α near 0 for one step`,`Set β near 1 for one step`,`Set β near 0 for one step`,`Set α near 1 for many steps`],`α near 0 clears everything at once. β = 1 removes only one key direction per step.`),r(`m5-c9`,`m5-l3`,`With α = 1, which model does Gated DeltaNet reduce to?`,[`*DeltaNet`,`Mamba2`,`RetNet`,`Softmax attention`],`No fading leaves the pure delta rule. Mamba2 would require removing the erase term.`),r(`m5-c10`,`m5-l3`,`In the paper's needle-in-a-haystack tests, why did plain DeltaNet do badly when the filler was real text?`,[`*It has no way to discard irrelevant content in bulk`,`Its decay erased the needle before the question came`,`Its state grew too large for the GPU`,`It could not normalize its keys`],`DeltaNet edits one key at a time and has no gate. The early-decay failure belongs to Mamba2.`),r(`m5-c11`,`m5-l4`,`In the 1.3B comparison of the paper, how did Gated DeltaNet do against a transformer on recall-heavy tasks?`,[`*Worse on average; adding sliding-window attention closed the gap`,`Better on average, with or without extra attention layers`,`Equal, because both store all past tokens`,`It could not be compared, since it cannot be trained at that size`],`30.6 against 37.0, and 39.0 for the hybrid. A fixed-size state is a real limit for exact recall.`),r(`m5-c12`,`m5-l5`,`Why is DeltaNet harder to train in parallel than a decay-only model?`,[`*Its per-step transition matrices do not commute`,`Its state is larger than a KV cache`,`Its keys must be sorted by position`,`Its gates are sampled at random during training`],`Products of scalars reduce to a cumulative product. Products of $I - \\beta k k^T$ do not.`),r(`m5-c13`,`m5-l5`,`Which statements about chunkwise training of DeltaNet are true? Select all that apply.`,[`*Within a chunk, a small triangular system is solved in parallel`,`*State is passed from one chunk to the next`,`The result is an approximation of the recurrence`,`Total work is quadratic in sequence length for a fixed chunk size`],`It computes exactly the same outputs as the token-by-token loop, with work linear in T.`),j(`m5-n1`,`m5-l1`,e=>{let t=e.int(4,20),n=e.int(0,12),r=e.pick([.2,.25,.5,.75]),i=(1-r)*t+r*n;return{prompt:`Memory returns ${t} for the unit key k. You apply the delta rule (no gate) with v = ${n} and β = ${r}. What does memory return for k now?`,answer:i,tol:.01,why:`(1 − ${r})·${t} + ${r}·${n} = ${+i.toFixed(4)}.`}}),j(`m5-n2`,`m5-l3`,e=>{let t=e.int(4,20),n=e.int(1,12),r=e.pick([.5,.8,.9]),i=e.pick([.25,.5,.75]),a=r*(1-i)*t+i*n;return{prompt:`Memory returns ${t} for the unit key k. One Gated DeltaNet step uses α = ${r}, β = ${i}, key k and v = ${n}. What does memory return for k now? (2 decimals)`,answer:a,tol:.012,why:`α(1 − β)·old + β·v = ${r}·${1-i}·${t} + ${i}·${n} = ${a.toFixed(3)}.`}}),j(`m5-n3`,`m5-l3`,e=>{let t=e.int(3,15),n=e.int(3,15),r=e.pick([1,.5,.8]),[i,a]=[[1,0],e.pick([[.6,.8],[.8,.6]])],o=xe([[0,0]],i,[t],{alpha:r});o=xe(o,a,[n],{alpha:r});let s=Se(o,i)[0],c=ge(i,a);return{prompt:`Start with S = 0, and use α = ${r}, β = 1 at both steps. Write ${t} under $k_1$ = (1, 0), then ${n} under $k_2$ = (${a.join(`, `)}). What does $q = k_1$ return? (2 decimals)`,answer:s,tol:.012,why:`After step 1, S = [${t}, 0]. Memory returns ${t}·${c} = ${(t*c).toFixed(2)} for k₂. So S = ${r}·([${t}, 0] − ${(t*c).toFixed(2)}·k₂) + ${n}·k₂. Reading k₁ gives ${r}·${t}·(1 − ${(c*c).toFixed(2)}) + ${n}·${c} = ${s.toFixed(3)}.`}}),j(`m5-n4`,`m5-l4`,e=>{let t=e.pick([8,16,32]),n=e.pick([64,128]),r=e.pick([2,4]),i=t*n*n*r/1024;return{prompt:`A Gated DeltaNet layer has ${t} heads with $d_v = d_k$ = ${n}, stored with ${r} bytes per value. How large is the state of one layer after 100,000 tokens, in **KiB** (1,024 bytes)?`,answer:i,tol:.5,unit:`KiB`,why:`${t}·${n}·${n}·${r} bytes = ${i} KiB. The number of tokens does not matter.`}}),j(`m5-n5`,`m5-l5`,e=>{let t=e.int(5,15),n=e.int(5,15),r=e.pick([.5,.6,.8]),i=n-t*r;return{prompt:`DeltaNet with α = 1, β = 1 and S₀ = 0 can be written as $S = \\sum_t u_t k_t^T$. Unit keys have $k_1 \\cdot k_2$ = ${r}, with $v_1$ = ${t} and $v_2$ = ${n}. What is $u_2$?`,answer:i,tol:.01,why:`u₁ = ${t}. u₂ = v₂ − u₁(k₁·k₂) = ${n} − ${t}·${r} = ${+i.toFixed(2)}.`}}),j(`m5-n6`,`m5-l5`,e=>{let t=e.pick([32,64,128,256]),n=t*e.pick([16,32,64]);return{prompt:`A sequence of ${n.toLocaleString(`en-US`)} tokens is trained with chunk size ${t}. How many sequential chunk steps are needed?`,answer:n/t,tol:0,why:`${n}/${t} = ${n/t}, instead of ${n} token steps.`}}),A(`m5-k1`,`m5-l1`,"Which line completes the delta rule? `S` is (d_v, d_k) and `k` has unit length.",`
old = S @ k
# ???`,["*`S = S + beta * torch.outer(v - old, k)`","`S = S + beta * torch.outer(v, k)`","`S = S - beta * torch.outer(v - old, k)`","`S = S + beta * torch.outer(old - v, k)`"],`Write the error v − old along k. The two options with the sign flipped move away from the target.`),A(`m5-k2`,`m5-l3`,`Where is the bug in this Gated DeltaNet step?`,`
old = S @ k
S = S - beta * torch.outer(old, k)
S = S + beta * torch.outer(v, k)
S = alpha * S`,[`*The gate also shrinks the value that was just written`,`The old value is read before it is erased`,`The erase step must not use beta`,"The new value must be written along `q` and not along `k`"],`In the equation, α multiplies only the old state. Here the new content is scaled by α too. Moving the gate between the erase and the write fixes it.`),A(`m5-k3`,`m5-l3`,`What does this print?`,`
k = torch.tensor([1., 0.])
S = torch.tensor([[6., 4.]])
old = S @ k
S = 0.5 * (S - 1.0 * torch.outer(old, k)) + 1.0 * torch.outer(torch.tensor([3.]), k)
print(S)`,[`*[[3., 2.]]`,`[[3., 4.]]`,`[[6., 2.]]`,`[[4.5, 2.]]`],`The first slot is erased and replaced by 3. The second slot is only gated: 0.5·4 = 2.`),A(`m5-k4`,`m5-l4`,`Both versions are correct. Why is the second one preferred?`,`
# (1)
S = S @ (torch.eye(d_k) - beta * torch.outer(k, k))
# (2)
S = S - beta * torch.outer(S @ k, k)`,[`*It costs O(d_v d_k) and not O(d_v d_k²)`,`It is more accurate for non-unit keys`,`It also applies the gate α`,`It avoids reading the state`],`Version 1 forms a d_k × d_k matrix and does a full matrix product. Version 2 needs one matrix–vector product and one outer product.`),A(`m5-k5`,`m5-l5`,"What is the role of `G.tril(-1)` in the parallel algorithm?",`
G = K @ K.T
A = torch.eye(C) + beta[:, None] * G.tril(-1)
U = torch.linalg.solve_triangular(A, rhs, upper=False)`,[`*It makes each token depend only on strictly earlier tokens in the chunk`,`It removes negative similarities, so that the triangular system has a solution`,`It normalizes the keys to unit length`,`It limits attention to a window of one token`],"The `-1` excludes the diagonal, so token t is corrected only by the writes of tokens before it."),A(`m5-k6`,`m5-l4`,`This layer becomes unstable, and its state grows without limit. What is the most likely cause?`,`
q, k, v = conv(W_q(x)), conv(W_k(x)), conv(W_v(x))
beta = torch.sigmoid(W_b(x))
S = S - beta * torch.outer(S @ k, k) + beta * torch.outer(v, k)`,["*`k` is not normalized, so the factor 1 − β‖k‖² can fall below −1","`beta` should be allowed to exceed 1","`v` is not normalized, so large values are written with a β above 1","`q` must be subtracted from the state"],`When $|1 - \\beta\\|k\\|^2| > 1$, the old content along k is amplified at every write.`)],ut=[r(`m6-c1`,`m6-l1`,`What is repeated in a looped transformer?`,[`*The same block of layers, applied to the evolving hidden state`,`The same token, fed in again and again until the model is confident`,`The same prompt, answered several times with a vote`,`The same attention head, copied across the layer`],`The loop goes through depth, with shared weights. It is not the token-by-token loop of generation.`),r(`m6-c2`,`m6-l1`,`Compared with an unshared model of the same effective depth, what does looping save?`,[`*Parameters`,`Compute per token`,`KV cache memory`,`Latency`],`Each loop does the full work of the block. Only the weights are shared.`),r(`m6-c3`,`m6-l2`,`Why does looping suit multi-hop lookups?`,[`*Each hop needs the previous result, and every hop is the same operation`,`All hops can be done in one layer, so extra loops cost nothing`,`Each hop needs different facts, and every loop stores them in new weights`,`Hops do not depend on each other, so loops can run in parallel`],`Sequential dependence calls for depth, and the repeated operation makes shared weights efficient.`),r(`m6-c4`,`m6-l2`,`In the 1B-parameter study by Saunshi et al., a looped 12-layer model beat a 24-layer model on math word problems. Where was it worse?`,[`*Closed-book question answering`,`Every reasoning task tested`,`The number of parameters`,`Nothing: it was better everywhere`],`Factual recall depends on storage in parameters, and the looped model has fewer. Its perplexity was also worse.`),r(`m6-c5`,`m6-l3`,`A core with gain below 1 loops many times **without** input re-injection. What happens in the linear example?`,[`*The state shrinks to zero and the input is forgotten`,`The state converges to a value that depends on the input`,`The state grows without limit`,`The state oscillates forever`],`Without $e$, the only fixed point is 0. Re-injection makes the fixed point depend on the input.`),r(`m6-c6`,`m6-l3`,`What does path independence mean for a looped model?`,[`*The final state depends on the input, not on the starting state`,`The final state depends on the starting state, not on the input`,`The loops can be run in any order`,`Each loop uses different weights`],`If the iteration converges to a fixed point set by the input, the starting point does not matter.`),r(`m6-c7`,`m6-l3`,`How does Huginn supply the input to its core?`,[`*It concatenates the embedded input with the state at every loop`,`It provides the embedded input only once, as the initial state`,`It adds the raw token ids to the final output`,`It provides the input every 8th loop`],`An adapter maps the concatenation $[s; e]$ back to model width.`),r(`m6-c8`,`m6-l4`,`What is truncated backpropagation through the loops?`,[`*Gradients flow only through the last k loops`,`Gradients are rounded to fewer bits in each loop`,`Only the first k loops are executed`,`Large gradients are clipped to k`],`The earlier loops run forward without storing activations, which saves memory.`),r(`m6-c9`,`m6-l4`,`Why sample a random number of loops during training?`,[`*So that the model gives useful answers at many depths`,`So that each loop learns its own weights`,`So that the loss has the same size for every batch in training`,`So that workers finish at different times`],`With a fixed R, the model is only asked to be good at exactly R.`),r(`m6-c10`,`m6-l4`,`The same weight is used in all R loops. What is its gradient?`,[`*The sum of the contributions of every use`,`The contribution of the last use only`,`The largest of the contributions`,`Zero, since the contributions always cancel`],`This is the chain rule for a shared variable. With truncation, the sum covers the last k uses.`),r(`m6-c11`,`m6-l5`,`Why does a looped model need KV cache entries for **each** loop?`,[`*Each loop sees a different hidden state, so K and V differ`,`Each loop has its own projection weights`,`Each loop reads a different part of the prompt, chosen by the model`,`The cache is copied for safety`],`Weights are shared but inputs are not. The cache follows effective depth.`),r(`m6-c12`,`m6-l5`,`A model stops looping when its output stops changing. What does this tell you?`,[`*More loops would change little; the answer may still be wrong`,`The answer is correct`,`The state has reached a fixed point, so the answer must be correct`,`The input was too short`],`Convergence is about stability, not correctness.`),r(`m6-c13`,`m6-l5`,`Per-token early exit cuts the average number of loops by half. Why might the measured speed-up be much smaller? Select all that apply.`,[`*A batch may wait for its slowest member`,`*Checking the exit condition has a cost of its own`,`Shared weights must be reloaded from disk for each loop`,`Early exits increase the parameter count`],`Operation counts are not wall-clock time. Measure the latter.`),j(`m6-n1`,`m6-l1`,e=>{let t=e.int(1,4),n=e.int(2,6),r=e.int(1,4),i=e.pick([4,8,16,32]);return{prompt:`A looped model has ${t} prelude layers, a core of ${n} layers run ${i} times, and ${r} final layers. What is its effective depth?`,answer:t+n*i+r,tol:0,why:`${t} + ${n}·${i} + ${r} = ${t+n*i+r}. Only ${t+n+r} layers have their own weights.`}}),j(`m6-n2`,`m6-l2`,e=>{let t=e.int(3,9);return{prompt:`Every token knows its 1-step target. In each loop, reach doubles. How many loops until every token knows its ${2**t}-step target?`,answer:t,tol:0,why:`log₂ ${2**t} = ${t}.`}}),j(`m6-n3`,`m6-l3`,e=>{let t=e.pick([.2,.5,.75,.8]),n=e.int(1,6);return{prompt:`$h_{r+1} = g\\,h_r + e$ with g = ${t} and e = ${n}. To which value does h converge?`,answer:n/(1-t),tol:.02,why:`h* = e/(1 − g) = ${n}/${+(1-t).toFixed(2)} = ${+(n/(1-t)).toFixed(3)}.`}}),j(`m6-n4`,`m6-l3`,e=>{let t=e.pick([.5,.8]),n=e.int(1,6),r=e.int(2,4),i=0;for(let e=0;e<r;e++)i=t*i+n;return{prompt:`$h_{r+1} = g\\,h_r + e$ with g = ${t}, e = ${n} and $h_0 = 0$. What is h after ${r} loops? (2 decimals)`,answer:i,tol:.02,why:`Iterating gives ${i.toFixed(3)}. As a check: e(1 − g^${r})/(1 − g).`}}),j(`m6-n5`,`m6-l4`,e=>{let t=e.pick([16,20,32,40]),n=e.pick([2,4,8]);return{prompt:`A model runs ${t} loops and backpropagates through the last ${n}. What **percentage** of the core's activation memory does it need, compared with full backpropagation?`,answer:100*n/t,tol:.1,unit:`%`,why:`${n}/${t} = ${100*n/t}%.`}}),j(`m6-n6`,`m6-l5`,e=>{let t=Array.from({length:4},()=>e.int(2,9));t[e.int(0,3)]=e.int(12,20);let n=4*Math.max(...t),r=t.reduce((e,t)=>e+t,0);return{prompt:`Four sequences in a batch need ${t.join(`, `)} loops. The batch stops when all are done. What **percentage** of the sequence-loops is wasted? (1 decimal)`,answer:100*(1-r/n),tol:.6,unit:`%`,why:`The batch runs 4·${Math.max(...t)} = ${n} sequence-loops, and ${r} are needed. Waste = ${(100*(1-r/n)).toFixed(1)}%.`}}),A(`m6-k1`,`m6-l1`,`Which model is **looped** (weight-shared)?`,`
# (A)
self.layers = nn.ModuleList([Block(d) for _ in range(6)])
# (B)
self.layers = nn.ModuleList([Block(d)] * 6)`,[`*Only B`,`Only A`,`Both`,`Neither`],"`[Block(d)] * 6` repeats a reference to one object, so there is one set of weights. A creates six blocks. This is also a classic way to share weights by accident."),A(`m6-k2`,`m6-l4`,"The last `k` loops should carry gradients. What is wrong here?",`
with torch.no_grad():
    for _ in range(R):
        h = core(h, e)
loss = F.cross_entropy(head(h), y)
loss.backward()`,["*The core gets no gradient, because every loop is inside `no_grad`","The loss must be computed inside `no_grad`, together with the last k loops","`h` must be reset before each loop","`backward` must be called R times"],"Only the head would train. The last k iterations have to be outside the `no_grad` block."),A(`m6-k3`,`m6-l3`,`Which core input re-injects the prompt in the way Huginn does?`,`
# s: state (B, T, d);  e: embedded input (B, T, d)`,["*`core(adapter(torch.cat([s, e], dim=-1)))`","`core(adapter(torch.cat([s, e], dim=1)))`","`core(s)`","`core(s * 0 + e)`"],"Concatenate along features, then project 2d back to d. `dim=1` would double the sequence length. Multiplying the state by 0 throws it away."),A(`m6-k4`,`m6-l1`,"How many parameters does `net` have if `Block(d)` has 1 million?",`
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.core = Block(d)
    def forward(self, x):
        for _ in range(12):
            x = self.core(x)
        return x`,[`*1 million`,`12 million`,`13 million`,`It depends on the length of x`],`One module, used 12 times.`),A(`m6-k5`,`m6-l5`,`What does this exit rule measure?`,`
kl = (logp.exp() * (logp - prev)).sum(-1)
if (kl < tol).all():
    break`,[`*How much the prediction changed since the last loop`,`How far the prediction is from the correct token`,`How confident the model is in its top token`,`How many loops remain in the budget`],`It is the KL divergence between two successive output distributions. No label is involved, so it cannot measure correctness.`),A(`m6-k6`,`m6-l3`,`What does this print, approximately?`,`
h, e = 100.0, 2.0
for _ in range(200):
    h = 0.5 * h + e
print(h)`,[`*4`,`100`,`0`,`2`],`The fixed point is 2/(1 − 0.5) = 4. After 200 loops, the start value of 100 has no influence.`)],dt=e=>Math.abs(Math.abs(e)%1-.5)>.08,ft={m1:at,m2:ot,m3:st,m4:ct,m5:lt,m6:ut,m7:[r(`m7-c1`,`m7-l1`,`What is stored for a group of symmetrically quantized weights?`,[`*A small integer for each weight and one shared scale`,`A small float for each weight and one shared exponent`,`One integer that stands for the whole group`,`A scale for each weight and one shared integer`],`The real value is recovered as scale × integer.`),r(`m7-c2`,`m7-l1`,`One value in a tensor is 50 times larger than the others. What happens with max-based symmetric 4-bit quantization?`,[`*The step size grows, so most ordinary values round to zero`,`The outlier is clipped, and the ordinary values keep full precision`,`Nothing changes, because the scale adapts to each value`,`The outlier rounds to zero`],`The scale is max|x|/7. If the others are below half a step, they all become 0.`),r(`m7-c3`,`m7-l1`,`You make the quantization range narrower than the data. Which errors change, and how?`,[`*Rounding error falls and clipping error rises`,`Rounding error rises and clipping error falls`,`Both fall`,`Both rise`],`A narrower range means finer steps but more values outside. The best range balances the two.`),r(`m7-c4`,`m7-l1`,`Roughly how does the mean squared rounding error change when you remove one bit?`,[`*It becomes 4 times larger`,`It becomes 2 times larger`,`It becomes 8 times larger`,`It stays the same`],`The step doubles, and the error is $s^2/12$.`),r(`m7-c5`,`m7-l2`,`When is affine quantization clearly better than symmetric?`,[`*When values lie mostly on one side of zero`,`When values are spread evenly around zero`,`When all values are integers`,`When the tensor is very large`],`For ReLU outputs, for example, a symmetric grid wastes its negative half.`),r(`m7-c6`,`m7-l2`,`Why must real zero be represented exactly?`,[`*Zeros are common (padding, masks), so an error there would be systematic`,`Division by the scale would fail otherwise`,`The zero-point must always equal 0`,`Otherwise the scale would become negative, and the grid would run backwards`],`A small bias on every zero adds up. The zero-point is an integer precisely so that 0 falls on the grid.`),r(`m7-c7`,`m7-l3`,`Why are 4-bit weights usually quantized in groups of, say, 32 or 128?`,[`*A large weight then harms only its own group`,`GPUs can only multiply 32 numbers at once`,`It removes the need to store scales`,`It makes all weights in a group equal`],`More scales give better local fit, at the cost of some storage.`),r(`m7-c8`,`m7-l3`,`SmoothQuant divides large activation channels by a factor. How does the layer's output stay the same?`,[`*The matching weight channels are multiplied by the same factor`,`The output of the layer is multiplied by the same factor afterwards`,`Softmax removes the factor`,`The factor is learned to equal 1`],`$(x/s)(s\\,w) = xw$. The difficulty moves from the activations to the weights.`),r(`m7-c9`,`m7-l4`,`What is the central idea of GPTQ?`,[`*After rounding some weights, adjust the remaining ones to compensate`,`Train the model again with simulated rounding`,`Keep the largest weights in 16-bit`,`Search over many random grids and keep the one with the smallest weight error`],`It minimizes the error of the layer's output on calibration data, not the error of each weight. Training again with simulated rounding is QAT.`),r(`m7-c10`,`m7-l4`,`Why does quantization-aware training need the straight-through estimator?`,[`*Rounding has zero gradient almost everywhere`,`Rounding is not deterministic`,`Integers cannot be added`,`The loss is not defined for quantized models`],`Without it, no gradient would reach the weights.`),r(`m7-c11`,`m7-l4`,`How do the levels of NF4 differ from ordinary 4-bit integers?`,[`*They are denser near zero, matching bell-shaped weights`,`They are evenly spaced over a wider range`,`They are denser at the extremes, to protect outliers`,`There are 32 of them and not 16`],`The levels follow the quantiles of a normal distribution.`),r(`m7-c12`,`m7-l5`,`Why is storing a DeltaNet **state** in low precision riskier than storing a KV cache in low precision?`,[`*The state is rewritten every step, so rounding errors can accumulate`,`The state is much larger than the cache, so it contains more rounding errors`,`The state contains only integers`,`The cache is never read again`],`A cache entry is rounded once. The state is rounded at each update, and with α near 1 the errors barely fade.`),r(`m7-c13`,`m7-l4`,`Weight-only 4-bit quantization often speeds up generation for a single user. Why?`,[`*Fewer bytes must be read from memory for each token`,`Fewer tokens must be generated`,`Multiplying 4-bit integers needs no rounding, so steps are skipped`,`The number of layers is reduced`],`With small batches, generation is usually limited by memory bandwidth.`),j(`m7-n1`,`m7-l1`,e=>{let t=e.pick([4,8]),n=2**(t-1)-1,r=e.pick([.01,.02,.05,.1]),i=+(n*r).toFixed(2);return{prompt:`Symmetric ${t}-bit quantization with $q_{max} = 2^{b-1} - 1$. The largest absolute value is ${i}. What is the scale s?`,answer:r,tol:r*.01,why:`${i}/${n} = ${r}.`}}),j(`m7-n2`,`m7-l1`,e=>{let t=e.pick([.1,.2,.25]),n;do n=e.int(-140,140)/100;while(!dt(n/t)||n===0);let r={scale:t,zero:0,qmin:-7,qmax:7},i=Te(n,r),a=Ee(i,r);return{prompt:`Symmetric 4-bit quantization (integers −7 to 7) with scale s = ${t}. What is the value of x = ${n} after quantizing **and** dequantizing?`,answer:a,tol:.001,why:`${n}/${t} = ${(n/t).toFixed(2)}, which rounds${Math.abs(Math.round(n/t))>7?` and clips`:``} to ${i}. Then ${i}·${t} = ${+a.toFixed(3)}.`}}),j(`m7-n3`,`m7-l2`,e=>{let t=e.pick([.01,.02,.04]),n=e.int(20,120),r=+(-n*t).toFixed(2),i=+((255-n)*t).toFixed(2),a=we([r,i],8,!1);return{prompt:`Affine 8-bit quantization (integers 0 to 255) for the range [${r}, ${i}]. What is the zero-point z?`,answer:a.zero,tol:0,why:`s = (${i} − (${r}))/255 = ${t}, so z = round(${-r}/${t}) = ${a.zero}.`}}),j(`m7-n4`,`m7-l3`,e=>{let t=e.pick([3,4,8]),n=e.pick([16,32]),r=e.pick([32,64,128]);return{prompt:`${t}-bit weights in groups of ${r}, with one ${n}-bit scale per group and no zero-point. How many bits per weight in total?`,answer:t+n/r,tol:.003,unit:`bits`,why:`${t} + ${n}/${r} = ${t+n/r}.`}}),j(`m7-n5`,`m7-l5`,e=>{let t=e.pick([3,7,8,13,30,70]),n=e.pick([4,4.5,8]);return{prompt:`How many GB (10⁹ bytes) do the weights of a ${t}-billion-parameter model take at ${n} bits per weight?`,answer:t*n/8,tol:.03,unit:`GB`,why:`${t}·${n}/8 = ${t*n/8} GB.`}}),j(`m7-n6`,`m7-l5`,e=>{let t=e.pick([.5,.6,.8,.9,.95]),n=1/(1-t*t);return{prompt:`A recurrent state is multiplied by α = ${t} each step, and re-rounding adds an independent error of variance 1 each step. What is the steady-state error variance? (2 decimals)`,answer:n,tol:n*.01,why:`1 + α² + α⁴ + … = 1/(1 − ${t}²) = ${n.toFixed(3)}.`}}),A(`m7-k1`,`m7-l1`,`Which line belongs in the gap for symmetric quantization?`,`
qmax = 2 ** (bits - 1) - 1
# ???
q = torch.clamp(torch.round(x / s), -qmax, qmax)`,["*`s = x.abs().max() / qmax`","`s = x.max() / qmax`","`s = qmax / x.abs().max()`","`s = x.abs().mean() / qmax`"],"The largest magnitude must map to qmax. `x.max()` ignores large negative values, and dividing qmax by the maximum gives the inverse of the scale."),A(`m7-k2`,`m7-l3`,"`W` has shape (out, in). What does `dim=1, keepdim=True` achieve?",`
s = W.abs().amax(dim=1, keepdim=True) / 127
q = torch.round(W / s)`,[`*One scale per output row`,`One scale per input column`,`One scale for the whole matrix`,`One scale for each weight`],`The maximum is taken across each row, giving shape (out, 1). This is per-channel quantization.`),A(`m7-k3`,`m7-l4`,"What is the gradient of `y.sum()` with respect to `x`?",`
x_hat = torch.round(x / s) * s
y = x + (x_hat - x).detach()`,[`*1 for every element`,`0 for every element`,`1/s for every element`,`Undefined at every element`],`The detached part is a constant for autograd, so y behaves like x in the backward pass. This is the straight-through estimator.`),A(`m7-k4`,`m7-l2`,"`q` is a `uint8` tensor and `z = 5`. What is the bug?",`
x_hat = (q - z) * s`,["*Values of `q` below 5 wrap around to large numbers",`The scale must be applied before the zero-point is subtracted`,"`z` must be a float tensor",`The result needs to be clamped to 0..255`],"In uint8, 3 − 5 = 254. Convert with `q.float()` first."),A(`m7-k5`,`m7-l1`,`What does this print?`,`
x = torch.tensor([0.1, -0.2, 0.3, 7.0])
s = x.abs().max() / 7
print(torch.round(x / s))`,[`*[0., -0., 0., 7.]`,`[1., -2., 3., 7.]`,`[0., 0., 0., 1.]`,`[1., -1., 1., 7.]`],`The outlier sets s = 1, so everything below 0.5 rounds to zero.`),A(`m7-k6`,`m7-l3`,`Why might you prefer version 2?`,`
# (1) one scale for the matrix
s = W.abs().max() / 7
# (2) one scale for each group of 32
G = W.reshape(-1, 32)
s = G.abs().amax(dim=1, keepdim=True) / 7`,[`*Large weights spoil the precision of only 32 neighbours`,`It stores fewer scales in total, which saves memory at 4 bits`,`It makes the weights symmetric`,`It avoids rounding entirely`],`It stores more scales, which costs a little memory, and gets a much better fit at 4 bits.`)],m8:[r(`m8-c1`,`m8-l1`,"A config says `num_attention_heads: 32` and `num_key_value_heads: 8`. What is this?",[`*Grouped-query attention, 4 query heads per KV head`,`Multi-query attention, 32 query heads sharing one KV head`,`Plain multi-head attention with 40 heads`,`Cross-attention with 8 encoder heads`],`Anything between 1 and the number of query heads is GQA.`),r(`m8-c2`,`m8-l1`,`What does "80B-A3B" tell you about a mixture-of-experts model?`,[`*80 billion parameters in total, about 3 billion used per token`,`80 billion parameters, stored in 3 bits`,`80 billion training tokens, for a model with 3 billion parameters`,`3 billion experts of size 80`],`Total parameters set the memory needed. Activated parameters set the compute.`),r(`m8-c3`,`m8-l1`,"`full_attention_interval: 4` in a 48-layer hybrid means:",[`*12 layers are full attention and 36 are linear`,`4 layers are full attention and 44 are linear`,`36 layers are full attention and 12 are linear`,`Attention sees every 4th token`],`Every fourth layer is full attention: 48/4 = 12.`),r(`m8-c4`,`m8-l2`,`Why do hybrids keep some full-attention layers?`,[`*For exact recall, which fixed-size states do poorly`,`To provide nonlinearity, which linear layers lack`,`To make training possible at all`,`To reduce the number of parameters`],`The full layers can fetch any single item from the past. Linear layers have output gates and FFNs, so they do not lack nonlinearity.`),r(`m8-c5`,`m8-l2`,`In a 3:1 hybrid at very long context, what dominates inference memory beyond the weights?`,[`*The KV cache of the full-attention layers`,`The states of the linear layers`,`The RoPE angle tables`,`The router tables of the mixture-of-experts layers`],`Linear states are fixed (about 1 MiB per layer in the example), while the cache grows with each token.`),r(`m8-c6`,`m8-l2`,`Is compute in a 3:1 hybrid linear in context length?`,[`*No, the attention layers still read the entire cache at each step`,`Yes, because most layers are linear`,`Yes, because the KV cache removes the quadratic term`,`No, because linear layers become quadratic when they are combined with attention`],`The quadratic part is divided by four, not removed.`),r(`m8-c7`,`m8-l3`,`What is the main change in Kimi Delta Attention compared with Gated DeltaNet?`,[`*The forget gate has one value per key dimension, not one scalar`,`The delta rule is removed, and only the channel-wise forget gate is kept`,`The state grows with the length of the context`,`The keys are no longer normalized`],`$\\alpha_t$ becomes $\\text{Diag}(\\alpha_t)$.`),r(`m8-c8`,`m8-l3`,`One paper writes $S_t = S_{t-1}(I - \\beta k k^T) + \\beta v k^T$, another $S_t = (I - \\beta k k^T)S_{t-1} + \\beta k v^T$. How do the methods differ?`,[`*They do not: one state is the transpose of the other`,`The second erases values, the first erases keys`,`The first is additive, the second is a delta rule`,`The second cannot be trained in parallel`],`Transposing reverses the order of factors. Check conventions before you look for differences.`),r(`m8-c9`,`m8-l3`,`Kimi Linear uses no position encoding in its attention layers. Why can this work?`,[`*Its recurrent layers process tokens in order and so carry position`,`Its attention layers are causal, and a causal mask encodes exact distances`,`Its tokens include their position as text`,`Word order does not matter for large models`],`The state at step t depends on the order of the writes.`),r(`m8-c10`,`m8-l4`,`A model loads fine but runs out of memory on long documents. Which changes address the cause? Select all that apply.`,[`*Quantize the KV cache`,`*Use a model with fewer full-attention layers`,`Quantize only the activations of the FFN`,`Increase the number of query heads`],`The growing part is the cache. More query heads do not shrink it.`),r(`m8-c11`,`m8-l4`,`Which pair of techniques saves the **same** resource?`,[`*GQA and hybrid linear layers: both shrink the KV cache`,`Looping and KV caching: both reduce parameters`,`Quantization and looping: both reduce compute`,`MoE and GQA: both reduce total parameters by sharing keys`],`GQA reduces the KV heads, and hybrid layers reduce the number of layers that have a cache.`),r(`m8-c12`,`m8-l3`,`A paper claims "up to 6× faster decoding at 1M context". What may you conclude for 4K prompts?`,[`*Very little; the gain at short context is probably much smaller`,`Decoding is also 6× faster`,`Decoding is 6× slower`,`Decoding is also faster, by a factor that shrinks in proportion to length`],`The advantage comes from not reading a huge cache. At 4K, the cache is small.`),r(`m8-c13`,`m8-l5`,`You must label every base of a DNA sequence of 1M tokens. Which starting point makes most sense?`,[`*Bidirectional linear layers, plus some local attention`,`A causal decoder with a KV cache`,`A full-attention encoder with one learned vector for each position`,`An encoder–decoder that writes labels as text`],`Labels need context from both sides, and full attention over 1M tokens means 10¹² pairs per head and layer.`),j(`m8-n1`,`m8-l2`,e=>{let t=e.pick([32,40,48,64]),n=e.pick([4,8]),r=e.pick([2,4,8]),i=e.pick([64,128,256]),a=nt(t/n,r,i,1)/1024;return{prompt:`A hybrid has ${t} layers, and every ${n}th is full attention, with ${r} KV heads of size ${i} in 16-bit. How many **KiB** (1,024 bytes) of KV cache does each token add?`,answer:a,tol:.01,unit:`KiB`,why:`${t/n} attention layers: 2·${t/n}·${r}·${i}·2 bytes = ${a} KiB.`}}),j(`m8-n2`,`m8-l4`,e=>{let t=e.pick([32,64,128]),n=e.pick([2,4]),r=e.pick([2,4]),i=e.pick([4,8]),a=t/n/r*(i/16);return{prompt:`A 16-bit KV cache takes ${t} GiB. You make 1 in ${n} layers attention (the rest linear, state ignored), use ${r} times fewer KV heads, and store the cache in ${i}-bit. What is the new size in GiB?`,answer:a,tol:.01,unit:`GiB`,why:`${t}/${n}/${r}/${16/i} = ${a} GiB. The factors multiply.`}}),j(`m8-n3`,`m8-l1`,e=>{let t=e.pick([64,128,512]),n=e.pick([4,8,10]),r=100*n/t;return{prompt:`An MoE layer has ${t} experts of equal size and uses ${n} per token. What **percentage** of the expert parameters is active for one token? (2 decimals)`,answer:r,tol:.02,unit:`%`,why:`${n}/${t} = ${r.toFixed(2)}%.`}}),j(`m8-n4`,`m8-l5`,e=>{let t=e.pick([7,8,12,14]),n=e.pick([32,40]),r=e.pick([16384,32768]),i=t*4.5/8,a=nt(n,8,128,r)/1e9;return{prompt:`A ${t}-billion-parameter model is stored at 4.5 bits per weight. It has ${n} attention layers with 8 KV heads of size 128 and a 16-bit cache. How many **GB** (10⁹ bytes) do weights and cache need together at ${r.toLocaleString(`en-US`)} tokens? (1 decimal)`,answer:i+a,tol:.1,unit:`GB`,why:`Weights: ${t}·4.5/8 = ${i.toFixed(2)} GB. Cache: 2·${n}·8·128·${r}·2 = ${a.toFixed(2)} GB. Total ${(i+a).toFixed(2)} GB.`}}),j(`m8-n5`,`m8-l2`,e=>{let t=e.pick([24,30,36,48]),n=e.pick([16,32]),r=t*n*128*128*2/2**20;return{prompt:`${t} linear layers each keep ${n} states of 128 × 128 in 16-bit. What is the total state size in **MiB** (2²⁰ bytes)?`,answer:r,tol:.01,unit:`MiB`,why:`${t}·${n}·128²·2 bytes = ${r} MiB, at any context length.`}}),j(`m8-n6`,`m8-l1`,e=>{let t=e.pick([16,24,32,48]),n=e.pick([2,4,8]),r=e.pick([64,128]);return{prompt:`A model has hidden_size ${t*r}, ${t} attention heads and ${n} KV heads, with no head_dim given. What is the output size of the **key** projection $W_K$?`,answer:n*r,tol:0,why:`head_dim = ${t*r}/${t} = ${r}. The key projection makes ${n} heads: ${n}·${r} = ${n*r}.`}}),A(`m8-k1`,`m8-l1`,`Which expression gives the correct head size for any config, including Qwen3-Next's?`,`
cfg = {"hidden_size": 2048, "num_attention_heads": 16, "head_dim": 256}`,['*`cfg.get("head_dim", cfg["hidden_size"] // cfg["num_attention_heads"])`','`cfg["hidden_size"] // cfg["num_attention_heads"]`','`cfg.get("head_dim", cfg["hidden_size"]) // cfg["num_attention_heads"]`','`cfg["hidden_size"] // cfg["head_dim"]`'],"An explicit `head_dim` takes priority. The usual division would give 128, which is wrong here."),A(`m8-k2`,`m8-l2`,`Which layers are full attention?`,`
kinds = ["attn" if (i + 1) % 4 == 0 else "linear" for i in range(8)]`,[`*Layers 3 and 7`,`Layers 0 and 4`,`Layers 4 and 8`,`Layers 1, 2 and 3`],`(i + 1) must be divisible by 4, so i = 3 and 7. This is the "3 linear, then 1 attention" pattern.`),A(`m8-k3`,`m8-l3`,"`S` is (d_v, d_k). Which line fades each **key dimension** at its own rate, as in KDA? `a` has shape (d_k,).",`
# ???`,["*`S = S * a[None, :]`","`S = S * a[:, None]`","`S = S * a.mean()`","`S = S @ torch.outer(a, a)`"],`Key dimensions are the columns, so column j is scaled by a[j]. Turning a into a column vector scales rows, which are value dimensions.`),A(`m8-k4`,`m8-l4`,`What does this function estimate?`,`
def f(layers, kv_heads, head_dim, tokens, bits):
    return 2 * layers * kv_heads * head_dim * tokens * bits / 8`,[`*KV cache bytes for one sequence`,`Parameter bytes of all attention layers`,`Bytes of a Gated DeltaNet state`,`Operations needed to generate one token`],"The 2 is for K and V, and `tokens` shows that it grows with context. Neither parameters nor a DeltaNet state would depend on tokens."),A(`m8-k5`,`m8-l5`,`How is this layer able to use context from both sides?`,`
fwd = gdn_f(x)
bwd = gdn_b(x.flip(1)).flip(1)
out = W_o(torch.cat([fwd, bwd], dim=-1))`,[`*One recurrence reads left to right, the other right to left`,`Each recurrence reads the whole sequence again at every step`,"`flip` removes the causal mask from attention","`cat` doubles the length of the sequence"],"Each recurrence is causal in its own direction. The second flip puts the outputs back in the original order. `dim=-1` joins features, not positions."),A(`m8-k6`,`m8-l2`,"`x` is (B, T, d) in a hybrid model during generation. Which statement about the two caches is right?",`
if kind == "attn":
    cache[i] = (torch.cat([K, k], 2), torch.cat([V, v], 2))
else:
    cache[i] = gated_delta_step(S, q, k, v, alpha, beta)[0]`,[`*The first grows with each token; the second keeps its size`,`Both grow with each token`,`Both keep their size`,`The first keeps its size; the second grows with each token`],`Concatenation adds an entry per token. The recurrence overwrites a matrix of fixed shape.`)]},pt=[r(`m1-c1`,`m1-l1`,`query, key, value의 역할을 가장 잘 설명한 것은 무엇입니까?`,[`*query를 key들과 비교하고, 그 결과로 나온 weight로 value들을 섞는다`,`query를 value들과 비교하고, 그 결과로 나온 weight로 key들을 섞는다`,`key를 value들과 비교하고, 가장 잘 맞는 것이 query가 된다`,`셋을 모두 평균하고, softmax가 세 결과 중 가장 큰 것을 고른다`],`score는 query와 key를 비교해서 나옵니다. value는 마지막 가중합에서만 쓰입니다.`),r(`m1-c2`,`m1-l1`,`attention head 하나의 value가 2, 5, 9(단순한 숫자)입니다. 나올 수 없는 출력은 무엇입니까?`,[`*11`,`2.1`,`5`,`8.9`],`출력은 합이 1인 양수 weight로 구한 가중 평균이므로 2와 9 사이에 있어야 합니다.`),r(`m1-c3`,`m1-l1`,`query의 방향은 그대로 두고 길이를 두 배로 늘립니다. attention weight는 어떻게 됩니까?`,[`*모든 score가 두 배가 되므로 더 뾰족해진다`,`방향만 중요하므로 그대로이다`,`softmax가 다시 정규화하므로 더 평평해진다`,`모두 두 배가 되어 합이 2가 된다`],`모든 score를 두 배로 하는 것은 temperature를 절반으로 줄이는 것과 같습니다. score 사이의 차이가 커지므로 softmax가 더 뾰족해집니다.`),r(`m1-c4`,`m1-l2`,`score를 $d_k$가 아니라 $\\sqrt{d_k}$로 나누는 이유는 무엇입니까?`,[`*dot product의 standard deviation이 $\\sqrt{d_k}$에 비례해 커진다`,`dot product의 평균이 $\\sqrt{d_k}$에 비례해 커진다`,`GPU에서 제곱근을 계산하는 비용이 더 적다`,`softmax의 입력은 제곱의 합이 1이어야 하고, $\\sqrt{d_k}$가 이를 보장한다`],`variance가 $d_k$이므로 일반적인 크기는 $\\sqrt{d_k}$입니다. 이 값으로 나누면 퍼진 정도가 1이 됩니다. $d_k$로 나누면 score가 너무 작아지고 attention이 너무 평평해집니다.`),r(`m1-c5`,`m1-l2`,`초기화 시점에 softmax weight가 거의 one-hot입니다. training에서 가장 큰 문제는 무엇입니까?`,[`*softmax를 지나는 gradient가 0에 가깝다`,`weight의 합이 더 이상 1이 아니다`,`value 벡터가 gradient를 전혀 받지 못하게 된다`,`score 행렬이 singular가 된다`],`각 weight가 0이나 1에 가까우면 도함수 $a_i(\\delta_{ij} - a_j)$가 0에 가깝습니다. value는 가중합을 통해 여전히 gradient를 받습니다.`),r(`m1-c6`,`m1-l3`,`행이 query인 $\\text{softmax}(QK^T)$에서 합이 1인 것은 무엇입니까?`,[`*각 행: 모든 key에 대한 query 하나의 weight`,`각 열: 모든 query에 대한 key 하나의 weight`,`행렬 전체`,`각 행과 각 열`],`모든 query는 attention 1만큼을 key들에 나누어 줍니다. 열의 합은 어떤 값이든 될 수 있으므로 인기 있는 token은 많이 받을 수 있습니다.`),r(`m1-c7`,`m1-l3`,`같은 attention weight($W_Q, W_K, W_V$)로 어떤 길이의 sequence든 처리할 수 있는 이유는 무엇입니까?`,[`*어느 것의 shape도 sequence 길이에 의존하지 않는다`,`실행할 때 interpolation으로 크기를 조정한다`,`sequence를 항상 training 때의 길이까지 padding한다`,`softmax가 training 때의 길이를 넘는 token을 제거한다`],`projection은 feature dimension에 작용합니다. $T \\times T$ 행렬은 입력에서 계산되며 parameter가 아닙니다.`),r(`m1-c8`,`m1-l4`,`mask를 softmax 뒤의 weight가 아니라 softmax 앞의 score에 적용하는 이유는 무엇입니까?`,[`*그렇지 않으면 숨긴 token이 분모에 영향을 주고 행의 합이 1이 아니게 된다`,`그렇지 않으면 보이는 token에 gradient가 없어져 training이 곧바로 멈춘다`,`softmax는 0을 입력으로 받을 수 없다`,`softmax 뒤에 mask를 적용하면 길이의 제곱에 비례하는 메모리가 든다`],`score를 $-\\infty$로 두면 그 token이 분자와 분모에서 모두 사라집니다.`),r(`m1-c9`,`m1-l4`,`mask의 한 행이 모든 key를 막습니다. softmax는 그 행에 대해 무엇을 돌려줍니까?`,[`*0/0을 계산하므로 NaN`,`모두 0`,`균등한 weight`,`첫 번째 key에 대한 one-hot 벡터`],`모든 지수값이 0이므로 합도 0입니다. 실제 코드에서는 각 행에 보이는 key가 적어도 하나 있도록 하거나 이 경우를 따로 처리해야 합니다.`),r(`m1-c10`,`m1-l5`,`모델 width는 $d$로 두고 head를 4개에서 16개로 늘립니다($d_{head} = d/h$, bias 없음). parameter 수는 어떻게 됩니까?`,[`*변하지 않는다`,`4배로 커진다`,`4분의 1로 작아진다`,`16배로 커진다`],`head 수와 관계없이 네 projection 행렬은 $d \\times d$입니다.`),r(`m1-c11`,`m1-l5`,`multi-head attention에서 출력 projection $W_O$의 역할은 무엇입니까?`,[`*concatenation 뒤에 head 사이의 정보를 섞는다`,`head들에 걸쳐 attention weight를 정규화한다`,`각 token에 어떤 head 하나를 쓸지 고른다`,`token의 순서를 되돌린다`],`concatenation 뒤에는 각 head의 출력이 자기 구간에 따로 놓여 있습니다. 이 출력들이 처음으로 상호작용할 수 있는 곳이 $W_O$입니다.`),r(`m1-c12`,`m1-l5`,`sequence 길이 $T$의 제곱에 비례해 커지는 비용은 무엇입니까? 해당하는 것을 모두 고르세요.`,[`*score 행렬 계산`,`*전체 attention weight 저장`,`Q, K, V projection 계산`,`parameter 수`],`score와 저장된 weight는 $T \\times T$입니다. projection은 $T$에 비례하고, parameter는 $T$에 의존하지 않습니다.`),r(`m1-c13`,`m1-l5`,`FlashAttention 계열의 kernel은 $T \\times T$ 행렬을 저장하지 않습니다. 여전히 길이의 제곱에 비례하는 것은 무엇입니까?`,[`*계산량`,`weight를 위한 메모리`,`parameter 수`,`없음, attention이 선형이 됨`],`이 kernel들은 작은 block으로 나누어 완전히 같은 결과를 계산합니다. 메모리는 줄지만 모든 query–key 쌍의 score는 여전히 계산합니다.`),j(`m1-n1`,`m1-l1`,e=>{let t=e.int(1,6),n=e.int(1,5),r=e.int(2,9),i=e.int(10,20),a=(t*r+n*i)/(t+n);return{prompt:`두 token의 score가 ln ${t}, ln ${n}이고(scaling은 이미 적용됨), value가 ${r}, ${i}입니다. attention 출력은 얼마입니까?`,answer:a,tol:.02,why:`지수값이 ${t}, ${n}이므로 weight는 ${t}/${t+n}, ${n}/${t+n}입니다. 출력 = (${t}·${r} + ${n}·${i})/${t+n} = ${a.toFixed(3)}입니다.`}}),j(`m1-n2`,`m1-l1`,e=>{let t=[e.int(1,3),e.int(0,3),1,e.int(0,2)],n=[[1,0,1,0],[0,1,0,1]],{scores:r,weights:i}=ye(t,n,[[1],[0]]);return{prompt:`$d_k = 4$입니다. query는 (${t.join(`, `)})이고 key는 $k_1$ = (${n[0].join(`, `)}), $k_2$ = (${n[1].join(`, `)})입니다. scaled dot-product attention에서 $k_1$이 받는 weight는 얼마입니까? (소수점 아래 2자리)`,answer:i[0],tol:.012,why:`√4 = 2로 나누면 score는 ${r.map(e=>e.toFixed(2)).join(`, `)}입니다. softmax를 적용하면 첫 번째 key의 weight는 ${i[0].toFixed(3)}입니다.`}}),j(`m1-n3`,`m1-l2`,e=>{let t=e.pick([16,64,144,256,400,1024]);return{prompt:`q와 k의 성분은 서로 독립이고 평균이 0, variance가 1이며, $d_k$ = ${t}입니다. **scaling하지 않은** dot product의 standard deviation은 얼마입니까?`,answer:Math.sqrt(t),tol:.01,why:`variance를 모두 더하면 ${t}이므로 standard deviation은 √${t} = ${Math.sqrt(t)}입니다.`}}),j(`m1-n4`,`m1-l4`,e=>{let t=e.int(7,24);return{prompt:`token이 ${t}개인 sequence에서 causal mask가 **허용하는** (query, key) 쌍은 몇 개입니까? 각 token은 자기 자신을 볼 수 있습니다.`,answer:t*(t+1)/2,tol:0,why:`1 + 2 + … + ${t} = ${t}·${t+1}/2 = ${t*(t+1)/2}입니다.`}}),j(`m1-n5`,`m1-l5`,e=>{let t=e.pick([128,256,384,512,768]),n=e.pick([4,8,16]);return{prompt:`모델 width가 ${t}, head가 ${n}개, $d_{head}$ = ${t/n}이고 bias가 없는 multi-head attention이 있습니다. $W_Q, W_K, W_V$와 $W_O$의 parameter는 모두 합해 몇 개입니까?`,answer:4*t*t,tol:0,why:`각 행렬이 ${t} × ${t}이므로 4·${t}² = ${(4*t*t).toLocaleString(`en-US`)}입니다. head 수는 영향을 주지 않습니다.`}}),j(`m1-n6`,`m1-l4`,e=>{let t=[e.int(0,2),e.int(0,2),e.int(3,5)],n=_e(t.slice(0,2));return{prompt:`token이 3개인 sequence에서 token 2가 token 1, 2, 3에 대해 계산한 score는 [${t.join(`, `)}]입니다(scaling은 이미 적용됨). **causal** mask를 쓰면 token 1이 받는 weight는 얼마입니까? (소수점 아래 2자리)`,answer:n[0],tol:.012,why:`token 3은 미래에 있으므로 score가 −∞가 됩니다. [${t[0]}, ${t[1]}]에 softmax를 적용하면 token 1의 weight는 ${n[0].toFixed(3)}입니다.`}}),A(`m1-k1`,`m1-l3`,"`q`와 `k`의 shape는 (B, T, d)입니다. 이 줄에서 잘못된 점은 무엇입니까?",`
scores = q @ k.T / math.sqrt(k.size(-1))`,["*`.T`는 batch 축까지 모든 축을 뒤집으므로 `transpose(-2, -1)`을 써야 한다","score는 batch 전체에 걸쳐 평균하므로 scaling에 `k.size(0)`을 써야 한다","`@`는 batch 축이 있는 tensor를 지원하지 않는다",`나눗셈은 softmax 뒤에 해야 한다`],"3D tensor에서 `.T`의 결과는 (d, T, B)입니다. 마지막 두 축만 바꿔야 합니다."),A(`m1-k2`,`m1-l3`,"`scores`의 shape는 (B, T, T)이고 query는 뒤에서 두 번째 축에 있습니다. 빈칸에 들어갈 줄은 무엇입니까?",`
scores = q @ k.transpose(-2, -1) / math.sqrt(k.size(-1))
# ???
out = weights @ v`,["*`weights = scores.softmax(dim=-1)`","`weights = scores.softmax(dim=-2)`","`weights = scores.softmax(dim=0)`","`weights = scores.sigmoid()`"],`각 query(행)는 마지막 축에 있는 key들에 weight를 나누어 주어야 합니다.`),A(`m1-k3`,`m1-l4`,`이 mask는 어떤 일을 합니까?`,`
m = torch.ones(T, T, dtype=torch.bool).tril()
scores = scores.masked_fill(m, float("-inf"))`,[`*과거와 현재를 막으므로 방향이 반대이다`,`올바른 causal mask이다`,`padding token만 막는다`,"`masked_fill`이 새 tensor를 돌려주므로 효과가 없다"],"`masked_fill`은 mask가 True인 곳에 값을 씁니다. `tril()`은 허용된 position에서 True이므로 `~m`을 써야 합니다. 게다가 마지막 행은 모두 $-\\infty$가 되어 NaN이 나옵니다."),A(`m1-k4`,`m1-l5`,"`q`의 shape는 (B, T, d)입니다. 이것을 shape가 (B, h, T, d // h)인 h개의 head로 올바르게 나누는 줄은 무엇입니까?",`
B, T, d = q.shape
# ???`,["*`q = q.view(B, T, h, d // h).transpose(1, 2)`","`q = q.view(B, h, T, d // h)`","`q = q.view(B, T, h, d // h)`","`q = q.transpose(1, 2).view(B, h, T, d // h)`"],`먼저 feature 축을 나눈 다음 head 축을 옮깁니다. 곧바로 (B, h, T, d // h)로 view하면 shape는 맞지만 token과 feature가 섞입니다.`),A(`m1-k5`,`m1-l5`,"`w`의 shape는 무엇입니까?",`
B, h, T, S, dh = 2, 8, 10, 15, 64
q = torch.randn(B, h, T, dh)
k = torch.randn(B, h, S, dh)
w = (q @ k.transpose(-2, -1)).softmax(-1)`,[`*(2, 8, 10, 15)`,`(2, 8, 15, 10)`,`(2, 8, 64, 64)`,`(2, 8, 10, 64)`],`(T, dh) @ (dh, S) = (T, S)입니다. 행은 query이고 열은 key입니다.`),A(`m1-k6`,`m1-l2`,`이 코드는 대략 무엇을 출력합니까?`,`
q = torch.randn(100_000, 256)
k = torch.randn(100_000, 256)
s = (q * k).sum(-1)
print(s.std(), (s / 256 ** 0.5).std())`,[`*16과 1`,`256과 16`,`1과 0.06`,`256과 1`],`standard deviation은 scaling 전에는 √256 = 16이고, 16으로 나눈 뒤에는 1입니다.`)],mt=[r(`m2-c1`,`m2-l1`,`transformer block에서 token들 사이에 정보를 옮기는 부분은 무엇입니까?`,[`*attention`,`feed-forward network`,`layer normalization`,`residual connection`],`FFN, norm, residual은 모두 각 token에 따로 작용합니다. position들을 섞는 것은 attention뿐입니다.`),r(`m2-c2`,`m2-l1`,`residual connection이 깊은 모델의 training에 도움이 되는 이유는 무엇입니까?`,[`*x + f(x)의 도함수에 1이 있으므로 gradient에 직접 경로가 생긴다`,`이웃한 layer들이 weight를 공유하므로 parameter 수가 줄어든다`,`덧셈이 정규화 역할을 하므로 activation이 일정 범위 안에 머문다`,`layer를 아래에서부터 하나씩 따로 training할 수 있게 된다`],`도함수는 $1 + f'(x)$입니다. residual은 activation의 범위를 제한하지 않습니다. 그것은 normalization의 역할입니다.`),r(`m2-c3`,`m2-l1`,`**pre-norm** sublayer를 나타내는 식은 무엇입니까?`,[`*$x + f(\\text{Norm}(x))$`,`$\\text{Norm}(x + f(x))$`,`$\\text{Norm}(x) + f(x)$`,`$f(\\text{Norm}(x))$`],`pre-norm은 sublayer의 입력을 정규화하고 residual 경로는 건드리지 않습니다. 덧셈 결과 전체에 norm을 적용하는 식은 post-norm입니다.`),r(`m2-c4`,`m2-l1`,`고전적인 block(4x FFN, bias 없음)에서 FFN에 있는 parameter의 비율은 대략 얼마입니까?`,[`*3분의 2`,`3분의 1`,`2분의 1`,`10분의 9`],`$12d^2$ 중 $8d^2$입니다.`),r(`m2-c5`,`m2-l2`,`bidirectional encoder를 일반적인 다음 token 예측으로 training하지 않는 이유는 무엇입니까?`,[`*각 position이 예측해야 할 token을 이미 볼 수 있다`,`encoder에는 예측에 쓸 출력 벡터가 없다`,`loss를 계산하려면 token마다 별도의 decoder가 필요하다`,`다음 token 예측에는 positional embedding이 필요하다`],`causal mask가 없으면 정답이 입력에 보입니다. masked language modeling은 그 대신 target을 숨깁니다.`),r(`m2-c6`,`m2-l3`,`언어 모델의 training loss가 몇 분 만에 거의 0으로 떨어집니다. 가능성이 높은 원인은 무엇입니까? 해당하는 것을 모두 고르세요.`,[`*causal mask가 빠져 있다`,`*target을 한 position만큼 shift하지 않았다`,`learning rate가 너무 낮다`,`vocabulary가 너무 크다`],`앞의 두 원인은 모두 모델이 정답을 베낄 수 있게 합니다. learning rate가 낮거나 vocabulary가 크면 loss는 더 천천히 떨어집니다.`),r(`m2-c7`,`m2-l3`,`teacher forcing이란 무엇입니까?`,[`*training 중에 모델의 예측과 관계없이 실제 이전 token들을 넣어 주는 것`,`생성에 대비하도록 training 중에 모델 자신의 예측을 다시 넣어 주는 것`,`더 큰 모델의 출력으로 작은 모델을 training하는 것`,`모델이 틀린 token의 loss 가중치를 높이는 것`],`여러 position을 병렬로 training할 수 있게 해 주는 방법입니다. 큰 모델의 출력으로 작은 모델을 training하는 것은 distillation입니다.`),r(`m2-c8`,`m2-l4`,`번역 모델의 cross-attention에서 Q, K, V는 각각 어디에서 옵니까?`,[`*Q는 decoder, K와 V는 encoder`,`Q와 K는 decoder, V는 encoder`,`Q는 encoder, K와 V는 decoder`,`셋 모두 encoder`],`decoder가 source에 대해 질문하고, encoder의 출력이 색인(K)과 내용(V)을 모두 제공합니다.`),r(`m2-c9`,`m2-l4`,`cross-attention에 causal mask가 필요 없는 이유는 무엇입니까?`,[`*decoding을 시작하기 전에 source sequence 전체를 알고 있다`,`decoder의 self-attention이 이미 source를 숨겼다`,`score 행렬이 정사각형이 아니므로 mask를 적용할 수 없다`,`encoder의 출력은 token의 순서에 의존하지 않는다`],`인과 관계는 생성 중인 sequence에서만 중요합니다. source는 어디를 보아도 괜찮습니다.`),r(`m2-c10`,`m2-l4`,`semantic search에 쓸 문장 embedding이 필요합니다. 가장 자연스러운 아키텍처는 무엇입니까?`,[`*encoder-only`,`높은 temperature로 sampling하는 decoder-only`,`beam search를 쓰는 encoder–decoder`,`attention을 제거한 아무 모델`],`문장 전체를 볼 수 있고, 필요한 것은 생성된 텍스트가 아니라 표현입니다.`),r(`m2-c11`,`m2-l5`,`새 token을 생성한 뒤에도 cache에 저장된 key와 value가 여전히 유효한 이유는 무엇입니까?`,[`*causal mask가 있으면 앞의 position은 뒤의 position에 절대 의존하지 않는다`,`softmax가 기존 key와 value의 크기를 새 token에 맞게 다시 조정한다`,`residual stream이 단계마다 정규화된다`,`softmax가 기존 token에 0의 weight를 준다`],`과거는 고정되어 있으므로 저장된 K와 V는 전체를 다시 계산했을 때의 값과 정확히 같습니다.`),r(`m2-c12`,`m2-l5`,`KV cache를 쓸 때 token **하나**를 생성하는 attention 비용은 context 길이 T에 따라 어떻게 커집니까?`,[`*새 query가 cache의 모든 key를 읽으므로 T에 비례한다`,`token 하나만 처리하므로 일정하다`,`모든 쌍의 score를 다시 계산하므로 T의 제곱에 비례한다`,`cache가 정렬되어 있으므로 T의 로그에 비례한다`],`query 하나와 key T개의 score를 계산합니다. 생성 전체에 걸쳐 더하면 여전히 길이의 제곱에 비례합니다.`),r(`m2-c13`,`m2-l5`,`grouped-query attention이 직접 줄이는 것은 무엇입니까?`,[`*K head와 V head의 수`,`query head의 수`,`layer의 수`,`context 길이`],`query head 여러 개가 K/V head 하나를 공유하므로 cache가 그룹 크기분의 1로 줄어듭니다.`),j(`m2-n1`,`m2-l1`,e=>{let t=e.pick([256,512,768,1024]);return{prompt:`고전적인 block의 width가 ${t}이고, FFN은 4x로 확장하며, bias가 없습니다. attention과 FFN의 parameter는 모두 합해 몇 개입니까? norm은 제외하세요.`,answer:12*t*t,tol:0,why:`attention의 4d²와 FFN의 8d²를 더하면 12·${t}² = ${(12*t*t).toLocaleString(`en-US`)}입니다.`}}),j(`m2-n2`,`m2-l3`,e=>{let t=[e.int(1,3),e.int(1,4),e.int(2,5)],n=2**((t[0]+t[1]+t[2])/3);return{prompt:`모델이 세 개의 올바른 다음 token에 확률 ${t.map(e=>`1/${2**e}`).join(`, `)}을 주었습니다. perplexity는 얼마입니까? (소수점 아래 2자리)`,answer:n,tol:.03,why:`perplexity는 확률의 기하 평균의 역수이므로 (${t.map(e=>2**e).join(`·`)})^(1/3) = ${n.toFixed(3)}입니다.`}}),j(`m2-n3`,`m2-l5`,e=>{let t=e.pick([16,24,32,40]),n=e.pick([4,8,16]),r=e.pick([4096,8192,16384]),i=nt(t,n,128,r)/2**30;return{prompt:`layer ${t}개, 크기가 128인 KV head ${n}개, 16-bit 값, ${r.toLocaleString(`en-US`)} tokens일 때 sequence 하나의 KV cache 크기는 몇 **GiB**(2³⁰ bytes)입니까?`,answer:i,tol:i*.02,unit:`GiB`,why:`2·${t}·${n}·128·${r}·2 bytes = ${i} GiB입니다. 맨 앞의 2는 K와 V, 맨 뒤의 2는 값 하나당 2 bytes를 뜻합니다.`}}),j(`m2-n4`,`m2-l5`,e=>{let t=e.int(20,100);return{prompt:`빈 prompt에서 시작해 token ${t}개를 cache **없이** 생성합니다. 따라서 t번째 단계에서는 token t개를 다시 처리합니다. 처리하는 token은 모두 몇 개입니까?`,answer:t*(t+1)/2,tol:0,why:`1 + 2 + … + ${t} = ${t*(t+1)/2}입니다. cache를 쓰면 ${t}개입니다.`}}),j(`m2-n5`,`m2-l4`,e=>{let t=e.int(12,40),n=e.int(5,11),r=e.pick([4,8,12]);return{prompt:`cross-attention에 head가 ${r}개 있고, source는 token ${t}개, target은 token ${n}개입니다. 한 layer에서 예제 하나의 attention weight는 몇 개입니까?`,answer:r*t*n,tol:0,why:`shape가 (${r}, ${n}, ${t})이므로 ${r}·${n}·${t} = ${r*t*n}입니다.`}}),j(`m2-n6`,`m2-l5`,e=>{let t=e.pick([1,2,4,8]),n=e.pick([8,16,32]);return{prompt:`query head가 32개인 모델이 완전한 multi-head attention을 쓰고 있고 cache는 ${n} GiB입니다. 크기가 같은 KV head ${t}개로 바꾸면 cache는 몇 GiB가 됩니까?`,answer:n*t/32,tol:.001,unit:`GiB`,why:`cache는 KV head 수에 비례하므로 ${n}·${t}/32 = ${n*t/32} GiB입니다.`}}),A(`m2-k1`,`m2-l1`,`이것은 어떤 종류의 block입니까?`,`
def forward(self, x):
    x = self.norm1(x + self.attn(x))
    x = self.norm2(x + self.ffn(x))
    return x`,[`*post-norm`,`pre-norm`,`residual이 없는 block`,`RMSNorm block`],`2017년의 원래 transformer처럼 덧셈 뒤에 norm을 적용합니다.`),A(`m2-k2`,`m2-l3`,`언어 모델의 loss를 올바르게 계산하는 줄은 무엇입니까?`,`
logits = model(tokens)   # (B, T, V)
# ???`,["*`F.cross_entropy(logits[:, :-1].reshape(-1, V), tokens[:, 1:].reshape(-1))`","`F.cross_entropy(logits.reshape(-1, V), tokens.reshape(-1))`","`F.cross_entropy(logits[:, 1:].reshape(-1, V), tokens[:, :-1].reshape(-1))`","`F.cross_entropy(logits[:, :-1].reshape(-1, V), tokens[:, :-1].reshape(-1))`"],`position t의 출력은 token t+1을 예측합니다. 반대로 shift한 줄은 모델이 과거를 예측하도록 training합니다.`),A(`m2-k3`,`m2-l5`,`이 생성 단계의 빈칸에 들어갈 줄은 무엇입니까?`,`
# x: (B, 1, d), the newest token
q, k, v = split_heads(W_q(x)), split_heads(W_k(x)), split_heads(W_v(x))
# ???                       # K, V: (B, h, t, d_head)
out = F.scaled_dot_product_attention(q, K, V)`,["*`K = torch.cat([K, k], dim=2); V = torch.cat([V, v], dim=2)`","`K = torch.cat([K, k], dim=1); V = torch.cat([V, v], dim=1)`","`K, V = k, v`","`K = K + k; V = V + v`"],`cache는 시간 축인 dim 2를 따라 늘어납니다. dim 1은 head입니다. 더하면 모든 token이 하나로 합쳐집니다.`),A(`m2-k4`,`m2-l5`,"동료가 cache를 쓰는 아래 단계에 `is_causal=True`를 추가했습니다. q의 길이는 1이고 K의 길이는 t입니다. 무엇이 잘못됩니까?",`
out = F.scaled_dot_product_attention(q, K, V, is_causal=True)`,[`*새 token이 cache의 첫 번째 token만 볼 수 있다`,`잘못되는 것이 없다. cache는 모두 과거이므로 mask가 해롭지 않다`,`새 token이 미래의 token을 본다`,`단계마다 cache가 지워진다`],`1 × t 행렬의 causal mask는 그 행렬의 아래쪽 삼각형이고, 첫 번째 행은 열 0만 허용합니다. cache에 있는 것은 모두 과거이므로 여기에는 mask가 필요 없습니다.`),A(`m2-k5`,`m2-l4`,`이 코드는 cross-attention을 의도한 것입니다. 버그는 무엇입니까?`,`
q = W_q(x_dec)
k = W_k(x_enc)
v = W_v(x_dec)
out = (q @ k.transpose(-2, -1) / d ** 0.5).softmax(-1) @ v`,["*`v`도 `k`처럼 encoder에서 와야 한다","`q`가 decoder가 아니라 encoder에서 와야 한다","`k`가 decoder에서 와야 한다",`causal mask가 빠져 있다`],`source position에 대한 weight는 source의 value에 적용해야 합니다. 길이가 우연히 같지 않다면 shape 오류도 발생합니다.`),A(`m2-k6`,`m2-l1`,`이 함수는 무엇을 계산합니까?`,`
def f(x, g, eps=1e-6):
    return g * x / (x.pow(2).mean(-1, keepdim=True) + eps).sqrt()`,[`*각 token의 feature에 대한 RMSNorm`,`각 token의 feature에 대한 LayerNorm`,`batch에 대한 BatchNorm`,`길이를 1로 만드는 L2 normalization`],`제곱 평균의 제곱근으로 나누고 평균은 빼지 않습니다. L2 normalization이라면 제곱의 평균이 아니라 제곱의 합을 씁니다.`)],ht=[r(`m3-c1`,`m3-l1`,`Bidirectional self-attention layer에서 position 정보를 모두 없애고 입력 token의 순서를 섞었습니다. 출력은 어떻게 될까요?`,[`*같은 벡터들이 똑같이 섞인 순서로 나온다`,`같은 벡터들이 원래 순서로 나온다`,`score가 바뀌므로 모든 벡터가 바뀐다`,`모두 value의 평균과 같아진다`],`이것이 permutation equivariance입니다. 각 token이 보는 key와 value의 집합은 그대로입니다.`),r(`m3-c2`,`m3-l1`,`**학습된** absolute position embedding의 실질적인 한계는 무엇일까요?`,[`*training 길이를 넘는 position에는 벡터가 없다`,`token embedding에 더할 수 없다`,`causal mask와 함께 쓸 때만 동작한다`,`position마다 layer별로 행렬 곱이 하나씩 추가된다`],`표의 행 수가 고정되어 있습니다.`),r(`m3-c3`,`m3-l2`,`RoPE score는 relative position에만 의존합니다. Rotation의 어떤 성질 때문일까요?`,[`*$R(a)^T R(b) = R(b - a)$`,`$R(a) R(b) = R(ab)$`,`$R(a) + R(b) = R(a + b)$`,`$R(a)^T = R(a)$`],`Transpose는 반대로 회전하고 각도는 더해지므로 차이만 남습니다.`),r(`m3-c4`,`m3-l2`,`RoPE는 어떤 tensor에 적용할까요?`,[`*query와 key`,`query, key, value`,`value만`,`token embedding에 한 번`],`Position은 누가 누구에게 attend하는지에 영향을 주어야 합니다. 전달되는 내용(V)은 그대로 둡니다.`),r(`m3-c5`,`m3-l2`,`RoPE는 key의 길이(norm)를 어떻게 바꿀까요?`,[`*바꾸지 않는다`,`position이 클수록 늘린다`,`position이 클수록 줄인다`,`1로 맞춘다`],`Rotation은 orthogonal하므로 길이를 보존합니다.`),r(`m3-c6`,`m3-l3`,`RoPE가 frequency를 하나만 쓰지 않고 여러 개 쓰는 이유는 무엇일까요?`,[`*rotation 하나는 반복되므로 먼 token이 가까워 보인다`,`rotation 하나는 짝수 dimension에서 계산할 수 없다`,`head마다 base 값이 달라야 한다`,`frequency가 많을수록 parameter 수가 줄어든다`],`각도 하나는 한 바퀴를 돌면 제자리로 돌아옵니다. 빠른 쌍은 정밀도를 주고 느린 쌍은 범위를 줍니다.`),r(`m3-c7`,`m3-l3`,`**이웃한** token을 가장 뚜렷하게 구분하는 dimension 쌍은 무엇일까요?`,[`*frequency가 가장 높은 쌍`,`frequency가 가장 낮은 쌍`,`모든 쌍이 똑같음`,`마지막 쌍뿐`],`쌍 0은 token마다 1 radian씩 돕니다. 가장 느린 쌍들은 이웃 사이에서 거의 움직이지 않습니다.`),r(`m3-c8`,`m3-l4`,`모델이 잘 학습되었는데 KV cache로 생성하면 첫 token 뒤부터 말이 안 되는 결과가 나옵니다. 어떤 RoPE 버그일까요?`,[`*새 token의 position이 항상 0이다`,`base가 원래 논문처럼 10,000이다`,`value가 회전되지 않는다`,`각도를 32-bit로 계산한다`],`길이 1의 입력에서 position을 0부터 세는 코드는 잘못된 각도를 만듭니다. 나머지 선택지는 정상이거나 해가 없습니다.`),r(`m3-c9`,`m3-l4`,`회전된 key를 KV cache에 계속 저장해 두어도 되는 이유는 무엇일까요?`,[`*key의 rotation은 자기 position에만 의존한다`,`읽기 전에 매번 rotation을 되돌린다`,`모든 key의 rotation이 같다`,`position embedding의 변화를 training 때 query가 모두 흡수한다`],`Position $n$은 바뀌지 않으므로 $R(n\\theta)k$도 바뀌지 않습니다. 상대적인 효과는 query를 곱할 때 나타납니다.`),r(`m3-c10`,`m3-l5`,`Position interpolation은 position을 4로 나누어 4k를 16k로 늘립니다. 주된 부작용은 무엇일까요?`,[`*가까운 token을 구분하기가 더 어려워진다`,`먼 token에 attend할 수 없게 된다`,`KV cache가 token당 4배 커진다`,`벡터가 4배 길어진다`],`가까운 거리의 정밀도를 담당하는 빠른 쌍까지 모든 쌍이 느려집니다.`),r(`m3-c11`,`m3-l5`,`RoPE base를 10,000에서 1,000,000으로 키웁니다. **가장 적게** 변하는 쌍은 무엇일까요?`,[`*가장 빠른 쌍 0`,`가장 느린 마지막 쌍`,`가운데 쌍`,`모두 같은 비율로 변함`],`Base가 얼마든 $\\theta_0 = \\text{base}^0 = 1$입니다. 가장 많이 변하는 것은 가장 느린 쌍입니다.`),r(`m3-c12`,`m3-l5`,"어떤 config에 `head_dim = 256`과 `partial_rotary_factor = 0.25`가 있습니다. 무슨 뜻일까요?",[`*head마다 64개 dimension은 회전하고 192개에는 position이 없다`,`모든 각도에 0.25를 곱한다`,`head의 4분의 1은 RoPE를 쓰고 나머지는 학습된 position을 쓴다`,`layer의 4분의 1에서 RoPE를 쓴다`],`각 head의 dimension 중 일부만 회전합니다.`),r(`m3-c13`,`m3-l5`,`RoPE에 대한 설명으로 옳은 것은 무엇일까요? 해당하는 것을 모두 고르세요.`,[`*학습되는 parameter가 없다`,`*모든 attention layer에서 적용한다`,`어떤 context 길이에서도 좋은 품질을 보장한다`,`T × T 크기의 거리 표를 저장해야 한다`],`RoPE는 어떤 position에서도 정의되지만, weights는 제한된 범위의 각도로 학습되었으므로 그 범위를 넘으면 품질이 보장되지 않습니다.`),j(`m3-n1`,`m3-l2`,e=>{let t=e.int(2,40),n=e.int(1,5),r=e.pick([10,15,20,30]),i=Math.cos(n*r*Math.PI/180);return{prompt:`2D 쌍 하나에서 q = k = (1, 0)이고 position당 θ = ${r}°입니다. Query는 position ${t}에, key는 position ${t+n}에 있습니다. RoPE를 적용한 뒤 scaling하지 않은 score는 얼마일까요? (소수점 아래 2자리)`,answer:i,tol:.012,why:`간격만 영향을 줍니다. ${n}·${r}° = ${n*r}°이고 cos ${n*r}° = ${i.toFixed(3)}입니다.`}}),j(`m3-n2`,`m3-l3`,e=>{let t=e.pick([8,16]),n=e.int(1,t/2-1),r=be(t)[n];return{prompt:`Head 크기가 d = ${t}이고 base가 10,000인 RoPE입니다. 쌍 i = ${n}(0부터 셈)의 $\\theta_i$는 얼마일까요? 유효숫자 2자리 이상으로 답하세요.`,answer:r,tol:r*.04,unit:`rad`,why:`10000^(−2·${n}/${t}) = ${r.toPrecision(3)}입니다.`}}),j(`m3-n3`,`m3-l3`,e=>{let t=e.pick([1,.5,.1,.05,.01]),n=2*Math.PI/t;return{prompt:`어떤 RoPE 쌍이 token마다 θ = ${t} rad씩 돕니다. 몇 tokens가 지나면 한 바퀴를 돌까요? (소수점 아래 1자리)`,answer:n,tol:n*.01,unit:`tokens`,why:`2π/${t} = ${n.toFixed(1)}입니다.`}}),j(`m3-n4`,`m3-l4`,e=>{let[t,n]=[e.int(1,4),e.int(1,4)],r=e.pick([90,180,270,60,30]),i=k([t,n],r*Math.PI/180);return{prompt:`쌍 (${t}, ${n})에 RoPE처럼 반시계 방향으로 ${r}°의 rotation을 적용하세요. 결과의 **첫 번째** 성분은 얼마일까요? (소수점 아래 2자리)`,answer:i[0],tol:.02,why:`x₁cos φ − x₂sin φ = ${t}·cos ${r}° − ${n}·sin ${r}° = ${i[0].toFixed(3)}입니다.`}}),j(`m3-n5`,`m3-l5`,e=>{let t=e.pick([2,4,8]),n=e.pick([2048,4096,8192]),r=t*e.int(100,900);return{prompt:`${n.toLocaleString(`en-US`)} tokens로 학습한 모델을 position interpolation으로 ${(n*t).toLocaleString(`en-US`)} tokens까지 늘립니다. Position ${r}에 있는 token에는 어떤 position 값을 쓸까요?`,answer:r/t,tol:.001,why:`늘리는 비율이 ${t}이므로 이 token에 쓰는 값은 ${r}/${t} = ${r/t}입니다.`}}),j(`m3-n6`,`m3-l5`,e=>{let t=e.pick([64,128,256]),n=e.pick([.25,.5]);return{prompt:`head_dim = ${t}이고 partial_rotary_factor = ${n}입니다. 각 head는 서로 다른 frequency $\\theta_i$를 몇 개 쓸까요?`,answer:t*n/2,tol:0,why:`회전하는 dimension은 ${t}·${n} = ${t*n}개입니다. 이들이 ${t*n/2}개의 쌍을 이루고, 쌍마다 frequency가 하나씩 있습니다.`}}),A(`m3-k1`,`m3-l4`,`이 rotation 코드에서 잘못된 점은 무엇일까요?`,`
x1, x2 = x[..., 0::2], x[..., 1::2]
out = torch.stack((x1 * cos - x2 * sin,
                   x1 * cos + x2 * sin), dim=-1).flatten(-2)`,["*두 번째 성분이 `x1 * sin + x2 * cos`이어야 한다","첫 번째 성분이 `x1 * cos + x2 * cos`이어야 한다","`x1`과 `x2`가 서로 다른 head에서 나와야 한다","`flatten`을 `stack`보다 먼저 적용해야 한다"],`이대로는 rotation이 아닙니다. 길이가 보존되지 않고, relative position에만 의존하는 성질도 사라집니다.`),A(`m3-k2`,`m3-l4`,"Head 크기가 `d`일 때 RoPE frequency를 구하는 줄은 무엇일까요?",`
# result shape: (d // 2,)`,["*`base ** (-torch.arange(0, d, 2).float() / d)`","`base ** (torch.arange(0, d, 2).float() / d)`","`base ** (-torch.arange(0, d).float() / d)`","`torch.arange(0, d, 2).float() / base`"],"지수는 $i = 0 .. d/2-1$에 대해 $-2i/d$입니다. 음의 부호가 없으면 속도가 점점 빨라져 token당 거의 `base` radian에 이릅니다."),A(`m3-k3`,`m3-l4`,"이미 `t` tokens가 cache에 있습니다. 다음 token 하나에 맞는 호출은 무엇일까요?",`
def rope_cache(T, d_head, base=10000.0, start=0): ...`,["*`rope_cache(1, d_head, start=t)`","`rope_cache(1, d_head)`","`rope_cache(t, d_head)`","`rope_cache(t, d_head, start=1)`"],"Token은 하나이고 position은 t입니다. `start`를 생략하고 길이를 1로 호출하면 position이 0이 됩니다."),A(`m3-k4`,`m3-l4`,`RoPE의 **relative position** 성질을 확인하는 테스트는 무엇일까요?`,`
def rot(x, pos): ...   # applies RoPE at integer position pos`,["*`rot(q, 3) @ rot(k, 7)`과 `rot(q, 13) @ rot(k, 17)`이 같다","`rot(q, 3).norm()`과 `q.norm()`이 같다","`rot(q, 3) @ rot(k, 7)`과 `rot(q, 6) @ rot(k, 14)`가 같다","`rot(q, 0)`과 `q`가 같다"],`두 식 모두 간격이 4입니다. Norm 테스트와 position 0 테스트도 참이지만 다른 성질을 확인합니다.`),A(`m3-k5`,`m3-l2`,"`# ???` 자리에 들어갈 올바른 코드는 무엇일까요?",`
q, k, v = W_q(x), W_k(x), W_v(x)
q, k, v = split_heads(q), split_heads(k), split_heads(v)
# ???
out = F.scaled_dot_product_attention(q, k, v, is_causal=True)`,["*`q, k = rope(q), rope(k)`","`q, k, v = rope(q), rope(k), rope(v)`","`v = rope(v)`","`q = rope(q)`"],`q와 k를 모두 회전합니다. q만 회전하면 score가 query의 absolute position에 따라 달라집니다.`),A(`m3-k6`,`m3-l5`,`이렇게 바꾸면 어떻게 될까요?`,`
pos = torch.arange(T).float() / 4      # was: torch.arange(T).float()
angles = torch.outer(pos, inv_freq)`,[`*position interpolation: 모든 쌍이 4배 느리게 돈다`,`NTK-aware scaling: 가장 느린 쌍들의 속도만 바뀐다`,`partial rotary: 쌍의 4분의 1만 돈다`,`context가 4배 짧아진다`],`모든 position을 4로 나누면 모든 각도가 같은 비율로 줄어들므로, 학습한 범위 안에 4배 많은 token이 들어갑니다.`)],gt=[r(`m4-c1`,`m4-l1`,`생성하는 동안 linear attention layer의 memory는 context 길이에 따라 어떻게 커질까요?`,[`*커지지 않는다`,`linear하게 커진다`,`제곱으로 커진다`,`로그로 커진다`],`State는 크기가 고정된 행렬입니다. KV cache는 linear하게 커집니다.`),r(`m4-c2`,`m4-l1`,`아주 **짧은** prompt에서 linear layer의 state와 KV cache의 크기를 비교하면 어떨까요?`,[`*고정된 state가 cache보다 클 수 있다`,`고정된 state가 항상 더 작다`,`둘은 항상 같다`,`prompt가 끝날 때까지 cache가 비어 있다`],`State는 첫 token부터 전체 크기를 차지합니다. Crossover 길이를 넘어야 절약이 시작됩니다.`),r(`m4-c3`,`m4-l2`,`표준 attention에서 $K^T V$를 먼저 계산할 수 없는 이유는 무엇일까요?`,[`*softmax가 $QK^T$의 원소에 적용되므로 그 행렬이 있어야 한다`,`행렬 곱셈에는 결합법칙이 성립하지 않는다`,`$K^T V$의 shape이 서로 맞지 않는다`,`causal mask 때문에 $K$와 $V$를 디스크에 따로 저장해야 한다`],`행렬 곱셈에는 결합법칙이 성립합니다. 중간에 있는 nonlinearity 때문에 괄호를 옮길 수 없습니다.`),r(`m4-c4`,`m4-l2`,`Linear attention이 동작하려면 similarity 함수가 어떤 형태여야 할까요?`,[`*feature의 dot product: $\\phi(q)^T \\phi(k)$`,`dot product의 지수 함수: $\\exp(q^T k)$`,`$(q, k)$ 쌍을 입력으로 받는 학습된 network`,`position 사이의 거리: $|m - n|$`],`Query 부분과 key 부분이 분리되어야 query를 알기 전에 key들을 미리 합할 수 있습니다.`),r(`m4-c5`,`m4-l2`,`수천 개의 항목에서 관련 있는 하나를 찾는 일을 softmax attention이 더 잘하는 이유는 무엇일까요?`,[`*지수 함수 덕분에 강한 match 하나가 약한 match 여럿을 압도한다`,`head마다 parameter를 더 많이 쓴다`,`key를 unit length로 normalize한다`,`key를 두 번씩 저장해서 강한 match가 두 배로 반영된다`],`단순한 dot product에서는 약한 match가 많이 쌓이면 강한 match 하나보다 커질 수 있습니다.`),r(`m4-c6`,`m4-l3`,`State $S$에 outer product $v k^T$를 더하면 어떻게 될까요?`,[`*k를 물으면 v라고 답하는 association이 저장된다`,`k에 이미 저장되어 있던 association이 제거된다`,`k에 저장된 value를 읽는다`,`key k가 normalize된다`],`나중에 $S q$에는 $v (k^T q)$ 항이 들어 있고, 이 항은 q가 k와 맞는 정도에 비례해 v를 돌려줍니다.`),r(`m4-c7`,`m4-l3`,`더하기만 하는 memory를 $q = k_j$로 읽을 때 정확히 $v_j$가 나오는 조건은 무엇일까요?`,[`*모든 key가 서로 orthogonal한 unit vector이다`,`모든 value가 unit vector이다`,`저장된 서로 다른 항목이 $d_v$개보다 적다`,`항목 j가 마지막에 저장되었다`],`그러면 나머지 항 $v_i (k_i^T k_j)$가 모두 0입니다. 더하기만 하는 memory에서는 마지막에 저장되어도 유리하지 않습니다.`),r(`m4-c8`,`m4-l3`,`Linear attention에는 parallel 형태와 recurrent 형태가 있습니다. 각각 어디에 쓸까요?`,[`*parallel은 training에, recurrent는 생성에 쓴다`,`recurrent는 training에, parallel은 생성에 쓴다`,`parallel은 encoder에, recurrent는 decoder에 쓴다`,`결과가 서로 달라서 하나를 골라야 한다`],`둘은 수학적으로 같습니다. 각각 알맞은 단계가 다릅니다.`),r(`m4-c9`,`m4-l4`,`더하기만 하는 memory에 같은 unit key로 x = 3을 저장하고 나중에 x = 7을 저장했습니다. x를 읽으면 무엇이 나올까요?`,[`*10`,`7`,`3`,`5`],`더하기만 하는 write는 계속 쌓입니다. 7이 나오려면 예전 value를 먼저 지워야 합니다.`),r(`m4-c10`,`m4-l5`,`State에 scalar decay를 적용합니다. 이것으로 할 수 **없는** 일은 무엇일까요?`,[`*한 항목만 잊고 나머지는 유지하기`,`오래된 항목의 영향을 줄이기`,`주제가 바뀔 때 memory를 비우기`,`현재 token에서 decay 값을 계산하기`],`Scalar 하나가 행렬 전체를 scale합니다. 선택적으로 제거하려면 key를 구분하는 방법이 필요합니다.`),r(`m4-c11`,`m4-l5`,`Linear attention으로 해석할 때 Mamba2의 gate는 RetNet의 decay와 어떻게 다를까요?`,[`*Mamba2는 입력에서 계산하고, RetNet은 head마다 고정된 값을 쓴다`,`Mamba2는 head마다 고정된 값을 쓰고, RetNet은 입력에서 계산한다`,`Mamba2는 query에 적용하고, RetNet은 value에 적용한다`,`Mamba2에는 decay가 전혀 없다`],`값이 데이터에 따라 달라지므로 모델이 내용을 보고 유지할지 버릴지 정할 수 있습니다.`),r(`m4-c12`,`m4-l5`,`Scalar gating을 써도 training을 병렬로 할 수 있는 이유는 무엇일까요?`,[`*scalar는 곱하는 순서와 무관해서 cumulative product로 모든 decay 비율을 한 번에 구한다`,`gate가 모든 token에서 같다`,`gate를 training이 끝난 뒤에 적용한다`,`gate를 현재 token에서 계산하므로 예전 token이 출력에 전혀 영향을 주지 않는다`],`Token j가 token i에 주는 weight는 두 cumulative product의 비율입니다.`),r(`m4-c13`,`m4-l4`,`Key의 dimension이 $d_k$이고 더하기만 하는 memory의 용량에 대한 설명으로 옳은 것은 무엇일까요? 해당하는 것을 모두 고르세요.`,[`*서로 orthogonal한 key는 최대 $d_k$개이다`,`*random key를 쓰면 저장량이 늘수록 읽을 때의 noise가 서서히 커진다`,`$d_k + 1$번째 항목을 저장하면 첫 항목이 지워진다`,`value를 normalize하면 용량에 제한이 없다`],`아무것도 지워지지 않습니다. Interference는 대략 $\\sqrt{n/d_k}$에 비례해 커집니다.`),j(`m4-n1`,`m4-l3`,e=>{let t=e.int(2,9),n=e.int(2,9),[r,i]=e.pick([[.6,.8],[.8,.6]]),a=t+n*r;return{prompt:`더하기만 하는 memory가 0에서 시작합니다. 두 번 쓰는데, 처음에는 key $k_1$ = (1, 0)과 value $v_1$ = ${t}, 다음에는 key $k_2$ = (${r}, ${i})와 value $v_2$ = ${n}입니다. Query $q = k_1$은 무엇을 돌려줄까요?`,answer:a,tol:.01,why:`${t}·1 + ${n}·${r} = ${a.toFixed(2)}입니다. 두 번째 항이 interference입니다.`}}),j(`m4-n2`,`m4-l5`,e=>{let t=e.pick([.5,.8,.9]),n=e.int(2,5),r=e.int(4,20),i=r*t**n;return{prompt:`쓰기 전에 매번 state에 곱하는 값은 α = ${t}입니다. 값이 ${r}인 value를 쓴 다음, orthogonal한 key들로 ${n}번 더 썼습니다. 지금 이 value를 읽으면 얼마일까요? (소수점 아래 2자리)`,answer:i,tol:.02,why:`${r}·${t}^${n} = ${i.toFixed(3)}입니다.`}}),j(`m4-n3`,`m4-l5`,e=>{let t=e.pick([.9,.95,.98,.99,.995]),n=Math.log(.5)/Math.log(t);return{prompt:`Decay가 α = ${t}로 일정한 memory의 반감기는 몇 tokens일까요? (소수점 아래 1자리)`,answer:n,tol:n*.015,unit:`tokens`,why:`ln 0.5 / ln ${t} = ${n.toFixed(1)}입니다.`}}),j(`m4-n4`,`m4-l2`,e=>{let t=e.pick([2e3,5e3,1e4,2e4]),n=e.pick([50,100,200]);return{prompt:`T = ${t.toLocaleString(`en-US`)} tokens이고 d = ${n}입니다. Softmax를 무시할 때, Q(KᵀV)로 계산하면 (QKᵀ)V로 계산할 때보다 곱셈 횟수가 몇 배 줄어들까요?`,answer:t/n,tol:.01,why:`2T²d와 2Td²의 비율은 T/d = ${t/n}입니다.`}}),j(`m4-n5`,`m4-l1`,e=>{let t=e.pick([2,4,8]),n=e.pick([8,16,32]),r=n*128*128/(2*t*128);return{prompt:`어떤 attention layer는 크기 128인 head ${t}개의 K와 V를 cache에 저장합니다. 어떤 linear layer는 128 × 128 크기의 state ${n}개를 저장합니다. 정밀도는 같습니다. 몇 tokens일 때 둘의 크기가 같을까요?`,answer:r,tol:0,unit:`tokens`,why:`State는 값 ${n}·128² = ${n*16384}개이고 cache는 token당 값 2·${t}·128 = ${2*t*128}개이므로 ${r} tokens입니다.`}}),j(`m4-n6`,`m4-l5`,e=>{let t=Array.from({length:4},()=>e.pick([1,.5,.8,.25])),n=t[1]*t[2]*t[3];return{prompt:`Step 1–4의 gate는 [${t.join(`, `)}]이고, 매번 쓰기 **전에** 기존 state에 곱합니다. Step 1에서 쓴 내용은 step 4가 끝났을 때 몇 배로 scale되어 있을까요? (소수점 아래 3자리)`,answer:n,tol:.0015,why:`이후의 gate만 곱해집니다. ${t.slice(1).join(`·`)} = ${+n.toFixed(4)}입니다.`}}),A(`m4-k1`,`m4-l2`,"`q`, `k`, `v`의 shape은 (B, T, d)이고 d는 T보다 훨씬 작습니다. 비용이 T에 대해 linear인 것은 무엇일까요?",`
# (A)
out = (q @ k.transpose(-2, -1)) @ v
# (B)
out = q @ (k.transpose(-2, -1) @ v)`,[`*B만`,`A만`,`둘 다`,`둘 다 아님`],`결과는 같지만 A는 T × T 행렬을 만들고 B는 d × d 행렬을 만듭니다.`),A(`m4-k2`,`m4-l3`,"Token 하나를 memory에 쓰는 줄은 무엇일까요? `S`는 (d_v, d_k), `v`는 (d_v,), `k`는 (d_k,)입니다.",`
# ???
o = S @ q`,["*`S = S + torch.outer(v, k)`","`S = S + torch.outer(k, v)`","`S = S + v @ k`","`S = torch.outer(v, k)`"],"`outer(v, k)`의 shape은 (d_v, d_k)입니다. 기존 S에 더하지 않고 덮어쓰면 전에 저장한 것을 모두 잊습니다."),A(`m4-k3`,`m4-l5`,`이 코드는 무엇을 출력할까요?`,`
S, a = torch.zeros(1, 2), 0.5
e = torch.eye(2)
for v, k in [(8.0, e[0]), (4.0, e[1]), (2.0, e[1])]:
    S = a * S + v * k[None]
print(S)`,[`*[[2., 4.]]`,`[[8., 6.]]`,`[[2., 2.]]`,`[[4., 4.]]`],`첫 번째 칸은 8 → 4 → 2입니다. 두 번째 칸은 4가 된 다음 0.5·4 + 2 = 4가 됩니다.`),A(`m4-k4`,`m4-l2`,`**Causal** linear attention을 의도한 코드입니다. 무엇이 잘못되었을까요?`,`
def causal_linear(q, k, v):              # (B, T, d)
    context = k.transpose(-2, -1) @ v    # (B, d, d)
    return q @ context`,[`*모든 token이 미래 token까지 포함된 context를 읽는다`,"행렬 `context`가 T × T이다",`곱하기 전에 d의 제곱근으로 나누어야 한다`,"`q`도 transpose해야 한다"],"`context`는 T개 token 전체의 합입니다. Causal 버전에는 누적합, 즉 position마다 하나씩의 state가 필요합니다."),A(`m4-k5`,`m4-l5`,"모든 step t에 대해 곱 `alpha[0] * ... * alpha[t]`를 구하는 줄은 무엇일까요?",`
alpha = torch.sigmoid(gate(x))   # (T,)`,["*`alpha.cumprod(0)`","`alpha.cumsum(0)`","`alpha.prod()`","`alpha ** torch.arange(T)`"],"`cumprod`는 앞에서부터의 곱을 모두 한 번에 구합니다. 거듭제곱 식은 alpha가 일정할 때만 쓸 수 있습니다."),A(`m4-k6`,`m4-l3`,"`t`가 커지면 token 하나를 생성하는 시간은 어떻게 변할까요?",`
def step(S, x):
    q, k, v = W_q(x), W_k(x), W_v(x)
    S = S + torch.outer(v, k)
    return S, S @ q`,[`*일정하게 유지된다`,`linear하게 늘어난다`,`제곱으로 늘어난다`,`줄어든다`],`모든 shape이 고정되어 있습니다. 길이가 t에 따라 늘어나는 KV cache와 비교할 때 가장 큰 장점입니다.`)],_t=[r(`m5-c1`,`m5-l1`,`Delta rule은 memory에 무엇을 쓸까요?`,[`*새 value와 memory가 이미 돌려주는 값의 차이`,`이전 value 위에 그대로 더한 새 value`,`새 value와 이 key로 앞서 나온 모든 value의 평균`,`Query와 key의 차이`],`먼저 읽은 다음 $\\beta(v - S k)k^T$를 씁니다.`),r(`m5-c2`,`m5-l1`,`Memory가 단위 길이 key $k$에 대해 이미 정확히 $v$를 돌려줍니다. $(k, v)$와 β = 0.7로 delta rule을 적용합니다. 무엇이 바뀔까요?`,[`*아무것도 바뀌지 않는다`,`저장된 value가 1.7v가 된다`,`저장된 value가 0.7v가 된다`,`다른 모든 key가 0.7배로 흐려진다`],`오차가 0이므로 β가 얼마든 update는 0입니다.`),r(`m5-c3`,`m5-l1`,`단위 벡터 $k$에 대해 $I - k k^T$는 기하학적으로 무엇을 할까요(β = 1)?`,[`*k 방향 성분을 제거하고 나머지를 유지한다`,`k 방향 성분을 유지하고 나머지를 제거한다`,`모든 벡터를 k 쪽으로 회전한다`,`모든 벡터의 길이를 절반으로 줄인다`],`k와 orthogonal한 subspace로 보내는 projection입니다.`),r(`m5-c4`,`m5-l1`,`Gated DeltaNet에서 key를 L2-normalize하는 이유는 무엇일까요?`,[`*β가 실제 혼합 비율이 되고 반복해서 써도 안정적이도록`,`모든 key가 orthogonal해져서 서로 전혀 간섭하지 않도록`,`State 행렬이 더 작아지도록`,`Value가 단위 길이를 유지하도록`],`이전 내용에는 $1 - \\beta\\|k\\|^2$가 곱해집니다. Key가 단위 길이이면 이 값이 0과 1 사이에 머무릅니다. Normalize한다고 key들이 orthogonal해지지는 않습니다.`),r(`m5-c5`,`m5-l2`,`Delta rule은 어떤 loss에 대한 gradient descent 한 단계일까요?`,[`*$\\frac{1}{2}\\|S k - v\\|^2$`,`$-\\langle S k, v \\rangle$`,`$\\|S\\|^2$`,`다음 token에 대한 cross-entropy`],`Gradient는 $(Sk - v)k^T$입니다. 음의 dot product를 loss로 쓰면 더하기만 하는 rule이 나옵니다.`),r(`m5-c6`,`m5-l2`,`Gradient descent 관점에서 $\\beta_t$는 무엇일까요?`,[`*Token마다 정해지는 learning rate`,`Momentum 항`,`Batch size`,`State에 대한 regularization 강도`],`Network가 token마다 β를 출력하므로 얼마나 강하게 갱신할지를 network가 정합니다.`),r(`m5-c7`,`m5-l3`,`Gated DeltaNet에서 어떤 parameter가 어떤 일을 할까요?`,[`*α는 memory 전체를 흐리게 하고, β는 현재 key의 수정을 조절한다`,`α는 현재 key의 수정을 조절하고, β는 memory 전체를 흐리게 한다`,`둘 다 memory 전체를 흐리게 하지만 속도가 다르다`,`α는 query의 크기를 조절하고, β는 value의 크기를 조절한다`],`Gating은 전체에 작용하고 delta rule은 특정 대상에 작용합니다.`),r(`m5-c8`,`m5-l3`,`문서 하나가 끝나고 관련 없는 문서가 시작됩니다. 가장 효율적인 동작은 무엇일까요?`,[`*한 단계 동안 α를 0에 가깝게 설정`,`한 단계 동안 β를 1에 가깝게 설정`,`한 단계 동안 β를 0에 가깝게 설정`,`여러 단계 동안 α를 1에 가깝게 설정`],`α가 0에 가까우면 모든 것이 한 번에 지워집니다. β = 1은 단계마다 key 방향 하나만 제거합니다.`),r(`m5-c9`,`m5-l3`,`α = 1이면 Gated DeltaNet은 어떤 모델이 될까요?`,[`*DeltaNet`,`Mamba2`,`RetNet`,`Softmax attention`],`흐려지는 효과가 없으면 순수한 delta rule만 남습니다. Mamba2가 되려면 erase 항을 제거해야 합니다.`),r(`m5-c10`,`m5-l3`,`논문의 needle-in-a-haystack 실험에서 채움 텍스트가 실제 글일 때 기본 DeltaNet의 성능이 나빴던 이유는 무엇일까요?`,[`*관련 없는 내용을 한꺼번에 버릴 방법이 없다`,`질문이 나오기 전에 decay가 needle을 지웠다`,`State가 GPU에 비해 너무 커졌다`,`Key를 normalize할 수 없었다`],`DeltaNet은 한 번에 key 하나를 수정하며 gate가 없습니다. Decay로 일찍 잊는 실패는 Mamba2의 문제입니다.`),r(`m5-c11`,`m5-l4`,`논문의 1.3B 비교에서, recall이 많이 필요한 과제에 대한 Gated DeltaNet의 성능은 transformer와 비교해 어땠을까요?`,[`*평균은 더 나빴고, sliding-window attention을 더하자 격차가 없어졌다`,`추가 attention layer가 있든 없든 평균적으로 더 좋았다`,`둘 다 지난 token을 모두 저장하므로 같았다`,`그 크기의 모델로는 training할 수 없기 때문에 비교할 수 없었다`],`30.6 대 37.0이었고 hybrid는 39.0이었습니다. 고정 크기 state는 정확한 recall에서 실질적인 한계입니다.`),r(`m5-c12`,`m5-l5`,`DeltaNet을 병렬로 training하기가 decay만 있는 모델보다 어려운 이유는 무엇일까요?`,[`*단계별 transition 행렬의 곱셈 순서를 바꿀 수 없다`,`State가 KV cache보다 크다`,`Key를 position 순서로 정렬해야 한다`,`Training 중에 gate를 무작위로 뽑는다`],`Scalar의 곱은 누적 곱으로 정리됩니다. $I - \\beta k k^T$의 곱은 그렇지 않습니다.`),r(`m5-c13`,`m5-l5`,`DeltaNet을 chunk 단위로 training하는 방법에 대한 설명으로 옳은 것은 무엇일까요? 해당하는 것을 모두 고르세요.`,[`*Chunk 안에서는 작은 triangular system을 병렬로 푼다`,`*State를 한 chunk에서 다음 chunk로 넘긴다`,`결과는 recurrence의 근사이다`,`Chunk 크기가 고정되면 전체 계산량은 sequence 길이에 대해 quadratic이다`],`Token을 하나씩 처리하는 loop와 정확히 같은 출력을 계산하며, 계산량은 T에 대해 linear입니다.`),j(`m5-n1`,`m5-l1`,e=>{let t=e.int(4,20),n=e.int(0,12),r=e.pick([.2,.25,.5,.75]),i=(1-r)*t+r*n;return{prompt:`단위 길이 key k에 대해 memory가 돌려주는 값은 ${t}입니다. v = ${n}, β = ${r}인 delta rule을 gate 없이 적용합니다. 이제 memory는 k에 대해 무엇을 돌려줄까요?`,answer:i,tol:.01,why:`(1 − ${r})·${t} + ${r}·${n} = ${+i.toFixed(4)}입니다.`}}),j(`m5-n2`,`m5-l3`,e=>{let t=e.int(4,20),n=e.int(1,12),r=e.pick([.5,.8,.9]),i=e.pick([.25,.5,.75]),a=r*(1-i)*t+i*n;return{prompt:`단위 길이 key k에 대해 memory가 돌려주는 값은 ${t}입니다. 같은 key k에 α = ${r}, β = ${i}, v = ${n}인 Gated DeltaNet 단계를 한 번 적용합니다. 이제 memory는 k에 대해 무엇을 돌려줄까요? (소수점 아래 2자리)`,answer:a,tol:.012,why:`α(1 − β)·old + β·v = ${r}·${1-i}·${t} + ${i}·${n} = ${a.toFixed(3)}입니다.`}}),j(`m5-n3`,`m5-l3`,e=>{let t=e.int(3,15),n=e.int(3,15),r=e.pick([1,.5,.8]),[i,a]=[[1,0],e.pick([[.6,.8],[.8,.6]])],o=xe([[0,0]],i,[t],{alpha:r});o=xe(o,a,[n],{alpha:r});let s=Se(o,i)[0],c=ge(i,a);return{prompt:`S = 0에서 시작하고 두 단계 모두 α = ${r}, β = 1을 사용합니다. 먼저 $k_1$ = (1, 0)에 value ${t}, 그다음 $k_2$ = (${a.join(`, `)})에 value ${n} 순서로 씁니다. $q = k_1$로 읽으면 무엇이 나올까요? (소수점 아래 2자리)`,answer:s,tol:.012,why:`1단계가 끝나면 S = [${t}, 0]입니다. k₂에 대해 memory가 돌려주는 값은 ${t}·${c} = ${(t*c).toFixed(2)}입니다. 따라서 S = ${r}·([${t}, 0] − ${(t*c).toFixed(2)}·k₂) + ${n}·k₂입니다. k₁로 읽으면 ${r}·${t}·(1 − ${(c*c).toFixed(2)}) + ${n}·${c} = ${s.toFixed(3)}입니다.`}}),j(`m5-n4`,`m5-l4`,e=>{let t=e.pick([8,16,32]),n=e.pick([64,128]),r=e.pick([2,4]),i=t*n*n*r/1024;return{prompt:`Gated DeltaNet layer 하나에 head가 ${t}개 있고 $d_v = d_k$ = ${n}이며, value 하나를 ${r} bytes로 저장합니다. 100,000 tokens를 처리한 뒤 layer 하나의 state 크기는 몇 **KiB**일까요? (1 KiB = 1,024 bytes)`,answer:i,tol:.5,unit:`KiB`,why:`${t}·${n}·${n}·${r} bytes = ${i} KiB입니다. Token 수는 상관없습니다.`}}),j(`m5-n5`,`m5-l5`,e=>{let t=e.int(5,15),n=e.int(5,15),r=e.pick([.5,.6,.8]),i=n-t*r;return{prompt:`α = 1, β = 1, S₀ = 0인 DeltaNet은 $S = \\sum_t u_t k_t^T$로 쓸 수 있습니다. 단위 길이 key에 대해 $k_1 \\cdot k_2$ = ${r}이고, $v_1$ = ${t}, $v_2$ = ${n}입니다. $u_2$는 얼마일까요?`,answer:i,tol:.01,why:`u₁ = ${t}입니다. u₂ = v₂ − u₁(k₁·k₂) = ${n} − ${t}·${r} = ${+i.toFixed(2)}입니다.`}}),j(`m5-n6`,`m5-l5`,e=>{let t=e.pick([32,64,128,256]),n=t*e.pick([16,32,64]);return{prompt:`${n.toLocaleString(`en-US`)} tokens 길이의 sequence를 chunk로 나누어 training합니다. Chunk 크기는 ${t}입니다. 순차적인 chunk 단계는 몇 개 필요할까요?`,answer:n/t,tol:0,why:`Token 단계 ${n}개 대신 ${n}/${t} = ${n/t}개입니다.`}}),A(`m5-k1`,`m5-l1`,"Delta rule을 완성하는 줄은 무엇일까요? `S`는 (d_v, d_k)이고 `k`는 단위 길이입니다.",`
old = S @ k
# ???`,["*`S = S + beta * torch.outer(v - old, k)`","`S = S + beta * torch.outer(v, k)`","`S = S - beta * torch.outer(v - old, k)`","`S = S + beta * torch.outer(old - v, k)`"],`오차 v − old를 k 방향으로 씁니다. 오차의 부호가 뒤집힌 두 선택지는 목표에서 멀어집니다.`),A(`m5-k2`,`m5-l3`,`이 Gated DeltaNet 단계에서 버그는 어디에 있을까요?`,`
old = S @ k
S = S - beta * torch.outer(old, k)
S = S + beta * torch.outer(v, k)
S = alpha * S`,[`*Gate가 방금 쓴 value까지 줄인다`,`이전 value를 지우기 전에 읽는다`,`Erase 단계에서는 beta를 쓰면 안 된다`,"새 value를 `k`가 아니라 `q` 방향으로 써야 한다"],`식에서 α는 이전 state에만 곱해집니다. 여기서는 새 내용에도 α가 곱해집니다. Gate를 erase와 write 사이로 옮기면 고쳐집니다.`),A(`m5-k3`,`m5-l3`,`무엇이 출력될까요?`,`
k = torch.tensor([1., 0.])
S = torch.tensor([[6., 4.]])
old = S @ k
S = 0.5 * (S - 1.0 * torch.outer(old, k)) + 1.0 * torch.outer(torch.tensor([3.]), k)
print(S)`,[`*[[3., 2.]]`,`[[3., 4.]]`,`[[6., 2.]]`,`[[4.5, 2.]]`],`첫 번째 칸은 지워지고 3으로 교체됩니다. 두 번째 칸에는 gate만 적용됩니다. 0.5·4 = 2입니다.`),A(`m5-k4`,`m5-l4`,`두 버전 모두 맞습니다. 두 번째 버전을 선호하는 이유는 무엇일까요?`,`
# (1)
S = S @ (torch.eye(d_k) - beta * torch.outer(k, k))
# (2)
S = S - beta * torch.outer(S @ k, k)`,[`*비용이 O(d_v d_k²)가 아니라 O(d_v d_k)이다`,`단위 길이가 아닌 key에 대해 더 정확하다`,`Gate α도 함께 적용한다`,`State를 읽지 않아도 된다`],`버전 1은 d_k × d_k 행렬을 만들어 전체 행렬 곱을 합니다. 버전 2에는 행렬과 벡터의 곱 한 번과 outer product 한 번만 필요합니다.`),A(`m5-k5`,`m5-l5`,"병렬 알고리즘에서 `G.tril(-1)`의 역할은 무엇일까요?",`
G = K @ K.T
A = torch.eye(C) + beta[:, None] * G.tril(-1)
U = torch.linalg.solve_triangular(A, rhs, upper=False)`,[`*각 token이 chunk 안에서 자신보다 앞선 token에만 의존하게 한다`,`음의 유사도를 제거해 triangular system에 해가 존재하게 한다`,`Key를 단위 길이로 normalize한다`,`Attention을 token 하나 크기의 window로 제한한다`],"`-1`은 대각선을 제외하므로 token t는 자신보다 앞선 token의 쓰기로만 보정됩니다."),A(`m5-k6`,`m5-l4`,`이 layer는 불안정해지고 state가 한없이 커집니다. 가장 가능성이 큰 원인은 무엇일까요?`,`
q, k, v = conv(W_q(x)), conv(W_k(x)), conv(W_v(x))
beta = torch.sigmoid(W_b(x))
S = S - beta * torch.outer(S @ k, k) + beta * torch.outer(v, k)`,["*`k`를 normalize하지 않아 계수 1 − β‖k‖²가 −1보다 작아질 수 있다","`beta`가 1을 넘을 수 있게 해야 한다","`v`를 normalize하지 않아 큰 value가 1보다 큰 β로 쓰인다","State에서 `q`를 빼야 한다"],`$|1 - \\beta\\|k\\|^2| > 1$이면 k 방향의 이전 내용이 쓸 때마다 증폭됩니다.`)],vt=[r(`m6-c1`,`m6-l1`,`Looped transformer에서는 무엇이 반복될까요?`,[`*계속 변하는 hidden state에 적용되는 같은 layer block`,`모델이 확신할 때까지 몇 번이고 다시 입력되는 같은 token`,`여러 번 답한 뒤 투표로 결정하는 같은 prompt`,`Layer 전체에 복사된 같은 attention head`],`Loop는 공유된 weights로 depth 방향을 따라 진행됩니다. Token을 하나씩 생성하는 loop가 아닙니다.`),r(`m6-c2`,`m6-l1`,`Effective depth가 같은 비공유 모델과 비교해 looping은 무엇을 줄일까요?`,[`*Parameter`,`Token당 계산량`,`KV cache 메모리`,`Latency`],`각 loop는 block의 계산을 전부 수행합니다. 공유되는 것은 weights뿐입니다.`),r(`m6-c3`,`m6-l2`,`Looping이 multi-hop 조회에 잘 맞는 이유는 무엇일까요?`,[`*각 hop에는 이전 결과가 필요하고, 모든 hop이 같은 연산이다`,`모든 hop을 layer 하나에서 할 수 있어 추가 loop에 비용이 들지 않는다`,`각 hop에는 다른 사실이 필요하고, 모든 loop가 이를 새 weights에 저장한다`,`Hop들이 서로 의존하지 않아 loop를 병렬로 실행할 수 있다`],`순차적인 의존성에는 depth가 필요하고, 같은 연산이 반복되므로 weights를 공유하는 것이 효율적입니다.`),r(`m6-c4`,`m6-l2`,`Saunshi et al.의 1B parameter 연구에서 12-layer looped 모델은 수학 문장제에서 24-layer 모델을 이겼습니다. 어디에서 더 나빴을까요?`,[`*Closed-book question answering`,`실험한 모든 reasoning 과제`,`Parameter 수`,`없음: 모든 면에서 더 좋았음`],`사실을 떠올리는 일은 parameter에 저장된 내용에 달려 있는데, looped 모델에는 parameter가 더 적습니다. Perplexity도 더 나빴습니다.`),r(`m6-c5`,`m6-l3`,`Gain이 1보다 작은 core를 입력 re-injection **없이** 여러 번 반복합니다. Linear 예에서는 어떤 일이 일어날까요?`,[`*State가 0으로 줄어들고 입력이 잊힌다`,`State가 입력에 따라 정해지는 값으로 수렴한다`,`State가 한없이 커진다`,`State가 영원히 진동한다`],`$e$가 없으면 fixed point는 0뿐입니다. Re-injection이 있으면 fixed point가 입력에 따라 달라집니다.`),r(`m6-c6`,`m6-l3`,`Looped 모델에서 path independence는 무엇을 뜻할까요?`,[`*최종 state가 시작 state가 아니라 입력에 따라 정해진다`,`최종 state가 입력이 아니라 시작 state에 따라 정해진다`,`Loop를 어떤 순서로든 실행할 수 있다`,`Loop마다 다른 weights를 사용한다`],`반복이 입력으로 정해지는 fixed point에 수렴하면 시작점은 상관없습니다.`),r(`m6-c7`,`m6-l3`,`Huginn은 core에 입력을 어떻게 제공할까요?`,[`*Loop마다 입력 embedding을 state와 concatenate한다`,`입력 embedding을 초기 state로 한 번만 제공한다`,`원래의 token id를 최종 출력에 더한다`,`8번째 loop마다 입력을 제공한다`],`Adapter가 concatenate된 $[s; e]$를 다시 모델 width로 변환합니다.`),r(`m6-c8`,`m6-l4`,`Loop에 대한 truncated backpropagation이란 무엇일까요?`,[`*Gradient가 마지막 k번의 loop로만 흐른다`,`Gradient를 loop마다 더 적은 bits로 rounding한다`,`처음 k번의 loop만 실행한다`,`큰 gradient를 k로 clipping한다`],`앞쪽 loop는 activation을 저장하지 않고 forward로만 실행하므로 메모리가 절약됩니다.`),r(`m6-c9`,`m6-l4`,`Training 중에 loop 횟수를 무작위로 뽑는 이유는 무엇일까요?`,[`*모델이 여러 depth에서 쓸모 있는 답을 내도록`,`각 loop가 자신만의 weights를 배우도록`,`Training의 모든 batch에서 loss의 크기가 같아지도록`,`Worker들이 서로 다른 시각에 끝나도록`],`R을 고정하면 모델은 정확히 그 R에서만 잘하도록 요구받습니다.`),r(`m6-c10`,`m6-l4`,`R번의 loop 모두에서 같은 weight를 사용합니다. 이 weight의 gradient는 무엇일까요?`,[`*모든 사용에서 나온 기여의 합`,`마지막 사용에서 나온 기여만`,`기여 중 가장 큰 것`,`기여가 항상 상쇄되므로 0`],`공유 변수에 chain rule을 적용한 것입니다. Truncation을 쓰면 마지막 k번의 사용에 대한 합이 됩니다.`),r(`m6-c11`,`m6-l5`,`Looped 모델에서 KV cache 항목이 loop**마다** 필요한 이유는 무엇일까요?`,[`*Loop마다 hidden state가 달라서 K와 V도 다르다`,`Loop마다 자체 projection weights가 있다`,`Loop마다 모델이 고른 prompt의 다른 부분을 읽는다`,`안전을 위해 cache를 복사한다`],`Weights는 공유되지만 입력은 공유되지 않습니다. Cache는 effective depth를 따릅니다.`),r(`m6-c12`,`m6-l5`,`출력이 더 이상 바뀌지 않자 모델이 loop를 멈춥니다. 여기서 무엇을 알 수 있을까요?`,[`*Loop를 더 돌아도 거의 바뀌지 않지만, 답은 여전히 틀릴 수 있다`,`답이 옳다`,`State가 fixed point에 도달했으므로 답이 틀림없이 옳다`,`입력이 너무 짧았다`],`Convergence는 안정성에 관한 것이지 정확성에 관한 것이 아닙니다.`),r(`m6-c13`,`m6-l5`,`Token별 early exit으로 평균 loop 횟수가 절반으로 줄었습니다. 실제로 측정한 속도 향상이 훨씬 작을 수 있는 이유는 무엇일까요? 해당하는 것을 모두 고르세요.`,[`*Batch가 가장 느린 sequence를 기다릴 수 있다`,`*종료 조건을 확인하는 데에도 비용이 든다`,`공유 weights를 loop마다 disk에서 다시 불러와야 한다`,`Early exit이 parameter 수를 늘린다`],`연산 횟수는 실제로 걸린 시간과 다릅니다. 실제 시간을 측정하세요.`),j(`m6-n1`,`m6-l1`,e=>{let t=e.int(1,4),n=e.int(2,6),r=e.int(1,4),i=e.pick([4,8,16,32]);return{prompt:`어떤 looped 모델에 prelude layer ${t}개, ${i}번 실행되는 core layer ${n}개, 마지막 layer ${r}개가 있습니다. Effective depth는 얼마일까요?`,answer:t+n*i+r,tol:0,why:`${t} + ${n}·${i} + ${r} = ${t+n*i+r}입니다. 자체 weights가 있는 layer는 ${t+n+r}개뿐입니다.`}}),j(`m6-n2`,`m6-l2`,e=>{let t=e.int(3,9);return{prompt:`모든 token이 1단계 뒤 목적지를 압니다. Loop마다 도달 범위가 두 배가 됩니다. 모든 token이 ${2**t}단계 뒤 목적지를 알 때까지 loop가 몇 번 필요할까요?`,answer:t,tol:0,why:`log₂ ${2**t} = ${t}입니다.`}}),j(`m6-n3`,`m6-l3`,e=>{let t=e.pick([.2,.5,.75,.8]),n=e.int(1,6);return{prompt:`$h_{r+1} = g\\,h_r + e$에서 g = ${t}, e = ${n}입니다. h는 어떤 값으로 수렴할까요?`,answer:n/(1-t),tol:.02,why:`h* = e/(1 − g) = ${n}/${+(1-t).toFixed(2)} = ${+(n/(1-t)).toFixed(3)}입니다.`}}),j(`m6-n4`,`m6-l3`,e=>{let t=e.pick([.5,.8]),n=e.int(1,6),r=e.int(2,4),i=0;for(let e=0;e<r;e++)i=t*i+n;return{prompt:`$h_{r+1} = g\\,h_r + e$에서 g = ${t}, e = ${n}, $h_0 = 0$입니다. Loop를 ${r}번 돈 뒤 h는 얼마일까요? (소수점 아래 2자리)`,answer:i,tol:.02,why:`반복해서 계산하면 ${i.toFixed(3)}입니다. 검산 식은 e(1 − g^${r})/(1 − g)입니다.`}}),j(`m6-n5`,`m6-l4`,e=>{let t=e.pick([16,20,32,40]),n=e.pick([2,4,8]);return{prompt:`어떤 모델이 loop를 ${t}번 돌고 마지막 ${n}번에 대해서만 backpropagation을 합니다. 전체 backpropagation과 비교해 core의 activation 메모리는 몇 **퍼센트** 필요할까요?`,answer:100*n/t,tol:.1,unit:`%`,why:`${n}/${t} = ${100*n/t}%입니다.`}}),j(`m6-n6`,`m6-l5`,e=>{let t=Array.from({length:4},()=>e.int(2,9));t[e.int(0,3)]=e.int(12,20);let n=4*Math.max(...t),r=t.reduce((e,t)=>e+t,0);return{prompt:`Batch에 있는 sequence 네 개에 각각 ${t.join(`, `)}번의 loop가 필요합니다. Batch는 모두 끝났을 때 멈춥니다. 전체 sequence-loops 중 몇 **퍼센트**가 낭비될까요? (소수점 아래 1자리)`,answer:100*(1-r/n),tol:.6,unit:`%`,why:`Batch는 4·${Math.max(...t)} = ${n} sequence-loops를 실행하고, 그중 필요한 것은 ${r} sequence-loops입니다. 낭비 = ${(100*(1-r/n)).toFixed(1)}%입니다.`}}),A(`m6-k1`,`m6-l1`,`어느 모델이 **looped**(weight 공유) 모델일까요?`,`
# (A)
self.layers = nn.ModuleList([Block(d) for _ in range(6)])
# (B)
self.layers = nn.ModuleList([Block(d)] * 6)`,[`*B만`,`A만`,`둘 다`,`둘 다 아님`],"`[Block(d)] * 6`은 객체 하나에 대한 참조를 반복하므로 weights가 한 벌입니다. A는 block 여섯 개를 만듭니다. 이것은 실수로 weights를 공유하게 되는 전형적인 경우이기도 합니다."),A(`m6-k2`,`m6-l4`,"마지막 `k`번의 loop에는 gradient가 흘러야 합니다. 여기서 무엇이 잘못되었을까요?",`
with torch.no_grad():
    for _ in range(R):
        h = core(h, e)
loss = F.cross_entropy(head(h), y)
loss.backward()`,["*모든 loop가 `no_grad` 안에 있어서 core가 gradient를 받지 못한다","Loss를 마지막 k번의 loop와 함께 `no_grad` 안에서 계산해야 한다","Loop마다 그 전에 `h`를 초기화해야 한다","`backward`를 R번 호출해야 한다"],"Head만 training됩니다. 마지막 k번의 반복은 `no_grad` 블록 밖에 있어야 합니다."),A(`m6-k3`,`m6-l3`,`Huginn의 방식대로 prompt를 re-injection하는 core 입력은 무엇일까요?`,`
# s: state (B, T, d);  e: embedded input (B, T, d)`,["*`core(adapter(torch.cat([s, e], dim=-1)))`","`core(adapter(torch.cat([s, e], dim=1)))`","`core(s)`","`core(s * 0 + e)`"],"Feature 방향으로 concatenate한 다음 2d를 다시 d로 projection합니다. `dim=1`을 쓰면 sequence 길이가 두 배가 됩니다. State에 0을 곱하는 선택지는 state를 버립니다."),A(`m6-k4`,`m6-l1`,"`Block(d)`의 parameter가 1M개라면 `net`의 parameter는 몇 개일까요?",`
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.core = Block(d)
    def forward(self, x):
        for _ in range(12):
            x = self.core(x)
        return x`,[`*1M개`,`12M개`,`13M개`,`x의 길이에 따라 다름`],`Module 하나를 12번 사용합니다.`),A(`m6-k5`,`m6-l5`,`이 종료 규칙은 무엇을 측정할까요?`,`
kl = (logp.exp() * (logp - prev)).sum(-1)
if (kl < tol).all():
    break`,[`*지난 loop 이후 예측이 바뀐 정도`,`예측이 정답 token에서 떨어진 정도`,`모델이 1순위 token을 확신하는 정도`,`예산에 남아 있는 loop 횟수`],`연속한 두 출력 분포 사이의 KL divergence입니다. 정답 label을 쓰지 않으므로 정확성은 측정할 수 없습니다.`),A(`m6-k6`,`m6-l3`,`대략 무엇이 출력될까요?`,`
h, e = 100.0, 2.0
for _ in range(200):
    h = 0.5 * h + e
print(h)`,[`*4`,`100`,`0`,`2`],`Fixed point는 2/(1 − 0.5) = 4입니다. Loop를 200번 돈 뒤에는 시작값 100의 영향이 남지 않습니다.`)],yt=e=>Math.abs(Math.abs(e)%1-.5)>.08,bt={m1:pt,m2:mt,m3:ht,m4:gt,m5:_t,m6:vt,m7:[r(`m7-c1`,`m7-l1`,`symmetric 방식으로 quantize한 weight group에 대해 무엇을 저장합니까?`,[`*weight마다 작은 정수 하나와 공유하는 scale 하나`,`weight마다 작은 float 하나와 공유하는 지수 하나`,`group 전체를 나타내는 정수 하나`,`weight마다 scale 하나와 공유하는 정수 하나`],`실제 값은 scale × 정수로 복원합니다.`),r(`m7-c2`,`m7-l1`,`tensor의 값 하나가 나머지보다 50배 큽니다. 최댓값 기준 symmetric 4-bit quantization을 하면 어떻게 됩니까?`,[`*grid 간격이 커져서 평범한 값 대부분이 0으로 rounding된다`,`outlier는 clipping되고, 평범한 값은 정밀도를 온전히 유지한다`,`scale이 값마다 맞춰지므로 아무것도 바뀌지 않는다`,`outlier가 0으로 rounding된다`],`scale은 max|x|/7입니다. 나머지 값이 간격의 절반보다 작으면 모두 0이 됩니다.`),r(`m7-c3`,`m7-l1`,`quantization 범위를 데이터보다 좁게 잡았습니다. 어떤 오차가 어떻게 바뀝니까?`,[`*rounding 오차는 줄고 clipping 오차는 늘어난다`,`rounding 오차는 늘고 clipping 오차는 줄어든다`,`둘 다 줄어든다`,`둘 다 늘어난다`],`범위가 좁으면 간격은 촘촘해지지만 범위 밖의 값이 많아집니다. 가장 좋은 범위는 둘의 균형을 맞춥니다.`),r(`m7-c4`,`m7-l1`,`bit를 하나 줄이면 rounding 오차의 제곱 평균은 대략 어떻게 바뀝니까?`,[`*4배로 커진다`,`2배로 커진다`,`8배로 커진다`,`그대로이다`],`간격이 두 배가 되고, 오차는 $s^2/12$입니다.`),r(`m7-c5`,`m7-l2`,`affine quantization이 symmetric보다 분명히 나은 때는 언제입니까?`,[`*값이 대부분 0의 한쪽에 있을 때`,`값이 0 주위에 고르게 퍼져 있을 때`,`모든 값이 정수일 때`,`tensor가 매우 클 때`],`예를 들어 ReLU 출력에서는 symmetric grid의 음수 쪽 절반이 낭비됩니다.`),r(`m7-c6`,`m7-l2`,`실제 0을 왜 정확하게 표현해야 합니까?`,[`*0은 흔하므로(padding, mask) 여기서 생긴 오차는 체계적인 오차가 된다`,`그러지 않으면 scale로 나누는 계산이 실패한다`,`zero-point는 항상 0이어야 한다`,`그러지 않으면 scale이 음수가 되어 grid의 방향이 거꾸로 뒤집힌다`],`모든 0에 생긴 작은 편향이 쌓입니다. zero-point가 정수인 이유가 바로 0을 grid 위에 놓기 위해서입니다.`),r(`m7-c7`,`m7-l3`,`4-bit weight는 왜 보통 32개나 128개 정도의 group으로 나누어 quantize합니까?`,[`*큰 weight가 자기 group에만 해를 끼친다`,`GPU는 한 번에 수 32개만 곱할 수 있다`,`scale을 저장할 필요가 없어진다`,`group 안의 모든 weight가 같아진다`],`scale이 많을수록 저장 공간을 조금 더 쓰는 대신 각 부분에 더 잘 맞습니다.`),r(`m7-c8`,`m7-l3`,`SmoothQuant는 큰 activation channel을 어떤 상수로 나눕니다. layer의 출력은 어떻게 그대로 유지됩니까?`,[`*대응하는 weight channel에 같은 상수를 곱한다`,`나중에 layer의 출력에 같은 상수를 곱한다`,`softmax가 그 상수를 없앤다`,`그 상수가 1이 되도록 학습된다`],`$(x/s)(s\\,w) = xw$입니다. 어려움이 activation에서 weight로 옮겨 갑니다.`),r(`m7-c9`,`m7-l4`,`GPTQ의 핵심 아이디어는 무엇입니까?`,[`*일부 weight를 rounding한 뒤 남은 weight를 조정하여 보상한다`,`rounding을 흉내 내면서 모델을 다시 학습시킨다`,`가장 큰 weight를 16-bit로 유지한다`,`무작위 grid를 많이 탐색하여 weight 오차가 가장 작은 것을 고른다`],`개별 weight의 오차가 아니라 calibration 데이터에서 layer 출력의 오차를 최소화합니다. 모델을 다시 학습시키는 선택지는 QAT입니다.`),r(`m7-c10`,`m7-l4`,`quantization-aware training에는 왜 straight-through estimator가 필요합니까?`,[`*rounding의 gradient는 거의 모든 곳에서 0이다`,`rounding은 결정론적이지 않다`,`정수는 더할 수 없다`,`quantize된 모델에는 loss가 정의되지 않는다`],`이것이 없으면 weight에 gradient가 전혀 도달하지 않습니다.`),r(`m7-c11`,`m7-l4`,`NF4의 level은 일반적인 4-bit 정수와 어떻게 다릅니까?`,[`*0 근처가 더 촘촘하여 종 모양의 weight 분포에 맞는다`,`더 넓은 범위에 균일한 간격으로 놓인다`,`outlier를 보호하기 위해 양 끝이 더 촘촘하다`,`16개가 아니라 32개이다`],`level은 정규분포의 quantile을 따릅니다.`),r(`m7-c12`,`m7-l5`,`DeltaNet의 **state**를 낮은 정밀도로 저장하는 것이 KV cache를 낮은 정밀도로 저장하는 것보다 왜 더 위험합니까?`,[`*state는 매 step 다시 쓰이므로 rounding 오차가 쌓일 수 있다`,`state가 cache보다 훨씬 커서 rounding 오차를 더 많이 담고 있다`,`state에는 정수만 들어 있다`,`cache는 다시 읽히지 않는다`],`cache 항목은 한 번만 rounding됩니다. state는 update마다 rounding되며, α가 1에 가까우면 오차가 거의 사라지지 않습니다.`),r(`m7-c13`,`m7-l4`,`weight만 4-bit로 quantize하면 사용자가 한 명일 때 생성이 빨라지는 경우가 많습니다. 왜 그렇습니까?`,[`*token마다 메모리에서 읽어야 하는 byte 수가 줄어든다`,`생성해야 하는 token 수가 줄어든다`,`4-bit 정수 곱셈에는 rounding이 필요 없어 단계를 건너뛴다`,`layer 수가 줄어든다`],`작은 batch에서는 보통 메모리 bandwidth가 생성 속도를 제한합니다.`),j(`m7-n1`,`m7-l1`,e=>{let t=e.pick([4,8]),n=2**(t-1)-1,r=e.pick([.01,.02,.05,.1]),i=+(n*r).toFixed(2);return{prompt:`$q_{max} = 2^{b-1} - 1$인 symmetric ${t}-bit quantization입니다. 절댓값의 최댓값은 ${i}입니다. scale s는 얼마입니까?`,answer:r,tol:r*.01,why:`${i}/${n} = ${r}입니다.`}}),j(`m7-n2`,`m7-l1`,e=>{let t=e.pick([.1,.2,.25]),n;do n=e.int(-140,140)/100;while(!yt(n/t)||n===0);let r={scale:t,zero:0,qmin:-7,qmax:7},i=Te(n,r),a=Ee(i,r);return{prompt:`scale s = ${t}인 symmetric 4-bit quantization(정수 −7~7)입니다. x = ${n}를 quantize한 **다음** dequantize하면 값은 얼마입니까?`,answer:a,tol:.001,why:`${n}/${t} = ${(n/t).toFixed(2)}이고, rounding${Math.abs(Math.round(n/t))>7?`과 clipping을 거치면`:`하면`} ${i}입니다. 그러면 ${i}·${t} = ${+a.toFixed(3)}입니다.`}}),j(`m7-n3`,`m7-l2`,e=>{let t=e.pick([.01,.02,.04]),n=e.int(20,120),r=+(-n*t).toFixed(2),i=+((255-n)*t).toFixed(2),a=we([r,i],8,!1);return{prompt:`범위 [${r}, ${i}]에 affine 8-bit quantization(정수 0~255)을 적용합니다. zero-point z는 얼마입니까?`,answer:a.zero,tol:0,why:`s = (${i} − (${r}))/255 = ${t}이므로 z = round(${-r}/${t}) = ${a.zero}입니다.`}}),j(`m7-n4`,`m7-l3`,e=>{let t=e.pick([3,4,8]),n=e.pick([16,32]),r=e.pick([32,64,128]);return{prompt:`${t}-bit weight를 ${r}개씩 group으로 묶고, group마다 ${n}-bit scale을 하나씩 두며 zero-point는 없습니다. weight 하나당 총 몇 bits입니까?`,answer:t+n/r,tol:.003,unit:`bits`,why:`${t} + ${n}/${r} = ${t+n/r}입니다.`}}),j(`m7-n5`,`m7-l5`,e=>{let t=e.pick([3,7,8,13,30,70]),n=e.pick([4,4.5,8]);return{prompt:`parameter가 ${t}B개(B = 10억)인 모델의 weight는 weight당 ${n} bits일 때 몇 GB(10⁹ bytes)를 차지합니까?`,answer:t*n/8,tol:.03,unit:`GB`,why:`${t}·${n}/8 = ${t*n/8} GB입니다.`}}),j(`m7-n6`,`m7-l5`,e=>{let t=e.pick([.5,.6,.8,.9,.95]),n=1/(1-t*t);return{prompt:`recurrent state에 매 step α = ${t}를 곱하고, 다시 rounding하면서 매 step variance가 1인 독립적인 오차가 더해집니다. 정상 상태의 오차 variance는 얼마입니까? (소수점 아래 2자리)`,answer:n,tol:n*.01,why:`1 + α² + α⁴ + … = 1/(1 − ${t}²) = ${n.toFixed(3)}입니다.`}}),A(`m7-k1`,`m7-l1`,`symmetric quantization에서 빈칸에 들어갈 줄은 무엇입니까?`,`
qmax = 2 ** (bits - 1) - 1
# ???
q = torch.clamp(torch.round(x / s), -qmax, qmax)`,["*`s = x.abs().max() / qmax`","`s = x.max() / qmax`","`s = qmax / x.abs().max()`","`s = x.abs().mean() / qmax`"],"절댓값이 가장 큰 값이 qmax에 대응해야 합니다. `x.max()`는 절댓값이 큰 음수를 무시하고, qmax를 최댓값으로 나눈 선택지는 scale의 역수입니다."),A(`m7-k2`,`m7-l3`,"`W`의 shape은 (out, in)입니다. `dim=1, keepdim=True`는 어떤 결과를 냅니까?",`
s = W.abs().amax(dim=1, keepdim=True) / 127
q = torch.round(W / s)`,[`*출력 행마다 scale 하나`,`입력 열마다 scale 하나`,`행렬 전체에 scale 하나`,`weight마다 scale 하나`],`각 행을 따라 최댓값을 구하므로 shape은 (out, 1)입니다. 이것이 per-channel quantization입니다.`),A(`m7-k3`,`m7-l4`,"`x`에 대한 `y.sum()`의 gradient는 무엇입니까?",`
x_hat = torch.round(x / s) * s
y = x + (x_hat - x).detach()`,[`*모든 원소에서 1`,`모든 원소에서 0`,`모든 원소에서 1/s`,`모든 원소에서 정의되지 않음`],`detach된 부분은 autograd에 상수이므로, backward pass에서 y는 x처럼 동작합니다. 이것이 straight-through estimator입니다.`),A(`m7-k4`,`m7-l2`,"`q`는 `uint8` tensor이고 `z = 5`입니다. 버그는 무엇입니까?",`
x_hat = (q - z) * s`,["*5보다 작은 `q` 값이 한 바퀴 돌아 큰 수가 된다",`zero-point를 빼기 전에 scale을 적용해야 한다`,"`z`는 float tensor여야 한다",`결과를 0..255로 clamp해야 한다`],"uint8에서는 3 − 5 = 254입니다. 먼저 `q.float()`로 변환하세요."),A(`m7-k5`,`m7-l1`,`이 코드는 무엇을 출력합니까?`,`
x = torch.tensor([0.1, -0.2, 0.3, 7.0])
s = x.abs().max() / 7
print(torch.round(x / s))`,[`*[0., -0., 0., 7.]`,`[1., -2., 3., 7.]`,`[0., 0., 0., 1.]`,`[1., -1., 1., 7.]`],`outlier 때문에 s = 1이 되므로, 0.5보다 작은 값은 모두 0으로 rounding됩니다.`),A(`m7-k6`,`m7-l3`,`버전 2를 선호할 만한 이유는 무엇입니까?`,`
# (1) one scale for the matrix
s = W.abs().max() / 7
# (2) one scale for each group of 32
G = W.reshape(-1, 32)
s = G.abs().amax(dim=1, keepdim=True) / 7`,[`*큰 weight가 이웃 32개의 정밀도만 망친다`,`저장하는 scale 수가 줄어 4 bits에서 메모리를 절약한다`,`weight를 symmetric하게 만든다`,`rounding을 완전히 피한다`],`scale을 더 많이 저장하므로 메모리를 조금 더 쓰지만, 4 bits에서 훨씬 더 잘 맞습니다.`)],m8:[r(`m8-c1`,`m8-l1`,"config에 `num_attention_heads: 32`와 `num_key_value_heads: 8`이 있습니다. 이것은 무엇입니까?",[`*KV head마다 query head가 4개인 grouped-query attention`,`query head 32개가 KV head 하나를 공유하는 multi-query attention`,`head가 40개인 일반 multi-head attention`,`encoder head가 8개인 cross-attention`],`1과 query head 수 사이의 값이면 GQA입니다.`),r(`m8-c2`,`m8-l1`,`"80B-A3B"는 mixture-of-experts 모델에 대해 무엇을 알려 줍니까? (선택지의 B는 10억입니다.)`,[`*parameter가 전체 80B개이고 token마다 약 3B개를 쓴다`,`parameter가 80B개이고 3 bits로 저장된다`,`training token이 80B개이고 모델의 parameter는 3B개이다`,`크기가 80인 expert가 3B개 있다`],`전체 parameter 수는 필요한 메모리를 정합니다. 활성화된 parameter 수는 계산량을 정합니다.`),r(`m8-c3`,`m8-l1`,"layer가 48개인 hybrid에서 `full_attention_interval: 4`는 무엇을 뜻합니까?",[`*layer 12개는 full attention이고 36개는 linear이다`,`layer 4개는 full attention이고 44개는 linear이다`,`layer 36개는 full attention이고 12개는 linear이다`,`attention이 token을 4개마다 하나씩 본다`],`네 번째 layer마다 full attention입니다. 48/4 = 12입니다.`),r(`m8-c4`,`m8-l2`,`hybrid는 왜 full-attention layer를 일부 남겨 둡니까?`,[`*크기가 고정된 state가 잘 못하는 정확한 recall을 위해`,`linear layer에 없는 nonlinearity를 제공하기 위해`,`training 자체를 가능하게 하기 위해`,`parameter 수를 줄이기 위해`],`full-attention layer는 과거의 어떤 항목이든 하나를 집어 가져올 수 있습니다. linear layer에는 output gate와 FFN이 있으므로 nonlinearity가 부족하지 않습니다.`),r(`m8-c5`,`m8-l2`,`매우 긴 context에서 3:1 hybrid의 inference 메모리 중 weight를 제외하고 가장 큰 것은 무엇입니까?`,[`*full-attention layer의 KV cache`,`linear layer의 state`,`RoPE 각도 table`,`mixture-of-experts layer의 router table`],`linear state는 크기가 고정되어 있지만(예에서는 layer마다 약 1 MiB), cache는 token마다 커집니다.`),r(`m8-c6`,`m8-l2`,`3:1 hybrid의 계산량은 context 길이에 대해 linear합니까?`,[`*아니다, attention layer는 여전히 매 step cache 전체를 읽기 때문이다`,`그렇다, layer 대부분이 linear이기 때문이다`,`그렇다, KV cache가 quadratic 항을 없애기 때문이다`,`아니다, linear layer는 attention과 결합하면 quadratic해지기 때문이다`],`quadratic 부분은 4분의 1로 줄어들 뿐 없어지지 않습니다.`),r(`m8-c7`,`m8-l3`,`Gated DeltaNet과 비교할 때 Kimi Delta Attention의 주된 변화는 무엇입니까?`,[`*forget gate가 scalar 하나가 아니라 key dimension마다 값을 하나씩 둔다`,`delta rule을 없애고 channel마다 적용되는 forget gate만 남긴다`,`state가 context 길이에 따라 커진다`,`key를 더 이상 normalize하지 않는다`],`$\\alpha_t$가 $\\text{Diag}(\\alpha_t)$로 바뀝니다.`),r(`m8-c8`,`m8-l3`,`한 논문은 $S_t = S_{t-1}(I - \\beta k k^T) + \\beta v k^T$로 쓰고, 다른 논문은 $S_t = (I - \\beta k k^T)S_{t-1} + \\beta k v^T$로 씁니다. 두 방법은 어떻게 다릅니까?`,[`*다르지 않다. 한 state가 다른 state의 transpose이다`,`두 번째는 value를 지우고 첫 번째는 key를 지운다`,`첫 번째는 더하기만 하고 두 번째는 delta rule이다`,`두 번째는 병렬로 학습시킬 수 없다`],`transpose하면 인수의 순서가 뒤집힙니다. 차이를 찾기 전에 표기 관례부터 확인하세요.`),r(`m8-c9`,`m8-l3`,`Kimi Linear는 attention layer에 position encoding을 쓰지 않습니다. 어떻게 이것이 가능합니까?`,[`*recurrent layer가 token을 순서대로 처리하므로 position 정보를 전달한다`,`attention layer가 causal이고, causal mask가 정확한 거리를 나타낸다`,`token에 position이 텍스트로 들어 있다`,`큰 모델에서는 단어 순서가 중요하지 않다`],`step t의 state는 write가 일어난 순서에 따라 달라집니다.`),r(`m8-c10`,`m8-l4`,`어떤 모델이 문제없이 불러와지지만 긴 문서에서 메모리가 부족해집니다. 원인을 해결하는 변경은 무엇입니까? 해당하는 것을 모두 고르세요.`,[`*KV cache를 quantize한다`,`*full-attention layer가 더 적은 모델을 쓴다`,`FFN의 activation만 quantize한다`,`query head 수를 늘린다`],`늘어나는 부분은 cache입니다. query head를 늘려도 cache는 줄어들지 않습니다.`),r(`m8-c11`,`m8-l4`,`**같은** 자원을 절약하는 기법의 쌍은 무엇입니까?`,[`*GQA와 hybrid의 linear layer: 둘 다 KV cache를 줄인다`,`Looping과 KV caching: 둘 다 parameter를 줄인다`,`Quantization과 looping: 둘 다 계산량을 줄인다`,`MoE와 GQA: 둘 다 key를 공유하여 전체 parameter를 줄인다`],`GQA는 KV head 수를 줄이고, hybrid는 cache가 있는 layer 수를 줄입니다.`),r(`m8-c12`,`m8-l3`,`한 논문이 "1M context에서 최대 6× 빠른 decoding"을 주장합니다. 4K prompt에 대해 어떤 결론을 내릴 수 있습니까?`,[`*말할 수 있는 것이 거의 없다. 짧은 context에서는 이득이 훨씬 작을 것이다`,`decoding이 똑같이 6× 빠르다`,`decoding이 6× 느리다`,`decoding이 역시 빠르며, 그 배율은 길이에 비례하여 줄어든다`],`이점은 거대한 cache를 읽지 않는 데서 나옵니다. 4K에서는 cache가 작습니다.`),r(`m8-c13`,`m8-l5`,`1M tokens 길이의 DNA sequence에서 모든 염기에 label을 붙여야 합니다. 가장 합리적인 출발점은 무엇입니까?`,[`*양방향 linear layer와 약간의 국소 attention`,`KV cache를 쓰는 causal decoder`,`position마다 학습된 벡터를 하나씩 두는 full-attention encoder`,`label을 텍스트로 쓰는 encoder–decoder`],`label에는 양쪽의 context가 필요하고, 1M tokens에 대한 full attention은 head와 layer마다 10¹²개의 쌍을 뜻합니다.`),j(`m8-n1`,`m8-l2`,e=>{let t=e.pick([32,40,48,64]),n=e.pick([4,8]),r=e.pick([2,4,8]),i=e.pick([64,128,256]),a=nt(t/n,r,i,1)/1024;return{prompt:`어떤 hybrid는 layer가 ${t}개이고 ${n}개마다 하나가 full attention이며, 크기 ${i}인 KV head가 ${r}개이고 16-bit입니다. token 하나마다 KV cache가 몇 **KiB**(1,024 bytes)씩 늘어납니까?`,answer:a,tol:.01,unit:`KiB`,why:`attention layer는 ${t/n}개입니다. 2·${t/n}·${r}·${i}·2 bytes = ${a} KiB입니다.`}}),j(`m8-n2`,`m8-l4`,e=>{let t=e.pick([32,64,128]),n=e.pick([2,4]),r=e.pick([2,4]),i=e.pick([4,8]),a=t/n/r*(i/16);return{prompt:`16-bit KV cache가 ${t} GiB를 차지합니다. layer ${n}개 중 1개만 attention으로 하고(나머지는 linear, state는 무시), KV head 수를 ${r}분의 1로 줄이고, cache를 ${i}-bit로 저장합니다. 새 크기는 몇 GiB입니까?`,answer:a,tol:.01,unit:`GiB`,why:`${t}/${n}/${r}/${16/i} = ${a} GiB입니다. 각 비율은 곱해집니다.`}}),j(`m8-n3`,`m8-l1`,e=>{let t=e.pick([64,128,512]),n=e.pick([4,8,10]),r=100*n/t;return{prompt:`어떤 MoE layer에 크기가 같은 expert가 ${t}개 있고, token마다 ${n}개를 씁니다. token 하나에 대해 expert parameter의 몇 **퍼센트**가 활성화됩니까? (소수점 아래 2자리)`,answer:r,tol:.02,unit:`%`,why:`${n}/${t} = ${r.toFixed(2)}%입니다.`}}),j(`m8-n4`,`m8-l5`,e=>{let t=e.pick([7,8,12,14]),n=e.pick([32,40]),r=e.pick([16384,32768]),i=t*4.5/8,a=nt(n,8,128,r)/1e9;return{prompt:`parameter가 ${t}B개(B = 10억)인 모델을 weight당 4.5 bits로 저장합니다. attention layer가 ${n}개, 크기 128인 KV head가 8개이고 cache는 16-bit입니다. ${r.toLocaleString(`en-US`)} tokens에서 weight와 cache에는 합쳐서 몇 **GB**(10⁹ bytes)가 필요합니까? (소수점 아래 1자리)`,answer:i+a,tol:.1,unit:`GB`,why:`weight: ${t}·4.5/8 = ${i.toFixed(2)} GB. cache: 2·${n}·8·128·${r}·2 = ${a.toFixed(2)} GB. 합계는 ${(i+a).toFixed(2)} GB입니다.`}}),j(`m8-n5`,`m8-l2`,e=>{let t=e.pick([24,30,36,48]),n=e.pick([16,32]),r=t*n*128*128*2/2**20;return{prompt:`linear layer ${t}개가 각각 128 × 128 state를 16-bit로 ${n}개씩 유지합니다. state의 전체 크기는 몇 **MiB**(2²⁰ bytes)입니까?`,answer:r,tol:.01,unit:`MiB`,why:`${t}·${n}·128²·2 bytes = ${r} MiB이며, context 길이와 관계없습니다.`}}),j(`m8-n6`,`m8-l1`,e=>{let t=e.pick([16,24,32,48]),n=e.pick([2,4,8]),r=e.pick([64,128]);return{prompt:`어떤 모델의 hidden_size는 ${t*r}, attention head는 ${t}개, KV head는 ${n}개이며 head_dim은 주어지지 않았습니다. **key** projection $W_K$의 출력 크기는 얼마입니까?`,answer:n*r,tol:0,why:`head_dim = ${t*r}/${t} = ${r}입니다. key projection은 head ${n}개를 만들므로 ${n}·${r} = ${n*r}입니다.`}}),A(`m8-k1`,`m8-l1`,`Qwen3-Next를 포함해 어떤 config에서든 올바른 head 크기를 주는 식은 무엇입니까?`,`
cfg = {"hidden_size": 2048, "num_attention_heads": 16, "head_dim": 256}`,['*`cfg.get("head_dim", cfg["hidden_size"] // cfg["num_attention_heads"])`','`cfg["hidden_size"] // cfg["num_attention_heads"]`','`cfg.get("head_dim", cfg["hidden_size"]) // cfg["num_attention_heads"]`','`cfg["hidden_size"] // cfg["head_dim"]`'],"명시된 `head_dim`이 우선합니다. 일반적인 나눗셈은 128을 주는데, 여기서는 틀린 값입니다."),A(`m8-k2`,`m8-l2`,`어떤 layer가 full attention입니까?`,`
kinds = ["attn" if (i + 1) % 4 == 0 else "linear" for i in range(8)]`,[`*layer 3과 7`,`layer 0과 4`,`layer 4와 8`,`layer 1, 2, 3`],`(i + 1)이 4로 나누어떨어져야 하므로 i = 3과 7입니다. "linear 3개 다음에 attention 1개" 패턴입니다.`),A(`m8-k3`,`m8-l3`,"`S`는 (d_v, d_k)입니다. KDA처럼 각 **key dimension**을 서로 다른 속도로 흐려지게 하는 줄은 무엇입니까? `a`의 shape은 (d_k,)입니다.",`
# ???`,["*`S = S * a[None, :]`","`S = S * a[:, None]`","`S = S * a.mean()`","`S = S @ torch.outer(a, a)`"],`key dimension은 열이므로 열 j에 a[j]를 곱합니다. a를 열 벡터로 바꾸는 선택지는 value dimension인 행에 곱합니다.`),A(`m8-k4`,`m8-l4`,`이 함수는 무엇을 추정합니까?`,`
def f(layers, kv_heads, head_dim, tokens, bits):
    return 2 * layers * kv_heads * head_dim * tokens * bits / 8`,[`*sequence 하나의 KV cache byte 수`,`모든 attention layer의 parameter byte 수`,`Gated DeltaNet state의 byte 수`,`token 하나를 생성하는 데 필요한 연산 수`],"2는 K와 V를 뜻하고, `tokens`는 값이 context에 따라 커진다는 것을 보여 줍니다. parameter도 DeltaNet state도 token 수에 의존하지 않습니다."),A(`m8-k5`,`m8-l5`,`이 layer는 어떻게 양쪽의 context를 쓸 수 있습니까?`,`
fwd = gdn_f(x)
bwd = gdn_b(x.flip(1)).flip(1)
out = W_o(torch.cat([fwd, bwd], dim=-1))`,[`*한 recurrence는 왼쪽에서 오른쪽으로, 다른 하나는 오른쪽에서 왼쪽으로 읽는다`,`각 recurrence가 매 step sequence 전체를 처음부터 다시 읽는다`,"`flip`이 attention에서 causal mask를 제거한다","`cat`이 sequence의 길이를 두 배로 늘린다"],"각 recurrence는 자기 방향에서 causal입니다. 두 번째 flip은 출력을 원래 순서로 되돌립니다. `dim=-1`은 position이 아니라 feature를 이어 붙입니다."),A(`m8-k6`,`m8-l2`,"생성 중인 hybrid 모델에서 `x`는 (B, T, d)입니다. 두 cache에 대한 설명으로 옳은 것은 무엇입니까?",`
if kind == "attn":
    cache[i] = (torch.cat([K, k], 2), torch.cat([V, v], 2))
else:
    cache[i] = gated_delta_step(S, q, k, v, alpha, beta)[0]`,[`*첫 번째는 token마다 커지고, 두 번째는 크기를 유지한다`,`둘 다 token마다 커진다`,`둘 다 크기를 유지한다`,`첫 번째는 크기를 유지하고, 두 번째는 token마다 커진다`],`이어 붙이기는 token마다 항목을 하나씩 더합니다. recurrence는 shape이 고정된 행렬을 덮어씁니다.`)]},xt=Object.assign({"../content/m1.md":`# Attention
How a token gathers information from other tokens, one weighted average at a time.

=== m1-l1 | Attention as a soft lookup | 30
A Python dictionary does a **hard lookup**: your key matches one entry exactly, or you get nothing. Attention does a **soft lookup**. Your query is compared with every key, and you get back a blend of all the values, weighted by how well each key matched.

Three roles are involved:

- **Query (Q)**: what this token is looking for.
- **Key (K)**: what each token advertises about itself.
- **Value (V)**: what each token hands over if it is chosen.

Try it first. Turn the query and watch the weights move.

@lab attention

**Try this**

1. Point the query straight at the key for "cat". Which token still gets some weight, and why?
2. Make the query longer without turning it. The weights sharpen, even though the *direction* did not change.
3. Hide a token with its checkbox. The remaining weights still add up to 1.

## The symbols

The lab above did three small calculations. To write them down we need names. Each query, key and value is just a short row of numbers, called a **vector**.

| Symbol | What it means | In the picture below |
|---|---|---|
| $T$ | how many tokens can be read | 3 |
| $i$ | which token we are looking at | 1 = cat, 2 = sat, 3 = mat |
| $q$ | the **query**: what we are looking for | the orange row |
| $k_i$ | the **key** of token $i$: what it advertises | row $i$ of the blue grid |
| $v_i$ | the **value** of token $i$: what it hands over | row $i$ of the green grid |
| $d_k$ | how many numbers are in $q$, and in each key | 4 |
| $s_i$ | the **score** of token $i$: how well its key matches | one number per token |
| $a_i$ | the **weight** of token $i$: its share of the attention | one number per token, from 0 to 1 |
| $o$ | the **output**: the blended result | the last green row |

A small letter such as $k_i$ is one row. The capital $K$ is all the keys stacked on top of each other, which makes a **matrix**.

Three pieces of notation do the work:

- $q \\cdot k_i$ is the **dot product**: multiply the numbers in matching positions, then add them all up. It is large when the two rows point the same way.
- $\\sum_i$ means "add this up over all tokens".
- $e^{s}$ turns any number into a positive one, and larger scores grow much faster than small ones.

## The same thing as a picture

Pick a token and follow its row through the three steps. Check one of the rows by hand.

@lab equation

## The equation

Now the same three steps in symbols, for every token $i = 1 \\dots T$:

$$
\\begin{aligned}
\\text{(1)} \\quad s_i &= \\frac{q \\cdot k_i}{\\sqrt{d_k}} \\\\[6pt]
\\text{(2)} \\quad a_i &= \\frac{e^{s_i}}{\\sum_j e^{s_j}} \\\\[6pt]
\\text{(3)} \\quad o &= \\sum_i a_i v_i
\\end{aligned}
$$

1. **Score.** Compare the query with key $i$. Dividing by $\\sqrt{d_k}$ keeps the numbers from getting too big, and the next lesson shows why that matters.
2. **Normalize.** Divide the $e^{s_i}$ of this token by the total for all tokens. The letter $j$ also counts through the tokens. It needs its own name because $i$ is already in use. This step is called **softmax**.
3. **Blend.** Take the share $a_i$ of each value and add everything up.

The scores can be any real number. Softmax turns them into positive weights that sum to 1. The output is a weighted average of the values, so with a single head it can never land outside the region the values span.

## A small worked example

Take $d_k = 1$ to keep the scaling out of the way. Suppose the scores are $s = [\\ln 3, 0]$ and the values are the plain numbers $v = [10, 2]$.

- Exponentials: $[3, 1]$, total $4$.
- Weights: $[0.75, 0.25]$.
- Output: $0.75 \\cdot 10 + 0.25 \\cdot 2 = 8$.

## Why separate K from V?

What makes a token *findable* is often different from what is *useful* once found. In "the cat that chased the dogs **was** tired", the verb needs to find its subject (matched through grammatical role), and then receive information such as "singular". Separate projections let the model learn those two things independently.

<details><summary>Work it out: scores [ln 2, ln 2, 0], values [4, 8, 10]. What is the output?</summary>

Exponentials are $[2, 2, 1]$ with total $5$, so the weights are $[0.4, 0.4, 0.2]$. The output is $0.4 \\cdot 4 + 0.4 \\cdot 8 + 0.2 \\cdot 10 = 1.6 + 3.2 + 2 = 6.8$.

</details>

=== m1-l2 | Why divide by √d? | 20
The scaling factor looks like a detail, but without it large models train badly. The reason is how softmax reacts to big numbers.

@lab softmax

**Try this**

1. Leave scaling off and raise $d_k$ from 4 to 512. The distribution collapses onto one token.
2. Turn scaling on and repeat. The shape stays about the same at every size.

## Where √d comes from

Suppose the components of $q$ and $k$ are independent, with mean 0 and variance 1. Each product $q_j k_j$ then also has mean 0 and variance 1. The dot product adds up $d_k$ of them, and variances of independent terms add:

$$
\\operatorname{Var}(q \\cdot k) = d_k \\quad\\Rightarrow\\quad \\text{typical size of } q \\cdot k \\approx \\sqrt{d_k}
$$

> **In words.** The longer the query and key are, the more the scores spread out. Four times as many numbers makes a typical score twice as large.
>
> - $\\operatorname{Var}(\\cdot)$: the **variance**, the average squared distance from the mean. Its square root is the typical size.
> - $q \\cdot k$: the dot product, which is one score before scaling.
> - $d_k$: how many numbers are in $q$ and in $k$.
> - $\\Rightarrow$ means "therefore", and $\\approx$ means "is about".

At $d_k = 256$, scores are typically around $\\pm 16$. Two scores that differ by 16 get a weight ratio of $e^{16}$, about 9 million to 1. Dividing by $\\sqrt{d_k}$ brings the spread back to about 1.

## Why a collapsed softmax is a problem

The derivative of softmax is

$$
\\frac{\\partial a_i}{\\partial s_j} = a_i(\\delta_{ij} - a_j)
$$

> **In words.** This tells you how much weight $i$ moves when you nudge score $j$ a little.
>
> - $\\frac{\\partial a_i}{\\partial s_j}$: the change in $a_i$ for a tiny change in $s_j$, with everything else fixed.
> - $a_i, a_j$: the attention weights of tokens $i$ and $j$.
> - $\\delta_{ij}$: 1 if $i$ and $j$ are the same token, otherwise 0.
> - Example with weights $[0.7, 0.3]$: raising the first score moves the first weight up at a rate of $0.7 \\cdot (1 - 0.7) = 0.21$, and the second one down at the same rate.

If one weight is almost 1 and the rest almost 0, every one of these entries is almost 0. The layer is confidently wrong or confidently right, but either way little gradient passes back through the weights. It is hard for the model to change its mind.

This is a statement about *initialization*. A trained model can still learn very sharp attention where that helps, because it can grow the norms of its projections.

## Temperature is the same knob

Dividing scores by a constant $\\tau$ is called **temperature**. Large $\\tau$ flattens the distribution and small $\\tau$ sharpens it. The $\\sqrt{d_k}$ factor is a temperature chosen so that model width does not change the starting sharpness.

<details><summary>Work it out: with unit-variance components and d = 64, what is the standard deviation of the score before and after scaling?</summary>

Before: $\\sqrt{64} = 8$. After dividing by $\\sqrt{64} = 8$: exactly $1$.

</details>

<details><summary>Work it out: what are the softmax gradients when the weights are [0.5, 0.5] and when they are [0.99, 0.01]?</summary>

$\\partial a_1 / \\partial s_1 = a_1(1 - a_1)$. That is $0.25$ in the first case and $0.0099$ in the second, about 25 times smaller.

</details>

=== m1-l3 | Self-attention in matrices and code | 30
In **self-attention**, queries, keys and values all come from the same sequence. Every token asks its own question, and all the questions are answered at once with matrix products.

Start with $X$ of shape $(T, d)$: one row per token.

$$
Q = XW_Q, \\quad K = XW_K, \\quad V = XW_V, \\qquad \\text{Attn}(X) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V
$$

> @shapes $X$ 4x5 x@r2 | T \\times d ; × ; $W_Q$ 5x3 q | d \\times d_k ; = ; $Q$ 4x3 q@r2 | T \\times d_k
> @shapes $Q$ 4x3 q@r2 | T \\times d_k ; × ; $K^\\top$ 3x4 k | d_k \\times T ; = ; $QK^\\top$ 4x4 s@r2 | T \\times T
> @shapes $A$ 4x4 s@r2 | T \\times T ; × ; $V$ 4x2 v | T \\times d_v ; = ; $\\text{Attn}(X)$ 4x2 v@r2 | T \\times d_v
>
> **In words.** These are the three steps of lesson 1, done for every token at once. The dark row is one token: its query, its scores, its weights and its output.
>
> - $X$: the input, one row of $d$ numbers for each of the $T$ tokens.
> - $W_Q, W_K, W_V$: learned matrices that turn each token's row into its query, key and value.
> - $Q, K, V$: all queries, keys and values, one row per token.
> - $K^\\top$: $K$ turned on its side (the **transpose**), so that each key becomes a column. One row of $Q$ times one column of $K^\\top$ is one dot product.
> - $A$: the attention weights. This is $QK^\\top$ divided by $\\sqrt{d_k}$, with a softmax over each row.

Follow the shapes, because most attention bugs are shape bugs:

| Step | Shape |
|---|---|
| $Q, K$ | $(T, d_k)$ |
| $QK^\\top$ | $(T, T)$: row = who is asking, column = who is being read |
| softmax | over each **row**, so each row sums to 1 |
| $AV$ | $(T, T)(T, d_v) = (T, d_v)$ |

@lab shapes

## In PyTorch

\`\`\`python
import math, torch
import torch.nn.functional as F

def self_attention(x, W_q, W_k, W_v):
    # x: (B, T, d)
    q, k, v = W_q(x), W_k(x), W_v(x)
    scores = q @ k.transpose(-2, -1) / math.sqrt(k.size(-1))  # (B, T, T)
    weights = scores.softmax(dim=-1)                          # each row sums to 1
    return weights @ v                                        # (B, T, d_v)
\`\`\`

Three lines carry the usual mistakes:

- \`transpose(-2, -1)\` swaps the last two axes only. Using \`.T\` on a batched tensor also flips the batch axis.
- \`softmax(dim=-1)\` normalizes over keys. With \`dim=-2\`, each *key's* weights would sum to 1 across queries, which is a different operation. The code runs either way.
- Scale by the size of \`k\`, not by the model width.

In production code, prefer \`F.scaled_dot_product_attention(q, k, v)\`. It computes the same thing with faster, memory-saving kernels.

## The attention matrix is data-dependent

A linear layer mixes with fixed weights: the same matrix for every input. Attention builds its mixing matrix *from the input*. The only learned parameters are the projections, and there are none tied to sequence length. That is why one set of weights can process 10 tokens or 10,000.

<details><summary>Work it out: B = 8, T = 100, d_k = 64. How many numbers are in the score tensor?</summary>

The shape is $(8, 100, 100)$, so $80{,}000$. Note that $d_k$ does not appear: it is summed away by the dot product.

</details>

=== m1-l4 | Masks: controlling who can see whom | 20
Sometimes a token must not read another token. The rule is simple: set that score to $-\\infty$ **before** softmax. Since $e^{-\\infty} = 0$, the forbidden token gets exactly zero weight and the rest still sum to 1.

@lab visibility

**Try this**

1. Select **Causal** and click the third output. Which inputs can affect it?
2. Switch to **Bidirectional**. This one switch is the main difference between a GPT-style and a BERT-style attention layer.

## Two masks you will meet everywhere

**Causal mask.** Token $t$ may read tokens $1 \\dots t$. Language models need this because they are trained to predict the next token at every position at once. Without the mask, position $t$ could simply copy the answer from position $t+1$.

**Padding mask.** Sequences in a batch have different lengths, so short ones are padded. Padding carries no meaning and must not be read.

\`\`\`python
T = scores.size(-1)
allowed = torch.ones(T, T, dtype=torch.bool, device=scores.device).tril()
scores = scores.masked_fill(~allowed, float("-inf"))
weights = scores.softmax(dim=-1)
\`\`\`

## Why not zero the weights afterwards?

If you multiply the weights by a 0/1 mask *after* softmax, the rows no longer sum to 1. Worse, the forbidden scores have already influenced the denominator, so information has leaked.

One more trap: if **every** entry in a row is masked, softmax computes $0/0$ and returns NaN. This happens in practice when a row belongs to a padding token that may see nothing.

<details><summary>Work it out: how many allowed (query, key) pairs does a causal mask leave for T = 6?</summary>

Row $t$ allows $t$ entries, so $1 + 2 + \\dots + 6 = \\frac{6 \\cdot 7}{2} = 21$ out of $36$.

</details>

=== m1-l5 | Many heads, and what they cost | 25
One softmax gives one weighted average. But a token often needs several things at once: its subject, the previous word, a matching bracket. **Multi-head attention** runs $h$ smaller attentions side by side, each with its own projections.

$$
d_{\\text{head}} = \\frac{d}{h}, \\qquad \\text{MHA}(X) = \\operatorname{Concat}(o_1, \\dots, o_h)\\,W_O
$$

> @shapes $o_1$ 4x2 q | T \\times d_{\\text{head}} ; , ; $o_2$ 4x2 k | T \\times d_{\\text{head}} ; = ; $\\operatorname{Concat}$ 4x4 x | T \\times d
> @shapes $\\operatorname{Concat}$ 4x4 x | T \\times d ; × ; $W_O$ 4x4 s | d \\times d ; = ; $\\text{MHA}(X)$ 4x4 v | T \\times d
>
> **In words.** Split the width into equal parts, let each head do attention in its own part, put the results side by side, and mix them. The picture has $h = 2$ heads.
>
> - $d$: the model width, the length of each token's row.
> - $h$: the number of heads.
> - $d_{\\text{head}}$: the length of the queries, keys and values inside one head.
> - $o_1, \\dots, o_h$: the outputs of the heads.
> - $\\operatorname{Concat}$: placing them next to each other, column by column.
> - $W_O$: a learned matrix that mixes the heads.

Each head works in a smaller space, so the total work is about the same as one full-width head. The final $W_O$ matters: concatenation only places head outputs next to each other, and $W_O$ lets them mix.

\`\`\`python
B, T, d = x.shape
q = W_q(x).view(B, T, h, d // h).transpose(1, 2)  # (B, h, T, d_head)
k = W_k(x).view(B, T, h, d // h).transpose(1, 2)
v = W_v(x).view(B, T, h, d // h).transpose(1, 2)
o = F.scaled_dot_product_attention(q, k, v, is_causal=True)
o = W_o(o.transpose(1, 2).reshape(B, T, d))
\`\`\`

The \`transpose\` puts \`h\` beside the batch axis so that each head attends independently. Calling \`.view(B, h, T, d // h)\` directly has the right shape, but it scrambles tokens and features together.

## Parameters

With no biases and $d_k = d_v = d/h$, the four matrices $W_Q, W_K, W_V, W_O$ are each $d \\times d$:

$$
\\text{params} = 4d^2
$$

> @shapes $W_Q$ 4x4 q | d \\times d ; , ; $W_K$ 4x4 k | d \\times d ; , ; $W_V$ 4x4 v | d \\times d ; , ; $W_O$ 4x4 s | d \\times d
>
> **In words.** Four square grids, with $d$ rows and as many columns.
>
> - $\\text{params}$: how many learned numbers the layer has.
> - $d$: the model width. Doubling it makes the count four times larger.

The number of heads does not appear. Splitting into more heads is free in parameters.

## Compute and memory

| | Cost for one layer |
|---|---|
| Score matrix, compute | $O(T^2 d)$ |
| Attention weights, memory if stored | $O(h T^2)$ |
| Projections | $O(T d^2)$ |

Doubling the context **quadruples** the attention compute. Memory-efficient kernels such as FlashAttention avoid storing the $T \\times T$ matrix, but the compute is still quadratic. Module 4 shows what you must give up to remove that square.

<details><summary>Work it out: d = 512, h = 8. How many parameters, and what is the head size?</summary>

$4 \\cdot 512^2 = 1{,}048{,}576$ parameters. Each head has $512/8 = 64$ dimensions.

</details>

<details><summary>Explain it: a colleague says "attention weights show why the model made its decision". What would you say?</summary>

Weights show where one head in one layer read from. They do not show what was in the value vectors, how later layers used the result, or what the residual path carried around the layer. They are a useful clue but not a full explanation.

</details>
`,"../content/m2.md":`# Transformer encoder and decoder
How attention becomes a full model, and how the mask decides what the model is for.

=== m2-l1 | The transformer block | 25
Attention moves information **between** tokens. A feed-forward network processes information **within** each token. A transformer block does one, then the other, and a model is a stack of these blocks.

$$
x \\leftarrow x + \\text{Attn}(\\text{Norm}(x)), \\qquad x \\leftarrow x + \\text{FFN}(\\text{Norm}(x))
$$

> @shapes $x$ 4x5 x | T \\times d ; + ; $\\text{Attn}(\\text{Norm}(x))$ 4x5 v | T \\times d ; = ; $x$ 4x5 x | T \\times d
>
> **In words.** The new $x$ is the old $x$ plus whatever the sublayer worked out. This happens twice: once for attention, once for the feed-forward network.
>
> - $x$: one row of $d$ numbers per token. Its shape never changes, so results can always be added to it.
> - $\\leftarrow$: "becomes". Replace the left side with the right side.
> - $\\text{Norm}$: brings each row to a standard size.
> - $\\text{Attn}$ and $\\text{FFN}$: attention and the feed-forward network.

A useful picture is a **conveyor belt**. The vector $x$ for each token rides along the belt (the *residual stream*). Every sublayer reads the belt, computes something, and *adds* its result back. Nothing is replaced unless a layer learns to cancel it.

## Why each piece is there

**Residual connection.** The derivative of $x + f(x)$ is $1 + f'(x)$. The 1 gives gradients a direct route through dozens of layers.

**Normalization.** Keeps vector sizes under control. LayerNorm works on each token separately, over its features, so it does not depend on the batch or on other tokens. Many recent models use RMSNorm, which skips subtracting the mean:

$$
\\text{RMSNorm}(x) = g \\odot \\frac{x}{\\sqrt{\\frac{1}{d}\\sum_i x_i^2}}
$$

> **In words.** Divide every number in the vector by the vector's typical size, then let a learned gain stretch each position again.
>
> - $x_i$: the $i$-th number in one token's vector. Here $i$ counts features, not tokens.
> - $\\sqrt{\\frac{1}{d}\\sum_i x_i^2}$: the **root mean square**. Square the $d$ numbers, average them, take the square root.
> - $g$: the learned gains, one per feature.
> - $\\odot$: multiply position by position, with no adding up.
> - Example with $x = (3, 4)$ and all gains 1: the root mean square is $\\sqrt{(9 + 16)/2} \\approx 3.54$, so the result is about $(0.85, 1.13)$.

**Feed-forward network.** The same small MLP is applied to every token separately. The classic form widens to $4d$ and comes back:

$$
\\text{FFN}(x) = W_2\\,\\sigma(W_1 x), \\qquad \\text{params} \\approx 2 \\cdot d \\cdot 4d = 8d^2
$$

> @shapes $W_1$ 8x2 s | 4d \\times d ; × ; $x$ 2x1 x | d \\times 1 ; = ; $W_1 x$ 8x1 x | 4d \\times 1
> @shapes $W_2$ 2x8 s | d \\times 4d ; × ; $\\sigma(W_1 x)$ 8x1 x | 4d \\times 1 ; = ; $\\text{FFN}(x)$ 2x1 v | d \\times 1
>
> **In words.** Stretch the vector to four times its length, bend it with a nonlinear function, and squeeze it back.
>
> - $x$: one token's vector, written here as a column of $d$ numbers.
> - $W_1, W_2$: two learned matrices. Each has $d \\cdot 4d$ numbers, which is where the count comes from.
> - $\\sigma$: a simple nonlinear function such as ReLU or GELU, applied to each number on its own.

Compare that with $4d^2$ for attention: in a classic block, about two thirds of the parameters are in the FFN.

## Pre-norm and post-norm

The 2017 transformer normalized *after* the addition: $\\text{Norm}(x + f(x))$. Most later language models normalize the *input* of each sublayer instead, as in the equations above. In pre-norm, the belt itself is never normalized between blocks, which leaves the direct gradient route intact and makes deep stacks easier to train.

\`\`\`python
class Block(nn.Module):
    def forward(self, x):
        x = x + self.attn(self.norm1(x))
        x = x + self.ffn(self.norm2(x))
        return x
\`\`\`

<details><summary>Work it out: d = 1024, classic FFN with 4x expansion, no biases. Parameters in one block, ignoring norms?</summary>

Attention: $4 \\cdot 1024^2 = 4{,}194{,}304$. FFN: $8 \\cdot 1024^2 = 8{,}388{,}608$. Total: $12d^2 = 12{,}582{,}912$.

</details>

=== m2-l2 | Encoders: reading everything at once | 20
An **encoder** uses bidirectional self-attention: every token sees the whole input. Its output is one context-aware vector per token.

@lab visibility

Consider "The **bank** of the river". The word that settles the meaning, "river", comes *after* "bank". A bidirectional layer can use it immediately. A causal layer at the position of "bank" cannot.

## How encoders are trained

You cannot train a bidirectional model on plain next-token prediction, because each token already sees its answer. BERT's solution was **masked language modeling**: hide some of the input tokens and predict them from both sides.

> The capital of [MASK] is Paris. → France

The model learns from the hidden positions, so only a fraction of the tokens (15% in BERT) give a training signal on each pass. A causal model gets a prediction at every position.

## What encoders are good for

- Classification, tagging and extraction.
- Embeddings for search, usually by pooling the token vectors into one.
- Any task where the full input is available before you answer.

## What they cannot do directly

An encoder has no natural way to generate text left to right. Each new token would change every earlier representation, since earlier tokens can see it, so nothing could be reused between steps.

<details><summary>Explain it: why does an encoder embedding of "bank" differ between two sentences, while a word2vec embedding does not?</summary>

word2vec stores one fixed vector per word. In an encoder, the vector for "bank" is updated by attention over the other words in *this* sentence, so its final value depends on context.

</details>

=== m2-l3 | Decoders: predicting what comes next | 25
A **decoder-only** model uses the causal mask, so position $t$ depends only on tokens $1 \\dots t$. That makes its output at $t$ a legitimate prediction of token $t+1$. GPT-style models are of this kind.

## One pass, many training examples

For the sequence "the cat sat down", a single forward pass yields a prediction at every position:

| Position sees | Must predict |
|---|---|
| the | cat |
| the cat | sat |
| the cat sat | down |

During training, the true earlier tokens are always supplied, even when the model would have predicted something else. This is called **teacher forcing**, and it is why training runs in parallel over positions while generation cannot.

The loss is the average cross-entropy over positions:

$$
\\mathcal{L} = -\\frac{1}{T-1}\\sum_{t=1}^{T-1} \\log p(x_{t+1} \\mid x_{1..t})
$$

> **In words.** At every position, look at the probability the model gave to the token that really came next. Take minus its log, then average over the positions.
>
> - $\\mathcal{L}$: the **loss**, one number that training tries to make small.
> - $T$: the number of tokens. The last one has nothing after it, so there are $T-1$ predictions.
> - $x_{1..t}$: the tokens the model has seen so far, and $x_{t+1}$: the token that really comes next.
> - $p(\\cdot \\mid \\cdot)$: the probability of what is left of the bar, given what is right of it.
> - $-\\log p$: the penalty. It is 0 for $p = 1$, about 0.69 for $p = 0.5$ and about 4.6 for $p = 0.01$.

**Perplexity** is $e^{\\mathcal{L}}$. A perplexity of 8 means the model is, on average, as uncertain as if it were choosing among 8 equally likely tokens.

## The off-by-one that everyone meets

\`\`\`python
logits = model(tokens)            # (B, T, vocab)
loss = F.cross_entropy(
    logits[:, :-1].reshape(-1, vocab),   # predictions made at positions 0..T-2
    tokens[:, 1:].reshape(-1),           # the tokens that followed
)
\`\`\`

If you forget the shift, the model is asked to predict the token it is currently looking at. The loss falls quickly to near zero and the model has learned nothing useful. **A loss that is too good is a symptom.** The same symptom appears when the causal mask is missing.

## From vector to token

The final vector for a position goes through one last norm and a linear map to vocabulary size. Softmax makes it a distribution, from which you take the top token or sample. Many models reuse the input embedding matrix for this map (*weight tying*), which saves $|V| \\cdot d$ parameters.

<details><summary>Work it out: a model assigns probabilities 1/2, 1/4 and 1/8 to the three correct next tokens. What is the perplexity?</summary>

The mean negative log is $\\frac{\\ln 2 + \\ln 4 + \\ln 8}{3} = \\frac{6 \\ln 2}{3} = 2\\ln 2$. Perplexity is $e^{2 \\ln 2} = 4$.

</details>

=== m2-l4 | Cross-attention and choosing an architecture | 25
The original transformer was built for translation and used both halves. The **encoder** reads the source sentence. The **decoder** writes the translation, and looks at the encoder's output through **cross-attention**.

In cross-attention the roles split between two sequences:

$$
Q = X_{\\text{dec}}W_Q, \\qquad K = X_{\\text{enc}}W_K, \\qquad V = X_{\\text{enc}}W_V
$$

> @shapes $Q$ 3x3 q@r2 | T \\times d_k ; × ; $K^\\top$ 3x5 k | d_k \\times S ; = ; $QK^\\top$ 3x5 s@r2 | T \\times S
>
> **In words.** It is ordinary attention, except that the questions come from one sequence and the answers from another.
>
> - $X_{\\text{dec}}$: the decoder's token vectors, one row for each of the $T$ target tokens.
> - $X_{\\text{enc}}$: the encoder's output, one row for each of the $S$ source tokens.
> - $W_Q, W_K, W_V$: learned matrices, with the same roles as in self-attention.
> - The dark row belongs to one target token. It has one score for every source token.

The decoder asks and the encoder answers. If the target has $T$ tokens and the source has $S$, the score matrix is $T \\times S$: a rectangle, with no causal mask, because the whole source is already known. Padding in the source is still masked.

An original decoder block therefore has three sublayers: causal self-attention, cross-attention, then the FFN.

Select **Cross** in the lab to see this pattern.

@lab visibility

## Three families

| | Encoder-only | Decoder-only | Encoder–decoder |
|---|---|---|---|
| Self-attention | bidirectional | causal | both, one in each half |
| Cross-attention | no | no | yes |
| Typical training | masked tokens | next token | source → target |
| Examples | BERT | GPT, Llama | original Transformer, T5, Whisper |
| Natural fit | embeddings, labeling | open-ended generation | translation, speech to text |

## Why decoder-only became the default for LLMs

A decoder-only model can imitate the others: put the source in the prompt and continue it. One simple training objective covers every task, every token gives a training signal, and the prompt's cache can be reused. The cost is that prompt tokens are read causally, so early prompt tokens never see later ones.

Encoder–decoder models still make sense when input and output are clearly different things, such as audio in and text out, or when one input is read once and queried many times.

<details><summary>Work it out: source of 30 tokens, target of 12, 8 heads. What is the shape of the cross-attention weights for one example?</summary>

$(8, 12, 30)$: heads, queries from the decoder, keys from the encoder. Each of the 12 rows sums to 1 over the 30 source tokens.

</details>

<details><summary>Choose: you must label each amino acid in a protein as buried or exposed. Which family?</summary>

Encoder-only. The full sequence is available, one label is needed per position, and the residues on both sides matter.

</details>

=== m2-l5 | Generation and the KV cache | 30
Generation is a loop: predict a token, append it, run again. Done naively, step $t$ re-processes all $t$ earlier tokens, although causal masking guarantees that their keys and values *have not changed*.

The **KV cache** stores them. Each step computes Q, K and V for the new token only, appends its K and V to the cache, and attends over everything stored.

@lab kvcache

## What the cache saves, and what it does not

| | No cache | With cache |
|---|---|---|
| Tokens processed at step $t$ | $t$ | $1$ |
| Tokens processed over $T$ steps | $\\frac{T(T+1)}{2}$ | $T$ |
| Keys read at step $t$ | $t$ per query | $t$ |

Each step still reads the whole cache, so per-token cost keeps growing with context. The cache removes *repeated* work, not the quadratic total.

## Memory is the new problem

$$
\\text{bytes} = 2 \\times L \\times h_{kv} \\times d_{head} \\times T \\times B \\times \\text{bytes per value}
$$

> @shapes $K$ 5x3 k | T \\times d_{head} ; , ; $V$ 5x3 v | T \\times d_{head}
>
> **In words.** Count every number that has to be kept, then multiply by the size of one number. The picture shows what one KV head stores for one sequence: one new row in each grid per token.
>
> - $L$: the number of layers. Each one has its own cache.
> - $h_{kv}$: the number of key-value heads in a layer.
> - $d_{head}$: how many numbers are in one key or one value.
> - $T$: the number of tokens stored so far.
> - $B$: the batch size, the number of sequences handled at the same time.
> - Bytes per value: 2 for 16-bit numbers, 1 for 8-bit.

The leading 2 is for K and V. Take 32 layers, 32 heads of size 128, 16-bit values and 8,192 tokens:

$$
2 \\cdot 32 \\cdot 32 \\cdot 128 \\cdot 8192 \\cdot 2 = 4{,}294{,}967{,}296 \\text{ bytes} = 4 \\text{ GiB}
$$

> **In words.** The same formula with numbers in it, in the same order.
>
> - $2 \\cdot 32 \\cdot 32$: K and V, for 32 layers with 32 heads each.
> - $128 \\cdot 8192$: 128 numbers per token, for 8,192 tokens.
> - The last $2$: two bytes per number. The batch size is 1, so it is left out.
> - One GiB is $1024^3$ bytes, about $1.07 \\cdot 10^9$.

That is for **one** conversation.

## Sharing keys and values

The factor $h_{kv}$ can be reduced without touching the query heads:

- **Multi-head (MHA)**: each query head has its own K and V head.
- **Grouped-query (GQA)**: groups of query heads share one K and V head.
- **Multi-query (MQA)**: all query heads share a single K and V head.

With 32 query heads and 8 KV heads, the cache above falls from 4 GiB to 1 GiB. Quality usually drops a little with MQA and very little with GQA, so GQA is common in recent models.

Two ideas later in this course attack the same formula from other directions: linear attention removes $T$ (modules 4 and 5), and quantization shrinks the bytes per value (module 7).

<details><summary>Explain it: why can an encoder not use a KV cache while it reads its input?</summary>

With bidirectional attention, every new token changes the representation of all earlier tokens, so their K and V in later layers change too. The cache depends on the past being frozen, which is exactly what the causal mask guarantees.

</details>
`,"../content/m3.md":`# Rotary position embeddings (RoPE)
How turning vectors by an angle tells attention how far apart two tokens are.

=== m3-l1 | Attention does not know about order | 20
Look at the attention equation again. Position appears nowhere in it. If you shuffle the input tokens, a bidirectional self-attention layer gives the same outputs, shuffled the same way. This property is **permutation equivariance**:

$$
\\text{Attn}(PX) = P\\,\\text{Attn}(X)
$$

> @shapes $P$ 3x3 s@perm | T \\times T ; × ; $X$ 3x4 x@r2 | T \\times d ; = ; $PX$ 3x4 x@r1 | T \\times d
>
> **In words.** Shuffle the tokens and then apply attention, or apply attention and then shuffle the results: you get the same thing.
>
> - $X$: the input, one row per token.
> - $P$: a **permutation matrix**. Each row and each column has a single 1 (dark) and zeros elsewhere. Multiplying by it only changes the order of the rows.
> - $PX$: the same rows in a new order. In the picture, row 2 has moved to the top.

To such a layer, "dog bites man" and "man bites dog" are the same bag of words. A causal mask leaks some order, because later tokens see more, but on its own that is a weak signal.

## First answer: add a position vector

The original transformer added a vector $p_t$ to each token embedding:

$$
x_t \\leftarrow x_t + p_t
$$

> @shapes $x_t$ 1x5 x | 1 \\times d ; + ; $p_t$ 1x5 q | 1 \\times d ; = ; $x_t$ 1x5 x | 1 \\times d
>
> **In words.** Add the vector for the position to the vector for the token, number by number.
>
> - $x_t$: the embedding of the token at position $t$. It says *what* the token is.
> - $p_t$: a vector of the same length that depends only on $t$. It says *where* the token is.

It used sines and cosines at different speeds. GPT-2 and BERT learned one vector per position. Both have weaknesses:

- **Content and position share one vector.** The model has to spend capacity to keep them apart.
- **Learned tables end.** A model trained with 1,024 position vectors has no vector for position 1,025.
- **Relative distance is indirect.** Expanding $(x_m + p_m)^\\top W (x_n + p_n)$ gives four terms, and none of them is automatically a function of $m - n$.

## What we actually want

Language mostly cares about **relative** position. "The adjective just before this noun" should mean the same thing at position 5 and at position 5,000. So we want the attention score to be:

$$
\\text{score}(m, n) = f(\\text{content}_m, \\text{content}_n, \\; m - n)
$$

> **In words.** The score may depend on what the two tokens are and on how far apart they are, but not on where in the text they stand.
>
> - $m$: the position of the token that asks (the query).
> - $n$: the position of the token that is read (the key).
> - $\\text{content}_m, \\text{content}_n$: what the two tokens are.
> - $m - n$: the distance between them.
> - $f$: some function. The point is only what goes into it.

We also want it to need no extra parameters, and to work with ordinary dot-product attention so that existing fast kernels still apply. RoPE delivers all of this with one geometric trick.

<details><summary>Work it out: with no position information and no mask, how does the output for "bites" differ between "dog bites man" and "man bites dog"?</summary>

It does not differ. The query from "bites" sees the same set of keys and values, and a weighted sum ignores order. The two outputs are identical.

</details>

=== m3-l2 | Rotation: position as an angle | 30
Here is the idea in one sentence: **rotate each query and key by an angle proportional to its position**. A dot product depends on the angle *between* two vectors. If both are rotated, only the *difference* of the rotations matters.

@lab ropeRotate

**Try this**

1. Note the score, then press **Shift both** a few times. Both arrows turn and the score does not move.
2. Change only $n$. Now the gap changes, and so does the score.

## The two-dimensional case

Rotation by angle $\\phi$ is the matrix

$$
R(\\phi) = \\begin{pmatrix} \\cos\\phi & -\\sin\\phi \\\\ \\sin\\phi & \\cos\\phi \\end{pmatrix}
$$

> **In words.** Multiplying a pair of numbers by this matrix turns the arrow anticlockwise by the angle $\\phi$. Its length stays the same.
>
> - $\\phi$: the angle, the Greek letter "phi".
> - $\\cos\\phi, \\sin\\phi$: where the arrow $(1, 0)$ ends up after the turn. This is the first column.
> - The second column is where the arrow $(0, 1)$ ends up.
> - Example: for $\\phi = 90°$, the arrow $(1, 0)$ turns into $(0, 1)$.

Rotate the query at position $m$ by $m\\theta$ and the key at position $n$ by $n\\theta$:

$$
(R(m\\theta)\\,q)^\\top (R(n\\theta)\\,k) = q^\\top R(m\\theta)^\\top R(n\\theta)\\, k = q^\\top R\\big((n-m)\\theta\\big)\\, k
$$

> @shapes $q^\\top$ 1x2 q | 1 \\times 2 ; × ; $R\\big((n-m)\\theta\\big)$ 2x2 s | 2 \\times 2 ; × ; $k$ 2x1 k | 2 \\times 1 ; = ; $\\text{score}$ 1x1 s | 1 \\times 1
>
> **In words.** Turning both vectors by their own positions gives the same score as turning only the key, by the gap between the positions.
>
> - $q, k$: the query and the key, here with two numbers each.
> - $q^\\top k$: another way to write the dot product $q \\cdot k$, as a row times a column.
> - $m, n$: the positions of the query and the key.
> - $\\theta$: how far a vector turns per position, the Greek letter "theta".

Two facts do the work: the transpose of a rotation is the rotation backwards, and rotations add their angles. Position $m$ and position $n$ disappear, leaving only $n - m$.

## Worked example

Let $q = k = (1, 0)$ and $\\theta = 30°$. For positions $m = 5$ and $n = 7$:

- $q$ turns by $150°$ and $k$ by $210°$.
- The angle between them is $60°$, so the score is $\\cos 60° = 0.5$.

At positions 105 and 107 the score is again $0.5$.

## Three properties worth remembering

- **Rotation preserves length.** $\\lVert R q \\rVert = \\lVert q \\rVert$, so RoPE does not change how "loud" a token is.
- **Values are not rotated.** RoPE changes *who attends to whom*, not the content that is passed along.
- **There is nothing to learn.** The angles are fixed by a formula.

<details><summary>Work it out: q = k = (1, 0), θ = 0.5 rad, positions m = 2 and n = 6. Score?</summary>

The gap is $4$, so the angle is $4 \\cdot 0.5 = 2$ rad and the score is $\\cos 2 \\approx -0.416$. The tokens have identical content, but at this distance this pair of dimensions *discourages* attention.

</details>

=== m3-l3 | Many clocks at different speeds | 25
A single rotation has a problem: it wraps around. With $\\theta = 30°$, a gap of 12 tokens looks the same as a gap of 0. The fix is the one a clock uses. The second hand is precise but repeats every minute; the hour hand is coarse but covers half a day. Together they are unambiguous over a long range.

RoPE splits a head of size $d$ into $d/2$ pairs and turns each pair at its own speed:

$$
\\theta_i = \\text{base}^{-2i/d}, \\qquad i = 0, 1, \\dots, \\tfrac{d}{2} - 1
$$

> @shapes $q$ 1x8 q@pairs | 1 \\times d
>
> **In words.** Cut the vector into pairs of numbers, as in the picture. Every pair gets its own speed, and each one is slower than the pair before it.
>
> - $d$: the size of the head, so there are $d/2$ pairs.
> - $i$: which pair, counted from 0. Here it does not count tokens.
> - $\\theta_i$: the angle that pair $i$ turns for each token, in radians.
> - $\\text{base}^{-2i/d}$: a negative power means "one divided by", so it is $1/\\text{base}^{2i/d}$.
> - Example with $d = 4$ and base 10,000: $\\theta_0 = 1$ and $\\theta_1 = 0.01$.

The usual base is 10,000. Pair 0 turns by 1 radian per token. The last pair turns by about $1/10{,}000$ radian per token.

@lab ropeFreq

**Try this**

1. In the heatmap, compare the top rows (fast pairs) with the bottom rows (slow pairs).
2. Raise the base. The slow pairs become slower still, so more of the rows barely change over this window.

## The full score

Because each pair contributes separately, the total is a sum of the 2D result:

$$
\\text{score}(m,n) = \\sum_{i=0}^{d/2-1} q_{(i)}^\\top R\\big((n-m)\\theta_i\\big)\\,k_{(i)}
$$

> **In words.** Work out the two-dimensional score for each pair on its own, then add up the results.
>
> - $q_{(i)}, k_{(i)}$: the two numbers that belong to pair $i$ in the query and in the key.
> - $n - m$: the gap between the two tokens.
> - $R\\big((n-m)\\theta_i\\big)$: the rotation by that gap, at the speed of pair $i$.
> - $\\sum_{i=0}^{d/2-1}$: add up over all the pairs, from the first to the last.

For identical $q$ and $k$ with equal energy in each pair, this is proportional to $\\sum_i \\cos((n-m)\\theta_i)$. The sum is largest at gap 0 and falls off with distance, unevenly, because the fast pairs drift out of step with each other. This gives a mild built-in preference for nearby tokens. The model can use or override it, since it learns what to put in each pair.

## Wavelength

The **wavelength** of a pair is the number of tokens for a full turn:

$$
\\lambda_i = \\frac{2\\pi}{\\theta_i} = 2\\pi \\cdot \\text{base}^{2i/d}
$$

> **In words.** A full turn, divided by the turn made for each token, is the number of tokens it takes to come back round.
>
> - $\\lambda_i$: the wavelength of pair $i$ in tokens, the Greek letter "lambda".
> - $2\\pi$: a full turn in radians, about 6.28.
> - $\\theta_i$: the angle that pair $i$ turns for each token.

Pair 0 repeats every 6.28 tokens. With base 10,000 the slowest pairs approach $2\\pi \\cdot 10{,}000 \\approx 62{,}832$ tokens.

<details><summary>Work it out: d = 8, base = 10,000. What are the four θ values?</summary>

Exponents are $0, -\\tfrac{1}{4}, -\\tfrac{1}{2}, -\\tfrac{3}{4}$, so $\\theta = 1, 0.1, 0.01, 0.001$.

</details>

=== m3-l4 | RoPE in code | 25
No rotation matrix is built in practice. For each pair, write the rotation out by hand:

$$
\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} x_1\\cos\\phi - x_2\\sin\\phi \\\\ x_1\\sin\\phi + x_2\\cos\\phi \\end{pmatrix}
$$

> **In words.** Each new number is a mix of both old numbers. The rotation matrix has simply been multiplied out.
>
> - $x_1, x_2$: the two numbers of one pair before the turn.
> - $x_1', x_2'$: the same pair after the turn. The small mark means "new".
> - $\\phi$: the angle, which is the token's position times the speed of this pair.
> - Example: for $\\phi = 90°$, the pair $(x_1, x_2)$ becomes $(-x_2, x_1)$.

\`\`\`python
def rope_cache(T, d_head, base=10000.0, start=0):
    inv_freq = base ** (-torch.arange(0, d_head, 2).float() / d_head)  # (d_head/2,)
    pos = torch.arange(start, start + T).float()
    angles = torch.outer(pos, inv_freq)                                # (T, d_head/2)
    return angles.cos(), angles.sin()

def apply_rope(x, cos, sin):
    # x: (B, h, T, d_head)
    x1, x2 = x[..., 0::2], x[..., 1::2]
    out = torch.stack((x1 * cos - x2 * sin,
                       x1 * sin + x2 * cos), dim=-1)
    return out.flatten(-2)

q, k = apply_rope(q, cos, sin), apply_rope(k, cos, sin)   # not v
\`\`\`

## Where it goes

RoPE is applied to Q and K **inside every attention layer**, after the split into heads. This differs from additive embeddings, which are applied once at the bottom of the model. The residual stream itself never contains rotated vectors.

## Mistakes that run without an error

- **Wrong position during generation.** With a KV cache, the new token is at position $t$, not 0. If you build the angles for a length-1 sequence starting at 0, every generated token claims to be at the start. Training looks fine, and generation falls apart.
- **Rotating V.** The values then depend on absolute position, and the clean relative property is lost.
- **Mixed pairing conventions.** Some code pairs neighbours $(0,1), (2,3), \\dots$ and some pairs the first half with the second half, $(0, d/2), \\dots$. Both are valid RoPE. But weights trained under one convention give wrong results under the other unless the dimensions are permuted.
- **Low precision angles.** Large positions in 16-bit floats lose accuracy. Compute the angles in 32-bit.

## It fits the cache

Cached keys are stored *after* rotation. A key's angle depends only on its own position, so it never needs updating as the sequence grows. A scheme that stored the relative distance itself would need to update all entries at every step.

<details><summary>Check yourself: how would you unit-test apply_rope?</summary>

Two good tests: (1) norms are unchanged, \`apply_rope(x).norm(dim=-1) == x.norm(dim=-1)\`; (2) shifting both positions by the same amount leaves \`q @ k.T\` unchanged. Neither test needs a reference implementation.

</details>

=== m3-l5 | Stretching the context window | 25
RoPE is defined for any position, so why does a model trained on 4,096 tokens fail at 32,768? Because the slow pairs reach angles that **never occurred in training**. The formula extrapolates, but the learned weights do not.

## Three ways to stretch

**Position interpolation (PI).** Squeeze the new range into the old one. To go from 4k to 16k, divide all positions by 4:

$$
m \\rightarrow m / s, \\qquad s = \\frac{L_{\\text{new}}}{L_{\\text{train}}}
$$

> **In words.** Pretend that the tokens stand closer together than they do, so that the longest input still looks like one the model has seen.
>
> - $m$: the position of a token.
> - $s$: the stretch factor, how many times longer the new range is.
> - $L_{\\text{new}}, L_{\\text{train}}$: the length you want, and the length used in training.
> - Example: going from 4,096 to 16,384 tokens gives $s = 4$, so position 8,000 is treated as position 2,000.

Every angle is now within the trained range. The downside is that the fast pairs also slow down, so neighbouring tokens become harder to tell apart.

**Raise the base (NTK-aware scaling).** A larger base slows the slow pairs a lot and barely touches the fast ones. Pair 0 always has $\\theta_0 = \\text{base}^0 = 1$. Local precision survives, and long range is stretched.

**YaRN.** Treat pairs by wavelength: leave the fast ones alone, interpolate the slow ones fully, and blend in between. It also adjusts the attention temperature slightly. It usually needs only a short fine-tune.

@lab ropeFreq

Some models avoid the problem by training with a large base from the start. Qwen3-Next, for example, sets \`rope_theta\` to 10,000,000 and supports 262,144 tokens natively.

## Partial rotary

You do not need to rotate every dimension. With \`partial_rotary_factor = 0.25\` and a head size of 256, only 64 dimensions rotate. The other 192 carry pure content that no distance can disturb.

## Do you always need RoPE?

RoPE solves a problem of *order-blind* attention. A recurrent layer such as Gated DeltaNet processes tokens in order, so it already has a sense of position. Module 8 shows a model, Kimi Linear, that drops position encoding from its attention layers entirely for this reason.

## A warning about "supports 1M tokens"

Position encoding decides whether long inputs are *well-formed* for the model. Whether it can *use* them is an empirical question. Look for results on long-context tasks, not only for the maximum length in the config.

<details><summary>Work it out: extend from 8,192 to 32,768 tokens with position interpolation. What happens to pair 0's wavelength?</summary>

$s = 4$, so every pair turns 4 times more slowly. Pair 0's wavelength grows from $6.28$ to $25.1$ tokens, which is the loss of local precision that the other methods try to avoid.

</details>
`,"../content/m4.md":`# Linear attention: the bridge
What you gain and lose when you replace a growing cache with a fixed-size memory.

=== m4-l1 | The price of remembering everything | 20
Standard attention has perfect recall by brute force: it keeps every past key and value, and re-reads all of them for each new token. That gives two bills that grow with context length $T$:

- **Compute**: $O(T)$ per generated token and $O(T^2)$ in total.
- **Memory**: a KV cache of $O(T)$.

A recurrent network has the opposite character. It carries a state of **fixed size**, so each token costs the same whether it is the 10th or the 10-millionth. The catch is that everything worth remembering must be squeezed into that state.

@lab hybrid

Use the slider to compare how the two kinds of memory grow. The crossover is the first number to look for when someone claims that a linear model saves memory: below it, the fixed state is actually *larger* than the cache.

## The question for the next two modules

> Can a layer keep the query–key–value interface of attention, but store its past in a fixed-size state?

Yes, and the answer comes in three steps:

1. **Linear attention**: drop the softmax, and the past collapses into one matrix.
2. **Decay**: let old content fade so the matrix does not fill up.
3. **Delta rule**: replace old content instead of piling on top of it.

Gated DeltaNet is step 2 and step 3 together. This module covers steps 1 and 2.

<details><summary>Work it out: one attention layer has 8 KV heads of size 128. One linear layer stores 16 heads, each a 128 × 128 matrix. Same precision. At what context length are they equal?</summary>

Cache: $2 \\cdot 8 \\cdot 128 \\cdot T = 2048\\,T$ values. State: $16 \\cdot 128^2 = 262{,}144$ values. They are equal at $T = 128$ tokens. Beyond that, the linear layer is smaller.

</details>

=== m4-l2 | Moving the brackets | 25
Matrix multiplication is associative: $(AB)C = A(BC)$. The results are equal but the *costs* can be very different. Linear attention is built on this fact.

Without softmax, attention would be

$$
O = (QK^\\top)\\,V = Q\\,(K^\\top V)
$$

> @shapes $Q$ 5x2 q | T \\times d ; × ; $K^\\top$ 2x5 k | d \\times T ; = ; $QK^\\top$ 5x5 s | T \\times T
> @shapes $K^\\top$ 2x5 k | d \\times T ; × ; $V$ 5x2 v | T \\times d ; = ; $K^\\top V$ 2x2 m | d \\times d
>
> **In words.** Both orders give the same answer. The first builds a large table with one entry for every pair of tokens. The second builds a small one that does not grow with the text.
>
> - $O$: the outputs, one row per token.
> - $Q, K, V$: the queries, keys and values, one row per token.
> - $T$: the number of tokens, and $d$: the length of each query, key and value.
> - The brackets show which product is worked out first. The scaling by $\\sqrt{d_k}$ is left out here.

| Order | Intermediate | Cost |
|---|---|---|
| $(QK^\\top)V$ | $T \\times T$ | $O(T^2 d)$ |
| $Q(K^\\top V)$ | $d \\times d$ | $O(T d^2)$ |

The right-hand version is linear in $T$. The $T \\times T$ matrix never exists.

## Softmax is what blocks it

Softmax is applied to $QK^\\top$ entry by entry, so that matrix must be formed first, and the brackets cannot move. Linear attention replaces the softmax similarity with one that **factorizes**:

$$
\\text{sim}(q, k) = \\phi(q)^\\top \\phi(k)
$$

> **In words.** Change the query and the key separately first, then take an ordinary dot product of the results.
>
> - $\\text{sim}(q, k)$: how similar the two are. It takes the place of $e^{q \\cdot k}$ in softmax attention.
> - $\\phi(q), \\phi(k)$: the query and the key after the change. This $\\phi$ is a function, not the angle from module 3.
> - $\\phi(q)^\\top \\phi(k)$: a row times a column, which is one number.

Here $\\phi$ is a feature map applied to each vector separately. Katharopoulos et al. (2020) used $\\phi(x) = \\text{elu}(x) + 1$, which is always positive. Keeping the normalization, the output is

$$
o_t = \\frac{\\sum_{i \\le t} v_i\\,\\big(\\phi(k_i)^\\top \\phi(q_t)\\big)}{\\sum_{i \\le t} \\phi(k_i)^\\top \\phi(q_t)}
$$

> **In words.** This is still a weighted average of the values, as in lesson 1. Only the way of measuring similarity is new.
>
> - $o_t$: the output for token $t$.
> - $\\sum_{i \\le t}$: add up over token $t$ and everything before it, but nothing after it.
> - Top: each value $v_i$ times the similarity of its key to the query $q_t$.
> - Bottom: the total of those similarities, so that the weights add up to 1.

Several later models, including the DeltaNet family, drop the denominator and normalize in other ways.

## What is lost

Softmax is *sharp*: with an exponential, one good match can drown out a thousand poor ones. A plain dot product is not. A thousand poor matches with a small score each can add up to more than one good match. This is the main reason linear attention has weaker **recall**, and the next lessons make it visible.

\`\`\`python
# Bidirectional linear attention, no normalizer. q, k, v: (B, T, d)
context = k.transpose(-2, -1) @ v    # (B, d, d): size does not depend on T
out = q @ context                    # (B, T, d)
\`\`\`

<details><summary>Work it out: T = 10,000 and d = 100. Count multiplications for both bracket orders.</summary>

$(QK^\\top)V$: $2T^2d = 2 \\cdot 10^8 \\cdot 100 = 2 \\cdot 10^{10}$. $Q(K^\\top V)$: $2Td^2 = 2 \\cdot 10^4 \\cdot 10^4 = 2 \\cdot 10^8$. The second is 100 times cheaper, which is $T/d$.

</details>

=== m4-l3 | Linear attention is a recurrent memory | 30
Now make it causal. Collect the past into a matrix $S$, one token at a time. We follow the convention of the Gated DeltaNet paper: column vectors, and $S \\in \\mathbb{R}^{d_v \\times d_k}$.

$$
S_t = S_{t-1} + v_t k_t^\\top, \\qquad o_t = S_t\\, q_t
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
> @shapes $S_t$ 2x3 m | d_v \\times d_k ; × ; $q_t$ 3x1 q | d_k \\times 1 ; = ; $o_t$ 2x1 v | d_v \\times 1
>
> **In words.** To write, add a small table that links this key to this value. To read, multiply the memory by a query.
>
> - $S_t$: the memory after token $t$, and $S_{t-1}$: the memory just before it. The size never changes.
> - $v_t, k_t, q_t$: the value, key and query of token $t$, written as columns.
> - $v_t k_t^\\top$: a column times a row. Entry (row 1, column 2) is the first number of $v_t$ times the second number of $k_t$.
> - $o_t$: what the memory answers.

The **outer product** $v_t k_t^\\top$ is a matrix that means "when asked about $k_t$, answer $v_t$". Adding it to $S$ writes that association into memory. Multiplying $S$ by $q$ reads.

@lab memory:basic

**Try this**

1. Write A, B and C under orthogonal keys, then read each one. Recall is perfect.
2. Reset, choose **overlapping keys**, and repeat. Each answer now contains some of the others.
3. Write key A twice with different values. The read returns their *sum*.

## Why reading works

Expand the read after several writes:

$$
S_t\\,q = \\sum_i v_i\\,(k_i^\\top q)
$$

> **In words.** Asking the memory once is the same as asking every stored pair in turn and adding up the answers.
>
> - $S_t\\,q$: what the memory returns for the query $q$.
> - $k_i^\\top q$: one number, how well the $i$-th stored key matches the query.
> - $v_i$: the value that was stored with that key.

Every stored value comes back, weighted by how well its key matches the query. That is attention without softmax. If the keys are orthogonal unit vectors and $q = k_j$, all terms vanish except $v_j$.

## Two views of one layer

- **Parallel view** for training: compute all $T$ outputs with matrix products.
- **Recurrent view** for generation: update $S$ and read, at constant cost per token.

Both give the same numbers. A layer with both views trains efficiently on GPUs *and* generates cheaply. Keep this in mind, because the delta rule in module 5 makes the parallel view much harder to find.

## An older name

This matrix memory is also known as **fast weights**. The slow weights $W_Q, W_K, W_V$ are learned in training. $S$ is a second set of weights, written during the forward pass and different for each input sequence.

<details><summary>Work it out: k₁ = (1, 0), v₁ = 3; k₂ = (0.6, 0.8), v₂ = 5. After both writes, what does the query q = k₁ return?</summary>

$3 \\cdot (k_1 \\cdot k_1) + 5 \\cdot (k_2 \\cdot k_1) = 3 \\cdot 1 + 5 \\cdot 0.6 = 6$. The correct answer was 3. The extra 3 is **interference** from the overlapping key.

</details>

=== m4-l4 | Interference and capacity | 25
In $d_k$ dimensions there are at most $d_k$ mutually orthogonal directions. A head with $d_k = 128$ can store at most 128 associations with zero interference. After that, new keys must overlap old ones.

## How bad is the overlap?

For random unit vectors in $d$ dimensions, the dot product has mean 0 and standard deviation about $1/\\sqrt{d}$. After $n$ random writes of values with similar size, the noise on one read is a sum of $n - 1$ small random terms:

$$
\\text{noise-to-signal} \\approx \\sqrt{\\frac{n-1}{d}}
$$

> **In words.** More stored items give more noise. Longer keys give less.
>
> - Noise-to-signal: the size of the error divided by the size of the right answer. At 0.5, the error is about half as large as the answer.
> - $n$: how many items have been written. One of them is the answer, so $n - 1$ are in the way.
> - $d$: how many numbers are in a key.

With $d = 128$ and $n = 33$, that is $\\sqrt{32/128} = 0.5$. The memory fails gradually and not at a sharp limit.

## The worse problem: nothing is ever removed

Random overlap is one source of error. The second is more serious: a purely additive memory cannot *change its mind*.

> x = 3. … x = 7. … What is x?

Both values were written under the key "x". Reading returns $3 + 7 = 10$, which was never stored. In a long document, topics shift, variables change and early details stop mattering, but they stay in $S$ for good.

@lab memory:basic

There are two different remedies, and it is useful to keep them apart:

| Remedy | What it does | Selective? |
|---|---|---|
| **Decay / gating** | fades *everything* in memory by a factor | by time only |
| **Delta rule** | removes what was stored under *this key* | by key |

## Compare with softmax attention

A KV cache keeps both writes as separate entries. A query can prefer the more recent one if position information helps, and nothing gets merged. That is what the growing memory pays for.

<details><summary>Work it out: d_k = 64 and 17 random associations. Estimate the noise-to-signal ratio.</summary>

$\\sqrt{16/64} = 0.5$. The same amount of noise as in the example above, with half as many items, since the capacity is half as large.

</details>

=== m4-l5 | Forgetting on purpose: decay and gating | 25
The simplest way to make room is to let the memory fade. Multiply the state by $\\alpha \\in (0, 1)$ before each write:

$$
S_t = \\alpha\\,S_{t-1} + v_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** Shrink the whole memory a little, then write as before.
>
> - $\\alpha$: the decay, one number between 0 and 1, the Greek letter "alpha". With $\\alpha = 0.9$, 90% of everything is kept at each step.
> - $S_{t-1}, S_t$: the memory before and after this token.
> - $v_t k_t^\\top$: the new item, the value linked to its key.

A write that is $n$ steps old has been multiplied by $\\alpha^n$. The **half-life** is the age at which half remains:

$$
\\alpha^n = \\tfrac12 \\quad\\Rightarrow\\quad n = \\frac{\\ln 0.5}{\\ln \\alpha}
$$

> **In words.** Keep multiplying by $\\alpha$ until half is left, and count the steps.
>
> - $n$: the number of steps, and $\\alpha^n$: $\\alpha$ multiplied by itself $n$ times.
> - $\\ln$: the **natural logarithm**. It answers "which power?", so it brings $n$ down from the exponent.
> - Both logarithms are negative, so $n$ comes out positive.

| $\\alpha$ | Half-life in tokens |
|---|---|
| 0.9 | 6.6 |
| 0.99 | 69 |
| 0.999 | 693 |

## From fixed decay to a gate

RetNet uses a **fixed** $\\alpha$ for each head, with different heads covering different time scales. Mamba2, seen as linear attention, makes it **data-dependent**: $\\alpha_t$ is computed from the current token.

$$
S_t = \\alpha_t\\,S_{t-1} + v_t k_t^\\top
$$

> **In words.** This is the same update as before. The only new thing is the small $t$ on $\\alpha$.
>
> - $\\alpha_t$: the **gate** for token $t$, between 0 and 1. Each token gets its own, worked out from that token.
> - $S_{t-1}, S_t$: the memory before and after this token.
> - $v_t k_t^\\top$: the new item.

A learned gate can stay near 1 through a paragraph, so that everything is kept, and drop near 0 at a document boundary, so that the slate is wiped. A fixed decay cannot do both.

## The parallel view survives

Unrolling the recurrence, token $j$ reaches token $i$ scaled by the product of the gates in between:

$$
o_i = \\sum_{j \\le i} \\Big(\\prod_{l=j+1}^{i}\\alpha_l\\Big)\\, v_j\\,(k_j^\\top q_i)
$$

> **In words.** Every earlier value comes back, weighted by two things: how much of it has survived, and how well its key matches.
>
> - $i$: the token that reads now, and $j$: an earlier token (or $i$ itself) that wrote.
> - $\\prod_{l=j+1}^{i}\\alpha_l$: like $\\sum$, but multiply instead of adding. It is the product of all gates after token $j$, up to token $i$.
> - $k_j^\\top q_i$: how well the key of $j$ matches the query of $i$.
> - Example with $j = 1$ and $i = 3$: the surviving share is $\\alpha_2 \\cdot \\alpha_3$.

Scalars multiply in any order, so the products come from one cumulative product. Training stays easy to run in parallel.

## What gating still cannot do

A scalar gate treats the whole matrix alike. To forget the old value of x, it must also forget everything else. To keep everything else, it must keep the old x.

@lab memory:gated

**Try this.** Write A, B and C. Then try to replace only A's value, using decay alone, without damaging B and C. You cannot do it, and that failure is the reason for the next module.

<details><summary>Work it out: α = 0.8 at every step. A value of 10 was written 3 steps ago under a key orthogonal to all later ones. What does it read as now?</summary>

$10 \\cdot 0.8^3 = 5.12$.

</details>

<details><summary>Work it out: gates α₁…α₄ = 1, 0.5, 1, 0.5. By what factor has the write made at step 1 been scaled after step 4?</summary>

It is scaled by the gates that came *after* it: $0.5 \\cdot 1 \\cdot 0.5 = 0.25$. Its own gate, $\\alpha_1$, scaled only what was already in memory.

</details>
`,"../content/m5.md":`# Gated DeltaNet
A fixed-size memory that can overwrite one fact, or clear the board.

=== m5-l1 | The delta rule: look before you write | 30
Module 4 ended with a failure: an additive memory cannot *update* a value. The delta rule repairs this with one extra step. Before writing, it reads what is already stored under the key and removes it.

1. **Read the old value**: $v_t^{\\text{old}} = S_{t-1}k_t$
2. **Write the difference**: $S_t = S_{t-1} + \\beta_t\\,(v_t - v_t^{\\text{old}})\\,k_t^\\top$

"Delta" is that difference. If memory already gives the right answer, the difference is zero and nothing changes.

Multiply out and you get the form used in papers:

$$
S_t = S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** Take the old memory, remove what it says about this key, then add the new value for this key.
>
> - $S_{t-1}, S_t$: the memory before and after this token.
> - $\\beta_t$: the write strength, between 0 and 1, the Greek letter "beta".
> - $I$: the **identity matrix**, with 1 on the diagonal and 0 elsewhere. Multiplying by it changes nothing.
> - $k_t k_t^\\top$: a column times a row. This table picks out the part of the memory that lies along $k_t$.
> - $v_t k_t^\\top$: the new item, the value linked to its key.

The first term **erases** along $k_t$. The second **writes** the new value there.

@lab memory:delta

**Try this**

1. With orthogonal keys, write A, B and C. Then give A a new value and write it again with $\\beta = 1$. A changes; B and C do not. This is what decay could not do.
2. Set $\\beta = 0.5$ and rewrite A. The result is halfway between old and new.
3. Switch to overlapping keys. Now changing A disturbs its neighbours. The delta rule reduces interference but cannot make keys independent.

## Why keys are normalized

Read back just after a write, using $q = k_t$:

$$
S_t k_t = \\big(1 - \\beta_t \\lVert k_t \\rVert^2\\big)\\,v_t^{\\text{old}} + \\beta_t \\lVert k_t \\rVert^2\\, v_t
$$

> **In words.** Right after the write, the memory returns a mix of the old value and the new one.
>
> - $S_t k_t$: what the memory answers for the key that was just written.
> - $v_t^{\\text{old}}$: what it answered for that key before the write.
> - $\\lVert k_t \\rVert^2$: the squared length of the key. Square its numbers and add them up.
> - Example with $\\lVert k_t \\rVert = 1$, $\\beta_t = 0.5$, old value 4 and new value 8: the memory returns $0.5 \\cdot 4 + 0.5 \\cdot 8 = 6$.

With $\\lVert k_t \\rVert = 1$ this is a clean blend: $(1-\\beta_t)\\,\\text{old} + \\beta_t\\,\\text{new}$. So $\\beta_t$ is a **write strength**: 0 ignores the token and 1 replaces fully. If keys were not normalized, a long key could make $1 - \\beta \\lVert k \\rVert^2$ less than $-1$, and repeated writes would blow up. Gated DeltaNet applies L2 normalization to queries and keys for this stability.

## The geometry

$I - \\beta k k^\\top$ with a unit $k$ leaves every direction orthogonal to $k$ untouched (eigenvalue 1) and shrinks the direction of $k$ by $1 - \\beta$. At $\\beta = 1$ it is a **projection** that deletes exactly one direction out of $d_k$.

<details><summary>Work it out: memory returns 10 for unit key k. You write v = 2 with β = 0.25. What does it return now?</summary>

$(1 - 0.25)\\cdot 10 + 0.25 \\cdot 2 = 7.5 + 0.5 = 8$.

</details>

=== m5-l2 | The same rule, seen as learning | 20
The delta rule is much older than transformers. It is the Widrow–Hoff rule from 1960, and it is simply **one step of gradient descent**.

Treat $S$ as the weights of a small linear model that should map $k_t$ to $v_t$. The squared error is

$$
\\mathcal{L}_t(S) = \\tfrac12\\lVert S k_t - v_t \\rVert^2
$$

> **In words.** Compare what the memory answers with what it should answer, and turn the difference into one number.
>
> - $\\mathcal{L}_t(S)$: the error at step $t$, for a given memory $S$.
> - $S k_t$: the memory's answer for the key, and $v_t$: the right answer.
> - $\\lVert \\cdot \\rVert^2$: square every number in the difference and add them up.
> - $\\tfrac12$: only there to make the next formula tidy.

Its gradient is

$$
\\nabla_S \\mathcal{L}_t = (S k_t - v_t)\\,k_t^\\top
$$

> @shapes $\\nabla_S \\mathcal{L}_t$ 2x3 m | d_v \\times d_k ; = ; $S k_t - v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** The gradient says how the error would change if you raised each number in the memory a little.
>
> - $\\nabla_S \\mathcal{L}_t$: the **gradient**, a table of the same size as $S$ with one entry for each number in it.
> - $S k_t - v_t$: the mistake, the memory's answer minus the right answer.
> - $k_t^\\top$: the key as a row. It spreads the mistake over the columns that this key uses.

One gradient step from $S_{t-1}$ with learning rate $\\beta_t$ gives

$$
S_t = S_{t-1} - \\beta_t (S_{t-1}k_t - v_t)k_t^\\top
$$

> **In words.** The new memory is the old one, moved a step in the direction that makes the error smaller.
>
> - $S_{t-1}, S_t$: the memory before and after the step.
> - $\\beta_t$: the size of the step.
> - $(S_{t-1}k_t - v_t)k_t^\\top$: the gradient from above. The minus sign in front goes against it, which is downhill.

This is exactly the DeltaNet update.

## What this view explains

- **$\\beta_t$ is a learning rate**, chosen by the network for every token.
- **The error drives the write.** A correct prediction gives a zero gradient, hence no write.
- **The layer trains a tiny model while it reads.** The outer model learns, by ordinary training, *how to teach* the inner one: which keys, which targets and which learning rate.

Compare the additive rule $S_t = S_{t-1} + v_t k_t^\\top$. That is a gradient step on $-\\langle S k_t, v_t\\rangle$, an objective with no minimum. It always wants *more* alignment and never says "enough". This is why it piles up.

| Rule | Objective | Knows when to stop? |
|---|---|---|
| Additive (linear attention) | $-\\langle S k_t, v_t \\rangle$ | no |
| Delta (DeltaNet) | $\\tfrac12\\lVert S k_t - v_t\\rVert^2$ | yes |

Methods that update a memory by gradient steps during the forward pass are often called **test-time training**. DeltaNet is one of the simplest members of that family.

<details><summary>Work it out: S = [2, 0] (one output, two key dimensions), k = (1, 0), v = 5, β = 0.5. Find the new S by the gradient step.</summary>

Prediction $Sk = 2$, error $2 - 5 = -3$, gradient $-3 \\cdot (1, 0) = (-3, 0)$. New $S = [2, 0] - 0.5\\cdot(-3, 0) = [3.5, 0]$. The prediction moved halfway from 2 to 5.

</details>

=== m5-l3 | Adding the gate | 30
The delta rule edits one key at a time. That is a strength when one fact changes and a weakness when *everything* changes. At the start of a new document, clearing old content key by key would take many writes.

Decay has the opposite profile. **Gated DeltaNet** uses both:

$$
\\boxed{\\;S_t = \\alpha_t\\,S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top\\;}
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha_t\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** This is the delta rule from lesson 1 of this module, with one extra number in front of the old memory.
>
> - $\\alpha_t$: the gate, one number between 0 and 1 for the whole memory. It decides how much of everything is kept.
> - $\\beta_t$: the write strength, also between 0 and 1. It only affects what is stored under this key.
> - $I - \\beta_t k_t k_t^\\top$: the part that erases along $k_t$.
> - $v_t k_t^\\top$: the new item, the value linked to its key.

Read it from the inside out: take the old memory, erase along the current key ($\\beta_t$), fade everything ($\\alpha_t$), then write the new value ($\\beta_t$).

@lab memory:full

## Every earlier model is a special case, or nearly

| Setting | What you get |
|---|---|
| $\\alpha_t = 1$ | DeltaNet: precise edits, no global forgetting |
| $\\alpha_t \\to 0$ | memory is cleared, then the current item is written |
| $\\beta_t = 0$ | no write at all, only fading |
| drop the $-\\beta_t k_t k_t^\\top$ term | gated linear attention, close to Mamba2 |

Note that Mamba2 is *not* reached by choosing some $\\alpha, \\beta$. You must remove the erase term itself.

**Try this**

1. Write A, B and C with $\\alpha = 1$. Then set $\\alpha = 0$ and write A with a new value. Only the new A survives.
2. Set $\\alpha = 0.9$ and write A many times. B and C fade, although nobody wrote to them.
3. Use $\\alpha = 1, \\beta = 1$ with overlapping keys and write each once. Which read is exact? Only the last one written.

## What the authors tested

Yang, Kautz and Hatamizadeh summarize the division of labour in one line: "gating enables rapid memory erasure while the delta rule facilitates targeted updates."

Their needle-in-a-haystack study, with 1.3B-parameter models, shows both halves:

- **Mamba2 loses old facts.** On the simplest task its accuracy drops from 98.8 at 2K tokens to 30.4 at 8K. Decay hurts retention. DeltaNet stays at 98.8.
- **DeltaNet cannot filter.** When the filler is real text and not a repeated pattern, DeltaNet falls from 98.4 at 1K to 14.4 at 8K. It has no way to discard irrelevant material in bulk.
- **Gated DeltaNet** scores 91.8 and 29.6 on those two tasks at 8K. It is not the best on the first one, but it is the only one of the three without a collapse on either at 4K.

The last number matters as much as the first two. At 8K on the harder task, all three fixed-size memories do poorly.

<details><summary>Work it out: memory returns 8 for unit key k. Now α = 0.5, β = 0.5, and you write v = 4 under k. What does it return?</summary>

$\\alpha(1-\\beta)\\cdot 8 + \\beta \\cdot 4 = 0.5 \\cdot 0.5 \\cdot 8 + 2 = 4$.

</details>

<details><summary>Work it out: in the same step, what happens to a value of 8 stored under a key orthogonal to k?</summary>

The erase term does not touch it, but the gate does: $0.5 \\cdot 8 = 4$.

</details>

=== m5-l4 | The layer around the rule | 25
The recurrence is the core, but a full layer has more parts. The design in the paper follows Llama's overall structure (token mixer, then a SwiGLU feed-forward network, with pre-norm and residuals) and replaces the self-attention.

For an input $x_t$:

1. **Q, K, V**: linear projection → short depthwise convolution → SiLU.
2. **Normalize** Q and K to unit length (L2). V is left alone.
3. **$\\alpha_t, \\beta_t$**: from linear projections of $x_t$, limited to $(0,1)$.
4. **Update** $S_t$ and **read** $o_t = S_t q_t$.
5. **Output**: normalize $o_t$, multiply by an output gate, then apply the output projection.

## Why a short convolution?

It mixes the last few tokens (kernel size 4 in Qwen3-Next) *before* keys are formed. A key can then describe a small phrase and not one isolated token. This helps with pattern matching such as "the token that followed the last *X*".

## A readable reference implementation

\`\`\`python
def gated_delta_step(S, q, k, v, alpha, beta):
    # S: (B, h, d_v, d_k);  q, k: (B, h, d_k);  v: (B, h, d_v);  alpha, beta: (B, h, 1, 1)
    k = F.normalize(k, dim=-1)
    q = F.normalize(q, dim=-1)
    old = torch.einsum("bhvk,bhk->bhv", S, k)              # read before writing
    S = alpha * (S - beta * torch.einsum("bhv,bhk->bhvk", old, k))
    S = S + beta * torch.einsum("bhv,bhk->bhvk", v, k)
    return S, torch.einsum("bhvk,bhk->bhv", S, q)
\`\`\`

Notice that the erase uses an **outer product** and never forms the $d_k \\times d_k$ matrix $I - \\beta k k^\\top$. That keeps the step at $O(d_v d_k)$ per head, where the naive matrix product would cost $O(d_v d_k^2)$.

## Size of the state

$$
\\text{values per layer} = h \\times d_v \\times d_k
$$

> @shapes $S$ 4x4 m | d_v \\times d_k
>
> **In words.** Each head keeps one table like this. Count the entries in one table, then multiply by the number of heads.
>
> - $h$: the number of heads.
> - $d_v$: how many numbers are in a value (the rows).
> - $d_k$: how many numbers are in a key (the columns).

There is no $T$ in the formula. With 32 heads of $128 \\times 128$ at 16 bits, a layer needs exactly 1 MiB, for 100 tokens or for 1 million.

## Where it stands

In the paper's 1.3B comparison, average accuracy on recall-heavy tasks was 30.6 for Gated DeltaNet, 29.8 for Mamba2 and **37.0 for a transformer**. A fixed-size memory still loses to full attention when the job is exact lookup. Combining Gated DeltaNet with sliding-window attention raised the figure to 39.0. That result motivates the hybrids in module 8.

<details><summary>Work it out: 16 heads, d_v = d_k = 64, 16-bit values. State size of one layer?</summary>

$16 \\cdot 64 \\cdot 64 = 65{,}536$ values, times 2 bytes = $131{,}072$ bytes = 128 KiB.

</details>

=== m5-l5 | Training it in parallel | 35
At first sight the delta rule cannot run in parallel. Each write depends on a read of the *previous* state, which depends on the write before. A Python loop over 4,096 tokens would leave a GPU mostly idle.

Compare the state transitions:

- Decay: $\\alpha_1 \\alpha_2 \\alpha_3 \\dots$ are scalars. One cumulative product gives everything.
- Delta: $(I - \\beta_1 k_1k_1^\\top)(I - \\beta_2 k_2k_2^\\top)\\dots$ are matrices that **do not commute**. Multiplying them naively costs $O(d^3)$ each.

## The key observation

Set $\\alpha = 1$ for the moment. Call the thing actually written at step $t$

$$
u_t = \\beta_t\\,(v_t - S_{t-1}k_t) \\quad\\Rightarrow\\quad S_t = S_{t-1} + u_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $u_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** Find out what is still missing, and write only that.
>
> - $u_t$: the vector that is really written at step $t$.
> - $S_{t-1}k_t$: what the memory already answers for this key.
> - $v_t - S_{t-1}k_t$: the missing part, the new value minus the present answer.
> - $\\beta_t$: the write strength.

So DeltaNet *is* additive linear attention, but with corrected values $u_t$ in place of $v_t$. If we could find every $u_t$ quickly, the rest would be the easy parallel form. Expand $S_{t-1}$ in the definition:

$$
u_t = \\beta_t\\Big(v_t - S_0k_t - \\sum_{i<t} u_i\\,(k_i^\\top k_t)\\Big)
$$

> @shapes $A$ 4x4 s@tril | T \\times T ; × ; $U$ 4x2 v@r3 | T \\times d_v ; = ; $\\text{rhs}$ 4x2 v@r3 | T \\times d_v
>
> **In words.** Start from the new value. Subtract what the starting memory says, then subtract what each earlier write adds for this key.
>
> - $S_0$: the memory before the first token of the text.
> - $\\sum_{i<t}$: add up over all tokens before $t$.
> - $k_i^\\top k_t$: one number, how much an earlier key overlaps with the present one. If it is 0, that write does not matter here.
> - The picture shows all steps at once. Row $t$ of $U$ is $u_t$, and the dark triangle shows that each row depends only on itself and on earlier rows. The right-hand side "rhs" holds what is known from the start: $\\beta_t(v_t - S_0 k_t)$.

Each $u_t$ depends linearly on the earlier ones. That is a **triangular system of linear equations**. Its matrix is built from $KK^\\top$, all key-to-key dot products, computed in a single matrix multiplication. GPUs solve triangular systems well.

## Chunking

The matrix $KK^\\top$ is $T \\times T$, which would bring back the quadratic cost. So the sequence is split into chunks of length $C$:

1. **Within a chunk**: solve the $C \\times C$ triangular system in parallel.
2. **Between chunks**: pass the state $S$ along, one chunk at a time.

This leaves $T/C$ sequential steps instead of $T$, and total work stays linear in $T$ for a fixed $C$.

This is a use of the **WY representation** from numerical linear algebra, which stores a product of many Householder-like matrices $I - \\beta k k^\\top$ in the compact form $I - W^\\top K$ (conventions vary).

## Putting the gate back

Scalars commute with matrices, so the gates can be pulled out as cumulative products. The dot products inside the triangular system are then rescaled by ratios of those products. The structure of the algorithm does not change, and the paper reports essentially the same throughput as DeltaNet.

\`\`\`python
# alpha = 1, one chunk, S0 given. K: (C, d_k), V: (C, d_v), beta: (C,), S0: (d_v, d_k)
G = K @ K.T                                          # (C, C)
A = torch.eye(C) + beta[:, None] * G.tril(-1)        # lower-triangular
rhs = beta[:, None] * (V - K @ S0.T)                 # (C, d_v)
U = torch.linalg.solve_triangular(A, rhs, upper=False)
S1 = S0 + U.T @ K                                    # same as the token-by-token loop
\`\`\`

<details><summary>Work it out: T = 4,096 and C = 64. How many sequential steps, and how large is each triangular system?</summary>

$4096/64 = 64$ sequential chunk steps, each with a $64 \\times 64$ system. The naive loop has 4,096 steps.

</details>

<details><summary>Work it out: S₀ = 0, β = 1 for both steps, unit keys with k₁·k₂ = 0.6, v₁ = 10, v₂ = 8. Find u₁ and u₂.</summary>

$u_1 = 10$. Then $u_2 = 8 - 10 \\cdot 0.6 = 2$. Check by reading $k_2$: $10 \\cdot 0.6 + 2 = 8$. Exact, as promised for the last key written.

</details>
`,"../content/m6.md":`# Looped transformers
Going deeper by running the same layers again.

=== m6-l1 | Depth without more parameters | 25
A normal transformer with 24 layers has 24 different sets of weights. A **looped transformer** has a smaller block and applies it several times:

$$
h_0 = P(x), \\qquad h_{r+1} = F_\\theta(h_r), \\qquad \\hat{y} = G(h_R)
$$

> @shapes $h_r$ 4x5 x | T \\times d ; → ; $h_{r+1}$ 4x5 x | T \\times d
>
> **In words.** Prepare the input, run the same block $R$ times, then produce the answer. What goes in and what comes out have the same shape, so the output can be fed straight back in.
>
> - $x$: the input tokens.
> - $h_r$: the **hidden state** after $r$ loops, one row of $d$ numbers per token.
> - $\\theta$: the weights of the block. In this module $\\theta$ is not an angle.
> - $R$: the total number of loops, so $h_R$ is the state after the last one.
> - $\\hat{y}$: the prediction. The hat means "estimated".

$P$ prepares the input, $F_\\theta$ is the recurrent core (one or more transformer layers) and $G$ produces the output. The same $\\theta$ is used in every iteration. The terms *recurrent-depth*, *weight-tied* and *looped* transformer all refer to this idea.

**Be careful with the word "loop".** This is not the token-by-token loop of generation. That one moves along the *sequence*. Here, the loop goes through *depth*: the whole hidden state is refined again and again before any token comes out.

## Two depths

If the core has $L$ layers and runs $R$ times:

| | Unshared model of the same depth | Looped model |
|---|---|---|
| Layers with their own weights | $RL$ | $L$ |
| Effective depth | $RL$ | $RL$ |
| Compute per token | $\\propto RL$ | $\\propto RL$ |

Sharing saves **parameters**, not **compute**. This is the most common misunderstanding on this topic.

\`\`\`python
class Looped(nn.Module):
    def forward(self, tokens, R):
        h = self.prelude(self.embed(tokens))
        for _ in range(R):          # the same module every time
            h = self.core(h)
        return self.head(self.norm(h))
\`\`\`

## A short history

- **Universal Transformer** (Dehghani et al., 2018): one shared layer, applied repeatedly, with a per-token halting rule.
- **ALBERT** (Lan et al.) and **Recurrent Stacking** (Dabre and Fujita), 2019: sharing layers mainly to make models smaller.
- **Huginn** (Geiping et al., 2025): 3.5 billion parameters, designed so that the number of loops can be chosen at inference time.

The early motivation was compression. The recent one is **reasoning**: give a hard problem more steps of thought without generating more text.

<details><summary>Work it out: prelude 2 layers, core 4 layers, coda 2 layers, 32 loops. What is the effective depth, and how many layers have their own weights?</summary>

Effective depth: $2 + 4 \\cdot 32 + 2 = 132$. Layers with weights: $8$. This is Huginn's configuration.

</details>

=== m6-l2 | What can a loop compute? | 25
Some problems need *sequential* steps. Consider this chain:

> A points to B. B points to C. C points to D. Where do you end up from A after three steps?

One attention layer can do one lookup: "what does A point to?" The next lookup needs the *result* of the first, so it must happen in a later layer. This is **multi-hop** reasoning, and it needs depth.

@lab hops

**Try this**

1. In **one hop per loop** mode, count how many loops it takes to reach the end.
2. Switch to **doubling** mode. In every loop, each node looks up where *its target* points and adopts that. The reach goes 1, 2, 4, 8.

## Doubling

If every token already knows its $n$-step destination, then one more lookup, "what is the $n$-step destination of my $n$-step destination?", gives the $2n$-step destination. Once the first step is known, reaching $p$ steps therefore needs only about this many more loops:

$$
\\lceil \\log_2 p \\rceil
$$

> **In words.** Count how many times you have to double 1 to reach $p$, and round up.
>
> - $p$: how many steps ahead you want to know.
> - $\\log_2 p$: the power of 2 that gives $p$, which is the number of doublings.
> - $\\lceil \\cdot \\rceil$: round up to the next whole number.
> - Example with $p = 10$: $\\log_2 10 \\approx 3.32$, so 4 loops. The reach goes 2, 4, 8, 16.

It is the *same operation* in each round, which is why weight sharing fits well. A model with unshared layers would have to learn the lookup separately in every layer.

## Evidence

Saunshi et al. (2025), "Reasoning with Latent Thoughts", compared models where only the sharing differs. On their p-hop task with $p = 32$:

| Model | Accuracy |
|---|---|
| 6 layers, no loop | 99.6 |
| 1 layer, looped 6 times | 99.5 |
| 1 layer, no loop | 49.0 |

One layer looped 6 times matched six separate layers with about a sixth of the layer parameters.

## Where looping does not help

In their 1B-parameter language model, a 12-layer block looped twice scored *higher* than a 24-layer baseline on math word problems (34.3 against 29.3). But it scored *lower* on closed-book question answering (9.3 against 11.2), and its perplexity was worse (7.90 against 7.40).

A sensible reading: facts are stored in parameters, and a looped model has fewer of them. Loops add **steps of processing**, not **storage**.

<details><summary>Work it out: each token knows its 1-step target. How many doubling rounds until every token knows its 32-step target?</summary>

$1 \\to 2 \\to 4 \\to 8 \\to 16 \\to 32$: five rounds, which is $\\log_2 32$.

</details>

=== m6-l3 | Stability: keeping the loop well-behaved | 30
Apply any function to its own output many times and small effects compound. If each pass grows the state by 10%, then after 32 loops it is $1.1^{32} \\approx 21$ times larger. If each pass shrinks it by 10%, only about 3% is left.

@lab fixedpoint

**Try this**

1. Turn re-injection **off** with a gain below 1. Both starting points shrink to zero, so the state forgets the input.
2. Turn it **on**. Both starting points now meet at a value that depends on the *input*.
3. Push the gain above 1. The state diverges with or without re-injection.

## Re-injecting the input

One fix is to give the core the original input embedding $e = P(x)$ at every step:

$$
h_{r+1} = F_\\theta(h_r, e)
$$

> **In words.** Every loop looks at two things: where it is now, and the original input.
>
> - $h_r$: the state after $r$ loops, and $h_{r+1}$: the state after one more.
> - $F_\\theta$: the shared block with its weights $\\theta$.
> - $e$: the original input embedding. It is the same in every loop, so it cannot be forgotten.

A linear example shows what this does. With $h_{r+1} = g\\,h_r + e$ and $|g| < 1$:

$$
h^* = g\\,h^* + e \\quad\\Rightarrow\\quad h^* = \\frac{e}{1 - g}
$$

> **In words.** Look for the value that a loop leaves unchanged: put the same $h^*$ on both sides and solve for it.
>
> - $h^*$: the fixed point, the value where the state comes to rest.
> - $g$: the **gain**, the share of the old state that each loop keeps.
> - $e$: the input that is added again in every loop.
> - Example with $g = 0.8$ and $e = 2$: $h^* = 2/0.2 = 10$. Check it: $0.8 \\cdot 10 + 2 = 10$.

The state settles at a **fixed point** determined by $e$, regardless of where it started. This is called *path independence*. In practice it means that running extra loops is safe: the state has converged and further loops change little.

The distance to the fixed point shrinks by a factor of $g$ per loop:

$$
h_r - h^* = g^r\\,(h_0 - h^*)
$$

> **In words.** The distance that is left after $r$ loops is the distance at the start, multiplied by $g$ once for each loop.
>
> - $h_r - h^*$: how far the state still is from the fixed point after $r$ loops.
> - $h_0 - h^*$: how far it was at the start.
> - $g^r$: $g$ multiplied by itself $r$ times. With $g = 0.5$, every loop halves the distance.

## What Huginn does

- It starts from a random state $s_0$, not from the input.
- It concatenates $[s_i; e]$ at each step and maps it back to model width with an adapter. The authors found that concatenation worked better than addition at scale.
- It uses "sandwich" normalization, with norms both before and after each sublayer. Without it, training collapsed.

A real core is nonlinear, so none of this is *guaranteed* to give a fixed point. The linear case is a guide to intuition, not a proof.

## Do different loops need to know which loop they are in?

The Universal Transformer adds a step embedding at each iteration. Others use relaxed sharing, with a small per-loop correction such as $W_r = W + B_rA_r$, where the second part is low-rank. Both let iterations specialize, at the price of tying the model to the loop counts it was trained with.

<details><summary>Work it out: g = 0.5, e = 3, h₀ = 0. What is the fixed point, and what is h after 3 loops?</summary>

$h^* = 3/(1 - 0.5) = 6$. Loops: $3,\\ 4.5,\\ 5.25$. The remaining error is $0.75 = 6 \\cdot 0.5^3$.

</details>

=== m6-l4 | Training a looped model | 25
A model unrolled 32 times is trained like a 32-times-deeper network, and it brings two practical problems.

## Problem 1: memory

Backpropagation needs the activations of every layer in every loop. With $R$ loops, activation memory grows $R$ times. **Truncated backpropagation** keeps gradients only for the last $k$ loops:

\`\`\`python
h = h0
with torch.no_grad():                # early loops: forward only
    for _ in range(R - k):
        h = core(h, e)
for _ in range(k):                   # last k loops: with gradients
    h = core(h, e)
loss = F.cross_entropy(head(h), target)
\`\`\`

Huginn uses $k = 8$ with an average of 32 loops. The gradient is biased, because the influence of early loops through $h$ is ignored. But the weights are shared, so they still receive a training signal from the last $k$ uses.

One detail in the code is easy to miss. If the prelude output $e$ is passed into the late loops, the prelude also gets gradients. Without re-injection, a truncated loop would cut the prelude off completely.

## Problem 2: which R?

If you always train with 8 loops, the model learns to have its answer ready at loop 8. At 4 loops it is unfinished. At 16 it may drift, because it has never been asked to stay put.

Common options:

| Strategy | Effect |
|---|---|
| Fixed $R$ | simple; works best at that $R$ |
| **Random $R$** per batch | the model learns to be useful at many depths |
| Loss at several loops | each exit is trained directly |

Huginn samples $R$ from a skewed distribution (a log-normal Poisson) with mean 32. One value is shared by all workers for each micro-batch, so that no worker waits for another.

## The gradient of a shared weight

The same $\\theta$ is used $R$ times, so its gradient is a **sum** over the uses:

$$
\\frac{\\partial \\mathcal{L}}{\\partial \\theta} = \\sum_{r} \\frac{\\partial \\mathcal{L}}{\\partial h_{r+1}}\\,\\frac{\\partial h_{r+1}}{\\partial \\theta}\\Big|_{\\text{use } r}
$$

> **In words.** Work out one contribution for every time the weights were used, and add them all up.
>
> - $\\frac{\\partial \\mathcal{L}}{\\partial \\theta}$: how the loss $\\mathcal{L}$ changes when the shared weights $\\theta$ change a little.
> - $\\frac{\\partial \\mathcal{L}}{\\partial h_{r+1}}$: how the loss changes when the state after that loop changes.
> - $\\frac{\\partial h_{r+1}}{\\partial \\theta}$: how that state changes with the weights, counting only their use in this one loop.
> - $\\sum_r$: add up over all the loops.

Autograd does this without extra code. The useful consequence is that these terms can point in different directions. If loop 1 wants a weight to rise and loop 6 wants it to fall, they partly cancel. That tension is the price of sharing.

<details><summary>Work it out: a 4-layer core, 40 loops, gradients through the last 8. What fraction of the core's activation memory is needed compared with full backpropagation?</summary>

$8/40 = 20\\%$. The number of layers in the core cancels.

</details>

=== m6-l5 | When to stop, and what it really costs | 25
A strong promise of looping is **adaptive compute**: easy tokens leave early, and hard ones stay longer.

## Stopping rules

- **Fixed $R$**: chosen by the user, a simple quality dial.
- **Learned halting**: a small head outputs a probability of stopping. The Universal Transformer does this per token, using Adaptive Computation Time.
- **Convergence**: stop when the output barely changes from one loop to the next, for example when the KL divergence between successive predictions is below a threshold.

\`\`\`python
prev = None
for r in range(max_loops):
    h = core(h, e)
    logp = head(h).log_softmax(-1)
    if prev is not None:
        kl = (logp.exp() * (logp - prev)).sum(-1)   # KL(current || previous)
        if (kl < tol).all():
            break
    prev = logp
\`\`\`

A stable answer is not the same as a correct answer. A convergence rule tells you that more loops will not help, not that the result is right.

## The bill

| Resource | Compared with an unshared model of equal effective depth |
|---|---|
| Parameters | much lower |
| Compute | the same |
| Latency | the same or worse; loops are sequential |
| KV cache | **the same**, unless special tricks are used |

The last row surprises people. Loop 1 and loop 2 produce *different* hidden states, so they produce different keys and values. Each loop needs its own cache entries, and cache memory follows effective depth, not the number of weights.

## Batching reduces the savings

If you stop only when *every* sequence in the batch is done, as \`.all()\` does above, the batch runs as long as its slowest member. A mean of 6 loops can still cost 20. A 2026 survey of looped transformers makes the general point: a reduction in recurrent computation does "not necessarily translate into practical efficiency gains." Measure time, not only operation counts.

## Loops or chain of thought?

Both spend more compute on harder problems. Chain of thought writes intermediate steps as text: slow, but readable, and it can store unlimited notes. Loops refine a hidden state: no tokens are produced, but the "notes" have a fixed size and cannot be read by a person. They can be combined.

<details><summary>Work it out: in a batch of four, sequences need 3, 5, 4 and 12 loops. What is the compute if you stop when all are done, against ideal per-sequence stopping?</summary>

Together: $4 \\cdot 12 = 48$ sequence-loops. Ideal: $3 + 5 + 4 + 12 = 24$. Half of the work is wasted.

</details>
`,"../content/m7.md":`# Quantization
Storing numbers with fewer bits, and knowing where the error goes.

=== m7-l1 | Numbers on a grid | 25
A 7-billion-parameter model in 16-bit floats takes 14 GB. In 4 bits it takes 3.5 GB plus a small overhead. **Quantization** gets there by replacing each number with the nearest point on a coarse grid.

@lab quant

**Try this**

1. Lower the bits from 8 to 2 and watch the grid open up. At 8 bits the error is invisible, at 4 it is small, and at 2 the shape is lost.
2. Add an **outlier**. The grid stretches to reach it, and every ordinary value gets less precision.
3. Turn on **clipping** with the outlier present. One value becomes very wrong and all the others improve.

## The basic operation

Choose a **scale** $s$, the distance between grid points. Then

$$
q = \\operatorname{clamp}\\!\\big(\\operatorname{round}(x/s),\\ q_{\\min},\\ q_{\\max}\\big), \\qquad \\hat{x} = s \\cdot q
$$

> **In words.** Measure $x$ in steps of size $s$, round to a whole number of steps, and keep that whole number. To get the value back, multiply by the step size.
>
> - $x$: the original number, and $\\hat{x}$: the number you get back.
> - $s$: the scale, the distance between two grid points.
> - $q$: the stored integer. In this module $q$ is not a query.
> - $\\operatorname{clamp}$: if the result is outside the limits $q_{\\min}$ and $q_{\\max}$, use the nearest limit.
> - Example with $s = 0.2$ and $x = 0.47$: $x/s = 2.35$, so $q = 2$ and $\\hat{x} = 0.4$.

You store the small integer $q$ for every value, and one $s$ for the whole group. For symmetric $b$-bit quantization:

$$
q_{\\max} = 2^{b-1} - 1, \\qquad s = \\frac{\\max|x|}{q_{\\max}}
$$

> **In words.** Choose the step so that the largest value lands exactly on the last grid point.
>
> - $b$: the number of bits for each value.
> - $q_{\\max}$: the largest integer. Half of the $2^b$ codes go to negative numbers and one goes to zero, which leaves $2^{b-1} - 1$.
> - $\\max|x|$: the largest value in the group, ignoring the sign.

For 8 bits $q_{\\max} = 127$, and for 4 bits it is $7$.

## How large is the error?

Inside the range, rounding moves a value by at most $s/2$. If the errors are spread evenly over that interval, their variance is

$$
\\text{MSE} \\approx \\frac{s^2}{12}
$$

> **In words.** The typical squared error depends only on the step size.
>
> - $\\text{MSE}$: the **mean squared error**, the average of $(x - \\hat{x})^2$.
> - $s$: the scale, the distance between grid points.
> - $12$: this comes from averaging the square of an error that is spread evenly between $-s/2$ and $s/2$.

Each additional bit halves $s$ (roughly), so it cuts the squared error by about **4**.

## Two kinds of error

- **Rounding error**: affects every value, at most $s/2$.
- **Clipping error**: affects values outside the range, and has no limit.

A smaller $s$ reduces the first and increases the second. Choosing $s$ means balancing them.

<details><summary>Work it out: symmetric 4-bit, max |x| = 1.4. Quantize x = 0.5.</summary>

$s = 1.4/7 = 0.2$. $q = \\operatorname{round}(2.5)$, which is a tie: 3 when rounding half up, 2 when rounding half to even. $\\hat{x} = 0.6$ or $0.4$, and the error is $0.1 = s/2$ either way, the worst case.

</details>

=== m7-l2 | Symmetric or affine? | 25
Symmetric grids are centred on zero. That suits weights, which are usually spread evenly around zero. But the output of a ReLU is never negative, so a symmetric grid would waste half its levels.

**Affine** (asymmetric) quantization adds a **zero-point** $z$, an integer that shifts the grid:

$$
s = \\frac{x_{\\max} - x_{\\min}}{2^b - 1}, \\qquad z = \\operatorname{round}\\!\\left(\\frac{-x_{\\min}}{s}\\right)
$$

> **In words.** Spread the grid from the smallest value to the largest, then note which integer stands for zero.
>
> - $x_{\\min}, x_{\\max}$: the smallest and the largest value.
> - $2^b - 1$: the number of steps between $2^b$ grid points.
> - $z$: the zero-point, the integer that means "exactly 0".
> - Example with 2 bits and values from $-1$ to $2$: $s = 3/3 = 1$ and $z = 1$. The integers 0, 1, 2, 3 stand for $-1, 0, 1, 2$.

$$
q = \\operatorname{clamp}\\big(\\operatorname{round}(x/s) + z,\\ 0,\\ 2^b - 1\\big), \\qquad \\hat{x} = s\\,(q - z)
$$

> **In words.** This is the same rounding as in lesson 1, with a shift by $z$. To get the value back, undo the shift first and then the scale.
>
> - $q$: the stored integer, from 0 to $2^b - 1$.
> - $\\hat{x}$: the value you get back.
> - Example, continued with $x = 1.2$: $q = 1 + 1 = 2$, so $\\hat{x} = 1 \\cdot (2 - 1) = 1$.

The range is extended to include 0 when needed, so that real zero is represented **exactly**. That matters because zeros are everywhere: padding, masks and inactive units.

@lab quant

Switch between the two modes on the **one-sided** data to see the wasted levels.

## Why not always use affine?

Consider a product of a quantized weight and activation:

$$
s_w(q_w - z_w)\\cdot s_a(q_a - z_a)
$$

> **In words.** Turn both stored integers back into real numbers, then multiply them.
>
> - The small $w$ marks the **weight**, and the small $a$ marks the **activation**. Each has its own scale and zero-point.
> - $s_w(q_w - z_w)$: the weight as a real number.
> - $s_a(q_a - z_a)$: the activation as a real number.
> - Multiplied out, the brackets give $q_w q_a - q_w z_a - z_w q_a + z_w z_a$.

Expanding gives four terms. If $z_w = 0$, two of them vanish, including the only one that depends on the input at run time and on $z_w$. So a common choice is **symmetric weights and affine activations**.

\`\`\`python
def quantize_affine(x, bits=8):
    lo, hi = x.min().clamp(max=0), x.max().clamp(min=0)   # range must contain 0
    qmax = 2 ** bits - 1
    s = (hi - lo).clamp(min=1e-8) / qmax
    z = torch.round(-lo / s)
    q = torch.clamp(torch.round(x / s) + z, 0, qmax)
    return q.to(torch.uint8), s, z

def dequantize(q, s, z):
    return (q.float() - z) * s
\`\`\`

Dequantize must convert to float *before* subtracting. In \`uint8\`, $3 - 5$ wraps around to 254.

<details><summary>Work it out: affine 8-bit for the range [−1, 4.1]. Find s and z.</summary>

$s = 5.1/255 = 0.02$ and $z = \\operatorname{round}(1/0.02) = 50$. Check: $q = 50$ decodes to exactly 0.

</details>

=== m7-l3 | Granularity: who shares a scale? | 25
One scale for a whole matrix is cheap, but a single large weight then ruins the precision for everything. The remedy is to use more scales.

@lab quantchannel

**Try this**

1. With **per-tensor**, look at the rows with small weights. They may round to all zeros.
2. Switch to **per-row**. Each row now has its own grid, and the small rows recover.

| Granularity | Scales for a $(m, n)$ matrix | Typical use |
|---|---|---|
| Per-tensor | 1 | activations in 8-bit |
| Per-channel | $m$ | weights in 8-bit |
| Per-group, size $g$ | $mn/g$ | weights in 4-bit |

## Overhead

Scales take space too. If each group of $g$ weights has a scale stored with $b_s$ bits, the real cost is

$$
\\text{bits per weight} = b + \\frac{b_s}{g}
$$

> **In words.** Each weight pays for its own bits, plus its share of the scale it uses together with the group.
>
> - $b$: the bits used for one weight.
> - $b_s$: the bits used for one scale.
> - $g$: how many weights share that scale.

For 4-bit weights with 16-bit scales and groups of 32: $4 + 16/32 = 4.5$ bits.

## Outliers in transformers

Activations are harder to quantize than weights. In large language models, a few specific feature dimensions carry values many times larger than the rest, consistently and across tokens. With a per-tensor scale, these few dimensions take the whole range.

Three well-known answers:

- **LLM.int8()** keeps the outlier dimensions in 16-bit and quantizes the rest to 8-bit.
- **SmoothQuant** divides the large activation channels by a factor and multiplies the matching weights by the same factor. The product is unchanged, and the difficulty moves from the activations to the weights, which are easier.
- **Rotation methods** (QuaRot, SpinQuant) multiply by an orthogonal matrix that spreads each outlier across many dimensions.

Rotations should sound familiar. As in RoPE, an orthogonal matrix $R$ leaves dot products intact, since $(Rx)^\\top(Ry) = x^\\top y$. There it encoded position. Here it hides outliers.

<details><summary>Work it out: rows A = [0.01, −0.02] and B = [1.27, −0.5], symmetric 8-bit, per-tensor. What does A become?</summary>

$s = 1.27/127 = 0.01$, so A becomes $[1, -2]$, which is exact, but uses only 2 of 127 levels. At 4 bits, $s = 1.27/7 \\approx 0.181$ and A becomes $[0, 0]$: the row is erased.

</details>

=== m7-l4 | Methods you will see on model cards | 30
Rounding every weight to its nearest grid point is not the best choice. What matters is the **output** of the layer, not each weight on its own.

## Post-training quantization (PTQ)

No training is needed, only a small calibration set.

**GPTQ** quantizes a layer's weights one column at a time. After each rounding, it adjusts the *remaining* weights to compensate for the error just made. It uses second-order information from the calibration inputs ($H = XX^\\top$) to choose the adjustment. In short: *round one, repair with the rest*.

**AWQ** observes that a small share of weight channels matters much more than others, namely those multiplied by large activations. It scales those channels up before quantizing and undoes the scale afterwards, so they get finer effective precision.

## Quantization-aware training (QAT)

Simulate quantization in the forward pass, so the model learns weights that survive it. There is one obstacle: \`round\` is flat almost everywhere, so its gradient is zero. The **straight-through estimator** (STE) pretends that the derivative is 1:

\`\`\`python
def fake_quant(x, s, qmax):
    x_hat = torch.clamp(torch.round(x / s), -qmax, qmax) * s
    return x + (x_hat - x).detach()   # forward: x_hat    backward: identity
\`\`\`

This simple version passes gradients even for clipped values. More careful ones set the gradient to zero there.

## NF4 and QLoRA

Weights are roughly bell-shaped, so evenly spaced levels are wasteful: few weights lie near the ends. **NF4** places its 16 levels at quantiles of a normal distribution, dense near zero and sparse at the edges.

**QLoRA** freezes the base model in NF4 and trains small LoRA matrices in 16-bit on top. The base weights are dequantized on the fly for each multiplication. This makes *fine-tuning* fit on one GPU. It is not in itself a way to make inference faster.

## Choosing

| Situation | Reasonable first choice |
|---|---|
| Serve on a GPU with little effort | 8-bit weights, or FP8 where supported |
| Fit a large model in limited memory | 4-bit weights, per-group, GPTQ or AWQ |
| Fine-tune on one GPU | QLoRA |
| Very low bits, or best quality at 4 bits | QAT |

**Memory and speed are different goals.** Weight-only 4-bit reduces the bytes read per token. That speeds up generation when memory bandwidth is the limit, which is the usual case for small batches. It may not help at large batch sizes, where compute is the limit.

<details><summary>Explain it: why does fake_quant return x + (x_hat − x).detach() and not x_hat?</summary>

The value is the same, $x + \\hat{x} - x = \\hat{x}$. But \`detach\` hides the difference from autograd, so the backward pass sees only \`x\`, whose derivative is 1. Returning \`x_hat\` directly would send zero gradient through \`round\`.

</details>

=== m7-l5 | Quantizing the models in this course | 30
Quantization interacts with each architecture you have studied. This lesson brings the topics together. The arguments about recurrent state and loops below are *reasoning from the equations*, not reported benchmark results.

@lab budget

## Attention and the KV cache

The cache can be quantized as well. Each entry is written once and only read afterwards, so an error in one entry stays in that entry. Going from 16-bit to 4-bit cuts the cache by 4, before the overhead of scales.

RoPE is applied before keys are stored, and it mixes pairs of dimensions by a rotation. The angles themselves should be computed in high precision, because a small error in $\\theta$ is multiplied by the position.

## Gated DeltaNet: errors inside a recurrence

The state $S_t$ is **rewritten at every step**. If you store it in low precision, a fresh rounding error is added each time. Suppose the error added per step has variance $\\varepsilon^2$ and the gate is a constant $\\alpha$. Ignoring the erase term:

$$
\\text{Var}_\\infty = \\varepsilon^2(1 + \\alpha^2 + \\alpha^4 + \\dots) = \\frac{\\varepsilon^2}{1 - \\alpha^2}
$$

> **In words.** The newest error counts in full, the one before it a little less, and so on. The sum of all of them settles at a limit.
>
> - $\\text{Var}_\\infty$: the variance of the total error after very many steps.
> - $\\varepsilon^2$: the variance of the error added in one step, with the Greek letter "epsilon".
> - $\\alpha^2$: how much of that variance is left after one more step. Multiplying a number by $\\alpha$ multiplies its variance by $\\alpha^2$.

- With $\\alpha = 0.9$, errors settle at about $5.3\\,\\varepsilon^2$.
- With $\\alpha = 1$, the sum has no limit: errors grow with the number of steps.

Good long-term memory and tolerance to rounding pull in opposite directions. The state is also small (about 1 MiB per layer in the earlier example), so there is little to gain. **Quantize the weights, and keep the state in higher precision.**

## Looped transformers: one weight error, used R times

Sharing means that a quantized core saves memory once and applies its error in every loop. Suppose each pass adds an error of size at most $\\varepsilon$ and the core shrinks differences by a factor $\\rho < 1$:

$$
\\text{total error} \\le \\varepsilon(1 + \\rho + \\rho^2 + \\dots) = \\frac{\\varepsilon}{1 - \\rho}
$$

> **In words.** Each loop adds a new error and shrinks all the older ones, so the total stays below a limit.
>
> - $\\le$: "is at most". This is the worst case.
> - $\\varepsilon$: the largest error that a single loop can add.
> - $\\rho$: how much one loop shrinks a difference, below 1, the Greek letter "rho".
> - Example with $\\rho = 0.5$: the total is never more than $2\\varepsilon$, however many loops you run.

A contractive loop keeps the error bounded. If $\\rho \\ge 1$, the bound grows with $R$. So test a quantized looped model at the **largest** loop count you will use, not only at the default.

## A checklist for any quantized model

1. Which tensors are quantized: weights, activations, cache, state?
2. What are the bits **including** the overhead of the scales?
3. Which layers were left in higher precision? Often the embeddings, the output head and the norms.
4. Was it evaluated on *your* kind of task, at *your* context length? A small change in perplexity can hide a large change on one skill.

<details><summary>Work it out: ε² = 1 and α = 0.8. What is the steady-state error variance?</summary>

$\\frac{1}{1 - 0.64} = 2.78$.

</details>
`,"../content/m8.md":`# Reading modern architectures
Putting the parts together with real configurations.

=== m8-l1 | How to read a config file | 25
A model's \`config.json\` tells you most of its architecture in a few lines. You now know enough to read one. This is part of the published configuration of **Qwen3-Next-80B-A3B-Instruct**:

\`\`\`python
config = {
    "num_hidden_layers": 48,
    "hidden_size": 2048,
    "num_attention_heads": 16,
    "num_key_value_heads": 2,
    "head_dim": 256,
    "full_attention_interval": 4,
    "linear_num_key_heads": 16,
    "linear_num_value_heads": 32,
    "linear_key_head_dim": 128,
    "linear_value_head_dim": 128,
    "linear_conv_kernel_dim": 4,
    "rope_theta": 10000000,
    "partial_rotary_factor": 0.25,
    "max_position_embeddings": 262144,
    "num_experts": 512,
    "num_experts_per_tok": 10,
}
\`\`\`

Ask these questions in order:

1. **How big?** 48 layers of width 2,048.
2. **What mixes tokens?** \`full_attention_interval: 4\` means every fourth layer is full attention. The other three are linear, here Gated DeltaNet.
3. **How large is the cache?** 2 KV heads of 256, in the attention layers only.
4. **How does it know position?** RoPE with base $10^7$, on a quarter of each head: 64 of 256 dimensions.
5. **What mixes features?** A mixture of experts, with 10 of 512 experts active per token.

## Details that catch people out

- \`head_dim\` is not always \`hidden_size / num_attention_heads\`. Here $16 \\times 256 = 4096$, twice the hidden size. If a config gives \`head_dim\`, use it.
- \`num_key_value_heads\` equal to \`num_attention_heads\` means plain multi-head attention, 1 means MQA, and anything between means GQA.
- \`max_position_embeddings\` is a limit, not a promise of quality.

## Mixture of experts in one paragraph

An MoE layer replaces one FFN with many, and a small router picks a few for each token. **Total** parameters set the memory you need, and **activated** parameters set the compute. "80B-A3B" means 80 billion in total and 3 billion activated. MoE changes the *feature-mixing* half of the block, so it combines freely with any token mixer in this course.

<details><summary>Work it out: hidden_size 4096, 32 heads, 8 KV heads, no head_dim given. What are head_dim and the number of query heads per KV head?</summary>

$4096/32 = 128$. $32/8 = 4$ query heads share each KV head.

</details>

=== m8-l2 | Case study: a hybrid of Gated DeltaNet and attention | 30
Module 5 ended with a trade-off: fixed-size memories are cheap but weak at exact recall. A **hybrid** uses mostly linear layers, with a full-attention layer at regular intervals for precise lookup.

Qwen3-Next's model card gives its layout as

> 12 × (3 × (Gated DeltaNet → MoE) → 1 × (Gated Attention → MoE))

That is 36 linear layers and 12 attention layers.

@lab hybrid

## The memory budget

**Attention layers.** 12 layers, 2 KV heads, size 256, 16-bit:

$$
2 \\cdot 12 \\cdot 2 \\cdot 256 \\cdot 2 = 24{,}576 \\text{ bytes per token}
$$

> **In words.** This is the cache formula from module 2 for a single token, with this model's numbers.
>
> - The first $2$: K and V.
> - $12$: the attention layers. The linear layers have no KV cache.
> - $2 \\cdot 256$: two KV heads with 256 numbers each.
> - The last $2$: two bytes for each 16-bit number.

At the full 262,144 tokens this is exactly **6 GiB**.

**If all 48 layers were attention**, it would be 24 GiB.

**Linear layers.** Taking one $128 \\times 128$ state for each of the 32 value heads, at 16 bits, each layer needs 1 MiB. All 36 need **36 MiB**, at any context length.

So the linear layers contribute almost nothing to memory. The cost is set by the *number of attention layers*. Turning three out of four into linear layers cuts the long-context cache by 75%.

## Why the order "3 then 1"?

An attention layer reads from hidden states that linear layers have already enriched with context. The linear layers handle the bulk of local and gradual information, and the attention layer can go back and fetch an exact item from anywhere. The ratio is an empirical choice, not a law.

## What still grows

Compute has not become fully linear. The 12 attention layers still read the entire cache for each new token. A hybrid divides the quadratic term by four, but does not remove it.

<details><summary>Work it out: a hybrid has 40 layers, 1 in 5 is attention, 4 KV heads of 128, 16-bit. How many cache bytes per token?</summary>

8 attention layers: $2 \\cdot 8 \\cdot 4 \\cdot 128 \\cdot 2 = 16{,}384$ bytes, or 16 KiB per token.

</details>

=== m8-l3 | Case study: Kimi Linear, and reading a new paper | 30
A good test of understanding is to read a *variation* you have not seen. **Kimi Linear** (2025) introduces Kimi Delta Attention (KDA):

$$
S_t = (I - \\beta_t k_t k_t^\\top)\\,\\operatorname{Diag}(\\alpha_t)\\,S_{t-1} + \\beta_t k_t v_t^\\top, \\qquad o_t = S_t^\\top q_t
$$

> @shapes $S_t$ 3x2 m | d_k \\times d_v ; = ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; × ; $\\operatorname{Diag}(\\alpha_t)$ 3x3 s@diag | d_k \\times d_k ; × ; $S_{t-1}$ 3x2 m | d_k \\times d_v ; + ; $\\beta_t k_t$ 3x1 k | d_k \\times 1 ; × ; $v_t^\\top$ 1x2 v | 1 \\times d_v
>
> **In words.** Fade the old memory, erase along the key, and add the new item. To read, turn the memory on its side and multiply by the query.
>
> - $S_t$: the memory. It has one row for each number in a key.
> - $\\operatorname{Diag}(\\alpha_t)$: a matrix with the numbers of $\\alpha_t$ on the diagonal (dark) and 0 elsewhere. Multiplying by it scales each row of the memory by its own number.
> - $\\beta_t$: the write strength.
> - $k_t v_t^\\top$: the new item, the key linked to its value.
> - $o_t$: the answer for the query $q_t$.

Put it beside the Gated DeltaNet of module 5:

$$
S_t = \\alpha_t\\,S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top, \\qquad o_t = S_t q_t
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha_t\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **In words.** These are the same steps as in module 5. Compare the sizes of the grids with the picture above.
>
> - $S_t$: the memory, here with one *column* for each number in a key.
> - $\\alpha_t$: a single number for the whole memory.
> - $\\beta_t$: the write strength.
> - $o_t = S_t q_t$: the read, with no transpose.

## Step 1: remove differences of notation

KDA writes $k v^\\top$ where we wrote $v k^\\top$, and reads with $S^\\top$. Its $S$ is the **transpose** of ours: $d_k \\times d_v$. So the order of the factors is reversed. That is bookkeeping, not a new idea. Always check this first when you compare papers.

## Step 2: find the real difference

$\\alpha_t$ has become a diagonal matrix. Gated DeltaNet uses one scalar for a head's whole memory. KDA uses **one gate for each key dimension**. Some directions can be kept for a long time while others fade quickly.

## Step 3: ask what it costs

Diagonal matrices do not commute with $I - \\beta k k^\\top$, as scalars do. So the parallel algorithm of module 5 needs more careful treatment, and part of that paper is about making it efficient.

## The rest of the model

- **Ratio**: 3 KDA layers to 1 full-attention layer, the same as Qwen3-Next.
- **Position**: no position encoding in the attention layers (NoPE). The KDA layers run in order, so they provide the sense of position.
- **Size**: 48 billion parameters in total, 3 billion activated.
- **Claims in the abstract**: KV cache reduced "by up to 75%" and "up to 6×" decoding throughput at a 1M context.

You can check the 75% yourself: three out of four layers no longer have a cache. The 6× is a measurement under particular conditions. "Up to" and "at 1M context" are part of the claim. At short contexts, expect much less.

## Four questions for any new architecture paper

1. What is the state, and what is its size as a function of $T$?
2. What is erased, and what decides that?
3. Can it be trained in parallel, and how?
4. What was the baseline, and was it equally well tuned and of equal size?

<details><summary>Work it out: set all entries of Diag(α_t) equal to the scalar a. What do you get?</summary>

$\\operatorname{Diag}(\\alpha_t) = aI$, which commutes with everything, so $S_t = a(I - \\beta k k^\\top)S_{t-1} + \\beta k v^\\top$. This is Gated DeltaNet, transposed.

</details>

=== m8-l4 | Trading resources | 30
Every technique in this course moves cost from one resource to another. If you know which resource limits you, the choice of technique mostly follows.

| Technique | Saves | Costs |
|---|---|---|
| KV cache | repeated compute | memory that grows with $T$ |
| GQA / MQA | cache memory | a little quality |
| Linear attention, Gated DeltaNet | cache memory, long-context compute | exact recall |
| Hybrid layers | most of the cache | some recall, more complexity |
| Looping | parameters | nothing saved in compute; harder training |
| Quantization | bytes | precision |
| MoE | compute per token | total memory |

@lab budget

## They multiply

The cache formula is a product, so independent savings multiply:

$$
2 \\times \\underbrace{L_{attn}}_{\\text{hybrid}} \\times \\underbrace{h_{kv}}_{\\text{GQA}} \\times d_{head} \\times T \\times \\underbrace{\\text{bytes}}_{\\text{quantization}}
$$

> **In words.** This is the cache formula from module 2 again. The words under the braces name the technique that makes each factor smaller.
>
> - $L_{attn}$: the number of layers that use attention.
> - $h_{kv}$: the number of KV heads in each of those layers.
> - $d_{head}$: how many numbers are in one key or one value.
> - $T$: the number of tokens in the context.
> - Bytes: the size of one stored number.

A 3:1 hybrid (÷4), GQA from 32 to 8 heads (÷4) and a 4-bit cache instead of 16-bit (÷4) together give a cache **64 times smaller**. The *quality* losses do not combine so predictably, so you have to test the combination and not only the parts.

## Diagnose first

- **Does not fit when loading?** Weights are the problem: quantize them. Looping would help only if you train a new model.
- **Fits at first, then runs out on long inputs?** The cache is the problem: GQA, a hybrid model or a quantized cache.
- **Slow generation, one user?** Usually memory bandwidth: fewer bytes per token, so quantized weights.
- **Slow prompt processing?** Usually compute: linear layers help at long context. Fewer *bits* help only if the hardware computes faster with them.
- **Fails on multi-step problems?** Depth or steps: chain of thought, or looping.
- **Forgets exact details?** Look at recall: more attention layers, or retrieval.

<details><summary>Work it out: a cache is 32 GiB. You use a 1-in-4 hybrid and go from 16-bit to 8-bit. What is the new size, ignoring the linear state?</summary>

$32 / 4 / 2 = 4$ GiB.

</details>

=== m8-l5 | Capstone: design review | 45
This lesson has no new material. Work through both cases on paper before opening the answers. The final exam asks for this kind of reasoning.

@lab hybrid

## Case 1: genome-scale sequences

A colleague wants a model that reads DNA sequences of 1,000,000 tokens and assigns a label to every position. They propose a decoder-only transformer with 24 layers, 16 KV heads of size 64 and learned position embeddings, in 16-bit.

1. What is wrong with "decoder-only" here?
2. What is wrong with the learned positions?
3. How large would the KV cache be if they generated with this model?
4. What would you propose?

<details><summary>Discuss case 1</summary>

**1.** Labels depend on both sides of a position, and the full sequence is available. This calls for *bidirectional* processing. A causal model would ignore everything downstream.

**2.** A table with a million position vectors is large, and the rare late positions are poorly trained. Relative position is also the more natural notion here, since a motif means the same wherever it occurs. RoPE, or the order built into a recurrent layer, fits better.

**3.** $2 \\cdot 24 \\cdot 16 \\cdot 64 \\cdot 10^6 \\cdot 2 = 98.3$ GB. But the question is a trap: labeling needs one pass and no generation, so no cache is needed. The true obstacle is the $T^2 = 10^{12}$ score pairs per head and layer.

**4.** One reasonable design: Gated DeltaNet layers run in both directions (one forward, one backward, then combined), with a few attention layers restricted to a local window. What to verify: whether the task needs exact long-range recall. If it does, a fixed-size state is the first thing to doubt.

</details>

## Case 2: an assistant on a laptop

You have 16 GB of memory for a model with 12 billion parameters, and users paste documents of up to 32,768 tokens. The model has 40 layers, 8 KV heads of size 128, and RoPE trained up to 8,192 tokens.

1. How large are the weights in 16-bit, and in 4.5 bits (with overhead)?
2. How large is the 16-bit cache at full length?
3. Does it fit? What else must change?

<details><summary>Discuss case 2</summary>

**1.** 16-bit: $12 \\cdot 2 = 24$ GB, which does not fit. At 4.5 bits: $12 \\cdot 4.5 / 8 = 6.75$ GB.

**2.** $2 \\cdot 40 \\cdot 8 \\cdot 128 \\cdot 32768 \\cdot 2 = 5.37$ GB, which is 5 GiB.

**3.** Together about 12.1 GB. It fits, with roughly 4 GB for the operating system and everything else, which is tight. An 8-bit cache would free 2.7 GB more.

The point that is easy to miss: the model was trained up to 8,192 tokens, and users need 4 times that. Memory is not enough. You need a RoPE extension such as YaRN, ideally with a short fine-tune, and then a *test* on long documents with the quantized model.

</details>

## Before the final exam

You should be able to answer each of these aloud in about a minute:

- Why is the score divided by $\\sqrt{d_k}$?
- What does the causal mask make possible during generation?
- Why does RoPE depend only on relative position?
- What does the delta rule fix that decay cannot, and the reverse?
- What does looping save, and what does it not save?
- Why is one outlier so harmful at 4 bits?

If one of them is shaky, go back to that lesson and use its lab again. The practice page for each module gives you fresh numbers every time.
`}),St=Object.assign({"../content/ko/m1.md":`# Attention
token이 다른 token에서 정보를 모으는 방법을 가중 평균 하나씩 살펴봅니다.

=== m1-l1 | soft lookup으로 보는 attention | 30
Python dictionary는 **hard lookup**을 합니다. key가 어떤 항목과 정확히 일치하지 않으면 아무것도 얻지 못합니다. attention은 **soft lookup**을 합니다. query를 모든 key와 비교하고, 각 key가 얼마나 잘 맞는지에 따라 가중치를 주어 모든 value를 섞은 결과를 돌려줍니다.

세 가지 역할이 있습니다.

- **Query (Q)**: 이 token이 찾고 있는 것입니다.
- **Key (K)**: 각 token이 자신에 대해 알리는 것입니다.
- **Value (V)**: 각 token이 선택되었을 때 건네주는 것입니다.

먼저 직접 해 보세요. query를 돌리면서 weight가 어떻게 움직이는지 살펴보세요.

@lab attention

**직접 해 보기**

1. query가 "cat"의 key를 정확히 가리키게 하세요. 그래도 weight를 조금 받는 token은 무엇이고, 그 이유는 무엇입니까?
2. query의 방향은 그대로 두고 길이만 늘려 보세요. *방향*이 바뀌지 않았는데도 weight가 더 뾰족해집니다.
3. 체크박스로 token 하나를 숨겨 보세요. 남은 weight의 합은 여전히 1입니다.

## 기호

위의 실습은 작은 계산 세 가지를 했습니다. 이것을 글로 적으려면 이름이 필요합니다. query, key, value는 모두 숫자를 짧게 한 줄로 늘어놓은 것이며, 이런 줄을 **벡터**라고 합니다.

| 기호 | 뜻 | 아래 그림에서는 |
|---|---|---|
| $T$ | 읽을 수 있는 token의 개수 | 3 |
| $i$ | 지금 보고 있는 token의 번호 | 1 = cat, 2 = sat, 3 = mat |
| $q$ | **query**: 찾고 있는 것 | 주황색 행 |
| $k_i$ | token $i$의 **key**: 자신에 대해 알리는 것 | 파란색 표의 $i$번째 행 |
| $v_i$ | token $i$의 **value**: 건네주는 것 | 초록색 표의 $i$번째 행 |
| $d_k$ | $q$와 각 key에 들어 있는 숫자의 개수 | 4 |
| $s_i$ | token $i$의 **score**: key가 얼마나 잘 맞는지 | token마다 숫자 하나 |
| $a_i$ | token $i$의 **weight**: 전체 attention에서 차지하는 몫 | token마다 0과 1 사이의 숫자 하나 |
| $o$ | **출력**: 섞은 결과 | 마지막 초록색 행 |

$k_i$처럼 작은 글자는 행 하나입니다. 큰 글자 $K$는 모든 key를 위아래로 쌓은 것이며, 이것을 **행렬**이라고 합니다.

실제 계산은 다음 세 가지 표기가 맡습니다.

- $q \\cdot k_i$는 **dot product**입니다. 같은 자리의 숫자끼리 곱한 뒤 모두 더합니다. 두 행이 같은 방향을 가리킬수록 커집니다.
- $\\sum_i$는 "모든 token에 대해 더하라"는 뜻입니다.
- $e^{s}$는 어떤 숫자든 양수로 바꾸며, score가 클수록 훨씬 빠르게 커집니다.

## 같은 내용을 그림으로

token을 하나 골라 그 행을 세 단계에 걸쳐 따라가 보세요. 한 행은 직접 손으로 계산해 확인해 보세요.

@lab equation

## 수식

이제 같은 세 단계를 기호로 적습니다. 모든 token $i = 1 \\dots T$에 대해 다음과 같습니다.

$$
\\begin{aligned}
\\text{(1)} \\quad s_i &= \\frac{q \\cdot k_i}{\\sqrt{d_k}} \\\\[6pt]
\\text{(2)} \\quad a_i &= \\frac{e^{s_i}}{\\sum_j e^{s_j}} \\\\[6pt]
\\text{(3)} \\quad o &= \\sum_i a_i v_i
\\end{aligned}
$$

1. **Score 계산.** query를 $i$번째 key와 비교합니다. $\\sqrt{d_k}$로 나누면 숫자가 너무 커지지 않습니다. 이것이 왜 중요한지는 다음 레슨에서 살펴봅니다.
2. **정규화.** 이 token의 $e^{s_i}$를 모든 token의 합으로 나눕니다. $j$도 token의 번호를 셉니다. $i$를 이미 쓰고 있어서 다른 글자를 쓴 것입니다. 이 단계를 **softmax**라고 합니다.
3. **섞기.** 각 value에서 $a_i$만큼의 몫을 가져와 모두 더합니다.

score는 어떤 실수든 될 수 있습니다. softmax는 score를 합이 1인 양수 weight로 바꿉니다. 출력은 value의 가중 평균이므로, head가 하나일 때는 value들이 이루는 영역 밖으로 절대 나갈 수 없습니다.

## 작은 계산 예

scaling을 신경 쓰지 않도록 $d_k = 1$로 둡니다. score가 $s = [\\ln 3, 0]$이고 value가 단순한 숫자 $v = [10, 2]$라고 합시다.

- 지수값: $[3, 1]$, 합은 $4$입니다.
- weight: $[0.75, 0.25]$입니다.
- 출력: $0.75 \\cdot 10 + 0.25 \\cdot 2 = 8$입니다.

## K와 V를 왜 나눌까요?

token을 *찾을 수 있게* 하는 특징은 찾은 뒤에 *쓸모 있는* 정보와 다른 경우가 많습니다. "the cat that chased the dogs **was** tired"에서 동사는 먼저 문법적 역할을 단서로 주어를 찾고, 그다음 "단수"와 같은 정보를 받아야 합니다. projection이 분리되어 있으면 모델이 이 두 가지를 독립적으로 배울 수 있습니다.

<details><summary>풀어 보기: score가 [ln 2, ln 2, 0]이고 value가 [4, 8, 10]일 때 출력은 얼마입니까?</summary>

지수값은 $[2, 2, 1]$이고 합은 $5$이므로 weight는 $[0.4, 0.4, 0.2]$입니다. 출력은 $0.4 \\cdot 4 + 0.4 \\cdot 8 + 0.2 \\cdot 10 = 1.6 + 3.2 + 2 = 6.8$입니다.

</details>

=== m1-l2 | 왜 √d로 나눌까요? | 20
scaling factor는 사소해 보이지만, 이것이 없으면 큰 모델은 training이 잘 되지 않습니다. 이유는 softmax가 큰 숫자에 반응하는 방식에 있습니다.

@lab softmax

**직접 해 보기**

1. scaling을 끈 채로 $d_k$를 4에서 512까지 올려 보세요. 분포가 token 하나로 쏠립니다.
2. scaling을 켜고 다시 해 보세요. 어떤 크기에서도 분포의 모양이 거의 같습니다.

## √d는 어디에서 올까요?

$q$와 $k$의 성분이 서로 독립이고 평균이 0, variance가 1이라고 합시다. 그러면 각 곱 $q_j k_j$도 평균이 0, variance가 1입니다. dot product는 이런 곱 $d_k$개를 더한 것이고, 독립인 항들의 variance는 그대로 더해집니다.

$$
\\operatorname{Var}(q \\cdot k) = d_k \\quad\\Rightarrow\\quad \\text{typical size of } q \\cdot k \\approx \\sqrt{d_k}
$$

> **말로 풀면.** query와 key가 길수록 score가 더 넓게 퍼집니다. 숫자의 개수가 4배가 되면 score의 일반적인 크기는 2배가 됩니다.
>
> - $\\operatorname{Var}(\\cdot)$: **variance**, 곧 평균에서 떨어진 거리의 제곱을 평균한 값입니다. 제곱근을 구하면 일반적인 크기가 됩니다.
> - $q \\cdot k$: dot product이며, scaling하기 전의 score 하나입니다.
> - $d_k$: $q$와 $k$에 각각 들어 있는 숫자의 개수입니다.
> - $\\Rightarrow$는 "따라서", $\\approx$는 "대략 같다"라는 뜻입니다.

$d_k = 256$이면 score는 보통 $\\pm 16$ 정도입니다. 16만큼 차이 나는 두 score의 weight 비율은 $e^{16}$, 즉 약 9백만 대 1입니다. $\\sqrt{d_k}$로 나누면 퍼진 정도가 다시 1 정도로 돌아옵니다.

## 한쪽으로 쏠린 softmax는 왜 문제일까요?

softmax의 도함수는 다음과 같습니다.

$$
\\frac{\\partial a_i}{\\partial s_j} = a_i(\\delta_{ij} - a_j)
$$

> **말로 풀면.** score $j$를 조금 움직였을 때 weight $i$가 얼마나 움직이는지를 나타냅니다.
>
> - $\\frac{\\partial a_i}{\\partial s_j}$: 다른 값은 그대로 두고 $s_j$를 아주 조금 바꿨을 때 $a_i$가 변하는 정도입니다.
> - $a_i, a_j$: token $i$와 $j$의 attention weight입니다.
> - $\\delta_{ij}$: $i$와 $j$가 같은 token이면 1, 아니면 0입니다.
> - weight가 $[0.7, 0.3]$인 예: 첫 번째 score를 올리면 첫 번째 weight는 $0.7 \\cdot (1 - 0.7) = 0.21$의 비율로 올라가고, 두 번째 weight는 같은 비율로 내려갑니다.

weight 하나가 거의 1이고 나머지가 거의 0이면 이 값들은 모두 0에 가깝습니다. layer가 확신에 차서 틀렸을 수도 있고 확신에 차서 맞았을 수도 있지만, 어느 쪽이든 weight를 거쳐 되돌아가는 gradient는 거의 없습니다. 모델이 판단을 바꾸기 어렵습니다.

이것은 *초기화* 시점에 대한 이야기입니다. training을 거친 모델은 projection의 norm을 키울 수 있으므로, 도움이 되는 곳에서는 여전히 매우 뾰족한 attention을 배울 수 있습니다.

## temperature도 같은 조절 장치입니다

score를 상수 $\\tau$로 나누는 것을 **temperature**라고 합니다. $\\tau$가 크면 분포가 평평해지고, $\\tau$가 작으면 뾰족해집니다. $\\sqrt{d_k}$는 모델 width가 달라져도 처음의 뾰족한 정도가 바뀌지 않도록 고른 temperature입니다.

<details><summary>풀어 보기: 성분의 variance가 1이고 d = 64일 때, scaling 전과 후의 score의 standard deviation은 얼마입니까?</summary>

scaling 전에는 $\\sqrt{64} = 8$입니다. $\\sqrt{64} = 8$로 나눈 뒤에는 정확히 $1$입니다.

</details>

<details><summary>풀어 보기: weight가 [0.5, 0.5]일 때와 [0.99, 0.01]일 때 softmax의 gradient는 각각 얼마입니까?</summary>

$\\partial a_1 / \\partial s_1 = a_1(1 - a_1)$입니다. 첫 번째 경우에는 $0.25$, 두 번째 경우에는 $0.0099$로 약 25배 작은 값입니다.

</details>

=== m1-l3 | 행렬과 코드로 보는 self-attention | 30
**self-attention**에서는 query, key, value가 모두 같은 sequence에서 나옵니다. 모든 token이 각자 질문을 하고, 행렬 곱으로 모든 질문에 한꺼번에 답합니다.

shape가 $(T, d)$인 $X$에서 시작합니다. token마다 행이 하나씩 있습니다.

$$
Q = XW_Q, \\quad K = XW_K, \\quad V = XW_V, \\qquad \\text{Attn}(X) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V
$$

> @shapes $X$ 4x5 x@r2 | T \\times d ; × ; $W_Q$ 5x3 q | d \\times d_k ; = ; $Q$ 4x3 q@r2 | T \\times d_k
> @shapes $Q$ 4x3 q@r2 | T \\times d_k ; × ; $K^\\top$ 3x4 k | d_k \\times T ; = ; $QK^\\top$ 4x4 s@r2 | T \\times T
> @shapes $A$ 4x4 s@r2 | T \\times T ; × ; $V$ 4x2 v | T \\times d_v ; = ; $\\text{Attn}(X)$ 4x2 v@r2 | T \\times d_v
>
> **말로 풀면.** 레슨 1의 세 단계를 모든 token에 대해 한꺼번에 계산한 것입니다. 진한 행이 token 하나이며, 그 token의 query, score, weight, 출력을 차례로 보여 줍니다.
>
> - $X$: 입력입니다. token $T$개마다 숫자 $d$개로 된 행이 하나씩 있습니다.
> - $W_Q, W_K, W_V$: 각 token의 행을 query, key, value로 바꾸는, 학습되는 행렬입니다.
> - $Q, K, V$: 모든 query, key, value를 모은 것이며 token마다 행이 하나씩 있습니다.
> - $K^\\top$: $K$를 옆으로 눕힌 것(**transpose**)입니다. 그래서 각 key가 열이 됩니다. $Q$의 행 하나와 $K^\\top$의 열 하나를 곱하면 dot product 하나가 나옵니다.
> - $A$: attention weight입니다. $QK^\\top$를 $\\sqrt{d_k}$로 나누고 행마다 softmax를 적용한 것입니다.

attention 버그는 대부분 shape 버그이므로 shape를 따라가 보세요.

| 단계 | Shape |
|---|---|
| $Q, K$ | $(T, d_k)$ |
| $QK^\\top$ | $(T, T)$: 행 = 질문하는 token, 열 = 읽히는 token |
| softmax | 각 **행**에 적용하므로 각 행의 합이 1 |
| $AV$ | $(T, T)(T, d_v) = (T, d_v)$ |

@lab shapes

## PyTorch 코드

\`\`\`python
import math, torch
import torch.nn.functional as F

def self_attention(x, W_q, W_k, W_v):
    # x: (B, T, d)
    q, k, v = W_q(x), W_k(x), W_v(x)
    scores = q @ k.transpose(-2, -1) / math.sqrt(k.size(-1))  # (B, T, T)
    weights = scores.softmax(dim=-1)                          # each row sums to 1
    return weights @ v                                        # (B, T, d_v)
\`\`\`

흔한 실수는 다음 세 곳에서 나옵니다.

- \`transpose(-2, -1)\`은 마지막 두 축만 바꿉니다. batch가 있는 tensor에 \`.T\`를 쓰면 batch 축까지 뒤집힙니다.
- \`softmax(dim=-1)\`은 key 방향으로 정규화합니다. \`dim=-2\`로 하면 각 *key*의 weight를 모든 query에 걸쳐 더한 값이 1이 되는데, 이것은 다른 연산입니다. 코드는 어느 쪽이든 실행됩니다.
- 모델 width가 아니라 \`k\`의 크기로 scaling하세요.

실제 서비스 코드에서는 \`F.scaled_dot_product_attention(q, k, v)\`를 쓰는 것이 좋습니다. 같은 계산을 더 빠르고 메모리를 아끼는 kernel로 수행합니다.

## attention 행렬은 데이터에 따라 달라집니다

linear layer는 고정된 weight로 섞습니다. 어떤 입력에도 같은 행렬을 씁니다. attention은 섞는 행렬을 *입력에서* 만들어 냅니다. 학습되는 parameter는 projection뿐이고, sequence 길이에 묶인 parameter는 없습니다. 그래서 같은 weight로 token 10개도, 10,000개도 처리할 수 있습니다.

<details><summary>풀어 보기: B = 8, T = 100, d_k = 64입니다. score tensor에는 숫자가 몇 개 있습니까?</summary>

shape가 $(8, 100, 100)$이므로 $80{,}000$개입니다. $d_k$가 나타나지 않는다는 점에 주목하세요. dot product에서 합쳐져 사라집니다.

</details>

=== m1-l4 | mask: 누가 누구를 볼 수 있는지 정하기 | 20
어떤 token이 다른 token을 읽으면 안 될 때가 있습니다. 규칙은 간단합니다. softmax **전에** 그 score를 $-\\infty$로 바꿉니다. $e^{-\\infty} = 0$이므로 금지된 token의 weight는 정확히 0이 되고, 나머지의 합은 여전히 1입니다.

@lab visibility

**직접 해 보기**

1. **Causal**을 선택하고 세 번째 출력을 클릭하세요. 어떤 입력이 이 출력에 영향을 줄 수 있습니까?
2. **Bidirectional**로 바꿔 보세요. 이 스위치 하나가 GPT 계열과 BERT 계열 attention layer의 주된 차이입니다.

## 어디에서나 만나는 두 가지 mask

**Causal mask.** token $t$는 token $1 \\dots t$를 읽을 수 있습니다. 언어 모델은 모든 position에서 동시에 다음 token을 예측하도록 training하므로 이 mask가 필요합니다. mask가 없으면 position $t$는 position $t+1$에서 정답을 그대로 베낄 수 있습니다.

**Padding mask.** 한 batch 안의 sequence들은 길이가 서로 다르므로 짧은 것에는 padding을 붙입니다. padding에는 아무 의미가 없으므로 읽으면 안 됩니다.

\`\`\`python
T = scores.size(-1)
allowed = torch.ones(T, T, dtype=torch.bool, device=scores.device).tril()
scores = scores.masked_fill(~allowed, float("-inf"))
weights = scores.softmax(dim=-1)
\`\`\`

## 나중에 weight를 0으로 만들면 안 될까요?

softmax *뒤에* weight에 0/1 mask를 곱하면 행의 합이 더 이상 1이 아닙니다. 더 나쁜 점은 금지된 score가 이미 분모에 영향을 주었으므로 정보가 새어 나갔다는 것입니다.

함정이 하나 더 있습니다. 한 행의 **모든** 항목이 가려지면 softmax는 $0/0$을 계산하고 NaN을 돌려줍니다. 실제로는 아무것도 볼 수 없는 padding token의 행에서 이런 일이 생깁니다.

<details><summary>풀어 보기: T = 6일 때 causal mask가 허용하는 (query, key) 쌍은 몇 개입니까?</summary>

행 $t$는 $t$개를 허용하므로, 전체 $36$개 중 $1 + 2 + \\dots + 6 = \\frac{6 \\cdot 7}{2} = 21$개입니다.

</details>

=== m1-l5 | 여러 개의 head와 그 비용 | 25
softmax 하나는 가중 평균 하나를 줍니다. 하지만 token은 주어, 바로 앞 단어, 짝이 맞는 괄호처럼 여러 가지를 한꺼번에 필요로 할 때가 많습니다. **multi-head attention**은 작은 attention $h$개를 나란히 실행하며, 각각 자신만의 projection을 씁니다.

$$
d_{\\text{head}} = \\frac{d}{h}, \\qquad \\text{MHA}(X) = \\operatorname{Concat}(o_1, \\dots, o_h)\\,W_O
$$

> @shapes $o_1$ 4x2 q | T \\times d_{\\text{head}} ; , ; $o_2$ 4x2 k | T \\times d_{\\text{head}} ; = ; $\\operatorname{Concat}$ 4x4 x | T \\times d
> @shapes $\\operatorname{Concat}$ 4x4 x | T \\times d ; × ; $W_O$ 4x4 s | d \\times d ; = ; $\\text{MHA}(X)$ 4x4 v | T \\times d
>
> **말로 풀면.** width를 같은 크기로 나누고, head마다 자기 몫에서 attention을 계산한 뒤, 결과를 나란히 놓고 섞습니다. 그림에는 head가 $h = 2$개 있습니다.
>
> - $d$: 모델의 width, 곧 각 token의 행 길이입니다.
> - $h$: head의 개수입니다.
> - $d_{\\text{head}}$: head 하나 안에서 쓰는 query, key, value의 길이입니다.
> - $o_1, \\dots, o_h$: 각 head의 출력입니다.
> - $\\operatorname{Concat}$: 출력들을 열 방향으로 나란히 붙이는 것입니다.
> - $W_O$: head들을 섞는, 학습되는 행렬입니다.

각 head는 더 작은 공간에서 일하므로 전체 계산량은 전체 width를 쓰는 head 하나와 거의 같습니다. 마지막의 $W_O$는 중요합니다. concatenation은 head의 출력을 나란히 놓기만 하고, $W_O$가 있어야 그 출력들이 섞일 수 있습니다.

\`\`\`python
B, T, d = x.shape
q = W_q(x).view(B, T, h, d // h).transpose(1, 2)  # (B, h, T, d_head)
k = W_k(x).view(B, T, h, d // h).transpose(1, 2)
v = W_v(x).view(B, T, h, d // h).transpose(1, 2)
o = F.scaled_dot_product_attention(q, k, v, is_causal=True)
o = W_o(o.transpose(1, 2).reshape(B, T, d))
\`\`\`

\`transpose\`는 \`h\`를 batch 축 옆으로 옮겨 각 head가 독립적으로 attention을 하게 합니다. 곧바로 \`.view(B, h, T, d // h)\`를 호출하면 shape는 맞지만 token과 feature가 뒤섞입니다.

## Parameter 수

bias가 없고 $d_k = d_v = d/h$이면 네 행렬 $W_Q, W_K, W_V, W_O$는 각각 $d \\times d$입니다.

$$
\\text{params} = 4d^2
$$

> @shapes $W_Q$ 4x4 q | d \\times d ; , ; $W_K$ 4x4 k | d \\times d ; , ; $W_V$ 4x4 v | d \\times d ; , ; $W_O$ 4x4 s | d \\times d
>
> **말로 풀면.** 행과 열이 각각 $d$개인 정사각형 행렬이 4개 있습니다.
>
> - $\\text{params}$: layer에서 학습되는 숫자의 개수입니다.
> - $d$: 모델의 width입니다. 이 값을 두 배로 늘리면 개수는 네 배가 됩니다.

head 수는 식에 나타나지 않습니다. head 수를 늘려도 parameter는 늘지 않습니다.

## 계산량과 메모리

| | layer 하나의 비용 |
|---|---|
| score 행렬, 계산량 | $O(T^2 d)$ |
| attention weight, 저장할 경우의 메모리 | $O(h T^2)$ |
| projection | $O(T d^2)$ |

context를 두 배로 늘리면 attention 계산량은 **네 배**가 됩니다. FlashAttention처럼 메모리를 아끼는 kernel은 $T \\times T$ 행렬을 저장하지 않지만, 계산량은 여전히 길이의 제곱에 비례합니다. 이 제곱을 없애려면 무엇을 포기해야 하는지는 module 4에서 다룹니다.

<details><summary>풀어 보기: d = 512, h = 8입니다. parameter는 몇 개이고 head의 크기는 얼마입니까?</summary>

parameter는 $4 \\cdot 512^2 = 1{,}048{,}576$개입니다. 각 head는 $512/8 = 64$ dimension입니다.

</details>

<details><summary>설명해 보기: 동료가 "attention weight를 보면 모델이 왜 그런 결정을 했는지 알 수 있다"고 말합니다. 뭐라고 답하겠습니까?</summary>

weight는 한 layer의 한 head가 어디를 읽었는지 보여 줍니다. value 벡터에 무엇이 들어 있었는지, 뒤의 layer가 그 결과를 어떻게 썼는지, residual 경로가 그 layer를 우회해 무엇을 전달했는지는 보여 주지 않습니다. 유용한 단서이지만 완전한 설명은 아닙니다.

</details>
`,"../content/ko/m2.md":`# Transformer encoder와 decoder
attention이 어떻게 완전한 모델이 되는지, 그리고 mask가 모델의 용도를 어떻게 정하는지 살펴봅니다.

=== m2-l1 | Transformer block | 25
attention은 token들 **사이에서** 정보를 옮깁니다. feed-forward network는 각 token **안에서** 정보를 처리합니다. transformer block은 이 둘을 차례로 수행하고, 모델은 이런 block을 쌓은 것입니다.

$$
x \\leftarrow x + \\text{Attn}(\\text{Norm}(x)), \\qquad x \\leftarrow x + \\text{FFN}(\\text{Norm}(x))
$$

> @shapes $x$ 4x5 x | T \\times d ; + ; $\\text{Attn}(\\text{Norm}(x))$ 4x5 v | T \\times d ; = ; $x$ 4x5 x | T \\times d
>
> **말로 풀면.** 새로운 $x$는 이전 $x$에 sublayer가 계산한 결과를 더한 것입니다. 이 과정이 두 번 일어납니다. 한 번은 attention, 한 번은 feed-forward network입니다.
>
> - $x$: token마다 숫자 $d$개로 된 행입니다. shape가 변하지 않으므로 언제든 결과를 더할 수 있습니다.
> - $\\leftarrow$: "이렇게 바뀐다"는 뜻입니다. 왼쪽을 오른쪽 값으로 바꿉니다.
> - $\\text{Norm}$: 각 행을 일정한 크기로 맞춥니다.
> - $\\text{Attn}$과 $\\text{FFN}$: attention과 feed-forward network입니다.

**컨베이어 벨트**를 떠올리면 이해하기 쉽습니다. 각 token의 벡터 $x$가 벨트(*residual stream*)를 타고 이동합니다. 모든 sublayer는 벨트를 읽고, 무언가를 계산하고, 그 결과를 벨트에 *더합니다*. layer가 기존 내용을 상쇄하도록 학습하지 않는 한 아무것도 대체되지 않습니다.

## 각 부분이 있는 이유

**Residual connection.** $x + f(x)$의 도함수는 $1 + f'(x)$입니다. 여기서 1이 gradient에 수십 개의 layer를 곧바로 통과하는 길을 열어 줍니다.

**Normalization.** 벡터의 크기를 적절한 범위로 유지합니다. LayerNorm은 각 token에 대해 따로, 그 token의 feature들에 걸쳐 동작하므로 batch나 다른 token에 의존하지 않습니다. 최근의 많은 모델은 평균을 빼는 단계를 생략한 RMSNorm을 씁니다.

$$
\\text{RMSNorm}(x) = g \\odot \\frac{x}{\\sqrt{\\frac{1}{d}\\sum_i x_i^2}}
$$

> **말로 풀면.** 벡터의 모든 숫자를 그 벡터의 일반적인 크기로 나눈 뒤, 학습된 gain으로 자리마다 크기를 다시 조절합니다.
>
> - $x_i$: token 하나의 벡터에서 $i$번째 숫자입니다. 여기서 $i$는 token이 아니라 feature를 셉니다.
> - $\\sqrt{\\frac{1}{d}\\sum_i x_i^2}$: **root mean square**입니다. 숫자 $d$개를 제곱하고, 평균을 낸 뒤, 제곱근을 구합니다.
> - $g$: 학습되는 gain이며 feature마다 하나씩 있습니다.
> - $\\odot$: 같은 자리끼리 곱하기만 하고 더하지는 않습니다.
> - $x = (3, 4)$이고 gain이 모두 1인 예: root mean square는 $\\sqrt{(9 + 16)/2} \\approx 3.54$이므로 결과는 약 $(0.85, 1.13)$입니다.

**Feed-forward network.** 똑같은 작은 MLP를 모든 token에 따로 적용합니다. 고전적인 형태는 $4d$로 넓혔다가 원래 크기로 돌아옵니다.

$$
\\text{FFN}(x) = W_2\\,\\sigma(W_1 x), \\qquad \\text{params} \\approx 2 \\cdot d \\cdot 4d = 8d^2
$$

> @shapes $W_1$ 8x2 s | 4d \\times d ; × ; $x$ 2x1 x | d \\times 1 ; = ; $W_1 x$ 8x1 x | 4d \\times 1
> @shapes $W_2$ 2x8 s | d \\times 4d ; × ; $\\sigma(W_1 x)$ 8x1 x | 4d \\times 1 ; = ; $\\text{FFN}(x)$ 2x1 v | d \\times 1
>
> **말로 풀면.** 벡터를 네 배 길이로 늘리고, 비선형 함수로 구부린 뒤, 다시 원래 길이로 줄입니다.
>
> - $x$: token 하나의 벡터이며, 여기서는 숫자 $d$개로 된 열로 적었습니다.
> - $W_1, W_2$: 학습되는 두 행렬입니다. 각각 숫자가 $d \\cdot 4d$개이며, parameter 수는 여기에서 나옵니다.
> - $\\sigma$: ReLU나 GELU 같은 간단한 비선형 함수이며 숫자마다 따로 적용합니다.

attention의 $4d^2$와 비교해 보세요. 고전적인 block에서는 parameter의 약 3분의 2가 FFN에 있습니다.

## Pre-norm과 post-norm

2017년의 transformer는 덧셈 *뒤에* 정규화했습니다. 즉 $\\text{Norm}(x + f(x))$입니다. 이후의 언어 모델은 대부분 위의 수식처럼 각 sublayer의 *입력*을 정규화합니다. pre-norm에서는 벨트 자체를 block 사이에서 정규화하지 않으므로 gradient의 직접 경로가 그대로 유지되고, 깊은 모델을 training하기가 더 쉬워집니다.

\`\`\`python
class Block(nn.Module):
    def forward(self, x):
        x = x + self.attn(self.norm1(x))
        x = x + self.ffn(self.norm2(x))
        return x
\`\`\`

<details><summary>풀어 보기: d = 1024이고, 4x로 확장하는 고전적인 FFN을 쓰며, bias가 없습니다. norm을 제외하면 block 하나의 parameter는 몇 개입니까?</summary>

attention은 $4 \\cdot 1024^2 = 4{,}194{,}304$개입니다. FFN은 $8 \\cdot 1024^2 = 8{,}388{,}608$개입니다. 합계는 $12d^2 = 12{,}582{,}912$개입니다.

</details>

=== m2-l2 | Encoder: 모든 것을 한꺼번에 읽기 | 20
**encoder**는 bidirectional self-attention을 씁니다. 모든 token이 입력 전체를 봅니다. 출력은 token마다 하나씩 나오는, context를 반영한 벡터입니다.

@lab visibility

"The **bank** of the river"를 생각해 보세요. 의미를 결정하는 단어 "river"는 "bank" *뒤에* 나옵니다. bidirectional layer는 이 단어를 바로 이용할 수 있습니다. "bank" 위치의 causal layer는 그럴 수 없습니다.

## Encoder는 어떻게 training할까요?

bidirectional 모델은 단순한 다음 token 예측으로 training할 수 없습니다. 각 token이 이미 정답을 보고 있기 때문입니다. BERT의 해결책은 **masked language modeling**이었습니다. 입력 token 일부를 숨기고 양쪽의 token을 이용해 예측하는 방법입니다.

> The capital of [MASK] is Paris. → France

모델은 숨긴 position에서만 배우므로, 한 번의 pass에서 training 신호를 주는 token은 일부(BERT에서는 15%)뿐입니다. causal 모델은 모든 position에서 예측을 얻습니다.

## Encoder가 잘하는 일

- 분류, 태깅, 정보 추출.
- 검색용 embedding. 보통 token 벡터들을 pooling하여 하나로 만듭니다.
- 답하기 전에 입력 전체를 볼 수 있는 모든 작업.

## 바로 할 수 없는 일

encoder에는 텍스트를 왼쪽에서 오른쪽으로 생성하는 자연스러운 방법이 없습니다. 앞의 token들이 새 token을 볼 수 있으므로 token이 하나 추가될 때마다 앞의 표현이 모두 바뀌고, 따라서 단계 사이에 아무것도 재사용할 수 없습니다.

<details><summary>설명해 보기: 두 문장에서 "bank"의 encoder embedding은 서로 다른데 word2vec embedding은 같은 이유는 무엇입니까?</summary>

word2vec은 단어마다 고정된 벡터 하나를 저장합니다. encoder에서는 "bank"의 벡터가 *이* 문장의 다른 단어들에 대한 attention으로 갱신되므로, 최종 값이 context에 따라 달라집니다.

</details>

=== m2-l3 | Decoder: 다음에 올 것을 예측하기 | 25
**decoder-only** 모델은 causal mask를 쓰므로 position $t$는 token $1 \\dots t$에만 의존합니다. 따라서 $t$에서 나온 출력은 token $t+1$에 대한 정당한 예측이 됩니다. GPT 계열 모델이 여기에 속합니다.

## 한 번의 pass, 여러 개의 training 예제

sequence "the cat sat down"에서는 forward pass 한 번으로 모든 position에서 예측이 나옵니다.

| position이 보는 것 | 예측해야 하는 것 |
|---|---|
| the | cat |
| the cat | sat |
| the cat sat | down |

training 중에는 모델이 다른 token을 예측했을 상황이라도 항상 실제 앞 token들을 넣어 줍니다. 이것을 **teacher forcing**이라고 하며, training은 여러 position을 병렬로 처리할 수 있지만 생성은 그럴 수 없는 이유입니다.

loss는 position들에 걸친 평균 cross-entropy입니다.

$$
\\mathcal{L} = -\\frac{1}{T-1}\\sum_{t=1}^{T-1} \\log p(x_{t+1} \\mid x_{1..t})
$$

> **말로 풀면.** 모든 position에서, 실제로 다음에 온 token에 모델이 준 확률을 봅니다. 그 확률의 log에 마이너스를 붙이고 position 전체에 대해 평균을 냅니다.
>
> - $\\mathcal{L}$: **loss**이며, training이 줄이려고 하는 숫자 하나입니다.
> - $T$: token의 개수입니다. 마지막 token 뒤에는 아무것도 없으므로 예측은 $T-1$개입니다.
> - $x_{1..t}$: 모델이 지금까지 본 token들이고, $x_{t+1}$은 실제로 다음에 오는 token입니다.
> - $p(\\cdot \\mid \\cdot)$: 세로선 오른쪽이 주어졌을 때 왼쪽이 나올 확률입니다.
> - $-\\log p$: 벌점입니다. $p = 1$이면 0, $p = 0.5$이면 약 0.69, $p = 0.01$이면 약 4.6입니다.

**Perplexity**는 $e^{\\mathcal{L}}$입니다. perplexity가 8이라는 것은 모델이 평균적으로, 확률이 같은 token 8개 중에서 고르는 것만큼 불확실하다는 뜻입니다.

## 누구나 한 번은 겪는 off-by-one

\`\`\`python
logits = model(tokens)            # (B, T, vocab)
loss = F.cross_entropy(
    logits[:, :-1].reshape(-1, vocab),   # predictions made at positions 0..T-2
    tokens[:, 1:].reshape(-1),           # the tokens that followed
)
\`\`\`

shift를 잊으면 모델은 지금 보고 있는 바로 그 token을 예측하게 됩니다. loss는 금세 0 근처로 떨어지지만 모델은 쓸모 있는 것을 전혀 배우지 못합니다. **지나치게 좋은 loss는 이상 증상입니다.** causal mask가 빠졌을 때도 같은 증상이 나타납니다.

## 벡터에서 token으로

한 position의 최종 벡터는 마지막 norm을 거친 다음, vocabulary 크기로 보내는 linear map을 통과합니다. softmax가 이것을 분포로 만들고, 여기에서 가장 확률이 높은 token을 고르거나 sampling합니다. 많은 모델은 이 map에 입력 embedding 행렬을 재사용하여(*weight tying*) parameter $|V| \\cdot d$개를 아낍니다.

<details><summary>풀어 보기: 모델이 세 개의 올바른 다음 token에 확률 1/2, 1/4, 1/8을 주었습니다. perplexity는 얼마입니까?</summary>

음의 로그 확률의 평균은 $\\frac{\\ln 2 + \\ln 4 + \\ln 8}{3} = \\frac{6 \\ln 2}{3} = 2\\ln 2$입니다. perplexity는 $e^{2 \\ln 2} = 4$입니다.

</details>

=== m2-l4 | Cross-attention과 아키텍처 선택 | 25
원래의 transformer는 번역을 위해 만들어졌고 두 부분을 모두 썼습니다. **encoder**는 source 문장을 읽습니다. **decoder**는 번역문을 쓰면서 **cross-attention**으로 encoder의 출력을 봅니다.

cross-attention에서는 역할이 두 sequence로 나뉩니다.

$$
Q = X_{\\text{dec}}W_Q, \\qquad K = X_{\\text{enc}}W_K, \\qquad V = X_{\\text{enc}}W_V
$$

> @shapes $Q$ 3x3 q@r2 | T \\times d_k ; × ; $K^\\top$ 3x5 k | d_k \\times S ; = ; $QK^\\top$ 3x5 s@r2 | T \\times S
>
> **말로 풀면.** 보통의 attention과 같습니다. 다만 질문은 한 sequence에서, 답은 다른 sequence에서 나옵니다.
>
> - $X_{\\text{dec}}$: decoder의 token 벡터이며, target token $T$개마다 행이 하나씩 있습니다.
> - $X_{\\text{enc}}$: encoder의 출력이며, source token $S$개마다 행이 하나씩 있습니다.
> - $W_Q, W_K, W_V$: 학습되는 행렬이며 self-attention에서와 역할이 같습니다.
> - 진한 행은 target token 하나의 것입니다. source token마다 score가 하나씩 있습니다.

decoder가 묻고 encoder가 답합니다. target에 token이 $T$개, source에 $S$개 있으면 score 행렬은 $T \\times S$ 직사각형입니다. source 전체를 이미 알고 있으므로 causal mask는 없습니다. source의 padding은 여전히 mask로 가립니다.

따라서 원래의 decoder block에는 sublayer가 세 개 있습니다. causal self-attention, cross-attention, 그리고 FFN 순서입니다.

lab에서 **Cross**를 선택하면 이 패턴을 볼 수 있습니다.

@lab visibility

## 세 가지 계열

| | Encoder-only | Decoder-only | Encoder–decoder |
|---|---|---|---|
| Self-attention | bidirectional | causal | 둘 다, 각 부분에 하나씩 |
| Cross-attention | 없음 | 없음 | 있음 |
| 일반적인 training | 가린 token 예측 | 다음 token 예측 | source → target |
| 예 | BERT | GPT, Llama | 원래의 Transformer, T5, Whisper |
| 잘 맞는 작업 | embedding, labeling | 자유로운 생성 | 번역, 음성을 텍스트로 변환 |

## 왜 decoder-only가 LLM의 기본이 되었을까요?

decoder-only 모델은 다른 계열을 흉내 낼 수 있습니다. source를 prompt에 넣고 이어서 쓰면 됩니다. 단순한 training 목표 하나로 모든 작업을 다룰 수 있고, 모든 token이 training 신호를 주며, prompt의 cache를 재사용할 수 있습니다. 그 대가로 prompt token을 causal 방식으로 읽으므로, prompt의 앞쪽 token은 뒤쪽 token을 절대 보지 못합니다.

encoder–decoder 모델이 여전히 적합한 경우도 있습니다. 음성을 넣고 텍스트를 얻는 것처럼 입력과 출력이 분명히 다른 종류일 때, 또는 입력을 한 번 읽고 여러 번 query할 때입니다.

<details><summary>풀어 보기: source는 token 30개, target은 12개, head는 8개입니다. 예제 하나의 cross-attention weight의 shape는 무엇입니까?</summary>

$(8, 12, 30)$입니다. 차례로 head, decoder에서 온 query, encoder에서 온 key입니다. 12개의 행은 각각 source token 30개에 걸친 합이 1입니다.

</details>

<details><summary>골라 보기: 단백질의 각 아미노산이 내부에 묻혀 있는지 표면에 노출되어 있는지 label을 붙여야 합니다. 어떤 계열을 고르겠습니까?</summary>

encoder-only입니다. sequence 전체를 볼 수 있고, position마다 label이 하나씩 필요하며, 양쪽의 잔기가 모두 중요합니다.

</details>

=== m2-l5 | 생성과 KV cache | 30
생성은 token을 예측하고, 뒤에 붙이고, 다시 실행하는 loop입니다. 단순하게 구현하면 $t$번째 단계에서 앞의 token $t$개를 모두 다시 처리합니다. causal mask 덕분에 그 token들의 key와 value는 *바뀌지 않았다*는 것이 보장되는데도 그렇습니다.

**KV cache**는 이 key와 value를 저장합니다. 각 단계에서는 새 token의 Q, K, V만 계산하고, 그 K와 V를 cache에 덧붙인 다음, 저장된 모든 것에 대해 attention을 수행합니다.

@lab kvcache

## Cache가 줄여 주는 것과 줄여 주지 않는 것

| | cache 없음 | cache 있음 |
|---|---|---|
| $t$번째 단계에서 처리하는 token | $t$ | $1$ |
| $T$단계 동안 처리하는 token | $\\frac{T(T+1)}{2}$ | $T$ |
| $t$번째 단계에서 읽는 key | query마다 $t$ | $t$ |

각 단계는 여전히 cache 전체를 읽으므로, token당 비용은 context가 길어질수록 계속 커집니다. cache가 없애는 것은 *반복되는* 계산이지, 길이의 제곱에 비례하는 총비용이 아닙니다.

## 이제는 메모리가 문제입니다

$$
\\text{bytes} = 2 \\times L \\times h_{kv} \\times d_{head} \\times T \\times B \\times \\text{bytes per value}
$$

> @shapes $K$ 5x3 k | T \\times d_{head} ; , ; $V$ 5x3 v | T \\times d_{head}
>
> **말로 풀면.** 보관해야 하는 숫자를 모두 센 다음, 숫자 하나의 크기를 곱합니다. 그림은 KV head 하나가 sequence 하나에 대해 저장하는 내용입니다. token마다 두 표에 행이 하나씩 늘어납니다.
>
> - $L$: layer의 개수입니다. layer마다 cache가 따로 있습니다.
> - $h_{kv}$: layer 하나에 있는 key-value head의 개수입니다.
> - $d_{head}$: key 하나 또는 value 하나에 들어 있는 숫자의 개수입니다.
> - $T$: 지금까지 저장한 token의 개수입니다.
> - $B$: batch 크기, 곧 동시에 처리하는 sequence의 개수입니다.
> - 값당 bytes: 16-bit 숫자는 2, 8-bit 숫자는 1입니다.

맨 앞의 2는 K와 V를 뜻합니다. layer 32개, 크기가 128인 head 32개, 16-bit 값, 8,192 tokens를 넣어 봅시다.

$$
2 \\cdot 32 \\cdot 32 \\cdot 128 \\cdot 8192 \\cdot 2 = 4{,}294{,}967{,}296 \\text{ bytes} = 4 \\text{ GiB}
$$

> **말로 풀면.** 같은 공식에 숫자를 같은 순서로 넣은 것입니다.
>
> - $2 \\cdot 32 \\cdot 32$: K와 V, layer 32개, layer마다 head 32개입니다.
> - $128 \\cdot 8192$: token마다 숫자 128개이고 token은 8,192개입니다.
> - 마지막 $2$: 숫자 하나에 2 bytes입니다. batch 크기는 1이므로 생략했습니다.
> - 1 GiB는 $1024^3$ bytes이며 약 $1.07 \\cdot 10^9$입니다.

이것이 대화 **하나**에 필요한 양입니다.

## Key와 value 공유하기

query head를 건드리지 않고도 $h_{kv}$를 줄일 수 있습니다.

- **Multi-head (MHA)**: query head마다 자신만의 K head와 V head가 있습니다.
- **Grouped-query (GQA)**: query head 여러 개가 한 그룹이 되어 K head와 V head를 하나씩 공유합니다.
- **Multi-query (MQA)**: 모든 query head가 K head와 V head를 하나씩만 두고 공유합니다.

query head가 32개이고 KV head가 8개이면 위의 cache는 4 GiB에서 1 GiB로 줄어듭니다. 품질은 보통 MQA에서 조금, GQA에서는 아주 조금 떨어지므로 최근 모델에서는 GQA가 흔합니다.

이 과정의 뒤에 나오는 두 아이디어는 같은 식을 다른 방향에서 공략합니다. linear attention은 $T$를 없애고(module 4와 5), quantization은 값 하나당 bytes를 줄입니다(module 7).

<details><summary>설명해 보기: encoder는 입력을 읽는 동안 왜 KV cache를 쓸 수 없을까요?</summary>

bidirectional attention에서는 새 token이 들어올 때마다 앞의 모든 token의 표현이 바뀌므로, 뒤쪽 layer에서 그 token들의 K와 V도 바뀝니다. cache는 과거가 고정되어 있어야 쓸 수 있고, causal mask가 보장하는 것이 바로 이 점입니다.

</details>
`,"../content/ko/m3.md":`# Rotary position embeddings (RoPE)
벡터를 일정 각도만큼 돌리면 attention이 두 token 사이의 거리를 알 수 있게 되는 원리를 배웁니다.

=== m3-l1 | Attention은 순서를 모릅니다 | 20
Attention 식을 다시 보세요. Position은 식 어디에도 나오지 않습니다. 입력 token의 순서를 섞으면 bidirectional self-attention layer는 같은 출력을 똑같이 섞인 순서로 내놓습니다. 이 성질을 **permutation equivariance**라고 합니다.

$$
\\text{Attn}(PX) = P\\,\\text{Attn}(X)
$$

> @shapes $P$ 3x3 s@perm | T \\times T ; × ; $X$ 3x4 x@r2 | T \\times d ; = ; $PX$ 3x4 x@r1 | T \\times d
>
> **말로 풀면.** token을 섞은 뒤 attention을 적용하든, attention을 적용한 뒤 결과를 섞든 똑같은 결과가 나옵니다.
>
> - $X$: 입력이며 token마다 행이 하나씩 있습니다.
> - $P$: **permutation 행렬**입니다. 행과 열마다 1(진한 칸)이 하나씩만 있고 나머지는 0입니다. 이 행렬을 곱하면 행의 순서만 바뀝니다.
> - $PX$: 같은 행들을 새로운 순서로 놓은 것입니다. 그림에서는 2번째 행이 맨 위로 올라갔습니다.

이런 layer에게 "dog bites man"과 "man bites dog"는 똑같은 단어 묶음입니다. Causal mask를 쓰면 뒤쪽 token이 더 많은 token을 보므로 순서 정보가 조금 새어 들어오지만, 그것만으로는 약한 신호입니다.

## 첫 번째 답: position 벡터 더하기

원래의 transformer는 각 token embedding에 벡터 $p_t$를 더했습니다.

$$
x_t \\leftarrow x_t + p_t
$$

> @shapes $x_t$ 1x5 x | 1 \\times d ; + ; $p_t$ 1x5 q | 1 \\times d ; = ; $x_t$ 1x5 x | 1 \\times d
>
> **말로 풀면.** token의 벡터에 position의 벡터를 같은 자리끼리 더합니다.
>
> - $x_t$: position $t$에 있는 token의 embedding입니다. 그 token이 *무엇*인지를 나타냅니다.
> - $p_t$: 길이가 같고 $t$에 따라서만 정해지는 벡터입니다. 그 token이 *어디*에 있는지를 나타냅니다.

여기에는 속도가 서로 다른 sine과 cosine을 썼습니다. GPT-2와 BERT는 position마다 벡터를 하나씩 학습했습니다. 두 방식 모두 약점이 있습니다.

- **내용과 position이 한 벡터를 같이 씁니다.** 모델은 둘을 구분해 두는 데 용량을 써야 합니다.
- **학습된 표에는 끝이 있습니다.** Position 벡터 1,024개로 학습한 모델에는 position 1,025에 쓸 벡터가 없습니다.
- **상대 거리가 간접적으로만 드러납니다.** $(x_m + p_m)^\\top W (x_n + p_n)$을 전개하면 항이 네 개 나오는데, 그중 어느 것도 저절로 $m - n$의 함수가 되지는 않습니다.

## 우리가 정말 원하는 것

언어에서 중요한 것은 대체로 **상대적인** position입니다. "이 명사 바로 앞의 형용사"는 position 5에서든 position 5,000에서든 같은 뜻이어야 합니다. 따라서 attention score가 다음과 같은 형태이기를 원합니다.

$$
\\text{score}(m, n) = f(\\text{content}_m, \\text{content}_n, \\; m - n)
$$

> **말로 풀면.** score는 두 token이 무엇인지, 그리고 얼마나 떨어져 있는지에 따라 달라질 수 있지만, 글의 어느 위치에 있는지에 따라 달라지면 안 됩니다.
>
> - $m$: 묻는 token(query)의 position입니다.
> - $n$: 읽히는 token(key)의 position입니다.
> - $\\text{content}_m, \\text{content}_n$: 두 token의 내용입니다.
> - $m - n$: 두 token 사이의 거리입니다.
> - $f$: 어떤 함수입니다. 중요한 것은 이 함수에 무엇이 들어가느냐입니다.

또한 추가 parameter가 필요 없고, 기존의 빠른 kernel을 그대로 쓸 수 있도록 일반적인 dot-product attention과 함께 동작하면 좋겠습니다. RoPE는 기하학적인 아이디어 하나로 이 모두를 해결합니다.

<details><summary>풀어 보기: position 정보도 mask도 없을 때, "bites"의 출력은 "dog bites man"과 "man bites dog"에서 어떻게 다를까요?</summary>

다르지 않습니다. "bites"의 query가 보는 key와 value의 집합이 같고, 가중합은 순서와 무관합니다. 두 출력은 완전히 같습니다.

</details>

=== m3-l2 | Rotation: 각도로 나타낸 position | 30
핵심 아이디어를 한 문장으로 쓰면 이렇습니다. **각 query와 key를 position에 비례하는 각도만큼 회전합니다**. Dot product는 두 벡터 *사이*의 각도에 따라 달라집니다. 둘 다 회전하면 회전 각도의 *차이*만 영향을 줍니다.

@lab ropeRotate

**직접 해 보기**

1. Score를 확인한 다음 **둘 다 1씩 이동**을 몇 번 누르세요. 두 화살표가 모두 돌지만 score는 변하지 않습니다.
2. $n$만 바꿔 보세요. 이번에는 간격이 바뀌므로 score도 바뀝니다.

## 2D의 경우

각도 $\\phi$만큼의 rotation은 다음 행렬입니다.

$$
R(\\phi) = \\begin{pmatrix} \\cos\\phi & -\\sin\\phi \\\\ \\sin\\phi & \\cos\\phi \\end{pmatrix}
$$

> **말로 풀면.** 숫자 두 개로 된 벡터에 이 행렬을 곱하면 화살표가 각도 $\\phi$만큼 시계 반대 방향으로 돕니다. 길이는 그대로입니다.
>
> - $\\phi$: 각도이며 그리스 문자 "phi"입니다.
> - $\\cos\\phi, \\sin\\phi$: 화살표 $(1, 0)$이 회전한 뒤에 도착하는 자리입니다. 이것이 첫 번째 열입니다.
> - 두 번째 열은 화살표 $(0, 1)$이 도착하는 자리입니다.
> - 예: $\\phi = 90°$이면 화살표 $(1, 0)$은 $(0, 1)$이 됩니다.

Position $m$의 query는 $m\\theta$만큼, position $n$의 key는 $n\\theta$만큼 회전합니다.

$$
(R(m\\theta)\\,q)^\\top (R(n\\theta)\\,k) = q^\\top R(m\\theta)^\\top R(n\\theta)\\, k = q^\\top R\\big((n-m)\\theta\\big)\\, k
$$

> @shapes $q^\\top$ 1x2 q | 1 \\times 2 ; × ; $R\\big((n-m)\\theta\\big)$ 2x2 s | 2 \\times 2 ; × ; $k$ 2x1 k | 2 \\times 1 ; = ; $\\text{score}$ 1x1 s | 1 \\times 1
>
> **말로 풀면.** 두 벡터를 각자의 position만큼 돌려서 얻은 score는, key만 두 position의 차이만큼 돌려서 얻은 score와 같습니다.
>
> - $q, k$: query와 key이며 여기서는 숫자가 두 개씩 있습니다.
> - $q^\\top k$: dot product $q \\cdot k$를 행과 열의 곱으로 적은 것입니다.
> - $m, n$: query와 key의 position입니다.
> - $\\theta$: position 하나마다 벡터가 도는 각도이며 그리스 문자 "theta"입니다.

여기에는 두 가지 사실이 쓰입니다. Rotation의 transpose는 반대 방향의 rotation이고, rotation을 이어서 적용하면 각도가 더해집니다. 그래서 position $m$과 position $n$은 사라지고 $n - m$만 남습니다.

## 계산 예

$q = k = (1, 0)$이고 $\\theta = 30°$라고 합시다. Position이 $m = 5$, $n = 7$이면 다음과 같습니다.

- $q$는 $150°$, $k$는 $210°$만큼 돕니다.
- 둘 사이의 각도는 $60°$이므로 score는 $\\cos 60° = 0.5$입니다.

Position 105와 107에서도 score는 똑같이 $0.5$입니다.

## 기억해 둘 세 가지 성질

- **Rotation은 길이를 보존합니다.** $\\lVert R q \\rVert = \\lVert q \\rVert$이므로 RoPE는 token의 "목소리 크기"를 바꾸지 않습니다.
- **Value는 회전하지 않습니다.** RoPE가 바꾸는 것은 *누가 누구에게 attend하는가*이며, 전달되는 내용은 바꾸지 않습니다.
- **학습할 것이 없습니다.** 각도는 공식으로 정해져 있습니다.

<details><summary>풀어 보기: q = k = (1, 0), θ = 0.5 rad, position은 m = 2, n = 6입니다. Score는 얼마일까요?</summary>

간격이 $4$이므로 각도는 $4 \\cdot 0.5 = 2$ rad이고 score는 $\\cos 2 \\approx -0.416$입니다. 두 token의 내용은 완전히 같지만, 이 거리에서 이 dimension 쌍은 attention을 *억제*합니다.

</details>

=== m3-l3 | 속도가 다른 여러 개의 시계 | 25
Rotation 하나만 쓰면 한 바퀴를 돌아 제자리로 온다는 문제가 있습니다. $\\theta = 30°$이면 간격이 12 tokens일 때와 0일 때가 똑같아 보입니다. 해결책은 시계와 같습니다. 초침은 정밀하지만 1분마다 같은 자리로 돌아오고, 시침은 거칠지만 반나절을 나타냅니다. 둘을 함께 보면 긴 범위에서도 시각을 혼동하지 않습니다.

RoPE는 크기가 $d$인 head를 $d/2$개의 쌍으로 나누고, 각 쌍을 서로 다른 속도로 돌립니다.

$$
\\theta_i = \\text{base}^{-2i/d}, \\qquad i = 0, 1, \\dots, \\tfrac{d}{2} - 1
$$

> @shapes $q$ 1x8 q@pairs | 1 \\times d
>
> **말로 풀면.** 그림처럼 벡터를 숫자 두 개씩 묶어 쌍으로 나눕니다. 쌍마다 속도가 다르며, 뒤로 갈수록 느려집니다.
>
> - $d$: head의 크기입니다. 따라서 쌍은 $d/2$개입니다.
> - $i$: 몇 번째 쌍인지를 0부터 셉니다. 여기서는 token을 세지 않습니다.
> - $\\theta_i$: 쌍 $i$가 token 하나마다 도는 각도이며 단위는 radian입니다.
> - $\\text{base}^{-2i/d}$: 지수가 음수이면 "1을 그 값으로 나눈다"는 뜻이므로 $1/\\text{base}^{2i/d}$과 같습니다.
> - $d = 4$이고 base가 10,000인 예: $\\theta_0 = 1$, $\\theta_1 = 0.01$입니다.

Base로는 보통 10,000을 씁니다. 쌍 0은 token마다 1 radian씩 돕니다. 마지막 쌍은 token마다 약 $1/10{,}000$ radian씩 돕니다.

@lab ropeFreq

**직접 해 보기**

1. Heatmap에서 위쪽 행(빠른 쌍)과 아래쪽 행(느린 쌍)을 비교하세요.
2. Base를 키워 보세요. 느린 쌍이 더 느려지므로, 이 구간에서 거의 변하지 않는 행이 늘어납니다.

## 전체 score

각 쌍은 따로 기여하므로 전체 score는 2D 결과의 합입니다.

$$
\\text{score}(m,n) = \\sum_{i=0}^{d/2-1} q_{(i)}^\\top R\\big((n-m)\\theta_i\\big)\\,k_{(i)}
$$

> **말로 풀면.** 쌍마다 2차원 score를 따로 계산한 다음 모두 더합니다.
>
> - $q_{(i)}, k_{(i)}$: query와 key에서 쌍 $i$에 속하는 숫자 두 개입니다.
> - $n - m$: 두 token 사이의 간격입니다.
> - $R\\big((n-m)\\theta_i\\big)$: 그 간격에 해당하는 rotation이며, 쌍 $i$의 속도로 돕니다.
> - $\\sum_{i=0}^{d/2-1}$: 첫 번째 쌍부터 마지막 쌍까지 모두 더하라는 뜻입니다.

$q$와 $k$가 같고 각 쌍의 에너지가 같으면 이 값은 $\\sum_i \\cos((n-m)\\theta_i)$에 비례합니다. 합은 간격 0에서 가장 크고 거리가 멀어질수록 줄어듭니다. 다만 빠른 쌍들이 서로 어긋나기 때문에 고르게 줄어들지는 않습니다. 그 결과 가까운 token을 약하게 선호하는 성질이 기본으로 들어 있습니다. 각 쌍에 무엇을 넣을지는 모델이 학습하므로, 모델은 이 성질을 이용할 수도 있고 무시할 수도 있습니다.

## Wavelength

한 쌍의 **wavelength**는 한 바퀴를 도는 데 걸리는 token 수입니다.

$$
\\lambda_i = \\frac{2\\pi}{\\theta_i} = 2\\pi \\cdot \\text{base}^{2i/d}
$$

> **말로 풀면.** 한 바퀴의 각도를 token 하나마다 도는 각도로 나누면, 제자리로 돌아오는 데 걸리는 token 수가 나옵니다.
>
> - $\\lambda_i$: 쌍 $i$의 wavelength이며 단위는 token입니다. 그리스 문자 "lambda"입니다.
> - $2\\pi$: radian으로 나타낸 한 바퀴이며 약 6.28입니다.
> - $\\theta_i$: 쌍 $i$가 token 하나마다 도는 각도입니다.

쌍 0은 6.28 tokens마다 반복됩니다. Base가 10,000이면 가장 느린 쌍들의 wavelength는 $2\\pi \\cdot 10{,}000 \\approx 62{,}832$ tokens에 가까워집니다.

<details><summary>풀어 보기: d = 8, base = 10,000입니다. 네 개의 θ 값은 얼마일까요?</summary>

지수가 $0, -\\tfrac{1}{4}, -\\tfrac{1}{2}, -\\tfrac{3}{4}$이므로 $\\theta = 1, 0.1, 0.01, 0.001$입니다.

</details>

=== m3-l4 | 코드로 보는 RoPE | 25
실제로는 rotation 행렬을 만들지 않습니다. 각 쌍에 대해 rotation을 직접 풀어 씁니다.

$$
\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} x_1\\cos\\phi - x_2\\sin\\phi \\\\ x_1\\sin\\phi + x_2\\cos\\phi \\end{pmatrix}
$$

> **말로 풀면.** 새로운 숫자는 각각 이전 숫자 두 개를 섞은 것입니다. rotation 행렬의 곱을 풀어 쓴 것일 뿐입니다.
>
> - $x_1, x_2$: 회전하기 전 한 쌍의 숫자 두 개입니다.
> - $x_1', x_2'$: 회전한 뒤의 같은 쌍입니다. 작은 표시는 "새로운 값"이라는 뜻입니다.
> - $\\phi$: 각도이며, token의 position에 이 쌍의 속도를 곱한 값입니다.
> - 예: $\\phi = 90°$이면 쌍 $(x_1, x_2)$는 $(-x_2, x_1)$이 됩니다.

\`\`\`python
def rope_cache(T, d_head, base=10000.0, start=0):
    inv_freq = base ** (-torch.arange(0, d_head, 2).float() / d_head)  # (d_head/2,)
    pos = torch.arange(start, start + T).float()
    angles = torch.outer(pos, inv_freq)                                # (T, d_head/2)
    return angles.cos(), angles.sin()

def apply_rope(x, cos, sin):
    # x: (B, h, T, d_head)
    x1, x2 = x[..., 0::2], x[..., 1::2]
    out = torch.stack((x1 * cos - x2 * sin,
                       x1 * sin + x2 * cos), dim=-1)
    return out.flatten(-2)

q, k = apply_rope(q, cos, sin), apply_rope(k, cos, sin)   # not v
\`\`\`

## 적용하는 위치

RoPE는 head로 나눈 다음, **모든 attention layer 안에서** Q와 K에 적용합니다. 모델의 맨 아래에서 한 번만 더하는 additive embedding과 다른 점입니다. Residual stream 자체에는 회전된 벡터가 들어가지 않습니다.

## 오류 없이 실행되는 실수

- **생성할 때 잘못된 position.** KV cache를 쓰면 새 token의 position은 0이 아니라 $t$입니다. 0에서 시작하는 길이 1의 sequence로 각도를 만들면 생성된 token이 모두 맨 앞에 있는 것으로 처리됩니다. Training은 멀쩡해 보이지만 생성 결과는 엉망이 됩니다.
- **V까지 회전.** 그러면 value가 absolute position에 따라 달라지고, 상대 거리에만 의존하는 깔끔한 성질이 사라집니다.
- **쌍을 짓는 규칙의 혼용.** 어떤 코드는 이웃끼리 $(0,1), (2,3), \\dots$로 짝짓고, 어떤 코드는 앞쪽 절반과 뒤쪽 절반을 $(0, d/2), \\dots$로 짝짓습니다. 둘 다 올바른 RoPE입니다. 하지만 한 규칙으로 학습한 weights를 다른 규칙으로 쓰면 dimension의 순서를 맞게 바꾸지 않는 한 결과가 틀립니다.
- **정밀도가 낮은 각도.** 16-bit float에서는 큰 position의 정확도가 떨어집니다. 각도는 32-bit로 계산하세요.

## Cache와 잘 맞습니다

Cache에는 회전한 *뒤*의 key를 저장합니다. Key의 각도는 자기 position에만 달려 있으므로 sequence가 길어져도 갱신할 필요가 없습니다. 상대 거리 자체를 저장하는 방식이라면 매 step마다 모든 항목을 갱신해야 합니다.

<details><summary>스스로 확인하기: apply_rope를 unit test로 어떻게 검사할까요?</summary>

좋은 테스트가 두 가지 있습니다. (1) norm이 변하지 않는지 봅니다: \`apply_rope(x).norm(dim=-1) == x.norm(dim=-1)\`. (2) 두 position을 같은 양만큼 옮겨도 \`q @ k.T\`가 변하지 않는지 봅니다. 두 테스트 모두 비교용 구현이 필요 없습니다.

</details>

=== m3-l5 | Context window 늘리기 | 25
RoPE는 어떤 position에서도 정의됩니다. 그런데 왜 4,096 tokens로 학습한 모델이 32,768 tokens에서는 실패할까요? 느린 쌍들이 **training에서 한 번도 나오지 않은** 각도에 도달하기 때문입니다. 공식은 extrapolation이 되지만 학습된 weights는 그렇지 않습니다.

## 늘리는 세 가지 방법

**Position interpolation (PI).** 새 범위를 원래 범위 안으로 압축합니다. 4k에서 16k로 늘리려면 모든 position을 4로 나눕니다.

$$
m \\rightarrow m / s, \\qquad s = \\frac{L_{\\text{new}}}{L_{\\text{train}}}
$$

> **말로 풀면.** token들이 실제보다 더 가까이 붙어 있는 것처럼 다룹니다. 그러면 가장 긴 입력도 모델이 본 적 있는 길이로 보입니다.
>
> - $m$: token의 position입니다.
> - $s$: 늘리는 배율, 곧 새 범위가 몇 배 더 긴지입니다.
> - $L_{\\text{new}}, L_{\\text{train}}$: 원하는 길이와 training에 쓴 길이입니다.
> - 예: 4,096 tokens에서 16,384 tokens로 늘리면 $s = 4$이므로 position 8,000을 position 2,000으로 다룹니다.

이제 모든 각도가 학습한 범위 안에 있습니다. 단점은 빠른 쌍도 함께 느려져 이웃한 token을 구분하기가 더 어려워진다는 것입니다.

**Base 키우기 (NTK-aware scaling).** Base를 키우면 느린 쌍은 많이 느려지고 빠른 쌍은 거의 변하지 않습니다. 쌍 0은 항상 $\\theta_0 = \\text{base}^0 = 1$입니다. 가까운 거리의 정밀도는 유지되고 먼 거리의 범위가 늘어납니다.

**YaRN.** 쌍을 wavelength에 따라 다르게 다룹니다. 빠른 쌍은 그대로 두고, 느린 쌍은 완전히 interpolation하고, 그 사이는 둘을 섞습니다. Attention temperature도 조금 조정합니다. 보통 짧은 fine-tuning만으로 충분합니다.

@lab ropeFreq

어떤 모델은 처음부터 큰 base로 학습해서 이 문제를 피합니다. 예를 들어 Qwen3-Next는 \`rope_theta\`를 10,000,000으로 설정하고 262,144 tokens를 기본으로 지원합니다.

## Partial rotary

모든 dimension을 회전할 필요는 없습니다. \`partial_rotary_factor = 0.25\`이고 head 크기가 256이면 64개 dimension만 회전합니다. 나머지 192개는 거리의 영향을 전혀 받지 않는 순수한 내용을 담습니다.

## RoPE가 항상 필요할까요?

RoPE는 *순서를 모르는* attention의 문제를 해결합니다. Gated DeltaNet 같은 recurrent layer는 token을 순서대로 처리하므로 이미 position을 어느 정도 압니다. Module 8에서는 이런 이유로 attention layer에서 position encoding을 완전히 뺀 모델인 Kimi Linear를 살펴봅니다.

## "Supports 1M tokens"라는 말에 주의하세요

Position encoding은 긴 입력이 모델에게 *형식상 올바른지*를 결정합니다. 모델이 그 입력을 실제로 *활용*할 수 있는지는 실험으로 확인할 문제입니다. Config에 적힌 최대 길이만 보지 말고 long-context 과제의 결과를 찾아보세요.

<details><summary>풀어 보기: position interpolation으로 8,192 tokens에서 32,768 tokens로 늘립니다. 쌍 0의 wavelength는 어떻게 될까요?</summary>

$s = 4$이므로 모든 쌍이 4배 느리게 돕니다. 쌍 0의 wavelength는 $6.28$ tokens에서 $25.1$ tokens로 늘어납니다. 다른 방법들이 피하려는 것이 바로 이 가까운 거리의 정밀도 손실입니다.

</details>
`,"../content/ko/m4.md":`# Linear attention: 두 세계를 잇는 다리
계속 커지는 cache를 크기가 고정된 memory로 바꾸면 무엇을 얻고 무엇을 잃는지 배웁니다.

=== m4-l1 | 모든 것을 기억하는 대가 | 20
표준 attention은 단순하지만 확실한 방법으로 완벽한 recall을 얻습니다. 과거의 key와 value를 모두 보관하고, 새 token마다 그 전부를 다시 읽습니다. 그래서 context 길이 $T$에 따라 커지는 비용이 두 가지 생깁니다.

- **계산**: 생성하는 token마다 $O(T)$, 전체로는 $O(T^2)$입니다.
- **메모리**: $O(T)$ 크기의 KV cache가 필요합니다.

Recurrent network는 성격이 정반대입니다. **크기가 고정된** state를 들고 다니므로 10번째 token이든 10 million번째 token이든 비용이 같습니다. 대신 기억할 가치가 있는 것을 모두 그 state 안에 압축해 넣어야 합니다.

@lab hybrid

슬라이더를 움직여 두 종류의 memory가 어떻게 커지는지 비교하세요. 누군가 linear 모델이 메모리를 절약한다고 말하면 두 선이 만나는 crossover 지점부터 확인해야 합니다. 그보다 짧은 길이에서는 고정된 state가 오히려 cache보다 *큽니다*.

## 다음 두 module의 질문

> Attention의 query–key–value 인터페이스를 유지하면서, 과거를 크기가 고정된 state에 저장하는 layer를 만들 수 있을까요?

만들 수 있습니다. 답은 세 단계로 나옵니다.

1. **Linear attention**: softmax를 없애면 과거가 행렬 하나로 합쳐집니다.
2. **Decay**: 오래된 내용이 흐려지게 해서 행렬이 가득 차지 않게 합니다.
3. **Delta rule**: 예전 내용 위에 쌓지 않고 예전 내용을 교체합니다.

Gated DeltaNet은 2단계와 3단계를 합친 것입니다. 이 module에서는 1단계와 2단계를 다룹니다.

<details><summary>풀어 보기: attention layer 하나에 크기 128인 KV head가 8개 있습니다. Linear layer 하나는 head 16개를 저장하며, 각각 128 × 128 행렬입니다. 정밀도는 같습니다. Context 길이가 얼마일 때 둘의 크기가 같을까요?</summary>

Cache는 값 $2 \\cdot 8 \\cdot 128 \\cdot T = 2048\\,T$개, state는 값 $16 \\cdot 128^2 = 262{,}144$개입니다. 둘은 $T = 128$ tokens에서 같아집니다. 그보다 길어지면 linear layer가 더 작습니다.

</details>

=== m4-l2 | 괄호 옮기기 | 25
행렬 곱셈에는 결합법칙 $(AB)C = A(BC)$가 성립합니다. 결과는 같지만 *비용*은 크게 다를 수 있습니다. Linear attention은 이 사실을 바탕으로 합니다.

Softmax가 없다면 attention은 다음과 같습니다.

$$
O = (QK^\\top)\\,V = Q\\,(K^\\top V)
$$

> @shapes $Q$ 5x2 q | T \\times d ; × ; $K^\\top$ 2x5 k | d \\times T ; = ; $QK^\\top$ 5x5 s | T \\times T
> @shapes $K^\\top$ 2x5 k | d \\times T ; × ; $V$ 5x2 v | T \\times d ; = ; $K^\\top V$ 2x2 m | d \\times d
>
> **말로 풀면.** 어느 순서로 계산해도 답은 같습니다. 첫 번째 순서는 token 쌍마다 칸이 하나씩 있는 큰 표를 만듭니다. 두 번째 순서는 글이 길어져도 커지지 않는 작은 표를 만듭니다.
>
> - $O$: 출력이며 token마다 행이 하나씩 있습니다.
> - $Q, K, V$: query, key, value이며 token마다 행이 하나씩 있습니다.
> - $T$: token의 개수이고, $d$는 각 query, key, value의 길이입니다.
> - 괄호는 어느 곱을 먼저 계산하는지 나타냅니다. $\\sqrt{d_k}$로 나누는 scaling은 여기서 생략했습니다.

| 순서 | 중간 결과 | 비용 |
|---|---|---|
| $(QK^\\top)V$ | $T \\times T$ | $O(T^2 d)$ |
| $Q(K^\\top V)$ | $d \\times d$ | $O(T d^2)$ |

오른쪽 형태의 비용은 $T$에 대해 linear입니다. $T \\times T$ 행렬은 아예 만들어지지 않습니다.

## 걸림돌은 softmax입니다

Softmax는 $QK^\\top$의 원소마다 적용되므로 이 행렬을 먼저 만들어야 하고, 따라서 괄호를 옮길 수 없습니다. Linear attention은 softmax similarity 대신 **두 부분의 곱으로 분해되는** similarity를 씁니다.

$$
\\text{sim}(q, k) = \\phi(q)^\\top \\phi(k)
$$

> **말로 풀면.** 먼저 query와 key를 따로따로 바꾼 다음, 그 결과로 평범한 dot product를 계산합니다.
>
> - $\\text{sim}(q, k)$: 둘이 얼마나 비슷한지를 나타냅니다. softmax attention의 $e^{q \\cdot k}$ 자리에 들어갑니다.
> - $\\phi(q), \\phi(k)$: 바꾼 뒤의 query와 key입니다. 여기서 $\\phi$는 module 3의 각도가 아니라 함수입니다.
> - $\\phi(q)^\\top \\phi(k)$: 행과 열의 곱이며 숫자 하나입니다.

여기서 $\\phi$는 각 벡터에 따로 적용하는 feature map입니다. Katharopoulos et al. (2020)은 항상 양수인 $\\phi(x) = \\text{elu}(x) + 1$을 썼습니다. Normalization을 유지하면 출력은 다음과 같습니다.

$$
o_t = \\frac{\\sum_{i \\le t} v_i\\,\\big(\\phi(k_i)^\\top \\phi(q_t)\\big)}{\\sum_{i \\le t} \\phi(k_i)^\\top \\phi(q_t)}
$$

> **말로 풀면.** 레슨 1과 마찬가지로 value의 가중 평균입니다. 비슷한 정도를 재는 방법만 새롭습니다.
>
> - $o_t$: token $t$의 출력입니다.
> - $\\sum_{i \\le t}$: token $t$와 그 앞의 모든 token에 대해 더하고, 뒤의 token은 더하지 않습니다.
> - 분자: 각 value $v_i$에, 그 key와 query $q_t$가 비슷한 정도를 곱한 값입니다.
> - 분모: 비슷한 정도를 모두 더한 값입니다. 그래서 weight의 합이 1이 됩니다.

DeltaNet 계열을 비롯한 이후의 여러 모델은 분모를 없애고 다른 방식으로 normalization을 합니다.

## 무엇을 잃을까요?

Softmax는 *날카롭습니다*. 지수 함수 덕분에 잘 맞는 항목 하나가 잘 맞지 않는 항목 천 개를 압도할 수 있습니다. 단순한 dot product는 그렇지 않습니다. 잘 맞지 않는 항목 천 개의 작은 score가 쌓이면 잘 맞는 항목 하나보다 커질 수 있습니다. Linear attention의 **recall**이 더 약한 주된 이유가 이것이며, 다음 lesson들에서 직접 확인할 수 있습니다.

\`\`\`python
# Bidirectional linear attention, no normalizer. q, k, v: (B, T, d)
context = k.transpose(-2, -1) @ v    # (B, d, d): size does not depend on T
out = q @ context                    # (B, T, d)
\`\`\`

<details><summary>풀어 보기: T = 10,000이고 d = 100입니다. 두 가지 괄호 순서의 곱셈 횟수를 세어 보세요.</summary>

$(QK^\\top)V$: $2T^2d = 2 \\cdot 10^8 \\cdot 100 = 2 \\cdot 10^{10}$. $Q(K^\\top V)$: $2Td^2 = 2 \\cdot 10^4 \\cdot 10^4 = 2 \\cdot 10^8$. 두 번째 순서의 비용이 100배 적고, 이 비율은 $T/d$입니다.

</details>

=== m4-l3 | Linear attention은 recurrent memory입니다 | 30
이제 causal 형태로 만들어 봅시다. 과거를 token 하나씩 행렬 $S$에 모읍니다. 표기는 Gated DeltaNet 논문을 따라 열벡터를 쓰고 $S \\in \\mathbb{R}^{d_v \\times d_k}$로 둡니다.

$$
S_t = S_{t-1} + v_t k_t^\\top, \\qquad o_t = S_t\\, q_t
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
> @shapes $S_t$ 2x3 m | d_v \\times d_k ; × ; $q_t$ 3x1 q | d_k \\times 1 ; = ; $o_t$ 2x1 v | d_v \\times 1
>
> **말로 풀면.** 쓸 때는 이 key와 이 value를 이어 주는 작은 표를 더합니다. 읽을 때는 memory에 query를 곱합니다.
>
> - $S_t$: token $t$까지 쓴 memory이고, $S_{t-1}$은 그 직전의 memory입니다. 크기는 변하지 않습니다.
> - $v_t, k_t, q_t$: token $t$의 value, key, query이며 열로 적었습니다.
> - $v_t k_t^\\top$: 열과 행의 곱입니다. (1행, 2열)의 칸은 $v_t$의 첫 번째 숫자와 $k_t$의 두 번째 숫자를 곱한 값입니다.
> - $o_t$: memory가 내놓는 답입니다.

**Outer product** $v_t k_t^\\top$는 "$k_t$에 대해 물으면 $v_t$라고 답하라"는 뜻을 담은 행렬입니다. 이것을 $S$에 더하면 그 association이 memory에 기록됩니다. $S$에 $q$를 곱하면 memory를 읽습니다.

@lab memory:basic

**직접 해 보기**

1. 서로 orthogonal한 key로 A, B, C를 쓴 다음 하나씩 읽어 보세요. Recall이 완벽합니다.
2. 초기화하고 **overlapping keys**를 선택한 뒤 반복하세요. 이번에는 각 답에 다른 항목의 값이 섞여 있습니다.
3. Key A에 서로 다른 value를 두 번 쓰세요. 읽으면 두 value의 *합*이 나옵니다.

## 읽기가 동작하는 이유

여러 번 쓴 뒤의 읽기를 전개하면 다음과 같습니다.

$$
S_t\\,q = \\sum_i v_i\\,(k_i^\\top q)
$$

> **말로 풀면.** memory에 한 번 묻는 것은, 저장된 쌍마다 차례로 물은 뒤 답을 모두 더하는 것과 같습니다.
>
> - $S_t\\,q$: query $q$에 대해 memory가 돌려주는 값입니다.
> - $k_i^\\top q$: 숫자 하나이며, $i$번째로 저장된 key가 query와 얼마나 잘 맞는지를 나타냅니다.
> - $v_i$: 그 key와 함께 저장한 value입니다.

저장된 모든 value가 돌아오며, 각 value의 weight는 그 key가 query와 얼마나 잘 맞는지에 따라 정해집니다. Softmax가 없는 attention과 같습니다. Key들이 서로 orthogonal한 unit vector이고 $q = k_j$이면 $v_j$를 뺀 모든 항이 사라집니다.

## 한 layer를 보는 두 가지 관점

- **Parallel view**는 training에 씁니다. 출력 $T$개를 행렬 곱으로 한꺼번에 계산합니다.
- **Recurrent view**는 생성에 씁니다. $S$를 갱신하고 읽으며, token당 비용이 일정합니다.

둘은 같은 값을 냅니다. 두 관점이 모두 있는 layer는 GPU에서 효율적으로 학습할 수 있고, *동시에* 적은 비용으로 생성할 수 있습니다. 이 점을 기억해 두세요. Module 5의 delta rule에서는 parallel view를 찾기가 훨씬 어려워집니다.

## 더 오래된 이름

이 행렬 memory는 **fast weights**라고도 합니다. 느린 weights인 $W_Q, W_K, W_V$는 training에서 학습됩니다. $S$는 또 하나의 weights로, forward pass 중에 기록되며 입력 sequence마다 다릅니다.

<details><summary>풀어 보기: k₁ = (1, 0), v₁ = 3이고 k₂ = (0.6, 0.8), v₂ = 5입니다. 둘 다 쓴 뒤에 query q = k₁은 무엇을 돌려줄까요?</summary>

$3 \\cdot (k_1 \\cdot k_1) + 5 \\cdot (k_2 \\cdot k_1) = 3 \\cdot 1 + 5 \\cdot 0.6 = 6$입니다. 올바른 답은 3이었습니다. 남는 3은 겹치는 key 때문에 생긴 **interference**입니다.

</details>

=== m4-l4 | Interference와 용량 | 25
Dimension이 $d_k$인 공간에서 서로 orthogonal한 방향은 최대 $d_k$개입니다. $d_k = 128$인 head는 interference 없이 association을 최대 128개까지 저장할 수 있습니다. 그 뒤로는 새 key가 기존 key와 겹칠 수밖에 없습니다.

## 겹침의 영향은 얼마나 클까요?

Dimension이 $d$인 random unit vector 두 개의 dot product는 평균이 0이고 standard deviation이 약 $1/\\sqrt{d}$입니다. 크기가 비슷한 value를 random key로 $n$번 쓰면, 한 번 읽을 때의 noise는 작은 random 항 $n - 1$개의 합입니다.

$$
\\text{noise-to-signal} \\approx \\sqrt{\\frac{n-1}{d}}
$$

> **말로 풀면.** 저장한 항목이 많을수록 noise가 커지고, key가 길수록 noise가 작아집니다.
>
> - Noise-to-signal: 오차의 크기를 정답의 크기로 나눈 값입니다. 0.5이면 오차가 정답의 절반 정도라는 뜻입니다.
> - $n$: 지금까지 쓴 항목의 개수입니다. 그중 하나가 정답이므로 방해하는 항목은 $n - 1$개입니다.
> - $d$: key 하나에 들어 있는 숫자의 개수입니다.

$d = 128$이고 $n = 33$이면 $\\sqrt{32/128} = 0.5$입니다. Memory는 어떤 한계에서 갑자기 무너지지 않고 서서히 나빠집니다.

## 더 큰 문제: 아무것도 지워지지 않습니다

무작위로 생기는 겹침은 오차의 한 원인입니다. 두 번째 원인이 더 심각합니다. 더하기만 하는 memory는 *생각을 바꿀* 수 없습니다.

> x = 3. … x = 7. … What is x?

두 value 모두 key "x"로 기록되었습니다. 읽으면 $3 + 7 = 10$이 나오는데, 이 값은 저장된 적이 없습니다. 긴 문서에서는 주제가 옮겨 가고, 변수가 바뀌고, 앞부분의 세부 사항이 더는 중요하지 않게 됩니다. 그래도 그 내용은 $S$에 영원히 남습니다.

@lab memory:basic

해결책은 두 가지이며, 서로 구분해 두는 것이 좋습니다.

| 해결책 | 하는 일 | 선택적인가? |
|---|---|---|
| **Decay / gating** | memory의 *모든 것*을 일정 비율로 흐리게 함 | 시간 기준으로만 |
| **Delta rule** | *이 key*에 저장되어 있던 것을 제거함 | key 기준으로 |

## Softmax attention과 비교

KV cache는 두 write를 별개의 항목으로 보관합니다. Position 정보가 도움이 되면 query는 더 최근 항목을 선호할 수 있고, 아무것도 합쳐지지 않습니다. 계속 커지는 메모리를 쓰는 대가로 얻는 것이 이것입니다.

<details><summary>풀어 보기: d_k = 64이고 random association이 17개 있습니다. Noise-to-signal 비율을 추정해 보세요.</summary>

$\\sqrt{16/64} = 0.5$입니다. 위의 예와 noise의 양은 같지만 항목 수는 절반 정도입니다. 용량이 절반이기 때문입니다.

</details>

=== m4-l5 | 일부러 잊기: decay와 gating | 25
공간을 만드는 가장 간단한 방법은 memory가 흐려지게 두는 것입니다. 쓰기 전에 매번 state에 $\\alpha \\in (0, 1)$ 값을 곱합니다.

$$
S_t = \\alpha\\,S_{t-1} + v_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** memory 전체를 조금 줄인 다음, 전과 같은 방법으로 씁니다.
>
> - $\\alpha$: decay이며 0과 1 사이의 숫자 하나입니다. 그리스 문자 "alpha"입니다. $\\alpha = 0.9$이면 step마다 모든 내용의 90%가 남습니다.
> - $S_{t-1}, S_t$: 이 token을 쓰기 전과 쓴 뒤의 memory입니다.
> - $v_t k_t^\\top$: 새 항목이며, value를 그 key와 이어 줍니다.

$n$ step 전에 쓴 내용에는 $\\alpha^n$이 곱해져 있습니다. **반감기**는 절반이 남을 때까지 걸리는 step 수입니다.

$$
\\alpha^n = \\tfrac12 \\quad\\Rightarrow\\quad n = \\frac{\\ln 0.5}{\\ln \\alpha}
$$

> **말로 풀면.** 절반이 남을 때까지 $\\alpha$를 계속 곱하면서 step 수를 셉니다.
>
> - $n$: step의 개수이고, $\\alpha^n$은 $\\alpha$를 $n$번 곱한 값입니다.
> - $\\ln$: **자연로그**입니다. "몇 제곱인가?"에 답하는 함수이므로 지수에 있던 $n$을 아래로 내려 줍니다.
> - 두 로그가 모두 음수이므로 $n$은 양수가 됩니다.

| $\\alpha$ | 반감기(tokens) |
|---|---|
| 0.9 | 6.6 |
| 0.99 | 69 |
| 0.999 | 693 |

## 고정된 decay에서 gate로

RetNet은 head마다 **고정된** $\\alpha$를 쓰고, head마다 다른 시간 범위를 맡깁니다. Linear attention으로 해석한 Mamba2는 이 값을 **data-dependent**하게 만듭니다. 즉 $\\alpha_t$를 현재 token에서 계산합니다.

$$
S_t = \\alpha_t\\,S_{t-1} + v_t k_t^\\top
$$

> **말로 풀면.** 앞의 update와 같습니다. 새로운 것은 $\\alpha$에 붙은 작은 $t$뿐입니다.
>
> - $\\alpha_t$: token $t$의 **gate**이며 0과 1 사이입니다. token마다 다르며, 그 token에서 계산합니다.
> - $S_{t-1}, S_t$: 이 token을 쓰기 전과 쓴 뒤의 memory입니다.
> - $v_t k_t^\\top$: 새 항목입니다.

학습된 gate는 한 문단이 이어지는 동안 1 근처에 머물러 모든 것을 유지하고, 문서의 경계에서는 0 근처로 떨어져 memory를 깨끗이 비울 수 있습니다. 고정된 decay로는 둘 다 할 수 없습니다.

## Parallel view는 그대로 유지됩니다

Recurrence를 펼치면, token $j$의 기여는 그 사이에 있는 gate들의 곱만큼 scale되어 token $i$에 도달합니다.

$$
o_i = \\sum_{j \\le i} \\Big(\\prod_{l=j+1}^{i}\\alpha_l\\Big)\\, v_j\\,(k_j^\\top q_i)
$$

> **말로 풀면.** 앞에서 쓴 모든 value가 돌아오며, 두 가지가 weight를 정합니다. 얼마나 살아남았는지, 그리고 key가 얼마나 잘 맞는지입니다.
>
> - $i$: 지금 읽는 token이고, $j$는 앞에서 쓴 token(또는 $i$ 자신)입니다.
> - $\\prod_{l=j+1}^{i}\\alpha_l$: $\\sum$과 비슷하지만 더하지 않고 곱합니다. token $j$ 다음부터 token $i$까지 모든 gate를 곱한 값입니다.
> - $k_j^\\top q_i$: $j$의 key가 $i$의 query와 얼마나 잘 맞는지를 나타냅니다.
> - $j = 1$이고 $i = 3$인 예: 살아남은 몫은 $\\alpha_2 \\cdot \\alpha_3$입니다.

Scalar는 어떤 순서로 곱해도 되므로 이 곱들은 cumulative product 하나에서 모두 얻을 수 있습니다. 그래서 training을 여전히 쉽게 병렬로 돌릴 수 있습니다.

## Gating으로도 할 수 없는 일

Scalar gate는 행렬 전체를 똑같이 다룹니다. x의 예전 value를 잊으려면 다른 모든 것도 잊어야 합니다. 다른 모든 것을 유지하려면 x의 예전 value도 유지해야 합니다.

@lab memory:gated

**해 보기.** A, B, C를 쓰세요. 그런 다음 decay만 사용해서 B와 C를 손상하지 않고 A의 value만 교체해 보세요. 그렇게 할 수 없으며, 이 한계 때문에 다음 module이 필요합니다.

<details><summary>풀어 보기: 모든 step에서 α = 0.8입니다. 3 steps 전에 value 10을 썼고, 그 key는 이후의 모든 key와 orthogonal합니다. 지금 읽으면 얼마일까요?</summary>

$10 \\cdot 0.8^3 = 5.12$입니다.

</details>

<details><summary>풀어 보기: gate α₁…α₄ = 1, 0.5, 1, 0.5입니다. Step 1에서 쓴 내용은 step 4가 끝났을 때 몇 배로 scale되어 있을까요?</summary>

쓴 *뒤*에 나온 gate들이 곱해지므로 $0.5 \\cdot 1 \\cdot 0.5 = 0.25$배입니다. 같은 step의 gate인 $\\alpha_1$은 그때 이미 memory에 있던 내용에만 곱해졌습니다.

</details>
`,"../content/ko/m5.md":`# Gated DeltaNet
사실 하나만 덮어쓸 수도 있고 전체를 지울 수도 있는 고정 크기 memory입니다.

=== m5-l1 | Delta rule: 쓰기 전에 먼저 읽기 | 30
Module 4는 실패로 끝났습니다. 더하기만 하는 memory는 value를 *갱신*할 수 없었습니다. Delta rule은 한 단계를 추가해 이 문제를 고칩니다. 쓰기 전에 그 key로 이미 저장된 내용을 읽고, 그것을 제거합니다.

1. **이전 value 읽기**: $v_t^{\\text{old}} = S_{t-1}k_t$
2. **차이 쓰기**: $S_t = S_{t-1} + \\beta_t\\,(v_t - v_t^{\\text{old}})\\,k_t^\\top$

"Delta"는 바로 이 차이를 뜻합니다. Memory가 이미 정답을 돌려준다면 차이는 0이고 아무것도 바뀌지 않습니다.

식을 전개하면 논문에서 쓰는 형태가 됩니다.

$$
S_t = S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** 이전 memory를 가져와 이 key에 대해 저장된 내용을 지운 다음, 이 key의 새 value를 더합니다.
>
> - $S_{t-1}, S_t$: 이 token을 쓰기 전과 쓴 뒤의 memory입니다.
> - $\\beta_t$: write 강도이며 0과 1 사이입니다. 그리스 문자 "beta"입니다.
> - $I$: **단위행렬**입니다. 대각선은 1이고 나머지는 0이며, 곱해도 아무것도 바뀌지 않습니다.
> - $k_t k_t^\\top$: 열과 행의 곱입니다. memory에서 $k_t$ 방향에 있는 부분을 골라내는 표입니다.
> - $v_t k_t^\\top$: 새 항목이며, value를 그 key와 이어 줍니다.

첫 번째 항은 $k_t$ 방향의 내용을 **erase**합니다. 두 번째 항은 그 자리에 새 value를 **write**합니다.

@lab memory:delta

**직접 해 보기**

1. 서로 orthogonal한 key로 A, B, C를 쓰세요. 그런 다음 A에 새 value를 주고 $\\beta = 1$로 다시 쓰세요. A는 바뀌고 B와 C는 바뀌지 않습니다. Decay로는 할 수 없었던 일입니다.
2. $\\beta = 0.5$로 설정하고 A를 다시 쓰세요. 결과는 이전 value와 새 value의 중간입니다.
3. 서로 겹치는 key로 바꾸세요. 이제 A를 바꾸면 이웃한 항목도 영향을 받습니다. Delta rule은 간섭을 줄이지만 key들을 서로 독립으로 만들지는 못합니다.

## Key를 normalize하는 이유

쓴 직후에 $q = k_t$로 다시 읽어 봅시다.

$$
S_t k_t = \\big(1 - \\beta_t \\lVert k_t \\rVert^2\\big)\\,v_t^{\\text{old}} + \\beta_t \\lVert k_t \\rVert^2\\, v_t
$$

> **말로 풀면.** 쓴 직후에 memory는 이전 value와 새 value를 섞은 값을 돌려줍니다.
>
> - $S_t k_t$: 방금 쓴 key에 대해 memory가 내놓는 답입니다.
> - $v_t^{\\text{old}}$: 쓰기 전에 같은 key에 대해 내놓던 답입니다.
> - $\\lVert k_t \\rVert^2$: key 길이의 제곱입니다. 숫자를 각각 제곱해서 모두 더합니다.
> - $\\lVert k_t \\rVert = 1$, $\\beta_t = 0.5$이고 이전 value가 4, 새 value가 8인 예: memory는 $0.5 \\cdot 4 + 0.5 \\cdot 8 = 6$을 돌려줍니다.

$\\lVert k_t \\rVert = 1$이면 깔끔한 혼합인 $(1-\\beta_t)\\,\\text{old} + \\beta_t\\,\\text{new}$가 됩니다. 따라서 $\\beta_t$는 **write strength**입니다. 0이면 token을 무시하고 1이면 완전히 교체합니다. Key를 normalize하지 않으면, 긴 key 때문에 $1 - \\beta \\lVert k \\rVert^2$가 $-1$보다 작아질 수 있고, 쓰기를 반복하면 값이 폭발합니다. Gated DeltaNet은 이런 안정성을 위해 query와 key에 L2 normalization을 적용합니다.

## 기하학적 의미

단위 길이 $k$에 대해 $I - \\beta k k^\\top$는 $k$와 orthogonal한 모든 방향을 그대로 두고(eigenvalue 1), $k$ 방향은 $1 - \\beta$배로 줄입니다. $\\beta = 1$이면 $d_k$개의 방향 중 정확히 하나를 지우는 **projection**입니다.

<details><summary>풀어 보기: 단위 길이 key k에 대해 memory가 10을 돌려줍니다. β = 0.25로 v = 2를 씁니다. 이제 memory는 무엇을 돌려줄까요?</summary>

$(1 - 0.25)\\cdot 10 + 0.25 \\cdot 2 = 7.5 + 0.5 = 8$입니다.

</details>

=== m5-l2 | 같은 rule을 학습으로 보기 | 20
Delta rule은 transformer보다 훨씬 오래되었습니다. 1960년에 나온 Widrow–Hoff rule이 바로 이것이며, 간단히 말해 **gradient descent 한 단계**입니다.

$S$를 $k_t$에서 $v_t$로 가는 작은 linear 모델의 weights라고 생각해 봅시다. 제곱 오차는 다음과 같습니다.

$$
\\mathcal{L}_t(S) = \\tfrac12\\lVert S k_t - v_t \\rVert^2
$$

> **말로 풀면.** memory가 내놓는 답과 내놓아야 할 답을 비교하고, 그 차이를 숫자 하나로 나타냅니다.
>
> - $\\mathcal{L}_t(S)$: memory가 $S$일 때 $t$단계의 오차입니다.
> - $S k_t$: key에 대한 memory의 답이고, $v_t$는 정답입니다.
> - $\\lVert \\cdot \\rVert^2$: 차이의 숫자를 각각 제곱해서 모두 더합니다.
> - $\\tfrac12$: 다음 식을 깔끔하게 만들려고 붙인 것입니다.

그 gradient는 다음과 같습니다.

$$
\\nabla_S \\mathcal{L}_t = (S k_t - v_t)\\,k_t^\\top
$$

> @shapes $\\nabla_S \\mathcal{L}_t$ 2x3 m | d_v \\times d_k ; = ; $S k_t - v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** gradient는 memory의 각 숫자를 조금 올렸을 때 오차가 어떻게 변하는지를 알려 줍니다.
>
> - $\\nabla_S \\mathcal{L}_t$: **gradient**이며, $S$와 크기가 같고 그 안의 숫자마다 칸이 하나씩 있는 표입니다.
> - $S k_t - v_t$: 틀린 정도, 곧 memory의 답에서 정답을 뺀 값입니다.
> - $k_t^\\top$: 행으로 적은 key입니다. 틀린 정도를 이 key가 쓰는 열들에 나누어 줍니다.

$S_{t-1}$에서 learning rate $\\beta_t$로 gradient step을 한 번 적용하면 다음 식이 나옵니다.

$$
S_t = S_{t-1} - \\beta_t (S_{t-1}k_t - v_t)k_t^\\top
$$

> **말로 풀면.** 새 memory는 이전 memory를 오차가 줄어드는 방향으로 한 걸음 옮긴 것입니다.
>
> - $S_{t-1}, S_t$: 이 걸음을 옮기기 전과 옮긴 뒤의 memory입니다.
> - $\\beta_t$: 걸음의 크기입니다.
> - $(S_{t-1}k_t - v_t)k_t^\\top$: 위에서 구한 gradient입니다. 앞에 붙은 마이너스는 그 반대 방향, 곧 내려가는 쪽으로 간다는 뜻입니다.

이것은 DeltaNet의 update와 정확히 같습니다.

## 이 관점으로 알 수 있는 것

- **$\\beta_t$는 learning rate**이며, network가 token마다 정합니다.
- **오차가 쓰기를 일으킵니다.** 예측이 정확하면 gradient가 0이므로 아무것도 쓰지 않습니다.
- **Layer는 읽으면서 아주 작은 모델을 학습시킵니다.** 바깥 모델은 일반적인 training을 통해 안쪽 모델을 *어떻게 가르칠지*를 배웁니다. 즉 어떤 key, 어떤 목표, 어떤 learning rate를 쓸지를 배웁니다.

더하기만 하는 rule인 $S_t = S_{t-1} + v_t k_t^\\top$와 비교해 봅시다. 이것은 $-\\langle S k_t, v_t\\rangle$에 대한 gradient step인데, 이 objective에는 최솟값이 없습니다. 언제나 *더 많은* alignment를 원하고 "충분하다"고 말하는 법이 없습니다. 그래서 내용이 계속 쌓입니다.

| Rule | Objective | 멈출 때를 아는가? |
|---|---|---|
| Additive (linear attention) | $-\\langle S k_t, v_t \\rangle$ | 아니요 |
| Delta (DeltaNet) | $\\tfrac12\\lVert S k_t - v_t\\rVert^2$ | 예 |

Forward pass 중에 gradient step으로 memory를 갱신하는 방법들을 흔히 **test-time training**이라고 부릅니다. DeltaNet은 이 계열에서 가장 단순한 방법 중 하나입니다.

<details><summary>풀어 보기: S = [2, 0](출력 1개, key dimension 2개), k = (1, 0), v = 5, β = 0.5입니다. Gradient step으로 새 S를 구하세요.</summary>

예측은 $Sk = 2$, 오차는 $2 - 5 = -3$, gradient는 $-3 \\cdot (1, 0) = (-3, 0)$입니다. 새 state는 $S = [2, 0] - 0.5\\cdot(-3, 0) = [3.5, 0]$입니다. 예측이 2에서 5까지의 거리 중 절반만큼 움직였습니다.

</details>

=== m5-l3 | Gate 추가하기 | 30
Delta rule은 한 번에 key 하나를 수정합니다. 사실 하나가 바뀔 때는 강점이지만 *모든 것*이 바뀔 때는 약점입니다. 새 문서가 시작될 때 이전 내용을 key별로 하나씩 지우려면 쓰기를 여러 번 해야 합니다.

Decay는 장단점이 정반대입니다. **Gated DeltaNet**은 둘 다 사용합니다.

$$
\\boxed{\\;S_t = \\alpha_t\\,S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top\\;}
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha_t\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** 이 module의 레슨 1에서 본 delta rule과 같고, 이전 memory 앞에 숫자가 하나 더 붙었습니다.
>
> - $\\alpha_t$: gate이며 memory 전체에 적용하는 0과 1 사이의 숫자 하나입니다. 모든 내용을 얼마나 남길지 정합니다.
> - $\\beta_t$: write 강도이며 역시 0과 1 사이입니다. 이 key 아래에 저장된 내용에만 영향을 줍니다.
> - $I - \\beta_t k_t k_t^\\top$: $k_t$ 방향의 내용을 지우는 부분입니다.
> - $v_t k_t^\\top$: 새 항목이며, value를 그 key와 이어 줍니다.

안쪽부터 바깥쪽으로 읽어 보세요. 이전 memory를 가져와 현재 key 방향을 지우고($\\beta_t$), 전체를 흐리게 한 다음($\\alpha_t$), 새 value를 씁니다($\\beta_t$).

@lab memory:full

## 앞에서 본 모델은 모두 특수한 경우이거나 거의 그렇습니다

| 설정 | 결과 |
|---|---|
| $\\alpha_t = 1$ | DeltaNet: 정밀한 수정, 전체를 잊는 기능은 없음 |
| $\\alpha_t \\to 0$ | memory를 비운 다음 현재 항목을 씀 |
| $\\beta_t = 0$ | 쓰기는 전혀 없고 흐려지기만 함 |
| $-\\beta_t k_t k_t^\\top$ 항을 제거 | gated linear attention, Mamba2와 비슷함 |

Mamba2는 어떤 $\\alpha, \\beta$를 골라서 얻을 수 있는 것이 *아닙니다*. Erase 항 자체를 제거해야 합니다.

**직접 해 보기**

1. $\\alpha = 1$로 A, B, C를 쓰세요. 그런 다음 $\\alpha = 0$으로 설정하고 A에 새 value를 쓰세요. 새로 쓴 A만 남습니다.
2. $\\alpha = 0.9$로 설정하고 A를 여러 번 쓰세요. B와 C에는 아무것도 쓰지 않았는데도 흐려집니다.
3. 서로 겹치는 key에 $\\alpha = 1, \\beta = 1$을 사용해 한 번씩 쓰세요. 어느 것을 읽을 때 정확할까요? 마지막에 쓴 것뿐입니다.

## 저자들이 실험한 내용

Yang, Kautz, Hatamizadeh는 역할 분담을 한 문장으로 요약합니다. "gating은 memory를 빠르게 지울 수 있게 하고, delta rule은 특정 대상만 갱신하기 쉽게 한다."

1.3B parameter 모델로 수행한 needle-in-a-haystack 연구는 양쪽을 모두 보여 줍니다.

- **Mamba2는 오래된 사실을 잃어버립니다.** 가장 단순한 과제에서 정확도가 2K tokens일 때 98.8이지만 8K에서는 30.4로 떨어집니다. Decay가 기억 유지를 방해합니다. DeltaNet은 98.8을 유지합니다.
- **DeltaNet은 걸러 내지 못합니다.** 채움 텍스트가 반복 패턴이 아니라 실제 글이면, DeltaNet은 1K에서 98.4이던 정확도가 8K에서 14.4로 떨어집니다. 관련 없는 내용을 한꺼번에 버릴 방법이 없기 때문입니다.
- **Gated DeltaNet**은 8K에서 두 과제에 대해 각각 91.8과 29.6을 기록합니다. 첫 번째 과제에서 최고는 아니지만, 4K에서 두 과제 중 어느 쪽에서도 무너지지 않는 모델은 셋 중 이것뿐입니다.

마지막 숫자도 앞의 두 결과만큼 중요합니다. 더 어려운 과제의 8K에서는 고정 크기 memory 세 가지가 모두 저조합니다.

<details><summary>풀어 보기: 단위 길이 key k에 대해 memory가 8을 돌려줍니다. 이제 α = 0.5, β = 0.5로 k에 v = 4를 씁니다. 무엇을 돌려줄까요?</summary>

$\\alpha(1-\\beta)\\cdot 8 + \\beta \\cdot 4 = 0.5 \\cdot 0.5 \\cdot 8 + 2 = 4$입니다.

</details>

<details><summary>풀어 보기: 같은 단계에서, k와 orthogonal한 key로 저장된 value 8은 어떻게 될까요?</summary>

Erase 항은 이 value를 건드리지 않지만 gate는 건드립니다. 결과는 $0.5 \\cdot 8 = 4$입니다.

</details>

=== m5-l4 | Rule을 둘러싼 layer | 25
핵심은 recurrence이지만 완전한 layer에는 다른 부분도 있습니다. 논문의 설계는 Llama의 전체 구조(token mixer 다음에 SwiGLU feed-forward network, pre-norm과 residual 포함)를 따르고, self-attention을 교체합니다.

입력 $x_t$에 대해 다음을 수행합니다.

1. **Q, K, V**: linear projection → 짧은 depthwise convolution → SiLU.
2. **Normalize**: Q와 K를 단위 길이로 만듭니다(L2). V는 그대로 둡니다.
3. **$\\alpha_t, \\beta_t$**: $x_t$의 linear projection으로 구하며 $(0,1)$ 범위로 제한합니다.
4. **Update와 read**: $S_t$를 갱신하고 $o_t = S_t q_t$를 읽습니다.
5. **출력**: $o_t$를 normalize하고 output gate를 곱한 다음 output projection을 적용합니다.

## 짧은 convolution은 왜 필요할까요?

Key를 만들기 *전에* 최근 token 몇 개를 섞어 줍니다(Qwen3-Next에서는 kernel size 4). 그러면 key가 고립된 token 하나가 아니라 짧은 구를 나타낼 수 있습니다. "마지막 *X* 다음에 나온 token" 같은 패턴을 찾는 데 도움이 됩니다.

## 읽기 쉬운 참고 구현

\`\`\`python
def gated_delta_step(S, q, k, v, alpha, beta):
    # S: (B, h, d_v, d_k);  q, k: (B, h, d_k);  v: (B, h, d_v);  alpha, beta: (B, h, 1, 1)
    k = F.normalize(k, dim=-1)
    q = F.normalize(q, dim=-1)
    old = torch.einsum("bhvk,bhk->bhv", S, k)              # read before writing
    S = alpha * (S - beta * torch.einsum("bhv,bhk->bhvk", old, k))
    S = S + beta * torch.einsum("bhv,bhk->bhvk", v, k)
    return S, torch.einsum("bhvk,bhk->bhv", S, q)
\`\`\`

Erase는 **outer product**를 사용하며 $d_k \\times d_k$ 행렬인 $I - \\beta k k^\\top$를 만들지 않는다는 점에 주목하세요. 덕분에 한 단계의 비용이 head당 $O(d_v d_k)$로 유지됩니다. 단순하게 행렬 곱을 하면 $O(d_v d_k^2)$가 듭니다.

## State의 크기

$$
\\text{values per layer} = h \\times d_v \\times d_k
$$

> @shapes $S$ 4x4 m | d_v \\times d_k
>
> **말로 풀면.** head마다 이런 표를 하나씩 가지고 있습니다. 표 하나의 칸 수를 센 다음 head의 개수를 곱합니다.
>
> - $h$: head의 개수입니다.
> - $d_v$: value 하나에 들어 있는 숫자의 개수(행)입니다.
> - $d_k$: key 하나에 들어 있는 숫자의 개수(열)입니다.

이 식에는 $T$가 없습니다. $128 \\times 128$ 크기의 head 32개를 16 bits로 저장하면, 100 tokens든 1M tokens든 layer 하나에 정확히 1 MiB가 필요합니다.

## 현재 위치

논문의 1.3B 비교에서 recall이 많이 필요한 과제의 평균 정확도는 Gated DeltaNet이 30.6, Mamba2가 29.8, **transformer가 37.0**이었습니다. 정확한 조회가 필요한 일에서는 고정 크기 memory가 여전히 full attention에 뒤집니다. Gated DeltaNet을 sliding-window attention과 결합하면 이 수치가 39.0으로 올라갔습니다. 이 결과가 module 8에서 다룰 hybrid의 동기입니다.

<details><summary>풀어 보기: head 16개, d_v = d_k = 64, value당 16 bits입니다. Layer 하나의 state 크기는 얼마일까요?</summary>

Value $16 \\cdot 64 \\cdot 64 = 65{,}536$개에 2 bytes를 곱하면 $131{,}072$ bytes = 128 KiB입니다.

</details>

=== m5-l5 | 병렬로 training하기 | 35
언뜻 보면 delta rule은 병렬로 실행할 수 없습니다. 각 쓰기는 *이전* state를 읽은 결과에 의존하고, 그 state는 다시 그 전의 쓰기에 의존합니다. 4,096 tokens를 Python loop로 처리하면 GPU는 대부분의 시간 동안 놀게 됩니다.

State transition을 비교해 봅시다.

- Decay: $\\alpha_1 \\alpha_2 \\alpha_3 \\dots$는 scalar입니다. 누적 곱 한 번으로 모두 구할 수 있습니다.
- Delta: $(I - \\beta_1 k_1k_1^\\top)(I - \\beta_2 k_2k_2^\\top)\\dots$는 행렬이며 **곱하는 순서를 바꿀 수 없습니다**. 단순하게 곱하면 곱셈마다 $O(d^3)$이 듭니다.

## 핵심 관찰

잠시 $\\alpha = 1$로 둡시다. $t$단계에서 실제로 쓰는 내용을 다음과 같이 부르겠습니다.

$$
u_t = \\beta_t\\,(v_t - S_{t-1}k_t) \\quad\\Rightarrow\\quad S_t = S_{t-1} + u_t k_t^\\top
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; + ; $u_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** 아직 부족한 부분을 찾아 그만큼만 씁니다.
>
> - $u_t$: $t$단계에서 실제로 쓰는 벡터입니다.
> - $S_{t-1}k_t$: 이 key에 대해 memory가 이미 내놓는 답입니다.
> - $v_t - S_{t-1}k_t$: 부족한 부분, 곧 새 value에서 현재의 답을 뺀 값입니다.
> - $\\beta_t$: write 강도입니다.

따라서 DeltaNet은 더하기만 하는 linear attention과 *같습니다*. 다만 $v_t$ 자리에 보정된 value인 $u_t$가 들어갑니다. 모든 $u_t$를 빠르게 구할 수 있다면 나머지는 쉬운 병렬 형태가 됩니다. 정의에 있는 $S_{t-1}$을 전개해 봅시다.

$$
u_t = \\beta_t\\Big(v_t - S_0k_t - \\sum_{i<t} u_i\\,(k_i^\\top k_t)\\Big)
$$

> @shapes $A$ 4x4 s@tril | T \\times T ; × ; $U$ 4x2 v@r3 | T \\times d_v ; = ; $\\text{rhs}$ 4x2 v@r3 | T \\times d_v
>
> **말로 풀면.** 새 value에서 출발합니다. 처음 memory가 내놓는 답을 빼고, 앞에서 쓴 내용들이 이 key에 보태는 값을 각각 뺍니다.
>
> - $S_0$: 글의 첫 token을 읽기 전의 memory입니다.
> - $\\sum_{i<t}$: $t$보다 앞에 있는 모든 token에 대해 더하라는 뜻입니다.
> - $k_i^\\top k_t$: 숫자 하나이며, 앞의 key가 지금의 key와 얼마나 겹치는지를 나타냅니다. 0이면 그때 쓴 내용은 여기에 영향을 주지 않습니다.
> - 그림은 모든 단계를 한꺼번에 보여 줍니다. $U$의 $t$번째 행이 $u_t$이고, 진한 삼각형은 각 행이 자기 자신과 앞의 행에만 의존한다는 뜻입니다. 오른쪽의 "rhs"에는 처음부터 알 수 있는 값 $\\beta_t(v_t - S_0 k_t)$가 들어 있습니다.

각 $u_t$는 앞의 것들에 linear하게 의존합니다. 이것은 **triangular 연립일차방정식**입니다. 이 방정식의 행렬은 모든 key 쌍의 dot product인 $KK^\\top$로 만들며, 행렬 곱 한 번으로 계산됩니다. GPU는 triangular system을 잘 풉니다.

## Chunk로 나누기

$KK^\\top$는 $T \\times T$ 행렬이므로 그대로 쓰면 quadratic 비용이 되살아납니다. 그래서 sequence를 길이 $C$인 chunk로 나눕니다.

1. **Chunk 안에서**: $C \\times C$ triangular system을 병렬로 풉니다.
2. **Chunk 사이에서**: state $S$를 한 번에 chunk 하나씩 다음으로 넘깁니다.

이렇게 하면 순차 단계가 $T$개에서 $T/C$개로 줄고, $C$가 고정되어 있으면 전체 계산량은 $T$에 대해 linear로 유지됩니다.

이것은 numerical linear algebra의 **WY representation**을 활용한 것입니다. Householder와 비슷한 행렬 $I - \\beta k k^\\top$ 여러 개의 곱을 $I - W^\\top K$라는 간결한 형태로 저장하는 방법입니다(표기 관례는 문헌마다 다릅니다).

## Gate 되돌려 넣기

Scalar와 행렬은 곱하는 순서를 바꿔도 되므로 gate들을 누적 곱으로 묶어 밖으로 꺼낼 수 있습니다. 그러면 triangular system 안의 dot product는 이 누적 곱들의 비율만큼 scale이 조정됩니다. 알고리즘의 구조는 바뀌지 않으며, 논문은 DeltaNet과 사실상 같은 throughput을 보고합니다.

\`\`\`python
# alpha = 1, one chunk, S0 given. K: (C, d_k), V: (C, d_v), beta: (C,), S0: (d_v, d_k)
G = K @ K.T                                          # (C, C)
A = torch.eye(C) + beta[:, None] * G.tril(-1)        # lower-triangular
rhs = beta[:, None] * (V - K @ S0.T)                 # (C, d_v)
U = torch.linalg.solve_triangular(A, rhs, upper=False)
S1 = S0 + U.T @ K                                    # same as the token-by-token loop
\`\`\`

<details><summary>풀어 보기: T = 4,096이고 C = 64입니다. 순차 단계는 몇 개이고, 각 triangular system의 크기는 얼마일까요?</summary>

$4096/64 = 64$개의 순차 chunk 단계가 있고, 각 단계에서 $64 \\times 64$ system을 풉니다. 단순한 loop는 4,096단계입니다.

</details>

<details><summary>풀어 보기: S₀ = 0이고 두 단계 모두 β = 1입니다. 단위 길이 key에 대해 k₁·k₂ = 0.6, v₁ = 10, v₂ = 8입니다. u₁과 u₂를 구하세요.</summary>

$u_1 = 10$입니다. 그러면 $u_2 = 8 - 10 \\cdot 0.6 = 2$입니다. $k_2$로 읽어서 확인하면 $10 \\cdot 0.6 + 2 = 8$입니다. 마지막에 쓴 key에 대해서는 앞에서 말한 대로 정확합니다.

</details>
`,"../content/ko/m6.md":`# Looped transformer
같은 layer를 다시 실행해 더 깊어지는 방법입니다.

=== m6-l1 | Parameter를 늘리지 않고 depth 늘리기 | 25
Layer가 24개인 일반적인 transformer에는 서로 다른 weights가 24벌 있습니다. **Looped transformer**는 더 작은 block을 두고 이를 여러 번 적용합니다.

$$
h_0 = P(x), \\qquad h_{r+1} = F_\\theta(h_r), \\qquad \\hat{y} = G(h_R)
$$

> @shapes $h_r$ 4x5 x | T \\times d ; → ; $h_{r+1}$ 4x5 x | T \\times d
>
> **말로 풀면.** 입력을 준비하고, 같은 block을 $R$번 실행한 뒤, 답을 만듭니다. 들어가는 것과 나오는 것의 shape가 같으므로 출력을 그대로 다시 넣을 수 있습니다.
>
> - $x$: 입력 token들입니다.
> - $h_r$: loop를 $r$번 돈 뒤의 **hidden state**이며, token마다 숫자 $d$개로 된 행이 하나씩 있습니다.
> - $\\theta$: block의 weights입니다. 이 module에서 $\\theta$는 각도가 아닙니다.
> - $R$: 전체 loop 횟수입니다. 따라서 $h_R$은 마지막 loop 뒤의 state입니다.
> - $\\hat{y}$: 예측입니다. 모자 표시는 "추정한 값"이라는 뜻입니다.

$P$는 입력을 준비하고, $F_\\theta$는 반복되는 core(transformer layer 하나 이상)이며, $G$는 출력을 만듭니다. 모든 반복에서 같은 $\\theta$를 사용합니다. *Recurrent-depth*, *weight-tied*, *looped* transformer는 모두 이 아이디어를 가리키는 용어입니다.

**"Loop"라는 단어에 주의하세요.** 이것은 token을 하나씩 생성하는 loop가 아닙니다. 그 loop는 *sequence*를 따라 움직입니다. 여기서 loop는 *depth* 방향으로 진행됩니다. Token이 하나라도 나오기 전에 전체 hidden state를 거듭 다듬습니다.

## 두 가지 depth

Core에 layer가 $L$개 있고 $R$번 실행된다면 다음과 같습니다.

| | Depth가 같은 비공유 모델 | Looped 모델 |
|---|---|---|
| 자체 weights가 있는 layer | $RL$ | $L$ |
| Effective depth | $RL$ | $RL$ |
| Token당 계산량 | $\\propto RL$ | $\\propto RL$ |

공유는 **parameter**를 줄이지만 **계산량**은 줄이지 않습니다. 이 주제에서 가장 흔한 오해입니다.

\`\`\`python
class Looped(nn.Module):
    def forward(self, tokens, R):
        h = self.prelude(self.embed(tokens))
        for _ in range(R):          # the same module every time
            h = self.core(h)
        return self.head(self.norm(h))
\`\`\`

## 짧은 역사

- **Universal Transformer** (Dehghani et al., 2018): 공유 layer 하나를 반복해서 적용하며, token별 halting rule이 있습니다.
- **ALBERT** (Lan et al.)와 **Recurrent Stacking** (Dabre and Fujita), 2019: 주로 모델을 작게 만들기 위해 layer를 공유합니다.
- **Huginn** (Geiping et al., 2025): parameter가 3.5B개이며, inference 때 loop 횟수를 고를 수 있도록 설계했습니다.

초기의 동기는 압축이었습니다. 최근의 동기는 **reasoning**입니다. 텍스트를 더 생성하지 않고도 어려운 문제에 더 많은 사고 단계를 쓰자는 것입니다.

<details><summary>풀어 보기: prelude layer 2개, core layer 4개, coda layer 2개, loop 32번입니다. Effective depth는 얼마이고, 자체 weights가 있는 layer는 몇 개일까요?</summary>

Effective depth는 $2 + 4 \\cdot 32 + 2 = 132$입니다. Weights가 있는 layer는 $8$개입니다. 이것이 Huginn의 구성입니다.

</details>

=== m6-l2 | Loop는 무엇을 계산할 수 있을까요? | 25
어떤 문제에는 *순차적인* 단계가 필요합니다. 다음 사슬을 생각해 봅시다.

> A는 B를 가리킵니다. B는 C를 가리킵니다. C는 D를 가리킵니다. A에서 출발해 세 단계를 가면 어디에 도착할까요?

Attention layer 하나는 조회를 한 번 할 수 있습니다. "A는 무엇을 가리키는가?"가 그 예입니다. 다음 조회에는 첫 번째 조회의 *결과*가 필요하므로 더 뒤에 있는 layer에서 해야 합니다. 이것이 **multi-hop** reasoning이며, 여기에는 depth가 필요합니다.

@lab hops

**직접 해 보기**

1. **한 hop씩 추가** 모드에서 끝에 도달하는 데 loop가 몇 번 필요한지 세어 보세요.
2. **도달 범위 두 배** 모드로 바꾸세요. Loop마다 각 node는 *자신의 목적지*가 가리키는 곳을 조회해 그곳을 새 목적지로 삼습니다. 도달 범위는 1, 2, 4, 8로 늘어납니다.

## Doubling

모든 token이 자신의 $n$단계 뒤 목적지를 이미 안다면, "내 $n$단계 뒤 목적지의 $n$단계 뒤 목적지는 어디인가?"를 한 번 더 조회해 $2n$단계 뒤 목적지를 알 수 있습니다. 따라서 첫 단계를 알고 난 뒤 $p$단계에 도달하는 데 추가로 필요한 loop 횟수는 대략 다음 정도에 불과합니다.

$$
\\lceil \\log_2 p \\rceil
$$

> **말로 풀면.** 1을 몇 번 두 배로 늘려야 $p$에 도달하는지 세고, 올림합니다.
>
> - $p$: 몇 단계 앞까지 알고 싶은지를 나타냅니다.
> - $\\log_2 p$: 2를 몇 제곱해야 $p$가 되는지, 곧 두 배로 늘리는 횟수입니다.
> - $\\lceil \\cdot \\rceil$: 다음 정수로 올림하라는 뜻입니다.
> - $p = 10$인 예: $\\log_2 10 \\approx 3.32$이므로 loop 4번입니다. 도달 범위는 2, 4, 8, 16으로 늘어납니다.

매번 *같은 연산*을 하므로 weight 공유와 잘 맞습니다. Layer를 공유하지 않는 모델은 이 조회를 layer마다 따로 배워야 합니다.

## 근거

Saunshi et al. (2025)의 "Reasoning with Latent Thoughts"는 공유 여부만 다른 모델들을 비교했습니다. $p = 32$인 p-hop 과제의 결과는 다음과 같습니다.

| 모델 | 정확도 |
|---|---|
| Layer 6개, loop 없음 | 99.6 |
| Layer 1개, loop 6번 | 99.5 |
| Layer 1개, loop 없음 | 49.0 |

Layer 하나를 6번 반복한 모델은 layer parameter를 약 6분의 1만 쓰고도 별도의 layer 여섯 개와 비슷한 성능을 냈습니다.

## Looping이 도움이 되지 않는 곳

이들의 1B parameter language model 실험에서, 12-layer block을 두 번 반복한 모델은 수학 문장제에서 24-layer baseline보다 *높은* 점수를 얻었습니다(34.3 대 29.3). 하지만 closed-book question answering에서는 점수가 *더 낮았고*(9.3 대 11.2), perplexity도 더 나빴습니다(7.90 대 7.40).

합리적인 해석은 이렇습니다. 사실은 parameter에 저장되는데 looped 모델에는 parameter가 더 적습니다. Loop는 **저장 공간**이 아니라 **처리 단계**를 늘립니다.

<details><summary>풀어 보기: 각 token은 1단계 뒤 목적지를 압니다. 모든 token이 32단계 뒤 목적지를 알 때까지 doubling을 몇 번 해야 할까요?</summary>

$1 \\to 2 \\to 4 \\to 8 \\to 16 \\to 32$이므로 다섯 번이며, 이는 $\\log_2 32$입니다.

</details>

=== m6-l3 | 안정성: loop가 잘 동작하게 하기 | 30
어떤 함수든 그 출력에 여러 번 다시 적용하면 작은 효과가 누적됩니다. 한 번 지날 때마다 state가 10%씩 커지면 loop를 32번 돈 뒤에는 $1.1^{32} \\approx 21$배가 됩니다. 매번 10%씩 줄어들면 약 3%만 남습니다.

@lab fixedpoint

**직접 해 보기**

1. Gain을 1보다 작게 하고 re-injection(입력 다시 넣기)을 **끄세요**. 두 시작점이 모두 0으로 줄어들어 state가 입력을 잊습니다.
2. Re-injection을 **켜세요**. 이제 두 시작점이 *입력*에 따라 정해지는 값에서 만납니다.
3. Gain을 1보다 크게 올리세요. Re-injection이 있든 없든 state가 발산합니다.

## 입력 re-injection

한 가지 해결책은 매 단계에서 원래의 입력 embedding $e = P(x)$를 core에 주는 것입니다.

$$
h_{r+1} = F_\\theta(h_r, e)
$$

> **말로 풀면.** loop마다 두 가지를 봅니다. 지금의 state와 원래의 입력입니다.
>
> - $h_r$: loop를 $r$번 돈 뒤의 state이고, $h_{r+1}$은 한 번 더 돈 뒤의 state입니다.
> - $F_\\theta$: 공유하는 block이며 $\\theta$는 그 weights입니다.
> - $e$: 원래의 입력 embedding입니다. 모든 loop에서 같으므로 잊히지 않습니다.

Linear 예를 보면 어떤 효과가 있는지 알 수 있습니다. $h_{r+1} = g\\,h_r + e$이고 $|g| < 1$이면 다음과 같습니다.

$$
h^* = g\\,h^* + e \\quad\\Rightarrow\\quad h^* = \\frac{e}{1 - g}
$$

> **말로 풀면.** loop를 돌아도 바뀌지 않는 값을 찾습니다. 양쪽에 같은 $h^*$를 넣고 풀면 됩니다.
>
> - $h^*$: fixed point, 곧 state가 멈추는 값입니다.
> - $g$: **gain**이며, loop마다 이전 state가 남는 비율입니다.
> - $e$: 매 loop마다 다시 더하는 입력입니다.
> - $g = 0.8$이고 $e = 2$인 예: $h^* = 2/0.2 = 10$입니다. 확인해 보면 $0.8 \\cdot 10 + 2 = 10$입니다.

State는 어디에서 시작했든 $e$로 정해지는 **fixed point**에 자리 잡습니다. 이를 *path independence*라고 합니다. 실제로는 loop를 더 돌려도 안전하다는 뜻입니다. State가 이미 수렴했으므로 loop를 더 돌아도 거의 바뀌지 않습니다.

Fixed point까지의 거리는 loop마다 $g$배로 줄어듭니다.

$$
h_r - h^* = g^r\\,(h_0 - h^*)
$$

> **말로 풀면.** $r$번 돈 뒤에 남은 거리는, 처음 거리에 loop마다 $g$를 한 번씩 곱한 값입니다.
>
> - $h_r - h^*$: $r$번 돈 뒤에 state가 fixed point에서 아직 얼마나 떨어져 있는지입니다.
> - $h_0 - h^*$: 처음에 얼마나 떨어져 있었는지입니다.
> - $g^r$: $g$를 $r$번 곱한 값입니다. $g = 0.5$이면 loop마다 거리가 절반이 됩니다.

## Huginn의 방식

- 입력이 아니라 무작위 state $s_0$에서 시작합니다.
- 단계마다 $[s_i; e]$로 concatenate하고 adapter를 사용해 다시 모델 width로 변환합니다. 저자들은 큰 규모에서 concatenation이 덧셈보다 잘 동작한다는 것을 확인했습니다.
- 각 sublayer의 앞과 뒤에 모두 norm을 두는 "sandwich" normalization을 사용합니다. 이것이 없으면 training이 무너졌습니다.

실제 core는 nonlinear이므로 이 중 어느 것도 fixed point를 *보장*하지는 않습니다. Linear의 경우는 직관을 위한 길잡이일 뿐 증명이 아닙니다.

## 각 loop는 자신이 몇 번째인지 알아야 할까요?

Universal Transformer는 반복마다 step embedding을 더합니다. 다른 방법들은 완화된 공유를 사용합니다. 예를 들어 $W_r = W + B_rA_r$처럼 loop마다 작은 보정을 더하며, 여기서 두 번째 부분은 low-rank입니다. 두 방법 모두 반복마다 역할을 특화할 수 있게 하지만, 그 대가로 모델이 training 때 쓴 loop 횟수에 묶입니다.

<details><summary>풀어 보기: g = 0.5, e = 3, h₀ = 0입니다. Fixed point는 얼마이고, loop를 3번 돈 뒤 h는 얼마일까요?</summary>

$h^* = 3/(1 - 0.5) = 6$입니다. Loop별 값은 $3,\\ 4.5,\\ 5.25$입니다. 남은 오차는 $0.75 = 6 \\cdot 0.5^3$입니다.

</details>

=== m6-l4 | Looped 모델 training하기 | 25
32번 펼친 모델은 32배 더 깊은 network처럼 training되며, 여기서 두 가지 현실적인 문제가 생깁니다.

## 문제 1: 메모리

Backpropagation에는 모든 loop에 있는 모든 layer의 activation이 필요합니다. Loop가 $R$번이면 activation 메모리는 $R$배로 늘어납니다. **Truncated backpropagation**은 마지막 $k$번의 loop에 대해서만 gradient를 유지합니다.

\`\`\`python
h = h0
with torch.no_grad():                # early loops: forward only
    for _ in range(R - k):
        h = core(h, e)
for _ in range(k):                   # last k loops: with gradients
    h = core(h, e)
loss = F.cross_entropy(head(h), target)
\`\`\`

Huginn은 loop를 평균 32번 돌면서 $k = 8$을 사용합니다. 앞쪽 loop가 $h$를 통해 주는 영향을 무시하므로 gradient에는 편향이 있습니다. 하지만 weights를 공유하므로 마지막 $k$번의 사용에서 여전히 training 신호를 받습니다.

코드에는 놓치기 쉬운 부분이 하나 있습니다. Prelude의 출력 $e$를 뒤쪽 loop에 전달하면 prelude도 gradient를 받습니다. Re-injection이 없으면 truncated loop는 prelude를 gradient에서 완전히 끊어 버립니다.

## 문제 2: R은 얼마로 할까요?

항상 loop 8번으로 training하면 모델은 8번째 loop에 답을 준비해 두도록 배웁니다. Loop 4번에서는 답이 아직 완성되지 않습니다. 16번에서는 답이 흔들릴 수 있습니다. 그 자리에 머물도록 요구받은 적이 없기 때문입니다.

흔한 선택지는 다음과 같습니다.

| 전략 | 효과 |
|---|---|
| 고정 $R$ | 단순하며, 그 $R$에서 가장 잘 동작함 |
| Batch마다 **무작위 $R$** | 모델이 여러 depth에서 쓸모 있도록 배움 |
| 여러 loop에서 loss 계산 | 각 출구를 직접 training함 |

Huginn은 평균이 32인 치우친 분포(log-normal Poisson)에서 $R$을 뽑습니다. Micro-batch마다 모든 worker가 같은 값을 공유하므로 어떤 worker도 다른 worker를 기다리지 않습니다.

## 공유 weight의 gradient

같은 $\\theta$를 $R$번 사용하므로 그 gradient는 모든 사용에 대한 **합**입니다.

$$
\\frac{\\partial \\mathcal{L}}{\\partial \\theta} = \\sum_{r} \\frac{\\partial \\mathcal{L}}{\\partial h_{r+1}}\\,\\frac{\\partial h_{r+1}}{\\partial \\theta}\\Big|_{\\text{use } r}
$$

> **말로 풀면.** weights를 사용할 때마다 기여를 하나씩 계산하고 모두 더합니다.
>
> - $\\frac{\\partial \\mathcal{L}}{\\partial \\theta}$: 공유하는 weights $\\theta$가 조금 바뀔 때 loss $\\mathcal{L}$이 변하는 정도입니다.
> - $\\frac{\\partial \\mathcal{L}}{\\partial h_{r+1}}$: 그 loop 뒤의 state가 바뀔 때 loss가 변하는 정도입니다.
> - $\\frac{\\partial h_{r+1}}{\\partial \\theta}$: weights가 바뀔 때 그 state가 변하는 정도이며, 이 loop에서 사용한 것만 셉니다.
> - $\\sum_r$: 모든 loop에 대해 더하라는 뜻입니다.

Autograd는 추가 코드 없이 이를 처리합니다. 여기서 알아 둘 만한 결과는 이 항들이 서로 다른 방향을 가리킬 수 있다는 점입니다. Loop 1은 어떤 weight가 커지기를 원하고 loop 6은 작아지기를 원하면 둘은 일부 상쇄됩니다. 이 긴장이 공유의 대가입니다.

<details><summary>풀어 보기: layer 4개짜리 core를 40번 반복하고, 마지막 8번에만 gradient를 흘립니다. 전체 backpropagation과 비교해 core의 activation 메모리는 어느 정도 비율로 필요할까요?</summary>

$8/40 = 20\\%$입니다. Core의 layer 수는 약분되어 사라집니다.

</details>

=== m6-l5 | 언제 멈출지, 그리고 실제 비용은 얼마인지 | 25
Looping의 큰 기대 중 하나는 **adaptive compute**입니다. 쉬운 token은 일찍 나가고 어려운 token은 더 오래 머무릅니다.

## 멈추는 규칙

- **고정 $R$**: 사용자가 고르며, 품질을 조절하는 단순한 다이얼입니다.
- **학습된 halting**: 작은 head가 멈출 확률을 출력합니다. Universal Transformer는 Adaptive Computation Time을 사용해 이를 token별로 수행합니다.
- **Convergence**: 한 loop에서 다음 loop로 갈 때 출력이 거의 바뀌지 않으면 멈춥니다. 예를 들어 연속한 두 예측 사이의 KL divergence가 threshold보다 작을 때입니다.

\`\`\`python
prev = None
for r in range(max_loops):
    h = core(h, e)
    logp = head(h).log_softmax(-1)
    if prev is not None:
        kl = (logp.exp() * (logp - prev)).sum(-1)   # KL(current || previous)
        if (kl < tol).all():
            break
    prev = logp
\`\`\`

안정된 답이 곧 옳은 답은 아닙니다. Convergence 규칙은 loop를 더 돌아도 도움이 되지 않는다는 것을 알려 줄 뿐, 결과가 옳다고 알려 주지는 않습니다.

## 청구서

| 자원 | Effective depth가 같은 비공유 모델과 비교 |
|---|---|
| Parameter | 훨씬 적음 |
| 계산량 | 같음 |
| Latency | 같거나 더 나쁨. Loop는 순차적임 |
| KV cache | 특별한 기법을 쓰지 않는 한 **같음** |

마지막 행은 많은 사람을 놀라게 합니다. Loop 1과 loop 2는 *서로 다른* hidden state를 만들므로 key와 value도 서로 다릅니다. Loop마다 별도의 cache 항목이 필요하며, cache 메모리는 weights의 수가 아니라 effective depth를 따릅니다.

## Batch로 묶으면 절감 효과가 줄어듭니다

위의 \`.all()\`처럼 batch의 *모든* sequence가 끝나야만 멈춘다면, batch는 가장 느린 sequence만큼 오래 실행됩니다. 평균이 loop 6번이어도 비용은 20번일 수 있습니다. 2026년의 looped transformer survey는 일반적인 점을 지적합니다. 반복 계산을 줄여도 "반드시 실질적인 효율 향상으로 이어지지는 않는다"는 것입니다. 연산 횟수만 보지 말고 시간을 측정하세요.

## Loop일까요, chain of thought일까요?

둘 다 어려운 문제에 더 많은 계산을 씁니다. Chain of thought는 중간 단계를 텍스트로 적습니다. 느리지만 읽을 수 있고, 메모를 제한 없이 저장할 수 있습니다. Loop는 hidden state를 다듬습니다. Token을 만들지 않지만 "메모"의 크기가 고정되어 있고 사람이 읽을 수 없습니다. 둘을 결합할 수도 있습니다.

<details><summary>풀어 보기: sequence 네 개로 된 batch에서 각각 3, 5, 4, 12번의 loop가 필요합니다. 모두 끝났을 때 멈추는 경우의 계산량을 sequence별로 이상적으로 멈추는 경우와 비교하면 어떨까요?</summary>

함께 멈추면 $4 \\cdot 12 = 48$ sequence-loops입니다. 이상적인 경우는 $3 + 5 + 4 + 12 = 24$입니다. 계산의 절반이 낭비됩니다.

</details>
`,"../content/ko/m7.md":`# Quantization
더 적은 bit로 수를 저장하고, 오차가 어디로 가는지 이해합니다.

=== m7-l1 | grid 위의 수 | 25
parameter가 7B(70억)개인 모델은 16-bit float로 14 GB를 차지합니다. 4 bits로는 3.5 GB에 약간의 overhead만 더하면 됩니다. **Quantization**은 각 수를 성긴 grid에서 가장 가까운 점으로 바꾸어 이렇게 줄입니다.

@lab quant

**직접 해 보기**

1. bit 수를 8에서 2까지 낮추면서 grid 간격이 벌어지는 모습을 보세요. 8 bits에서는 오차가 보이지 않고, 4에서는 작으며, 2에서는 원래 모양이 사라집니다.
2. **outlier**를 추가하세요. grid가 outlier에 닿도록 늘어나고, 나머지 평범한 값은 모두 정밀도가 떨어집니다.
3. outlier가 있는 상태에서 **clipping**을 켜세요. 값 하나는 크게 틀려지지만 나머지는 모두 좋아집니다.

## 기본 연산

grid 점 사이의 간격인 **scale** $s$를 정합니다. 그러면 다음과 같습니다.

$$
q = \\operatorname{clamp}\\!\\big(\\operatorname{round}(x/s),\\ q_{\\min},\\ q_{\\max}\\big), \\qquad \\hat{x} = s \\cdot q
$$

> **말로 풀면.** $x$가 크기 $s$인 걸음으로 몇 걸음인지 재고, 정수로 반올림해 그 정수를 저장합니다. 값을 되돌릴 때는 걸음의 크기를 곱합니다.
>
> - $x$: 원래 숫자이고, $\\hat{x}$는 되돌린 숫자입니다.
> - $s$: scale, 곧 이웃한 두 grid 점 사이의 거리입니다.
> - $q$: 저장하는 정수입니다. 이 module에서 $q$는 query가 아닙니다.
> - $\\operatorname{clamp}$: 결과가 한계인 $q_{\\min}$과 $q_{\\max}$를 벗어나면 가까운 쪽 한계를 씁니다.
> - $s = 0.2$이고 $x = 0.47$인 예: $x/s = 2.35$이므로 $q = 2$이고 $\\hat{x} = 0.4$입니다.

값마다 작은 정수 $q$를 저장하고, group 전체에 대해 $s$ 하나를 저장합니다. symmetric $b$-bit quantization에서는 다음과 같습니다.

$$
q_{\\max} = 2^{b-1} - 1, \\qquad s = \\frac{\\max|x|}{q_{\\max}}
$$

> **말로 풀면.** 가장 큰 값이 마지막 grid 점에 정확히 놓이도록 걸음의 크기를 정합니다.
>
> - $b$: 값 하나에 쓰는 bit 수입니다.
> - $q_{\\max}$: 가장 큰 정수입니다. $2^b$개의 code 가운데 절반은 음수에, 하나는 0에 쓰므로 $2^{b-1} - 1$이 남습니다.
> - $\\max|x|$: 부호를 무시했을 때 group에서 가장 큰 값입니다.

8 bits에서는 $q_{\\max} = 127$이고, 4 bits에서는 $7$입니다.

## 오차는 얼마나 클까요?

범위 안에서 rounding은 값을 최대 $s/2$만큼 움직입니다. 오차가 이 구간에 고르게 퍼져 있다면 variance는 다음과 같습니다.

$$
\\text{MSE} \\approx \\frac{s^2}{12}
$$

> **말로 풀면.** 일반적인 제곱 오차는 걸음의 크기에 따라서만 정해집니다.
>
> - $\\text{MSE}$: **mean squared error**, 곧 $(x - \\hat{x})^2$의 평균입니다.
> - $s$: scale, 곧 grid 점 사이의 거리입니다.
> - $12$: $-s/2$와 $s/2$ 사이에 고르게 퍼진 오차를 제곱해서 평균을 내면 나오는 숫자입니다.

bit가 하나 늘 때마다 $s$가 (대략) 절반이 되므로, 제곱 오차는 약 **4**분의 1로 줄어듭니다.

## 두 종류의 오차

- **Rounding 오차**: 모든 값에 영향을 주며, 최대 $s/2$입니다.
- **Clipping 오차**: 범위 밖의 값에 영향을 주며, 상한이 없습니다.

$s$가 작아지면 첫 번째 오차는 줄고 두 번째 오차는 늘어납니다. $s$를 고르는 일은 이 둘의 균형을 잡는 일입니다.

<details><summary>풀어 보기: symmetric 4-bit이고 max |x| = 1.4입니다. x = 0.5를 quantize하세요.</summary>

$s = 1.4/7 = 0.2$입니다. $q = \\operatorname{round}(2.5)$는 정확히 두 정수의 중간이므로, half up 방식으로 rounding하면 3이고 half to even 방식이면 2입니다. $\\hat{x} = 0.6$ 또는 $0.4$이며, 어느 쪽이든 오차는 최악의 경우인 $0.1 = s/2$입니다.

</details>

=== m7-l2 | Symmetric과 affine 중 무엇을 쓸까요? | 25
symmetric grid는 0을 중심으로 합니다. 보통 0 주위에 고르게 퍼져 있는 weight에 잘 맞습니다. 하지만 ReLU의 출력은 음수가 되지 않으므로, symmetric grid를 쓰면 level의 절반이 낭비됩니다.

**Affine**(asymmetric) quantization은 grid를 이동시키는 정수인 **zero-point** $z$를 추가합니다.

$$
s = \\frac{x_{\\max} - x_{\\min}}{2^b - 1}, \\qquad z = \\operatorname{round}\\!\\left(\\frac{-x_{\\min}}{s}\\right)
$$

> **말로 풀면.** 가장 작은 값부터 가장 큰 값까지 grid를 펼친 다음, 어떤 정수가 0을 뜻하는지 기록합니다.
>
> - $x_{\\min}, x_{\\max}$: 가장 작은 값과 가장 큰 값입니다.
> - $2^b - 1$: grid 점 $2^b$개 사이에 있는 걸음의 개수입니다.
> - $z$: zero-point, 곧 "정확히 0"을 뜻하는 정수입니다.
> - 2 bits이고 값이 $-1$부터 $2$까지인 예: $s = 3/3 = 1$, $z = 1$입니다. 정수 0, 1, 2, 3이 $-1, 0, 1, 2$를 뜻합니다.

$$
q = \\operatorname{clamp}\\big(\\operatorname{round}(x/s) + z,\\ 0,\\ 2^b - 1\\big), \\qquad \\hat{x} = s\\,(q - z)
$$

> **말로 풀면.** 레슨 1과 같은 반올림에 $z$만큼의 이동이 더해졌습니다. 값을 되돌릴 때는 먼저 이동을 되돌리고, 그다음 scale을 곱합니다.
>
> - $q$: 저장하는 정수이며 0부터 $2^b - 1$까지입니다.
> - $\\hat{x}$: 되돌린 값입니다.
> - 위의 예를 이어 $x = 1.2$이면: $q = 1 + 1 = 2$이므로 $\\hat{x} = 1 \\cdot (2 - 1) = 1$입니다.

필요하면 범위를 넓혀 0을 포함시킵니다. 그래야 실제 0이 **정확하게** 표현됩니다. padding, mask, 비활성 unit처럼 0은 어디에나 있기 때문에 이 점이 중요합니다.

@lab quant

**한쪽으로 치우친** 데이터에서 두 mode를 바꿔 가며 낭비되는 level을 확인하세요.

## 왜 항상 affine을 쓰지 않을까요?

quantize된 weight와 activation의 곱을 생각해 봅시다.

$$
s_w(q_w - z_w)\\cdot s_a(q_a - z_a)
$$

> **말로 풀면.** 저장한 두 정수를 각각 실수로 되돌린 다음 곱합니다.
>
> - 작은 $w$는 **weight**를, 작은 $a$는 **activation**을 뜻합니다. 각각 자신만의 scale과 zero-point가 있습니다.
> - $s_w(q_w - z_w)$: 실수로 되돌린 weight입니다.
> - $s_a(q_a - z_a)$: 실수로 되돌린 activation입니다.
> - 괄호를 전개하면 $q_w q_a - q_w z_a - z_w q_a + z_w z_a$가 됩니다.

전개하면 항이 네 개 나옵니다. $z_w = 0$이면 그중 두 개가 사라지는데, 실행 시점의 입력과 $z_w$에 모두 의존하는 유일한 항도 여기에 포함됩니다. 그래서 **weight는 symmetric, activation은 affine**으로 하는 경우가 많습니다.

\`\`\`python
def quantize_affine(x, bits=8):
    lo, hi = x.min().clamp(max=0), x.max().clamp(min=0)   # range must contain 0
    qmax = 2 ** bits - 1
    s = (hi - lo).clamp(min=1e-8) / qmax
    z = torch.round(-lo / s)
    q = torch.clamp(torch.round(x / s) + z, 0, qmax)
    return q.to(torch.uint8), s, z

def dequantize(q, s, z):
    return (q.float() - z) * s
\`\`\`

dequantize할 때는 빼기 *전에* float로 변환해야 합니다. \`uint8\`에서는 $3 - 5$가 한 바퀴 돌아 254가 됩니다.

<details><summary>풀어 보기: 범위 [−1, 4.1]에 affine 8-bit를 적용합니다. s와 z를 구하세요.</summary>

$s = 5.1/255 = 0.02$이고 $z = \\operatorname{round}(1/0.02) = 50$입니다. 확인해 보면 $q = 50$은 정확히 0으로 복원됩니다.

</details>

=== m7-l3 | Granularity: 누가 scale을 공유할까요? | 25
행렬 전체에 scale 하나를 쓰면 저렴하지만, 큰 weight 하나가 전체의 정밀도를 망칩니다. 해결책은 scale을 더 많이 쓰는 것입니다.

@lab quantchannel

**직접 해 보기**

1. **per-tensor**에서 weight가 작은 행을 보세요. rounding하면 전부 0이 될 수도 있습니다.
2. **per-row**로 바꾸세요. 이제 행마다 자체 grid가 있고, weight가 작은 행도 되살아납니다.

| Granularity | $(m, n)$ 행렬의 scale 수 | 흔한 용도 |
|---|---|---|
| Per-tensor | 1 | 8-bit activation |
| Per-channel | $m$ | 8-bit weight |
| Per-group, 크기 $g$ | $mn/g$ | 4-bit weight |

## Overhead

scale도 공간을 차지합니다. weight $g$개로 된 group마다 $b_s$ bits로 저장한 scale이 하나씩 있다면 실제 비용은 다음과 같습니다.

$$
\\text{bits per weight} = b + \\frac{b_s}{g}
$$

> **말로 풀면.** weight마다 자기 bits에다, group이 함께 쓰는 scale에 대한 자기 몫을 더한 만큼 듭니다.
>
> - $b$: weight 하나에 쓰는 bits입니다.
> - $b_s$: scale 하나에 쓰는 bits입니다.
> - $g$: 그 scale을 함께 쓰는 weight의 개수입니다.

4-bit weight에 16-bit scale을 쓰고 group 크기가 32이면 $4 + 16/32 = 4.5$ bits입니다.

## Transformer의 outlier

activation은 weight보다 quantize하기 어렵습니다. 대규모 언어 모델에서는 몇몇 특정 feature dimension의 값이 나머지보다 여러 배 크며, 이 현상은 여러 token에 걸쳐 일관되게 나타납니다. per-tensor scale을 쓰면 이 몇 개의 dimension이 범위 전체를 차지합니다.

잘 알려진 해법은 세 가지입니다.

- **LLM.int8()** 방식은 outlier dimension을 16-bit로 유지하고 나머지를 8-bit로 quantize합니다.
- **SmoothQuant**는 큰 activation channel을 어떤 상수로 나누고, 대응하는 weight에 같은 상수를 곱합니다. 곱은 변하지 않으며, 어려움은 activation에서 더 다루기 쉬운 weight로 옮겨 갑니다.
- **Rotation 방법**(QuaRot, SpinQuant)은 각 outlier를 많은 dimension에 퍼뜨리는 orthogonal 행렬을 곱합니다.

rotation은 익숙할 것입니다. RoPE에서처럼 orthogonal 행렬 $R$은 dot product를 그대로 보존합니다. $(Rx)^\\top(Ry) = x^\\top y$이기 때문입니다. RoPE에서는 rotation이 position을 나타냈고, 여기서는 outlier를 숨깁니다.

<details><summary>풀어 보기: 행 A = [0.01, −0.02]와 B = [1.27, −0.5]를 symmetric 8-bit, per-tensor로 quantize합니다. A는 어떻게 될까요?</summary>

$s = 1.27/127 = 0.01$이므로 A는 $[1, -2]$가 됩니다. 값은 정확하지만 127개 level 중 2개만 씁니다. 4 bits에서는 $s = 1.27/7 \\approx 0.181$이고 A는 $[0, 0]$이 됩니다. 행이 지워진 것입니다.

</details>

=== m7-l4 | Model card에서 만나게 될 방법들 | 30
모든 weight를 가장 가까운 grid 점으로 rounding하는 것이 최선은 아닙니다. 중요한 것은 개별 weight가 아니라 layer의 **출력**입니다.

## Post-training quantization (PTQ)

training은 필요 없고, 작은 calibration set만 있으면 됩니다.

**GPTQ**는 layer의 weight를 한 번에 한 열씩 quantize합니다. rounding할 때마다 *남은* weight를 조정하여 방금 생긴 오차를 보상합니다. 어떻게 조정할지는 calibration 입력에서 얻은 2차 정보($H = XX^\\top$)로 정합니다. 요약하면 *하나를 rounding하고, 나머지로 고친다*입니다.

**AWQ**는 일부 weight channel, 즉 큰 activation과 곱해지는 channel이 다른 channel보다 훨씬 중요하다는 관찰에서 출발합니다. quantize하기 전에 그 channel을 키우고 나중에 scale을 되돌리므로, 이들의 실질적인 정밀도가 더 높아집니다.

## Quantization-aware training (QAT)

forward pass에서 quantization을 흉내 내어, 모델이 quantization을 견디는 weight를 학습하게 합니다. 장애물이 하나 있습니다. \`round\`는 거의 모든 곳에서 평평하므로 gradient가 0입니다. **Straight-through estimator**(STE)는 미분값이 1인 것처럼 취급합니다.

\`\`\`python
def fake_quant(x, s, qmax):
    x_hat = torch.clamp(torch.round(x / s), -qmax, qmax) * s
    return x + (x_hat - x).detach()   # forward: x_hat    backward: identity
\`\`\`

이 단순한 버전은 clipping된 값에도 gradient를 전달합니다. 더 세심한 버전은 그런 값의 gradient를 0으로 둡니다.

## NF4와 QLoRA

weight는 대체로 종 모양으로 분포하므로 간격이 균일한 level은 낭비가 큽니다. 양 끝 근처에는 weight가 거의 없기 때문입니다. **NF4**는 16개 level을 정규분포의 quantile에 배치하여, 0 근처는 촘촘하고 가장자리는 성기게 합니다.

**QLoRA**는 base 모델을 NF4로 고정하고, 그 위에서 작은 LoRA 행렬을 16-bit로 학습시킵니다. base weight는 곱셈할 때마다 즉석에서 dequantize됩니다. 덕분에 *fine-tuning*을 GPU 한 대에서 할 수 있습니다. 그 자체로 inference를 빠르게 하는 방법은 아닙니다.

## 선택하기

| 상황 | 무난한 첫 선택 |
|---|---|
| 적은 노력으로 GPU에서 서비스 | 8-bit weight, 또는 지원된다면 FP8 |
| 제한된 메모리에 큰 모델 올리기 | 4-bit weight, per-group, GPTQ 또는 AWQ |
| GPU 한 대에서 fine-tuning | QLoRA |
| 매우 적은 bit 수, 또는 4 bits에서 최고 품질 | QAT |

**메모리와 속도는 서로 다른 목표입니다.** weight만 4-bit로 바꾸면 token마다 읽는 byte 수가 줄어듭니다. 그래서 메모리 bandwidth가 한계일 때 생성이 빨라지며, 작은 batch에서는 보통 그렇습니다. 계산이 한계가 되는 큰 batch에서는 도움이 되지 않을 수 있습니다.

<details><summary>설명해 보기: fake_quant는 왜 x_hat이 아니라 x + (x_hat − x).detach()를 반환할까요?</summary>

값은 $x + \\hat{x} - x = \\hat{x}$로 같습니다. 하지만 \`detach\`가 차이를 autograd에서 숨기므로, backward pass는 미분값이 1인 \`x\`만 봅니다. \`x_hat\`을 그대로 반환하면 \`round\`를 거치면서 gradient가 0이 됩니다.

</details>

=== m7-l5 | 이 과정의 모델을 quantize하기 | 30
quantization은 지금까지 배운 각 architecture와 상호작용합니다. 이 lesson에서는 그 주제들을 하나로 묶습니다. 아래에서 recurrent state와 loop에 관한 논의는 *수식에서 이끌어 낸 추론*이며, 보고된 benchmark 결과가 아닙니다.

@lab budget

## Attention과 KV cache

cache도 quantize할 수 있습니다. 각 항목은 한 번 쓰고 그 뒤에는 읽기만 하므로, 한 항목의 오차는 그 항목에 머뭅니다. 16-bit에서 4-bit로 바꾸면 scale의 overhead를 빼고 볼 때 cache가 4분의 1로 줄어듭니다.

RoPE는 key를 저장하기 전에 적용되며, rotation으로 dimension을 두 개씩 섞습니다. 각도 자체는 높은 정밀도로 계산해야 합니다. $\\theta$의 작은 오차에 position이 곱해지기 때문입니다.

## Gated DeltaNet: recurrence 안의 오차

state $S_t$는 **매 step 다시 쓰입니다**. 낮은 정밀도로 저장하면 매번 새로운 rounding 오차가 더해집니다. step마다 더해지는 오차의 variance가 $\\varepsilon^2$이고 gate가 상수 $\\alpha$라고 합시다. erase 항을 무시하면 다음과 같습니다.

$$
\\text{Var}_\\infty = \\varepsilon^2(1 + \\alpha^2 + \\alpha^4 + \\dots) = \\frac{\\varepsilon^2}{1 - \\alpha^2}
$$

> **말로 풀면.** 가장 최근의 오차는 그대로 남고, 그 앞의 오차는 조금 덜 남는 식으로 이어집니다. 모두 더한 값은 어떤 한계로 다가갑니다.
>
> - $\\text{Var}_\\infty$: 아주 많은 step이 지난 뒤 전체 오차의 variance입니다.
> - $\\varepsilon^2$: 한 step에서 더해지는 오차의 variance입니다. 그리스 문자 "epsilon"을 씁니다.
> - $\\alpha^2$: 한 step이 더 지난 뒤 그 variance가 남는 비율입니다. 숫자에 $\\alpha$를 곱하면 variance에는 $\\alpha^2$이 곱해집니다.

- $\\alpha = 0.9$이면 오차는 약 $5.3\\,\\varepsilon^2$에서 안정됩니다.
- $\\alpha = 1$이면 합에 한계가 없습니다. 오차는 step 수에 따라 커집니다.

좋은 장기 기억과 rounding에 대한 내성은 서로 반대 방향으로 작용합니다. 게다가 state는 작아서(앞의 예에서 layer마다 약 1 MiB) 얻을 것도 거의 없습니다. **weight를 quantize하고, state는 더 높은 정밀도로 유지하세요.**

## Looped transformer: weight 오차 하나를 R번 사용

공유한다는 것은 quantize된 core가 메모리를 한 번 절약하고 그 오차를 모든 loop에서 적용한다는 뜻입니다. 각 pass가 크기 $\\varepsilon$ 이하의 오차를 더하고, core가 차이를 $\\rho < 1$의 비율로 줄인다고 합시다.

$$
\\text{total error} \\le \\varepsilon(1 + \\rho + \\rho^2 + \\dots) = \\frac{\\varepsilon}{1 - \\rho}
$$

> **말로 풀면.** loop마다 새 오차가 더해지고 이전 오차는 모두 줄어들므로, 전체 오차는 어떤 한계를 넘지 않습니다.
>
> - $\\le$: "이하"라는 뜻이며, 가장 나쁜 경우를 말합니다.
> - $\\varepsilon$: loop 하나가 더할 수 있는 가장 큰 오차입니다.
> - $\\rho$: loop 하나가 차이를 줄이는 비율이며 1보다 작습니다. 그리스 문자 "rho"입니다.
> - $\\rho = 0.5$인 예: loop를 아무리 많이 돌아도 전체 오차는 $2\\varepsilon$을 넘지 않습니다.

contractive loop에서는 오차가 유한한 범위에 머뭅니다. $\\rho \\ge 1$이면 상한이 $R$과 함께 커집니다. 따라서 quantize된 looped 모델은 기본 loop 수뿐 아니라 실제로 사용할 **가장 큰** loop 수에서도 시험하세요.

## Quantize된 모델을 위한 점검 목록

1. 어떤 tensor를 quantize했습니까? weight, activation, cache, state 중 무엇입니까?
2. scale의 overhead를 **포함하면** 몇 bits입니까?
3. 어떤 layer를 더 높은 정밀도로 남겼습니까? 흔히 embedding, output head, norm입니다.
4. *여러분의* 작업 유형과 *여러분의* context 길이에서 평가했습니까? perplexity의 작은 변화가 특정 능력의 큰 변화를 가릴 수 있습니다.

<details><summary>풀어 보기: ε² = 1이고 α = 0.8입니다. 정상 상태의 오차 variance는 얼마입니까?</summary>

$\\frac{1}{1 - 0.64} = 2.78$입니다.

</details>
`,"../content/ko/m8.md":`# 최신 architecture 읽기
실제 설정을 보면서 지금까지 배운 부품을 하나로 맞춥니다.

=== m8-l1 | Config 파일 읽는 법 | 25
모델의 \`config.json\`은 몇 줄만으로 architecture의 대부분을 알려 줍니다. 이제 여러분은 이 파일을 읽을 만큼 충분히 배웠습니다. 다음은 공개된 **Qwen3-Next-80B-A3B-Instruct** 설정의 일부입니다.

\`\`\`python
config = {
    "num_hidden_layers": 48,
    "hidden_size": 2048,
    "num_attention_heads": 16,
    "num_key_value_heads": 2,
    "head_dim": 256,
    "full_attention_interval": 4,
    "linear_num_key_heads": 16,
    "linear_num_value_heads": 32,
    "linear_key_head_dim": 128,
    "linear_value_head_dim": 128,
    "linear_conv_kernel_dim": 4,
    "rope_theta": 10000000,
    "partial_rotary_factor": 0.25,
    "max_position_embeddings": 262144,
    "num_experts": 512,
    "num_experts_per_tok": 10,
}
\`\`\`

다음 질문을 순서대로 해 보세요.

1. **얼마나 큽니까?** width 2,048인 layer가 48개입니다.
2. **무엇이 token을 섞습니까?** \`full_attention_interval: 4\`는 네 번째 layer마다 full attention이라는 뜻입니다. 나머지 세 개는 linear이며, 여기서는 Gated DeltaNet입니다.
3. **cache는 얼마나 큽니까?** 크기 256인 KV head가 2개이고, attention layer에만 있습니다.
4. **position을 어떻게 압니까?** base가 $10^7$인 RoPE를 각 head의 4분의 1, 즉 256개 dimension 중 64개에 적용합니다.
5. **무엇이 feature를 섞습니까?** mixture of experts이며, token마다 512개 expert 중 10개가 활성화됩니다.

## 자주 걸려 넘어지는 세부 사항

- \`head_dim\`이 항상 \`hidden_size / num_attention_heads\`인 것은 아닙니다. 여기서는 $16 \\times 256 = 4096$으로 hidden size의 두 배입니다. config에 \`head_dim\`이 있으면 그 값을 쓰세요.
- \`num_key_value_heads\`가 \`num_attention_heads\`와 같으면 일반 multi-head attention이고, 1이면 MQA이며, 그 사이의 값이면 GQA입니다.
- \`max_position_embeddings\`는 한계일 뿐, 품질을 약속하는 값이 아닙니다.

## 한 문단으로 보는 mixture of experts

MoE layer는 FFN 하나를 여러 개로 바꾸고, 작은 router가 token마다 그중 몇 개를 고릅니다. **전체** parameter 수는 필요한 메모리를 정하고, **활성화된** parameter 수는 계산량을 정합니다. "80B-A3B"는 전체 80B(800억)개, 활성화 3B(30억)개라는 뜻입니다. MoE는 block에서 *feature를 섞는* 절반을 바꾸므로, 이 과정에 나온 어떤 token mixer와도 자유롭게 결합됩니다.

<details><summary>풀어 보기: hidden_size 4096, head 32개, KV head 8개이고 head_dim은 주어지지 않았습니다. head_dim과 KV head 하나당 query head 수는 얼마입니까?</summary>

$4096/32 = 128$입니다. $32/8 = 4$이므로 query head 4개가 KV head 하나를 공유합니다.

</details>

=== m8-l2 | 사례 연구: Gated DeltaNet과 attention의 hybrid | 30
Module 5는 trade-off로 끝났습니다. 크기가 고정된 memory는 저렴하지만 정확한 recall에 약하다는 것이었습니다. **Hybrid**는 대부분 linear layer를 쓰고, 정확한 조회를 위해 일정한 간격으로 full-attention layer를 넣습니다.

Qwen3-Next의 model card는 구성을 다음과 같이 적고 있습니다.

> 12 × (3 × (Gated DeltaNet → MoE) → 1 × (Gated Attention → MoE))

즉 linear layer 36개와 attention layer 12개입니다.

@lab hybrid

## 메모리 예산

**Attention layer.** layer 12개, KV head 2개, 크기 256, 16-bit입니다.

$$
2 \\cdot 12 \\cdot 2 \\cdot 256 \\cdot 2 = 24{,}576 \\text{ bytes per token}
$$

> **말로 풀면.** module 2의 cache 공식을 token 하나에 대해 쓰고, 이 모델의 숫자를 넣은 것입니다.
>
> - 첫 번째 $2$: K와 V입니다.
> - $12$: attention layer의 개수입니다. linear layer에는 KV cache가 없습니다.
> - $2 \\cdot 256$: KV head 2개에 숫자가 256개씩 있습니다.
> - 마지막 $2$: 16-bit 숫자 하나에 2 bytes입니다.

최대 길이인 262,144 tokens에서는 정확히 **6 GiB**입니다.

**48개 layer가 모두 attention이라면** 24 GiB가 됩니다.

**Linear layer.** 32개 value head마다 $128 \\times 128$ state가 하나씩 있고 16 bits라고 하면, layer마다 1 MiB가 필요합니다. 36개를 모두 합하면 context 길이와 관계없이 **36 MiB**입니다.

따라서 linear layer가 메모리에서 차지하는 몫은 거의 없습니다. 비용은 *attention layer의 수*가 정합니다. 네 layer 중 세 개를 linear layer로 바꾸면 긴 context에서의 cache가 75% 줄어듭니다.

## 왜 "3개 다음에 1개" 순서일까요?

attention layer는 linear layer가 이미 context 정보를 더해 놓은 hidden state를 읽습니다. linear layer가 국소적이고 완만하게 변하는 정보를 대부분 처리하고, attention layer는 어디에 있든 정확한 항목을 다시 찾아올 수 있습니다. 이 비율은 경험적인 선택이지 법칙이 아닙니다.

## 여전히 늘어나는 것

계산량이 완전히 linear해진 것은 아닙니다. attention layer 12개는 새 token마다 여전히 cache 전체를 읽습니다. hybrid는 quadratic 항을 4분의 1로 줄이지만 없애지는 못합니다.

<details><summary>풀어 보기: 어떤 hybrid는 layer가 40개이고, 5개 중 1개가 attention이며, 크기 128인 KV head가 4개이고, 16-bit입니다. token마다 cache는 몇 bytes입니까?</summary>

attention layer가 8개이므로 $2 \\cdot 8 \\cdot 4 \\cdot 128 \\cdot 2 = 16{,}384$ bytes, 즉 token마다 16 KiB입니다.

</details>

=== m8-l3 | 사례 연구: Kimi Linear, 그리고 새 논문 읽기 | 30
제대로 이해했는지 확인하는 좋은 방법은 처음 보는 *변형*을 읽어 보는 것입니다. **Kimi Linear**(2025)는 Kimi Delta Attention(KDA)을 소개합니다.

$$
S_t = (I - \\beta_t k_t k_t^\\top)\\,\\operatorname{Diag}(\\alpha_t)\\,S_{t-1} + \\beta_t k_t v_t^\\top, \\qquad o_t = S_t^\\top q_t
$$

> @shapes $S_t$ 3x2 m | d_k \\times d_v ; = ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; × ; $\\operatorname{Diag}(\\alpha_t)$ 3x3 s@diag | d_k \\times d_k ; × ; $S_{t-1}$ 3x2 m | d_k \\times d_v ; + ; $\\beta_t k_t$ 3x1 k | d_k \\times 1 ; × ; $v_t^\\top$ 1x2 v | 1 \\times d_v
>
> **말로 풀면.** 이전 memory를 흐리게 하고, key 방향의 내용을 지운 뒤, 새 항목을 더합니다. 읽을 때는 memory를 옆으로 눕힌 다음 query를 곱합니다.
>
> - $S_t$: memory입니다. key의 숫자마다 행이 하나씩 있습니다.
> - $\\operatorname{Diag}(\\alpha_t)$: 대각선(진한 칸)에 $\\alpha_t$의 숫자들이 있고 나머지는 0인 행렬입니다. 이 행렬을 곱하면 memory의 각 행에 서로 다른 숫자가 곱해집니다.
> - $\\beta_t$: write 강도입니다.
> - $k_t v_t^\\top$: 새 항목이며, key를 그 value와 이어 줍니다.
> - $o_t$: query $q_t$에 대한 답입니다.

module 5의 Gated DeltaNet과 나란히 놓아 봅시다.

$$
S_t = \\alpha_t\\,S_{t-1}\\,(I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top, \\qquad o_t = S_t q_t
$$

> @shapes $S_t$ 2x3 m | d_v \\times d_k ; = ; $\\alpha_t\\,\\cdot$ ; $S_{t-1}$ 2x3 m | d_v \\times d_k ; × ; $I - \\beta_t k_t k_t^\\top$ 3x3 k | d_k \\times d_k ; + ; $\\beta_t v_t$ 2x1 v | d_v \\times 1 ; × ; $k_t^\\top$ 1x3 k | 1 \\times d_k
>
> **말로 풀면.** module 5에서 본 것과 같은 단계입니다. 표의 크기를 위의 그림과 비교해 보세요.
>
> - $S_t$: memory이며, 여기서는 key의 숫자마다 *열*이 하나씩 있습니다.
> - $\\alpha_t$: memory 전체에 적용하는 숫자 하나입니다.
> - $\\beta_t$: write 강도입니다.
> - $o_t = S_t q_t$: 읽기이며 transpose가 없습니다.

## 1단계: 표기 차이 없애기

우리가 $v k^\\top$로 쓴 것을 KDA는 $k v^\\top$로 쓰고, 읽을 때는 $S^\\top$를 씁니다. KDA의 $S$는 우리 것의 **transpose**이며 shape은 $d_k \\times d_v$입니다. 그래서 인수의 순서가 뒤집힙니다. 이것은 표기 방식의 문제일 뿐 새로운 아이디어가 아닙니다. 논문을 비교할 때는 항상 이것부터 확인하세요.

## 2단계: 진짜 차이 찾기

$\\alpha_t$가 대각 행렬이 되었습니다. Gated DeltaNet은 head의 memory 전체에 scalar 하나를 씁니다. KDA는 **key dimension마다 gate 하나**를 씁니다. 어떤 방향은 오래 유지하면서 다른 방향은 빠르게 흐려지게 할 수 있습니다.

## 3단계: 비용 따져 보기

scalar와 달리 대각 행렬은 $I - \\beta k k^\\top$와 곱하는 순서를 바꿀 수 없습니다. 그래서 module 5의 병렬 알고리즘을 더 세심하게 다뤄야 하며, 그 논문의 일부는 이를 효율적으로 만드는 내용입니다.

## 모델의 나머지 부분

- **비율**: KDA layer 3개에 full-attention layer 1개로, Qwen3-Next와 같습니다.
- **Position**: attention layer에는 position encoding이 없습니다(NoPE). KDA layer가 token을 순서대로 처리하므로 position 정보를 제공합니다.
- **크기**: parameter는 전체 48B(480억)개, 활성화 3B(30억)개입니다.
- **초록의 주장**: 1M context에서 KV cache를 "최대 75%" 줄이고 decoding throughput은 "최대 6×"라고 합니다.

75%는 직접 확인할 수 있습니다. 네 layer 중 세 개에 더 이상 cache가 없기 때문입니다. 6×는 특정 조건에서 측정한 값입니다. "최대"와 "1M context에서"도 주장의 일부입니다. 짧은 context에서는 훨씬 작은 효과를 예상하세요.

## 새 architecture 논문에 던질 네 가지 질문

1. state는 무엇이며, 그 크기는 $T$의 함수로 어떻게 됩니까?
2. 무엇이 지워지고, 무엇이 그것을 결정합니까?
3. 병렬로 학습시킬 수 있습니까? 어떻게 합니까?
4. baseline은 무엇이었으며, 똑같이 잘 tuning되었고 크기도 같았습니까?

<details><summary>풀어 보기: Diag(α_t)의 모든 항목을 scalar a로 두세요. 무엇이 됩니까?</summary>

$\\operatorname{Diag}(\\alpha_t) = aI$이고 이 행렬은 어떤 행렬과도 곱하는 순서를 바꿀 수 있으므로, $S_t = a(I - \\beta k k^\\top)S_{t-1} + \\beta k v^\\top$입니다. 이것은 Gated DeltaNet을 transpose한 것입니다.

</details>

=== m8-l4 | 자원 맞바꾸기 | 30
이 과정의 모든 기법은 비용을 한 자원에서 다른 자원으로 옮깁니다. 어떤 자원이 한계인지 알면 기법은 대체로 저절로 정해집니다.

| 기법 | 절약하는 것 | 치르는 비용 |
|---|---|---|
| KV cache | 반복 계산 | $T$에 따라 늘어나는 메모리 |
| GQA / MQA | cache 메모리 | 약간의 품질 |
| Linear attention, Gated DeltaNet | cache 메모리, 긴 context의 계산량 | 정확한 recall |
| Hybrid layer | cache 대부분 | 약간의 recall, 더 큰 복잡도 |
| Looping | parameter | 계산량은 절약되지 않음; 더 어려운 training |
| Quantization | byte 수 | 정밀도 |
| MoE | token당 계산량 | 전체 메모리 |

@lab budget

## 효과는 곱해집니다

cache 공식은 곱이므로, 서로 독립적인 절약 효과는 곱해집니다.

$$
2 \\times \\underbrace{L_{attn}}_{\\text{hybrid}} \\times \\underbrace{h_{kv}}_{\\text{GQA}} \\times d_{head} \\times T \\times \\underbrace{\\text{bytes}}_{\\text{quantization}}
$$

> **말로 풀면.** module 2의 cache 공식이 다시 나왔습니다. 중괄호 아래의 단어는 그 항을 줄이는 기법의 이름입니다.
>
> - $L_{attn}$: attention을 쓰는 layer의 개수입니다.
> - $h_{kv}$: 그런 layer 하나에 있는 KV head의 개수입니다.
> - $d_{head}$: key 하나 또는 value 하나에 들어 있는 숫자의 개수입니다.
> - $T$: context에 있는 token의 개수입니다.
> - Bytes: 저장하는 숫자 하나의 크기입니다.

3:1 hybrid(÷4), head를 32개에서 8개로 줄인 GQA(÷4), 16-bit 대신 4-bit cache(÷4)를 함께 쓰면 cache가 **64분의 1로** 작아집니다. *품질* 손실은 이렇게 예측 가능한 방식으로 합쳐지지 않으므로, 각 부분뿐 아니라 조합도 시험해야 합니다.

## 먼저 진단하세요

- **불러올 때부터 메모리에 안 들어갑니까?** weight가 문제입니다. weight를 quantize하세요. looping은 새 모델을 학습시킬 때만 도움이 됩니다.
- **처음에는 들어가지만 긴 입력에서 메모리가 부족해집니까?** cache가 문제입니다. GQA, hybrid 모델, quantize된 cache가 답입니다.
- **사용자가 한 명인데 생성이 느립니까?** 보통 메모리 bandwidth가 원인입니다. token마다 읽는 byte 수를 줄여야 하므로 weight를 quantize하세요.
- **Prompt 처리가 느립니까?** 보통 계산이 원인입니다. 긴 context에서는 linear layer가 도움이 됩니다. *bit* 수를 줄이는 것은 하드웨어가 그 형식을 더 빨리 계산할 때만 도움이 됩니다.
- **여러 단계를 거치는 문제에서 실패합니까?** depth나 단계 수의 문제입니다. chain of thought나 looping을 쓰세요.
- **정확한 세부 사항을 잊습니까?** recall을 살펴보세요. attention layer를 늘리거나 retrieval을 쓰세요.

<details><summary>풀어 보기: cache가 32 GiB입니다. layer 4개 중 1개만 attention인 hybrid를 쓰고 16-bit에서 8-bit로 바꿉니다. linear state를 무시하면 새 크기는 얼마입니까?</summary>

$32 / 4 / 2 = 4$ GiB입니다.

</details>

=== m8-l5 | Capstone: 설계 검토 | 45
이 lesson에는 새로운 내용이 없습니다. 답을 열기 전에 두 사례를 모두 종이에 풀어 보세요. 기말시험에서는 이런 추론을 요구합니다.

@lab hybrid

## 사례 1: genome 규모의 sequence

동료가 1,000,000 tokens 길이의 DNA sequence를 읽고 모든 position에 label을 붙이는 모델을 원합니다. 동료가 제안한 것은 layer 24개, 크기 64인 KV head 16개, 학습된 position embedding을 쓰는 16-bit decoder-only transformer입니다.

1. 여기서 "decoder-only"는 무엇이 문제입니까?
2. 학습된 position은 무엇이 문제입니까?
3. 이 모델로 생성을 한다면 KV cache는 얼마나 큽니까?
4. 여러분이라면 무엇을 제안하겠습니까?

<details><summary>사례 1 논의</summary>

**1.** label은 position의 양쪽에 따라 달라지고, 전체 sequence가 이미 주어져 있습니다. 따라서 *양방향* 처리가 필요합니다. causal 모델은 뒤쪽에 오는 정보를 모두 무시합니다.

**2.** position 벡터가 백만 개인 table은 크고, 드물게 나오는 뒤쪽 position은 제대로 학습되지 않습니다. motif는 어디에 나타나든 의미가 같으므로, 여기서는 상대 position이 더 자연스러운 개념이기도 합니다. RoPE나 recurrent layer에 내재된 순서가 더 잘 맞습니다.

**3.** $2 \\cdot 24 \\cdot 16 \\cdot 64 \\cdot 10^6 \\cdot 2 = 98.3$ GB입니다. 하지만 이 질문은 함정입니다. label을 붙이는 일은 pass 한 번이면 되고 생성이 없으므로 cache가 필요 없습니다. 진짜 장애물은 head와 layer마다 $T^2 = 10^{12}$개씩 있는 score 쌍입니다.

**4.** 합리적인 설계 하나는 Gated DeltaNet layer를 양방향으로 실행하고(하나는 forward, 하나는 backward로 실행한 뒤 결합), 국소 window로 제한한 attention layer를 몇 개 더하는 것입니다. 확인할 점은 이 작업에 정확한 장거리 recall이 필요한지입니다. 필요하다면 크기가 고정된 state를 가장 먼저 의심해야 합니다.

</details>

## 사례 2: 노트북에서 돌리는 assistant

parameter가 12B(120억)개인 모델에 쓸 수 있는 메모리가 16 GB이고, 사용자는 최대 32,768 tokens 길이의 문서를 붙여 넣습니다. 모델은 layer 40개, 크기 128인 KV head 8개, 8,192 tokens까지 학습된 RoPE를 씁니다.

1. weight의 크기는 16-bit일 때와 4.5 bits(overhead 포함)일 때 각각 얼마입니까?
2. 최대 길이에서 16-bit cache는 얼마나 큽니까?
3. 메모리에 들어갑니까? 그 밖에 무엇을 바꿔야 합니까?

<details><summary>사례 2 논의</summary>

**1.** 16-bit에서는 $12 \\cdot 2 = 24$ GB로, 들어가지 않습니다. 4.5 bits에서는 $12 \\cdot 4.5 / 8 = 6.75$ GB입니다.

**2.** $2 \\cdot 40 \\cdot 8 \\cdot 128 \\cdot 32768 \\cdot 2 = 5.37$ GB이며, 이는 5 GiB입니다.

**3.** 합하면 약 12.1 GB입니다. 들어가기는 하지만 운영체제와 나머지 모든 것에 약 4 GB만 남아 빠듯합니다. 8-bit cache를 쓰면 2.7 GB를 더 확보할 수 있습니다.

놓치기 쉬운 점은 모델이 8,192 tokens까지 학습되었는데 사용자에게는 그 4배가 필요하다는 것입니다. 메모리만으로는 충분하지 않습니다. YaRN 같은 RoPE 확장이 필요하고, 가능하면 짧은 fine-tuning도 하는 것이 좋으며, 그런 다음 quantize된 모델을 긴 문서로 *시험*해야 합니다.

</details>

## 기말시험 전에

다음 질문에 각각 약 1분 안에 소리 내어 답할 수 있어야 합니다.

- score를 왜 $\\sqrt{d_k}$로 나눕니까?
- causal mask는 생성할 때 무엇을 가능하게 합니까?
- RoPE는 왜 상대 position에만 의존합니까?
- decay가 고치지 못하는 무엇을 delta rule이 고치며, 그 반대는 무엇입니까?
- looping은 무엇을 절약하고, 무엇을 절약하지 못합니까?
- outlier 하나가 4 bits에서 왜 그렇게 해롭습니까?

자신 없는 질문이 있으면 해당 lesson으로 돌아가 lab을 다시 써 보세요. 각 module의 연습 페이지는 매번 새로운 숫자를 냅니다.
`});function Ct(e,t){let n=e.match(/(m\d+)\.md$/)[1],[r,...i]=t.split(/^=== /m),[a,...o]=r.trim().split(`
`),s=i.map(e=>{let t=e.indexOf(`
`),[n,r,i]=e.slice(0,t).split(`|`).map(e=>e.trim());return{id:n,title:r,minutes:Number(i),body:e.slice(t+1).trim()}});return{id:n,n:Number(n.slice(1)),title:a.replace(/^# /,``),blurb:o.join(` `).trim(),lessons:s}}var wt=Object.entries(xt).map(([e,t])=>function(e,t){let n=()=>ne()===`ko`?t:e;return{id:e.id,n:e.n,get title(){return n().title},get blurb(){return n().blurb},lessons:e.lessons.map((e,t)=>({id:e.id,minutes:e.minutes,get title(){return n().lessons[t].title},get body(){return n().lessons[t].body}}))}}(Ct(e,t),Ct(e,St[e.replace(`/content/`,`/content/ko/`)]))).sort((e,t)=>e.n-t.n),Tt=ft,Et=e=>new Map(Object.values(e).flat().map(e=>[e.id,e])),[en,tn]=[Et(Tt),Et(bt)],nn=e=>(ne()===`ko`?tn:en).get(e),rn=new Map(wt.flatMap(e=>e.lessons.map(t=>[t.id,{lesson:t,module:e}]))),an=wt.map(e=>e.id),on={id:`midterm`,get title(){return E(`Midterm exam`,`중간시험`)},modules:an.slice(0,4),mix:{concept:2,numeric:2,code:1},pass:.75,minutes:45},sn={id:`final`,get title(){return E(`Final exam`,`기말시험`)},modules:an,mix:{concept:2,numeric:2,code:1},pass:.75,minutes:90},cn=e=>({id:`quiz-${e.id}`,get title(){return E(`Module ${e.n} quiz: ${e.title}`,`모듈 ${e.n} 퀴즈: ${e.title}`)},modules:[e.id],mix:{concept:6,numeric:3,code:3},pass:.8}),ln=new Map([...wt.map(cn),on,sn].map(e=>[e.id,e]));function un(e,t){return t.n===1?!0:me(e,`quiz-m${t.n-1}`)?t.n!==5||me(e,`midterm`):!1}function dn(e,t){if(t===`midterm`)return wt.slice(0,4).every(t=>me(e,`quiz-${t.id}`));if(t===`final`)return me(e,`midterm`)&&wt.every(t=>me(e,`quiz-${t.id}`));let n=wt.find(e=>`quiz-${e.id}`===t);return!!n&&un(e,n)}var fn=e=>e.modules.length*(e.mix.concept+e.mix.numeric+e.mix.code),pn={cdot:` times `,times:` by `,top:` transpose `,dots:` and so on `,ldots:` and so on `,ln:` natural log of `,log:` log `,to:` to `,infty:` infinity `,approx:` is about `,cos:` cosine of `,sin:` sine of `,sum:` the sum of `,in:` in `,propto:` is proportional to `,pm:` plus or minus `,max:` max `,min:` min `,ge:` is at least `,le:` is at most `,geq:` is at least `,leq:` is at most `,neq:` is not equal to `,exp:` exp `,partial:` partial `,varepsilon:` epsilon `,langle:` `,rangle:` `,lVert:` the norm of `,rVert:` `,quad:` `,qquad:` `,left:` `,right:` `,odot:` element-wise times `,prod:` the product of `,nabla:` the gradient `,Rightarrow:` therefore `,leftarrow:` becomes `,rightarrow:` to `,lceil:` the ceiling of `,rceil:` `,mid:` given `},mn=e=>e.replace(/([A-Za-z])(?=[A-Za-z])/g,`$1 `);function hn(e){let t=e.replace(/\{,\}/g,``).replace(/\\[,;:! ]/g,` `).replace(/\\%/g,` percent `).replace(/\\\|/g,` `),n=[],r=e=>` @${n.push(e)-1}@ `;t=t.replace(/\\(?:text|operatorname|mathrm)\{([^{}]*)\}/g,(e,t)=>r(t)),t=t.replace(/\\math(?:bb|cal|bf)\{([^{}]*)\}/g,`$1`).replace(/\\hat\{?([A-Za-z])\}?/g,(e,t)=>`${r(t)}${r(`hat`)}`),t=t.replace(/\^\{?\s*(?:T|\\top)\s*\}?(?![A-Za-z])/g,()=>r(`transpose`)),t=t.replace(/\\[bB]igg?[lr]?(?![A-Za-z])/g,` `),t=t.replace(/\\[td]?frac(\d)(\d)/g,`\\frac{$1}{$2}`).replace(/\\frac\{1\}\{2\}/g,()=>r(`one half`)).replace(/\^\{?\*\}?/g,()=>r(`star`)),t=t.replace(/_\{?head\}?/g,()=>r(`head`));for(let e=0;e<4;e++)t=t.replace(/\\[td]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(e,t,n)=>`(${t})${r(`over`)}(${n})`).replace(/\\sqrt\{([^{}]*)\}/g,(e,t)=>`${r(`the square root of`)}${t} `).replace(/\^\{([^{}]*)\}/g,(e,t)=>`${r(`to the`)}${t} `).replace(/_\{([^{}]*)\}/g,` $1 `);return t=t.replace(/\^2/g,()=>r(`squared`)).replace(/\^(\S)/g,(e,t)=>`${r(`to the`)}${t} `),t=t.replace(/\\([A-Za-z]+)/g,(e,t)=>r((pn[t]??t).trim())),t=t.replace(/=/g,()=>r(`equals`)).replace(/\+/g,()=>r(`plus`)).replace(/-/g,()=>r(`minus`)).replace(/\//g,()=>r(`over`)).replace(/>/g,()=>r(`is greater than`)).replace(/</g,()=>r(`is less than`)).replace(/°/g,()=>r(`degrees`)).replace(/'/g,()=>r(`prime`)),t=mn(t.replace(/[_{}\\^&|]/g,` `).replace(/[()[\]]/g,` `)),_n(t.replace(/@\s*(\d+)\s*@/g,(e,t)=>n[Number(t)])).replace(/\s+/g,` `).replace(/ ([,.])/g,`$1`).trim()}var gn=[[/(\d),(?=\d{3}\b)/g,`$1`],[/e⁻?ˣ/g,`e to the x`],[/₀/g,` zero`],[/₁/g,` one`],[/₂/g,` two`],[/₄/g,` four`],[/ᵢ/g,` i`],[/²/g,` squared`],[/³/g,` cubed`],[/⁴/g,` to the fourth`],[/10⁹/g,`a billion`],[/⁹/g,` to the ninth`],[/⁰/g,` to the zero`],[/¹/g,` to the one`],[/ᵀ/g,` transpose`],[/√/g,` the square root of `],[/×/g,` by `],[/·/g,` times `],[/÷/g,` divided by `],[/→|←/g,` to `],[/≈/g,` is about `],[/∞/g,` infinity`],[/≤/g,` is at most `],[/≥/g,` is at least `],[/−(?=\s)/g,` minus `],[/−/g,` minus `],[/°/g,` degrees`],[/‖/g,` `],[/(\d)–(?=\d)/g,`$1 to `],[/–/g,`, `],[/…/g,`. `],[/α/g,` alpha `],[/β/g,` beta `],[/θ/g,` theta `],[/φ/g,` phi `],[/ε/g,` epsilon `],[/π/g,` pi `],[/(\w)_(?=\w)/g,`$1 `],[/ = /g,` equals `],[/[{}\\`*]/g,` `]],_n=e=>gn.reduce((e,[t,n])=>e.replace(t,n),e),vn=[[/\bRoPE\b/g,`rope`],[/\bDeltaNet\b/g,`Delta Net`],[/\bsoftmax\b/gi,`soft max`],[/\bKV\b/g,`K V`],[/\blogit(s?)\b/gi,`lodgit$1`],[/\bint(\d)/gi,`int $1`]],yn=e=>vn.reduce((e,[t,n])=>e.replace(t,n),_n(e)).replace(/\s+/g,` `).replace(/ ([,.;:!?])/g,`$1`).trim(),bn={owner:null,state:`idle`,error:``},xn=new Set,Sn=e=>{bn={...bn,...e},xn.forEach(e=>e())},Cn={get:()=>bn,subscribe:e=>(xn.add(e),()=>{xn.delete(e)})},wn=null,Tn=null,En=null,er=[],tr=0,nr=0,rr=0,ir=1,ar=Promise.resolve(),or=null;function sr(e){let t=ar.then(async()=>{let t=await(wn??=new Promise((e,t)=>{let n=new Worker(new URL(`paradee/paradee-worker.mjs`,document.baseURI),{type:`module`}),r=e=>{n.terminate(),wn=null,t(Error(e))};n.onerror=e=>r(e.message||`The voice could not start.`),n.onmessage=({data:t})=>t.op===`loaded`?e(n):r(t.message),n.postMessage({op:`load`,model:`v2g_v3`})})),n=++rr,r=[];await new Promise((i,a)=>{t.onerror=e=>{t.terminate(),wn=null,a(Error(e.message))},t.onmessage=({data:e})=>{e.id===n&&(e.op===`chunk`?r.push(e.samples):e.op===`done`?i():e.op===`error`&&a(Error(e.message)))},t.postMessage({op:`speak`,id:n,text:e,speed:ir})});let i=new Float32Array(r.reduce((e,t)=>e+t.length,0)),a=0;for(let e of r)i.set(e,a),a+=e.length;return i});return ar=t.catch(()=>void 0),t}var cr=e=>`${ir}|${er[e]?.text}`,lr=e=>or?.key===cr(e)?or.audio:sr(er[e].text),ur=e=>{if(document.querySelectorAll(`.reading`).forEach(e=>e.classList.remove(`reading`)),!e)return;e.classList.add(`reading`);let t=e.getBoundingClientRect();(t.top<120||t.bottom>innerHeight-60)&&e.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})},dr=()=>{En&&=(En.onended=null,En.stop(),null)};async function fr(e){let t=++nr;if(dr(),e>=er.length)return pr();tr=e,ur(er[e].el);try{bn.state!==`playing`&&Sn({state:`loading`});let n=await lr(e);if(t!==nr)return;let r=()=>{t===nr&&fr(e+1)};if(!n.length)return r();let i=Tn.createBuffer(1,n.length,24e3);i.copyToChannel(n,0),(En=new AudioBufferSourceNode(Tn,{buffer:i})).connect(Tn.destination),En.onended=()=>setTimeout(r,180),En.start(),Sn({state:`playing`}),er[e+1]&&(or={key:cr(e+1),audio:sr(er[e+1].text)}).audio.catch(()=>{or=null})}catch(e){t===nr&&(pr(),Sn({error:e instanceof Error?e.message.split(`
`)[0]:String(e)}))}}function pr(){nr++,dr(),ur(),er=[],or=null,bn.state!==`idle`&&Sn({owner:null,state:`idle`})}function mr(){Tn?.suspend(),Sn({state:`paused`})}function hr(){Tn?.resume(),Sn({state:`playing`})}function gr(e){Tn?.resume(),Sn({state:`loading`}),fr(Math.max(0,tr+e))}var _r=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),M=e(((e,t)=>{t.exports=_r()}))(),vr=[.8,1,1.2,1.5],yr=`coursework-rate`,br=()=>{try{let e=Number(localStorage.getItem(yr));return vr.includes(e)?e:1}catch{return 1}};function xr({root:e,label:t}){let n=g.useSyncExternalStore(Cn.subscribe,Cn.get),r=g.useId(),[i,a]=g.useState(br),o=n.owner===r;return g.useEffect(()=>()=>{Cn.get().owner===r&&pr()},[r]),ne()===`en`?M.jsxs(`div`,{className:o?`listen on`:`listen`,"data-silent":!0,role:`group`,"aria-label":`Read aloud`,children:[o?M.jsxs(M.Fragment,{children:[M.jsx(`button`,{type:`button`,onClick:n.state===`paused`?hr:mr,disabled:n.state===`loading`,children:n.state===`paused`?`Resume`:`Pause`}),M.jsx(`button`,{type:`button`,onClick:pr,children:`Stop`}),M.jsx(`button`,{type:`button`,onClick:()=>gr(-1),children:`Back`}),M.jsx(`button`,{type:`button`,onClick:()=>gr(1),children:`Skip`}),M.jsxs(`label`,{children:[`Speed `,M.jsx(`select`,{value:i,onChange:e=>{let t=Number(e.target.value);a(t),function(e){ir=e,bn.state!==`idle`&&gr(0)}(t);try{localStorage.setItem(yr,String(t))}catch{}},children:vr.map(e=>M.jsxs(`option`,{value:e,children:[e,`×`]},e))})]})]}):M.jsx(`button`,{type:`button`,onClick:()=>e.current&&function(e,t,n){pr(),ir=n,er=function(e){let t=[];for(let n of e.querySelectorAll(`h1,h2,h3,h4,p,li,summary,legend .num,label.option,div.math,pre,table,section.lab`)){if(n.closest(`[data-silent]`))continue;let r=n.parentElement.closest(`section.lab,table,pre,li,label.option`);if(r&&e.contains(r)&&!(n.matches(`div.math,pre`)&&r.matches(`li`)))continue;let i=n.closest(`details:not([open])`),a;if(!i||n.matches(`summary`)&&n.parentElement===i){if(n.matches(`section.lab`))a=`Interactive lab: ${yn(n.querySelector(`h3`)?.textContent??``)}. Try it on the screen.`;else if(n.matches(`table`))a=`There is a table on the screen.`;else if(n.matches(`pre`))a=`There is code on the screen.`;else if(n.matches(`div.math`))a=`There is a formula on the screen.`;else{let e=n.cloneNode(!0);e.querySelectorAll(`div.math,pre,table,.ans`).forEach(e=>e.remove()),e.querySelectorAll(`.katex`).forEach(e=>e.replaceWith(` ${hn(e.querySelector(`annotation`)?.textContent??``)} `)),a=yn(e.textContent??``),n.matches(`.num`)&&(a=`Question ${a}`)}/[a-z0-9]/i.test(a)&&t.push({el:n,text:/[.!?:]$/.test(a)?a:`${a}.`})}}return t}(t);try{let e=navigator.audioSession;e&&(e.type=`playback`),Tn??=new AudioContext}catch{Sn({error:`This device cannot play audio.`});return}Tn.resume(),Sn({owner:e,error:``,state:`loading`}),fr(0)}(r,e.current,br()),children:t}),!o&&n.error&&M.jsxs(`span`,{className:`small`,role:`alert`,children:[`Read-aloud did not work: `,n.error]})]}):null}var Sr=((e,t,n)=>(n=e==null?{}:o(i(e)),s(!e||!e.__esModule||!a.call(e,`default`)?h(n,`default`,{value:e,enumerable:!0}):n,e)))(e(((e,t)=>{var n=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function r(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function i(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}function a(e){if(typeof e!=`object`||!e||Object.isFrozen(e))return e;Object.freeze(e);for(let t of Object.getOwnPropertyNames(e))a(e[t]);return e}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=r(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(...e){return`(`+(function(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function y(e){return RegExp(e.toString()+`|`).exec(``).length-1}var b=new RegExp(v(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function x(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=b.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],(e[0]===`(`||/^\(\?[<']/.test(e[0]))&&n++)}return i}).map(e=>`(${e})`).join(t)}var S=/\b\B/,C=`[a-zA-Z]\\w*`,w=`[a-zA-Z_]\\w*`,T=`\\b\\d+(\\.\\d+)?`,ee=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,te=`\\b(0b[01]+)`,ne=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),i({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},re={begin:`\\\\[\\s\\S]`,relevance:0},E={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[re]},D={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[re]},ie={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},O=function(e,t,n={}){let r=i({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let a=v(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,a,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},ae=O(`//`,`$`),oe=O(`/\\*`,`\\*/`),se=O(`#`,`$`),ce=Object.freeze({__proto__:null,APOS_STRING_MODE:E,BACKSLASH_ESCAPE:re,BINARY_NUMBER_MODE:{scope:`number`,begin:te,relevance:0},BINARY_NUMBER_RE:te,COMMENT:O,C_BLOCK_COMMENT_MODE:oe,C_LINE_COMMENT_MODE:ae,C_NUMBER_MODE:{scope:`number`,begin:ee,relevance:0},C_NUMBER_RE:ee,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:se,IDENT_RE:C,MATCH_NOTHING_RE:S,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:T,relevance:0},NUMBER_RE:T,PHRASAL_WORDS_MODE:ie,QUOTE_STRING_MODE:D,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[re,{begin:/\[/,end:/\]/,relevance:0,contains:[re]}]},RE_STARTERS_RE:`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,SHEBANG:ne,TITLE_MODE:{scope:`title`,begin:C,relevance:0},UNDERSCORE_IDENT_RE:w,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:w,relevance:0}});function le(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function ue(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function de(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=le,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function fe(e,t){Array.isArray(e.illegal)&&(e.illegal=v(...e.illegal))}function pe(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function me(e,t){e.relevance===void 0&&(e.relevance=1)}var he=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},ge=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],_e=`keyword`;function ve(e,t,n=_e){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,ve(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,function(e,t){return t?Number(t):+!function(e){return ge.includes(e.toLowerCase())}(e)}(n[0],n[1])]})}}var ye={},k=e=>{console.error(e)},be=(e,...t)=>{console.log(`WARN: ${e}`,...t)},xe=(e,t)=>{ye[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),ye[`${e}/${t}`]=!0)},Se=Error();function Ce(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=y(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function we(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),function(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw k(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),Se;if(typeof e.beginScope!=`object`||e.beginScope===null)throw k(`beginScope must be object`),Se;Ce(e,e.begin,{key:`beginScope`}),e.begin=x(e.begin,{joinWith:``})}}(e),function(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw k(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),Se;if(typeof e.endScope!=`object`||e.endScope===null)throw k(`endScope must be object`),Se;Ce(e,e.end,{key:`endScope`}),e.end=x(e.end,{joinWith:``})}}(e)}function Te(e){return e?e.endsWithParent||Te(e.starts):!1}var Ee=`11.13.0`,et=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},tt=r,nt=i,rt=Symbol(`nomatch`),it=7,A=function(e){let t=Object.create(null),r=Object.create(null),o=[],s=!0,c=`Could not find the language '{}', did you forget to load/include a language module?`,l={disableAutodetect:!0,name:`Plain text`,contains:[]},u={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function d(e){return u.noHighlightRe.test(e)}function b(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(xe(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),xe(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};D(`before:highlight`,a);let o=a.result?a.result:S(a.language,a.code,n);return o.code=a.code,D(`after:highlight`,o),o}function S(e,r,a,o){let l=Object.create(null);function d(e,t){return e.keywords[t]}function f(){if(!D.keywords){O.addText(ae);return}let e=0;D.keywordPatternRe.lastIndex=0;let t=D.keywordPatternRe.exec(ae),n=``;for(;t;){n+=ae.substring(e,t.index);let r=ee.case_insensitive?t[0].toLowerCase():t[0],i=d(D,r);if(i){let[e,a]=i;if(O.addText(n),n=``,l[r]=(l[r]||0)+1,l[r]<=it&&(oe+=a),e.startsWith(`_`))n+=t[0];else{let n=ee.classNameAliases[e]||e;h(t[0],n)}}else n+=t[0];e=D.keywordPatternRe.lastIndex,t=D.keywordPatternRe.exec(ae)}n+=ae.substring(e),O.addText(n)}function m(){D.subLanguage==null?f():function(){if(ae===``)return;let e=null;if(typeof D.subLanguage==`string`){if(!t[D.subLanguage]){O.addText(ae);return}e=S(D.subLanguage,ae,!0,ie[D.subLanguage]),ie[D.subLanguage]=e._top}else e=C(ae,D.subLanguage.length?D.subLanguage:null);D.relevance>0&&(oe+=e.relevance),O.__addSublanguage(e._emitter,e.language)}(),ae=``}function h(e,t){e!==``&&(O.startScope(t),O.addText(e),O.endScope())}function g(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=ee.classNameAliases[e[n]]||e[n],i=t[n];r?h(i,r):(ae=i,f(),ae=``),n++}}function _(e,t){return e.scope&&typeof e.scope==`string`&&O.openNode(ee.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(h(ae,ee.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),ae=``):e.beginScope._multi&&(g(e.beginScope,t),ae=``)),E.push(e),D=e}function v(e,t,r){let i=E[e],a=function(e,t){let n=e&&e.exec(t);return n&&n.index===0}(i.endRe,r);if(a){if(i[`on:end`]){let e=new n(i);i[`on:end`](t,e),e.isMatchIgnored&&(a=!1)}if(a){for(;E[e].endsParent&&e>0;)e--;return e}}return i.endsWithParent&&e>0?v(e-1,t,r):null}function b(e){return D.matcher.regexIndex===0?(ae+=e[0],1):(le=!0,0)}let w={};function T(t,i){let o=i&&i[0];if(ae+=t,o==null)return m(),0;if(w.type===`begin`&&i.type===`end`&&w.index===i.index&&o===``){if(ae+=r.slice(i.index,i.index+1),!s){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=w.rule,t}return 1}if(w=i,i.type===`begin`)return function(e){let t=e[0],r=e.rule,i=new n(r),a=[r.__beforeBegin,r[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return b(t);return r.skip?ae+=t:(r.excludeBegin&&(ae+=t),m(),!r.returnBegin&&!r.excludeBegin&&(ae=t)),_(r,e),r.returnBegin?0:t.length}(i);if(i.type===`illegal`&&!a){let e=Error(`Illegal lexeme "`+o+`" for mode "`+(D.scope||`<unnamed>`)+`"`);throw e.mode=D,e}if(i.type===`end`){let e=function(e){let t=e[0],n=r.substring(e.index),i=v(E.length-1,e,n);if(i===null)return rt;let a=E[i],o=D;for(D.endScope&&D.endScope._wrap?(m(),h(t,D.endScope._wrap)):D.endScope&&D.endScope._multi?(m(),g(D.endScope,e)):o.skip?ae+=t:(o.returnEnd||o.excludeEnd||(ae+=t),m(),o.excludeEnd&&(ae=t));E.length>i;)D.scope&&O.closeNode(),!D.skip&&!D.subLanguage&&(oe+=D.relevance),E.pop(),D=E[E.length-1];return a.starts&&_(a.starts,e),o.returnEnd?0:t.length}(i);if(e!==rt)return e}if(i.type===`illegal`&&o===``)return i.index===r.length||(ae+=`
`),1;if(ce>1e5&&ce>i.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return ae+=o,o.length}let ee=ne(e);if(!ee)throw k(c.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let te=function(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=y(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(x(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function a(n,o){let s=n;if(n.isCompiled)return s;[ue,pe,we,he].forEach(e=>e(n,o)),e.compilerExtensions.forEach(e=>e(n,o)),n.__beforeBegin=null,[de,fe,me].forEach(e=>e(n,o)),n.isCompiled=!0;let c=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),c=n.keywords.$pattern,delete n.keywords.$pattern),c||=/\w+/,n.keywords&&=ve(n.keywords,e.case_insensitive),s.keywordPatternRe=t(c,!0),o&&(n.begin||=/\B|\b/,s.beginRe=t(s.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(s.endRe=t(s.end)),s.terminatorEnd=p(s.end)||``,n.endsWithParent&&o.terminatorEnd&&(s.terminatorEnd+=(n.end?`|`:``)+o.terminatorEnd)),n.illegal&&(s.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return function(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return i(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:Te(e)?i(e,{starts:e.starts?i(e.starts):null}):Object.isFrozen(e)?i(e):e}(e===`self`?n:e)})),n.contains.forEach(function(e){a(e,s)}),n.starts&&a(n.starts,o),s.matcher=function(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}(s),s}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=i(e.classNameAliases||{}),a(e)}(ee),re=``,E=o?o.slice():[te],D=E[E.length-1],ie={},O=new u.__emitter(u);for(let e=1;e<E.length;e++){let t=E[e].scope;t&&O.openNode(t)}let ae=``,oe=0,se=0,ce=0,le=!1;try{if(ee.__emitTokens)ee.__emitTokens(r,O);else{for(D.matcher.considerAll();;){ce++,le?le=!1:D.matcher.considerAll(),D.matcher.lastIndex=se;let e=D.matcher.exec(r);if(!e)break;let t=T(r.substring(se,e.index),e);se=e.index+t}T(r.substring(se))}return O.finalize(),re=O.toHTML(),{language:e,value:re,relevance:oe,illegal:!1,_emitter:O,_top:E}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:tt(r),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:se,context:r.slice(se-100,se+100),mode:t.mode,resultSoFar:re},_emitter:O};if(s)return{language:e,value:tt(r),illegal:!1,relevance:0,errorRaised:t,_emitter:O,_top:E};throw t}}function C(e,n){var r;n=n||u.languages||Object.keys(t);let i=((r={value:tt(e),illegal:!1,relevance:0,_top:[l],_emitter:new u.__emitter(u)})._emitter.addText(e),r),a=n.filter(ne).filter(E).map(t=>S(t,e,!1));a.unshift(i);let[o,s]=a.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(ne(e.language).supersetOf===t.language)return 1;if(ne(t.language).supersetOf===e.language)return-1}return 0}),c=o;return c.secondBest=s,c}function w(e){let t=null,n=function(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=u.languageDetectRe.exec(t);if(n){let t=ne(n[1]);return t||(be(c.replace(`{}`,n[1])),be(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>d(e)||ne(e))}(e);if(d(n))return;if(D(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(u.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),u.throwUnescapedHTML))throw new et(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let i=t.textContent,a=n?b(i,{language:n,ignoreIllegals:!0}):C(i);e.innerHTML=a.value,e.dataset.highlighted=`yes`,function(e,t,n){let i=t&&r[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${i}`)}(e,n,a.language),e.result={language:a.language,re:a.relevance,relevance:a.relevance},a.secondBest&&(e.secondBest={language:a.secondBest.language,relevance:a.secondBest.relevance}),D(`after:highlightElement`,{el:e,result:a,text:i})}let T=()=>{te(),xe(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)},ee=!1;function te(e){let t=e&&e.root||document;t===document&&document.readyState===`loading`?(ee||window.addEventListener(`DOMContentLoaded`,function(){te(e)},!1),ee=!0):t.querySelectorAll(u.cssSelector).forEach(w)}function ne(e){return e=(e||``).toLowerCase(),t[e]||t[r[e]]}function re(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{r[e.toLowerCase()]=t})}function E(e){let t=ne(e);return t&&!t.disableAutodetect}function D(e,t){let n=e;o.forEach(function(e){e[n]&&e[n](t)})}Object.assign(e,{highlight:b,highlightAuto:C,highlightAll:te,highlightElement:w,highlightBlock:function(e){return xe(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),xe(`10.7.0`,`Please use highlightElement now.`),w(e)},configure:function(e){u=nt(u,e)},initHighlighting:T,initHighlightingOnLoad:function(){te(),xe(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)},registerLanguage:function(n,r){let i=null;try{i=r(e)}catch(e){if(k(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),s)k(e);else throw e;i=l}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&re(i.aliases,{languageName:n})},unregisterLanguage:function(e){delete t[e];for(let t of Object.keys(r))r[t]===e&&delete r[t]},listLanguages:function(){return Object.keys(t)},getLanguage:ne,registerAliases:re,autoDetection:E,inherit:nt,addPlugin:function(e){(function(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})})(e),o.push(e)},removePlugin:function(e){let t=o.indexOf(e);t!==-1&&o.splice(t,1)}}),e.debugMode=function(){s=!1},e.safeMode=function(){s=!0},e.versionString=Ee,e.regex={concat:_,lookahead:m,either:v,optional:g,anyNumberOfTimes:h};for(let e in ce)typeof ce[e]==`object`&&a(ce[e]);return Object.assign(e,ce),e},j=A({});j.newInstance=()=>A({}),t.exports=j,j.HighlightJS=j,j.default=j}))()).default,N=class e extends Error{constructor(t,n){var r=`KaTeX parse error: `+t,i,a,o=n&&n.loc;if(o&&o.start<=o.end){var s=o.lexer.input;i=o.start,a=o.end,i===s.length?r+=` at end of input: `:r+=` at position `+(i+1)+`: `;var c=s.slice(i,a).replace(/[^]/g,`$&̲`),l=i>15?`…`+s.slice(i-15,i):s.slice(0,i),u=a+15<s.length?s.slice(a,a+15)+`…`:s.slice(a);r+=l+c+u}super(r),this.name=`ParseError`,this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,e.prototype),this.position=i,i!=null&&a!=null&&(this.length=a-i),this.rawMessage=t}},Cr=/([A-Z])/g,wr=e=>e.replace(Cr,`-$1`).toLowerCase(),Tr={"&":`&amp;`,">":`&gt;`,"<":`&lt;`,'"':`&quot;`,"'":`&#x27;`},Er=/[&><"']/g,ei=e=>String(e).replace(Er,e=>Tr[e]),ti=e=>e.type===`ordgroup`||e.type===`color`?e.body.length===1?ti(e.body[0]):e:e.type===`font`?ti(e.body):e,ni=new Set([`mathord`,`textord`,`atom`]),ri=e=>ni.has(ti(e).type),ii=e=>{var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==`:`||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():`_relative`},ai={displayMode:{type:`boolean`,description:`Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.`,cli:`-d, --display-mode`},output:{type:{enum:[`htmlAndMathml`,`html`,`mathml`]},description:`Determines the markup language of the output.`,cli:`-F, --format <type>`},leqno:{type:`boolean`,description:`Render display math in leqno style (left-justified tags).`},fleqn:{type:`boolean`,description:`Render display math flush left.`},throwOnError:{type:`boolean`,default:!0,cli:`-t, --no-throw-on-error`,cliDescription:`Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error.`},errorColor:{type:`string`,default:`#cc0000`,cli:`-c, --error-color <color>`,cliDescription:`A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.`,cliProcessor:e=>`#`+e},macros:{type:`object`,cli:`-m, --macro <def>`,cliDescription:`Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).`,cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:`number`,description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:`--min-rule-thickness <size>`,cliProcessor:parseFloat},colorIsTextColor:{type:`boolean`,description:`Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.`,cli:`-b, --color-is-text-color`},strict:{type:[{enum:[`warn`,`ignore`,`error`]},`boolean`,`function`],description:`Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.`,cli:`-S, --strict`,cliDefault:!1},trust:{type:[`boolean`,`function`],description:`Trust the input, enabling all HTML features such as \\url.`,cli:`-T, --trust`},maxSize:{type:`number`,default:1/0,description:`If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large`,processor:e=>Math.max(0,e),cli:`-s, --max-size <n>`,cliProcessor:parseInt},maxExpand:{type:`number`,default:1e3,description:`Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.`,processor:e=>Math.max(0,e),cli:`-e, --max-expand <n>`,cliProcessor:e=>e===`Infinity`?1/0:parseInt(e)},globalGroup:{type:`boolean`,cli:!1}};function oi(e,t,n,r){var i=Object.prototype.hasOwnProperty.call(n,t)?n[t]:void 0,a=Object.prototype.hasOwnProperty.call(r,`processor`)?r.processor:void 0;e[t]=i===void 0?Object.prototype.hasOwnProperty.call(r,`default`)&&r.default!==void 0?r.default:function(e){if(typeof e!=`string`)return e.enum[0];switch(e){case`boolean`:return!1;case`string`:return``;case`number`:return 0;case`object`:return{};default:throw Error(`Unexpected schema type; settings must declare an explicit default.`)}}(Array.isArray(r.type)?r.type[0]:r.type):a?a(i):i}var si=class{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e||={};for(var t of Object.keys(ai)){var n=ai[t];n&&oi(this,t,e,n)}}isTrusted(e){if(`url`in e&&e.url&&!e.protocol){var t=ii(e.url);if(t==null)return!1;e.protocol=t}return!!(typeof this.trust==`function`?this.trust(e):this.trust)}},ci=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return li[ui[this.id]]}sub(){return li[di[this.id]]}fracNum(){return li[fi[this.id]]}fracDen(){return li[pi[this.id]]}cramp(){return li[mi[this.id]]}text(){return li[hi[this.id]]}isTight(){return this.size>=2}},li=[new ci(0,0,!1),new ci(1,0,!0),new ci(2,1,!1),new ci(3,1,!0),new ci(4,2,!1),new ci(5,2,!0),new ci(6,3,!1),new ci(7,3,!0)],ui=[4,5,4,5,6,7,6,7],di=[5,5,5,5,7,7,7,7],fi=[2,3,4,5,6,7,6,7],pi=[3,3,5,5,7,7,7,7],mi=[1,1,3,3,5,5,7,7],hi=[0,1,2,3,2,3,2,3],P={DISPLAY:li[0],TEXT:li[2],SCRIPT:li[4],SCRIPTSCRIPT:li[6]},gi=[{name:`latin`,blocks:[[256,591],[768,879]]},{name:`cyrillic`,blocks:[[1024,1279]]},{name:`armenian`,blocks:[[1328,1423]]},{name:`brahmic`,blocks:[[2304,4255]]},{name:`georgian`,blocks:[[4256,4351]]},{name:`cjk`,blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:`hangul`,blocks:[[44032,55215]]}],_i=[];gi.forEach(e=>e.blocks.forEach(e=>_i.push(...e)));function vi(e){for(var t=0;t<_i.length;t+=2)if(e>=_i[t]&&e<=_i[t+1])return!0;return!1}var yi=e=>e+` `+e,bi=80,xi=function(e,t){return`M95,`+(622+e+t)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+` -`+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Si=function(e,t){return`M263,`+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+` -`+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Ci=function(e,t){return`M983 `+(10+e+t)+`
l`+e/3.13+` -`+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},wi=function(e,t){return`M424,`+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+` -`+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+` `+t+`
h400000v`+(40+e)+`h-400000z`},Ti=function(e,t){return`M473,`+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+` -`+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+` `+t+`h400000v`+(40+e)+`H1017.7z`},Ei=function(e){var t=e/2;return`M400000 `+e+` H0 L`+t+` 0 l65 45 L145 `+(e-80)+` H400000z`},ea=function(e,t,n){var r=n-54-t-e;return`M702 `+(e+t)+`H400000`+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+`H400000v`+(40+e)+`H742z`},ta=function(e,t,n){t=1e3*t;var r=``;switch(e){case`sqrtMain`:r=xi(t,bi);break;case`sqrtSize1`:r=Si(t,bi);break;case`sqrtSize2`:r=Ci(t,bi);break;case`sqrtSize3`:r=wi(t,bi);break;case`sqrtSize4`:r=Ti(t,bi);break;case`sqrtTall`:r=ea(t,bi,n)}return r},na=function(e,t){switch(e){case`⎜`:return yi(`M291 0 H417 V`+t+` H291z`);case`∣`:return yi(`M145 0 H188 V`+t+` H145z`);case`∥`:return yi(`M145 0 H188 V`+t+` H145z`)+yi(`M367 0 H410 V`+t+` H367z`);case`⎟`:return yi(`M457 0 H583 V`+t+` H457z`);case`⎢`:return yi(`M319 0 H403 V`+t+` H319z`);case`⎥`:return yi(`M263 0 H347 V`+t+` H263z`);case`⎪`:return yi(`M384 0 H504 V`+t+` H384z`);case`⏐`:return yi(`M312 0 H355 V`+t+` H312z`);case`‖`:return yi(`M257 0 H300 V`+t+` H257z`)+yi(`M478 0 H521 V`+t+` H478z`);default:return``}},ra={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:yi(`M40 281 V428 H0 V94 H40 V241 H400000 v40z`),leftbracketunder:yi(`M0 0 h120 V290 H399995 v120 H0z`),leftbracketover:yi(`M0 440 h120 V150 H399995 v-120 H0z`),leftmapsto:yi(`M40 281 V448H0V74H40V241H400000v40z`),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:yi(`M0 50 h400000 v40H0z m0 194h40000v40H0z`),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:yi(`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`),rightbracketunder:yi(`M399995 0 h-120 V290 H0 v120 H400000z`),rightbracketover:yi(`M399995 440 h-120 V150 H0 v-120 H399995z`),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},ia=function(e,t){switch(e){case`lbrack`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+t+` v1759 v84 h84z`;case`rbrack`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+t+` v1759 h84z`;case`vert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z`;case`doublevert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z
M367 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+t+` v585 h43z`;case`lfloor`:return`M319 602 V0 H403 V602 v`+t+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`rfloor`:return`M319 602 V0 H403 V602 v`+t+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`lceil`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v602 h84z
M403 1759 V0 H319 V1759 v`+t+` v602 h84z`;case`rceil`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v602 h84z
M347 1759 V0 h-84 V1759 v`+t+` v602 h84z`;case`lparen`:return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(t+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(t+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case`rparen`:return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(t+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(t+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw Error(`Unknown stretchy delimiter.`)}},aa=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e=``,t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){return this.children.map(e=>{if(function(e){return`toText`in e}(e))return e.toText();throw Error(`Expected MathDomNode with toText, got `+e.constructor.name)}).join(``)}},oa={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:1.00375,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:1.00375},sa={ex:!0,em:!0,mu:!0},ca=function(e){return typeof e!=`string`&&(e=e.unit),e in oa||e in sa||e===`ex`},la=function(e,t){var n;if(e.unit in oa)n=oa[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit===`mu`)n=t.fontMetrics().cssEmPerMu;else{var r=t.style.isTight()?t.havingStyle(t.style.text()):t;if(e.unit===`ex`)n=r.fontMetrics().xHeight;else if(e.unit===`em`)n=r.fontMetrics().quad;else throw new N(`Invalid unit: '`+e.unit+`'`);r!==t&&(n*=r.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},F=function(e){return+e.toFixed(4)+`em`},ua=function(e){return e.filter(e=>e).join(` `)},da=function(e){var t=``;for(var n of Object.keys(e)){var r=e[n];r!==void 0&&(t+=wr(n)+`:`+r+`;`)}return t},fa=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push(`mtight`);var r=t.getColor();r&&(this.style.color=r)}},pa=function(e){var t=document.createElement(e);t.className=ua(this.classes),Object.assign(t.style,this.style);for(var n of Object.keys(this.attributes))t.setAttribute(n,this.attributes[n]);for(var r=0;r<this.children.length;r++)t.appendChild(this.children[r].toNode());return t},ma=/[\s"'>/=\x00-\x1f]/,ha=function(e){var t=`<`+e;this.classes.length&&(t+=` class="`+ei(ua(this.classes))+`"`);var n=da(this.style);n&&(t+=` style="`+ei(n)+`"`);for(var r of Object.keys(this.attributes)){if(ma.test(r))throw new N(`Invalid attribute name '`+r+`'`);t+=` `+r+`="`+ei(this.attributes[r])+`"`}t+=`>`;for(var i=0;i<this.children.length;i++)t+=this.children[i].toMarkup();return t+=`</`+e+`>`},ga=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,fa.call(this,e,n,r),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return pa.call(this,`span`)}toMarkup(){return ha.call(this,`span`)}},_a=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,fa.call(this,t,r),this.children=n||[],this.setAttribute(`href`,e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return pa.call(this,`a`)}toMarkup(){return ha.call(this,`a`)}},va=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=[`mord`],this.height=0,this.depth=0,this.maxFontSize=0,this.style=n}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement(`img`);return e.src=this.src,e.alt=this.alt,e.className=`mord`,Object.assign(e.style,this.style),e}toMarkup(){var e=`<img src="`+ei(this.src)+`" alt="`+ei(this.alt)+`"`,t=da(this.style);return t&&(e+=` style="`+ei(t)+`"`),e+=`'/>`}},ya={î:`ı̂`,ï:`ı̈`,í:`ı́`,ì:`ı̀`},ba=class{constructor(e,t,n,r,i,a,o,s){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=r||0,this.skew=i||0,this.width=a||0,this.classes=o||[],this.style=s||{},this.maxFontSize=0;var c=function(e){for(var t=0;t<gi.length;t++)for(var n=gi[t],r=0;r<n.blocks.length;r++){var i=n.blocks[r];if(e>=i[0]&&e<=i[1])return n.name}return null}(this.text.charCodeAt(0));c&&this.classes.push(c+`_fallback`),/[îïíì]/.test(this.text)&&(this.text=ya[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),t=null;return this.italic>0&&(t=document.createElement(`span`),t.style.marginRight=F(this.italic)),this.classes.length>0&&(t||=document.createElement(`span`),t.className=ua(this.classes)),Object.keys(this.style).length>0&&(t||=document.createElement(`span`),Object.assign(t.style,this.style)),t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t=`<span`;this.classes.length&&(e=!0,t+=` class="`,t+=ei(ua(this.classes)),t+=`"`);var n=``;this.italic>0&&(n+=`margin-right:`+F(this.italic)+`;`),(n+=da(this.style))&&(e=!0,t+=` style="`+ei(n)+`"`);var r=ei(this.text);return e?(t+=`>`,t+=r,t+=`</span>`):r}},xa=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);for(var n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){var e=`<svg xmlns="http://www.w3.org/2000/svg"`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+ei(this.attributes[t])+`"`;e+=`>`;for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+=`</svg>`}},Sa=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return this.alternate?e.setAttribute(`d`,this.alternate):e.setAttribute(`d`,ra[this.pathName]),e}toMarkup(){return this.alternate?`<path d="`+ei(this.alternate)+`"/>`:`<path d="`+ei(ra[this.pathName])+`"/>`}},Ca=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`line`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);return e}toMarkup(){var e=`<line`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+ei(this.attributes[t])+`"`;return e+=`/>`}},wa={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},Ta={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Ea={Å:`A`,Ð:`D`,Þ:`o`,å:`a`,ð:`d`,þ:`o`,А:`A`,Б:`B`,В:`B`,Г:`F`,Д:`A`,Е:`E`,Ж:`K`,З:`3`,И:`N`,Й:`N`,К:`K`,Л:`N`,М:`M`,Н:`H`,О:`O`,П:`N`,Р:`P`,С:`C`,Т:`T`,У:`y`,Ф:`O`,Х:`X`,Ц:`U`,Ч:`h`,Ш:`W`,Щ:`W`,Ъ:`B`,Ы:`X`,Ь:`B`,Э:`3`,Ю:`X`,Я:`R`,а:`a`,б:`b`,в:`a`,г:`r`,д:`y`,е:`e`,ж:`m`,з:`e`,и:`n`,й:`n`,к:`n`,л:`n`,м:`m`,н:`n`,о:`o`,п:`n`,р:`p`,с:`c`,т:`o`,у:`y`,ф:`b`,х:`x`,ц:`n`,ч:`n`,ш:`w`,щ:`w`,ъ:`a`,ы:`m`,ь:`a`,э:`e`,ю:`m`,я:`r`};function eo(e,t,n){if(!wa[t])throw Error(`Font metrics not found for font: `+t+`.`);var r=e.charCodeAt(0),i=wa[t][r];if(!i&&e[0]in Ea&&(r=Ea[e[0]].charCodeAt(0),i=wa[t][r]),!i&&n===`text`&&vi(r)&&(i=wa[t][77]),i)return{depth:i[0],height:i[1],italic:i[2],skew:i[3],width:i[4]}}var to={},no={math:{},text:{}};function I(e,t,n,r,i,a){no[e][i]={font:t,group:n,replace:r},a&&r&&(no[e][r]=no[e][i])}var L=`math`,R=`text`,z=`main`,ro=`accent-token`,io=`close`,ao=`inner`,B=`mathord`,oo=`op-token`,so=`open`,co=`punct`,lo=`spacing`,V=`textord`;I(L,z,`rel`,`≡`,`\\equiv`,!0),I(L,z,`rel`,`≺`,`\\prec`,!0),I(L,z,`rel`,`≻`,`\\succ`,!0),I(L,z,`rel`,`∼`,`\\sim`,!0),I(L,z,`rel`,`⊥`,`\\perp`),I(L,z,`rel`,`⪯`,`\\preceq`,!0),I(L,z,`rel`,`⪰`,`\\succeq`,!0),I(L,z,`rel`,`≃`,`\\simeq`,!0),I(L,z,`rel`,`∣`,`\\mid`,!0),I(L,z,`rel`,`≪`,`\\ll`,!0),I(L,z,`rel`,`≫`,`\\gg`,!0),I(L,z,`rel`,`≍`,`\\asymp`,!0),I(L,z,`rel`,`∥`,`\\parallel`),I(L,z,`rel`,`⋈`,`\\bowtie`,!0),I(L,z,`rel`,`⌣`,`\\smile`,!0),I(L,z,`rel`,`⊑`,`\\sqsubseteq`,!0),I(L,z,`rel`,`⊒`,`\\sqsupseteq`,!0),I(L,z,`rel`,`≐`,`\\doteq`,!0),I(L,z,`rel`,`⌢`,`\\frown`,!0),I(L,z,`rel`,`∋`,`\\ni`,!0),I(L,z,`rel`,`∝`,`\\propto`,!0),I(L,z,`rel`,`⊢`,`\\vdash`,!0),I(L,z,`rel`,`⊣`,`\\dashv`,!0),I(L,z,`rel`,`∋`,`\\owns`),I(L,z,co,`.`,`\\ldotp`),I(L,z,co,`⋅`,`\\cdotp`),I(L,z,co,`⋅`,`·`),I(R,z,V,`⋅`,`·`),I(L,z,V,`#`,`\\#`),I(R,z,V,`#`,`\\#`),I(L,z,V,`&`,`\\&`),I(R,z,V,`&`,`\\&`),I(L,z,V,`ℵ`,`\\aleph`,!0),I(L,z,V,`∀`,`\\forall`,!0),I(L,z,V,`ℏ`,`\\hbar`,!0),I(L,z,V,`∃`,`\\exists`,!0),I(L,z,V,`∇`,`\\nabla`,!0),I(L,z,V,`♭`,`\\flat`,!0),I(L,z,V,`ℓ`,`\\ell`,!0),I(L,z,V,`♮`,`\\natural`,!0),I(L,z,V,`♣`,`\\clubsuit`,!0),I(L,z,V,`℘`,`\\wp`,!0),I(L,z,V,`♯`,`\\sharp`,!0),I(L,z,V,`♢`,`\\diamondsuit`,!0),I(L,z,V,`ℜ`,`\\Re`,!0),I(L,z,V,`♡`,`\\heartsuit`,!0),I(L,z,V,`ℑ`,`\\Im`,!0),I(L,z,V,`♠`,`\\spadesuit`,!0),I(L,z,V,`§`,`\\S`,!0),I(R,z,V,`§`,`\\S`),I(L,z,V,`¶`,`\\P`,!0),I(R,z,V,`¶`,`\\P`),I(L,z,V,`†`,`\\dag`),I(R,z,V,`†`,`\\dag`),I(R,z,V,`†`,`\\textdagger`),I(L,z,V,`‡`,`\\ddag`),I(R,z,V,`‡`,`\\ddag`),I(R,z,V,`‡`,`\\textdaggerdbl`),I(L,z,io,`⎱`,`\\rmoustache`,!0),I(L,z,so,`⎰`,`\\lmoustache`,!0),I(L,z,io,`⟯`,`\\rgroup`,!0),I(L,z,so,`⟮`,`\\lgroup`,!0),I(L,z,`bin`,`∓`,`\\mp`,!0),I(L,z,`bin`,`⊖`,`\\ominus`,!0),I(L,z,`bin`,`⊎`,`\\uplus`,!0),I(L,z,`bin`,`⊓`,`\\sqcap`,!0),I(L,z,`bin`,`∗`,`\\ast`),I(L,z,`bin`,`⊔`,`\\sqcup`,!0),I(L,z,`bin`,`◯`,`\\bigcirc`,!0),I(L,z,`bin`,`∙`,`\\bullet`,!0),I(L,z,`bin`,`‡`,`\\ddagger`),I(L,z,`bin`,`≀`,`\\wr`,!0),I(L,z,`bin`,`⨿`,`\\amalg`),I(L,z,`bin`,`&`,`\\And`),I(L,z,`rel`,`⟵`,`\\longleftarrow`,!0),I(L,z,`rel`,`⇐`,`\\Leftarrow`,!0),I(L,z,`rel`,`⟸`,`\\Longleftarrow`,!0),I(L,z,`rel`,`⟶`,`\\longrightarrow`,!0),I(L,z,`rel`,`⇒`,`\\Rightarrow`,!0),I(L,z,`rel`,`⟹`,`\\Longrightarrow`,!0),I(L,z,`rel`,`↔`,`\\leftrightarrow`,!0),I(L,z,`rel`,`⟷`,`\\longleftrightarrow`,!0),I(L,z,`rel`,`⇔`,`\\Leftrightarrow`,!0),I(L,z,`rel`,`⟺`,`\\Longleftrightarrow`,!0),I(L,z,`rel`,`↦`,`\\mapsto`,!0),I(L,z,`rel`,`⟼`,`\\longmapsto`,!0),I(L,z,`rel`,`↗`,`\\nearrow`,!0),I(L,z,`rel`,`↩`,`\\hookleftarrow`,!0),I(L,z,`rel`,`↪`,`\\hookrightarrow`,!0),I(L,z,`rel`,`↘`,`\\searrow`,!0),I(L,z,`rel`,`↼`,`\\leftharpoonup`,!0),I(L,z,`rel`,`⇀`,`\\rightharpoonup`,!0),I(L,z,`rel`,`↙`,`\\swarrow`,!0),I(L,z,`rel`,`↽`,`\\leftharpoondown`,!0),I(L,z,`rel`,`⇁`,`\\rightharpoondown`,!0),I(L,z,`rel`,`↖`,`\\nwarrow`,!0),I(L,z,`rel`,`⇌`,`\\rightleftharpoons`,!0),I(L,`ams`,`rel`,`≮`,`\\nless`,!0),I(L,`ams`,`rel`,``,`\\@nleqslant`),I(L,`ams`,`rel`,``,`\\@nleqq`),I(L,`ams`,`rel`,`⪇`,`\\lneq`,!0),I(L,`ams`,`rel`,`≨`,`\\lneqq`,!0),I(L,`ams`,`rel`,``,`\\@lvertneqq`),I(L,`ams`,`rel`,`⋦`,`\\lnsim`,!0),I(L,`ams`,`rel`,`⪉`,`\\lnapprox`,!0),I(L,`ams`,`rel`,`⊀`,`\\nprec`,!0),I(L,`ams`,`rel`,`⋠`,`\\npreceq`,!0),I(L,`ams`,`rel`,`⋨`,`\\precnsim`,!0),I(L,`ams`,`rel`,`⪹`,`\\precnapprox`,!0),I(L,`ams`,`rel`,`≁`,`\\nsim`,!0),I(L,`ams`,`rel`,``,`\\@nshortmid`),I(L,`ams`,`rel`,`∤`,`\\nmid`,!0),I(L,`ams`,`rel`,`⊬`,`\\nvdash`,!0),I(L,`ams`,`rel`,`⊭`,`\\nvDash`,!0),I(L,`ams`,`rel`,`⋪`,`\\ntriangleleft`),I(L,`ams`,`rel`,`⋬`,`\\ntrianglelefteq`,!0),I(L,`ams`,`rel`,`⊊`,`\\subsetneq`,!0),I(L,`ams`,`rel`,``,`\\@varsubsetneq`),I(L,`ams`,`rel`,`⫋`,`\\subsetneqq`,!0),I(L,`ams`,`rel`,``,`\\@varsubsetneqq`),I(L,`ams`,`rel`,`≯`,`\\ngtr`,!0),I(L,`ams`,`rel`,``,`\\@ngeqslant`),I(L,`ams`,`rel`,``,`\\@ngeqq`),I(L,`ams`,`rel`,`⪈`,`\\gneq`,!0),I(L,`ams`,`rel`,`≩`,`\\gneqq`,!0),I(L,`ams`,`rel`,``,`\\@gvertneqq`),I(L,`ams`,`rel`,`⋧`,`\\gnsim`,!0),I(L,`ams`,`rel`,`⪊`,`\\gnapprox`,!0),I(L,`ams`,`rel`,`⊁`,`\\nsucc`,!0),I(L,`ams`,`rel`,`⋡`,`\\nsucceq`,!0),I(L,`ams`,`rel`,`⋩`,`\\succnsim`,!0),I(L,`ams`,`rel`,`⪺`,`\\succnapprox`,!0),I(L,`ams`,`rel`,`≆`,`\\ncong`,!0),I(L,`ams`,`rel`,``,`\\@nshortparallel`),I(L,`ams`,`rel`,`∦`,`\\nparallel`,!0),I(L,`ams`,`rel`,`⊯`,`\\nVDash`,!0),I(L,`ams`,`rel`,`⋫`,`\\ntriangleright`),I(L,`ams`,`rel`,`⋭`,`\\ntrianglerighteq`,!0),I(L,`ams`,`rel`,``,`\\@nsupseteqq`),I(L,`ams`,`rel`,`⊋`,`\\supsetneq`,!0),I(L,`ams`,`rel`,``,`\\@varsupsetneq`),I(L,`ams`,`rel`,`⫌`,`\\supsetneqq`,!0),I(L,`ams`,`rel`,``,`\\@varsupsetneqq`),I(L,`ams`,`rel`,`⊮`,`\\nVdash`,!0),I(L,`ams`,`rel`,`⪵`,`\\precneqq`,!0),I(L,`ams`,`rel`,`⪶`,`\\succneqq`,!0),I(L,`ams`,`rel`,``,`\\@nsubseteqq`),I(L,`ams`,`bin`,`⊴`,`\\unlhd`),I(L,`ams`,`bin`,`⊵`,`\\unrhd`),I(L,`ams`,`rel`,`↚`,`\\nleftarrow`,!0),I(L,`ams`,`rel`,`↛`,`\\nrightarrow`,!0),I(L,`ams`,`rel`,`⇍`,`\\nLeftarrow`,!0),I(L,`ams`,`rel`,`⇏`,`\\nRightarrow`,!0),I(L,`ams`,`rel`,`↮`,`\\nleftrightarrow`,!0),I(L,`ams`,`rel`,`⇎`,`\\nLeftrightarrow`,!0),I(L,`ams`,`rel`,`△`,`\\vartriangle`),I(L,`ams`,V,`ℏ`,`\\hslash`),I(L,`ams`,V,`▽`,`\\triangledown`),I(L,`ams`,V,`◊`,`\\lozenge`),I(L,`ams`,V,`Ⓢ`,`\\circledS`),I(L,`ams`,V,`®`,`\\circledR`),I(R,`ams`,V,`®`,`\\circledR`),I(L,`ams`,V,`∡`,`\\measuredangle`,!0),I(L,`ams`,V,`∄`,`\\nexists`),I(L,`ams`,V,`℧`,`\\mho`),I(L,`ams`,V,`Ⅎ`,`\\Finv`,!0),I(L,`ams`,V,`⅁`,`\\Game`,!0),I(L,`ams`,V,`‵`,`\\backprime`),I(L,`ams`,V,`▲`,`\\blacktriangle`),I(L,`ams`,V,`▼`,`\\blacktriangledown`),I(L,`ams`,V,`■`,`\\blacksquare`),I(L,`ams`,V,`⧫`,`\\blacklozenge`),I(L,`ams`,V,`★`,`\\bigstar`),I(L,`ams`,V,`∢`,`\\sphericalangle`,!0),I(L,`ams`,V,`∁`,`\\complement`,!0),I(L,`ams`,V,`ð`,`\\eth`,!0),I(R,z,V,`ð`,`ð`),I(L,`ams`,V,`╱`,`\\diagup`),I(L,`ams`,V,`╲`,`\\diagdown`),I(L,`ams`,V,`□`,`\\square`),I(L,`ams`,V,`□`,`\\Box`),I(L,`ams`,V,`◊`,`\\Diamond`),I(L,`ams`,V,`¥`,`\\yen`,!0),I(R,`ams`,V,`¥`,`\\yen`,!0),I(L,`ams`,V,`✓`,`\\checkmark`,!0),I(R,`ams`,V,`✓`,`\\checkmark`),I(L,`ams`,V,`ℶ`,`\\beth`,!0),I(L,`ams`,V,`ℸ`,`\\daleth`,!0),I(L,`ams`,V,`ℷ`,`\\gimel`,!0),I(L,`ams`,V,`ϝ`,`\\digamma`,!0),I(L,`ams`,V,`ϰ`,`\\varkappa`),I(L,`ams`,so,`┌`,`\\@ulcorner`,!0),I(L,`ams`,io,`┐`,`\\@urcorner`,!0),I(L,`ams`,so,`└`,`\\@llcorner`,!0),I(L,`ams`,io,`┘`,`\\@lrcorner`,!0),I(L,`ams`,`rel`,`≦`,`\\leqq`,!0),I(L,`ams`,`rel`,`⩽`,`\\leqslant`,!0),I(L,`ams`,`rel`,`⪕`,`\\eqslantless`,!0),I(L,`ams`,`rel`,`≲`,`\\lesssim`,!0),I(L,`ams`,`rel`,`⪅`,`\\lessapprox`,!0),I(L,`ams`,`rel`,`≊`,`\\approxeq`,!0),I(L,`ams`,`bin`,`⋖`,`\\lessdot`),I(L,`ams`,`rel`,`⋘`,`\\lll`,!0),I(L,`ams`,`rel`,`≶`,`\\lessgtr`,!0),I(L,`ams`,`rel`,`⋚`,`\\lesseqgtr`,!0),I(L,`ams`,`rel`,`⪋`,`\\lesseqqgtr`,!0),I(L,`ams`,`rel`,`≑`,`\\doteqdot`),I(L,`ams`,`rel`,`≓`,`\\risingdotseq`,!0),I(L,`ams`,`rel`,`≒`,`\\fallingdotseq`,!0),I(L,`ams`,`rel`,`∽`,`\\backsim`,!0),I(L,`ams`,`rel`,`⋍`,`\\backsimeq`,!0),I(L,`ams`,`rel`,`⫅`,`\\subseteqq`,!0),I(L,`ams`,`rel`,`⋐`,`\\Subset`,!0),I(L,`ams`,`rel`,`⊏`,`\\sqsubset`,!0),I(L,`ams`,`rel`,`≼`,`\\preccurlyeq`,!0),I(L,`ams`,`rel`,`⋞`,`\\curlyeqprec`,!0),I(L,`ams`,`rel`,`≾`,`\\precsim`,!0),I(L,`ams`,`rel`,`⪷`,`\\precapprox`,!0),I(L,`ams`,`rel`,`⊲`,`\\vartriangleleft`),I(L,`ams`,`rel`,`⊴`,`\\trianglelefteq`),I(L,`ams`,`rel`,`⊨`,`\\vDash`,!0),I(L,`ams`,`rel`,`⊪`,`\\Vvdash`,!0),I(L,`ams`,`rel`,`⌣`,`\\smallsmile`),I(L,`ams`,`rel`,`⌢`,`\\smallfrown`),I(L,`ams`,`rel`,`≏`,`\\bumpeq`,!0),I(L,`ams`,`rel`,`≎`,`\\Bumpeq`,!0),I(L,`ams`,`rel`,`≧`,`\\geqq`,!0),I(L,`ams`,`rel`,`⩾`,`\\geqslant`,!0),I(L,`ams`,`rel`,`⪖`,`\\eqslantgtr`,!0),I(L,`ams`,`rel`,`≳`,`\\gtrsim`,!0),I(L,`ams`,`rel`,`⪆`,`\\gtrapprox`,!0),I(L,`ams`,`bin`,`⋗`,`\\gtrdot`),I(L,`ams`,`rel`,`⋙`,`\\ggg`,!0),I(L,`ams`,`rel`,`≷`,`\\gtrless`,!0),I(L,`ams`,`rel`,`⋛`,`\\gtreqless`,!0),I(L,`ams`,`rel`,`⪌`,`\\gtreqqless`,!0),I(L,`ams`,`rel`,`≖`,`\\eqcirc`,!0),I(L,`ams`,`rel`,`≗`,`\\circeq`,!0),I(L,`ams`,`rel`,`≜`,`\\triangleq`,!0),I(L,`ams`,`rel`,`∼`,`\\thicksim`),I(L,`ams`,`rel`,`≈`,`\\thickapprox`),I(L,`ams`,`rel`,`⫆`,`\\supseteqq`,!0),I(L,`ams`,`rel`,`⋑`,`\\Supset`,!0),I(L,`ams`,`rel`,`⊐`,`\\sqsupset`,!0),I(L,`ams`,`rel`,`≽`,`\\succcurlyeq`,!0),I(L,`ams`,`rel`,`⋟`,`\\curlyeqsucc`,!0),I(L,`ams`,`rel`,`≿`,`\\succsim`,!0),I(L,`ams`,`rel`,`⪸`,`\\succapprox`,!0),I(L,`ams`,`rel`,`⊳`,`\\vartriangleright`),I(L,`ams`,`rel`,`⊵`,`\\trianglerighteq`),I(L,`ams`,`rel`,`⊩`,`\\Vdash`,!0),I(L,`ams`,`rel`,`∣`,`\\shortmid`),I(L,`ams`,`rel`,`∥`,`\\shortparallel`),I(L,`ams`,`rel`,`≬`,`\\between`,!0),I(L,`ams`,`rel`,`⋔`,`\\pitchfork`,!0),I(L,`ams`,`rel`,`∝`,`\\varpropto`),I(L,`ams`,`rel`,`◀`,`\\blacktriangleleft`),I(L,`ams`,`rel`,`∴`,`\\therefore`,!0),I(L,`ams`,`rel`,`∍`,`\\backepsilon`),I(L,`ams`,`rel`,`▶`,`\\blacktriangleright`),I(L,`ams`,`rel`,`∵`,`\\because`,!0),I(L,`ams`,`rel`,`⋘`,`\\llless`),I(L,`ams`,`rel`,`⋙`,`\\gggtr`),I(L,`ams`,`bin`,`⊲`,`\\lhd`),I(L,`ams`,`bin`,`⊳`,`\\rhd`),I(L,`ams`,`rel`,`≂`,`\\eqsim`,!0),I(L,z,`rel`,`⋈`,`\\Join`),I(L,`ams`,`rel`,`≑`,`\\Doteq`,!0),I(L,`ams`,`bin`,`∔`,`\\dotplus`,!0),I(L,`ams`,`bin`,`∖`,`\\smallsetminus`),I(L,`ams`,`bin`,`⋒`,`\\Cap`,!0),I(L,`ams`,`bin`,`⋓`,`\\Cup`,!0),I(L,`ams`,`bin`,`⩞`,`\\doublebarwedge`,!0),I(L,`ams`,`bin`,`⊟`,`\\boxminus`,!0),I(L,`ams`,`bin`,`⊞`,`\\boxplus`,!0),I(L,`ams`,`bin`,`⋇`,`\\divideontimes`,!0),I(L,`ams`,`bin`,`⋉`,`\\ltimes`,!0),I(L,`ams`,`bin`,`⋊`,`\\rtimes`,!0),I(L,`ams`,`bin`,`⋋`,`\\leftthreetimes`,!0),I(L,`ams`,`bin`,`⋌`,`\\rightthreetimes`,!0),I(L,`ams`,`bin`,`⋏`,`\\curlywedge`,!0),I(L,`ams`,`bin`,`⋎`,`\\curlyvee`,!0),I(L,`ams`,`bin`,`⊝`,`\\circleddash`,!0),I(L,`ams`,`bin`,`⊛`,`\\circledast`,!0),I(L,`ams`,`bin`,`⋅`,`\\centerdot`),I(L,`ams`,`bin`,`⊺`,`\\intercal`,!0),I(L,`ams`,`bin`,`⋒`,`\\doublecap`),I(L,`ams`,`bin`,`⋓`,`\\doublecup`),I(L,`ams`,`bin`,`⊠`,`\\boxtimes`,!0),I(L,`ams`,`rel`,`⇢`,`\\dashrightarrow`,!0),I(L,`ams`,`rel`,`⇠`,`\\dashleftarrow`,!0),I(L,`ams`,`rel`,`⇇`,`\\leftleftarrows`,!0),I(L,`ams`,`rel`,`⇆`,`\\leftrightarrows`,!0),I(L,`ams`,`rel`,`⇚`,`\\Lleftarrow`,!0),I(L,`ams`,`rel`,`↞`,`\\twoheadleftarrow`,!0),I(L,`ams`,`rel`,`↢`,`\\leftarrowtail`,!0),I(L,`ams`,`rel`,`↫`,`\\looparrowleft`,!0),I(L,`ams`,`rel`,`⇋`,`\\leftrightharpoons`,!0),I(L,`ams`,`rel`,`↶`,`\\curvearrowleft`,!0),I(L,`ams`,`rel`,`↺`,`\\circlearrowleft`,!0),I(L,`ams`,`rel`,`↰`,`\\Lsh`,!0),I(L,`ams`,`rel`,`⇈`,`\\upuparrows`,!0),I(L,`ams`,`rel`,`↿`,`\\upharpoonleft`,!0),I(L,`ams`,`rel`,`⇃`,`\\downharpoonleft`,!0),I(L,z,`rel`,`⊶`,`\\origof`,!0),I(L,z,`rel`,`⊷`,`\\imageof`,!0),I(L,`ams`,`rel`,`⊸`,`\\multimap`,!0),I(L,`ams`,`rel`,`↭`,`\\leftrightsquigarrow`,!0),I(L,`ams`,`rel`,`⇉`,`\\rightrightarrows`,!0),I(L,`ams`,`rel`,`⇄`,`\\rightleftarrows`,!0),I(L,`ams`,`rel`,`↠`,`\\twoheadrightarrow`,!0),I(L,`ams`,`rel`,`↣`,`\\rightarrowtail`,!0),I(L,`ams`,`rel`,`↬`,`\\looparrowright`,!0),I(L,`ams`,`rel`,`↷`,`\\curvearrowright`,!0),I(L,`ams`,`rel`,`↻`,`\\circlearrowright`,!0),I(L,`ams`,`rel`,`↱`,`\\Rsh`,!0),I(L,`ams`,`rel`,`⇊`,`\\downdownarrows`,!0),I(L,`ams`,`rel`,`↾`,`\\upharpoonright`,!0),I(L,`ams`,`rel`,`⇂`,`\\downharpoonright`,!0),I(L,`ams`,`rel`,`⇝`,`\\rightsquigarrow`,!0),I(L,`ams`,`rel`,`⇝`,`\\leadsto`),I(L,`ams`,`rel`,`⇛`,`\\Rrightarrow`,!0),I(L,`ams`,`rel`,`↾`,`\\restriction`),I(L,z,V,`‘`,"`"),I(L,z,V,`$`,`\\$`),I(R,z,V,`$`,`\\$`),I(R,z,V,`$`,`\\textdollar`),I(L,z,V,`%`,`\\%`),I(R,z,V,`%`,`\\%`),I(L,z,V,`_`,`\\_`),I(R,z,V,`_`,`\\_`),I(R,z,V,`_`,`\\textunderscore`),I(L,z,V,`∠`,`\\angle`,!0),I(L,z,V,`∞`,`\\infty`,!0),I(L,z,V,`′`,`\\prime`),I(L,z,V,`△`,`\\triangle`),I(L,z,V,`Γ`,`\\Gamma`,!0),I(L,z,V,`Δ`,`\\Delta`,!0),I(L,z,V,`Θ`,`\\Theta`,!0),I(L,z,V,`Λ`,`\\Lambda`,!0),I(L,z,V,`Ξ`,`\\Xi`,!0),I(L,z,V,`Π`,`\\Pi`,!0),I(L,z,V,`Σ`,`\\Sigma`,!0),I(L,z,V,`Υ`,`\\Upsilon`,!0),I(L,z,V,`Φ`,`\\Phi`,!0),I(L,z,V,`Ψ`,`\\Psi`,!0),I(L,z,V,`Ω`,`\\Omega`,!0),I(L,z,V,`A`,`Α`),I(L,z,V,`B`,`Β`),I(L,z,V,`E`,`Ε`),I(L,z,V,`Z`,`Ζ`),I(L,z,V,`H`,`Η`),I(L,z,V,`I`,`Ι`),I(L,z,V,`K`,`Κ`),I(L,z,V,`M`,`Μ`),I(L,z,V,`N`,`Ν`),I(L,z,V,`O`,`Ο`),I(L,z,V,`P`,`Ρ`),I(L,z,V,`T`,`Τ`),I(L,z,V,`X`,`Χ`),I(L,z,V,`¬`,`\\neg`,!0),I(L,z,V,`¬`,`\\lnot`),I(L,z,V,`⊤`,`\\top`),I(L,z,V,`⊥`,`\\bot`),I(L,z,V,`∅`,`\\emptyset`),I(L,`ams`,V,`∅`,`\\varnothing`),I(L,z,B,`α`,`\\alpha`,!0),I(L,z,B,`β`,`\\beta`,!0),I(L,z,B,`γ`,`\\gamma`,!0),I(L,z,B,`δ`,`\\delta`,!0),I(L,z,B,`ϵ`,`\\epsilon`,!0),I(L,z,B,`ζ`,`\\zeta`,!0),I(L,z,B,`η`,`\\eta`,!0),I(L,z,B,`θ`,`\\theta`,!0),I(L,z,B,`ι`,`\\iota`,!0),I(L,z,B,`κ`,`\\kappa`,!0),I(L,z,B,`λ`,`\\lambda`,!0),I(L,z,B,`μ`,`\\mu`,!0),I(L,z,B,`ν`,`\\nu`,!0),I(L,z,B,`ξ`,`\\xi`,!0),I(L,z,B,`ο`,`\\omicron`,!0),I(L,z,B,`π`,`\\pi`,!0),I(L,z,B,`ρ`,`\\rho`,!0),I(L,z,B,`σ`,`\\sigma`,!0),I(L,z,B,`τ`,`\\tau`,!0),I(L,z,B,`υ`,`\\upsilon`,!0),I(L,z,B,`ϕ`,`\\phi`,!0),I(L,z,B,`χ`,`\\chi`,!0),I(L,z,B,`ψ`,`\\psi`,!0),I(L,z,B,`ω`,`\\omega`,!0),I(L,z,B,`ε`,`\\varepsilon`,!0),I(L,z,B,`ϑ`,`\\vartheta`,!0),I(L,z,B,`ϖ`,`\\varpi`,!0),I(L,z,B,`ϱ`,`\\varrho`,!0),I(L,z,B,`ς`,`\\varsigma`,!0),I(L,z,B,`φ`,`\\varphi`,!0),I(L,z,`bin`,`∗`,`*`,!0),I(L,z,`bin`,`+`,`+`),I(L,z,`bin`,`−`,`-`,!0),I(L,z,`bin`,`⋅`,`\\cdot`,!0),I(L,z,`bin`,`∘`,`\\circ`,!0),I(L,z,`bin`,`÷`,`\\div`,!0),I(L,z,`bin`,`±`,`\\pm`,!0),I(L,z,`bin`,`×`,`\\times`,!0),I(L,z,`bin`,`∩`,`\\cap`,!0),I(L,z,`bin`,`∪`,`\\cup`,!0),I(L,z,`bin`,`∖`,`\\setminus`,!0),I(L,z,`bin`,`∧`,`\\land`),I(L,z,`bin`,`∨`,`\\lor`),I(L,z,`bin`,`∧`,`\\wedge`,!0),I(L,z,`bin`,`∨`,`\\vee`,!0),I(L,z,V,`√`,`\\surd`),I(L,z,so,`⟨`,`\\langle`,!0),I(L,z,so,`∣`,`\\lvert`),I(L,z,so,`∥`,`\\lVert`),I(L,z,io,`?`,`?`),I(L,z,io,`!`,`!`),I(L,z,io,`⟩`,`\\rangle`,!0),I(L,z,io,`∣`,`\\rvert`),I(L,z,io,`∥`,`\\rVert`),I(L,z,`rel`,`=`,`=`),I(L,z,`rel`,`:`,`:`),I(L,z,`rel`,`≈`,`\\approx`,!0),I(L,z,`rel`,`≅`,`\\cong`,!0),I(L,z,`rel`,`≥`,`\\ge`),I(L,z,`rel`,`≥`,`\\geq`,!0),I(L,z,`rel`,`←`,`\\gets`),I(L,z,`rel`,`>`,`\\gt`,!0),I(L,z,`rel`,`∈`,`\\in`,!0),I(L,z,`rel`,``,`\\@not`),I(L,z,`rel`,`⊂`,`\\subset`,!0),I(L,z,`rel`,`⊃`,`\\supset`,!0),I(L,z,`rel`,`⊆`,`\\subseteq`,!0),I(L,z,`rel`,`⊇`,`\\supseteq`,!0),I(L,`ams`,`rel`,`⊈`,`\\nsubseteq`,!0),I(L,`ams`,`rel`,`⊉`,`\\nsupseteq`,!0),I(L,z,`rel`,`⊨`,`\\models`),I(L,z,`rel`,`←`,`\\leftarrow`,!0),I(L,z,`rel`,`≤`,`\\le`),I(L,z,`rel`,`≤`,`\\leq`,!0),I(L,z,`rel`,`<`,`\\lt`,!0),I(L,z,`rel`,`→`,`\\rightarrow`,!0),I(L,z,`rel`,`→`,`\\to`),I(L,`ams`,`rel`,`≱`,`\\ngeq`,!0),I(L,`ams`,`rel`,`≰`,`\\nleq`,!0),I(L,z,lo,`\xA0`,`\\ `),I(L,z,lo,`\xA0`,`\\space`),I(L,z,lo,`\xA0`,`\\nobreakspace`),I(R,z,lo,`\xA0`,`\\ `),I(R,z,lo,`\xA0`,` `),I(R,z,lo,`\xA0`,`\\space`),I(R,z,lo,`\xA0`,`\\nobreakspace`),I(L,z,lo,``,`\\nobreak`),I(L,z,lo,``,`\\allowbreak`),I(L,z,co,`,`,`,`),I(L,z,co,`;`,`;`),I(L,`ams`,`bin`,`⊼`,`\\barwedge`,!0),I(L,`ams`,`bin`,`⊻`,`\\veebar`,!0),I(L,z,`bin`,`⊙`,`\\odot`,!0),I(L,z,`bin`,`⊕`,`\\oplus`,!0),I(L,z,`bin`,`⊗`,`\\otimes`,!0),I(L,z,V,`∂`,`\\partial`,!0),I(L,z,`bin`,`⊘`,`\\oslash`,!0),I(L,`ams`,`bin`,`⊚`,`\\circledcirc`,!0),I(L,`ams`,`bin`,`⊡`,`\\boxdot`,!0),I(L,z,`bin`,`△`,`\\bigtriangleup`),I(L,z,`bin`,`▽`,`\\bigtriangledown`),I(L,z,`bin`,`†`,`\\dagger`),I(L,z,`bin`,`⋄`,`\\diamond`),I(L,z,`bin`,`⋆`,`\\star`),I(L,z,`bin`,`◃`,`\\triangleleft`),I(L,z,`bin`,`▹`,`\\triangleright`),I(L,z,so,`{`,`\\{`),I(R,z,V,`{`,`\\{`),I(R,z,V,`{`,`\\textbraceleft`),I(L,z,io,`}`,`\\}`),I(R,z,V,`}`,`\\}`),I(R,z,V,`}`,`\\textbraceright`),I(L,z,so,`{`,`\\lbrace`),I(L,z,io,`}`,`\\rbrace`),I(L,z,so,`[`,`\\lbrack`,!0),I(R,z,V,`[`,`\\lbrack`,!0),I(L,z,io,`]`,`\\rbrack`,!0),I(R,z,V,`]`,`\\rbrack`,!0),I(L,z,so,`(`,`\\lparen`,!0),I(L,z,io,`)`,`\\rparen`,!0),I(R,z,V,`<`,`\\textless`,!0),I(R,z,V,`>`,`\\textgreater`,!0),I(L,z,so,`⌊`,`\\lfloor`,!0),I(L,z,io,`⌋`,`\\rfloor`,!0),I(L,z,so,`⌈`,`\\lceil`,!0),I(L,z,io,`⌉`,`\\rceil`,!0),I(L,z,V,`\\`,`\\backslash`),I(L,z,V,`∣`,`|`),I(L,z,V,`∣`,`\\vert`),I(R,z,V,`|`,`\\textbar`,!0),I(L,z,V,`∥`,`\\|`),I(L,z,V,`∥`,`\\Vert`),I(R,z,V,`∥`,`\\textbardbl`),I(R,z,V,`~`,`\\textasciitilde`),I(R,z,V,`\\`,`\\textbackslash`),I(R,z,V,`^`,`\\textasciicircum`),I(L,z,`rel`,`↑`,`\\uparrow`,!0),I(L,z,`rel`,`⇑`,`\\Uparrow`,!0),I(L,z,`rel`,`↓`,`\\downarrow`,!0),I(L,z,`rel`,`⇓`,`\\Downarrow`,!0),I(L,z,`rel`,`↕`,`\\updownarrow`,!0),I(L,z,`rel`,`⇕`,`\\Updownarrow`,!0),I(L,z,oo,`∐`,`\\coprod`),I(L,z,oo,`⋁`,`\\bigvee`),I(L,z,oo,`⋀`,`\\bigwedge`),I(L,z,oo,`⨄`,`\\biguplus`),I(L,z,oo,`⋂`,`\\bigcap`),I(L,z,oo,`⋃`,`\\bigcup`),I(L,z,oo,`∫`,`\\int`),I(L,z,oo,`∫`,`\\intop`),I(L,z,oo,`∬`,`\\iint`),I(L,z,oo,`∭`,`\\iiint`),I(L,z,oo,`∏`,`\\prod`),I(L,z,oo,`∑`,`\\sum`),I(L,z,oo,`⨂`,`\\bigotimes`),I(L,z,oo,`⨁`,`\\bigoplus`),I(L,z,oo,`⨀`,`\\bigodot`),I(L,z,oo,`∮`,`\\oint`),I(L,z,oo,`∯`,`\\oiint`),I(L,z,oo,`∰`,`\\oiiint`),I(L,z,oo,`⨆`,`\\bigsqcup`),I(L,z,oo,`∫`,`\\smallint`),I(R,z,ao,`…`,`\\textellipsis`),I(L,z,ao,`…`,`\\mathellipsis`),I(R,z,ao,`…`,`\\ldots`,!0),I(L,z,ao,`…`,`\\ldots`,!0),I(L,z,ao,`⋯`,`\\@cdots`,!0),I(L,z,ao,`⋱`,`\\ddots`,!0),I(L,z,V,`⋮`,`\\varvdots`),I(R,z,V,`⋮`,`\\varvdots`),I(L,z,ro,`ˊ`,`\\acute`),I(L,z,ro,`ˋ`,`\\grave`),I(L,z,ro,`¨`,`\\ddot`),I(L,z,ro,`~`,`\\tilde`),I(L,z,ro,`ˉ`,`\\bar`),I(L,z,ro,`˘`,`\\breve`),I(L,z,ro,`ˇ`,`\\check`),I(L,z,ro,`^`,`\\hat`),I(L,z,ro,`⃗`,`\\vec`),I(L,z,ro,`˙`,`\\dot`),I(L,z,ro,`˚`,`\\mathring`),I(L,z,B,``,`\\@imath`),I(L,z,B,``,`\\@jmath`),I(L,z,V,`ı`,`ı`),I(L,z,V,`ȷ`,`ȷ`),I(R,z,V,`ı`,`\\i`,!0),I(R,z,V,`ȷ`,`\\j`,!0),I(R,z,V,`ß`,`\\ss`,!0),I(R,z,V,`æ`,`\\ae`,!0),I(R,z,V,`œ`,`\\oe`,!0),I(R,z,V,`ø`,`\\o`,!0),I(R,z,V,`Æ`,`\\AE`,!0),I(R,z,V,`Œ`,`\\OE`,!0),I(R,z,V,`Ø`,`\\O`,!0),I(R,z,ro,`ˊ`,`\\'`),I(R,z,ro,`ˋ`,"\\`"),I(R,z,ro,`ˆ`,`\\^`),I(R,z,ro,`˜`,`\\~`),I(R,z,ro,`ˉ`,`\\=`),I(R,z,ro,`˘`,`\\u`),I(R,z,ro,`˙`,`\\.`),I(R,z,ro,`¸`,`\\c`),I(R,z,ro,`˚`,`\\r`),I(R,z,ro,`ˇ`,`\\v`),I(R,z,ro,`¨`,`\\"`),I(R,z,ro,`˝`,`\\H`),I(R,z,ro,`◯`,`\\textcircled`);var uo={"--":!0,"---":!0,"``":!0,"''":!0};I(R,z,V,`–`,`--`,!0),I(R,z,V,`–`,`\\textendash`),I(R,z,V,`—`,`---`,!0),I(R,z,V,`—`,`\\textemdash`),I(R,z,V,`‘`,"`",!0),I(R,z,V,`‘`,`\\textquoteleft`),I(R,z,V,`’`,`'`,!0),I(R,z,V,`’`,`\\textquoteright`),I(R,z,V,`“`,"``",!0),I(R,z,V,`“`,`\\textquotedblleft`),I(R,z,V,`”`,`''`,!0),I(R,z,V,`”`,`\\textquotedblright`),I(L,z,V,`°`,`\\degree`,!0),I(R,z,V,`°`,`\\degree`),I(R,z,V,`°`,`\\textdegree`,!0),I(L,z,V,`£`,`\\pounds`),I(L,z,V,`£`,`\\mathsterling`,!0),I(R,z,V,`£`,`\\pounds`),I(R,z,V,`£`,`\\textsterling`,!0),I(L,`ams`,V,`✠`,`\\maltese`),I(R,`ams`,V,`✠`,`\\maltese`);for(var fo=`0123456789/@."`,po=0;po<fo.length;po++){var mo=fo.charAt(po);I(L,z,V,mo,mo)}for(var ho=`0123456789!@*()-=+";:?/.,`,go=0;go<ho.length;go++){var _o=ho.charAt(go);I(R,z,V,_o,_o)}for(var vo=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,yo=0;yo<vo.length;yo++){var bo=vo.charAt(yo);I(L,z,B,bo,bo),I(R,z,V,bo,bo)}I(L,`ams`,V,`C`,`ℂ`),I(R,`ams`,V,`C`,`ℂ`),I(L,`ams`,V,`H`,`ℍ`),I(R,`ams`,V,`H`,`ℍ`),I(L,`ams`,V,`N`,`ℕ`),I(R,`ams`,V,`N`,`ℕ`),I(L,`ams`,V,`P`,`ℙ`),I(R,`ams`,V,`P`,`ℙ`),I(L,`ams`,V,`Q`,`ℚ`),I(R,`ams`,V,`Q`,`ℚ`),I(L,`ams`,V,`R`,`ℝ`),I(R,`ams`,V,`R`,`ℝ`),I(L,`ams`,V,`Z`,`ℤ`),I(R,`ams`,V,`Z`,`ℤ`),I(L,z,B,`h`,`ℎ`),I(R,z,B,`h`,`ℎ`);for(var H,xo=0;xo<vo.length;xo++){var So=vo.charAt(xo);H=String.fromCharCode(55349,56320+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56372+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56424+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56580+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56684+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56736+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56788+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56840+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56944+xo),I(L,z,B,So,H),I(R,z,V,So,H),xo<26&&(H=String.fromCharCode(55349,56632+xo),I(L,z,B,So,H),I(R,z,V,So,H),H=String.fromCharCode(55349,56476+xo),I(L,z,B,So,H),I(R,z,V,So,H))}H=`𝕜`,I(L,z,B,`k`,H),I(R,z,V,`k`,H);for(var Co=0;Co<10;Co++){var wo=Co.toString();H=String.fromCharCode(55349,57294+Co),I(L,z,B,wo,H),I(R,z,V,wo,H),H=String.fromCharCode(55349,57314+Co),I(L,z,B,wo,H),I(R,z,V,wo,H),H=String.fromCharCode(55349,57324+Co),I(L,z,B,wo,H),I(R,z,V,wo,H),H=String.fromCharCode(55349,57334+Co),I(L,z,B,wo,H),I(R,z,V,wo,H)}for(var To=`ÐÞþ`,Eo=0;Eo<To.length;Eo++){var es=To.charAt(Eo);I(L,z,B,es,es),I(R,z,V,es,es)}var ts={mathClass:`mathbf`,textClass:`textbf`,font:`Main-Bold`},ns={mathClass:`mathnormal`,textClass:`textit`,font:`Math-Italic`},rs={mathClass:`boldsymbol`,textClass:`boldsymbol`,font:`Main-BoldItalic`},is={mathClass:`mathscr`,textClass:`textscr`,font:`Script-Regular`},as={mathClass:``,textClass:``,font:``},os={mathClass:`mathfrak`,textClass:`textfrak`,font:`Fraktur-Regular`},ss={mathClass:`mathbb`,textClass:`textbb`,font:`AMS-Regular`},cs={mathClass:`mathboldfrak`,textClass:`textboldfrak`,font:`Fraktur-Regular`},ls={mathClass:`mathsf`,textClass:`textsf`,font:`SansSerif-Regular`},us={mathClass:`mathboldsf`,textClass:`textboldsf`,font:`SansSerif-Bold`},ds={mathClass:`mathitsf`,textClass:`textitsf`,font:`SansSerif-Italic`},fs={mathClass:`mathtt`,textClass:`texttt`,font:`Typewriter-Regular`},ps=[ts,ts,ns,ns,rs,rs,is,as,as,as,os,os,ss,ss,cs,cs,ls,ls,us,us,ds,ds,as,as,fs,fs],ms=[ts,as,ls,us,fs],hs=e=>{var t=e.charCodeAt(0),n=e.charCodeAt(1),r=(t-55296)*1024+(n-56320)+65536;if(119808<=r&&r<120484)return ps[Math.floor((r-119808)/26)];if(120782<=r&&r<=120831)return ms[Math.floor((r-120782)/10)];if(r===120485||r===120486)return ps[0];if(120486<r&&r<120782)return as;throw new N(`Unsupported character: `+e)};function gs(e){var t=e.strict,n=e.errorCode,r=e.errorMsg,i=e.token,a=e.report,o=t;if(typeof t==`function`){if(a)o=t(n,r,i);else try{o=t(n,r,i)}catch{o=`error`}}switch(o){case!0:case`error`:if(a)throw new N(`LaTeX-incompatible input and strict mode is set to 'error': `+(r+` [`)+n+`]`,i);return!0;case!1:case`ignore`:if(!a)return!1;break;default:if(typeof console<`u`&&console.warn(`LaTeX-incompatible input and strict mode is set to 'warn': `+(r+` [`)+n+`]`),!a)return!1}}var _s=function(e,t,n){if(no[n][e]){var r=no[n][e].replace;r&&(e=r)}return{value:e,metrics:eo(e,t,n)}},vs=function(e,t,n,r,i){var a=_s(e,t,n),o=a.metrics;e=a.value;var s;if(o){var c=o.italic;(n===`text`||r&&r.font===`mathit`)&&(c=0),s=new ba(e,o.height,o.depth,c,o.skew,o.width,i)}else gs({strict:r.strict,errorCode:`symbolNotInFont`,errorMsg:`No character metrics for '`+e+`' in style '`+t+`' and mode '`+n+`'`,report:!0}),s=new ba(e,0,0,0,0,0,i);s.maxFontSize=r.sizeMultiplier,r.style.isTight()&&s.classes.push(`mtight`);var l=r.getColor();return l&&(s.style.color=l),s},ys=function(e,t,n,r){return r===void 0&&(r=[]),n.font===`boldsymbol`&&_s(e,`Main-Bold`,t).metrics?vs(e,`Main-Bold`,t,n,r.concat([`mathbf`])):e===`\\`||no[t][e].font===`main`?vs(e,`Main-Regular`,t,n,r):vs(e,`AMS-Regular`,t,n,r.concat([`amsrm`]))},bs=function(e,t){var n=e.type===`mathord`?`mathord`:`textord`,r=e.mode,i=e.text,a=[`mord`],o=t.font,s=t.fontFamily,c=t.fontWeight,l=t.fontShape,u=r===`math`||r===`text`&&!!o,d=u?o:s,f=``,p=``;if(i.charCodeAt(0)===55349){var m=hs(i);f=m.font,p=m[r+`Class`]}if(f)return vs(i,f,r,t,a.concat(p));if(d){var h,g;if(d===`boldsymbol`){var _=function(e,t,n){return n!==`textord`&&_s(e,`Math-BoldItalic`,t).metrics?{fontName:`Math-BoldItalic`,fontClass:`boldsymbol`}:{fontName:`Main-Bold`,fontClass:`mathbf`}}(i,r,n);h=_.fontName,g=[_.fontClass]}else u?(h=ac[o].fontName,g=[o]):(h=ic(s,c,l),g=[s,c,l]);if(_s(i,h,r).metrics)return vs(i,h,r,t,a.concat(g));if(Object.prototype.hasOwnProperty.call(uo,i)&&h.slice(0,10)===`Typewriter`){for(var v=[],y=0;y<i.length;y++)v.push(vs(i[y],h,r,t,a.concat(g)));return ec(v)}}if(n===`mathord`)return vs(i,`Math-Italic`,r,t,a.concat([`mathnormal`]));if(n===`textord`){var b=no[r][i]&&no[r][i].font;if(b===`ams`)return vs(i,ic(`amsrm`,c,l),r,t,a.concat(`amsrm`,c,l));if(b===`main`||!b)return vs(i,ic(`textrm`,c,l),r,t,a.concat(c,l));var x=ic(b,c,l);return vs(i,x,r,t,a.concat(x,c,l))}throw Error(`unexpected type: `+n+` in makeOrd`)},xs=(e,t)=>{if(ua(e.classes)!==ua(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||e.italic!==0&&e.hasClass(`mathnormal`))return!1;if(e.classes.length===1){var n=e.classes[0];if(n===`mbin`||n===`mord`)return!1}for(var r of Object.keys(e.style))if(e.style[r]!==t.style[r])return!1;for(var i of Object.keys(t.style))if(e.style[i]!==t.style[i])return!1;return!0},Ss=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],r=e[t+1];n instanceof ba&&r instanceof ba&&xs(n,r)&&(n.text+=r.text,n.height=Math.max(n.height,r.height),n.depth=Math.max(n.depth,r.depth),n.italic=r.italic,e.splice(t+1,1),t--)}return e},Cs=function(e){for(var t=0,n=0,r=0,i=0;i<e.children.length;i++){var a=e.children[i];a.height>t&&(t=a.height),a.depth>n&&(n=a.depth),a.maxFontSize>r&&(r=a.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=r},U=function(e,t,n,r){var i=new ga(e,t,n,r);return Cs(i),i},ws=(e,t,n,r)=>new ga(e,t,n,r),Ts=function(e,t,n){var r=U([e],[],t);return r.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),r.style.borderBottomWidth=F(r.height),r.maxFontSize=1,r},Es=function(e,t,n,r){var i=new _a(e,t,n,r);return Cs(i),i},ec=function(e){var t=new aa(e);return Cs(t),t},tc=function(e,t){return e instanceof aa?U([],[e],t):e},nc=function(e){if(e.positionType===`individualShift`){for(var t=e.children,n=[t[0]],r=-t[0].shift-t[0].elem.depth,i=r,a=1;a<t.length;a++){var o=-t[a].shift-i-t[a].elem.depth,s=o-(t[a-1].elem.height+t[a-1].elem.depth);i+=o,n.push({type:`kern`,size:s}),n.push(t[a])}return{children:n,depth:r}}var c;if(e.positionType===`top`){for(var l=e.positionData,u=0;u<e.children.length;u++){var d=e.children[u];l-=d.type===`kern`?d.size:d.elem.height+d.elem.depth}c=l}else if(e.positionType===`bottom`)c=-e.positionData;else{var f=e.children[0];if(f.type!==`elem`)throw Error(`First child must have type "elem".`);if(e.positionType===`shift`)c=-f.elem.depth-e.positionData;else if(e.positionType===`firstBaseline`)c=-f.elem.depth;else throw Error(`Invalid positionType `+e.positionType+`.`)}return{children:e.children,depth:c}},W=function(e,t){for(var n=nc(e),r=n.children,i=n.depth,a=0,o=0;o<r.length;o++){var s=r[o];if(s.type===`elem`){var c=s.elem;a=Math.max(a,c.maxFontSize,c.height)}}a+=2;var l=U([`pstrut`],[]);l.style.height=F(a);for(var u=[],d=i,f=i,p=i,m=0;m<r.length;m++){var h=r[m];if(h.type===`kern`)p+=h.size;else{var g=h.elem,_=h.wrapperClasses||[],v=h.wrapperStyle||{},y=U(_,[l,g],void 0,v);y.style.top=F(-a-p-g.depth),h.marginLeft&&(y.style.marginLeft=h.marginLeft),h.marginRight&&(y.style.marginRight=h.marginRight),u.push(y),p+=g.height+g.depth}d=Math.min(d,p),f=Math.max(f,p)}var b=U([`vlist`],u);b.style.height=F(f);var x;if(d<0){var S=U([`vlist`],[U([],[])]);S.style.height=F(-d),x=[U([`vlist-r`],[b,U([`vlist-s`],[new ba(`​`)])]),U([`vlist-r`],[S])]}else x=[U([`vlist-r`],[b])];var C=U([`vlist-t`],x);return x.length===2&&C.classes.push(`vlist-t2`),C.height=f,C.depth=-d,C},rc=(e,t)=>{var n=U([`mspace`],[],t),r=la(e,t);return n.style.marginRight=F(r),n},ic=(e,t,n)=>{var r,i;switch(e){case`amsrm`:r=`AMS`;break;case`textrm`:r=`Main`;break;case`textsf`:r=`SansSerif`;break;case`texttt`:r=`Typewriter`;break;default:r=e}return i=t===`textbf`&&n===`textit`?`BoldItalic`:t===`textbf`?`Bold`:n===`textit`?`Italic`:`Regular`,r+`-`+i},ac={mathbf:{variant:`bold`,fontName:`Main-Bold`},mathrm:{variant:`normal`,fontName:`Main-Regular`},textit:{variant:`italic`,fontName:`Main-Italic`},mathit:{variant:`italic`,fontName:`Main-Italic`},mathnormal:{variant:`italic`,fontName:`Math-Italic`},mathsfit:{variant:`sans-serif-italic`,fontName:`SansSerif-Italic`},mathbb:{variant:`double-struck`,fontName:`AMS-Regular`},mathcal:{variant:`script`,fontName:`Caligraphic-Regular`},mathfrak:{variant:`fraktur`,fontName:`Fraktur-Regular`},mathscr:{variant:`script`,fontName:`Script-Regular`},mathsf:{variant:`sans-serif`,fontName:`SansSerif-Regular`},mathtt:{variant:`monospace`,fontName:`Typewriter-Regular`}},oc={vec:[`vec`,.471,.714],oiintSize1:[`oiintSize1`,.957,.499],oiintSize2:[`oiintSize2`,1.472,.659],oiiintSize1:[`oiiintSize1`,1.304,.499],oiiintSize2:[`oiiintSize2`,1.98,.659]},sc=function(e,t){var n=oc[e],r=n[0],i=n[1],a=n[2],o=ws([`katex-overlay`],[new xa([new Sa(r)],{width:F(i),height:F(a),style:`width:`+F(i),viewBox:`0 0 `+1e3*i+` `+1e3*a,preserveAspectRatio:`xMinYMin`})],t);return o.height=a,o.style.height=F(a),o.style.width=F(i),o},cc={number:3,unit:`mu`},lc={number:4,unit:`mu`},uc={number:5,unit:`mu`},dc={mord:{mop:cc,mbin:lc,mrel:uc,minner:cc},mop:{mord:cc,mop:cc,mrel:uc,minner:cc},mbin:{mord:lc,mop:lc,mopen:lc,minner:lc},mrel:{mord:uc,mop:uc,mopen:uc,minner:uc},mopen:{},mclose:{mop:cc,mbin:lc,mrel:uc,minner:cc},mpunct:{mord:cc,mop:cc,mrel:uc,mopen:cc,mclose:cc,mpunct:cc,minner:cc},minner:{mord:cc,mop:cc,mbin:lc,mrel:uc,mopen:cc,mpunct:cc,minner:cc}},fc={mord:{mop:cc},mop:{mord:cc,mop:cc},mbin:{},mrel:{},mopen:{},mclose:{mop:cc},mpunct:{},minner:{mop:cc}},pc={},mc={},hc={};function G(e){for(var t=e.type,n=e.names,r=e.htmlBuilder,i=e.mathmlBuilder,a=0;a<n.length;++a)pc[n[a]]=e;t&&(r&&(mc[t]=r),i&&(hc[t]=i))}function gc(e){var t=e.type,n=e.htmlBuilder,r=e.mathmlBuilder;n&&(mc[t]=n),r&&(hc[t]=r)}var _c=function(e){return e.type===`ordgroup`&&e.body.length===1?e.body[0]:e},vc=function(e){return e.type===`ordgroup`?e.body:[e]},yc=new Set([`leftmost`,`mbin`,`mopen`,`mrel`,`mop`,`mpunct`]),bc=new Set([`rightmost`,`mrel`,`mclose`,`mpunct`]),xc={display:P.DISPLAY,text:P.TEXT,script:P.SCRIPT,scriptscript:P.SCRIPTSCRIPT},Sc={mord:`mord`,mop:`mop`,mbin:`mbin`,mrel:`mrel`,mopen:`mopen`,mclose:`mclose`,mpunct:`mpunct`,minner:`minner`},Cc=function(e,t,n,r){r===void 0&&(r=[null,null]);for(var i=[],a=0;a<e.length;a++){var o=nl(e[a],t);if(o instanceof aa){var s=o.children;i.push(...s)}else i.push(o)}if(Ss(i),!n)return i;var c=t;if(e.length===1){var l=e[0];l.type===`sizing`?c=t.havingSize(l.size):l.type===`styling`&&(c=t.havingStyle(xc[l.style]))}var u=U([r[0]||`leftmost`],[],t),d=U([r[1]||`rightmost`],[],t),f=n===`root`;return wc(i,(e,t)=>{var n=t.classes[0],r=e.classes[0];n===`mbin`&&bc.has(r)?t.classes[0]=`mord`:r===`mbin`&&yc.has(n)&&(e.classes[0]=`mord`)},{node:u},d,f),wc(i,(e,t)=>{var n=el(t),r=el(e),i=n&&r?e.hasClass(`mtight`)?fc[n]?.[r]:dc[n]?.[r]:null;if(i)return rc(i,c)},{node:u},d,f),i},wc=function(e,t,n,r,i){r&&e.push(r);for(var a=0;a<e.length;a++){var o=e[a],s=Tc(o);if(s)wc(s.children,t,n,null,i);else{var c=!o.hasClass(`mspace`);if(c){var l=t(o,n.node);l&&(n.insertAfter?n.insertAfter(l):(e.unshift(l),a++))}c?n.node=o:i&&o.hasClass(`katex-newline`)&&(n.node=U([`leftmost`])),n.insertAfter=(t=>n=>{e.splice(t+1,0,n),a++})(a)}}r&&e.pop()},Tc=function(e){return e instanceof aa||e instanceof _a||e instanceof ga&&e.hasClass(`enclosing`)?e:null},Ec=function(e,t){var n=Tc(e);if(n){var r=n.children;if(r.length){if(t===`right`)return Ec(r[r.length-1],`right`);if(t===`left`)return Ec(r[0],`left`)}}return e},el=function(e,t){return e?(t&&(e=Ec(e,t)),Sc[e.classes[0]]||null):null},tl=function(e,t){var n=[`nulldelimiter`].concat(e.baseSizingClasses());return U(t.concat(n))},nl=function(e,t,n){if(!e)return U();if(mc[e.type]){var r=mc[e.type](e,t);if(n&&t.size!==n.size){r=U(t.sizingClasses(n),[r],t);var i=t.sizeMultiplier/n.sizeMultiplier;r.height*=i,r.depth*=i}return r}throw new N(`Got group of unknown type: '`+e.type+`'`)};function rl(e,t){var n=U([`katex-base`],e,t),r=U([`katex-strut`]);return r.style.height=F(n.height+n.depth),n.depth&&(r.style.verticalAlign=F(-n.depth)),n.children.unshift(r),n}function il(e,t){var n=null;e.length===1&&e[0].type===`tag`&&(n=e[0].tag,e=e[0].body);var r=Cc(e,t,`root`),i;r.length===2&&r[1].hasClass(`katex-tag`)&&(i=r.pop());for(var a=[],o=[],s=0;s<r.length;s++)if(o.push(r[s]),r[s].hasClass(`mbin`)||r[s].hasClass(`mrel`)||r[s].hasClass(`allowbreak`)){for(var c=!1;s<r.length-1&&r[s+1].hasClass(`mspace`)&&!r[s+1].hasClass(`katex-newline`);)s++,o.push(r[s]),r[s].hasClass(`nobreak`)&&(c=!0);c||(a.push(rl(o,t)),o=[])}else r[s].hasClass(`katex-newline`)&&(o.pop(),o.length>0&&(a.push(rl(o,t)),o=[]),a.push(r[s]));o.length>0&&a.push(rl(o,t));var l;n?(l=rl(Cc(n,t,!0),t),l.classes=[`katex-tag`],a.push(l)):i&&a.push(i);var u=U([`katex-html`],a);if(u.setAttribute(`aria-hidden`,`true`),l){var d=l.children[0];d.style.height=F(u.height+u.depth),u.depth&&(d.style.verticalAlign=F(-u.depth))}return u}function al(e){return new aa(e)}var K=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,this.type);for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e.setAttribute(n,r)}this.classes.length>0&&(e.className=ua(this.classes));for(var i=0;i<this.children.length;i++)if(this.children[i]instanceof ol&&this.children[i+1]instanceof ol){for(var a=this.children[i].toText()+this.children[++i].toText();this.children[i+1]instanceof ol;)a+=this.children[++i].toText();e.appendChild(new ol(a).toNode())}else e.appendChild(this.children[i].toNode());return e}toMarkup(){var e=`<`+this.type;for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e+=` `+n+`="`,e+=ei(r),e+=`"`}this.classes.length>0&&(e+=` class ="`+ei(ua(this.classes))+`"`),e+=`>`;for(var i=0;i<this.children.length;i++)e+=this.children[i].toMarkup();return e+=`</`+this.type+`>`}toText(){return this.children.map(e=>e.toText()).join(``)}},ol=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return ei(this.toText())}toText(){return this.text}},sl=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,this.character=e>=.05555&&e<=.05556?` `:e>=.1666&&e<=.1667?` `:e>=.2222&&e<=.2223?` `:e>=.2777&&e<=.2778?`  `:e>=-.05556&&e<=-.05555?` ⁣`:e>=-.1667&&e<=-.1666?` ⁣`:e>=-.2223&&e<=-.2222?` ⁣`:e>=-.2778&&e<=-.2777?` ⁣`:null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`mspace`);return e.setAttribute(`width`,F(this.width)),e}toMarkup(){return this.character?`<mtext>`+this.character+`</mtext>`:`<mspace width="`+F(this.width)+`"/>`}toText(){return this.character?this.character:` `}},cl=new Set([`\\imath`,`\\jmath`]),ll=new Set([`mrow`,`mtable`]),ul=function(e,t,n){var r,i;return no[t][e]&&no[t][e].replace&&e.charCodeAt(0)!==55349&&(!Object.prototype.hasOwnProperty.call(uo,e)||(n==null||(r=n.fontFamily)==null?void 0:r.slice(4,6))!==`tt`&&(n==null||(i=n.font)==null?void 0:i.slice(4,6))!==`tt`)&&(e=no[t][e].replace),new ol(e)},dl=function(e){return e.length===1?e[0]:new K(`mrow`,e)},fl={mathit:`italic`,boldsymbol:e=>e.type===`textord`?`bold`:`bold-italic`,mathbf:`bold`,mathbb:`double-struck`,mathsfit:`sans-serif-italic`,mathfrak:`fraktur`,mathscr:`script`,mathcal:`script`,mathsf:`sans-serif`,mathtt:`monospace`},pl=(e,t)=>{if(e.mode===`text`){if(t.fontFamily===`texttt`)return`monospace`;if(t.fontFamily===`textsf`)return t.fontShape===`textit`&&t.fontWeight===`textbf`?`sans-serif-bold-italic`:t.fontShape===`textit`?`sans-serif-italic`:t.fontWeight===`textbf`?`bold-sans-serif`:`sans-serif`;if(t.fontShape===`textit`&&t.fontWeight===`textbf`)return`bold-italic`;if(t.fontShape===`textit`)return`italic`;if(t.fontWeight===`textbf`)return`bold`}var n=t.font;if(!n||n===`mathnormal`)return null;var r=e.mode,i=fl[n];if(i)return typeof i==`function`?i(e):i;var a=e.text;if(cl.has(a))return null;if(no[r][a]){var o=no[r][a].replace;o&&(a=o)}var s=ac[n].fontName;return eo(a,s,r)?ac[n].variant:null};function ml(e){if(!e)return!1;if(e.type===`mi`&&e.children.length===1){var t=e.children[0];return t instanceof ol&&t.text===`.`}if(e.type===`mo`&&e.children.length===1&&e.getAttribute(`separator`)===`true`&&e.getAttribute(`lspace`)===`0em`&&e.getAttribute(`rspace`)===`0em`){var n=e.children[0];return n instanceof ol&&n.text===`,`}return!1}var hl=function(e,t,n){if(e.length===1){var r=q(e[0],t);return n&&r instanceof K&&r.type===`mo`&&(r.setAttribute(`lspace`,`0em`),r.setAttribute(`rspace`,`0em`)),[r]}for(var i=[],a,o=0;o<e.length;o++){var s=q(e[o],t);if(s instanceof K&&a instanceof K){if(s.type===`mtext`&&a.type===`mtext`&&s.getAttribute(`mathvariant`)===a.getAttribute(`mathvariant`)||s.type===`mn`&&a.type===`mn`||ml(s)&&a.type===`mn`){a.children.push(...s.children);continue}if(s.type===`mn`&&ml(a))s.children=[...a.children,...s.children],i.pop();else if((s.type===`msup`||s.type===`msub`)&&s.children.length>=1&&(a.type===`mn`||ml(a))){var c=s.children[0];c instanceof K&&c.type===`mn`&&(c.children=[...a.children,...c.children],i.pop())}else if(a.type===`mi`&&a.children.length===1){var l=a.children[0];if(l instanceof ol&&l.text===`̸`&&(s.type===`mo`||s.type===`mi`||s.type===`mn`)){var u=s.children[0];u instanceof ol&&u.text.length>0&&(u.text=u.text.slice(0,1)+`̸`+u.text.slice(1),i.pop())}}}i.push(s),a=s}return i},gl=function(e,t,n){return dl(hl(e,t,n))},q=function(e,t){if(!e)return new K(`mrow`);if(hc[e.type])return hc[e.type](e,t);throw new N(`Got group of unknown type: '`+e.type+`'`)};function _l(e,t,n,r,i){var a=hl(e,n),o=a.length===1&&a[0]instanceof K&&ll.has(a[0].type)?a[0]:new K(`mrow`,a),s=new K(`annotation`,[new ol(t)]);s.setAttribute(`encoding`,`application/x-tex`);var c=new K(`math`,[new K(`semantics`,[o,s])]);return c.setAttribute(`xmlns`,`http://www.w3.org/1998/Math/MathML`),r&&c.setAttribute(`display`,`block`),U([i?`katex`:`katex-mathml`],[c])}var vl=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],yl=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],bl=function(e,t){return t.size<2?e:vl[e-1][t.size-1]},xl=class e{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.strict=void 0,this.style=t.style,this.color=t.color,this.size=t.size||e.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||``,this.fontFamily=t.fontFamily||``,this.fontWeight=t.fontWeight||``,this.fontShape=t.fontShape||``,this.sizeMultiplier=yl[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this.strict=t.strict,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness,strict:this.strict};return Object.assign(n,t),new e(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:bl(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:yl[e-1]})}havingBaseStyle(t){t||=this.style.text();var n=bl(e.BASESIZE,t);return this.size===n&&this.textSize===e.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:``})}withTextFontWeight(e){return this.extend({fontWeight:e,font:``})}withTextFontShape(e){return this.extend({fontShape:e,font:``})}sizingClasses(e){return e.size===this.size?[]:[`katex-sizing`,`reset-size`+e.size,`size`+this.size]}baseSizingClasses(){return this.size===e.BASESIZE?[]:[`katex-sizing`,`reset-size`+this.size,`size`+e.BASESIZE]}fontMetrics(){return this._fontMetrics||=function(e){var t=e>=5?0:e>=3?1:2;if(!to[t]){var n=to[t]={cssEmPerMu:Ta.quad[t]/18};for(var r of Object.keys(Ta))n[r]=Ta[r][t]}return to[t]}(this.size),this._fontMetrics}getColor(){return this.phantom?`transparent`:this.color}};xl.BASESIZE=6;var Sl=e=>new xl({style:e.displayMode?P.DISPLAY:P.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness,strict:e.strict}),Cl=function(e,t){if(t.displayMode){var n=[`katex-display`];t.leqno&&n.push(`leqno`),t.fleqn&&n.push(`fleqn`),e=U(n,[e])}return e},wl=function(e,t,n){var r=Sl(n),i;return n.output===`mathml`?_l(e,t,r,n.displayMode,!0):(i=n.output===`html`?U([`katex`],[il(e,r)]):U([`katex`],[_l(e,t,r,n.displayMode,!1),il(e,r)]),Cl(i,n))},Tl=function(e,t){return Cl(U([`katex`],[il(e,Sl(t))]),t)},El={widehat:`^`,widecheck:`ˇ`,widetilde:`~`,utilde:`~`,overleftarrow:`←`,underleftarrow:`←`,xleftarrow:`←`,overrightarrow:`→`,underrightarrow:`→`,xrightarrow:`→`,underbrace:`⏟`,overbrace:`⏞`,underbracket:`⎵`,overbracket:`⎴`,overgroup:`⏠`,undergroup:`⏡`,overleftrightarrow:`↔`,underleftrightarrow:`↔`,xleftrightarrow:`↔`,Overrightarrow:`⇒`,xRightarrow:`⇒`,overleftharpoon:`↼`,xleftharpoonup:`↼`,overrightharpoon:`⇀`,xrightharpoonup:`⇀`,xLeftarrow:`⇐`,xLeftrightarrow:`⇔`,xhookleftarrow:`↩`,xhookrightarrow:`↪`,xmapsto:`↦`,xrightharpoondown:`⇁`,xleftharpoondown:`↽`,xrightleftharpoons:`⇌`,xleftrightharpoons:`⇋`,xtwoheadleftarrow:`↞`,xtwoheadrightarrow:`↠`,xlongequal:`=`,xtofrom:`⇄`,xrightleftarrows:`⇄`,xrightequilibrium:`⇌`,xleftequilibrium:`⇋`,"\\cdrightarrow":`→`,"\\cdleftarrow":`←`,"\\cdlongequal":`=`},eu=function(e){var t=new K(`mo`,[new ol(El[e.replace(/^\\/,``)])]);return t.setAttribute(`stretchy`,`true`),t},tu={overrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],overleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],underrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],underleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],xrightarrow:[[`rightarrow`],1.469,522,`xMaxYMin`],"\\cdrightarrow":[[`rightarrow`],3,522,`xMaxYMin`],xleftarrow:[[`leftarrow`],1.469,522,`xMinYMin`],"\\cdleftarrow":[[`leftarrow`],3,522,`xMinYMin`],Overrightarrow:[[`doublerightarrow`],.888,560,`xMaxYMin`],xRightarrow:[[`doublerightarrow`],1.526,560,`xMaxYMin`],xLeftarrow:[[`doubleleftarrow`],1.526,560,`xMinYMin`],overleftharpoon:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoonup:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoondown:[[`leftharpoondown`],.888,522,`xMinYMin`],overrightharpoon:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoonup:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoondown:[[`rightharpoondown`],.888,522,`xMaxYMin`],xlongequal:[[`longequal`],.888,334,`xMinYMin`],"\\cdlongequal":[[`longequal`],3,334,`xMinYMin`],xtwoheadleftarrow:[[`twoheadleftarrow`],.888,334,`xMinYMin`],xtwoheadrightarrow:[[`twoheadrightarrow`],.888,334,`xMaxYMin`],overleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],overbrace:[[`leftbrace`,`midbrace`,`rightbrace`],1.6,548],underbrace:[[`leftbraceunder`,`midbraceunder`,`rightbraceunder`],1.6,548],underleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],xleftrightarrow:[[`leftarrow`,`rightarrow`],1.75,522],xLeftrightarrow:[[`doubleleftarrow`,`doublerightarrow`],1.75,560],xrightleftharpoons:[[`leftharpoondownplus`,`rightharpoonplus`],1.75,716],xleftrightharpoons:[[`leftharpoonplus`,`rightharpoondownplus`],1.75,716],xhookleftarrow:[[`leftarrow`,`righthook`],1.08,522],xhookrightarrow:[[`lefthook`,`rightarrow`],1.08,522],overlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],underlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],overbracket:[[`leftbracketover`,`rightbracketover`],1.6,440],underbracket:[[`leftbracketunder`,`rightbracketunder`],1.6,410],overgroup:[[`leftgroup`,`rightgroup`],.888,342],undergroup:[[`leftgroupunder`,`rightgroupunder`],.888,342],xmapsto:[[`leftmapsto`,`rightarrow`],1.5,522],xtofrom:[[`leftToFrom`,`rightToFrom`],1.75,528],xrightleftarrows:[[`baraboveleftarrow`,`rightarrowabovebar`],1.75,901],xrightequilibrium:[[`baraboveshortleftharpoon`,`rightharpoonaboveshortbar`],1.75,716],xleftequilibrium:[[`shortbaraboveleftharpoon`,`shortrightharpoonabovebar`],1.75,716]},nu=new Set([`widehat`,`widecheck`,`widetilde`,`utilde`]),ru=function(e,t){var n=function(){var n=4e5,r=e.label.slice(1);if(nu.has(r)&&`base`in e){var i=e.base.type===`ordgroup`?e.base.body.length:1,a,o,s;if(i>5)r===`widehat`||r===`widecheck`?(a=420,n=2364,s=.42,o=r+`4`):(a=312,n=2340,s=.34,o=`tilde4`);else{var c=[1,1,2,2,3,3][i];r===`widehat`||r===`widecheck`?(n=[0,1062,2364,2364,2364][c],a=[0,239,300,360,420][c],s=[0,.24,.3,.3,.36,.42][c],o=r+c):(n=[0,600,1033,2339,2340][c],a=[0,260,286,306,312][c],s=[0,.26,.286,.3,.306,.34][c],o=`tilde`+c)}return{span:ws([],[new xa([new Sa(o)],{width:`100%`,height:F(s),viewBox:`0 0 `+n+` `+a,preserveAspectRatio:`none`})],t),minWidth:0,height:s}}var l=[],u=tu[r];if(!u)throw Error(`No SVG data for "`+r+`".`);var d=u[0],f=u[1],p=u[2],m=p/1e3,h=d.length,g,_;if(h===1){if(u.length!==4)throw Error(`Expected 4-tuple for single-path SVG data "`+r+`".`);g=[`hide-tail`],_=[u[3]]}else if(h===2)g=[`halfarrow-left`,`halfarrow-right`],_=[`xMinYMin`,`xMaxYMin`];else if(h===3)g=[`brace-left`,`brace-center`,`brace-right`],_=[`xMinYMin`,`xMidYMin`,`xMaxYMin`];else throw Error(`Correct katexImagesData or update code here to support
                    `+h+` children.`);for(var v=0;v<h;v++){var y=new xa([new Sa(d[v])],{width:`400em`,height:F(m),viewBox:`0 0 `+n+` `+p,preserveAspectRatio:_[v]+` slice`}),b=ws([g[v]],[y],t);if(h===1)return{span:b,minWidth:f,height:m};b.style.height=F(m),l.push(b)}return{span:U([`katex-stretchy`],l,t),minWidth:f,height:m}}(),r=n.span,i=n.minWidth,a=n.height;return r.height=a,r.style.height=F(a),i>0&&(r.style.minWidth=F(i)),r},iu=function(e,t,n,r,i){var a,o=e.height+e.depth+n+r;if(/fbox|color|angl/.test(t)){if(a=U([`katex-stretchy`,t],[],i),t===`fbox`){var s=i.color&&i.getColor();s&&(a.style.borderColor=s)}}else{var c=[];/^[bx]cancel$/.test(t)&&c.push(new Ca({x1:`0`,y1:`0`,x2:`100%`,y2:`100%`,"stroke-width":`0.046em`})),/^x?cancel$/.test(t)&&c.push(new Ca({x1:`0`,y1:`100%`,x2:`100%`,y2:`0`,"stroke-width":`0.046em`})),a=ws([],[new xa(c,{width:`100%`,height:F(o)})],i)}return a.height=o,a.style.height=F(o),a},au=[`bin`,`close`,`inner`,`open`,`punct`,`rel`],ou=[`accent-token`,`mathord`,`op-token`,`spacing`,`textord`],su=new Set(au),cu=new Set(ou);function J(e,t){if(!e||e.type!==t)throw Error(`Expected node of type `+t+`, but got `+(e?`node of type `+e.type:String(e)));return e}function lu(e){var t=uu(e);if(!t)throw Error(`Expected node of symbol group type, but got `+(e?`node of type `+e.type:String(e)));return t}function uu(e){return e.type===`atom`||cu.has(e.type)?e:null}function du(e,t,n){var r=``;for(var i of e.body)if(i.type===`textord`)r+=i.text;else if(n&&i.type===`spacing`&&i.text===` `)r+=` `;else throw new N(t,e);return r}var fu=e=>{if(e instanceof ba)return e;if((e instanceof ga||e instanceof _a||e instanceof aa)&&e.children.length===1)return fu(e.children[0])},pu=(e,t)=>{var n,r,i;e&&e.type===`supsub`?(r=J(e.base,`accent`),n=r.base,e.base=n,i=function(e){if(e instanceof ga)return e;throw Error(`Expected span<HtmlDomNode> but got `+String(e)+`.`)}(nl(e,t)),e.base=r):(r=J(e,`accent`),n=r.base);var a=nl(n,t.havingCrampedStyle()),o=r.isShifty&&ri(n),s=0;o&&(s=fu(a)?.skew??0);var c=r.label===`\\c`,l=c?a.height+a.depth:Math.min(a.height,t.fontMetrics().xHeight),u;if(r.isStretchy)u=ru(r,t),u=W({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`elem`,elem:u,wrapperClasses:[`svg-align`],wrapperStyle:s>0?{width:`calc(100% - `+F(2*s)+`)`,marginLeft:F(2*s)}:void 0}]});else{var d,f;r.label===`\\vec`?(d=sc(`vec`,t),f=oc.vec[1]):(d=bs({type:`textord`,mode:r.mode,text:r.label},t),d=function(e){if(e instanceof ba)return e;throw Error(`Expected symbolNode but got `+String(e)+`.`)}(d),d.italic=0,f=d.width,c&&(l+=d.depth)),u=U([`accent-body`],[d]);var p=r.label===`\\textcircled`;p&&(u.classes.push(`accent-full`),l=a.height);var m=s;p||(m-=f/2),u.style.left=F(m),r.label===`\\textcircled`&&(u.style.top=`.2em`),u=W({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:-l},{type:`elem`,elem:u}]})}var h=U([`mord`,`katex-accent`],[u],t);return i?(i.children[0]=h,i.height=Math.max(h.height,i.height),i.classes[0]=`mord`,i):h},mu=(e,t)=>{var n=e.isStretchy?eu(e.label):new K(`mo`,[ul(e.label,e.mode)]),r=new K(`mover`,[q(e.base,t),n]);return r.setAttribute(`accent`,`true`),r},hu=new RegExp([`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`].map(e=>`\\`+e).join(`|`));G({type:`accent`,names:[`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`,`\\widecheck`,`\\widehat`,`\\widetilde`,`\\overrightarrow`,`\\overleftarrow`,`\\Overrightarrow`,`\\overleftrightarrow`,`\\overgroup`,`\\overlinesegment`,`\\overleftharpoon`,`\\overrightharpoon`],numArgs:1,handler:(e,t)=>{var n=_c(t[0]),r=!hu.test(e.funcName),i=!r||e.funcName===`\\widehat`||e.funcName===`\\widetilde`||e.funcName===`\\widecheck`;return{type:`accent`,mode:e.parser.mode,label:e.funcName,isStretchy:r,isShifty:i,base:n}},htmlBuilder:pu,mathmlBuilder:mu}),G({type:`accent`,names:[`\\'`,"\\`",`\\^`,`\\~`,`\\=`,`\\u`,`\\.`,`\\"`,`\\c`,`\\r`,`\\H`,`\\v`,`\\textcircled`],numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`primitive`],handler:(e,t)=>{var n=t[0],r=e.parser.mode;return r===`math`&&(gs({strict:e.parser.settings.strict,errorCode:`mathVsTextAccents`,errorMsg:`LaTeX's accent `+e.funcName+` works only in text mode`,report:!0}),r=`text`),{type:`accent`,mode:r,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}}}),G({type:`accentUnder`,names:[`\\underleftarrow`,`\\underrightarrow`,`\\underleftrightarrow`,`\\undergroup`,`\\underlinesegment`,`\\utilde`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`accentUnder`,mode:n.mode,label:r,base:i}},htmlBuilder:(e,t)=>{var n=nl(e.base,t),r=ru(e,t),i=e.label===`\\utilde`?.12:0;return U([`mord`,`accentunder`],[W({positionType:`top`,positionData:n.height,children:[{type:`elem`,elem:r,wrapperClasses:[`svg-align`]},{type:`kern`,size:i},{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=eu(e.label),r=new K(`munder`,[q(e.base,t),n]);return r.setAttribute(`accentunder`,`true`),r}});var gu=e=>{var t=new K(`mpadded`,e?[e]:[]);return t.setAttribute(`width`,`+0.6em`),t.setAttribute(`lspace`,`0.3em`),t};G({type:`xArrow`,names:[`\\xleftarrow`,`\\xrightarrow`,`\\xLeftarrow`,`\\xRightarrow`,`\\xleftrightarrow`,`\\xLeftrightarrow`,`\\xhookleftarrow`,`\\xhookrightarrow`,`\\xmapsto`,`\\xrightharpoondown`,`\\xrightharpoonup`,`\\xleftharpoondown`,`\\xleftharpoonup`,`\\xrightleftharpoons`,`\\xleftrightharpoons`,`\\xlongequal`,`\\xtwoheadrightarrow`,`\\xtwoheadleftarrow`,`\\xtofrom`,`\\xrightleftarrows`,`\\xrightequilibrium`,`\\xleftequilibrium`,`\\\\cdrightarrow`,`\\\\cdleftarrow`,`\\\\cdlongequal`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=e.funcName;return{type:`xArrow`,mode:r.mode,label:i,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,r=t.havingStyle(n.sup()),i=tc(nl(e.body,r,t),t),a=e.label.slice(0,2)===`\\x`?`x`:`cd`;i.classes.push(a+`-arrow-pad`);var o;e.below&&(r=t.havingStyle(n.sub()),(o=tc(nl(e.below,r,t),t)).classes.push(a+`-arrow-pad`));var s=ru(e,t),c=-t.fontMetrics().axisHeight+.5*s.height,l=-t.fontMetrics().axisHeight-.5*s.height-.111;(i.depth>.25||e.label===`\\xleftequilibrium`)&&(l-=i.depth);var u;if(o){var d=-t.fontMetrics().axisHeight+o.height+.5*s.height+.111;u=W({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]},{type:`elem`,elem:o,shift:d}]})}else u=W({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]}]});return U([`mrel`,`x-arrow`],[u],t)},mathmlBuilder(e,t){var n=eu(e.label);n.setAttribute(`minsize`,e.label.charAt(0)===`x`?`1.75em`:`3.0em`);var r;if(e.body){var i=gu(q(e.body,t));r=e.below?new K(`munderover`,[n,gu(q(e.below,t)),i]):new K(`mover`,[n,i])}else e.below?r=new K(`munder`,[n,gu(q(e.below,t))]):(r=gu(),r=new K(`mover`,[n,r]));return r}}),G({type:`mclass`,names:[`\\mathord`,`\\mathbin`,`\\mathrel`,`\\mathopen`,`\\mathclose`,`\\mathpunct`,`\\mathinner`],numArgs:1,primitive:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`mclass`,mode:n.mode,mclass:`m`+r.slice(5),body:vc(i),isCharacterBox:ri(i)}},htmlBuilder:function(e,t){var n=Cc(e.body,t,!0);return U([e.mclass],n,t)},mathmlBuilder:function(e,t){var n,r=hl(e.body,t);return e.mclass===`minner`?n=new K(`mpadded`,r):e.mclass===`mord`?e.isCharacterBox?(n=r[0],n.type=`mi`):n=new K(`mi`,r):(e.isCharacterBox?(n=r[0],n.type=`mo`):n=new K(`mo`,r),e.mclass===`mbin`?(n.attributes.lspace=`0.22em`,n.attributes.rspace=`0.22em`):e.mclass===`mpunct`?(n.attributes.lspace=`0em`,n.attributes.rspace=`0.17em`):(e.mclass===`mopen`||e.mclass===`mclose`)&&(n.attributes.lspace=`0em`,n.attributes.rspace=`0em`)),n}});var _u=e=>{var t=e.type===`ordgroup`&&e.body.length?e.body[0]:e;return t.type===`atom`&&(t.family===`bin`||t.family===`rel`)?`m`+t.family:`mord`};G({type:`mclass`,names:[`\\@binrel`],numArgs:2,handler(e,t){return{type:`mclass`,mode:e.parser.mode,mclass:_u(t[0]),body:vc(t[1]),isCharacterBox:ri(t[1])}}}),G({type:`mclass`,names:[`\\stackrel`,`\\overset`,`\\underset`],numArgs:2,handler(e,t){var n=e.parser,r=e.funcName,i=t[1],a=t[0],o=r===`\\stackrel`?`mrel`:_u(i),s={type:`op`,mode:i.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:r!==`\\stackrel`,body:vc(i)},c=r===`\\underset`?{type:`supsub`,mode:a.mode,base:s,sub:a}:{type:`supsub`,mode:a.mode,base:s,sup:a};return{type:`mclass`,mode:n.mode,mclass:o,body:[c],isCharacterBox:ri(c)}}}),G({type:`pmb`,names:[`\\pmb`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`pmb`,mode:e.parser.mode,mclass:_u(t[0]),body:vc(t[0])}},htmlBuilder(e,t){var n=Cc(e.body,t,!0),r=U([e.mclass],n,t);return r.style.textShadow=`0.02em 0.01em 0.04px`,r},mathmlBuilder(e,t){var n=new K(`mstyle`,hl(e.body,t));return n.setAttribute(`style`,`text-shadow: 0.02em 0.01em 0.04px`),n}});var vu={">":`\\\\cdrightarrow`,"<":`\\\\cdleftarrow`,"=":`\\\\cdlongequal`,A:`\\uparrow`,V:`\\downarrow`,"|":`\\Vert`,".":`no arrow`},yu=()=>({type:`styling`,body:[],mode:`math`,style:`display`,resetFont:!0}),bu=e=>e.type===`textord`&&e.text===`@`,xu=(e,t)=>(e.type===`mathord`||e.type===`atom`)&&e.text===t;function Su(e,t,n){var r=vu[e];switch(r){case`\\\\cdrightarrow`:case`\\\\cdleftarrow`:return n.callFunction(r,[t[0]],[t[1]]);case`\\uparrow`:case`\\downarrow`:var i=n.callFunction(`\\\\cdleft`,[t[0]],[]),a={type:`atom`,text:r,mode:`math`,family:`rel`},o={type:`ordgroup`,mode:`math`,body:[i,n.callFunction(`\\Big`,[a],[]),n.callFunction(`\\\\cdright`,[t[1]],[])]};return n.callFunction(`\\\\cdparent`,[o],[]);case`\\\\cdlongequal`:return n.callFunction(`\\\\cdlongequal`,[],[]);case`\\Vert`:return n.callFunction(`\\Big`,[{type:`textord`,text:`\\Vert`,mode:`math`}],[]);default:return{type:`textord`,text:` `,mode:`math`}}}G({type:`cdlabel`,names:[`\\\\cdleft`,`\\\\cdright`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`cdlabel`,mode:n.mode,side:r.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),r=tc(nl(e.label,n,t),t);return r.classes.push(`cd-label-`+e.side),r.style.bottom=F(.8-r.depth),r.height=0,r.depth=0,r},mathmlBuilder(e,t){var n=new K(`mrow`,[q(e.label,t)]);return(n=new K(`mpadded`,[n])).setAttribute(`width`,`0`),e.side===`left`&&n.setAttribute(`lspace`,`-1width`),n.setAttribute(`voffset`,`0.7em`),(n=new K(`mstyle`,[n])).setAttribute(`displaystyle`,`false`),n.setAttribute(`scriptlevel`,`1`),n}}),G({type:`cdlabelparent`,names:[`\\\\cdparent`],numArgs:1,handler(e,t){return{type:`cdlabelparent`,mode:e.parser.mode,fragment:t[0]}},htmlBuilder(e,t){var n=tc(nl(e.fragment,t),t);return n.classes.push(`cd-vert-arrow`),n},mathmlBuilder(e,t){return new K(`mrow`,[q(e.fragment,t)])}}),G({type:`textord`,names:[`\\@char`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=du(J(t[0],`ordgroup`),`\\@char has non-numeric argument`),i=parseInt(r),a;if(isNaN(i))throw new N(`\\@char has non-numeric argument `+r);if(i<0||i>1114111)throw new N(`\\@char with invalid code point `+r);return i<=65535?a=String.fromCharCode(i):(i-=65536,a=String.fromCharCode((i>>10)+55296,(i&1023)+56320)),{type:`textord`,mode:n.mode,text:a}}}),G({type:`color`,names:[`\\textcolor`],numArgs:2,allowedInText:!0,argTypes:[`color`,`original`],handler(e,t){var n=e.parser,r=J(t[0],`color-token`).color,i=t[1];return{type:`color`,mode:n.mode,color:r,body:vc(i)}},htmlBuilder:(e,t)=>ec(Cc(e.body,t.withColor(e.color),!1)),mathmlBuilder:(e,t)=>{var n=new K(`mstyle`,hl(e.body,t.withColor(e.color)));return n.setAttribute(`mathcolor`,e.color),n}}),G({type:`color`,names:[`\\color`],numArgs:1,allowedInText:!0,argTypes:[`color`],handler(e,t){var n=e.parser,r=e.breakOnTokenText,i=J(t[0],`color-token`).color;n.gullet.macros.set(`\\current@color`,i);var a=n.parseExpression(!0,r);return{type:`color`,mode:n.mode,color:i,body:a}}}),G({type:`cr`,names:[`\\\\`],numArgs:0,numOptionalArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=t.gullet.future().text===`[`?t.parseSizeGroup(!0):null,r=!t.settings.displayMode||!gs({strict:t.settings.strict,errorCode:`newLineInDisplayMode`,errorMsg:`In LaTeX, \\\\ or \\newline does nothing in display mode`,report:!1});return{type:`cr`,mode:t.mode,newLine:r,size:n&&J(n,`size`).value}},htmlBuilder(e,t){var n=U([`mspace`],[],t);return e.newLine&&(n.classes.push(`katex-newline`),e.size&&(n.style.marginTop=F(la(e.size,t)))),n},mathmlBuilder(e,t){var n=new K(`mspace`);return e.newLine&&(n.setAttribute(`linebreak`,`newline`),e.size&&n.setAttribute(`height`,F(la(e.size,t)))),n}});var Cu={"\\global":`\\global`,"\\long":`\\\\globallong`,"\\\\globallong":`\\\\globallong`,"\\def":`\\gdef`,"\\gdef":`\\gdef`,"\\edef":`\\xdef`,"\\xdef":`\\xdef`,"\\let":`\\\\globallet`,"\\futurelet":`\\\\globalfuture`},wu=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new N(`Expected a control sequence`,e);return t},Tu=e=>{var t=e.gullet.popToken();return t.text===`=`&&(t=e.gullet.popToken()).text===` `&&(t=e.gullet.popToken()),t},Eu=(e,t,n,r)=>{var i=e.gullet.macros.get(n.text);i??=(n.noexpand=!0,{tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,i,r)};G({type:`internal`,names:[`\\global`,`\\long`,`\\\\globallong`],numArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=e.funcName;t.consumeSpaces();var r=t.fetch();if(Cu[r.text])return(n===`\\global`||n===`\\\\globallong`)&&(r.text=Cu[r.text]),J(t.parseFunction(),`internal`);throw new N(`Invalid token after macro prefix`,r)}}),G({type:`internal`,names:[`\\def`,`\\gdef`,`\\edef`,`\\xdef`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=t.gullet.popToken(),i=r.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(i))throw new N(`Expected a control sequence`,r);for(var a=0,o,s=[[]];t.gullet.future().text!==`{`;)if((r=t.gullet.popToken()).text===`#`){if(t.gullet.future().text===`{`){o=t.gullet.future(),s[a].push(`{`);break}if(r=t.gullet.popToken(),!/^[1-9]$/.test(r.text))throw new N(`Invalid argument number "`+r.text+`"`);if(parseInt(r.text)!==a+1)throw new N(`Argument number "`+r.text+`" out of order`);a++,s.push([])}else if(r.text===`EOF`)throw new N(`Expected a macro definition`);else s[a].push(r.text);var c=t.gullet.consumeArg().tokens;return o&&c.unshift(o),(n===`\\edef`||n===`\\xdef`)&&(c=t.gullet.expandTokens(c)).reverse(),t.gullet.macros.set(i,{tokens:c,numArgs:a,delimiters:s},n===Cu[n]),{type:`internal`,mode:t.mode}}}),G({type:`internal`,names:[`\\let`,`\\\\globallet`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=wu(t.gullet.popToken());return t.gullet.consumeSpaces(),Eu(t,r,Tu(t),n===`\\\\globallet`),{type:`internal`,mode:t.mode}}}),G({type:`internal`,names:[`\\futurelet`,`\\\\globalfuture`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=wu(t.gullet.popToken()),i=t.gullet.popToken(),a=t.gullet.popToken();return Eu(t,r,a,n===`\\\\globalfuture`),t.gullet.pushToken(a),t.gullet.pushToken(i),{type:`internal`,mode:t.mode}}});var ed=function(e,t,n){var r=eo(no.math[e]&&no.math[e].replace||e,t,n);if(!r)throw Error(`Unsupported symbol `+e+` and font size `+t+`.`);return r},td=function(e,t,n,r){var i=n.havingBaseStyle(t),a=U(r.concat(i.sizingClasses(n)),[e],n),o=i.sizeMultiplier/n.sizeMultiplier;return a.height*=o,a.depth*=o,a.maxFontSize=i.sizeMultiplier,a},nd=function(e,t,n){var r=t.havingBaseStyle(n),i=(1-t.sizeMultiplier/r.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push(`delimcenter`),e.style.top=F(i),e.height-=i,e.depth+=i},rd=function(e,t,n,r,i,a){var o=td(vs(e,`Main-Regular`,i,r),t,r,a);return n&&nd(o,r,t),o},id=function(e,t,n,r,i,a){var o=vs(e,`Size`+t+`-Regular`,i,r),s=td(U([`delimsizing`,`size`+t],[o],r),P.TEXT,r,a);return n&&nd(s,r,P.TEXT),s},ad=function(e,t,n,r){return{type:`elem`,elem:U([`delimsizinginner`,t===`Size1-Regular`?`delim-size1`:`delim-size4`],[U([],[vs(e,t,n,r)])])}},od=function(e,t,n){var r=wa[`Size4-Regular`][e.charCodeAt(0)]?wa[`Size4-Regular`][e.charCodeAt(0)][4]:wa[`Size1-Regular`][e.charCodeAt(0)][4],i=ws([],[new xa([new Sa(`inner`,na(e,Math.round(1e3*t)))],{width:F(r),height:F(t),style:`width:`+F(r),viewBox:`0 0 `+1e3*r+` `+Math.round(1e3*t),preserveAspectRatio:`xMinYMin`})],n);return i.height=t,i.style.height=F(t),i.style.width=F(r),{type:`elem`,elem:i}},sd=.008,cd={type:`kern`,size:-1*sd},ld=new Set([`|`,`\\lvert`,`\\rvert`,`\\vert`]),ud=new Set([`\\|`,`\\lVert`,`\\rVert`,`\\Vert`]),dd=function(e,t,n,r,i,a){var o,s,c,l,u=``,d=0;o=c=l=e,s=null;var f=`Size1-Regular`;e===`\\uparrow`?c=l=`⏐`:e===`\\Uparrow`?c=l=`‖`:e===`\\downarrow`?o=c=`⏐`:e===`\\Downarrow`?o=c=`‖`:e===`\\updownarrow`?(o=`\\uparrow`,c=`⏐`,l=`\\downarrow`):e===`\\Updownarrow`?(o=`\\Uparrow`,c=`‖`,l=`\\Downarrow`):ld.has(e)?(c=`∣`,u=`vert`,d=333):ud.has(e)?(c=`∥`,u=`doublevert`,d=556):e===`[`||e===`\\lbrack`?(o=`⎡`,c=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lbrack`,d=667):e===`]`||e===`\\rbrack`?(o=`⎤`,c=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rbrack`,d=667):e===`\\lfloor`||e===`⌊`?(c=o=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lfloor`,d=667):e===`\\lceil`||e===`⌈`?(o=`⎡`,c=l=`⎢`,f=`Size4-Regular`,u=`lceil`,d=667):e===`\\rfloor`||e===`⌋`?(c=o=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rfloor`,d=667):e===`\\rceil`||e===`⌉`?(o=`⎤`,c=l=`⎥`,f=`Size4-Regular`,u=`rceil`,d=667):e===`(`||e===`\\lparen`?(o=`⎛`,c=`⎜`,l=`⎝`,f=`Size4-Regular`,u=`lparen`,d=875):e===`)`||e===`\\rparen`?(o=`⎞`,c=`⎟`,l=`⎠`,f=`Size4-Regular`,u=`rparen`,d=875):e===`\\{`||e===`\\lbrace`?(o=`⎧`,s=`⎨`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\}`||e===`\\rbrace`?(o=`⎫`,s=`⎬`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lgroup`||e===`⟮`?(o=`⎧`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\rgroup`||e===`⟯`?(o=`⎫`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lmoustache`||e===`⎰`?(o=`⎧`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):(e===`\\rmoustache`||e===`⎱`)&&(o=`⎫`,l=`⎩`,c=`⎪`,f=`Size4-Regular`);var p=ed(o,f,i),m=p.height+p.depth,h=ed(c,f,i),g=h.height+h.depth,_=ed(l,f,i),v=_.height+_.depth,y=0,b=1;if(s!==null){var x=ed(s,f,i);y=x.height+x.depth,b=2}var S=m+v+y,C=S+Math.max(0,Math.ceil((t-S)/(b*g)))*b*g,w=r.fontMetrics().axisHeight;n&&(w*=r.sizeMultiplier);var T=C/2-w,ee=[];if(u.length>0){var te=C-m-v,ne=Math.round(C*1e3),re=ia(u,Math.round(te*1e3)),E=new Sa(u,re),D=F(d/1e3),ie=F(ne/1e3),O=ws([],[new xa([E],{width:D,height:ie,viewBox:`0 0 `+d+` `+ne})],r);O.height=ne/1e3,O.style.width=D,O.style.height=ie,ee.push({type:`elem`,elem:O})}else{if(ee.push(ad(l,f,i,r)),ee.push(cd),s===null){var ae=C-m-v+2*sd;ee.push(od(c,ae,r))}else{var oe=(C-m-v-y)/2+2*sd;ee.push(od(c,oe,r)),ee.push(cd),ee.push(ad(s,f,i,r)),ee.push(cd),ee.push(od(c,oe,r))}ee.push(cd),ee.push(ad(o,f,i,r))}var se=r.havingBaseStyle(P.TEXT);return td(U([`delimsizing`,`mult`],[W({positionType:`bottom`,positionData:T,children:ee})],se),P.TEXT,r,a)},fd=80,pd=.08,md=function(e,t,n,r,i){return ws([`hide-tail`],[new xa([new Sa(e,ta(e,r,n))],{width:`400em`,height:F(t),viewBox:`0 0 400000 `+n,preserveAspectRatio:`xMinYMin slice`})],i)},hd=function(e,t){var n=t.havingBaseSizing(),r=Td(`\\surd`,e*n.sizeMultiplier,Cd,n),i=n.sizeMultiplier,a=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),o,s,c,l,u;return r.type===`small`?(l=1e3+1e3*a+fd,e<1?i=1:e<1.4&&(i=.7),s=(1+a+pd)/i,c=(1+a)/i,o=md(`sqrtMain`,s,l,a,t),o.style.minWidth=`0.853em`,u=.833/i):r.type===`large`?(l=(1e3+fd)*yd[r.size],c=(yd[r.size]+a)/i,s=(yd[r.size]+a+pd)/i,o=md(`sqrtSize`+r.size,s,l,a,t),o.style.minWidth=`1.02em`,u=1/i):(s=e+a+pd,c=e+a,l=Math.floor(1e3*e+a)+fd,o=md(`sqrtTall`,s,l,a,t),o.style.minWidth=`0.742em`,u=1.056),o.height=c,o.style.height=F(s),{span:o,advanceWidth:u,ruleWidth:(t.fontMetrics().sqrtRuleThickness+a)*i}},gd=new Set([`(`,`\\lparen`,`)`,`\\rparen`,`[`,`\\lbrack`,`]`,`\\rbrack`,`\\{`,`\\lbrace`,`\\}`,`\\rbrace`,`\\lfloor`,`\\rfloor`,`⌊`,`⌋`,`\\lceil`,`\\rceil`,`⌈`,`⌉`,`\\surd`]),_d=new Set([`\\uparrow`,`\\downarrow`,`\\updownarrow`,`\\Uparrow`,`\\Downarrow`,`\\Updownarrow`,`|`,`\\|`,`\\vert`,`\\Vert`,`\\lvert`,`\\rvert`,`\\lVert`,`\\rVert`,`\\lgroup`,`\\rgroup`,`⟮`,`⟯`,`\\lmoustache`,`\\rmoustache`,`⎰`,`⎱`]),vd=new Set([`<`,`>`,`\\langle`,`\\rangle`,`/`,`\\backslash`,`\\lt`,`\\gt`]),yd=[0,1.2,1.8,2.4,3],bd=function(e,t,n,r,i){if(e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`),gd.has(e)||vd.has(e))return id(e,t,!1,n,r,i);if(_d.has(e))return dd(e,yd[t],!1,n,r,i);throw new N(`Illegal delimiter: '`+e+`'`)},xd=[{type:`small`,style:P.SCRIPTSCRIPT},{type:`small`,style:P.SCRIPT},{type:`small`,style:P.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4}],Sd=[{type:`small`,style:P.SCRIPTSCRIPT},{type:`small`,style:P.SCRIPT},{type:`small`,style:P.TEXT},{type:`stack`}],Cd=[{type:`small`,style:P.SCRIPTSCRIPT},{type:`small`,style:P.SCRIPT},{type:`small`,style:P.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4},{type:`stack`}],wd=function(e){if(e.type===`small`)return`Main-Regular`;if(e.type===`large`)return`Size`+e.size+`-Regular`;if(e.type===`stack`)return`Size4-Regular`;var t=e.type;throw Error(`Add support for delim type '`+t+`' here.`)},Td=function(e,t,n,r){for(var i=Math.min(2,3-r.style.size);i<n.length;i++){var a=n[i];if(a.type===`stack`)break;var o=ed(e,wd(a),`math`),s=o.height+o.depth;if(a.type===`small`){var c=r.havingBaseStyle(a.style);s*=c.sizeMultiplier}if(s>t)return a}return n[n.length-1]},Ed=function(e,t,n,r,i,a){e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`);var o=vd.has(e)?xd:gd.has(e)?Cd:Sd,s=Td(e,t,o,r);return s.type===`small`?rd(e,s.style,n,r,i,a):s.type===`large`?id(e,s.size,n,r,i,a):dd(e,t,n,r,i,a)},ef=function(e,t,n,r,i,a){var o=r.fontMetrics().axisHeight*r.sizeMultiplier,s=5/r.fontMetrics().ptPerEm,c=Math.max(t-o,n+o);return Ed(e,Math.max(c/500*901,2*c-s),!0,r,i,a)},tf={"\\bigl":{mclass:`mopen`,size:1},"\\Bigl":{mclass:`mopen`,size:2},"\\biggl":{mclass:`mopen`,size:3},"\\Biggl":{mclass:`mopen`,size:4},"\\bigr":{mclass:`mclose`,size:1},"\\Bigr":{mclass:`mclose`,size:2},"\\biggr":{mclass:`mclose`,size:3},"\\Biggr":{mclass:`mclose`,size:4},"\\bigm":{mclass:`mrel`,size:1},"\\Bigm":{mclass:`mrel`,size:2},"\\biggm":{mclass:`mrel`,size:3},"\\Biggm":{mclass:`mrel`,size:4},"\\big":{mclass:`mord`,size:1},"\\Big":{mclass:`mord`,size:2},"\\bigg":{mclass:`mord`,size:3},"\\Bigg":{mclass:`mord`,size:4}},nf=new Set(`(,\\lparen,),\\rparen,[,\\lbrack,],\\rbrack,\\{,\\lbrace,\\},\\rbrace,\\lfloor,\\rfloor,⌊,⌋,\\lceil,\\rceil,⌈,⌉,<,>,\\langle,⟨,\\rangle,⟩,\\lt,\\gt,\\lvert,\\rvert,\\lVert,\\rVert,\\lgroup,\\rgroup,⟮,⟯,\\lmoustache,\\rmoustache,⎰,⎱,/,\\backslash,|,\\vert,\\|,\\Vert,\\uparrow,\\Uparrow,\\downarrow,\\Downarrow,\\updownarrow,\\Updownarrow,.`.split(`,`));function rf(e){return`isMiddle`in e}function af(e,t){var n=uu(e);if(n&&nf.has(n.text))return n;throw new N(n?`Invalid delimiter '`+n.text+`' after '`+t.funcName+`'`:`Invalid delimiter type '`+e.type+`'`,e)}function of(e){if(!e.body)throw Error(`Bug: The leftright ParseNode wasn't fully parsed.`)}G({type:`delimsizing`,names:[`\\bigl`,`\\Bigl`,`\\biggl`,`\\Biggl`,`\\bigr`,`\\Bigr`,`\\biggr`,`\\Biggr`,`\\bigm`,`\\Bigm`,`\\biggm`,`\\Biggm`,`\\big`,`\\Big`,`\\bigg`,`\\Bigg`],numArgs:1,argTypes:[`primitive`],handler:(e,t)=>{var n=af(_c(t[0]),e);return{type:`delimsizing`,mode:e.parser.mode,size:tf[e.funcName].size,mclass:tf[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim===`.`?U([e.mclass]):bd(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!==`.`&&t.push(ul(e.delim,e.mode));var n=new K(`mo`,t);e.mclass===`mopen`||e.mclass===`mclose`?n.setAttribute(`fence`,`true`):n.setAttribute(`fence`,`false`),n.setAttribute(`stretchy`,`true`);var r=F(yd[e.size]);return n.setAttribute(`minsize`,r),n.setAttribute(`maxsize`,r),n}}),G({type:`leftright-right`,names:[`\\right`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser.gullet.macros.get(`\\current@color`);if(n&&typeof n!=`string`)throw new N(`\\current@color set to non-string in \\right`);return{type:`leftright-right`,mode:e.parser.mode,delim:af(t[0],e).text,color:n}}}),G({type:`leftright`,names:[`\\left`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=af(t[0],e),r=e.parser;++r.leftrightDepth;var i=r.parseExpression(!1);--r.leftrightDepth,r.expect(`\\right`,!1);var a=J(r.parseFunction(),`leftright-right`);return{type:`leftright`,mode:r.mode,body:i,left:n.text,right:a.delim,rightColor:a.color}},htmlBuilder:(e,t)=>{of(e);for(var n=Cc(e.body,t,!0,[`mopen`,`mclose`]),r=0,i=0,a=!1,o=0;o<n.length;o++)rf(n[o])?a=!0:(r=Math.max(n[o].height,r),i=Math.max(n[o].depth,i));r*=t.sizeMultiplier,i*=t.sizeMultiplier;var s=e.left===`.`?tl(t,[`mopen`]):ef(e.left,r,i,t,e.mode,[`mopen`]);if(n.unshift(s),a)for(var c=1;c<n.length;c++){var l=n[c];if(rf(l)){var u=l.isMiddle;n[c]=ef(u.delim,r,i,u.options,e.mode,[])}}var d;if(e.right===`.`)d=tl(t,[`mclose`]);else{var f=e.rightColor?t.withColor(e.rightColor):t;d=ef(e.right,r,i,f,e.mode,[`mclose`])}return n.push(d),U([`minner`],n,t)},mathmlBuilder:(e,t)=>{of(e);var n=hl(e.body,t);if(e.left!==`.`){var r=new K(`mo`,[ul(e.left,e.mode)]);r.setAttribute(`fence`,`true`),n.unshift(r)}if(e.right!==`.`){var i=new K(`mo`,[ul(e.right,e.mode)]);i.setAttribute(`fence`,`true`),e.rightColor&&i.setAttribute(`mathcolor`,e.rightColor),n.push(i)}return dl(n)}}),G({type:`middle`,names:[`\\middle`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=af(t[0],e);if(!e.parser.leftrightDepth)throw new N(`\\middle without preceding \\left`,n);return{type:`middle`,mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;return e.delim===`.`?n=tl(t,[]):(n=bd(e.delim,1,t,e.mode,[]),n.isMiddle={delim:e.delim,options:t}),n},mathmlBuilder:(e,t)=>{var n=new K(`mo`,[e.delim===`\\vert`||e.delim===`|`?ul(`|`,`text`):ul(e.delim,e.mode)]);return n.setAttribute(`fence`,`true`),n.setAttribute(`lspace`,`0.05em`),n.setAttribute(`rspace`,`0.05em`),n}}),G({type:`enclose`,names:[`\\colorbox`],numArgs:2,allowedInText:!0,argTypes:[`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=J(t[0],`color-token`).color,o=t[1];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:a,body:o}},htmlBuilder:(e,t)=>{var n=tc(nl(e.body,t),t),r=e.label.slice(1),i=t.sizeMultiplier,a,o,s=ri(e.body);if(r===`sout`)a=U([`katex-stretchy`,`katex-sout`]),a.height=t.fontMetrics().defaultRuleThickness/i,o=-.5*t.fontMetrics().xHeight;else if(r===`phase`){var c=la({number:.6,unit:`pt`},t),l=la({number:.35,unit:`ex`},t),u=t.havingBaseSizing();i/=u.sizeMultiplier;var d=n.height+n.depth+c+l;n.style.paddingLeft=F(d/2+c);var f=Math.floor(1e3*d*i);a=ws([`hide-tail`],[new xa([new Sa(`phase`,Ei(f))],{width:`400em`,height:F(f/1e3),viewBox:`0 0 400000 `+f,preserveAspectRatio:`xMinYMin slice`})],t),a.style.height=F(d),o=n.depth+c+l}else{/cancel/.test(r)?s||n.classes.push(`cancel-pad`):r===`angl`?n.classes.push(`anglpad`):n.classes.push(`boxpad`);var p,m,h=0;/box/.test(r)?(h=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),m=p=t.fontMetrics().fboxsep+(r===`colorbox`?0:h)):r===`angl`?(h=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),p=4*h,m=Math.max(0,.25-n.depth)):m=p=s?.2:0,a=iu(n,r,p,m,t),/fbox|boxed|fcolorbox/.test(r)?(a.style.borderStyle=`solid`,a.style.borderWidth=F(h)):r===`angl`&&h!==.049&&(a.style.borderTopWidth=F(h),a.style.borderRightWidth=F(h)),o=n.depth+m,e.backgroundColor&&(a.style.backgroundColor=e.backgroundColor,e.borderColor&&(a.style.borderColor=e.borderColor))}var g;if(e.backgroundColor)g=W({positionType:`individualShift`,children:[{type:`elem`,elem:a,shift:o},{type:`elem`,elem:n,shift:0}]});else{var _=/cancel|phase/.test(r)?[`svg-align`]:[];g=W({positionType:`individualShift`,children:[{type:`elem`,elem:n,shift:0},{type:`elem`,elem:a,shift:o,wrapperClasses:_}]})}return/cancel/.test(r)&&(g.height=n.height,g.depth=n.depth),/cancel/.test(r)&&!s?U([`mord`,`cancel-lap`],[g],t):U([`mord`],[g],t)},mathmlBuilder:(e,t)=>{var n,r=new K(e.label.includes(`colorbox`)?`mpadded`:`menclose`,[q(e.body,t)]);switch(e.label){case`\\cancel`:r.setAttribute(`notation`,`updiagonalstrike`);break;case`\\bcancel`:r.setAttribute(`notation`,`downdiagonalstrike`);break;case`\\phase`:r.setAttribute(`notation`,`phasorangle`);break;case`\\sout`:r.setAttribute(`notation`,`horizontalstrike`);break;case`\\fbox`:r.setAttribute(`notation`,`box`);break;case`\\angl`:r.setAttribute(`notation`,`actuarial`);break;case`\\fcolorbox`:case`\\colorbox`:if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,r.setAttribute(`width`,`+`+2*n+`pt`),r.setAttribute(`height`,`+`+2*n+`pt`),r.setAttribute(`lspace`,n+`pt`),r.setAttribute(`voffset`,n+`pt`),e.label===`\\fcolorbox`){var i=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);r.setAttribute(`style`,`border: `+F(i)+` solid `+e.borderColor)}break;case`\\xcancel`:r.setAttribute(`notation`,`updiagonalstrike downdiagonalstrike`)}return e.backgroundColor&&r.setAttribute(`mathbackground`,e.backgroundColor),r}}),G({type:`enclose`,names:[`\\fcolorbox`],numArgs:3,allowedInText:!0,argTypes:[`color`,`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=J(t[0],`color-token`).color,o=J(t[1],`color-token`).color,s=t[2];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:o,borderColor:a,body:s}}}),G({type:`enclose`,names:[`\\fbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\fbox`,body:t[0]}}}),G({type:`enclose`,names:[`\\cancel`,`\\bcancel`,`\\xcancel`,`\\phase`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),G({type:`enclose`,names:[`\\sout`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName;n.mode===`math`&&gs({strict:n.settings.strict,errorCode:`mathVsSout`,errorMsg:`LaTeX's \\sout works only in text mode`,report:!0});var i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),G({type:`enclose`,names:[`\\angl`],numArgs:1,argTypes:[`hbox`],allowedInText:!1,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\angl`,body:t[0]}}});var sf={};function cf(e){for(var t=e.type,n=e.names,r=e.props,i=e.handler,a=e.htmlBuilder,o=e.mathmlBuilder,s={type:t,numArgs:r.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:i},c=0;c<n.length;++c)sf[n[c]]=s;a&&(mc[t]=a),o&&(hc[t]=o)}var lf={};function Y(e,t){lf[e]=t}var uf=class e{constructor(e,t,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=t,this.end=n}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new e(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},df=class e{constructor(e,t){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=t}range(t,n){return new e(n,uf.range(this,t))}};function ff(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n===`\\relax`&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n===`\\hline`||n===`\\hdashline`;)e.consume(),t.push(n===`\\hdashline`),e.consumeSpaces(),n=e.fetch().text;return t}var pf=e=>{if(!e.parser.settings.displayMode)throw new N(`{`+e.envName+`} can be used only in display mode.`)},mf=new Set([`gather`,`gather*`]);function hf(e){if(!e.includes(`ed`))return!e.includes(`*`)}function gf(e,t,n){var r=t.hskipBeforeAndAfter,i=t.addJot,a=t.cols,o=t.arraystretch,s=t.colSeparationType,c=t.autoTag,l=t.singleRow,u=t.emptySingleRow,d=t.maxNumCols,f=t.leqno;if(e.gullet.beginGroup(),l||e.gullet.macros.set(`\\cr`,`\\\\\\relax`),!o){var p=e.gullet.expandMacroAsText(`\\arraystretch`);if(p==null)o=1;else if(!(o=parseFloat(p))||o<0)throw new N(`Invalid \\arraystretch: `+p)}e.gullet.beginGroup();var m=[],h=[m],g=[],_=[],v=c==null?void 0:[];function y(){c&&e.gullet.macros.set(`\\@eqnsw`,`1`,!0)}function b(){v&&(e.gullet.macros.get(`\\df@tag`)?(v.push(e.subparse([new df(`\\df@tag`)])),e.gullet.macros.set(`\\df@tag`,void 0,!0)):v.push(!!c&&e.gullet.macros.get(`\\@eqnsw`)===`1`))}for(y(),_.push(ff(e));;){var x=e.parseExpression(!1,l?`\\end`:`\\\\`);e.gullet.endGroup(),e.gullet.beginGroup();var S={type:`ordgroup`,mode:e.mode,body:x};n&&(S={type:`styling`,mode:e.mode,style:n,resetFont:!0,body:[S]}),m.push(S);var C=e.fetch().text;if(C===`&`){if(d&&m.length===d){if(l||s)throw new N(`Too many tab characters: &`,e.nextToken);gs({strict:e.settings.strict,errorCode:`textEnv`,errorMsg:`Too few columns specified in the {array} column argument.`,report:!0})}e.consume()}else if(C===`\\end`){b(),m.length===1&&S.type===`styling`&&S.body.length===1&&S.body[0].type===`ordgroup`&&S.body[0].body.length===0&&(h.length>1||!u)&&!Array.isArray(v?.[v.length-1])&&!(c&&v?.[v.length-1]===!0)&&h.pop(),_.length<h.length+1&&_.push([]);break}else if(C===`\\\\`){e.consume();var w=void 0;e.gullet.future().text!==` `&&(w=e.parseSizeGroup(!0)),g.push(w?w.value:null),b(),_.push(ff(e)),m=[],h.push(m),y()}else throw new N(`Expected & or \\\\ or \\cr or \\end`,e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:e.mode,addJot:i,arraystretch:o,body:h,cols:a,rowGaps:g,hskipBeforeAndAfter:r,hLinesBeforeRow:_,colSeparationType:s,tags:v,leqno:f}}function _f(e){return e.slice(0,1)===`d`?`display`:`text`}var vf=function(e,t){var n,r,i=e.body.length,a=e.hLinesBeforeRow,o=0,s=Array(i),c=[],l=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),u=1/t.fontMetrics().ptPerEm,d=5*u;e.colSeparationType&&e.colSeparationType===`small`&&(d=.2778*(t.havingStyle(P.SCRIPT).sizeMultiplier/t.sizeMultiplier));var f=e.colSeparationType===`CD`?la({number:3,unit:`ex`},t):12*u,p=3*u,m=e.arraystretch*f,h=.7*m,g=.3*m,_=0;function v(e){for(var t=0;t<e.length;++t)t>0&&(_+=.25),c.push({pos:_,isDashed:e[t]})}for(v(a[0]),n=0;n<e.body.length;++n){var y=e.body[n],b=h,x=g;o<y.length&&(o=y.length);var S={cells:Array(y.length),height:0,depth:0,pos:0};for(r=0;r<y.length;++r){var C=nl(y[r],t);x<C.depth&&(x=C.depth),b<C.height&&(b=C.height),S.cells[r]=C}var w=e.rowGaps[n],T=0;w&&(T=la(w,t))>0&&(T+=g,x<T&&(x=T),T=0),e.addJot&&n<e.body.length-1&&(x+=p),S.height=b,S.depth=x,_+=b,S.pos=_,_+=x+T,s[n]=S,v(a[n+1])}var ee=_/2+t.fontMetrics().axisHeight,te=e.cols||[],ne=[],re,E,D=[];if(e.tags&&e.tags.some(e=>e))for(n=0;n<i;++n){var ie=s[n],O=ie.pos-ee,ae=e.tags[n],oe=void 0;oe=ae===!0?U([`eqn-num`],[],t):ae===!1?U([],[],t):U([],Cc(ae,t,!0),t),oe.depth=ie.depth,oe.height=ie.height,D.push({type:`elem`,elem:oe,shift:O})}for(E=r=0;r<o||E<te.length;++r,++E){for(var se=te[E],ce=!0;(le=se)?.type===`separator`;){var le;if(ce||(re=U([`arraycolsep`],[]),re.style.width=F(t.fontMetrics().doubleRuleSep),ne.push(re)),se.separator===`|`||se.separator===`:`){var ue=se.separator===`|`?`solid`:`dashed`,de=U([`vertical-separator`],[],t);de.style.height=F(_),de.style.borderRightWidth=F(l),de.style.borderRightStyle=ue,de.style.margin=`0 `+F(-l/2);var fe=_-ee;fe&&(de.style.verticalAlign=F(-fe)),ne.push(de)}else throw new N(`Invalid separator type: `+se.separator);E++,se=te[E],ce=!1}if(!(r>=o)){var pe=void 0;(r>0||e.hskipBeforeAndAfter)&&(pe=se?.pregap??d)!==0&&(re=U([`arraycolsep`],[]),re.style.width=F(pe),ne.push(re));var me=[];for(n=0;n<i;++n){var he=s[n],ge=he.cells[r];if(ge){var _e=he.pos-ee;ge.depth=he.depth,ge.height=he.height,me.push({type:`elem`,elem:ge,shift:_e})}}var ve=W({positionType:`individualShift`,children:me}),ye=U([`col-align-`+(se?.align||`c`)],[ve]);ne.push(ye),(r<o-1||e.hskipBeforeAndAfter)&&(pe=se?.postgap??d)!==0&&(re=U([`arraycolsep`],[]),re.style.width=F(pe),ne.push(re))}}var k=U([`mtable`],ne);if(c.length>0){for(var be=Ts(`katex-hline`,t,l),xe=Ts(`katex-hdashline`,t,l),Se=[{type:`elem`,elem:k,shift:0}];c.length>0;){var Ce=c.pop(),we=Ce.pos-ee;Ce.isDashed?Se.push({type:`elem`,elem:xe,shift:we}):Se.push({type:`elem`,elem:be,shift:we})}k=W({positionType:`individualShift`,children:Se})}if(D.length===0)return U([`mord`],[k],t);var Te=U([`katex-tag`],[W({positionType:`individualShift`,children:D})],t);return ec([k,Te])},yf={c:`center `,l:`left `,r:`right `},bf=function(e,t){for(var n=[],r=new K(`mtd`,[],[`mtr-glue`]),i=new K(`mtd`,[],[`mml-eqn-num`]),a=0;a<e.body.length;a++){for(var o=e.body[a],s=[],c=0;c<o.length;c++)s.push(new K(`mtd`,[q(o[c],t)]));e.tags&&e.tags[a]&&(s.unshift(r),s.push(r),e.leqno?s.unshift(i):s.push(i)),n.push(new K(`mtr`,s))}var l=new K(`mtable`,n),u=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);l.setAttribute(`rowspacing`,F(u));var d=``,f=``;if(e.cols&&e.cols.length>0){var p=e.cols,m=``,h=!1,g=0,_=p.length;p[0].type===`separator`&&(d+=`top `,g=1),p[p.length-1].type===`separator`&&(d+=`bottom `,--_);for(var v=g;v<_;v++){var y=p[v];y.type===`align`?(f+=yf[y.align],h&&(m+=`none `),h=!0):y.type===`separator`&&(h&&=(m+=y.separator===`|`?`solid `:`dashed `,!1))}l.setAttribute(`columnalign`,f.trim()),/[sd]/.test(m)&&l.setAttribute(`columnlines`,m.trim())}if(e.colSeparationType===`align`){for(var b=e.cols||[],x=``,S=1;S<b.length;S++)x+=S%2?`0em `:`1em `;l.setAttribute(`columnspacing`,x.trim())}else e.colSeparationType===`alignat`||e.colSeparationType===`gather`?l.setAttribute(`columnspacing`,`0em`):e.colSeparationType===`small`?l.setAttribute(`columnspacing`,`0.2778em`):e.colSeparationType===`CD`?l.setAttribute(`columnspacing`,`0.5em`):l.setAttribute(`columnspacing`,`1em`);var C=``,w=e.hLinesBeforeRow;d+=w[0].length>0?`left `:``,d+=w[w.length-1].length>0?`right `:``;for(var T=1;T<w.length-1;T++)C+=w[T].length===0?`none `:w[T][0]?`dashed `:`solid `;return/[sd]/.test(C)&&l.setAttribute(`rowlines`,C.trim()),d!==``&&(l=new K(`menclose`,[l])).setAttribute(`notation`,d.trim()),e.arraystretch&&e.arraystretch<1&&(l=new K(`mstyle`,[l])).setAttribute(`scriptlevel`,`1`),l},xf=function(e,t){e.envName.includes(`ed`)||pf(e);var n=[],r=e.envName===`split`,i=gf(e.parser,{cols:n,addJot:!0,autoTag:r?void 0:hf(e.envName),emptySingleRow:!0,colSeparationType:e.envName.includes(`at`)?`alignat`:`align`,maxNumCols:r?2:void 0,leqno:e.parser.settings.leqno},`display`),a=0,o=0,s={type:`ordgroup`,mode:e.mode,body:[]};if(t[0]&&t[0].type===`ordgroup`){var c=`Number of columns should be a positive integer`,l=du(t[0],c);if(!/^[0-9]+$/.test(l)||Number(l)<1)throw new N(c,t[0]);a=Number(l),o=a*2}var u=!o;i.body.forEach(function(e){for(var t=1;t<e.length;t+=2)J(J(e[t],`styling`).body[0],`ordgroup`).body.unshift(s);if(u)o<e.length&&(o=e.length);else{var n=e.length/2;if(a<n)throw new N(`Too many math in a row: expected `+a+`, but got `+n,e[0])}});for(var d=0;d<o;++d){var f=`r`,p=0;d%2==1?f=`l`:d>0&&u&&(p=1),n[d]={type:`align`,align:f,pregap:p,postgap:0}}return i.colSeparationType=u?`align`:`alignat`,i};cf({type:`array`,names:[`array`,`darray`],props:{numArgs:1},handler(e,t){var n=(uu(t[0])?[t[0]]:J(t[0],`ordgroup`).body).map(function(e){var t=lu(e).text;if(`lcr`.includes(t))return{type:`align`,align:t};if(t===`|`)return{type:`separator`,separator:`|`};if(t===`:`)return{type:`separator`,separator:`:`};throw new N(`Unknown column alignment: `+t,e)}),r={cols:n,hskipBeforeAndAfter:!0,maxNumCols:n.length};return gf(e.parser,r,_f(e.envName))},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`matrix`,`pmatrix`,`bmatrix`,`Bmatrix`,`vmatrix`,`Vmatrix`,`matrix*`,`pmatrix*`,`bmatrix*`,`Bmatrix*`,`vmatrix*`,`Vmatrix*`],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:[`(`,`)`],bmatrix:[`[`,`]`],Bmatrix:[`\\{`,`\\}`],vmatrix:[`|`,`|`],Vmatrix:[`\\Vert`,`\\Vert`]}[e.envName.replace(`*`,``)],n=`c`,r={hskipBeforeAndAfter:!1,cols:[{type:`align`,align:n}]};if(e.envName.charAt(e.envName.length-1)===`*`){var i=e.parser;if(i.consumeSpaces(),i.fetch().text===`[`){if(i.consume(),i.consumeSpaces(),n=i.fetch().text,!`lcr`.includes(n))throw new N(`Expected l or c or r`,i.nextToken);i.consume(),i.consumeSpaces(),i.expect(`]`),i.consume(),r.cols=[{type:`align`,align:n}]}}var a=gf(e.parser,r,_f(e.envName)),o=Math.max(0,...a.body.map(e=>e.length));return a.cols=Array(o).fill({type:`align`,align:n}),t?{type:`leftright`,mode:e.mode,body:[a],left:t[0],right:t[1],rightColor:void 0}:a},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`smallmatrix`],props:{numArgs:0},handler(e){var t=gf(e.parser,{arraystretch:.5},`script`);return t.colSeparationType=`small`,t},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`subarray`],props:{numArgs:1},handler(e,t){var n=(uu(t[0])?[t[0]]:J(t[0],`ordgroup`).body).map(function(e){var t=lu(e).text;if(`lc`.includes(t))return{type:`align`,align:t};throw new N(`Unknown column alignment: `+t,e)});if(n.length>1)throw new N(`{subarray} can contain only one column`);var r={cols:n,hskipBeforeAndAfter:!1,arraystretch:.5},i=gf(e.parser,r,`script`);if(i.body.length>0&&i.body[0].length>1)throw new N(`{subarray} can contain only one column`);return i},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`cases`,`dcases`,`rcases`,`drcases`],props:{numArgs:0},handler(e){var t=gf(e.parser,{arraystretch:1.2,cols:[{type:`align`,align:`l`,pregap:0,postgap:1},{type:`align`,align:`l`,pregap:0,postgap:0}]},_f(e.envName));return{type:`leftright`,mode:e.mode,body:[t],left:e.envName.includes(`r`)?`.`:`\\{`,right:e.envName.includes(`r`)?`\\}`:`.`,rightColor:void 0}},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`align`,`align*`,`aligned`,`split`],props:{numArgs:0},handler:xf,htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`gathered`,`gather`,`gather*`],props:{numArgs:0},handler(e){mf.has(e.envName)&&pf(e);var t={cols:[{type:`align`,align:`c`}],addJot:!0,colSeparationType:`gather`,autoTag:hf(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return gf(e.parser,t,`display`)},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`alignat`,`alignat*`,`alignedat`],props:{numArgs:1},handler:xf,htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`equation`,`equation*`],props:{numArgs:0},handler(e){pf(e);var t={autoTag:hf(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return gf(e.parser,t,`display`)},htmlBuilder:vf,mathmlBuilder:bf}),cf({type:`array`,names:[`CD`],props:{numArgs:0},handler(e){return pf(e),function(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set(`\\cr`,`\\\\\\relax`),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,`\\\\`)),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n===`&`||n===`\\\\`)e.consume();else if(n===`\\end`){t[t.length-1].length===0&&t.pop();break}else throw new N(`Expected \\\\ or \\cr or \\end`,e.nextToken)}for(var r=[],i=[r],a=0;a<t.length;a++){for(var o=t[a],s=yu(),c=0;c<o.length;c++)if(!bu(o[c]))s.body.push(o[c]);else{r.push(s),c+=1;var l=lu(o[c]).text,u=[,,];if(u[0]={type:`ordgroup`,mode:`math`,body:[]},u[1]={type:`ordgroup`,mode:`math`,body:[]},!`=|.`.includes(l)){if(`<>AV`.includes(l))for(var d=0;d<2;d++){for(var f=!0,p=c+1;p<o.length;p++){if(xu(o[p],l)){f=!1,c=p;break}if(bu(o[p]))throw new N(`Missing a `+l+` character to complete a CD arrow.`,o[p]);u[d].body.push(o[p])}if(f)throw new N(`Missing a `+l+` character to complete a CD arrow.`,o[c])}else throw new N(`Expected one of "<>AV=|." after @`,o[c])}var m={type:`styling`,body:[Su(l,u,e)],mode:`math`,style:`display`,resetFont:!0};r.push(m),s=yu()}a%2==0?r.push(s):r.shift(),r=[],i.push(r)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:`math`,body:i,arraystretch:1,addJot:!0,rowGaps:[null],cols:Array(i[0].length).fill({type:`align`,align:`c`,pregap:.25,postgap:.25}),colSeparationType:`CD`,hLinesBeforeRow:Array(i.length+1).fill([])}}(e.parser)},htmlBuilder:vf,mathmlBuilder:bf}),Y(`\\nonumber`,`\\gdef\\@eqnsw{0}`),Y(`\\notag`,`\\nonumber`),G({type:`text`,names:[`\\hline`,`\\hdashline`],numArgs:0,allowedInText:!0,allowedInMath:!0,handler(e,t){throw new N(e.funcName+` valid only within array environment`)}});var Sf=sf;G({type:`environment`,names:[`\\begin`,`\\end`],numArgs:1,argTypes:[`text`],handler(e,t){var n=e.parser,r=e.funcName,i=t[0];if(i.type!==`ordgroup`)throw new N(`Invalid environment name`,i);var a=du(i,`Environment name should contain only text characters and spaces`,!0);if(r===`\\begin`){if(!Object.prototype.hasOwnProperty.call(Sf,a))throw new N(`No such environment: `+a,i);var o=Sf[a],s=n.parseArguments(`\\begin{`+a+`}`,o),c=s.args,l=s.optArgs,u={mode:n.mode,envName:a,parser:n},d=o.handler(u,c,l);n.expect(`\\end`,!1);var f=n.nextToken,p=J(n.parseFunction(),`environment`);if(p.name!==a)throw new N(`Mismatch: \\begin{`+a+`} matched by \\end{`+p.name+`}`,f);return d}return{type:`environment`,mode:n.mode,name:a,nameGroup:i}}});var Cf=(e,t)=>{var n=e.font,r=t.withFont(n);return nl(e.body,r)},X=(e,t)=>{var n=e.font,r=t.withFont(n);return q(e.body,r)},wf={"\\Bbb":`\\mathbb`,"\\bold":`\\mathbf`,"\\frak":`\\mathfrak`};G({type:`font`,names:[`\\mathrm`,`\\mathit`,`\\mathbf`,`\\mathnormal`,`\\mathsfit`,`\\mathbb`,`\\mathcal`,`\\mathfrak`,`\\mathscr`,`\\mathsf`,`\\mathtt`,`\\Bbb`,`\\bold`,`\\frak`],numArgs:1,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=_c(t[0]),a=r in wf?wf[r]:r;return{type:`font`,mode:n.mode,font:a.slice(1),body:i}},htmlBuilder:Cf,mathmlBuilder:X}),G({type:`mclass`,names:[`\\boldsymbol`,`\\bm`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`mclass`,mode:n.mode,mclass:_u(r),body:[{type:`font`,mode:n.mode,font:`boldsymbol`,body:r}],isCharacterBox:ri(r)}}}),G({type:`font`,names:[`\\rm`,`\\sf`,`\\tt`,`\\bf`,`\\it`,`\\cal`],numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=e.breakOnTokenText,a=n.mode,o=n.parseExpression(!0,i);return{type:`font`,mode:a,font:`math`+r.slice(1),body:{type:`ordgroup`,mode:n.mode,body:o}}}});var Tf=(e,t)=>{var n=t.style,r=n.fracNum(),i=n.fracDen(),a=t.havingStyle(r),o=nl(e.numer,a,t);if(e.continued){var s=8.5/t.fontMetrics().ptPerEm,c=3.5/t.fontMetrics().ptPerEm;o.height=o.height<s?s:o.height,o.depth=o.depth<c?c:o.depth}a=t.havingStyle(i);var l=nl(e.denom,a,t),u,d,f;e.hasBarLine?(e.barSize?(d=la(e.barSize,t),u=Ts(`frac-line`,t,d)):u=Ts(`frac-line`,t),d=u.height,f=u.height):(u=null,d=0,f=t.fontMetrics().defaultRuleThickness);var p,m,h;n.size===P.DISPLAY.size?(p=t.fontMetrics().num1,m=d>0?3*f:7*f,h=t.fontMetrics().denom1):(d>0?(p=t.fontMetrics().num2,m=f):(p=t.fontMetrics().num3,m=3*f),h=t.fontMetrics().denom2);var g;if(u){var _=t.fontMetrics().axisHeight;p-o.depth-(_+.5*d)<m&&(p+=m-(p-o.depth-(_+.5*d))),_-.5*d-(l.height-h)<m&&(h+=m-(_-.5*d-(l.height-h)));var v=-(_-.5*d);g=W({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:u,shift:v},{type:`elem`,elem:o,shift:-p}]})}else{var y=p-o.depth-(l.height-h);y<m&&(p+=.5*(m-y),h+=.5*(m-y)),g=W({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:o,shift:-p}]})}a=t.havingStyle(n),g.height*=a.sizeMultiplier/t.sizeMultiplier,g.depth*=a.sizeMultiplier/t.sizeMultiplier;var b=n.size===P.DISPLAY.size?t.fontMetrics().delim1:n.size===P.SCRIPTSCRIPT.size?t.havingStyle(P.SCRIPT).fontMetrics().delim2:t.fontMetrics().delim2,x=e.leftDelim==null?tl(t,[`mopen`]):Ed(e.leftDelim,b,!0,t.havingStyle(n),e.mode,[`mopen`]),S=e.continued?U([]):e.rightDelim==null?tl(t,[`mclose`]):Ed(e.rightDelim,b,!0,t.havingStyle(n),e.mode,[`mclose`]);return U([`mord`].concat(a.sizingClasses(t)),[x,U([`mfrac`],[g]),S],t)},Ef=(e,t)=>{var n=new K(`mfrac`,[q(e.numer,t),q(e.denom,t)]);if(!e.hasBarLine)n.setAttribute(`linethickness`,`0px`);else if(e.barSize){var r=la(e.barSize,t);n.setAttribute(`linethickness`,F(r))}if(e.leftDelim!=null||e.rightDelim!=null){var i=[];if(e.leftDelim!=null){var a=new K(`mo`,[new ol(e.leftDelim.replace(`\\`,``))]);a.setAttribute(`fence`,`true`),i.push(a)}if(i.push(n),e.rightDelim!=null){var o=new K(`mo`,[new ol(e.rightDelim.replace(`\\`,``))]);o.setAttribute(`fence`,`true`),i.push(o)}return dl(i)}return n},ep=(e,t)=>t?{type:`styling`,mode:e.mode,style:t,body:[e]}:e;G({type:`genfrac`,names:[`\\cfrac`,`\\dfrac`,`\\frac`,`\\tfrac`,`\\dbinom`,`\\binom`,`\\tbinom`,`\\\\atopfrac`,`\\\\bracefrac`,`\\\\brackfrac`],numArgs:2,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0],a=t[1],o,s=null,c=null;switch(r){case`\\cfrac`:case`\\dfrac`:case`\\frac`:case`\\tfrac`:o=!0;break;case`\\\\atopfrac`:o=!1;break;case`\\dbinom`:case`\\binom`:case`\\tbinom`:o=!1,s=`(`,c=`)`;break;case`\\\\bracefrac`:o=!1,s=`\\{`,c=`\\}`;break;case`\\\\brackfrac`:o=!1,s=`[`,c=`]`;break;default:throw Error(`Unrecognized genfrac command`)}var l=r===`\\cfrac`,u=null;return l||r.startsWith(`\\d`)?u=`display`:r.startsWith(`\\t`)&&(u=`text`),ep({type:`genfrac`,mode:n.mode,numer:i,denom:a,continued:l,hasBarLine:o,leftDelim:s,rightDelim:c,barSize:null},u)},htmlBuilder:Tf,mathmlBuilder:Ef}),G({type:`infix`,names:[`\\over`,`\\choose`,`\\atop`,`\\brace`,`\\brack`],numArgs:0,infix:!0,handler(e){var t=e.parser,n=e.funcName,r=e.token,i;switch(n){case`\\over`:i=`\\frac`;break;case`\\choose`:i=`\\binom`;break;case`\\atop`:i=`\\\\atopfrac`;break;case`\\brace`:i=`\\\\bracefrac`;break;case`\\brack`:i=`\\\\brackfrac`;break;default:throw Error(`Unrecognized infix genfrac command`)}return{type:`infix`,mode:t.mode,replaceWith:i,token:r}}});var tp=[`display`,`text`,`script`,`scriptscript`],np=function(e){var t=null;return e.length>0&&(t=e,t=t===`.`?null:t),t};G({type:`genfrac`,names:[`\\genfrac`],numArgs:6,allowedInArgument:!0,argTypes:[`math`,`math`,`size`,`text`,`math`,`math`],handler(e,t){var n=e.parser,r=t[4],i=t[5],a=_c(t[0]),o=a.type===`atom`&&a.family===`open`?np(a.text):null,s=_c(t[1]),c=s.type===`atom`&&s.family===`close`?np(s.text):null,l=J(t[2],`size`),u,d=null;l.isBlank?u=!0:(d=l.value,u=d.number>0);var f=null,p=t[3];if(p.type===`ordgroup`){if(p.body.length>0){var m=J(p.body[0],`textord`);f=tp[Number(m.text)]}}else p=J(p,`textord`),f=tp[Number(p.text)];return ep({type:`genfrac`,mode:n.mode,numer:r,denom:i,continued:!1,hasBarLine:u,barSize:d,leftDelim:o,rightDelim:c},f)}}),G({type:`infix`,names:[`\\above`],numArgs:1,argTypes:[`size`],infix:!0,handler(e,t){var n=e.parser;e.funcName;var r=e.token;return{type:`infix`,mode:n.mode,replaceWith:`\\\\abovefrac`,size:J(t[0],`size`).value,token:r}}}),G({type:`genfrac`,names:[`\\\\abovefrac`],numArgs:3,argTypes:[`math`,`size`,`math`],handler:(e,t)=>{var n=e.parser;e.funcName;var r=t[0],i=J(t[1],`infix`).size;if(!i)throw Error(`\\\\abovefrac expected size, but got `+String(i));var a=t[2],o=i.number>0;return{type:`genfrac`,mode:n.mode,numer:r,denom:a,continued:!1,hasBarLine:o,barSize:i,leftDelim:null,rightDelim:null}}});var rp=(e,t)=>{var n=t.style,r,i;e.type===`supsub`?(r=e.sup?nl(e.sup,t.havingStyle(n.sup()),t):nl(e.sub,t.havingStyle(n.sub()),t),i=J(e.base,`horizBrace`)):i=J(e,`horizBrace`);var a=nl(i.base,t.havingBaseStyle(P.DISPLAY)),o=ru(i,t),s=i.isOver?W({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:.1},{type:`elem`,elem:o,wrapperClasses:[`svg-align`]}]}):W({positionType:`bottom`,positionData:a.depth+.1+o.height,children:[{type:`elem`,elem:o,wrapperClasses:[`svg-align`]},{type:`kern`,size:.1},{type:`elem`,elem:a}]});if(r){var c=U([`minner`,i.isOver?`mover`:`munder`],[s],t);s=i.isOver?W({positionType:`firstBaseline`,children:[{type:`elem`,elem:c},{type:`kern`,size:.2},{type:`elem`,elem:r}]}):W({positionType:`bottom`,positionData:c.depth+.2+r.height+r.depth,children:[{type:`elem`,elem:r},{type:`kern`,size:.2},{type:`elem`,elem:c}]})}return U([`minner`,i.isOver?`mover`:`munder`],[s],t)};G({type:`horizBrace`,names:[`\\overbrace`,`\\underbrace`,`\\overbracket`,`\\underbracket`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`horizBrace`,mode:n.mode,label:r,isOver:r.includes(`\\over`),base:t[0]}},htmlBuilder:rp,mathmlBuilder:(e,t)=>{var n=eu(e.label);return new K(e.isOver?`mover`:`munder`,[q(e.base,t),n])}}),G({type:`href`,names:[`\\href`],numArgs:2,argTypes:[`url`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[1],i=J(t[0],`url`).url;return n.settings.isTrusted({command:`\\href`,url:i})?{type:`href`,mode:n.mode,href:i,body:vc(r)}:n.formatUnsupportedCmd(`\\href`)},htmlBuilder:(e,t)=>{var n=Cc(e.body,t,!1);return Es(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=gl(e.body,t);return n instanceof K||(n=new K(`mrow`,[n])),n.setAttribute(`href`,e.href),n}}),G({type:`href`,names:[`\\url`],numArgs:1,argTypes:[`url`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=J(t[0],`url`).url;if(!n.settings.isTrusted({command:`\\url`,url:r}))return n.formatUnsupportedCmd(`\\url`);for(var i=[],a=0;a<r.length;a++){var o=r[a];o===`~`&&(o=`\\textasciitilde`),i.push({type:`textord`,mode:`text`,text:o})}var s={type:`text`,mode:n.mode,font:`\\texttt`,body:i};return{type:`href`,mode:n.mode,href:r,body:vc(s)}}}),G({type:`hbox`,names:[`\\hbox`],numArgs:1,argTypes:[`text`],allowedInText:!0,primitive:!0,handler(e,t){return{type:`hbox`,mode:e.parser.mode,body:vc(t[0])}},htmlBuilder(e,t){return ec(Cc(e.body,t.withFont(``),!1))},mathmlBuilder(e,t){return new K(`mrow`,hl(e.body,t.withFont(``)))}}),G({type:`html`,names:[`\\htmlClass`,`\\htmlId`,`\\htmlStyle`,`\\htmlData`],numArgs:2,argTypes:[`raw`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName;e.token;var i=J(t[0],`raw`).string,a=t[1];n.settings.strict&&gs({strict:n.settings.strict,errorCode:`htmlExtension`,errorMsg:`HTML extension is disabled on strict mode`,report:!0});var o,s={};switch(r){case`\\htmlClass`:s.class=i,o={command:`\\htmlClass`,class:i};break;case`\\htmlId`:s.id=i,o={command:`\\htmlId`,id:i};break;case`\\htmlStyle`:s.style=i,o={command:`\\htmlStyle`,style:i};break;case`\\htmlData`:for(var c=`{,}`,l=[],u=``,d=0;d<i.length;d++)i.startsWith(c,d)?(u+=`,`,d+=c.length-1):i[d]===`,`?(l.push(u),u=``):u+=i[d];l.push(u);for(var f=0;f<l.length;f++){var p=l[f],m=p.indexOf(`=`);if(m<0)throw new N(`\\htmlData key/value '`+p+`' missing equals sign`);var h=p.slice(0,m),g=p.slice(m+1);s[`data-`+h.trim()]=g}o={command:`\\htmlData`,attributes:s};break;default:throw Error(`Unrecognized html command`)}return n.settings.isTrusted(o)?{type:`html`,mode:n.mode,attributes:s,body:vc(a)}:n.formatUnsupportedCmd(r)},htmlBuilder:(e,t)=>{var n=Cc(e.body,t,!1),r=[`enclosing`];e.attributes.class&&r.push(...e.attributes.class.trim().split(/\s+/));var i=U(r,n,t);for(var a of Object.entries(e.attributes)){var o=a[0],s=a[1];o!==`class`&&i.setAttribute(o,s)}return i},mathmlBuilder:(e,t)=>gl(e.body,t)}),G({type:`htmlmathml`,names:[`\\html@mathml`],numArgs:2,allowedInArgument:!0,allowedInText:!0,handler:(e,t)=>({type:`htmlmathml`,mode:e.parser.mode,html:vc(t[0]),mathml:vc(t[1])}),htmlBuilder:(e,t)=>ec(Cc(e.html,t,!1)),mathmlBuilder:(e,t)=>gl(e.mathml,t)});var ip=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:`bp`};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new N(`Invalid size: '`+e+`' in \\includegraphics`);var n={number:+(t[1]+t[2]),unit:t[3]};if(!ca(n))throw new N(`Invalid unit: '`+n.unit+`' in \\includegraphics.`);return n};G({type:`includegraphics`,names:[`\\includegraphics`],numArgs:1,numOptionalArgs:1,argTypes:[`raw`,`url`],allowedInText:!1,handler:(e,t,n)=>{var r=e.parser,i={number:0,unit:`em`},a={number:.9,unit:`em`},o={number:0,unit:`em`},s=``;if(n[0])for(var c=J(n[0],`raw`).string.split(`,`),l=0;l<c.length;l++){var u=c[l].split(`=`);if(u.length===2){var d=u[1].trim();switch(u[0].trim()){case`alt`:s=d;break;case`width`:i=ip(d);break;case`height`:a=ip(d);break;case`totalheight`:o=ip(d);break;default:throw new N(`Invalid key: '`+u[0]+`' in \\includegraphics.`)}}}var f=J(t[0],`url`).url;return s===``&&(s=f,s=s.replace(/^.*[\\/]/,``),s=s.substring(0,s.lastIndexOf(`.`))),r.settings.isTrusted({command:`\\includegraphics`,url:f})?{type:`includegraphics`,mode:r.mode,alt:s,width:i,height:a,totalheight:o,src:f}:r.formatUnsupportedCmd(`\\includegraphics`)},htmlBuilder:(e,t)=>{var n=la(e.height,t),r=0;e.totalheight.number>0&&(r=la(e.totalheight,t)-n);var i=0;e.width.number>0&&(i=la(e.width,t));var a={height:F(n+r)};i>0&&(a.width=F(i)),r>0&&(a.verticalAlign=F(-r));var o=new va(e.src,e.alt,a);return o.height=n,o.depth=r,o},mathmlBuilder:(e,t)=>{var n=new K(`mglyph`,[]);n.setAttribute(`alt`,e.alt);var r=la(e.height,t),i=0;if(e.totalheight.number>0&&(i=la(e.totalheight,t)-r,n.setAttribute(`valign`,F(-i))),n.setAttribute(`height`,F(r+i)),e.width.number>0){var a=la(e.width,t);n.setAttribute(`width`,F(a))}return n.setAttribute(`src`,e.src),n}}),G({type:`kern`,names:[`\\kern`,`\\mkern`,`\\hskip`,`\\mskip`],numArgs:1,argTypes:[`size`],primitive:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=J(t[0],`size`);if(n.settings.strict){var a=r[1]===`m`,o=i.value.unit===`mu`;a?(o||gs({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` supports only mu units, not `+i.value.unit+` units`,report:!0}),n.mode!==`math`&&gs({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` works only in math mode`,report:!0})):o&&gs({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` doesn't support mu units`,report:!0})}return{type:`kern`,mode:n.mode,dimension:i.value}},htmlBuilder(e,t){return rc(e.dimension,t)},mathmlBuilder(e,t){return new sl(la(e.dimension,t))}}),G({type:`lap`,names:[`\\mathllap`,`\\mathrlap`,`\\mathclap`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`lap`,mode:n.mode,alignment:r.slice(5),body:i}},htmlBuilder:(e,t)=>{var n;e.alignment===`clap`?(n=U([],[nl(e.body,t)]),n=U([`katex-inner`],[n],t)):n=U([`katex-inner`],[nl(e.body,t)]);var r=U([`katex-fix`],[]),i=U([e.alignment],[n,r],t),a=U([`katex-strut`]);return a.style.height=F(i.height+i.depth),i.depth&&(a.style.verticalAlign=F(-i.depth)),i.children.unshift(a),i=U([`katex-thinbox`],[i],t),U([`mord`,`katex-vbox`],[i],t)},mathmlBuilder:(e,t)=>{var n=new K(`mpadded`,[q(e.body,t)]);if(e.alignment!==`rlap`){var r=e.alignment===`llap`?`-1`:`-0.5`;n.setAttribute(`lspace`,r+`width`)}return n.setAttribute(`width`,`0px`),n}}),G({type:`styling`,names:[`\\(`,`$`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){var n=e.funcName,r=e.parser,i=r.mode;r.switchMode(`math`);var a=n===`\\(`?`\\)`:`$`,o=r.parseExpression(!1,a);return r.expect(a),r.switchMode(i),{type:`styling`,mode:r.mode,style:`text`,resetFont:!0,body:o}}}),G({type:`text`,names:[`\\)`,`\\]`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){throw new N(`Mismatched `+e.funcName)}});var ap=(e,t)=>{switch(t.style.size){case P.DISPLAY.size:return e.display;case P.TEXT.size:return e.text;case P.SCRIPT.size:return e.script;case P.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};G({type:`mathchoice`,names:[`\\mathchoice`],numArgs:4,primitive:!0,handler:(e,t)=>({type:`mathchoice`,mode:e.parser.mode,display:vc(t[0]),text:vc(t[1]),script:vc(t[2]),scriptscript:vc(t[3])}),htmlBuilder:(e,t)=>ec(Cc(ap(e,t),t,!1)),mathmlBuilder:(e,t)=>gl(ap(e,t),t)});var op=(e,t,n,r,i,a,o)=>{e=U([],[e]);var s=n&&ri(n),c,l;if(t){var u=nl(t,r.havingStyle(i.sup()),r);l={elem:u,kern:Math.max(r.fontMetrics().bigOpSpacing1,r.fontMetrics().bigOpSpacing3-u.depth)}}if(n){var d=nl(n,r.havingStyle(i.sub()),r);c={elem:d,kern:Math.max(r.fontMetrics().bigOpSpacing2,r.fontMetrics().bigOpSpacing4-d.height)}}var f;if(l&&c)f=W({positionType:`bottom`,positionData:r.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+e.depth+o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:F(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:F(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else if(c)f=W({positionType:`top`,positionData:e.height-o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:F(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e}]});else if(l)f=W({positionType:`bottom`,positionData:e.depth+o,children:[{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:F(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else return e;var p=[f];if(c&&a!==0&&!s){var m=U([`mspace`],[],r);m.style.marginRight=F(a),p.unshift(m)}return U([`mop`,`op-limits`],p,r)},sp=new Set([`\\smallint`]),cp=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=J(e.base,`op`),i=!0):a=J(e,`op`);var o=t.style,s=!1;o.size===P.DISPLAY.size&&a.symbol&&!sp.has(a.name)&&(s=!0);var c,l;if(a.symbol){var u=s?`Size2-Regular`:`Size1-Regular`,d=``;if((a.name===`\\oiint`||a.name===`\\oiiint`)&&(d=a.name.slice(1),a.name=d===`oiint`?`\\iint`:`\\iiint`),c=vs(a.name,u,`math`,t,[`mop`,`op-symbol`,s?`large-op`:`small-op`]),l=c.italic,d.length>0){var f=sc(d+`Size`+(s?`2`:`1`),t);c=W({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:0},{type:`elem`,elem:f,shift:s?.08:0}]}),a.name=`\\`+d,c.classes.unshift(`mop`),c.italic=l}}else if(a.body){var p=Cc(a.body,t,!0);p.length===1&&p[0]instanceof ba?(c=p[0],c.classes[0]=`mop`):c=U([`mop`],p,t)}else{for(var m=[],h=1;h<a.name.length;h++)m.push(ys(a.name[h],a.mode,t));c=U([`mop`],m,t)}var g=0,_=0;return(c instanceof ba||a.name===`\\oiint`||a.name===`\\oiiint`)&&!a.suppressBaseShift&&(g=(c.height-c.depth)/2-t.fontMetrics().axisHeight,_=c.italic??0),i?op(c,n,r,t,o,_,g):(g&&(c.style.position=`relative`,c.style.top=F(g)),c)},lp=(e,t)=>{var n;if(e.symbol)n=new K(`mo`,[ul(e.name,e.mode)]),sp.has(e.name)&&n.setAttribute(`largeop`,`false`);else if(e.body)n=new K(`mo`,hl(e.body,t));else{n=new K(`mi`,[new ol(e.name.slice(1))]);var r=new K(`mo`,[ul(`⁡`,`text`)]);n=e.parentIsSupSub?new K(`mrow`,[n,r]):al([n,r])}return n},up={"∏":`\\prod`,"∐":`\\coprod`,"∑":`\\sum`,"⋀":`\\bigwedge`,"⋁":`\\bigvee`,"⋂":`\\bigcap`,"⋃":`\\bigcup`,"⨀":`\\bigodot`,"⨁":`\\bigoplus`,"⨂":`\\bigotimes`,"⨄":`\\biguplus`,"⨆":`\\bigsqcup`};G({type:`op`,names:`\\coprod.\\bigvee.\\bigwedge.\\biguplus.\\bigcap.\\bigcup.\\intop.\\prod.\\sum.\\bigotimes.\\bigoplus.\\bigodot.\\bigsqcup.\\smallint.∏.∐.∑.⋀.⋁.⋂.⋃.⨀.⨁.⨂.⨄.⨆`.split(`.`),numArgs:0,handler:(e,t)=>{var n=e.parser,r=e.funcName;return r.length===1&&(r=up[r]),{type:`op`,mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:cp,mathmlBuilder:lp}),G({type:`op`,names:[`\\mathop`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`op`,mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:vc(r)}}});var dp={"∫":`\\int`,"∬":`\\iint`,"∭":`\\iiint`,"∮":`\\oint`,"∯":`\\oiint`,"∰":`\\oiiint`};G({type:`op`,names:`\\arcsin.\\arccos.\\arctan.\\arctg.\\arcctg.\\arg.\\ch.\\cos.\\cosec.\\cosh.\\cot.\\cotg.\\coth.\\csc.\\ctg.\\cth.\\deg.\\dim.\\exp.\\hom.\\ker.\\lg.\\ln.\\log.\\sec.\\sin.\\sinh.\\sh.\\tan.\\tanh.\\tg.\\th`.split(`.`),numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}}}),G({type:`op`,names:[`\\det`,`\\gcd`,`\\inf`,`\\lim`,`\\max`,`\\min`,`\\Pr`,`\\sup`],numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}}}),G({type:`op`,names:[`\\int`,`\\iint`,`\\iiint`,`\\oint`,`\\oiint`,`\\oiiint`,`∫`,`∬`,`∭`,`∮`,`∯`,`∰`],numArgs:0,allowedInArgument:!0,handler(e){var t=e.parser,n=e.funcName;return n.length===1&&(n=dp[n]),{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}}});var fp=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=J(e.base,`operatorname`),i=!0):a=J(e,`operatorname`);var o;if(a.body.length>0){for(var s=Cc(a.body.map(e=>{var t=`text`in e?e.text:void 0;return typeof t==`string`?{type:`textord`,mode:e.mode,text:t}:e}),t.withFont(`mathrm`),!0),c=0;c<s.length;c++){var l=s[c];l instanceof ba&&(l.text=l.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`))}o=U([`mop`],s,t)}else o=U([`mop`],[],t);return i?op(o,n,r,t,t.style,0,0):o};G({type:`operatorname`,names:[`\\operatorname@`,`\\operatornamewithlimits`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`operatorname`,mode:n.mode,body:vc(i),alwaysHandleSupSub:r===`\\operatornamewithlimits`,limits:!1,parentIsSupSub:!1}},htmlBuilder:fp,mathmlBuilder:(e,t)=>{for(var n=hl(e.body,t.withFont(`mathrm`)),r=!0,i=0;i<n.length;i++){var a=n[i];if(!(a instanceof sl)){if(a instanceof K)switch(a.type){case`mi`:case`mn`:case`mspace`:case`mtext`:break;case`mo`:var o=a.children[0];a.children.length===1&&o instanceof ol?o.text=o.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`):r=!1;break;default:r=!1}else r=!1}}r&&(n=[new ol(n.map(e=>e.toText()).join(``))]);var s=new K(`mi`,n);s.setAttribute(`mathvariant`,`normal`);var c=new K(`mo`,[ul(`⁡`,`text`)]);return e.parentIsSupSub?new K(`mrow`,[s,c]):al([s,c])}}),Y(`\\operatorname`,`\\@ifstar\\operatornamewithlimits\\operatorname@`),gc({type:`ordgroup`,htmlBuilder(e,t){return e.semisimple?ec(Cc(e.body,t,!1)):U([`mord`],Cc(e.body,t,!0),t)},mathmlBuilder(e,t){return gl(e.body,t,!0)}}),G({type:`overline`,names:[`\\overline`],numArgs:1,handler(e,t){var n=e.parser,r=t[0];return{type:`overline`,mode:n.mode,body:r}},htmlBuilder(e,t){var n=nl(e.body,t.havingCrampedStyle()),r=Ts(`overline-line`,t),i=t.fontMetrics().defaultRuleThickness;return U([`mord`,`katex-overline`],[W({positionType:`firstBaseline`,children:[{type:`elem`,elem:n},{type:`kern`,size:3*i},{type:`elem`,elem:r},{type:`kern`,size:i}]})],t)},mathmlBuilder(e,t){var n=new K(`mo`,[new ol(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new K(`mover`,[q(e.body,t),n]);return r.setAttribute(`accent`,`true`),r}}),G({type:`phantom`,names:[`\\phantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`phantom`,mode:n.mode,body:vc(r)}},htmlBuilder:(e,t)=>ec(Cc(e.body,t.withPhantom(),!1)),mathmlBuilder:(e,t)=>new K(`mphantom`,hl(e.body,t))}),Y(`\\hphantom`,`\\smash{\\phantom{#1}}`),G({type:`vphantom`,names:[`\\vphantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`vphantom`,mode:n.mode,body:r}},htmlBuilder:(e,t)=>U([`mord`,`rlap`],[U([`katex-inner`],[nl(e.body,t.withPhantom())]),U([`katex-fix`],[])],t),mathmlBuilder:(e,t)=>{var n=new K(`mpadded`,[new K(`mphantom`,hl(vc(e.body),t))]);return n.setAttribute(`width`,`0px`),n}}),G({type:`raisebox`,names:[`\\raisebox`],numArgs:2,argTypes:[`size`,`hbox`],allowedInText:!0,handler(e,t){var n=e.parser,r=J(t[0],`size`).value,i=t[1];return{type:`raisebox`,mode:n.mode,dy:r,body:i}},htmlBuilder(e,t){var n=nl(e.body,t);return W({positionType:`shift`,positionData:-la(e.dy,t),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){var n=new K(`mpadded`,[q(e.body,t)]),r=e.dy.number+e.dy.unit;return n.setAttribute(`voffset`,r),n}});var pp=(e,t)=>({type:`reflectbox`,mode:e.parser.mode,body:t[0]});G({type:`reflectbox`,names:[`\\reflectbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler:pp,htmlBuilder(e,t){return U([`mord`,`reflectbox`],[nl(e.body,t)],t)},mathmlBuilder(e,t){return q(e.body,t)}}),G({type:`reflectbox`,names:[`\\mathreflectbox`],numArgs:1,argTypes:[`math`],handler:pp}),G({type:`internal`,names:[`\\relax`],numArgs:0,allowedInText:!0,allowedInArgument:!0,handler(e){return{type:`internal`,mode:e.parser.mode}}}),G({type:`rule`,names:[`\\rule`],numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`size`,`size`,`size`],handler(e,t,n){var r=e.parser,i=n[0],a=J(t[0],`size`),o=J(t[1],`size`);return{type:`rule`,mode:r.mode,shift:i&&J(i,`size`).value,width:a.value,height:o.value}},htmlBuilder(e,t){var n=U([`mord`,`katex-rule`],[],t),r=la(e.width,t),i=la(e.height,t),a=e.shift?la(e.shift,t):0;return n.style.borderRightWidth=F(r),n.style.borderTopWidth=F(i),n.style.bottom=F(a),n.width=r,n.height=i+a,n.depth=-a,n.maxFontSize=i*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=la(e.width,t),r=la(e.height,t),i=e.shift?la(e.shift,t):0,a=t.color&&t.getColor()||`black`,o=new K(`mspace`);o.setAttribute(`mathbackground`,a),o.setAttribute(`width`,F(n)),o.setAttribute(`height`,F(r));var s=new K(`mpadded`,[o]);return i>=0?s.setAttribute(`height`,F(i)):(s.setAttribute(`height`,F(i)),s.setAttribute(`depth`,F(-i))),s.setAttribute(`voffset`,F(i)),s}});function mp(e,t,n){for(var r=Cc(e,t,!1),i=t.sizeMultiplier/n.sizeMultiplier,a=0;a<r.length;a++){var o=r[a].classes.indexOf(`katex-sizing`);o<0?Array.prototype.push.apply(r[a].classes,t.sizingClasses(n)):r[a].classes[o+1]===`reset-size`+t.size&&(r[a].classes[o+1]=`reset-size`+n.size),r[a].height*=i,r[a].depth*=i}return ec(r)}var hp=[`\\tiny`,`\\sixptsize`,`\\scriptsize`,`\\footnotesize`,`\\small`,`\\normalsize`,`\\large`,`\\Large`,`\\LARGE`,`\\huge`,`\\Huge`];G({type:`sizing`,names:hp,numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!1,n);return{type:`sizing`,mode:i.mode,size:hp.indexOf(r)+1,body:a}},htmlBuilder:(e,t)=>{var n=t.havingSize(e.size);return mp(e.body,n,t)},mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),r=new K(`mstyle`,hl(e.body,n));return r.setAttribute(`mathsize`,F(n.sizeMultiplier)),r}}),G({type:`smash`,names:[`\\smash`],numArgs:1,numOptionalArgs:1,allowedInText:!0,handler:(e,t,n)=>{var r=e.parser,i=!1,a=!1,o=n[0]&&J(n[0],`ordgroup`);if(o)for(var s,c=0;c<o.body.length;++c)if((s=lu(o.body[c]).text)===`t`)i=!0;else if(s===`b`)a=!0;else{a=i=!1;break}else a=i=!0;var l=t[0];return{type:`smash`,mode:r.mode,body:l,smashHeight:i,smashDepth:a}},htmlBuilder:(e,t)=>{var n=U([],[nl(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0),e.smashDepth&&(n.depth=0),e.smashHeight&&e.smashDepth)return U([`mord`,`katex-smash`],[n],t);if(n.children)for(var r=0;r<n.children.length;r++)e.smashHeight&&(n.children[r].height=0),e.smashDepth&&(n.children[r].depth=0);return U([`mord`],[W({positionType:`firstBaseline`,children:[{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=new K(`mpadded`,[q(e.body,t)]);return e.smashHeight&&n.setAttribute(`height`,`0px`),e.smashDepth&&n.setAttribute(`depth`,`0px`),n}}),G({type:`sqrt`,names:[`\\sqrt`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=n[0],a=t[0];return{type:`sqrt`,mode:r.mode,body:a,index:i}},htmlBuilder(e,t){var n=nl(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=tc(n,t);var r=t.fontMetrics().defaultRuleThickness,i=r;t.style.id<P.TEXT.id&&(i=t.fontMetrics().xHeight);var a=r+i/4,o=hd(n.height+n.depth+a+r,t),s=o.span,c=o.ruleWidth,l=o.advanceWidth,u=s.height-c;u>n.height+n.depth+a&&(a=(a+u-n.height-n.depth)/2);var d=s.height-n.height-a-c;n.style.paddingLeft=F(l);var f=W({positionType:`firstBaseline`,children:[{type:`elem`,elem:n,wrapperClasses:[`svg-align`]},{type:`kern`,size:-(n.height+d)},{type:`elem`,elem:s},{type:`kern`,size:c}]});if(e.index){var p=t.havingStyle(P.SCRIPTSCRIPT),m=nl(e.index,p,t);return U([`mord`,`sqrt`],[U([`katex-root`],[W({positionType:`shift`,positionData:-(.6*(f.height-f.depth)),children:[{type:`elem`,elem:m}]})]),f],t)}return U([`mord`,`sqrt`],[f],t)},mathmlBuilder(e,t){var n=e.body,r=e.index;return r?new K(`mroot`,[q(n,t),q(r,t)]):new K(`msqrt`,[q(n,t)])}});var gp={display:P.DISPLAY,text:P.TEXT,script:P.SCRIPT,scriptscript:P.SCRIPTSCRIPT};G({type:`styling`,names:[`\\displaystyle`,`\\textstyle`,`\\scriptstyle`,`\\scriptscriptstyle`],numArgs:0,allowedInText:!0,primitive:!0,handler(e,t){var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!0,n),o=r.slice(1,r.length-5);if(!(o in gp))throw Error(`Unknown style: `+o);return{type:`styling`,mode:i.mode,style:o,body:a}},htmlBuilder(e,t){var n=gp[e.style],r=t.havingStyle(n);return e.resetFont&&(r=r.withFont(``)),mp(e.body,r,t)},mathmlBuilder(e,t){var n=gp[e.style],r=t.havingStyle(n);e.resetFont&&(r=r.withFont(``));var i=new K(`mstyle`,hl(e.body,r)),a={display:[`0`,`true`],text:[`0`,`false`],script:[`1`,`false`],scriptscript:[`2`,`false`]}[e.style];return i.setAttribute(`scriptlevel`,a[0]),i.setAttribute(`displaystyle`,a[1]),i}});var _p=function(e,t){var n=e.base;return n?n.type===`op`?n.limits&&(t.style.size===P.DISPLAY.size||n.alwaysHandleSupSub)?cp:null:n.type===`operatorname`?n.alwaysHandleSupSub&&(t.style.size===P.DISPLAY.size||n.limits)?fp:null:n.type===`accent`?ri(n.base)?pu:null:n.type===`horizBrace`&&!e.sub===n.isOver?rp:null:null};gc({type:`supsub`,htmlBuilder(e,t){var n=_p(e,t);if(n)return n(e,t);var r=e.base,i=e.sup,a=e.sub,o=nl(r,t),s,c,l=t.fontMetrics(),u=0,d=0,f=r&&ri(r);if(i){var p=t.havingStyle(t.style.sup());s=nl(i,p,t),f||(u=o.height-p.fontMetrics().supDrop*p.sizeMultiplier/t.sizeMultiplier)}if(a){var m=t.havingStyle(t.style.sub());c=nl(a,m,t),f||(d=o.depth+m.fontMetrics().subDrop*m.sizeMultiplier/t.sizeMultiplier)}var h=t.style===P.DISPLAY?l.sup1:t.style.cramped?l.sup3:l.sup2,g=t.sizeMultiplier,_=F(.5/l.ptPerEm/g),v=null;if(c){var y=e.base&&e.base.type===`op`&&e.base.name&&(e.base.name===`\\oiint`||e.base.name===`\\oiiint`);(o instanceof ba||y)&&(v=F(-(o.italic??0)))}var b;if(s&&c){u=Math.max(u,h,s.depth+.25*l.xHeight),d=Math.max(d,l.sub2);var x=4*l.defaultRuleThickness;if(u-s.depth-(c.height-d)<x){d=x-(u-s.depth)+c.height;var S=.8*l.xHeight-(u-s.depth);S>0&&(u+=S,d-=S)}b=W({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:d,marginRight:_,marginLeft:v},{type:`elem`,elem:s,shift:-u,marginRight:_}]})}else if(c)d=Math.max(d,l.sub1,c.height-.8*l.xHeight),b=W({positionType:`shift`,positionData:d,children:[{type:`elem`,elem:c,marginLeft:v,marginRight:_}]});else if(s)u=Math.max(u,h,s.depth+.25*l.xHeight),b=W({positionType:`shift`,positionData:-u,children:[{type:`elem`,elem:s,marginRight:_}]});else throw Error(`supsub must have either sup or sub.`);return U([el(o,`right`)||`mord`],[o,U([`msupsub`],[b])],t)},mathmlBuilder(e,t){var n=!1,r;e.base&&e.base.type===`horizBrace`&&!!e.sup===e.base.isOver&&(n=!0,r=e.base.isOver),e.base&&(e.base.type===`op`||e.base.type===`operatorname`)&&(e.base.parentIsSupSub=!0);var i=[q(e.base,t)];e.sub&&i.push(q(e.sub,t)),e.sup&&i.push(q(e.sup,t));var a;if(n)a=r?`mover`:`munder`;else if(!e.sub){var o=e.base;a=o&&o.type===`op`&&o.limits&&(t.style===P.DISPLAY||o.alwaysHandleSupSub)||o&&o.type===`operatorname`&&o.alwaysHandleSupSub&&(o.limits||t.style===P.DISPLAY)?`mover`:`msup`}else if(e.sup){var s=e.base;a=s&&s.type===`op`&&s.limits&&t.style===P.DISPLAY||s&&s.type===`operatorname`&&s.alwaysHandleSupSub&&(t.style===P.DISPLAY||s.limits)?`munderover`:`msubsup`}else{var c=e.base;a=c&&c.type===`op`&&c.limits&&(t.style===P.DISPLAY||c.alwaysHandleSupSub)||c&&c.type===`operatorname`&&c.alwaysHandleSupSub&&(c.limits||t.style===P.DISPLAY)?`munder`:`msub`}return new K(a,i)}}),gc({type:`atom`,htmlBuilder(e,t){return ys(e.text,e.mode,t,[`m`+e.family])},mathmlBuilder(e,t){var n=new K(`mo`,[ul(e.text,e.mode)]);if(e.family===`bin`){var r=pl(e,t);r===`bold-italic`&&n.setAttribute(`mathvariant`,r)}else e.family===`punct`?n.setAttribute(`separator`,`true`):(e.family===`open`||e.family===`close`)&&n.setAttribute(`stretchy`,`false`);return n}});var vp={mi:`italic`,mn:`normal`,mtext:`normal`};gc({type:`mathord`,htmlBuilder(e,t){return bs(e,t)},mathmlBuilder(e,t){var n=new K(`mi`,[ul(e.text,e.mode,t)]),r=pl(e,t)||`italic`;return r!==vp[n.type]&&n.setAttribute(`mathvariant`,r),n}}),gc({type:`textord`,htmlBuilder(e,t){return bs(e,t)},mathmlBuilder(e,t){var n=ul(e.text,e.mode,t),r=pl(e,t)||`normal`,i=e.mode===`text`?new K(`mtext`,[n]):/[0-9]/.test(e.text)?new K(`mn`,[n]):e.text===`\\prime`?new K(`mo`,[n]):new K(`mi`,[n]);return r!==vp[i.type]&&i.setAttribute(`mathvariant`,r),i}});var yp=new Map([[`\\nobreak`,`nobreak`],[`\\allowbreak`,`allowbreak`]]),bp=new Map([[` `,{}],[`\\ `,{}],[`~`,{className:`nobreak`}],[`\\space`,{}],[`\\nobreakspace`,{className:`nobreak`}]]);gc({type:`spacing`,htmlBuilder(e,t){var n=bp.get(e.text),r=yp.get(e.text);if(n){var i=n.className||``;if(e.mode===`text`){var a=bs(e,t);return a.classes.push(i),a}return U([`mspace`,i],[ys(e.text,e.mode,t)],t)}if(r)return U([`mspace`,r],[],t);throw new N(`Unknown type of space "`+e.text+`"`)},mathmlBuilder(e,t){var n;if(bp.has(e.text))n=new K(`mtext`,[new ol(`\xA0`)]);else if(yp.has(e.text))return new K(`mspace`);else throw new N(`Unknown type of space "`+e.text+`"`);return n}});var xp=()=>{var e=new K(`mtd`,[]);return e.setAttribute(`width`,`50%`),e};gc({type:`tag`,mathmlBuilder(e,t){var n=new K(`mtable`,[new K(`mtr`,[xp(),new K(`mtd`,[gl(e.body,t)]),xp(),new K(`mtd`,[gl(e.tag,t)])])]);return n.setAttribute(`width`,`100%`),n}});var Sp={"\\text":void 0,"\\textrm":`textrm`,"\\textsf":`textsf`,"\\texttt":`texttt`,"\\textnormal":`textrm`},Cp={"\\textbf":`textbf`,"\\textmd":`textmd`},wp={"\\textit":`textit`,"\\textup":`textup`},Tp=(e,t)=>{var n=e.font;return n?Sp[n]?t.withTextFontFamily(Sp[n]):Cp[n]?t.withTextFontWeight(Cp[n]):n===`\\emph`?t.fontShape===`textit`?t.withTextFontShape(`textup`):t.withTextFontShape(`textit`):t.withTextFontShape(wp[n]):t};G({type:`text`,names:[`\\text`,`\\textrm`,`\\textsf`,`\\texttt`,`\\textnormal`,`\\textbf`,`\\textmd`,`\\textit`,`\\textup`,`\\emph`],numArgs:1,argTypes:[`text`],allowedInArgument:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`text`,mode:n.mode,body:vc(i),font:r}},htmlBuilder(e,t){var n=Tp(e,t);return U([`mord`,`text`],Cc(e.body,n,!0),n)},mathmlBuilder(e,t){var n=Tp(e,t);return gl(e.body,n)}}),G({type:`underline`,names:[`\\underline`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`underline`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=nl(e.body,t),r=Ts(`underline-line`,t),i=t.fontMetrics().defaultRuleThickness;return U([`mord`,`katex-underline`],[W({positionType:`top`,positionData:n.height,children:[{type:`kern`,size:i},{type:`elem`,elem:r},{type:`kern`,size:3*i},{type:`elem`,elem:n}]})],t)},mathmlBuilder(e,t){var n=new K(`mo`,[new ol(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new K(`munder`,[q(e.body,t),n]);return r.setAttribute(`accentunder`,`true`),r}}),G({type:`vcenter`,names:[`\\vcenter`],numArgs:1,argTypes:[`original`],allowedInText:!1,handler(e,t){return{type:`vcenter`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=nl(e.body,t),r=t.fontMetrics().axisHeight;return W({positionType:`shift`,positionData:.5*(n.height-r-(n.depth+r)),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){return new K(`mrow`,[new K(`mpadded`,[q(e.body,t)],[`vcenter`])])}}),G({type:`verb`,names:[`\\verb`],numArgs:0,allowedInText:!0,handler(e,t,n){throw new N(`\\verb ended by end of line instead of matching delimiter`)},htmlBuilder(e,t){for(var n=Ep(e),r=[],i=t.havingStyle(t.style.text()),a=0;a<n.length;a++){var o=n[a];o===`~`&&(o=`\\textasciitilde`),r.push(vs(o,`Typewriter-Regular`,e.mode,i,[`mord`,`texttt`]))}return U([`mord`,`text`].concat(i.sizingClasses(t)),Ss(r),i)},mathmlBuilder(e,t){var n=new K(`mtext`,[new ol(Ep(e))]);return n.setAttribute(`mathvariant`,`monospace`),n}});var Ep=e=>e.body.replace(/ /g,e.star?`␣`:`\xA0`),em=pc,tm=`[ \r
	]`,nm=`(\\\\[a-zA-Z@]+)`+tm+`*`,rm=`[̀-ͯ]`,im=RegExp(rm+`+$`),am=`(`+tm+`+)|\\\\(
|[ \r	]+
?)[ \r	]*|([!-\\[\\]-‧‪-퟿豈-￿]`+(rm+`*`)+`|[\ud800-\udbff][\udc00-\udfff]`+(rm+`*`)+`|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5|`+nm+`|\\\\[^\ud800-\udfff])`,om=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(am,`g`),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new df(`EOF`,new uf(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new N(`Unexpected character: '`+e[t]+`'`,new df(e[t],new uf(this,t,t+1)));var r=n[6]||n[3]||(n[2]?`\\ `:` `);if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,gs({strict:this.settings.strict,errorCode:`commentAtEnd`,errorMsg:`% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)`,report:!0})):this.tokenRegex.lastIndex=i+1,this.lex()}return new df(r,new uf(this,t,this.tokenRegex.lastIndex))}},sm=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new N(`Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug`);var e=this.undefStack.pop();for(var t of Object.keys(e))e[t]===void 0?delete this.current[t]:this.current[t]=e[t]}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return Object.prototype.hasOwnProperty.call(this.current,e)||Object.prototype.hasOwnProperty.call(this.builtins,e)}get(e){if(Object.prototype.hasOwnProperty.call(this.current,e))return this.current[e];if(Object.prototype.hasOwnProperty.call(this.builtins,e))return this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var i=this.undefStack[this.undefStack.length-1];i&&!Object.prototype.hasOwnProperty.call(i,e)&&(i[e]=Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:void 0)}t==null?delete this.current[e]:this.current[e]=t}},cm=lf;Y(`\\noexpand`,function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}}),Y(`\\expandafter`,function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}}),Y(`\\@firstoftwo`,function(e){return{tokens:e.consumeArgs(2)[0],numArgs:0}}),Y(`\\@secondoftwo`,function(e){return{tokens:e.consumeArgs(2)[1],numArgs:0}}),Y(`\\@ifnextchar`,function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}}),Y(`\\@ifstar`,`\\@ifnextchar *{\\@firstoftwo{#1}}`),Y(`\\TextOrMath`,function(e){var t=e.consumeArgs(2);return e.mode===`text`?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var lm={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};Y(`\\char`,function(e){var t=e.popToken(),n,r=0;if(t.text===`'`)n=8,t=e.popToken();else if(t.text===`"`)n=16,t=e.popToken();else if(t.text==="`"){if((t=e.popToken()).text[0]===`\\`)r=t.text.charCodeAt(1);else if(t.text===`EOF`)throw new N("\\char` missing argument");else r=t.text.charCodeAt(0)}else n=10;if(n){if((r=lm[t.text])==null||r>=n)throw new N(`Invalid base-`+n+` digit `+t.text);for(var i;(i=lm[e.future().text])!=null&&i<n;)r*=n,r+=i,e.popToken()}return`\\@char{`+r+`}`});var um=(e,t,n,r)=>{var i=e.consumeArg().tokens;if(i.length!==1)throw new N(`\\newcommand's first argument must be a macro name`);var a=i[0].text,o=e.isDefined(a);if(o&&!t)throw new N(`\\newcommand{`+a+`} attempting to redefine `+(a+`; use \\renewcommand`));if(!o&&!n)throw new N(`\\renewcommand{`+a+`} when command `+a+` does not yet exist; use \\newcommand`);var s=0;if((i=e.consumeArg().tokens).length===1&&i[0].text===`[`){for(var c=``,l=e.expandNextToken();l.text!==`]`&&l.text!==`EOF`;)c+=l.text,l=e.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new N(`Invalid number of arguments: `+c);s=parseInt(c),i=e.consumeArg().tokens}return o&&r||e.macros.set(a,{tokens:i,numArgs:s}),``};Y(`\\newcommand`,e=>um(e,!1,!0,!1)),Y(`\\renewcommand`,e=>um(e,!0,!1,!1)),Y(`\\providecommand`,e=>um(e,!0,!0,!0)),Y(`\\message`,e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(e=>e.text).join(``)),``}),Y(`\\errmessage`,e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(e=>e.text).join(``)),``}),Y(`\\show`,e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),em[n],no.math[n],no.text[n]),``}),Y(`\\bgroup`,`{`),Y(`\\egroup`,`}`),Y(`~`,`\\nobreakspace`),Y(`\\lq`,"`"),Y(`\\rq`,`'`),Y(`\\aa`,`\\r a`),Y(`\\AA`,`\\r A`),Y(`\\textcopyright`,"\\html@mathml{\\textcircled{c}}{\\char`©}"),Y(`\\copyright`,`\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}`),Y(`\\textregistered`,"\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"),Y(`ℬ`,`\\mathscr{B}`),Y(`ℰ`,`\\mathscr{E}`),Y(`ℱ`,`\\mathscr{F}`),Y(`ℋ`,`\\mathscr{H}`),Y(`ℐ`,`\\mathscr{I}`),Y(`ℒ`,`\\mathscr{L}`),Y(`ℳ`,`\\mathscr{M}`),Y(`ℛ`,`\\mathscr{R}`),Y(`ℭ`,`\\mathfrak{C}`),Y(`ℌ`,`\\mathfrak{H}`),Y(`ℨ`,`\\mathfrak{Z}`),Y(`\\Bbbk`,`\\Bbb{k}`),Y(`\\llap`,`\\mathllap{\\textrm{#1}}`),Y(`\\rlap`,`\\mathrlap{\\textrm{#1}}`),Y(`\\clap`,`\\mathclap{\\textrm{#1}}`),Y(`\\mathstrut`,`\\vphantom{(}`),Y(`\\underbar`,`\\underline{\\text{#1}}`),Y(`\\not`,`\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}`),Y(`\\neq`,"\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"),Y(`\\ne`,`\\neq`),Y(`≠`,`\\neq`),Y(`\\notin`,"\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"),Y(`∉`,`\\notin`),Y(`≘`,"\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"),Y(`≙`,"\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"),Y(`≚`,"\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"),Y(`≛`,"\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"),Y(`≝`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"),Y(`≞`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"),Y(`≟`,"\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"),Y(`⟂`,`\\perp`),Y(`‼`,`\\mathclose{!\\mkern-0.8mu!}`),Y(`∌`,`\\notni`),Y(`⌜`,`\\ulcorner`),Y(`⌝`,`\\urcorner`),Y(`⌞`,`\\llcorner`),Y(`⌟`,`\\lrcorner`),Y(`©`,`\\copyright`),Y(`®`,`\\textregistered`),Y(`\\ulcorner`,`\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}`),Y(`\\urcorner`,`\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}`),Y(`\\llcorner`,`\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}`),Y(`\\lrcorner`,`\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}`),Y(`\\vdots`,`{\\varvdots\\rule{0pt}{15pt}}`),Y(`⋮`,`\\vdots`),Y(`\\varGamma`,`\\mathit{\\Gamma}`),Y(`\\varDelta`,`\\mathit{\\Delta}`),Y(`\\varTheta`,`\\mathit{\\Theta}`),Y(`\\varLambda`,`\\mathit{\\Lambda}`),Y(`\\varXi`,`\\mathit{\\Xi}`),Y(`\\varPi`,`\\mathit{\\Pi}`),Y(`\\varSigma`,`\\mathit{\\Sigma}`),Y(`\\varUpsilon`,`\\mathit{\\Upsilon}`),Y(`\\varPhi`,`\\mathit{\\Phi}`),Y(`\\varPsi`,`\\mathit{\\Psi}`),Y(`\\varOmega`,`\\mathit{\\Omega}`),Y(`\\substack`,`\\begin{subarray}{c}#1\\end{subarray}`),Y(`\\colon`,`\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax`),Y(`\\boxed`,`\\fbox{$\\displaystyle{#1}$}`),Y(`\\iff`,`\\DOTSB\\;\\Longleftrightarrow\\;`),Y(`\\implies`,`\\DOTSB\\;\\Longrightarrow\\;`),Y(`\\impliedby`,`\\DOTSB\\;\\Longleftarrow\\;`),Y(`\\dddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}`),Y(`\\ddddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}`);var dm={",":`\\dotsc`,"\\not":`\\dotsb`,"+":`\\dotsb`,"=":`\\dotsb`,"<":`\\dotsb`,">":`\\dotsb`,"-":`\\dotsb`,"*":`\\dotsb`,":":`\\dotsb`,"\\DOTSB":`\\dotsb`,"\\coprod":`\\dotsb`,"\\bigvee":`\\dotsb`,"\\bigwedge":`\\dotsb`,"\\biguplus":`\\dotsb`,"\\bigcap":`\\dotsb`,"\\bigcup":`\\dotsb`,"\\prod":`\\dotsb`,"\\sum":`\\dotsb`,"\\bigotimes":`\\dotsb`,"\\bigoplus":`\\dotsb`,"\\bigodot":`\\dotsb`,"\\bigsqcup":`\\dotsb`,"\\And":`\\dotsb`,"\\longrightarrow":`\\dotsb`,"\\Longrightarrow":`\\dotsb`,"\\longleftarrow":`\\dotsb`,"\\Longleftarrow":`\\dotsb`,"\\longleftrightarrow":`\\dotsb`,"\\Longleftrightarrow":`\\dotsb`,"\\mapsto":`\\dotsb`,"\\longmapsto":`\\dotsb`,"\\hookrightarrow":`\\dotsb`,"\\doteq":`\\dotsb`,"\\mathbin":`\\dotsb`,"\\mathrel":`\\dotsb`,"\\relbar":`\\dotsb`,"\\Relbar":`\\dotsb`,"\\xrightarrow":`\\dotsb`,"\\xleftarrow":`\\dotsb`,"\\DOTSI":`\\dotsi`,"\\int":`\\dotsi`,"\\oint":`\\dotsi`,"\\iint":`\\dotsi`,"\\iiint":`\\dotsi`,"\\iiiint":`\\dotsi`,"\\idotsint":`\\dotsi`,"\\DOTSX":`\\dotsx`},fm=new Set([`bin`,`rel`]);Y(`\\dots`,function(e){var t=`\\dotso`,n=e.expandAfterFuture().text;return n in dm?t=dm[n]:(n.slice(0,4)===`\\not`||n in no.math&&fm.has(no.math[n].group))&&(t=`\\dotsb`),t});var pm={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};Y(`\\dotso`,function(e){return e.future().text in pm?`\\ldots\\,`:`\\ldots`}),Y(`\\dotsc`,function(e){var t=e.future().text;return t in pm&&t!==`,`?`\\ldots\\,`:`\\ldots`}),Y(`\\cdots`,function(e){return e.future().text in pm?`\\@cdots\\,`:`\\@cdots`}),Y(`\\dotsb`,`\\cdots`),Y(`\\dotsm`,`\\cdots`),Y(`\\dotsi`,`\\!\\cdots`),Y(`\\dotsx`,`\\ldots\\,`),Y(`\\DOTSI`,`\\relax`),Y(`\\DOTSB`,`\\relax`),Y(`\\DOTSX`,`\\relax`),Y(`\\tmspace`,`\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax`),Y(`\\,`,`\\tmspace+{3mu}{.1667em}`),Y(`\\thinspace`,`\\,`),Y(`\\>`,`\\mskip{4mu}`),Y(`\\:`,`\\tmspace+{4mu}{.2222em}`),Y(`\\medspace`,`\\:`),Y(`\\;`,`\\tmspace+{5mu}{.2777em}`),Y(`\\thickspace`,`\\;`),Y(`\\!`,`\\tmspace-{3mu}{.1667em}`),Y(`\\negthinspace`,`\\!`),Y(`\\negmedspace`,`\\tmspace-{4mu}{.2222em}`),Y(`\\negthickspace`,`\\tmspace-{5mu}{.277em}`),Y(`\\enspace`,`\\kern.5em `),Y(`\\enskip`,`\\hskip.5em\\relax`),Y(`\\quad`,`\\hskip1em\\relax`),Y(`\\qquad`,`\\hskip2em\\relax`),Y(`\\tag`,`\\@ifstar\\tag@literal\\tag@paren`),Y(`\\tag@paren`,`\\tag@literal{({#1})}`),Y(`\\tag@literal`,e=>{if(e.macros.get(`\\df@tag`))throw new N(`Multiple \\tag`);return`\\gdef\\df@tag{\\text{#1}}`}),Y(`\\bmod`,`\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}`),Y(`\\pod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)`),Y(`\\pmod`,`\\pod{{\\rm mod}\\mkern6mu#1}`),Y(`\\mod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1`),Y(`\\newline`,`\\\\\\relax`),Y(`\\TeX`,`\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}`);var mm=F(wa[`Main-Regular`][84][1]-.7*wa[`Main-Regular`][65][1]);Y(`\\LaTeX`,`\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{`+mm+`}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}`),Y(`\\KaTeX`,`\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{`+mm+`}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}`),Y(`\\hspace`,`\\@ifstar\\@hspacer\\@hspace`),Y(`\\@hspace`,`\\hskip #1\\relax`),Y(`\\@hspacer`,`\\rule{0pt}{0pt}\\hskip #1\\relax`),Y(`\\ordinarycolon`,`:`),Y(`\\vcentcolon`,`\\mathrel{\\mathop\\ordinarycolon}`),Y(`\\dblcolon`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}`),Y(`\\coloneqq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}`),Y(`\\Coloneqq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}`),Y(`\\coloneq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}`),Y(`\\Coloneq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}`),Y(`\\eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}`),Y(`\\Eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}`),Y(`\\eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}`),Y(`\\Eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}`),Y(`\\colonapprox`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}`),Y(`\\Colonapprox`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}`),Y(`\\colonsim`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}`),Y(`\\Colonsim`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}`),Y(`∷`,`\\dblcolon`),Y(`∹`,`\\eqcolon`),Y(`≔`,`\\coloneqq`),Y(`≕`,`\\eqqcolon`),Y(`⩴`,`\\Coloneqq`),Y(`\\ratio`,`\\vcentcolon`),Y(`\\coloncolon`,`\\dblcolon`),Y(`\\colonequals`,`\\coloneqq`),Y(`\\coloncolonequals`,`\\Coloneqq`),Y(`\\equalscolon`,`\\eqqcolon`),Y(`\\equalscoloncolon`,`\\Eqqcolon`),Y(`\\colonminus`,`\\coloneq`),Y(`\\coloncolonminus`,`\\Coloneq`),Y(`\\minuscolon`,`\\eqcolon`),Y(`\\minuscoloncolon`,`\\Eqcolon`),Y(`\\coloncolonapprox`,`\\Colonapprox`),Y(`\\coloncolonsim`,`\\Colonsim`),Y(`\\simcolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),Y(`\\simcoloncolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}`),Y(`\\approxcolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),Y(`\\approxcoloncolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}`),Y(`\\notni`,"\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"),Y(`\\limsup`,`\\DOTSB\\operatorname*{lim\\,sup}`),Y(`\\liminf`,`\\DOTSB\\operatorname*{lim\\,inf}`),Y(`\\injlim`,`\\DOTSB\\operatorname*{inj\\,lim}`),Y(`\\projlim`,`\\DOTSB\\operatorname*{proj\\,lim}`),Y(`\\varlimsup`,`\\DOTSB\\operatorname*{\\overline{lim}}`),Y(`\\varliminf`,`\\DOTSB\\operatorname*{\\underline{lim}}`),Y(`\\varinjlim`,`\\DOTSB\\operatorname*{\\underrightarrow{lim}}`),Y(`\\varprojlim`,`\\DOTSB\\operatorname*{\\underleftarrow{lim}}`),Y(`\\gvertneqq`,`\\html@mathml{\\@gvertneqq}{≩}`),Y(`\\lvertneqq`,`\\html@mathml{\\@lvertneqq}{≨}`),Y(`\\ngeqq`,`\\html@mathml{\\@ngeqq}{≱}`),Y(`\\ngeqslant`,`\\html@mathml{\\@ngeqslant}{≱}`),Y(`\\nleqq`,`\\html@mathml{\\@nleqq}{≰}`),Y(`\\nleqslant`,`\\html@mathml{\\@nleqslant}{≰}`),Y(`\\nshortmid`,`\\html@mathml{\\@nshortmid}{∤}`),Y(`\\nshortparallel`,`\\html@mathml{\\@nshortparallel}{∦}`),Y(`\\nsubseteqq`,`\\html@mathml{\\@nsubseteqq}{⊈}`),Y(`\\nsupseteqq`,`\\html@mathml{\\@nsupseteqq}{⊉}`),Y(`\\varsubsetneq`,`\\html@mathml{\\@varsubsetneq}{⊊}`),Y(`\\varsubsetneqq`,`\\html@mathml{\\@varsubsetneqq}{⫋}`),Y(`\\varsupsetneq`,`\\html@mathml{\\@varsupsetneq}{⊋}`),Y(`\\varsupsetneqq`,`\\html@mathml{\\@varsupsetneqq}{⫌}`),Y(`\\imath`,`\\html@mathml{\\@imath}{ı}`),Y(`\\jmath`,`\\html@mathml{\\@jmath}{ȷ}`),Y(`\\llbracket`,"\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"),Y(`\\rrbracket`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"),Y(`⟦`,`\\llbracket`),Y(`⟧`,`\\rrbracket`),Y(`\\lBrace`,"\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"),Y(`\\rBrace`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"),Y(`↤`,`\\mapsfrom`),Y(`\\mapsfrom`,"\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}"),Y(`⦃`,`\\lBrace`),Y(`⦄`,`\\rBrace`),Y(`\\minuso`,"\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"),Y(`⦵`,`\\minuso`),Y(`\\darr`,`\\downarrow`),Y(`\\dArr`,`\\Downarrow`),Y(`\\Darr`,`\\Downarrow`),Y(`\\lang`,`\\langle`),Y(`\\rang`,`\\rangle`),Y(`\\uarr`,`\\uparrow`),Y(`\\uArr`,`\\Uparrow`),Y(`\\Uarr`,`\\Uparrow`),Y(`\\N`,`\\mathbb{N}`),Y(`\\R`,`\\mathbb{R}`),Y(`\\Z`,`\\mathbb{Z}`),Y(`\\alef`,`\\aleph`),Y(`\\alefsym`,`\\aleph`),Y(`\\Alpha`,`\\mathrm{A}`),Y(`\\Beta`,`\\mathrm{B}`),Y(`\\bull`,`\\bullet`),Y(`\\Chi`,`\\mathrm{X}`),Y(`\\clubs`,`\\clubsuit`),Y(`\\cnums`,`\\mathbb{C}`),Y(`\\Complex`,`\\mathbb{C}`),Y(`\\Dagger`,`\\ddagger`),Y(`\\diamonds`,`\\diamondsuit`),Y(`\\empty`,`\\emptyset`),Y(`\\Epsilon`,`\\mathrm{E}`),Y(`\\Eta`,`\\mathrm{H}`),Y(`\\exist`,`\\exists`),Y(`\\harr`,`\\leftrightarrow`),Y(`\\hArr`,`\\Leftrightarrow`),Y(`\\Harr`,`\\Leftrightarrow`),Y(`\\hearts`,`\\heartsuit`),Y(`\\image`,`\\Im`),Y(`\\infin`,`\\infty`),Y(`\\Iota`,`\\mathrm{I}`),Y(`\\isin`,`\\in`),Y(`\\Kappa`,`\\mathrm{K}`),Y(`\\larr`,`\\leftarrow`),Y(`\\lArr`,`\\Leftarrow`),Y(`\\Larr`,`\\Leftarrow`),Y(`\\lrarr`,`\\leftrightarrow`),Y(`\\lrArr`,`\\Leftrightarrow`),Y(`\\Lrarr`,`\\Leftrightarrow`),Y(`\\Mu`,`\\mathrm{M}`),Y(`\\natnums`,`\\mathbb{N}`),Y(`\\Nu`,`\\mathrm{N}`),Y(`\\Omicron`,`\\mathrm{O}`),Y(`\\plusmn`,`\\pm`),Y(`\\rarr`,`\\rightarrow`),Y(`\\rArr`,`\\Rightarrow`),Y(`\\Rarr`,`\\Rightarrow`),Y(`\\real`,`\\Re`),Y(`\\reals`,`\\mathbb{R}`),Y(`\\Reals`,`\\mathbb{R}`),Y(`\\Rho`,`\\mathrm{P}`),Y(`\\sdot`,`\\cdot`),Y(`\\sect`,`\\S`),Y(`\\spades`,`\\spadesuit`),Y(`\\sub`,`\\subset`),Y(`\\sube`,`\\subseteq`),Y(`\\supe`,`\\supseteq`),Y(`\\Tau`,`\\mathrm{T}`),Y(`\\thetasym`,`\\vartheta`),Y(`\\weierp`,`\\wp`),Y(`\\Zeta`,`\\mathrm{Z}`),Y(`\\argmin`,`\\DOTSB\\operatorname*{arg\\,min}`),Y(`\\argmax`,`\\DOTSB\\operatorname*{arg\\,max}`),Y(`\\plim`,`\\DOTSB\\mathop{\\operatorname{plim}}\\limits`),Y(`\\bra`,`\\mathinner{\\langle{#1}|}`),Y(`\\ket`,`\\mathinner{|{#1}\\rangle}`),Y(`\\braket`,`\\mathinner{\\langle{#1}\\rangle}`),Y(`\\Bra`,`\\left\\langle#1\\right|`),Y(`\\Ket`,`\\left|#1\\right\\rangle`);var hm=e=>t=>{var n=t.consumeArg().tokens,r=t.consumeArg().tokens,i=t.consumeArg().tokens,a=t.consumeArg().tokens,o=t.macros.get(`|`),s=t.macros.get(`\\|`);t.macros.beginGroup();var c=t=>n=>{e&&(n.macros.set(`|`,o),i.length&&n.macros.set(`\\|`,s));var a=t;return!t&&i.length&&n.future().text===`|`&&(n.popToken(),a=!0),{tokens:a?i:r,numArgs:0}};t.macros.set(`|`,c(!1)),i.length&&t.macros.set(`\\|`,c(!0));var l=t.consumeArg().tokens,u=t.expandTokens([...a,...l,...n]);return t.macros.endGroup(),{tokens:u.reverse(),numArgs:0}};Y(`\\bra@ket`,hm(!1)),Y(`\\bra@set`,hm(!0)),Y(`\\Braket`,`\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}`),Y(`\\Set`,`\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}`),Y(`\\set`,`\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}`),Y(`\\angln`,`{\\angl n}`),Y(`\\blue`,`\\textcolor{##6495ed}{#1}`),Y(`\\orange`,`\\textcolor{##ffa500}{#1}`),Y(`\\pink`,`\\textcolor{##ff00af}{#1}`),Y(`\\red`,`\\textcolor{##df0030}{#1}`),Y(`\\green`,`\\textcolor{##28ae7b}{#1}`),Y(`\\gray`,`\\textcolor{gray}{#1}`),Y(`\\purple`,`\\textcolor{##9d38bd}{#1}`),Y(`\\blueA`,`\\textcolor{##ccfaff}{#1}`),Y(`\\blueB`,`\\textcolor{##80f6ff}{#1}`),Y(`\\blueC`,`\\textcolor{##63d9ea}{#1}`),Y(`\\blueD`,`\\textcolor{##11accd}{#1}`),Y(`\\blueE`,`\\textcolor{##0c7f99}{#1}`),Y(`\\tealA`,`\\textcolor{##94fff5}{#1}`),Y(`\\tealB`,`\\textcolor{##26edd5}{#1}`),Y(`\\tealC`,`\\textcolor{##01d1c1}{#1}`),Y(`\\tealD`,`\\textcolor{##01a995}{#1}`),Y(`\\tealE`,`\\textcolor{##208170}{#1}`),Y(`\\greenA`,`\\textcolor{##b6ffb0}{#1}`),Y(`\\greenB`,`\\textcolor{##8af281}{#1}`),Y(`\\greenC`,`\\textcolor{##74cf70}{#1}`),Y(`\\greenD`,`\\textcolor{##1fab54}{#1}`),Y(`\\greenE`,`\\textcolor{##0d923f}{#1}`),Y(`\\goldA`,`\\textcolor{##ffd0a9}{#1}`),Y(`\\goldB`,`\\textcolor{##ffbb71}{#1}`),Y(`\\goldC`,`\\textcolor{##ff9c39}{#1}`),Y(`\\goldD`,`\\textcolor{##e07d10}{#1}`),Y(`\\goldE`,`\\textcolor{##a75a05}{#1}`),Y(`\\redA`,`\\textcolor{##fca9a9}{#1}`),Y(`\\redB`,`\\textcolor{##ff8482}{#1}`),Y(`\\redC`,`\\textcolor{##f9685d}{#1}`),Y(`\\redD`,`\\textcolor{##e84d39}{#1}`),Y(`\\redE`,`\\textcolor{##bc2612}{#1}`),Y(`\\maroonA`,`\\textcolor{##ffbde0}{#1}`),Y(`\\maroonB`,`\\textcolor{##ff92c6}{#1}`),Y(`\\maroonC`,`\\textcolor{##ed5fa6}{#1}`),Y(`\\maroonD`,`\\textcolor{##ca337c}{#1}`),Y(`\\maroonE`,`\\textcolor{##9e034e}{#1}`),Y(`\\purpleA`,`\\textcolor{##ddd7ff}{#1}`),Y(`\\purpleB`,`\\textcolor{##c6b9fc}{#1}`),Y(`\\purpleC`,`\\textcolor{##aa87ff}{#1}`),Y(`\\purpleD`,`\\textcolor{##7854ab}{#1}`),Y(`\\purpleE`,`\\textcolor{##543b78}{#1}`),Y(`\\mintA`,`\\textcolor{##f5f9e8}{#1}`),Y(`\\mintB`,`\\textcolor{##edf2df}{#1}`),Y(`\\mintC`,`\\textcolor{##e0e5cc}{#1}`),Y(`\\grayA`,`\\textcolor{##f6f7f7}{#1}`),Y(`\\grayB`,`\\textcolor{##f0f1f2}{#1}`),Y(`\\grayC`,`\\textcolor{##e3e5e6}{#1}`),Y(`\\grayD`,`\\textcolor{##d6d8da}{#1}`),Y(`\\grayE`,`\\textcolor{##babec2}{#1}`),Y(`\\grayF`,`\\textcolor{##888d93}{#1}`),Y(`\\grayG`,`\\textcolor{##626569}{#1}`),Y(`\\grayH`,`\\textcolor{##3b3e40}{#1}`),Y(`\\grayI`,`\\textcolor{##21242c}{#1}`),Y(`\\kaBlue`,`\\textcolor{##314453}{#1}`),Y(`\\kaGreen`,`\\textcolor{##71B307}{#1}`);var gm={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},_m=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new sm(cm,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new om(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){for(var t of e)this.stack.push(t)}scanArgument(e){var t,n,r;if(e){if(this.consumeSpaces(),this.future().text!==`[`)return null;t=this.popToken();var i=this.consumeArg([`]`]);r=i.tokens,n=i.end}else{var a=this.consumeArg();r=a.tokens,t=a.start,n=a.end}return this.pushToken(new df(`EOF`,n.loc)),this.pushTokens(r),new df(``,uf.range(t,n))}consumeSpaces(){for(;this.future().text===` `;)this.stack.pop()}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var r=this.future(),i,a=0,o=0;do{if(i=this.popToken(),t.push(i),i.text===`{`)++a;else if(i.text===`}`){if(--a===-1)throw new N(`Extra }`,i)}else if(i.text===`EOF`)throw new N(`Unexpected end of input in a macro argument, expected '`+(e&&n?e[o]:`}`)+`'`,i);if(e&&n){if((a===0||a===1&&e[o]===`{`)&&i.text===e[o]){if(++o===e.length){t.splice(-o,o);break}}else o=0}}while(a!==0||n);return r.text===`{`&&t[t.length-1].text===`}`&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:r,end:i}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new N(`The length of delimiters doesn't match the number of args!`);for(var n=t[0],r=0;r<n.length;r++){var i=this.popToken();if(n[r]!==i.text)throw new N(`Use of the macro doesn't match its definition`,i)}}for(var a=[],o=0;o<e;o++)a.push(this.consumeArg(t&&t[o+1]).tokens);return a}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new N(`Too many expansions: infinite loop or need to increase maxExpand setting`)}expandOnce(e){var t=this.popToken(),n=t.text,r=t.noexpand?null:this._getExpansion(n);if(r==null||e&&r.unexpandable){if(e&&r==null&&n[0]===`\\`&&!this.isDefined(n))throw new N(`Undefined control sequence: `+n);return this.pushToken(t),!1}this.countExpansion(1);var i=r.tokens,a=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){for(var o=[],s=i.length-1;s>=0;--s){var c=i[s];if(c.text===`#`){if(s===0)throw new N(`Incomplete placeholder at end of macro body`,c);if((c=i[--s]).text===`#`)o.push(c);else if(/^[1-9]$/.test(c.text)){var l=a[c.text-1];if(l===void 0)throw new N(`Not a valid argument number`,c);for(var u=l.length-1;u>=0;--u)o.push(l[u])}else throw new N(`Not a valid argument number`,c)}else o.push(c)}i=o.reverse()}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text=`\\relax`),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new df(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&=(r.noexpand=!1,!1),t.push(r)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(e=>e.text).join(``)}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var r=typeof t==`function`?t(this):t;if(typeof r==`string`){var i=0;if(r.includes(`#`))for(var a=r.replace(/##/g,``);a.includes(`#`+(i+1));)++i;for(var o=new om(r,this.settings),s=[],c=o.lex();c.text!==`EOF`;)s.push(c),c=o.lex();return s.reverse(),{tokens:s,numArgs:i}}return r}isDefined(e){return this.macros.has(e)||Object.prototype.hasOwnProperty.call(em,e)||Object.prototype.hasOwnProperty.call(no.math,e)||Object.prototype.hasOwnProperty.call(no.text,e)||Object.prototype.hasOwnProperty.call(gm,e)}isExpandable(e){var t=this.macros.get(e);return t==null?Object.prototype.hasOwnProperty.call(em,e)&&!em[e].primitive:typeof t==`string`||typeof t==`function`||!t.unexpandable}},vm=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,ym=Object.freeze({"₊":`+`,"₋":`-`,"₌":`=`,"₍":`(`,"₎":`)`,"₀":`0`,"₁":`1`,"₂":`2`,"₃":`3`,"₄":`4`,"₅":`5`,"₆":`6`,"₇":`7`,"₈":`8`,"₉":`9`,ₐ:`a`,ₑ:`e`,ₕ:`h`,ᵢ:`i`,ⱼ:`j`,ₖ:`k`,ₗ:`l`,ₘ:`m`,ₙ:`n`,ₒ:`o`,ₚ:`p`,ᵣ:`r`,ₛ:`s`,ₜ:`t`,ᵤ:`u`,ᵥ:`v`,ₓ:`x`,ᵦ:`β`,ᵧ:`γ`,ᵨ:`ρ`,ᵩ:`ϕ`,ᵪ:`χ`,"⁺":`+`,"⁻":`-`,"⁼":`=`,"⁽":`(`,"⁾":`)`,"⁰":`0`,"¹":`1`,"²":`2`,"³":`3`,"⁴":`4`,"⁵":`5`,"⁶":`6`,"⁷":`7`,"⁸":`8`,"⁹":`9`,ᴬ:`A`,ᴮ:`B`,ᴰ:`D`,ᴱ:`E`,ᴳ:`G`,ᴴ:`H`,ᴵ:`I`,ᴶ:`J`,ᴷ:`K`,ᴸ:`L`,ᴹ:`M`,ᴺ:`N`,ᴼ:`O`,ᴾ:`P`,ᴿ:`R`,ᵀ:`T`,ᵁ:`U`,ⱽ:`V`,ᵂ:`W`,ᵃ:`a`,ᵇ:`b`,ᶜ:`c`,ᵈ:`d`,ᵉ:`e`,ᶠ:`f`,ᵍ:`g`,ʰ:`h`,ⁱ:`i`,ʲ:`j`,ᵏ:`k`,ˡ:`l`,ᵐ:`m`,ⁿ:`n`,ᵒ:`o`,ᵖ:`p`,ʳ:`r`,ˢ:`s`,ᵗ:`t`,ᵘ:`u`,ᵛ:`v`,ʷ:`w`,ˣ:`x`,ʸ:`y`,ᶻ:`z`,ᵝ:`β`,ᵞ:`γ`,ᵟ:`δ`,ᵠ:`ϕ`,ᵡ:`χ`,ᶿ:`θ`}),bm={"́":{text:`\\'`,math:`\\acute`},"̀":{text:"\\`",math:`\\grave`},"̈":{text:`\\"`,math:`\\ddot`},"̃":{text:`\\~`,math:`\\tilde`},"̄":{text:`\\=`,math:`\\bar`},"̆":{text:`\\u`,math:`\\breve`},"̌":{text:`\\v`,math:`\\check`},"̂":{text:`\\^`,math:`\\hat`},"̇":{text:`\\.`,math:`\\dot`},"̊":{text:`\\r`,math:`\\mathring`},"̋":{text:`\\H`},"̧":{text:`\\c`}},xm={á:`á`,à:`à`,ä:`ä`,ǟ:`ǟ`,ã:`ã`,ā:`ā`,ă:`ă`,ắ:`ắ`,ằ:`ằ`,ẵ:`ẵ`,ǎ:`ǎ`,â:`â`,ấ:`ấ`,ầ:`ầ`,ẫ:`ẫ`,ȧ:`ȧ`,ǡ:`ǡ`,å:`å`,ǻ:`ǻ`,ḃ:`ḃ`,ć:`ć`,ḉ:`ḉ`,č:`č`,ĉ:`ĉ`,ċ:`ċ`,ç:`ç`,ď:`ď`,ḋ:`ḋ`,ḑ:`ḑ`,é:`é`,è:`è`,ë:`ë`,ẽ:`ẽ`,ē:`ē`,ḗ:`ḗ`,ḕ:`ḕ`,ĕ:`ĕ`,ḝ:`ḝ`,ě:`ě`,ê:`ê`,ế:`ế`,ề:`ề`,ễ:`ễ`,ė:`ė`,ȩ:`ȩ`,ḟ:`ḟ`,ǵ:`ǵ`,ḡ:`ḡ`,ğ:`ğ`,ǧ:`ǧ`,ĝ:`ĝ`,ġ:`ġ`,ģ:`ģ`,ḧ:`ḧ`,ȟ:`ȟ`,ĥ:`ĥ`,ḣ:`ḣ`,ḩ:`ḩ`,í:`í`,ì:`ì`,ï:`ï`,ḯ:`ḯ`,ĩ:`ĩ`,ī:`ī`,ĭ:`ĭ`,ǐ:`ǐ`,î:`î`,ǰ:`ǰ`,ĵ:`ĵ`,ḱ:`ḱ`,ǩ:`ǩ`,ķ:`ķ`,ĺ:`ĺ`,ľ:`ľ`,ļ:`ļ`,ḿ:`ḿ`,ṁ:`ṁ`,ń:`ń`,ǹ:`ǹ`,ñ:`ñ`,ň:`ň`,ṅ:`ṅ`,ņ:`ņ`,ó:`ó`,ò:`ò`,ö:`ö`,ȫ:`ȫ`,õ:`õ`,ṍ:`ṍ`,ṏ:`ṏ`,ȭ:`ȭ`,ō:`ō`,ṓ:`ṓ`,ṑ:`ṑ`,ŏ:`ŏ`,ǒ:`ǒ`,ô:`ô`,ố:`ố`,ồ:`ồ`,ỗ:`ỗ`,ȯ:`ȯ`,ȱ:`ȱ`,ő:`ő`,ṕ:`ṕ`,ṗ:`ṗ`,ŕ:`ŕ`,ř:`ř`,ṙ:`ṙ`,ŗ:`ŗ`,ś:`ś`,ṥ:`ṥ`,š:`š`,ṧ:`ṧ`,ŝ:`ŝ`,ṡ:`ṡ`,ş:`ş`,ẗ:`ẗ`,ť:`ť`,ṫ:`ṫ`,ţ:`ţ`,ú:`ú`,ù:`ù`,ü:`ü`,ǘ:`ǘ`,ǜ:`ǜ`,ǖ:`ǖ`,ǚ:`ǚ`,ũ:`ũ`,ṹ:`ṹ`,ū:`ū`,ṻ:`ṻ`,ŭ:`ŭ`,ǔ:`ǔ`,û:`û`,ů:`ů`,ű:`ű`,ṽ:`ṽ`,ẃ:`ẃ`,ẁ:`ẁ`,ẅ:`ẅ`,ŵ:`ŵ`,ẇ:`ẇ`,ẘ:`ẘ`,ẍ:`ẍ`,ẋ:`ẋ`,ý:`ý`,ỳ:`ỳ`,ÿ:`ÿ`,ỹ:`ỹ`,ȳ:`ȳ`,ŷ:`ŷ`,ẏ:`ẏ`,ẙ:`ẙ`,ź:`ź`,ž:`ž`,ẑ:`ẑ`,ż:`ż`,Á:`Á`,À:`À`,Ä:`Ä`,Ǟ:`Ǟ`,Ã:`Ã`,Ā:`Ā`,Ă:`Ă`,Ắ:`Ắ`,Ằ:`Ằ`,Ẵ:`Ẵ`,Ǎ:`Ǎ`,Â:`Â`,Ấ:`Ấ`,Ầ:`Ầ`,Ẫ:`Ẫ`,Ȧ:`Ȧ`,Ǡ:`Ǡ`,Å:`Å`,Ǻ:`Ǻ`,Ḃ:`Ḃ`,Ć:`Ć`,Ḉ:`Ḉ`,Č:`Č`,Ĉ:`Ĉ`,Ċ:`Ċ`,Ç:`Ç`,Ď:`Ď`,Ḋ:`Ḋ`,Ḑ:`Ḑ`,É:`É`,È:`È`,Ë:`Ë`,Ẽ:`Ẽ`,Ē:`Ē`,Ḗ:`Ḗ`,Ḕ:`Ḕ`,Ĕ:`Ĕ`,Ḝ:`Ḝ`,Ě:`Ě`,Ê:`Ê`,Ế:`Ế`,Ề:`Ề`,Ễ:`Ễ`,Ė:`Ė`,Ȩ:`Ȩ`,Ḟ:`Ḟ`,Ǵ:`Ǵ`,Ḡ:`Ḡ`,Ğ:`Ğ`,Ǧ:`Ǧ`,Ĝ:`Ĝ`,Ġ:`Ġ`,Ģ:`Ģ`,Ḧ:`Ḧ`,Ȟ:`Ȟ`,Ĥ:`Ĥ`,Ḣ:`Ḣ`,Ḩ:`Ḩ`,Í:`Í`,Ì:`Ì`,Ï:`Ï`,Ḯ:`Ḯ`,Ĩ:`Ĩ`,Ī:`Ī`,Ĭ:`Ĭ`,Ǐ:`Ǐ`,Î:`Î`,İ:`İ`,Ĵ:`Ĵ`,Ḱ:`Ḱ`,Ǩ:`Ǩ`,Ķ:`Ķ`,Ĺ:`Ĺ`,Ľ:`Ľ`,Ļ:`Ļ`,Ḿ:`Ḿ`,Ṁ:`Ṁ`,Ń:`Ń`,Ǹ:`Ǹ`,Ñ:`Ñ`,Ň:`Ň`,Ṅ:`Ṅ`,Ņ:`Ņ`,Ó:`Ó`,Ò:`Ò`,Ö:`Ö`,Ȫ:`Ȫ`,Õ:`Õ`,Ṍ:`Ṍ`,Ṏ:`Ṏ`,Ȭ:`Ȭ`,Ō:`Ō`,Ṓ:`Ṓ`,Ṑ:`Ṑ`,Ŏ:`Ŏ`,Ǒ:`Ǒ`,Ô:`Ô`,Ố:`Ố`,Ồ:`Ồ`,Ỗ:`Ỗ`,Ȯ:`Ȯ`,Ȱ:`Ȱ`,Ő:`Ő`,Ṕ:`Ṕ`,Ṗ:`Ṗ`,Ŕ:`Ŕ`,Ř:`Ř`,Ṙ:`Ṙ`,Ŗ:`Ŗ`,Ś:`Ś`,Ṥ:`Ṥ`,Š:`Š`,Ṧ:`Ṧ`,Ŝ:`Ŝ`,Ṡ:`Ṡ`,Ş:`Ş`,Ť:`Ť`,Ṫ:`Ṫ`,Ţ:`Ţ`,Ú:`Ú`,Ù:`Ù`,Ü:`Ü`,Ǘ:`Ǘ`,Ǜ:`Ǜ`,Ǖ:`Ǖ`,Ǚ:`Ǚ`,Ũ:`Ũ`,Ṹ:`Ṹ`,Ū:`Ū`,Ṻ:`Ṻ`,Ŭ:`Ŭ`,Ǔ:`Ǔ`,Û:`Û`,Ů:`Ů`,Ű:`Ű`,Ṽ:`Ṽ`,Ẃ:`Ẃ`,Ẁ:`Ẁ`,Ẅ:`Ẅ`,Ŵ:`Ŵ`,Ẇ:`Ẇ`,Ẍ:`Ẍ`,Ẋ:`Ẋ`,Ý:`Ý`,Ỳ:`Ỳ`,Ÿ:`Ÿ`,Ỹ:`Ỹ`,Ȳ:`Ȳ`,Ŷ:`Ŷ`,Ẏ:`Ẏ`,Ź:`Ź`,Ž:`Ž`,Ẑ:`Ẑ`,Ż:`Ż`,ά:`ά`,ὰ:`ὰ`,ᾱ:`ᾱ`,ᾰ:`ᾰ`,έ:`έ`,ὲ:`ὲ`,ή:`ή`,ὴ:`ὴ`,ί:`ί`,ὶ:`ὶ`,ϊ:`ϊ`,ΐ:`ΐ`,ῒ:`ῒ`,ῑ:`ῑ`,ῐ:`ῐ`,ό:`ό`,ὸ:`ὸ`,ύ:`ύ`,ὺ:`ὺ`,ϋ:`ϋ`,ΰ:`ΰ`,ῢ:`ῢ`,ῡ:`ῡ`,ῠ:`ῠ`,ώ:`ώ`,ὼ:`ὼ`,Ύ:`Ύ`,Ὺ:`Ὺ`,Ϋ:`Ϋ`,Ῡ:`Ῡ`,Ῠ:`Ῠ`,Ώ:`Ώ`,Ὼ:`Ὼ`},Sm=class e{constructor(e,t){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode=`math`,this.gullet=new _m(e,t,this.mode),this.settings=t,this.leftrightDepth=0,this.nextToken=null}expect(e,t){if(t===void 0&&(t=!0),this.fetch().text!==e)throw new N(`Expected '`+e+`', got '`+this.fetch().text+`'`,this.fetch());t&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken??=this.gullet.expandNextToken(),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set(`\\color`,`\\textcolor`);try{var e=this.parseExpression(!1);return this.expect(`EOF`),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var t=this.nextToken;this.consume(),this.gullet.pushToken(new df(`}`)),this.gullet.pushTokens(e);var n=this.parseExpression(!1);return this.expect(`}`),this.nextToken=t,n}parseExpression(t,n){for(var r=[];;){this.mode===`math`&&this.consumeSpaces();var i=this.fetch();if(e.endOfExpression.has(i.text)||n&&i.text===n||t&&em[i.text]&&em[i.text].infix)break;var a=this.parseAtom(n);if(!a)break;a.type!==`internal`&&r.push(a)}return this.mode===`text`&&this.formLigatures(r),this.handleInfixNodes(r)}handleInfixNodes(e){for(var t=-1,n,r=0;r<e.length;r++){var i=e[r];if(i.type===`infix`){if(t!==-1)throw new N(`only one infix operator per group`,i.token);t=r,n=i.replaceWith}}if(t!==-1&&n){var a,o,s=e.slice(0,t),c=e.slice(t+1);return a=s.length===1&&s[0].type===`ordgroup`?s[0]:{type:`ordgroup`,mode:this.mode,body:s},o=c.length===1&&c[0].type===`ordgroup`?c[0]:{type:`ordgroup`,mode:this.mode,body:c},[n===`\\\\abovefrac`?this.callFunction(n,[a,e[t],o],[]):this.callFunction(n,[a,o],[])]}return e}handleSupSubscript(e){var t=this.fetch(),n=t.text;this.consume(),this.consumeSpaces();var r;do r=this.parseGroup(e);while(r?.type===`internal`);if(!r)throw new N(`Expected group after '`+n+`'`,t);return r}formatUnsupportedCmd(e){for(var t=[],n=0;n<e.length;n++)t.push({type:`textord`,mode:`text`,text:e[n]});var r={type:`text`,mode:this.mode,body:t};return{type:`color`,mode:this.mode,color:this.settings.errorColor,body:[r]}}parseAtom(e){var t=this.parseGroup(`atom`,e);if(t?.type===`internal`||this.mode===`text`)return t;for(var n,r;;){this.consumeSpaces();var i=this.fetch();if(i.text===`\\limits`||i.text===`\\nolimits`){if(t&&t.type===`op`)t.limits=i.text===`\\limits`,t.alwaysHandleSupSub=!0;else if(t&&t.type===`operatorname`)t.alwaysHandleSupSub&&(t.limits=i.text===`\\limits`);else throw new N(`Limit controls must follow a math operator`,i);this.consume()}else if(i.text===`^`){if(n)throw new N(`Double superscript`,i);n=this.handleSupSubscript(`superscript`)}else if(i.text===`_`){if(r)throw new N(`Double subscript`,i);r=this.handleSupSubscript(`subscript`)}else if(i.text===`'`){if(n)throw new N(`Double superscript`,i);var a={type:`textord`,mode:this.mode,text:`\\prime`},o=[a];for(this.consume();this.fetch().text===`'`;)o.push(a),this.consume();this.fetch().text===`^`&&o.push(this.handleSupSubscript(`superscript`)),n={type:`ordgroup`,mode:this.mode,body:o}}else if(ym[i.text]){var s=vm.test(i.text),c=[];for(c.push(new df(ym[i.text])),this.consume();;){var l=this.fetch().text;if(!ym[l]||vm.test(l)!==s)break;c.unshift(new df(ym[l])),this.consume()}var u=this.subparse(c);s?r={type:`ordgroup`,mode:`math`,body:u}:n={type:`ordgroup`,mode:`math`,body:u}}else break}return n&&r?{type:`supsub`,mode:this.mode,base:t,sup:n,sub:r}:n?{type:`supsub`,mode:this.mode,base:t,sup:n}:r?{type:`supsub`,mode:this.mode,base:t,sub:r}:t}parseFunction(e,t){var n=this.fetch(),r=n.text,i=em[r];if(!i)return null;if(this.consume(),t&&t!==`atom`&&!i.allowedInArgument)throw new N(`Got function '`+r+`' with no arguments`+(t?` as `+t:``),n);if(this.mode===`text`&&!i.allowedInText)throw new N(`Can't use function '`+r+`' in text mode`,n);if(this.mode===`math`&&i.allowedInMath===!1)throw new N(`Can't use function '`+r+`' in math mode`,n);var a=this.parseArguments(r,i),o=a.args,s=a.optArgs;return this.callFunction(r,o,s,n,e)}callFunction(e,t,n,r,i){var a={funcName:e,parser:this,token:r,breakOnTokenText:i},o=em[e];if(o&&o.handler)return o.handler(a,t,n);throw new N(`No function handler for `+e)}parseArguments(e,t){var n=t.numOptionalArgs??0,r=t.numArgs+n;if(r===0)return{args:[],optArgs:[]};for(var i=[],a=[],o=0;o<r;o++){var s=t.argTypes?.[o],c=o<n;(`primitive`in t&&t.primitive&&s==null||t.type===`sqrt`&&o===1&&a[0]==null)&&(s=`primitive`);var l=this.parseGroupOfType(`argument to '`+e+`'`,s,c);if(c)a.push(l);else if(l!=null)i.push(l);else throw new N(`Null argument, please report this as a bug`)}return{args:i,optArgs:a}}parseGroupOfType(e,t,n){switch(t){case`color`:return this.parseColorGroup(n);case`size`:return this.parseSizeGroup(n);case`url`:return this.parseUrlGroup(n);case`math`:case`text`:return this.parseArgumentGroup(n,t);case`hbox`:var r=this.parseArgumentGroup(n,`text`);return r==null?null:{type:`styling`,mode:r.mode,body:[r],style:`text`,resetFont:!0};case`raw`:this.gullet.consumeSpaces();var i=this.gullet.lexer.catcodes[`%`];this.gullet.lexer.setCatcode(`%`,12);var a=this.parseStringGroup(n);return this.gullet.lexer.setCatcode(`%`,i),a==null?null:{type:`raw`,mode:`text`,string:a.text};case`primitive`:if(n)throw new N(`A primitive argument cannot be optional`);var o=this.parseGroup(e);if(o==null)throw new N(`Expected group as `+e,this.fetch());return o;case`original`:case void 0:return this.parseArgumentGroup(n);default:throw new N(`Unknown group type as `+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===` `;)this.consume()}parseStringGroup(e){var t=this.gullet.scanArgument(e);if(t==null)return null;for(var n=``,r;(r=this.fetch()).text!==`EOF`;)n+=r.text,this.consume();return this.consume(),t.text=n,t}parseRegexGroup(e,t){for(var n=this.fetch(),r=n,i=``,a;(a=this.fetch()).text!==`EOF`&&e.test(i+a.text);)r=a,i+=r.text,this.consume();if(i===``)throw new N(`Invalid `+t+`: '`+n.text+`'`,n);return n.range(r,i)}parseColorGroup(e){var t=this.parseStringGroup(e);if(t==null)return null;var n=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);if(!n)throw new N(`Invalid color: '`+t.text+`'`,t);var r=n[0];return/^[0-9a-f]{6}$/i.test(r)&&(r=`#`+r),{type:`color-token`,mode:this.mode,color:r}}parseSizeGroup(e){var t,n=!1;if(this.gullet.consumeSpaces(),!(t=!e&&this.gullet.future().text!==`{`?this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,`size`):this.parseStringGroup(e)))return null;!e&&t.text.length===0&&(t.text=`0pt`,n=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);if(!r)throw new N(`Invalid size: '`+t.text+`'`,t);var i={number:+(r[1]+r[2]),unit:r[3]};if(!ca(i))throw new N(`Invalid unit: '`+i.unit+`'`,t);return{type:`size`,mode:this.mode,value:i,isBlank:n}}parseUrlGroup(e){var t=this.gullet.lexer.catcodes[`%`],n=this.gullet.lexer.catcodes[`~`];this.gullet.lexer.setCatcode(`%`,13),this.gullet.lexer.setCatcode(`~`,12);var r=this.parseStringGroup(e);if(this.gullet.lexer.setCatcode(`%`,t),this.gullet.lexer.setCatcode(`~`,n),r==null)return null;var i=r.text.replace(/\\([#$%&~_^{}])/g,`$1`);return{type:`url`,mode:this.mode,url:i}}parseArgumentGroup(e,t){var n=this.gullet.scanArgument(e);if(n==null)return null;var r=this.mode;t&&this.switchMode(t),this.gullet.beginGroup();var i=this.parseExpression(!1,`EOF`);this.expect(`EOF`),this.gullet.endGroup();var a={type:`ordgroup`,mode:this.mode,loc:n.loc,body:i};return t&&this.switchMode(r),a}parseGroup(e,t){var n=this.fetch(),r=n.text,i;if(r===`{`||r===`\\begingroup`){this.consume();var a=r===`{`?`}`:`\\endgroup`;this.gullet.beginGroup();var o=this.parseExpression(!1,a),s=this.fetch();this.expect(a),this.gullet.endGroup(),i={type:`ordgroup`,mode:this.mode,loc:uf.range(n,s),body:o,semisimple:r===`\\begingroup`||void 0}}else if((i=this.parseFunction(t,e)||this.parseSymbol())==null&&r[0]===`\\`&&!Object.prototype.hasOwnProperty.call(gm,r)){if(this.settings.throwOnError)throw new N(`Undefined control sequence: `+r,n);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var t=e.length-1,n=0;n<t;++n){var r=e[n];if(r.type===`textord`){var i=r.text,a=e[n+1];if(a&&a.type===`textord`){if(i===`-`&&a.text===`-`){var o=e[n+2];n+1<t&&o&&o.type===`textord`&&o.text===`-`?(e.splice(n,3,{type:`textord`,mode:`text`,loc:uf.range(r,o),text:`---`}),t-=2):(e.splice(n,2,{type:`textord`,mode:`text`,loc:uf.range(r,a),text:`--`}),--t)}(i===`'`||i==="`")&&a.text===i&&(e.splice(n,2,{type:`textord`,mode:`text`,loc:uf.range(r,a),text:i+i}),--t)}}}}parseSymbol(){var e=this.fetch(),t=e.text;if(/^\\verb[^a-zA-Z]/.test(t)){this.consume();var n=t.slice(5),r=n.charAt(0)===`*`;if(r&&(n=n.slice(1)),n.length<2||n.charAt(0)!==n.slice(-1))throw new N(`\\verb assertion failed --
                    please report what input caused this bug`);return n=n.slice(1,-1),{type:`verb`,mode:`text`,body:n,star:r}}Object.prototype.hasOwnProperty.call(xm,t[0])&&!no[this.mode][t[0]]&&(this.settings.strict&&this.mode===`math`&&gs({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Accented Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}),t=xm[t[0]]+t.slice(1));var i=im.exec(t);i&&((t=t.substring(0,i.index))===`i`?t=`ı`:t===`j`&&(t=`ȷ`));var a;if(no[this.mode][t]){this.settings.strict&&this.mode===`math`&&To.includes(t)&&gs({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Latin-1/Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e});var o=no[this.mode][t].group,s=uf.range(e);a=function(e){return su.has(e)}(o)?{type:`atom`,mode:this.mode,family:o,loc:s,text:t}:{type:o,mode:this.mode,loc:s,text:t}}else if(t.charCodeAt(0)>=128)this.settings.strict&&(vi(t.charCodeAt(0))?this.mode===`math`&&gs({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}):gs({strict:this.settings.strict,errorCode:`unknownSymbol`,errorMsg:`Unrecognized Unicode character "`+t[0]+`" (`+t.charCodeAt(0)+`)`,report:!0,token:e})),a={type:`textord`,mode:`text`,loc:uf.range(e),text:t};else return null;if(this.consume(),i)for(var c=0;c<i[0].length;c++){var l=i[0][c];if(!bm[l])throw new N(`Unknown accent ' `+l+`'`,e);var u=bm[l][this.mode]||bm[l].text;if(!u)throw new N(`Accent `+l+` unsupported in `+this.mode+` mode`,e);a={type:`accent`,mode:this.mode,loc:uf.range(e),label:u,isStretchy:!1,isShifty:!0,base:a}}return a}};Sm.endOfExpression=new Set([`}`,`\\endgroup`,`\\end`,`\\right`,`&`]);var Cm=function(e,t){if(!(typeof e==`string`||e instanceof String))throw TypeError(`KaTeX can only parse string typed expression`);var n=new Sm(e,t);delete n.gullet.macros.current[`\\df@tag`];var r=n.parse();if(delete n.gullet.macros.current[`\\current@color`],delete n.gullet.macros.current[`\\color`],n.gullet.macros.get(`\\df@tag`)){if(!t.displayMode)throw new N(`\\tag works only in display equations`);r=[{type:`tag`,mode:`text`,body:r,tag:n.subparse([new df(`\\df@tag`)])}]}return r},wm=function(e,t,n){t.textContent=``;var r=th(e,n).toNode();t.appendChild(r)};typeof document<`u`&&document.compatMode!==`CSS1Compat`&&(typeof console<`u`&&console.warn(`Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.`),wm=function(){throw new N(`KaTeX doesn't work in quirks mode.`)});var Tm=function(e,t){return th(e,t).toMarkup()},Em=function(e,t){return Cm(e,new si(t))},eh=function(e,t,n){if(n.throwOnError||!(e instanceof N))throw e;var r=U([`katex-error`],[new ba(t)]);return r.setAttribute(`title`,e.toString()),r.setAttribute(`style`,`color:`+n.errorColor),r},th=function(e,t){var n=new si(t);try{return wl(Cm(e,n),e,n)}catch(t){return eh(t,e,n)}},nh={version:`0.19.2`,render:wm,renderToString:Tm,ParseError:N,SETTINGS_SCHEMA:ai,__parse:Em,__renderToDomTree:th,__renderToHTMLTree:function(e,t){var n=new si(t);try{return Tl(Cm(e,n),n)}catch(t){return eh(t,e,n)}},__setFontMetrics:function(e,t){wa[e]=t},__defineSymbol:I,__defineFunction:G,__defineMacro:Y,__domTree:{Span:ga,Anchor:_a,SymbolNode:ba,SvgNode:xa,PathNode:Sa,LineNode:Ca}};function rh(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ih=rh();function ah(e){ih=e}var oh={exec:()=>null};function sh(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}var ch=/(^|[^\[])\^/g;function Z(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(ch,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var lh=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),uh=/(?!-[ \t])(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?/,dh=Z(/^ *([^\n ].*)\n {0,3}(delimiter)/).replace(`delimiter`,uh).getRegex(),fh=/\[[\t\fxX\p{Z}]\]/u,ph={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,leadingSpaceTabGlobal:/^[ \t]+/gm,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,setextContinuationIndent:/\n[ \t]+/g,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:Z(/^marker[ \t]+\S/,`u`).replace(`marker`,fh).getRegex(),listReplaceTask:Z(/^marker[ \t]+/,`u`).replace(`marker`,fh).getRegex(),listTaskCheckbox:fh,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:Z(/^header(?:\n|$)/).replace(`header`,dh).getRegex(),tableDelimiter:/[:|]/,tableDelimiterRow:Z(/^(?=[- \t]*[:|])[ \t]*delimiter$/).replace(`delimiter`,uh).getRegex(),tableContent:/[^ \t\r\n]/,tableRowBlankLine:/\n[ \t]*$/,tableAlignChars:/^\||\|[ \t]*$/g,tableAlignRight:/^[ \t]*-+:[ \t]*$/,tableAlignCenter:/^[ \t]*:-+:[ \t]*$/,tableAlignLeft:/^[ \t]*:-+[ \t]*$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}\p{M}\p{Cf}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:ch,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:sh(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:sh(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:sh(e=>RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:sh(e=>RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:sh(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:sh(e=>RegExp(`^ {0,${e}}(?:</?(?:${xh})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:sh(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},mh=/^(?:[ \t]*(?:\n|$))+/,hh=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,gh=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,_h=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,vh=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,yh=/ {0,3}#{1,6}(?:[ \t\n]|$)/,bh=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,xh=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,Sh=Z(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,xh).getRegex(),Ch=/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,wh=(e,t,n=ph.listInterruptsParagraph)=>Z(e).replace(`listInterrupt`,n).replace(/bull/g,bh).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,Sh).getRegex(),Th=wh(Ch,yh),Eh=/^(?:bull |blockCode)/,eg=/^(?:[ \t]*(?:\n|$)|listInterrupt|fences|blockquote|heading|hr|html)/,tg=/\n(?:[ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html)/,ng={...ph,lheadingStartBlocker:wh(Eh,yh),lheadingLineInterrupt:wh(eg,yh),lheadingContInterrupt:wh(tg,yh)},rg=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,ig=/^[^\n]+/,ag=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,og=Z(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,ag).replace(`title`,/(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(),sg=Z(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,bh).getRegex(),cg=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,lg=Z(`^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,cg).replace(`tag`,xh).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),ug=(e,t=yh,n=!1)=>Z(rg).replace(`hr`,_h).replace(`heading`,t).replace(`|lheading`,``).replace(n?`table`:`|table`,n?ng.tableHeader:``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,Sh).getRegex(),dg=ug(ng.listInterruptsParagraph),fg=ug(ng.listInterruptsParagraph,yh,!0),pg=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,mg=ug(pg),hg=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,gg=e=>Z(/^(first)(?:next)*/).replace(`first`,Z(hg).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,Z(hg).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,e).getRegex(),_g={blockquote:gg(mg),code:hh,def:og,fences:gh,heading:vh,hr:_h,html:lg,lheading:Th,lheadingAfterDef:Z(Th).replace(`(?: {4}| {0,3}\\t)|`,``).getRegex(),list:sg,newline:mh,paragraph:dg,table:oh,text:ig},vg=Z(/^header(?:\n((?:(?! *\n|hr|heading|blockquote|code|fences|list|html).*(?:\n|$))*)\n*|$)/).replace(`header`,dh).replace(`hr`,_h).replace(`heading`,yh).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,pg).replace(`html`,Sh).getRegex(),yg={..._g,table:vg,paragraph:fg},bg=/ {0,3}#{1,6}(?:\s|$)/,xg=wh(Ch,bg,/bull /),Sg={..._g,blockquote:gg(ug(pg,bg)),html:Z(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,cg).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:oh,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Z(rg).replace(`hr`,_h).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`lheading`,xg).getRegex()},Cg=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,wg=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Tg=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Eg=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,e_=/[\p{P}\p{S}]/u,t_=/[\s\p{P}\p{S}]/u,n_=/[^\s\p{P}\p{S}]/u,r_=Z(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,t_).getRegex(),i_=/[\p{Pi}\p{Ps}"']/u,a_=/(?!~)[\p{P}\p{S}]/u,o_=/(?!~)[\s\p{P}\p{S}]/u,s_=/(?:[^\s\p{P}\p{S}]|~)/u,c_=Z(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,lh?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(),l_=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,u_=Z(l_,`u`).replace(/punct/g,e_).getRegex(),d_=Z(l_,`u`).replace(/punct/g,a_).getRegex(),f_=Z(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,i_).replace(/punct/g,e_).getRegex(),p_=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,m_=Z(p_,`gu`).replace(/notPunctSpace/g,n_).replace(/punctSpace/g,t_).replace(/punct/g,e_).getRegex(),h_=Z(p_,`gu`).replace(/\(\?=\[\\s\]\|\$\)/g,`(?=~*(?:[\\s]|$))`).replace(/\(\?=punctSpace\|\$\)/g,`(?=~*(?:punctSpace|$))`).replace(/\(\?=notPunctSpace\)/g,`(?=~*${n_.source})`).replace(/\(\?=punct\)/g,`(?=~*punct)`).replace(/notPunctSpace/g,s_).replace(/punctSpace/g,o_).replace(/punct/g,a_).getRegex(),g_=Z(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,n_).replace(/punctSpace/g,t_).replace(/punct/g,e_).getRegex(),__=Z(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,n_).replace(/punctSpace/g,t_).replace(/punct/g,e_).getRegex(),v_=Z(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,n_).replace(/punctSpace/g,t_).replace(/punct/g,e_).getRegex(),y_=Z(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,e_).getRegex(),b_=Z(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,n_).replace(/punctSpace/g,t_).replace(/punct/g,e_).getRegex(),x_=/\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g,S_=Z(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,e_).getRegex(),C_=Z(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),w_=Z(cg).replace(`(?:-->|$)`,`-->`).getRegex(),T_=Z(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,w_).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),E_=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,e1=Z(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,E_).getRegex(),t1=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,n1=Z(/\((?:char)*\)/).replace(`char`,t1).getRegex(),r1=Z(/\((?:char|p1)*\)/).replace(`char`,t1).replace(`p1`,n1).getRegex(),i1=Z(/\((?:char|p2)*\)/).replace(`char`,t1).replace(`p2`,r1).getRegex(),a1=Z(/(?!<)(?:char|p3)+/).replace(`char`,t1).replace(`p3`,i1).getRegex(),o1=Z(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,e1).replace(`href`,Z(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,a1).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),s1=Z(/^!?\[(label)\]\[(ref)\]/).replace(`label`,e1).replace(`ref`,ag).getRegex(),c1=Z(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,ag).getRegex(),l1=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,u1=Z(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,E_).getRegex(),d1=Z(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,Z(/^!?\[(label)\]\[(ref)\]/).replace(`label`,u1).replace(`ref`,l1).getRegex()).replace(`nolink`,Z(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,l1).getRegex()).getRegex(),f1=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,p1=/[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,m1=Z(/[A-Za-z0-9._+-]+@domain/).replace(`domain`,p1).getRegex(),h1=Z(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,m1).getRegex(),g1={anyPunctuation:x_,anyPunctuationOutsideCode:S_,autolink:C_,blockSkip:c_,br:Tg,code:wg,del:oh,delLDelim:oh,delRDelim:oh,emStrongLDelim:u_,emStrongRDelimAst:m_,emStrongRDelimUnd:__,escape:Cg,link:o1,nolink:c1,punctuation:r_,reflink:s1,reflinkSearch:d1,tag:T_,text:Eg,url:oh},_1={...g1,emStrongLDelim:f_,emStrongRDelimAst:g_,emStrongRDelimUnd:v_,link:Z(/^!?\[(label)\]\((.*?)\)/).replace(`label`,e1).getRegex(),reflink:Z(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,e1).getRegex()};function v1(e){return Z(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace(`emailHead`,e?/[A-Za-z0-9.+-]+(?=@)|/:``).replace(`emailAhead`,e?/(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/:``).replace(`emailTail`,e?/|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/:``).replace(`protocolStart`,lh?`(?<![a-zA-Z])`:``).replace(`protocol`,f1).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,lh?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()}function y1(e){return Z(e).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()}var b1={...g1,emStrongRDelimAst:h_,emStrongLDelim:d_,delLDelim:y_,delRDelim:b_,url:Z(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,h1).replace(`protocol`,f1).replace(`email`,Z(m1).replace(`@`,`(@)`).getRegex()).getRegex(),del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:v1(!0)},x1={...b1,br:Z(Tg).replace(`{2,}`,`*`).getRegex(),text:y1(b1.text)},S1={bare:Z(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/,`g`).replace(`domain`,p1).getRegex(),urlStart:Z(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace(`protocol`,f1).getRegex(),text:v1(!1)},C1={...S1,text:y1(S1.text)},w1={normal:_g,gfm:yg,pedantic:Sg},T1={normal:g1,gfm:b1,breaks:x1,pedantic:_1},E1={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},e0=e=>E1[e];function t0(e,t){if(t){if(ng.escapeTest.test(e))return e.replace(ng.escapeReplace,e0)}else if(ng.escapeTestNoEncode.test(e))return e.replace(ng.escapeReplaceNoEncode,e0);return e}function n0(e){try{e=encodeURI(e).replace(ng.percentDecode,`%`)}catch{return null}return e}function r0(e,t){let n=e.replace(ng.findPipe,(e,t,n)=>{let r=t;for(;n[r-1]===`\\`;)r--;return(t-r)%2?`|`:` |`}).split(ng.splitPipe);if(ng.tableContent.test(n[0])||n.shift(),n.length>0&&!ng.tableContent.test(n[n.length-1])&&n.pop(),t)for(n.length>t&&(n.length=t);n.length<t;)n.push(``);for(let e=0;e<n.length;e++){let t=n[e],r=t.search(ng.tableContent);if(r===-1){n[e]=``;continue}let i=t.length;for(;!ng.tableContent.test(t[i-1]);)i--;n[e]=t.slice(r,i).replace(ng.slashPipe,`|`)}return n}function i0(e,t){let n=e.length;for(;n>0&&e[n-1]===t;)n--;return e.slice(0,n)}function a0(e){let t=e.length;for(;t>0;){let n=e.charCodeAt(t-1);if(n!==32&&n!==9&&n!==10)break;t--}return e.slice(0,t)}function o0(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&ng.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function s0(e,t=!1){let n=t?ng.multipleSpaceGlobal:ng.multipleSpaceTabGlobal,r=e.trim().replace(n,` `).toLowerCase();return r.includes(`ı`)?r.split(`ı`).map(e=>e.toUpperCase().toLowerCase()).join(`ı`):r.toUpperCase().toLowerCase()}function c0(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&--n<0)return r;return n>0?-2:-1}var l0=`?!.,:*_'"~`;function u0(e){return e>=48&&e<=57||e>=65&&e<=90||e>=97&&e<=122}var d0=new WeakMap;function f0(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function p0(e){let t={"*":[],_:[]},n={"*":[],_:[]},r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(t[a].push(i),n[a].push(s-i)),i=s-1}let i={"*":[],_:[]};for(let e of[`*`,`_`]){let t=n[e],r=Array(t.length),a=0;for(let e=t.length-1;e>=0;e--)a+=t[e],r[e]=a;i[e]=r}return{closerRunStarts:t,closerCharSuffix:i}}function m0(e){let t=d0.get(e);t&&(t.pop(),t.length===0&&d0.delete(e))}function h0(e,t,n){let r=d0.get(e)?.at(-1);return r?.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:f0(t).lastPossibleEmStrongCloserIndex[n]}function g0(e,t,n,r){let i=d0.get(e)?.at(-1),a;i&&i.maskedSrc===t?(i.closerRunIndex||=p0(t),a=i.closerRunIndex):a=p0(t);let o=a.closerRunStarts[n],s=0,c=o.length;for(;s<c;){let e=s+c>>>1;o[e]<r?s=e+1:c=e}return s<o.length?a.closerCharSuffix[n][s]:0}function _0(e,t){let n=d0.get(e)?.at(-1);return n?.maskedSrc===t?n.lastPossibleDelCloserIndex:f0(t).lastPossibleDelCloserIndex}function v0(e,t){let n=d0.get(e)?.at(-1)?.tag;return n&&n.currentSrc===t?n:void 0}function y0(e,t){let n=e.lastGt??=e.src.lastIndexOf(`>`);if(n<=t)return!1;let r=e.src,i=r.charCodeAt(t+1);return i===63?(e.lastPiEnd??=r.lastIndexOf(`?>`))>=t+2:i===33?r.charCodeAt(t+2)===45&&r.charCodeAt(t+3)===45?(e.lastCommentEnd??=r.lastIndexOf(`-->`))>=t+2:r.startsWith(`<![CDATA[`,t)?(e.lastCdataEnd??=r.lastIndexOf(`]]>`))>=t+9:n>=t+3:!0}function b0(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function x0(e,t,n){let r=n.blockquoteFenceClose.exec(e)?.[1];return r&&r[0]===t[0]&&r.length>=t.length}function S0(e,t){let n=0,r=0;for(;e[r]===` `||e[r]===`	`;){let i=e[r]===`	`?4-n%4:1;if(n+i>t)return n<t?` `.repeat(n+i-t)+e.slice(r+1):e.slice(r);n+=i,r++}return e.slice(r)}function C0(e){let t=``,n=0;for(let r=0;r<e.length;r++){let i=e[r],a=``,o=0,s=0,c=0,l=0,u=0;for(;u<i.length&&c<l+4;u++)if(i[u]===` `||i[u]===`	`)c+=i[u]===` `?1:4-c%4;else if(i[u]===`>`&&(!t||o<n))a+=` `.repeat(c-a.length)+`>`,c++,o++,s=u+1,l=c+ +(i[s]===` `||i[s]===`	`);else break;o!==n&&(t=``);let d=o?a+` `.repeat(c-a.length)+i.slice(u):i,f=d.slice(l);if(t){if(!x0(f,t,ng)){i[s]===`	`&&a.length%4!=3&&(a+=` `.repeat(4-a.length%4),s++),e[r]=a+i.slice(s);continue}t=``}else{if(ng.blockquoteListItemStart.test(f))break;t=ng.blockquoteFenceOpen.exec(f)?.[1]??``,n=o}e[r]=d}}var w0=T1.normal.tag,T0=T1.normal.autolink;function E0(e,t,n,r,i){let a=t.href,o=t.title||null,s=function(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(e[1]),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function ev(e,t,n){return e.includes(`	`)?e.replace(n.leadingSpaceTab,e=>b0(e,t)):e}function tv(e){let t=e.indexOf(`
`);return t<0?e:e.slice(0,t)}function nv(e,t,n){let r=t.listTextInterrupt.exec(e);return!r||n&&r[0]===`|`}function rv(e,t,{other:n}){if(e===`?`)return e;if(e)return x0(t,e,n)?``:e;let r=0;for(;r<3&&t[r]===` `;)r++;return t[r]===`<`||t[r]===`>`||n.blockquoteListItemStart.test(t)?`?`:t[r]!=="`"&&t[r]!==`~`?``:n.blockquoteFenceOpen.exec(t)?.[1]??``}function iv(e,t,n,r,i){let a=n.split(`
`),o=0,s=0;for(let n of e){if(!t.startsWith(n.raw,o))return;let e=s,c=n.raw.split(`
`);if(o+=n.raw.length,s+=c.length-1,n.type!==`code`||n.codeBlockStyle===`indented`)continue;let l=c.at(-1)?c:c.slice(0,-1),u=i.blockquoteFenceOpen.exec(l[0])?.[1],d=i.blockquoteFenceClose.exec(l.at(-1))?.[1];if(!u)continue;let f=i.indentCodeCompensation.exec(n.raw)?.[1].length??0,p=a.slice(e+1,e+l.length-+(d?.[0]===u[0]&&d.length>=u.length));if(!p.some(e=>e.includes(`	`)))continue;let m=p.map(e=>S0(e,r+f)).join(`
`);n.text=!m||m.endsWith(`
`)?m+`
`:m}}function av(e,t,n){let r=e,i;for(;!t.test(r)&&(i=n.other.nestedBlockMarker.exec(r));)r=r.slice(i[0].length);return r}function ov(e,t,n,r,i){if(!t.includes(`<`))return!1;let a=r.inline.tag===w0,o=r.inline.autolink===T0,s=a||o?v0(i,e)??{src:e,currentSrc:e}:void 0,c=s?s.src.length-e.length:0,l=s?s.lastGt??=s.src.lastIndexOf(`>`):0;if(a&&o&&l<=c+n)return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let u=c+n+i;if(a&&o&&l<=u)return!1;let d=e.slice(n+i),f=(!a||y0(s,u)?r.inline.tag.exec(d):null)||(!o||l>u?r.inline.autolink.exec(d):null);if(f){if(f[0].length>t.length-i)return!0;i+=f[0].length-1}}return!1}function sv(e){if(!e)return!1;let t=e.length-1;for(;t>=0&&e[t].type===`space`;){if(e[t].raw.includes(`
`))return!1;t--}let n=e[t];return!n||n.raw.endsWith(`
`)?!1:n.type===`paragraph`||n.type===`text`||n.type===`def`?!0:n.type===`list`?sv(n.items.at(-1)?.tokens):n.type===`blockquote`&&sv(n.tokens)}function cv(e,t){return t?.lineColumn?.(e.length-e.indexOf(`
`)-1)===-1}function lv(e,t){if(!e||!t.other.tableDelimiter.test(e[2]))return;let n=r0(e[1]),r=r0(e[2]);if(n.length===r.length)return[n,r]}var uv=new Set([`code`,`heading`,`hr`,`html`,`table`]),dv=class e{options;rules;lexer;constructor(e){this.options=e||ih}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.lexer?.state.lastToken?.type;if(!this.options.pedantic&&(t===`def`||this.options.gfm&&(t===`paragraph`||t===`text`)))return;let n=this.rules.block.code.exec(e);if(n){let e=this.options.pedantic?n[0]:o0(n[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=function(e,t,n,r){let i=n.other.indentCodeCompensation.exec(e);if(i===null)return t;let a=i[1].length;return t.split(`
`).map(t=>{let i=n.other.beginningSpace.exec(t);if(i===null)return t;let[o]=i,s=o.indexOf(`	`);if(s!==-1&&s<a){if(r)return` `.repeat(4-a)+t.slice(s+1);if(e[a]===`~`)return t}return t.slice(Math.min(o.length,a))}).join(`
`)}(e,t[3]||``,this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`);let r=t[2];if(r){let e=0,t=r.length;for(;e<t&&(r[e]===` `||r[e]===`	`);)e++;for(;t>e&&(r[t-1]===` `||r[t-1]===`	`);)t--;r=r.slice(e,t).replace(this.rules.inline.anyPunctuation,`$1`)}return{type:`code`,raw:e,lang:r,text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=i0(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:i0(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:i0(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let n=i0(t[0],`
`).split(`
`),r=n.length,i=[],a=[],{pedantic:o,gfm:s}=this.options,c=s&&!o,{state:l}=this.lexer,{other:u}=this.rules,{top:d,lineColumn:f,inBlockquote:p,lastToken:m}=l,h=t[0].includes(`	`),g=f&&h?new Map:void 0,_=0,v=0,y=0,b,x=``;l.inBlockquote=!0,l.lineColumn=g&&(e=>g.get(_-1-e)??0);try{for(;v<r;){let t=b?r:v;for(;t<r&&!u.blockquoteStart.test(n[t])&&!(t>v&&c&&u.tableDelimiterRow.test(n[t]));)t++;for(;t<r&&u.blockquoteStart.test(n[t]);)t++;let s=n.slice(v,t);h&&!b&&d&&!p&&C0(s);let S=y;for(let t=0;t<s.length;t++){let r=s[t];if(r[0]===`>`||u.blockquoteStart.test(r)){let t=r.indexOf(`>`)+1;r=r.slice(t);let n=r[0]===` `||r[0]===`	`;if(h){let i=(f?.(e.length-S)??0)+t;r[0]===`	`&&b?.type!==`blockquote`&&(r=ev(r,i,u)),g?.set(_,i+Number(n))}n&&(r=r.slice(1))}else!b&&t&&u.listSetextUnderline.test(r)?r=`    `+r.trimStart():b?.type===`list`&&c&&u.tableDelimiterRow.test(r)&&(r=r.trimStart());S+=n[v+t].length+1,_+=r.length+1,s[t]=r}let C=s.join(`
`);if(b){let e=b.raw+x,t=e+`
`+C;l.lastToken=a.at(-1),l.top=d;let o=this[b.type](t);a.push(o);let c=o.raw.slice(e.length).split(`
`).length-1;if(b.type===`blockquote`){t.slice(o.raw.length)===`
`&&(c=s.length);let e=i.pop();i.push(e.slice(0,Math.max(0,e.length-x.length-b.text.length))+o.text)}for(let e=0;e<c;e++){let t=n[v++];y+=t.length+1,b.type===`list`&&i.push(u.blockquoteStart.test(t)?s[e]:t)}if(b=void 0,v===r||!u.blockquoteStart.test(n[v]))break;continue}if(v=t,y=S,i.push(C),l.top=!0,l.lastToken=m,this.lexer.blockTokens(C,a,!0),t===r)break;let w=a.length-1;if(x=``,!o)for(;a[w]?.type===`space`;)x=a[w--].raw+x;let T=a[w]?.type;if(uv.has(T)||T===`list`&&!o&&!sv(a[w].items.at(-1)?.tokens))break;(T===`blockquote`||T===`list`)&&(b=a[w],a.length=w)}}finally{l.lineColumn=f,l.top=d,l.inBlockquote=p,l.lastToken=m}return{type:`blockquote`,raw:e.slice(0,y-1),tokens:a,text:i.join(`
`)}}}list(t){let{block:n,other:r}=this.rules,i=n.list.exec(t);if(i){let{state:a,inlineQueue:o}=this.lexer,{pedantic:s,gfm:c}=this.options,l=c&&!s;if(!s&&a.lastToken?.type===`text`&&!r.listInterruptsParagraph.test(t))return;let u=t,d=i[1].trim(),f=d.length>1,p={type:`list`,raw:``,ordered:f,start:f?+d.slice(0,-1):``,loose:!1,items:[]},m=r.listItemRegex(f?`\\d{1,9}\\`+d.slice(-1):s?`[*+-]`:`\\`+d),{lineColumn:h,top:g}=a,_=[],v=!1,y=!this.options.pedantic&&this.fences===e.prototype.fences&&!this.options.extensions?.block?.length,b=[];for(;t&&(i=m.exec(t))&&!n.hr.test(t);){let e=``,a,o=h?.(t.length)??0,u=t;t=t.slice(i[0].length);let d=tv(i[2]),f=i[1].length,m=s?b0(d,f):ev(d,o+f,r),g=r.blankLine.test(m),x=g?tv(t):``,S=g?1:m.search(r.nonSpaceChar);S>4&&(S=1);let C=s?2:f+S;if(s?e=m.replace(r.leadingSpaceTab,``):g||(m=m.slice(S),e=m),g&&r.blankLine.test(x))do t=t.slice(x.length+1),x=tv(t);while(t&&r.blankLine.test(x));else if(t){let i=r.nextBulletRegex(C),c=r.hrRegex(C),u=r.fencesBeginRegex(C),d=(s?r.pedanticHeadingBeginRegex:r.headingBeginRegex)(C),f=r.htmlBeginRegex(C),p=r.blockquoteBeginRegex(C),h=!1,_=s?-2:-1,v=0,y=0,b=``;for(;t;){let S=tv(t);if(x=s?S.replace(r.listReplaceNesting,`  `):S,i.test(x)||p.test(x)||u.test(x)||d.test(x)||f.test(x)||c.test(x))break;let w=s?x:ev(x,0,r);if(w.search(r.nonSpaceChar)>=C||r.blankLine.test(x))e+=`
`+w.slice(C),h=!1;else{if(g)break;let t=l&&r.tableDelimiterRow.test(x);if(!s&&!h){let i=!1,a=``;for(let s of e.slice(y).split(`
`)){if(b=rv(b,s,this.rules),_===-2)continue;let l=s.search(r.nonSpaceChar);if(y+=s.length+1,a&&(l<0||l>=_)){a=rv(a,s.slice(_),this.rules);continue}if(a=``,t&&l<0&&_>0&&!v){i=!0;continue}if(i&&l>=_+4)continue;if(i=!1,_>=0&&l>=0){let e=s.slice(l);if(l>=_+4||nv(e,r,t)||t&&r.blockquoteListItemStart.test(e)&&!r.listInterruptsParagraph.test(e))continue}_=-1;let u=t?b0(s,o+C):s,d=u.includes(`	`)?u:av(u,c,this.rules),f=d.search(r.nonSpaceChar);if(f<0)continue;let p=d.slice(f);if(f<4&&nv(p,r,t)){_=u.length-p.length;let e=u.indexOf(`>`);t&&e>=0&&e<_&&(_=e),v=d===u?_+4:0}else if(t&&d!==u&&!r.blockquoteStart.test(u)){if(p[0]===`<`){let t=d+e.slice(y-1);n.html.exec(t)?.[0]===t&&(a=`?`)}else a=r.blockquoteFenceOpen.exec(d)?.[1]??``;_=u.length-d.length,v=0,i=!0}else f<4&&"`~<".includes(p[0])&&(_=-2)}if(a||b&&b!==`?`)break;i&&(_=-1)}let i=m;if(!s&&!e.includes(`
`)&&!m.includes(`	`)&&(i=av(m,c,this.rules),r.blankLine.test(i)))break;let p=!h&&i.replace(r.tabCharGlobal,`    `).search(r.nonSpaceChar)>=4;if(!h){if(p&&_<0||u.test(i)||d.test(i)||f.test(i)||c.test(i))break;if(!s){let e=m.replace(r.nestedContainerMarkers,``);if(n.fences.test(e)||n.heading.test(e)||n.hr.test(e))break}}let S=!s&&r.listSetextUnderline.test(x)&&(p||h||!x.includes(`	`)&&n.lheading.test(`${m}
${x}`))?` `.repeat(p?v:_>=0&&!v?0:4)+x.trimStart():x;t&&((a??=new Set).add(e.length+1),S=x.trimStart());let T=!s&&!h&&w.startsWith(`    `)?n.list.exec(m):null;if(T?.[2]){let e=T[1].length,t=ev(T[2],e,r),n=t.search(r.nonSpaceChar);n>0&&n<=4&&!r.nestedBlockMarker.test(t.slice(n))&&w.search(r.nonSpaceChar)>=e+n&&r.listInterruptsParagraph.test(w.slice(e+n))&&(S=`    ${w}`)}e+=`
`+S,y=e.length+1,h=!0}g=r.blankLine.test(x),t=t.slice(S.length+1),m=w.slice(C)}}let w=u.slice(0,u.length-t.length);if(p.loose||(p.loose=v,v=r.doubleBlankLine.test(w)),a||l&&e.includes(`	`)&&e.split(`
`).some(e=>r.tableDelimiterRow.test(e.trimStart().replace(r.nestedContainerMarkers,``)))){let e=p.items.length;_[e]=t=>a?.has(p.items[e].text.length-t)?-1:o+C}p.items.push({type:`list_item`,raw:w,task:!!c&&r.listIsTask.test(e),loose:!1,text:e,tokens:[]}),y&&b.push(C)}let x=p.items.at(-1);if(x)x.raw=a0(x.raw),x.text=a0(x.text);else return;p.raw=a0(u.slice(0,u.length-t.length));let S=[];for(let e=0;e<p.items.length;e++){let t=p.items[e];a.top=!1,S.push(o.length),a.lineColumn=_[e];try{t.tokens=this.lexer.blockTokens(t.text,[])}finally{a.lineColumn=h,a.top=g}if(y&&t.raw.includes(`	`)&&t.tokens.some(e=>e.type===`code`)&&iv(t.tokens,t.text,t.raw,b[e],r),!p.loose){for(let e of t.tokens)if(e.type===`space`&&r.anyLine.test(e.raw)){p.loose=!0;break}}}for(let e=0;e<p.items.length;e++){let t=p.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(r.listReplaceTask,``),n.raw=n.raw.replace(r.listReplaceTask,``),n.text=n.text.replace(r.listReplaceTask,``);for(let t=S[e];t<o.length;t++)if(o[t].tokens===n.tokens){o[t].src=o[t].src.replace(r.listReplaceTask,``);break}let i=r.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0][1]===`x`||i[0][1]===`X`};t.checked=e.checked,p.loose?n.tokens?(n.raw=e.raw+n.raw,n.text=e.raw+n.text,n.tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1;if(p.loose){t.loose=!0;for(let e of t.tokens)e.type===`text`&&(e.type=`paragraph`)}}return p}}html(e){let t=this.rules.block.html.exec(e);if(t){let n=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(n===`paragraph`||n===`text`)&&!this.rules.other.htmlBeginRegex(4).test(e))return;let r=o0(t[0]);return{type:`html`,block:!0,raw:r,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:r}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&c0(t[2],`()`)!==-1)return;let e=s0(t[1],this.options.pedantic),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:i0(t[0],`
`),href:n,title:r}}}table(e){let{block:t,other:n}=this.rules,r;if(this.options.gfm&&!this.options.pedantic){let t=e.includes(`
`)&&n.tableHeader.exec(e);if(!t)return;if(!(r=lv(t,this.rules))||cv(e,this.lexer?.state)){this.lexer&&(this.lexer.state.rejectedTable=t[0]);return}}let i=t.table.exec(e);if(!i||!(r??=lv(i,this.rules)))return;let[a,o]=r,s=i[3]&&n.tableContent.test(i[3])?i[3].replace(n.tableRowBlankLine,``).split(`
`):[],c=o.map(e=>n.tableAlignRight.test(e)?`right`:n.tableAlignCenter.test(e)?`center`:n.tableAlignLeft.test(e)?`left`:null),l=(e,t)=>e.map((e,n)=>({text:e,tokens:this.lexer.inline(e),header:t,align:c[n]}));return{type:`table`,raw:i0(i[0],`
`),header:l(a,!0),align:c,rows:s.map(e=>l(r0(e,a.length),!1))}}lheading(e){let{block:t,other:n}=this.rules,r=(!this.options.pedantic&&this.lexer?.state.lastToken?.type===`def`?t.lheadingAfterDef:t.lheading).exec(e);if(r){if(this.options.gfm&&!this.options.pedantic&&n.tableDelimiter.test(r[1]))for(let t=0,i;(i=r[1].indexOf(`
`,t))>=0;t=i+1){let i=n.tableHeader.exec(r[1].slice(t));if(i&&!cv(e.slice(t),this.lexer?.state)){if(lv(i,this.rules)){this.lexer&&(this.lexer.state.lheadingTableStop=e.length-t);return}break}}let t=r[1].trim();return!this.options.pedantic&&t.includes(`
`)&&(t=t.replace(n.setextContinuationIndent,`
`)),{type:`heading`,raw:i0(r[0],`
`),depth:r[2].charAt(0)===`=`?1:2,text:t,tokens:this.lexer.inline(t)}}}paragraph(e){var t;let{block:n,other:r}=this.rules,i=this.lexer.state.rejectedTable,a=(i&&e.startsWith(i)?(t=n.paragraph)===fg?dg:t:n.paragraph).exec(e);if(a){let e=a[1].endsWith(`
`)?a[1].slice(0,-1):a[1],t=e.indexOf(`
`)===-1&&e.charCodeAt(0)>32?e:e.replace(r.leadingSpaceTabGlobal,``);return{type:`paragraph`,raw:a[0],text:t,tokens:this.lexer.inline(t)}}}text(e){let{block:t,other:n}=this.rules,r=t.text.exec(e);if(r){let t=this.lexer?.state,i=this.options.gfm&&!this.options.pedantic,a=n.textIndentedContinuation.exec(e.slice(r[0].length))?.[0]??``,o=r[0]+a;if(a&&i){let r=o.lastIndexOf(`
`),i=e.slice(r+1);lv(n.tableHeader.exec(i),this.rules)&&!cv(i,t)&&(o=o.slice(0,r))}let s=o;return i&&(a||cv(e,t)||t?.inBlockquote&&t.lastToken?.type===`text`)?s=o.replace(n.leadingSpaceTabGlobal,``):a&&(s=r[0]+a.replace(n.codeRemoveIndent,``)),{type:`text`,raw:o,text:s,tokens:this.lexer.inline(s)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;if(this.rules.inline.tag===w0){let t=v0(this,e);if(t&&!y0(t,t.src.length-e.length))return}let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&ov(e,n[1],t,this.rules,this))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=i0(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=c0(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].charAt(0)===`!`?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=i0(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),E0(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0),r;if((n===91||n===33)&&((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e)))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&ov(e,r[1],n,this.rules,this))return;let i=t[s0(r[2]||r[1],this.options.pedantic)];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return E0(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=e[0];if(r!==`*`&&r!==`_`)return;let i=t.length-e.length,a=h0(this,t,r);if(a<=i)return;let o=this.rules.inline.emStrongLDelim.exec(e);if(!o||!o[1]&&!o[2]&&!o[3]&&!o[4])return;let s=n===r,c=i;for(;!this.options.pedantic&&c>0&&t[c-1]===r;)c--;let l=[...t.slice(Math.max(0,c-2),c)].at(-1)??``,u=l===`*`||l===`_`||this.rules.inline.punctuation.test(l);c<i&&(n=l);let d=c<i?u:n===`*`||n===`_`||this.rules.inline.punctuation.test(n);if(o[4]&&this.rules.other.unicodeAlphaNumeric.test(n))return;let f=o[1]||o[3]||``;if(!f||!n||d){let n=[...o[0]].length-1,d,p,m=n,h=0,g=0,_=0,v=0,y=r===`*`?`_`:`*`,b=i-c+n,x=!this.options.pedantic&&!!l.trim()&&(!!f||r===`*`&&!u),S=r===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,C=i+n;if(a<C)return;t=t.slice(-1*e.length+n);let w=a-C;for(S.lastIndex=0;(o=S.exec(t))!==null&&!(o.index>w);){if(!(d=o[1]||o[2]||o[3]||o[4]||o[5]||o[6]))continue;p=[...d].length;let i=p>m-n,a=p<=g&&!!((_+p)%3||!(_%3||p%3));if(a){for(;v<o.index&&t[v]!==y;)v++;a=v>=o.index}if(o[3]||o[4]){m+=p;continue}if((o[5]||o[6]||x&&i)&&b%3&&!((b+p)%3)){if(s&&(o[5]||o[6]))break;a?(h-=p,g-=p):(h+=p,!this.options.pedantic&&(o[5]||o[6])&&(g+=p,_=p));continue}if(a&&m<=p){if(p!==g||S.lastIndex>w)break;g=0,h-=p,w=t.indexOf(r,S.lastIndex);continue}if(m-=p,i&&(g=0),m>0)continue;p=Math.min(p,p+m+h);let c=[...o[0]][0].length,l=e.slice(0,n+o.index+c+p);if(Math.min(n,p)%2){let e=l.slice(1,-1);return{type:`em`,raw:l,text:e,tokens:this.lexer.inlineTokens(e)}}let u=l.slice(2,-2);return{type:`strong`,raw:l,text:u,tokens:this.lexer.inlineTokens(u)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=t.length-e.length,i=_0(this,t);if(i<=r)return;let a=this.rules.inline.delLDelim.exec(e);if(a&&(!a[1]||!n||n===`*`||n===`_`||r>0&&t[r-1]===`_`||this.rules.inline.punctuation.test(n))){let n=[...a[0]].length-1,o,s,c=n,l=this.rules.inline.delRDelim,u=r+n;if(i<u)return;t=t.slice(-1*e.length+n);let d=i-u;for(l.lastIndex=0;(a=l.exec(t))!==null&&!(a.index>d);){if(!(o=a[1]||a[2]||a[3]||a[4]||a[5]||a[6])||(s=[...o].length)!==n)continue;if(a[3]||a[4]){c+=s;continue}if((c-=s)>0)continue;s=Math.min(s,s+c);let t=[...a[0]][0].length,r=e.slice(0,n+a.index+t+s),i=r.slice(n,-n);return{type:`del`,raw:r,text:i,tokens:this.lexer.inlineTokens(i)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;return t[2]===`@`?(e=t[0],n=`mailto:`+e):(e=t[0].slice(0,function(e){let t=e.length,n;for(;t>0;){let r=e[t-1];if(r===`)`){if(n===void 0){n=0;for(let r=0;r<t;r++)e[r]===`(`?n--:e[r]===`)`&&n++}if(n<=0)break;n--,t--}else if(r===`;`){let n=t-2;for(;n>=0&&u0(e.charCodeAt(n));)n--;t=n>=0&&n<t-2&&e[n]===`&`?n:t-1}else if(l0.includes(r))t--;else break}return t}(t[0])),n=t[1]===`www.`?`http://`+e:e),{type:`link`,raw:e,text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){return fv(e,this.rules.inline.text,this.lexer.state.inRawBlock)}};function fv(e,t,n){var r;let i=t.exec(e);if(i)return{type:`text`,raw:i[0],text:n?i[0]:(r=i[0],ng.numericCharacterReference.test(r)?r.replace(ng.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):r),escaped:n}}var pv=class e{tokens;options;state;inlineQueue;tokenizer;#e;#t;#n=!1;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||ih,this.options.tokenizer=this.options.tokenizer||new dv,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:ng,block:w1.normal,inline:T1.normal};this.options.pedantic?(t.block=w1.pedantic,t.inline=T1.pedantic):this.options.gfm&&(t.block=w1.gfm,t.inline=this.options.breaks?T1.breaks:T1.gfm),this.tokenizer.rules=t}#r(e,t){let n=e===this.#t?this.#n:e.raw.endsWith(`
`);e.raw+=(n?``:`
`)+t,this.#t=e,this.#n=t.length>0?t.endsWith(`
`):!0}static get rules(){return{block:w1,inline:T1}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){let r=new e(n);return t.includes(`\r`)&&(t=t.replace(ng.carriageReturn,`
`)),r.inlineTokens(t)}lex(e){e=e.replace(ng.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(ng.tabCharGlobal,`    `).replace(ng.spaceLine,``));let i=!1,a=0,o=1/0,s,c=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===dv.prototype.paragraph;for(;e;){if(e.length<o)o=e.length;else{this.#u(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),i=!1,!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?(n.raw+=r.raw,n===this.#t&&(this.#n=r.raw===`
`)):(t.push(r),i=!1);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(this.#r(n,r.raw),n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text,i&&r.raw.includes(`
`)&&ng.lheadingContInterrupt.test(r.raw)&&(i=!1)):(t.push(r),i=!1);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r),i=!1;continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(this.#r(n,r.raw),n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text,i&&r.raw.includes(`
`)&&ng.lheadingContInterrupt.test(r.raw)&&(i=!1)):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r),i=!1);continue}if(r=this.tokenizer.table(e)){e=e.substring(r.raw.length),t.push(r),i=!1;continue}if(i&&e.length<a&&(i=!1,a=0),!i){if(r=this.tokenizer.lheading(e)){e=e.substring(r.raw.length),t.push(r),a=0;continue}this.state.lheadingTableStop?(a=this.state.lheadingTableStop,this.state.lheadingTableStop=void 0):a=0}let l=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(l=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(l))){let a=t.at(-1);(n||a===s&&c)&&a?.type===`paragraph`?(this.#r(a,r.raw),a.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=a.text,s=a):(t.push(r),s=r),n=l.length!==e.length,e=e.substring(r.raw.length),i=!1}else if(r=this.tokenizer.text(e)){(e=e.substring(r.raw.length)).indexOf(`
`,1)!==-1&&(this.#e??=!this.options.pedantic&&this.tokenizer.lheading===dv.prototype.lheading&&this.tokenizer.space===dv.prototype.space&&this.tokenizer.code===dv.prototype.code&&this.tokenizer.hr===dv.prototype.hr&&this.tokenizer.list===dv.prototype.list&&this.tokenizer.html===dv.prototype.html&&this.tokenizer.def===dv.prototype.def&&this.tokenizer.table===dv.prototype.table&&this.tokenizer.text===dv.prototype.text,this.#e&&(i?ng.lheadingLineInterrupt.test(r.raw)&&(i=!1):!ng.lheadingStartBlocker.test(r.raw)&&!ng.lheadingLineInterrupt.test(r.raw)&&(i=!0)));let n=t.at(-1);n?.type===`text`?(this.#r(n,r.raw),n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.#u(e.charCodeAt(0));break}}return this.state.top=!0,this.state.rejectedTable=void 0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}#i(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,s0(e.slice(n+1,-1),this.options.pedantic))&&!(n>1&&this.#i(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#a(e,t)}finally{this.state.linkParenPossible=n}}#a(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=e.indexOf(`<`),i=r!==-1&&e.indexOf(`<`,r+1)!==-1?{src:e,currentSrc:e}:void 0,a=this.tokenizer.emStrong===dv.prototype.emStrong&&this.tokenizer.del===dv.prototype.del,o=n||this.options.hooks?.emStrongMask||!a?this.#l(e,i):e;if(!n&&!i)return this.#s(e,o,t,!1);let s=n&&a&&!this.options.extensions?.inline?.length&&this.tokenizer.escape===dv.prototype.escape&&this.tokenizer.tag===dv.prototype.tag&&this.tokenizer.link===dv.prototype.link&&this.tokenizer.reflink===dv.prototype.reflink&&this.tokenizer.codespan===dv.prototype.codespan&&this.tokenizer.br===dv.prototype.br&&this.tokenizer.autolink===dv.prototype.autolink&&this.tokenizer.url===dv.prototype.url&&this.tokenizer.inlineText===dv.prototype.inlineText,c=this.tokenizer;{let e=n?o:void 0;{let t=e===void 0?{}:f0(e);i&&(t.tag=i);let n=d0.get(c);n?n.push(t):d0.set(c,[t])}}try{return this.#s(e,o,t,s,i)}finally{m0(c)}}#o(e,t){let n=e.at(-1);n?.type===`text`&&!!n.escaped===this.state.inRawBlock?(n.raw+=t,n.text+=t):e.push({type:`text`,raw:t,text:t,escaped:this.state.inRawBlock})}#s(e,t,n,r,i){let a=this.tokenizer.url===dv.prototype.url&&this.tokenizer.inlineText===dv.prototype.inlineText&&function(e){if(e.url===b1.url){if(e.text===b1.text)return S1;if(e.text===x1.text)return C1}}(this.tokenizer.rules.inline),o=e.length,s=a&&e.includes(`@`)?e.matchAll(a.bare):void 0,c=s?.next().value,l=!1,u=``,d=1/0,f=-1;for(;e;){if(i&&(i.currentSrc=e),e.length<d)d=e.length;else{this.#u(e.charCodeAt(0));break}l||(u=``),l=!1;let p;if(this.options.extensions?.inline?.some(t=>(p=t.call({lexer:this},e,n))?(e=e.substring(p.raw.length),n.push(p),!0):!1))continue;if((p=this.tokenizer.escape(e))||(p=this.tokenizer.tag(e))||(p=this.tokenizer.link(e))){e=e.substring(p.raw.length),n.push(p);continue}if(p=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(p.raw.length);let t=n.at(-1);p.type===`text`&&t?.type===`text`?(t.raw+=p.raw,t.text+=p.text):n.push(p);continue}let m=r?e[0]:``;if(m===`*`||m===`_`){let r=t.length-e.length;if(h0(this.tokenizer,t,m)<=r){let t=1;for(;t<e.length&&e.charCodeAt(t)===m.charCodeAt(0);)t++;this.#o(n,e.substring(0,t)),e=e.substring(t),u=m,l=!0;continue}if(r>=f){let i=!1;if(m===`_`&&s&&!this.state.inLink){for(;c&&c.index+c[0].length<=r;)c=s.next().value;i=!!c&&c.index+c[1].length<=r}if(!i){let i=1;for(;i<e.length&&e.charCodeAt(i)===m.charCodeAt(0);)i++;if(f=r+i,i>2){let a=g0(this.tokenizer,t,m,r+i),o=i-a;if(o>0){this.#o(n,e.slice(0,o)),e=e.slice(o),m!==`_`&&(u=m),l=!0;continue}}}}}else if(m===`~`){let r=t.length-e.length;if(_0(this.tokenizer,t)<=r){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;this.#o(n,e.substring(0,t)),e=e.substring(t),u=m,l=!0;continue}}if((p=this.tokenizer.emStrong(e,t,u))||(p=this.tokenizer.codespan(e))||(p=this.tokenizer.br(e))||(p=this.tokenizer.del(e,t,u))||(p=this.tokenizer.autolink(e))){e=e.substring(p.raw.length),n.push(p);continue}let h=1/0,g=1/0;if(s&&!this.state.inLink){let t=o-e.length;for(;c&&c.index+c[0].length<=t;)c=s.next().value;c&&(h=c.index+c[1].length-t,g=c.index+c[0].length-t)}if(!this.state.inLink&&(!a||h<=0||a.urlStart.test(e))&&(p=this.tokenizer.url(e))){e=e.substring(p.raw.length),n.push(p);continue}let _=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(_=e.substring(0,t+1))}if(h>0&&g<_.length&&(_=_.slice(0,h)),p=a?fv(_,a.text,this.state.inRawBlock):this.tokenizer.inlineText(_)){if(e=e.substring(p.raw.length),p.raw.slice(-1)!==`_`){let e=p.raw,t=e.charCodeAt(e.length-1);u=t>=56320&&t<=57343&&e.length>=2&&e.charCodeAt(e.length-2)>=55296&&e.charCodeAt(e.length-2)<=56319?e.slice(-2):e.slice(-1)}l=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=p.raw,t.text+=p.text):n.push(p)}else if(e){this.#u(e.charCodeAt(0));break}}return n}#c(e,t,n){let{blockSkip:r,tag:i,autolink:a}=this.tokenizer.rules.inline,o=i===w0,s=a===T0,c=n&&e!==t,l=``,u=0,d;for(r.lastIndex=0;d=r.exec(e);){let f=d.index+(d[2]?d[2].length:0),p=d.index+d[0].length;if(e.charAt(f)===`<`){let e=!o||!n||y0(n,f),l=!s||!n||d[0]!==`<`||c&&(n.lastGt??=t.lastIndexOf(`>`))>f;if(!e&&!l){r.lastIndex=f+1;continue}let u=t.slice(f),m=e&&i.exec(u)||l&&a.exec(u);if(!m){r.lastIndex=f+1;continue}p=f+m[0].length,r.lastIndex=p}l+=e.slice(u,f)+`[`+`a`.repeat(p-f-2)+`]`,u=p}return l+e.slice(u)}#l(e,t){let n=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,t=n=>{let r=n.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,s0(n.slice(r+1,-1),this.options.pedantic)))return n;if(r>1&&n.charAt(0)!==`!`){let i=n.slice(1,r-1);if(this.#i(i))return`[`+i.replace(e,t)+`][`+`a`.repeat(n.length-r-2)+`]`}return`[`+`a`.repeat(n.length-2)+`]`};n=n.replace(e,t)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replaceAll("`",`+`)+t:e),n=this.#c(n,e,t),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n}#u(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function mv(e,t=!1){let n;for(let r=0;r<e.length;r++){let i=e[r],a=i;if(i.type===`codespan`||i.type===`escape`||t&&i.type===`text`){let e=t0(i.text,!0);e!==i.text&&(a={...i,text:e})}else if(i.type===`link`&&i.autolink){let e=t0(i.text,!0),t=i.tokens,n=t&&(t.length===1&&t[0].type===`text`&&t[0].text===i.text?e===i.text?t:[{...t[0],text:e}]:mv(t,!0));(e!==i.text||n!==t)&&(a=n===t?{...i,text:e}:{...i,text:e,tokens:n})}else if(`tokens`in i&&i.tokens){let e=mv(i.tokens,t);e!==i.tokens&&(a={...i,tokens:e})}a===i?n&&n.push(i):(n||=e.slice(0,r)).push(a)}return n||e}var hv=class{options;parser;constructor(e){this.options=e||ih}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).trim().match(ng.notSpaceStart)?.[0],i=e?e.replace(ng.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+t0(r)+`">`+(n?i:t0(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:t0(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${t0(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?t0(n,!0):this.parser.parseInline(r),o=n0(e);if(o===null)return a;e=t0(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+t0(t)+`"`),s+=`>`+a+`</a>`}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(mv(r),this.parser.textRenderer));let i=n0(e);if(i===null)return t0(n);e=i;let a=`<img src="${t0(e)}" alt="${t0(n)}"`;return t&&(a+=` title="${t0(t)}"`),a+=`>`}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:t0(e.text)}},gv=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},_v=class e{options;renderer;textRenderer;constructor(e){this.options=e||ih,this.options.renderer=this.options.renderer||new hv,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new gv,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=i[r.type].call({parser:this},r);if(e!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(r.type)){t+=e===!1?``:e??``;continue}}switch(r.type){case`space`:t+=this.renderer.space(r);break;case`hr`:t+=this.renderer.hr(r);break;case`heading`:t+=this.renderer.heading(r);break;case`code`:t+=this.renderer.code(r);break;case`table`:t+=this.renderer.table(r);break;case`blockquote`:t+=this.renderer.blockquote(r);break;case`list`:t+=this.renderer.list(r);break;case`checkbox`:t+=this.renderer.checkbox(r);break;case`html`:t+=this.renderer.html(r);break;case`def`:t+=this.renderer.def(r);break;case`paragraph`:t+=this.renderer.paragraph(r);break;case`text`:t+=this.renderer.text(r);break;default:{let e=`Token with "`+r.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){t.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}switch(i.type){case`escape`:n+=t.text(i);break;case`html`:n+=t.html(i);break;case`link`:n+=t.link(i);break;case`image`:n+=t.image(i);break;case`checkbox`:n+=t.checkbox(i);break;case`strong`:n+=t.strong(i);break;case`em`:n+=t.em(i);break;case`codespan`:n+=t.codespan(i);break;case`br`:n+=t.br(i);break;case`del`:n+=t.del(i);break;case`text`:n+=t.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},vv=class{options;block;constructor(e){this.options=e||ih}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?pv.lex:pv.lexInline}provideParser(e=this.block){return e?_v.parse:_v.parseInline}},yv=new Set([`options`,`parser`]),bv=new Set([`options`,`rules`,`lexer`]),xv=new Set([`options`,`block`]);function Sv(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var Cv=class{#e=0;defaults=rh();options=this.setOptions;parse=this.#t(!0);parseInline=this.#t(!1);Parser=_v;Renderer=hv;TextRenderer=gv;Lexer=pv;Tokenizer=dv;Hooks=vv;constructor(...e){this.use(...e)}walkTokens(e,t){return this.walkTokensWithExtensions(e,t,this.defaults.extensions)}walkTokensWithExtensions(e,t,n){let r=[];for(let i of e)switch(Sv(r,t.call(this,i)),i.type){case`table`:{let e=i;for(let i of e.header)Sv(r,this.walkTokensWithExtensions(i.tokens,t,n));for(let i of e.rows)for(let e of i)Sv(r,this.walkTokensWithExtensions(e.tokens,t,n));break}case`list`:{let e=i;Sv(r,this.walkTokensWithExtensions(e.items,t,n));break}default:{let e=i,a=n?.childTokens&&Object.hasOwn(n.childTokens,e.type)?n.childTokens[e.type]:void 0;a?a.forEach(i=>{if(e[i]){let a=e[i].flat(1/0);Sv(r,this.walkTokensWithExtensions(a,t,n))}}):e.tokens&&Sv(r,this.walkTokensWithExtensions(e.tokens,t,n))}}return r}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e&&e.renderer){let n=e.renderer,r=t.renderers[e.name];r?t.renderers[e.name]=function(...e){let t=n.apply(this,e);return t===!1&&(t=r.apply(this,e)),t}:t.renderers[e.name]=n}if(`tokenizer`in e&&e.tokenizer){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new hv(this.defaults);for(let n in e.renderer){if(!(n in t)||n in Object.prototype)throw Error(`renderer '${n}' does not exist`);if(yv.has(n))continue;let r=n,i=e.renderer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new dv(this.defaults);for(let n in e.tokenizer){if(!(n in t)||n in Object.prototype)throw Error(`tokenizer '${n}' does not exist`);if(bv.has(n))continue;let r=n,i=e.tokenizer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new vv;for(let n in e.hooks){if(!(n in t)||n in Object.prototype)throw Error(`hook '${n}' does not exist`);if(xv.has(n))continue;let r=n,i=e.hooks[r];if(i===void 0)continue;let a=t[r];if(vv.passThroughHooks.has(n)){let e=vv.passThroughHooksRespectAsync.has(n);t[r]=function(n){let r=(this&&typeof this==`object`?`options`in this&&this.options?this:`lexer`in this?this.lexer?.options?.hooks:void 0:void 0)??t;if(e&&r.options.async)return(async()=>{let e=await i.call(r,n);return a.call(r,e)})();let o=i.call(r,n);return a.call(r,o)}}else t[r]=function(...e){let n=this&&typeof this==`object`&&this.options?this:t;if(n.options.async)return(async()=>{let t=await i.apply(n,e);return t===!1&&(t=await a.apply(n,e)),t})();let r=i.apply(n,e);return r===!1&&(r=a.apply(n,e)),r}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return Sv(n,r.call(this,e)),t&&Sv(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return pv.lex(e,t??this.defaults)}parser(e,t){return _v.parse(e,t??this.defaults)}#t(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.#n(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&((i.async||this.#e||i.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(i.hooks)===vv.prototype&&(i.hooks=Object.assign(Object.create(vv.prototype),i.hooks)),i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?pv.lex:pv.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokensWithExtensions(a,i.walkTokens,i.extensions));let o=await(i.hooks?await i.hooks.provideParser(e):e?_v.parse:_v.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);let o=i.hooks;try{o&&(this.#e++,t=o.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?pv.lex:pv.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokensWithExtensions(n,i.walkTokens,i.extensions);let r=(i.hooks?i.hooks.provideParser(e):e?_v.parse:_v.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}finally{o&&this.#e--}}}#n(e,t){return n=>{let r=n instanceof Error?n:Error(String(n)),i=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(e){let e=`<p>An error occurred:</p><pre>`+t0(i,!0)+`</pre>`;return t?Promise.resolve(e):e}try{r.message=i}catch{}if(t)return Promise.reject(r);throw r}}},wv=new Cv;function Tv(e,t){return wv.parse(e,t)}Tv.options=Tv.setOptions=function(e){return wv.setOptions(e),Tv.defaults=wv.defaults,ah(Tv.defaults),Tv},Tv.getDefaults=rh,Tv.defaults=ih,Tv.use=function(...e){return wv.use(...e),Tv.defaults=wv.defaults,ah(Tv.defaults),Tv},Tv.walkTokens=function(e,t){return wv.walkTokens(e,t)},Tv.parseInline=function(e,t){return wv.parseInline(e,t)},Tv.Parser=_v,Tv.parser=_v.parse,Tv.Renderer=hv,Tv.TextRenderer=gv,Tv.Lexer=pv,Tv.lexer=pv.lex,Tv.Tokenizer=dv,Tv.Hooks=vv,Tv.parse=Tv,Tv.options,Tv.setOptions,Tv.walkTokens,Tv.parseInline,_v.parse,pv.lex,Sr.registerLanguage(`python`,function(e){let t=e.regex,n=/[\p{XID_Start}_]\p{XID_Continue}*/u,r=t.concat(n,`(?:`,/[ \t]*\.[ \t]*/,n,`)*`),i=t.concat(/[ \t]*/,t.either(t.concat(/(?:\.[ \t]*)*/,r,/[ \t]+/),/(?:\.[ \t]*)+/),/import\b/),a=`and.as.assert.async.await.break.case.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.lazy.match.nonlocal|10.not.or.pass.raise.return.try.while.with.yield`.split(`.`),o={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:a,built_in:`__import__.abs.aiter.all.anext.any.ascii.bin.bool.breakpoint.bytearray.bytes.callable.chr.classmethod.compile.complex.delattr.dict.dir.divmod.enumerate.eval.exec.filter.float.format.frozendict.frozenset.getattr.globals.hasattr.hash.help.hex.id.input.int.isinstance.issubclass.iter.len.list.locals.map.max.memoryview.min.next.object.oct.open.ord.pow.print.property.range.repr.reversed.round.sentinel.set.setattr.slice.sorted.staticmethod.str.sum.super.tuple.type.vars.zip`.split(`.`),literal:[`__debug__`,`Ellipsis`,`False`,`None`,`NotImplemented`,`True`],type:[`Any`,`Callable`,`Coroutine`,`Dict`,`List`,`Literal`,`Generic`,`Optional`,`Sequence`,`Set`,`Tuple`,`Type`,`Union`]},s={variants:[{match:[/^[ \t]{0,40}/,/>>> /],scope:{2:`meta`}},{match:/^\.\.\. /,scope:`meta`}]},c={className:`subst`,begin:/\{/,end:/\}/,keywords:o,illegal:/#/},l={begin:/:/,end:/(?=\})/,contains:[]},u={begin:/\{/,end:/\}/,keywords:o,contains:[]},d={begin:/\(/,end:/\)/,keywords:o,contains:[]},f={begin:/\[/,end:/\]/,keywords:o,contains:[]},p={begin:/\{\{/,relevance:0},m={begin:/\\[^{]/},h={begin:/\\N\{[^{}\n]*\}/},g={className:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,s],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,s],relevance:10},{begin:/[fFtT]'''/,end:/'''/,contains:[h,m,s,p,c]},{begin:/[fFtT]"""/,end:/"""/,contains:[h,m,s,p,c]},{begin:/([fFtT][rR]|[rR][fFtT])'''/,end:/'''/,contains:[m,s,p,c]},{begin:/([fFtT][rR]|[rR][fFtT])"""/,end:/"""/,contains:[m,s,p,c]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/[fFtT]'/,end:/'/,contains:[h,m,p,c]},{begin:/[fFtT]"/,end:/"/,contains:[h,m,p,c]},{begin:/([fFtT][rR]|[rR][fFtT])'/,end:/'/,contains:[m,p,c]},{begin:/([fFtT][rR]|[rR][fFtT])"/,end:/"/,contains:[m,p,c]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},_=`[0-9](_?[0-9])*`,v=`(\\b(${_}))?\\.(${_})|\\b(${_})\\.`,y=`\\b|${a.join(`|`)}`,b={className:`number`,relevance:0,variants:[{begin:`(\\b(${_})|(${v}))[eE][+-]?(${_})[jJ]?(?=${y})`},{begin:`(${v})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${y})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${y})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${y})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${y})`},{begin:`\\b(${_})[jJ](?=${y})`}]},x={className:`comment`,begin:t.lookahead(/# type:/),end:/$/,keywords:o,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},S={className:`params`,variants:[{className:``,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:o,contains:[`self`,s,b,g,e.HASH_COMMENT_MODE]}]};return l.contains=[c,b],d.contains=[`self`,f,u,g,b,s],f.contains=[`self`,d,u,g,b,s],u.contains=[`self`,d,f,g,b,s],c.contains=[l,d,f,u,g,b,s],{name:`Python`,aliases:[`py`,`gyp`,`ipython`],unicodeRegex:!0,keywords:o,illegal:/(<\/|\?)|=>/,contains:[s,b,{scope:`variable.language`,match:/\bself\b/},{beginKeywords:`if`,relevance:0},{match:/\bor\b/,scope:`keyword`},{begin:t.either(/\bimport\b/,t.concat(/\bfrom\b/,t.lookahead(i))),end:/$/,keywords:`from import as`,contains:[e.HASH_COMMENT_MODE]},{match:[/\./,n,/(?=\s*\()/],scope:{2:`title.function.invoke`}},{match:[/\./,n,/(?!\s*[\(\[])/],scope:{2:`property`}},g,x,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,n],scope:{1:`keyword`,3:`title.function`},contains:[S]},{variants:[{match:[/\bclass/,/\s+/,n,/\s*/,/\(\s*/,n,/\s*\)/]},{match:[/\bclass/,/\s+/,n]}],scope:{1:`keyword`,3:`title.class`,6:`title.class.inherited`}},{className:`meta`,begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[b,S,g]}]}});var Ev=(e,t)=>nh.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1}),ey=e=>Sr.highlight(e,{language:`python`}).value,ty=new Cv({extensions:[{name:`shapes`,level:`block`,start:e=>e.indexOf(`@shapes `),tokenizer(e){let t=/^@shapes (.+)(?:\n|$)/.exec(e);return t?{type:`shapes`,raw:t[0],text:t[1]}:void 0},renderer:e=>(e=>`<div class="shapes" aria-hidden="true">${e.split(` ; `).map(e=>{let t=/^\$(.+)\$ (\d+)x(\d+) ([a-z])(?:@(\w+))?(?: \| (.+))?$/.exec(e.trim());return t?{tex:t[1],rows:+t[2],cols:+t[3],color:t[4],on:t[5]??``,size:t[6]??``}:{op:e.trim()}}).map(e=>`op`in e?`<span class="op">${e.op.replace(/^\$(.+)\$$/,(e,t)=>Ev(t,!1))}</span>`:`<span class="shape"><b>${Ev(e.tex,!1)}</b><span class="cells-${e.color}" style="grid-template-columns:repeat(${e.cols},1fr)">${Array.from({length:e.rows*e.cols},(t,n)=>`<i${((e,t,n,r)=>!e||(e===`diag`?t===n:e===`tril`?n<=t:e===`perm`?n===(t+1)%r:e===`pairs`?(n>>1)%2==0:e[0]===`r`?t===e.slice(1)-1:n===e.slice(1)-1))(e.on,Math.floor(n/e.cols),n%e.cols,e.rows)?``:` class="off"`}></i>`).join(``)}</span><small>${e.size?Ev(e.size,!1):``}</small></span>`).join(``)}</div>`)(e.text)},{name:`mathBlock`,level:`block`,start:e=>e.indexOf(`$$`),tokenizer(e){let t=/^\$\$([\s\S]+?)\$\$(?:\n|$)/.exec(e);return t?{type:`mathBlock`,raw:t[0],text:t[1].trim()}:void 0},renderer:e=>`<div class="math">${Ev(e.text,!0)}</div>`},{name:`mathInline`,level:`inline`,start:e=>e.indexOf(`$`),tokenizer(e){let t=/^\$(?!\s|\$)((?:\\.|[^$\\\n])+?)\$(?!\d)/.exec(e);return t?{type:`mathInline`,raw:t[0],text:t[1]}:void 0},renderer:e=>Ev(e.text,!1)}],renderer:{code:({text:e,lang:t})=>t===`python`&&`<pre><code class="hljs">${ey(e)}</code></pre>`}}),ny=g.memo(function({text:e,inline:t}){let n=g.useMemo(()=>t?(e=>ty.parseInline(e,{async:!1}))(e):(e=>ty.parse(e,{async:!1}))(e),[e,t]);return t?M.jsx(`span`,{dangerouslySetInnerHTML:{__html:n}}):M.jsx(`div`,{className:`prose`,dangerouslySetInnerHTML:{__html:n}})}),ry=e=>e.ids.map(t=>S(nn(t),e.seed)),iy=e=>`${Math.floor(100*e+1e-9)}%`;function ay({q:e,n:t,res:n,onChange:r,reveal:i,go:a}){let o=g.useRef(null),s=i&&w(e,n),c=(e.correct?.length??0)>1,l=Array.isArray(n)?n:[];return M.jsxs(`fieldset`,{ref:o,className:`question ${i?s?`right`:`wrong`:``}`,disabled:!r,children:[M.jsxs(`legend`,{children:[t!==void 0&&M.jsx(`span`,{className:`num`,children:t}),i&&M.jsx(`b`,{className:`mark`,children:s?E(`✓ Correct`,`✓ 정답`):E(`✗ Not correct`,`✗ 오답`)})]}),M.jsx(ny,{text:e.prompt}),e.code&&M.jsx(`pre`,{children:M.jsx(`code`,{className:`hljs`,dangerouslySetInnerHTML:{__html:ey(e.code)}})}),c&&!/select all|모두 고르/i.test(e.prompt)&&M.jsx(`p`,{className:`small`,children:E(`Select all that apply.`,`해당하는 것을 모두 고르세요.`)}),e.options?e.options.map((t,n)=>M.jsxs(`label`,{className:`option ${i&&e.correct.includes(n)?`key`:``}`,children:[M.jsx(`input`,{type:c?`checkbox`:`radio`,name:e.id,checked:l.includes(n),onChange:()=>r?.(c?l.includes(n)?l.filter(e=>e!==n):[...l,n]:[n])}),M.jsx(ny,{inline:!0,text:t}),i&&e.correct.includes(n)&&M.jsx(`span`,{className:`ans`,children:E(`correct answer`,`정답`)})]},n)):M.jsxs(`label`,{className:`number`,children:[E(`Your answer`,`답`),M.jsx(`input`,{type:`text`,autoComplete:`off`,autoCapitalize:`off`,autoCorrect:`off`,enterKeyHint:`done`,spellCheck:!1,value:typeof n==`string`?n:``,onChange:e=>r?.(e.target.value)}),e.unit,i&&!s&&M.jsxs(`span`,{className:`ans`,children:[E(`correct answer`,`정답`),`: `,C(e.answer),` `,e.unit]})]}),i&&M.jsxs(`div`,{className:`why`,children:[M.jsx(ny,{text:e.why}),a&&M.jsxs(`button`,{type:`button`,className:`link`,onClick:()=>a({page:`lesson`,id:e.lesson}),children:[E(`Review lesson`,`레슨 복습`),`: `,rn.get(e.lesson).lesson.title]})]}),M.jsx(xr,{root:o,label:`Listen to this question`})]})}function oy({end:e,onEnd:t}){let[n,r]=g.useState(Date.now()),i=g.useRef(t);i.current=t,g.useEffect(()=>{let e=setInterval(()=>r(Date.now()),500);return()=>clearInterval(e)},[]);let a=Math.max(0,e-n);g.useEffect(()=>{a===0&&i.current()},[a]);let o=Math.ceil(a/1e3);return M.jsxs(`span`,{className:o<300?`timer low`:`timer`,role:`timer`,children:[E(``,`남은 시간 `),Math.floor(o/60),`:`,String(o%60).padStart(2,`0`),E(` left`,``)]})}function sy({id:e,progress:t,review:n,go:r,start:i,respond:a,finish:o,abandon:s}){let c=ln.get(e),l=t.active?.spec===e?t.active:null,u=g.useMemo(()=>l?ry(l):[],[l?.seed,l?.ids,ne()]),d=g.useMemo(()=>n?ry(n.attempt):[],[n,ne()]),[f,p]=g.useState(!1),m=g.useRef(0);if(l){let e=u.filter(e=>{let t=l.responses[e.id];return Array.isArray(t)?t.length>0:!!t?.trim()}).length,t=()=>{if(m.current===l.startedAt)return;m.current=l.startedAt,p(!1);let e=function(e,t,n,r){let i=n.filter(e=>w(e,t.responses[e.id])).length,a=i/n.length;return{score:a,right:i,total:n.length,passed:a>=e.pass-1e-9,at:r,ids:t.ids,timedOut:e.minutes?r>=t.startedAt+e.minutes*6e4:void 0}}(c,l,u,Date.now());o(e,{attempt:l,result:e})};return M.jsxs(`article`,{children:[M.jsxs(`header`,{className:`sticky`,children:[M.jsx(`h1`,{children:c.title}),M.jsx(`span`,{children:E(`${e} of ${u.length} answered`,`${u.length}문제 중 ${e}문제 답함`)}),c.minutes&&M.jsx(oy,{end:l.startedAt+c.minutes*6e4,onEnd:t})]}),u.map((e,t)=>M.jsx(ay,{q:e,n:t+1,res:l.responses[e.id],onChange:t=>a(e.id,t)},e.id)),M.jsx(`div`,{className:`actions`,children:f&&e<u.length?M.jsxs(M.Fragment,{children:[M.jsx(`p`,{role:`alert`,children:E(`${u.length-e} question${u.length-e>1?`s are`:` is`} unanswered and will count as wrong.`,`답하지 않은 ${u.length-e}문제는 오답으로 처리됩니다.`)}),M.jsx(`button`,{className:`primary`,onClick:t,children:E(`Submit anyway`,`그대로 제출`)}),M.jsx(`button`,{onClick:()=>p(!1),children:E(`Keep working`,`계속 풀기`)})]}):M.jsx(`button`,{className:`primary`,onClick:()=>e<u.length?p(!0):t(),children:E(`Submit for grading`,`채점 받기`)})})]})}if(n){let{result:a}=n,o=wt.find(t=>`quiz-${t.id}`===e),s=a.passed?e===`final`?{label:E(`Get your certificate`,`수료증 받기`),route:{page:`certificate`}}:e===`midterm`?{label:E(`Start module 5`,`모듈 5 시작`),route:{page:`lesson`,id:wt[4].lessons[0].id}}:o.n===4&&!me(t,`midterm`)?{label:E(`Go to the midterm`,`중간시험으로 가기`),route:{page:`assess`,id:`midterm`}}:o.n===8?{label:E(`Go to the final exam`,`기말시험으로 가기`),route:{page:`assess`,id:`final`}}:{label:E(`Start module ${o.n+1}`,`모듈 ${o.n+1} 시작`),route:{page:`lesson`,id:wt[o.n].lessons[0].id}}:null,l=[...new Set(d.filter(e=>!w(e,n.attempt.responses[e.id])).map(e=>e.lesson))].sort();return M.jsxs(`article`,{children:[M.jsx(`h1`,{children:c.title}),M.jsxs(`div`,{className:`verdict ${a.passed?`good`:`bad`}`,role:`status`,children:[M.jsx(`b`,{children:a.passed?E(`✓ Pass`,`✓ 통과`):E(`✗ Not passed yet`,`✗ 아직 통과하지 못했습니다`)}),M.jsxs(`span`,{children:[E(`${a.right} of ${a.total} correct (${iy(a.score)}). You need ${iy(c.pass)}.`,`${a.total}문제 중 ${a.right}문제 정답 (${iy(a.score)}). 통과 기준은 ${iy(c.pass)}입니다.`),a.timedOut?E(` Time ran out, so the exam was submitted as it was.`,` 시간이 끝나 그 상태로 제출되었습니다.`):``]})]}),!a.passed&&l.length>0&&M.jsxs(`div`,{children:[M.jsx(`h2`,{children:E(`Review before you retry`,`다시 도전하기 전에 복습할 레슨`)}),M.jsx(`ul`,{children:l.map(e=>M.jsx(`li`,{children:M.jsx(`button`,{className:`link`,onClick:()=>r({page:`lesson`,id:e}),children:rn.get(e).lesson.title})},e))})]}),M.jsxs(`div`,{className:`actions`,children:[s&&M.jsx(`button`,{className:`primary`,onClick:()=>r(s.route),children:s.label}),M.jsx(`button`,{className:s?``:`primary`,onClick:i,children:E(`Try again with new questions`,`새 문제로 다시 도전`)})]}),M.jsx(`h2`,{children:E(`Your answers`,`내 답안`)}),d.map((e,t)=>M.jsx(ay,{q:e,n:t+1,res:n.attempt.responses[e.id],reveal:!0,go:r},e.id))]})}let h=Math.ceil(c.pass*fn(c)-1e-9),_=t.active,v=t.results[e]??[],y=he(t,e);return M.jsxs(`article`,{children:[M.jsx(`h1`,{children:c.title}),M.jsxs(`ul`,{className:`facts`,children:[M.jsxs(`li`,{children:[E(``,`총 `),M.jsx(`b`,{children:fn(c)}),E(` questions: concepts, numeric and shape problems, and PyTorch multiple choice`,`문제: 개념, 숫자와 shape 계산, PyTorch 객관식`)]}),M.jsxs(`li`,{children:[M.jsx(`b`,{children:iy(c.pass)}),E(` to pass (${h} correct)`,` 이상이면 통과 (${h}문제 정답)`)]}),M.jsx(`li`,{children:c.minutes?M.jsxs(M.Fragment,{children:[M.jsx(`b`,{children:E(`${c.minutes} minutes.`,`제한 시간 ${c.minutes}분.`)}),` `,E(`The clock keeps running if you leave or close the app.`,`다른 화면으로 가거나 앱을 닫아도 시간은 계속 흐릅니다.`)]}):M.jsxs(M.Fragment,{children:[M.jsx(`b`,{children:E(`No time limit.`,`시간 제한 없음.`)}),` `,E(`You can leave and come back.`,`나갔다가 돌아와도 됩니다.`)]})}),M.jsxs(`li`,{children:[M.jsx(`b`,{children:E(`Unlimited attempts`,`횟수 제한 없음`)}),E(`, with new questions preferred each time`,`, 매번 새로운 문제를 우선 출제`)]}),M.jsx(`li`,{children:E(`“Select all” questions need exactly the right set. Paper and a calculator are welcome.`,`“모두 고르세요” 문제는 정답을 정확히 모두 골라야 합니다. 종이와 계산기를 써도 됩니다.`)})]}),y!==null&&M.jsxs(`p`,{children:[E(`Best score so far`,`지금까지 최고 점수`),`: `,M.jsx(`b`,{children:iy(y)}),E(` in ${v.length} attempt${v.length>1?`s`:``}.`,` (${v.length}회 응시).`),` `,me(t,e)?E(`You have already passed.`,`이미 통과했습니다.`):``]}),dn(t,e)?_?M.jsxs(`div`,{className:`banner`,children:[M.jsxs(`p`,{children:[E(`You have an unfinished attempt`,`끝내지 않은 시험이 있습니다`),`: `,ln.get(_.spec)?.title,`.`]}),M.jsx(`button`,{className:`primary`,onClick:()=>r({page:`assess`,id:_.spec}),children:E(`Continue it`,`이어서 하기`)}),` `,M.jsx(`button`,{onClick:s,children:E(`Discard it`,`버리기`)})]}):M.jsx(`button`,{className:`primary`,onClick:i,children:E(`Start`,`시작`)}):M.jsx(`p`,{children:E(`This is still locked.`,`아직 잠겨 있습니다.`)})]})}function cy({moduleId:e}){let t=wt.find(t=>t.id===e),n=Tt[e].filter(e=>e.kind===`numeric`),[r,i]=g.useState(0),[a,o]=g.useState(()=>Date.now()>>>0),[s,c]=g.useState(void 0),[l,u]=g.useState(!1),[d,f]=g.useState({right:0,total:0}),p=g.useMemo(()=>S(nn(n[r%n.length].id),a),[r,a,n.length,e,ne()]),m=()=>{u(!0),f(e=>({right:e.right+Number(w(p,s)),total:e.total+1}))};return M.jsxs(`article`,{children:[M.jsxs(`h1`,{children:[E(`Practice`,`연습`),`: `,t.title]}),M.jsxs(`p`,{children:[E(`Problems with new numbers every time. Nothing here affects your grade.`,`매번 새로운 숫자로 문제가 나옵니다. 성적에는 반영되지 않습니다.`),` `,d.total>0&&M.jsx(`b`,{children:E(`${d.right} of ${d.total} correct so far.`,`지금까지 ${d.total}문제 중 ${d.right}문제 정답.`)})]}),M.jsxs(`form`,{onSubmit:e=>{e.preventDefault(),l?(i(r+1),o(a+1),c(void 0),u(!1)):typeof s==`string`&&s.trim()&&m()},children:[M.jsx(ay,{q:p,res:s,onChange:l?void 0:c,reveal:l},`${r}-${a}`),M.jsx(`div`,{className:`actions`,children:M.jsx(`button`,{className:`primary`,disabled:!l&&!(typeof s==`string`&&s.trim()),children:l?E(`Next problem`,`다음 문제`):E(`Check`,`확인`)})})]})]})}var Q=({label:e,value:t,min:n,max:r,step:i=1,onChange:a,show:o})=>M.jsxs(`label`,{className:`slider`,children:[M.jsx(`span`,{children:e}),M.jsx(`input`,{type:`range`,min:n,max:r,step:i,value:t,"aria-valuetext":o,onChange:e=>a(Number(e.target.value))}),M.jsx(`output`,{children:o??t})]});function $({label:e,value:t,options:n,onChange:r}){return M.jsxs(`div`,{className:`seg`,role:`group`,"aria-label":e,children:[M.jsx(`span`,{className:`seg-label`,children:e}),n.map(([e,n])=>M.jsx(`button`,{type:`button`,"aria-pressed":e===t,onClick:()=>r(e),children:n},String(e)))]})}var ly=({label:e,checked:t,onChange:n,disabled:r})=>M.jsxs(`label`,{className:`check`,children:[M.jsx(`input`,{type:`checkbox`,checked:t,disabled:r,onChange:e=>n(e.target.checked)}),e]}),uy=({title:e,controls:t,children:n,note:r})=>M.jsxs(`section`,{className:`lab`,"aria-label":E(`Interactive lab: ${e}`,`실습: ${e}`),children:[M.jsxs(`header`,{children:[M.jsx(`span`,{className:`lab-tag`,children:E(`Lab`,`실습`)}),M.jsx(`h3`,{children:e})]}),M.jsx(`div`,{className:`lab-controls`,children:t}),M.jsx(`div`,{className:`lab-body`,children:n}),r&&M.jsx(`p`,{className:`lab-note`,"aria-live":`polite`,children:r})]}),dy=({label:e,value:t})=>M.jsxs(`div`,{className:`stat`,children:[M.jsx(`b`,{children:t}),M.jsx(`span`,{children:e})]}),fy=({rows:e,max:t=1,fmt:n=e=>e.toFixed(2)})=>M.jsx(`div`,{className:`bars`,children:e.map((e,r)=>M.jsxs(`div`,{className:e.muted?`bar muted`:`bar`,children:[M.jsx(`span`,{children:e.label}),M.jsx(`div`,{children:M.jsx(`i`,{style:{width:`${Math.min(100,100*e.value/t)}%`}})}),M.jsx(`output`,{children:n(e.value)})]},r))}),py=(e,t=1)=>{let n=Math.min(1,Math.abs(e)/t)*85;return`color-mix(in srgb, var(${e<0?`--s1`:`--s2`}) ${n.toFixed(0)}%, var(--neutral))`};function my(e){let t=[`B`,`KiB`,`MiB`,`GiB`,`TiB`],n=0;for(;e>=1024&&n<t.length-1;)e/=1024,n++;return`${e>=100?e.toFixed(0):+e.toFixed(e>=10?1:2)} ${t[n]}`}var hy=({x:e,y:t,color:n,label:r,r:i=78})=>{let[a,o]=[100+e*i,100-t*i],s=Math.atan2(o-100,a-100),c=Math.min(9,i*.7),l=[2.6,-2.6].map(e=>`${a+c*Math.cos(s+e)},${o+c*Math.sin(s+e)}`),u=Math.max(i,24)+11;return M.jsxs(`g`,{children:[M.jsx(`line`,{x1:100,y1:100,x2:a,y2:o,stroke:n,strokeWidth:2.5}),M.jsx(`polygon`,{points:`${a},${o} ${l.join(` `)}`,fill:n}),M.jsx(`text`,{x:100+u*Math.cos(s),y:100+u*Math.sin(s)+4,textAnchor:Math.cos(s)<-.3?`end`:Math.cos(s)>.3?`start`:`middle`,children:r})]})},gy=[{t:`cat`,deg:20,v:10},{t:`sat`,deg:110,v:4},{t:`mat`,deg:50,v:8},{t:`the`,deg:230,v:0}],_y=12,vy=(e,t=1)=>[t*Math.cos(e*Math.PI/180),t*Math.sin(e*Math.PI/180)];function yy(){let[e,t]=g.useState(80),[n,r]=g.useState(3),[i,a]=g.useState(gy.map(()=>!0)),{weights:o,out:s}=ye(vy(e,n),gy.map(e=>vy(e.deg)),gy.map(e=>[e.v]),i);return M.jsxs(uy,{title:E(`Turn the query`,`Query 돌려 보기`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:E(`Query direction`,`Query 방향`),value:e,min:0,max:359,onChange:t,show:`${e}°`}),M.jsx(Q,{label:E(`Query length`,`Query 길이`),value:n,min:.5,max:_y,step:.5,onChange:r}),gy.map((e,t)=>M.jsx(ly,{label:e.t,checked:i[t],onChange:e=>{let n=i.map((n,r)=>r===t?e:n);n.some(Boolean)&&a(n)}},e.t))]}),note:E(`Output = weighted average of the values = ${s[0].toFixed(2)}. At least one token stays visible. The query arrow has its own scale: it reaches the circle at length ${_y}. Every key has length 1.`,`출력 = value의 가중 평균 = ${s[0].toFixed(2)}. Token은 적어도 하나는 켜져 있어야 합니다. Query 화살표는 눈금이 따로 있어서 길이 ${_y}에서 원에 닿습니다. Key의 길이는 모두 1입니다.`),children:[M.jsxs(`svg`,{viewBox:`-20 -5 240 210`,role:`img`,"aria-label":E(`Query and key vectors`,`Query와 key 벡터`),children:[M.jsx(`circle`,{cx:100,cy:100,r:78,className:`guide`}),M.jsx(`line`,{x1:100,y1:100,x2:100+78*vy(e)[0],y2:100-78*vy(e)[1],className:`aim`}),gy.map((e,t)=>i[t]&&M.jsx(hy,{x:vy(e.deg)[0],y:vy(e.deg)[1],color:`var(--s1)`,label:e.t},e.t)),M.jsx(hy,{x:vy(e)[0],y:vy(e)[1],color:`var(--s2)`,label:`query`,r:78*n/_y})]}),M.jsxs(`div`,{children:[M.jsx(`h4`,{children:`Attention weights`}),M.jsx(fy,{rows:gy.map((e,t)=>({label:`${e.t} (v = ${e.v})`,value:o[t],muted:!i[t]}))})]})]})}var by={words:[`cat`,`sat`,`mat`],q:[1,0,1,2],K:[[1,1,1,1],[0,1,2,0],[2,0,0,-1]],V:[[10,0],[0,10],[5,5]]},xy=e=>String(e).replace(`-`,`−`);function Sy(){let[e,t]=g.useState(0),{words:n,q:r,K:i,V:a}=by,o=e+1,s=n[e],c=i.map(e=>ge(r,e)),l=Math.sqrt(r.length),u=c.map(e=>e/l),d=u.map(Math.exp),f=d.reduce((e,t)=>e+t,0),{weights:p,out:m}=ye(r,i,a),h=(t,r)=>M.jsxs(`tr`,{className:t===e?`sel`:``,children:[M.jsxs(`th`,{children:[t+1,` `,n[t]]}),r]},t),_=(e,t)=>e.map((e,n)=>M.jsx(`td`,{className:`cell ${t}`,children:xy(e)},t+n));return M.jsxs(uy,{title:E(`The equation as a picture`,`그림으로 보는 수식`),controls:M.jsx($,{label:E(`Follow token i =`,`따라갈 token i =`),value:e,options:n.map((e,t)=>[t,`${t+1}. ${e}`]),onChange:t}),note:E(`Row i belongs to token i in all three steps. Real models do the same with hundreds of columns.`,`세 단계 모두에서 i번째 행은 token i의 것입니다. 실제 모델은 열이 수백 개일 뿐 계산은 같습니다.`),children:[M.jsxs(`div`,{className:`step`,children:[M.jsxs(`table`,{className:`mx`,children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{}),M.jsx(`th`,{colSpan:4,children:E(`query q: 1 row × 4`,`query q: 1행 × 4열`)})]})}),M.jsx(`tbody`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{children:`q`}),_(r,`q`)]})}),M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{}),M.jsx(`th`,{colSpan:4,children:E(`keys K: 3 rows × 4`,`keys K: 3행 × 4열`)}),M.jsx(`th`,{children:`q · kᵢ`}),M.jsx(`th`,{children:`÷ √4 = sᵢ`})]})}),M.jsx(`tbody`,{children:i.map((e,t)=>h(t,M.jsxs(M.Fragment,{children:[_(e,`k`),M.jsx(`td`,{children:xy(c[t])}),M.jsx(`td`,{className:`cell`,children:xy(u[t])})]})))})]}),M.jsxs(`div`,{className:`sums`,children:[M.jsx(`h4`,{children:E(`1. Score: how well does the query match this key?`,`1. Score: query가 이 key와 얼마나 잘 맞을까요?`)}),M.jsx(`p`,{children:E(`Multiply each query number by the key number in the same column. Add the results, then divide by √4 = 2.`,`Query의 각 숫자를 같은 열에 있는 key의 숫자와 곱합니다. 결과를 모두 더한 뒤 √4 = 2로 나눕니다.`)}),M.jsx(ny,{text:`$$
\\begin{aligned} s_${o} &= \\frac{${r.map((t,n)=>`${t} \\cdot ${(e=>e<0?`(${e})`:e)(i[e][n])}`).join(` + `)}}{\\sqrt{4}} \\\\ &= \\frac{${c[e]}}{2} = ${u[e]} \\end{aligned}
$$`})]})]}),M.jsxs(`div`,{className:`step`,children:[M.jsxs(`table`,{className:`mx`,children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{}),M.jsx(`th`,{children:`sᵢ`}),M.jsxs(`th`,{children:[`e`,M.jsx(`sup`,{children:`sᵢ`})]}),M.jsx(`th`,{children:E(`weight aᵢ`,`weight aᵢ`)})]})}),M.jsxs(`tbody`,{children:[u.map((e,t)=>h(t,M.jsxs(M.Fragment,{children:[M.jsx(`td`,{className:`cell`,children:xy(e)}),M.jsx(`td`,{children:d[t].toFixed(2)}),M.jsxs(`td`,{className:`cell share`,children:[M.jsx(`i`,{style:{width:`${100*p[t]}%`}}),M.jsx(`span`,{children:p[t].toFixed(3)})]})]}))),M.jsxs(`tr`,{className:`total`,children:[M.jsx(`th`,{children:E(`sum`,`합`)}),M.jsx(`td`,{}),M.jsx(`td`,{children:f.toFixed(2)}),M.jsx(`td`,{children:`1.000`})]})]})]}),M.jsxs(`div`,{className:`sums`,children:[M.jsx(`h4`,{children:E(`2. Normalize: what share does this token get?`,`2. 정규화: 이 token의 몫은 얼마일까요?`)}),M.jsx(`p`,{children:E(`e to the power s makes every score positive. Dividing by the sum turns them into shares. “${s}” gets ${(100*p[e]).toFixed(1)}% of the attention.`,`e의 s제곱은 모든 score를 양수로 만듭니다. 합으로 나누면 각자의 몫이 됩니다. “${s}”의 몫은 전체 attention의 ${(100*p[e]).toFixed(1)}%입니다.`)}),M.jsx(ny,{text:`$$
a_${o} = \\frac{e^{${u[e]}}}{e^{${u[0]}} + e^{${u[1]}} + e^{${u[2]}}} = \\frac{${d[e].toFixed(2)}}{${f.toFixed(2)}} = ${p[e].toFixed(3)}
$$`})]})]}),M.jsxs(`div`,{className:`step`,children:[M.jsxs(`table`,{className:`mx`,children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{}),M.jsx(`th`,{children:`aᵢ`}),M.jsx(`th`,{colSpan:2,children:E(`values V: 3 × 2`,`values V: 3 × 2`)}),M.jsx(`th`,{colSpan:2,children:`aᵢ × vᵢ`})]})}),M.jsxs(`tbody`,{children:[a.map((e,t)=>h(t,M.jsxs(M.Fragment,{children:[M.jsx(`td`,{className:`cell`,children:p[t].toFixed(3)}),_(e,`v`),e.map((e,n)=>M.jsx(`td`,{children:(p[t]*e).toFixed(2)},n))]}))),M.jsxs(`tr`,{className:`total`,children:[M.jsx(`th`,{children:`o`}),M.jsx(`td`,{}),M.jsx(`td`,{colSpan:2,children:E(`add the rows`,`행끼리 더하기`)}),_(m.map(e=>e.toFixed(2)),`v`)]})]})]}),M.jsxs(`div`,{className:`sums`,children:[M.jsx(`h4`,{children:E(`3. Blend: take that share of every value`,`3. 섞기: 각 value에서 그 몫만큼 가져오기`)}),M.jsx(`p`,{children:E(`“${s}” adds ${p[e].toFixed(3)} of its value. Adding the three rows gives the output o, which is as long as one value.`,`“${s}”는 자기 value의 ${p[e].toFixed(3)}만큼을 보탭니다. 세 행을 더하면 출력 o가 되고, 길이는 value 하나와 같습니다.`)}),M.jsx(ny,{text:`$$
\\begin{aligned} o &= ${a.map((e,t)=>`${p[t].toFixed(3)}\\,[${e.join(`,\\ `)}]`).join(` + `)} \\\\ &= [${m.map(e=>e.toFixed(2)).join(`,\\ `)}] \\end{aligned}
$$`})]})]})]})}var Cy=[1.3,-.4,.7,-1.1,.2,1,-.8,-.1];function wy(){let[e,t]=g.useState(2),[n,r]=g.useState(!1),i=2**e,a=_e(Cy.map(e=>e*(n?1:Math.sqrt(i))));return M.jsxs(uy,{title:E(`What width does to softmax`,`Width가 softmax에 미치는 영향`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Dimension d_k`,value:e,min:2,max:9,onChange:t,show:String(i)}),M.jsx(ly,{label:E(`Divide scores by √d_k`,`Score를 √d_k로 나누기`),checked:n,onChange:r})]}),note:E(`Eight fixed example scores, enlarged by √d_k as random dot products would be. The largest gradient possible is 0.25.`,`고정된 예시 score 8개를 무작위 dot product처럼 √d_k배로 키웠습니다. 가능한 가장 큰 gradient는 0.25입니다.`),children:[M.jsx(fy,{rows:a.map((e,t)=>({label:`token ${t+1}`,value:e}))}),M.jsxs(`div`,{className:`stats`,children:[M.jsx(dy,{label:E(`typical score size`,`일반적인 score 크기`),value:(n?1:Math.sqrt(i)).toFixed(1)}),M.jsx(dy,{label:E(`largest weight`,`가장 큰 weight`),value:Math.max(...a).toFixed(3)}),M.jsx(dy,{label:E(`entropy (max 3 bits)`,`entropy (최대 3 bits)`),value:`${ve(a).toFixed(2)} bits`}),M.jsx(dy,{label:E(`largest gradient a(1 − a)`,`가장 큰 gradient a(1 − a)`),value:Math.max(...a.map(e=>e*(1-e))).toFixed(4)})]})]})}function Ty(){let[e,t]=g.useState(2),[n,r]=g.useState(16),[i,a]=g.useState(512),[o,s]=g.useState(8),c=i/o,l=[[`x`,[e,n,i]],[E(`q, k, v after splitting heads`,`head로 나눈 뒤의 q, k, v`),[e,o,n,c]],[`scores = q kᵀ / √d_head`,[e,o,n,n]],[E(`weights (softmax over the last axis)`,`weights (마지막 축에 softmax)`),[e,o,n,n]],[`weights · v`,[e,o,n,c]],[E(`heads joined, after W_O`,`head를 합치고 W_O를 곱한 뒤`),[e,n,i]]];return M.jsx(uy,{title:E(`Shape tracker`,`Shape 추적기`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Batch B`,value:e,min:1,max:16,onChange:t}),M.jsx(Q,{label:`Tokens T`,value:n,min:2,max:2048,onChange:r}),M.jsx($,{label:`Width d`,value:i,options:[[256,`256`],[512,`512`],[1024,`1024`]],onChange:a}),M.jsx($,{label:`Heads h`,value:o,options:[[1,`1`],[4,`4`],[8,`8`],[16,`16`]],onChange:s})]}),note:E(`Head size d / h = ${c}. Changing T changes the scores, but never the ${(4*i*i).toLocaleString(`en-US`)} parameters. With h = 1 you get the single-head version from this lesson.`,`Head 크기 d / h = ${c}. T를 바꾸면 score는 달라지지만 parameter ${(4*i*i).toLocaleString(`en-US`)}개는 그대로입니다. h = 1이면 이 레슨의 single-head 버전이 됩니다.`),children:M.jsxs(`table`,{children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{children:E(`Tensor`,`Tensor`)}),M.jsx(`th`,{children:E(`Shape`,`Shape`)}),M.jsx(`th`,{children:E(`Numbers`,`숫자 개수`)})]})}),M.jsx(`tbody`,{children:l.map(([e,t])=>M.jsxs(`tr`,{children:[M.jsx(`td`,{children:e}),M.jsx(`td`,{children:M.jsxs(`code`,{children:[`(`,t.join(`, `),`)`]})}),M.jsx(`td`,{children:t.reduce((e,t)=>e*t,1).toLocaleString(`en-US`)})]},e))})]})})}var Ey=[`the`,`bank`,`of`,`the`,`river`],e2=[`la`,`rive`,`du`,`fleuve`];function t2(){let[e,t]=g.useState(`causal`),[n,r]=g.useState(2),i=e===`cross`?e2:Ey,a=Math.min(n,i.length-1),o=(t,n)=>e!==`causal`||n<=t,s=Ey.filter((e,t)=>o(a,t));return M.jsx(uy,{title:E(`Who can see whom`,`누가 누구를 볼 수 있을까`),controls:M.jsx($,{label:E(`Attention type`,`Attention 종류`),value:e,options:[[`causal`,`Causal`],[`bi`,`Bidirectional`],[`cross`,`Cross`]],onChange:t}),note:E(`Output ${a+1} (“${i[a]}”) can read ${s.length} of ${Ey.length} ${e===`cross`?`source `:``}tokens: ${s.join(`, `)}.`,`출력 ${a+1}(“${i[a]}”)은 ${e===`cross`?`source `:``}token ${Ey.length}개 중 ${s.length}개를 읽을 수 있습니다: ${s.join(`, `)}.`),children:M.jsxs(`table`,{className:`grid`,children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{children:e===`cross`?E(`target ↓  source →`,`target ↓  source →`):E(`reads from →`,`읽는 대상 →`)}),Ey.map((e,t)=>M.jsx(`th`,{children:e},t))]})}),M.jsx(`tbody`,{children:i.map((e,t)=>M.jsxs(`tr`,{className:t===a?`sel`:``,children:[M.jsx(`th`,{children:M.jsxs(`button`,{type:`button`,"aria-pressed":t===a,onClick:()=>r(t),children:[t+1,`. `,e]})}),Ey.map((e,n)=>M.jsx(`td`,{className:o(t,n)?`yes`:`no`,children:o(t,n)?`●`:`−∞`},n))]},t))})]})})}function n2(){let[e,t]=g.useState(1),[n,r]=g.useState(!0),[i,a]=g.useState(32),o=`The cat sat on the mat and then it fell fast asleep`.split(` `),s=n?e:e*(e+1)/2;return M.jsxs(uy,{title:E(`Generate with and without a cache`,`Cache를 쓸 때와 안 쓸 때의 생성`),controls:M.jsxs(M.Fragment,{children:[M.jsx(ly,{label:E(`Use a KV cache`,`KV cache 사용`),checked:n,onChange:r}),M.jsx(`button`,{type:`button`,disabled:e>=o.length,onClick:()=>t(e+1),children:E(`Generate next token`,`다음 token 생성`)}),M.jsx(`button`,{type:`button`,onClick:()=>t(1),children:E(`Reset`,`초기화`)}),M.jsx($,{label:`KV heads`,value:i,options:[[32,`32 (MHA)`],[8,`8 (GQA)`],[1,`1 (MQA)`]],onChange:a})]}),note:E(`Memory is for a model with 32 layers, 32 query heads of size 128 and 16-bit values.`,`메모리는 layer 32개, 크기 128인 query head 32개, 16-bit 값을 쓰는 모델 기준입니다.`),children:[M.jsx(`div`,{className:`tokens`,children:o.slice(0,e).map((t,r)=>{let i=!n||r===e-1;return M.jsxs(`span`,{className:i?`fresh`:`cached`,children:[t,M.jsx(`small`,{children:i?E(`computed`,`계산`):E(`cached`,`cache됨`)})]},r)})}),M.jsxs(`div`,{className:`stats`,children:[M.jsx(dy,{label:E(`tokens computed in this step`,`이번 step에서 계산한 token`),value:String(n?1:e)}),M.jsx(dy,{label:E(`tokens computed so far`,`지금까지 계산한 token`),value:String(s)}),M.jsx(dy,{label:E(`cache per token`,`token당 cache`),value:n?my(nt(32,i,128,1)):E(`none`,`없음`)}),M.jsx(dy,{label:E(`cache at 8,192 tokens`,`token 8,192개일 때 cache`),value:n?my(nt(32,i,128,8192)):E(`none`,`없음`)})]})]})}var r2=9;function i2(){let[e,t]=g.useState(`one`),[n,r]=g.useState(0),i=e===`one`?1+n:2**n,a=e=>Math.min(8,e+i),o=e=>30+e*65,s=a(0)===8;return M.jsx(uy,{title:E(`Follow the chain`,`연결 따라가기`),controls:M.jsxs(M.Fragment,{children:[M.jsx($,{label:E(`Each loop`,`각 loop`),value:e,options:[[`one`,E(`Adds one hop`,`한 hop씩 추가`)],[`double`,E(`Doubles the reach`,`도달 범위 두 배`)]],onChange:e=>{t(e),r(0)}}),M.jsx(`button`,{type:`button`,className:`primary`,disabled:s,onClick:()=>r(n+1),children:E(`Run one loop`,`Loop 한 번 실행`)}),M.jsx(`button`,{type:`button`,onClick:()=>r(0),children:E(`Reset`,`초기화`)})]}),note:s?E(`A knows its final destination after ${n} loops.`,`A는 loop ${n}번 만에 최종 목적지를 알아냈습니다.`):E(`Every letter points to its right neighbour. A currently knows where it is after ${i} hop${i>1?`s`:``}.`,`모든 글자는 오른쪽 이웃을 가리킵니다. A는 현재 ${i} hop 뒤의 위치를 알고 있습니다.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`svg`,{viewBox:`0 0 590 150`,role:`img`,"aria-label":E(`Chain of nodes with the current reach of each`,`노드 사슬과 각 노드의 현재 도달 범위`),children:[Array.from({length:r2},(e,t)=>t<8&&t!==a(t)&&M.jsx(`path`,{d:`M${o(t)},95 Q${(o(t)+o(a(t)))/2},${95-14*(a(t)-t)-12} ${o(a(t))},95`,className:t===0?`arc main`:`arc`},t)),Array.from({length:r2},(e,t)=>M.jsxs(`g`,{children:[M.jsx(`circle`,{cx:o(t),cy:110,r:16,className:t===0||t===a(0)?`node on`:`node`}),M.jsx(`text`,{x:o(t),y:115,textAnchor:`middle`,children:`ABCDEFGHI`[t]}),M.jsxs(`text`,{x:o(t),y:143,textAnchor:`middle`,className:`small`,children:[`→ `,`ABCDEFGHI`[a(t)]]})]},t))]}),M.jsxs(`div`,{className:`stats`,children:[M.jsx(dy,{label:E(`loops run`,`실행한 loop`),value:String(n)}),M.jsx(dy,{label:E(`hops covered`,`지나온 hop`),value:String(Math.min(i,8))}),M.jsx(dy,{label:E(`hops needed`,`필요한 hop`),value:`8`})]})]})})}function a2(){let[e,t]=g.useState(.7),[n,r]=g.useState(2),[i,a]=g.useState(!0),o=t=>{let r=[t];for(let a=0;a<24;a++)r.push(t=e*t+(i?n:0));return r},[s,c]=[o(8),o(-6)],l=i?n/(1-e):0,u=e<.9999,d=u&&[12,24,36,72].find(e=>e>=Math.abs(l)-1e-6)||12,f=Math.max(Math.abs(s[24]-l),Math.abs(c[24]-l))>.1?E(` Getting there takes more than 24 loops.`,` 도달하려면 loop가 24번 넘게 필요합니다.`):``,p=e=>90-Math.max(-d*3,Math.min(d*3,e))*80/d,m=e=>e.map((e,t)=>`${t*24},${p(e)}`).join(` `);return M.jsx(uy,{title:E(`Loop a simple function: h ← g·h + e`,`간단한 함수 반복하기: h ← g·h + e`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Gain g`,value:e,min:0,max:1.2,step:.05,onChange:t}),M.jsx(Q,{label:E(`Input e`,`입력 e`),value:n,min:-3,max:3,step:.5,onChange:r}),M.jsx(ly,{label:E(`Re-inject the input at every loop`,`매 loop마다 입력 다시 넣기`),checked:i,onChange:a})]}),note:u?i?E(`Both starts meet at e / (1 − g) = ${l.toFixed(2)}, which depends on the input.${f}`,`두 시작점 모두 e / (1 − g) = ${l.toFixed(2)}에서 만나며, 이 값은 입력에 따라 달라집니다.${f}`):E(`Both starts meet at 0. The input has no influence on the result.${f}`,`두 시작점 모두 0에서 만납니다. 입력은 결과에 영향을 주지 않습니다.${f}`):e>1.0001?E(`Gain above 1: the state runs away, whatever the input.`,`Gain이 1보다 큼: 입력과 상관없이 state가 발산합니다.`):E(`Gain exactly 1: the starting point is never forgotten.`,`Gain이 정확히 1: 시작점을 영원히 잊지 않습니다.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`svg`,{viewBox:`-36 0 660 196`,role:`img`,"aria-label":E(`State value over loops from two starting points`,`두 시작점에서 loop에 따른 state 값`),children:[M.jsx(`defs`,{children:M.jsx(`clipPath`,{id:`fp`,children:M.jsx(`rect`,{x:0,y:4,width:582,height:172})})}),M.jsx(`line`,{x1:0,x2:576,y1:90,y2:90,className:`axis`}),M.jsx(`text`,{x:-6,y:14,textAnchor:`end`,children:d}),M.jsx(`text`,{x:-6,y:94,textAnchor:`end`,children:`0`}),M.jsxs(`text`,{x:-6,y:174,textAnchor:`end`,children:[`−`,d]}),M.jsxs(`g`,{clipPath:`url(#fp)`,children:[u&&M.jsx(`line`,{x1:0,x2:576,y1:p(l),y2:p(l),className:`target`}),M.jsx(`polyline`,{points:m(s),className:`line s1`}),M.jsx(`polyline`,{points:m(c),className:`line s2`})]}),M.jsx(`text`,{x:0,y:193,children:`loop 0`}),M.jsx(`text`,{x:576,y:193,textAnchor:`end`,children:`loop 24`})]}),M.jsxs(`p`,{className:`legend`,children:[M.jsx(`i`,{style:{background:`var(--s1)`}}),E(`starts at 8, ends at ${s[24].toFixed(2)}`,`8에서 시작, ${s[24].toFixed(2)}에서 끝`),` `,M.jsx(`i`,{style:{background:`var(--s2)`}}),E(`starts at −6, ends at ${c[24].toFixed(2)}`,`−6에서 시작, ${c[24].toFixed(2)}에서 끝`)]})]})})}var o2={orth:{A:[1,0,0],B:[0,1,0],C:[0,0,1]},over:{A:[1,0,0],B:[.6,.8,0],C:[.6,0,.8]}},s2=[`A`,`B`,`C`],c2={basic:`Additive memory: S ← S + v kᵀ`,gated:`Memory with decay: S ← α S + v kᵀ`,delta:`Delta rule: S ← S(I − β k kᵀ) + β v kᵀ`,full:`Gated DeltaNet: S ← α S(I − β k kᵀ) + β v kᵀ`},l2=e=>String(+e.toFixed(2)).replace(`-`,`−`);function u2({mode:e}){let[t,n]=g.useState(`orth`),[r,i]=g.useState(`A`),[a,o]=g.useState(3),[s,c]=g.useState(e===`gated`?.8:1),[l,u]=g.useState(1),[d,f]=g.useState(!0),[p,m]=g.useState(Ce(1,3)),[h,_]=g.useState({}),[v,y]=g.useState([]),b=e===`gated`||e===`full`,x=e===`delta`||e===`full`,S=()=>{m(Ce(1,3)),_({}),y([])};return M.jsxs(uy,{title:c2[e],controls:M.jsxs(M.Fragment,{children:[M.jsx($,{label:`Keys`,value:t,options:[[`orth`,`Orthogonal`],[`over`,`Overlapping`]],onChange:e=>{n(e),S()}}),M.jsx($,{label:E(`Write under key`,`Write에 쓸 key`),value:r,options:s2.map(e=>[e,e]),onChange:i}),M.jsx(Q,{label:`Value v`,value:a,min:0,max:10,onChange:o}),b&&M.jsx(Q,{label:E(`Gate α (keep)`,`Gate α (유지)`),value:s,min:0,max:1,step:.05,onChange:c}),x&&M.jsx(Q,{label:E(`Write strength β`,`Write 강도 β`),value:l,min:0,max:1,step:.05,onChange:u}),e===`full`&&M.jsx(ly,{label:E(`Erase term (off = Mamba2-like)`,`Erase 항 (끄면 Mamba2와 비슷)`),checked:d,onChange:f}),M.jsxs(`button`,{type:`button`,className:`primary`,onClick:()=>{m(xe(p,o2[t][r],[a],{alpha:b?s:1,beta:x?l:1,erase:x&&d})),_({...h,[r]:a}),y([...v,`${r}=${a}${b?` α${s}`:``}${x?` β${l}`:``}`].slice(-8))},children:[`Write `,r,` = `,a]}),M.jsx(`button`,{type:`button`,onClick:S,children:E(`Reset`,`초기화`)})]}),note:v.length?E(`Writes, oldest first: ${v.join(` · `)}. New settings apply at the next write.`,`Write 기록(오래된 순): ${v.join(` · `)}. 바꾼 설정은 다음 write부터 적용됩니다.`):E(`Memory is empty. Choose a key and a value, then write.`,`Memory가 비어 있습니다. Key와 value를 고른 뒤 write하세요.`),children:[M.jsxs(`div`,{children:[M.jsx(`h4`,{children:E(`State S (one output, three key dimensions)`,`State S (출력 1개, key 차원 3개)`)}),M.jsx(`div`,{className:`cells`,children:p[0].map((e,t)=>M.jsx(`span`,{children:l2(e)},t))}),M.jsx(`p`,{className:`small`,children:s2.map(e=>`${e} = (${o2[t][e].join(`, `)})`).join(`   `)})]}),M.jsxs(`table`,{children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{children:E(`Read with key`,`Read에 쓴 key`)}),M.jsx(`th`,{children:E(`Last written`,`마지막 write`)}),M.jsx(`th`,{children:E(`Memory returns`,`memory 출력`)}),M.jsx(`th`,{children:E(`Error`,`오차`)})]})}),M.jsx(`tbody`,{children:s2.map(e=>{let n=Se(p,o2[t][e])[0],r=h[e],i=r===void 0?null:n-r;return M.jsxs(`tr`,{children:[M.jsx(`td`,{children:e}),M.jsx(`td`,{children:r??E(`nothing`,`없음`)}),M.jsx(`td`,{children:l2(n)}),M.jsx(`td`,{children:i===null?``:Math.abs(i)<.005?E(`✓ exact`,`✓ 정확`):(i>0?`+`:``)+l2(i)})]},e)})})]})]})}var d2=(()=>{let e=y(7);return Array.from({length:80},()=>Math.sqrt(-2*Math.log(e.next()+1e-9))*Math.cos(2*Math.PI*e.next())*.4)})();function f2(){let[e,t]=g.useState(4),[n,r]=g.useState(!0),[i,a]=g.useState(`bell`),[o,s]=g.useState(!1),[c,l]=g.useState(!1),u=g.useMemo(()=>d2.map(e=>i===`one`?Math.abs(e):e),[i]),d=o?[...u,5]:u,f=we(c?u:d,e,n),p=d.map(e=>et(e,f)),m=e=>300+e*(o?55:170),h=(f.qmin-f.zero)*f.scale,_=f.qmax-f.qmin+1,v=new Set(d.map(e=>Te(e,f))).size;return M.jsx(uy,{title:E(`Snap to the grid`,`Grid에 맞추기`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Bits`,value:e,min:2,max:8,onChange:t}),M.jsx($,{label:`Grid`,value:n?`s`:`a`,options:[[`s`,E(`Symmetric`,`Symmetric`)],[`a`,`Affine`]],onChange:e=>r(e===`s`)}),M.jsx($,{label:E(`Data`,`데이터`),value:i,options:[[`bell`,E(`Bell-shaped`,`종 모양`)],[`one`,E(`One-sided`,`한쪽 치우침`)]],onChange:a}),M.jsx(ly,{label:E(`Add an outlier at 5`,`5에 outlier 추가`),checked:o,onChange:s}),M.jsx(ly,{label:E(`Clip range to the other values`,`나머지 값에 맞춰 범위 clipping`),checked:c,onChange:l,disabled:!o})]}),note:E(`80 simulated values. Each dot in the upper row moves to the nearest grid line, shown in the lower row.`,`시뮬레이션한 값 80개입니다. 윗줄의 점은 가장 가까운 grid 선으로 옮겨지고, 그 결과가 아랫줄에 나옵니다.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`svg`,{viewBox:`0 0 600 120`,role:`img`,"aria-label":E(`Values before and after quantization`,`quantization 전후의 값`),children:[_<=64&&Array.from({length:_},(e,t)=>M.jsx(`line`,{x1:m(h+t*f.scale),x2:m(h+t*f.scale),y1:18,y2:100,className:`gridline`},t)),d.map((e,t)=>M.jsxs(`g`,{children:[M.jsx(`line`,{x1:m(e),x2:m(p[t]),y1:36,y2:82,className:`move`}),M.jsx(`circle`,{cx:m(e),cy:36,r:4,className:`dot s1`,children:M.jsx(`title`,{children:e.toFixed(3)})}),M.jsx(`circle`,{cx:m(p[t]),cy:82,r:4,className:`dot s2`,children:M.jsx(`title`,{children:p[t].toFixed(3)})})]},t)),M.jsx(`text`,{x:4,y:14,children:E(`original`,`원본`)}),M.jsxs(`text`,{x:4,y:114,children:[`quantized`,_>64?E(` (grid too fine to draw)`,` (grid가 너무 촘촘해 그리지 않음)`):``]})]}),M.jsxs(`div`,{className:`stats`,children:[M.jsx(dy,{label:`step size s`,value:f.scale.toPrecision(3)}),M.jsx(dy,{label:E(`levels in use`,`사용 중인 level`),value:`${v} / ${_}`}),M.jsx(dy,{label:E(`mean squared error, ordinary values`,`일반 값의 mean squared error`),value:tt(u,u.map(e=>et(e,f))).toExponential(1)}),M.jsx(dy,{label:E(`error on the outlier`,`outlier의 오차`),value:o?Math.abs(5-et(5,f)).toFixed(2):E(`none`,`없음`)})]})]})})}var p2=[[.9,-1.27,.4,-.7,1.1,.2],[.05,-.08,.02,.07,-.03,.06],[.3,.12,-.25,.28,-.1,.18],[.011,-.006,.009,-.012,.004,.01]];function m2(){let[e,t]=g.useState(`tensor`),[n,r]=g.useState(4),i=we(p2.flat(),n,!0);return M.jsx(uy,{title:E(`One scale, or one per row?`,`Scale 하나로, 아니면 행마다 하나씩?`),controls:M.jsxs(M.Fragment,{children:[M.jsx($,{label:`Scales`,value:e,options:[[`tensor`,`Per-tensor (1)`],[`row`,`Per-row (4)`]],onChange:t}),M.jsx(Q,{label:`Bits`,value:n,min:3,max:8,onChange:r})]}),note:E(`Each cell shows the stored integer, with the original weight below it. Relative error 100% means that the whole row was rounded to zero.`,`각 칸에는 저장된 정수가, 그 아래에는 원래 weight가 나옵니다. 상대 오차 100%는 행 전체가 0으로 반올림되었다는 뜻입니다.`),children:M.jsx(`table`,{className:`grid`,children:M.jsx(`tbody`,{children:p2.map((t,r)=>{let a=e===`tensor`?i:we(t,n,!0),o=Math.sqrt(tt(t,t.map(e=>et(e,a)))/tt(t,t.map(()=>0)));return M.jsxs(`tr`,{children:[M.jsxs(`th`,{children:[E(`row`,`행`),` `,r+1]}),t.map((e,t)=>{let n=Te(e,a);return M.jsxs(`td`,{className:n===0?`no`:`yes`,children:[M.jsx(`b`,{children:n===0?0:n}),M.jsx(`small`,{children:e})]},t)}),M.jsxs(`td`,{className:`err`,children:[(100*o).toFixed(0),`% `,E(`error`,`오차`)]})]},r)})})})})}var h2=1048576,g2=e=>Math.round(2**e);function _2(){let[e,t]=g.useState(12),[n,r]=g.useState(16),[i,a]=g.useState(1),[o,s]=g.useState(8),[c,l]=g.useState(16),[u,d]=g.useState(15),[f,p]=g.useState(24),m=2**30,h=[{k:E(`Weights`,`Weights`),v:e*1e9*n/8,c:`var(--s1)`},{k:`KV cache`,v:nt(40/i,o,128,g2(u),c/8),c:`var(--s2)`},{k:E(`Linear states`,`Linear state`),v:(40-40/i)*h2,c:`var(--s3)`}],_=h.reduce((e,t)=>e+t.v,0),v=Math.max(_,f*m);return M.jsx(uy,{title:E(`Memory budget`,`메모리 예산`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Parameters`,value:e,min:1,max:80,onChange:t,show:E(`${e} billion`,`${e*10}억`)}),M.jsx($,{label:`Weight bits`,value:n,options:[[16,`16`],[8,`8`],[4.5,E(`4 + scales`,`4 + scale`)]],onChange:r}),M.jsx($,{label:E(`Attention layers`,`Attention layer`),value:i,options:[[1,E(`all`,`전체`)],[2,E(`1 in 2`,`2개 중 1개`)],[4,E(`1 in 4`,`4개 중 1개`)]],onChange:a}),M.jsx($,{label:`KV heads`,value:o,options:[[32,`32`],[8,`8`],[2,`2`]],onChange:s}),M.jsx($,{label:`Cache bits`,value:c,options:[[16,`16`],[8,`8`],[4,`4`]],onChange:l}),M.jsx(Q,{label:`Context`,value:u,min:10,max:20,onChange:d,show:`${g2(u).toLocaleString(`en-US`)} tokens`}),M.jsx(Q,{label:E(`Available memory`,`사용 가능한 메모리`),value:f,min:8,max:128,step:8,onChange:p,show:`${f} GiB`})]}),note:_<=f*m?E(`✓ Fits, with ${my(f*m-_)} left for everything else.`,`✓ 들어갑니다. 나머지 용도로 ${my(f*m-_)}가 남습니다.`):E(`✗ Does not fit: ${my(_-f*m)} too much. The largest part is: ${[...h].sort((e,t)=>t.v-e.v)[0].k}.`,`✗ 들어가지 않습니다: ${my(_-f*m)} 초과. 가장 큰 부분: ${[...h].sort((e,t)=>t.v-e.v)[0].k}.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`div`,{className:`stack`,children:[h.map(e=>e.v>0&&M.jsx(`i`,{title:`${e.k}: ${my(e.v)}`,style:{width:`${100*e.v/v}%`,background:e.c}},e.k)),M.jsx(`em`,{style:{left:`${100*f*m/v}%`},"aria-hidden":!0})]}),M.jsxs(`div`,{className:`stats`,children:[h.map(e=>M.jsxs(`div`,{className:`stat`,children:[M.jsx(`b`,{children:my(e.v)}),M.jsxs(`span`,{children:[M.jsx(`i`,{className:`key`,style:{background:e.c}}),e.k]})]},e.k)),M.jsx(dy,{label:E(`total`,`합계`),value:my(_)})]}),M.jsx(`p`,{className:`small`,children:E(`40 layers, heads of size 128, one sequence. The vertical line marks the available memory.`,`Layer 40개, head 크기 128, sequence 1개 기준입니다. 세로선은 사용 가능한 메모리입니다.`)})]})})}function v2(){let[e,t]=g.useState(4),[n,r]=g.useState(12),i=nt(1,2,256,1),a=g2(n),o=[{k:E(`All attention`,`전부 attention`),c:`s1`,f:e=>48*i*e},{k:E(`Hybrid, 1 in ${e} attention`,`Hybrid, ${e}개 중 1개 attention`),c:`s2`,f:t=>48/e*i*t+(48-48/e)*h2},{k:E(`All linear`,`전부 linear`),c:`s3`,f:()=>48*h2}],s=e=>(e-4)*560/16,c=e=>190-(Math.log2(e)-20)*180/16;return M.jsx(uy,{title:E(`Memory against context length`,`Context 길이에 따른 메모리`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Context`,value:n,min:4,max:20,step:.5,onChange:r,show:`${a.toLocaleString(`en-US`)} tokens`}),M.jsx($,{label:E(`Hybrid ratio`,`Hybrid 비율`),value:e,options:[[2,E(`1 in 2`,`2개 중 1개`)],[4,E(`1 in 4`,`4개 중 1개`)],[8,E(`1 in 8`,`8개 중 1개`)]],onChange:t})]}),note:E(`Both axes are logarithmic. 48 layers, 2 KV heads of size 256 in attention layers, 32 states of 128 × 128 in linear layers, 16-bit values. These follow the Qwen3-Next configuration.`,`두 축 모두 로그 눈금입니다. Layer 48개, attention layer에는 크기 256인 KV head 2개, linear layer에는 128 × 128 state 32개, 16-bit 값을 씁니다. Qwen3-Next 설정을 따랐습니다.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`svg`,{viewBox:`-60 0 640 214`,role:`img`,"aria-label":E(`Memory by context length for three designs`,`세 가지 설계의 context 길이별 메모리`),children:[[20,25,30,35].map(e=>M.jsxs(`g`,{children:[M.jsx(`line`,{x1:0,x2:560,y1:c(2**e),y2:c(2**e),className:`axis`}),M.jsx(`text`,{x:-6,y:c(2**e)+4,textAnchor:`end`,children:my(2**e)})]},e)),o.map(e=>M.jsx(`polyline`,{className:`line ${e.c}`,points:Array.from({length:65},(t,n)=>{let r=4+n/4;return`${s(r)},${c(e.f(2**r))}`}).join(` `)},e.c)),M.jsx(`line`,{x1:s(n),x2:s(n),y1:4,y2:190,className:`target`}),o.map(e=>M.jsx(`circle`,{className:`dot ${e.c}`,cx:s(n),cy:c(e.f(a)),r:5},e.c)),M.jsx(`text`,{x:0,y:210,children:`16 tokens`}),M.jsx(`text`,{x:560,y:210,textAnchor:`end`,children:`1,048,576 tokens`})]}),M.jsx(`div`,{className:`stats`,children:o.map(e=>M.jsxs(`div`,{className:`stat`,children:[M.jsx(`b`,{children:my(e.f(a))}),M.jsxs(`span`,{children:[M.jsx(`i`,{className:`key`,style:{background:`var(--${e.c})`}}),e.k]})]},e.c))})]})})}function y2(){let[e,t]=g.useState(2),[n,r]=g.useState(5),[i,a]=g.useState(20),o=e*i*Math.PI/180,s=n*i*Math.PI/180;return M.jsxs(uy,{title:E(`Position as an angle`,`각도로 나타낸 position`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:E(`Query position m`,`Query position m`),value:e,min:0,max:40,onChange:t}),M.jsx(Q,{label:E(`Key position n`,`Key position n`),value:n,min:0,max:40,onChange:r}),M.jsx(Q,{label:E(`θ per position`,`Position당 θ`),value:i,min:1,max:90,onChange:a,show:`${i}°`}),M.jsx(`button`,{type:`button`,disabled:Math.max(e,n)>=40,onClick:()=>{t(e+1),r(n+1)},children:E(`Shift both by 1`,`둘 다 1씩 이동`)})]}),note:E(`Both vectors start as (1, 0), so the unscaled score is exactly cos((n − m)θ).`,`두 벡터 모두 (1, 0)에서 시작하므로 scaling 전 score는 정확히 cos((n − m)θ)입니다.`),children:[M.jsxs(`svg`,{viewBox:`-20 -5 240 210`,role:`img`,"aria-label":E(`Rotated query and key`,`회전한 query와 key`),children:[M.jsx(`circle`,{cx:100,cy:100,r:78,className:`guide`}),M.jsx(hy,{x:Math.cos(s),y:Math.sin(s),color:`var(--s1)`,label:`key`}),M.jsx(hy,{x:Math.cos(o),y:Math.sin(o),color:`var(--s2)`,label:`query`,r:58})]}),M.jsxs(`div`,{className:`stats`,children:[M.jsx(dy,{label:E(`query angle mθ`,`query 각도 mθ`),value:`${e*i}°`}),M.jsx(dy,{label:E(`key angle nθ`,`key 각도 nθ`),value:`${n*i}°`}),M.jsx(dy,{label:E(`gap (n − m)θ`,`차이 (n − m)θ`),value:`${(n-e)*i}°`}),M.jsx(dy,{label:`score q · k`,value:Math.cos(s-o).toFixed(3)})]})]})}var b2=32,x2=64;function S2(){let[e,t]=g.useState(4),[n,r]=g.useState(8),i=be(b2,10**e),a=Math.round(2*Math.PI/i[i.length-1]).toLocaleString(`en-US`),o=e=>i.reduce((t,n)=>t+Math.cos(e*n),0)/i.length,s=Array.from({length:x2},(e,t)=>`${t*600/63},${70-60*o(t)}`).join(` `);return M.jsx(uy,{title:E(`Sixteen clocks`,`시계 16개`),controls:M.jsxs(M.Fragment,{children:[M.jsx(Q,{label:`Base`,value:e,min:2,max:7,step:.5,onChange:t,show:Math.round(10**e).toLocaleString(`en-US`)}),M.jsx(Q,{label:E(`Token gap`,`Token 간격`),value:n,min:0,max:63,onChange:r})]}),note:E(`Head size ${b2}, so ${b2/2} pairs. Pair 0 always repeats every 6.3 tokens. The slowest pair here repeats every ${a} tokens.`,`Head 크기가 ${b2}이므로 쌍은 ${b2/2}개입니다. 쌍 0은 항상 6.3 tokens마다 반복됩니다. 여기서 가장 느린 쌍은 ${a} tokens마다 반복됩니다.`),children:M.jsxs(`div`,{className:`wide`,children:[M.jsxs(`h4`,{children:[E(`cos(gap · θᵢ) for each pair`,`각 쌍의 cos(gap · θᵢ)`),` `,M.jsxs(`span`,{className:`legend`,children:[M.jsx(`i`,{style:{background:`var(--s1)`}}),`−1 `,M.jsx(`i`,{style:{background:`var(--neutral)`}}),`0 `,M.jsx(`i`,{style:{background:`var(--s2)`}}),`+1`]})]}),M.jsxs(`svg`,{viewBox:`-52 0 660 180`,role:`img`,"aria-label":E(`Heatmap of cosine by pair and gap`,`쌍과 간격별 cosine heatmap`),children:[i.map((e,t)=>Array.from({length:x2},(n,r)=>M.jsx(`rect`,{x:r*600/x2,y:t*10,width:600/x2,height:9,style:{fill:py(Math.cos(r*e))},children:M.jsx(`title`,{children:`pair ${t}, gap ${r}: ${Math.cos(r*e).toFixed(2)}`})},`${t}-${r}`))),M.jsx(`text`,{x:-4,y:9,textAnchor:`end`,children:E(`pair 0`,`쌍 0`)}),M.jsx(`text`,{x:-4,y:159,textAnchor:`end`,children:E(`pair 15`,`쌍 15`)}),M.jsx(`rect`,{x:n*600/x2,y:0,width:600/x2,height:160,className:`cursor`}),M.jsx(`text`,{x:0,y:174,children:E(`gap 0`,`간격 0`)}),M.jsx(`text`,{x:600,y:174,textAnchor:`end`,children:E(`gap 63`,`간격 63`)})]}),M.jsxs(`h4`,{children:[E(`Average over all pairs: similarity of identical content at this gap`,`모든 쌍의 평균: 이 간격에서 같은 내용의 유사도`),` = `,o(n).toFixed(3)]}),M.jsxs(`svg`,{viewBox:`-52 0 660 140`,role:`img`,"aria-label":E(`Average similarity by gap`,`간격별 평균 유사도`),children:[M.jsx(`line`,{x1:0,x2:600,y1:70,y2:70,className:`axis`}),M.jsx(`text`,{x:-4,y:14,textAnchor:`end`,children:`1`}),M.jsx(`text`,{x:-4,y:74,textAnchor:`end`,children:`0`}),M.jsx(`polyline`,{points:s,className:`line s1`}),M.jsx(`circle`,{cx:n*600/63,cy:70-60*o(n),r:5,className:`dot s1`})]})]})})}var C2={attention:()=>M.jsx(yy,{}),equation:()=>M.jsx(Sy,{}),softmax:()=>M.jsx(wy,{}),shapes:()=>M.jsx(Ty,{}),visibility:()=>M.jsx(t2,{}),kvcache:()=>M.jsx(n2,{}),ropeRotate:()=>M.jsx(y2,{}),ropeFreq:()=>M.jsx(S2,{}),"memory:basic":()=>M.jsx(u2,{mode:`basic`}),"memory:gated":()=>M.jsx(u2,{mode:`gated`}),"memory:delta":()=>M.jsx(u2,{mode:`delta`}),"memory:full":()=>M.jsx(u2,{mode:`full`}),hops:()=>M.jsx(i2,{}),fixedpoint:()=>M.jsx(a2,{}),quant:()=>M.jsx(f2,{}),quantchannel:()=>M.jsx(m2,{}),budget:()=>M.jsx(_2,{}),hybrid:()=>M.jsx(v2,{})},w2=[[`Attention Is All You Need`,`1706.03762`],[`BERT`,`1810.04805`],[`GQA`,`2305.13245`],[`FlashAttention`,`2205.14135`],[`RoFormer (RoPE)`,`2104.09864`],[`Position Interpolation`,`2306.15595`],[`YaRN`,`2309.00071`],[`Transformers are RNNs (linear attention)`,`2006.16236`],[`RetNet`,`2307.08621`],[`Mamba-2`,`2405.21060`],[`Parallelizing Linear Transformers with the Delta Rule`,`2406.06484`],[`Gated Delta Networks`,`2412.06464`],[`Kimi Linear`,`2510.26692`],[`Universal Transformers`,`1807.03819`],[`Huginn: a recurrent depth approach`,`2502.05171`],[`Reasoning with Latent Thoughts`,`2502.17416`],[`Looped Transformers (survey)`,`2611.35712`],[`LLM.int8()`,`2208.07339`],[`SmoothQuant`,`2211.10438`],[`GPTQ`,`2210.17323`],[`AWQ`,`2306.00978`],[`QLoRA (NF4)`,`2305.14314`]],T2=e=>Math.round(e.lessons.reduce((e,t)=>e+t.minutes,0)/60*2)/2;function E2({progress:e,go:t,replace:n}){let[r,i]=g.useState(!1),a=function(e){if(e.active)return{label:`${E(`Continue`,`이어서 하기`)}: ${ln.get(e.active.spec)?.title}`,route:{page:`assess`,id:e.active.spec}};for(let t of wt){if(t.n===5&&!me(e,`midterm`))return{label:E(`Take the midterm`,`중간시험 보기`),route:{page:`assess`,id:`midterm`}};if(me(e,`quiz-${t.id}`))continue;let n=t.lessons.find(t=>!e.lessons[t.id]);return n?{label:`${n.id===`m1-l1`?E(`Start`,`시작`):E(`Continue`,`이어서 하기`)}: ${n.title}`,route:{page:`lesson`,id:n.id}}:{label:E(`Take the module ${t.n} quiz`,`모듈 ${t.n} 퀴즈 풀기`),route:{page:`assess`,id:`quiz-${t.id}`}}}return me(e,`final`)?{label:E(`See your certificate`,`수료증 보기`),route:{page:`certificate`}}:{label:E(`Take the final exam`,`기말시험 보기`),route:{page:`assess`,id:`final`}}}(e),o=[...wt.map(e=>`quiz-${e.id}`),`midterm`,`final`],s=o.filter(t=>me(e,t)).length,c=(wt.flatMap(e=>e.lessons).reduce((e,t)=>e+t.minutes,0)+wt.length*25+on.minutes+sn.minutes)/60,l=t=>{let n=he(e,t);return n===null?``:`${Math.floor(n*100+1e-9)}%`},u=(t,n)=>M.jsxs(`li`,{className:`exam`,children:[M.jsxs(`div`,{children:[M.jsx(`b`,{children:ln.get(t).title}),M.jsx(`span`,{children:n})]}),M.jsx(`span`,{children:l(t)}),M.jsx(`span`,{children:me(e,t)?M.jsx(`span`,{className:`ok`,children:E(`passed`,`통과`)}):dn(e,t)?E(`open`,`열림`):M.jsx(`span`,{className:`lock`,children:E(`locked`,`잠김`)})})]});return M.jsxs(`article`,{children:[M.jsx(`h1`,{children:E(`From attention to modern hybrid models`,`Attention부터 최신 hybrid 모델까지`)}),M.jsx(`p`,{className:`lead`,children:E(`Eight modules on attention, encoders and decoders, RoPE, Gated DeltaNet, looped transformers and quantization. About ${Math.round(c)} hours, if you do the labs and work the problems on paper.`,`Attention, encoder와 decoder, RoPE, Gated DeltaNet, looped transformer, quantization을 다루는 8개 모듈입니다. 실습을 해 보고 문제를 종이에 직접 풀면 약 ${Math.round(c)}시간이 걸립니다.`)}),M.jsx(`p`,{children:M.jsx(`button`,{className:`primary`,onClick:()=>t(a.route),children:a.label})}),M.jsx(`div`,{className:`meter`,role:`progressbar`,"aria-valuemin":0,"aria-valuemax":o.length,"aria-valuenow":s,"aria-label":E(`Graded work passed`,`통과한 평가`),children:M.jsx(`i`,{style:{width:`${100*s/o.length}%`}})}),M.jsx(`p`,{className:`small`,children:E(`${s} of ${o.length} graded parts passed. To complete the course, score 80% on each quiz and 75% on the midterm and the timed final. Each pass unlocks the next part. If you already know a module, you can go straight to its quiz.`,`평가 ${o.length}개 중 ${s}개를 통과했습니다. 수료하려면 각 퀴즈에서 80%, 중간시험과 시간 제한이 있는 기말시험에서 75% 이상을 받아야 합니다. 하나를 통과하면 다음 단계가 열립니다. 이미 아는 모듈은 바로 퀴즈를 봐도 됩니다.`)}),M.jsxs(`ol`,{className:`modules`,children:[wt.map(n=>{let r=un(e,n),i=n.lessons.filter(t=>e.lessons[t.id]).length;return M.jsxs(g.Fragment,{children:[M.jsxs(`li`,{children:[M.jsxs(`div`,{children:[M.jsxs(`button`,{className:`link`,disabled:!r,onClick:()=>t({page:`lesson`,id:(n.lessons.find(t=>!e.lessons[t.id])??n.lessons[0]).id}),children:[n.n,`. `,n.title]}),M.jsx(`span`,{children:n.blurb}),M.jsx(`small`,{children:E(`${i} of ${n.lessons.length} lessons, about ${T2(n)} hours`,`레슨 ${n.lessons.length}개 중 ${i}개 완료, 약 ${T2(n)}시간`)})]}),M.jsx(`span`,{children:l(cn(n).id)}),M.jsx(`span`,{children:me(e,cn(n).id)?M.jsx(`span`,{className:`ok`,children:E(`passed`,`통과`)}):r?E(`open`,`열림`):M.jsx(`span`,{className:`lock`,children:E(`locked`,`잠김`)})})]}),n.n===4&&u(`midterm`,E(`Modules 1 to 4, 45 minutes`,`모듈 1~4, 45분`))]},n.id)}),u(`final`,E(`All modules, 90 minutes`,`전체 모듈, 90분`))]}),M.jsxs(`details`,{children:[M.jsx(`summary`,{children:E(`Sources and further reading`,`출처와 더 읽을거리`)}),M.jsx(`p`,{children:E(`The app works offline, so these are listed with their arXiv numbers. Configuration values for Qwen3-Next come from its public model card.`,`앱이 오프라인에서도 동작하도록 링크 대신 arXiv 번호를 적었습니다. Qwen3-Next의 설정값은 공개 model card에서 가져왔습니다.`)}),M.jsx(`p`,{children:E(`The read-aloud voice (English only) is Heart v2g+ from MesmerTools, based on Paradee by Sahil Mahendrakar and Kokoro by hexgrad, Apache 2.0 licence.`,`읽어 주기 음성(영어 전용)은 MesmerTools의 Heart v2g+이며, Sahil Mahendrakar의 Paradee와 hexgrad의 Kokoro를 바탕으로 합니다(Apache 2.0 라이선스).`)}),M.jsx(`ul`,{children:w2.map(([e,t])=>M.jsxs(`li`,{children:[e,`, arXiv `,t]},t))})]}),M.jsx(e4,{progress:e,replace:n}),M.jsxs(`details`,{children:[M.jsx(`summary`,{children:E(`Reset progress`,`진도 초기화`)}),r?M.jsxs(`p`,{children:[E(`This deletes all scores and completed lessons.`,`모든 점수와 완료한 레슨 기록이 삭제됩니다.`),` `,M.jsx(`button`,{className:`danger`,onClick:()=>{n(se()),i(!1)},children:E(`Delete everything`,`모두 삭제`)}),` `,M.jsx(`button`,{onClick:()=>i(!1),children:E(`Cancel`,`취소`)})]}):M.jsx(`p`,{children:M.jsx(`button`,{onClick:()=>i(!0),children:E(`Reset…`,`초기화…`)})})]})]})}function e4({progress:e,replace:t}){let[n,r]=g.useState(``),[i,a]=g.useState(``),o=JSON.stringify(e);return M.jsxs(`details`,{children:[M.jsx(`summary`,{children:E(`Back up or move your progress`,`진도 백업 및 옮기기`)}),M.jsx(`p`,{children:E(`Progress is saved automatically, but only on this device and in this browser or app. To back it up or continue elsewhere, copy this text and paste it there.`,`진도는 자동으로 저장되지만 이 기기의 이 브라우저나 앱에만 남습니다. 백업하거나 다른 곳에서 이어서 하려면 이 텍스트를 복사해 그곳에 붙여 넣으세요.`)}),M.jsxs(`label`,{className:`transfer`,children:[E(`Your progress`,`내 진도`),M.jsx(`textarea`,{readOnly:!0,rows:3,value:o,onFocus:e=>e.target.select()})]}),M.jsx(`p`,{children:M.jsx(`button`,{onClick:()=>navigator.clipboard.writeText(o).then(()=>a(E(`Copied. Paste it into the same place on your other device.`,`복사했습니다. 다른 기기의 같은 자리에 붙여 넣으세요.`)),()=>a(E(`Copying was blocked. Select the text in the first box and copy it yourself.`,`복사가 차단되었습니다. 첫 번째 칸의 텍스트를 직접 선택해 복사하세요.`))),children:E(`Copy progress`,`진도 복사`)})}),M.jsxs(`label`,{className:`transfer`,children:[E(`Progress to restore`,`복원할 진도`),M.jsx(`textarea`,{rows:3,value:n,spellCheck:!1,autoCapitalize:`off`,autoCorrect:`off`,onChange:e=>r(e.target.value)})]}),M.jsx(`p`,{children:M.jsx(`button`,{disabled:!n.trim(),onClick:()=>{try{t(fe(n.trim())),r(``),a(E(`Restored. Your scores and lessons are now the ones you pasted.`,`복원했습니다. 이제 붙여 넣은 점수와 레슨 기록을 사용합니다.`))}catch(e){a(e instanceof SyntaxError?E(`That text is not complete progress data. Copy all of it and try again.`,`진도 데이터가 완전하지 않습니다. 전체를 복사해 다시 시도하세요.`):e.message)}},children:E(`Replace my progress with this`,`내 진도를 이것으로 바꾸기`)})}),M.jsx(`p`,{role:`status`,children:i})]})}function t4({id:e,progress:t,go:n,complete:r}){let{lesson:i,module:a}=rn.get(e),o=g.useMemo(()=>i.body.split(/^@lab (.+)$/m),[i,ne()]),s=g.useRef(null),c=a.lessons.indexOf(i),l=a.lessons[c+1];return M.jsxs(`article`,{className:`lesson`,ref:s,children:[M.jsxs(`p`,{className:`eyebrow`,"data-silent":!0,children:[E(`Module ${a.n}, lesson ${c+1} of ${a.lessons.length} · about ${i.minutes} minutes`,`모듈 ${a.n}, 레슨 ${c+1}/${a.lessons.length} · 약 ${i.minutes}분`),t.lessons[e]?E(` · completed`,` · 완료`):``]}),M.jsx(`h1`,{children:i.title}),M.jsx(xr,{root:s,label:`Listen to this lesson`}),o.map((e,t)=>t%2?M.jsx(g.Fragment,{children:C2[e.trim()]()},t):e.trim()&&M.jsx(ny,{text:e},t)),M.jsxs(`div`,{className:`actions`,children:[c>0&&M.jsx(`button`,{onClick:()=>n({page:`lesson`,id:a.lessons[c-1].id}),children:E(`Previous`,`이전`)}),M.jsx(`button`,{className:`primary`,onClick:()=>{r(),n(l?{page:`lesson`,id:l.id}:{page:`assess`,id:`quiz-${a.id}`})},children:l?E(`Complete and continue: ${l.title}`,`완료하고 계속하기: ${l.title}`):E(`Complete and go to the quiz`,`완료하고 퀴즈로 가기`)}),!l&&M.jsx(`button`,{onClick:()=>{r(),n({page:`practice`,id:a.id})},children:E(`Practise first`,`먼저 연습하기`)})]})]})}function n4({progress:e,rename:t}){let n=(e.results.final??[]).find(e=>e.passed);if(!n)return M.jsxs(`article`,{children:[M.jsx(`h1`,{children:E(`Certificate`,`수료증`)}),M.jsx(`p`,{children:E(`Pass the final exam to unlock this page.`,`기말시험을 통과하면 이 페이지가 열립니다.`)})]});let r=wt.reduce((t,n)=>t+he(e,`quiz-${n.id}`),0)/wt.length;return M.jsxs(`article`,{children:[M.jsxs(`label`,{className:`number noprint`,children:[E(`Name on the certificate`,`수료증에 넣을 이름`),` `,M.jsx(`input`,{type:`text`,value:e.name,maxLength:80,onChange:e=>t(e.target.value)})]}),M.jsxs(`section`,{className:`certificate`,children:[M.jsx(`p`,{children:E(`Certificate of completion`,`수료증`)}),M.jsx(`h1`,{children:e.name.trim()||E(`Your name`,`이름`)}),M.jsx(`p`,{children:E(`passed the coursework`,`위 사람은 아래 과정을 통과했습니다`)}),M.jsx(`h2`,{children:E(`From attention to modern hybrid models`,`Attention부터 최신 hybrid 모델까지`)}),M.jsxs(`dl`,{children:[M.jsxs(`div`,{children:[M.jsx(`dt`,{children:E(`Quizzes, average`,`퀴즈 평균`)}),M.jsxs(`dd`,{children:[Math.floor(r*100+1e-9),`%`]})]}),M.jsxs(`div`,{children:[M.jsx(`dt`,{children:E(`Midterm`,`중간시험`)}),M.jsxs(`dd`,{children:[Math.floor(he(e,`midterm`)*100+1e-9),`%`]})]}),M.jsxs(`div`,{children:[M.jsx(`dt`,{children:E(`Final exam`,`기말시험`)}),M.jsxs(`dd`,{children:[Math.floor(he(e,`final`)*100+1e-9),`%`]})]})]}),M.jsx(`p`,{children:new Date(n.at).toLocaleDateString(E(`en-US`,`ko-KR`),{dateStyle:`long`})}),M.jsx(`p`,{className:`small`,children:E(`A personal self-study record, not an accredited qualification.`,`개인 학습 기록이며 공인 자격이 아닙니다.`)})]})]})}var r4=`coursework-place`;function i4(){try{let{route:e,top:t}=JSON.parse(sessionStorage.getItem(r4));if(e.page===`lesson`?rn.has(e.id):e.page===`practice`?wt.some(t=>t.id===e.id):e.page===`assess`?ln.has(e.id):e.page===`certificate`)return{route:e,top:Number(t)||0}}catch{}return{route:{page:`home`},top:0}}n.createRoot(document.getElementById(`root`)).render(M.jsx(function(){let[e,t]=g.useState(null),[n,r]=g.useState(``),[i,a]=g.useState(``),[o]=g.useState(i4),[s,c]=g.useState(o.route),[l,u]=g.useState(null),d=g.useRef(null),f=g.useRef(null),p=g.useRef(null),[m,h]=g.useState(!1),[v,y]=g.useState(ne()),b=v===`en`?`ko`:`en`,S=M.jsx(`button`,{className:`lang`,lang:b,onClick:()=>{re(b),y(b)},children:b===`ko`?`한국어`:`English`}),C=g.useCallback(e=>{d.current=e,t(e)},[]);g.useEffect(()=>{let e=()=>ue().then(C,e=>a(String(e)));return e(),function(e){if(le())return()=>void 0;navigator.storage?.persist?.().catch(()=>!1);let t=t=>{(t.key===ce||t.key===null)&&e()};return addEventListener(`storage`,t),()=>removeEventListener(`storage`,t)}(e)},[C]);let w=e!==null;g.useEffect(()=>{w&&f.current?.scrollTo(0,o.top)},[w,o]),g.useEffect(()=>{let e=()=>{try{sessionStorage.setItem(r4,JSON.stringify({route:s,top:f.current?.scrollTop??0}))}catch{}};return e(),addEventListener(`pagehide`,e),()=>removeEventListener(`pagehide`,e)},[s]);let T=g.useCallback(e=>{let t=e(d.current);C(t),function(e){let t=JSON.stringify(e),n=pe.then(async()=>{if(le()){let{invoke:e}=await oe(async()=>{let{invoke:e}=await import(`./core-CwxXejkd.js`);return{invoke:e}},[],import.meta.url);await e(`save_progress`,{data:t})}else localStorage.setItem(ce,t)});return pe=n.catch(()=>void 0),n}(t).then(()=>r(``),e=>r(E(`Your progress could not be saved: ${e}`,`진도를 저장하지 못했습니다: ${e}`)))},[C]),ee=g.useCallback(e=>{_.flushSync(()=>{c(e),u(null),h(!1)}),f.current?.scrollTo(0,0),f.current?.focus()},[]),te=g.useCallback(e=>{history.pushState(e,``),ee(e)},[ee]);if(g.useEffect(()=>{let e=e=>ee(e.state??{page:`home`});return addEventListener(`popstate`,e),()=>removeEventListener(`popstate`,e)},[ee]),g.useEffect(()=>{if(!m)return;p.current?.focus();let e=e=>{e.key===`Escape`&&h(!1)};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[m]),i)return M.jsxs(`main`,{className:`center`,children:[M.jsx(`h1`,{children:E(`Your saved progress could not be read`,`저장된 진도를 읽을 수 없습니다`)}),M.jsx(`p`,{children:i}),M.jsx(`p`,{children:E(`Nothing has been changed. Close the app if you want to inspect or back up the file first.`,`바뀐 것은 없습니다. 파일을 먼저 확인하거나 백업하려면 앱을 닫으세요.`)}),M.jsx(`button`,{onClick:()=>{a(``),C(se())},children:E(`Continue with empty progress (replaces the file at the next save)`,`빈 진도로 계속하기 (다음에 저장할 때 파일을 덮어씁니다)`)})]});if(!e)return M.jsx(`main`,{className:`center`,children:E(`Loading…`,`불러오는 중…`)});let D=t=>{let n=ln.get(t),r=(e.results[t]??[]).slice(-1).flatMap(e=>e.ids),i=crypto.getRandomValues(new Uint32Array(1))[0],a={spec:t,seed:i,ids:x(n,Tt,i,r),startedAt:Date.now(),responses:{}};T(e=>({...e,active:a})),u(null),f.current?.scrollTo(0,0)},ie=(e,t)=>{T(n=>({...n,active:null,results:{...n.results,[t.attempt.spec]:[...n.results[t.attempt.spec]??[],e]}})),u(t),f.current?.scrollTo(0,0)},O=s.page===`lesson`?rn.get(s.id).module.id:s.page===`practice`?s.id:s.page===`assess`?s.id.replace(`quiz-`,``):``,ae=(t,n)=>M.jsxs(`button`,{className:`nav-exam`,disabled:!dn(e,t),"aria-current":s.page===`assess`&&s.id===t?`page`:void 0,onClick:()=>te({page:`assess`,id:t}),children:[me(e,t)?`✓ `:``,n,!dn(e,t)&&M.jsx(`span`,{className:`lock`,children:E(`locked`,`잠김`)})]});return M.jsxs(`div`,{className:m?`app menu-open`:`app`,children:[M.jsxs(`div`,{className:`topbar`,children:[M.jsx(`button`,{"aria-expanded":m,"aria-controls":`course-nav`,onClick:()=>h(!m),children:m?E(`Close`,`닫기`):E(`Course menu`,`코스 메뉴`)}),M.jsx(`button`,{className:`topbar-title`,onClick:()=>te({page:`home`}),children:`Transformer Coursework`}),S]}),m&&M.jsx(`div`,{className:`scrim`,onClick:()=>h(!1)}),M.jsxs(`nav`,{id:`course-nav`,ref:p,tabIndex:-1,"aria-label":E(`Course`,`코스`),children:[M.jsxs(`div`,{className:`brand-row`,children:[M.jsx(`button`,{className:`brand`,onClick:()=>te({page:`home`}),children:`Transformer Coursework`}),S]}),wt.map(t=>{let n=un(e,t),r=`quiz-${t.id}`;return M.jsxs(`div`,{children:[M.jsxs(`details`,{open:O===t.id,children:[M.jsxs(`summary`,{children:[M.jsxs(`span`,{children:[t.n,`. `,t.title]}),me(e,r)?M.jsx(`span`,{className:`ok`,children:E(`passed`,`통과`)}):!n&&M.jsx(`span`,{className:`lock`,children:E(`locked`,`잠김`)})]}),t.lessons.map(t=>M.jsxs(`button`,{disabled:!n,"aria-current":s.page===`lesson`&&s.id===t.id?`page`:void 0,onClick:()=>te({page:`lesson`,id:t.id}),children:[M.jsx(`i`,{children:e.lessons[t.id]?`✓`:``}),t.title]},t.id)),M.jsxs(`button`,{disabled:!n,"aria-current":s.page===`practice`&&s.id===t.id?`page`:void 0,onClick:()=>te({page:`practice`,id:t.id}),children:[M.jsx(`i`,{}),E(`Practice (not graded)`,`연습 (채점 없음)`)]}),M.jsxs(`button`,{disabled:!n,"aria-current":s.page===`assess`&&s.id===r?`page`:void 0,onClick:()=>te({page:`assess`,id:r}),children:[M.jsx(`i`,{children:me(e,r)?`✓`:``}),E(`Graded quiz`,`채점 퀴즈`)]})]},`${t.id}-${O===t.id}`),t.n===4&&ae(`midterm`,E(`Midterm exam`,`중간시험`))]},t.id)}),ae(`final`,E(`Final exam`,`기말시험`)),M.jsxs(`button`,{className:`nav-exam`,disabled:!me(e,`final`),onClick:()=>te({page:`certificate`}),children:[E(`Certificate`,`수료증`),!me(e,`final`)&&M.jsx(`span`,{className:`lock`,children:E(`locked`,`잠김`)})]})]}),M.jsxs(`main`,{ref:f,tabIndex:-1,inert:m,children:[n&&M.jsx(`p`,{className:`banner bad`,role:`alert`,children:n}),s.page===`home`&&M.jsx(E2,{progress:e,go:te,replace:e=>T(()=>e)}),s.page===`lesson`&&M.jsx(t4,{id:s.id,progress:e,go:te,complete:()=>T(e=>({...e,lessons:{...e.lessons,[s.id]:Date.now()}}))},s.id),s.page===`practice`&&M.jsx(cy,{moduleId:s.id},s.id),s.page===`assess`&&M.jsx(sy,{id:s.id,progress:e,review:l,go:te,start:()=>D(s.id),finish:ie,respond:(e,t)=>T(n=>n.active?{...n,active:{...n.active,responses:{...n.active.responses,[e]:t}}}:n),abandon:()=>T(e=>({...e,active:null}))},s.id),s.page===`certificate`&&M.jsx(n4,{progress:e,rename:e=>T(t=>({...t,name:e}))})]})]})},{}));