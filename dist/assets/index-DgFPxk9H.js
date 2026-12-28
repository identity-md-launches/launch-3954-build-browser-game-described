(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Xg={exports:{}},sc={},Yg={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),tM=Symbol.for("react.portal"),nM=Symbol.for("react.fragment"),iM=Symbol.for("react.strict_mode"),rM=Symbol.for("react.profiler"),sM=Symbol.for("react.provider"),aM=Symbol.for("react.context"),oM=Symbol.for("react.forward_ref"),lM=Symbol.for("react.suspense"),uM=Symbol.for("react.memo"),cM=Symbol.for("react.lazy"),rm=Symbol.iterator;function fM(t){return t===null||typeof t!="object"?null:(t=rm&&t[rm]||t["@@iterator"],typeof t=="function"?t:null)}var qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$g=Object.assign,Kg={};function La(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||qg}La.prototype.isReactComponent={};La.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};La.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Zg(){}Zg.prototype=La.prototype;function Ed(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||qg}var Td=Ed.prototype=new Zg;Td.constructor=Ed;$g(Td,La.prototype);Td.isPureReactComponent=!0;var sm=Array.isArray,Qg=Object.prototype.hasOwnProperty,Ad={current:null},Jg={key:!0,ref:!0,__self:!0,__source:!0};function jg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Qg.call(e,i)&&!Jg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:el,type:t,key:s,ref:a,props:r,_owner:Ad.current}}function hM(t,e){return{$$typeof:el,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function bd(t){return typeof t=="object"&&t!==null&&t.$$typeof===el}function dM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var am=/\/+/g;function Tc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?dM(""+t.key):e.toString(36)}function ru(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case el:case tM:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Tc(a,0):i,sm(r)?(n="",t!=null&&(n=t.replace(am,"$&/")+"/"),ru(r,e,n,"",function(u){return u})):r!=null&&(bd(r)&&(r=hM(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(am,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",sm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Tc(s,o);a+=ru(s,e,n,l,r)}else if(l=fM(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Tc(s,o++),a+=ru(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function cl(t,e,n){if(t==null)return t;var i=[],r=0;return ru(t,i,"","",function(s){return e.call(n,s,r++)}),i}function pM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var In={current:null},su={transition:null},mM={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:su,ReactCurrentOwner:Ad};function ev(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:cl,forEach:function(t,e,n){cl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return cl(t,function(){e++}),e},toArray:function(t){return cl(t,function(e){return e})||[]},only:function(t){if(!bd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Component=La;it.Fragment=nM;it.Profiler=rM;it.PureComponent=Ed;it.StrictMode=iM;it.Suspense=lM;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mM;it.act=ev;it.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=$g({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Ad.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Qg.call(e,l)&&!Jg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:el,type:t.type,key:r,ref:s,props:i,_owner:a}};it.createContext=function(t){return t={$$typeof:aM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:sM,_context:t},t.Consumer=t};it.createElement=jg;it.createFactory=function(t){var e=jg.bind(null,t);return e.type=t,e};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:oM,render:t}};it.isValidElement=bd;it.lazy=function(t){return{$$typeof:cM,_payload:{_status:-1,_result:t},_init:pM}};it.memo=function(t,e){return{$$typeof:uM,type:t,compare:e===void 0?null:e}};it.startTransition=function(t){var e=su.transition;su.transition={};try{t()}finally{su.transition=e}};it.unstable_act=ev;it.useCallback=function(t,e){return In.current.useCallback(t,e)};it.useContext=function(t){return In.current.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t){return In.current.useDeferredValue(t)};it.useEffect=function(t,e){return In.current.useEffect(t,e)};it.useId=function(){return In.current.useId()};it.useImperativeHandle=function(t,e,n){return In.current.useImperativeHandle(t,e,n)};it.useInsertionEffect=function(t,e){return In.current.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return In.current.useLayoutEffect(t,e)};it.useMemo=function(t,e){return In.current.useMemo(t,e)};it.useReducer=function(t,e,n){return In.current.useReducer(t,e,n)};it.useRef=function(t){return In.current.useRef(t)};it.useState=function(t){return In.current.useState(t)};it.useSyncExternalStore=function(t,e,n){return In.current.useSyncExternalStore(t,e,n)};it.useTransition=function(){return In.current.useTransition()};it.version="18.3.1";Yg.exports=it;var uo=Yg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gM=uo,vM=Symbol.for("react.element"),_M=Symbol.for("react.fragment"),xM=Object.prototype.hasOwnProperty,MM=gM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,SM={key:!0,ref:!0,__self:!0,__source:!0};function tv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)xM.call(e,i)&&!SM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:vM,type:t,key:s,ref:a,props:r,_owner:MM.current}}sc.Fragment=_M;sc.jsx=tv;sc.jsxs=tv;Xg.exports=sc;var nv=Xg.exports;const au={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},yM="arcade-sdk",wM="arcade-host",iv=2,Uf=/^[a-z][a-z0-9-]{1,23}$/,rv=4096;let ou={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:au,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},om=!1,Ff=new Set,Of="",kf=null,co=!1,Bf=null,to=!1,lu="",no=null;function cs(t){window.parent!==window&&window.parent.postMessage({ns:yM,v:iv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==wM||e.v!==iv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Ff=new Set(e.owned.filter(n=>typeof n=="string"&&Uf.test(n))),typeof e.saved=="string"&&e.saved.length<=rv&&(Of=e.saved),to=e.store===!0,lu=typeof e.coin=="string"&&Uf.test(e.coin)?e.coin:"",no==null||no(),no=null):e.type==="continue"&&co&&kf?(co=!1,kf()):e.type==="pause"&&Bf&&Bf())});function EM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);no=()=>{window.clearTimeout(n),e()},cs({type:"hello"})})}const pn={ready(){om||(om=!0,cs({type:"ready"}))},gameplayStart(){co=!1,cs({type:"gameplayStart"})},gameOver(t,e){co=!e,cs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){ou=t},owns(t){return Ff.has(t)},setOwnedForPreview(t){Ff=new Set(t.filter(e=>Uf.test(e)))},onContinue(t){kf=t},onPause(t){Bf=t},hasStore(){return to},hasContinue(){return to&&lu!==""},openStore(){to&&cs({type:"store"})},offerContinue(){to&&lu&&co&&cs({type:"store",item:lu})},loadSaved(){return Of},save(t){t.length>rv||(Of=t,cs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ou,stats:{...ou.stats},camera:[...ou.camera]}),writable:!1,configurable:!1});var sv={exports:{}},jn={},av={exports:{}},ov={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(U,L){var P=U.length;U.push(L);e:for(;0<P;){var D=P-1>>>1,V=U[D];if(0<r(V,L))U[D]=L,U[P]=V,P=D;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var L=U[0],P=U.pop();if(P!==L){U[0]=P;e:for(var D=0,V=U.length,pe=V>>>1;D<pe;){var j=2*(D+1)-1,ce=U[j],he=j+1,ue=U[he];if(0>r(ce,P))he<V&&0>r(ue,ce)?(U[D]=ue,U[he]=P,D=he):(U[D]=ce,U[j]=P,D=j);else if(he<V&&0>r(ue,P))U[D]=ue,U[he]=P,D=he;else break e}}return L}function r(U,L){var P=U.sortIndex-L.sortIndex;return P!==0?P:U.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],f=1,d=null,c=3,p=!1,m=!1,x=!1,_=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(U){for(var L=n(u);L!==null;){if(L.callback===null)i(u);else if(L.startTime<=U)i(u),L.sortIndex=L.expirationTime,e(l,L);else break;L=n(u)}}function y(U){if(x=!1,M(U),!m)if(n(l)!==null)m=!0,J(b);else{var L=n(u);L!==null&&A(y,L.startTime-U)}}function b(U,L){m=!1,x&&(x=!1,h(S),S=-1),p=!0;var P=c;try{for(M(L),d=n(l);d!==null&&(!(d.expirationTime>L)||U&&!F());){var D=d.callback;if(typeof D=="function"){d.callback=null,c=d.priorityLevel;var V=D(d.expirationTime<=L);L=t.unstable_now(),typeof V=="function"?d.callback=V:d===n(l)&&i(l),M(L)}else i(l);d=n(l)}if(d!==null)var pe=!0;else{var j=n(u);j!==null&&A(y,j.startTime-L),pe=!1}return pe}finally{d=null,c=P,p=!1}}var T=!1,g=null,S=-1,I=5,C=-1;function F(){return!(t.unstable_now()-C<I)}function k(){if(g!==null){var U=t.unstable_now();C=U;var L=!0;try{L=g(!0,U)}finally{L?X():(T=!1,g=null)}}else T=!1}var X;if(typeof v=="function")X=function(){v(k)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,q=N.port2;N.port1.onmessage=k,X=function(){q.postMessage(null)}}else X=function(){_(k,0)};function J(U){g=U,T||(T=!0,X())}function A(U,L){S=_(function(){U(t.unstable_now())},L)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(U){U.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,J(b))},t.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<U?Math.floor(1e3/U):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(U){switch(c){case 1:case 2:case 3:var L=3;break;default:L=c}var P=c;c=L;try{return U()}finally{c=P}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(U,L){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var P=c;c=U;try{return L()}finally{c=P}},t.unstable_scheduleCallback=function(U,L,P){var D=t.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?D+P:D):P=D,U){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=P+V,U={id:f++,callback:L,priorityLevel:U,startTime:P,expirationTime:V,sortIndex:-1},P>D?(U.sortIndex=P,e(u,U),n(l)===null&&U===n(u)&&(x?(h(S),S=-1):x=!0,A(y,P-D))):(U.sortIndex=V,e(l,U),m||p||(m=!0,J(b))),U},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(U){var L=c;return function(){var P=c;c=L;try{return U.apply(this,arguments)}finally{c=P}}}})(ov);av.exports=ov;var TM=av.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var AM=uo,Jn=TM;function ge(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var lv=new Set,Ao={};function bs(t,e){ga(t,e),ga(t+"Capture",e)}function ga(t,e){for(Ao[t]=e,t=0;t<e.length;t++)lv.add(e[t])}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zf=Object.prototype.hasOwnProperty,bM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,lm={},um={};function RM(t){return zf.call(um,t)?!0:zf.call(lm,t)?!1:bM.test(t)?um[t]=!0:(lm[t]=!0,!1)}function CM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function PM(t,e,n,i){if(e===null||typeof e>"u"||CM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Dn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Dn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Dn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Dn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Dn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Dn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Dn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Dn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Dn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Rd=/[\-:]([a-z])/g;function Cd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Pd(t,e,n,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(PM(e,n,r,i)&&(n=null),i||r===null?RM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var gr=AM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,fl=Symbol.for("react.element"),Zs=Symbol.for("react.portal"),Qs=Symbol.for("react.fragment"),Ld=Symbol.for("react.strict_mode"),Hf=Symbol.for("react.profiler"),uv=Symbol.for("react.provider"),cv=Symbol.for("react.context"),Id=Symbol.for("react.forward_ref"),Gf=Symbol.for("react.suspense"),Vf=Symbol.for("react.suspense_list"),Dd=Symbol.for("react.memo"),br=Symbol.for("react.lazy"),fv=Symbol.for("react.offscreen"),cm=Symbol.iterator;function ka(t){return t===null||typeof t!="object"?null:(t=cm&&t[cm]||t["@@iterator"],typeof t=="function"?t:null)}var kt=Object.assign,Ac;function io(t){if(Ac===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ac=e&&e[1]||""}return`
`+Ac+t}var bc=!1;function Rc(t,e){if(!t||bc)return"";bc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{bc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?io(t):""}function LM(t){switch(t.tag){case 5:return io(t.type);case 16:return io("Lazy");case 13:return io("Suspense");case 19:return io("SuspenseList");case 0:case 2:case 15:return t=Rc(t.type,!1),t;case 11:return t=Rc(t.type.render,!1),t;case 1:return t=Rc(t.type,!0),t;default:return""}}function Wf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Qs:return"Fragment";case Zs:return"Portal";case Hf:return"Profiler";case Ld:return"StrictMode";case Gf:return"Suspense";case Vf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case cv:return(t.displayName||"Context")+".Consumer";case uv:return(t._context.displayName||"Context")+".Provider";case Id:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Dd:return e=t.displayName||null,e!==null?e:Wf(t.type)||"Memo";case br:e=t._payload,t=t._init;try{return Wf(t(e))}catch{}}return null}function IM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Wf(e);case 8:return e===Ld?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DM(t){var e=hv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function hl(t){t._valueTracker||(t._valueTracker=DM(t))}function dv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=hv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ru(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xf(t,e){var n=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function fm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=$r(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function pv(t,e){e=e.checked,e!=null&&Pd(t,"checked",e,!1)}function Yf(t,e){pv(t,e);var n=$r(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?qf(t,e.type,n):e.hasOwnProperty("defaultValue")&&qf(t,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function hm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function qf(t,e,n){(e!=="number"||Ru(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ro=Array.isArray;function la(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+$r(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function $f(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function dm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ge(92));if(ro(n)){if(1<n.length)throw Error(ge(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:$r(n)}}function mv(t,e){var n=$r(e.value),i=$r(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function pm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function gv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Kf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?gv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var dl,vv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(dl=dl||document.createElement("div"),dl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=dl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function bo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var fo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},NM=["Webkit","ms","Moz","O"];Object.keys(fo).forEach(function(t){NM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),fo[e]=fo[t]})});function _v(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||fo.hasOwnProperty(t)&&fo[t]?(""+e).trim():e+"px"}function xv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=_v(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var UM=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Zf(t,e){if(e){if(UM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function Qf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jf=null;function Nd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var jf=null,ua=null,ca=null;function mm(t){if(t=il(t)){if(typeof jf!="function")throw Error(ge(280));var e=t.stateNode;e&&(e=cc(e),jf(t.stateNode,t.type,e))}}function Mv(t){ua?ca?ca.push(t):ca=[t]:ua=t}function Sv(){if(ua){var t=ua,e=ca;if(ca=ua=null,mm(t),e)for(t=0;t<e.length;t++)mm(e[t])}}function yv(t,e){return t(e)}function wv(){}var Cc=!1;function Ev(t,e,n){if(Cc)return t(e,n);Cc=!0;try{return yv(t,e,n)}finally{Cc=!1,(ua!==null||ca!==null)&&(wv(),Sv())}}function Ro(t,e){var n=t.stateNode;if(n===null)return null;var i=cc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ge(231,e,typeof n));return n}var eh=!1;if(ur)try{var Ba={};Object.defineProperty(Ba,"passive",{get:function(){eh=!0}}),window.addEventListener("test",Ba,Ba),window.removeEventListener("test",Ba,Ba)}catch{eh=!1}function FM(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var ho=!1,Cu=null,Pu=!1,th=null,OM={onError:function(t){ho=!0,Cu=t}};function kM(t,e,n,i,r,s,a,o,l){ho=!1,Cu=null,FM.apply(OM,arguments)}function BM(t,e,n,i,r,s,a,o,l){if(kM.apply(this,arguments),ho){if(ho){var u=Cu;ho=!1,Cu=null}else throw Error(ge(198));Pu||(Pu=!0,th=u)}}function Rs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Tv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function gm(t){if(Rs(t)!==t)throw Error(ge(188))}function zM(t){var e=t.alternate;if(!e){if(e=Rs(t),e===null)throw Error(ge(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return gm(r),t;if(s===i)return gm(r),e;s=s.sibling}throw Error(ge(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ge(189))}}if(n.alternate!==i)throw Error(ge(190))}if(n.tag!==3)throw Error(ge(188));return n.stateNode.current===n?t:e}function Av(t){return t=zM(t),t!==null?bv(t):null}function bv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=bv(t);if(e!==null)return e;t=t.sibling}return null}var Rv=Jn.unstable_scheduleCallback,vm=Jn.unstable_cancelCallback,HM=Jn.unstable_shouldYield,GM=Jn.unstable_requestPaint,Ht=Jn.unstable_now,VM=Jn.unstable_getCurrentPriorityLevel,Ud=Jn.unstable_ImmediatePriority,Cv=Jn.unstable_UserBlockingPriority,Lu=Jn.unstable_NormalPriority,WM=Jn.unstable_LowPriority,Pv=Jn.unstable_IdlePriority,ac=null,Vi=null;function XM(t){if(Vi&&typeof Vi.onCommitFiberRoot=="function")try{Vi.onCommitFiberRoot(ac,t,void 0,(t.current.flags&128)===128)}catch{}}var Ci=Math.clz32?Math.clz32:$M,YM=Math.log,qM=Math.LN2;function $M(t){return t>>>=0,t===0?32:31-(YM(t)/qM|0)|0}var pl=64,ml=4194304;function so(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Iu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=so(o):(s&=a,s!==0&&(i=so(s)))}else a=n&~r,a!==0?i=so(a):s!==0&&(i=so(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ci(e),r=1<<n,i|=t[n],e&=~r;return i}function KM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ZM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ci(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=KM(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function nh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Lv(){var t=pl;return pl<<=1,!(pl&4194240)&&(pl=64),t}function Pc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function tl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ci(e),t[e]=n}function QM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Fd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var yt=0;function Iv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Dv,Od,Nv,Uv,Fv,ih=!1,gl=[],zr=null,Hr=null,Gr=null,Co=new Map,Po=new Map,Lr=[],JM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _m(t,e){switch(t){case"focusin":case"focusout":zr=null;break;case"dragenter":case"dragleave":Hr=null;break;case"mouseover":case"mouseout":Gr=null;break;case"pointerover":case"pointerout":Co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Po.delete(e.pointerId)}}function za(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&Od(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function jM(t,e,n,i,r){switch(e){case"focusin":return zr=za(zr,t,e,n,i,r),!0;case"dragenter":return Hr=za(Hr,t,e,n,i,r),!0;case"mouseover":return Gr=za(Gr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Co.set(s,za(Co.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Po.set(s,za(Po.get(s)||null,t,e,n,i,r)),!0}return!1}function Ov(t){var e=ps(t.target);if(e!==null){var n=Rs(e);if(n!==null){if(e=n.tag,e===13){if(e=Tv(n),e!==null){t.blockedOn=e,Fv(t.priority,function(){Nv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function uu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=rh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Jf=i,n.target.dispatchEvent(i),Jf=null}else return e=il(n),e!==null&&Od(e),t.blockedOn=n,!1;e.shift()}return!0}function xm(t,e,n){uu(t)&&n.delete(e)}function eS(){ih=!1,zr!==null&&uu(zr)&&(zr=null),Hr!==null&&uu(Hr)&&(Hr=null),Gr!==null&&uu(Gr)&&(Gr=null),Co.forEach(xm),Po.forEach(xm)}function Ha(t,e){t.blockedOn===e&&(t.blockedOn=null,ih||(ih=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,eS)))}function Lo(t){function e(r){return Ha(r,t)}if(0<gl.length){Ha(gl[0],t);for(var n=1;n<gl.length;n++){var i=gl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(zr!==null&&Ha(zr,t),Hr!==null&&Ha(Hr,t),Gr!==null&&Ha(Gr,t),Co.forEach(e),Po.forEach(e),n=0;n<Lr.length;n++)i=Lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Lr.length&&(n=Lr[0],n.blockedOn===null);)Ov(n),n.blockedOn===null&&Lr.shift()}var fa=gr.ReactCurrentBatchConfig,Du=!0;function tS(t,e,n,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=1,kd(t,e,n,i)}finally{yt=r,fa.transition=s}}function nS(t,e,n,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=4,kd(t,e,n,i)}finally{yt=r,fa.transition=s}}function kd(t,e,n,i){if(Du){var r=rh(t,e,n,i);if(r===null)zc(t,e,i,Nu,n),_m(t,i);else if(jM(r,t,e,n,i))i.stopPropagation();else if(_m(t,i),e&4&&-1<JM.indexOf(t)){for(;r!==null;){var s=il(r);if(s!==null&&Dv(s),s=rh(t,e,n,i),s===null&&zc(t,e,i,Nu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else zc(t,e,i,null,n)}}var Nu=null;function rh(t,e,n,i){if(Nu=null,t=Nd(i),t=ps(t),t!==null)if(e=Rs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Tv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Nu=t,null}function kv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(VM()){case Ud:return 1;case Cv:return 4;case Lu:case WM:return 16;case Pv:return 536870912;default:return 16}default:return 16}}var Ur=null,Bd=null,cu=null;function Bv(){if(cu)return cu;var t,e=Bd,n=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return cu=r.slice(t,1<i?1-i:void 0)}function fu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function vl(){return!0}function Mm(){return!1}function ei(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vl:Mm,this.isPropagationStopped=Mm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=vl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=vl)},persist:function(){},isPersistent:vl}),e}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zd=ei(Ia),nl=kt({},Ia,{view:0,detail:0}),iS=ei(nl),Lc,Ic,Ga,oc=kt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ga&&(Ga&&t.type==="mousemove"?(Lc=t.screenX-Ga.screenX,Ic=t.screenY-Ga.screenY):Ic=Lc=0,Ga=t),Lc)},movementY:function(t){return"movementY"in t?t.movementY:Ic}}),Sm=ei(oc),rS=kt({},oc,{dataTransfer:0}),sS=ei(rS),aS=kt({},nl,{relatedTarget:0}),Dc=ei(aS),oS=kt({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),lS=ei(oS),uS=kt({},Ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),cS=ei(uS),fS=kt({},Ia,{data:0}),ym=ei(fS),hS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=pS[t])?!!e[t]:!1}function Hd(){return mS}var gS=kt({},nl,{key:function(t){if(t.key){var e=hS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=fu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?dS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hd,charCode:function(t){return t.type==="keypress"?fu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vS=ei(gS),_S=kt({},oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=ei(_S),xS=kt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hd}),MS=ei(xS),SS=kt({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=ei(SS),wS=kt({},oc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ES=ei(wS),TS=[9,13,27,32],Gd=ur&&"CompositionEvent"in window,po=null;ur&&"documentMode"in document&&(po=document.documentMode);var AS=ur&&"TextEvent"in window&&!po,zv=ur&&(!Gd||po&&8<po&&11>=po),Em=" ",Tm=!1;function Hv(t,e){switch(t){case"keyup":return TS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Js=!1;function bS(t,e){switch(t){case"compositionend":return Gv(e);case"keypress":return e.which!==32?null:(Tm=!0,Em);case"textInput":return t=e.data,t===Em&&Tm?null:t;default:return null}}function RS(t,e){if(Js)return t==="compositionend"||!Gd&&Hv(t,e)?(t=Bv(),cu=Bd=Ur=null,Js=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return zv&&e.locale!=="ko"?null:e.data;default:return null}}var CS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!CS[t.type]:e==="textarea"}function Vv(t,e,n,i){Mv(i),e=Uu(e,"onChange"),0<e.length&&(n=new zd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var mo=null,Io=null;function PS(t){e_(t,0)}function lc(t){var e=ta(t);if(dv(e))return t}function LS(t,e){if(t==="change")return e}var Wv=!1;if(ur){var Nc;if(ur){var Uc="oninput"in document;if(!Uc){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),Uc=typeof bm.oninput=="function"}Nc=Uc}else Nc=!1;Wv=Nc&&(!document.documentMode||9<document.documentMode)}function Rm(){mo&&(mo.detachEvent("onpropertychange",Xv),Io=mo=null)}function Xv(t){if(t.propertyName==="value"&&lc(Io)){var e=[];Vv(e,Io,t,Nd(t)),Ev(PS,e)}}function IS(t,e,n){t==="focusin"?(Rm(),mo=e,Io=n,mo.attachEvent("onpropertychange",Xv)):t==="focusout"&&Rm()}function DS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lc(Io)}function NS(t,e){if(t==="click")return lc(e)}function US(t,e){if(t==="input"||t==="change")return lc(e)}function FS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Li=typeof Object.is=="function"?Object.is:FS;function Do(t,e){if(Li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!zf.call(e,r)||!Li(t[r],e[r]))return!1}return!0}function Cm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,e){var n=Cm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cm(n)}}function Yv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Yv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function qv(){for(var t=window,e=Ru();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ru(t.document)}return e}function Vd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function OS(t){var e=qv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Yv(n.ownerDocument.documentElement,n)){if(i!==null&&Vd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Pm(n,s);var a=Pm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var kS=ur&&"documentMode"in document&&11>=document.documentMode,js=null,sh=null,go=null,ah=!1;function Lm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ah||js==null||js!==Ru(i)||(i=js,"selectionStart"in i&&Vd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),go&&Do(go,i)||(go=i,i=Uu(sh,"onSelect"),0<i.length&&(e=new zd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=js)))}function _l(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ea={animationend:_l("Animation","AnimationEnd"),animationiteration:_l("Animation","AnimationIteration"),animationstart:_l("Animation","AnimationStart"),transitionend:_l("Transition","TransitionEnd")},Fc={},$v={};ur&&($v=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function uc(t){if(Fc[t])return Fc[t];if(!ea[t])return t;var e=ea[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in $v)return Fc[t]=e[n];return t}var Kv=uc("animationend"),Zv=uc("animationiteration"),Qv=uc("animationstart"),Jv=uc("transitionend"),jv=new Map,Im="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(t,e){jv.set(t,e),bs(e,[t])}for(var Oc=0;Oc<Im.length;Oc++){var kc=Im[Oc],BS=kc.toLowerCase(),zS=kc[0].toUpperCase()+kc.slice(1);Qr(BS,"on"+zS)}Qr(Kv,"onAnimationEnd");Qr(Zv,"onAnimationIteration");Qr(Qv,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(Jv,"onTransitionEnd");ga("onMouseEnter",["mouseout","mouseover"]);ga("onMouseLeave",["mouseout","mouseover"]);ga("onPointerEnter",["pointerout","pointerover"]);ga("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ao));function Dm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,BM(i,e,void 0,t),t.currentTarget=null}function e_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,o,u),s=l}}}if(Pu)throw t=th,Pu=!1,th=null,t}function Ct(t,e){var n=e[fh];n===void 0&&(n=e[fh]=new Set);var i=t+"__bubble";n.has(i)||(t_(e,t,2,!1),n.add(i))}function Bc(t,e,n){var i=0;e&&(i|=4),t_(n,t,i,e)}var xl="_reactListening"+Math.random().toString(36).slice(2);function No(t){if(!t[xl]){t[xl]=!0,lv.forEach(function(n){n!=="selectionchange"&&(HS.has(n)||Bc(n,!1,t),Bc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[xl]||(e[xl]=!0,Bc("selectionchange",!1,e))}}function t_(t,e,n,i){switch(kv(e)){case 1:var r=tS;break;case 4:r=nS;break;default:r=kd}n=r.bind(null,e,n,t),r=void 0,!eh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function zc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ps(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Ev(function(){var u=s,f=Nd(n),d=[];e:{var c=jv.get(t);if(c!==void 0){var p=zd,m=t;switch(t){case"keypress":if(fu(n)===0)break e;case"keydown":case"keyup":p=vS;break;case"focusin":m="focus",p=Dc;break;case"focusout":m="blur",p=Dc;break;case"beforeblur":case"afterblur":p=Dc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=sS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=MS;break;case Kv:case Zv:case Qv:p=lS;break;case Jv:p=yS;break;case"scroll":p=iS;break;case"wheel":p=ES;break;case"copy":case"cut":case"paste":p=cS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=wm}var x=(e&4)!==0,_=!x&&t==="scroll",h=x?c!==null?c+"Capture":null:c;x=[];for(var v=u,M;v!==null;){M=v;var y=M.stateNode;if(M.tag===5&&y!==null&&(M=y,h!==null&&(y=Ro(v,h),y!=null&&x.push(Uo(v,y,M)))),_)break;v=v.return}0<x.length&&(c=new p(c,m,null,n,f),d.push({event:c,listeners:x}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",c&&n!==Jf&&(m=n.relatedTarget||n.fromElement)&&(ps(m)||m[cr]))break e;if((p||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?ps(m):null,m!==null&&(_=Rs(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(x=Sm,y="onMouseLeave",h="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(x=wm,y="onPointerLeave",h="onPointerEnter",v="pointer"),_=p==null?c:ta(p),M=m==null?c:ta(m),c=new x(y,v+"leave",p,n,f),c.target=_,c.relatedTarget=M,y=null,ps(f)===u&&(x=new x(h,v+"enter",m,n,f),x.target=M,x.relatedTarget=_,y=x),_=y,p&&m)t:{for(x=p,h=m,v=0,M=x;M;M=Ls(M))v++;for(M=0,y=h;y;y=Ls(y))M++;for(;0<v-M;)x=Ls(x),v--;for(;0<M-v;)h=Ls(h),M--;for(;v--;){if(x===h||h!==null&&x===h.alternate)break t;x=Ls(x),h=Ls(h)}x=null}else x=null;p!==null&&Nm(d,c,p,x,!1),m!==null&&_!==null&&Nm(d,_,m,x,!0)}}e:{if(c=u?ta(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var b=LS;else if(Am(c))if(Wv)b=US;else{b=DS;var T=IS}else(p=c.nodeName)&&p.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(b=NS);if(b&&(b=b(t,u))){Vv(d,b,n,f);break e}T&&T(t,c,u),t==="focusout"&&(T=c._wrapperState)&&T.controlled&&c.type==="number"&&qf(c,"number",c.value)}switch(T=u?ta(u):window,t){case"focusin":(Am(T)||T.contentEditable==="true")&&(js=T,sh=u,go=null);break;case"focusout":go=sh=js=null;break;case"mousedown":ah=!0;break;case"contextmenu":case"mouseup":case"dragend":ah=!1,Lm(d,n,f);break;case"selectionchange":if(kS)break;case"keydown":case"keyup":Lm(d,n,f)}var g;if(Gd)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Js?Hv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(zv&&n.locale!=="ko"&&(Js||S!=="onCompositionStart"?S==="onCompositionEnd"&&Js&&(g=Bv()):(Ur=f,Bd="value"in Ur?Ur.value:Ur.textContent,Js=!0)),T=Uu(u,S),0<T.length&&(S=new ym(S,t,null,n,f),d.push({event:S,listeners:T}),g?S.data=g:(g=Gv(n),g!==null&&(S.data=g)))),(g=AS?bS(t,n):RS(t,n))&&(u=Uu(u,"onBeforeInput"),0<u.length&&(f=new ym("onBeforeInput","beforeinput",null,n,f),d.push({event:f,listeners:u}),f.data=g))}e_(d,e)})}function Uo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ro(t,n),s!=null&&i.unshift(Uo(t,s,r)),s=Ro(t,e),s!=null&&i.push(Uo(t,s,r))),t=t.return}return i}function Ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Nm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Ro(n,s),l!=null&&a.unshift(Uo(n,l,o))):r||(l=Ro(n,s),l!=null&&a.push(Uo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var GS=/\r\n?/g,VS=/\u0000|\uFFFD/g;function Um(t){return(typeof t=="string"?t:""+t).replace(GS,`
`).replace(VS,"")}function Ml(t,e,n){if(e=Um(e),Um(t)!==e&&n)throw Error(ge(425))}function Fu(){}var oh=null,lh=null;function uh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ch=typeof setTimeout=="function"?setTimeout:void 0,WS=typeof clearTimeout=="function"?clearTimeout:void 0,Fm=typeof Promise=="function"?Promise:void 0,XS=typeof queueMicrotask=="function"?queueMicrotask:typeof Fm<"u"?function(t){return Fm.resolve(null).then(t).catch(YS)}:ch;function YS(t){setTimeout(function(){throw t})}function Hc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Lo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Lo(e)}function Vr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Om(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Da=Math.random().toString(36).slice(2),zi="__reactFiber$"+Da,Fo="__reactProps$"+Da,cr="__reactContainer$"+Da,fh="__reactEvents$"+Da,qS="__reactListeners$"+Da,$S="__reactHandles$"+Da;function ps(t){var e=t[zi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[cr]||n[zi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Om(t);t!==null;){if(n=t[zi])return n;t=Om(t)}return e}t=n,n=t.parentNode}return null}function il(t){return t=t[zi]||t[cr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ta(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ge(33))}function cc(t){return t[Fo]||null}var hh=[],na=-1;function Jr(t){return{current:t}}function Pt(t){0>na||(t.current=hh[na],hh[na]=null,na--)}function bt(t,e){na++,hh[na]=t.current,t.current=e}var Kr={},wn=Jr(Kr),Bn=Jr(!1),Ms=Kr;function va(t,e){var n=t.type.contextTypes;if(!n)return Kr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function zn(t){return t=t.childContextTypes,t!=null}function Ou(){Pt(Bn),Pt(wn)}function km(t,e,n){if(wn.current!==Kr)throw Error(ge(168));bt(wn,e),bt(Bn,n)}function n_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,IM(t)||"Unknown",r));return kt({},n,i)}function ku(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Kr,Ms=wn.current,bt(wn,t),bt(Bn,Bn.current),!0}function Bm(t,e,n){var i=t.stateNode;if(!i)throw Error(ge(169));n?(t=n_(t,e,Ms),i.__reactInternalMemoizedMergedChildContext=t,Pt(Bn),Pt(wn),bt(wn,t)):Pt(Bn),bt(Bn,n)}var tr=null,fc=!1,Gc=!1;function i_(t){tr===null?tr=[t]:tr.push(t)}function KS(t){fc=!0,i_(t)}function jr(){if(!Gc&&tr!==null){Gc=!0;var t=0,e=yt;try{var n=tr;for(yt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}tr=null,fc=!1}catch(r){throw tr!==null&&(tr=tr.slice(t+1)),Rv(Ud,jr),r}finally{yt=e,Gc=!1}}return null}var ia=[],ra=0,Bu=null,zu=0,ri=[],si=0,Ss=null,nr=1,ir="";function fs(t,e){ia[ra++]=zu,ia[ra++]=Bu,Bu=t,zu=e}function r_(t,e,n){ri[si++]=nr,ri[si++]=ir,ri[si++]=Ss,Ss=t;var i=nr;t=ir;var r=32-Ci(i)-1;i&=~(1<<r),n+=1;var s=32-Ci(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,nr=1<<32-Ci(e)+r|n<<r|i,ir=s+t}else nr=1<<s|n<<r|i,ir=t}function Wd(t){t.return!==null&&(fs(t,1),r_(t,1,0))}function Xd(t){for(;t===Bu;)Bu=ia[--ra],ia[ra]=null,zu=ia[--ra],ia[ra]=null;for(;t===Ss;)Ss=ri[--si],ri[si]=null,ir=ri[--si],ri[si]=null,nr=ri[--si],ri[si]=null}var Qn=null,Zn=null,It=!1,Ei=null;function s_(t,e){var n=oi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function zm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Qn=t,Zn=Vr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Qn=t,Zn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ss!==null?{id:nr,overflow:ir}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=oi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Qn=t,Zn=null,!0):!1;default:return!1}}function dh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ph(t){if(It){var e=Zn;if(e){var n=e;if(!zm(t,e)){if(dh(t))throw Error(ge(418));e=Vr(n.nextSibling);var i=Qn;e&&zm(t,e)?s_(i,n):(t.flags=t.flags&-4097|2,It=!1,Qn=t)}}else{if(dh(t))throw Error(ge(418));t.flags=t.flags&-4097|2,It=!1,Qn=t}}}function Hm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Qn=t}function Sl(t){if(t!==Qn)return!1;if(!It)return Hm(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!uh(t.type,t.memoizedProps)),e&&(e=Zn)){if(dh(t))throw a_(),Error(ge(418));for(;e;)s_(t,e),e=Vr(e.nextSibling)}if(Hm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ge(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Zn=Vr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Zn=null}}else Zn=Qn?Vr(t.stateNode.nextSibling):null;return!0}function a_(){for(var t=Zn;t;)t=Vr(t.nextSibling)}function _a(){Zn=Qn=null,It=!1}function Yd(t){Ei===null?Ei=[t]:Ei.push(t)}var ZS=gr.ReactCurrentBatchConfig;function Va(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ge(309));var i=n.stateNode}if(!i)throw Error(ge(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ge(284));if(!n._owner)throw Error(ge(290,t))}return t}function yl(t,e){throw t=Object.prototype.toString.call(e),Error(ge(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Gm(t){var e=t._init;return e(t._payload)}function o_(t){function e(h,v){if(t){var M=h.deletions;M===null?(h.deletions=[v],h.flags|=16):M.push(v)}}function n(h,v){if(!t)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=qr(h,v),h.index=0,h.sibling=null,h}function s(h,v,M){return h.index=M,t?(M=h.alternate,M!==null?(M=M.index,M<v?(h.flags|=2,v):M):(h.flags|=2,v)):(h.flags|=1048576,v)}function a(h){return t&&h.alternate===null&&(h.flags|=2),h}function o(h,v,M,y){return v===null||v.tag!==6?(v=Kc(M,h.mode,y),v.return=h,v):(v=r(v,M),v.return=h,v)}function l(h,v,M,y){var b=M.type;return b===Qs?f(h,v,M.props.children,y,M.key):v!==null&&(v.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===br&&Gm(b)===v.type)?(y=r(v,M.props),y.ref=Va(h,v,M),y.return=h,y):(y=_u(M.type,M.key,M.props,null,h.mode,y),y.ref=Va(h,v,M),y.return=h,y)}function u(h,v,M,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=Zc(M,h.mode,y),v.return=h,v):(v=r(v,M.children||[]),v.return=h,v)}function f(h,v,M,y,b){return v===null||v.tag!==7?(v=_s(M,h.mode,y,b),v.return=h,v):(v=r(v,M),v.return=h,v)}function d(h,v,M){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Kc(""+v,h.mode,M),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case fl:return M=_u(v.type,v.key,v.props,null,h.mode,M),M.ref=Va(h,null,v),M.return=h,M;case Zs:return v=Zc(v,h.mode,M),v.return=h,v;case br:var y=v._init;return d(h,y(v._payload),M)}if(ro(v)||ka(v))return v=_s(v,h.mode,M,null),v.return=h,v;yl(h,v)}return null}function c(h,v,M,y){var b=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return b!==null?null:o(h,v,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case fl:return M.key===b?l(h,v,M,y):null;case Zs:return M.key===b?u(h,v,M,y):null;case br:return b=M._init,c(h,v,b(M._payload),y)}if(ro(M)||ka(M))return b!==null?null:f(h,v,M,y,null);yl(h,M)}return null}function p(h,v,M,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(M)||null,o(v,h,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case fl:return h=h.get(y.key===null?M:y.key)||null,l(v,h,y,b);case Zs:return h=h.get(y.key===null?M:y.key)||null,u(v,h,y,b);case br:var T=y._init;return p(h,v,M,T(y._payload),b)}if(ro(y)||ka(y))return h=h.get(M)||null,f(v,h,y,b,null);yl(v,y)}return null}function m(h,v,M,y){for(var b=null,T=null,g=v,S=v=0,I=null;g!==null&&S<M.length;S++){g.index>S?(I=g,g=null):I=g.sibling;var C=c(h,g,M[S],y);if(C===null){g===null&&(g=I);break}t&&g&&C.alternate===null&&e(h,g),v=s(C,v,S),T===null?b=C:T.sibling=C,T=C,g=I}if(S===M.length)return n(h,g),It&&fs(h,S),b;if(g===null){for(;S<M.length;S++)g=d(h,M[S],y),g!==null&&(v=s(g,v,S),T===null?b=g:T.sibling=g,T=g);return It&&fs(h,S),b}for(g=i(h,g);S<M.length;S++)I=p(g,h,S,M[S],y),I!==null&&(t&&I.alternate!==null&&g.delete(I.key===null?S:I.key),v=s(I,v,S),T===null?b=I:T.sibling=I,T=I);return t&&g.forEach(function(F){return e(h,F)}),It&&fs(h,S),b}function x(h,v,M,y){var b=ka(M);if(typeof b!="function")throw Error(ge(150));if(M=b.call(M),M==null)throw Error(ge(151));for(var T=b=null,g=v,S=v=0,I=null,C=M.next();g!==null&&!C.done;S++,C=M.next()){g.index>S?(I=g,g=null):I=g.sibling;var F=c(h,g,C.value,y);if(F===null){g===null&&(g=I);break}t&&g&&F.alternate===null&&e(h,g),v=s(F,v,S),T===null?b=F:T.sibling=F,T=F,g=I}if(C.done)return n(h,g),It&&fs(h,S),b;if(g===null){for(;!C.done;S++,C=M.next())C=d(h,C.value,y),C!==null&&(v=s(C,v,S),T===null?b=C:T.sibling=C,T=C);return It&&fs(h,S),b}for(g=i(h,g);!C.done;S++,C=M.next())C=p(g,h,S,C.value,y),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?S:C.key),v=s(C,v,S),T===null?b=C:T.sibling=C,T=C);return t&&g.forEach(function(k){return e(h,k)}),It&&fs(h,S),b}function _(h,v,M,y){if(typeof M=="object"&&M!==null&&M.type===Qs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case fl:e:{for(var b=M.key,T=v;T!==null;){if(T.key===b){if(b=M.type,b===Qs){if(T.tag===7){n(h,T.sibling),v=r(T,M.props.children),v.return=h,h=v;break e}}else if(T.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===br&&Gm(b)===T.type){n(h,T.sibling),v=r(T,M.props),v.ref=Va(h,T,M),v.return=h,h=v;break e}n(h,T);break}else e(h,T);T=T.sibling}M.type===Qs?(v=_s(M.props.children,h.mode,y,M.key),v.return=h,h=v):(y=_u(M.type,M.key,M.props,null,h.mode,y),y.ref=Va(h,v,M),y.return=h,h=y)}return a(h);case Zs:e:{for(T=M.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){n(h,v.sibling),v=r(v,M.children||[]),v.return=h,h=v;break e}else{n(h,v);break}else e(h,v);v=v.sibling}v=Zc(M,h.mode,y),v.return=h,h=v}return a(h);case br:return T=M._init,_(h,v,T(M._payload),y)}if(ro(M))return m(h,v,M,y);if(ka(M))return x(h,v,M,y);yl(h,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,v!==null&&v.tag===6?(n(h,v.sibling),v=r(v,M),v.return=h,h=v):(n(h,v),v=Kc(M,h.mode,y),v.return=h,h=v),a(h)):n(h,v)}return _}var xa=o_(!0),l_=o_(!1),Hu=Jr(null),Gu=null,sa=null,qd=null;function $d(){qd=sa=Gu=null}function Kd(t){var e=Hu.current;Pt(Hu),t._currentValue=e}function mh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ha(t,e){Gu=t,qd=sa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(On=!0),t.firstContext=null)}function ui(t){var e=t._currentValue;if(qd!==t)if(t={context:t,memoizedValue:e,next:null},sa===null){if(Gu===null)throw Error(ge(308));sa=t,Gu.dependencies={lanes:0,firstContext:t}}else sa=sa.next=t;return e}var ms=null;function Zd(t){ms===null?ms=[t]:ms.push(t)}function u_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Zd(e)):(n.next=r.next,r.next=n),e.interleaved=n,fr(t,i)}function fr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Rr=!1;function Qd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function c_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ar(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,fr(t,n)}return r=i.interleaved,r===null?(e.next=e,Zd(i)):(e.next=r.next,r.next=e),i.interleaved=e,fr(t,n)}function hu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fd(t,n)}}function Vm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vu(t,e,n,i){var r=t.updateQueue;Rr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,f=u=l=null,o=s;do{var c=o.lane,p=o.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,x=o;switch(c=e,p=n,x.tag){case 1:if(m=x.payload,typeof m=="function"){d=m.call(p,d,c);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,c=typeof m=="function"?m.call(p,d,c):m,c==null)break e;d=kt({},d,c);break e;case 2:Rr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[o]:c.push(o))}else p={eventTime:p,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=p,l=d):f=f.next=p,a|=c;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;c=o,o=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ws|=a,t.lanes=a,t.memoizedState=d}}function Wm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var rl={},Wi=Jr(rl),Oo=Jr(rl),ko=Jr(rl);function gs(t){if(t===rl)throw Error(ge(174));return t}function Jd(t,e){switch(bt(ko,e),bt(Oo,t),bt(Wi,rl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Kf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Kf(e,t)}Pt(Wi),bt(Wi,e)}function Ma(){Pt(Wi),Pt(Oo),Pt(ko)}function f_(t){gs(ko.current);var e=gs(Wi.current),n=Kf(e,t.type);e!==n&&(bt(Oo,t),bt(Wi,n))}function jd(t){Oo.current===t&&(Pt(Wi),Pt(Oo))}var Nt=Jr(0);function Wu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vc=[];function ep(){for(var t=0;t<Vc.length;t++)Vc[t]._workInProgressVersionPrimary=null;Vc.length=0}var du=gr.ReactCurrentDispatcher,Wc=gr.ReactCurrentBatchConfig,ys=0,Ot=null,$t=null,tn=null,Xu=!1,vo=!1,Bo=0,QS=0;function mn(){throw Error(ge(321))}function tp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Li(t[n],e[n]))return!1;return!0}function np(t,e,n,i,r,s){if(ys=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,du.current=t===null||t.memoizedState===null?ty:ny,t=n(i,r),vo){s=0;do{if(vo=!1,Bo=0,25<=s)throw Error(ge(301));s+=1,tn=$t=null,e.updateQueue=null,du.current=iy,t=n(i,r)}while(vo)}if(du.current=Yu,e=$t!==null&&$t.next!==null,ys=0,tn=$t=Ot=null,Xu=!1,e)throw Error(ge(300));return t}function ip(){var t=Bo!==0;return Bo=0,t}function ki(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Ot.memoizedState=tn=t:tn=tn.next=t,tn}function ci(){if($t===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=tn===null?Ot.memoizedState:tn.next;if(e!==null)tn=e,$t=t;else{if(t===null)throw Error(ge(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},tn===null?Ot.memoizedState=tn=t:tn=tn.next=t}return tn}function zo(t,e){return typeof e=="function"?e(t):e}function Xc(t){var e=ci(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var f=u.lane;if((ys&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Ot.lanes|=f,ws|=f}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Li(i,e.memoizedState)||(On=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,ws|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Yc(t){var e=ci(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Li(s,e.memoizedState)||(On=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function h_(){}function d_(t,e){var n=Ot,i=ci(),r=e(),s=!Li(i.memoizedState,r);if(s&&(i.memoizedState=r,On=!0),i=i.queue,rp(g_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||tn!==null&&tn.memoizedState.tag&1){if(n.flags|=2048,Ho(9,m_.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(ge(349));ys&30||p_(n,e,r)}return r}function p_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function m_(t,e,n,i){e.value=n,e.getSnapshot=i,v_(e)&&__(t)}function g_(t,e,n){return n(function(){v_(e)&&__(t)})}function v_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Li(t,n)}catch{return!0}}function __(t){var e=fr(t,1);e!==null&&Pi(e,t,1,-1)}function Xm(t){var e=ki();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:t},e.queue=t,t=t.dispatch=ey.bind(null,Ot,t),[e.memoizedState,t]}function Ho(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function x_(){return ci().memoizedState}function pu(t,e,n,i){var r=ki();Ot.flags|=t,r.memoizedState=Ho(1|e,n,void 0,i===void 0?null:i)}function hc(t,e,n,i){var r=ci();i=i===void 0?null:i;var s=void 0;if($t!==null){var a=$t.memoizedState;if(s=a.destroy,i!==null&&tp(i,a.deps)){r.memoizedState=Ho(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=Ho(1|e,n,s,i)}function Ym(t,e){return pu(8390656,8,t,e)}function rp(t,e){return hc(2048,8,t,e)}function M_(t,e){return hc(4,2,t,e)}function S_(t,e){return hc(4,4,t,e)}function y_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function w_(t,e,n){return n=n!=null?n.concat([t]):null,hc(4,4,y_.bind(null,e,t),n)}function sp(){}function E_(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&tp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function T_(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&tp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function A_(t,e,n){return ys&21?(Li(n,e)||(n=Lv(),Ot.lanes|=n,ws|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,On=!0),t.memoizedState=n)}function JS(t,e){var n=yt;yt=n!==0&&4>n?n:4,t(!0);var i=Wc.transition;Wc.transition={};try{t(!1),e()}finally{yt=n,Wc.transition=i}}function b_(){return ci().memoizedState}function jS(t,e,n){var i=Yr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},R_(t))C_(e,n);else if(n=u_(t,e,n,i),n!==null){var r=Pn();Pi(n,t,i,r),P_(n,e,i)}}function ey(t,e,n){var i=Yr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(R_(t))C_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Li(o,a)){var l=e.interleaved;l===null?(r.next=r,Zd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=u_(t,e,r,i),n!==null&&(r=Pn(),Pi(n,t,i,r),P_(n,e,i))}}function R_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function C_(t,e){vo=Xu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function P_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fd(t,n)}}var Yu={readContext:ui,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},ty={readContext:ui,useCallback:function(t,e){return ki().memoizedState=[t,e===void 0?null:e],t},useContext:ui,useEffect:Ym,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,pu(4194308,4,y_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return pu(4194308,4,t,e)},useInsertionEffect:function(t,e){return pu(4,2,t,e)},useMemo:function(t,e){var n=ki();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ki();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=jS.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=ki();return t={current:t},e.memoizedState=t},useState:Xm,useDebugValue:sp,useDeferredValue:function(t){return ki().memoizedState=t},useTransition:function(){var t=Xm(!1),e=t[0];return t=JS.bind(null,t[1]),ki().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=ki();if(It){if(n===void 0)throw Error(ge(407));n=n()}else{if(n=e(),sn===null)throw Error(ge(349));ys&30||p_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Ym(g_.bind(null,i,s,t),[t]),i.flags|=2048,Ho(9,m_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ki(),e=sn.identifierPrefix;if(It){var n=ir,i=nr;n=(i&~(1<<32-Ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Bo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=QS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},ny={readContext:ui,useCallback:E_,useContext:ui,useEffect:rp,useImperativeHandle:w_,useInsertionEffect:M_,useLayoutEffect:S_,useMemo:T_,useReducer:Xc,useRef:x_,useState:function(){return Xc(zo)},useDebugValue:sp,useDeferredValue:function(t){var e=ci();return A_(e,$t.memoizedState,t)},useTransition:function(){var t=Xc(zo)[0],e=ci().memoizedState;return[t,e]},useMutableSource:h_,useSyncExternalStore:d_,useId:b_,unstable_isNewReconciler:!1},iy={readContext:ui,useCallback:E_,useContext:ui,useEffect:rp,useImperativeHandle:w_,useInsertionEffect:M_,useLayoutEffect:S_,useMemo:T_,useReducer:Yc,useRef:x_,useState:function(){return Yc(zo)},useDebugValue:sp,useDeferredValue:function(t){var e=ci();return $t===null?e.memoizedState=t:A_(e,$t.memoizedState,t)},useTransition:function(){var t=Yc(zo)[0],e=ci().memoizedState;return[t,e]},useMutableSource:h_,useSyncExternalStore:d_,useId:b_,unstable_isNewReconciler:!1};function yi(t,e){if(t&&t.defaultProps){e=kt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function gh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:kt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var dc={isMounted:function(t){return(t=t._reactInternals)?Rs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Pn(),r=Yr(t),s=ar(i,r);s.payload=e,n!=null&&(s.callback=n),e=Wr(t,s,r),e!==null&&(Pi(e,t,r,i),hu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Pn(),r=Yr(t),s=ar(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Wr(t,s,r),e!==null&&(Pi(e,t,r,i),hu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Pn(),i=Yr(t),r=ar(n,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(t,r,i),e!==null&&(Pi(e,t,i,n),hu(e,t,i))}};function qm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Do(n,i)||!Do(r,s):!0}function L_(t,e,n){var i=!1,r=Kr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=zn(e)?Ms:wn.current,i=e.contextTypes,s=(i=i!=null)?va(t,r):Kr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=dc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function $m(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&dc.enqueueReplaceState(e,e.state,null)}function vh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Qd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=zn(e)?Ms:wn.current,r.context=va(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(gh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&dc.enqueueReplaceState(r,r.state,null),Vu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Sa(t,e){try{var n="",i=e;do n+=LM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function qc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function _h(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var ry=typeof WeakMap=="function"?WeakMap:Map;function I_(t,e,n){n=ar(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$u||($u=!0,Rh=i),_h(t,e)},n}function D_(t,e,n){n=ar(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){_h(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){_h(t,e),typeof i!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Km(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new ry;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=_y.bind(null,t,e,n),e.then(t,t))}function Zm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Qm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ar(-1,1),e.tag=2,Wr(n,e,1))),n.lanes|=1),t)}var sy=gr.ReactCurrentOwner,On=!1;function Rn(t,e,n,i){e.child=t===null?l_(e,null,n,i):xa(e,t.child,n,i)}function Jm(t,e,n,i,r){n=n.render;var s=e.ref;return ha(e,r),i=np(t,e,n,i,s,r),n=ip(),t!==null&&!On?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(It&&n&&Wd(e),e.flags|=1,Rn(t,e,i,r),e.child)}function jm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!dp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,N_(t,e,s,i,r)):(t=_u(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Do,n(a,i)&&t.ref===e.ref)return hr(t,e,r)}return e.flags|=1,t=qr(s,i),t.ref=e.ref,t.return=e,e.child=t}function N_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Do(s,i)&&t.ref===e.ref)if(On=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(On=!0);else return e.lanes=t.lanes,hr(t,e,r)}return xh(t,e,n,i,r)}function U_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(oa,qn),qn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,bt(oa,qn),qn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,bt(oa,qn),qn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,bt(oa,qn),qn|=i;return Rn(t,e,r,n),e.child}function F_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function xh(t,e,n,i,r){var s=zn(n)?Ms:wn.current;return s=va(e,s),ha(e,r),n=np(t,e,n,i,s,r),i=ip(),t!==null&&!On?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(It&&i&&Wd(e),e.flags|=1,Rn(t,e,n,r),e.child)}function e0(t,e,n,i,r){if(zn(n)){var s=!0;ku(e)}else s=!1;if(ha(e,r),e.stateNode===null)mu(t,e),L_(e,n,i),vh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=ui(u):(u=zn(n)?Ms:wn.current,u=va(e,u));var f=n.getDerivedStateFromProps,d=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&$m(e,a,i,u),Rr=!1;var c=e.memoizedState;a.state=c,Vu(e,i,a,r),l=e.memoizedState,o!==i||c!==l||Bn.current||Rr?(typeof f=="function"&&(gh(e,n,f,i),l=e.memoizedState),(o=Rr||qm(e,n,o,i,c,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,c_(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:yi(e.type,o),a.props=u,d=e.pendingProps,c=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=ui(l):(l=zn(n)?Ms:wn.current,l=va(e,l));var p=n.getDerivedStateFromProps;(f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||c!==l)&&$m(e,a,i,l),Rr=!1,c=e.memoizedState,a.state=c,Vu(e,i,a,r);var m=e.memoizedState;o!==d||c!==m||Bn.current||Rr?(typeof p=="function"&&(gh(e,n,p,i),m=e.memoizedState),(u=Rr||qm(e,n,u,i,c,m,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return Mh(t,e,n,i,s,r)}function Mh(t,e,n,i,r,s){F_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Bm(e,n,!1),hr(t,e,s);i=e.stateNode,sy.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=xa(e,t.child,null,s),e.child=xa(e,null,o,s)):Rn(t,e,o,s),e.memoizedState=i.state,r&&Bm(e,n,!0),e.child}function O_(t){var e=t.stateNode;e.pendingContext?km(t,e.pendingContext,e.pendingContext!==e.context):e.context&&km(t,e.context,!1),Jd(t,e.containerInfo)}function t0(t,e,n,i,r){return _a(),Yd(r),e.flags|=256,Rn(t,e,n,i),e.child}var Sh={dehydrated:null,treeContext:null,retryLane:0};function yh(t){return{baseLanes:t,cachePool:null,transitions:null}}function k_(t,e,n){var i=e.pendingProps,r=Nt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),bt(Nt,r&1),t===null)return ph(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=gc(a,i,0,null),t=_s(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=yh(n),e.memoizedState=Sh,t):ap(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return ay(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=qr(o,s):(s=_s(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?yh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Sh,i}return s=t.child,t=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function ap(t,e){return e=gc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function wl(t,e,n,i){return i!==null&&Yd(i),xa(e,t.child,null,n),t=ap(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function ay(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=qc(Error(ge(422))),wl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=gc({mode:"visible",children:i.children},r,0,null),s=_s(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&xa(e,t.child,null,a),e.child.memoizedState=yh(a),e.memoizedState=Sh,s);if(!(e.mode&1))return wl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ge(419)),i=qc(s,i,void 0),wl(t,e,a,i)}if(o=(a&t.childLanes)!==0,On||o){if(i=sn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,fr(t,r),Pi(i,t,r,-1))}return hp(),i=qc(Error(ge(421))),wl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=xy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Zn=Vr(r.nextSibling),Qn=e,It=!0,Ei=null,t!==null&&(ri[si++]=nr,ri[si++]=ir,ri[si++]=Ss,nr=t.id,ir=t.overflow,Ss=e),e=ap(e,i.children),e.flags|=4096,e)}function n0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),mh(t.return,e,n)}function $c(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function B_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&n0(t,n,e);else if(t.tag===19)n0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(bt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),$c(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}$c(e,!0,n,null,s);break;case"together":$c(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function hr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ws|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ge(153));if(e.child!==null){for(t=e.child,n=qr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=qr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function oy(t,e,n){switch(e.tag){case 3:O_(e),_a();break;case 5:f_(e);break;case 1:zn(e.type)&&ku(e);break;case 4:Jd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Nt,Nt.current&1),e.flags|=128,null):n&e.child.childLanes?k_(t,e,n):(bt(Nt,Nt.current&1),t=hr(t,e,n),t!==null?t.sibling:null);bt(Nt,Nt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return B_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,U_(t,e,n)}return hr(t,e,n)}var z_,wh,H_,G_;z_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};wh=function(){};H_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,gs(Wi.current);var s=null;switch(n){case"input":r=Xf(t,r),i=Xf(t,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=$f(t,r),i=$f(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fu)}Zf(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ao.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ao.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Ct("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};G_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Wa(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function ly(t,e,n){var i=e.pendingProps;switch(Xd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return zn(e.type)&&Ou(),gn(e),null;case 3:return i=e.stateNode,Ma(),Pt(Bn),Pt(wn),ep(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Sl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(Lh(Ei),Ei=null))),wh(t,e),gn(e),null;case 5:jd(e);var r=gs(ko.current);if(n=e.type,t!==null&&e.stateNode!=null)H_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return gn(e),null}if(t=gs(Wi.current),Sl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[Fo]=s,t=(e.mode&1)!==0,n){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<ao.length;r++)Ct(ao[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":fm(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":dm(i,s),Ct("invalid",i)}Zf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,t),r=["children",""+o]):Ao.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(n){case"input":hl(i),hm(i,s,!0);break;case"textarea":hl(i),pm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=gv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[zi]=e,t[Fo]=i,z_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Qf(n,i),n){case"dialog":Ct("cancel",t),Ct("close",t),r=i;break;case"iframe":case"object":case"embed":Ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<ao.length;r++)Ct(ao[r],t);r=i;break;case"source":Ct("error",t),r=i;break;case"img":case"image":case"link":Ct("error",t),Ct("load",t),r=i;break;case"details":Ct("toggle",t),r=i;break;case"input":fm(t,i),r=Xf(t,i),Ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),Ct("invalid",t);break;case"textarea":dm(t,i),r=$f(t,i),Ct("invalid",t);break;default:r=i}Zf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?xv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&vv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&bo(t,l):typeof l=="number"&&bo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ao.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",t):l!=null&&Pd(t,s,l,a))}switch(n){case"input":hl(t),hm(t,i,!1);break;case"textarea":hl(t),pm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+$r(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?la(t,!!i.multiple,s,!1):i.defaultValue!=null&&la(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)G_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(n=gs(ko.current),gs(Wi.current),Sl(e)){if(i=e.stateNode,n=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==n)&&(t=Qn,t!==null))switch(t.tag){case 3:Ml(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ml(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return gn(e),null;case 13:if(Pt(Nt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&Zn!==null&&e.mode&1&&!(e.flags&128))a_(),_a(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[zi]=e}else _a(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else Ei!==null&&(Lh(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Nt.current&1?Zt===0&&(Zt=3):hp())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return Ma(),wh(t,e),t===null&&No(e.stateNode.containerInfo),gn(e),null;case 10:return Kd(e.type._context),gn(e),null;case 17:return zn(e.type)&&Ou(),gn(e),null;case 19:if(Pt(Nt),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Wa(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Wu(t),a!==null){for(e.flags|=128,Wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return bt(Nt,Nt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ht()>ya&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wu(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!It)return gn(e),null}else 2*Ht()-s.renderingStartTime>ya&&n!==1073741824&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,n=Nt.current,bt(Nt,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return fp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function uy(t,e){switch(Xd(e),e.tag){case 1:return zn(e.type)&&Ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ma(),Pt(Bn),Pt(wn),ep(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return jd(e),null;case 13:if(Pt(Nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));_a()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Pt(Nt),null;case 4:return Ma(),null;case 10:return Kd(e.type._context),null;case 22:case 23:return fp(),null;case 24:return null;default:return null}}var El=!1,xn=!1,cy=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function aa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function Eh(t,e,n){try{n()}catch(i){zt(t,e,i)}}var i0=!1;function fy(t,e){if(oh=Du,t=qv(),Vd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,f=0,d=t,c=null;t:for(;;){for(var p;d!==n||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(p=d.firstChild)!==null;)c=d,d=p;for(;;){if(d===t)break t;if(c===n&&++u===r&&(o=a),c===s&&++f===i&&(l=a),(p=d.nextSibling)!==null)break;d=c,c=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(lh={focusedElem:t,selectionRange:n},Du=!1,Ie=e;Ie!==null;)if(e=Ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ie=t;else for(;Ie!==null;){e=Ie;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,_=m.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:yi(e.type,x),_);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(y){zt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ie=t;break}Ie=e.return}return m=i0,i0=!1,m}function _o(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Eh(e,n,s)}r=r.next}while(r!==i)}}function pc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Th(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function V_(t){var e=t.alternate;e!==null&&(t.alternate=null,V_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[zi],delete e[Fo],delete e[fh],delete e[qS],delete e[$S])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function W_(t){return t.tag===5||t.tag===3||t.tag===4}function r0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||W_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ah(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fu));else if(i!==4&&(t=t.child,t!==null))for(Ah(t,e,n),t=t.sibling;t!==null;)Ah(t,e,n),t=t.sibling}function bh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(bh(t,e,n),t=t.sibling;t!==null;)bh(t,e,n),t=t.sibling}var ln=null,wi=!1;function xr(t,e,n){for(n=n.child;n!==null;)X_(t,e,n),n=n.sibling}function X_(t,e,n){if(Vi&&typeof Vi.onCommitFiberUnmount=="function")try{Vi.onCommitFiberUnmount(ac,n)}catch{}switch(n.tag){case 5:xn||aa(n,e);case 6:var i=ln,r=wi;ln=null,xr(t,e,n),ln=i,wi=r,ln!==null&&(wi?(t=ln,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ln.removeChild(n.stateNode));break;case 18:ln!==null&&(wi?(t=ln,n=n.stateNode,t.nodeType===8?Hc(t.parentNode,n):t.nodeType===1&&Hc(t,n),Lo(t)):Hc(ln,n.stateNode));break;case 4:i=ln,r=wi,ln=n.stateNode.containerInfo,wi=!0,xr(t,e,n),ln=i,wi=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Eh(n,e,a),r=r.next}while(r!==i)}xr(t,e,n);break;case 1:if(!xn&&(aa(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){zt(n,e,o)}xr(t,e,n);break;case 21:xr(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,xr(t,e,n),xn=i):xr(t,e,n);break;default:xr(t,e,n)}}function s0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new cy),e.forEach(function(i){var r=My.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function vi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:ln=o.stateNode,wi=!1;break e;case 3:ln=o.stateNode.containerInfo,wi=!0;break e;case 4:ln=o.stateNode.containerInfo,wi=!0;break e}o=o.return}if(ln===null)throw Error(ge(160));X_(s,a,r),ln=null,wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Y_(e,t),e=e.sibling}function Y_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(vi(e,t),Di(t),i&4){try{_o(3,t,t.return),pc(3,t)}catch(x){zt(t,t.return,x)}try{_o(5,t,t.return)}catch(x){zt(t,t.return,x)}}break;case 1:vi(e,t),Di(t),i&512&&n!==null&&aa(n,n.return);break;case 5:if(vi(e,t),Di(t),i&512&&n!==null&&aa(n,n.return),t.flags&32){var r=t.stateNode;try{bo(r,"")}catch(x){zt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&pv(r,s),Qf(o,a);var u=Qf(o,s);for(a=0;a<l.length;a+=2){var f=l[a],d=l[a+1];f==="style"?xv(r,d):f==="dangerouslySetInnerHTML"?vv(r,d):f==="children"?bo(r,d):Pd(r,f,d,u)}switch(o){case"input":Yf(r,s);break;case"textarea":mv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?la(r,!!s.multiple,p,!1):c!==!!s.multiple&&(s.defaultValue!=null?la(r,!!s.multiple,s.defaultValue,!0):la(r,!!s.multiple,s.multiple?[]:"",!1))}r[Fo]=s}catch(x){zt(t,t.return,x)}}break;case 6:if(vi(e,t),Di(t),i&4){if(t.stateNode===null)throw Error(ge(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){zt(t,t.return,x)}}break;case 3:if(vi(e,t),Di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Lo(e.containerInfo)}catch(x){zt(t,t.return,x)}break;case 4:vi(e,t),Di(t);break;case 13:vi(e,t),Di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(up=Ht())),i&4&&s0(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||f,vi(e,t),xn=u):vi(e,t),Di(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Ie=t,f=t.child;f!==null;){for(d=Ie=f;Ie!==null;){switch(c=Ie,p=c.child,c.tag){case 0:case 11:case 14:case 15:_o(4,c,c.return);break;case 1:aa(c,c.return);var m=c.stateNode;if(typeof m.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){zt(i,n,x)}}break;case 5:aa(c,c.return);break;case 22:if(c.memoizedState!==null){o0(d);continue}}p!==null?(p.return=c,Ie=p):o0(d)}f=f.sibling}e:for(f=null,d=t;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=_v("display",a))}catch(x){zt(t,t.return,x)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(x){zt(t,t.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:vi(e,t),Di(t),i&4&&s0(t);break;case 21:break;default:vi(e,t),Di(t)}}function Di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(W_(n)){var i=n;break e}n=n.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(bo(r,""),i.flags&=-33);var s=r0(t);bh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=r0(t);Ah(t,o,a);break;default:throw Error(ge(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function hy(t,e,n){Ie=t,q_(t)}function q_(t,e,n){for(var i=(t.mode&1)!==0;Ie!==null;){var r=Ie,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||El;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||xn;o=El;var u=xn;if(El=a,(xn=l)&&!u)for(Ie=r;Ie!==null;)a=Ie,l=a.child,a.tag===22&&a.memoizedState!==null?l0(r):l!==null?(l.return=a,Ie=l):l0(r);for(;s!==null;)Ie=s,q_(s),s=s.sibling;Ie=r,El=o,xn=u}a0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ie=s):a0(t)}}function a0(t){for(;Ie!==null;){var e=Ie;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:yi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Wm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Wm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Lo(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}xn||e.flags&512&&Th(e)}catch(c){zt(e,e.return,c)}}if(e===t){Ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function o0(t){for(;Ie!==null;){var e=Ie;if(e===t){Ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function l0(t){for(;Ie!==null;){var e=Ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{pc(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{Th(e)}catch(l){zt(e,s,l)}break;case 5:var a=e.return;try{Th(e)}catch(l){zt(e,a,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Ie=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ie=o;break}Ie=e.return}}var dy=Math.ceil,qu=gr.ReactCurrentDispatcher,op=gr.ReactCurrentOwner,li=gr.ReactCurrentBatchConfig,pt=0,sn=null,Yt=null,cn=0,qn=0,oa=Jr(0),Zt=0,Go=null,ws=0,mc=0,lp=0,xo=null,Un=null,up=0,ya=1/0,er=null,$u=!1,Rh=null,Xr=null,Tl=!1,Fr=null,Ku=0,Mo=0,Ch=null,gu=-1,vu=0;function Pn(){return pt&6?Ht():gu!==-1?gu:gu=Ht()}function Yr(t){return t.mode&1?pt&2&&cn!==0?cn&-cn:ZS.transition!==null?(vu===0&&(vu=Lv()),vu):(t=yt,t!==0||(t=window.event,t=t===void 0?16:kv(t.type)),t):1}function Pi(t,e,n,i){if(50<Mo)throw Mo=0,Ch=null,Error(ge(185));tl(t,n,i),(!(pt&2)||t!==sn)&&(t===sn&&(!(pt&2)&&(mc|=n),Zt===4&&Ir(t,cn)),Hn(t,i),n===1&&pt===0&&!(e.mode&1)&&(ya=Ht()+500,fc&&jr()))}function Hn(t,e){var n=t.callbackNode;ZM(t,e);var i=Iu(t,t===sn?cn:0);if(i===0)n!==null&&vm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&vm(n),e===1)t.tag===0?KS(u0.bind(null,t)):i_(u0.bind(null,t)),XS(function(){!(pt&6)&&jr()}),n=null;else{switch(Iv(i)){case 1:n=Ud;break;case 4:n=Cv;break;case 16:n=Lu;break;case 536870912:n=Pv;break;default:n=Lu}n=tx(n,$_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function $_(t,e){if(gu=-1,vu=0,pt&6)throw Error(ge(327));var n=t.callbackNode;if(da()&&t.callbackNode!==n)return null;var i=Iu(t,t===sn?cn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Zu(t,i);else{e=i;var r=pt;pt|=2;var s=Z_();(sn!==t||cn!==e)&&(er=null,ya=Ht()+500,vs(t,e));do try{gy();break}catch(o){K_(t,o)}while(!0);$d(),qu.current=s,pt=r,Yt!==null?e=0:(sn=null,cn=0,e=Zt)}if(e!==0){if(e===2&&(r=nh(t),r!==0&&(i=r,e=Ph(t,r))),e===1)throw n=Go,vs(t,0),Ir(t,i),Hn(t,Ht()),n;if(e===6)Ir(t,i);else{if(r=t.current.alternate,!(i&30)&&!py(r)&&(e=Zu(t,i),e===2&&(s=nh(t),s!==0&&(i=s,e=Ph(t,s))),e===1))throw n=Go,vs(t,0),Ir(t,i),Hn(t,Ht()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:hs(t,Un,er);break;case 3:if(Ir(t,i),(i&130023424)===i&&(e=up+500-Ht(),10<e)){if(Iu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Pn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=ch(hs.bind(null,t,Un,er),e);break}hs(t,Un,er);break;case 4:if(Ir(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ci(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*dy(i/1960))-i,10<i){t.timeoutHandle=ch(hs.bind(null,t,Un,er),i);break}hs(t,Un,er);break;case 5:hs(t,Un,er);break;default:throw Error(ge(329))}}}return Hn(t,Ht()),t.callbackNode===n?$_.bind(null,t):null}function Ph(t,e){var n=xo;return t.current.memoizedState.isDehydrated&&(vs(t,e).flags|=256),t=Zu(t,e),t!==2&&(e=Un,Un=n,e!==null&&Lh(e)),t}function Lh(t){Un===null?Un=t:Un.push.apply(Un,t)}function py(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Li(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(t,e){for(e&=~lp,e&=~mc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ci(e),i=1<<n;t[n]=-1,e&=~i}}function u0(t){if(pt&6)throw Error(ge(327));da();var e=Iu(t,0);if(!(e&1))return Hn(t,Ht()),null;var n=Zu(t,e);if(t.tag!==0&&n===2){var i=nh(t);i!==0&&(e=i,n=Ph(t,i))}if(n===1)throw n=Go,vs(t,0),Ir(t,e),Hn(t,Ht()),n;if(n===6)throw Error(ge(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,hs(t,Un,er),Hn(t,Ht()),null}function cp(t,e){var n=pt;pt|=1;try{return t(e)}finally{pt=n,pt===0&&(ya=Ht()+500,fc&&jr())}}function Es(t){Fr!==null&&Fr.tag===0&&!(pt&6)&&da();var e=pt;pt|=1;var n=li.transition,i=yt;try{if(li.transition=null,yt=1,t)return t()}finally{yt=i,li.transition=n,pt=e,!(pt&6)&&jr()}}function fp(){qn=oa.current,Pt(oa)}function vs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,WS(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Xd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ou();break;case 3:Ma(),Pt(Bn),Pt(wn),ep();break;case 5:jd(i);break;case 4:Ma();break;case 13:Pt(Nt);break;case 19:Pt(Nt);break;case 10:Kd(i.type._context);break;case 22:case 23:fp()}n=n.return}if(sn=t,Yt=t=qr(t.current,null),cn=qn=e,Zt=0,Go=null,lp=mc=ws=0,Un=xo=null,ms!==null){for(e=0;e<ms.length;e++)if(n=ms[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ms=null}return t}function K_(t,e){do{var n=Yt;try{if($d(),du.current=Yu,Xu){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xu=!1}if(ys=0,tn=$t=Ot=null,vo=!1,Bo=0,op.current=null,n===null||n.return===null){Zt=1,Go=e,Yt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=cn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=Zm(a);if(p!==null){p.flags&=-257,Qm(p,a,o,s,e),p.mode&1&&Km(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){Km(s,u,e),hp();break e}l=Error(ge(426))}}else if(It&&o.mode&1){var _=Zm(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Qm(_,a,o,s,e),Yd(Sa(l,o));break e}}s=l=Sa(l,o),Zt!==4&&(Zt=2),xo===null?xo=[s]:xo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=I_(s,l,e);Vm(s,h);break e;case 1:o=l;var v=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Xr===null||!Xr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=D_(s,o,e);Vm(s,y);break e}}s=s.return}while(s!==null)}J_(n)}catch(b){e=b,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function Z_(){var t=qu.current;return qu.current=Yu,t===null?Yu:t}function hp(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(ws&268435455)&&!(mc&268435455)||Ir(sn,cn)}function Zu(t,e){var n=pt;pt|=2;var i=Z_();(sn!==t||cn!==e)&&(er=null,vs(t,e));do try{my();break}catch(r){K_(t,r)}while(!0);if($d(),pt=n,qu.current=i,Yt!==null)throw Error(ge(261));return sn=null,cn=0,Zt}function my(){for(;Yt!==null;)Q_(Yt)}function gy(){for(;Yt!==null&&!HM();)Q_(Yt)}function Q_(t){var e=ex(t.alternate,t,qn);t.memoizedProps=t.pendingProps,e===null?J_(t):Yt=e,op.current=null}function J_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=uy(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,Yt=null;return}}else if(n=ly(n,e,qn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Zt===0&&(Zt=5)}function hs(t,e,n){var i=yt,r=li.transition;try{li.transition=null,yt=1,vy(t,e,n,i)}finally{li.transition=r,yt=i}return null}function vy(t,e,n,i){do da();while(Fr!==null);if(pt&6)throw Error(ge(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ge(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(QM(t,s),t===sn&&(Yt=sn=null,cn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Tl||(Tl=!0,tx(Lu,function(){return da(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=li.transition,li.transition=null;var a=yt;yt=1;var o=pt;pt|=4,op.current=null,fy(t,n),Y_(n,t),OS(lh),Du=!!oh,lh=oh=null,t.current=n,hy(n),GM(),pt=o,yt=a,li.transition=s}else t.current=n;if(Tl&&(Tl=!1,Fr=t,Ku=r),s=t.pendingLanes,s===0&&(Xr=null),XM(n.stateNode),Hn(t,Ht()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($u)throw $u=!1,t=Rh,Rh=null,t;return Ku&1&&t.tag!==0&&da(),s=t.pendingLanes,s&1?t===Ch?Mo++:(Mo=0,Ch=t):Mo=0,jr(),null}function da(){if(Fr!==null){var t=Iv(Ku),e=li.transition,n=yt;try{if(li.transition=null,yt=16>t?16:t,Fr===null)var i=!1;else{if(t=Fr,Fr=null,Ku=0,pt&6)throw Error(ge(331));var r=pt;for(pt|=4,Ie=t.current;Ie!==null;){var s=Ie,a=s.child;if(Ie.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Ie=u;Ie!==null;){var f=Ie;switch(f.tag){case 0:case 11:case 15:_o(8,f,s)}var d=f.child;if(d!==null)d.return=f,Ie=d;else for(;Ie!==null;){f=Ie;var c=f.sibling,p=f.return;if(V_(f),f===u){Ie=null;break}if(c!==null){c.return=p,Ie=c;break}Ie=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var _=x.sibling;x.sibling=null,x=_}while(x!==null)}}Ie=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ie=a;else e:for(;Ie!==null;){if(s=Ie,s.flags&2048)switch(s.tag){case 0:case 11:case 15:_o(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ie=h;break e}Ie=s.return}}var v=t.current;for(Ie=v;Ie!==null;){a=Ie;var M=a.child;if(a.subtreeFlags&2064&&M!==null)M.return=a,Ie=M;else e:for(a=v;Ie!==null;){if(o=Ie,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:pc(9,o)}}catch(b){zt(o,o.return,b)}if(o===a){Ie=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ie=y;break e}Ie=o.return}}if(pt=r,jr(),Vi&&typeof Vi.onPostCommitFiberRoot=="function")try{Vi.onPostCommitFiberRoot(ac,t)}catch{}i=!0}return i}finally{yt=n,li.transition=e}}return!1}function c0(t,e,n){e=Sa(n,e),e=I_(t,e,1),t=Wr(t,e,1),e=Pn(),t!==null&&(tl(t,1,e),Hn(t,e))}function zt(t,e,n){if(t.tag===3)c0(t,t,n);else for(;e!==null;){if(e.tag===3){c0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xr===null||!Xr.has(i))){t=Sa(n,t),t=D_(e,t,1),e=Wr(e,t,1),t=Pn(),e!==null&&(tl(e,1,t),Hn(e,t));break}}e=e.return}}function _y(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Pn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(cn&n)===n&&(Zt===4||Zt===3&&(cn&130023424)===cn&&500>Ht()-up?vs(t,0):lp|=n),Hn(t,e)}function j_(t,e){e===0&&(t.mode&1?(e=ml,ml<<=1,!(ml&130023424)&&(ml=4194304)):e=1);var n=Pn();t=fr(t,e),t!==null&&(tl(t,e,n),Hn(t,n))}function xy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),j_(t,n)}function My(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),j_(t,n)}var ex;ex=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Bn.current)On=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return On=!1,oy(t,e,n);On=!!(t.flags&131072)}else On=!1,It&&e.flags&1048576&&r_(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mu(t,e),t=e.pendingProps;var r=va(e,wn.current);ha(e,n),r=np(null,e,i,t,r,n);var s=ip();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,zn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Qd(e),r.updater=dc,e.stateNode=r,r._reactInternals=e,vh(e,i,t,n),e=Mh(null,e,i,!0,s,n)):(e.tag=0,It&&s&&Wd(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(mu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=yy(i),t=yi(i,t),r){case 0:e=xh(null,e,i,t,n);break e;case 1:e=e0(null,e,i,t,n);break e;case 11:e=Jm(null,e,i,t,n);break e;case 14:e=jm(null,e,i,yi(i.type,t),n);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),xh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),e0(t,e,i,r,n);case 3:e:{if(O_(e),t===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,c_(t,e),Vu(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Sa(Error(ge(423)),e),e=t0(t,e,i,n,r);break e}else if(i!==r){r=Sa(Error(ge(424)),e),e=t0(t,e,i,n,r);break e}else for(Zn=Vr(e.stateNode.containerInfo.firstChild),Qn=e,It=!0,Ei=null,n=l_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(_a(),i===r){e=hr(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return f_(e),t===null&&ph(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,uh(i,r)?a=null:s!==null&&uh(i,s)&&(e.flags|=32),F_(t,e),Rn(t,e,a,n),e.child;case 6:return t===null&&ph(e),null;case 13:return k_(t,e,n);case 4:return Jd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=xa(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Jm(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,bt(Hu,i._currentValue),i._currentValue=a,s!==null)if(Li(s.value,a)){if(s.children===r.children&&!Bn.current){e=hr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ar(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),mh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ge(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),mh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ha(e,n),r=ui(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),jm(t,e,i,r,n);case 15:return N_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),mu(t,e),e.tag=1,zn(i)?(t=!0,ku(e)):t=!1,ha(e,n),L_(e,i,r),vh(e,i,r,n),Mh(null,e,i,!0,t,n);case 19:return B_(t,e,n);case 22:return U_(t,e,n)}throw Error(ge(156,e.tag))};function tx(t,e){return Rv(t,e)}function Sy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(t,e,n,i){return new Sy(t,e,n,i)}function dp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function yy(t){if(typeof t=="function")return dp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Id)return 11;if(t===Dd)return 14}return 2}function qr(t,e){var n=t.alternate;return n===null?(n=oi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function _u(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")dp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Qs:return _s(n.children,r,s,e);case Ld:a=8,r|=8;break;case Hf:return t=oi(12,n,e,r|2),t.elementType=Hf,t.lanes=s,t;case Gf:return t=oi(13,n,e,r),t.elementType=Gf,t.lanes=s,t;case Vf:return t=oi(19,n,e,r),t.elementType=Vf,t.lanes=s,t;case fv:return gc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case uv:a=10;break e;case cv:a=9;break e;case Id:a=11;break e;case Dd:a=14;break e;case br:a=16,i=null;break e}throw Error(ge(130,t==null?t:typeof t,""))}return e=oi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function _s(t,e,n,i){return t=oi(7,t,i,e),t.lanes=n,t}function gc(t,e,n,i){return t=oi(22,t,i,e),t.elementType=fv,t.lanes=n,t.stateNode={isHidden:!1},t}function Kc(t,e,n){return t=oi(6,t,null,e),t.lanes=n,t}function Zc(t,e,n){return e=oi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function wy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pc(0),this.expirationTimes=Pc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function pp(t,e,n,i,r,s,a,o,l){return t=new wy(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=oi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qd(s),t}function Ey(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function nx(t){if(!t)return Kr;t=t._reactInternals;e:{if(Rs(t)!==t||t.tag!==1)throw Error(ge(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(t.tag===1){var n=t.type;if(zn(n))return n_(t,n,e)}return e}function ix(t,e,n,i,r,s,a,o,l){return t=pp(n,i,!0,t,r,s,a,o,l),t.context=nx(null),n=t.current,i=Pn(),r=Yr(n),s=ar(i,r),s.callback=e??null,Wr(n,s,r),t.current.lanes=r,tl(t,r,i),Hn(t,i),t}function vc(t,e,n,i){var r=e.current,s=Pn(),a=Yr(r);return n=nx(n),e.context===null?e.context=n:e.pendingContext=n,e=ar(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Wr(r,e,a),t!==null&&(Pi(t,r,a,s),hu(t,r,a)),a}function Qu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function f0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function mp(t,e){f0(t,e),(t=t.alternate)&&f0(t,e)}function Ty(){return null}var rx=typeof reportError=="function"?reportError:function(t){console.error(t)};function gp(t){this._internalRoot=t}_c.prototype.render=gp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ge(409));vc(t,e,null,null)};_c.prototype.unmount=gp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Es(function(){vc(null,t,null,null)}),e[cr]=null}};function _c(t){this._internalRoot=t}_c.prototype.unstable_scheduleHydration=function(t){if(t){var e=Uv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Lr.length&&e!==0&&e<Lr[n].priority;n++);Lr.splice(n,0,t),n===0&&Ov(t)}};function vp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function h0(){}function Ay(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Qu(a);s.call(u)}}var a=ix(e,i,t,0,null,!1,!1,"",h0);return t._reactRootContainer=a,t[cr]=a.current,No(t.nodeType===8?t.parentNode:t),Es(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Qu(l);o.call(u)}}var l=pp(t,0,!1,null,null,!1,!1,"",h0);return t._reactRootContainer=l,t[cr]=l.current,No(t.nodeType===8?t.parentNode:t),Es(function(){vc(e,l,n,i)}),l}function Mc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Qu(a);o.call(l)}}vc(e,a,t,r)}else a=Ay(n,e,t,r,i);return Qu(a)}Dv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=so(e.pendingLanes);n!==0&&(Fd(e,n|1),Hn(e,Ht()),!(pt&6)&&(ya=Ht()+500,jr()))}break;case 13:Es(function(){var i=fr(t,1);if(i!==null){var r=Pn();Pi(i,t,1,r)}}),mp(t,1)}};Od=function(t){if(t.tag===13){var e=fr(t,134217728);if(e!==null){var n=Pn();Pi(e,t,134217728,n)}mp(t,134217728)}};Nv=function(t){if(t.tag===13){var e=Yr(t),n=fr(t,e);if(n!==null){var i=Pn();Pi(n,t,e,i)}mp(t,e)}};Uv=function(){return yt};Fv=function(t,e){var n=yt;try{return yt=t,e()}finally{yt=n}};jf=function(t,e,n){switch(e){case"input":if(Yf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=cc(i);if(!r)throw Error(ge(90));dv(i),Yf(i,r)}}}break;case"textarea":mv(t,n);break;case"select":e=n.value,e!=null&&la(t,!!n.multiple,e,!1)}};yv=cp;wv=Es;var by={usingClientEntryPoint:!1,Events:[il,ta,cc,Mv,Sv,cp]},Xa={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ry={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Av(t),t===null?null:t.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||Ty,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Al.isDisabled&&Al.supportsFiber)try{ac=Al.inject(Ry),Vi=Al}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=by;jn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vp(e))throw Error(ge(200));return Ey(t,e,null,n)};jn.createRoot=function(t,e){if(!vp(t))throw Error(ge(299));var n=!1,i="",r=rx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=pp(t,1,!1,null,null,n,!1,i,r),t[cr]=e.current,No(t.nodeType===8?t.parentNode:t),new gp(e)};jn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ge(188)):(t=Object.keys(t).join(","),Error(ge(268,t)));return t=Av(e),t=t===null?null:t.stateNode,t};jn.flushSync=function(t){return Es(t)};jn.hydrate=function(t,e,n){if(!xc(e))throw Error(ge(200));return Mc(null,t,e,!0,n)};jn.hydrateRoot=function(t,e,n){if(!vp(t))throw Error(ge(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=rx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=ix(e,null,t,1,n??null,r,!1,s,a),t[cr]=e.current,No(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new _c(e)};jn.render=function(t,e,n){if(!xc(e))throw Error(ge(200));return Mc(null,t,e,!1,n)};jn.unmountComponentAtNode=function(t){if(!xc(t))throw Error(ge(40));return t._reactRootContainer?(Es(function(){Mc(null,null,t,!1,function(){t._reactRootContainer=null,t[cr]=null})}),!0):!1};jn.unstable_batchedUpdates=cp;jn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!xc(n))throw Error(ge(200));if(t==null||t._reactInternals===void 0)throw Error(ge(38));return Mc(t,e,n,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function sx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sx)}catch(t){console.error(t)}}sx(),sv.exports=jn;var Cy=sv.exports,ax,d0=Cy;ax=d0.createRoot,d0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _p="187",Py=0,p0=1,Ly=2,xu=1,ox=2,oo=3,Ts=0,Gn=1,Hi=2,xs=0,pa=1,dr=2,m0=3,g0=4,Iy=5,Xs=100,Dy=101,Ny=102,Uy=103,Fy=104,Oy=200,ky=201,By=202,zy=203,lx=204,ux=205,Hy=206,Gy=207,Vy=208,Wy=209,Xy=210,Yy=211,qy=212,$y=213,Ky=214,Ih=0,Dh=1,Nh=2,Vo=3,Uh=4,Fh=5,Oh=6,kh=7,Sc=0,Zy=1,Qy=2,or=0,xp=1,Mp=2,Sp=3,yc=4,yp=5,wp=6,Ep=7,cx=300,wa=301,Wo=302,Qc=303,Jc=304,Xo=1e3,rr=1001,Bh=1002,un=1003,Jy=1004,bl=1005,kn=1006,jc=1007,Or=1008,Kn=1009,fx=1010,hx=1011,Yo=1012,Tp=1013,Xi=1014,Ai=1015,Mn=1016,Ap=1017,bp=1018,Ea=1020,dx=35902,px=35899,mx=1021,gx=1022,Gi=1023,Zr=1026,kr=1027,Rp=1028,Cp=1029,As=1030,Pp=1031,Lp=1033,Mu=33776,Su=33777,yu=33778,wu=33779,zh=35840,Hh=35841,Gh=35842,Vh=35843,Wh=36196,Xh=37492,Yh=37496,qh=37488,$h=37489,Ju=37490,Kh=37491,Zh=37808,Qh=37809,Jh=37810,jh=37811,ed=37812,td=37813,nd=37814,id=37815,rd=37816,sd=37817,ad=37818,od=37819,ld=37820,ud=37821,cd=36492,fd=36494,hd=36495,dd=36283,pd=36284,ju=36285,md=36286,jy=3200,Ta=0,e1=1,Dr="",$n="srgb",ec="srgb-linear",tc="linear",Mt="srgb",ef=7680,t1=519,n1=512,i1=513,r1=514,vx=515,s1=516,a1=517,_x=518,xx=519,o1=35044,v0="300 es",bi=2e3,qo=2001;function l1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function u1(){const t=nc("canvas");return t.style.display="block",t}const _0={};function x0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Mx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ye(...t){t=Mx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function vt(...t){t=Mx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Eu(...t){const e=t.join(" ");e in _0||(_0[e]=!0,Ye(...t))}function c1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const f1={[Ih]:Ih,[Nh]:Oh,[Uh]:Uh,[Vo]:Fh,[Dh]:Dh,[Oh]:Nh,[kh]:kh,[Fh]:Vo};class Cs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let M0=1234567;const So=Math.PI/180,Aa=180/Math.PI;function Na(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function Ip(t,e){return(t%e+e)%e}function h1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function d1(t,e,n){return t!==e?(n-t)/(e-t):0}function yo(t,e,n){return(1-n)*t+n*e}function p1(t,e,n,i){return yo(t,e,1-Math.exp(-n*i))}function m1(t,e=1){return e-Math.abs(Ip(t,e*2)-e)}function g1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function v1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function _1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function x1(t,e){return t+Math.random()*(e-t)}function M1(t){return t*(.5-Math.random())}function S1(t){t!==void 0&&(M0=t);let e=M0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(t){return t*So}function w1(t){return t*Aa}function E1(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function T1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Sx(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function A1(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),u=s((e+i)/2),f=a((e+i)/2),d=s((e-i)/2),c=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*f,l*d,l*c,o*u);break;case"YZY":t.set(l*c,o*f,l*d,o*u);break;case"ZXZ":t.set(l*d,l*c,o*f,o*u);break;case"XZX":t.set(o*f,l*m,l*p,o*u);break;case"YXY":t.set(l*p,o*f,l*m,o*u);break;case"ZYZ":t.set(l*m,l*p,o*f,o*u);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yx(t,e){if(e.constructor===Float32Array)return t;const n=Dp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function wx(t,e){if(e.constructor===Float32Array)return t;const n=Dp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const S0={DEG2RAD:So,RAD2DEG:Aa,generateUUID:Na,clamp:ut,euclideanModulo:Ip,mapLinear:h1,inverseLerp:d1,lerp:yo,damp:p1,pingpong:m1,smoothstep:g1,smootherstep:v1,randInt:_1,randFloat:x1,randFloatSpread:M1,seededRandom:S1,degToRad:y1,radToDeg:w1,isPowerOfTwo:E1,ceilPowerOfTwo:T1,floorPowerOfTwo:Sx,setQuaternionFromProperEuler:A1,normalize:wx,denormalize:yx},$p=class $p{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$p.prototype.isVector2=!0;let He=$p;class hi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3],c=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(d!==x||l!==c||u!==p||f!==m){let _=l*c+u*p+f*m+d*x;_<0&&(c=-c,p=-p,m=-m,x=-x,_=-_);let h=1-o;if(_<.9995){const v=Math.acos(_),M=Math.sin(v);h=Math.sin(h*v)/M,o=Math.sin(o*v)/M,l=l*h+c*o,u=u*h+p*o,f=f*h+m*o,d=d*h+x*o}else{l=l*h+c*o,u=u*h+p*o,f=f*h+m*o,d=d*h+x*o;const v=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=v,u*=v,f*=v,d*=v}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],d=s[a],c=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+f*d+l*p-u*c,e[n+1]=l*m+f*c+u*d-o*p,e[n+2]=u*m+f*p+o*c-l*d,e[n+3]=f*m-o*d-l*c-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),d=o(s/2),c=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=c*f*d+u*p*m,this._y=u*p*d-c*f*m,this._z=u*f*m+c*p*d,this._w=u*f*d-c*p*m;break;case"YXZ":this._x=c*f*d+u*p*m,this._y=u*p*d-c*f*m,this._z=u*f*m-c*p*d,this._w=u*f*d+c*p*m;break;case"ZXY":this._x=c*f*d-u*p*m,this._y=u*p*d+c*f*m,this._z=u*f*m+c*p*d,this._w=u*f*d-c*p*m;break;case"ZYX":this._x=c*f*d-u*p*m,this._y=u*p*d+c*f*m,this._z=u*f*m-c*p*d,this._w=u*f*d+c*p*m;break;case"YZX":this._x=c*f*d+u*p*m,this._y=u*p*d+c*f*m,this._z=u*f*m-c*p*d,this._w=u*f*d-c*p*m;break;case"XZY":this._x=c*f*d-u*p*m,this._y=u*p*d-c*f*m,this._z=u*f*m+c*p*d,this._w=u*f*d+c*p*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],f=n[6],d=n[10],c=i+o+d;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kp=class Kp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(y0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(y0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*u+a*d-o*f,this.y=i+l*f+o*u-s*d,this.z=r+l*d+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tf.copy(this).projectOnVector(e),this.sub(tf)}reflect(e){return this.sub(tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kp.prototype.isVector3=!0;let G=Kp;const tf=new G,y0=new hi,Zp=class Zp{constructor(e,n,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],d=i[7],c=i[2],p=i[5],m=i[8],x=r[0],_=r[3],h=r[6],v=r[1],M=r[4],y=r[7],b=r[2],T=r[5],g=r[8];return s[0]=a*x+o*v+l*b,s[3]=a*_+o*M+l*T,s[6]=a*h+o*y+l*g,s[1]=u*x+f*v+d*b,s[4]=u*_+f*M+d*T,s[7]=u*h+f*y+d*g,s[2]=c*x+p*v+m*b,s[5]=c*_+p*M+m*T,s[8]=c*h+p*y+m*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return n*a*f-n*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=f*a-o*u,c=o*l-f*s,p=u*s-a*l,m=n*d+i*c+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(r*u-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=c*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=p*x,e[7]=(i*l-u*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return Eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nf.makeScale(e,n)),this}rotate(e){return Eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nf.makeRotation(-e)),this}translate(e,n){return Eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zp.prototype.isMatrix3=!0;let Ze=Zp;const nf=new Ze,w0=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){const t={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=ma(r.r),r.g=ma(r.g),r.b=ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),t}const lt=b1();function lr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ma(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Is;class R1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=nc("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=lr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C1=0;class Np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rf(r[a].image)):s.push(rf(r[a]))}else s=rf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function rf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?R1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let P1=0;const sf=new G;class Sn extends Cs{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=rr,r=rr,s=kn,a=Or,o=Gi,l=Kn,u=Sn.DEFAULT_ANISOTROPY,f=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Na(),this.name="",this.source=new Np(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ye(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ye(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=cx;Sn.DEFAULT_ANISOTROPY=1;const Qp=class Qp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],d=l[8],c=l[1],p=l[5],m=l[9],x=l[2],_=l[6],h=l[10];if(Math.abs(f-c)<.01&&Math.abs(d-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(d+x)<.1&&Math.abs(m+_)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,y=(p+1)/2,b=(h+1)/2,T=(f+c)/4,g=(d+x)/4,S=(m+_)/4;return M>y&&M>b?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=g/i):y>b?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=S/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=g/s,r=S/s),this.set(i,r,s,n),this}let v=Math.sqrt((_-m)*(_-m)+(d-x)*(d-x)+(c-f)*(c-f));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(d-x)/v,this.z=(c-f)/v,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;let Ut=Qp;class L1 extends Cs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Np(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends L1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ex extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I1 extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const rc=class rc{constructor(e,n,i,r,s,a,o,l,u,f,d,c,p,m,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,f,d,c,p,m,x,_)}set(e,n,i,r,s,a,o,l,u,f,d,c,p,m,x,_){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=u,h[6]=f,h[10]=d,h[14]=c,h[3]=p,h[7]=m,h[11]=x,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const c=a*f,p=a*d,m=o*f,x=o*d;n[0]=l*f,n[4]=-l*d,n[8]=u,n[1]=p+m*u,n[5]=c-x*u,n[9]=-o*l,n[2]=x-c*u,n[6]=m+p*u,n[10]=a*l}else if(e.order==="YXZ"){const c=l*f,p=l*d,m=u*f,x=u*d;n[0]=c+x*o,n[4]=m*o-p,n[8]=a*u,n[1]=a*d,n[5]=a*f,n[9]=-o,n[2]=p*o-m,n[6]=x+c*o,n[10]=a*l}else if(e.order==="ZXY"){const c=l*f,p=l*d,m=u*f,x=u*d;n[0]=c-x*o,n[4]=-a*d,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*f,n[9]=x-c*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const c=a*f,p=a*d,m=o*f,x=o*d;n[0]=l*f,n[4]=m*u-p,n[8]=c*u+x,n[1]=l*d,n[5]=x*u+c,n[9]=p*u-m,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const c=a*l,p=a*u,m=o*l,x=o*u;n[0]=l*f,n[4]=x-c*d,n[8]=m*d+p,n[1]=d,n[5]=a*f,n[9]=-o*f,n[2]=-u*f,n[6]=p*d+m,n[10]=c-x*d}else if(e.order==="XZY"){const c=a*l,p=a*u,m=o*l,x=o*u;n[0]=l*f,n[4]=-d,n[8]=u*f,n[1]=c*d+x,n[5]=a*f,n[9]=p*d-m,n[2]=m*d-p,n[6]=o*f,n[10]=x*d+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D1,e,N1)}lookAt(e,n,i){const r=this.elements;return Xn.subVectors(e,n),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Mr.crossVectors(i,Xn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Mr.crossVectors(i,Xn)),Mr.normalize(),Rl.crossVectors(Xn,Mr),r[0]=Mr.x,r[4]=Rl.x,r[8]=Xn.x,r[1]=Mr.y,r[5]=Rl.y,r[9]=Xn.y,r[2]=Mr.z,r[6]=Rl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],d=i[5],c=i[9],p=i[13],m=i[2],x=i[6],_=i[10],h=i[14],v=i[3],M=i[7],y=i[11],b=i[15],T=r[0],g=r[4],S=r[8],I=r[12],C=r[1],F=r[5],k=r[9],X=r[13],N=r[2],q=r[6],J=r[10],A=r[14],U=r[3],L=r[7],P=r[11],D=r[15];return s[0]=a*T+o*C+l*N+u*U,s[4]=a*g+o*F+l*q+u*L,s[8]=a*S+o*k+l*J+u*P,s[12]=a*I+o*X+l*A+u*D,s[1]=f*T+d*C+c*N+p*U,s[5]=f*g+d*F+c*q+p*L,s[9]=f*S+d*k+c*J+p*P,s[13]=f*I+d*X+c*A+p*D,s[2]=m*T+x*C+_*N+h*U,s[6]=m*g+x*F+_*q+h*L,s[10]=m*S+x*k+_*J+h*P,s[14]=m*I+x*X+_*A+h*D,s[3]=v*T+M*C+y*N+b*U,s[7]=v*g+M*F+y*q+b*L,s[11]=v*S+M*k+y*J+b*P,s[15]=v*I+M*X+y*A+b*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],d=e[6],c=e[10],p=e[14],m=e[3],x=e[7],_=e[11],h=e[15],v=l*p-u*c,M=o*p-u*d,y=o*c-l*d,b=a*p-u*f,T=a*c-l*f,g=a*d-o*f;return n*(x*v-_*M+h*y)-i*(m*v-_*b+h*T)+r*(m*M-x*b+h*g)-s*(m*y-x*T+_*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return n*(a*f-o*u)-i*(s*f-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=e[9],c=e[10],p=e[11],m=e[12],x=e[13],_=e[14],h=e[15],v=n*o-i*a,M=n*l-r*a,y=n*u-s*a,b=i*l-r*o,T=i*u-s*o,g=r*u-s*l,S=f*x-d*m,I=f*_-c*m,C=f*h-p*m,F=d*_-c*x,k=d*h-p*x,X=c*h-p*_,N=v*X-M*k+y*F+b*C-T*I+g*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/N;return e[0]=(o*X-l*k+u*F)*q,e[1]=(r*k-i*X-s*F)*q,e[2]=(x*g-_*T+h*b)*q,e[3]=(c*T-d*g-p*b)*q,e[4]=(l*C-a*X-u*I)*q,e[5]=(n*X-r*C+s*I)*q,e[6]=(_*y-m*g-h*M)*q,e[7]=(f*g-c*y+p*M)*q,e[8]=(a*k-o*C+u*S)*q,e[9]=(i*C-n*k-s*S)*q,e[10]=(m*T-x*y+h*v)*q,e[11]=(d*y-f*T-p*v)*q,e[12]=(o*I-a*F-l*S)*q,e[13]=(n*F-i*I+r*S)*q,e[14]=(x*M-m*b-_*v)*q,e[15]=(f*b-d*M+c*v)*q,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,f=a+a,d=o+o,c=s*u,p=s*f,m=s*d,x=a*f,_=a*d,h=o*d,v=l*u,M=l*f,y=l*d,b=i.x,T=i.y,g=i.z;return r[0]=(1-(x+h))*b,r[1]=(p+y)*b,r[2]=(m-M)*b,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(c+h))*T,r[6]=(_+v)*T,r[7]=0,r[8]=(m+M)*g,r[9]=(_-v)*g,r[10]=(1-(c+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ds.set(r[0],r[1],r[2]).length();const o=Ds.set(r[4],r[5],r[6]).length(),l=Ds.set(r[8],r[9],r[10]).length();s<0&&(a=-a),_i.copy(this);const u=1/a,f=1/o,d=1/l;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=f,_i.elements[5]*=f,_i.elements[6]*=f,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,n.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=bi,l=!1){const u=this.elements,f=2*s/(n-e),d=2*s/(i-r),c=(n+e)/(n-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===bi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=bi,l=!1){const u=this.elements,f=2/(n-e),d=2/(i-r),c=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===bi)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===qo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};rc.prototype.isMatrix4=!0;let ht=rc;const Ds=new G,_i=new ht,D1=new G(0,0,0),N1=new G(1,1,1),Mr=new G,Rl=new G,Xn=new G,T0=new ht,A0=new hi;class fi{constructor(e=0,n=0,i=0,r=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],d=r[2],c=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return T0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(T0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return A0.setFromEuler(this),this.setFromQuaternion(A0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Tx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U1=0;const b0=new G,Ns=new hi,$i=new ht,Cl=new G,Ya=new G,F1=new G,O1=new hi,R0=new G(1,0,0),C0=new G(0,1,0),P0=new G(0,0,1),L0={type:"added"},k1={type:"removed"},Us={type:"childadded",child:null},af={type:"childremoved",child:null};class qt extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new G,n=new fi,i=new hi,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(R0,e)}rotateY(e){return this.rotateOnAxis(C0,e)}rotateZ(e){return this.rotateOnAxis(P0,e)}translateOnAxis(e,n){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(R0,e)}translateY(e){return this.translateOnAxis(C0,e)}translateZ(e){return this.translateOnAxis(P0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Cl.copy(e):Cl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ya,Cl,this.up):$i.lookAt(Cl,Ya,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix($i),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L0),Us.child=e,this.dispatchEvent(Us),Us.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(k1),af.child=e,this.dispatchEvent(af),af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L0),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,F1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,O1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),d=a(e.shapes),c=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}qt.DEFAULT_UP=new G(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B1={type:"move"};class of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const _=n.getJointPose(x,i),h=this._getHandJoint(u,x);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=f.position.distanceTo(d.position),p=.02,m=.005;u.inputState.pinching&&c>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function lf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Be{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=lt.workingColorSpace){return this.r=e,this.g=n,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=lt.workingColorSpace){if(e=Ip(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=lf(a,s,e+1/3),this.g=lf(a,s,e),this.b=lf(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,n=$n){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const i=Ax[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return lt.workingToColorSpace(_n.copy(this),e),Math.round(ut(_n.r*255,0,255))*65536+Math.round(ut(_n.g*255,0,255))*256+Math.round(ut(_n.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.workingToColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=lt.workingColorSpace){return lt.workingToColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=$n){lt.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+n,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Sr),e.getHSL(Pl);const i=yo(Sr.h,Pl.h,n),r=yo(Sr.s,Pl.s,n),s=yo(Sr.l,Pl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Be;Be.NAMES=Ax;class Up{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=n,this.far=i}clone(){return new Up(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fp extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const xi=new G,Ki=new G,uf=new G,Zi=new G,Fs=new G,Os=new G,I0=new G,cf=new G,ff=new G,hf=new G,df=new Ut,pf=new Ut,mf=new Ut;class Ti{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),xi.subVectors(e,n),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){xi.subVectors(r,n),Ki.subVectors(i,n),uf.subVectors(e,n);const a=xi.dot(xi),o=xi.dot(Ki),l=xi.dot(uf),u=Ki.dot(Ki),f=Ki.dot(uf),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const c=1/d,p=(u*l-o*f)*c,m=(a*f-o*l)*c;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(e,n),pf.fromBufferAttribute(e,i),mf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(df,s.x),a.addScaledVector(pf,s.y),a.addScaledVector(mf,s.z),a}static isFrontFacing(e,n,i,r){return xi.subVectors(i,n),Ki.subVectors(e,n),xi.cross(Ki).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ti.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ti.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Fs.subVectors(r,i),Os.subVectors(s,i),cf.subVectors(e,i);const l=Fs.dot(cf),u=Os.dot(cf);if(l<=0&&u<=0)return n.copy(i);ff.subVectors(e,r);const f=Fs.dot(ff),d=Os.dot(ff);if(f>=0&&d<=f)return n.copy(r);const c=l*d-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(Fs,a);hf.subVectors(e,s);const p=Fs.dot(hf),m=Os.dot(hf);if(m>=0&&p<=m)return n.copy(s);const x=p*u-l*m;if(x<=0&&u>=0&&m<=0)return o=u/(u-m),n.copy(i).addScaledVector(Os,o);const _=f*m-p*d;if(_<=0&&d-f>=0&&p-m>=0)return I0.subVectors(s,r),o=(d-f)/(d-f+(p-m)),n.copy(r).addScaledVector(I0,o);const h=1/(_+x+c);return a=x*h,o=c*h,n.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),Il.subVectors(this.max,qa),ks.subVectors(e.a,qa),Bs.subVectors(e.b,qa),zs.subVectors(e.c,qa),yr.subVectors(Bs,ks),wr.subVectors(zs,Bs),is.subVectors(ks,zs);let n=[0,-yr.z,yr.y,0,-wr.z,wr.y,0,-is.z,is.y,yr.z,0,-yr.x,wr.z,0,-wr.x,is.z,0,-is.x,-yr.y,yr.x,0,-wr.y,wr.x,0,-is.y,is.x,0];return!gf(n,ks,Bs,zs,Il)||(n=[1,0,0,0,1,0,0,0,1],!gf(n,ks,Bs,zs,Il))?!1:(Dl.crossVectors(yr,wr),n=[Dl.x,Dl.y,Dl.z],gf(n,ks,Bs,zs,Il))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new G,new G,new G,new G,new G,new G,new G,new G],Mi=new G,Ll=new es,ks=new G,Bs=new G,zs=new G,yr=new G,wr=new G,is=new G,qa=new G,Il=new G,Dl=new G,rs=new G;function gf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){rs.fromArray(t,s);const o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),u=n.dot(rs),f=i.dot(rs);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const Xt=new G,Nl=new He;let z1=0;class Ln extends Cs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=o1,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Dp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Nl.fromBufferAttribute(this,n),Nl.applyMatrix3(e),this.setXY(n,Nl.x,Nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):yx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):wx(e,this.array)}}class bx extends Ln{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Rx extends Ln{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class St extends Ln{constructor(e,n,i){super(new Float32Array(e),n,i)}}const H1=new es,$a=new G,vf=new G;class Ua{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):H1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);const n=$a.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector($a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(vf)),this.expandByPoint($a.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let G1=0;const ni=new ht,_f=new qt,Hs=new G,Yn=new es,Ka=new es,en=new G;class an extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l1(e)?Rx:bx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,n,i){return ni.makeTranslation(e,n,i),this.applyMatrix4(ni),this}scale(e,n,i){return ni.makeScale(e,n,i),this.applyMatrix4(ni),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ua);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Yn.min,Ka.min),Yn.expandByPoint(en),en.addVectors(Yn.max,Ka.max),Yn.expandByPoint(en)):(Yn.expandByPoint(Ka.min),Yn.expandByPoint(Ka.max))}Yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)en.fromBufferAttribute(o,u),l&&(Hs.fromBufferAttribute(e,u),en.add(Hs)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new G,l[I]=new G;const f=new G,d=new G,c=new G,p=new He,m=new He,x=new He,_=new G,h=new G;function v(I,C,F){u[I]=u[C]=u[F]=1,f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),c.fromBufferAttribute(i,F),p.fromBufferAttribute(s,I),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,F),d.sub(f),c.sub(f),m.sub(p),x.sub(p);const k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(c,-m.y).multiplyScalar(k),h.copy(c).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(k),o[I].add(_),o[C].add(_),o[F].add(_),l[I].add(h),l[C].add(h),l[F].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,C=M.length;I<C;++I){const F=M[I],k=F.start,X=F.count;for(let N=k,q=k+X;N<q;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new G,b=new G,T=new G,g=new G;function S(I){T.fromBufferAttribute(r,I),g.copy(T);const C=o[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),b.crossVectors(g,C);const k=b.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,C=i.count;I<C;++I)u[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ln(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,u=new G,f=new G,d=new G;if(e)for(let c=0,p=e.count;c<p;c+=3){const m=e.getX(c+0),x=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,_),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),o.add(f),l.add(f),u.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let c=0,p=n.count;c<p;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),a.fromBufferAttribute(n,c+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){const u=o.array,f=o.itemSize,d=o.normalized,c=new u.constructor(l.length*f);let p=0,m=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let h=0;h<f;h++)c[m++]=u[p++]}return new Ln(c,f,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new an,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,d=u.length;f<d;f++){const c=u[f],p=e(c,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let d=0,c=u.length;d<c;d++){const p=u[d];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],d=s[u];for(let c=0,p=d.length;c<p;c++)f.push(d[c].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xf=new G,V1=new G,W1=new Ze;class Cr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=xf.subVectors(i,n).cross(V1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||W1.getNormalMatrix(e),r=this.coplanarPoint(xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let X1=0;class vr extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=pa,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lx,this.blendDst=ux,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ef,this.stencilZFail=ef,this.stencilZPass=ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ye(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ye(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new G,Mf=new G,Ul=new G,Fl=new G;class Cx{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Mf.copy(e).add(n).multiplyScalar(.5),Ul.copy(n).sub(e).normalize(),Fl.copy(this.origin).sub(Mf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Ul),o=Fl.dot(this.direction),l=-Fl.dot(Ul),u=Fl.lengthSq(),f=Math.abs(1-a*a);let d,c,p,m;if(f>0)if(d=a*l-o,c=a*o-l,m=s*f,d>=0)if(c>=-m)if(c<=m){const x=1/f;d*=x,c*=x,p=d*(d+a*c+2*o)+c*(a*d+c+2*l)+u}else c=s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;else c=-s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;else c<=-m?(d=Math.max(0,-(-a*s+o)),c=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u):c<=m?(d=0,c=Math.min(Math.max(-s,-l),s),p=c*(c+2*l)+u):(d=Math.max(0,-(a*s+o)),c=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u);else c=a>0?-s:s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mf).addScaledVector(Ul,c),p}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,a=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,a=(e.min.y-c.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-c.z)*d,l=(e.max.z-c.z)*d):(o=(e.max.z-c.z)*d,l=(e.min.z-c.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,d=e.x-a.x,c=e.y-a.y,p=e.z-a.z,m=n.x-a.x,x=n.y-a.y,_=n.z-a.z,h=i.x-a.x,v=i.y-a.y,M=i.z-a.z,y=Math.abs(l),b=Math.abs(u),T=Math.abs(f);let g,S,I,C,F,k,X,N,q,J,A,U;if(y>=b&&y>=T?(I=l,k=d,q=m,U=h,l>=0?(g=u,S=f,C=c,F=p,X=x,N=_,J=v,A=M):(g=f,S=u,C=p,F=c,X=_,N=x,J=M,A=v)):b>=T?(I=u,k=c,q=x,U=v,u>=0?(g=f,S=l,C=p,F=d,X=_,N=m,J=M,A=h):(g=l,S=f,C=d,F=p,X=m,N=_,J=h,A=M)):(I=f,k=p,q=_,U=M,f>=0?(g=l,S=u,C=d,F=c,X=m,N=x,J=h,A=v):(g=u,S=l,C=c,F=d,X=x,N=m,J=v,A=h)),I===0)return null;const L=g/I,P=S/I,D=1/I,V=C-L*k,pe=F-P*k,j=X-L*q,ce=N-P*q,he=J-L*U,ue=A-P*U,K=he*ce-ue*j,me=V*ue-pe*he,Ge=j*pe-ce*V;if(r){if(K<0||me<0||Ge<0)return null}else if((K<0||me<0||Ge<0)&&(K>0||me>0||Ge>0))return null;const Le=K+me+Ge;if(Le===0)return null;const Ve=D*(K*k+me*q+Ge*U);return(Le>0?Ve<0:Ve>0)?null:this.at(Ve/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pr extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const D0=new ht,ss=new Cx,Ol=new Ua,N0=new G,kl=new G,Bl=new G,zl=new G,Sf=new G,Hl=new G,U0=new G,Gl=new G;class Ke extends qt{constructor(e=new an,n=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Hl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],d=s[l];f!==0&&(Sf.fromBufferAttribute(d,e),a?Hl.addScaledVector(Sf,f):Hl.addScaledVector(Sf.sub(n),f))}n.add(Hl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Ol.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ol,N0)===null||ss.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(D0.copy(s).invert(),ss.copy(e.ray).applyMatrix4(D0),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ss)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,c=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=c.length;m<x;m++){const _=c[m],h=a[_.materialIndex],v=Math.max(_.start,p.start),M=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){const T=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);r=Vl(this,h,e,i,u,f,d,T,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let _=m,h=x;_<h;_+=3){const v=o.getX(_),M=o.getX(_+1),y=o.getX(_+2);r=Vl(this,a,e,i,u,f,d,v,M,y),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=c.length;m<x;m++){const _=c[m],h=a[_.materialIndex],v=Math.max(_.start,p.start),M=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){const T=y,g=y+1,S=y+2;r=Vl(this,h,e,i,u,f,d,T,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let _=m,h=x;_<h;_+=3){const v=_,M=_+1,y=_+2;r=Vl(this,a,e,i,u,f,d,v,M,y),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function Y1(t,e,n,i,r,s,a,o){let l;if(e.side===Gn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ts,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Gl);return u<n.near||u>n.far?null:{distance:u,point:Gl.clone(),object:t}}function Vl(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,kl),t.getVertexPosition(l,Bl),t.getVertexPosition(u,zl);const f=Y1(t,e,n,i,kl,Bl,zl,U0);if(f){const d=new G;Ti.getBarycoord(U0,kl,Bl,zl,d),r&&(f.uv=Ti.getInterpolatedAttribute(r,o,l,u,d,new He)),s&&(f.uv1=Ti.getInterpolatedAttribute(s,o,l,u,d,new He)),a&&(f.normal=Ti.getInterpolatedAttribute(a,o,l,u,d,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new G,materialIndex:0};Ti.getNormal(kl,Bl,zl,c.normal),f.face=c,f.barycoord=d}return f}class Px extends Sn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=un,f=un,d,c){super(null,a,o,l,u,f,r,s,d,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F0 extends Ln{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new ht,O0=new ht,Wl=[],k0=new es,q1=new ht,Za=new Ke,Qa=new Ua;class Cn extends Ke{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new F0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,q1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gs),k0.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(k0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gs),Qa.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Qa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),O0.multiplyMatrices(i,Gs),Za.matrixWorld=O0,Za.raycast(e,Wl);for(let a=0,o=Wl.length;a<o;a++){const l=Wl[a];l.instanceId=s,l.object=this,n.push(l)}Wl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new F0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Px(new Float32Array(r*this.count),r,this.count,Rp,Ai));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ua,$1=new He(.5,.5),Xl=new G;class $o{constructor(e=new Cr,n=new Cr,i=new Cr,r=new Cr,s=new Cr,a=new Cr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=bi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],f=s[4],d=s[5],c=s[6],p=s[7],m=s[8],x=s[9],_=s[10],h=s[11],v=s[12],M=s[13],y=s[14],b=s[15];if(r[0].setComponents(u-a,p-f,h-m,b-v).normalize(),r[1].setComponents(u+a,p+f,h+m,b+v).normalize(),r[2].setComponents(u+o,p+d,h+x,b+M).normalize(),r[3].setComponents(u-o,p-d,h-x,b-M).normalize(),i)r[4].setComponents(l,c,_,y).normalize(),r[5].setComponents(u-l,p-c,h-_,b-y).normalize();else if(r[4].setComponents(u-l,p-c,h-_,b-y).normalize(),n===bi)r[5].setComponents(u+l,p+c,h+_,b+y).normalize();else if(n===qo)r[5].setComponents(l,c,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const n=$1.distanceTo(e.center);return as.radius=.7071067811865476+n,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Xl.x=r.normal.x>0?e.max.x:e.min.x,Xl.y=r.normal.y>0?e.max.y:e.min.y,Xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const B0=new ht;class Op{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];B0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $o),i[r].setFromProjectionMatrix(B0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new $o),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Op().copy(this)}}class K1 extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const z0=new ht,gd=new Cx,Yl=new Ua,ql=new G;class Lx extends qt{constructor(e=new an,n=new K1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;z0.copy(r).invert(),gd.copy(e.ray).applyMatrix4(z0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,d=i.attributes.position;if(u!==null){const c=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=c,x=p;m<x;m++){const _=u.getX(m);ql.fromBufferAttribute(d,_),H0(ql,_,l,r,e,n,this)}}else{const c=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=c,x=p;m<x;m++)ql.fromBufferAttribute(d,m),H0(ql,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function H0(t,e,n,i,r,s,a){const o=gd.distanceSqToPoint(t);if(o<n){const l=new G;gd.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ix extends Sn{constructor(e=[],n=wa,i,r,s,a,o,l,u,f){super(e,n,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Z1 extends Sn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends Sn{constructor(e,n,i=Xi,r,s,a,o=un,l=un,u,f=Zr,d=1){if(f!==Zr&&f!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:d};super(c,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Dx extends ba{constructor(e,n=Xi,i=wa,r,s,a=un,o=un,l,u=Zr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,n,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Nx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends an{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],d=[];let c=0,p=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function m(x,_,h,v,M,y,b,T,g,S,I){const C=y/g,F=b/S,k=y/2,X=b/2,N=T/2,q=g+1,J=S+1;let A=0,U=0;const L=new G;for(let P=0;P<J;P++){const D=P*F-X;for(let V=0;V<q;V++){const pe=V*C-k;L[x]=pe*v,L[_]=D*M,L[h]=N,u.push(L.x,L.y,L.z),L[x]=0,L[_]=0,L[h]=T>0?1:-1,f.push(L.x,L.y,L.z),d.push(V/g),d.push(1-P/S),A+=1}}for(let P=0;P<S;P++)for(let D=0;D<g;D++){const V=c+D+q*P,pe=c+D+q*(P+1),j=c+(D+1)+q*(P+1),ce=c+(D+1)+q*P;l.push(V,pe,ce),l.push(pe,j,ce),U+=6}o.addGroup(p,U,I),p+=U,c+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kp extends an{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],f=n/2,d=Math.PI/2*e,c=n,p=2*d+c,m=i*2+s,x=r+1,_=new G,h=new G;for(let v=0;v<=m;v++){let M=0,y=0,b=0,T=0;if(v<=i){const I=v/i,C=I*Math.PI/2;y=-f-e*Math.cos(C),b=e*Math.sin(C),T=-e*Math.cos(C),M=I*d}else if(v<=i+s){const I=(v-i)/s;y=-f+I*n,b=e,T=0,M=d+I*c}else{const I=(v-i-s)/i,C=I*Math.PI/2;y=f+e*Math.sin(C),b=e*Math.cos(C),T=e*Math.sin(C),M=d+c+I*d}const g=Math.max(0,Math.min(1,M/p));let S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let I=0;I<=r;I++){const C=I/r,F=C*Math.PI*2,k=Math.sin(F),X=Math.cos(F);h.x=-b*X,h.y=y,h.z=b*k,o.push(h.x,h.y,h.z),_.set(-b*X,T,b*k),_.normalize(),l.push(_.x,_.y,_.z),u.push(C+S,g)}if(v>0){const I=(v-1)*x;for(let C=0;C<r;C++){const F=I+C,k=I+C+1,X=v*x+C,N=v*x+C+1;a.push(F,k,X),a.push(k,N,X)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bp extends an{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],u=new G,f=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=n;d++,c+=3){const p=i+d/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[c]/e+1)/2,f.y=(a[c+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends an{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],c=[],p=[];let m=0;const x=[],_=i/2;let h=0;v(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(p,2));function v(){const y=new G,b=new G;let T=0;const g=(n-e)/i;for(let S=0;S<=s;S++){const I=[],C=S/s,F=C*(n-e)+e;for(let k=0;k<=r;k++){const X=k/r,N=X*l+o,q=Math.sin(N),J=Math.cos(N);b.x=F*q,b.y=-C*i+_,b.z=F*J,d.push(b.x,b.y,b.z),y.set(q,g,J).normalize(),c.push(y.x,y.y,y.z),p.push(X,1-C),I.push(m++)}x.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const C=x[I][S],F=x[I+1][S],k=x[I+1][S+1],X=x[I][S+1];(e>0||I!==0)&&(f.push(C,F,X),T+=3),(n>0||I!==s-1)&&(f.push(F,k,X),T+=3)}u.addGroup(h,T,0),h+=T}function M(y){const b=m,T=new He,g=new G;let S=0;const I=y===!0?e:n,C=y===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,_*C,0),c.push(0,C,0),p.push(.5,.5),m++;const F=m;for(let k=0;k<=r;k++){const N=k/r*l+o,q=Math.cos(N),J=Math.sin(N);g.x=I*J,g.y=_*C,g.z=I*q,d.push(g.x,g.y,g.z),c.push(0,C,0),T.x=q*.5+.5,T.y=J*.5*C+.5,p.push(T.x,T.y),m++}for(let k=0;k<r;k++){const X=b+k,N=F+k;y===!0?f.push(N,N+1,X):f.push(N+1,N,X),S+=3}u.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nn extends an{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,d=e/o,c=n/l,p=[],m=[],x=[],_=[];for(let h=0;h<f;h++){const v=h*c-a;for(let M=0;M<u;M++){const y=M*d-s;m.push(y,-v,0),x.push(0,0,1),_.push(M/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<o;v++){const M=v+u*h,y=v+u*(h+1),b=v+1+u*(h+1),T=v+1+u*h;p.push(M,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zp extends an{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],u=[],f=[];let d=e;const c=(n-e)/r,p=new G,m=new He;for(let x=0;x<=r;x++){for(let _=0;_<=i;_++){const h=s+_/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,f.push(m.x,m.y)}d+=c}for(let x=0;x<r;x++){const _=x*(i+1);for(let h=0;h<i;h++){const v=h+_,M=v,y=v+i+1,b=v+i+2,T=v+1;o.push(M,y,T),o.push(y,b,T)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mr extends an{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const f=[],d=new G,c=new G,p=[],m=[],x=[],_=[];for(let h=0;h<=i;h++){const v=[],M=h/i,y=a+M*o,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b);let g=0;h===0&&a===0?g=.5/n:h===i&&l===Math.PI&&(g=-.5/n);for(let S=0;S<=n;S++){const I=S/n,C=r+I*s;d.x=-T*Math.cos(C),d.y=b,d.z=T*Math.sin(C),m.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),_.push(I+g,1-M),v.push(u++)}f.push(v)}for(let h=0;h<i;h++)for(let v=0;v<n;v++){const M=f[h][v+1],y=f[h][v],b=f[h+1][v],T=f[h+1][v+1];(h!==0||a>0)&&p.push(M,y,T),(h!==i-1||l<Math.PI)&&p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sl extends an{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],d=[],c=new G,p=new G,m=new G;for(let x=0;x<=i;x++){const _=a+x/i*o;for(let h=0;h<=r;h++){const v=h/r*s;p.x=(e+n*Math.cos(_))*Math.cos(v),p.y=(e+n*Math.cos(_))*Math.sin(v),p.z=n*Math.sin(_),u.push(p.x,p.y,p.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),m.subVectors(p,c).normalize(),f.push(m.x,m.y,m.z),d.push(h/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){const h=(r+1)*x+_-1,v=(r+1)*(x-1)+_-1,M=(r+1)*(x-1)+_,y=(r+1)*x+_;l.push(h,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ra(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(G0(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(G0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function bn(t){const e={};for(let n=0;n<t.length;n++){const i=Ra(t[n]);for(const r in i)e[r]=i[r]}return e}function G0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Q1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ux(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Ko={clone:Ra,merge:bn};var J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=Q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Fx extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ct extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ew extends vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V0 extends vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class tw extends vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nw extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iw extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class al extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Ox extends al{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const yf=new ht,W0=new G,X0=new G;class Hp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;W0.setFromMatrixPosition(e.matrixWorld),n.position.copy(W0),X0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(X0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===qo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $l=new G,Kl=new hi,Ni=new G;class kx extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,Kl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose($l,Kl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Er=new G,Y0=new He,q0=new He;class Fn extends kx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,n){return this.getViewBounds(e,Y0,q0),n.subVectors(q0,Y0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class rw extends Hp{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Aa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class sw extends al{constructor(e,n,i=0,r=Math.PI/3,s=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new rw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class aw extends Hp{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bx extends al{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new aw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Gp extends kx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class ow extends Hp{constructor(){super(new Gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends al{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new ow}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Vs=-90,Ws=1;class vd extends qt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Fn(Vs,Ws,e,n);r.layers=this.layers,this.add(r);const s=new Fn(Vs,Ws,e,n);s.layers=this.layers,this.add(s);const a=new Fn(Vs,Ws,e,n);a.layers=this.layers,this.add(a);const o=new Fn(Vs,Ws,e,n);o.layers=this.layers,this.add(o);const l=new Fn(Vs,Ws,e,n);l.layers=this.layers,this.add(l);const u=new Fn(Vs,Ws,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(d,c,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class lw extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class uw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function cw(){this._document.hidden===!1&&this.reset()}function $0(t,e,n,i){const r=fw(i);switch(n){case mx:return t*e;case Rp:return t*e/r.components*r.byteLength;case Cp:return t*e/r.components*r.byteLength;case As:return t*e*2/r.components*r.byteLength;case Pp:return t*e*2/r.components*r.byteLength;case gx:return t*e*3/r.components*r.byteLength;case Gi:return t*e*4/r.components*r.byteLength;case Lp:return t*e*4/r.components*r.byteLength;case Mu:case Su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yu:case wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hh:case Vh:return Math.max(t,16)*Math.max(e,8)/4;case zh:case Gh:return Math.max(t,8)*Math.max(e,8)/2;case Wh:case Xh:case qh:case $h:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Yh:case Ju:case Kh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ed:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case td:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case nd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case id:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case rd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case sd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ad:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case od:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ld:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ud:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case cd:case fd:case hd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case dd:case pd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ju:case md:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fw(t){switch(t){case Kn:case fx:return{byteLength:1,components:1};case Yo:case hx:case Mn:return{byteLength:2,components:1};case Ap:case bp:return{byteLength:2,components:4};case Xi:case Tp:case Ai:return{byteLength:4,components:1};case dx:case px:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zx(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function hw(t){const e=new WeakMap;function n(o,l){const u=o.array,f=o.usage,d=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const f=l.array,d=l.updateRanges;if(t.bindBuffer(u,o),d.length===0)t.bufferSubData(u,0,f);else{d.sort((p,m)=>p.start-m.start);let c=0;for(let p=1;p<d.length;p++){const m=d[c],x=d[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++c,d[c]=x)}d.length=c+1;for(let p=0,m=d.length;p<m;p++){const x=d[p];t.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var dw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pw=`#ifdef USE_ALPHAHASH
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
#endif`,mw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_w=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xw=`#ifdef USE_AOMAP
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
#endif`,Mw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sw=`#ifdef USE_BATCHING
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
#endif`,yw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ww=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ew=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Aw=`#ifdef USE_IRIDESCENCE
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
#endif`,bw=`#ifdef USE_BUMPMAP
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
#endif`,Rw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fw=`#define PI 3.141592653589793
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
} // validated`,Ow=`vec3 transformedNormal = objectNormal;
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
#endif`,kw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ww=`#ifdef USE_ENVMAP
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
#endif`,Xw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yw=`#ifdef USE_ENVMAP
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
#endif`,qw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$w=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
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
}`,eE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rE=`#ifdef USE_ENVMAP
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
#endif`,sE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uE=`PhysicalMaterial material;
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
#endif`,cE=`uniform sampler2D dfgLUT;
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
}`,fE=`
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
#endif`,hE=`#if defined( RE_IndirectDiffuse )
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
#endif`,dE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ME=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yE=`#if defined( USE_POINTS_UV )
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
#endif`,wE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AE=`#if defined( USE_MORPHCOLORS )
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
#endif`,bE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`#ifdef USE_MORPHTARGETS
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
#endif`,CE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,UE=`#ifdef USE_NORMALMAP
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
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,VE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$E=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QE=`float getShadowMask() {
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
}`,JE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jE=`#ifdef USE_SKINNING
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
#endif`,eT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tT=`#ifdef USE_SKINNING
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
#endif`,nT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aT=`#ifdef USE_TRANSMISSION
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
#endif`,oT=`#ifdef USE_TRANSMISSION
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
#endif`,lT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dT=`uniform sampler2D t2D;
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
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mT=`uniform float backgroundBlurriness;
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
}`,gT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_T=`#include <common>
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
}`,xT=`#if DEPTH_PACKING == 3200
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
}`,MT=`#define DISTANCE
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
}`,ST=`#define DISTANCE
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
}`,yT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ET=`uniform float scale;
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
}`,TT=`uniform vec3 diffuse;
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
}`,AT=`#include <common>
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
}`,bT=`uniform vec3 diffuse;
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
}`,RT=`#define LAMBERT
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
}`,CT=`#define LAMBERT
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
}`,PT=`#define MATCAP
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
}`,LT=`#define MATCAP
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
}`,IT=`#define NORMAL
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
}`,DT=`#define NORMAL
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
}`,NT=`#define PHONG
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
}`,UT=`#define PHONG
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
}`,FT=`#define STANDARD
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
}`,OT=`#define STANDARD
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
}`,kT=`#define TOON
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
}`,BT=`#define TOON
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
}`,zT=`uniform float size;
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
}`,HT=`uniform vec3 diffuse;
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
}`,GT=`#include <common>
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
}`,VT=`uniform vec3 color;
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
}`,WT=`uniform float rotation;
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
}`,XT=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:dw,alphahash_pars_fragment:pw,alphamap_fragment:mw,alphamap_pars_fragment:gw,alphatest_fragment:vw,alphatest_pars_fragment:_w,aomap_fragment:xw,aomap_pars_fragment:Mw,batching_pars_vertex:Sw,batching_vertex:yw,begin_vertex:ww,beginnormal_vertex:Ew,bsdfs:Tw,iridescence_fragment:Aw,bumpmap_pars_fragment:bw,clipping_planes_fragment:Rw,clipping_planes_pars_fragment:Cw,clipping_planes_pars_vertex:Pw,clipping_planes_vertex:Lw,color_fragment:Iw,color_pars_fragment:Dw,color_pars_vertex:Nw,color_vertex:Uw,common:Fw,defaultnormal_vertex:Ow,displacementmap_pars_vertex:kw,displacementmap_vertex:Bw,emissivemap_fragment:zw,emissivemap_pars_fragment:Hw,colorspace_fragment:Gw,colorspace_pars_fragment:Vw,envmap_fragment:Ww,envmap_common_pars_fragment:Xw,envmap_pars_fragment:Yw,envmap_pars_vertex:qw,envmap_physical_pars_fragment:rE,envmap_vertex:$w,fog_vertex:Kw,fog_pars_vertex:Zw,fog_fragment:Qw,fog_pars_fragment:Jw,gradientmap_pars_fragment:jw,lightmap_pars_fragment:eE,lights_lambert_fragment:tE,lights_lambert_pars_fragment:nE,lights_pars_begin:iE,lights_toon_fragment:sE,lights_toon_pars_fragment:aE,lights_phong_fragment:oE,lights_phong_pars_fragment:lE,lights_physical_fragment:uE,lights_physical_pars_fragment:cE,lights_fragment_begin:fE,lights_fragment_maps:hE,lights_fragment_end:dE,lightprobes_pars_fragment:pE,logdepthbuf_fragment:mE,logdepthbuf_pars_fragment:gE,logdepthbuf_pars_vertex:vE,logdepthbuf_vertex:_E,map_fragment:xE,map_pars_fragment:ME,map_particle_fragment:SE,map_particle_pars_fragment:yE,metalnessmap_fragment:wE,metalnessmap_pars_fragment:EE,morphinstance_vertex:TE,morphcolor_vertex:AE,morphnormal_vertex:bE,morphtarget_pars_vertex:RE,morphtarget_vertex:CE,normal_fragment_begin:PE,normal_fragment_maps:LE,normal_pars_fragment:IE,normal_pars_vertex:DE,normal_vertex:NE,normalmap_pars_fragment:UE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:OE,clearcoat_pars_fragment:kE,iridescence_pars_fragment:BE,opaque_fragment:zE,packing:HE,premultiplied_alpha_fragment:GE,project_vertex:VE,dithering_fragment:WE,dithering_pars_fragment:XE,roughnessmap_fragment:YE,roughnessmap_pars_fragment:qE,shadowmap_pars_fragment:$E,shadowmap_pars_vertex:KE,shadowmap_vertex:ZE,shadowmask_pars_fragment:QE,skinbase_vertex:JE,skinning_pars_vertex:jE,skinning_vertex:eT,skinnormal_vertex:tT,specularmap_fragment:nT,specularmap_pars_fragment:iT,tonemapping_fragment:rT,tonemapping_pars_fragment:sT,transmission_fragment:aT,transmission_pars_fragment:oT,uv_pars_fragment:lT,uv_pars_vertex:uT,uv_vertex:cT,worldpos_vertex:fT,background_vert:hT,background_frag:dT,backgroundCube_vert:pT,backgroundCube_frag:mT,cube_vert:gT,cube_frag:vT,depth_vert:_T,depth_frag:xT,distance_vert:MT,distance_frag:ST,equirect_vert:yT,equirect_frag:wT,linedashed_vert:ET,linedashed_frag:TT,meshbasic_vert:AT,meshbasic_frag:bT,meshlambert_vert:RT,meshlambert_frag:CT,meshmatcap_vert:PT,meshmatcap_frag:LT,meshnormal_vert:IT,meshnormal_frag:DT,meshphong_vert:NT,meshphong_frag:UT,meshphysical_vert:FT,meshphysical_frag:OT,meshtoon_vert:kT,meshtoon_frag:BT,points_vert:zT,points_frag:HT,shadow_vert:GT,shadow_frag:VT,sprite_vert:WT,sprite_frag:XT},Re={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Bi={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Bi.physical={uniforms:bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Zl={r:0,b:0,g:0},YT=new ht,Hx=new Ze;Hx.set(-1,0,0,0,1,0,0,0,1);function qT(t,e,n,i,r,s){const a=new Be(0);let o=r===!0?0:1,l,u,f=null,d=0,c=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(v){let M=!1;const y=p(v);y===null?_(a,o):y&&y.isColor&&(_(y,1),M=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(v,M){const y=p(M);y&&y.isCubeTexture?(u===void 0&&(u=new Ke(new Ft(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ra(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(YT.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Hx),u.material.toneMapped=lt.getTransfer(y.colorSpace)!==Mt,(f!==y||d!==y.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,c=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ke(new nn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ra(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,c=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function _(v,M){v.getRGB(Zl,Ux(t)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,_(a,o)},render:m,addToRenderList:x,dispose:h}}function $T(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,a=!1;function o(F,k,X,N,q){let J=!1;const A=d(F,N,X,k);s!==A&&(s=A,u(s.object)),J=p(F,N,X,q),J&&m(F,N,X,q),q!==null&&e.update(q,t.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(F,k,X,N),q!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return t.createVertexArray()}function u(F){return t.bindVertexArray(F)}function f(F){return t.deleteVertexArray(F)}function d(F,k,X,N){const q=N.wireframe===!0;let J=i[k.id];J===void 0&&(J={},i[k.id]=J);const A=F.isInstancedMesh===!0?F.id:0;let U=J[A];U===void 0&&(U={},J[A]=U);let L=U[X.id];L===void 0&&(L={},U[X.id]=L);let P=L[q];return P===void 0&&(P=c(l()),L[q]=P),P}function c(F){const k=[],X=[],N=[];for(let q=0;q<n;q++)k[q]=0,X[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:N,object:F,attributes:{},index:null}}function p(F,k,X,N){const q=s.attributes,J=k.attributes;let A=0;const U=X.getAttributes();for(const L in U)if(U[L].location>=0){const D=q[L];let V=J[L];if(V===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(V=F.instanceColor)),D===void 0||D.attribute!==V||V&&D.data!==V.data)return!0;A++}return s.attributesNum!==A||s.index!==N}function m(F,k,X,N){const q={},J=k.attributes;let A=0;const U=X.getAttributes();for(const L in U)if(U[L].location>=0){let D=J[L];D===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(D=F.instanceColor));const V={};V.attribute=D,D&&D.data&&(V.data=D.data),q[L]=V,A++}s.attributes=q,s.attributesNum=A,s.index=N}function x(){const F=s.newAttributes;for(let k=0,X=F.length;k<X;k++)F[k]=0}function _(F){h(F,0)}function h(F,k){const X=s.newAttributes,N=s.enabledAttributes,q=s.attributeDivisors;X[F]=1,N[F]===0&&(t.enableVertexAttribArray(F),N[F]=1),q[F]!==k&&(t.vertexAttribDivisor(F,k),q[F]=k)}function v(){const F=s.newAttributes,k=s.enabledAttributes;for(let X=0,N=k.length;X<N;X++)k[X]!==F[X]&&(t.disableVertexAttribArray(X),k[X]=0)}function M(F,k,X,N,q,J,A){A===!0?t.vertexAttribIPointer(F,k,X,q,J):t.vertexAttribPointer(F,k,X,N,q,J)}function y(F,k,X,N){x();const q=N.attributes,J=X.getAttributes(),A=k.defaultAttributeValues;for(const U in J){const L=J[U];if(L.location>=0){let P=q[U];if(P===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(P=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(P=F.instanceColor)),P!==void 0){const D=P.normalized,V=P.itemSize,pe=e.get(P);if(pe===void 0)continue;const j=pe.buffer,ce=pe.type,he=pe.bytesPerElement,ue=ce===t.INT||ce===t.UNSIGNED_INT||P.gpuType===Tp;if(P.isInterleavedBufferAttribute){const K=P.data,me=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Ge=P.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let Le=0;Le<L.locationSize;Le++)h(L.location+Le,K.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Le=0;Le<L.locationSize;Le++)_(L.location+Le);t.bindBuffer(t.ARRAY_BUFFER,j);for(let Le=0;Le<L.locationSize;Le++)M(L.location+Le,V/L.locationSize,ce,D,me*he,(Ge+V/L.locationSize*Le)*he,ue)}else{if(P.isInstancedBufferAttribute){for(let K=0;K<L.locationSize;K++)h(L.location+K,P.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let K=0;K<L.locationSize;K++)_(L.location+K);t.bindBuffer(t.ARRAY_BUFFER,j);for(let K=0;K<L.locationSize;K++)M(L.location+K,V/L.locationSize,ce,D,V*he,V/L.locationSize*K*he,ue)}}else if(A!==void 0){const D=A[U];if(D!==void 0)switch(D.length){case 2:t.vertexAttrib2fv(L.location,D);break;case 3:t.vertexAttrib3fv(L.location,D);break;case 4:t.vertexAttrib4fv(L.location,D);break;default:t.vertexAttrib1fv(L.location,D)}}}}v()}function b(){I();for(const F in i){const k=i[F];for(const X in k){const N=k[X];for(const q in N){const J=N[q];for(const A in J)f(J[A].object),delete J[A];delete N[q]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;const k=i[F.id];for(const X in k){const N=k[X];for(const q in N){const J=N[q];for(const A in J)f(J[A].object),delete J[A];delete N[q]}}delete i[F.id]}function g(F){for(const k in i){const X=i[k];for(const N in X){const q=X[N];if(q[F.id]===void 0)continue;const J=q[F.id];for(const A in J)f(J[A].object),delete J[A];delete q[F.id]}}}function S(F){for(const k in i){const X=i[k],N=F.isInstancedMesh===!0?F.id:0,q=X[N];if(q!==void 0){for(const J in q){const A=q[J];for(const U in A)f(A[U].object),delete A[U];delete q[J]}delete X[N],Object.keys(X).length===0&&delete i[k]}}}function I(){C(),a=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:v}}function KT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let p=0;p<f;p++)c+=u[p];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ZT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==Gi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Kn&&g!==Ai&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(Ye("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:T}}function QT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Cr,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const p=d.length!==0||c||i!==0||r;return r=c,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){n=f(d,c,0)},this.setState=function(d,c,p){const m=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,h=t.get(d);if(!r||m===null||m.length===0||s&&!_)s?f(null):u();else{const v=s?0:i,M=v*4;let y=h.clippingState||null;l.value=y,y=f(m,c,M,p);for(let b=0;b!==M;++b)y[b]=n[b];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,c,p,m){const x=d!==null?d.length:0;let _=null;if(x!==0){if(_=l.value,m!==!0||_===null){const h=p+x*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<h)&&(_=new Float32Array(h));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}class Vp extends yn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ix(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ft(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:xs});s.uniforms.tEquirect.value=n;const a=new Ke(r,s),o=n.minFilter;return n.minFilter===Or&&(n.minFilter=kn),new vd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const K0=256,JT=3,jT=20,Gx=256,Vx=16,e2=3,t2=new G,n2=new Be;class Zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vd(1,10,null),this._boxMesh=new Ke(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=t2}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(n2));const _=new vd(i,r,f);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(K0,Sx(e))}_fromTexture(e,n){e.mapping===wa||e.mapping===Wo?this._setSize(e.image.length===0?K0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Z0(e,!1,!1),i=Math.log2(e)-JT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Z0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===wa||e.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i2(),this._integrationMaterial=r2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Vx);for(let a=0;a<=i;a++){const o=Zo.lodToRoughness(a,i);if(a>i-e2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Gx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=s2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Z0(t,e,n){return new Vp(t,{minFilter:Or,generateMipmaps:e,type:Mn,colorSpace:ec,depthBuffer:n})}function ol(t,e,n){return new rn({name:t,uniforms:e,vertexShader:et.cube_vert,fragmentShader:n,side:Gn,blending:xs,depthTest:!1,depthWrite:!1})}function i2(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gx}u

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
	`)}function r2(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vx}},`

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
	`)}function s2(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jT}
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
	`)}function Q0(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function J0(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,p=!1){return c==null?null:p?a(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===Qc||p===Jc)if(e.has(c)){const m=e.get(c).texture;return o(m,c.mapping)}else{const m=c.image;if(m&&m.height>0){const x=new Vp(m.height);return x.fromEquirectangularTexture(t,c),e.set(c,x),c.addEventListener("dispose",u),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const p=c.mapping,m=p===Qc||p===Jc,x=p===wa||p===Wo;if(m||x){let _=n.get(c);const h=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==h)return i===null&&(i=new Zo(t)),_=m?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),_.texture;if(_!==void 0)return _.texture;{const v=c.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Zo(t)),_=m?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function o(c,p){return p===Qc?c.mapping=wa:p===Jc&&(c.mapping=Wo),c}function l(c){let p=0;const m=6;for(let x=0;x<m;x++)c[x]!==void 0&&p++;return p===m}function u(c){const p=c.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(c){const p=c.target;p.removeEventListener("dispose",f);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function o2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Eu("WebGLRenderer: "+i+" extension not supported."),r}}}function l2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(m){const x=m.attributes;for(const _ in x)e.update(x[_],t.ARRAY_BUFFER)}function d(m){const x=m.index,_=m.attributes.position;let h=0;if(_===void 0)return;const v=x!==null?x.array.length:_.array.length/3-1,M=_.count>=65535?Rx:bx,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){const g=x.array;h=x.version;for(let S=0,I=0;S<v;S+=3){const C=g[S+0],F=g[S+1],k=g[S+2];b[I++]=C,b[I++]=F,b[I++]=F,b[I++]=k,b[I++]=k,b[I++]=C}}else{h=_.version;for(let g=0,S=0;g<v;g+=3){const I=g+0,C=g+1,F=g+2;b[S++]=I,b[S++]=C,b[S++]=C,b[S++]=F,b[S++]=F,b[S++]=I}}y.version=h;const T=s.get(m);T&&e.remove(T),s.set(m,y)}function c(m){const x=s.get(m);if(x){const _=m.index;_!==null&&x.version<_.version&&d(m)}else d(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:f,getWireframeAttribute:c,dispose:p}}function u2(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,c){t.drawElements(i,c,s,d*a),n.update(c,i,1)}function u(d,c,p){p!==0&&(t.drawElementsInstanced(i,c,s,d*a,p),n.update(c,i,p))}function f(d,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,d,0,p);let x=0;for(let _=0;_<p;_++)x+=c[_];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function c2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function f2(t,e,n){const i=new WeakMap,r=new Ut;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let c=i.get(o);if(c===void 0||c.count!==d){let C=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var p=C;c!==void 0&&c.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let b=o.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const g=new Float32Array(b*T*4*d),S=new Ex(g,b,T,d);S.type=Ai,S.needsUpdate=!0;const I=y*4;for(let F=0;F<d;F++){const k=h[F],X=v[F],N=M[F],q=b*T*4*F;for(let J=0;J<k.count;J++){const A=J*I;m===!0&&(r.fromBufferAttribute(k,J),g[q+A+0]=r.x,g[q+A+1]=r.y,g[q+A+2]=r.z,g[q+A+3]=0),x===!0&&(r.fromBufferAttribute(X,J),g[q+A+4]=r.x,g[q+A+5]=r.y,g[q+A+6]=r.z,g[q+A+7]=0),_===!0&&(r.fromBufferAttribute(N,J),g[q+A+8]=r.x,g[q+A+9]=r.y,g[q+A+10]=r.z,g[q+A+11]=N.itemSize===4?r.w:1)}}c={count:d,texture:S,size:new He(b,T)},i.set(o,c),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<u.length;_++)m+=u[_];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function h2(t,e,n,i,r){let s=new WeakMap;function a(u){const f=r.render.frame,d=u.geometry,c=e.get(u,d);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return c}function o(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const d2={[xp]:"LINEAR_TONE_MAPPING",[Mp]:"REINHARD_TONE_MAPPING",[Sp]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[wp]:"AGX_TONE_MAPPING",[Ep]:"NEUTRAL_TONE_MAPPING",[yp]:"CUSTOM_TONE_MAPPING"};function p2(t,e,n,i,r,s){const a=new yn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const f=new an;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const d=new Fx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ke(f,d),p=new Gp(-1,1,1,-1,0,1);let m=null,x=null,_=!1,h,v=null,M=[],y=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),l!==null&&l.setSize(b,T);for(let g=0;g<M.length;g++){const S=M[g];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;const T=a.width,g=a.height;M.length>0&&o===null&&(o=new yn(T,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(T,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new ba(T,g),s===!0&&(u.format=kr,u.type=Ea)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){const C=M[I];C.setSize&&C.setSize(T,g),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(b,T){if(_||b.toneMapping===or&&M.length===0)return!1;if(v=T,T!==null){const g=T.width,S=T.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return y===!1&&b.setRenderTarget(a),h=b.toneMapping,b.toneMapping=or,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=h,_=!0;let g=a,S=o;for(let I=0;I<M.length;I++){const C=M[I];C.enabled!==!1&&(C.render(b,S,g,T),C.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},lt.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");const I=d2[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(v),b.render(c,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const Wx=new Sn,Xx=new ba(1,1),Yx=new Dx(1),qx=new Ex,$x=new I1,Kx=new Ix,j0=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Fa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=j0[r];if(s===void 0&&(s=new Float32Array(r),j0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function wc(t,e){let n=eg[e];n===void 0&&(n=new Int32Array(e),eg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function m2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function x2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;ig.set(i),t.uniformMatrix2fv(this.addr,!1,ig),Jt(n,i)}}function M2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;ng.set(i),t.uniformMatrix3fv(this.addr,!1,ng),Jt(n,i)}}function S2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;tg.set(i),t.uniformMatrix4fv(this.addr,!1,tg),Jt(n,i)}}function y2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function T2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function A2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function R2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function C2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function Ec(t){return t.version===0&&(t.compareFunction=xx,t.needsUpdate=!0),t}function P2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ec(Xx):s=Wx,n.setTexture2D(e||s,r)}function L2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||$x,r)}function I2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ec(Yx):s=Kx,n.setTextureCube(e||s,r)}function D2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||qx,r)}function N2(t){switch(t){case 5126:return m2;case 35664:return g2;case 35665:return v2;case 35666:return _2;case 35674:return x2;case 35675:return M2;case 35676:return S2;case 5124:case 35670:return y2;case 35667:case 35671:return w2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return b2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return D2}}function U2(t,e){t.uniform1fv(this.addr,e)}function F2(t,e){const n=Fa(e,this.size,2);t.uniform2fv(this.addr,n)}function O2(t,e){const n=Fa(e,this.size,3);t.uniform3fv(this.addr,n)}function k2(t,e){const n=Fa(e,this.size,4);t.uniform4fv(this.addr,n)}function B2(t,e){const n=Fa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function z2(t,e){const n=Fa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function H2(t,e){const n=Fa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function G2(t,e){t.uniform1iv(this.addr,e)}function V2(t,e){t.uniform2iv(this.addr,e)}function W2(t,e){t.uniform3iv(this.addr,e)}function X2(t,e){t.uniform4iv(this.addr,e)}function Y2(t,e){t.uniform1uiv(this.addr,e)}function q2(t,e){t.uniform2uiv(this.addr,e)}function $2(t,e){t.uniform3uiv(this.addr,e)}function K2(t,e){t.uniform4uiv(this.addr,e)}function Z2(t,e,n){const i=this.cache,r=e.length,s=wc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ec(Xx):a=Wx;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Q2(t,e,n){const i=this.cache,r=e.length,s=wc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||$x,s[a])}function J2(t,e,n){const i=this.cache,r=e.length,s=wc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ec(Yx):a=Kx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function j2(t,e,n){const i=this.cache,r=e.length,s=wc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||qx,s[a])}function eA(t){switch(t){case 5126:return U2;case 35664:return F2;case 35665:return O2;case 35666:return k2;case 35674:return B2;case 35675:return z2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return Y2;case 36294:return q2;case 36295:return $2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return j2}}class tA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=N2(n.type)}}class nA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=eA(n.type)}}class iA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function rg(t,e){t.seq.push(e),t.map[e.id]=e}function rA(t,e,n){const i=t.name,r=i.length;for(wf.lastIndex=0;;){const s=wf.exec(i),a=wf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){rg(n,u===void 0?new tA(o,t,e):new nA(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new iA(o),rg(n,d)),n=d}}}class Tu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);rA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function sg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const sA=37297;let aA=0;function oA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const ag=new Ze;function lA(t){lt._getMatrix(ag,lt.workingColorSpace,t);const e=`mat3( ${ag.elements.map(n=>n.toFixed(4))} )`;switch(lt.getTransfer(t)){case tc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function og(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+oA(t.getShaderSource(e),o)}else return s}function uA(t,e){const n=lA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cA={[xp]:"Linear",[Mp]:"Reinhard",[Sp]:"Cineon",[yc]:"ACESFilmic",[wp]:"AgX",[Ep]:"Neutral",[yp]:"Custom"};function fA(t,e){const n=cA[e];return n===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ql=new G;function hA(){lt.getLuminanceCoefficients(Ql);const t=Ql.x.toFixed(4),e=Ql.y.toFixed(4),n=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function pA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function mA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function lo(t){return t!==""}function lg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gA=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(t){return t.replace(gA,vA)}function vA(t,e){const n=et[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(n)}const _A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(t){return t.replace(_A,xA)}function xA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const MA={[xu]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function SA(t){return MA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yA={[Wo]:"ENVMAP_MODE_REFRACTION"};function wA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":yA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const EA={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Zy]:"ENVMAP_BLENDING_MIX",[Qy]:"ENVMAP_BLENDING_ADD"};function TA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":EA[t.combine]||"ENVMAP_BLENDING_NONE"}function AA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=SA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=wA(n),d=TA(n),c=dA(n),p=pA(s),m=r.createProgram();let x,_,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(lo).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(lo).join(`
`),_.length>0&&(_+=`
`)):(x=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),_=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?et.tonemapping_pars_fragment:"",n.toneMapping!==or?fA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,uA("linearToOutputTexel",n.outputColorSpace),hA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(lo).join(`
`)),a=_d(a),a=lg(a,n),a=ug(a,n),o=_d(o),o=lg(o,n),o=ug(o,n),a=cg(a),o=cg(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",n.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=h+x+a,M=h+_+o,y=sg(r,r.VERTEX_SHADER,v),b=sg(r,r.FRAGMENT_SHADER,M);r.attachShader(m,y),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(C){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(m)||"",k=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(b)||"",N=F.trim(),q=k.trim(),J=X.trim();let A=!0,U=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(A=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,y,b);else{const L=og(r,y,"vertex"),P=og(r,b,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+L+`
`+P)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):(q===""||J==="")&&(U=!1);U&&(C.diagnostics={runnable:A,programLog:N,vertexShader:{log:q,prefix:x},fragmentShader:{log:J,prefix:_}})}r.deleteShader(y),r.deleteShader(b),g=new Tu(r,m),S=mA(r,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(m,sA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}let bA=0;class RA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new CA(e),n.set(e,i)),i}}class CA{constructor(e){this.id=bA++,this.code=e,this.usedTimes=0}}function PA(t){return t===As||t===Ju||t===ju}function LA(t,e,n,i,r,s){const a=new Tx,o=new RA,l=new Set,u=[],f=new Map,d=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,I,C,F,k){const X=C.fog,N=F.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,A=e.get(g.envMap||q,J),U=c[g.type];let L=i.precision;g.precision!==null&&(L=i.getMaxPrecision(g.precision),L!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));const P=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,D=P!==void 0?P.length:0;let V=0;N.morphAttributes.position!==void 0&&(V=1),N.morphAttributes.normal!==void 0&&(V=2),N.morphAttributes.color!==void 0&&(V=3);let pe,j,ce,he;if(U){const _e=Bi[U];pe=_e.vertexShader,j=_e.fragmentShader}else{pe=g.vertexShader,j=g.fragmentShader;const _e=o.getVertexShaderStage(g),je=o.getFragmentShaderStage(g);o.update(g,_e,je),ce=_e.id,he=je.id}const ue=t.getRenderTarget(),K=t.state.buffers.depth.getReversed(),me=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,Le=!!g.map,Ve=!!g.matcap,qe=!!A,We=qe&&A.isPMREMTexture===!0,rt=!!g.aoMap,mt=!!g.lightMap,$e=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,Rt=!!g.displacementMap,xt=!!g.emissiveMap,Bt=!!g.metalnessMap,fe=!!g.roughnessMap,De=g.anisotropy>0,B=g.clearcoat>0,ft=g.diffuseRoughness>0,Je=g.dispersion>0,st=g.retroreflectivity>0,ne=g.iridescence>0,Pe=g.sheen>0,xe=g.transmission>0,Ue=De&&!!g.anisotropyMap,R=B&&!!g.clearcoatMap,w=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,oe=ft&&!!g.diffuseRoughnessMap,ae=ne&&!!g.iridescenceMap,Se=ne&&!!g.iridescenceThicknessMap,ye=Pe&&!!g.sheenColorMap,ie=Pe&&!!g.sheenRoughnessMap,se=!!g.specularMap,ve=!!g.specularColorMap,O=!!g.specularIntensityMap,re=xe&&!!g.transmissionMap,te=xe&&!!g.thicknessMap,we=!!g.gradientMap,Me=!!g.alphaMap,z=g.alphaTest>0,Q=!!g.alphaHash,le=!!g.extensions;let Y=or;g.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Y=t.toneMapping);const de=We?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Ne={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:pe,fragmentShader:j,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:me,instancingColor:me&&F.instanceColor!==null,instancingMorph:me&&F.morphTexture!==null,outputColorSpace:ue===null?t.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:Ve,envMap:qe,envMapMode:qe&&A.mapping,envMapPMREM:We,envMapMaxLod:We?de.length-1:null,envMapSize:We?de[0].width:null,aoMap:rt,lightMap:mt,bumpMap:$e,normalMap:nt,displacementMap:Rt,emissiveMap:xt,normalMapObjectSpace:nt&&g.normalMapType===e1,normalMapTangentSpace:nt&&g.normalMapType===Ta,packedNormalMap:nt&&g.normalMapType===Ta&&PA(g.normalMap.format),metalnessMap:Bt,roughnessMap:fe,anisotropy:De,anisotropyMap:Ue,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:ft,diffuseRoughnessMap:oe,dispersion:Je,retroreflection:st,iridescence:ne,iridescenceMap:ae,iridescenceThicknessMap:Se,sheen:Pe,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ve,specularIntensityMap:O,transmission:xe,transmissionMap:re,thicknessMap:te,gradientMap:we,opaque:g.transparent===!1&&g.blending===pa&&g.alphaToCoverage===!1,alphaMap:Me,alphaTest:z,alphaHash:Q,combine:g.combine,mapUv:Le&&p(g.map.channel),aoMapUv:rt&&p(g.aoMap.channel),lightMapUv:mt&&p(g.lightMap.channel),bumpMapUv:$e&&p(g.bumpMap.channel),normalMapUv:nt&&p(g.normalMap.channel),displacementMapUv:Rt&&p(g.displacementMap.channel),emissiveMapUv:xt&&p(g.emissiveMap.channel),metalnessMapUv:Bt&&p(g.metalnessMap.channel),roughnessMapUv:fe&&p(g.roughnessMap.channel),anisotropyMapUv:Ue&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(g.sheenRoughnessMap.channel),specularMapUv:se&&p(g.specularMap.channel),specularColorMapUv:ve&&p(g.specularColorMap.channel),specularIntensityMapUv:O&&p(g.specularIntensityMap.channel),transmissionMapUv:re&&p(g.transmissionMap.channel),thicknessMapUv:te&&p(g.thicknessMap.channel),alphaMapUv:Me&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(nt||De),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Le||Me),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Y,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Hi,flipSided:g.side===Gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:le&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&g.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(_(S,g),h(S,g),S.push(t.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function _(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function h(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const S=c[g.type];let I;if(S){const C=Bi[S];I=Ko.clone(C.uniforms)}else I=g.uniforms;return I}function M(g,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new AA(t,S,g,r),u.push(I),f.set(S,I)),I}function y(g){if(--g.usedTimes===0){const S=u.indexOf(g);u[S]=u[u.length-1],u.pop(),f.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:u,dispose:T}}function IA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function DA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function hg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function dg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,m,x,_,h){let v=t[e];return v===void 0?(v={id:c.id,object:c,geometry:p,material:m,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:_,group:h},t[e]=v):(v.id=c.id,v.object=c,v.geometry=p,v.material=m,v.materialVariant=a(c),v.groupOrder=x,v.renderOrder=c.renderOrder,v.z=_,v.group=h),e++,v}function l(c,p,m,x,_,h,v){v.reversedDepth===!0&&(_=-_);const M=o(c,p,m,x,_,h);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):n.push(M)}function u(c,p,m,x,_,h){const v=o(c,p,m,x,_,h);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):n.unshift(v)}function f(c,p){n.length>1&&n.sort(c||DA),i.length>1&&i.sort(p||hg),r.length>1&&r.sort(p||hg)}function d(){for(let c=e,p=t.length;c<p;c++){const m=t[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:f}}function NA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new dg,t.set(i,[a])):r>=s.length?(a=new dg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function UA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Be};break;case"SpotLight":n={position:new G,direction:new G,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":n={color:new Be,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let OA=0;function kA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BA(t){const e=new UA,n=FA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new G);const r=new G,s=new ht,a=new ht;function o(u){let f=0,d=0,c=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,m=0,x=0,_=0,h=0,v=0,M=0,y=0,b=0,T=0,g=0,S=0,I=0,C=0;u.sort(kA);for(let k=0,X=u.length;k<X;k++){const N=u[k],q=N.color,J=N.intensity,A=N.distance;let U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=q.r*J,d+=q.g*J,c+=q.b*J;else if(N.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(N.sh.coefficients[L],J);C++}else if(N.isSunLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const P=N.shadow,D=n.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[m]=D,i.sunShadowMap[m]=U;const V=P.getViewportCount();for(let pe=0;pe<V;pe++)i.sunShadowMatrix[x+pe]=P.getMatrix(pe),i.sunShadowCascade[x+pe]=P._cascadeData[pe];x+=V,m++}i.sun[p]=L,p++}else if(N.isDirectionalLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const P=N.shadow,D=n.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.directionalShadow[_]=D,i.directionalShadowMap[_]=U,i.directionalShadowMatrix[_]=N.shadow.matrix,b++}i.directional[_]=L,_++}else if(N.isSpotLight){const L=e.get(N);L.position.setFromMatrixPosition(N.matrixWorld),L.color.copy(q).multiplyScalar(J),L.distance=A,L.coneCos=Math.cos(N.angle),L.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),L.decay=N.decay,i.spot[v]=L;const P=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,P.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[v]=P.matrix,N.castShadow){const D=n.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=U,g++}v++}else if(N.isRectAreaLight){const L=e.get(N);L.color.copy(q).multiplyScalar(J),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=L,M++}else if(N.isPointLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),L.distance=N.distance,L.decay=N.decay,N.castShadow){const P=N.shadow,D=n.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,D.shadowCameraNear=P.camera.near,D.shadowCameraFar=P.camera.far,i.pointShadow[h]=D,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=N.shadow.matrix,T++}i.point[h]=L,h++}else if(N.isHemisphereLight){const L=e.get(N);L.skyColor.copy(N.color).multiplyScalar(J),L.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[y]=L,y++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=c;const F=i.hash;(F.sunLength!==p||F.directionalLength!==_||F.pointLength!==h||F.spotLength!==v||F.rectAreaLength!==M||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==b||F.numPointShadows!==T||F.numSpotShadows!==g||F.numSpotMaps!==S||F.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=_,i.spot.length=v,i.rectArea.length=M,i.point.length=h,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,F.sunLength=p,F.directionalLength=_,F.pointLength=h,F.spotLength=v,F.rectAreaLength=M,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=b,F.numPointShadows=T,F.numSpotShadows=g,F.numSpotMaps=S,F.numLightProbes=C,i.version=OA++)}function l(u,f){let d=0,c=0,p=0,m=0,x=0,_=0;const h=f.matrixWorldInverse;for(let v=0,M=u.length;v<M;v++){const y=u[v];if(y.isSunLight){const b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),d++}else if(y.isDirectionalLight){const b=i.directional[c];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),c++}else if(y.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),m++}else if(y.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const b=i.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:i}}function pg(t){const e=new BA(t),n=[],i=[],r=[];function s(d){f.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),r.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function u(d){e.setupView(n,d)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function zA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new pg(t),e.set(r,[o])):s>=a.length?(o=new pg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const HA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GA=`uniform sampler2D shadow_pass;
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
}`,VA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],WA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],mg=new ht,Ja=new G,Ef=new G;function XA(t,e,n){let i=new $o;const r=new He,s=new He,a=new Ut,o=new nw,l=new iw,u={},f=n.maxTextureSize,d={[Ts]:Gn,[Gn]:Ts,[Hi]:Hi},c=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:HA,fragmentShader:GA}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const m=new an;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ke(m,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let h=this.type;this.render=function(T,g,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===ox&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xu);const I=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),k=t.state;k.setBlending(xs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const X=h!==this.type;X&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=T.length;N<q;N++){const J=T[N],A=J.shadow;if(A===void 0){Ye("WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;r.copy(A.mapSize);const U=A.getFrameExtents();r.multiply(U),s.copy(A.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/U.x),r.x=s.x*U.x,A.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/U.y),r.y=s.y*U.y,A.mapSize.y=s.y));const L=t.state.buffers.depth.getReversed();if(A.camera._reversedDepth=L,A.map===null||X===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===oo){if(J.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new yn(r.x,r.y,{format:As,type:Mn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),A.map.texture.name=J.name+".shadowMap",A.map.depthTexture=new ba(r.x,r.y,Ai),A.map.depthTexture.name=J.name+".shadowMapDepth",A.map.depthTexture.format=Zr,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=un,A.map.depthTexture.magFilter=un}else J.isPointLight?(A.map=new Vp(r.x),A.map.depthTexture=new Dx(r.x,Xi)):(A.map=new yn(r.x,r.y),A.map.depthTexture=new ba(r.x,r.y,Xi)),A.map.depthTexture.name=J.name+".shadowMap",A.map.depthTexture.format=Zr,this.type===xu?(A.map.depthTexture.compareFunction=L?_x:vx,A.map.depthTexture.minFilter=kn,A.map.depthTexture.magFilter=kn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=un,A.map.depthTexture.magFilter=un);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==r.x||A.map.height!==r.y)&&A.map.setSize(r.x,r.y);const P=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();J.isPointLight!==!0&&A.updateMatrices(J,S);const D=A.camera.layers.mask&4294967294?A.camera.layers:S.layers;for(let V=0;V<P;V++){const pe=A.getCamera(V);if(J.isPointLight){const j=A.camera,ce=A.matrix,he=J.distance||j.far;he!==j.far&&(j.far=he,j.updateProjectionMatrix()),Ja.setFromMatrixPosition(J.matrixWorld),j.position.copy(Ja),Ef.copy(j.position),Ef.add(VA[V]),j.up.copy(WA[V]),j.lookAt(Ef),j.updateMatrixWorld(),ce.makeTranslation(-Ja.x,-Ja.y,-Ja.z),mg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),A._frustum.setFromProjectionMatrix(mg,j.coordinateSystem,j.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)t.setRenderTarget(A.map,V),t.clear();else{V===0&&(t.setRenderTarget(A.map),t.clear());const j=A.getViewport(V);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),k.viewport(a)}i=A.getFrustum(V),y(g,S,pe,J,D,this.type)}A.isPointLightShadow!==!0&&this.type===oo&&v(A,S),A.needsUpdate=!1}h=this.type,_.needsUpdate=!1,t.setRenderTarget(I,C,F)};function v(T,g){const S=e.update(x);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new yn(r.x,r.y,{format:As,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),c.uniforms.shadow_pass.value=T.map.depthTexture,c.uniforms.resolution.value.set(T.map.width,T.map.height),c.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(g,null,S,c,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(g,null,S,p,x,null)}function M(T,g,S,I){let C=null;const F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const k=C.uuid,X=g.uuid;let N=u[k];N===void 0&&(N={},u[k]=N);let q=N[X];q===void 0&&(q=C.clone(),N[X]=q,g.addEventListener("dispose",b)),C=q}if(C.visible=g.visible,C.wireframe=g.wireframe,I===oo?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=t.properties.get(C);k.light=S}return C}function y(T,g,S,I,C,F){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===oo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const N=e.update(T),q=T.material;if(Array.isArray(q)){const J=N.groups;for(let A=0,U=J.length;A<U;A++){const L=J[A],P=q[L.materialIndex];if(P&&P.visible){const D=M(T,P,I,F);T.onBeforeShadow(t,T,g,S,N,D,L),t.renderBufferDirect(S,null,N,D,T,L),T.onAfterShadow(t,T,g,S,N,D,L)}}}else if(q.visible){const J=M(T,q,I,F);T.onBeforeShadow(t,T,g,S,N,J,null),t.renderBufferDirect(S,null,N,J,T,null),T.onAfterShadow(t,T,g,S,N,J,null)}}const X=T.children;for(let N=0,q=X.length;N<q;N++)y(X[N],g,S,I,C,F)}function b(T){T.target.removeEventListener("dispose",b);for(const S in u){const I=u[S],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function YA(t,e){function n(){let O=!1;const re=new Ut;let te=null;const we=new Ut(0,0,0,0);return{setMask:function(Me){te!==Me&&!O&&(t.colorMask(Me,Me,Me,Me),te=Me)},setLocked:function(Me){O=Me},setClear:function(Me,z,Q,le,Y){Y===!0&&(Me*=le,z*=le,Q*=le),re.set(Me,z,Q,le),we.equals(re)===!1&&(t.clearColor(Me,z,Q,le),we.copy(re))},reset:function(){O=!1,te=null,we.set(-1,0,0,0)}}}function i(){let O=!1,re=!1,te=null,we=null,Me=null;return{setReversed:function(z){if(re!==z){const Q=e.get("EXT_clip_control");z?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),re=z;const le=Me;Me=null,this.setClear(le)}},getReversed:function(){return re},setTest:function(z){z?K(t.DEPTH_TEST):me(t.DEPTH_TEST)},setMask:function(z){te!==z&&!O&&(t.depthMask(z),te=z)},setFunc:function(z){if(re&&(z=f1[z]),we!==z){switch(z){case Ih:t.depthFunc(t.NEVER);break;case Dh:t.depthFunc(t.ALWAYS);break;case Nh:t.depthFunc(t.LESS);break;case Vo:t.depthFunc(t.LEQUAL);break;case Uh:t.depthFunc(t.EQUAL);break;case Fh:t.depthFunc(t.GEQUAL);break;case Oh:t.depthFunc(t.GREATER);break;case kh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=z}},setLocked:function(z){O=z},setClear:function(z){Me!==z&&(Me=z,re&&(z=1-z),t.clearDepth(z))},reset:function(){O=!1,te=null,we=null,Me=null,re=!1}}}function r(){let O=!1,re=null,te=null,we=null,Me=null,z=null,Q=null,le=null,Y=null;return{setTest:function(de){O||(de?K(t.STENCIL_TEST):me(t.STENCIL_TEST))},setMask:function(de){re!==de&&!O&&(t.stencilMask(de),re=de)},setFunc:function(de,Ne,_e){(te!==de||we!==Ne||Me!==_e)&&(t.stencilFunc(de,Ne,_e),te=de,we=Ne,Me=_e)},setOp:function(de,Ne,_e){(z!==de||Q!==Ne||le!==_e)&&(t.stencilOp(de,Ne,_e),z=de,Q=Ne,le=_e)},setLocked:function(de){O=de},setClear:function(de){Y!==de&&(t.clearStencil(de),Y=de)},reset:function(){O=!1,re=null,te=null,we=null,Me=null,z=null,Q=null,le=null,Y=null}}}const s=new n,a=new i,o=new r;let l={};const u=new WeakMap;let f={},d={},c={},p=new WeakMap,m=[],x=null,_=!1,h=null,v=null,M=null,y=null,b=null,T=null,g=null,S=new Be(0,0,0),I=0,C=!1,F=null,k=null,X=null,N=null,q=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,U=0;const L=t.getParameter(t.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),A=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),A=U>=2);let P=null,D={};const V=t.getParameter(t.SCISSOR_BOX),pe=t.getParameter(t.VIEWPORT),j=new Ut().fromArray(V),ce=new Ut().fromArray(pe);function he(O,re,te,we){const Me=new Uint8Array(4),z=t.createTexture();t.bindTexture(O,z),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Q=0;Q<te;Q++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Me):t.texImage2D(re+Q,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Me);return z}const ue={};ue[t.TEXTURE_2D]=he(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=he(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=he(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=he(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(t.DEPTH_TEST),a.setFunc(Vo),$e(!1),nt(p0),K(t.CULL_FACE),rt(xs);function K(O){f[O]!==!0&&(t.enable(O),f[O]=!0)}function me(O){f[O]!==!1&&(t.disable(O),f[O]=!1)}function Ge(O,re){return c[O]!==re?(t.bindFramebuffer(O,re),c[O]=re,O===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=re),O===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=re),!0):!1}function Le(O,re){let te=m,we=!1;if(O){te=p.get(re),te===void 0&&(te=[],p.set(re,te));const Me=O.textures;if(te.length!==Me.length||te[0]!==t.COLOR_ATTACHMENT0){for(let z=0,Q=Me.length;z<Q;z++)te[z]=t.COLOR_ATTACHMENT0+z;te.length=Me.length,we=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,we=!0);we&&t.drawBuffers(te)}function Ve(O){return x!==O?(t.useProgram(O),x=O,!0):!1}const qe={[Xs]:t.FUNC_ADD,[Dy]:t.FUNC_SUBTRACT,[Ny]:t.FUNC_REVERSE_SUBTRACT};qe[Uy]=t.MIN,qe[Fy]=t.MAX;const We={[Oy]:t.ZERO,[ky]:t.ONE,[By]:t.SRC_COLOR,[lx]:t.SRC_ALPHA,[Xy]:t.SRC_ALPHA_SATURATE,[Vy]:t.DST_COLOR,[Hy]:t.DST_ALPHA,[zy]:t.ONE_MINUS_SRC_COLOR,[ux]:t.ONE_MINUS_SRC_ALPHA,[Wy]:t.ONE_MINUS_DST_COLOR,[Gy]:t.ONE_MINUS_DST_ALPHA,[Yy]:t.CONSTANT_COLOR,[qy]:t.ONE_MINUS_CONSTANT_COLOR,[$y]:t.CONSTANT_ALPHA,[Ky]:t.ONE_MINUS_CONSTANT_ALPHA};function rt(O,re,te,we,Me,z,Q,le,Y,de){if(O===xs){_===!0&&(me(t.BLEND),_=!1);return}if(_===!1&&(K(t.BLEND),_=!0),O!==Iy){if(O!==h||de!==C){if((v!==Xs||b!==Xs)&&(t.blendEquation(t.FUNC_ADD),v=Xs,b=Xs),de)switch(O){case pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dr:t.blendFunc(t.ONE,t.ONE);break;case m0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case g0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:vt("WebGLState: Invalid blending: ",O);break}else switch(O){case pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case m0:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",O);break}M=null,y=null,T=null,g=null,S.set(0,0,0),I=0,h=O,C=de}return}Me=Me||re,z=z||te,Q=Q||we,(re!==v||Me!==b)&&(t.blendEquationSeparate(qe[re],qe[Me]),v=re,b=Me),(te!==M||we!==y||z!==T||Q!==g)&&(t.blendFuncSeparate(We[te],We[we],We[z],We[Q]),M=te,y=we,T=z,g=Q),(le.equals(S)===!1||Y!==I)&&(t.blendColor(le.r,le.g,le.b,Y),S.copy(le),I=Y),h=O,C=!1}function mt(O,re){O.side===Hi?me(t.CULL_FACE):K(t.CULL_FACE);let te=O.side===Gn;re&&(te=!te),$e(te),O.blending===pa&&O.transparent===!1?rt(xs):rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(t.SAMPLE_ALPHA_TO_COVERAGE):me(t.SAMPLE_ALPHA_TO_COVERAGE)}function $e(O){F!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),F=O)}function nt(O){O!==Py?(K(t.CULL_FACE),O!==k&&(O===p0?t.cullFace(t.BACK):O===Ly?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):me(t.CULL_FACE),k=O}function Rt(O){O!==X&&(A&&t.lineWidth(O),X=O)}function xt(O,re,te){O?(K(t.POLYGON_OFFSET_FILL),(N!==re||q!==te)&&(N=re,q=te,a.getReversed()&&(re=-re,te=-te),t.polygonOffset(re,te))):me(t.POLYGON_OFFSET_FILL)}function Bt(O){O?K(t.SCISSOR_TEST):me(t.SCISSOR_TEST)}function fe(O){O===void 0&&(O=t.TEXTURE0+J-1),P!==O&&(t.activeTexture(O),P=O)}function De(O,re,te){te===void 0&&(P===null?te=t.TEXTURE0+J-1:te=P);let we=D[te];we===void 0&&(we={type:void 0,texture:void 0},D[te]=we),(we.type!==O||we.texture!==re)&&(P!==te&&(t.activeTexture(te),P=te),t.bindTexture(O,re||ue[O]),we.type=O,we.texture=re)}function B(){const O=D[P];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ft(){try{t.compressedTexImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function Je(){try{t.compressedTexImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function st(){try{t.texSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function ne(){try{t.texSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function Pe(){try{t.compressedTexSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function xe(){try{t.compressedTexSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function Ue(){try{t.texStorage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function R(){try{t.texStorage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function w(){try{t.texImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function W(){try{t.texImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function oe(O){return d[O]!==void 0?d[O]:t.getParameter(O)}function ae(O,re){d[O]!==re&&(t.pixelStorei(O,re),d[O]=re)}function Se(O){j.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function ye(O){ce.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function ie(O,re){let te=u.get(re);te===void 0&&(te=new WeakMap,u.set(re,te));let we=te.get(O);we===void 0&&(we=t.getUniformBlockIndex(re,O.name),t.uniformBlockBinding(re,we,we),te.set(O,we))}function se(O,re,te){const Me=u.get(re).get(O);l[Me]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,Me,te),l[Me]=te)}function ve(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},P=null,D={},c={},l={},p=new WeakMap,m=[],x=null,_=!1,h=null,v=null,M=null,y=null,b=null,T=null,g=null,S=new Be(0,0,0),I=0,C=!1,F=null,k=null,X=null,N=null,q=null,j.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:me,bindFramebuffer:Ge,drawBuffers:Le,useProgram:Ve,setBlending:rt,setMaterial:mt,setFlipSided:$e,setCullFace:nt,setLineWidth:Rt,setPolygonOffset:xt,setScissorTest:Bt,activeTexture:fe,bindTexture:De,unbindTexture:B,compressedTexImage2D:ft,compressedTexImage3D:Je,texImage2D:w,texImage3D:W,pixelStorei:ae,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ue,texStorage3D:R,texSubImage2D:st,texSubImage3D:ne,compressedTexSubImage2D:Pe,compressedTexSubImage3D:xe,scissor:Se,viewport:ye,reset:ve}}function qA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,f=new WeakMap,d=new Set;let c;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,w){return _?new OffscreenCanvas(R,w):nc("canvas")}function v(R,w,W){let oe=1;const ae=Ue(R);if((ae.width>W||ae.height>W)&&(oe=W/Math.max(ae.width,ae.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Se=Math.floor(oe*ae.width),ye=Math.floor(oe*ae.height);c===void 0&&(c=h(Se,ye));const ie=w?h(Se,ye):c;return ie.width=Se,ie.height=ye,ie.getContext("2d").drawImage(R,0,0,Se,ye),Ye("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Se+"x"+ye+")."),ie}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){t.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(R,w,W,oe,ae,Se=!1){if(R!==null){if(t[R]!==void 0)return t[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===t.RED&&(W===t.FLOAT&&(ie=t.R32F),W===t.HALF_FLOAT&&(ie=t.R16F),W===t.UNSIGNED_BYTE&&(ie=t.R8),W===t.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),W===t.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),w===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.R8UI),W===t.UNSIGNED_SHORT&&(ie=t.R16UI),W===t.UNSIGNED_INT&&(ie=t.R32UI),W===t.BYTE&&(ie=t.R8I),W===t.SHORT&&(ie=t.R16I),W===t.INT&&(ie=t.R32I)),w===t.RG&&(W===t.FLOAT&&(ie=t.RG32F),W===t.HALF_FLOAT&&(ie=t.RG16F),W===t.UNSIGNED_BYTE&&(ie=t.RG8),W===t.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),W===t.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RG8UI),W===t.UNSIGNED_SHORT&&(ie=t.RG16UI),W===t.UNSIGNED_INT&&(ie=t.RG32UI),W===t.BYTE&&(ie=t.RG8I),W===t.SHORT&&(ie=t.RG16I),W===t.INT&&(ie=t.RG32I)),w===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),W===t.UNSIGNED_INT&&(ie=t.RGB32UI),W===t.BYTE&&(ie=t.RGB8I),W===t.SHORT&&(ie=t.RGB16I),W===t.INT&&(ie=t.RGB32I)),w===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),W===t.UNSIGNED_INT&&(ie=t.RGBA32UI),W===t.BYTE&&(ie=t.RGBA8I),W===t.SHORT&&(ie=t.RGBA16I),W===t.INT&&(ie=t.RGBA32I)),w===t.RGB&&(W===t.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),W===t.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),w===t.RGBA){const se=Se?tc:lt.getTransfer(ae);W===t.FLOAT&&(ie=t.RGBA32F),W===t.HALF_FLOAT&&(ie=t.RGBA16F),W===t.UNSIGNED_BYTE&&(ie=se===Mt?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),W===t.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(R,w){let W;return R?w===null||w===Xi||w===Ea?W=t.DEPTH24_STENCIL8:w===Ai?W=t.DEPTH32F_STENCIL8:w===Yo&&(W=t.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===Ea?W=t.DEPTH_COMPONENT24:w===Ai?W=t.DEPTH_COMPONENT32F:w===Yo&&(W=t.DEPTH_COMPONENT16),W}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){const w=new WeakRef(R);i.get(R).__ref=w,m.add(w),x.register(R,w,w)}function C(R){const w=i.get(R).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function F(R){X(R.target)}function k(R){N(R.target)}function X(R){R.removeEventListener("dispose",F),C(R),J(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",k),C(R),U(R)}function q(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):X(w))}m.clear(),d.clear()}function J(R){const w=i.get(R);if(w.__webglInit===void 0)return;const W=R.source,oe=p.get(W);if(oe){const ae=oe[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&A(R),Object.keys(oe).length===0&&p.delete(W)}i.remove(R)}function A(R){const w=i.get(R);t.deleteTexture(w.__webglTexture);const W=R.source,oe=p.get(W);delete oe[w.__cacheKey],a.memory.textures--}function U(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&X(W),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let Se=0;Se<w.__webglFramebuffer[ae].length;Se++)t.deleteFramebuffer(w.__webglFramebuffer[ae][Se]);else t.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)t.deleteFramebuffer(w.__webglFramebuffer[ae]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const oe=R.textures;for(let ae=0,Se=oe.length;ae<Se;ae++){const ye=i.get(oe[ae]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(oe[ae])}i.remove(R)}let L=0;function P(){L=0}function D(){return L}function V(R){L=R}function pe(){const R=L;return R>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function j(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ce(R,w){const W=i.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const oe=R.image;if(oe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+w)}function he(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+w)}function ue(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,w);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+w)}function K(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){$e(W,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+w)}const me={[Xo]:t.REPEAT,[rr]:t.CLAMP_TO_EDGE,[Bh]:t.MIRRORED_REPEAT},Ge={[un]:t.NEAREST,[Jy]:t.NEAREST_MIPMAP_NEAREST,[bl]:t.NEAREST_MIPMAP_LINEAR,[kn]:t.LINEAR,[jc]:t.LINEAR_MIPMAP_NEAREST,[Or]:t.LINEAR_MIPMAP_LINEAR},Le={[n1]:t.NEVER,[xx]:t.ALWAYS,[i1]:t.LESS,[vx]:t.LEQUAL,[r1]:t.EQUAL,[_x]:t.GEQUAL,[s1]:t.GREATER,[a1]:t.NOTEQUAL};function Ve(R,w){if(w.type===Ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===jc||w.magFilter===bl||w.magFilter===Or||w.minFilter===kn||w.minFilter===jc||w.minFilter===bl||w.minFilter===Or)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,me[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,me[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,me[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Ge[w.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Ge[w.minFilter]),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==bl&&w.minFilter!==Or||w.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qe(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",F),I(w));const oe=w.source;let ae=p.get(oe);ae===void 0&&(ae={},p.set(oe,ae));const Se=j(w);if(Se!==R.__cacheKey){ae[Se]===void 0&&(ae[Se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[Se].usedTimes++;const ye=ae[R.__cacheKey];ye!==void 0&&(ae[R.__cacheKey].usedTimes--,ye.usedTimes===0&&A(w)),R.__cacheKey=Se,R.__webglTexture=ae[Se].texture}return W}function We(R,w,W){return Math.floor(Math.floor(R/W)/w)}function rt(R,w,W,oe){const Se=R.updateRanges;if(Se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,W,oe,w.data);else{Se.sort((O,re)=>O.start-re.start);let ye=0;for(let O=1;O<Se.length;O++){const re=Se[ye],te=Se[O],we=re.start+re.count,Me=We(te.start,w.width,4),z=We(re.start,w.width,4);te.start<=we+1&&Me===z&&We(te.start+te.count-1,w.width,4)===Me?re.count=Math.max(re.count,te.start+te.count-re.start):(++ye,Se[ye]=te)}Se.length=ye+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),ve=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let O=0,re=Se.length;O<re;O++){const te=Se[O],we=Math.floor(te.start/4),Me=Math.ceil(te.count/4),z=we%w.width,Q=Math.floor(we/w.width),le=Me,Y=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,z),n.pixelStorei(t.UNPACK_SKIP_ROWS,Q),n.texSubImage2D(t.TEXTURE_2D,0,z,Q,le,Y,W,oe,w.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function mt(R,w,W){let oe=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=t.TEXTURE_3D);const ae=qe(R,w),Se=w.source;n.bindTexture(oe,R.__webglTexture,t.TEXTURE0+W);const ye=i.get(Se);if(Se.version!==ye.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Y=lt.getPrimaries(lt.workingColorSpace),de=w.colorSpace===Dr?null:lt.getPrimaries(w.colorSpace),Ne=w.colorSpace===Dr||Y===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let se=v(w.image,!1,r.maxTextureSize);se=xe(w,se);const ve=s.convert(w.format,w.colorSpace),O=s.convert(w.type);let re=T(w.internalFormat,ve,O,w.normalized,w.colorSpace,w.isVideoTexture);Ve(oe,w);let te;const we=w.mipmaps,Me=w.isVideoTexture!==!0,z=ye.__version===void 0||ae===!0,Q=Se.dataReady,le=S(w,se);if(w.isDepthTexture)re=g(w.format===kr,w.type),z&&(Me?n.texStorage2D(t.TEXTURE_2D,1,re,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,re,se.width,se.height,0,ve,O,null));else if(w.isDataTexture)if(we.length>0){Me&&z&&n.texStorage2D(t.TEXTURE_2D,le,re,we[0].width,we[0].height);for(let Y=0,de=we.length;Y<de;Y++)te=we[Y],Me?Q&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,ve,O,te.data):n.texImage2D(t.TEXTURE_2D,Y,re,te.width,te.height,0,ve,O,te.data);w.generateMipmaps=!1}else Me?(z&&n.texStorage2D(t.TEXTURE_2D,le,re,se.width,se.height),Q&&rt(w,se,ve,O)):n.texImage2D(t.TEXTURE_2D,0,re,se.width,se.height,0,ve,O,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,le,re,we[0].width,we[0].height,se.depth);for(let Y=0,de=we.length;Y<de;Y++)if(te=we[Y],w.format!==Gi)if(ve!==null)if(Me){if(Q)if(w.layerUpdates.size>0){const Ne=$0(te.width,te.height,w.format,w.type);for(const _e of w.layerUpdates){const je=te.data.subarray(_e*Ne/te.data.BYTES_PER_ELEMENT,(_e+1)*Ne/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,_e,te.width,te.height,1,ve,je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,se.depth,ve,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Y,re,te.width,te.height,se.depth,0,te.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Q&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,se.depth,ve,O,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Y,re,te.width,te.height,se.depth,0,ve,O,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&z&&n.texStorage2D(t.TEXTURE_2D,le,re,we[0].width,we[0].height);for(let Y=0,de=we.length;Y<de;Y++)te=we[Y],w.format!==Gi?ve!==null?Me?Q&&n.compressedTexSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,ve,te.data):n.compressedTexImage2D(t.TEXTURE_2D,Y,re,te.width,te.height,0,te.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Q&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,ve,O,te.data):n.texImage2D(t.TEXTURE_2D,Y,re,te.width,te.height,0,ve,O,te.data)}else if(w.isDataArrayTexture)if(Me){if(z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,le,re,se.width,se.height,se.depth),Q)if(w.layerUpdates.size>0){const Y=$0(se.width,se.height,w.format,w.type);for(const de of w.layerUpdates){const Ne=se.data.subarray(de*Y/se.data.BYTES_PER_ELEMENT,(de+1)*Y/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,se.width,se.height,1,ve,O,Ne)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,O,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,ve,O,se.data);else if(w.isData3DTexture)Me?(z&&n.texStorage3D(t.TEXTURE_3D,le,re,se.width,se.height,se.depth),Q&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,O,se.data)):n.texImage3D(t.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,ve,O,se.data);else if(w.isFramebufferTexture){if(z)if(Me)n.texStorage2D(t.TEXTURE_2D,le,re,se.width,se.height);else{let Y=se.width,de=se.height;for(let Ne=0;Ne<le;Ne++)n.texImage2D(t.TEXTURE_2D,Ne,re,Y,de,0,ve,O,null),Y>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const Y=t.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),se.parentNode!==Y){Y.appendChild(se),d.add(w),Y.onpaint=de=>{const Ne=de.changedElements;for(const _e of d)Ne.includes(_e.image)&&(_e.needsUpdate=!0)},Y.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const Ne=t.RGBA,_e=t.RGBA,je=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ne,_e,je,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(we.length>0){if(Me&&z){const Y=Ue(we[0]);n.texStorage2D(t.TEXTURE_2D,le,re,Y.width,Y.height)}for(let Y=0,de=we.length;Y<de;Y++)te=we[Y],Me?Q&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,ve,O,te):n.texImage2D(t.TEXTURE_2D,Y,re,ve,O,te);w.generateMipmaps=!1}else if(Me){if(z){const Y=Ue(se);n.texStorage2D(t.TEXTURE_2D,le,re,Y.width,Y.height)}Q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,O,se)}else n.texImage2D(t.TEXTURE_2D,0,re,ve,O,se);M(w)&&w.mipmapsAutoUpdate===!0&&y(oe),ye.__version=Se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function $e(R,w,W){if(w.image.length!==6)return;const oe=qe(R,w),ae=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+W);const Se=i.get(ae);if(ae.version!==Se.__version||oe===!0){n.activeTexture(t.TEXTURE0+W);const ye=lt.getPrimaries(lt.workingColorSpace),ie=w.colorSpace===Dr?null:lt.getPrimaries(w.colorSpace),se=w.colorSpace===Dr||ye===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ve=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,re=[];for(let _e=0;_e<6;_e++)!ve&&!O?re[_e]=v(w.image[_e],!0,r.maxCubemapSize):re[_e]=O?w.image[_e].image:w.image[_e],re[_e]=xe(w,re[_e]);const te=re[0],we=s.convert(w.format,w.colorSpace),Me=s.convert(w.type);let z=T(w.internalFormat,we,Me,w.normalized,w.colorSpace);const Q=w.isVideoTexture!==!0,le=Se.__version===void 0||oe===!0,Y=ae.dataReady;let de=S(w,te);Ve(t.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(z=g(w.format===kr,w.type),le)if(Q)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,z,te.width,te.height);else for(let _e=0;_e<6;_e++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,te.width,te.height,0,we,Me,null)}else if(ve){Q&&le&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,z,te.width,te.height);for(let _e=0;_e<6;_e++){Ne=re[_e].mipmaps;for(let je=0;je<Ne.length;je++){const Et=Ne[je];w.format!==Gi?we!==null?Q?Y&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Et.width,Et.height,we,Et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,z,Et.width,Et.height,0,Et.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Et.width,Et.height,we,Me,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,z,Et.width,Et.height,0,we,Me,Et.data)}}}else{if(Ne=w.mipmaps,Q&&le){Ne.length>0&&de++;const _e=Ue(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,z,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(O){Q?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,re[_e].width,re[_e].height,we,Me,re[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,re[_e].width,re[_e].height,0,we,Me,re[_e].data);for(let je=0;je<Ne.length;je++){const Lt=Ne[je].image[_e].image;Q?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Lt.width,Lt.height,we,Me,Lt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,z,Lt.width,Lt.height,0,we,Me,Lt.data)}}else{Q?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we,Me,re[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,we,Me,re[_e]);for(let je=0;je<Ne.length;je++){const Et=Ne[je];Q?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,we,Me,Et.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,z,we,Me,Et.image[_e])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),Se.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function nt(R,w,W,oe,ae,Se){const ye=s.convert(W.format,W.colorSpace),ie=s.convert(W.type),se=T(W.internalFormat,ye,ie,W.normalized,W.colorSpace),ve=i.get(w),O=i.get(W);if(O.__renderTarget=w,!ve.__hasExternalTextures){const re=Math.max(1,w.width>>Se),te=Math.max(1,w.height>>Se);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,Se,se,re,te,w.depth,0,ye,ie,null):n.texImage2D(ae,Se,se,re,te,0,ye,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),ne(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ae,O.__webglTexture,0,st(w)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ae,O.__webglTexture,Se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Rt(R,w,W){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer){const oe=w.depthTexture,ae=oe&&oe.isDepthTexture?oe.type:null,Se=g(w.stencilBuffer,ae),ye=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ne(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,st(w),Se,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,st(w),Se,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Se,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,R)}else{const oe=w.textures;for(let ae=0;ae<oe.length;ae++){const Se=oe[ae],ye=s.convert(Se.format,Se.colorSpace),ie=s.convert(Se.type),se=T(Se.internalFormat,ye,ie,Se.normalized,Se.colorSpace);ne(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,st(w),se,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,st(w),se,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,se,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xt(R,w,W){const oe=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(w.depthTexture);ae.__renderTarget=w;const Se=oe?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),oe?K(w.depthTexture,0):ce(w.depthTexture,0);const ye=ae.__webglTexture,ie=st(w),se=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,ve=w.depthTexture.format===kr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zr)ne(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,se,ye,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ve,se,ye,0);else if(w.depthTexture.format===kr)ne(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,se,ye,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ve,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(R){const w=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const oe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ae)};oe.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=oe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)xt(w.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?xt(w.__webglFramebuffer[0],R,0):xt(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=t.createRenderbuffer(),Rt(w.__webglDepthbuffer[oe],R,!1);else{const ae=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Rt(w.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(R,w,W){const oe=i.get(R);w!==void 0&&nt(oe.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&Bt(R)}function De(R){const w=R.texture,W=i.get(R),oe=i.get(w);R.addEventListener("dispose",k),I(R);const ae=R.textures,Se=R.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=w.version,a.memory.textures++),Se){W.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){W.__webglFramebuffer[ie]=[];for(let se=0;se<w.mipmaps.length;se++)W.__webglFramebuffer[ie][se]=t.createFramebuffer()}else W.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)W.__webglFramebuffer[ie]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(ye)for(let ie=0,se=ae.length;ie<se;ie++){const ve=i.get(ae[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&ne(R)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){const se=ae[ie];W.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);const ve=s.convert(se.format,se.colorSpace),O=s.convert(se.type),re=T(se.internalFormat,ve,O,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),te=st(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,re,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,W.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Rt(W.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Se){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)nt(W.__webglFramebuffer[ie][se],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else nt(W.__webglFramebuffer[ie],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(w)?y(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(ye){for(let ie=0,se=ae.length;ie<se;ie++){const ve=ae[ie],O=i.get(ve);let re=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,O.__webglTexture),Ve(re,ve),nt(W.__webglFramebuffer,R,ve,t.COLOR_ATTACHMENT0+ie,re,0),M(ve)&&y(re)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,oe.__webglTexture),Ve(ie,w),w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)nt(W.__webglFramebuffer[se],R,w,t.COLOR_ATTACHMENT0,ie,se);else nt(W.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,ie,0);M(w)?y(ie):w.mipmaps.length>0&&t.texParameteri(ie,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Bt(R)}function B(R){const w=R.textures;for(let W=0,oe=w.length;W<oe;W++){const ae=w[W];if(M(ae)&&ae.mipmapsAutoUpdate===!0){const Se=b(R),ye=i.get(ae).__webglTexture;n.bindTexture(Se,ye),y(Se),n.unbindTexture()}}}const ft=[];function Je(R){if(R.samples>0){if(ne(R)===!1){const w=R.textures,W=R.width,oe=R.height;let ae=t.COLOR_BUFFER_BIT;const Se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(R),ie=w.length>1;if(ie)for(let ve=0;ve<w.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const O=i.get(w[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,O,0)}t.blitFramebuffer(0,0,W,oe,0,0,W,oe,ae,t.NEAREST),l===!0&&(ft.length=0,ft.push(t.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ft.push(Se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ft))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<w.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const O=i.get(w[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,O,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function st(R){return Math.min(r.maxSamples,R.samples)}function ne(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(R){const w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function xe(R,w){const W=R.colorSpace,oe=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ec&&W!==Dr&&(lt.getTransfer(W)===Mt?(oe!==Gi||ae!==Kn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",W)),w}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=P,this.getTextureUnits=D,this.setTextureUnits=V,this.setTexture2D=ce,this.setTexture2DArray=he,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=fe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ne,this.dispose=q}function $A(t,e){function n(i,r=Dr){let s;const a=lt.getTransfer(r);if(i===Kn)return t.UNSIGNED_BYTE;if(i===Ap)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===dx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===px)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===fx)return t.BYTE;if(i===hx)return t.SHORT;if(i===Yo)return t.UNSIGNED_SHORT;if(i===Tp)return t.INT;if(i===Xi)return t.UNSIGNED_INT;if(i===Ai)return t.FLOAT;if(i===Mn)return t.HALF_FLOAT;if(i===mx)return t.ALPHA;if(i===gx)return t.RGB;if(i===Gi)return t.RGBA;if(i===Zr)return t.DEPTH_COMPONENT;if(i===kr)return t.DEPTH_STENCIL;if(i===Rp)return t.RED;if(i===Cp)return t.RED_INTEGER;if(i===As)return t.RG;if(i===Pp)return t.RG_INTEGER;if(i===Lp)return t.RGBA_INTEGER;if(i===Mu||i===Su||i===yu||i===wu)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===Hh||i===Gh||i===Vh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Xh||i===Yh||i===qh||i===$h||i===Ju||i===Kh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wh||i===Xh)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return s.COMPRESSED_R11_EAC;if(i===$h)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ju)return s.COMPRESSED_RG11_EAC;if(i===Kh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Qh||i===Jh||i===jh||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===ad||i===od||i===ld||i===ud)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ed)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===td)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nd)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===id)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rd)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sd)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ad)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===od)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ud)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cd||i===fd||i===hd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===cd)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===pd||i===ju||i===md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const KA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZA=`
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

}`;class QA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Nx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new rn({vertexShader:KA,fragmentShader:ZA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ke(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JA extends Cs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,d=null,c=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",_=new QA,h={},v=n.getContextAttributes();let M=null,y=null;const b=[],T=[],g=new He;let S=null,I=null;const C=new Fn;C.viewport=new Ut;const F=new Fn;F.viewport=new Ut;const k=[C,F],X=new lw;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=b[j];return ce===void 0&&(ce=new of,b[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=b[j];return ce===void 0&&(ce=new of,b[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=b[j];return ce===void 0&&(ce=new of,b[j]=ce),ce.getHandSpace()};function J(j){const ce=T.indexOf(j.inputSource);if(ce===-1)return;const he=b[ce];he!==void 0&&(he.update(j.inputSource,j.frame,u||a),he.dispatchEvent({type:j.type,data:j.inputSource}))}function A(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",A),r.removeEventListener("inputsourceschange",U);for(let j=0;j<b.length;j++){const ce=T[j];ce!==null&&(T[j]=null,b[j].disconnect(ce))}N=null,q=null,_.reset();for(const j in h)delete h[j];if(e.setRenderTarget(M),p=null,c=null,d=null,r=null,y=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),I!==null){const j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",A),r.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ue=null,K=null;v.depth&&(K=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=v.stencil?kr:Zr,ue=v.stencil?Ea:Xi);const me={colorFormat:n.RGBA8,depthFormat:K,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(me),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new yn(c.textureWidth,c.textureHeight,{format:Gi,type:Kn,depthTexture:new ba(c.textureWidth,c.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,he),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yn(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(j){for(let ce=0;ce<j.removed.length;ce++){const he=j.removed[ce],ue=T.indexOf(he);ue>=0&&(T[ue]=null,b[ue].disconnect(he))}for(let ce=0;ce<j.added.length;ce++){const he=j.added[ce];let ue=T.indexOf(he);if(ue===-1){for(let me=0;me<b.length;me++)if(me>=T.length){T.push(he),ue=me;break}else if(T[me]===null){T[me]=he,ue=me;break}if(ue===-1)break}const K=b[ue];K&&K.connect(he)}}function L(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ce=j.near,he=j.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(he=_.depthFar)),X.near=F.near=C.near=ce,X.far=F.far=C.far=he,(N!==X.near||q!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,q=X.far),X.layers.mask=j.layers.mask|6,C.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;const ue=j.parent,K=X.cameras;L(X,ue);for(let me=0;me<K.length;me++)L(K[me],ue);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),P(j,X,ue)};function P(j,ce,he){he===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(he.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Aa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(j){l=j,c!==null&&(c.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)},this.getCameraTexture=function(j){return h[j]};let D=null;function V(j,ce){if(f=ce.getViewerPose(u||a),m=ce,f!==null){const he=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;he.length!==X.cameras.length&&(X.cameras.length=0,ue=!0);for(let Le=0;Le<he.length;Le++){const Ve=he[Le];let qe=null;if(p!==null)qe=p.getViewport(Ve);else{const rt=d.getViewSubImage(c,Ve);qe=rt.viewport,Le===0&&(e.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(y))}let We=k[Le];We===void 0&&(We=new Fn,We.layers.enable(Le),We.viewport=new Ut,k[Le]=We),We.matrix.fromArray(Ve.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ve.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(qe.x,qe.y,qe.width,qe.height),Le===0&&(X.matrix.copy(We.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ue===!0&&X.cameras.push(We)}const K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Le=d.getDepthInformation(he[0]);Le&&Le.isValid&&Le.texture&&_.init(Le,r.renderState)}if(K&&K.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<he.length;Le++){const Ve=he[Le].camera;if(Ve){let qe=h[Ve];qe||(qe=new Nx,h[Ve]=qe);const We=d.getCameraImage(Ve);qe.sourceTexture=We}}}}for(let he=0;he<b.length;he++){const ue=T[he],K=b[he];ue!==null&&K!==void 0&&K.update(ue,ce,u||a)}D&&D(j,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}const pe=new zx;pe.setAnimationLoop(V),this.setAnimationLoop=function(j){D=j},this.dispose=function(){}}}const jA=new ht,Zx=new Ze;Zx.set(-1,0,0,0,1,0,0,0,1);function eb(t,e){function n(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,Ux(t)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function r(_,h,v,M,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(_,h):h.isMeshLambertMaterial?(s(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(_,h),d(_,h)):h.isMeshPhongMaterial?(s(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(_,h),c(_,h),h.isMeshPhysicalMaterial&&p(_,h,y)):h.isMeshMatcapMaterial?(s(_,h),m(_,h)):h.isMeshDepthMaterial?s(_,h):h.isMeshDistanceMaterial?(s(_,h),x(_,h)):h.isMeshNormalMaterial?s(_,h):h.isLineBasicMaterial?(a(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,v,M):h.isSpriteMaterial?u(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,n(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===Gn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,n(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===Gn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,n(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,n(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const v=e.get(h),M=v.envMap,y=v.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(jA.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Zx),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,_.aoMapTransform))}function a(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,v,M){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*v,_.scale.value=M*.5,h.map&&(_.map.value=h.map,n(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function u(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function d(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function c(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function p(_,h,v){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,h){h.matcap&&(_.matcap.value=h.matcap)}function x(_,h){const v=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tb(t,e,n,i){let r={},s={};function a(v,M){const y=M.program;i.uniformBlockBinding(v,y,r[v.id])}function o(v,M){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",_));const b=M.program;i.updateUBOMapping(v,b);const T=e.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function l(v){const M=t.createBuffer(),y=v.__size,b=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,b),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(v){const M=r[v.id],y=v.uniforms,b=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let T=0,g=y.length;T<g;T++){const S=y[T];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)f(S[I],T,I,b);else f(S,T,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(v,M,y,b){if(c(v,M,y,b)===!0){const T=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){const C=g[I],F=x(C,!0);d(C,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function c(v,M,y,b){const T=v.value,g=M+"_"+y;if(Array.isArray(T)){b[g]===void 0&&(b[g]=[]);const S=b[g];let I=!1;for(let C=0;C<T.length;C++)p(T[C],S,C)===!0&&(I=!0);return I}return p(T,b,g)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){const M=v.uniforms;let y=0;const b=16;for(let g=0,S=M.length;g<S;g++){const I=Array.isArray(M[g])?M[g]:[M[g]];for(let C=0,F=I.length;C<F;C++){const k=I[C],X=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(M[g])||Array.isArray(k.value);let q=y;for(let A=0,U=X.length;A<U;A++){const L=X[A],P=x(L,N),D=y%b,V=D%P.boundary,pe=D+V;y+=V,pe!==0&&b-pe<P.storage&&(y+=b-pe),A===0&&(q=y),y+=P.storage}const J=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new J((y-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}const T=y%b;return T>0&&(y+=b-T),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(v){const M=v.target;M.removeEventListener("dispose",_),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:h}}const nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function ib(){return Ui===null&&(Ui=new Px(nb,16,16,As,Mn),Ui.name="DFG_LUT",Ui.minFilter=kn,Ui.magFilter=kn,Ui.wrapS=rr,Ui.wrapT=rr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class rb{constructor(e={}){const{canvas:n=u1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=p,_=new Set([Lp,Pp,Cp]),h=new Set([Kn,Xi,Yo,Ea,Ap,bp]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let b=null,T=null;const g=[],S=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,k=null,X=null,N=null,q=null;this._outputColorSpace=$n;let J=0,A=0,U=null,L=-1,P=null;const D=new Ut,V=new Ut;let pe=null;const j=new Be(0);let ce=0,he=n.width,ue=n.height,K=1,me=null,Ge=null;const Le=new Ut(0,0,he,ue),Ve=new Ut(0,0,he,ue);let qe=!1;const We=new $o,rt=new Op;let mt=!1,$e=!1;const nt=new ht,Rt=new G,xt=new Ut,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function De(){return U===null?K:1}let B=i;function ft(E,H){return n.getContext(E,H)}let Je,st,ne,Pe,xe,Ue,R,w,W,oe,ae,Se,ye,ie,se,ve,O,re,te,we,Me,z,Q;try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${_p}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",_e,!1),B===null){const H="webgl2";if(B=ft(H,E),B===null)throw ft(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(E){throw n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),vt("WebGLRenderer: "+E.message),E}function le(){Je=new o2(B),Je.init(),Me=new $A(B,Je),st=new ZT(B,Je,e,Me),ne=new YA(B,Je),st.reversedDepthBuffer&&c&&ne.buffers.depth.setReversed(!0),X=B.createFramebuffer(),N=B.createFramebuffer(),q=B.createFramebuffer(),Pe=new c2(B),xe=new IA,Ue=new qA(B,Je,ne,xe,st,Me,Pe),R=new a2(C),w=new hw(B),z=new $T(B,w),W=new l2(B,w,Pe,z),oe=new h2(B,W,w,z,Pe),re=new f2(B,st,Ue),se=new QT(xe),ae=new LA(C,R,Je,st,z,se),Se=new eb(C,xe),ye=new NA,ie=new zA(Je),O=new qT(C,R,ne,oe,m,l),ve=new XA(C,oe,st),Q=new tb(B,Pe,st,ne),te=new KT(B,Je,Pe),we=new u2(B,Je,Pe),Pe.programs=ae.programs,C.capabilities=st,C.extensions=Je,C.properties=xe,C.renderLists=ye,C.shadowMap=ve,C.state=ne,C.info=Pe}x!==Kn&&(I=new p2(x,n.width,n.height,o,r,s));const Y=new JA(C,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(he,ue,!1))},this.getSize=function(E){return E.set(he,ue)},this.setSize=function(E,H,ee=!0){if(Y.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}he=E,ue=H,n.width=Math.floor(E*K),n.height=Math.floor(H*K),ee===!0&&(n.style.width=E+"px",n.style.height=H+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(he*K,ue*K).floor()},this.setDrawingBufferSize=function(E,H,ee){he=E,ue=H,K=ee,n.width=Math.floor(E*ee),n.height=Math.floor(H*ee),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(x===Kn){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,H,ee,$){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,H,ee,$),ne.viewport(D.copy(Le).multiplyScalar(De()).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,H,ee,$){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,H,ee,$),ne.scissor(V.copy(Ve).multiplyScalar(De()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(E){ne.setScissorTest(qe=E)},this.setOpaqueSort=function(E){me=E},this.setTransparentSort=function(E){Ge=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,ee=!0){let $=0;if(E){let Z=!1;if(U!==null){const Te=U.texture.format;Z=_.has(Te)}if(Z){const Te=U.texture.type,Fe=h.has(Te),Ee=O.getClearColor(),Ce=O.getClearAlpha(),ze=Ee.r,Qe=Ee.g,at=Ee.b;Fe?(v[0]=ze,v[1]=Qe,v[2]=at,v[3]=Ce,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=ze,M[1]=Qe,M[2]=at,M[3]=Ce,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}H&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),O.dispose(),ye.dispose(),ie.dispose(),Ue.dispose(),xe.dispose(),R.dispose(),oe.dispose(),W.dispose(),z.dispose(),Q.dispose(),ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Yi),Y.removeEventListener("sessionend",Ii),Vt.stop()};function de(E){E.preventDefault(),x0("WebGLRenderer: Context Lost."),F=!0}function Ne(){x0("WebGLRenderer: Context Restored."),F=!1;const E=Pe.autoReset,H=ve.enabled,ee=ve.autoUpdate,$=ve.needsUpdate,Z=ve.type;le(),Pe.autoReset=E,ve.enabled=H,ve.autoUpdate=ee,ve.needsUpdate=$,ve.type=Z}function _e(E){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){const H=E.target;H.removeEventListener("dispose",je),Et(H)}function Et(E){Lt(E),xe.remove(E)}function Lt(E){const H=xe.get(E).programs;H!==void 0&&(H.forEach(function(ee){ae.releaseProgram(ee)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,ee,$,Z,Te){H===null&&(H=Bt);const Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=Jx(E,H,ee,$,Z);ne.setMaterial($,Fe);let Ce=ee.index,ze=1;if($.wireframe===!0){if(Ce=W.getWireframeAttribute(ee),Ce===void 0)return;ze=2}const Qe=ee.drawRange,at=ee.attributes.position;let Oe=Qe.start*ze,ot=(Qe.start+Qe.count)*ze;Te!==null&&(Oe=Math.max(Oe,Te.start*ze),ot=Math.min(ot,(Te.start+Te.count)*ze)),Ce!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Ce.count)):at!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,at.count));const Wt=ot-Oe;if(Wt<0||Wt===1/0)return;z.setup(Z,$,Ee,ee,Ce);let Tt,wt=te;if(Ce!==null&&(Tt=w.get(Ce),wt=we,wt.setIndex(Tt)),Z.isMesh)$.wireframe===!0?(ne.setLineWidth($.wireframeLinewidth*De()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(Z.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),ne.setLineWidth(hn*De()),Z.isLineSegments?wt.setMode(B.LINES):Z.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else Z.isPoints?wt.setMode(B.POINTS):Z.isSprite&&wt.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))wt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const hn=Z._multiDrawStarts,ke=Z._multiDrawCounts,Tn=Z._multiDrawCount,gt=Ce?w.get(Ce).bytesPerElement:1,ts=xe.get($).currentProgram.getUniforms();for(let dn=0;dn<Tn;dn++)ts.setValue(B,"_gl_DrawID",dn),wt.render(hn[dn]/gt,ke[dn])}else if(Z.isInstancedMesh)wt.renderInstances(Oe,Wt,Z.count);else if(ee.isInstancedBufferGeometry){const hn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ke=Math.min(ee.instanceCount,hn);wt.renderInstances(Oe,Wt,ke)}else wt.render(Oe,Wt)};function Gt(E,H,ee,$){k!==null&&E.isNodeMaterial&&k.setObject($,E),mt===!0&&se.setState(E,ee,!1),E.transparent===!0&&E.side===Hi&&E.forceSinglePass===!1?(E.side=Gn,E.needsUpdate=!0,Oa(E,H,$),E.side=Ts,E.needsUpdate=!0,Oa(E,H,$),E.side=Hi):Oa(E,H,$)}this.compile=function(E,H,ee=null){ee===null&&(ee=E),k!==null&&k.renderStart(E,H,ee),T=ie.get(ee),T.init(H),S.push(T),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),E!==ee&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),$e=this.localClippingEnabled,mt=se.init(this.clippingPlanes,$e),mt===!0&&se.setGlobalState(this.clippingPlanes,H),k!==null&&ve.render(T.state.shadowsArray,ee,H);const $=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Te=Z.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){const Ee=Te[Fe];Gt(Ee,ee,H,Z),$.add(Ee)}else Gt(Te,ee,H,Z),$.add(Te)}),T=S.pop(),k!==null&&k.renderEnd(),$},this.compileAsync=function(E,H,ee=null){const $=this.compile(E,H,ee);return new Promise(Z=>{function Te(){if($.forEach(function(Fe){const Ce=xe.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&$.delete(Fe)}),$.size===0){Z(E);return}setTimeout(Te,10)}Je.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let En=null;function Vn(E){En&&En(E)}function Yi(){Vt.stop()}function Ii(){Vt.start()}const Vt=new zx;Vt.setAnimationLoop(Vn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(E){En=E,Y.setAnimationLoop(E),E===null?Vt.stop():Vt.start()},Y.addEventListener("sessionstart",Yi),Y.addEventListener("sessionend",Ii),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(E,H);const ee=Y.enabled===!0&&Y.isPresenting===!0,$=I!==null&&(U===null||ee)&&I.begin(C,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(H),H=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,H,U),T=ie.get(E,S.length),T.init(H),T.state.textureUnits=Ue.getTextureUnits(),S.push(T),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?rt.setFromArrayCamera(H):We.setFromProjectionMatrix(nt,bi,H.reversedDepth),$e=this.localClippingEnabled,mt=se.init(this.clippingPlanes,$e),b=ye.get(E,g.length),b.init(),g.push(b),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Fe=C.xr.getDepthSensingMesh();Fe!==null&&Wn(Fe,H,-1/0,C.sortObjects)}Wn(E,H,0,C.sortObjects),b.finish(),k!==null&&k.updateLights(T.state.lightsArray),C.sortObjects===!0&&b.sort(me,Ge),fe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,fe&&O.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&se.beginShadows();const Z=T.state.shadowsArray;if(ve.render(Z,E,H),mt===!0&&se.endShadows(),($&&I.hasRenderPass())===!1){const Fe=b.opaque,Ee=b.transmissive;if(T.setupLights(),H.isArrayCamera){const Ce=H.cameras;if(Ee.length>0)for(let ze=0,Qe=Ce.length;ze<Qe;ze++){const at=Ce[ze];ti(Fe,Ee,E,at)}fe&&O.render(E);for(let ze=0,Qe=Ce.length;ze<Qe;ze++){const at=Ce[ze];pi(b,E,at,at.viewport)}}else Ee.length>0&&ti(Fe,Ee,E,H),fe&&O.render(E),pi(b,E,H)}U!==null&&A===0&&(Ue.updateMultisampleRenderTarget(U),Ue.updateRenderTargetMipmap(U)),$&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,H),z.resetDefaultState(),L=-1,P=null,S.pop(),S.length>0?(T=S[S.length-1],Ue.setTextureUnits(T.state.textureUnits),mt===!0&&se.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,k!==null&&k.renderEnd()};function Wn(E,H,ee,$){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Fe=H.isArrayCamera?rt:We;if(!E.frustumCulled||E.intersectsFrustum(Fe)){$&&xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nt);const Ee=oe.update(E),Ce=E.material;Ce.visible&&b.push(E,Ee,Ce,ee,xt.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){const Fe=H.isArrayCamera?rt:We;if(!E.frustumCulled||E.intersectsFrustum(Fe)){const Ee=oe.update(E),Ce=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xt.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),xt.copy(Ee.boundingSphere.center)),xt.applyMatrix4(E.matrixWorld).applyMatrix4(nt)),Array.isArray(Ce)){const ze=Ee.groups;for(let Qe=0,at=ze.length;Qe<at;Qe++){const Oe=ze[Qe],ot=Ce[Oe.materialIndex];ot&&ot.visible&&b.push(E,Ee,ot,ee,xt.z,Oe,H)}}else Ce.visible&&b.push(E,Ee,Ce,ee,xt.z,null,H)}}}const Te=E.children;for(let Fe=0,Ee=Te.length;Fe<Ee;Fe++)Wn(Te[Fe],H,ee,$)}function pi(E,H,ee,$){const{opaque:Z,transmissive:Te,transparent:Fe}=E;T.setupLightsView(ee),mt===!0&&se.setGlobalState(C.clippingPlanes,ee),$&&ne.viewport(D.copy($)),Z.length>0&&mi(Z,H,ee),Te.length>0&&mi(Te,H,ee),Fe.length>0&&mi(Fe,H,ee),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ti(E,H,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){const Oe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new yn(1,1,{generateMipmaps:!0,type:Oe?Mn:Kn,minFilter:Or,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Te=T.state.transmissionRenderTarget[$.id],Fe=$.viewport||D;Te.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);const Ee=C.getRenderTarget(),Ce=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(j),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),fe&&O.render(ee);const Qe=C.toneMapping;C.toneMapping=or;const at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),mt===!0&&se.setGlobalState(C.clippingPlanes,$),mi(E,ee,$),Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Wt=H.length;ot<Wt;ot++){const Tt=H[ot],{object:wt,geometry:hn,material:ke,group:Tn}=Tt;if(ke.side===Hi&&wt.layers.test($.layers)){const gt=ke.side;ke.side=Gn,ke.needsUpdate=!0,Jp(wt,ee,$,hn,ke,Tn),ke.side=gt,ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te))}C.setRenderTarget(Ee,Ce,ze),C.setClearColor(j,ce),at!==void 0&&($.viewport=at),C.toneMapping=Qe}function mi(E,H,ee){const $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Te=E.length;Z<Te;Z++){const Fe=E[Z],{object:Ee,geometry:Ce,group:ze}=Fe;let Qe=Fe.material;Qe.allowOverride===!0&&$!==null&&(Qe=$),Ee.layers.test(ee.layers)&&Jp(Ee,H,ee,Ce,Qe,ze)}}function Jp(E,H,ee,$,Z,Te){k!==null&&Z.isNodeMaterial&&k.setObject(E,Z),E.onBeforeRender(C,H,ee,$,Z,Te),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(C,H,ee,$,E,Te),Z.transparent===!0&&Z.side===Hi&&Z.forceSinglePass===!1?(Z.side=Gn,Z.needsUpdate=!0,C.renderBufferDirect(ee,H,$,Z,E,Te),Z.side=Ts,Z.needsUpdate=!0,C.renderBufferDirect(ee,H,$,Z,E,Te),Z.side=Hi):C.renderBufferDirect(ee,H,$,Z,E,Te),E.onAfterRender(C,H,ee,$,Z,Te)}function jp(E){let H=0;for(const ee of E)ee.texture!==null&&H++;return H}function Oa(E,H,ee){H.isScene!==!0&&(H=Bt);const $=xe.get(E),Z=T.state.lights,Te=T.state.shadowsArray,Fe=Z.state.version,Ee=ae.getParameters(E,Z.state,Te,H,ee,T.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(Ee);let ze=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;const Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=R.get(E.envMap||$.environment,Qe),$.envMapRotation=$.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",je),ze=new Map,$.programs=ze,$.programVariants=new Map);let at=ze.get(Ce);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Fe)return tm(E,Ee),at}else Ee.uniforms=ae.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,ee,Ee),E.onBeforeCompile(Ee,C),at=ae.acquireProgram(Ee,Ce),ze.set(Ce,at),$.uniforms=Ee.uniforms;const Oe=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=se.uniform),tm(E,Ee),$.needsLights=eM(E),$.lightsStateVersion=Fe,$.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.lightProbe.value=Z.state.probe,Oe.sunLights.value=Z.state.sun,Oe.sunLightShadows.value=Z.state.sunShadow,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Oe.sunShadowCascade.value=Z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=jp(T.state.lightProbeGridArray),$.currentProgram=at,$.uniformsList=null,at}function Qx(E,H,ee,$,Z){const Te=xe.get(E),Fe=Te.currentProgram.id+","+$+","+Z;let Ee=Te.programVariants.get(Fe);return Ee===void 0?(Ee=Oa(E,H,ee),Te.programVariants.set(Fe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=$,Te.toneMapping=Z),Ee}function em(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Tu.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function tm(E,H){const ee=xe.get(E);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Jx(E,H,ee,$,Z){H.isScene!==!0&&(H=Bt),Ue.resetTextureUnits();const Te=H.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Ee=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:lt.workingColorSpace,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ze=R.get($.envMap||Fe,Ce),Qe=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,at=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!ee.morphAttributes.position,ot=!!ee.morphAttributes.normal,Wt=!!ee.morphAttributes.color;let Tt=or;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Tt=C.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,hn=wt!==void 0?wt.length:0,ke=xe.get($),Tn=T.state.lights;if(mt===!0&&($e===!0||E!==P)){const Dt=E===P&&$.id===L;se.setState($,E,Dt)}let gt=!1,ts=!1;$.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Tn.state.version||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==ze||$.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==at||ke.morphTargets!==Oe||ke.morphNormals!==ot||ke.morphColors!==Wt||ke.morphTargetsCount!==hn||ke.numLightProbeGrids!==jp(T.state.lightProbeGridArray)?gt=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Tt)&&(ts=!0):(gt=!0,ke.__version=$.version);let dn=ke.currentProgram;(gt===!0||ts===!0)&&(dn=ts===!0?Qx($,H,Z,Ee,Tt):Oa($,H,Z),k&&$.isNodeMaterial&&k.onUpdateProgram($,dn,ke));let ul=!1,_r=!1,ns=!1;const dt=dn.getUniforms(),on=ke.uniforms;if(ne.useProgram(dn.program)&&(ul=!0,_r=!0,ns=!0),$.id!==L&&(L=$.id,_r=!0),ul||P!==E){ne.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",E.projectionMatrix),dt.setValue(B,"viewMatrix",E.matrixWorldInverse);const jt=dt.map.cameraPosition;jt!==void 0&&jt.setValue(B,Rt.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,_r=!0,ns=!0)}if(ke.needsLights&&(Tn.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",Tn.state.sunShadowMap,Ue),Tn.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",Tn.state.directionalShadowMap,Ue),Tn.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",Tn.state.spotShadowMap,Ue),Tn.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",Tn.state.pointShadowMap,Ue)),Z.isSkinnedMesh){dt.setOptional(B,Z,"bindMatrix"),dt.setOptional(B,Z,"bindMatrixInverse");const Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),dt.setValue(B,"boneTexture",Dt.boneTexture,Ue))}Z.isBatchedMesh&&(dt.setOptional(B,Z,"batchingTexture"),dt.setValue(B,"batchingTexture",Z._matricesTexture,Ue),dt.setOptional(B,Z,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",Z._indirectTexture,Ue),dt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",Z._colorsTexture,Ue));const gi=ee.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&re.update(Z,ee,dn),(_r||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,dt.setValue(B,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=ib()),_r){if(dt.setValue(B,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&jx(on,ns),Te&&$.fog===!0&&Se.refreshFogUniforms(on,Te),Se.refreshMaterialUniforms(on,$,K,ue,T.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Dt=y;let jt=0;for(const qi of T.state.lightProbeGridArray)qi.texture!==null&&(Dt.textures[jt]=qi.texture,Dt.min[jt]=qi.boundingBox.min,Dt.max[jt]=qi.boundingBox.max,Dt.resolution[jt]=qi.resolution,jt++);for(const qi in Dt)Dt[qi].length=jt;on.probesSH.value=Dt.textures,on.probesMin.value=Dt.min,on.probesMax.value=Dt.max,on.probesResolution.value=Dt.resolution}Tu.upload(B,em(ke),on,Ue)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tu.upload(B,em(ke),on,Ue),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(B,"center",Z.center),dt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),dt.setValue(B,"normalMatrix",Z.normalMatrix),dt.setValue(B,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){const Dt=$.uniformsGroups;for(let jt=0,qi=Dt.length;jt<qi;jt++){const im=Dt[jt];Q.update(im,dn),Q.bind(im,dn)}}return dn}function jx(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function eM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,H,ee){const $=xe.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=H,xe.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const ee=xe.get(E);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,ee=0){U=E,J=H,A=ee;let $=null,Z=!1,Te=!1;if(E){const Ee=xe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),D.copy(E.viewport),V.copy(E.scissor),pe=E.scissorTest,ne.viewport(D),ne.scissor(V),ne.setScissorTest(pe),L=-1;return}else if(Ee.__webglFramebuffer===void 0)Ue.setupRenderTarget(E);else if(Ee.__hasExternalTextures)Ue.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Qe=E.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&xe.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(E)}}const Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const ze=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?$=ze[H][ee]:$=ze[H],Z=!0):E.samples>0&&Ue.useMultisampledRTT(E)===!1?$=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?$=ze[ee]:$=ze,D.copy(E.viewport),V.copy(E.scissor),pe=E.scissorTest}else D.copy(Le).multiplyScalar(K).floor(),V.copy(Ve).multiplyScalar(K).floor(),pe=qe;if(ee!==0&&($=X),ne.bindFramebuffer(B.FRAMEBUFFER,$)&&ne.drawBuffers(E,$),ne.viewport(D),ne.scissor(V),ne.setScissorTest(pe),Z){const Ee=xe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ee)}else if(Te){const Ee=H;for(let Ce=0;Ce<E.textures.length;Ce++){const ze=xe.get(E.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,ze.__webglTexture,ee,Ee)}}else if(E!==null&&ee!==0){const Ee=xe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,ee)}L=-1};function nm(E){const H=xe.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=st.textureFormatReadable(E.format),H.__typeReadable=st.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,ee,$,Z,Te,Fe,Ee=0){if(!(E&&E.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ne.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const ze=E.textures[Ee],Qe=ze.format,at=ze.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const Oe=nm(ze);if(Oe.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-$&&ee>=0&&ee<=E.height-Z&&B.readPixels(H,ee,$,Z,Me.convert(Qe),Me.convert(at),Te)}finally{const ze=U!==null?xe.get(U).__webglFramebuffer:null;ne.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,H,ee,$,Z,Te,Fe,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(H>=0&&H<=E.width-$&&ee>=0&&ee<=E.height-Z){ne.bindFramebuffer(B.FRAMEBUFFER,Ce);const ze=E.textures[Ee],Qe=ze.format,at=ze.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const Oe=nm(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(H,ee,$,Z,Me.convert(Qe),Me.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Wt=U!==null?xe.get(U).__webglFramebuffer:null;ne.bindFramebuffer(B.FRAMEBUFFER,Wt);const Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await c1(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ot),B.deleteSync(Tt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,ee=0){const $=Math.pow(2,-ee),Z=Math.floor(E.image.width*$),Te=Math.floor(E.image.height*$),Fe=H!==null?H.x:0,Ee=H!==null?H.y:0;Ue.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Fe,Ee,Z,Te),ne.unbindTexture()},this.copyTextureToTexture=function(E,H,ee=null,$=null,Z=0,Te=0){let Fe,Ee,Ce,ze,Qe,at,Oe,ot,Wt;const Tt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(ee!==null)Fe=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,Qe=ee.min.y,at=ee.isBox3?ee.min.z:0;else{const dt=Math.pow(2,-Z);Fe=Math.floor(Tt.width*dt),Ee=Math.floor(Tt.height*dt),E.isDataArrayTexture?Ce=Tt.depth:E.isData3DTexture?Ce=Math.floor(Tt.depth*dt):Ce=1,ze=0,Qe=0,at=0}$!==null?(Oe=$.x,ot=$.y,Wt=$.z):(Oe=0,ot=0,Wt=0);const wt=Me.convert(H.format),hn=Me.convert(H.type);let ke;H.isData3DTexture?(Ue.setTexture3D(H,0),ke=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ue.setTexture2DArray(H,0),ke=B.TEXTURE_2D_ARRAY):(Ue.setTexture2D(H,0),ke=B.TEXTURE_2D),ne.activeTexture(B.TEXTURE0),ne.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),ne.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ne.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);const Tn=ne.getParameter(B.UNPACK_ROW_LENGTH),gt=ne.getParameter(B.UNPACK_IMAGE_HEIGHT),ts=ne.getParameter(B.UNPACK_SKIP_PIXELS),dn=ne.getParameter(B.UNPACK_SKIP_ROWS),ul=ne.getParameter(B.UNPACK_SKIP_IMAGES);ne.pixelStorei(B.UNPACK_ROW_LENGTH,Tt.width),ne.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt.height),ne.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),ne.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ne.pixelStorei(B.UNPACK_SKIP_IMAGES,at);const _r=E.isDataArrayTexture||E.isData3DTexture,ns=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const dt=xe.get(E),on=xe.get(H),gi=xe.get(dt.__renderTarget),Dt=xe.get(on.__renderTarget);ne.bindFramebuffer(B.READ_FRAMEBUFFER,gi.__webglFramebuffer),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let jt=0;jt<Ce;jt++)_r&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,Z,at+jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xe.get(H).__webglTexture,Te,Wt+jt)),B.blitFramebuffer(ze,Qe,ze+Fe,Qe+Ee,Oe,ot,Oe+Fe,ot+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||xe.has(E)){const dt=xe.get(E),on=xe.get(H);ne.bindFramebuffer(B.READ_FRAMEBUFFER,N),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let gi=0;gi<Ce;gi++)_r?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,Z,at+gi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,Z),ns?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,Te,Wt+gi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,Te),Z!==0?B.blitFramebuffer(ze,Qe,ze+Fe,Qe+Ee,Oe,ot,Oe+Fe,ot+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):ns?B.copyTexSubImage3D(ke,Te,Oe,ot,Wt+gi,ze,Qe,Fe,Ee):B.copyTexSubImage2D(ke,Te,Oe,ot,ze,Qe,Fe,Ee);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ns?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(ke,Te,Oe,ot,Wt,Fe,Ee,Ce,wt,hn,Tt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Te,Oe,ot,Wt,Fe,Ee,Ce,wt,Tt.data):B.texSubImage3D(ke,Te,Oe,ot,Wt,Fe,Ee,Ce,wt,hn,Tt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,Oe,ot,Fe,Ee,wt,hn,Tt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,Oe,ot,Tt.width,Tt.height,wt,Tt.data):B.texSubImage2D(B.TEXTURE_2D,Te,Oe,ot,Fe,Ee,wt,hn,Tt);ne.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),ne.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt),ne.pixelStorei(B.UNPACK_SKIP_PIXELS,ts),ne.pixelStorei(B.UNPACK_SKIP_ROWS,dn),ne.pixelStorei(B.UNPACK_SKIP_IMAGES,ul),Te===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),ne.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&Ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ue.setTextureCube(E,0):E.isData3DTexture?Ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ue.setTexture2DArray(E,0):Ue.setTexture2D(E,0),ne.unbindTexture()},this.resetState=function(){J=0,A=0,U=null,ne.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=lt._getUnpackColorSpace()}}const sb=130.81,tt=t=>sb*Math.pow(2,t/12),Xe=-99,gg=[12,14,16,19,21,24],Tf=[0,-3,5,7],ab=[[12,16,19,23],[9,12,16,19],[5,9,12,16],[7,11,14,17]],ob=[0,Xe,0,12,Xe,0,Xe,12,0,Xe,0,Xe,12,Xe,7,12],lb=[Xe,Xe,1,Xe,Xe,1,Xe,Xe,Xe,Xe,1,Xe,Xe,1,Xe,1],ub=[[28,Xe,31,Xe,28,Xe,26,24,Xe,24,26,Xe,28,Xe,Xe,Xe],[28,Xe,33,Xe,31,Xe,28,26,Xe,24,26,Xe,24,Xe,Xe,Xe],[29,Xe,33,Xe,36,Xe,33,31,Xe,29,31,Xe,33,Xe,31,Xe],[31,Xe,35,Xe,38,Xe,35,33,31,Xe,35,Xe,31,Xe,26,Xe]];function cb(t){const{ctx:e,out:n}=t.audio,i=(A,U)=>{const L=e.createGain();return L.gain.value=A,L.connect(U),L},r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,r.attack.value=.004,r.release.value=.16,r.connect(i(1.55,n));const s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=s.getChannelData(0);for(let A=0;A<a.length;A+=1)a[A]=Math.random()*2-1;const o=Math.floor(e.sampleRate*1.7),l=e.createBuffer(2,o,e.sampleRate);for(let A=0;A<2;A+=1){const U=l.getChannelData(A);let L=0;for(let P=0;P<o;P+=1){const D=P/o;L+=(Math.random()*2-1-L)*(.7-D*.6),U[P]=L*Math.pow(1-D,2.6)*(P<e.sampleRate*.012?.2:1)}}const u=e.createConvolver();u.buffer=l,u.connect(i(.5,r));const f=i(.9,r),d=i(.95,r);d.connect(i(.22,u));const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=9e3,c.Q.value=.4;const p=i(.6,c);c.connect(r),c.connect(i(.12,u));const m=(A,U,L)=>{const P=e.createBufferSource();P.buffer=s,P.loop=!0;const D=e.createBiquadFilter();D.type=A,D.frequency.value=U,D.Q.value=L;const V=i(0,f);return P.connect(D).connect(V),P.start(0,Math.random()),{filter:D,level:V}},x=(A,U,L)=>{const P=e.createOscillator();P.type=A,P.frequency.value=U;const D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=L;const V=i(0,f);return P.connect(D).connect(V),P.start(),{osc:P,filter:D,level:V}},_=m("lowpass",240,.3);_.level.gain.value=.11;const h=x("triangle",100,400);h.level.gain.value=.014;const v=x("sawtooth",40,220),M=x("triangle",180,900),y=m("bandpass",500,.6),b=m("lowpass",130,1.2),T=x("sawtooth",52,170),g=(A,U,L,P,D,V,pe,j=.005)=>{const ce=e.createOscillator(),he=e.createGain();ce.type=U,ce.frequency.setValueAtTime(L,D),P!==L&&ce.frequency.exponentialRampToValueAtTime(Math.max(20,P),D+V),he.gain.setValueAtTime(1e-4,D),he.gain.exponentialRampToValueAtTime(pe,D+j),he.gain.exponentialRampToValueAtTime(1e-4,D+V),ce.connect(he).connect(A),ce.start(D),ce.stop(D+V+.03)},S=(A,U,L,P,D,V,pe,j=1)=>{const ce=e.createBufferSource();ce.buffer=s;const he=e.createBiquadFilter();he.type=U,he.Q.value=j,he.frequency.setValueAtTime(L,D),he.frequency.exponentialRampToValueAtTime(Math.max(30,P),D+V);const ue=e.createGain();ue.gain.setValueAtTime(pe,D),ue.gain.exponentialRampToValueAtTime(1e-4,D+V),ce.connect(he).connect(ue).connect(A),ce.start(D,Math.random()),ce.stop(D+V+.03)},I=(A,U=1)=>{const L=e.createStereoPanner();return L.pan.value=Math.max(-.8,Math.min(.8,A)),L.connect(i(U,d)),L},C=(A,U,L,P)=>{S(A,"bandpass",L*5,L*3,U,.05,.5*P,1.4),g(A,"sine",L*1.5,L,U,.11,.4*P,.002),g(A,"triangle",L*2.76,L*2.6,U,.05,.16*P,.002)};let F=0,k=0,X=0;const N=(A,U,L)=>{const P=F%16,D=Math.floor(F/16)%4,V=ab[D];if(L.scene!=="run"){if(P===0)for(const ue of V)g(p,"triangle",tt(ue),tt(ue),A,U*15,.055,.5);if(P%4===2){const ue=V[(P>>2)%4]+12;g(p,"sine",tt(ue),tt(ue),A,U*5,.05,.01)}P===8&&g(p,"triangle",tt(Tf[D]-12),tt(Tf[D]-12),A,U*7,.1,.05);return}const pe=L.progress,j=F%64>=60,ce=ob[P];if(ce!==Xe){const ue=Tf[D]+ce-24;g(p,"triangle",tt(ue),tt(ue),A,U*1.6,.34),g(p,"sawtooth",tt(ue+12),tt(ue+12),A,U*.9,.035)}if((P%4===0||pe>.35&&P===14)&&(g(p,"sine",150,42,A,.16,.6,.002),S(p,"lowpass",900,200,A,.02,.18)),(P%8===4||j&&P%2===1)&&(S(p,"bandpass",2100,1500,A,.12,.26,.8),g(p,"triangle",230,170,A,.07,.12,.002)),(P%2===0||pe>.3)&&S(p,"highpass",8e3,7e3,A,P%4===2?.07:.025,P%4===2?.1:.05),lb[P]!==Xe&&(pe>.05||F>=32))for(const ue of V)g(p,"square",tt(ue+12),tt(ue+12),A,U*.8,.018);const he=ub[D][P];if(he!==Xe&&F>=64&&(g(p,"square",tt(he),tt(he),A,U*1.7,.034,.008),pe>.45&&g(p,"triangle",tt(he+12),tt(he+12),A,U*1.4,.045,.008)),L.heat>.15&&P%(L.heat>.6?1:2)===0){const ue=V[F%4]+24;g(p,"triangle",tt(ue),tt(ue),A,U*.75,.03+L.heat*.04)}};let q=6;const J=(A,U)=>{q=A+7+Math.random()*9;const L=I(Math.random()*1.6-.8,U?.12:.2),P=Math.random();if(P<.4)C(L,A,95,1),C(L,A+.13,80,.7);else if(P<.7)[19,16,12].forEach((D,V)=>g(L,"sine",tt(D+12),tt(D+12),A+V*.32,1.1,.3,.01));else for(let D=0;D<4;D+=1)g(L,"square",1050,1050,A+D*.42,.2,.05,.01)};return{update(A){const U=e.currentTime,L=Math.min(4,A.belt),P=L>.02?1:0,D=A.scene==="run"?1:.55;if(v.level.gain.setTargetAtTime(P*(.07+L*.02)*D,U,.06),v.osc.frequency.setTargetAtTime(28+L*15,U,.09),v.filter.frequency.setTargetAtTime(170+L*70,U,.1),M.level.gain.setTargetAtTime(P*Math.min(.022,L*.006)*D,U,.08),M.osc.frequency.setTargetAtTime(120+L*130,U,.12),y.level.gain.setTargetAtTime(Math.min(.11,L*.036)*D,U,.06),y.filter.frequency.setTargetAtTime(350+L*420,U,.1),b.level.gain.setTargetAtTime(A.rolling*A.rolling*.7*P,U,.08),T.level.gain.setTargetAtTime(A.truck*.075*D,U,.2),T.osc.frequency.setTargetAtTime(48+A.truck*12,U,.3),U>q&&J(U+.05,A.scene==="run"),c.frequency.setTargetAtTime(A.stopped&&A.scene!=="title"?260:A.scene==="run"?9500:2600,U,A.stopped?.05:.35),A.scene==="after"&&k>0&&X<U&&(k=0,X=U+2.2),U<X&&A.scene==="after")return;k<U&&(k=U+.03,F-=F%16);const V=60/(A.scene==="run"?112+A.progress*72:84)/4;for(;k<U+.12;)N(k,V,A),F+=1,k+=V},placed(A,U,L){const P=e.currentTime+.004,D=I(L);if(A<2)C(D,P,150,1);else if(A<5)C(D,P,235,.9);else for(let pe=0;pe<3;pe+=1)C(D,P+pe*.032,185-pe*14,.75-pe*.2);const V=tt(gg[Math.min(gg.length-1,A)]+12);g(D,"triangle",V,V,P+.03,.3,.2),g(D,"sine",V*2,V*2,P+.03,.18,.06),U&&(g(D,"square",V*2,V*2,P+.05,.16,.055),g(D,"sine",V*1.5,V*3,P+.02,.22,.12),S(D,"highpass",5e3,9e3,P+.02,.14,.1))},play(A,U,L=1){const P=e.currentTime+.004,D=I(U,L);if(A==="step")S(D,"bandpass",700,1700,P,.07,.2),g(D,"sine",170,120,P+.03,.05,.1);else if(A==="whiff")S(D,"bandpass",1600,500,P,.12,.22),g(D,"sine",130,100,P,.07,.14);else if(A==="edge")g(D,"sine",95,60,P,.09,.3),S(D,"lowpass",600,200,P,.05,.2);else if(A==="raised")[24,31,36,40].forEach((V,pe)=>{g(D,"square",tt(V),tt(V),P+.06+pe*.045,.16,.055),g(D,"sine",tt(V+12),tt(V+12),P+.06+pe*.045,.3,.05)}),S(D,"highpass",3e3,9e3,P,.3,.1);else if(A==="passed")S(D,"bandpass",700,260,P,.26,.24);else if(A==="close")S(D,"bandpass",2400,400,P,.28,.5),g(D,"sine",520,260,P,.2,.14);else if(A==="warn")for(const V of[0,.13])g(D,"square",784,784,P+V,.075,.06);else if(A==="best")[31,36,40,43,48].forEach((V,pe)=>{g(D,"triangle",tt(V),tt(V),P+.2+pe*.07,.5,.12),g(D,"sine",tt(V+12),tt(V+12),P+.2+pe*.07,.4,.05)});else if(A==="jam"){g(D,"sine",110,32,P,.5,.7,.003),g(D,"sawtooth",150,70,P,.5,.2);for(const V of[1,1.47,2.09,2.56])g(D,"square",211*V,205*V,P,.4,.045,.002);S(D,"lowpass",3200,140,P,.55,.7);for(let V=0;V<5;V+=1)C(D,P+.12+V*.09+Math.random()*.05,110+Math.random()*130,.6-V*.09);for(const V of[.42,.72])g(D,"square",392,392,P+V,.18,.06),g(D,"square",311,311,P+V,.18,.05)}else if(A==="restart")g(D,"sine",90,240,P,.4,.2,.1),g(D,"sawtooth",45,120,P,.5,.06,.15),S(D,"bandpass",300,1200,P,.4,.12);else if(A==="meatball")g(D,"sine",300,900,P,.16,.3),S(D,"lowpass",900,200,P,.08,.5),[19,24,28,31].forEach((V,pe)=>g(D,"triangle",tt(V+12),tt(V+12),P+.08+pe*.05,.24,.13));else if(A==="built")[24,28,31,36].forEach((V,pe)=>{g(D,"triangle",tt(V),tt(V),P+.1+pe*.055,.6,.15),g(D,"square",tt(V),tt(V),P+.1+pe*.055,.2,.025)}),g(D,"sine",75,55,P+.08,.4,.4),S(D,"highpass",4e3,9e3,P+.1,.35,.09),g(D,"sawtooth",70,190,P+.1,.5,.06,.12);else if(A==="landed"){g(D,"sine",100,48,P,.16,.4,.002),C(D,P,120,.5);for(let V=0;V<9;V+=1)S(D,"bandpass",900+Math.random()*700,600,P+.12+V*.05,.035,.13,2)}else A==="fail"&&([19,15,12,7].forEach((V,pe)=>{g(D,"triangle",tt(V),tt(V-.6),P+pe*.2,.8,.22,.02),g(D,"sawtooth",tt(V-12),tt(V-12.6),P+pe*.2,.5,.05,.02)}),g(D,"sawtooth",70,24,P,1.3,.16,.05),S(D,"highpass",2600,500,P+.75,1.1,.12))}}}const Ri=["side","side","shelf","shelf","shelf","back"],Ys={side:"side panel",shelf:"shelf",back:"back panel",box:"flat box",door:"glass door"},wo=3,fb=2.05,Fi=3.25,Qo=-38,Tr=0,Jo=1.75,Eo=3.5,Ca=3,vg=1.35,hb=1.1,db=.3,pb=.12,Wp=5.6,mb={start:Wp,rise:.58,reach:1,signsFrom:2,doorsFrom:3,crowd:.35,worth:1,mostWorth:5},gb={start:8.4,rise:.7,reach:.95,signsFrom:1,doorsFrom:1,crowd:.6,worth:2,mostWorth:6},vb={start:4.6,rise:.5,reach:1.25,signsFrom:3,doorsFrom:5,crowd:.1,worth:1,mostWorth:3},_b={id:"shift",label:"Difficulty",choices:[{id:"day",label:"Normal"},{id:"rush",label:"Rush"},{id:"trainee",label:"Easy"}]},_g=t=>t==="rush"?gb:t==="trainee"?vb:mb,Jl=3,xd=.3,Br=t=>(t-(wo-1)/2)*fb,xg=(t,e)=>t.start+t.rise*Math.pow(e,.85),Af=t=>7+t*.09,xb=(t,e)=>Math.min(1.72,(.84+e*.045)*t.reach),qs=.25,Mb=t=>1-Math.exp(-t/9),bf=(t,e,n)=>t+(e-t)*n;class Sb{constructor(){this.camera=new Fn(42,16/9,.1,160),this.rest=new G,this.ahead=new G(0,0,-1),this.across=new G(1,0,0),this.shake=0,this.push=0,this.aside=0,this.room=0}jolt(e){this.shake=Math.max(this.shake,e)}kick(e){this.push=Math.max(this.push,e)}fit(e){const{width:n,height:i,free:r}=e,s=n/Math.max(1,i),a=Math.max(0,Math.min(1,(s-.5)/1.1)),o=S0.degToRad(bf(45,29,a)),l=bf(62,44,a),u=Math.tan(S0.degToRad(l/2)),f=bf(3.95,7.2,a)*Math.max(1,s/1.8),d=f/(u*s),c=new G(0,-Math.sin(o),-Math.cos(o)),p=new G(0,Math.cos(o),-Math.sin(o)),m=1-2*Math.min(i,r.bottom-6)/Math.max(1,i);this.rest.set(0,0,Eo+1.35).addScaledVector(c,-d).addScaledVector(p,-m*d*u),this.ahead.copy(c),this.camera.fov=l,this.camera.aspect=s,this.camera.updateProjectionMatrix(),this.camera.rotation.set(-o,0,0),this.room=s>1?f*.42:0}update(e,n,i=!1){const r=n?-this.room:0;this.aside=i?r:this.aside+(r-this.aside)*(1-Math.exp(-e*6)),this.camera.position.copy(this.rest).addScaledVector(this.across,this.aside),this.push>.002&&(this.camera.position.addScaledVector(this.ahead,this.push),this.push*=Math.max(0,1-e*8)),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake,this.shake*=Math.max(0,1-e*7))}}const yb=`
attribute float aSize;
attribute vec4 aLook;
uniform float uPixels;
varying vec4 vLook;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vLook = aLook;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixels * projectionMatrix[1][1] / max(0.1, -mv.z);
}`,wb=`
varying vec4 vLook;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = vLook.a * pow(max(0.0, 1.0 - r), 1.6);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vLook.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class Mg{constructor(e,n,i,r){this.kit=e,this.most=r,this.puffs=[],this.uniforms={uPixels:{value:400}},this.tint=new Be,this.pixels=new He,this.next=0,this.live=0,this.place=new Ln(new Float32Array(r*3),3),this.sizes=new Ln(new Float32Array(r),1),this.looks=new Ln(new Float32Array(r*4),4);for(let a=0;a<r;a+=1)this.puffs.push({x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:1,span:0,size:0,grow:0,alpha:0,drag:1,fall:0});const s=new an;s.setAttribute("position",this.place),s.setAttribute("aSize",this.sizes),s.setAttribute("aLook",this.looks),this.points=new Lx(s,new rn({uniforms:this.uniforms,vertexShader:yb,fragmentShader:wb,transparent:!0,depthWrite:!1,blending:i?dr:pa})),this.points.frustumCulled=!1,this.points.visible=!1,n.add(this.points)}puff(e,n,i){const r=this.kit.quality==="low"?.4:this.kit.quality==="medium"?.7:1,s=Math.max(1,Math.round(n*r*(this.kit.reducedMotion?.5:1))),a=i.spread??.4;this.tint.setHex(i.colour).multiplyScalar(i.bright??1);for(let o=0;o<s;o+=1){const l=this.next;this.next=(this.next+1)%this.most;const u=this.puffs[l],f=Math.random()*Math.PI*2,d=i.force*(.35+Math.random()*.65);u.x=e.x+(Math.random()-.5)*a,u.y=e.y+(Math.random()-.5)*a*.5,u.z=e.z+(Math.random()-.5)*a,u.vx=Math.cos(f)*d,u.vz=Math.sin(f)*d,u.vy=i.rise*(.6+Math.random()*.8),u.age=0,u.span=i.span*(.7+Math.random()*.6),u.size=i.size*(.7+Math.random()*.6),u.grow=i.grow,u.alpha=i.alpha,u.drag=1.8,u.fall=i.fall??0,this.looks.setXYZW(l,this.tint.r,this.tint.g,this.tint.b,0)}this.live=1}clear(){for(const e of this.puffs)e.age=e.span}update(e){if(this.live!==0){this.kit.renderer.getDrawingBufferSize(this.pixels),this.uniforms.uPixels.value=this.pixels.y/2,this.live=0;for(let n=0;n<this.most;n+=1){const i=this.puffs[n];if(i.age>=i.span){this.looks.setW(n,0),this.sizes.setX(n,0);continue}this.live+=1,i.age+=e;const r=Math.max(0,1-e*i.drag);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.fall*e,i.x+=i.vx*e,i.y=Math.max(-.85,i.y+i.vy*e),i.z+=i.vz*e;const s=Math.min(1,i.age/i.span);this.place.setXYZ(n,i.x,i.y,i.z),this.sizes.setX(n,i.size*(1+i.grow*s)),this.looks.setW(n,i.alpha*Math.min(1,s*9)*(1-s))}this.points.visible=this.live>0,this.place.needsUpdate=!0,this.sizes.needsUpdate=!0,this.looks.needsUpdate=!0}}}const Eb=`
attribute vec4 aSeed;
uniform float uPixels;
uniform float uTime;
uniform float uCarried;
varying float vLight;
void main() {
  vec3 p = position;
  p.z = mod(p.z + uCarried * (0.5 + aSeed.x * 0.5) + 34.0, 44.0) - 34.0;
  p.x += sin(uTime * (0.2 + aSeed.y * 0.3) + aSeed.z * 6.28) * 0.5;
  p.y += sin(uTime * (0.15 + aSeed.z * 0.25) + aSeed.y * 6.28) * 0.4;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // Brightest over the aisles, where the lamps hang.
  float off = (abs(p.x) - 5.3) * 0.75;
  float shaft = exp(-off * off);
  float depth = -mv.z;
  vLight = (0.14 + shaft * 0.6) * smoothstep(3.0, 7.0, depth) * (1.0 - smoothstep(26.0, 46.0, depth)) * (0.6 + 0.4 * sin(uTime * aSeed.w * 2.0 + aSeed.x * 6.28));
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.5, (0.025 + aSeed.w * 0.045) * uPixels * projectionMatrix[1][1] / max(0.1, depth));
}`,Tb=`
varying float vLight;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = vLight * max(0.0, 1.0 - r);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.72), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class Ab{constructor(e,n){this.kit=e,this.uniforms={uPixels:{value:400},uTime:{value:0},uCarried:{value:0}},this.pixels=new He,this.geometry=new an;const i=520,r=new Float32Array(i*3),s=new Float32Array(i*4);for(let o=0;o<i;o+=1){r[o*3]=(Math.random()-.5)*17,r[o*3+1]=-.4+Math.random()*5,r[o*3+2]=Math.random()*44;for(let l=0;l<4;l+=1)s[o*4+l]=Math.random()}this.geometry.setAttribute("position",new Ln(r,3)),this.geometry.setAttribute("aSeed",new Ln(s,4));const a=new Lx(this.geometry,new rn({uniforms:this.uniforms,vertexShader:Eb,fragmentShader:Tb,transparent:!0,depthWrite:!1,blending:dr}));a.frustumCulled=!1,n.add(a)}update(e,n){const{quality:i,reducedMotion:r}=this.kit;this.geometry.setDrawRange(0,i==="low"?110:i==="medium"?300:520),this.kit.renderer.getDrawingBufferSize(this.pixels),this.uniforms.uPixels.value=this.pixels.y/2,this.uniforms.uTime.value+=e*(r?.3:1),this.uniforms.uCarried.value=(this.uniforms.uCarried.value+n*(r?.2:.8))%88}}const bb=`
varying vec3 vNormalView;
varying vec3 vView;
varying float vDown;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vView = mv.xyz;
  vDown = uv.y;
  gl_Position = projectionMatrix * mv;
}`,Rb=`
uniform float uStrength;
varying vec3 vNormalView;
varying vec3 vView;
varying float vDown;
void main() {
  float facing = abs(dot(normalize(vNormalView), normalize(vView)));
  float depth = -vView.z;
  float a = pow(clamp(facing, 0.0, 1.0), 2.2) * pow(clamp(vDown, 0.0, 1.0), 1.3) * smoothstep(5.0, 12.0, depth) * (1.0 - smoothstep(30.0, 50.0, depth));
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.62), a * uStrength);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Cb(){const t={uStrength:{value:.2}};return{material:new rn({uniforms:t,vertexShader:bb,fragmentShader:Rb,transparent:!0,depthWrite:!1,blending:dr,side:Hi}),strength:t.uStrength}}class Pb{constructor(e,n){this.kit=e,this.lamp=new Bx(16777215,0,13,1.5),this.rings=[],this.next=0,this.power=0,this.fade=6,n.add(this.lamp);const i=new zp(.82,1,40).rotateX(-Math.PI/2);for(let r=0;r<5;r+=1){const s=new pr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:dr,fog:!1}),a=new Ke(i,s);a.visible=!1,n.add(a),this.rings.push({mesh:a,look:s,age:1,span:1,size:1})}}at(e,n,i){this.kit.reducedMotion||(this.lamp.color.setHex(n),this.lamp.position.set(e.x,Math.max(1.3,e.y+.9),e.z),this.power=9+9*i,this.fade=9-i*1.6);const r=this.rings[this.next];this.next=(this.next+1)%this.rings.length,r.age=0,r.span=.24+i*.09,r.size=1.3+i*.5,r.look.color.setHex(n),r.mesh.position.set(e.x,.05,e.z),r.mesh.visible=!0}clear(){this.power=0;for(const e of this.rings)e.mesh.visible=!1}update(e){this.power*=Math.max(0,1-e*this.fade),this.lamp.intensity=this.power<.2?0:this.power;for(const n of this.rings){if(!n.mesh.visible)continue;n.age+=e;const i=Math.min(1,n.age/n.span),r=n.size*(.35+.65*(1-(1-i)*(1-i)));n.mesh.scale.set(r,1,r),n.look.opacity=(1-i)*(this.kit.reducedMotion?.25:.5),i>=1&&(n.mesh.visible=!1)}}}class Lb{constructor(e,n,i){this.kit=e,this.chips=[],this.at=new ht,this.place=new G,this.turn=new hi,this.euler=new fi,this.size=new G,this.tint=new Be,this.next=0,this.most=e.quality==="low"?90:220,this.mesh=new Cn(new Ft(1,.35,.7),new ct({roughness:.55,bumpMap:i.grain,bumpScale:.5}),this.most),this.mesh.frustumCulled=!1,this.at.makeScale(0,0,0);for(let r=0;r<this.most;r+=1)this.chips.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,span:1,size:0,turn:0}),this.mesh.setMatrixAt(r,this.at),this.mesh.setColorAt(r,this.tint.setHex(16777215));this.mesh.castShadow=!0,n.add(this.mesh)}burst(e,n,i,r){const s=this.kit.reducedMotion?Math.ceil(n/4):n;for(let a=0;a<s;a+=1){const o=this.chips[this.next],l=Math.random()*Math.PI*2,u=i*(.3+Math.random()*.7);o.x=e.x+(Math.random()-.5)*.7,o.y=e.y+.1,o.z=e.z+(Math.random()-.5)*.7,o.vx=Math.cos(l)*u*.7,o.vy=u*(.6+Math.random()*.8),o.vz=Math.sin(l)*u*.7,o.span=.45+Math.random()*.5,o.life=o.span,o.size=.06+Math.random()*.1,o.turn=Math.random()*6,this.mesh.setColorAt(this.next,this.tint.setHex(r[Math.floor(Math.random()*r.length)])),this.next=(this.next+1)%this.most}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){for(let n=0;n<this.most;n+=1){const i=this.chips[n];if(i.life<=0&&i.size===0)continue;i.life-=e,i.vy-=15*e,i.x+=i.vx*e,i.y=Math.max(.05,i.y+i.vy*e),i.z+=i.vz*e,i.turn+=e*11,i.life<=0&&(i.size=0);const r=i.size*Math.max(0,Math.min(1,i.life/i.span*2));this.turn.setFromEuler(this.euler.set(i.turn,i.turn*.7,0)),this.mesh.setMatrixAt(n,this.at.compose(this.place.set(i.x,i.y,i.z),this.turn,this.size.set(r,r,r)))}this.mesh.instanceMatrix.needsUpdate=!0}}const Ib=[14923884,16053230,12159573],Sg=[22691,16767744,16777215],Db=[16742938,16757504,16773312],Nb=[8208672,11035183,16767744],Ub=[12855323,16757504,12159573,2764081],os={grab:16769162,late:16742938,built:16767744,meatball:16756832,jam:16722458,sign:12572927};class Fb{constructor(e,n,i){this.spot=new G,this.smoulder=0,this.trail=0,this.wreck=new G,this.chips=new Lb(e,n,i),this.flash=new Pb(e,n),this.smoke=new Mg(e,n,!1,110),this.glow=new Mg(e,n,!0,150),this.dust=new Ab(e,n)}grab(e,n){this.chips.burst(e,n?26:12,n?6:3.4,n?Db:Ib),this.flash.at(e,n?os.late:os.grab,n?1.7:1),this.smoke.puff(e,5,{colour:14206112,alpha:.2,size:.5,grow:1.4,span:.55,force:1.8,rise:.8}),n&&this.glow.puff(e,18,{colour:16742938,bright:3,alpha:.9,size:.13,grow:-.4,span:.6,force:5,rise:5,fall:9})}raised(e){this.flash.at(e,os.late,2),this.glow.puff(e,26,{colour:16752688,bright:2.6,alpha:.85,size:.16,grow:-.3,span:.9,force:2.4,rise:6,spread:2})}built(e,n){this.chips.burst(e,40+n*8,7+n*.4,Sg),this.flash.at(e,os.built,2.2),this.glow.puff(e,22,{colour:16765498,bright:2.2,alpha:.8,size:.16,grow:-.2,span:.8,force:6,rise:5,fall:6,spread:1.6})}landed(e){this.spot.set(e.x,-.7,e.z+.2),this.smoke.puff(this.spot,10,{colour:12169892,alpha:.3,size:.8,grow:1.6,span:.8,force:3.2,rise:.5,spread:1.4})}meatball(e){this.chips.burst(e,26,5.5,Nb),this.flash.at(e,os.meatball,1.8),this.smoke.puff(e,8,{colour:15787738,alpha:.32,size:.6,grow:1.8,span:.8,force:1.4,rise:2.4}),this.glow.puff(e,16,{colour:16760928,bright:2.4,alpha:.9,size:.15,grow:-.3,span:.7,force:4,rise:5,fall:7})}steam(e,n){this.trail+=n,!(this.trail<.07)&&(this.trail=0,this.spot.copy(e).setY(e.y+.4),this.smoke.puff(this.spot,1,{colour:16777215,alpha:.2,size:.45,grow:1.6,span:.8,force:.2,rise:1.3}))}close(e){this.flash.at(e,os.sign,1.2),this.chips.burst(e,8,4,Sg)}jam(e){this.chips.burst(e,44,7.5,Ub),this.flash.at(e,os.jam,3),this.glow.puff(e,30,{colour:16734746,bright:4,alpha:1,size:.12,grow:-.5,span:.7,force:8,rise:6,fall:14}),this.smoke.puff(e,12,{colour:3816512,alpha:.42,size:1,grow:1.6,span:1.3,force:2.4,rise:1.8,spread:1}),this.wreck.copy(e),this.smoulder=1.3}clear(){this.flash.clear(),this.smoke.clear(),this.glow.clear(),this.smoulder=0}update(e,n){this.smoulder>0&&(this.smoulder-=e,Math.random()<e*18&&this.smoke.puff(this.wreck,1,{colour:5593182,alpha:.32,size:.9,grow:1.8,span:1.4,force:.6,rise:2.2,spread:1.4})),this.chips.update(e),this.flash.update(e),this.smoke.update(e),this.glow.update(e),this.dust.update(e,n)}}const yg="#232220",Ob="rgba(248, 247, 244, 0.95)",wg="#0058a3",kb="#ffdb00",Bb="#c4281b",Eg="#8b877f",Tg="system-ui, -apple-system, Segoe UI, sans-serif",zb={good:"#ffdb00",late:"#ffa04d",bad:"#ff9d90"},Ag=31;class Hb{constructor(e){this.kit=e,this.rising=[],this.spot=new G,this.stepAge=9,this.jamAge=9,this.lastStep=0,this.lastJams=0}rise(e,n,i="good",r=1.1){this.rising.push({text:e,at:n.clone(),age:0,mood:i,life:r})}clear(e){var n;this.rising=[],(n=e.getContext("2d"))==null||n.clearRect(0,0,e.width,e.height)}draw(e,n,i,r,s,a){const o=e.getContext("2d");if(!o)return;o.clearRect(0,0,e.width,e.height);const l=this.place(n);this.stepAge=r===this.lastStep?this.stepAge+a:0,this.jamAge=s>this.lastJams?0:this.jamAge+a,this.lastStep=r,this.lastJams=s,this.card(o,l,r,s),this.words(o,n,i,l,a)}place(e){const{free:n,width:i,height:r,inset:s}=e,a=e.shape==="short"?44:52,o=372,l=Math.max(s.left,e.objective?e.objective.right:0)+16;let u=i-s.right-16;for(const c of[e.pause,e.counters])c&&c.top+c.bottom<r&&(u=Math.min(u,c.left-16));const f=i/2;if(e.shape!=="upright"&&u-l>=288){const c=Math.min(o,u-l);return{x:Math.max(l,Math.min(u-c,f-c/2)),y:s.top+(e.shape==="short"?8:14),w:c,h:a,stacked:!1}}if(e.shape==="short")return{x:n.left+14,y:n.top+8,w:172,h:68,stacked:!0};const d=Math.min(o,n.right-n.left-24);return{x:(n.left+n.right-d)/2,y:n.top+10,w:d,h:a,stacked:!1}}card(e,n,i,r){e.fillStyle=Ob,e.beginPath(),e.roundRect(n.x,n.y,n.w,n.h,14),e.fill();const s=n.stacked?118:Math.min(118,n.w*.34),a=(n.w-(n.stacked?0:s)-14)/Ri.length,o=n.stacked?42:n.h,l=n.y+o/2,u=this.kit.reducedMotion,f=u?1:Math.min(1,.45+this.stepAge*4.5),d=u?0:Math.max(0,1-this.stepAge*5)*.22,c=(i+Ri.length-1)%Ri.length;Ri.forEach((h,v)=>{const M=n.x+8+a*(v+.5);if(v===i){const y=(a-2)*f,b=(o-10)*f;e.fillStyle=kb,e.beginPath(),e.roundRect(M-y/2,n.y+o/2-b/2,y,b,9*f),e.fill()}this.icon(e,h,M,l,o*.6*Math.min(1,a/34)*(v===c?1+d:1),v<i?"done":v===i?"next":"later")});const p=n.stacked?n.x+4:n.x+n.w-s,m=n.stacked?n.y+o+11:l;e.fillStyle=yg,e.font=`600 13px ${Tg}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Jams",p+8,m+.5);const x=(s-52)/Ca,_=Math.min(8.5,x*.42);for(let h=0;h<Ca;h+=1){const v=p+46+x*(h+.5),M=h===r-1&&!u?_*(1+Math.max(0,1-this.jamAge*3)*.18):_;e.beginPath(),e.arc(v,m,M,0,Math.PI*2),e.lineWidth=2,h<r?(e.fillStyle=Bb,e.fill(),e.strokeStyle="#ffffff",e.beginPath(),e.moveTo(v-_*.42,m-_*.42),e.lineTo(v+_*.42,m+_*.42),e.moveTo(v+_*.42,m-_*.42),e.lineTo(v-_*.42,m+_*.42),e.stroke()):(e.strokeStyle=Eg,e.stroke())}}icon(e,n,i,r,s,a){const o=n==="side"?s*.3:n==="shelf"?s*.82:s*.74,l=n==="shelf"?s*.28:s;if(e.lineWidth=a==="next"?2.4:1.8,e.strokeStyle=a==="later"?Eg:a==="done"?wg:yg,e.fillStyle=a==="done"?wg:"#ffffff",e.beginPath(),e.rect(i-o/2,r-l/2,o,l),e.fill(),e.stroke(),a==="done"){e.strokeStyle="#ffffff",e.lineWidth=2.2,e.beginPath(),e.moveTo(i-4,r),e.lineTo(i-1,r+3.4),e.lineTo(i+4.4,r-3.4),e.stroke();return}if(e.lineWidth=1.4,n==="side"){e.fillStyle=e.strokeStyle;for(let u=-2;u<=2;u+=1)e.beginPath(),e.arc(i,r+u*s*.17,1.3,0,Math.PI*2),e.fill()}else if(n==="back"){e.beginPath();for(const u of[-1,1])e.moveTo(i+u*o/6,r-l/2),e.lineTo(i+u*o/6,r+l/2);e.stroke()}}words(e,n,i,r,s){const{free:a,width:o,height:l}=n;this.rising=this.rising.filter(f=>f.age<f.life),e.font=`800 26px ${Tg}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";const u=[];for(let f=this.rising.length-1;f>=0;f-=1){const d=this.rising[f];d.age+=s,this.spot.copy(d.at).project(i);const c=e.measureText(d.text).width/2+10,p=Math.max(a.left+c,Math.min(a.right-c,(this.spot.x*.5+.5)*o)),x=(p-c>r.x+r.w||p+c<r.x?a.top:Math.max(a.top,r.y+r.h))+22;let _=Math.max(x,Math.min(a.bottom-20,(.5-this.spot.y*.5)*l-d.age*46));for(const h of u)p-c<h.right&&p+c>h.left&&Math.abs(_-h.y)<Ag&&(_=h.y-Ag);_<x-.5||(u.push({left:p-c,right:p+c,y:_}),e.globalAlpha=Math.max(0,Math.min(1,(d.life-d.age)*3)),e.lineWidth=6,e.strokeStyle="rgba(12, 24, 38, 0.85)",e.strokeText(d.text,p,_),e.fillStyle=zb[d.mood],e.fillText(d.text,p,_))}e.globalAlpha=1}}const ja=new G;function ii(t,e,n,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ja.copy(e),ja[i]=0,ja.normalize();const u=.5*a/(a+o),f=1-ja.angleTo(t)/l;return Math.sign(ja[n])===1?f*u:o/(a+o)+u+u*(1-f)}class Nr extends Ft{constructor(e=1,n=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new G,u=new G,f=new G(e,n,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,c=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,x=new G,_=.5/a;for(let h=0,v=0;h<d.length;h+=3,v+=2)switch(l.fromArray(d,h),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),d[h+0]=f.x*Math.sign(l.x)+u.x*s,d[h+1]=f.y*Math.sign(l.y)+u.y*s,d[h+2]=f.z*Math.sign(l.z)+u.z*s,c[h+0]=u.x,c[h+1]=u.y,c[h+2]=u.z,Math.floor(h/m)){case 0:x.set(1,0,0),p[v+0]=ii(x,u,"z","y",s,i),p[v+1]=1-ii(x,u,"y","z",s,n);break;case 1:x.set(-1,0,0),p[v+0]=1-ii(x,u,"z","y",s,i),p[v+1]=1-ii(x,u,"y","z",s,n);break;case 2:x.set(0,1,0),p[v+0]=1-ii(x,u,"x","z",s,e),p[v+1]=ii(x,u,"z","x",s,i);break;case 3:x.set(0,-1,0),p[v+0]=1-ii(x,u,"x","z",s,e),p[v+1]=1-ii(x,u,"z","x",s,i);break;case 4:x.set(0,0,1),p[v+0]=1-ii(x,u,"x","y",s,e),p[v+1]=1-ii(x,u,"y","x",s,n);break;case 5:x.set(0,0,-1),p[v+0]=ii(x,u,"x","y",s,e),p[v+1]=1-ii(x,u,"y","x",s,n);break}}static fromJSON(e){return new Nr(e.width,e.height,e.depth,e.segments,e.radius)}}function Gb(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let u=0;for(let f=0;f<t.length;++f){const d=t[f];let c=0,p=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,f),u+=m}}if(n){let f=0;const d=[];for(let c=0;c<t.length;++c){const p=t[c].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+f);f+=t[c].attributes.position.count}l.setIndex(d)}for(const f in s){const d=bg(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in a){const d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let c=0;c<d;++c){const p=[];for(let x=0;x<a[f].length;++x)p.push(a[f][x][c]);const m=bg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function bg(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const a=new e(s),o=new Ln(a,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const d=l/n;for(let c=0,p=f.count;c<p;c++)for(let m=0;m<n;m++){const x=f.getComponent(c,m);o.setComponent(c+d,m,x)}}else a.set(f.array,l);l+=f.count*n}return r!==void 0&&(o.gpuType=r),o}function Ae(t,e,n,i=0,r=0,s=0){return new Ft(t,e,n).translate(i,r,s)}function Ar(t,e=0,n=0,i=0,r=16){return new mr(t,r,Math.ceil(r*.7)).translate(e,n,i)}function Oi(t,e,n=0,i=0,r=0){return new kp(t,e,5,12).translate(n,i,r)}function _t(t){const e=t.map(n=>n.index?n.toNonIndexed():n);return Gb(e)??t[0]}function ds(t){const e=new Be;return _t(t.map(([n,i])=>{const r=n.index?n.toNonIndexed():n;e.setHex(i);const s=r.getAttribute("position").count,a=new Float32Array(s*3);for(let o=0;o<s;o+=1)a[o*3]=e.r,a[o*3+1]=e.g,a[o*3+2]=e.b;return r.setAttribute("color",new Ln(a,3)),r}))}const Au="#0058a3",jo="#ffdb00";function Nn(t,e,n,i,r=!0){const s=t.canvas2d(e,n),a=s.getContext("2d");a&&i(a,e,n);const o=new Z1(s);return o.wrapS=Xo,o.wrapT=Xo,o.anisotropy=4,r&&(o.colorSpace=$n),o}function di(t,e,n,i,r,s){for(let a=0;a<i;a+=1){const o=Math.random()<.5?0:255;t.fillStyle=`rgba(${o}, ${o}, ${o}, ${(Math.random()*r).toFixed(3)})`;const l=1+Math.random()*s;t.fillRect(Math.random()*e,Math.random()*n,l,l)}}function Rg(t,e,n,i=!0){return Nn(t,256,256,(r,s,a)=>{r.fillStyle=e,r.fillRect(0,0,s,a),r.strokeStyle=n;for(let o=0;o<46;o+=1){const l=Math.random()*s,u=(Math.random()-.5)*14;r.globalAlpha=.08+Math.random()*.22,r.lineWidth=.6+Math.random()*1.8,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+u,a*.33,l-u,a*.66,l,a),r.stroke()}for(let o=0;o<2;o+=1){const l=30+Math.random()*(s-60),u=Math.random()*a;for(let f=9;f>1;f-=2)r.globalAlpha=.22,r.lineWidth=1.2,r.beginPath(),r.ellipse(l,u,f*.6,f*1.5,0,0,Math.PI*2),r.stroke()}r.globalAlpha=1,di(r,s,a,700,.05,1)},i)}function Vb(t){return Nn(t,256,256,(e,n,i)=>{e.fillStyle="#b98a55",e.fillRect(0,0,n,i),di(e,n,i,2600,.09,2),e.fillStyle="rgba(232, 205, 160, 0.75)",e.fillRect(n*.44,0,n*.12,i),e.fillStyle="#4a3018",e.font="800 44px system-ui, sans-serif",e.textAlign="left",e.fillText("FLAT",12,52),e.fillText("BOX",12,94),e.lineWidth=9,e.strokeStyle="#4a3018";for(const r of[178,220])e.beginPath(),e.moveTo(r,236),e.lineTo(r,180),e.moveTo(r-14,198),e.lineTo(r,180),e.lineTo(r+14,198),e.stroke()})}function Wb(t){return Nn(t,512,256,(e,n,i)=>{e.fillStyle="#2b3036",e.fillRect(0,0,n,i),di(e,n,i,5e3,.08,2),e.fillStyle="rgba(0, 0, 0, 0.35)";for(let r=0;r<i;r+=32)e.fillRect(0,r,n,4);e.strokeStyle="rgba(205, 220, 235, 0.32)",e.lineWidth=9;for(let r=0;r<3;r+=1){const s=n*(r+.5)/3;e.beginPath(),e.moveTo(s-26,108),e.lineTo(s,142),e.lineTo(s+26,108),e.stroke()}e.fillStyle="rgba(205, 220, 235, 0.16)";for(const r of[n/3,n*2/3])for(let s=0;s<i;s+=64)e.fillRect(r-2,s,4,34)})}function Xb(t){return Nn(t,512,512,(e,n,i)=>{e.fillStyle="#8d949b",e.fillRect(0,0,n,i);for(let r=0;r<60;r+=1){const s=Math.random()*n,a=Math.random()*i,o=20+Math.random()*90,l=e.createRadialGradient(s,a,0,s,a,o),u=Math.random()<.5?"40, 48, 56":"190, 198, 206";l.addColorStop(0,`rgba(${u}, 0.12)`),l.addColorStop(1,`rgba(${u}, 0)`),e.fillStyle=l,e.fillRect(s-o,a-o,o*2,o*2)}di(e,n,i,5e3,.1,1.5),e.fillStyle="rgba(30, 36, 42, 0.45)",e.fillRect(0,0,n,3),e.fillRect(0,0,3,i)})}function Yb(t){return Nn(t,256,256,(e,n,i)=>{e.fillStyle="#808080",e.fillRect(0,0,n,i),di(e,n,i,9e3,.22,2)},!1)}function Md(t,e){return Nn(t,512,320,(n,i,r)=>{n.fillStyle=e.ground==="blue"?Au:jo,n.fillRect(0,0,i,r),n.fillStyle=e.ground==="blue"?jo:Au,e.oval?(n.beginPath(),n.ellipse(i/2,r/2,i*.47,r*.43,0,0,Math.PI*2),n.fill(),n.fillStyle=Au):n.fillRect(0,r-22,i,22),n.textAlign="center",n.textBaseline="middle";const s=e.lines.length>1?112:170;n.font=`800 ${s}px system-ui, sans-serif`,e.lines.forEach((a,o)=>{const l=(e.oval?r:r-22)/2+(o-(e.lines.length-1)/2)*s*1.02;n.fillText(a,i/2,l+(e.oval?8:0),e.oval?i*.76:i-40)})})}function qb(t){return Nn(t,512,290,(e,n,i)=>{e.fillStyle="#c4281b",e.fillRect(0,0,n,i),e.fillStyle=jo,e.fillRect(26,26,n-52,i-52),e.fillStyle="#1b1d20",e.font="800 128px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("LOW",n/2,i/2+6,250);for(const r of[-1,1]){const s=n/2+r*206;e.beginPath(),e.moveTo(s,i/2),e.lineTo(s-r*54,i/2-58),e.lineTo(s-r*54,i/2+58),e.closePath(),e.fill()}})}function $b(t){return Xp(t,jo,"#1b1d20")}function Xp(t,e,n){return Nn(t,128,128,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),i.fillStyle=n;for(const a of[-128,0,128])i.beginPath(),i.moveTo(a,s),i.lineTo(a+64,s),i.lineTo(a+192,0),i.lineTo(a+128,0),i.closePath(),i.fill();di(i,r,s,500,.08,2)})}function Ps(t,e,n,i){return Nn(t,e,n,i,!1)}function Kb(t){return Ps(t,256,256,(e,n,i)=>{e.fillStyle="#7c7c7c",e.fillRect(0,0,n,i),e.fillStyle="rgba(0, 0, 0, 0.12)";for(let r=0;r<n;r+=8)e.fillRect(r,0,3,i);di(e,n,i,1800,.14,2),e.fillStyle="#a8a8a8",e.fillRect(n*.44,0,n*.12,i),e.fillStyle="#1c1c1c",e.fillRect(n*.495,0,3,i),e.fillRect(0,0,n,4),e.fillRect(0,0,4,i)})}function Zb(t){return Ps(t,128,128,(e,n,i)=>{e.fillStyle="#808080",e.fillRect(0,0,n,i);for(let r=0;r<420;r+=1){const s=Math.floor(70+Math.random()*120);e.fillStyle=`rgba(${s}, ${s}, ${s}, 0.5)`,e.fillRect(Math.random()*n-30,Math.random()*i,30+Math.random()*90,1)}})}function Qb(t){return Ps(t,128,128,(e,n,i)=>{e.fillStyle="#5a5a5a",e.fillRect(0,0,n,i);for(let r=0;r<i;r+=8)for(let s=0;s<n;s+=8){const a=(s+r)%16===0;e.fillStyle=a?"#b4b4b4":"#8c8c8c",a?e.fillRect(s+1,r+2,7,4):e.fillRect(s+2,r+1,4,7)}})}function Jb(t){return Ps(t,128,128,(e,n,i)=>{e.fillStyle="#606060",e.fillRect(0,0,n,i),di(e,n,i,700,.16,1.5),e.strokeStyle="#d0d0d0",e.lineWidth=6,e.lineCap="round";for(let r=0;r<4;r+=1)for(let s=0;s<4;s+=1){const a=(s+r)%2===0?1:-1,o=s*32+16,l=r*32+16;e.beginPath(),e.moveTo(o-7,l-7*a),e.lineTo(o+7,l+7*a),e.stroke()}})}function jb(t){return Ps(t,512,256,(e,n,i)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,n,i),di(e,n,i,2600,.2,2),e.fillStyle="#2a2a2a";for(let r=0;r<i;r+=32)e.fillRect(0,r,n,5);e.fillStyle="rgba(0, 0, 0, 0.25)";for(let r=0;r<n;r+=12)e.fillRect(r,0,2,i);e.strokeStyle="#e8e8e8",e.lineWidth=9;for(let r=0;r<3;r+=1){const s=n*(r+.5)/3;e.beginPath(),e.moveTo(s-26,108),e.lineTo(s,142),e.lineTo(s+26,108),e.stroke()}})}function eR(t){return Ps(t,512,512,(e,n,i)=>{e.fillStyle="#8c8c8c",e.fillRect(0,0,n,i),di(e,n,i,5e3,.22,2),e.strokeStyle="rgba(20, 20, 20, 0.6)",e.lineWidth=1.2;for(let r=0;r<5;r+=1){let s=Math.random()*n,a=Math.random()*i;e.beginPath(),e.moveTo(s,a);for(let o=0;o<9;o+=1)s+=(Math.random()-.5)*60,a+=Math.random()*34,e.lineTo(s,a);e.stroke()}e.fillStyle="#101010",e.fillRect(0,0,n,4),e.fillRect(0,0,4,i)})}function tR(t){return Ps(t,256,256,(e,n,i)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,i);for(let r=0;r<26;r+=1){const s=Math.random()*n,a=Math.random()*i,o=18+Math.random()*60,l=e.createRadialGradient(s,a,0,s,a,o);l.addColorStop(0,"rgba(60, 60, 60, 0.32)"),l.addColorStop(1,"rgba(40, 40, 40, 0)"),e.fillStyle=l,e.fillRect(s-o,a-o,o*2,o*2)}e.strokeStyle="rgba(235, 235, 235, 0.35)",e.lineWidth=7;for(const r of[70,96])e.beginPath(),e.moveTo(r,0),e.quadraticCurveTo(r+26,i/2,r,i),e.stroke()})}function nR(t){return Nn(t,32,64,(e,n,i)=>{e.fillStyle=Au,e.fillRect(0,0,n,i),di(e,n,i,140,.14,2),e.fillStyle="#04233f",e.fillRect(11,14,10,24)})}function iR(t){return Nn(t,16,64,(e,n,i)=>{e.fillStyle="#10151b",e.fillRect(0,0,n,i);const r=e.createLinearGradient(0,0,0,34);r.addColorStop(0,"rgba(255, 255, 255, 0)"),r.addColorStop(1,"rgba(255, 255, 255, 1)"),e.fillStyle=r,e.fillRect(3,6,10,28)})}function rR(t){return Nn(t,64,128,(e,n,i)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,n,i),di(e,n,i,500,.1,1.5),e.fillStyle="rgba(255, 244, 200, 0.95)",e.fillRect(0,18,n,6),e.fillRect(0,i-26,n,6),e.fillStyle="rgba(40, 32, 24, 0.55)",e.fillRect(14,38,n-28,26)})}function sR(t){return Nn(t,64,256,(e,n,i)=>{e.fillStyle=jo,e.fillRect(0,0,n,i);for(let r=0;r<120;r+=1)e.fillStyle=`rgba(70, 82, 94, ${(.15+Math.random()*.5).toFixed(2)})`,e.fillRect(Math.random()*n,Math.random()*i,2+Math.random()*12,1+Math.random()*3)})}function aR(t){return Nn(t,128,128,(e,n,i)=>{const r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);for(let s=0;s<=8;s+=1)r.addColorStop(s/8,`rgba(255, 255, 255, ${Math.pow(1-s/8,1.9).toFixed(3)})`);e.fillStyle=r,e.fillRect(0,0,n,i)})}function oR(t){return Nn(t,128,128,(e,n,i)=>{const r=e.createImageData(n,i);for(let s=0;s<i;s+=1)for(let a=0;a<n;a+=1){const o=Math.abs((a+.5)/n-.5)*2,l=Math.abs((s+.5)/i-.5)*2,u=d=>{const c=Math.max(0,Math.min(1,(1-d)/.42));return c*c*(3-2*c)},f=(s*n+a)*4;r.data[f]=255,r.data[f+1]=255,r.data[f+2]=255,r.data[f+3]=Math.round(255*u(o)*u(l))}e.putImageData(r,0,0)})}const ai={w:.5,t:.1,l:2.3},sr={w:1.5,t:.1,l:.46},Si={w:1.66,t:.07,l:2.3};function lR(t){const e=new mr(t,40,28),n=e.getAttribute("position"),i=new G;for(let r=0;r<n.count;r+=1){i.set(n.getX(r),n.getY(r),n.getZ(r));const s=Math.sin(i.x*11+1)*Math.sin(i.y*13+2)*Math.sin(i.z*12+3)*.05+Math.sin(i.x*23)*Math.sin(i.y*27+1)*Math.sin(i.z*25)*.028;i.multiplyScalar(1+s),n.setXYZ(r,i.x,i.y,i.z)}return e.computeVertexNormals(),e}function uR(t,e){const{grain:n,birch:i,white:r,walnut:s,kraft:a,steel:o}=e,l=e.paint(3108784,.32,0),u=e.paint(2764081,.6,.2),f=e.paint(9051928,.38,.1),d=e.paint(6262581,.75,0),c=new ct({color:10476784,roughness:.05,metalness:.35,transparent:!0,opacity:.58,bumpMap:n,bumpScale:.05,envMapIntensity:2.4}),p=new ct({color:8208672,roughness:.6,bumpMap:n,bumpScale:4}),m=new ct({color:4858384,roughness:.12,bumpMap:n,bumpScale:.6,envMapIntensity:2}),x=new ct({map:qb(t),roughness:.4,bumpMap:n,bumpScale:.2,emissive:16730650,emissiveIntensity:.14}),_=new ct({color:16726560,emissive:16722448,emissiveIntensity:2.6,roughness:.3,bumpMap:n,bumpScale:.1}),h=new ct({map:Xp(t,"#ff3b1f","#5c0d05"),color:16777215,emissive:16722448,emissiveIntensity:.45,roughness:.8,transparent:!0,opacity:.74,depthWrite:!1,bumpMap:n,bumpScale:.3}),v=()=>{const T=[];for(let g=0;g<9;g+=1)for(const S of[-.16,.16])T.push(new At(.024,.024,.012,8).translate(S,ai.t/2+.002,-.92+g*.23));return T},M=()=>{const T=[];for(let g=0;g<16;g+=1){const S=g*2.4,I=1-(g+.5)/8,C=Math.sqrt(1-I*I)*.515;T.push(Ae(.07,.018,.035).rotateY(S).translate(Math.cos(S)*C,I*.515,Math.sin(S)*C))}return T},y={side:[[new Nr(ai.w,ai.t,ai.l,2,.02),i],[_t([...v(),Ae(ai.w+.01,.012,.05,0,ai.t/2+.004)]),u]],shelf:[[new Nr(sr.w,sr.t,sr.l,2,.02),r],[_t([-.12,.12].flatMap(T=>[-1,1].map(g=>new At(.022,.022,.1,10).rotateZ(Math.PI/2).translate(g*sr.w/2,0,T)))),o]],back:[[new Nr(Si.w,Si.t,Si.l,1,.012),s],[_t([Ae(.03,.01,Si.l,-1.66/6,Si.t/2+.004),Ae(.03,.01,Si.l,Si.w/6,Si.t/2+.004),Ae(Si.w,.012,.05,0,Si.t/2+.004)]),r]],box:[[new Nr(1.5,.42,1.9,2,.03),a],[_t([Ae(1.52,.43,.1,0,.002,.72),Ae(1.52,.43,.1,0,.002,-.72)]),l]],door:[[_t([Ae(.12,.12,2.3,-.3),Ae(.12,.12,2.3,.3),Ae(.72,.12,.14,0,0,-1.08),Ae(.72,.12,.14,0,0,1.08),Ae(.6,.12,.08)]),f],[Ae(.5,.05,2.1),c],[new mr(.075,12,8).translate(.3,.11,.35),o]],meatball:[[lR(.5),p],[new mr(.525,28,12,0,Math.PI*2,0,.95),m],[_t(M()),d]],sign:[[new Nr(1.62,.92,.1,2,.04).translate(0,.78,0),x],[_t([Ae(.05,7,.05,-.6,4.7),Ae(.05,7,.05,.6,4.7),Ae(1.7,.08,.16,0,1.27),Ae(1.7,.08,.16,0,.29)]),f],[_t([new At(.075,.09,.13,14).translate(-.74,1.37,0),new At(.075,.09,.13,14).translate(.74,1.37,0)]),_],[new nn(1.9,1.5).rotateX(-Math.PI/2).translate(0,.02,0),h]]},b=new ct({color:16767744,emissive:16761856,emissiveIntensity:.8,roughness:.5,transparent:!0,opacity:.5,depthWrite:!1,bumpMap:n,bumpScale:.1});return{ghostMaterial:b,make(T){const g=new Kt;for(const[S,I]of y[T]){const C=new Ke(S,I);C.castShadow=I!==c&&I!==h&&I!==d&&I!==u,C.receiveShadow=!0,g.add(C)}return g},pieces(T){return y[T]},ghost(T){return new Ke(y[T][0][0],b)}}}const Rf={side:.06,shelf:.06,back:.045,box:.22,door:.07,meatball:.5,sign:0},cR={side:[.8,2.7],shelf:[1.85,.8],back:[2,2.7],box:[1.95,2.4],door:[1.05,2.7],meatball:[1.15,1.15],sign:[0,0]};function fR(t){if(t.phase!=="running")return;const e=t.target(),n=-t.speed*.9;let i=e&&e.z>n?e.lane:t.lane;const r=t.signIn(i);r&&r.z>n&&(!e||r.z>e.z)&&(i=Math.abs(t.lane-r.lane)===1?t.lane:r.lane>0?r.lane-1:Math.min(wo-1,r.lane+1)),i!==t.lane&&t.shift(Math.sign(i-t.lane)),e&&e.lane===t.lane&&Math.abs(e.z)<Math.max(.25,t.speed*.012)&&t.grab()}const bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ll{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hR=new Gp(-1,1,1,-1,0,1);class dR extends an{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const pR=new dR;class Yp{constructor(e){this._mesh=new Ke(pR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sd extends ll{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ko.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cg extends ll{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class mR extends ll{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new He);this._width=i.width,this._height=i.height,n=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sd(bu),this.copyPass.material.blending=xs,this.timer=new uw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cg!==void 0&&(a instanceof Cg?i=!0:a instanceof mR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class vR extends ll{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ko.clone(jl.uniforms),this.material=new Fx({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new Yp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ep?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _R={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pa extends ll{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(s,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new yn(s,a,{type:Mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const c=new yn(s,a,{type:Mn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),a=Math.round(a/2)}const o=_R;this.highPassUniforms=Ko.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new He(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ko.clone(bu.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader,premultipliedAlpha:!0,blending:dr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new pr,this._fsQuad=new Yp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new He(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new rn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Pa.BlurDirectionX=new He(1,0);Pa.BlurDirectionY=new He(0,1);const Pg=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,xR=`
uniform sampler2D tScene;
varying vec2 vUv;
void main() { gl_FragColor = vec4(clamp(texture2D(tScene, vUv).rgb, vec3(0.0), vec3(24.0)), 1.0); }`,MR=`
uniform sampler2D tDiffuse;
uniform float uAlarm;
uniform float uWarm;
uniform float uTime;
varying vec2 vUv;
float speck(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  vec2 p = vUv - 0.5;
  float edge = smoothstep(0.1, 0.52, dot(p, p));
  float light = dot(c, vec3(0.299, 0.587, 0.114));
  // Cool shadows, warm lights, and a little more colour than the lamps give.
  c = mix(vec3(light), c, 1.1);
  c += mix(vec3(-0.008, 0.002, 0.018), vec3(0.016, 0.006, -0.012), smoothstep(0.15, 0.75, light));
  c *= 1.0 - 0.42 * edge;
  c = mix(c, vec3(0.95, 0.42, 0.06), uWarm * edge * 0.2);
  c = mix(c, vec3(0.72, 0.05, 0.03), uAlarm * edge * 0.6);
  c += (speck(vUv * 700.0 + uTime) - 0.5) * 0.014;
  gl_FragColor = vec4(c, 1.0);
}`;class SR{constructor(e,n,i){this.kit=e,this.scene=n,this.camera=i,this.target=null,this.composer=null,this.bloom=null,this.samples=-1,this.size=new He,this.drawn=new He,this.uniforms={tDiffuse:{value:null},uAlarm:{value:0},uWarm:{value:0},uTime:{value:0}},this.taken={tScene:{value:null}}}update(e,n,i){this.uniforms.uAlarm.value=n,this.uniforms.uWarm.value+=(i-this.uniforms.uWarm.value)*Math.min(1,e*3),this.kit.reducedMotion||(this.uniforms.uTime.value=(this.uniforms.uTime.value+e*7)%10)}render(e){if(this.kit.quality==="low"){this.release(),e.render(this.scene,this.camera);return}e.getDrawingBufferSize(this.size);const n=this.kit.quality==="high"?4:2;n!==this.samples&&this.release(),(!this.composer||!this.target)&&this.build(e,n),!(!this.composer||!this.target||!this.bloom)&&(this.size.equals(this.drawn)||(this.drawn.copy(this.size),this.target.setSize(this.size.x,this.size.y),this.composer.setSize(this.size.x,this.size.y),this.bloom.setSize(Math.ceil(this.size.x/2),Math.ceil(this.size.y/2))),e.setRenderTarget(this.target),e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(null),this.composer.render())}build(e,n){const{x:i,y:r}=this.size;this.samples=n,this.drawn.set(0,0),this.target=new yn(i,r,{type:Mn,samples:n}),this.taken.tScene.value=this.target.texture,this.composer=new gR(e,new yn(i,r,{type:Mn,depthBuffer:!1})),this.bloom=new Pa(new He(i/2,r/2),.3,.5,1),this.composer.addPass(new Sd(new rn({uniforms:this.taken,vertexShader:Pg,fragmentShader:xR,depthTest:!1,depthWrite:!1}))),this.composer.addPass(this.bloom),this.composer.addPass(new vR),this.composer.addPass(new Sd(new rn({uniforms:this.uniforms,vertexShader:Pg,fragmentShader:MR,depthTest:!1,depthWrite:!1})))}release(){var e;if(this.composer){for(const n of this.composer.passes)n.dispose();this.composer.dispose(),(e=this.target)==null||e.dispose(),this.composer=null,this.target=null,this.bloom=null,this.samples=-1}}}const Cf=1.05,Lg=48,yR=["side","shelf","back","box","door","meatball","sign"];class wR{constructor(e,n,i,r){this.kit=e,this.scene=n,this.parts=i,this.spare=new Map,this.live=new Map,this.loose=[],this.rolled=0,this.warming=4,this.unseen=[],this.spot=new ht,this.flat=new hi,this.place=new G,this.size=new G;const{geometry:s,material:a}=r.patch(1,1,.62);this.patches=new Cn(s,a,Lg),this.patches.frustumCulled=!1,this.patches.renderOrder=-1,this.patches.count=0,n.add(this.patches)}warm(){if(this.warming!==0){if(this.warming-=1,this.unseen.length===0)for(const e of yR){const n=this.borrow(e);n.position.set(0,-4,-6),this.unseen.push({kind:e,group:n})}if(!(this.warming>0)){for(const e of this.unseen)this.giveBack(e.kind,e.group);this.unseen.length=0}}}sync(e,n){this.rolled+=n;const i=new Set;let r=0;for(const s of e){i.add(s.id);let a=this.live.get(s.id);a||(a={kind:s.kind,group:this.borrow(s.kind)},this.live.set(s.id,a));const{group:o}=a,l=s.z>Qo+6&&s.age<.3?Math.pow(1-s.age/.3,2)*2.6:0,u=Math.sin(s.id*12.9898)*.07,f=Math.max(0,s.z-Jo-.1),d=f*f*.7;if(s.kind==="meatball"){const c=Math.abs(Math.sin(this.rolled*.9))*.45;o.position.set(Br(s.lane)+Math.sin(this.rolled*.5)*.14,Rf.meatball+c+l-d,s.z),o.rotation.set(this.rolled*1.6,0,0)}else if(s.kind==="sign"){const c=Math.max(0,Math.min(1,(Qo+11-s.z)/8)),p=Math.max(0,s.z-qs),m=c*c*4+p*p*1.5+p*.9,x=this.kit.reducedMotion?0:Math.sin(this.rolled*.45+s.id)*.06;o.position.set(Br(s.lane),0,s.z),o.rotation.set(0,0,0),o.children.forEach((_,h)=>{h<3?(_.position.y=m,_.rotation.x=x):_.visible=p===0&&c<1})}else{const c=this.kit.reducedMotion||n===0?0:Math.abs(Math.sin(this.rolled*2.6+s.id*1.7))*Math.min(.022,n*.09);o.position.set(Br(s.lane),Rf[s.kind]+l-d+c,s.z),o.rotation.set(Math.min(1.3,f*.75),u,0)}if(o.scale.setScalar(Math.max(.01,Math.min(1,(2.3-f)*1.4))),s.kind!=="sign"&&f===0&&r<Lg){const[c,p]=cR[s.kind],x=1/(1+(o.position.y-Rf[s.kind])*1.6);this.patches.setMatrixAt(r,this.spot.compose(this.place.set(o.position.x,.013,s.z),this.flat,this.size.set(c*x,1,p*x))),r+=1}}this.patches.count=r,this.patches.instanceMatrix.needsUpdate=!0;for(const[s,a]of this.live)i.has(s)||(this.live.delete(s),this.giveBack(a.kind,a.group))}at(e){const n=this.live.get(e.id);return n?n.group.position.clone():new G(Br(e.lane),.1,e.z)}scatter(e){const n=this.kit.reducedMotion;for(const[i,{kind:r,group:s}]of this.live){const a=Math.max(.35,1-Math.abs(s.position.z-e.z)/22),o=i===e.id?1.5:a;this.loose.push({kind:r,group:s,age:0,speed:new G((s.position.x*.9+(Math.random()-.5)*3)*o,(n?2:5+Math.random()*4)*o,(Math.random()-.7)*4*o),spin:new G(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(n?1:12*o)})}this.live.clear()}update(e){for(const n of this.loose)n.age+=e,n.speed.y-=21*e,n.group.position.addScaledVector(n.speed,e),n.group.rotation.x+=n.spin.x*e,n.group.rotation.y+=n.spin.y*e,n.group.rotation.z+=n.spin.z*e,n.group.position.y<.15&&n.speed.y<0&&(n.group.position.y=.15,n.speed.y*=-.35,n.spin.multiplyScalar(.5)),n.group.scale.setScalar(Math.max(.01,Math.min(1,(Cf-n.age)*4)));for(const n of this.loose)n.age>=Cf&&this.giveBack(n.kind,n.group);this.loose=this.loose.filter(n=>n.age<Cf)}clear(){for(const[,e]of this.live)this.giveBack(e.kind,e.group);this.live.clear();for(const e of this.loose)this.giveBack(e.kind,e.group);this.loose=[]}borrow(e){var i;const n=((i=this.spare.get(e))==null?void 0:i.pop())??this.parts.make(e);return n.visible=!0,n.scale.setScalar(1),n.parent||this.scene.add(n),n}giveBack(e,n){n.visible=!1;const i=this.spare.get(e);i?i.push(n):this.spare.set(e,[n])}}const ls=t=>Math.floor(Math.random()*t);class ER{constructor(e){this.events=e,this.phase="running",this.riders=[],this.lane=1,this.built=0,this.meatballs=0,this.score=0,this.jams=0,this.parts=0,this.lateGrabs=0,this.topWorth=1,this.heat=0,this.step=0,this.moved=0,this.flow=0,this.time=0,this.lastJam={kind:"box",cause:"wrong",need:"side"},this.shiftRules=_g(void 0),this.nextId=1,this.timer=0,this.busy=0,this.tailZ=0,this.planStep=0,this.planBuilt=0,this.restedLast=!0,this.lastLane=1,this.untilMeatball=9,this.untilSign=3,this.between=!1,this.stepped=9,this.leftLane=1}get need(){return Ri[this.step]}get speed(){return xg(this.shiftRules,this.built)}get reach(){return xb(this.shiftRules,this.speed)}get mostHeat(){return(this.shiftRules.mostWorth-this.shiftRules.worth)*Jl}get worth(){return this.shiftRules.worth+Math.floor(this.heat/Jl)}get streak(){return this.atMost?1:this.heat%Jl/Jl}get health(){return Math.max(0,1-this.jams/Ca)}get progress(){return Mb(this.built)}get atMost(){return this.heat>=this.mostHeat}get warmth(){return this.heat/this.mostHeat}get jamLeft(){return this.phase==="jammed"?this.timer/vg:0}start(e,n=3.1){this.shiftRules=_g(e),this.phase="running",this.lane=1,this.built=0,this.meatballs=0,this.score=0,this.jams=0,this.parts=0,this.lateGrabs=0,this.heat=0,this.topWorth=this.worth,this.step=0,this.time=0,this.busy=0,this.timer=0,this.untilMeatball=8+ls(4),this.untilSign=2+ls(2),this.stepped=9,this.leftLane=1,this.lastLane=1,this.flow=this.speed,this.fill(n)}shift(e){const n=Math.max(0,Math.min(wo-1,this.lane+e));return n===this.lane?!1:(this.leftLane=this.lane,this.stepped=0,this.lane=n,!0)}under(){let e=null,n=this.reach;for(const i of this.riders){if(i.kind==="sign")continue;const r=Math.abs(i.z-Tr);i.lane===this.lane&&r<=n&&(e=i,n=r)}return e}isLate(e){return e.z-Tr>=this.reach*xd}grab(){if(this.phase!=="running"||this.busy>0)return;const e=this.under();if(!e){this.busy=db,this.events.whiff();return}if(this.busy=pb,e.kind==="meatball")this.remove(e),this.meatballs+=1,this.score+=this.worth,this.events.meatball(e,this.worth);else if(e.kind===this.need){this.remove(e),this.parts+=1;const n=this.isLate(e),i=this.worth;n&&(this.lateGrabs+=1),this.heat=Math.max(0,Math.min(this.mostHeat,this.heat+(n?1:-.25))),this.topWorth=Math.max(this.topWorth,this.worth),this.events.grabbed(e,this.step,n?"late":"safe"),this.worth>i&&this.events.raised(this.worth),this.step+=1,this.step>=Ri.length&&(this.step=0,this.built+=1,this.score+=this.worth,this.events.built(this.built,this.worth))}else e.kind!=="sign"&&this.jam(e,e.kind,"wrong")}update(e){if(this.time+=e,this.busy=Math.max(0,this.busy-e),this.stepped+=e,this.phase==="jammed"||this.phase==="failing"){if(this.flow=Math.max(0,this.flow-e*60),this.moved=0,this.timer-=e,this.timer>0)return;if(this.phase==="failing"){this.phase="over",this.events.failed();return}this.phase="running",this.fill(1.9),this.events.restarted();return}if(this.phase==="over"){this.moved=0,this.flow=0;return}this.flow+=(this.speed-this.flow)*Math.min(1,e*7),this.moved=this.flow*e,this.tailZ+=this.moved;for(const i of this.riders)i.z+=this.moved,i.age+=e;this.extend();const n=this.reach;for(const i of this.riders)if(i.kind==="sign"){const r=i.z-this.moved;if(i.lane===this.lane&&i.z>Tr-qs&&r<Tr+qs){this.jam(i,"box","sign");return}r<Tr+qs&&i.z>=Tr+qs&&this.events.dodged(i,this.leftLane===i.lane&&this.stepped<.3)}else if(i.wanted&&i.kind!=="meatball"&&i.z>Tr+n){this.jam(i,i.kind,"missed");return}this.riders=this.riders.filter(i=>i.z<Jo+2.3)}signIn(e){let n=null;for(const i of this.riders)i.kind==="sign"&&i.lane===e&&i.z<Tr+qs&&(!n||i.z>n.z)&&(n=i);return n}target(){let e=null;for(const n of this.riders)(n.wanted||n.kind==="meatball")&&n.z<1&&(!e||n.z>e.z)&&(e=n);return e}remove(e){this.riders=this.riders.filter(n=>n!==e)}jam(e,n,i){this.jams+=1,this.heat=0,this.lastJam={kind:n,cause:i,need:this.need};const r=this.jams>=Ca;this.phase=r?"failing":"jammed",this.timer=r?hb:vg,this.moved=0,this.events.jammed(e,i,this.need),this.riders=[]}fill(e){this.riders=[],this.planStep=this.step,this.planBuilt=this.built,this.restedLast=!0,this.between=!0,this.flow=this.speed,this.tailZ=Math.max(Qo,-this.speed*e),this.row(this.tailZ),this.extend()}extend(){for(;;){const e=this.tailZ-Af(this.planBuilt);if(e<Qo)return;this.tailZ=e,this.row(e)}}add(e,n,i,r){this.riders.push({id:this.nextId,kind:e,lane:n,z:i,age:0,wanted:r}),this.nextId+=1}row(e){const n=this.planBuilt,i=Ri[this.planStep],r=["box","side","shelf","back"],s=n>=this.shiftRules.doorsFrom;s&&r.push("door"),s&&i==="side"&&r.push("door","door");const a=r.filter(p=>p!==i),o=()=>a[ls(a.length)],l=n>0&&!this.restedLast&&Math.random()<Math.min(.24,.08+n*.02);this.restedLast=l;const u=[0,1,2].sort(()=>Math.random()-.5);!l&&u[0]===this.lastLane&&Math.random()<.7&&u.reverse();const f=n===0?this.planStep<2?0:1:Math.random()<this.shiftRules.crowd+n*.07?2:1;let d=0;l||(n>=this.shiftRules.signsFrom&&!this.between&&this.hang(this.lastLane,u[0],e),this.add(i,u[0],e,!0),this.lastLane=u[0],d=1);const c=Math.min(wo,l?1+ls(2):d+f);for(let p=d;p<c;p+=1)this.add(o(),u[p],e,!1);l||(this.planStep+=1,this.planStep>=Ri.length&&(this.planStep=0,this.planBuilt+=1)),this.between=!1,this.untilMeatball-=1,this.untilMeatball<=0&&(this.untilMeatball=13+ls(9),this.add("meatball",ls(wo),e-Af(this.planBuilt)/2,!1),this.between=!0)}hang(e,n,i){if(this.untilSign-=1,this.untilSign>0)return;const r=Af(this.planBuilt),s=r/xg(this.shiftRules,this.planBuilt)>.8,a=Math.abs(e-n);a===0&&!s||(this.untilSign=3+ls(Math.max(2,6-Math.floor(this.planBuilt/5))),this.add("sign",a===1||a===2&&s?Math.random()<.5?e:n:e,i+r/2,!1))}}const Ig=.5,TR=.28,AR=.24,bR=.15,RR=.2,CR=.15,Pf=.45,PR=250;class LR{constructor(){this.pushed=0,this.repeat=0,this.flick=0,this.rest=0,this.settle=Pf,this.seen=0}reset(){this.pushed=0,this.repeat=0,this.flick=0,this.rest=0,this.settle=Pf}step(e,n){const i=performance.now();this.seen>0&&i-this.seen>PR&&(this.settle=Pf),this.seen=i,this.settle=Math.max(0,this.settle-e);const r=n.move.x,s=r>Ig?1:r<-Ig?-1:0;if(s!==0&&s!==this.pushed)return this.pushed=s,this.repeat=AR,s;if(s===0&&Math.abs(r)<TR&&(this.pushed=0),s!==0&&(this.repeat-=e,this.repeat<=0))return this.repeat=bR,s;if(this.flick=this.flick*Math.max(0,1-e*5)+(this.settle>0?0:n.look.x),this.rest=Math.max(0,this.rest-e),this.rest>0)return this.flick=0,0;if(Math.abs(this.flick)>=RR){this.rest=CR;const a=Math.sign(this.flick);return this.flick=0,a}return 0}grab(e){return e.pressed("primary")||e.pressed("jump")||e.pressed("use")}}function IR(t){const e=Yb(t),n=Rg(t,"#8a8a8a","#2c2c2c",!1),i=Zb(t),r=Qb(t);r.repeat.set(5,5);const s=Jb(t);s.repeat.set(3,4);const a=Kb(t),o=(d,c,p,m)=>new ct({map:Rg(t,d,c),roughness:p,bumpMap:n,bumpScale:m}),l=new Map,u=new Map,f=oR(t);return{grain:e,birch:o("#e3b86c","#8a5a1f",.52,1.2),white:o("#f1efe8","#cbc8bd",.36,.5),walnut:o("#6d4630","#2c170d",.7,1.8),kraft:new ct({map:Vb(t),roughness:.88,bumpMap:a,bumpScale:1.6}),steel:new ct({color:10924476,roughness:.3,metalness:.85,bumpMap:i,bumpScale:.35}),rubber:new ct({color:2040616,roughness:.92,bumpMap:r,bumpScale:1.2}),plate:new ct({color:5990517,roughness:.46,metalness:.55,bumpMap:s,bumpScale:2.2}),cloth:new ct({color:16777215,vertexColors:!0,roughness:.82,bumpMap:r,bumpScale:.9}),enamel:new ct({color:16777215,vertexColors:!0,roughness:.4,metalness:.12,bumpMap:e,bumpScale:.25}),paint:(d,c=.45,p=.1)=>new ct({color:d,roughness:c,metalness:p,bumpMap:e,bumpScale:.3}),many(d){const c=l.get(d)??d.clone();return l.set(d,c),c},patch(d,c,p=.6){let m=u.get(p);m||(m=new pr({map:f,color:264205,transparent:!0,opacity:p,depthWrite:!1}),u.set(p,m));const x=new Ke(new nn(d,c).rotateX(-Math.PI/2),m);return x.renderOrder=-1,x}}}const DR=2827811,Dg=14212578;function yd(t,e,n=!0){const i=new Kt,r=(c,p)=>{const m=new Ke(c,t.cloth);m.castShadow=n,m.receiveShadow=n,p.add(m)},s=(c,p,m,x)=>{const _=new Kt;return _.position.set(c,p,m),x.add(_),_},a=[],o=[];for(const c of[-1,1]){const p=s(c*.15,.88,0,i);r(ds([[Oi(.145,.26,0,-.2,0),e.trousers]]),p);const m=s(0,-.42,0,p);r(ds([[Oi(.12,.24,0,-.16,0),e.trousers],[Ae(.2,.13,.36,0,-.38,-.06),DR],[Ae(.22,.05,.38,0,-.44,-.06),15262420]]),m),a.push(p),o.push(m)}const l=s(0,.88,0,i);r(ds([[Oi(.28,.42,0,.44,0),e.shirt],[Oi(.295,.06,0,.12,0),e.trousers],[Ae(.44,.4,.08,0,.36,-.25),e.trousers],[Ae(.24,.16,.03,0,.42,-.3),e.shirt],[Ae(.07,.62,.03).rotateZ(.42).translate(0,.52,.285),e.trousers],[Ae(.07,.62,.03).rotateZ(-.42).translate(0,.52,.283),e.trousers],[Ae(.16,.14,.04,.13,.13,.285),16248],[Ae(.07,.1,.05,.13,.19,.3),14826282],[Ae(.5,.05,.5,0,0,0),3811868]]),l);const u=s(0,.92,0,l);r(ds([[Oi(.09,.08,0,0,0),e.skin],[Ar(.225,0,.24,0,20),e.skin],[Ar(.05,0,.22,-.225,10),e.skin],[Ar(.05,-.22,.23,0,8),e.skin],[Ar(.05,.22,.23,0,8),e.skin],[Ar(.03,-.085,.28,-.2,8),1841688],[Ar(.03,.085,.28,-.2,8),1841688],[new sl(.07,.014,6,12,Math.PI).rotateZ(Math.PI).translate(0,.17,-.205),8006688],[new mr(.24,18,12,0,Math.PI*2,0,Math.PI*.62).rotateX(.55).translate(0,.235,.012),e.hair],[Oi(.06,.16,0,.12,.27),e.hair],[new mr(.255,20,10,0,Math.PI*2,0,Math.PI*.46).translate(0,.27,0),e.cap],[new At(.2,.22,.035,18,1,!1,Math.PI*.5,Math.PI).translate(0,.3,-.16),e.cap],[Ar(.03,0,.525,0,8),16767744],[Ae(.18,.09,.02,0,.36,-.245),16767744]]),u);const f=[],d=[];for(const c of[-1,1]){const p=s(c*.345,.72,0,l);r(ds([[Oi(.1,.22,0,-.14,0),e.shirt],[Oi(.105,.02,0,-.27,0),e.trousers]]),p);const m=s(0,-.32,0,p);r(ds([[Oi(.072,.2,0,-.13,0),e.skin],[Ar(.1,0,-.32,0,10),Dg],[Oi(.03,.05,c*-.08,-.32,-.02),Dg]]),m),f.push(p),d.push(m)}return{root:i,pose(c){const p=Math.sin(c.stride)*c.going;for(let x=0;x<2;x+=1){const _=x===0?-1:1,h=p*_,v=Math.max(0,Math.cos(c.stride)*_)*c.going;a[x].rotation.set(c.side?v*.55:h*.65+v*.2,0,c.side?h*.38+_*.04:_*.03),o[x].rotation.x=-v*(c.side?1.1:.8)-c.cheer*.3;const M=c.hold*.95+c.reach*.75+(1-c.hold)*-h*.55,y=c.cheer*1.75+c.dismay*1.45;f[x].rotation.set(M+y,0,_*(.1+c.cheer*.35+c.dismay*.45)),d[x].rotation.x=Math.max(.05,.45*c.hold-c.reach*.35-c.cheer*.35)+c.dismay*1.35,d[x].rotation.z=-_*c.dismay*.5}const m=Math.abs(Math.sin(c.cheer*Math.PI*1.5))*.24*c.cheer;i.position.y=m,l.position.y=.88+c.breath*.022-Math.abs(p)*.02-c.dismay*.05,l.rotation.x=-.12*c.hold-c.reach*.26-c.dismay*.1+c.cheer*.12,u.rotation.set(-c.reach*.12-c.dismay*.35+c.cheer*.25,c.look,c.breath*.02)}}}const Ng=-.9,Ug=9,Fg=-46,Og=()=>({stride:0,going:0,side:!1,hold:0,reach:0,cheer:0,dismay:0,look:0,breath:0});function NR(t,e,n){const i=new Kt;e.add(i);const r=(A,U,L=i)=>{const P=new Ke(A,U);return P.castShadow=!0,P.receiveShadow=!0,L.add(P),P},s=15769616,a=2304046;r(ds([[Ae(1.05,.42,1.5,0,.5,.1),s],[Ae(1,.5,.55,0,.92,.72),s],[Ae(.9,.1,.4,0,1.2,.72),a],[Ae(.62,.12,.5,0,.78,.2),a],[Ae(.62,.46,.1,0,1.05,.46),a],[Ae(.9,.5,.12,0,.9,-.6),s],[Ae(1.08,.08,.3,0,.42,.7),22691],[Ae(.07,1.25,.07,-.46,1.6,.6),a],[Ae(.07,1.25,.07,.46,1.6,.6),a],[Ae(.07,1.4,.07,-.46,1.5,-.56),a],[Ae(.07,1.4,.07,.46,1.5,-.56),a],[Ae(1,.06,1.3,0,2.22,.02),a]]),n.enamel),r(_t([Ae(.1,2.3,.12,-.34,1.3,-.78),Ae(.1,2.3,.12,.34,1.3,-.78),Ae(.78,.1,.12,0,2.4,-.78),new sl(.17,.025,8,18).rotateX(-.7).translate(0,1.2,-.36)]),n.steel);const o=[-.45,.62].map(A=>{const U=r(_t([-.5,.5].flatMap(L=>[new At(.27,.27,.2,18).rotateZ(Math.PI/2).translate(L,0,0),Ae(.22,.3,.05,L,0,0)])),n.rubber);return U.position.set(0,.27,A),U}),l=new Kt;i.add(l),r(_t([Ae(.12,.05,1.1,-.26,.05,-1.4),Ae(.12,.05,1.1,.26,.05,-1.4),Ae(.8,.5,.06,0,.3,-.88)]),n.steel,l),r(_t([Ae(1.2,.05,1.1,0,.12,-1.5),Ae(1.2,.05,1.1,0,.24,-1.5),Ae(.12,.1,1.1,-.5,.18,-1.5),Ae(.12,.1,1.1,.5,.18,-1.5)]),n.birch,l),r(_t([Ae(1.1,.32,1,0,.43,-1.5),Ae(1.02,.32,.96,.03,.75,-1.5),Ae(1.08,.32,.98,-.02,1.07,-1.5)]),n.kraft,l);const u=new ct({color:16751130,emissive:16747024,emissiveIntensity:1,roughness:.3,bumpMap:n.grain,bumpScale:.1}),f=new Ke(new At(.09,.1,.16,14).translate(0,2.33,.4),u),d=new ct({color:16777215,emissive:16773324,emissiveIntensity:3,roughness:.2,bumpMap:n.grain,bumpScale:.1}),c=new Ke(_t([Ae(.16,.12,.06,-.38,2.12,-.64),Ae(.16,.12,.06,.38,2.12,-.64)]),d);i.add(f,c);const p=n.patch(2.2,3.6,.7);p.position.set(0,.012,-.2),i.add(p);const m=yd(n,{shirt:16767744,trousers:22691,cap:22691,skin:9067068,hair:1774866},!1);m.root.scale.setScalar(.72);const x=new Kt;x.position.set(0,.32,.22),x.add(m.root),i.add(x);const _=Og();_.hold=.75;const h=yd(n,{shirt:16767744,trousers:22691,cap:16767744,skin:14723973,hair:10111516});e.add(h.root);const v=new Kt;v.position.set(-6.55,Ng,-9),e.add(v),v.add(h.root);const M=n.patch(1.1,1,.55);M.position.y=.012,v.add(M);const y=new Ke(Ae(.34,.03,.44),n.white);y.position.set(-.05,1.32,-.62),y.rotation.x=.7,h.root.add(y);const b=Og();let T=0,g=-1,S=-14,I=0,C=0,F=0,k=0,X=-9,N=-1,q=0,J=1.5;return{get nearness(){return k},update(A){T+=A;const U=t.reducedMotion;C>0?(C-=A,I=0,C<=0&&(g=-g)):(I+=(4.2-I)*Math.min(1,A*1.2),S+=g*I*A,(S>Ug||S<Fg)&&(C=2.5+Math.random()*4,S=Math.max(Fg,Math.min(Ug,S)))),F=g<0?0:Math.PI,i.position.set(-4.85,Ng+(U?0:Math.sin(T*21)*.008*Math.min(1,I)),S),i.rotation.y=F;for(const D of o)D.rotation.x-=I*A/.27;l.position.y=.16+Math.sin(T*.35)*.1,u.emissiveIntensity=U?1.4:.5+3.6*Math.pow(Math.max(0,Math.sin(T*6)),3),k=C>0?0:Math.max(0,1-Math.abs(S-2)/24)*Math.min(1,I/3),_.look=Math.sin(T*.9)*.45,_.breath=Math.sin(T*3),m.pose(_),J-=A;const L=J>0?0:1;J<-3.2&&(J=1.8+Math.random()*2,X<-22?N=1:X>-3?N=-1:Math.random()<.3&&(N=-N)),b.going+=(L-b.going)*Math.min(1,A*6),X+=N*1.35*b.going*A;const P=L===0?Math.PI/2:N<0?0:Math.PI;q+=(P-q)*Math.min(1,A*5),v.position.z=X,v.rotation.y=q,b.stride+=A*6.4*b.going,b.hold=.85,b.look=L===0?Math.sin(T*1.4)*.5:0,b.breath=Math.sin(T*2.2),h.pose(b)}}}const Pr=(t,e,n)=>new hi().setFromEuler(new fi(t,e,n)),To=[{at:new G(-.8,ai.w/2+.03,0),turn:Pr(0,0,Math.PI/2)},{at:new G(sr.w/2+ai.t/2,ai.w/2+.03,0),turn:Pr(0,0,Math.PI/2)},{at:new G(0,sr.l/2+.04,-2.3/2+.08),turn:Pr(Math.PI/2,0,0)},{at:new G(0,sr.l/2+.04,0),turn:Pr(Math.PI/2,0,0)},{at:new G(0,sr.l/2+.04,ai.l/2-.08),turn:Pr(Math.PI/2,0,0)},{at:new G(0,ai.w+.03+Si.t/2,0),turn:Pr(0,0,0)}],$s=8,us=18,eu=[12861743,2912174,15250467,4160086,15525590,8011619,14254138,2376284];class UR{constructor(e,n,i,r){this.frames=[],this.stands=[],this.gone=new ht().makeScale(0,0,0),this.scratch=new ht,this.size=new G,this.tint=new Be;for(const a of["side","shelf","back"]){const o=Ri.flatMap((l,u)=>l===a?[u]:[]);for(const[l,u]of r.pieces(a)){const f=new Cn(l,i.many(u),$s*o.length);f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,n.add(f),this.frames.push({mesh:f,steps:o})}}const s=new ct({map:rR(e),roughness:.62,bumpMap:i.grain,bumpScale:.4});this.books=new Cn(new Ft(1,1,1),s,$s*us),this.books.receiveShadow=!0,this.books.frustumCulled=!1;for(let a=0;a<$s*us;a+=1)this.books.setColorAt(a,this.tint.setHex(eu[a%eu.length]));n.add(this.books);for(let a=0;a<$s;a+=1)this.stands.push({age:0,root:new ht,books:[],busy:!1});this.clear()}clear(){for(let e=0;e<$s;e+=1)this.vacate(e)}vacate(e){this.stands[e].busy=!1;for(const{mesh:n,steps:i}of this.frames){for(let r=0;r<i.length;r+=1)n.setMatrixAt(e*i.length+r,this.gone);n.instanceMatrix.needsUpdate=!0}for(let n=0;n<us;n+=1)this.books.setMatrixAt(e*us+n,this.gone);this.books.instanceMatrix.needsUpdate=!0}land(e,n){const i=this.stands[e];i.root.copy(n),i.age=0,i.busy=!0,i.books=this.fill(),this.size.set(1,1,1);for(const{mesh:r,steps:s}of this.frames)s.forEach((a,o)=>{this.scratch.compose(To[a].at,To[a].turn,this.size).premultiply(n),r.setMatrixAt(e*s.length+o,this.scratch)}),r.instanceMatrix.needsUpdate=!0;for(let r=0;r<us;r+=1)this.books.setColorAt(e*us+r,this.tint.setHex(eu[Math.floor(Math.random()*eu.length)]));this.books.instanceColor&&(this.books.instanceColor.needsUpdate=!0)}update(e){let n=!1;this.stands.forEach((i,r)=>{!i.busy||i.age>1.6||(i.age+=e,n=!0,i.books.forEach((s,a)=>{const o=Math.max(0,Math.min(1,(i.age-.1-s.delay)/.2)),l=o<=0?0:o>=1?1:1+Math.sin(o*Math.PI)*.35-(1-o)*(1-o);this.size.copy(s.size).multiplyScalar(Math.max(0,l)),this.scratch.compose(s.at,s.turn,this.size).premultiply(i.root),this.books.setMatrixAt(r*us+a,this.scratch)}))}),n&&(this.books.instanceMatrix.needsUpdate=!0)}fill(){const e=[];for(const n of[-2.3/2+.14,.05]){let i=-.7;const r=6+Math.floor(Math.random()*4);for(let s=0;s<r;s+=1){const a=.09+Math.random()*.08,o=.52+Math.random()*.34,l=s===r-1;if(i+a>sr.w/2-.12)break;e.push({at:new G(i+a/2+(l?.09:0),.25,n+o/2),turn:Pr(Math.PI/2,0,0).premultiply(Pr(0,l?.2:0,0)),size:new G(a,o,.36),delay:e.length*.045}),i+=a+.008}}return e}}const tu=.66,kg=.2,FR=4;function OR(t,e,n,i,r){const{steel:s,rubber:a}=n,o=n.paint(22691,.38,.15),l=n.grain,u=new ct({color:16767744,emissive:16762880,emissiveIntensity:.35,roughness:.35,bumpMap:l,bumpScale:.2}),f=new UR(t,e,n,i),d=new Kt;d.position.set(Br(1),0,Eo),e.add(d);const c=(fe,De,B,ft,Je,st=d)=>{const ne=new Ke(fe,De);return ne.position.set(B,ft,Je),ne.castShadow=!0,ne.receiveShadow=!0,st.add(ne),ne},p=c(new Ft(1.98,.1,2.7),n.plate,0,-.07,0);p.castShadow=!0,c(_t([Ae(2.08,.14,.1,0,-.07,1.36),Ae(2.08,.14,.1,0,-.07,-1.36),Ae(.06,.12,2.7,-1.01,-.07),Ae(.06,.12,2.7,1.01,-.07)]),o,0,0,0),c(_t([new At(.035,.035,.9,10).translate(-1.09,.32,.62),new At(.035,.035,.9,10).translate(-1.09,.32,-.1),new At(.04,.04,.86,10).rotateX(Math.PI/2).translate(-1.09,.76,.26),...[-.85,.85].flatMap(fe=>[-1.1,1.1].map(De=>Ae(.1,.5,.1,fe,-.36,De)))]),s,0,0,0);const m=_t([new At(.2,.2,.12,20).rotateZ(Math.PI/2),Ae(.14,.22,.05),Ae(.14,.05,.22)]),x=[];for(const fe of[-.85,.85])for(const De of[-1.1,1.1])x.push(c(m,a,fe,-.7,De));const _=n.patch(3,3.8,.75);_.position.y=-.888,d.add(_);const h=new Kt;d.add(h);const v=Eo-1.2;for(const fe of[-.98,.98])c(new Ft(.07,.07,v-1.2),s,fe,tu,-3.5/2,h);for(const fe of[-.98,.98])c(new Ft(.07,.74,.07),s,fe,tu-.34,-1.25,h);const M=new Kt;M.position.set(0,tu,-Eo),h.add(M);for(const fe of[-1.2,1.2])c(new Ft(2.04,.1,.1),u,0,0,fe,M);for(const fe of[-.98,.98])c(new Ft(.1,.1,2.5),u,fe,0,0,M);const y=[-.8,.8].flatMap(fe=>[-1,1].map(De=>[fe,De]));c(_t(y.flatMap(([fe,De])=>[new At(.03,.03,.26,10).translate(fe,-.08,De),Ae(.24,.05,.06,fe+Math.sign(fe)*.1,.02,De)])),s,0,0,0,M),c(_t(y.map(([fe,De])=>new At(.05,.12,.09,14).translate(fe,-.24,De))),a,0,0,0,M);const b=new ct({color:16767744,emissive:16767744,emissiveIntensity:.25,transparent:!0,opacity:.2,depthWrite:!1,roughness:.9,bumpMap:l,bumpScale:.4}),T=new Ke(new nn(6.4,2).rotateX(-Math.PI/2),b);T.position.y=.012,e.add(T);const g=Xp(t,"#ff7a1a","#7a2a00");g.repeat.set(9,1);const S=new ct({map:g,emissive:16734720,emissiveIntensity:.35,transparent:!0,opacity:.6,depthWrite:!1,roughness:.7,bumpMap:l,bumpScale:.4}),I=new Ke(new nn(6.4,1).rotateX(-Math.PI/2),S);I.position.y=.014,e.add(I);const C=new nn(1.94,13).rotateX(-Math.PI/2).translate(0,0,-6.5),F=[],k=C.getAttribute("position");for(let fe=0;fe<k.count;fe+=1){const De=1+k.getZ(fe)/13;F.push(De,De,De)}C.setAttribute("color",new St(F,3));const X=new pr({color:4161472,vertexColors:!0,transparent:!0,opacity:.3,blending:dr,depthWrite:!1}),N=new Ke(C,X);N.position.y=.01,e.add(N);const q=new Ke(new nn(6.4,.1).rotateX(-Math.PI/2),new ct({color:16767744,emissive:16764928,emissiveIntensity:1.7,roughness:.6,bumpMap:l,bumpScale:.2}));q.position.y=.016,e.add(q);const J=yd(n,{shirt:16767744,trousers:22691,cap:22691,skin:13208162,hair:5911064}),A=new Kt;A.position.set(-1.5,-.9,.35),A.add(J.root),d.add(A);const U=n.patch(1.2,1.1,.6);U.position.set(-1.5,-.886,.35),d.add(U);const L={stride:0,going:0,side:!0,hold:1,reach:0,cheer:0,dismay:0,look:0,breath:0},P=()=>{const fe=new Kt;fe.rotation.order="YXZ",fe.visible=!1;const De=Ri.map(B=>{const ft=i.make(B);return ft.visible=!1,fe.add(ft),{group:ft,from:new G,fromTurn:new hi,t:1}});return{root:fe,pieces:De}},D=[];for(let fe=0;fe<FR;fe+=1)D.push(P());let V=0,pe=0,j=[];const ce=()=>{const fe=D[V];d.add(fe.root),fe.root.visible=!0,fe.root.position.set(0,0,0),fe.root.rotation.set(0,0,0),fe.root.scale.setScalar(1);for(const De of fe.pieces)De.group.visible=!1,De.t=1},he=Ri.map((fe,De)=>{const B=i.ghost(fe);return B.position.copy(To[De].at),B.quaternion.copy(To[De].turn),B.visible=!1,d.add(B),B});let ue=0,K=0,me=0,Ge=0,Le=0,Ve=1;const qe=new Be(16762880),We=new Be(16730624),rt=new Be(16767744),mt=new Be(16734728);let $e=0,nt=0,Rt=0;const xt=new G,Bt=fe=>{fe.made.root.position.copy(fe.to),fe.made.root.rotation.set(-Math.PI/2,-.75,0),fe.made.root.updateMatrixWorld(!0),f.land(fe.place,fe.made.root.matrixWorld),fe.made.root.visible=!1,r(fe.to)};return ce(),{position:d.position,reset(){j=[],pe=0,V=0,K=0,me=0,Ge=0,Ve=1,nt=0,Rt=0,f.clear();for(const fe of D)fe.root.visible=!1;d.position.x=Br(1),ce()},take(fe,De){const B=D[V].pieces[fe];B.group.visible=!0,B.from.copy(De).sub(d.position),B.fromTurn.identity(),B.t=0,B.group.position.copy(B.from),K=1},finish(){const fe=D[V],De=d.position.clone();e.add(fe.root),fe.root.position.copy(De);const B=pe%$s;f.vacate(B),j.push({made:fe,place:B,t:-kg*1.1,from:De,to:new G(5.35,-.9+ai.l/2+.02,-1.2-B*2.4)}),pe+=1,V=(V+1)%D.length;for(const ft of j)ft.made===D[V]&&(Bt(ft),ft.t=1);j=j.filter(ft=>ft.t<1),nt=1,ce()},snatch(){K=1},jolt(){me=1,nt=0},bump(fe){Ge=fe},update(fe,De){ue+=fe,Ge*=Math.max(0,1-fe*12);const B=Br(De.lane)+Ge*.3;De.lane!==Ve&&(Ve=De.lane,Le=1),Le=Math.max(0,Le-fe*4);const ft=d.position.x;d.position.x+=(B-ft)*(1-Math.exp(-fe*22));const Je=(d.position.x-ft)/Math.max(fe,.001);$e+=(Math.max(-.16,Math.min(.16,-Je*.012))-$e)*Math.min(1,fe*14),A.rotation.z=$e;for(const R of x)R.rotation.x-=Je*fe*.6;K=Math.max(0,K-fe*6.5),me=Math.max(0,me-fe*1.6);const st=K>.75?(1-K)*4:K/.75;M.position.y=tu-st*.5,M.rotation.z=me*Math.sin(ue*50)*(t.reducedMotion?0:.06);const ne=De.aim!=="nothing"&&!De.stopped,Pe=De.aim==="late"&&!De.stopped;u.emissive.copy(Pe?We:qe),u.color.copy(Pe?mt:rt),u.emissiveIntensity=Pe?2.6:ne?1.1:.3+De.heat*.35,M.scale.setScalar(Pe?1.06:1),b.opacity=ne?.26:.14,T.scale.z=De.reach,S.opacity=Pe?1:.78,S.emissiveIntensity=Pe?1.6:.3+De.heat*.4,I.scale.z=De.reach*(1-xd),I.position.z=De.reach*(1+xd)/2,N.position.x=d.position.x,X.opacity=De.stopped?.08:.3+Le*.5,nt=Math.max(0,nt-fe*1.7),Rt+=((De.stopped?1:0)-Rt)*Math.min(1,fe*9),L.stride+=Math.min(Math.abs(Je),14)*fe*2.4,L.going+=((Math.abs(Je)>.6?1:0)-L.going)*Math.min(1,fe*18),L.reach=st,L.cheer=Math.sin(Math.min(1,nt*1.6)*Math.PI*.5)*(nt>0?1:0)*(1-Rt),L.hold=1-Math.max(L.cheer,Rt),L.dismay=Rt,L.look=Rt>.3&&!t.reducedMotion?Math.sin(ue*11)*.35*Rt:Math.sin(ue*.8)*.15-$e*1.5,L.breath=Math.sin(ue*7),J.pose(L),f.update(fe);const xe=t.reducedMotion?.5:.42+.16*Math.sin(ue*9);i.ghostMaterial.opacity=xe,he.forEach((R,w)=>{R.visible=w===De.step&&!De.stopped});const Ue=R=>R.pieces.forEach((w,W)=>{if(w.t>=1)return;w.t=Math.min(1,w.t+fe/kg);const oe=w.t*w.t*(3-2*w.t),ae=To[W];w.group.position.lerpVectors(w.from,ae.at,oe),w.group.position.y+=Math.sin(w.t*Math.PI)*.9,w.group.quaternion.slerpQuaternions(w.fromTurn,ae.turn,oe)});Ue(D[V]);for(const R of j){if(Ue(R.made),R.t+=fe/.75,R.t<=0)continue;const w=Math.min(1,R.t),W=w*w*(3-2*w);xt.lerpVectors(R.from,R.to,W),R.made.root.position.set(xt.x,xt.y+Math.sin(w*Math.PI)*2.4,xt.z),R.made.root.rotation.x=-Math.PI/2*W,R.made.root.rotation.y=-.75*W,w>=1&&Bt(R)}j=j.filter(R=>R.t<1)}}}function kR(t,e,n){const i=t.quality==="low"?9:13,r=3,s=4,a=nR(t);a.repeat.set(1,26);const o=new ct({map:a,bumpMap:a,bumpScale:1.4,roughness:.42,metalness:.25}),l=n.paint(16095760,.42,.15),u=new Cn(new Ft(.2,9,.2),o,(i+1)*4),f=new Cn(_t([Ae(.42,.05,.42,0,.025,0),Ae(.28,.34,.28,0,.2,0)]),n.paint(16761856,.5),(i+1)*2),d=new Cn(new Ft(.14,.26,s),l,i*r*4),c=_t([Ae(2.3,.05,1.18,0,.13),Ae(2.3,.05,1.18,0,0),...[-.5,0,.5].map(k=>Ae(2.3,.1,.12,0,.065,k))]),p=new Cn(c,n.many(n.birch),i*r*2*3),m=new Cn(new Ft(1,1,1),n.many(n.kraft),i*r*2*6),x=new ct({map:Md(t,{ground:"yellow",lines:["24"]}),roughness:.4,bumpMap:n.grain,bumpScale:.2}),_=new Cn(new Ft(.04,.5,.8),x,i*2),h=[16777215,15785152,14205861,9420004,16179338,13217164],v=new Be,M=new ht,y=new G,b=new hi,T=new G(0,1,0),g=new G;let S=0,I=0,C=0,F=0;for(const k of[-1,1]){for(let N=0;N<=i;N+=1){for(const q of[7.4,9.8])u.setMatrixAt(S,M.makeTranslation(k*q,3.6,7-N*s)),S+=1;f.setMatrixAt((k+1)/2*(i+1)+N,M.makeTranslation(k*7.4,-.9,7-N*s))}for(let N=0;N<i;N+=1){const q=7-(N+.5)*s;_.setMatrixAt((k+1)/2*i+N,M.makeTranslation(k*7.28,.5+2.6,q));for(let J=0;J<r;J+=1){const A=.5+J*2.6;for(const U of[7.4,9.8])d.setMatrixAt(I,M.makeTranslation(k*U,A,q)),I+=1;for(let U=0;U<3;U+=1){const L=q+(U-1)*1.26;p.setMatrixAt(F,M.makeTranslation(k*8.6,A+.13,L)),F+=1;const P=Math.random()<.55;let D=A+.29;for(let V=0;V<2;V+=1){if(V===1&&!P){m.setMatrixAt(C,M.makeScale(0,0,0)),C+=1;continue}const pe=P?.5+Math.random()*.45:.9+Math.random()*.8;g.set(V===0?2.1:1.5+Math.random()*.4,pe,V===0?1.02+Math.random()*.1:.8+Math.random()*.2),y.set(k*8.6,D+pe/2,L),b.setFromAxisAngle(T,V===0?0:(Math.random()-.5)*.3),m.setMatrixAt(C,M.compose(y,b,g)),m.setColorAt(C,v.setHex(h[Math.floor(Math.random()*h.length)])),C+=1,D+=pe}}}}const X=n.patch(4.4,i*s+3,.72);X.position.set(k*8.6,-.884,7-i*s/2),e.add(X)}for(const k of[u,d,m,p,f])k.castShadow=!0;for(const k of[u,d,m,p,f,_])k.receiveShadow=!0;e.add(u,f,d,p,m,_)}const Ks=Qo-1.5,ji=Jo-Ks,Bg=3.2,zg=1.5,eo=-.9,Lf=[{ground:"blue",lines:["IKEA"],oval:!0},{ground:"yellow",lines:["RETURNS"]},{ground:"blue",lines:["BILLY"]},{ground:"yellow",lines:["HEJ!"]},{ground:"blue",lines:["AISLE","24"]},{ground:"yellow",lines:["KEEP","LEFT"]},{ground:"blue",lines:["SELF","SERVE"]},{ground:"yellow",lines:["TACK!"]}];function BR(t){const e=new Fp;e.background=new Be(1780282);const n=(s,a,o,l,u,f,d,c,p)=>{const m=new Ke(new Ft(s,a,o),new pr({color:new Be(d,c,p)}));m.position.set(l,u,f),e.add(m)};for(const s of[-5,5])for(const a of[-9,-3,3,9])n(1.1,.1,3.4,s,6,a,9,7.6,5.4);n(1.4,.1,18,0,7,0,3.6,4.2,5.2),n(40,.1,40,0,-5,0,.09,.11,.13);for(const s of[-9,9])n(.4,1.2,30,s,1.5,0,.75,.36,.05),n(.4,1,30,s,-1.5,0,.02,.12,.34);const i=new Zo(t.renderer),r=i.fromScene(e,.03).texture;return i.dispose(),r}function zR(t,e,n){const{grain:i,steel:r}=n,s=new Be(2242638);e.background=s,e.fog=new Up(s,22,60),e.environment=BR(t),e.environmentIntensity=.5,e.add(new Ox(12901631,4866616,.62));const a=new ic(16771528,2.35);a.position.set(-6,15,5),a.target.position.set(0,0,-8);const o=a.shadow.camera;o.left=-12,o.right=12,o.top=18,o.bottom=-20,o.near=1,o.far=45,a.shadow.bias=-6e-4,a.shadow.normalBias=.03;const l=new sw(16769716,26,22,.62,.95,1.6);l.position.set(0,9,4.5),l.target.position.set(0,0,.6);const u=new ic(8369407,.32);u.position.set(4,7,-20),e.add(a,a.target,l,l.target,u);let f="",d=null;const c=()=>{var Pe;f=t.quality;const ne=f==="high"?2048:1024;a.castShadow=f!=="low",u.visible=f!=="low",d&&(d.visible=f!=="low"),a.shadow.mapSize.x!==ne&&(a.shadow.mapSize.set(ne,ne),(Pe=a.shadow.map)==null||Pe.dispose(),a.shadow.map=null)},p=n.paint(22691,.36,.2),m=n.paint(16757504,.42,.1),x=ne=>(ne.repeat.set(9,12),ne),_=new Ke(new nn(72,96).rotateX(-Math.PI/2),new ct({map:x(Xb(t)),color:7635343,roughness:.78,roughnessMap:x(tR(t)),bumpMap:x(eR(t)),bumpScale:1.4}));_.position.set(0,eo,-24),_.receiveShadow=!0,e.add(_);const h=sR(t);h.repeat.set(1,14);const v=new ct({map:h,roughness:.6,bumpMap:i,bumpScale:.6,transparent:!0,opacity:.82,depthWrite:!1});for(const ne of[-6.95,-4.05,4.05,6.95]){const Pe=new Ke(new nn(.13,56).rotateX(-Math.PI/2),v);Pe.position.set(ne,eo+.008,-18),Pe.receiveShadow=!0,e.add(Pe)}const M=Wb(t),y=jb(t);for(const ne of[M,y])ne.repeat.set(1,ji/Bg);const b=new ct({map:M,roughness:.68,bumpMap:y,bumpScale:2.2,emissive:16761856,emissiveMap:M,emissiveIntensity:0}),T=(Jo+Ks)/2,g=new Ke(new nn(Fi*2,ji).rotateX(-Math.PI/2),b);g.position.set(0,0,T),g.receiveShadow=!0,e.add(g);const S=$b(t);S.repeat.set(1,ji/1.4);const I=new ct({map:S,roughness:.5,bumpMap:i,bumpScale:.3}),C=iR(t);C.repeat.set(1,ji/zg);const F=new ct({map:C,emissive:16763194,emissiveMap:C,emissiveIntensity:2.4,roughness:.3,bumpMap:i,bumpScale:.1});for(const ne of[-1,1]){const Pe=new Ke(new Ft(.26,.5,ji),p);Pe.position.set(ne*(Fi+.13),-.08,T),Pe.castShadow=!0,Pe.receiveShadow=!0;const xe=new Ke(new nn(.2,ji).rotateX(-Math.PI/2),I);xe.position.set(ne*(Fi+.13),.176,T),xe.receiveShadow=!0;const Ue=new Ke(new nn(.09,ji).rotateX(-Math.PI/2),F);Ue.position.set(ne*(Fi-.055),.03,T),e.add(Pe,xe,Ue)}const k=new Ke(new Ft(Fi*2-.1,.3,ji-.6),n.plate);k.position.set(0,-.2,T-.3),k.castShadow=!0,e.add(k);const X=new ht,N=new Cn(_t([Ae(.14,.7,.14,0,.35,0),Ae(.34,.05,.34,0,.025,0)]),n.many(r),22);for(let ne=0;ne<22;ne+=1)N.setMatrixAt(ne,X.makeTranslation(ne%2===0?-3.3:3.3,eo,.6-Math.floor(ne/2)*3.8));N.castShadow=!0,e.add(N);const q=n.patch(8.6,ji+2,.8);q.position.set(0,eo+.016,T),e.add(q);const J=new Ke(_t([new At(.3,.3,Fi*2,28).rotateZ(Math.PI/2),...[-2.6,-.9,.9,2.6].map(ne=>new sl(.3,.018,8,26).rotateY(Math.PI/2).translate(ne,0,0)),Ae(.1,.62,.05,3.2),Ae(.1,.62,.05,-3.2)]),r);J.position.set(0,-.3,Jo),J.castShadow=!0,e.add(J);const A=new Ke(_t([Ae(.5,.42,.7,3.72,-.25,1.1),new At(.19,.19,.62,18).rotateX(Math.PI/2).translate(3.78,.06,1.1),...[0,1,2,3].map(ne=>new At(.225,.225,.04,18).rotateX(Math.PI/2).translate(3.78,.06,.9+ne*.13))]),m);A.castShadow=!0,A.receiveShadow=!0,e.add(A);const U=new Ke(new Ft(72,9,.6),n.paint(2573151,.8,0));U.position.set(0,7.1,Ks-.2);const L=new Ke(_t([Ae(Fi*2+1.4,.6,1,0,2.5),Ae(.6,3.4,1,-Fi-.4,.8),Ae(.6,3.4,1,Fi+.4,.8)]),m);L.position.z=Ks+.4;const P=new Ke(new nn(6.4,2.6),new ct({map:Md(t,{ground:"yellow",lines:["RETURNS"]}),roughness:.4,bumpMap:i,bumpScale:.2}));P.position.set(0,4.5,Ks+.3),e.add(U,L,P);const D=new Cn(new Ft(.5,2.3,.04).translate(0,-1.15,0),new ct({color:11125976,roughness:.2,bumpMap:i,bumpScale:.3}),13);e.add(D),kR(t,e,n);const V=[-1,1].flatMap(ne=>[4,-4,-12,-20,-28].map(Pe=>[ne*5.3,Pe])),pe=new Cn(_t([new At(.16,.66,.42,24,1,!0),new At(.17,.17,.3,16).translate(0,.34,0),Ae(.04,3,.04,0,1.9)]),n.paint(2379887,.35,.3),V.length),j=new Cn(new At(.56,.56,.05,24),new pr({color:new Be(4,3.4,2.4),fog:!1}),V.length);V.forEach(([ne,Pe],xe)=>{pe.setMatrixAt(xe,X.makeTranslation(ne,8.6,Pe)),j.setMatrixAt(xe,X.makeTranslation(ne,8.42,Pe))});const{material:ce,strength:he}=Cb();d=new Ke(_t(V.map(([ne,Pe])=>new At(.6,2.3,9.2,28,1,!0).translate(ne,3.75,Pe))),ce),d.frustumCulled=!1;const ue=new pr({map:aR(t),color:16764822,transparent:!0,opacity:.16,blending:dr,depthWrite:!1}),K=new Cn(new nn(6.6,7.6).rotateX(-Math.PI/2),ue,V.length);V.forEach(([ne,Pe],xe)=>K.setMatrixAt(xe,X.makeTranslation(ne,eo+.02,Pe))),e.add(pe,j,d,K),c();const me=Lf.map(ne=>{const Pe=Md(t,ne);return new ct({map:Pe,roughness:.32,bumpMap:i,bumpScale:.15,emissive:16777215,emissiveMap:Pe,emissiveIntensity:.1})}),Ge=new Nr(2.5,1.56,.12,2,.05),Le=new nn(2.38,1.44).translate(0,0,.065),Ve=_t([Ae(.05,6,.05,-.7,3.7),Ae(.05,6,.05,.7,3.7),Ae(1.7,.07,.1,0,.82)]),qe=[],We=6.5;Lf.forEach((ne,Pe)=>{const xe=new Kt,Ue=new Ke(Ge,Pe%2===0?m:p);Ue.castShadow=!0,xe.add(Ue,new Ke(Le,me[Pe]),new Ke(Ve,r)),xe.position.set(Pe%2===0?-5.1:5.1,2.9,6-Pe*We),qe.push(xe),e.add(xe)});const rt=new ct({color:6952722,emissive:16722458,emissiveIntensity:0,roughness:.18,bumpMap:i,bumpScale:.1}),mt=new Bx(16726564,0,16,1.6);e.add(mt);for(const ne of[-1,1]){const Pe=ne*(Fi+.5),xe=new Ke(_t([new At(.07,.07,1.9,12).translate(0,.05,0),new At(.24,.26,.08,18).translate(0,1,0),new At(.2,.22,.06,18).translate(0,-.87,0)]),r);xe.position.set(Pe,0,-1.6),xe.castShadow=!0;const Ue=new Ke(_t([new At(.19,.21,.26,20),new mr(.19,20,8,0,Math.PI*2,0,Math.PI/2).translate(0,.13,0)]),rt);Ue.position.set(Pe,1.17,-1.6),Ue.castShadow=!0,e.add(xe,Ue)}const $e=new Be(16763194),nt=new Be(16734736),Rt=new Be(16718352),xt=new hi,Bt=new G(1,0,0),fe=new G(1,1,1),De=new G;let B=0,ft=1,Je=0,st=0;return{surge(ne){B=1,ft=ne},update(ne,{moved:Pe,alarm:xe,heat:Ue}){f!==t.quality&&c();const R=t.reducedMotion;st+=ne,B=Math.max(0,B-ne*1.5),b.emissiveIntensity=B*ft*(R?.5:1.7),M.offset.y=(M.offset.y+Pe/Bg)%1,y.offset.y=M.offset.y,C.offset.y=(C.offset.y+Pe*1.5/zg)%1,F.emissive.copy($e).lerp(nt,Ue).lerp(Rt,xe),F.emissiveIntensity=1.5+Ue*1.6+B*(R?.5:3)+xe,J.rotation.x+=Pe/.3,qe.forEach((W,oe)=>{W.position.z+=Pe*1.5,W.rotation.x=R?0:Math.sin(W.position.z*.7)*.05-Math.min(.16,Pe*.35),W.position.z>9&&(W.position.z-=Lf.length*We);const ae=Math.max(0,1-Math.abs(W.position.z-1)/5);me[oe].emissiveIntensity=.1+(R?0:ae*.28+B*.5)});for(let W=0;W<13;W+=1)xt.setFromAxisAngle(Bt,R?.1:.16+Math.sin(st*5+W*1.7)*.14),D.setMatrixAt(W,X.compose(De.set((W-6)*.54,2.4,Ks+.2+W%2*.06),xt,fe));D.instanceMatrix.needsUpdate=!0,he.value=.12+(R?0:Math.sin(st*.7)*.02),Je+=ne*(R?0:13);const w=xe>0?xe*(R?.8:.55+.45*Math.sin(Je)):0;rt.emissiveIntensity=w*7,w>0||B===0?(mt.color.setHex(16726564),mt.position.set(0,3.2,.5),mt.intensity=w*34):(mt.color.setHex(16765498),mt.position.set(0,1.6,-30*B),mt.intensity=R?0:Math.sin(B*Math.PI)*40*ft)}}}const HR=5,GR=3.1,VR=1.8,WR=new G(0,1,-16),If=t=>`${(t/Wp).toFixed(1)}x`,XR=t=>t.kind==="meatball"||t.kind==="sign"?"low sign":Ys[t.kind];function YR(t){const e=new Fp;t.renderer.toneMappingExposure=1;const n=IR(t),i=zR(t,e,n),r=NR(t,e,n),s=uR(t,n),a=new wR(t,e,s,n),o=new Fb(t,e,n),l=cb(t),u=OR(t,e,n,s,K=>{o.landed(K),l.play("landed",.6,m==="run"?1:.4)}),f=new Sb,d=new SR(t,e,f.camera),c=new Hb(t),p=new LR;let m="title",x=0,_=0,h=0,v=!1,M=0,y=!1,b=!1,T=!1,g=0;const S=new Set;let I={score:0,progress:0,health:1,stats:{}};const C=new G,F=()=>C.set(u.position.x,.4,Eo+1),k=(K,me=A.lane-1)=>{m==="run"&&l.play(K,me*.55)},X=K=>{t.reducedMotion||f.kick(K)},N=K=>{t.reducedMotion||f.jolt(K)},q=(K,me,Ge)=>me==="wrong"?`that was a ${K}`:me==="sign"?"a low sign hit the trolley":`you let the ${Ys[Ge]} go by`,J=K=>{m!=="run"||A.score<=_||(!v&&_>0&&(c.rise("New best",K),k("best")),v=!0,_=A.score,t.store.set("best",_))},A=new ER({grabbed(K,me,Ge){const Le=a.at(K),Ve=Ge==="late";u.take(me,Le),o.grab(Le,Ve),Ve&&X(.12),m==="run"&&(l.placed(me,Ve,(K.lane-1)*.55),Ve&&A.worth===M&&c.rise("Late grab",F(),"late",.7))},raised(K){o.raised(F()),k("raised"),m==="run"&&c.rise(`Worth x${K}`,C,"late")},built(K,me){u.finish(),F(),o.built(C,me),i.surge(1),k("built"),N(.12),X(.3),m==="run"&&(c.rise(`Bookcase +${me}`,C),c.rise(`Belt ${If(A.speed)}`,WR),J(C),K===1&&!b&&(b=!0,A.lateGrabs<3&&t.hud.say("Grab later, in the orange, and every bookcase is worth more. A jam ends the streak.",5)))},meatball(K,me){const Ge=a.at(K);u.snatch(),o.meatball(Ge),k("meatball"),m==="run"&&(c.rise(`Meatball +${me}`,F()),J(C))},dodged(K,me){k(me?"close":"passed",K.lane-1),me&&(C.set(Br(K.lane),.5,.3),o.close(C))},whiff(){u.snatch(),k("whiff")},jammed(K,me,Ge){const Le=a.at(K);if(a.scatter(K),me==="wrong"&&u.snatch(),u.jolt(),me==="sign"&&(Le.y=.8),o.jam(Le),N(.5),k("jam",K.lane-1),m!=="run")return;M>A.worth&&c.rise(`Worth back to x${A.worth}`,F(),"bad");const Ve=Ca-A.jams;Ve>0&&t.hud.say(`Jammed: ${q(XR(K),me,Ge)}. ${Ve===1?"One more jam ends the run.":"Two more jams end the run."}`,2.6)},restarted(){k("restart")},failed(){if(m!=="run"){A.start();return}L()}}),U=()=>{I={score:A.score,progress:Math.max(I.progress,A.progress),health:A.health,stats:{speed:Math.round(A.speed*100)/100,lives:Ca-A.jams,jams:A.jams,bookcases:A.built,meatballs:A.meatballs,partsPlaced:A.parts,step:A.step,lane:A.lane,reach:Math.round(A.reach*100)/100,worth:A.worth,topWorth:A.topWorth,lateGrabs:A.lateGrabs,best:_}}},L=()=>{m="after",x=0,l.play("fail",0),U();const{kind:K,cause:me,need:Ge}=A.lastJam;t.end({won:!1,title:"The belt is jammed",reason:me==="sign"?"A low sign hit the trolley.":me==="wrong"?`You grabbed a ${Ys[K]}, not a ${Ys[Ge]}.`:`You let a ${Ys[Ge]} go by.`,results:[{label:"Bookcases",value:String(A.built)},{label:"Top worth",value:`x${A.topWorth}`},{label:"Late grabs",value:String(A.lateGrabs)},{label:"Meatballs",value:String(A.meatballs)},{label:"Belt speed",value:If(A.speed)},{label:"Time",value:`${Math.floor(A.time/60)}:${String(Math.floor(A.time%60)).padStart(2,"0")}`}]})},P=K=>{const me=A.phase!=="running";g+=((me?1:0)-g)*Math.min(1,K*12),a.sync(A.riders,A.moved),a.update(K),a.warm();const Ge=A.under(),Le=Ge?Ge.kind===A.need&&A.isLate(Ge)?"late":"part":"nothing";u.update(K,{lane:A.lane,step:A.step,reach:A.reach,aim:Le,heat:A.warmth,stopped:me});const Ve=g>.02?g:0;i.update(K,{moved:A.moved,alarm:Ve,heat:A.warmth}),r.update(K),o.update(K,A.moved),d.update(K,Ve,A.warmth);let qe=0,We=null;for(const rt of A.riders)rt.kind==="meatball"?(qe=Math.max(qe,1-Math.min(1,Math.abs(rt.z)/26)),rt.z>-26&&o.steam(a.at(rt),K)):rt.kind==="sign"&&rt.z<0&&rt.z>-A.speed*1.5&&!S.has(rt.id)&&(We=rt);We&&(S.add(We.id),k("warn",We.lane-1)),l.update({belt:A.flow/Wp,progress:A.progress,heat:A.warmth,scene:m,rolling:qe,truck:r.nearness,stopped:me})},D=()=>f.fit(t.hud.layout());let V=t.hud.layout();const pe=()=>{const K=t.hud.layout();K!==V&&((K.width!==V.width||K.height!==V.height||Math.abs(K.free.bottom-V.free.bottom)>2)&&f.fit(K),V=K)},j=()=>{t.hud.objective(A.phase==="running"?`Grab a ${Ys[A.need]}`:"Belt jammed"),M!==A.worth?(M=A.worth,t.hud.meter("late","",null),t.hud.meter("late",A.atMost?"Top worth":`To worth x${A.worth+1}`,A.streak)):t.hud.meter("late","",A.streak),t.hud.counter("speed","Belt",If(A.speed)),t.hud.counter("worth","Worth",`x${A.worth}`),t.hud.counter("best","Best",String(_)),t.hud.counter("score","Score",String(A.score))},ce=(K,me,Ge)=>{m=K,x=0,a.clear(),o.clear(),S.clear(),u.reset(),p.reset(),c.clear(t.hud.canvas),A.start(me,Ge)},he=K=>{t.hud.say(K==="touch"?"Drag on the left to change lane. Tap Grab as the part crosses the yellow line.":K==="gamepad"?"Left stick changes lane. Press A as the part crosses the yellow line.":"A and D change lane. Press Space or click as the part crosses the yellow line.",5)},ue={scene:e,camera:f.camera,start(K){ce("run",K.shift,h===0?GR:VR),h+=1,_=Math.max(_,Math.floor(Number(t.store.get("best"))||0)),y=h>2,v=!1,M=0,I={score:0,progress:0,health:1,stats:{}},U(),j(),f.update(0,!1)},update(K,me){y||(y=!0,he(me.device));const Ge=p.step(K,me);Ge!==0&&(A.shift(Ge)?k("step"):(u.bump(Ge),k("edge"))),p.grab(me)&&A.grab(),A.update(K),m==="run"&&(U(),P(K),j(),T||A.riders.find(Ve=>Ve.kind==="sign"&&Ve.z>-A.speed*3.2)&&(T=!0,t.hud.say("Low sign ahead. Be out of its lane when it reaches the line.",3.5)),pe(),f.update(K,!1),f.camera.updateMatrixWorld(),c.draw(t.hud.canvas,t.hud.layout(),f.camera,A.step,A.jams,K))},idle(K){x+=K,(m==="run"||m==="after"&&x>HR)&&ce("title"),m==="after"&&c.clear(t.hud.canvas),m==="title"&&fR(A),A.update(K),P(K),f.update(K,!0)},snapshot(){return I},render(K){d.render(K)},resize(){D(),V=t.hud.layout()}};return D(),A.start(),f.update(0,!0,!0),ue}const qR={title:"Flatpack Frenzy",tagline:"Build BILLY before the belt beats you.",briefing:"You work the returns belt at IKEA, and it never ends. Grab the sides, then the shelves, then the back panel as each one crosses the line. Every bookcase speeds the belt up. A wrong or missed part jams it, and three jams end the run.",theme:{accent:"#ffdb00",ink:"#ffffff",surface:"#0b2a47"},actions:{primary:"Grab"},options:[_b],setup:YR},$R=["primary","secondary","jump","dash","use"],Hg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Gg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},nu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},KR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Df=56,ZR=.16;class QR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Df);this.stickVector={x:s/o*(l/Df),y:-a/o*(l/Df)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const m of n)nu[m]&&o.add(nu[m]);for(const m of this.tapped)nu[m]&&o.add(nu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const x=b=>Math.abs(m.axes[b]??0)>ZR?m.axes[b]:0,_=x(0),h=x(1),v=x(2),M=x(3);let y=_!==0||h!==0||v!==0||M!==0;i+=_,r-=h,s+=v*2.6*e,a-=M*1.8*e;for(const[b,T]of Object.entries(KR))(c=m.buttons[Number(b)])!=null&&c.pressed&&(o.add(T),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:a*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const JR=[],Nf={items:JR},Vg=Nf==null?void 0:Nf.items,qp=(Array.isArray(Vg)?Vg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),jR=new Set(qp.map(t=>t.id)),Wg=qp.some(t=>t.kind==="coin"),iu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},e3={low:1,medium:1.5,high:2},t3={low:1e6,medium:16e5,high:16e5},wd=new Set,An=t=>(t&&wd.size<4e3&&wd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...wd],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function n3(t,e){var Me;await EM();let n={...iu},i={},r=0;try{const z=JSON.parse(pn.loadSaved()||"{}");if(z&&typeof z=="object"){const Q=z.settings||{};n={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):iu.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):iu.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:iu.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),f=be("canvas",{id:"toki-hud-canvas"}),d=be("div",{class:"toki-objective"}),c=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),m=be("div",{class:"toki-say",role:"status"}),x=be("div",{class:"toki-crosshair",hidden:!0}),_=be("div",{class:"toki-say-room"},[m]),h=be("div",{id:"toki-hud"},[d,c,p,_,x]),v=be("div",{class:"toki-safe"}),M=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),y=be("div",{class:"toki-touch-buttons",hidden:!0}),b=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>fe()}),T=be("div",{id:"toki-screen",hidden:!0}),g=be("div",{id:"toki-shell"},[u,f,h,M,y,b,T,v]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const S=new rb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=ox,S.toneMapping=yc,S.info.autoReset=!1;let I=1,C=0,F=!1;const k=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(t3[n.quality]/z),le=Math.min(window.devicePixelRatio||1,e3[n.quality],Q)*I;Math.abs(le-S.getPixelRatio())>.01&&S.setPixelRatio(le)};k();const X=new AudioContext,N=X.createGain(),q=X.createAnalyser();q.fftSize=512,N.gain.value=n.volume,N.connect(q),q.connect(X.destination);const J=new Float32Array(q.fftSize);let A=0;const U=new Map,L=new Map;let P=0,D=null,V=!1;const pe=[],j=()=>{const z=g.getBoundingClientRect(),Q=e.clientWidth||1,le=e.clientHeight||1,Y=ti=>{const mi=ti.getBoundingClientRect();return mi.width<1||mi.height<1?null:Object.freeze({left:Math.floor(mi.left-z.left),top:Math.floor(mi.top-z.top),right:Math.ceil(mi.right-z.left),bottom:Math.ceil(mi.bottom-z.top)})},de=window.getComputedStyle(v),Ne=ti=>Math.max(0,Math.round(parseFloat(ti)||0)),_e=Object.freeze({top:Ne(de.paddingTop),right:Ne(de.paddingRight),bottom:Ne(de.paddingBottom),left:Ne(de.paddingLeft)}),je=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Et=Y(d),Lt=Y(c),Gt=Y(p),En=Y(_),Vn=Y(y),Yi=Y(b);let Ii=_e.left,Vt=_e.top,Wn=Q-_e.right,pi=le-_e.bottom;for(const ti of[Et,Yi,Gt,Lt,En])ti&&(ti.top+ti.bottom<le?Vt=Math.max(Vt,ti.bottom):pi=Math.min(pi,ti.top));return Vn&&Vn.top<pi&&Vn.bottom>Vt&&((Vn.left-Ii)*(pi-Vt)>=(Wn-Ii)*(Vn.top-Vt)?Wn=Math.min(Wn,Vn.left):pi=Vn.top),Wn=Math.max(Ii,Wn),pi=Math.max(Vt,pi),Object.freeze({width:Q,height:le,shape:je==="upright"||je==="short"?je:"wide",touch:!b.hidden,inset:_e,objective:Et,meters:Lt,counters:Gt,say:En,actions:Vn,pause:Yi,free:Object.freeze({left:Ii,top:Vt,right:Wn,bottom:pi})})},ce={layout(){return D??(D=j())},onLayout(z){typeof z=="function"&&pe.length<8&&pe.push(z)},objective(z){d.textContent!==z&&(D=null),d.textContent=An(z),d.hidden=!z},meter(z,Q,le){let Y=U.get(z);if(le===null){Y==null||Y.row.remove(),U.delete(z),D=null;return}if(!Y){D=null;const de=be("div",{class:"toki-meter-fill"}),Ne=be("div",{class:"toki-meter"},[be("span",{text:An(Q)}),be("div",{class:"toki-meter-track"},[de])]);c.append(Ne),Y={row:Ne,fill:de},U.set(z,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(z,Q,le){let Y=L.get(z);if(le===null){Y==null||Y.row.remove(),L.delete(z),D=null;return}if(!Y){D=null;const de=be("strong"),Ne=be("div",{class:"toki-counter"},[be("span",{text:An(Q)}),de]);p.append(Ne),Y={row:Ne,value:de},L.set(z,Y)}Y.value.textContent!==le&&((Y.value.textContent||"").length!==le.length&&(D=null),Y.value.textContent=An(le))},say(z,Q=4){m.textContent=An(z),m.hidden=!z,D=null,window.clearTimeout(P),z&&(P=window.setTimeout(()=>{m.hidden=!0,D=null},Q*1e3))},crosshair(z){x.hidden=!z},canvas:f},he=()=>{var z;ce.objective("");for(const Q of[...U.keys()])ce.meter(Q,"",null);for(const Q of[...L.keys()])ce.counter(Q,"",null);ce.say(""),ce.crosshair(!1),(z=f.getContext("2d"))==null||z.clearRect(0,0,f.width,f.height)};let ue=o?"preview":"title",K=!1,me={title:"",reason:"",results:[],newBest:!1};const Ge=(z,Q)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Q):"",Le={renderer:S,audio:{ctx:X,out:N},hud:ce,owns:z=>jR.has(z)&&pn.owns(z),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(z,Q){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(z))),le.height=Math.max(1,Math.min(4096,Math.floor(Q))),le},end(z){if(ue!=="playing")return;ue="ended",K=!!(z!=null&&z.won),qe.releaseAll(),mt();const Q=Math.max(0,Math.floor($e.snapshot().score||0)),le=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(de=>({label:Ge(de==null?void 0:de.label,24),value:Ge(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),Y=Q>r;Y&&(r=Q,s()),me={title:Ge(z==null?void 0:z.title,40),reason:Ge(z==null?void 0:z.reason,160),results:le,newBest:Y},pn.gameOver(Q,K),oe("ended")},store:{get:z=>i[z],set(z,Q){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(o){const z=(a.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(z),h.hidden=!0;const Q=new Fp;Q.background=new Be(1645345),Q.add(new Ox(14673663,2105898,1.1));const le=new ic(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,Q.add(le);const Y=new ic(10467327,1.2);Y.position.set(-4,2,-3),Q.add(Y);const de=new Ke(new Bp(1.6,48),new ct({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,Q.add(de);const Ne=t.preview?t.preview(Le,z):new Kt,_e=new es().setFromObject(Ne),je=_e.getSize(new G),Et=_e.getCenter(new G),Lt=1.5/Math.max(je.x,je.y,je.z,.001),Gt=new Kt;Ne.position.sub(Et),Gt.add(Ne),Gt.scale.setScalar(Lt),Gt.position.y=je.y*Lt/2+.02,Q.add(Gt);const En=new Fn(38,1,.1,50);En.position.set(2.1,1.5,2.6),En.lookAt(0,.7,0);const Vn=()=>{const Vt=e.clientWidth||1,Wn=e.clientHeight||1;S.setSize(Vt,Wn,!1),En.aspect=Vt/Wn,En.updateProjectionMatrix()};new ResizeObserver(Vn).observe(e),Vn();let Yi=0;const Ii=Vt=>{l||(Gt.rotation.y=Vt*6e-4),S.info.reset(),S.render(Q,En),Yi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Yi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:au,audioPeak:0,camera:[En.position.x,En.position.y,En.position.z],yaw:0,pitch:0,device:"keyboard"}),Yi===3&&pn.ready(),window.requestAnimationFrame(Ii)};window.requestAnimationFrame(Ii);return}const Ve=$R.filter(z=>typeof t.actions[z]=="string"),qe=new QR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ue==="playing"?fe():ue==="paused"&&Je==="pause"&&De()},onTouch:()=>{st=!0,ne()},onStick:z=>{M.hidden=!z,z&&(M.style.left=`${z.x}px`,M.style.top=`${z.y}px`,M.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Ve){const Q=be("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:An(t.actions[z])}),le=Y=>de=>{de.preventDefault(),qe.setTouchAction(z,Y)};Q.addEventListener("pointerdown",le(!0));for(const Y of["pointerup","pointercancel","pointerleave"])Q.addEventListener(Y,le(!1));y.append(Q)}let We=!1;const rt=()=>{var z;if(qe.device==="keyboard")try{const Q=u.requestPointerLock();(z=Q==null?void 0:Q.catch)==null||z.call(Q,()=>{})}catch{}},mt=()=>{document.pointerLockElement&&document.exitPointerLock(),We=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?We=!0:We&&ue==="playing"&&(We=!1,fe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&fe()}),u.addEventListener("pointerdown",z=>{window.focus(),ue==="playing"&&z.pointerType==="mouse"&&rt()});const $e=t.setup(Le),nt={};for(const z of t.options||[])nt[z.id]=((Me=z.choices[0])==null?void 0:Me.id)??"";let Rt=0,xt=0;const Bt=()=>{he(),qe.releaseAll(),$e.start({...nt}),Rt=0,xt=0,A=0,ue="playing",oe(null),X.resume(),pn.gameplayStart(),rt(),F=!1,C=0},fe=()=>{ue==="playing"&&(ue="paused",qe.releaseAll(),mt(),X.suspend(),oe("pause"))},De=()=>{ue==="paused"&&(ue="playing",oe(null),X.resume(),rt())},B=()=>{he(),ue="title",X.resume(),oe("title")};pn.onPause(()=>fe()),pn.onContinue(()=>{ue!=="ended"||K||!Wg||!$e.resume||(qe.releaseAll(),$e.resume(),ue="playing",oe(null),X.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Je!=="title"&&Je!=="ended"&&Je!=="pause"||(z.preventDefault(),Je==="pause"?De():Bt())});const ft=z=>{var Q;z&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&z.focus({preventScroll:!0})};let Je=null,st=!1;function ne(){const z=st&&Je===null;y.hidden===z&&(D=null,V=!0),y.hidden=!z,b.hidden=!z}let Pe="title";const xe=(z,Q,le,Y=!1)=>be("button",{id:z,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:Q,onclick:le}),Ue=(z,Q,le,Y)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:z}),be("div",{class:"toki-segmented",role:"group","aria-label":z},Q.map(de=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===de.id),text:de.label,onclick:()=>{Y(de.id),oe(Je)}})))]),R=(z,Q,le,Y,de,Ne)=>{const _e=be("input",{type:"range",min:Q,max:le,step:Y,value:de,"aria-label":z,oninput:()=>{Ne(Number(_e.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:z}),_e])},w=(z,Q,le)=>{const Y=be("input",{type:"checkbox","aria-label":z,oninput:()=>{le(Y.checked),s()}});return Y.checked=Q,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:z}),Y])},W=()=>qp.length>0&&pn.hasStore()?xe("toki-store","Store",()=>pn.openStore()):null;function oe(z){if(Je=z,ne(),T.hidden=z===null,T.dataset.screen=z??"",h.hidden=ue!=="playing"&&ue!=="paused",D=null,z===null){T.replaceChildren(),ft(u);return}let Q;if(z==="title")Q=be("div",{class:"toki-panel toki-title"},[be("h1",{text:An(t.title)}),be("p",{class:"toki-tagline",text:An(t.tagline)}),be("p",{class:"toki-briefing",text:An(t.briefing)}),...(t.options||[]).map(le=>Ue(An(le.label),le.choices.map(Y=>({id:Y.id,label:An(Y.label)})),()=>nt[le.id],Y=>{nt[le.id]=Y})),be("div",{class:"toki-row"},[xe("toki-play","Play",Bt,!0),W(),xe("toki-settings","Settings",()=>{Pe="title",oe("settings")}),xe("toki-controls","Controls",()=>{Pe="title",oe("controls")})])]);else if(z==="pause")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[xe("toki-resume","Resume",De,!0),W(),xe("toki-settings","Settings",()=>{Pe="pause",oe("settings")}),xe("toki-controls","Controls",()=>{Pe="pause",oe("controls")}),xe("toki-restart","Restart",Bt),xe("toki-title","Quit to title",B)])]);else if(z==="ended"){const le=Math.max(0,Math.floor($e.snapshot().score||0)),Y=de=>de.toLocaleString("en-US");Q=be("div",{class:`toki-panel toki-ended ${K?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:K?"Run complete":"Run over"}),be("h2",{text:An(me.title)||(K?"You made it":"Not this time")}),me.reason?be("p",{class:"toki-briefing",text:An(me.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:Y(le)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:me.newBest?"New best":"Best"}),be("strong",{text:Y(Math.max(r,le))})])]),me.results.length?be("dl",{class:"toki-results"},me.results.flatMap(de=>[be("dt",{text:An(de.label)}),be("dd",{text:An(de.value)})])):null,be("div",{class:"toki-row"},[xe("toki-again","Play again",Bt,!0),!K&&Wg&&$e.resume&&pn.hasContinue()?xe("toki-continue","Continue",()=>pn.offerContinue()):null,W(),xe("toki-title","Title",B)])])}else if(z==="settings")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),R("Volume",0,1,.05,n.volume,le=>{n.volume=le,N.gain.value=le}),R("Look sensitivity",.2,3,.1,n.sensitivity,le=>{n.sensitivity=le}),w("Invert look up and down",n.invertY,le=>{n.invertY=le}),Ue("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,le=>{n.quality=le,S.shadowMap.enabled=le!=="low",I=1,F=!1,C=0,k(),s()}),w("Reduce motion",n.reducedMotion,le=>{n.reducedMotion=le}),be("div",{class:"toki-row"},[xe("toki-back","Back",()=>oe(Pe),!0)])]);else{const le=[["Move",Hg[0][1],"Left stick"],["Look",Hg[1][1],"Right stick"],...Ve.map(Y=>[t.actions[Y],Gg[Y].keyboard,Gg[Y].controller]),["Pause","Esc or P","Start"]];Q=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},le.map(([Y,de,Ne])=>be("tr",{},[be("th",{text:Y}),be("td",{text:de}),be("td",{text:Ne})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[xe("toki-back","Back",()=>oe(Pe),!0)])])}T.replaceChildren(Q),T.scrollTop=0,ft(Q.querySelector(".toki-primary"))}const ae=()=>{var le;const z=e.clientWidth||1,Q=e.clientHeight||1;k(),S.setSize(z,Q,!1),$e.camera.aspect=z/Q,$e.camera.updateProjectionMatrix(),f.width=z,f.height=Q,D=null,V=!0,(le=$e.resize)==null||le.call($e,z,Q)};new ResizeObserver(ae).observe(e),ae();const Se=new G,ye=new G;let ie=au;const se=()=>{const z=$e.scene,Q={...au,environment:z.environment!==null,fog:z.fog!==null,post:typeof $e.render=="function"};return z.traverseVisible(le=>{if(le instanceof al){Q.lights+=1,le.castShadow&&(Q.shadowLights+=1);return}if(!(le instanceof Ke))return;Q.meshes+=1,le.castShadow&&(Q.casters+=1);const Y=Array.isArray(le.material)?le.material[0]:le.material;Y&&(Y instanceof ct?(Q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(Q.textured+=1),(Y.bumpMap||Y.normalMap)&&(Q.relief+=1),(Q.environment||Y.envMap)&&(Q.reflecting+=1)):Y instanceof tw||Y instanceof ew||Y instanceof V0?(Q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(Q.textured+=1),(Y.bumpMap||Y.normalMap)&&(Q.relief+=1),!(Y instanceof V0)&&Y.envMap&&(Q.reflecting+=1)):Y instanceof pr?Q.unlit+=1:Q.custom+=1)}),Q},ve=[];let O=performance.now(),re=0,te=0;const we=z=>{var Et;const Q=(z-O)/1e3;O=z;const le=Math.min(Math.max(Q,0),1/20);if(te+=1,V){V=!1;const Lt=ce.layout();for(const Gt of pe)Gt(Lt)}ue==="playing"?(qe.beginFrame(le),$e.update(le,qe),Rt+=1,xt+=le):(ue==="title"||ue==="ended")&&((Et=$e.idle)==null||Et.call($e,le)),S.info.reset(),$e.render?$e.render(S):S.render($e.scene,$e.camera);const Y=Q>.25;ue!=="paused"&&!Y&&(ve.push(Q),ve.length>90&&ve.shift());const de=ve.reduce((Lt,Gt)=>Lt+Gt,0)/Math.max(1,ve.length),Ne=de>0?1/de:0;if(te%6===0&&X.state==="running"){q.getFloatTimeDomainData(J);let Lt=0;for(let Gt=0;Gt<J.length;Gt+=1)Lt+=J[Gt]*J[Gt];A=Math.max(A,Math.sqrt(Lt/J.length))}if(Y)re=0;else if(ue!=="paused"&&ve.length>=45&&!F){if(C>0)Ne<C*1.1&&(F=!0,I=1,k(),ve.length=0),C=0,re=0;else if(re=Ne<50?re+Q:0,re>1.5&&I>.5){const Lt=I===1;Lt&&(C=Ne),I=Math.max(.5,I*(Lt?.7:.85)),k(),re=0,ve.length=0}}(te===2||te%60===0)&&(ie=se());const _e=$e.snapshot();$e.camera.getWorldPosition(ye),$e.camera.getWorldDirection(Se);const je={phase:ue,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:Rt,runSeconds:xt,fps:Ne,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ie,audioPeak:A,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(Se.x,Se.z),pitch:Math.asin(Math.max(-1,Math.min(1,Se.y))),device:qe.device};pn.report(je),te===2&&pn.ready(),window.requestAnimationFrame(we)};oe("title"),window.requestAnimationFrame(we)}function i3(){const t=uo.useRef(null),e=uo.useRef(!1);return uo.useEffect(()=>{e.current||!t.current||(e.current=!0,n3(qR,t.current))},[]),nv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}ax(document.getElementById("root")).render(nv.jsx(i3,{}));
