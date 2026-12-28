(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Yg={exports:{}},sc={},qg={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),nM=Symbol.for("react.portal"),iM=Symbol.for("react.fragment"),rM=Symbol.for("react.strict_mode"),sM=Symbol.for("react.profiler"),aM=Symbol.for("react.provider"),oM=Symbol.for("react.context"),lM=Symbol.for("react.forward_ref"),uM=Symbol.for("react.suspense"),cM=Symbol.for("react.memo"),fM=Symbol.for("react.lazy"),rm=Symbol.iterator;function hM(n){return n===null||typeof n!="object"?null:(n=rm&&n[rm]||n["@@iterator"],typeof n=="function"?n:null)}var $g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Kg=Object.assign,Zg={};function La(n,e,t){this.props=n,this.context=e,this.refs=Zg,this.updater=t||$g}La.prototype.isReactComponent={};La.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};La.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Qg(){}Qg.prototype=La.prototype;function Ed(n,e,t){this.props=n,this.context=e,this.refs=Zg,this.updater=t||$g}var Td=Ed.prototype=new Qg;Td.constructor=Ed;Kg(Td,La.prototype);Td.isPureReactComponent=!0;var sm=Array.isArray,Jg=Object.prototype.hasOwnProperty,Ad={current:null},jg={key:!0,ref:!0,__self:!0,__source:!0};function ev(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Jg.call(e,i)&&!jg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:el,type:n,key:s,ref:a,props:r,_owner:Ad.current}}function dM(n,e){return{$$typeof:el,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function bd(n){return typeof n=="object"&&n!==null&&n.$$typeof===el}function pM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var am=/\/+/g;function Tc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?pM(""+n.key):e.toString(36)}function ru(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case el:case nM:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Tc(a,0):i,sm(r)?(t="",n!=null&&(t=n.replace(am,"$&/")+"/"),ru(r,e,t,"",function(u){return u})):r!=null&&(bd(r)&&(r=dM(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(am,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",sm(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Tc(s,o);a+=ru(s,e,t,l,r)}else if(l=hM(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Tc(s,o++),a+=ru(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function cl(n,e,t){if(n==null)return n;var i=[],r=0;return ru(n,i,"","",function(s){return e.call(t,s,r++)}),i}function mM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var In={current:null},su={transition:null},gM={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:su,ReactCurrentOwner:Ad};function tv(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:cl,forEach:function(n,e,t){cl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return cl(n,function(){e++}),e},toArray:function(n){return cl(n,function(e){return e})||[]},only:function(n){if(!bd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};nt.Component=La;nt.Fragment=iM;nt.Profiler=sM;nt.PureComponent=Ed;nt.StrictMode=rM;nt.Suspense=uM;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gM;nt.act=tv;nt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Kg({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Ad.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Jg.call(e,l)&&!jg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:el,type:n.type,key:r,ref:s,props:i,_owner:a}};nt.createContext=function(n){return n={$$typeof:oM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:aM,_context:n},n.Consumer=n};nt.createElement=ev;nt.createFactory=function(n){var e=ev.bind(null,n);return e.type=n,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(n){return{$$typeof:lM,render:n}};nt.isValidElement=bd;nt.lazy=function(n){return{$$typeof:fM,_payload:{_status:-1,_result:n},_init:mM}};nt.memo=function(n,e){return{$$typeof:cM,type:n,compare:e===void 0?null:e}};nt.startTransition=function(n){var e=su.transition;su.transition={};try{n()}finally{su.transition=e}};nt.unstable_act=tv;nt.useCallback=function(n,e){return In.current.useCallback(n,e)};nt.useContext=function(n){return In.current.useContext(n)};nt.useDebugValue=function(){};nt.useDeferredValue=function(n){return In.current.useDeferredValue(n)};nt.useEffect=function(n,e){return In.current.useEffect(n,e)};nt.useId=function(){return In.current.useId()};nt.useImperativeHandle=function(n,e,t){return In.current.useImperativeHandle(n,e,t)};nt.useInsertionEffect=function(n,e){return In.current.useInsertionEffect(n,e)};nt.useLayoutEffect=function(n,e){return In.current.useLayoutEffect(n,e)};nt.useMemo=function(n,e){return In.current.useMemo(n,e)};nt.useReducer=function(n,e,t){return In.current.useReducer(n,e,t)};nt.useRef=function(n){return In.current.useRef(n)};nt.useState=function(n){return In.current.useState(n)};nt.useSyncExternalStore=function(n,e,t){return In.current.useSyncExternalStore(n,e,t)};nt.useTransition=function(){return In.current.useTransition()};nt.version="18.3.1";qg.exports=nt;var uo=qg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vM=uo,_M=Symbol.for("react.element"),xM=Symbol.for("react.fragment"),MM=Object.prototype.hasOwnProperty,SM=vM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,yM={key:!0,ref:!0,__self:!0,__source:!0};function nv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)MM.call(e,i)&&!yM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:_M,type:n,key:s,ref:a,props:r,_owner:SM.current}}sc.Fragment=xM;sc.jsx=nv;sc.jsxs=nv;Yg.exports=sc;var iv=Yg.exports;const au={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},wM="arcade-sdk",EM="arcade-host",rv=2,Nf=/^[a-z][a-z0-9-]{1,23}$/,sv=4096;let ou={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:au,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},om=!1,Uf=new Set,Ff="",Of=null,co=!1,kf=null,to=!1,lu="",no=null;function cs(n){window.parent!==window&&window.parent.postMessage({ns:wM,v:rv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==EM||e.v!==rv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Uf=new Set(e.owned.filter(t=>typeof t=="string"&&Nf.test(t))),typeof e.saved=="string"&&e.saved.length<=sv&&(Ff=e.saved),to=e.store===!0,lu=typeof e.coin=="string"&&Nf.test(e.coin)?e.coin:"",no==null||no(),no=null):e.type==="continue"&&co&&Of?(co=!1,Of()):e.type==="pause"&&kf&&kf())});function TM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);no=()=>{window.clearTimeout(t),e()},cs({type:"hello"})})}const pn={ready(){om||(om=!0,cs({type:"ready"}))},gameplayStart(){co=!1,cs({type:"gameplayStart"})},gameOver(n,e){co=!e,cs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){ou=n},owns(n){return Uf.has(n)},setOwnedForPreview(n){Uf=new Set(n.filter(e=>Nf.test(e)))},onContinue(n){Of=n},onPause(n){kf=n},hasStore(){return to},hasContinue(){return to&&lu!==""},openStore(){to&&cs({type:"store"})},offerContinue(){to&&lu&&co&&cs({type:"store",item:lu})},loadSaved(){return Ff},save(n){n.length>sv||(Ff=n,cs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ou,stats:{...ou.stats},camera:[...ou.camera]}),writable:!1,configurable:!1});var av={exports:{}},ei={},ov={exports:{}},lv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(F,L){var P=F.length;F.push(L);e:for(;0<P;){var D=P-1>>>1,W=F[D];if(0<r(W,L))F[D]=L,F[P]=W,P=D;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var L=F[0],P=F.pop();if(P!==L){F[0]=P;e:for(var D=0,W=F.length,pe=W>>>1;D<pe;){var j=2*(D+1)-1,fe=F[j],Z=j+1,te=F[Z];if(0>r(fe,P))Z<W&&0>r(te,fe)?(F[D]=te,F[Z]=P,D=Z):(F[D]=fe,F[j]=P,D=j);else if(Z<W&&0>r(te,P))F[D]=te,F[Z]=P,D=Z;else break e}}return L}function r(F,L){var P=F.sortIndex-L.sortIndex;return P!==0?P:F.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],f=1,d=null,c=3,p=!1,v=!1,x=!1,_=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(F){for(var L=t(u);L!==null;){if(L.callback===null)i(u);else if(L.startTime<=F)i(u),L.sortIndex=L.expirationTime,e(l,L);else break;L=t(u)}}function y(F){if(x=!1,M(F),!v)if(t(l)!==null)v=!0,k(A);else{var L=t(u);L!==null&&C(y,L.startTime-F)}}function A(F,L){v=!1,x&&(x=!1,h(S),S=-1),p=!0;var P=c;try{for(M(L),d=t(l);d!==null&&(!(d.expirationTime>L)||F&&!U());){var D=d.callback;if(typeof D=="function"){d.callback=null,c=d.priorityLevel;var W=D(d.expirationTime<=L);L=n.unstable_now(),typeof W=="function"?d.callback=W:d===t(l)&&i(l),M(L)}else i(l);d=t(l)}if(d!==null)var pe=!0;else{var j=t(u);j!==null&&C(y,j.startTime-L),pe=!1}return pe}finally{d=null,c=P,p=!1}}var E=!1,g=null,S=-1,I=5,b=-1;function U(){return!(n.unstable_now()-b<I)}function z(){if(g!==null){var F=n.unstable_now();b=F;var L=!0;try{L=g(!0,F)}finally{L?Y():(E=!1,g=null)}}else E=!1}var Y;if(typeof m=="function")Y=function(){m(z)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,$=N.port2;N.port1.onmessage=z,Y=function(){$.postMessage(null)}}else Y=function(){_(z,0)};function k(F){g=F,E||(E=!0,Y())}function C(F,L){S=_(function(){F(n.unstable_now())},L)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(F){F.callback=null},n.unstable_continueExecution=function(){v||p||(v=!0,k(A))},n.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<F?Math.floor(1e3/F):5},n.unstable_getCurrentPriorityLevel=function(){return c},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(F){switch(c){case 1:case 2:case 3:var L=3;break;default:L=c}var P=c;c=L;try{return F()}finally{c=P}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(F,L){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var P=c;c=F;try{return L()}finally{c=P}},n.unstable_scheduleCallback=function(F,L,P){var D=n.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?D+P:D):P=D,F){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=P+W,F={id:f++,callback:L,priorityLevel:F,startTime:P,expirationTime:W,sortIndex:-1},P>D?(F.sortIndex=P,e(u,F),t(l)===null&&F===t(u)&&(x?(h(S),S=-1):x=!0,C(y,P-D))):(F.sortIndex=W,e(l,F),v||p||(v=!0,k(A))),F},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(F){var L=c;return function(){var P=c;c=L;try{return F.apply(this,arguments)}finally{c=P}}}})(lv);ov.exports=lv;var AM=ov.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bM=uo,jn=AM;function ve(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var uv=new Set,Ao={};function Rs(n,e){ga(n,e),ga(n+"Capture",e)}function ga(n,e){for(Ao[n]=e,n=0;n<e.length;n++)uv.add(e[n])}var cr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bf=Object.prototype.hasOwnProperty,RM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,lm={},um={};function CM(n){return Bf.call(um,n)?!0:Bf.call(lm,n)?!1:RM.test(n)?um[n]=!0:(lm[n]=!0,!1)}function PM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function LM(n,e,t,i){if(e===null||typeof e>"u"||PM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){fn[n]=new Dn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];fn[e]=new Dn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){fn[n]=new Dn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){fn[n]=new Dn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){fn[n]=new Dn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){fn[n]=new Dn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){fn[n]=new Dn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){fn[n]=new Dn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){fn[n]=new Dn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Rd=/[\-:]([a-z])/g;function Cd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Rd,Cd);fn[e]=new Dn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){fn[n]=new Dn(n,1,!1,n.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){fn[n]=new Dn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Pd(n,e,t,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(LM(e,t,r,i)&&(t=null),i||r===null?CM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var vr=bM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,fl=Symbol.for("react.element"),Zs=Symbol.for("react.portal"),Qs=Symbol.for("react.fragment"),Ld=Symbol.for("react.strict_mode"),zf=Symbol.for("react.profiler"),cv=Symbol.for("react.provider"),fv=Symbol.for("react.context"),Id=Symbol.for("react.forward_ref"),Hf=Symbol.for("react.suspense"),Gf=Symbol.for("react.suspense_list"),Dd=Symbol.for("react.memo"),br=Symbol.for("react.lazy"),hv=Symbol.for("react.offscreen"),cm=Symbol.iterator;function ka(n){return n===null||typeof n!="object"?null:(n=cm&&n[cm]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,Ac;function io(n){if(Ac===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ac=e&&e[1]||""}return`
`+Ac+n}var bc=!1;function Rc(n,e){if(!n||bc)return"";bc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{bc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?io(n):""}function IM(n){switch(n.tag){case 5:return io(n.type);case 16:return io("Lazy");case 13:return io("Suspense");case 19:return io("SuspenseList");case 0:case 2:case 15:return n=Rc(n.type,!1),n;case 11:return n=Rc(n.type.render,!1),n;case 1:return n=Rc(n.type,!0),n;default:return""}}function Vf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Qs:return"Fragment";case Zs:return"Portal";case zf:return"Profiler";case Ld:return"StrictMode";case Hf:return"Suspense";case Gf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case fv:return(n.displayName||"Context")+".Consumer";case cv:return(n._context.displayName||"Context")+".Provider";case Id:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Dd:return e=n.displayName||null,e!==null?e:Vf(n.type)||"Memo";case br:e=n._payload,n=n._init;try{return Vf(n(e))}catch{}}return null}function DM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Vf(e);case 8:return e===Ld?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function dv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function NM(n){var e=dv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function hl(n){n._valueTracker||(n._valueTracker=NM(n))}function pv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=dv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ru(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Wf(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function fm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=$r(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function mv(n,e){e=e.checked,e!=null&&Pd(n,"checked",e,!1)}function Xf(n,e){mv(n,e);var t=$r(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Yf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Yf(n,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function hm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Yf(n,e,t){(e!=="number"||Ru(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ro=Array.isArray;function la(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+$r(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function qf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function dm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ve(92));if(ro(t)){if(1<t.length)throw Error(ve(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:$r(t)}}function gv(n,e){var t=$r(e.value),i=$r(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function pm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function vv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $f(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?vv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var dl,_v=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(dl=dl||document.createElement("div"),dl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=dl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function bo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var fo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},UM=["Webkit","ms","Moz","O"];Object.keys(fo).forEach(function(n){UM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),fo[e]=fo[n]})});function xv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||fo.hasOwnProperty(n)&&fo[n]?(""+e).trim():e+"px"}function Mv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=xv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var FM=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Kf(n,e){if(e){if(FM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function Zf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qf=null;function Nd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Jf=null,ua=null,ca=null;function mm(n){if(n=il(n)){if(typeof Jf!="function")throw Error(ve(280));var e=n.stateNode;e&&(e=cc(e),Jf(n.stateNode,n.type,e))}}function Sv(n){ua?ca?ca.push(n):ca=[n]:ua=n}function yv(){if(ua){var n=ua,e=ca;if(ca=ua=null,mm(n),e)for(n=0;n<e.length;n++)mm(e[n])}}function wv(n,e){return n(e)}function Ev(){}var Cc=!1;function Tv(n,e,t){if(Cc)return n(e,t);Cc=!0;try{return wv(n,e,t)}finally{Cc=!1,(ua!==null||ca!==null)&&(Ev(),yv())}}function Ro(n,e){var t=n.stateNode;if(t===null)return null;var i=cc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ve(231,e,typeof t));return t}var jf=!1;if(cr)try{var Ba={};Object.defineProperty(Ba,"passive",{get:function(){jf=!0}}),window.addEventListener("test",Ba,Ba),window.removeEventListener("test",Ba,Ba)}catch{jf=!1}function OM(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(f){this.onError(f)}}var ho=!1,Cu=null,Pu=!1,eh=null,kM={onError:function(n){ho=!0,Cu=n}};function BM(n,e,t,i,r,s,a,o,l){ho=!1,Cu=null,OM.apply(kM,arguments)}function zM(n,e,t,i,r,s,a,o,l){if(BM.apply(this,arguments),ho){if(ho){var u=Cu;ho=!1,Cu=null}else throw Error(ve(198));Pu||(Pu=!0,eh=u)}}function Cs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Av(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function gm(n){if(Cs(n)!==n)throw Error(ve(188))}function HM(n){var e=n.alternate;if(!e){if(e=Cs(n),e===null)throw Error(ve(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return gm(r),n;if(s===i)return gm(r),e;s=s.sibling}throw Error(ve(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(ve(189))}}if(t.alternate!==i)throw Error(ve(190))}if(t.tag!==3)throw Error(ve(188));return t.stateNode.current===t?n:e}function bv(n){return n=HM(n),n!==null?Rv(n):null}function Rv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Rv(n);if(e!==null)return e;n=n.sibling}return null}var Cv=jn.unstable_scheduleCallback,vm=jn.unstable_cancelCallback,GM=jn.unstable_shouldYield,VM=jn.unstable_requestPaint,zt=jn.unstable_now,WM=jn.unstable_getCurrentPriorityLevel,Ud=jn.unstable_ImmediatePriority,Pv=jn.unstable_UserBlockingPriority,Lu=jn.unstable_NormalPriority,XM=jn.unstable_LowPriority,Lv=jn.unstable_IdlePriority,ac=null,Wi=null;function YM(n){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(ac,n,void 0,(n.current.flags&128)===128)}catch{}}var Ci=Math.clz32?Math.clz32:KM,qM=Math.log,$M=Math.LN2;function KM(n){return n>>>=0,n===0?32:31-(qM(n)/$M|0)|0}var pl=64,ml=4194304;function so(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Iu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=so(o):(s&=a,s!==0&&(i=so(s)))}else a=t&~r,a!==0?i=so(a):s!==0&&(i=so(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ci(e),r=1<<t,i|=n[t],e&=~r;return i}function ZM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function QM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Ci(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=ZM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function th(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Iv(){var n=pl;return pl<<=1,!(pl&4194240)&&(pl=64),n}function Pc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function tl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ci(e),n[e]=t}function JM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ci(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Fd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ci(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Mt=0;function Dv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Nv,Od,Uv,Fv,Ov,nh=!1,gl=[],zr=null,Hr=null,Gr=null,Co=new Map,Po=new Map,Lr=[],jM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _m(n,e){switch(n){case"focusin":case"focusout":zr=null;break;case"dragenter":case"dragleave":Hr=null;break;case"mouseover":case"mouseout":Gr=null;break;case"pointerover":case"pointerout":Co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Po.delete(e.pointerId)}}function za(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&Od(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function eS(n,e,t,i,r){switch(e){case"focusin":return zr=za(zr,n,e,t,i,r),!0;case"dragenter":return Hr=za(Hr,n,e,t,i,r),!0;case"mouseover":return Gr=za(Gr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Co.set(s,za(Co.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Po.set(s,za(Po.get(s)||null,n,e,t,i,r)),!0}return!1}function kv(n){var e=ms(n.target);if(e!==null){var t=Cs(e);if(t!==null){if(e=t.tag,e===13){if(e=Av(t),e!==null){n.blockedOn=e,Ov(n.priority,function(){Uv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function uu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ih(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Qf=i,t.target.dispatchEvent(i),Qf=null}else return e=il(t),e!==null&&Od(e),n.blockedOn=t,!1;e.shift()}return!0}function xm(n,e,t){uu(n)&&t.delete(e)}function tS(){nh=!1,zr!==null&&uu(zr)&&(zr=null),Hr!==null&&uu(Hr)&&(Hr=null),Gr!==null&&uu(Gr)&&(Gr=null),Co.forEach(xm),Po.forEach(xm)}function Ha(n,e){n.blockedOn===e&&(n.blockedOn=null,nh||(nh=!0,jn.unstable_scheduleCallback(jn.unstable_NormalPriority,tS)))}function Lo(n){function e(r){return Ha(r,n)}if(0<gl.length){Ha(gl[0],n);for(var t=1;t<gl.length;t++){var i=gl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(zr!==null&&Ha(zr,n),Hr!==null&&Ha(Hr,n),Gr!==null&&Ha(Gr,n),Co.forEach(e),Po.forEach(e),t=0;t<Lr.length;t++)i=Lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Lr.length&&(t=Lr[0],t.blockedOn===null);)kv(t),t.blockedOn===null&&Lr.shift()}var fa=vr.ReactCurrentBatchConfig,Du=!0;function nS(n,e,t,i){var r=Mt,s=fa.transition;fa.transition=null;try{Mt=1,kd(n,e,t,i)}finally{Mt=r,fa.transition=s}}function iS(n,e,t,i){var r=Mt,s=fa.transition;fa.transition=null;try{Mt=4,kd(n,e,t,i)}finally{Mt=r,fa.transition=s}}function kd(n,e,t,i){if(Du){var r=ih(n,e,t,i);if(r===null)zc(n,e,i,Nu,t),_m(n,i);else if(eS(r,n,e,t,i))i.stopPropagation();else if(_m(n,i),e&4&&-1<jM.indexOf(n)){for(;r!==null;){var s=il(r);if(s!==null&&Nv(s),s=ih(n,e,t,i),s===null&&zc(n,e,i,Nu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else zc(n,e,i,null,t)}}var Nu=null;function ih(n,e,t,i){if(Nu=null,n=Nd(i),n=ms(n),n!==null)if(e=Cs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Av(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Nu=n,null}function Bv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(WM()){case Ud:return 1;case Pv:return 4;case Lu:case XM:return 16;case Lv:return 536870912;default:return 16}default:return 16}}var Ur=null,Bd=null,cu=null;function zv(){if(cu)return cu;var n,e=Bd,t=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return cu=r.slice(n,1<i?1-i:void 0)}function fu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function vl(){return!0}function Mm(){return!1}function ti(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vl:Mm,this.isPropagationStopped=Mm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=vl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=vl)},persist:function(){},isPersistent:vl}),e}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zd=ti(Ia),nl=kt({},Ia,{view:0,detail:0}),rS=ti(nl),Lc,Ic,Ga,oc=kt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ga&&(Ga&&n.type==="mousemove"?(Lc=n.screenX-Ga.screenX,Ic=n.screenY-Ga.screenY):Ic=Lc=0,Ga=n),Lc)},movementY:function(n){return"movementY"in n?n.movementY:Ic}}),Sm=ti(oc),sS=kt({},oc,{dataTransfer:0}),aS=ti(sS),oS=kt({},nl,{relatedTarget:0}),Dc=ti(oS),lS=kt({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),uS=ti(lS),cS=kt({},Ia,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fS=ti(cS),hS=kt({},Ia,{data:0}),ym=ti(hS),dS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=mS[n])?!!e[n]:!1}function Hd(){return gS}var vS=kt({},nl,{key:function(n){if(n.key){var e=dS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=fu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?pS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hd,charCode:function(n){return n.type==="keypress"?fu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?fu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_S=ti(vS),xS=kt({},oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=ti(xS),MS=kt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hd}),SS=ti(MS),yS=kt({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),wS=ti(yS),ES=kt({},oc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),TS=ti(ES),AS=[9,13,27,32],Gd=cr&&"CompositionEvent"in window,po=null;cr&&"documentMode"in document&&(po=document.documentMode);var bS=cr&&"TextEvent"in window&&!po,Hv=cr&&(!Gd||po&&8<po&&11>=po),Em=" ",Tm=!1;function Gv(n,e){switch(n){case"keyup":return AS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Js=!1;function RS(n,e){switch(n){case"compositionend":return Vv(e);case"keypress":return e.which!==32?null:(Tm=!0,Em);case"textInput":return n=e.data,n===Em&&Tm?null:n;default:return null}}function CS(n,e){if(Js)return n==="compositionend"||!Gd&&Gv(n,e)?(n=zv(),cu=Bd=Ur=null,Js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Hv&&e.locale!=="ko"?null:e.data;default:return null}}var PS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!PS[n.type]:e==="textarea"}function Wv(n,e,t,i){Sv(i),e=Uu(e,"onChange"),0<e.length&&(t=new zd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var mo=null,Io=null;function LS(n){t_(n,0)}function lc(n){var e=ta(n);if(pv(e))return n}function IS(n,e){if(n==="change")return e}var Xv=!1;if(cr){var Nc;if(cr){var Uc="oninput"in document;if(!Uc){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),Uc=typeof bm.oninput=="function"}Nc=Uc}else Nc=!1;Xv=Nc&&(!document.documentMode||9<document.documentMode)}function Rm(){mo&&(mo.detachEvent("onpropertychange",Yv),Io=mo=null)}function Yv(n){if(n.propertyName==="value"&&lc(Io)){var e=[];Wv(e,Io,n,Nd(n)),Tv(LS,e)}}function DS(n,e,t){n==="focusin"?(Rm(),mo=e,Io=t,mo.attachEvent("onpropertychange",Yv)):n==="focusout"&&Rm()}function NS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return lc(Io)}function US(n,e){if(n==="click")return lc(e)}function FS(n,e){if(n==="input"||n==="change")return lc(e)}function OS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Li=typeof Object.is=="function"?Object.is:OS;function Do(n,e){if(Li(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Bf.call(e,r)||!Li(n[r],e[r]))return!1}return!0}function Cm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Pm(n,e){var t=Cm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Cm(t)}}function qv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?qv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function $v(){for(var n=window,e=Ru();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ru(n.document)}return e}function Vd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function kS(n){var e=$v(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&qv(t.ownerDocument.documentElement,t)){if(i!==null&&Vd(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Pm(t,s);var a=Pm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var BS=cr&&"documentMode"in document&&11>=document.documentMode,js=null,rh=null,go=null,sh=!1;function Lm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;sh||js==null||js!==Ru(i)||(i=js,"selectionStart"in i&&Vd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),go&&Do(go,i)||(go=i,i=Uu(rh,"onSelect"),0<i.length&&(e=new zd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=js)))}function _l(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ea={animationend:_l("Animation","AnimationEnd"),animationiteration:_l("Animation","AnimationIteration"),animationstart:_l("Animation","AnimationStart"),transitionend:_l("Transition","TransitionEnd")},Fc={},Kv={};cr&&(Kv=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function uc(n){if(Fc[n])return Fc[n];if(!ea[n])return n;var e=ea[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Kv)return Fc[n]=e[t];return n}var Zv=uc("animationend"),Qv=uc("animationiteration"),Jv=uc("animationstart"),jv=uc("transitionend"),e_=new Map,Im="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(n,e){e_.set(n,e),Rs(e,[n])}for(var Oc=0;Oc<Im.length;Oc++){var kc=Im[Oc],zS=kc.toLowerCase(),HS=kc[0].toUpperCase()+kc.slice(1);Qr(zS,"on"+HS)}Qr(Zv,"onAnimationEnd");Qr(Qv,"onAnimationIteration");Qr(Jv,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(jv,"onTransitionEnd");ga("onMouseEnter",["mouseout","mouseover"]);ga("onMouseLeave",["mouseout","mouseover"]);ga("onPointerEnter",["pointerout","pointerover"]);ga("onPointerLeave",["pointerout","pointerover"]);Rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ao));function Dm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,zM(i,e,void 0,n),n.currentTarget=null}function t_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,o,u),s=l}}}if(Pu)throw n=eh,Pu=!1,eh=null,n}function Rt(n,e){var t=e[ch];t===void 0&&(t=e[ch]=new Set);var i=n+"__bubble";t.has(i)||(n_(e,n,2,!1),t.add(i))}function Bc(n,e,t){var i=0;e&&(i|=4),n_(t,n,i,e)}var xl="_reactListening"+Math.random().toString(36).slice(2);function No(n){if(!n[xl]){n[xl]=!0,uv.forEach(function(t){t!=="selectionchange"&&(GS.has(t)||Bc(t,!1,n),Bc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[xl]||(e[xl]=!0,Bc("selectionchange",!1,e))}}function n_(n,e,t,i){switch(Bv(e)){case 1:var r=nS;break;case 4:r=iS;break;default:r=kd}t=r.bind(null,e,t,n),r=void 0,!jf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function zc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ms(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Tv(function(){var u=s,f=Nd(t),d=[];e:{var c=e_.get(n);if(c!==void 0){var p=zd,v=n;switch(n){case"keypress":if(fu(t)===0)break e;case"keydown":case"keyup":p=_S;break;case"focusin":v="focus",p=Dc;break;case"focusout":v="blur",p=Dc;break;case"beforeblur":case"afterblur":p=Dc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=aS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=SS;break;case Zv:case Qv:case Jv:p=uS;break;case jv:p=wS;break;case"scroll":p=rS;break;case"wheel":p=TS;break;case"copy":case"cut":case"paste":p=fS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=wm}var x=(e&4)!==0,_=!x&&n==="scroll",h=x?c!==null?c+"Capture":null:c;x=[];for(var m=u,M;m!==null;){M=m;var y=M.stateNode;if(M.tag===5&&y!==null&&(M=y,h!==null&&(y=Ro(m,h),y!=null&&x.push(Uo(m,y,M)))),_)break;m=m.return}0<x.length&&(c=new p(c,v,null,t,f),d.push({event:c,listeners:x}))}}if(!(e&7)){e:{if(c=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",c&&t!==Qf&&(v=t.relatedTarget||t.fromElement)&&(ms(v)||v[fr]))break e;if((p||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,p?(v=t.relatedTarget||t.toElement,p=u,v=v?ms(v):null,v!==null&&(_=Cs(v),v!==_||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=u),p!==v)){if(x=Sm,y="onMouseLeave",h="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(x=wm,y="onPointerLeave",h="onPointerEnter",m="pointer"),_=p==null?c:ta(p),M=v==null?c:ta(v),c=new x(y,m+"leave",p,t,f),c.target=_,c.relatedTarget=M,y=null,ms(f)===u&&(x=new x(h,m+"enter",v,t,f),x.target=M,x.relatedTarget=_,y=x),_=y,p&&v)t:{for(x=p,h=v,m=0,M=x;M;M=Is(M))m++;for(M=0,y=h;y;y=Is(y))M++;for(;0<m-M;)x=Is(x),m--;for(;0<M-m;)h=Is(h),M--;for(;m--;){if(x===h||h!==null&&x===h.alternate)break t;x=Is(x),h=Is(h)}x=null}else x=null;p!==null&&Nm(d,c,p,x,!1),v!==null&&_!==null&&Nm(d,_,v,x,!0)}}e:{if(c=u?ta(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var A=IS;else if(Am(c))if(Xv)A=FS;else{A=NS;var E=DS}else(p=c.nodeName)&&p.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(A=US);if(A&&(A=A(n,u))){Wv(d,A,t,f);break e}E&&E(n,c,u),n==="focusout"&&(E=c._wrapperState)&&E.controlled&&c.type==="number"&&Yf(c,"number",c.value)}switch(E=u?ta(u):window,n){case"focusin":(Am(E)||E.contentEditable==="true")&&(js=E,rh=u,go=null);break;case"focusout":go=rh=js=null;break;case"mousedown":sh=!0;break;case"contextmenu":case"mouseup":case"dragend":sh=!1,Lm(d,t,f);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":Lm(d,t,f)}var g;if(Gd)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Js?Gv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Hv&&t.locale!=="ko"&&(Js||S!=="onCompositionStart"?S==="onCompositionEnd"&&Js&&(g=zv()):(Ur=f,Bd="value"in Ur?Ur.value:Ur.textContent,Js=!0)),E=Uu(u,S),0<E.length&&(S=new ym(S,n,null,t,f),d.push({event:S,listeners:E}),g?S.data=g:(g=Vv(t),g!==null&&(S.data=g)))),(g=bS?RS(n,t):CS(n,t))&&(u=Uu(u,"onBeforeInput"),0<u.length&&(f=new ym("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=g))}t_(d,e)})}function Uo(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Uu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ro(n,t),s!=null&&i.unshift(Uo(n,s,r)),s=Ro(n,e),s!=null&&i.push(Uo(n,s,r))),n=n.return}return i}function Is(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Nm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Ro(t,s),l!=null&&a.unshift(Uo(t,l,o))):r||(l=Ro(t,s),l!=null&&a.push(Uo(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var VS=/\r\n?/g,WS=/\u0000|\uFFFD/g;function Um(n){return(typeof n=="string"?n:""+n).replace(VS,`
`).replace(WS,"")}function Ml(n,e,t){if(e=Um(e),Um(n)!==e&&t)throw Error(ve(425))}function Fu(){}var ah=null,oh=null;function lh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var uh=typeof setTimeout=="function"?setTimeout:void 0,XS=typeof clearTimeout=="function"?clearTimeout:void 0,Fm=typeof Promise=="function"?Promise:void 0,YS=typeof queueMicrotask=="function"?queueMicrotask:typeof Fm<"u"?function(n){return Fm.resolve(null).then(n).catch(qS)}:uh;function qS(n){setTimeout(function(){throw n})}function Hc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Lo(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Lo(e)}function Vr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Om(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Da=Math.random().toString(36).slice(2),Hi="__reactFiber$"+Da,Fo="__reactProps$"+Da,fr="__reactContainer$"+Da,ch="__reactEvents$"+Da,$S="__reactListeners$"+Da,KS="__reactHandles$"+Da;function ms(n){var e=n[Hi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[fr]||t[Hi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Om(n);n!==null;){if(t=n[Hi])return t;n=Om(n)}return e}n=t,t=n.parentNode}return null}function il(n){return n=n[Hi]||n[fr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ta(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ve(33))}function cc(n){return n[Fo]||null}var fh=[],na=-1;function Jr(n){return{current:n}}function Ct(n){0>na||(n.current=fh[na],fh[na]=null,na--)}function bt(n,e){na++,fh[na]=n.current,n.current=e}var Kr={},wn=Jr(Kr),Bn=Jr(!1),Ss=Kr;function va(n,e){var t=n.type.contextTypes;if(!t)return Kr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function zn(n){return n=n.childContextTypes,n!=null}function Ou(){Ct(Bn),Ct(wn)}function km(n,e,t){if(wn.current!==Kr)throw Error(ve(168));bt(wn,e),bt(Bn,t)}function i_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,DM(n)||"Unknown",r));return kt({},t,i)}function ku(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Kr,Ss=wn.current,bt(wn,n),bt(Bn,Bn.current),!0}function Bm(n,e,t){var i=n.stateNode;if(!i)throw Error(ve(169));t?(n=i_(n,e,Ss),i.__reactInternalMemoizedMergedChildContext=n,Ct(Bn),Ct(wn),bt(wn,n)):Ct(Bn),bt(Bn,t)}var nr=null,fc=!1,Gc=!1;function r_(n){nr===null?nr=[n]:nr.push(n)}function ZS(n){fc=!0,r_(n)}function jr(){if(!Gc&&nr!==null){Gc=!0;var n=0,e=Mt;try{var t=nr;for(Mt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}nr=null,fc=!1}catch(r){throw nr!==null&&(nr=nr.slice(n+1)),Cv(Ud,jr),r}finally{Mt=e,Gc=!1}}return null}var ia=[],ra=0,Bu=null,zu=0,si=[],ai=0,ys=null,ir=1,rr="";function fs(n,e){ia[ra++]=zu,ia[ra++]=Bu,Bu=n,zu=e}function s_(n,e,t){si[ai++]=ir,si[ai++]=rr,si[ai++]=ys,ys=n;var i=ir;n=rr;var r=32-Ci(i)-1;i&=~(1<<r),t+=1;var s=32-Ci(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,ir=1<<32-Ci(e)+r|t<<r|i,rr=s+n}else ir=1<<s|t<<r|i,rr=n}function Wd(n){n.return!==null&&(fs(n,1),s_(n,1,0))}function Xd(n){for(;n===Bu;)Bu=ia[--ra],ia[ra]=null,zu=ia[--ra],ia[ra]=null;for(;n===ys;)ys=si[--ai],si[ai]=null,rr=si[--ai],si[ai]=null,ir=si[--ai],si[ai]=null}var Jn=null,Qn=null,Lt=!1,Ti=null;function a_(n,e){var t=li(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function zm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Jn=n,Qn=Vr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Jn=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:ir,overflow:rr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=li(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Jn=n,Qn=null,!0):!1;default:return!1}}function hh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function dh(n){if(Lt){var e=Qn;if(e){var t=e;if(!zm(n,e)){if(hh(n))throw Error(ve(418));e=Vr(t.nextSibling);var i=Jn;e&&zm(n,e)?a_(i,t):(n.flags=n.flags&-4097|2,Lt=!1,Jn=n)}}else{if(hh(n))throw Error(ve(418));n.flags=n.flags&-4097|2,Lt=!1,Jn=n}}}function Hm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function Sl(n){if(n!==Jn)return!1;if(!Lt)return Hm(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!lh(n.type,n.memoizedProps)),e&&(e=Qn)){if(hh(n))throw o_(),Error(ve(418));for(;e;)a_(n,e),e=Vr(e.nextSibling)}if(Hm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ve(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=Vr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=Jn?Vr(n.stateNode.nextSibling):null;return!0}function o_(){for(var n=Qn;n;)n=Vr(n.nextSibling)}function _a(){Qn=Jn=null,Lt=!1}function Yd(n){Ti===null?Ti=[n]:Ti.push(n)}var QS=vr.ReactCurrentBatchConfig;function Va(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ve(309));var i=t.stateNode}if(!i)throw Error(ve(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(ve(284));if(!t._owner)throw Error(ve(290,n))}return n}function yl(n,e){throw n=Object.prototype.toString.call(e),Error(ve(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Gm(n){var e=n._init;return e(n._payload)}function l_(n){function e(h,m){if(n){var M=h.deletions;M===null?(h.deletions=[m],h.flags|=16):M.push(m)}}function t(h,m){if(!n)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function r(h,m){return h=qr(h,m),h.index=0,h.sibling=null,h}function s(h,m,M){return h.index=M,n?(M=h.alternate,M!==null?(M=M.index,M<m?(h.flags|=2,m):M):(h.flags|=2,m)):(h.flags|=1048576,m)}function a(h){return n&&h.alternate===null&&(h.flags|=2),h}function o(h,m,M,y){return m===null||m.tag!==6?(m=Kc(M,h.mode,y),m.return=h,m):(m=r(m,M),m.return=h,m)}function l(h,m,M,y){var A=M.type;return A===Qs?f(h,m,M.props.children,y,M.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===br&&Gm(A)===m.type)?(y=r(m,M.props),y.ref=Va(h,m,M),y.return=h,y):(y=_u(M.type,M.key,M.props,null,h.mode,y),y.ref=Va(h,m,M),y.return=h,y)}function u(h,m,M,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==M.containerInfo||m.stateNode.implementation!==M.implementation?(m=Zc(M,h.mode,y),m.return=h,m):(m=r(m,M.children||[]),m.return=h,m)}function f(h,m,M,y,A){return m===null||m.tag!==7?(m=xs(M,h.mode,y,A),m.return=h,m):(m=r(m,M),m.return=h,m)}function d(h,m,M){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Kc(""+m,h.mode,M),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case fl:return M=_u(m.type,m.key,m.props,null,h.mode,M),M.ref=Va(h,null,m),M.return=h,M;case Zs:return m=Zc(m,h.mode,M),m.return=h,m;case br:var y=m._init;return d(h,y(m._payload),M)}if(ro(m)||ka(m))return m=xs(m,h.mode,M,null),m.return=h,m;yl(h,m)}return null}function c(h,m,M,y){var A=m!==null?m.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return A!==null?null:o(h,m,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case fl:return M.key===A?l(h,m,M,y):null;case Zs:return M.key===A?u(h,m,M,y):null;case br:return A=M._init,c(h,m,A(M._payload),y)}if(ro(M)||ka(M))return A!==null?null:f(h,m,M,y,null);yl(h,M)}return null}function p(h,m,M,y,A){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(M)||null,o(m,h,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case fl:return h=h.get(y.key===null?M:y.key)||null,l(m,h,y,A);case Zs:return h=h.get(y.key===null?M:y.key)||null,u(m,h,y,A);case br:var E=y._init;return p(h,m,M,E(y._payload),A)}if(ro(y)||ka(y))return h=h.get(M)||null,f(m,h,y,A,null);yl(m,y)}return null}function v(h,m,M,y){for(var A=null,E=null,g=m,S=m=0,I=null;g!==null&&S<M.length;S++){g.index>S?(I=g,g=null):I=g.sibling;var b=c(h,g,M[S],y);if(b===null){g===null&&(g=I);break}n&&g&&b.alternate===null&&e(h,g),m=s(b,m,S),E===null?A=b:E.sibling=b,E=b,g=I}if(S===M.length)return t(h,g),Lt&&fs(h,S),A;if(g===null){for(;S<M.length;S++)g=d(h,M[S],y),g!==null&&(m=s(g,m,S),E===null?A=g:E.sibling=g,E=g);return Lt&&fs(h,S),A}for(g=i(h,g);S<M.length;S++)I=p(g,h,S,M[S],y),I!==null&&(n&&I.alternate!==null&&g.delete(I.key===null?S:I.key),m=s(I,m,S),E===null?A=I:E.sibling=I,E=I);return n&&g.forEach(function(U){return e(h,U)}),Lt&&fs(h,S),A}function x(h,m,M,y){var A=ka(M);if(typeof A!="function")throw Error(ve(150));if(M=A.call(M),M==null)throw Error(ve(151));for(var E=A=null,g=m,S=m=0,I=null,b=M.next();g!==null&&!b.done;S++,b=M.next()){g.index>S?(I=g,g=null):I=g.sibling;var U=c(h,g,b.value,y);if(U===null){g===null&&(g=I);break}n&&g&&U.alternate===null&&e(h,g),m=s(U,m,S),E===null?A=U:E.sibling=U,E=U,g=I}if(b.done)return t(h,g),Lt&&fs(h,S),A;if(g===null){for(;!b.done;S++,b=M.next())b=d(h,b.value,y),b!==null&&(m=s(b,m,S),E===null?A=b:E.sibling=b,E=b);return Lt&&fs(h,S),A}for(g=i(h,g);!b.done;S++,b=M.next())b=p(g,h,S,b.value,y),b!==null&&(n&&b.alternate!==null&&g.delete(b.key===null?S:b.key),m=s(b,m,S),E===null?A=b:E.sibling=b,E=b);return n&&g.forEach(function(z){return e(h,z)}),Lt&&fs(h,S),A}function _(h,m,M,y){if(typeof M=="object"&&M!==null&&M.type===Qs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case fl:e:{for(var A=M.key,E=m;E!==null;){if(E.key===A){if(A=M.type,A===Qs){if(E.tag===7){t(h,E.sibling),m=r(E,M.props.children),m.return=h,h=m;break e}}else if(E.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===br&&Gm(A)===E.type){t(h,E.sibling),m=r(E,M.props),m.ref=Va(h,E,M),m.return=h,h=m;break e}t(h,E);break}else e(h,E);E=E.sibling}M.type===Qs?(m=xs(M.props.children,h.mode,y,M.key),m.return=h,h=m):(y=_u(M.type,M.key,M.props,null,h.mode,y),y.ref=Va(h,m,M),y.return=h,h=y)}return a(h);case Zs:e:{for(E=M.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===M.containerInfo&&m.stateNode.implementation===M.implementation){t(h,m.sibling),m=r(m,M.children||[]),m.return=h,h=m;break e}else{t(h,m);break}else e(h,m);m=m.sibling}m=Zc(M,h.mode,y),m.return=h,h=m}return a(h);case br:return E=M._init,_(h,m,E(M._payload),y)}if(ro(M))return v(h,m,M,y);if(ka(M))return x(h,m,M,y);yl(h,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,m!==null&&m.tag===6?(t(h,m.sibling),m=r(m,M),m.return=h,h=m):(t(h,m),m=Kc(M,h.mode,y),m.return=h,h=m),a(h)):t(h,m)}return _}var xa=l_(!0),u_=l_(!1),Hu=Jr(null),Gu=null,sa=null,qd=null;function $d(){qd=sa=Gu=null}function Kd(n){var e=Hu.current;Ct(Hu),n._currentValue=e}function ph(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ha(n,e){Gu=n,qd=sa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(On=!0),n.firstContext=null)}function ci(n){var e=n._currentValue;if(qd!==n)if(n={context:n,memoizedValue:e,next:null},sa===null){if(Gu===null)throw Error(ve(308));sa=n,Gu.dependencies={lanes:0,firstContext:n}}else sa=sa.next=n;return e}var gs=null;function Zd(n){gs===null?gs=[n]:gs.push(n)}function c_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Zd(e)):(t.next=r.next,r.next=t),e.interleaved=t,hr(n,i)}function hr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Rr=!1;function Qd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function f_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function or(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,hr(n,t)}return r=i.interleaved,r===null?(e.next=e,Zd(i)):(e.next=r.next,r.next=e),i.interleaved=e,hr(n,t)}function hu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Fd(n,t)}}function Vm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Vu(n,e,t,i){var r=n.updateQueue;Rr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var f=n.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,f=u=l=null,o=s;do{var c=o.lane,p=o.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=n,x=o;switch(c=e,p=t,x.tag){case 1:if(v=x.payload,typeof v=="function"){d=v.call(p,d,c);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,c=typeof v=="function"?v.call(p,d,c):v,c==null)break e;d=kt({},d,c);break e;case 2:Rr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,c=r.effects,c===null?r.effects=[o]:c.push(o))}else p={eventTime:p,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=p,l=d):f=f.next=p,a|=c;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;c=o,o=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Es|=a,n.lanes=a,n.memoizedState=d}}function Wm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var rl={},Xi=Jr(rl),Oo=Jr(rl),ko=Jr(rl);function vs(n){if(n===rl)throw Error(ve(174));return n}function Jd(n,e){switch(bt(ko,e),bt(Oo,n),bt(Xi,rl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:$f(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=$f(e,n)}Ct(Xi),bt(Xi,e)}function Ma(){Ct(Xi),Ct(Oo),Ct(ko)}function h_(n){vs(ko.current);var e=vs(Xi.current),t=$f(e,n.type);e!==t&&(bt(Oo,n),bt(Xi,t))}function jd(n){Oo.current===n&&(Ct(Xi),Ct(Oo))}var Nt=Jr(0);function Wu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vc=[];function ep(){for(var n=0;n<Vc.length;n++)Vc[n]._workInProgressVersionPrimary=null;Vc.length=0}var du=vr.ReactCurrentDispatcher,Wc=vr.ReactCurrentBatchConfig,ws=0,Ot=null,qt=null,tn=null,Xu=!1,vo=!1,Bo=0,JS=0;function mn(){throw Error(ve(321))}function tp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Li(n[t],e[t]))return!1;return!0}function np(n,e,t,i,r,s){if(ws=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,du.current=n===null||n.memoizedState===null?ny:iy,n=t(i,r),vo){s=0;do{if(vo=!1,Bo=0,25<=s)throw Error(ve(301));s+=1,tn=qt=null,e.updateQueue=null,du.current=ry,n=t(i,r)}while(vo)}if(du.current=Yu,e=qt!==null&&qt.next!==null,ws=0,tn=qt=Ot=null,Xu=!1,e)throw Error(ve(300));return n}function ip(){var n=Bo!==0;return Bo=0,n}function ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Ot.memoizedState=tn=n:tn=tn.next=n,tn}function fi(){if(qt===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=qt.next;var e=tn===null?Ot.memoizedState:tn.next;if(e!==null)tn=e,qt=n;else{if(n===null)throw Error(ve(310));qt=n,n={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},tn===null?Ot.memoizedState=tn=n:tn=tn.next=n}return tn}function zo(n,e){return typeof e=="function"?e(n):e}function Xc(n){var e=fi(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var f=u.lane;if((ws&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Ot.lanes|=f,Es|=f}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Li(i,e.memoizedState)||(On=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,Es|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Yc(n){var e=fi(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Li(s,e.memoizedState)||(On=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function d_(){}function p_(n,e){var t=Ot,i=fi(),r=e(),s=!Li(i.memoizedState,r);if(s&&(i.memoizedState=r,On=!0),i=i.queue,rp(v_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||tn!==null&&tn.memoizedState.tag&1){if(t.flags|=2048,Ho(9,g_.bind(null,t,i,r,e),void 0,null),sn===null)throw Error(ve(349));ws&30||m_(t,e,r)}return r}function m_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function g_(n,e,t,i){e.value=t,e.getSnapshot=i,__(e)&&x_(n)}function v_(n,e,t){return t(function(){__(e)&&x_(n)})}function __(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Li(n,t)}catch{return!0}}function x_(n){var e=hr(n,1);e!==null&&Pi(e,n,1,-1)}function Xm(n){var e=ki();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:n},e.queue=n,n=n.dispatch=ty.bind(null,Ot,n),[e.memoizedState,n]}function Ho(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function M_(){return fi().memoizedState}function pu(n,e,t,i){var r=ki();Ot.flags|=n,r.memoizedState=Ho(1|e,t,void 0,i===void 0?null:i)}function hc(n,e,t,i){var r=fi();i=i===void 0?null:i;var s=void 0;if(qt!==null){var a=qt.memoizedState;if(s=a.destroy,i!==null&&tp(i,a.deps)){r.memoizedState=Ho(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=Ho(1|e,t,s,i)}function Ym(n,e){return pu(8390656,8,n,e)}function rp(n,e){return hc(2048,8,n,e)}function S_(n,e){return hc(4,2,n,e)}function y_(n,e){return hc(4,4,n,e)}function w_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function E_(n,e,t){return t=t!=null?t.concat([n]):null,hc(4,4,w_.bind(null,e,n),t)}function sp(){}function T_(n,e){var t=fi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&tp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function A_(n,e){var t=fi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&tp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function b_(n,e,t){return ws&21?(Li(t,e)||(t=Iv(),Ot.lanes|=t,Es|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=t)}function jS(n,e){var t=Mt;Mt=t!==0&&4>t?t:4,n(!0);var i=Wc.transition;Wc.transition={};try{n(!1),e()}finally{Mt=t,Wc.transition=i}}function R_(){return fi().memoizedState}function ey(n,e,t){var i=Yr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},C_(n))P_(e,t);else if(t=c_(n,e,t,i),t!==null){var r=Pn();Pi(t,n,i,r),L_(t,e,i)}}function ty(n,e,t){var i=Yr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(C_(n))P_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Li(o,a)){var l=e.interleaved;l===null?(r.next=r,Zd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=c_(n,e,r,i),t!==null&&(r=Pn(),Pi(t,n,i,r),L_(t,e,i))}}function C_(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function P_(n,e){vo=Xu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function L_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Fd(n,t)}}var Yu={readContext:ci,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},ny={readContext:ci,useCallback:function(n,e){return ki().memoizedState=[n,e===void 0?null:e],n},useContext:ci,useEffect:Ym,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,pu(4194308,4,w_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return pu(4194308,4,n,e)},useInsertionEffect:function(n,e){return pu(4,2,n,e)},useMemo:function(n,e){var t=ki();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ki();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=ey.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=ki();return n={current:n},e.memoizedState=n},useState:Xm,useDebugValue:sp,useDeferredValue:function(n){return ki().memoizedState=n},useTransition:function(){var n=Xm(!1),e=n[0];return n=jS.bind(null,n[1]),ki().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=ki();if(Lt){if(t===void 0)throw Error(ve(407));t=t()}else{if(t=e(),sn===null)throw Error(ve(349));ws&30||m_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Ym(v_.bind(null,i,s,n),[n]),i.flags|=2048,Ho(9,g_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ki(),e=sn.identifierPrefix;if(Lt){var t=rr,i=ir;t=(i&~(1<<32-Ci(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Bo++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=JS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},iy={readContext:ci,useCallback:T_,useContext:ci,useEffect:rp,useImperativeHandle:E_,useInsertionEffect:S_,useLayoutEffect:y_,useMemo:A_,useReducer:Xc,useRef:M_,useState:function(){return Xc(zo)},useDebugValue:sp,useDeferredValue:function(n){var e=fi();return b_(e,qt.memoizedState,n)},useTransition:function(){var n=Xc(zo)[0],e=fi().memoizedState;return[n,e]},useMutableSource:d_,useSyncExternalStore:p_,useId:R_,unstable_isNewReconciler:!1},ry={readContext:ci,useCallback:T_,useContext:ci,useEffect:rp,useImperativeHandle:E_,useInsertionEffect:S_,useLayoutEffect:y_,useMemo:A_,useReducer:Yc,useRef:M_,useState:function(){return Yc(zo)},useDebugValue:sp,useDeferredValue:function(n){var e=fi();return qt===null?e.memoizedState=n:b_(e,qt.memoizedState,n)},useTransition:function(){var n=Yc(zo)[0],e=fi().memoizedState;return[n,e]},useMutableSource:d_,useSyncExternalStore:p_,useId:R_,unstable_isNewReconciler:!1};function wi(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function mh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var dc={isMounted:function(n){return(n=n._reactInternals)?Cs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Pn(),r=Yr(n),s=or(i,r);s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Pi(e,n,r,i),hu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Pn(),r=Yr(n),s=or(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Pi(e,n,r,i),hu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Pn(),i=Yr(n),r=or(t,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(n,r,i),e!==null&&(Pi(e,n,i,t),hu(e,n,i))}};function qm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Do(t,i)||!Do(r,s):!0}function I_(n,e,t){var i=!1,r=Kr,s=e.contextType;return typeof s=="object"&&s!==null?s=ci(s):(r=zn(e)?Ss:wn.current,i=e.contextTypes,s=(i=i!=null)?va(n,r):Kr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=dc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function $m(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&dc.enqueueReplaceState(e,e.state,null)}function gh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Qd(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ci(s):(s=zn(e)?Ss:wn.current,r.context=va(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(mh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&dc.enqueueReplaceState(r,r.state,null),Vu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Sa(n,e){try{var t="",i=e;do t+=IM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function qc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function vh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var sy=typeof WeakMap=="function"?WeakMap:Map;function D_(n,e,t){t=or(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){$u||($u=!0,bh=i),vh(n,e)},t}function N_(n,e,t){t=or(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){vh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){vh(n,e),typeof i!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Km(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new sy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=xy.bind(null,n,e,t),e.then(n,n))}function Zm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Qm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=or(-1,1),e.tag=2,Wr(t,e,1))),t.lanes|=1),n)}var ay=vr.ReactCurrentOwner,On=!1;function Rn(n,e,t,i){e.child=n===null?u_(e,null,t,i):xa(e,n.child,t,i)}function Jm(n,e,t,i,r){t=t.render;var s=e.ref;return ha(e,r),i=np(n,e,t,i,s,r),t=ip(),n!==null&&!On?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,dr(n,e,r)):(Lt&&t&&Wd(e),e.flags|=1,Rn(n,e,i,r),e.child)}function jm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!dp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,U_(n,e,s,i,r)):(n=_u(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Do,t(a,i)&&n.ref===e.ref)return dr(n,e,r)}return e.flags|=1,n=qr(s,i),n.ref=e.ref,n.return=e,e.child=n}function U_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Do(s,i)&&n.ref===e.ref)if(On=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(On=!0);else return e.lanes=n.lanes,dr(n,e,r)}return _h(n,e,t,i,r)}function F_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(oa,qn),qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,bt(oa,qn),qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,bt(oa,qn),qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,bt(oa,qn),qn|=i;return Rn(n,e,r,t),e.child}function O_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function _h(n,e,t,i,r){var s=zn(t)?Ss:wn.current;return s=va(e,s),ha(e,r),t=np(n,e,t,i,s,r),i=ip(),n!==null&&!On?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,dr(n,e,r)):(Lt&&i&&Wd(e),e.flags|=1,Rn(n,e,t,r),e.child)}function e0(n,e,t,i,r){if(zn(t)){var s=!0;ku(e)}else s=!1;if(ha(e,r),e.stateNode===null)mu(n,e),I_(e,t,i),gh(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=ci(u):(u=zn(t)?Ss:wn.current,u=va(e,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&$m(e,a,i,u),Rr=!1;var c=e.memoizedState;a.state=c,Vu(e,i,a,r),l=e.memoizedState,o!==i||c!==l||Bn.current||Rr?(typeof f=="function"&&(mh(e,t,f,i),l=e.memoizedState),(o=Rr||qm(e,t,o,i,c,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,f_(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:wi(e.type,o),a.props=u,d=e.pendingProps,c=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=ci(l):(l=zn(t)?Ss:wn.current,l=va(e,l));var p=t.getDerivedStateFromProps;(f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||c!==l)&&$m(e,a,i,l),Rr=!1,c=e.memoizedState,a.state=c,Vu(e,i,a,r);var v=e.memoizedState;o!==d||c!==v||Bn.current||Rr?(typeof p=="function"&&(mh(e,t,p,i),v=e.memoizedState),(u=Rr||qm(e,t,u,i,c,v,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),i=!1)}return xh(n,e,t,i,s,r)}function xh(n,e,t,i,r,s){O_(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Bm(e,t,!1),dr(n,e,s);i=e.stateNode,ay.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=xa(e,n.child,null,s),e.child=xa(e,null,o,s)):Rn(n,e,o,s),e.memoizedState=i.state,r&&Bm(e,t,!0),e.child}function k_(n){var e=n.stateNode;e.pendingContext?km(n,e.pendingContext,e.pendingContext!==e.context):e.context&&km(n,e.context,!1),Jd(n,e.containerInfo)}function t0(n,e,t,i,r){return _a(),Yd(r),e.flags|=256,Rn(n,e,t,i),e.child}var Mh={dehydrated:null,treeContext:null,retryLane:0};function Sh(n){return{baseLanes:n,cachePool:null,transitions:null}}function B_(n,e,t){var i=e.pendingProps,r=Nt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),bt(Nt,r&1),n===null)return dh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=gc(a,i,0,null),n=xs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Sh(t),e.memoizedState=Mh,n):ap(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return oy(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=qr(o,s):(s=xs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?Sh(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=Mh,i}return s=n.child,n=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function ap(n,e){return e=gc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function wl(n,e,t,i){return i!==null&&Yd(i),xa(e,n.child,null,t),n=ap(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function oy(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=qc(Error(ve(422))),wl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=gc({mode:"visible",children:i.children},r,0,null),s=xs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&xa(e,n.child,null,a),e.child.memoizedState=Sh(a),e.memoizedState=Mh,s);if(!(e.mode&1))return wl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ve(419)),i=qc(s,i,void 0),wl(n,e,a,i)}if(o=(a&n.childLanes)!==0,On||o){if(i=sn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,hr(n,r),Pi(i,n,r,-1))}return hp(),i=qc(Error(ve(421))),wl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=My.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Qn=Vr(r.nextSibling),Jn=e,Lt=!0,Ti=null,n!==null&&(si[ai++]=ir,si[ai++]=rr,si[ai++]=ys,ir=n.id,rr=n.overflow,ys=e),e=ap(e,i.children),e.flags|=4096,e)}function n0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ph(n.return,e,t)}function $c(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function z_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(n,e,i.children,t),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&n0(n,t,e);else if(n.tag===19)n0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(bt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Wu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),$c(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Wu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}$c(e,!0,t,null,s);break;case"together":$c(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function dr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Es|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ve(153));if(e.child!==null){for(n=e.child,t=qr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=qr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ly(n,e,t){switch(e.tag){case 3:k_(e),_a();break;case 5:h_(e);break;case 1:zn(e.type)&&ku(e);break;case 4:Jd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Nt,Nt.current&1),e.flags|=128,null):t&e.child.childLanes?B_(n,e,t):(bt(Nt,Nt.current&1),n=dr(n,e,t),n!==null?n.sibling:null);bt(Nt,Nt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return z_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,F_(n,e,t)}return dr(n,e,t)}var H_,yh,G_,V_;H_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};yh=function(){};G_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,vs(Xi.current);var s=null;switch(t){case"input":r=Wf(n,r),i=Wf(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=qf(n,r),i=qf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Fu)}Kf(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ao.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ao.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Rt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};V_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Wa(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function uy(n,e,t){var i=e.pendingProps;switch(Xd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return zn(e.type)&&Ou(),gn(e),null;case 3:return i=e.stateNode,Ma(),Ct(Bn),Ct(wn),ep(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Sl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ti!==null&&(Ph(Ti),Ti=null))),yh(n,e),gn(e),null;case 5:jd(e);var r=vs(ko.current);if(t=e.type,n!==null&&e.stateNode!=null)G_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return gn(e),null}if(n=vs(Xi.current),Sl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Hi]=e,i[Fo]=s,n=(e.mode&1)!==0,t){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<ao.length;r++)Rt(ao[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":fm(i,s),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Rt("invalid",i);break;case"textarea":dm(i,s),Rt("invalid",i)}Kf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,n),r=["children",""+o]):Ao.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Rt("scroll",i)}switch(t){case"input":hl(i),hm(i,s,!0);break;case"textarea":hl(i),pm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=vv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Hi]=e,n[Fo]=i,H_(n,e,!1,!1),e.stateNode=n;e:{switch(a=Zf(t,i),t){case"dialog":Rt("cancel",n),Rt("close",n),r=i;break;case"iframe":case"object":case"embed":Rt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ao.length;r++)Rt(ao[r],n);r=i;break;case"source":Rt("error",n),r=i;break;case"img":case"image":case"link":Rt("error",n),Rt("load",n),r=i;break;case"details":Rt("toggle",n),r=i;break;case"input":fm(n,i),r=Wf(n,i),Rt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),Rt("invalid",n);break;case"textarea":dm(n,i),r=qf(n,i),Rt("invalid",n);break;default:r=i}Kf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Mv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&_v(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&bo(n,l):typeof l=="number"&&bo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ao.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Rt("scroll",n):l!=null&&Pd(n,s,l,a))}switch(t){case"input":hl(n),hm(n,i,!1);break;case"textarea":hl(n),pm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+$r(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?la(n,!!i.multiple,s,!1):i.defaultValue!=null&&la(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Fu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(n&&e.stateNode!=null)V_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(t=vs(ko.current),vs(Xi.current),Sl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Hi]=e,(s=i.nodeValue!==t)&&(n=Jn,n!==null))switch(n.tag){case 3:Ml(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ml(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Hi]=e,e.stateNode=i}return gn(e),null;case 13:if(Ct(Nt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&Qn!==null&&e.mode&1&&!(e.flags&128))o_(),_a(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[Hi]=e}else _a(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else Ti!==null&&(Ph(Ti),Ti=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Nt.current&1?Kt===0&&(Kt=3):hp())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return Ma(),yh(n,e),n===null&&No(e.stateNode.containerInfo),gn(e),null;case 10:return Kd(e.type._context),gn(e),null;case 17:return zn(e.type)&&Ou(),gn(e),null;case 19:if(Ct(Nt),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Wa(s,!1);else{if(Kt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=Wu(n),a!==null){for(e.flags|=128,Wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return bt(Nt,Nt.current&1|2),e.child}n=n.sibling}s.tail!==null&&zt()>ya&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Wu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Lt)return gn(e),null}else 2*zt()-s.renderingStartTime>ya&&t!==1073741824&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=zt(),e.sibling=null,t=Nt.current,bt(Nt,i?t&1|2:t&1),e):(gn(e),null);case 22:case 23:return fp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function cy(n,e){switch(Xd(e),e.tag){case 1:return zn(e.type)&&Ou(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ma(),Ct(Bn),Ct(wn),ep(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return jd(e),null;case 13:if(Ct(Nt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));_a()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ct(Nt),null;case 4:return Ma(),null;case 10:return Kd(e.type._context),null;case 22:case 23:return fp(),null;case 24:return null;default:return null}}var El=!1,xn=!1,fy=typeof WeakSet=="function"?WeakSet:Set,De=null;function aa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Bt(n,e,i)}else t.current=null}function wh(n,e,t){try{t()}catch(i){Bt(n,e,i)}}var i0=!1;function hy(n,e){if(ah=Du,n=$v(),Vd(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,f=0,d=n,c=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(p=d.firstChild)!==null;)c=d,d=p;for(;;){if(d===n)break t;if(c===t&&++u===r&&(o=a),c===s&&++f===i&&(l=a),(p=d.nextSibling)!==null)break;d=c,c=d.parentNode}d=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(oh={focusedElem:n,selectionRange:t},Du=!1,De=e;De!==null;)if(e=De,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,De=n;else for(;De!==null;){e=De;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,_=v.memoizedState,h=e.stateNode,m=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:wi(e.type,x),_);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(y){Bt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,De=n;break}De=e.return}return v=i0,i0=!1,v}function _o(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&wh(e,t,s)}r=r.next}while(r!==i)}}function pc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Eh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function W_(n){var e=n.alternate;e!==null&&(n.alternate=null,W_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Hi],delete e[Fo],delete e[ch],delete e[$S],delete e[KS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function X_(n){return n.tag===5||n.tag===3||n.tag===4}function r0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||X_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Th(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Fu));else if(i!==4&&(n=n.child,n!==null))for(Th(n,e,t),n=n.sibling;n!==null;)Th(n,e,t),n=n.sibling}function Ah(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Ah(n,e,t),n=n.sibling;n!==null;)Ah(n,e,t),n=n.sibling}var ln=null,Ei=!1;function Mr(n,e,t){for(t=t.child;t!==null;)Y_(n,e,t),t=t.sibling}function Y_(n,e,t){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(ac,t)}catch{}switch(t.tag){case 5:xn||aa(t,e);case 6:var i=ln,r=Ei;ln=null,Mr(n,e,t),ln=i,Ei=r,ln!==null&&(Ei?(n=ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):ln.removeChild(t.stateNode));break;case 18:ln!==null&&(Ei?(n=ln,t=t.stateNode,n.nodeType===8?Hc(n.parentNode,t):n.nodeType===1&&Hc(n,t),Lo(n)):Hc(ln,t.stateNode));break;case 4:i=ln,r=Ei,ln=t.stateNode.containerInfo,Ei=!0,Mr(n,e,t),ln=i,Ei=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&wh(t,e,a),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!xn&&(aa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Bt(t,e,o)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(xn=(i=xn)||t.memoizedState!==null,Mr(n,e,t),xn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function s0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new fy),e.forEach(function(i){var r=Sy.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function _i(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:ln=o.stateNode,Ei=!1;break e;case 3:ln=o.stateNode.containerInfo,Ei=!0;break e;case 4:ln=o.stateNode.containerInfo,Ei=!0;break e}o=o.return}if(ln===null)throw Error(ve(160));Y_(s,a,r),ln=null,Ei=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)q_(e,n),e=e.sibling}function q_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_i(e,n),Di(n),i&4){try{_o(3,n,n.return),pc(3,n)}catch(x){Bt(n,n.return,x)}try{_o(5,n,n.return)}catch(x){Bt(n,n.return,x)}}break;case 1:_i(e,n),Di(n),i&512&&t!==null&&aa(t,t.return);break;case 5:if(_i(e,n),Di(n),i&512&&t!==null&&aa(t,t.return),n.flags&32){var r=n.stateNode;try{bo(r,"")}catch(x){Bt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&mv(r,s),Zf(o,a);var u=Zf(o,s);for(a=0;a<l.length;a+=2){var f=l[a],d=l[a+1];f==="style"?Mv(r,d):f==="dangerouslySetInnerHTML"?_v(r,d):f==="children"?bo(r,d):Pd(r,f,d,u)}switch(o){case"input":Xf(r,s);break;case"textarea":gv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?la(r,!!s.multiple,p,!1):c!==!!s.multiple&&(s.defaultValue!=null?la(r,!!s.multiple,s.defaultValue,!0):la(r,!!s.multiple,s.multiple?[]:"",!1))}r[Fo]=s}catch(x){Bt(n,n.return,x)}}break;case 6:if(_i(e,n),Di(n),i&4){if(n.stateNode===null)throw Error(ve(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Bt(n,n.return,x)}}break;case 3:if(_i(e,n),Di(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Lo(e.containerInfo)}catch(x){Bt(n,n.return,x)}break;case 4:_i(e,n),Di(n);break;case 13:_i(e,n),Di(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(up=zt())),i&4&&s0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(xn=(u=xn)||f,_i(e,n),xn=u):_i(e,n),Di(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!f&&n.mode&1)for(De=n,f=n.child;f!==null;){for(d=De=f;De!==null;){switch(c=De,p=c.child,c.tag){case 0:case 11:case 14:case 15:_o(4,c,c.return);break;case 1:aa(c,c.return);var v=c.stateNode;if(typeof v.componentWillUnmount=="function"){i=c,t=c.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(x){Bt(i,t,x)}}break;case 5:aa(c,c.return);break;case 22:if(c.memoizedState!==null){o0(d);continue}}p!==null?(p.return=c,De=p):o0(d)}f=f.sibling}e:for(f=null,d=n;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=xv("display",a))}catch(x){Bt(n,n.return,x)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(x){Bt(n,n.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:_i(e,n),Di(n),i&4&&s0(n);break;case 21:break;default:_i(e,n),Di(n)}}function Di(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(X_(t)){var i=t;break e}t=t.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(bo(r,""),i.flags&=-33);var s=r0(n);Ah(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=r0(n);Th(n,o,a);break;default:throw Error(ve(161))}}catch(l){Bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function dy(n,e,t){De=n,$_(n)}function $_(n,e,t){for(var i=(n.mode&1)!==0;De!==null;){var r=De,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||El;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||xn;o=El;var u=xn;if(El=a,(xn=l)&&!u)for(De=r;De!==null;)a=De,l=a.child,a.tag===22&&a.memoizedState!==null?l0(r):l!==null?(l.return=a,De=l):l0(r);for(;s!==null;)De=s,$_(s),s=s.sibling;De=r,El=o,xn=u}a0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,De=s):a0(n)}}function a0(n){for(;De!==null;){var e=De;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:wi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Wm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Wm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Lo(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}xn||e.flags&512&&Eh(e)}catch(c){Bt(e,e.return,c)}}if(e===n){De=null;break}if(t=e.sibling,t!==null){t.return=e.return,De=t;break}De=e.return}}function o0(n){for(;De!==null;){var e=De;if(e===n){De=null;break}var t=e.sibling;if(t!==null){t.return=e.return,De=t;break}De=e.return}}function l0(n){for(;De!==null;){var e=De;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{pc(4,e)}catch(l){Bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{Eh(e)}catch(l){Bt(e,s,l)}break;case 5:var a=e.return;try{Eh(e)}catch(l){Bt(e,a,l)}}}catch(l){Bt(e,e.return,l)}if(e===n){De=null;break}var o=e.sibling;if(o!==null){o.return=e.return,De=o;break}De=e.return}}var py=Math.ceil,qu=vr.ReactCurrentDispatcher,op=vr.ReactCurrentOwner,ui=vr.ReactCurrentBatchConfig,ft=0,sn=null,Xt=null,cn=0,qn=0,oa=Jr(0),Kt=0,Go=null,Es=0,mc=0,lp=0,xo=null,Un=null,up=0,ya=1/0,tr=null,$u=!1,bh=null,Xr=null,Tl=!1,Fr=null,Ku=0,Mo=0,Rh=null,gu=-1,vu=0;function Pn(){return ft&6?zt():gu!==-1?gu:gu=zt()}function Yr(n){return n.mode&1?ft&2&&cn!==0?cn&-cn:QS.transition!==null?(vu===0&&(vu=Iv()),vu):(n=Mt,n!==0||(n=window.event,n=n===void 0?16:Bv(n.type)),n):1}function Pi(n,e,t,i){if(50<Mo)throw Mo=0,Rh=null,Error(ve(185));tl(n,t,i),(!(ft&2)||n!==sn)&&(n===sn&&(!(ft&2)&&(mc|=t),Kt===4&&Ir(n,cn)),Hn(n,i),t===1&&ft===0&&!(e.mode&1)&&(ya=zt()+500,fc&&jr()))}function Hn(n,e){var t=n.callbackNode;QM(n,e);var i=Iu(n,n===sn?cn:0);if(i===0)t!==null&&vm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&vm(t),e===1)n.tag===0?ZS(u0.bind(null,n)):r_(u0.bind(null,n)),YS(function(){!(ft&6)&&jr()}),t=null;else{switch(Dv(i)){case 1:t=Ud;break;case 4:t=Pv;break;case 16:t=Lu;break;case 536870912:t=Lv;break;default:t=Lu}t=nx(t,K_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function K_(n,e){if(gu=-1,vu=0,ft&6)throw Error(ve(327));var t=n.callbackNode;if(da()&&n.callbackNode!==t)return null;var i=Iu(n,n===sn?cn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Zu(n,i);else{e=i;var r=ft;ft|=2;var s=Q_();(sn!==n||cn!==e)&&(tr=null,ya=zt()+500,_s(n,e));do try{vy();break}catch(o){Z_(n,o)}while(!0);$d(),qu.current=s,ft=r,Xt!==null?e=0:(sn=null,cn=0,e=Kt)}if(e!==0){if(e===2&&(r=th(n),r!==0&&(i=r,e=Ch(n,r))),e===1)throw t=Go,_s(n,0),Ir(n,i),Hn(n,zt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!my(r)&&(e=Zu(n,i),e===2&&(s=th(n),s!==0&&(i=s,e=Ch(n,s))),e===1))throw t=Go,_s(n,0),Ir(n,i),Hn(n,zt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:hs(n,Un,tr);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=up+500-zt(),10<e)){if(Iu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Pn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=uh(hs.bind(null,n,Un,tr),e);break}hs(n,Un,tr);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Ci(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=zt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*py(i/1960))-i,10<i){n.timeoutHandle=uh(hs.bind(null,n,Un,tr),i);break}hs(n,Un,tr);break;case 5:hs(n,Un,tr);break;default:throw Error(ve(329))}}}return Hn(n,zt()),n.callbackNode===t?K_.bind(null,n):null}function Ch(n,e){var t=xo;return n.current.memoizedState.isDehydrated&&(_s(n,e).flags|=256),n=Zu(n,e),n!==2&&(e=Un,Un=t,e!==null&&Ph(e)),n}function Ph(n){Un===null?Un=n:Un.push.apply(Un,n)}function my(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Li(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~lp,e&=~mc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ci(e),i=1<<t;n[t]=-1,e&=~i}}function u0(n){if(ft&6)throw Error(ve(327));da();var e=Iu(n,0);if(!(e&1))return Hn(n,zt()),null;var t=Zu(n,e);if(n.tag!==0&&t===2){var i=th(n);i!==0&&(e=i,t=Ch(n,i))}if(t===1)throw t=Go,_s(n,0),Ir(n,e),Hn(n,zt()),t;if(t===6)throw Error(ve(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,hs(n,Un,tr),Hn(n,zt()),null}function cp(n,e){var t=ft;ft|=1;try{return n(e)}finally{ft=t,ft===0&&(ya=zt()+500,fc&&jr())}}function Ts(n){Fr!==null&&Fr.tag===0&&!(ft&6)&&da();var e=ft;ft|=1;var t=ui.transition,i=Mt;try{if(ui.transition=null,Mt=1,n)return n()}finally{Mt=i,ui.transition=t,ft=e,!(ft&6)&&jr()}}function fp(){qn=oa.current,Ct(oa)}function _s(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,XS(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(Xd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ou();break;case 3:Ma(),Ct(Bn),Ct(wn),ep();break;case 5:jd(i);break;case 4:Ma();break;case 13:Ct(Nt);break;case 19:Ct(Nt);break;case 10:Kd(i.type._context);break;case 22:case 23:fp()}t=t.return}if(sn=n,Xt=n=qr(n.current,null),cn=qn=e,Kt=0,Go=null,lp=mc=Es=0,Un=xo=null,gs!==null){for(e=0;e<gs.length;e++)if(t=gs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}gs=null}return n}function Z_(n,e){do{var t=Xt;try{if($d(),du.current=Yu,Xu){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xu=!1}if(ws=0,tn=qt=Ot=null,vo=!1,Bo=0,op.current=null,t===null||t.return===null){Kt=1,Go=e,Xt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=cn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=Zm(a);if(p!==null){p.flags&=-257,Qm(p,a,o,s,e),p.mode&1&&Km(s,u,e),e=p,l=u;var v=e.updateQueue;if(v===null){var x=new Set;x.add(l),e.updateQueue=x}else v.add(l);break e}else{if(!(e&1)){Km(s,u,e),hp();break e}l=Error(ve(426))}}else if(Lt&&o.mode&1){var _=Zm(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Qm(_,a,o,s,e),Yd(Sa(l,o));break e}}s=l=Sa(l,o),Kt!==4&&(Kt=2),xo===null?xo=[s]:xo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=D_(s,l,e);Vm(s,h);break e;case 1:o=l;var m=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Xr===null||!Xr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=N_(s,o,e);Vm(s,y);break e}}s=s.return}while(s!==null)}j_(t)}catch(A){e=A,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function Q_(){var n=qu.current;return qu.current=Yu,n===null?Yu:n}function hp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),sn===null||!(Es&268435455)&&!(mc&268435455)||Ir(sn,cn)}function Zu(n,e){var t=ft;ft|=2;var i=Q_();(sn!==n||cn!==e)&&(tr=null,_s(n,e));do try{gy();break}catch(r){Z_(n,r)}while(!0);if($d(),ft=t,qu.current=i,Xt!==null)throw Error(ve(261));return sn=null,cn=0,Kt}function gy(){for(;Xt!==null;)J_(Xt)}function vy(){for(;Xt!==null&&!GM();)J_(Xt)}function J_(n){var e=tx(n.alternate,n,qn);n.memoizedProps=n.pendingProps,e===null?j_(n):Xt=e,op.current=null}function j_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=cy(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,Xt=null;return}}else if(t=uy(t,e,qn),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);Kt===0&&(Kt=5)}function hs(n,e,t){var i=Mt,r=ui.transition;try{ui.transition=null,Mt=1,_y(n,e,t,i)}finally{ui.transition=r,Mt=i}return null}function _y(n,e,t,i){do da();while(Fr!==null);if(ft&6)throw Error(ve(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ve(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(JM(n,s),n===sn&&(Xt=sn=null,cn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Tl||(Tl=!0,nx(Lu,function(){return da(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ui.transition,ui.transition=null;var a=Mt;Mt=1;var o=ft;ft|=4,op.current=null,hy(n,t),q_(t,n),kS(oh),Du=!!ah,oh=ah=null,n.current=t,dy(t),VM(),ft=o,Mt=a,ui.transition=s}else n.current=t;if(Tl&&(Tl=!1,Fr=n,Ku=r),s=n.pendingLanes,s===0&&(Xr=null),YM(t.stateNode),Hn(n,zt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if($u)throw $u=!1,n=bh,bh=null,n;return Ku&1&&n.tag!==0&&da(),s=n.pendingLanes,s&1?n===Rh?Mo++:(Mo=0,Rh=n):Mo=0,jr(),null}function da(){if(Fr!==null){var n=Dv(Ku),e=ui.transition,t=Mt;try{if(ui.transition=null,Mt=16>n?16:n,Fr===null)var i=!1;else{if(n=Fr,Fr=null,Ku=0,ft&6)throw Error(ve(331));var r=ft;for(ft|=4,De=n.current;De!==null;){var s=De,a=s.child;if(De.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(De=u;De!==null;){var f=De;switch(f.tag){case 0:case 11:case 15:_o(8,f,s)}var d=f.child;if(d!==null)d.return=f,De=d;else for(;De!==null;){f=De;var c=f.sibling,p=f.return;if(W_(f),f===u){De=null;break}if(c!==null){c.return=p,De=c;break}De=p}}}var v=s.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var _=x.sibling;x.sibling=null,x=_}while(x!==null)}}De=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,De=a;else e:for(;De!==null;){if(s=De,s.flags&2048)switch(s.tag){case 0:case 11:case 15:_o(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,De=h;break e}De=s.return}}var m=n.current;for(De=m;De!==null;){a=De;var M=a.child;if(a.subtreeFlags&2064&&M!==null)M.return=a,De=M;else e:for(a=m;De!==null;){if(o=De,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:pc(9,o)}}catch(A){Bt(o,o.return,A)}if(o===a){De=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,De=y;break e}De=o.return}}if(ft=r,jr(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(ac,n)}catch{}i=!0}return i}finally{Mt=t,ui.transition=e}}return!1}function c0(n,e,t){e=Sa(t,e),e=D_(n,e,1),n=Wr(n,e,1),e=Pn(),n!==null&&(tl(n,1,e),Hn(n,e))}function Bt(n,e,t){if(n.tag===3)c0(n,n,t);else for(;e!==null;){if(e.tag===3){c0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xr===null||!Xr.has(i))){n=Sa(t,n),n=N_(e,n,1),e=Wr(e,n,1),n=Pn(),e!==null&&(tl(e,1,n),Hn(e,n));break}}e=e.return}}function xy(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Pn(),n.pingedLanes|=n.suspendedLanes&t,sn===n&&(cn&t)===t&&(Kt===4||Kt===3&&(cn&130023424)===cn&&500>zt()-up?_s(n,0):lp|=t),Hn(n,e)}function ex(n,e){e===0&&(n.mode&1?(e=ml,ml<<=1,!(ml&130023424)&&(ml=4194304)):e=1);var t=Pn();n=hr(n,e),n!==null&&(tl(n,e,t),Hn(n,t))}function My(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),ex(n,t)}function Sy(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),ex(n,t)}var tx;tx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Bn.current)On=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return On=!1,ly(n,e,t);On=!!(n.flags&131072)}else On=!1,Lt&&e.flags&1048576&&s_(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mu(n,e),n=e.pendingProps;var r=va(e,wn.current);ha(e,t),r=np(null,e,i,n,r,t);var s=ip();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,zn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Qd(e),r.updater=dc,e.stateNode=r,r._reactInternals=e,gh(e,i,n,t),e=xh(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&Wd(e),Rn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(mu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=wy(i),n=wi(i,n),r){case 0:e=_h(null,e,i,n,t);break e;case 1:e=e0(null,e,i,n,t);break e;case 11:e=Jm(null,e,i,n,t);break e;case 14:e=jm(null,e,i,wi(i.type,n),t);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),_h(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),e0(n,e,i,r,t);case 3:e:{if(k_(e),n===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,f_(n,e),Vu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Sa(Error(ve(423)),e),e=t0(n,e,i,t,r);break e}else if(i!==r){r=Sa(Error(ve(424)),e),e=t0(n,e,i,t,r);break e}else for(Qn=Vr(e.stateNode.containerInfo.firstChild),Jn=e,Lt=!0,Ti=null,t=u_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(_a(),i===r){e=dr(n,e,t);break e}Rn(n,e,i,t)}e=e.child}return e;case 5:return h_(e),n===null&&dh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,lh(i,r)?a=null:s!==null&&lh(i,s)&&(e.flags|=32),O_(n,e),Rn(n,e,a,t),e.child;case 6:return n===null&&dh(e),null;case 13:return B_(n,e,t);case 4:return Jd(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=xa(e,null,i,t):Rn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),Jm(n,e,i,r,t);case 7:return Rn(n,e,e.pendingProps,t),e.child;case 8:return Rn(n,e,e.pendingProps.children,t),e.child;case 12:return Rn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,bt(Hu,i._currentValue),i._currentValue=a,s!==null)if(Li(s.value,a)){if(s.children===r.children&&!Bn.current){e=dr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=or(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),ph(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ve(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),ph(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Rn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ha(e,t),r=ci(r),i=i(r),e.flags|=1,Rn(n,e,i,t),e.child;case 14:return i=e.type,r=wi(i,e.pendingProps),r=wi(i.type,r),jm(n,e,i,r,t);case 15:return U_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),mu(n,e),e.tag=1,zn(i)?(n=!0,ku(e)):n=!1,ha(e,t),I_(e,i,r),gh(e,i,r,t),xh(null,e,i,!0,n,t);case 19:return z_(n,e,t);case 22:return F_(n,e,t)}throw Error(ve(156,e.tag))};function nx(n,e){return Cv(n,e)}function yy(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(n,e,t,i){return new yy(n,e,t,i)}function dp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wy(n){if(typeof n=="function")return dp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Id)return 11;if(n===Dd)return 14}return 2}function qr(n,e){var t=n.alternate;return t===null?(t=li(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function _u(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")dp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Qs:return xs(t.children,r,s,e);case Ld:a=8,r|=8;break;case zf:return n=li(12,t,e,r|2),n.elementType=zf,n.lanes=s,n;case Hf:return n=li(13,t,e,r),n.elementType=Hf,n.lanes=s,n;case Gf:return n=li(19,t,e,r),n.elementType=Gf,n.lanes=s,n;case hv:return gc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case cv:a=10;break e;case fv:a=9;break e;case Id:a=11;break e;case Dd:a=14;break e;case br:a=16,i=null;break e}throw Error(ve(130,n==null?n:typeof n,""))}return e=li(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function xs(n,e,t,i){return n=li(7,n,i,e),n.lanes=t,n}function gc(n,e,t,i){return n=li(22,n,i,e),n.elementType=hv,n.lanes=t,n.stateNode={isHidden:!1},n}function Kc(n,e,t){return n=li(6,n,null,e),n.lanes=t,n}function Zc(n,e,t){return e=li(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function Ey(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pc(0),this.expirationTimes=Pc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function pp(n,e,t,i,r,s,a,o,l){return n=new Ey(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=li(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qd(s),n}function Ty(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ix(n){if(!n)return Kr;n=n._reactInternals;e:{if(Cs(n)!==n||n.tag!==1)throw Error(ve(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(n.tag===1){var t=n.type;if(zn(t))return i_(n,t,e)}return e}function rx(n,e,t,i,r,s,a,o,l){return n=pp(t,i,!0,n,r,s,a,o,l),n.context=ix(null),t=n.current,i=Pn(),r=Yr(t),s=or(i,r),s.callback=e??null,Wr(t,s,r),n.current.lanes=r,tl(n,r,i),Hn(n,i),n}function vc(n,e,t,i){var r=e.current,s=Pn(),a=Yr(r);return t=ix(t),e.context===null?e.context=t:e.pendingContext=t,e=or(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Wr(r,e,a),n!==null&&(Pi(n,r,a,s),hu(n,r,a)),a}function Qu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function f0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function mp(n,e){f0(n,e),(n=n.alternate)&&f0(n,e)}function Ay(){return null}var sx=typeof reportError=="function"?reportError:function(n){console.error(n)};function gp(n){this._internalRoot=n}_c.prototype.render=gp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ve(409));vc(n,e,null,null)};_c.prototype.unmount=gp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ts(function(){vc(null,n,null,null)}),e[fr]=null}};function _c(n){this._internalRoot=n}_c.prototype.unstable_scheduleHydration=function(n){if(n){var e=Fv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Lr.length&&e!==0&&e<Lr[t].priority;t++);Lr.splice(t,0,n),t===0&&kv(n)}};function vp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function xc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function h0(){}function by(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Qu(a);s.call(u)}}var a=rx(e,i,n,0,null,!1,!1,"",h0);return n._reactRootContainer=a,n[fr]=a.current,No(n.nodeType===8?n.parentNode:n),Ts(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Qu(l);o.call(u)}}var l=pp(n,0,!1,null,null,!1,!1,"",h0);return n._reactRootContainer=l,n[fr]=l.current,No(n.nodeType===8?n.parentNode:n),Ts(function(){vc(e,l,t,i)}),l}function Mc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Qu(a);o.call(l)}}vc(e,a,n,r)}else a=by(t,e,n,r,i);return Qu(a)}Nv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=so(e.pendingLanes);t!==0&&(Fd(e,t|1),Hn(e,zt()),!(ft&6)&&(ya=zt()+500,jr()))}break;case 13:Ts(function(){var i=hr(n,1);if(i!==null){var r=Pn();Pi(i,n,1,r)}}),mp(n,1)}};Od=function(n){if(n.tag===13){var e=hr(n,134217728);if(e!==null){var t=Pn();Pi(e,n,134217728,t)}mp(n,134217728)}};Uv=function(n){if(n.tag===13){var e=Yr(n),t=hr(n,e);if(t!==null){var i=Pn();Pi(t,n,e,i)}mp(n,e)}};Fv=function(){return Mt};Ov=function(n,e){var t=Mt;try{return Mt=n,e()}finally{Mt=t}};Jf=function(n,e,t){switch(e){case"input":if(Xf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=cc(i);if(!r)throw Error(ve(90));pv(i),Xf(i,r)}}}break;case"textarea":gv(n,t);break;case"select":e=t.value,e!=null&&la(n,!!t.multiple,e,!1)}};wv=cp;Ev=Ts;var Ry={usingClientEntryPoint:!1,Events:[il,ta,cc,Sv,yv,cp]},Xa={findFiberByHostInstance:ms,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Cy={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=bv(n),n===null?null:n.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||Ay,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Al.isDisabled&&Al.supportsFiber)try{ac=Al.inject(Cy),Wi=Al}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ry;ei.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vp(e))throw Error(ve(200));return Ty(n,e,null,t)};ei.createRoot=function(n,e){if(!vp(n))throw Error(ve(299));var t=!1,i="",r=sx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=pp(n,1,!1,null,null,t,!1,i,r),n[fr]=e.current,No(n.nodeType===8?n.parentNode:n),new gp(e)};ei.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ve(188)):(n=Object.keys(n).join(","),Error(ve(268,n)));return n=bv(e),n=n===null?null:n.stateNode,n};ei.flushSync=function(n){return Ts(n)};ei.hydrate=function(n,e,t){if(!xc(e))throw Error(ve(200));return Mc(null,n,e,!0,t)};ei.hydrateRoot=function(n,e,t){if(!vp(n))throw Error(ve(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=sx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=rx(e,null,n,1,t??null,r,!1,s,a),n[fr]=e.current,No(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new _c(e)};ei.render=function(n,e,t){if(!xc(e))throw Error(ve(200));return Mc(null,n,e,!1,t)};ei.unmountComponentAtNode=function(n){if(!xc(n))throw Error(ve(40));return n._reactRootContainer?(Ts(function(){Mc(null,null,n,!1,function(){n._reactRootContainer=null,n[fr]=null})}),!0):!1};ei.unstable_batchedUpdates=cp;ei.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!xc(t))throw Error(ve(200));if(n==null||n._reactInternals===void 0)throw Error(ve(38));return Mc(n,e,t,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function ax(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ax)}catch(n){console.error(n)}}ax(),av.exports=ei;var Py=av.exports,ox,d0=Py;ox=d0.createRoot,d0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _p="187",Ly=0,p0=1,Iy=2,xu=1,lx=2,oo=3,As=0,Gn=1,Gi=2,Ms=0,pa=1,pr=2,m0=3,g0=4,Dy=5,Ys=100,Ny=101,Uy=102,Fy=103,Oy=104,ky=200,By=201,zy=202,Hy=203,ux=204,cx=205,Gy=206,Vy=207,Wy=208,Xy=209,Yy=210,qy=211,$y=212,Ky=213,Zy=214,Lh=0,Ih=1,Dh=2,Vo=3,Nh=4,Uh=5,Fh=6,Oh=7,Sc=0,Qy=1,Jy=2,lr=0,xp=1,Mp=2,Sp=3,yc=4,yp=5,wp=6,Ep=7,fx=300,wa=301,Wo=302,Qc=303,Jc=304,Xo=1e3,sr=1001,kh=1002,un=1003,jy=1004,bl=1005,kn=1006,jc=1007,Or=1008,Zn=1009,hx=1010,dx=1011,Yo=1012,Tp=1013,Yi=1014,bi=1015,Mn=1016,Ap=1017,bp=1018,Ea=1020,px=35902,mx=35899,gx=1021,vx=1022,Vi=1023,Zr=1026,kr=1027,Rp=1028,Cp=1029,bs=1030,Pp=1031,Lp=1033,Mu=33776,Su=33777,yu=33778,wu=33779,Bh=35840,zh=35841,Hh=35842,Gh=35843,Vh=36196,Wh=37492,Xh=37496,Yh=37488,qh=37489,Ju=37490,$h=37491,Kh=37808,Zh=37809,Qh=37810,Jh=37811,jh=37812,ed=37813,td=37814,nd=37815,id=37816,rd=37817,sd=37818,ad=37819,od=37820,ld=37821,ud=36492,cd=36494,fd=36495,hd=36283,dd=36284,ju=36285,pd=36286,e1=3200,Ta=0,t1=1,Dr="",$n="srgb",ec="srgb-linear",tc="linear",vt="srgb",ef=7680,n1=519,i1=512,r1=513,s1=514,_x=515,a1=516,o1=517,xx=518,Mx=519,l1=35044,v0="300 es",Ri=2e3,qo=2001;function u1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c1(){const n=nc("canvas");return n.style.display="block",n}const _0={};function x0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Sx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Sx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=Sx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Eu(...n){const e=n.join(" ");e in _0||(_0[e]=!0,Ye(...n))}function f1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const h1={[Lh]:Lh,[Dh]:Fh,[Nh]:Nh,[Vo]:Uh,[Ih]:Ih,[Fh]:Dh,[Oh]:Oh,[Uh]:Vo};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let M0=1234567;const So=Math.PI/180,Aa=180/Math.PI;function Na(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Ip(n,e){return(n%e+e)%e}function d1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function p1(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function m1(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function g1(n,e=1){return e-Math.abs(Ip(n,e*2)-e)}function v1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function x1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function M1(n,e){return n+Math.random()*(e-n)}function S1(n){return n*(.5-Math.random())}function y1(n){n!==void 0&&(M0=n);let e=M0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function w1(n){return n*So}function E1(n){return n*Aa}function T1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function A1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b1(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),u=s((e+i)/2),f=a((e+i)/2),d=s((e-i)/2),c=a((e-i)/2),p=s((i-e)/2),v=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*d,l*c,o*u);break;case"YZY":n.set(l*c,o*f,l*d,o*u);break;case"ZXZ":n.set(l*d,l*c,o*f,o*u);break;case"XZX":n.set(o*f,l*v,l*p,o*u);break;case"YXY":n.set(l*p,o*f,l*v,o*u);break;case"ZYZ":n.set(l*v,l*p,o*f,o*u);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wx(n,e){if(e.constructor===Float32Array)return n;const t=Dp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ex(n,e){if(e.constructor===Float32Array)return n;const t=Dp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const S0={DEG2RAD:So,RAD2DEG:Aa,generateUUID:Na,clamp:at,euclideanModulo:Ip,mapLinear:d1,inverseLerp:p1,lerp:yo,damp:m1,pingpong:g1,smoothstep:v1,smootherstep:_1,randInt:x1,randFloat:M1,randFloatSpread:S1,seededRandom:y1,degToRad:w1,radToDeg:E1,isPowerOfTwo:T1,ceilPowerOfTwo:A1,floorPowerOfTwo:yx,setQuaternionFromProperEuler:b1,normalize:Ex,denormalize:wx},$p=class $p{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$p.prototype.isVector2=!0;let He=$p;class di{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3],c=s[a+0],p=s[a+1],v=s[a+2],x=s[a+3];if(d!==x||l!==c||u!==p||f!==v){let _=l*c+u*p+f*v+d*x;_<0&&(c=-c,p=-p,v=-v,x=-x,_=-_);let h=1-o;if(_<.9995){const m=Math.acos(_),M=Math.sin(m);h=Math.sin(h*m)/M,o=Math.sin(o*m)/M,l=l*h+c*o,u=u*h+p*o,f=f*h+v*o,d=d*h+x*o}else{l=l*h+c*o,u=u*h+p*o,f=f*h+v*o,d=d*h+x*o;const m=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=m,u*=m,f*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],d=s[a],c=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+f*d+l*p-u*c,e[t+1]=l*v+f*c+u*d-o*p,e[t+2]=u*v+f*p+o*c-l*d,e[t+3]=f*v-o*d-l*c-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),d=o(s/2),c=l(i/2),p=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=c*f*d+u*p*v,this._y=u*p*d-c*f*v,this._z=u*f*v+c*p*d,this._w=u*f*d-c*p*v;break;case"YXZ":this._x=c*f*d+u*p*v,this._y=u*p*d-c*f*v,this._z=u*f*v-c*p*d,this._w=u*f*d+c*p*v;break;case"ZXY":this._x=c*f*d-u*p*v,this._y=u*p*d+c*f*v,this._z=u*f*v+c*p*d,this._w=u*f*d-c*p*v;break;case"ZYX":this._x=c*f*d-u*p*v,this._y=u*p*d+c*f*v,this._z=u*f*v-c*p*d,this._w=u*f*d+c*p*v;break;case"YZX":this._x=c*f*d+u*p*v,this._y=u*p*d+c*f*v,this._z=u*f*v-c*p*d,this._w=u*f*d-c*p*v;break;case"XZY":this._x=c*f*d-u*p*v,this._y=u*p*d-c*f*v,this._z=u*f*v+c*p*d,this._w=u*f*d+c*p*v;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],f=t[6],d=t[10],c=i+o+d;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kp=class Kp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(y0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(y0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*u+a*d-o*f,this.y=i+l*f+o*u-s*d,this.z=r+l*d+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tf.copy(this).projectOnVector(e),this.sub(tf)}reflect(e){return this.sub(tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kp.prototype.isVector3=!0;let G=Kp;const tf=new G,y0=new di,Zp=class Zp{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],d=i[7],c=i[2],p=i[5],v=i[8],x=r[0],_=r[3],h=r[6],m=r[1],M=r[4],y=r[7],A=r[2],E=r[5],g=r[8];return s[0]=a*x+o*m+l*A,s[3]=a*_+o*M+l*E,s[6]=a*h+o*y+l*g,s[1]=u*x+f*m+d*A,s[4]=u*_+f*M+d*E,s[7]=u*h+f*y+d*g,s[2]=c*x+p*m+v*A,s[5]=c*_+p*M+v*E,s[8]=c*h+p*y+v*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=f*a-o*u,c=o*l-f*s,p=u*s-a*l,v=t*d+i*c+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=d*x,e[1]=(r*u-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=c*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return Eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nf.makeScale(e,t)),this}rotate(e){return Eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nf.makeRotation(-e)),this}translate(e,t){return Eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zp.prototype.isMatrix3=!0;let $e=Zp;const nf=new $e,w0=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R1(){const n={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=ma(r.r),r.g=ma(r.g),r.b=ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}const st=R1();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ds;class C1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=nc("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ur(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let P1=0;class Np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rf(r[a].image)):s.push(rf(r[a]))}else s=rf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?C1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let L1=0;const sf=new G;class Sn extends Ps{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,i=sr,r=sr,s=kn,a=Or,o=Vi,l=Zn,u=Sn.DEFAULT_ANISOTROPY,f=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Na(),this.name="",this.source=new Np(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=fx;Sn.DEFAULT_ANISOTROPY=1;const Qp=class Qp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],f=l[4],d=l[8],c=l[1],p=l[5],v=l[9],x=l[2],_=l[6],h=l[10];if(Math.abs(f-c)<.01&&Math.abs(d-x)<.01&&Math.abs(v-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(d+x)<.1&&Math.abs(v+_)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(u+1)/2,y=(p+1)/2,A=(h+1)/2,E=(f+c)/4,g=(d+x)/4,S=(v+_)/4;return M>y&&M>A?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=g/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=g/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-v)*(_-v)+(d-x)*(d-x)+(c-f)*(c-f));return Math.abs(m)<.001&&(m=1),this.x=(_-v)/m,this.y=(d-x)/m,this.z=(c-f)/m,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;let Ut=Qp;class I1 extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Np(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends I1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Tx extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class D1 extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const rc=class rc{constructor(e,t,i,r,s,a,o,l,u,f,d,c,p,v,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,f,d,c,p,v,x,_)}set(e,t,i,r,s,a,o,l,u,f,d,c,p,v,x,_){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=u,h[6]=f,h[10]=d,h[14]=c,h[3]=p,h[7]=v,h[11]=x,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const c=a*f,p=a*d,v=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=u,t[1]=p+v*u,t[5]=c-x*u,t[9]=-o*l,t[2]=x-c*u,t[6]=v+p*u,t[10]=a*l}else if(e.order==="YXZ"){const c=l*f,p=l*d,v=u*f,x=u*d;t[0]=c+x*o,t[4]=v*o-p,t[8]=a*u,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-v,t[6]=x+c*o,t[10]=a*l}else if(e.order==="ZXY"){const c=l*f,p=l*d,v=u*f,x=u*d;t[0]=c-x*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*f,t[9]=x-c*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const c=a*f,p=a*d,v=o*f,x=o*d;t[0]=l*f,t[4]=v*u-p,t[8]=c*u+x,t[1]=l*d,t[5]=x*u+c,t[9]=p*u-v,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const c=a*l,p=a*u,v=o*l,x=o*u;t[0]=l*f,t[4]=x-c*d,t[8]=v*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=p*d+v,t[10]=c-x*d}else if(e.order==="XZY"){const c=a*l,p=a*u,v=o*l,x=o*u;t[0]=l*f,t[4]=-d,t[8]=u*f,t[1]=c*d+x,t[5]=a*f,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*f,t[10]=x*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N1,e,U1)}lookAt(e,t,i){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Sr.crossVectors(i,Xn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Sr.crossVectors(i,Xn)),Sr.normalize(),Rl.crossVectors(Xn,Sr),r[0]=Sr.x,r[4]=Rl.x,r[8]=Xn.x,r[1]=Sr.y,r[5]=Rl.y,r[9]=Xn.y,r[2]=Sr.z,r[6]=Rl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],d=i[5],c=i[9],p=i[13],v=i[2],x=i[6],_=i[10],h=i[14],m=i[3],M=i[7],y=i[11],A=i[15],E=r[0],g=r[4],S=r[8],I=r[12],b=r[1],U=r[5],z=r[9],Y=r[13],N=r[2],$=r[6],k=r[10],C=r[14],F=r[3],L=r[7],P=r[11],D=r[15];return s[0]=a*E+o*b+l*N+u*F,s[4]=a*g+o*U+l*$+u*L,s[8]=a*S+o*z+l*k+u*P,s[12]=a*I+o*Y+l*C+u*D,s[1]=f*E+d*b+c*N+p*F,s[5]=f*g+d*U+c*$+p*L,s[9]=f*S+d*z+c*k+p*P,s[13]=f*I+d*Y+c*C+p*D,s[2]=v*E+x*b+_*N+h*F,s[6]=v*g+x*U+_*$+h*L,s[10]=v*S+x*z+_*k+h*P,s[14]=v*I+x*Y+_*C+h*D,s[3]=m*E+M*b+y*N+A*F,s[7]=m*g+M*U+y*$+A*L,s[11]=m*S+M*z+y*k+A*P,s[15]=m*I+M*Y+y*C+A*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],d=e[6],c=e[10],p=e[14],v=e[3],x=e[7],_=e[11],h=e[15],m=l*p-u*c,M=o*p-u*d,y=o*c-l*d,A=a*p-u*f,E=a*c-l*f,g=a*d-o*f;return t*(x*m-_*M+h*y)-i*(v*m-_*A+h*E)+r*(v*M-x*A+h*g)-s*(v*y-x*E+_*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return t*(a*f-o*u)-i*(s*f-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=e[9],c=e[10],p=e[11],v=e[12],x=e[13],_=e[14],h=e[15],m=t*o-i*a,M=t*l-r*a,y=t*u-s*a,A=i*l-r*o,E=i*u-s*o,g=r*u-s*l,S=f*x-d*v,I=f*_-c*v,b=f*h-p*v,U=d*_-c*x,z=d*h-p*x,Y=c*h-p*_,N=m*Y-M*z+y*U+A*b-E*I+g*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/N;return e[0]=(o*Y-l*z+u*U)*$,e[1]=(r*z-i*Y-s*U)*$,e[2]=(x*g-_*E+h*A)*$,e[3]=(c*E-d*g-p*A)*$,e[4]=(l*b-a*Y-u*I)*$,e[5]=(t*Y-r*b+s*I)*$,e[6]=(_*y-v*g-h*M)*$,e[7]=(f*g-c*y+p*M)*$,e[8]=(a*z-o*b+u*S)*$,e[9]=(i*b-t*z-s*S)*$,e[10]=(v*E-x*y+h*m)*$,e[11]=(d*y-f*E-p*m)*$,e[12]=(o*I-a*U-l*S)*$,e[13]=(t*U-i*I+r*S)*$,e[14]=(x*M-v*A-_*m)*$,e[15]=(f*A-d*M+c*m)*$,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,f=a+a,d=o+o,c=s*u,p=s*f,v=s*d,x=a*f,_=a*d,h=o*d,m=l*u,M=l*f,y=l*d,A=i.x,E=i.y,g=i.z;return r[0]=(1-(x+h))*A,r[1]=(p+y)*A,r[2]=(v-M)*A,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(c+h))*E,r[6]=(_+m)*E,r[7]=0,r[8]=(v+M)*g,r[9]=(_-m)*g,r[10]=(1-(c+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ns.set(r[0],r[1],r[2]).length();const o=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(a=-a),xi.copy(this);const u=1/a,f=1/o,d=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=f,xi.elements[5]*=f,xi.elements[6]*=f,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Ri,l=!1){const u=this.elements,f=2*s/(t-e),d=2*s/(i-r),c=(t+e)/(t-e),p=(i+r)/(i-r);let v,x;if(l)v=s/(a-s),x=a*s/(a-s);else if(o===Ri)v=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qo)v=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ri,l=!1){const u=this.elements,f=2/(t-e),d=2/(i-r),c=-(t+e)/(t-e),p=-(i+r)/(i-r);let v,x;if(l)v=1/(a-s),x=a/(a-s);else if(o===Ri)v=-2/(a-s),x=-(a+s)/(a-s);else if(o===qo)v=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};rc.prototype.isMatrix4=!0;let lt=rc;const Ns=new G,xi=new lt,N1=new G(0,0,0),U1=new G(1,1,1),Sr=new G,Rl=new G,Xn=new G,T0=new lt,A0=new di;class hi{constructor(e=0,t=0,i=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],d=r[2],c=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return T0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(T0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return A0.setFromEuler(this),this.setFromQuaternion(A0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let F1=0;const b0=new G,Us=new di,Ki=new lt,Cl=new G,Ya=new G,O1=new G,k1=new di,R0=new G(1,0,0),C0=new G(0,1,0),P0=new G(0,0,1),L0={type:"added"},B1={type:"removed"},Fs={type:"childadded",child:null},af={type:"childremoved",child:null};class Yt extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new G,t=new hi,i=new di,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new $e}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(R0,e)}rotateY(e){return this.rotateOnAxis(C0,e)}rotateZ(e){return this.rotateOnAxis(P0,e)}translateOnAxis(e,t){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(R0,e)}translateY(e){return this.translateOnAxis(C0,e)}translateZ(e){return this.translateOnAxis(P0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cl.copy(e):Cl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ya,Cl,this.up):Ki.lookAt(Cl,Ya,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(Ki),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B1),af.child=e,this.dispatchEvent(af),af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,O1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,k1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),d=a(e.shapes),c=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new G(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $t extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z1={type:"move"};class of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,i),h=this._getHandJoint(u,x);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=f.position.distanceTo(d.position),p=.02,v=.005;u.inputState.pinching&&c>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Ip(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=lf(a,s,e+1/3),this.g=lf(a,s,e),this.b=lf(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=$n){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const i=bx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return st.workingToColorSpace(_n.copy(this),e),Math.round(at(_n.r*255,0,255))*65536+Math.round(at(_n.g*255,0,255))*256+Math.round(at(_n.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(_n.copy(this),t);const i=_n.r,r=_n.g,s=_n.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=$n){st.workingToColorSpace(_n.copy(this),e);const t=_n.r,i=_n.g,r=_n.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(Pl);const i=yo(yr.h,Pl.h,t),r=yo(yr.s,Pl.s,t),s=yo(yr.l,Pl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ue;Ue.NAMES=bx;class Up{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new Up(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fp extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new G,Zi=new G,uf=new G,Qi=new G,Os=new G,ks=new G,I0=new G,cf=new G,ff=new G,hf=new G,df=new Ut,pf=new Ut,mf=new Ut;class Ai{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mi.subVectors(e,t),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mi.subVectors(r,t),Zi.subVectors(i,t),uf.subVectors(e,t);const a=Mi.dot(Mi),o=Mi.dot(Zi),l=Mi.dot(uf),u=Zi.dot(Zi),f=Zi.dot(uf),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const c=1/d,p=(u*l-o*f)*c,v=(a*f-o*l)*c;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,i),mf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(df,s.x),a.addScaledVector(pf,s.y),a.addScaledVector(mf,s.z),a}static isFrontFacing(e,t,i,r){return Mi.subVectors(i,t),Zi.subVectors(e,t),Mi.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Mi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Os.subVectors(r,i),ks.subVectors(s,i),cf.subVectors(e,i);const l=Os.dot(cf),u=ks.dot(cf);if(l<=0&&u<=0)return t.copy(i);ff.subVectors(e,r);const f=Os.dot(ff),d=ks.dot(ff);if(f>=0&&d<=f)return t.copy(r);const c=l*d-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Os,a);hf.subVectors(e,s);const p=Os.dot(hf),v=ks.dot(hf);if(v>=0&&p<=v)return t.copy(s);const x=p*u-l*v;if(x<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(i).addScaledVector(ks,o);const _=f*v-p*d;if(_<=0&&d-f>=0&&p-v>=0)return I0.subVectors(s,r),o=(d-f)/(d-f+(p-v)),t.copy(r).addScaledVector(I0,o);const h=1/(_+x+c);return a=x*h,o=c*h,t.copy(i).addScaledVector(Os,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),Il.subVectors(this.max,qa),Bs.subVectors(e.a,qa),zs.subVectors(e.b,qa),Hs.subVectors(e.c,qa),wr.subVectors(zs,Bs),Er.subVectors(Hs,zs),is.subVectors(Bs,Hs);let t=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-is.z,is.y,wr.z,0,-wr.x,Er.z,0,-Er.x,is.z,0,-is.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-is.y,is.x,0];return!gf(t,Bs,zs,Hs,Il)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,Bs,zs,Hs,Il))?!1:(Dl.crossVectors(wr,Er),t=[Dl.x,Dl.y,Dl.z],gf(t,Bs,zs,Hs,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new G,new G,new G,new G,new G,new G,new G,new G],Si=new G,Ll=new es,Bs=new G,zs=new G,Hs=new G,wr=new G,Er=new G,is=new G,qa=new G,Il=new G,Dl=new G,rs=new G;function gf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){rs.fromArray(n,s);const o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),u=t.dot(rs),f=i.dot(rs);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const Wt=new G,Nl=new He;let H1=0;class Ln extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=l1,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Dp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ex(e,this.array)}}class Rx extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cx extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}}const G1=new es,$a=new G,vf=new G;class Ua{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):G1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);const t=$a.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(vf)),this.expandByPoint($a.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let V1=0;const ii=new lt,_f=new Yt,Gs=new G,Yn=new es,Ka=new es,en=new G;class an extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?Cx:Rx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Yn.min,Ka.min),Yn.expandByPoint(en),en.addVectors(Yn.max,Ka.max),Yn.expandByPoint(en)):(Yn.expandByPoint(Ka.min),Yn.expandByPoint(Ka.max))}Yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)en.fromBufferAttribute(o,u),l&&(Gs.fromBufferAttribute(e,u),en.add(Gs)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new G,l[I]=new G;const f=new G,d=new G,c=new G,p=new He,v=new He,x=new He,_=new G,h=new G;function m(I,b,U){u[I]=u[b]=u[U]=1,f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,b),c.fromBufferAttribute(i,U),p.fromBufferAttribute(s,I),v.fromBufferAttribute(s,b),x.fromBufferAttribute(s,U),d.sub(f),c.sub(f),v.sub(p),x.sub(p);const z=1/(v.x*x.y-x.x*v.y);isFinite(z)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(c,-v.y).multiplyScalar(z),h.copy(c).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(z),o[I].add(_),o[b].add(_),o[U].add(_),l[I].add(h),l[b].add(h),l[U].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,b=M.length;I<b;++I){const U=M[I],z=U.start,Y=U.count;for(let N=z,$=z+Y;N<$;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new G,A=new G,E=new G,g=new G;function S(I){E.fromBufferAttribute(r,I),g.copy(E);const b=o[I];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),A.crossVectors(g,b);const z=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,b=i.count;I<b;++I)u[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,u=new G,f=new G,d=new G;if(e)for(let c=0,p=e.count;c<p;c+=3){const v=e.getX(c+0),x=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),o.add(f),l.add(f),u.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let c=0,p=t.count;c<p;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){const u=o.array,f=o.itemSize,d=o.normalized,c=new u.constructor(l.length*f);let p=0,v=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let h=0;h<f;h++)c[v++]=u[p++]}return new Ln(c,f,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,d=u.length;f<d;f++){const c=u[f],p=e(c,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let d=0,c=u.length;d<c;d++){const p=u[d];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const s=e.morphAttributes;for(const u in s){const f=[],d=s[u];for(let c=0,p=d.length;c<p;c++)f.push(d[c].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xf=new G,W1=new G,X1=new $e;class Cr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=xf.subVectors(i,t).cross(W1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||X1.getNormalMatrix(e),r=this.coplanarPoint(xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Y1=0;class _r extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=pa,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ux,this.blendDst=cx,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ef,this.stencilZFail=ef,this.stencilZPass=ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ji=new G,Mf=new G,Ul=new G,Fl=new G;class Px{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Mf.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Fl.copy(this.origin).sub(Mf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ul),o=Fl.dot(this.direction),l=-Fl.dot(Ul),u=Fl.lengthSq(),f=Math.abs(1-a*a);let d,c,p,v;if(f>0)if(d=a*l-o,c=a*o-l,v=s*f,d>=0)if(c>=-v)if(c<=v){const x=1/f;d*=x,c*=x,p=d*(d+a*c+2*o)+c*(a*d+c+2*l)+u}else c=s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;else c=-s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;else c<=-v?(d=Math.max(0,-(-a*s+o)),c=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u):c<=v?(d=0,c=Math.min(Math.max(-s,-l),s),p=c*(c+2*l)+u):(d=Math.max(0,-(a*s+o)),c=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u);else c=a>0?-s:s,d=Math.max(0,-(a*c+o)),p=-d*d+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mf).addScaledVector(Ul,c),p}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);const i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,a=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,a=(e.min.y-c.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-c.z)*d,l=(e.max.z-c.z)*d):(o=(e.max.z-c.z)*d,l=(e.min.z-c.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,d=e.x-a.x,c=e.y-a.y,p=e.z-a.z,v=t.x-a.x,x=t.y-a.y,_=t.z-a.z,h=i.x-a.x,m=i.y-a.y,M=i.z-a.z,y=Math.abs(l),A=Math.abs(u),E=Math.abs(f);let g,S,I,b,U,z,Y,N,$,k,C,F;if(y>=A&&y>=E?(I=l,z=d,$=v,F=h,l>=0?(g=u,S=f,b=c,U=p,Y=x,N=_,k=m,C=M):(g=f,S=u,b=p,U=c,Y=_,N=x,k=M,C=m)):A>=E?(I=u,z=c,$=x,F=m,u>=0?(g=f,S=l,b=p,U=d,Y=_,N=v,k=M,C=h):(g=l,S=f,b=d,U=p,Y=v,N=_,k=h,C=M)):(I=f,z=p,$=_,F=M,f>=0?(g=l,S=u,b=d,U=c,Y=v,N=x,k=h,C=m):(g=u,S=l,b=c,U=d,Y=x,N=v,k=m,C=h)),I===0)return null;const L=g/I,P=S/I,D=1/I,W=b-L*z,pe=U-P*z,j=Y-L*$,fe=N-P*$,Z=k-L*F,te=C-P*F,ue=Z*fe-te*j,Ie=W*te-pe*Z,Ke=j*pe-fe*W;if(r){if(ue<0||Ie<0||Ke<0)return null}else if((ue<0||Ie<0||Ke<0)&&(ue>0||Ie>0||Ke>0))return null;const Oe=ue+Ie+Ke;if(Oe===0)return null;const Ze=D*(ue*z+Ie*$+Ke*F);return(Oe>0?Ze<0:Ze>0)?null:this.at(Ze/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mr extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const D0=new lt,ss=new Px,Ol=new Ua,N0=new G,kl=new G,Bl=new G,zl=new G,Sf=new G,Hl=new G,U0=new G,Gl=new G;class qe extends Yt{constructor(e=new an,t=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Hl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],d=s[l];f!==0&&(Sf.fromBufferAttribute(d,e),a?Hl.addScaledVector(Sf,f):Hl.addScaledVector(Sf.sub(t),f))}t.add(Hl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Ol.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ol,N0)===null||ss.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(D0.copy(s).invert(),ss.copy(e.ray).applyMatrix4(D0),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,c=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=c.length;v<x;v++){const _=c[v],h=a[_.materialIndex],m=Math.max(_.start,p.start),M=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let y=m,A=M;y<A;y+=3){const E=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);r=Vl(this,h,e,i,u,f,d,E,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let _=v,h=x;_<h;_+=3){const m=o.getX(_),M=o.getX(_+1),y=o.getX(_+2);r=Vl(this,a,e,i,u,f,d,m,M,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=c.length;v<x;v++){const _=c[v],h=a[_.materialIndex],m=Math.max(_.start,p.start),M=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let y=m,A=M;y<A;y+=3){const E=y,g=y+1,S=y+2;r=Vl(this,h,e,i,u,f,d,E,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let _=v,h=x;_<h;_+=3){const m=_,M=_+1,y=_+2;r=Vl(this,a,e,i,u,f,d,m,M,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function q1(n,e,t,i,r,s,a,o){let l;if(e.side===Gn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===As,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Gl);return u<t.near||u>t.far?null:{distance:u,point:Gl.clone(),object:n}}function Vl(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,kl),n.getVertexPosition(l,Bl),n.getVertexPosition(u,zl);const f=q1(n,e,t,i,kl,Bl,zl,U0);if(f){const d=new G;Ai.getBarycoord(U0,kl,Bl,zl,d),r&&(f.uv=Ai.getInterpolatedAttribute(r,o,l,u,d,new He)),s&&(f.uv1=Ai.getInterpolatedAttribute(s,o,l,u,d,new He)),a&&(f.normal=Ai.getInterpolatedAttribute(a,o,l,u,d,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new G,materialIndex:0};Ai.getNormal(kl,Bl,zl,c.normal),f.face=c,f.barycoord=d}return f}class Lx extends Sn{constructor(e=null,t=1,i=1,r,s,a,o,l,u=un,f=un,d,c){super(null,a,o,l,u,f,r,s,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F0 extends Ln{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new lt,O0=new lt,Wl=[],k0=new es,$1=new lt,Za=new qe,Qa=new Ua;class Cn extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new F0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),k0.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(k0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Qa.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Vs),O0.multiplyMatrices(i,Vs),Za.matrixWorld=O0,Za.raycast(e,Wl);for(let a=0,o=Wl.length;a<o;a++){const l=Wl[a];l.instanceId=s,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new F0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lx(new Float32Array(r*this.count),r,this.count,Rp,bi));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ua,K1=new He(.5,.5),Xl=new G;class $o{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,s=new Cr,a=new Cr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],f=s[4],d=s[5],c=s[6],p=s[7],v=s[8],x=s[9],_=s[10],h=s[11],m=s[12],M=s[13],y=s[14],A=s[15];if(r[0].setComponents(u-a,p-f,h-v,A-m).normalize(),r[1].setComponents(u+a,p+f,h+v,A+m).normalize(),r[2].setComponents(u+o,p+d,h+x,A+M).normalize(),r[3].setComponents(u-o,p-d,h-x,A-M).normalize(),i)r[4].setComponents(l,c,_,y).normalize(),r[5].setComponents(u-l,p-c,h-_,A-y).normalize();else if(r[4].setComponents(u-l,p-c,h-_,A-y).normalize(),t===Ri)r[5].setComponents(u+l,p+c,h+_,A+y).normalize();else if(t===qo)r[5].setComponents(l,c,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=K1.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xl.x=r.normal.x>0?e.max.x:e.min.x,Xl.y=r.normal.y>0?e.max.y:e.min.y,Xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const B0=new lt;class Op{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];B0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $o),i[r].setFromProjectionMatrix(B0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $o),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Op().copy(this)}}class Z1 extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const z0=new lt,md=new Px,Yl=new Ua,ql=new G;class Ix extends Yt{constructor(e=new an,t=new Z1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;z0.copy(r).invert(),md.copy(e.ray).applyMatrix4(z0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,d=i.attributes.position;if(u!==null){const c=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=c,x=p;v<x;v++){const _=u.getX(v);ql.fromBufferAttribute(d,_),H0(ql,_,l,r,e,t,this)}}else{const c=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=c,x=p;v<x;v++)ql.fromBufferAttribute(d,v),H0(ql,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function H0(n,e,t,i,r,s,a){const o=md.distanceSqToPoint(n);if(o<t){const l=new G;md.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Dx extends Sn{constructor(e=[],t=wa,i,r,s,a,o,l,u,f){super(e,t,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Q1 extends Sn{constructor(e,t,i,r,s,a,o,l,u){super(e,t,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends Sn{constructor(e,t,i=Yi,r,s,a,o=un,l=un,u,f=Zr,d=1){if(f!==Zr&&f!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:d};super(c,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nx extends ba{constructor(e,t=Yi,i=wa,r,s,a=un,o=un,l,u=Zr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ux extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends an{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],d=[];let c=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function v(x,_,h,m,M,y,A,E,g,S,I){const b=y/g,U=A/S,z=y/2,Y=A/2,N=E/2,$=g+1,k=S+1;let C=0,F=0;const L=new G;for(let P=0;P<k;P++){const D=P*U-Y;for(let W=0;W<$;W++){const pe=W*b-z;L[x]=pe*m,L[_]=D*M,L[h]=N,u.push(L.x,L.y,L.z),L[x]=0,L[_]=0,L[h]=E>0?1:-1,f.push(L.x,L.y,L.z),d.push(W/g),d.push(1-P/S),C+=1}}for(let P=0;P<S;P++)for(let D=0;D<g;D++){const W=c+D+$*P,pe=c+D+$*(P+1),j=c+(D+1)+$*(P+1),fe=c+(D+1)+$*P;l.push(W,pe,fe),l.push(pe,j,fe),F+=6}o.addGroup(p,F,I),p+=F,c+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kp extends an{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],f=t/2,d=Math.PI/2*e,c=t,p=2*d+c,v=i*2+s,x=r+1,_=new G,h=new G;for(let m=0;m<=v;m++){let M=0,y=0,A=0,E=0;if(m<=i){const I=m/i,b=I*Math.PI/2;y=-f-e*Math.cos(b),A=e*Math.sin(b),E=-e*Math.cos(b),M=I*d}else if(m<=i+s){const I=(m-i)/s;y=-f+I*t,A=e,E=0,M=d+I*c}else{const I=(m-i-s)/i,b=I*Math.PI/2;y=f+e*Math.sin(b),A=e*Math.cos(b),E=e*Math.sin(b),M=d+c+I*d}const g=Math.max(0,Math.min(1,M/p));let S=0;m===0?S=.5/r:m===v&&(S=-.5/r);for(let I=0;I<=r;I++){const b=I/r,U=b*Math.PI*2,z=Math.sin(U),Y=Math.cos(U);h.x=-A*Y,h.y=y,h.z=A*z,o.push(h.x,h.y,h.z),_.set(-A*Y,E,A*z),_.normalize(),l.push(_.x,_.y,_.z),u.push(b+S,g)}if(m>0){const I=(m-1)*x;for(let b=0;b<r;b++){const U=I+b,z=I+b+1,Y=m*x+b,N=m*x+b+1;a.push(U,z,Y),a.push(z,N,Y)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bp extends an{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],u=new G,f=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=t;d++,c+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[c]/e+1)/2,f.y=(a[c+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends an{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],c=[],p=[];let v=0;const x=[],_=i/2;let h=0;m(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(p,2));function m(){const y=new G,A=new G;let E=0;const g=(t-e)/i;for(let S=0;S<=s;S++){const I=[],b=S/s,U=b*(t-e)+e;for(let z=0;z<=r;z++){const Y=z/r,N=Y*l+o,$=Math.sin(N),k=Math.cos(N);A.x=U*$,A.y=-b*i+_,A.z=U*k,d.push(A.x,A.y,A.z),y.set($,g,k).normalize(),c.push(y.x,y.y,y.z),p.push(Y,1-b),I.push(v++)}x.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const b=x[I][S],U=x[I+1][S],z=x[I+1][S+1],Y=x[I][S+1];(e>0||I!==0)&&(f.push(b,U,Y),E+=3),(t>0||I!==s-1)&&(f.push(U,z,Y),E+=3)}u.addGroup(h,E,0),h+=E}function M(y){const A=v,E=new He,g=new G;let S=0;const I=y===!0?e:t,b=y===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,_*b,0),c.push(0,b,0),p.push(.5,.5),v++;const U=v;for(let z=0;z<=r;z++){const N=z/r*l+o,$=Math.cos(N),k=Math.sin(N);g.x=I*k,g.y=_*b,g.z=I*$,d.push(g.x,g.y,g.z),c.push(0,b,0),E.x=$*.5+.5,E.y=k*.5*b+.5,p.push(E.x,E.y),v++}for(let z=0;z<r;z++){const Y=A+z,N=U+z;y===!0?f.push(N,N+1,Y):f.push(N+1,N,Y),S+=3}u.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nn extends an{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,d=e/o,c=t/l,p=[],v=[],x=[],_=[];for(let h=0;h<f;h++){const m=h*c-a;for(let M=0;M<u;M++){const y=M*d-s;v.push(y,-m,0),x.push(0,0,1),_.push(M/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){const M=m+u*h,y=m+u*(h+1),A=m+1+u*(h+1),E=m+1+u*h;p.push(M,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zp extends an{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],u=[],f=[];let d=e;const c=(t-e)/r,p=new G,v=new He;for(let x=0;x<=r;x++){for(let _=0;_<=i;_++){const h=s+_/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),u.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,f.push(v.x,v.y)}d+=c}for(let x=0;x<r;x++){const _=x*(i+1);for(let h=0;h<i;h++){const m=h+_,M=m,y=m+i+1,A=m+i+2,E=m+1;o.push(M,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gr extends an{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const f=[],d=new G,c=new G,p=[],v=[],x=[],_=[];for(let h=0;h<=i;h++){const m=[],M=h/i,y=a+M*o,A=e*Math.cos(y),E=Math.sqrt(e*e-A*A);let g=0;h===0&&a===0?g=.5/t:h===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){const I=S/t,b=r+I*s;d.x=-E*Math.cos(b),d.y=A,d.z=E*Math.sin(b),v.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),_.push(I+g,1-M),m.push(u++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<t;m++){const M=f[h][m+1],y=f[h][m],A=f[h+1][m],E=f[h+1][m+1];(h!==0||a>0)&&p.push(M,y,E),(h!==i-1||l<Math.PI)&&p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sl extends an{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],d=[],c=new G,p=new G,v=new G;for(let x=0;x<=i;x++){const _=a+x/i*o;for(let h=0;h<=r;h++){const m=h/r*s;p.x=(e+t*Math.cos(_))*Math.cos(m),p.y=(e+t*Math.cos(_))*Math.sin(m),p.z=t*Math.sin(_),u.push(p.x,p.y,p.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),v.subVectors(p,c).normalize(),f.push(v.x,v.y,v.z),d.push(h/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){const h=(r+1)*x+_-1,m=(r+1)*(x-1)+_-1,M=(r+1)*(x-1)+_,y=(r+1)*x+_;l.push(h,m,y),l.push(m,M,y)}this.setIndex(l),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ra(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(G0(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(G0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=Ra(n[t]);for(const r in i)e[r]=i[r]}return e}function G0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function J1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Ko={clone:Ra,merge:bn};var j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ew=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=ew,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=J1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ox extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tw extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V0 extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class nw extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iw extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class al extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class kx extends al{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yf=new lt,W0=new G,X0=new G;class Hp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;W0.setFromMatrixPosition(e.matrixWorld),t.position.copy(W0),X0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(X0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===qo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $l=new G,Kl=new di,Ni=new G;class Bx extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,Kl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($l,Kl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new G,Y0=new He,q0=new He;class Fn extends Bx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Y0,q0),t.subVectors(q0,Y0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sw extends Hp{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Aa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class aw extends al{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new sw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ow extends Hp{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}}class zx extends al{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ow}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Gp extends Bx{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lw extends Hp{constructor(){super(new Gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends al{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new lw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ws=-90,Xs=1;class gd extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Fn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);const s=new Fn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);const a=new Fn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);const o=new Fn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new Fn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const u=new Fn(Ws,Xs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,c,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class uw extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class cw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function fw(){this._document.hidden===!1&&this.reset()}function $0(n,e,t,i){const r=hw(i);switch(t){case gx:return n*e;case Rp:return n*e/r.components*r.byteLength;case Cp:return n*e/r.components*r.byteLength;case bs:return n*e*2/r.components*r.byteLength;case Pp:return n*e*2/r.components*r.byteLength;case vx:return n*e*3/r.components*r.byteLength;case Vi:return n*e*4/r.components*r.byteLength;case Lp:return n*e*4/r.components*r.byteLength;case Mu:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:case wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:case Gh:return Math.max(n,16)*Math.max(e,8)/4;case Bh:case Hh:return Math.max(n,8)*Math.max(e,8)/2;case Vh:case Wh:case Yh:case qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xh:case Ju:case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ld:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ud:case cd:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hd:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ju:case pd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hw(n){switch(n){case Zn:case hx:return{byteLength:1,components:1};case Yo:case dx:case Mn:return{byteLength:2,components:1};case Ap:case bp:return{byteLength:2,components:4};case Yi:case Tp:case bi:return{byteLength:4,components:1};case px:case mx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hx(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function dw(n){const e=new WeakMap;function t(o,l){const u=o.array,f=o.usage,d=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const f=l.array,d=l.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,f);else{d.sort((p,v)=>p.start-v.start);let c=0;for(let p=1;p<d.length;p++){const v=d[c],x=d[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++c,d[c]=x)}d.length=c+1;for(let p=0,v=d.length;p<v;p++){const x=d[p];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var pw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mw=`#ifdef USE_ALPHAHASH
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
#endif`,gw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_w=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mw=`#ifdef USE_AOMAP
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
#endif`,Sw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yw=`#ifdef USE_BATCHING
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
#endif`,ww=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ew=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Aw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bw=`#ifdef USE_IRIDESCENCE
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
#endif`,Rw=`#ifdef USE_BUMPMAP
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
#endif`,Cw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ow=`#define PI 3.141592653589793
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
} // validated`,kw=`vec3 transformedNormal = objectNormal;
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
#endif`,Bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ww=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xw=`#ifdef USE_ENVMAP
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
#endif`,Yw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qw=`#ifdef USE_ENVMAP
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
#endif`,$w=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kw=`#ifdef USE_ENVMAP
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
#endif`,Zw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eE=`#ifdef USE_GRADIENTMAP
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
}`,tE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sE=`#ifdef USE_ENVMAP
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
#endif`,aE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cE=`PhysicalMaterial material;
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
#endif`,fE=`uniform sampler2D dfgLUT;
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
}`,hE=`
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
#endif`,dE=`#if defined( RE_IndirectDiffuse )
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
#endif`,pE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ME=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wE=`#if defined( USE_POINTS_UV )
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
#endif`,EE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bE=`#if defined( USE_MORPHCOLORS )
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
#endif`,RE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CE=`#ifdef USE_MORPHTARGETS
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
#endif`,PE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FE=`#ifdef USE_NORMALMAP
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
#endif`,OE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$E=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JE=`float getShadowMask() {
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
}`,jE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eT=`#ifdef USE_SKINNING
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
#endif`,tT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nT=`#ifdef USE_SKINNING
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
#endif`,iT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oT=`#ifdef USE_TRANSMISSION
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
#endif`,lT=`#ifdef USE_TRANSMISSION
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
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pT=`uniform sampler2D t2D;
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
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`uniform float backgroundBlurriness;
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
}`,vT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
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
}`,MT=`#if DEPTH_PACKING == 3200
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
}`,ST=`#define DISTANCE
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
}`,yT=`#define DISTANCE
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
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ET=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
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
}`,AT=`uniform vec3 diffuse;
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
}`,bT=`#include <common>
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
}`,RT=`uniform vec3 diffuse;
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
}`,CT=`#define LAMBERT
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
}`,PT=`#define LAMBERT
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
}`,LT=`#define MATCAP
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
}`,IT=`#define MATCAP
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
}`,DT=`#define NORMAL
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
}`,NT=`#define NORMAL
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
}`,UT=`#define PHONG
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
}`,FT=`#define PHONG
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
}`,OT=`#define STANDARD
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
}`,kT=`#define STANDARD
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
}`,BT=`#define TOON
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
}`,zT=`#define TOON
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
}`,HT=`uniform float size;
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
}`,GT=`uniform vec3 diffuse;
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
}`,VT=`#include <common>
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
}`,WT=`uniform vec3 color;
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
}`,XT=`uniform float rotation;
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
}`,YT=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:pw,alphahash_pars_fragment:mw,alphamap_fragment:gw,alphamap_pars_fragment:vw,alphatest_fragment:_w,alphatest_pars_fragment:xw,aomap_fragment:Mw,aomap_pars_fragment:Sw,batching_pars_vertex:yw,batching_vertex:ww,begin_vertex:Ew,beginnormal_vertex:Tw,bsdfs:Aw,iridescence_fragment:bw,bumpmap_pars_fragment:Rw,clipping_planes_fragment:Cw,clipping_planes_pars_fragment:Pw,clipping_planes_pars_vertex:Lw,clipping_planes_vertex:Iw,color_fragment:Dw,color_pars_fragment:Nw,color_pars_vertex:Uw,color_vertex:Fw,common:Ow,defaultnormal_vertex:kw,displacementmap_pars_vertex:Bw,displacementmap_vertex:zw,emissivemap_fragment:Hw,emissivemap_pars_fragment:Gw,colorspace_fragment:Vw,colorspace_pars_fragment:Ww,envmap_fragment:Xw,envmap_common_pars_fragment:Yw,envmap_pars_fragment:qw,envmap_pars_vertex:$w,envmap_physical_pars_fragment:sE,envmap_vertex:Kw,fog_vertex:Zw,fog_pars_vertex:Qw,fog_fragment:Jw,fog_pars_fragment:jw,gradientmap_pars_fragment:eE,lightmap_pars_fragment:tE,lights_lambert_fragment:nE,lights_lambert_pars_fragment:iE,lights_pars_begin:rE,lights_toon_fragment:aE,lights_toon_pars_fragment:oE,lights_phong_fragment:lE,lights_phong_pars_fragment:uE,lights_physical_fragment:cE,lights_physical_pars_fragment:fE,lights_fragment_begin:hE,lights_fragment_maps:dE,lights_fragment_end:pE,lightprobes_pars_fragment:mE,logdepthbuf_fragment:gE,logdepthbuf_pars_fragment:vE,logdepthbuf_pars_vertex:_E,logdepthbuf_vertex:xE,map_fragment:ME,map_pars_fragment:SE,map_particle_fragment:yE,map_particle_pars_fragment:wE,metalnessmap_fragment:EE,metalnessmap_pars_fragment:TE,morphinstance_vertex:AE,morphcolor_vertex:bE,morphnormal_vertex:RE,morphtarget_pars_vertex:CE,morphtarget_vertex:PE,normal_fragment_begin:LE,normal_fragment_maps:IE,normal_pars_fragment:DE,normal_pars_vertex:NE,normal_vertex:UE,normalmap_pars_fragment:FE,clearcoat_normal_fragment_begin:OE,clearcoat_normal_fragment_maps:kE,clearcoat_pars_fragment:BE,iridescence_pars_fragment:zE,opaque_fragment:HE,packing:GE,premultiplied_alpha_fragment:VE,project_vertex:WE,dithering_fragment:XE,dithering_pars_fragment:YE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:$E,shadowmap_pars_fragment:KE,shadowmap_pars_vertex:ZE,shadowmap_vertex:QE,shadowmask_pars_fragment:JE,skinbase_vertex:jE,skinning_pars_vertex:eT,skinning_vertex:tT,skinnormal_vertex:nT,specularmap_fragment:iT,specularmap_pars_fragment:rT,tonemapping_fragment:sT,tonemapping_pars_fragment:aT,transmission_fragment:oT,transmission_pars_fragment:lT,uv_pars_fragment:uT,uv_pars_vertex:cT,uv_vertex:fT,worldpos_vertex:hT,background_vert:dT,background_frag:pT,backgroundCube_vert:mT,backgroundCube_frag:gT,cube_vert:vT,cube_frag:_T,depth_vert:xT,depth_frag:MT,distance_vert:ST,distance_frag:yT,equirect_vert:wT,equirect_frag:ET,linedashed_vert:TT,linedashed_frag:AT,meshbasic_vert:bT,meshbasic_frag:RT,meshlambert_vert:CT,meshlambert_frag:PT,meshmatcap_vert:LT,meshmatcap_frag:IT,meshnormal_vert:DT,meshnormal_frag:NT,meshphong_vert:UT,meshphong_frag:FT,meshphysical_vert:OT,meshphysical_frag:kT,meshtoon_vert:BT,meshtoon_frag:zT,points_vert:HT,points_frag:GT,shadow_vert:VT,shadow_frag:WT,sprite_vert:XT,sprite_frag:YT},Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},zi={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};zi.physical={uniforms:bn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Zl={r:0,b:0,g:0},qT=new lt,Gx=new $e;Gx.set(-1,0,0,0,1,0,0,0,1);function $T(n,e,t,i,r,s){const a=new Ue(0);let o=r===!0?0:1,l,u,f=null,d=0,c=null;function p(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const y=m.backgroundBlurriness>0;M=e.get(M,y)}return M}function v(m){let M=!1;const y=p(m);y===null?_(a,o):y&&y.isColor&&(_(y,1),M=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(m,M){const y=p(M);y&&y.isCubeTexture?(u===void 0&&(u=new qe(new Ft(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ra(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qT.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Gx),u.material.toneMapped=st.getTransfer(y.colorSpace)!==vt,(f!==y||d!==y.version||c!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,c=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qe(new nn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ra(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,c=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,M){m.getRGB(Zl,Fx(n)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,M=1){a.set(m),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(a,o)},render:v,addToRenderList:x,dispose:h}}function KT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,a=!1;function o(U,z,Y,N,$){let k=!1;const C=d(U,N,Y,z);s!==C&&(s=C,u(s.object)),k=p(U,N,Y,$),k&&v(U,N,Y,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(U,z,Y,N),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function f(U){return n.deleteVertexArray(U)}function d(U,z,Y,N){const $=N.wireframe===!0;let k=i[z.id];k===void 0&&(k={},i[z.id]=k);const C=U.isInstancedMesh===!0?U.id:0;let F=k[C];F===void 0&&(F={},k[C]=F);let L=F[Y.id];L===void 0&&(L={},F[Y.id]=L);let P=L[$];return P===void 0&&(P=c(l()),L[$]=P),P}function c(U){const z=[],Y=[],N=[];for(let $=0;$<t;$++)z[$]=0,Y[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:N,object:U,attributes:{},index:null}}function p(U,z,Y,N){const $=s.attributes,k=z.attributes;let C=0;const F=Y.getAttributes();for(const L in F)if(F[L].location>=0){const D=$[L];let W=k[L];if(W===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),D===void 0||D.attribute!==W||W&&D.data!==W.data)return!0;C++}return s.attributesNum!==C||s.index!==N}function v(U,z,Y,N){const $={},k=z.attributes;let C=0;const F=Y.getAttributes();for(const L in F)if(F[L].location>=0){let D=k[L];D===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(D=U.instanceColor));const W={};W.attribute=D,D&&D.data&&(W.data=D.data),$[L]=W,C++}s.attributes=$,s.attributesNum=C,s.index=N}function x(){const U=s.newAttributes;for(let z=0,Y=U.length;z<Y;z++)U[z]=0}function _(U){h(U,0)}function h(U,z){const Y=s.newAttributes,N=s.enabledAttributes,$=s.attributeDivisors;Y[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),$[U]!==z&&(n.vertexAttribDivisor(U,z),$[U]=z)}function m(){const U=s.newAttributes,z=s.enabledAttributes;for(let Y=0,N=z.length;Y<N;Y++)z[Y]!==U[Y]&&(n.disableVertexAttribArray(Y),z[Y]=0)}function M(U,z,Y,N,$,k,C){C===!0?n.vertexAttribIPointer(U,z,Y,$,k):n.vertexAttribPointer(U,z,Y,N,$,k)}function y(U,z,Y,N){x();const $=N.attributes,k=Y.getAttributes(),C=z.defaultAttributeValues;for(const F in k){const L=k[F];if(L.location>=0){let P=$[F];if(P===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){const D=P.normalized,W=P.itemSize,pe=e.get(P);if(pe===void 0)continue;const j=pe.buffer,fe=pe.type,Z=pe.bytesPerElement,te=fe===n.INT||fe===n.UNSIGNED_INT||P.gpuType===Tp;if(P.isInterleavedBufferAttribute){const ue=P.data,Ie=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ke=P.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Oe=0;Oe<L.locationSize;Oe++)h(L.location+Oe,ue.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Oe=0;Oe<L.locationSize;Oe++)_(L.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Oe=0;Oe<L.locationSize;Oe++)M(L.location+Oe,W/L.locationSize,fe,D,Ie*Z,(Ke+W/L.locationSize*Oe)*Z,te)}else{if(P.isInstancedBufferAttribute){for(let ue=0;ue<L.locationSize;ue++)h(L.location+ue,P.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ue=0;ue<L.locationSize;ue++)_(L.location+ue);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ue=0;ue<L.locationSize;ue++)M(L.location+ue,W/L.locationSize,fe,D,W*Z,W/L.locationSize*ue*Z,te)}}else if(C!==void 0){const D=C[F];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(L.location,D);break;case 3:n.vertexAttrib3fv(L.location,D);break;case 4:n.vertexAttrib4fv(L.location,D);break;default:n.vertexAttrib1fv(L.location,D)}}}}m()}function A(){I();for(const U in i){const z=i[U];for(const Y in z){const N=z[Y];for(const $ in N){const k=N[$];for(const C in k)f(k[C].object),delete k[C];delete N[$]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const z=i[U.id];for(const Y in z){const N=z[Y];for(const $ in N){const k=N[$];for(const C in k)f(k[C].object),delete k[C];delete N[$]}}delete i[U.id]}function g(U){for(const z in i){const Y=i[z];for(const N in Y){const $=Y[N];if($[U.id]===void 0)continue;const k=$[U.id];for(const C in k)f(k[C].object),delete k[C];delete $[U.id]}}}function S(U){for(const z in i){const Y=i[z],N=U.isInstancedMesh===!0?U.id:0,$=Y[N];if($!==void 0){for(const k in $){const C=$[k];for(const F in C)f(C[F].object),delete C[F];delete $[k]}delete Y[N],Object.keys(Y).length===0&&delete i[z]}}}function I(){b(),a=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:m}}function ZT(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let p=0;p<f;p++)c+=u[p];t.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function QT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==Vi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Zn&&g!==bi&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=l(u);f!==u&&(Ye("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:E}}function JT(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Cr,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const p=d.length!==0||c||i!==0||r;return r=c,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){t=f(d,c,0)},this.setState=function(d,c,p){const v=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,h=n.get(d);if(!r||v===null||v.length===0||s&&!_)s?f(null):u();else{const m=s?0:i,M=m*4;let y=h.clippingState||null;l.value=y,y=f(v,c,M,p);for(let A=0;A!==M;++A)y[A]=t[A];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,c,p,v){const x=d!==null?d.length:0;let _=null;if(x!==0){if(_=l.value,v!==!0||_===null){const h=p+x*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<h)&&(_=new Float32Array(h));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(m,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}class Vp extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Dx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ft(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Ms});s.uniforms.tEquirect.value=t;const a=new qe(r,s),o=t.minFilter;return t.minFilter===Or&&(t.minFilter=kn),new gd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const K0=256,jT=3,e2=20,Vx=256,Wx=16,t2=3,n2=new G,i2=new Ue;class Zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gd(1,10,null),this._boxMesh=new qe(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=n2}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(i2));const _=new gd(i,r,f);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=v,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(K0,yx(e))}_fromTexture(e,t){e.mapping===wa||e.mapping===Wo?this._setSize(e.image.length===0?K0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Z0(e,!1,!1),i=Math.log2(e)-jT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Z0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wa||e.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r2(),this._integrationMaterial=s2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wx);for(let a=0;a<=i;a++){const o=Zo.lodToRoughness(a,i);if(a>i-t2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Vx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Z0(n,e,t){return new Vp(n,{minFilter:Or,generateMipmaps:e,type:Mn,colorSpace:ec,depthBuffer:t})}function ol(n,e,t){return new rn({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Gn,blending:Ms,depthTest:!1,depthWrite:!1})}function r2(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vx}u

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
	`)}function s2(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wx}},`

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
	`)}function a2(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e2}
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
	`)}function o2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(c,p=!1){return c==null?null:p?a(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===Qc||p===Jc)if(e.has(c)){const v=e.get(c).texture;return o(v,c.mapping)}else{const v=c.image;if(v&&v.height>0){const x=new Vp(v.height);return x.fromEquirectangularTexture(n,c),e.set(c,x),c.addEventListener("dispose",u),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const p=c.mapping,v=p===Qc||p===Jc,x=p===wa||p===Wo;if(v||x){let _=t.get(c);const h=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==h)return i===null&&(i=new Zo(n)),_=v?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),_.texture;if(_!==void 0)return _.texture;{const m=c.image;return v&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new Zo(n)),_=v?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function o(c,p){return p===Qc?c.mapping=wa:p===Jc&&(c.mapping=Wo),c}function l(c){let p=0;const v=6;for(let x=0;x<v;x++)c[x]!==void 0&&p++;return p===v}function u(c){const p=c.target;p.removeEventListener("dispose",u);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function f(c){const p=c.target;p.removeEventListener("dispose",f);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function l2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Eu("WebGLRenderer: "+i+" extension not supported."),r}}}function u2(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const _ in v.attributes)e.remove(v.attributes[_]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);const x=s.get(v);x&&(e.remove(x),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function f(v){const x=v.attributes;for(const _ in x)e.update(x[_],n.ARRAY_BUFFER)}function d(v){const x=v.index,_=v.attributes.position;let h=0;if(_===void 0)return;const m=x!==null?x.array.length:_.array.length/3-1,M=_.count>=65535?Cx:Rx,y=new M(Math.ceil(m/3)*6,1),A=y.array;if(x!==null){const g=x.array;h=x.version;for(let S=0,I=0;S<m;S+=3){const b=g[S+0],U=g[S+1],z=g[S+2];A[I++]=b,A[I++]=U,A[I++]=U,A[I++]=z,A[I++]=z,A[I++]=b}}else{h=_.version;for(let g=0,S=0;g<m;g+=3){const I=g+0,b=g+1,U=g+2;A[S++]=I,A[S++]=b,A[S++]=b,A[S++]=U,A[S++]=U,A[S++]=I}}y.version=h;const E=s.get(v);E&&e.remove(E),s.set(v,y)}function c(v){const x=s.get(v);if(x){const _=v.index;_!==null&&x.version<_.version&&d(v)}else d(v);return s.get(v)}function p(){for(const v in r){const x=r[v].deref();x!==void 0&&l(x)}}return{get:u,update:f,getWireframeAttribute:c,dispose:p}}function c2(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,c){n.drawElements(i,c,s,d*a),t.update(c,i,1)}function u(d,c,p){p!==0&&(n.drawElementsInstanced(i,c,s,d*a,p),t.update(c,i,p))}function f(d,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,d,0,p);let x=0;for(let _=0;_<p;_++)x+=c[_];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function f2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function h2(n,e,t){const i=new WeakMap,r=new Ut;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let c=i.get(o);if(c===void 0||c.count!==d){let b=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;c!==void 0&&c.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let A=o.attributes.position.count*y,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const g=new Float32Array(A*E*4*d),S=new Tx(g,A,E,d);S.type=bi,S.needsUpdate=!0;const I=y*4;for(let U=0;U<d;U++){const z=h[U],Y=m[U],N=M[U],$=A*E*4*U;for(let k=0;k<z.count;k++){const C=k*I;v===!0&&(r.fromBufferAttribute(z,k),g[$+C+0]=r.x,g[$+C+1]=r.y,g[$+C+2]=r.z,g[$+C+3]=0),x===!0&&(r.fromBufferAttribute(Y,k),g[$+C+4]=r.x,g[$+C+5]=r.y,g[$+C+6]=r.z,g[$+C+7]=0),_===!0&&(r.fromBufferAttribute(N,k),g[$+C+8]=r.x,g[$+C+9]=r.y,g[$+C+10]=r.z,g[$+C+11]=N.itemSize===4?r.w:1)}}c={count:d,texture:S,size:new He(A,E)},i.set(o,c),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let _=0;_<u.length;_++)v+=u[_];const x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function d2(n,e,t,i,r){let s=new WeakMap;function a(u){const f=r.render.frame,d=u.geometry,c=e.get(u,d);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return c}function o(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const p2={[xp]:"LINEAR_TONE_MAPPING",[Mp]:"REINHARD_TONE_MAPPING",[Sp]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[wp]:"AGX_TONE_MAPPING",[Ep]:"NEUTRAL_TONE_MAPPING",[yp]:"CUSTOM_TONE_MAPPING"};function m2(n,e,t,i,r,s){const a=new yn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const f=new an;f.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _t([0,2,0,0,2,0],2));const d=new Ox({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new qe(f,d),p=new Gp(-1,1,1,-1,0,1);let v=null,x=null,_=!1,h,m=null,M=[],y=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let g=0;g<M.length;g++){const S=M[g];S.setSize&&S.setSize(A,E)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;const E=a.width,g=a.height;M.length>0&&o===null&&(o=new yn(E,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(E,g,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new ba(E,g),s===!0&&(u.format=kr,u.type=Ea)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){const b=M[I];b.setSize&&b.setSize(E,g),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(A,E){if(_||A.toneMapping===lr&&M.length===0)return!1;if(m=E,E!==null){const g=E.width,S=E.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return y===!1&&A.setRenderTarget(a),h=A.toneMapping,A.toneMapping=lr,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=h,_=!0;let g=a,S=o;for(let I=0;I<M.length;I++){const b=M[I];b.enabled!==!1&&(b.render(A,S,g,E),b.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(v!==A.outputColorSpace||x!==A.toneMapping){v=A.outputColorSpace,x=A.toneMapping,d.defines={},st.getTransfer(v)===vt&&(d.defines.SRGB_TRANSFER="");const I=p2[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(m),A.render(c,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const Xx=new Sn,Yx=new ba(1,1),qx=new Nx(1),$x=new Tx,Kx=new D1,Zx=new Dx,j0=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Fa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=j0[r];if(s===void 0&&(s=new Float32Array(r),j0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function v2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function _2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function x2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function M2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;ig.set(i),n.uniformMatrix2fv(this.addr,!1,ig),Qt(t,i)}}function S2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;ng.set(i),n.uniformMatrix3fv(this.addr,!1,ng),Qt(t,i)}}function y2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;tg.set(i),n.uniformMatrix4fv(this.addr,!1,tg),Qt(t,i)}}function w2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function T2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function A2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function b2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function C2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function P2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Ec(n){return n.version===0&&(n.compareFunction=Mx,n.needsUpdate=!0),n}function L2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ec(Yx):s=Xx,t.setTexture2D(e||s,r)}function I2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Kx,r)}function D2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ec(qx):s=Zx,t.setTextureCube(e||s,r)}function N2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$x,r)}function U2(n){switch(n){case 5126:return g2;case 35664:return v2;case 35665:return _2;case 35666:return x2;case 35674:return M2;case 35675:return S2;case 35676:return y2;case 5124:case 35670:return w2;case 35667:case 35671:return E2;case 35668:case 35672:return T2;case 35669:case 35673:return A2;case 5125:return b2;case 36294:return R2;case 36295:return C2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return N2}}function F2(n,e){n.uniform1fv(this.addr,e)}function O2(n,e){const t=Fa(e,this.size,2);n.uniform2fv(this.addr,t)}function k2(n,e){const t=Fa(e,this.size,3);n.uniform3fv(this.addr,t)}function B2(n,e){const t=Fa(e,this.size,4);n.uniform4fv(this.addr,t)}function z2(n,e){const t=Fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function H2(n,e){const t=Fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G2(n,e){const t=Fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V2(n,e){n.uniform1iv(this.addr,e)}function W2(n,e){n.uniform2iv(this.addr,e)}function X2(n,e){n.uniform3iv(this.addr,e)}function Y2(n,e){n.uniform4iv(this.addr,e)}function q2(n,e){n.uniform1uiv(this.addr,e)}function $2(n,e){n.uniform2uiv(this.addr,e)}function K2(n,e){n.uniform3uiv(this.addr,e)}function Z2(n,e){n.uniform4uiv(this.addr,e)}function Q2(n,e,t){const i=this.cache,r=e.length,s=wc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ec(Yx):a=Xx;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function J2(n,e,t){const i=this.cache,r=e.length,s=wc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Kx,s[a])}function j2(n,e,t){const i=this.cache,r=e.length,s=wc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ec(qx):a=Zx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function eA(n,e,t){const i=this.cache,r=e.length,s=wc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||$x,s[a])}function tA(n){switch(n){case 5126:return F2;case 35664:return O2;case 35665:return k2;case 35666:return B2;case 35674:return z2;case 35675:return H2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return W2;case 35668:case 35672:return X2;case 35669:case 35673:return Y2;case 5125:return q2;case 36294:return $2;case 36295:return K2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return eA}}class nA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U2(t.type)}}class iA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tA(t.type)}}class rA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function rg(n,e){n.seq.push(e),n.map[e.id]=e}function sA(n,e,t){const i=n.name,r=i.length;for(wf.lastIndex=0;;){const s=wf.exec(i),a=wf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){rg(t,u===void 0?new nA(o,n,e):new iA(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new rA(o),rg(t,d)),t=d}}}class Tu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function sg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const aA=37297;let oA=0;function lA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ag=new $e;function uA(n){st._getMatrix(ag,st.workingColorSpace,n);const e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case tc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function og(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lA(n.getShaderSource(e),o)}else return s}function cA(n,e){const t=uA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fA={[xp]:"Linear",[Mp]:"Reinhard",[Sp]:"Cineon",[yc]:"ACESFilmic",[wp]:"AgX",[Ep]:"Neutral",[yp]:"Custom"};function hA(n,e){const t=fA[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new G;function dA(){st.getLuminanceCoefficients(Ql);const n=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function mA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function lo(n){return n!==""}function lg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(n){return n.replace(vA,_A)}function _A(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}const xA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(n){return n.replace(xA,MA)}function MA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const SA={[xu]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function yA(n){return SA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wA={[Wo]:"ENVMAP_MODE_REFRACTION"};function EA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TA={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Qy]:"ENVMAP_BLENDING_MIX",[Jy]:"ENVMAP_BLENDING_ADD"};function AA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":TA[n.combine]||"ENVMAP_BLENDING_NONE"}function bA(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=yA(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=EA(t),d=AA(t),c=pA(t),p=mA(s),v=r.createProgram();let x,_,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),_.length>0&&(_+=`
`)):(x=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),_=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?et.tonemapping_pars_fragment:"",t.toneMapping!==lr?hA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,cA("linearToOutputTexel",t.outputColorSpace),dA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=vd(a),a=lg(a,t),a=ug(a,t),o=vd(o),o=lg(o,t),o=ug(o,t),a=cg(a),o=cg(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=h+x+a,M=h+_+o,y=sg(r,r.VERTEX_SHADER,m),A=sg(r,r.FRAGMENT_SHADER,M);r.attachShader(v,y),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(b){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",z=r.getShaderInfoLog(y)||"",Y=r.getShaderInfoLog(A)||"",N=U.trim(),$=z.trim(),k=Y.trim();let C=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,y,A);else{const L=og(r,y,"vertex"),P=og(r,A,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+L+`
`+P)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):($===""||k==="")&&(F=!1);F&&(b.diagnostics={runnable:C,programLog:N,vertexShader:{log:$,prefix:x},fragmentShader:{log:k,prefix:_}})}r.deleteShader(y),r.deleteShader(A),g=new Tu(r,v),S=gA(r,v)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,aA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=A,this}let RA=0;class CA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new PA(e),t.set(e,i)),i}}class PA{constructor(e){this.id=RA++,this.code=e,this.usedTimes=0}}function LA(n){return n===bs||n===Ju||n===ju}function IA(n,e,t,i,r,s){const a=new Ax,o=new CA,l=new Set,u=[],f=new Map,d=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,I,b,U,z){const Y=b.fog,N=U.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,C=e.get(g.envMap||$,k),F=c[g.type];let L=i.precision;g.precision!==null&&(L=i.getMaxPrecision(g.precision),L!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));const P=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,D=P!==void 0?P.length:0;let W=0;N.morphAttributes.position!==void 0&&(W=1),N.morphAttributes.normal!==void 0&&(W=2),N.morphAttributes.color!==void 0&&(W=3);let pe,j,fe,Z;if(F){const xe=zi[F];pe=xe.vertexShader,j=xe.fragmentShader}else{pe=g.vertexShader,j=g.fragmentShader;const xe=o.getVertexShaderStage(g),je=o.getFragmentShaderStage(g);o.update(g,xe,je),fe=xe.id,Z=je.id}const te=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Ke=U.isBatchedMesh===!0,Oe=!!g.map,Ze=!!g.matcap,Ge=!!C,Xe=Ge&&C.isPMREMTexture===!0,wt=!!g.aoMap,ut=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,ht=!!g.normalMap,Jt=!!g.displacementMap,gt=!!g.emissiveMap,St=!!g.metalnessMap,xt=!!g.roughnessMap,It=g.anisotropy>0,V=g.clearcoat>0,he=g.diffuseRoughness>0,we=g.dispersion>0,Ve=g.retroreflectivity>0,ie=g.iridescence>0,Pe=g.sheen>0,ge=g.transmission>0,Le=It&&!!g.anisotropyMap,R=V&&!!g.clearcoatMap,w=V&&!!g.clearcoatNormalMap,X=V&&!!g.clearcoatRoughnessMap,se=he&&!!g.diffuseRoughnessMap,ne=ie&&!!g.iridescenceMap,me=ie&&!!g.iridescenceThicknessMap,Se=Pe&&!!g.sheenColorMap,ae=Pe&&!!g.sheenRoughnessMap,le=!!g.specularMap,_e=!!g.specularColorMap,O=!!g.specularIntensityMap,oe=ge&&!!g.transmissionMap,re=ge&&!!g.thicknessMap,ye=!!g.gradientMap,Me=!!g.alphaMap,B=g.alphaTest>0,J=!!g.alphaHash,ce=!!g.extensions;let q=lr;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(q=n.toneMapping);const de=Xe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Ne={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:pe,fragmentShader:j,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:Z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:Ke,batchingColor:Ke&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Ze,envMap:Ge,envMapMode:Ge&&C.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?de.length-1:null,envMapSize:Xe?de[0].width:null,aoMap:wt,lightMap:ut,bumpMap:Je,normalMap:ht,displacementMap:Jt,emissiveMap:gt,normalMapObjectSpace:ht&&g.normalMapType===t1,normalMapTangentSpace:ht&&g.normalMapType===Ta,packedNormalMap:ht&&g.normalMapType===Ta&&LA(g.normalMap.format),metalnessMap:St,roughnessMap:xt,anisotropy:It,anisotropyMap:Le,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:he,diffuseRoughnessMap:se,dispersion:we,retroreflection:Ve,iridescence:ie,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Pe,sheenColorMap:Se,sheenRoughnessMap:ae,specularMap:le,specularColorMap:_e,specularIntensityMap:O,transmission:ge,transmissionMap:oe,thicknessMap:re,gradientMap:ye,opaque:g.transparent===!1&&g.blending===pa&&g.alphaToCoverage===!1,alphaMap:Me,alphaTest:B,alphaHash:J,combine:g.combine,mapUv:Oe&&p(g.map.channel),aoMapUv:wt&&p(g.aoMap.channel),lightMapUv:ut&&p(g.lightMap.channel),bumpMapUv:Je&&p(g.bumpMap.channel),normalMapUv:ht&&p(g.normalMap.channel),displacementMapUv:Jt&&p(g.displacementMap.channel),emissiveMapUv:gt&&p(g.emissiveMap.channel),metalnessMapUv:St&&p(g.metalnessMap.channel),roughnessMapUv:xt&&p(g.roughnessMap.channel),anisotropyMapUv:Le&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ae&&p(g.sheenRoughnessMap.channel),specularMapUv:le&&p(g.specularMap.channel),specularColorMapUv:_e&&p(g.specularColorMap.channel),specularIntensityMapUv:O&&p(g.specularIntensityMap.channel),transmissionMapUv:oe&&p(g.transmissionMap.channel),thicknessMapUv:re&&p(g.thicknessMap.channel),alphaMapUv:Me&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||It),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Oe||Me),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&ht===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:W,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:gt&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Gi,flipSided:g.side===Gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(_(S,g),h(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function _(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function h(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function m(g){const S=c[g.type];let I;if(S){const b=zi[S];I=Ko.clone(b.uniforms)}else I=g.uniforms;return I}function M(g,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new bA(n,S,g,r),u.push(I),f.set(S,I)),I}function y(g){if(--g.usedTimes===0){const S=u.indexOf(g);u[S]=u[u.length-1],u.pop(),f.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:m,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:u,dispose:E}}function DA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function NA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,v,x,_,h){let m=n[e];return m===void 0?(m={id:c.id,object:c,geometry:p,material:v,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:_,group:h},n[e]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=v,m.materialVariant=a(c),m.groupOrder=x,m.renderOrder=c.renderOrder,m.z=_,m.group=h),e++,m}function l(c,p,v,x,_,h,m){m.reversedDepth===!0&&(_=-_);const M=o(c,p,v,x,_,h);v.transmission>0?i.push(M):v.transparent===!0?r.push(M):t.push(M)}function u(c,p,v,x,_,h){const m=o(c,p,v,x,_,h);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):t.unshift(m)}function f(c,p){t.length>1&&t.sort(c||NA),i.length>1&&i.sort(p||hg),r.length>1&&r.sort(p||hg)}function d(){for(let c=e,p=n.length;c<p;c++){const v=n[c];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:f}}function UA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new dg,n.set(i,[a])):r>=s.length?(a=new dg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function FA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ue};break;case"SpotLight":t={position:new G,direction:new G,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function OA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let kA=0;function BA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zA(n){const e=new FA,t=OA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new G);const r=new G,s=new lt,a=new lt;function o(u){let f=0,d=0,c=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,v=0,x=0,_=0,h=0,m=0,M=0,y=0,A=0,E=0,g=0,S=0,I=0,b=0;u.sort(BA);for(let z=0,Y=u.length;z<Y;z++){const N=u[z],$=N.color,k=N.intensity,C=N.distance;let F=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===bs?F=N.shadow.map.texture:F=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=$.r*k,d+=$.g*k,c+=$.b*k;else if(N.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(N.sh.coefficients[L],k);b++}else if(N.isSunLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const P=N.shadow,D=t.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[v]=D,i.sunShadowMap[v]=F;const W=P.getViewportCount();for(let pe=0;pe<W;pe++)i.sunShadowMatrix[x+pe]=P.getMatrix(pe),i.sunShadowCascade[x+pe]=P._cascadeData[pe];x+=W,v++}i.sun[p]=L,p++}else if(N.isDirectionalLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const P=N.shadow,D=t.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.directionalShadow[_]=D,i.directionalShadowMap[_]=F,i.directionalShadowMatrix[_]=N.shadow.matrix,A++}i.directional[_]=L,_++}else if(N.isSpotLight){const L=e.get(N);L.position.setFromMatrixPosition(N.matrixWorld),L.color.copy($).multiplyScalar(k),L.distance=C,L.coneCos=Math.cos(N.angle),L.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),L.decay=N.decay,i.spot[m]=L;const P=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,P.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[m]=P.matrix,N.castShadow){const D=t.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.spotShadow[m]=D,i.spotShadowMap[m]=F,g++}m++}else if(N.isRectAreaLight){const L=e.get(N);L.color.copy($).multiplyScalar(k),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=L,M++}else if(N.isPointLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),L.distance=N.distance,L.decay=N.decay,N.castShadow){const P=N.shadow,D=t.get(N);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,D.shadowCameraNear=P.camera.near,D.shadowCameraFar=P.camera.far,i.pointShadow[h]=D,i.pointShadowMap[h]=F,i.pointShadowMatrix[h]=N.shadow.matrix,E++}i.point[h]=L,h++}else if(N.isHemisphereLight){const L=e.get(N);L.skyColor.copy(N.color).multiplyScalar(k),L.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[y]=L,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=c;const U=i.hash;(U.sunLength!==p||U.directionalLength!==_||U.pointLength!==h||U.spotLength!==m||U.rectAreaLength!==M||U.hemiLength!==y||U.numSunShadows!==v||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==g||U.numSpotMaps!==S||U.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=M,i.point.length=h,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=b,U.sunLength=p,U.directionalLength=_,U.pointLength=h,U.spotLength=m,U.rectAreaLength=M,U.hemiLength=y,U.numSunShadows=v,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=g,U.numSpotMaps=S,U.numLightProbes=b,i.version=kA++)}function l(u,f){let d=0,c=0,p=0,v=0,x=0,_=0;const h=f.matrixWorldInverse;for(let m=0,M=u.length;m<M;m++){const y=u[m];if(y.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(h),d++}else if(y.isDirectionalLight){const A=i.directional[c];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),c++}else if(y.isSpotLight){const A=i.spot[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),v++}else if(y.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const A=i.hemi[_];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:i}}function pg(n){const e=new zA(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function u(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function HA(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new pg(n),e.set(r,[o])):s>=a.length?(o=new pg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const GA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VA=`uniform sampler2D shadow_pass;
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
}`,WA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],XA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],mg=new lt,Ja=new G,Ef=new G;function YA(n,e,t){let i=new $o;const r=new He,s=new He,a=new Ut,o=new iw,l=new rw,u={},f=t.maxTextureSize,d={[As]:Gn,[Gn]:As,[Gi]:Gi},c=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:GA,fragmentShader:VA}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const v=new an;v.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new qe(v,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let h=this.type;this.render=function(E,g,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===lx&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xu);const I=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ms),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=h!==this.type;Y&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=E.length;N<$;N++){const k=E[N],C=k.shadow;if(C===void 0){Ye("WebGLShadowMap:",k,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const F=C.getFrameExtents();r.multiply(F),s.copy(C.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/F.x),r.x=s.x*F.x,C.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/F.y),r.y=s.y*F.y,C.mapSize.y=s.y));const L=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=L,C.map===null||Y===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===oo){if(k.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new yn(r.x,r.y,{format:bs,type:Mn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),C.map.texture.name=k.name+".shadowMap",C.map.depthTexture=new ba(r.x,r.y,bi),C.map.depthTexture.name=k.name+".shadowMapDepth",C.map.depthTexture.format=Zr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un}else k.isPointLight?(C.map=new Vp(r.x),C.map.depthTexture=new Nx(r.x,Yi)):(C.map=new yn(r.x,r.y),C.map.depthTexture=new ba(r.x,r.y,Yi)),C.map.depthTexture.name=k.name+".shadowMap",C.map.depthTexture.format=Zr,this.type===xu?(C.map.depthTexture.compareFunction=L?xx:_x,C.map.depthTexture.minFilter=kn,C.map.depthTexture.magFilter=kn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==r.x||C.map.height!==r.y)&&C.map.setSize(r.x,r.y);const P=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();k.isPointLight!==!0&&C.updateMatrices(k,S);const D=C.camera.layers.mask&4294967294?C.camera.layers:S.layers;for(let W=0;W<P;W++){const pe=C.getCamera(W);if(k.isPointLight){const j=C.camera,fe=C.matrix,Z=k.distance||j.far;Z!==j.far&&(j.far=Z,j.updateProjectionMatrix()),Ja.setFromMatrixPosition(k.matrixWorld),j.position.copy(Ja),Ef.copy(j.position),Ef.add(WA[W]),j.up.copy(XA[W]),j.lookAt(Ef),j.updateMatrixWorld(),fe.makeTranslation(-Ja.x,-Ja.y,-Ja.z),mg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),C._frustum.setFromProjectionMatrix(mg,j.coordinateSystem,j.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,W),n.clear();else{W===0&&(n.setRenderTarget(C.map),n.clear());const j=C.getViewport(W);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),z.viewport(a)}i=C.getFrustum(W),y(g,S,pe,k,D,this.type)}C.isPointLightShadow!==!0&&this.type===oo&&m(C,S),C.needsUpdate=!1}h=this.type,_.needsUpdate=!1,n.setRenderTarget(I,b,U)};function m(E,g){const S=e.update(x);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(r.x,r.y,{format:bs,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(g,null,S,c,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(g,null,S,p,x,null)}function M(E,g,S,I){let b=null;const U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)b=U;else if(b=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=b.uuid,Y=g.uuid;let N=u[z];N===void 0&&(N={},u[z]=N);let $=N[Y];$===void 0&&($=b.clone(),N[Y]=$,g.addEventListener("dispose",A)),b=$}if(b.visible=g.visible,b.wireframe=g.wireframe,I===oo?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:d[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=n.properties.get(b);z.light=S}return b}function y(E,g,S,I,b,U){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===oo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const N=e.update(E),$=E.material;if(Array.isArray($)){const k=N.groups;for(let C=0,F=k.length;C<F;C++){const L=k[C],P=$[L.materialIndex];if(P&&P.visible){const D=M(E,P,I,U);E.onBeforeShadow(n,E,g,S,N,D,L),n.renderBufferDirect(S,null,N,D,E,L),E.onAfterShadow(n,E,g,S,N,D,L)}}}else if($.visible){const k=M(E,$,I,U);E.onBeforeShadow(n,E,g,S,N,k,null),n.renderBufferDirect(S,null,N,k,E,null),E.onAfterShadow(n,E,g,S,N,k,null)}}const Y=E.children;for(let N=0,$=Y.length;N<$;N++)y(Y[N],g,S,I,b,U)}function A(E){E.target.removeEventListener("dispose",A);for(const S in u){const I=u[S],b=E.target.uuid;b in I&&(I[b].dispose(),delete I[b])}}}function qA(n,e){function t(){let O=!1;const oe=new Ut;let re=null;const ye=new Ut(0,0,0,0);return{setMask:function(Me){re!==Me&&!O&&(n.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){O=Me},setClear:function(Me,B,J,ce,q){q===!0&&(Me*=ce,B*=ce,J*=ce),oe.set(Me,B,J,ce),ye.equals(oe)===!1&&(n.clearColor(Me,B,J,ce),ye.copy(oe))},reset:function(){O=!1,re=null,ye.set(-1,0,0,0)}}}function i(){let O=!1,oe=!1,re=null,ye=null,Me=null;return{setReversed:function(B){if(oe!==B){const J=e.get("EXT_clip_control");B?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),oe=B;const ce=Me;Me=null,this.setClear(ce)}},getReversed:function(){return oe},setTest:function(B){B?ue(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(B){re!==B&&!O&&(n.depthMask(B),re=B)},setFunc:function(B){if(oe&&(B=h1[B]),ye!==B){switch(B){case Lh:n.depthFunc(n.NEVER);break;case Ih:n.depthFunc(n.ALWAYS);break;case Dh:n.depthFunc(n.LESS);break;case Vo:n.depthFunc(n.LEQUAL);break;case Nh:n.depthFunc(n.EQUAL);break;case Uh:n.depthFunc(n.GEQUAL);break;case Fh:n.depthFunc(n.GREATER);break;case Oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=B}},setLocked:function(B){O=B},setClear:function(B){Me!==B&&(Me=B,oe&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,re=null,ye=null,Me=null,oe=!1}}}function r(){let O=!1,oe=null,re=null,ye=null,Me=null,B=null,J=null,ce=null,q=null;return{setTest:function(de){O||(de?ue(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(de){oe!==de&&!O&&(n.stencilMask(de),oe=de)},setFunc:function(de,Ne,xe){(re!==de||ye!==Ne||Me!==xe)&&(n.stencilFunc(de,Ne,xe),re=de,ye=Ne,Me=xe)},setOp:function(de,Ne,xe){(B!==de||J!==Ne||ce!==xe)&&(n.stencilOp(de,Ne,xe),B=de,J=Ne,ce=xe)},setLocked:function(de){O=de},setClear:function(de){q!==de&&(n.clearStencil(de),q=de)},reset:function(){O=!1,oe=null,re=null,ye=null,Me=null,B=null,J=null,ce=null,q=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let f={},d={},c={},p=new WeakMap,v=[],x=null,_=!1,h=null,m=null,M=null,y=null,A=null,E=null,g=null,S=new Ue(0,0,0),I=0,b=!1,U=null,z=null,Y=null,N=null,$=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,F=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),C=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),C=F>=2);let P=null,D={};const W=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),j=new Ut().fromArray(W),fe=new Ut().fromArray(pe);function Z(O,oe,re,ye){const Me=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<re;J++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(oe+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return B}const te={};te[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Vo),Je(!1),ht(p0),ue(n.CULL_FACE),wt(Ms);function ue(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function Ie(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function Ke(O,oe){return c[O]!==oe?(n.bindFramebuffer(O,oe),c[O]=oe,O===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=oe),O===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Oe(O,oe){let re=v,ye=!1;if(O){re=p.get(oe),re===void 0&&(re=[],p.set(oe,re));const Me=O.textures;if(re.length!==Me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let B=0,J=Me.length;B<J;B++)re[B]=n.COLOR_ATTACHMENT0+B;re.length=Me.length,ye=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ye=!0);ye&&n.drawBuffers(re)}function Ze(O){return x!==O?(n.useProgram(O),x=O,!0):!1}const Ge={[Ys]:n.FUNC_ADD,[Ny]:n.FUNC_SUBTRACT,[Uy]:n.FUNC_REVERSE_SUBTRACT};Ge[Fy]=n.MIN,Ge[Oy]=n.MAX;const Xe={[ky]:n.ZERO,[By]:n.ONE,[zy]:n.SRC_COLOR,[ux]:n.SRC_ALPHA,[Yy]:n.SRC_ALPHA_SATURATE,[Wy]:n.DST_COLOR,[Gy]:n.DST_ALPHA,[Hy]:n.ONE_MINUS_SRC_COLOR,[cx]:n.ONE_MINUS_SRC_ALPHA,[Xy]:n.ONE_MINUS_DST_COLOR,[Vy]:n.ONE_MINUS_DST_ALPHA,[qy]:n.CONSTANT_COLOR,[$y]:n.ONE_MINUS_CONSTANT_COLOR,[Ky]:n.CONSTANT_ALPHA,[Zy]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(O,oe,re,ye,Me,B,J,ce,q,de){if(O===Ms){_===!0&&(Ie(n.BLEND),_=!1);return}if(_===!1&&(ue(n.BLEND),_=!0),O!==Dy){if(O!==h||de!==b){if((m!==Ys||A!==Ys)&&(n.blendEquation(n.FUNC_ADD),m=Ys,A=Ys),de)switch(O){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFunc(n.ONE,n.ONE);break;case m0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case g0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case m0:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}M=null,y=null,E=null,g=null,S.set(0,0,0),I=0,h=O,b=de}return}Me=Me||oe,B=B||re,J=J||ye,(oe!==m||Me!==A)&&(n.blendEquationSeparate(Ge[oe],Ge[Me]),m=oe,A=Me),(re!==M||ye!==y||B!==E||J!==g)&&(n.blendFuncSeparate(Xe[re],Xe[ye],Xe[B],Xe[J]),M=re,y=ye,E=B,g=J),(ce.equals(S)===!1||q!==I)&&(n.blendColor(ce.r,ce.g,ce.b,q),S.copy(ce),I=q),h=O,b=!1}function ut(O,oe){O.side===Gi?Ie(n.CULL_FACE):ue(n.CULL_FACE);let re=O.side===Gn;oe&&(re=!re),Je(re),O.blending===pa&&O.transparent===!1?wt(Ms):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const ye=O.stencilWrite;o.setTest(ye),ye&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(O){U!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),U=O)}function ht(O){O!==Ly?(ue(n.CULL_FACE),O!==z&&(O===p0?n.cullFace(n.BACK):O===Iy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),z=O}function Jt(O){O!==Y&&(C&&n.lineWidth(O),Y=O)}function gt(O,oe,re){O?(ue(n.POLYGON_OFFSET_FILL),(N!==oe||$!==re)&&(N=oe,$=re,a.getReversed()&&(oe=-oe,re=-re),n.polygonOffset(oe,re))):Ie(n.POLYGON_OFFSET_FILL)}function St(O){O?ue(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function xt(O){O===void 0&&(O=n.TEXTURE0+k-1),P!==O&&(n.activeTexture(O),P=O)}function It(O,oe,re){re===void 0&&(P===null?re=n.TEXTURE0+k-1:re=P);let ye=D[re];ye===void 0&&(ye={type:void 0,texture:void 0},D[re]=ye),(ye.type!==O||ye.texture!==oe)&&(P!==re&&(n.activeTexture(re),P=re),n.bindTexture(O,oe||te[O]),ye.type=O,ye.texture=oe)}function V(){const O=D[P];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ve(){try{n.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ie(){try{n.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Le(){try{n.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function R(){try{n.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function w(){try{n.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function X(){try{n.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function se(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function ne(O,oe){d[O]!==oe&&(n.pixelStorei(O,oe),d[O]=oe)}function me(O){j.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function Se(O){fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function ae(O,oe){let re=u.get(oe);re===void 0&&(re=new WeakMap,u.set(oe,re));let ye=re.get(O);ye===void 0&&(ye=n.getUniformBlockIndex(oe,O.name),n.uniformBlockBinding(oe,ye,ye),re.set(O,ye))}function le(O,oe,re){const Me=u.get(oe).get(O);l[Me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,re),l[Me]=re)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},P=null,D={},c={},l={},p=new WeakMap,v=[],x=null,_=!1,h=null,m=null,M=null,y=null,A=null,E=null,g=null,S=new Ue(0,0,0),I=0,b=!1,U=null,z=null,Y=null,N=null,$=null,j.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Ie,bindFramebuffer:Ke,drawBuffers:Oe,useProgram:Ze,setBlending:wt,setMaterial:ut,setFlipSided:Je,setCullFace:ht,setLineWidth:Jt,setPolygonOffset:gt,setScissorTest:St,activeTexture:xt,bindTexture:It,unbindTexture:V,compressedTexImage2D:he,compressedTexImage3D:we,texImage2D:w,texImage3D:X,pixelStorei:ne,getParameter:se,updateUBOMapping:ae,uniformBlockBinding:le,texStorage2D:Le,texStorage3D:R,texSubImage2D:Ve,texSubImage3D:ie,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ge,scissor:me,viewport:Se,reset:_e}}function $A(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,f=new WeakMap,d=new Set;let c;const p=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,w){return _?new OffscreenCanvas(R,w):nc("canvas")}function m(R,w,X){let se=1;const ne=Le(R);if((ne.width>X||ne.height>X)&&(se=X/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const me=Math.floor(se*ne.width),Se=Math.floor(se*ne.height);c===void 0&&(c=h(me,Se));const ae=w?h(me,Se):c;return ae.width=me,ae.height=Se,ae.getContext("2d").drawImage(R,0,0,me,Se),Ye("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+Se+")."),ae}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,w,X,se,ne,me=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;se&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=w;if(w===n.RED&&(X===n.FLOAT&&(ae=n.R32F),X===n.HALF_FLOAT&&(ae=n.R16F),X===n.UNSIGNED_BYTE&&(ae=n.R8),X===n.UNSIGNED_SHORT&&Se&&(ae=Se.R16_EXT),X===n.SHORT&&Se&&(ae=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.R8UI),X===n.UNSIGNED_SHORT&&(ae=n.R16UI),X===n.UNSIGNED_INT&&(ae=n.R32UI),X===n.BYTE&&(ae=n.R8I),X===n.SHORT&&(ae=n.R16I),X===n.INT&&(ae=n.R32I)),w===n.RG&&(X===n.FLOAT&&(ae=n.RG32F),X===n.HALF_FLOAT&&(ae=n.RG16F),X===n.UNSIGNED_BYTE&&(ae=n.RG8),X===n.UNSIGNED_SHORT&&Se&&(ae=Se.RG16_EXT),X===n.SHORT&&Se&&(ae=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RG8UI),X===n.UNSIGNED_SHORT&&(ae=n.RG16UI),X===n.UNSIGNED_INT&&(ae=n.RG32UI),X===n.BYTE&&(ae=n.RG8I),X===n.SHORT&&(ae=n.RG16I),X===n.INT&&(ae=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),X===n.UNSIGNED_INT&&(ae=n.RGB32UI),X===n.BYTE&&(ae=n.RGB8I),X===n.SHORT&&(ae=n.RGB16I),X===n.INT&&(ae=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),X===n.UNSIGNED_INT&&(ae=n.RGBA32UI),X===n.BYTE&&(ae=n.RGBA8I),X===n.SHORT&&(ae=n.RGBA16I),X===n.INT&&(ae=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&Se&&(ae=Se.RGB16_EXT),X===n.SHORT&&Se&&(ae=Se.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),w===n.RGBA){const le=me?tc:st.getTransfer(ne);X===n.FLOAT&&(ae=n.RGBA32F),X===n.HALF_FLOAT&&(ae=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ae=le===vt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Se&&(ae=Se.RGBA16_EXT),X===n.SHORT&&Se&&(ae=Se.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(R,w){let X;return R?w===null||w===Yi||w===Ea?X=n.DEPTH24_STENCIL8:w===bi?X=n.DEPTH32F_STENCIL8:w===Yo&&(X=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Ea?X=n.DEPTH_COMPONENT24:w===bi?X=n.DEPTH_COMPONENT32F:w===Yo&&(X=n.DEPTH_COMPONENT16),X}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){const w=new WeakRef(R);i.get(R).__ref=w,v.add(w),x.register(R,w,w)}function b(R){const w=i.get(R).__ref;w!==void 0&&(v.delete(w),x.unregister(w))}function U(R){Y(R.target)}function z(R){N(R.target)}function Y(R){R.removeEventListener("dispose",U),b(R),k(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",z),b(R),F(R)}function $(){for(const R of v){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):Y(w))}v.clear(),d.clear()}function k(R){const w=i.get(R);if(w.__webglInit===void 0)return;const X=R.source,se=p.get(X);if(se){const ne=se[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&C(R),Object.keys(se).length===0&&p.delete(X)}i.remove(R)}function C(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const X=R.source,se=p.get(X);delete se[w.__cacheKey],a.memory.textures--}function F(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&Y(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let me=0;me<w.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=R.textures;for(let ne=0,me=se.length;ne<me;ne++){const Se=i.get(se[ne]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(R)}let L=0;function P(){L=0}function D(){return L}function W(R){L=R}function pe(){const R=L;return R>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function j(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function fe(R,w){const X=i.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const se=R.image;if(se===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(X,R,w);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function Z(R,w){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ut(X,R,w);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function te(R,w){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ut(X,R,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function ue(R,w){const X=i.get(R);if(R.version>0&&X.__version!==R.version){Je(X,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}const Ie={[Xo]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[kh]:n.MIRRORED_REPEAT},Ke={[un]:n.NEAREST,[jy]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[jc]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},Oe={[i1]:n.NEVER,[Mx]:n.ALWAYS,[r1]:n.LESS,[_x]:n.LEQUAL,[s1]:n.EQUAL,[xx]:n.GEQUAL,[a1]:n.GREATER,[o1]:n.NOTEQUAL};function Ze(R,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===jc||w.magFilter===bl||w.magFilter===Or||w.minFilter===kn||w.minFilter===jc||w.minFilter===bl||w.minFilter===Or)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ie[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ie[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ie[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ke[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ke[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==bl&&w.minFilter!==Or||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",U),I(w));const se=w.source;let ne=p.get(se);ne===void 0&&(ne={},p.set(se,ne));const me=j(w);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[me].usedTimes++;const Se=ne[R.__cacheKey];Se!==void 0&&(ne[R.__cacheKey].usedTimes--,Se.usedTimes===0&&C(w)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return X}function Xe(R,w,X){return Math.floor(Math.floor(R/X)/w)}function wt(R,w,X,se){const me=R.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,se,w.data);else{me.sort((O,oe)=>O.start-oe.start);let Se=0;for(let O=1;O<me.length;O++){const oe=me[Se],re=me[O],ye=oe.start+oe.count,Me=Xe(re.start,w.width,4),B=Xe(oe.start,w.width,4);re.start<=ye+1&&Me===B&&Xe(re.start+re.count-1,w.width,4)===Me?oe.count=Math.max(oe.count,re.start+re.count-oe.start):(++Se,me[Se]=re)}me.length=Se+1;const ae=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let O=0,oe=me.length;O<oe;O++){const re=me[O],ye=Math.floor(re.start/4),Me=Math.ceil(re.count/4),B=ye%w.width,J=Math.floor(ye/w.width),ce=Me,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,B,J,ce,q,X,se,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function ut(R,w,X){let se=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=n.TEXTURE_3D);const ne=Ge(R,w),me=w.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+X);const Se=i.get(me);if(me.version!==Se.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const q=st.getPrimaries(st.workingColorSpace),de=w.colorSpace===Dr?null:st.getPrimaries(w.colorSpace),Ne=w.colorSpace===Dr||q===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=m(w.image,!1,r.maxTextureSize);le=ge(w,le);const _e=s.convert(w.format,w.colorSpace),O=s.convert(w.type);let oe=E(w.internalFormat,_e,O,w.normalized,w.colorSpace,w.isVideoTexture);Ze(se,w);let re;const ye=w.mipmaps,Me=w.isVideoTexture!==!0,B=Se.__version===void 0||ne===!0,J=me.dataReady,ce=S(w,le);if(w.isDepthTexture)oe=g(w.format===kr,w.type),B&&(Me?t.texStorage2D(n.TEXTURE_2D,1,oe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,_e,O,null));else if(w.isDataTexture)if(ye.length>0){Me&&B&&t.texStorage2D(n.TEXTURE_2D,ce,oe,ye[0].width,ye[0].height);for(let q=0,de=ye.length;q<de;q++)re=ye[q],Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,re.width,re.height,_e,O,re.data):t.texImage2D(n.TEXTURE_2D,q,oe,re.width,re.height,0,_e,O,re.data);w.generateMipmaps=!1}else Me?(B&&t.texStorage2D(n.TEXTURE_2D,ce,oe,le.width,le.height),J&&wt(w,le,_e,O)):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,_e,O,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,oe,ye[0].width,ye[0].height,le.depth);for(let q=0,de=ye.length;q<de;q++)if(re=ye[q],w.format!==Vi)if(_e!==null)if(Me){if(J)if(w.layerUpdates.size>0){const Ne=$0(re.width,re.height,w.format,w.type);for(const xe of w.layerUpdates){const je=re.data.subarray(xe*Ne/re.data.BYTES_PER_ELEMENT,(xe+1)*Ne/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,xe,re.width,re.height,1,_e,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,re.width,re.height,le.depth,_e,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,oe,re.width,re.height,le.depth,0,re.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,re.width,re.height,le.depth,_e,O,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,oe,re.width,re.height,le.depth,0,_e,O,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&B&&t.texStorage2D(n.TEXTURE_2D,ce,oe,ye[0].width,ye[0].height);for(let q=0,de=ye.length;q<de;q++)re=ye[q],w.format!==Vi?_e!==null?Me?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,re.width,re.height,_e,re.data):t.compressedTexImage2D(n.TEXTURE_2D,q,oe,re.width,re.height,0,re.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,re.width,re.height,_e,O,re.data):t.texImage2D(n.TEXTURE_2D,q,oe,re.width,re.height,0,_e,O,re.data)}else if(w.isDataArrayTexture)if(Me){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,oe,le.width,le.height,le.depth),J)if(w.layerUpdates.size>0){const q=$0(le.width,le.height,w.format,w.type);for(const de of w.layerUpdates){const Ne=le.data.subarray(de*q/le.data.BYTES_PER_ELEMENT,(de+1)*q/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,le.width,le.height,1,_e,O,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,O,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,le.width,le.height,le.depth,0,_e,O,le.data);else if(w.isData3DTexture)Me?(B&&t.texStorage3D(n.TEXTURE_3D,ce,oe,le.width,le.height,le.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,O,le.data)):t.texImage3D(n.TEXTURE_3D,0,oe,le.width,le.height,le.depth,0,_e,O,le.data);else if(w.isFramebufferTexture){if(B)if(Me)t.texStorage2D(n.TEXTURE_2D,ce,oe,le.width,le.height);else{let q=le.width,de=le.height;for(let Ne=0;Ne<ce;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,oe,q,de,0,_e,O,null),q>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),le.parentNode!==q){q.appendChild(le),d.add(w),q.onpaint=de=>{const Ne=de.changedElements;for(const xe of d)Ne.includes(xe.image)&&(xe.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const Ne=n.RGBA,xe=n.RGBA,je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,xe,je,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Me&&B){const q=Le(ye[0]);t.texStorage2D(n.TEXTURE_2D,ce,oe,q.width,q.height)}for(let q=0,de=ye.length;q<de;q++)re=ye[q],Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,_e,O,re):t.texImage2D(n.TEXTURE_2D,q,oe,_e,O,re);w.generateMipmaps=!1}else if(Me){if(B){const q=Le(le);t.texStorage2D(n.TEXTURE_2D,ce,oe,q.width,q.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,O,le)}else t.texImage2D(n.TEXTURE_2D,0,oe,_e,O,le);M(w)&&w.mipmapsAutoUpdate===!0&&y(se),Se.__version=me.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Je(R,w,X){if(w.image.length!==6)return;const se=Ge(R,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);const me=i.get(ne);if(ne.version!==me.__version||se===!0){t.activeTexture(n.TEXTURE0+X);const Se=st.getPrimaries(st.workingColorSpace),ae=w.colorSpace===Dr?null:st.getPrimaries(w.colorSpace),le=w.colorSpace===Dr||Se===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const _e=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,oe=[];for(let xe=0;xe<6;xe++)!_e&&!O?oe[xe]=m(w.image[xe],!0,r.maxCubemapSize):oe[xe]=O?w.image[xe].image:w.image[xe],oe[xe]=ge(w,oe[xe]);const re=oe[0],ye=s.convert(w.format,w.colorSpace),Me=s.convert(w.type);let B=E(w.internalFormat,ye,Me,w.normalized,w.colorSpace);const J=w.isVideoTexture!==!0,ce=me.__version===void 0||se===!0,q=ne.dataReady;let de=S(w,re);Ze(n.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(B=g(w.format===kr,w.type),ce)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,re.width,re.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,B,re.width,re.height,0,ye,Me,null)}else if(_e){J&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,B,re.width,re.height);for(let xe=0;xe<6;xe++){Ne=oe[xe].mipmaps;for(let je=0;je<Ne.length;je++){const Et=Ne[je];w.format!==Vi?ye!==null?J?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Et.width,Et.height,ye,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,B,Et.width,Et.height,0,Et.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Et.width,Et.height,ye,Me,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,B,Et.width,Et.height,0,ye,Me,Et.data)}}}else{if(Ne=w.mipmaps,J&&ce){Ne.length>0&&de++;const xe=Le(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,B,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(O){J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,oe[xe].width,oe[xe].height,ye,Me,oe[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,B,oe[xe].width,oe[xe].height,0,ye,Me,oe[xe].data);for(let je=0;je<Ne.length;je++){const Pt=Ne[je].image[xe].image;J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,Pt.width,Pt.height,ye,Me,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,B,Pt.width,Pt.height,0,ye,Me,Pt.data)}}else{J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ye,Me,oe[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,B,ye,Me,oe[xe]);for(let je=0;je<Ne.length;je++){const Et=Ne[je];J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,ye,Me,Et.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,B,ye,Me,Et.image[xe])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),me.__version=ne.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ht(R,w,X,se,ne,me){const Se=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),le=E(X.internalFormat,Se,ae,X.normalized,X.colorSpace),_e=i.get(w),O=i.get(X);if(O.__renderTarget=w,!_e.__hasExternalTextures){const oe=Math.max(1,w.width>>me),re=Math.max(1,w.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,le,oe,re,w.depth,0,Se,ae,null):t.texImage2D(ne,me,le,oe,re,0,Se,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,O.__webglTexture,0,Ve(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,O.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(R,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const se=w.depthTexture,ne=se&&se.isDepthTexture?se.type:null,me=g(w.stencilBuffer,ne),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(w),me,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(w),me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,R)}else{const se=w.textures;for(let ne=0;ne<se.length;ne++){const me=se[ne],Se=s.convert(me.format,me.colorSpace),ae=s.convert(me.type),le=E(me.internalFormat,Se,ae,me.normalized,me.colorSpace);ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(w),le,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(R,w,X){const se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(w.depthTexture);ne.__renderTarget=w;const me=se?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),se?ue(w.depthTexture,0):fe(w.depthTexture,0);const Se=ne.__webglTexture,ae=Ve(w),le=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,_e=w.depthTexture.format===kr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zr)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,le,Se,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,_e,le,Se,0);else if(w.depthTexture.format===kr)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,le,Se,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,_e,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(R){const w=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const se=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){const ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=se}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)gt(w.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?gt(w.__webglFramebuffer[0],R,0):gt(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=n.createRenderbuffer(),Jt(w.__webglDepthbuffer[se],R,!1);else{const ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Jt(w.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(R,w,X){const se=i.get(R);w!==void 0&&ht(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&St(R)}function It(R){const w=R.texture,X=i.get(R),se=i.get(w);R.addEventListener("dispose",z),I(R);const ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=w.version,a.memory.textures++),me){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let le=0;le<w.mipmaps.length;le++)X.__webglFramebuffer[ae][le]=n.createFramebuffer()}else X.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)X.__webglFramebuffer[ae]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ae=0,le=ne.length;ae<le;ae++){const _e=i.get(ne[ae]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ie(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){const le=ne[ae];X.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);const _e=s.convert(le.format,le.colorSpace),O=s.convert(le.type),oe=E(le.internalFormat,_e,O,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),re=Ve(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,oe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ht(X.__webglFramebuffer[ae][le],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else ht(X.__webglFramebuffer[ae],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);M(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ae=0,le=ne.length;ae<le;ae++){const _e=ne[ae],O=i.get(_e);let oe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,O.__webglTexture),Ze(oe,_e),ht(X.__webglFramebuffer,R,_e,n.COLOR_ATTACHMENT0+ae,oe,0),M(_e)&&y(oe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,se.__webglTexture),Ze(ae,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ht(X.__webglFramebuffer[le],R,w,n.COLOR_ATTACHMENT0,ae,le);else ht(X.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ae,0);M(w)?y(ae):w.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&St(R)}function V(R){const w=R.textures;for(let X=0,se=w.length;X<se;X++){const ne=w[X];if(M(ne)&&ne.mipmapsAutoUpdate===!0){const me=A(R),Se=i.get(ne).__webglTexture;t.bindTexture(me,Se),y(me),t.unbindTexture()}}}const he=[];function we(R){if(R.samples>0){if(ie(R)===!1){const w=R.textures,X=R.width,se=R.height;let ne=n.COLOR_BUFFER_BIT;const me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(R),ae=w.length>1;if(ae)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const O=i.get(w[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,ne,n.NEAREST),l===!0&&(he.length=0,he.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&he.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const O=i.get(w[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ve(R){return Math.min(r.maxSamples,R.samples)}function ie(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(R){const w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function ge(R,w){const X=R.colorSpace,se=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ec&&X!==Dr&&(st.getTransfer(X)===vt?(se!==Vi||ne!==Zn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",X)),w}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=P,this.getTextureUnits=D,this.setTextureUnits=W,this.setTexture2D=fe,this.setTexture2DArray=Z,this.setTexture3D=te,this.setTextureCube=ue,this.rebindTextures=xt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ie,this.dispose=$}function KA(n,e){function t(i,r=Dr){let s;const a=st.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Ap)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===px)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hx)return n.BYTE;if(i===dx)return n.SHORT;if(i===Yo)return n.UNSIGNED_SHORT;if(i===Tp)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===gx)return n.ALPHA;if(i===vx)return n.RGB;if(i===Vi)return n.RGBA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===Rp)return n.RED;if(i===Cp)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===Pp)return n.RG_INTEGER;if(i===Lp)return n.RGBA_INTEGER;if(i===Mu||i===Su||i===yu||i===wu)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bh||i===zh||i===Hh||i===Gh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===Wh||i===Xh||i===Yh||i===qh||i===Ju||i===$h)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vh||i===Wh)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yh)return s.COMPRESSED_R11_EAC;if(i===qh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ju)return s.COMPRESSED_RG11_EAC;if(i===$h)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===ad||i===od||i===ld)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ed)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===td)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===id)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===od)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ld)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ud||i===cd||i===fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ud)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hd||i===dd||i===ju||i===pd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===hd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ZA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QA=`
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

}`;class JA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ux(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new rn({vertexShader:ZA,fragmentShader:QA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jA extends Ps{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,d=null,c=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",_=new JA,h={},m=t.getContextAttributes();let M=null,y=null;const A=[],E=[],g=new He;let S=null,I=null;const b=new Fn;b.viewport=new Ut;const U=new Fn;U.viewport=new Ut;const z=[b,U],Y=new uw;let N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=A[j];return fe===void 0&&(fe=new of,A[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=A[j];return fe===void 0&&(fe=new of,A[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=A[j];return fe===void 0&&(fe=new of,A[j]=fe),fe.getHandSpace()};function k(j){const fe=E.indexOf(j.inputSource);if(fe===-1)return;const Z=A[fe];Z!==void 0&&(Z.update(j.inputSource,j.frame,u||a),Z.dispatchEvent({type:j.type,data:j.inputSource}))}function C(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",F);for(let j=0;j<A.length;j++){const fe=E[j];fe!==null&&(E[j]=null,A[j].disconnect(fe))}N=null,$=null,_.reset();for(const j in h)delete h[j];if(e.setRenderTarget(M),p=null,c=null,d=null,r=null,y=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),I!==null){const j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",C),r.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,te=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?kr:Zr,te=m.stencil?Ea:Yi);const Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(Ie),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new yn(c.textureWidth,c.textureHeight,{format:Vi,type:Zn,depthTexture:new ba(c.textureWidth,c.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yn(p.framebufferWidth,p.framebufferHeight,{format:Vi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(j){for(let fe=0;fe<j.removed.length;fe++){const Z=j.removed[fe],te=E.indexOf(Z);te>=0&&(E[te]=null,A[te].disconnect(Z))}for(let fe=0;fe<j.added.length;fe++){const Z=j.added[fe];let te=E.indexOf(Z);if(te===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=E.length){E.push(Z),te=Ie;break}else if(E[Ie]===null){E[Ie]=Z,te=Ie;break}if(te===-1)break}const ue=A[te];ue&&ue.connect(Z)}}function L(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let fe=j.near,Z=j.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),Y.near=U.near=b.near=fe,Y.far=U.far=b.far=Z,(N!==Y.near||$!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,$=Y.far),Y.layers.mask=j.layers.mask|6,b.layers.mask=Y.layers.mask&-5,U.layers.mask=Y.layers.mask&-3;const te=j.parent,ue=Y.cameras;L(Y,te);for(let Ie=0;Ie<ue.length;Ie++)L(ue[Ie],te);Y.projectionMatrix.copy(b.projectionMatrix),Y.projectionMatrixInverse.copy(b.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),P(j,Y,te)};function P(j,fe,Z){Z===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(Z.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Aa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(j){l=j,c!==null&&(c.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Y)},this.getCameraTexture=function(j){return h[j]};let D=null;function W(j,fe){if(f=fe.getViewerPose(u||a),v=fe,f!==null){const Z=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let te=!1;Z.length!==Y.cameras.length&&(Y.cameras.length=0,te=!0);for(let Oe=0;Oe<Z.length;Oe++){const Ze=Z[Oe];let Ge=null;if(p!==null)Ge=p.getViewport(Ze);else{const wt=d.getViewSubImage(c,Ze);Ge=wt.viewport,Oe===0&&(e.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(y))}let Xe=z[Oe];Xe===void 0&&(Xe=new Fn,Xe.layers.enable(Oe),Xe.viewport=new Ut,z[Oe]=Xe),Xe.matrix.fromArray(Ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Oe===0&&(Y.matrix.copy(Xe.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),te===!0&&Y.cameras.push(Xe)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Oe=d.getDepthInformation(Z[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(Oe,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Oe=0;Oe<Z.length;Oe++){const Ze=Z[Oe].camera;if(Ze){let Ge=h[Ze];Ge||(Ge=new Ux,h[Ze]=Ge);const Xe=d.getCameraImage(Ze);Ge.sourceTexture=Xe}}}}for(let Z=0;Z<A.length;Z++){const te=E[Z],ue=A[Z];te!==null&&ue!==void 0&&ue.update(te,fe,u||a)}D&&D(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),v=null}const pe=new Hx;pe.setAnimationLoop(W),this.setAnimationLoop=function(j){D=j},this.dispose=function(){}}}const eb=new lt,Qx=new $e;Qx.set(-1,0,0,0,1,0,0,0,1);function tb(n,e){function t(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,Fx(n)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function r(_,h,m,M,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(_,h):h.isMeshLambertMaterial?(s(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(_,h),d(_,h)):h.isMeshPhongMaterial?(s(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(_,h),c(_,h),h.isMeshPhysicalMaterial&&p(_,h,y)):h.isMeshMatcapMaterial?(s(_,h),v(_,h)):h.isMeshDepthMaterial?s(_,h):h.isMeshDistanceMaterial?(s(_,h),x(_,h)):h.isMeshNormalMaterial?s(_,h):h.isLineBasicMaterial?(a(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,m,M):h.isSpriteMaterial?u(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,t(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===Gn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,t(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===Gn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,t(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,t(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const m=e.get(h),M=m.envMap,y=m.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Qx),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,_.aoMapTransform))}function a(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,m,M){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*m,_.scale.value=M*.5,h.map&&(_.map.value=h.map,t(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function u(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function d(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function c(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function p(_,h,m){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,h){h.matcap&&(_.matcap.value=h.matcap)}function x(_,h){const m=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nb(n,e,t,i){let r={},s={};function a(m,M){const y=M.program;i.uniformBlockBinding(m,y,r[m.id])}function o(m,M){let y=r[m.id];y===void 0&&(v(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",_));const A=M.program;i.updateUBOMapping(m,A);const E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){const M=n.createBuffer(),y=m.__size,A=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(m){const M=r[m.id],y=m.uniforms,A=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,g=y.length;E<g;E++){const S=y[E];if(Array.isArray(S))for(let I=0,b=S.length;I<b;I++)f(S[I],E,I,A);else f(S,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(m,M,y,A){if(c(m,M,y,A)===!0){const E=m.__offset,g=m.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){const b=g[I],U=x(b,!0);d(b,m.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function d(m,M,y){typeof m=="number"||typeof m=="boolean"?M[y]=m:m.isMatrix3?(M[y]=m.elements[0],M[y+1]=m.elements[1],M[y+2]=m.elements[2],M[y+3]=0,M[y+4]=m.elements[3],M[y+5]=m.elements[4],M[y+6]=m.elements[5],M[y+7]=0,M[y+8]=m.elements[6],M[y+9]=m.elements[7],M[y+10]=m.elements[8],M[y+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-y),y):m.toArray(M,y)}function c(m,M,y,A){const E=m.value,g=M+"_"+y;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);const S=A[g];let I=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(I=!0);return I}return p(E,A,g)}function p(m,M,y){if(M[y]===void 0)return typeof m=="number"||typeof m=="boolean"?M[y]=m:ArrayBuffer.isView(m)?M[y]=m.slice():M[y]=m.clone(),!0;{const A=M[y];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return M[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function v(m){const M=m.uniforms;let y=0;const A=16;for(let g=0,S=M.length;g<S;g++){const I=Array.isArray(M[g])?M[g]:[M[g]];for(let b=0,U=I.length;b<U;b++){const z=I[b],Y=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(M[g])||Array.isArray(z.value);let $=y;for(let C=0,F=Y.length;C<F;C++){const L=Y[C],P=x(L,N),D=y%A,W=D%P.boundary,pe=D+W;y+=W,pe!==0&&A-pe<P.storage&&(y+=A-pe),C===0&&($=y),y+=P.storage}const k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((y-$)/Float32Array.BYTES_PER_ELEMENT),z.__offset=$}}const E=y%A;return E>0&&(y+=A-E),m.__size=y,m.__cache={},this}function x(m,M){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){const M=m.target;M.removeEventListener("dispose",_),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:h}}const ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function rb(){return Ui===null&&(Ui=new Lx(ib,16,16,bs,Mn),Ui.name="DFG_LUT",Ui.minFilter=kn,Ui.magFilter=kn,Ui.wrapS=sr,Ui.wrapT=sr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class sb{constructor(e={}){const{canvas:t=c1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Zn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const x=p,_=new Set([Lp,Pp,Cp]),h=new Set([Zn,Yi,Yo,Ea,Ap,bp]),m=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,E=null;const g=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1,z=null,Y=null,N=null,$=null;this._outputColorSpace=$n;let k=0,C=0,F=null,L=-1,P=null;const D=new Ut,W=new Ut;let pe=null;const j=new Ue(0);let fe=0,Z=t.width,te=t.height,ue=1,Ie=null,Ke=null;const Oe=new Ut(0,0,Z,te),Ze=new Ut(0,0,Z,te);let Ge=!1;const Xe=new $o,wt=new Op;let ut=!1,Je=!1;const ht=new lt,Jt=new G,gt=new Ut,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function It(){return F===null?ue:1}let V=i;function he(T,H){return t.getContext(T,H)}let we,Ve,ie,Pe,ge,Le,R,w,X,se,ne,me,Se,ae,le,_e,O,oe,re,ye,Me,B,J;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_p}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){const H="webgl2";if(V=he(H,T),V===null)throw he(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),pt("WebGLRenderer: "+T.message),T}function ce(){we=new l2(V),we.init(),Me=new KA(V,we),Ve=new QT(V,we,e,Me),ie=new qA(V,we),Ve.reversedDepthBuffer&&c&&ie.buffers.depth.setReversed(!0),Y=V.createFramebuffer(),N=V.createFramebuffer(),$=V.createFramebuffer(),Pe=new f2(V),ge=new DA,Le=new $A(V,we,ie,ge,Ve,Me,Pe),R=new o2(b),w=new dw(V),B=new KT(V,w),X=new u2(V,w,Pe,B),se=new d2(V,X,w,B,Pe),oe=new h2(V,Ve,Le),le=new JT(ge),ne=new IA(b,R,we,Ve,B,le),me=new tb(b,ge),Se=new UA,ae=new HA(we),O=new $T(b,R,ie,se,v,l),_e=new YA(b,se,Ve),J=new nb(V,Pe,Ve,ie),re=new ZT(V,we,Pe),ye=new c2(V,we,Pe),Pe.programs=ne.programs,b.capabilities=Ve,b.extensions=we,b.properties=ge,b.renderLists=Se,b.shadowMap=_e,b.state=ie,b.info=Pe}x!==Zn&&(I=new m2(x,t.width,t.height,o,r,s));const q=new jA(b,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(T){T!==void 0&&(ue=T,this.setSize(Z,te,!1))},this.getSize=function(T){return T.set(Z,te)},this.setSize=function(T,H,ee=!0){if(q.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,te=H,t.width=Math.floor(T*ue),t.height=Math.floor(H*ue),ee===!0&&(t.style.width=T+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Z*ue,te*ue).floor()},this.setDrawingBufferSize=function(T,H,ee){Z=T,te=H,ue=ee,t.width=Math.floor(T*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(x===Zn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Oe)},this.setViewport=function(T,H,ee,K){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,H,ee,K),ie.viewport(D.copy(Oe).multiplyScalar(It()).round())},this.getScissor=function(T){return T.copy(Ze)},this.setScissor=function(T,H,ee,K){T.isVector4?Ze.set(T.x,T.y,T.z,T.w):Ze.set(T,H,ee,K),ie.scissor(W.copy(Ze).multiplyScalar(It()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){ie.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,ee=!0){let K=0;if(T){let Q=!1;if(F!==null){const Te=F.texture.format;Q=_.has(Te)}if(Q){const Te=F.texture.type,Fe=h.has(Te),Ee=O.getClearColor(),Ce=O.getClearAlpha(),ze=Ee.r,Qe=Ee.g,it=Ee.b;Fe?(m[0]=ze,m[1]=Qe,m[2]=it,m[3]=Ce,V.clearBufferuiv(V.COLOR,0,m)):(M[0]=ze,M[1]=Qe,M[2]=it,M[3]=Ce,V.clearBufferiv(V.COLOR,0,M))}else K|=V.COLOR_BUFFER_BIT}H&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),O.dispose(),Se.dispose(),ae.dispose(),Le.dispose(),ge.dispose(),R.dispose(),se.dispose(),X.dispose(),B.dispose(),J.dispose(),ne.dispose(),q.dispose(),q.removeEventListener("sessionstart",qi),q.removeEventListener("sessionend",Ii),Gt.stop()};function de(T){T.preventDefault(),x0("WebGLRenderer: Context Lost."),U=!0}function Ne(){x0("WebGLRenderer: Context Restored."),U=!1;const T=Pe.autoReset,H=_e.enabled,ee=_e.autoUpdate,K=_e.needsUpdate,Q=_e.type;ce(),Pe.autoReset=T,_e.enabled=H,_e.autoUpdate=ee,_e.needsUpdate=K,_e.type=Q}function xe(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){const H=T.target;H.removeEventListener("dispose",je),Et(H)}function Et(T){Pt(T),ge.remove(T)}function Pt(T){const H=ge.get(T).programs;H!==void 0&&(H.forEach(function(ee){ne.releaseProgram(ee)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,ee,K,Q,Te){H===null&&(H=St);const Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=jx(T,H,ee,K,Q);ie.setMaterial(K,Fe);let Ce=ee.index,ze=1;if(K.wireframe===!0){if(Ce=X.getWireframeAttribute(ee),Ce===void 0)return;ze=2}const Qe=ee.drawRange,it=ee.attributes.position;let ke=Qe.start*ze,rt=(Qe.start+Qe.count)*ze;Te!==null&&(ke=Math.max(ke,Te.start*ze),rt=Math.min(rt,(Te.start+Te.count)*ze)),Ce!==null?(ke=Math.max(ke,0),rt=Math.min(rt,Ce.count)):it!=null&&(ke=Math.max(ke,0),rt=Math.min(rt,it.count));const Vt=rt-ke;if(Vt<0||Vt===1/0)return;B.setup(Q,K,Ee,ee,Ce);let Tt,yt=re;if(Ce!==null&&(Tt=w.get(Ce),yt=ye,yt.setIndex(Tt)),Q.isMesh)K.wireframe===!0?(ie.setLineWidth(K.wireframeLinewidth*It()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(Q.isLine){let hn=K.linewidth;hn===void 0&&(hn=1),ie.setLineWidth(hn*It()),Q.isLineSegments?yt.setMode(V.LINES):Q.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else Q.isPoints?yt.setMode(V.POINTS):Q.isSprite&&yt.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(we.get("WEBGL_multi_draw"))yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const hn=Q._multiDrawStarts,Be=Q._multiDrawCounts,Tn=Q._multiDrawCount,dt=Ce?w.get(Ce).bytesPerElement:1,ts=ge.get(K).currentProgram.getUniforms();for(let dn=0;dn<Tn;dn++)ts.setValue(V,"_gl_DrawID",dn),yt.render(hn[dn]/dt,Be[dn])}else if(Q.isInstancedMesh)yt.renderInstances(ke,Vt,Q.count);else if(ee.isInstancedBufferGeometry){const hn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Be=Math.min(ee.instanceCount,hn);yt.renderInstances(ke,Vt,Be)}else yt.render(ke,Vt)};function Ht(T,H,ee,K){z!==null&&T.isNodeMaterial&&z.setObject(K,T),ut===!0&&le.setState(T,ee,!1),T.transparent===!0&&T.side===Gi&&T.forceSinglePass===!1?(T.side=Gn,T.needsUpdate=!0,Oa(T,H,K),T.side=As,T.needsUpdate=!0,Oa(T,H,K),T.side=Gi):Oa(T,H,K)}this.compile=function(T,H,ee=null){ee===null&&(ee=T),z!==null&&z.renderStart(T,H,ee),E=ae.get(ee),E.init(H),S.push(E),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),T!==ee&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),Je=this.localClippingEnabled,ut=le.init(this.clippingPlanes,Je),ut===!0&&le.setGlobalState(this.clippingPlanes,H),z!==null&&_e.render(E.state.shadowsArray,ee,H);const K=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){const Ee=Te[Fe];Ht(Ee,ee,H,Q),K.add(Ee)}else Ht(Te,ee,H,Q),K.add(Te)}),E=S.pop(),z!==null&&z.renderEnd(),K},this.compileAsync=function(T,H,ee=null){const K=this.compile(T,H,ee);return new Promise(Q=>{function Te(){if(K.forEach(function(Fe){const Ce=ge.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&K.delete(Fe)}),K.size===0){Q(T);return}setTimeout(Te,10)}we.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let En=null;function Vn(T){En&&En(T)}function qi(){Gt.stop()}function Ii(){Gt.start()}const Gt=new Hx;Gt.setAnimationLoop(Vn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(T){En=T,q.setAnimationLoop(T),T===null?Gt.stop():Gt.start()},q.addEventListener("sessionstart",qi),q.addEventListener("sessionend",Ii),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,H);const ee=q.enabled===!0&&q.isPresenting===!0,K=I!==null&&(F===null||ee)&&I.begin(b,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,H,F),E=ae.get(T,S.length),E.init(H),E.state.textureUnits=Le.getTextureUnits(),S.push(E),ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?wt.setFromArrayCamera(H):Xe.setFromProjectionMatrix(ht,Ri,H.reversedDepth),Je=this.localClippingEnabled,ut=le.init(this.clippingPlanes,Je),A=Se.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Fe=b.xr.getDepthSensingMesh();Fe!==null&&Wn(Fe,H,-1/0,b.sortObjects)}Wn(T,H,0,b.sortObjects),A.finish(),z!==null&&z.updateLights(E.state.lightsArray),b.sortObjects===!0&&A.sort(Ie,Ke),xt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,xt&&O.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&le.beginShadows();const Q=E.state.shadowsArray;if(_e.render(Q,T,H),ut===!0&&le.endShadows(),(K&&I.hasRenderPass())===!1){const Fe=A.opaque,Ee=A.transmissive;if(E.setupLights(),H.isArrayCamera){const Ce=H.cameras;if(Ee.length>0)for(let ze=0,Qe=Ce.length;ze<Qe;ze++){const it=Ce[ze];ni(Fe,Ee,T,it)}xt&&O.render(T);for(let ze=0,Qe=Ce.length;ze<Qe;ze++){const it=Ce[ze];mi(A,T,it,it.viewport)}}else Ee.length>0&&ni(Fe,Ee,T,H),xt&&O.render(T),mi(A,T,H)}F!==null&&C===0&&(Le.updateMultisampleRenderTarget(F),Le.updateRenderTargetMipmap(F)),K&&I.end(b),T.isScene===!0&&T.onAfterRender(b,T,H),B.resetDefaultState(),L=-1,P=null,S.pop(),S.length>0?(E=S[S.length-1],Le.setTextureUnits(E.state.textureUnits),ut===!0&&le.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,z!==null&&z.renderEnd()};function Wn(T,H,ee,K){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Fe=H.isArrayCamera?wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Fe)){K&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const Ee=se.update(T),Ce=T.material;Ce.visible&&A.push(T,Ee,Ce,ee,gt.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){const Fe=H.isArrayCamera?wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Fe)){const Ee=se.update(T),Ce=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),gt.copy(Ee.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Ce)){const ze=Ee.groups;for(let Qe=0,it=ze.length;Qe<it;Qe++){const ke=ze[Qe],rt=Ce[ke.materialIndex];rt&&rt.visible&&A.push(T,Ee,rt,ee,gt.z,ke,H)}}else Ce.visible&&A.push(T,Ee,Ce,ee,gt.z,null,H)}}}const Te=T.children;for(let Fe=0,Ee=Te.length;Fe<Ee;Fe++)Wn(Te[Fe],H,ee,K)}function mi(T,H,ee,K){const{opaque:Q,transmissive:Te,transparent:Fe}=T;E.setupLightsView(ee),ut===!0&&le.setGlobalState(b.clippingPlanes,ee),K&&ie.viewport(D.copy(K)),Q.length>0&&gi(Q,H,ee),Te.length>0&&gi(Te,H,ee),Fe.length>0&&gi(Fe,H,ee),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function ni(T,H,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){const ke=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new yn(1,1,{generateMipmaps:!0,type:ke?Mn:Zn,minFilter:Or,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Te=E.state.transmissionRenderTarget[K.id],Fe=K.viewport||D;Te.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),Ce=b.getActiveCubeFace(),ze=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(j),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),xt&&O.render(ee);const Qe=b.toneMapping;b.toneMapping=lr;const it=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),ut===!0&&le.setGlobalState(b.clippingPlanes,K),gi(T,ee,K),Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te),we.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let rt=0,Vt=H.length;rt<Vt;rt++){const Tt=H[rt],{object:yt,geometry:hn,material:Be,group:Tn}=Tt;if(Be.side===Gi&&yt.layers.test(K.layers)){const dt=Be.side;Be.side=Gn,Be.needsUpdate=!0,Jp(yt,ee,K,hn,Be,Tn),Be.side=dt,Be.needsUpdate=!0,ke=!0}}ke===!0&&(Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te))}b.setRenderTarget(Ee,Ce,ze),b.setClearColor(j,fe),it!==void 0&&(K.viewport=it),b.toneMapping=Qe}function gi(T,H,ee){const K=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Te=T.length;Q<Te;Q++){const Fe=T[Q],{object:Ee,geometry:Ce,group:ze}=Fe;let Qe=Fe.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),Ee.layers.test(ee.layers)&&Jp(Ee,H,ee,Ce,Qe,ze)}}function Jp(T,H,ee,K,Q,Te){z!==null&&Q.isNodeMaterial&&z.setObject(T,Q),T.onBeforeRender(b,H,ee,K,Q,Te),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(b,H,ee,K,T,Te),Q.transparent===!0&&Q.side===Gi&&Q.forceSinglePass===!1?(Q.side=Gn,Q.needsUpdate=!0,b.renderBufferDirect(ee,H,K,Q,T,Te),Q.side=As,Q.needsUpdate=!0,b.renderBufferDirect(ee,H,K,Q,T,Te),Q.side=Gi):b.renderBufferDirect(ee,H,K,Q,T,Te),T.onAfterRender(b,H,ee,K,Q,Te)}function jp(T){let H=0;for(const ee of T)ee.texture!==null&&H++;return H}function Oa(T,H,ee){H.isScene!==!0&&(H=St);const K=ge.get(T),Q=E.state.lights,Te=E.state.shadowsArray,Fe=Q.state.version,Ee=ne.getParameters(T,Q.state,Te,H,ee,E.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(Ee);let ze=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;const Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=R.get(T.envMap||K.environment,Qe),K.envMapRotation=K.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",je),ze=new Map,K.programs=ze,K.programVariants=new Map);let it=ze.get(Ce);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Fe)return tm(T,Ee),it}else Ee.uniforms=ne.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,ee,Ee),T.onBeforeCompile(Ee,b),it=ne.acquireProgram(Ee,Ce),ze.set(Ce,it),K.uniforms=Ee.uniforms;const ke=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=le.uniform),tm(T,Ee),K.needsLights=tM(T),K.lightsStateVersion=Fe,K.needsLights&&(ke.ambientLightColor.value=Q.state.ambient,ke.lightProbe.value=Q.state.probe,ke.sunLights.value=Q.state.sun,ke.sunLightShadows.value=Q.state.sunShadow,ke.directionalLights.value=Q.state.directional,ke.directionalLightShadows.value=Q.state.directionalShadow,ke.spotLights.value=Q.state.spot,ke.spotLightShadows.value=Q.state.spotShadow,ke.rectAreaLights.value=Q.state.rectArea,ke.ltc_1.value=Q.state.rectAreaLTC1,ke.ltc_2.value=Q.state.rectAreaLTC2,ke.pointLights.value=Q.state.point,ke.pointLightShadows.value=Q.state.pointShadow,ke.hemisphereLights.value=Q.state.hemi,ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,ke.sunShadowCascade.value=Q.state.sunShadowCascade,ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ke.spotLightMatrix.value=Q.state.spotLightMatrix,ke.spotLightMap.value=Q.state.spotLightMap,ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=jp(E.state.lightProbeGridArray),K.currentProgram=it,K.uniformsList=null,it}function Jx(T,H,ee,K,Q){const Te=ge.get(T),Fe=Te.currentProgram.id+","+K+","+Q;let Ee=Te.programVariants.get(Fe);return Ee===void 0?(Ee=Oa(T,H,ee),Te.programVariants.set(Fe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=K,Te.toneMapping=Q),Ee}function em(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=Tu.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function tm(T,H){const ee=ge.get(T);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function jx(T,H,ee,K,Q){H.isScene!==!0&&(H=St),Le.resetTextureUnits();const Te=H.fog,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ee=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:st.workingColorSpace,Ce=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ze=R.get(K.envMap||Fe,Ce),Qe=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,it=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,Vt=!!ee.morphAttributes.color;let Tt=lr;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Tt=b.toneMapping);const yt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,hn=yt!==void 0?yt.length:0,Be=ge.get(K),Tn=E.state.lights;if(ut===!0&&(Je===!0||T!==P)){const Dt=T===P&&K.id===L;le.setState(K,T,Dt)}let dt=!1,ts=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Tn.state.version||Q.isBatchedMesh&&Be.batching===!1||!Q.isBatchedMesh&&Be.batching===!0||Q.isBatchedMesh&&Be.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Be.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Be.instancing===!1||!Q.isInstancedMesh&&Be.instancing===!0||Q.isSkinnedMesh&&Be.skinning===!1||!Q.isSkinnedMesh&&Be.skinning===!0||Q.isInstancedMesh&&Be.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Be.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Be.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Be.instancingMorph===!1&&Q.morphTexture!==null||Be.envMap!==ze||K.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==le.numPlanes||Be.numIntersection!==le.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==it||Be.morphTargets!==ke||Be.morphNormals!==rt||Be.morphColors!==Vt||Be.morphTargetsCount!==hn||Be.numLightProbeGrids!==jp(E.state.lightProbeGridArray)?dt=!0:(Be.outputColorSpace!==Ee||Be.toneMapping!==Tt)&&(ts=!0):(dt=!0,Be.__version=K.version);let dn=Be.currentProgram;(dt===!0||ts===!0)&&(dn=ts===!0?Jx(K,H,Q,Ee,Tt):Oa(K,H,Q),z&&K.isNodeMaterial&&z.onUpdateProgram(K,dn,Be));let ul=!1,xr=!1,ns=!1;const ct=dn.getUniforms(),on=Be.uniforms;if(ie.useProgram(dn.program)&&(ul=!0,xr=!0,ns=!0),K.id!==L&&(L=K.id,xr=!0),ul||P!==T){ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(V,"projectionMatrix",T.projectionMatrix),ct.setValue(V,"viewMatrix",T.matrixWorldInverse);const jt=ct.map.cameraPosition;jt!==void 0&&jt.setValue(V,Jt.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&ct.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ct.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),P!==T&&(P=T,xr=!0,ns=!0)}if(Be.needsLights&&(Tn.state.sunShadowMap.length>0&&ct.setValue(V,"sunShadowMap",Tn.state.sunShadowMap,Le),Tn.state.directionalShadowMap.length>0&&ct.setValue(V,"directionalShadowMap",Tn.state.directionalShadowMap,Le),Tn.state.spotShadowMap.length>0&&ct.setValue(V,"spotShadowMap",Tn.state.spotShadowMap,Le),Tn.state.pointShadowMap.length>0&&ct.setValue(V,"pointShadowMap",Tn.state.pointShadowMap,Le)),Q.isSkinnedMesh){ct.setOptional(V,Q,"bindMatrix"),ct.setOptional(V,Q,"bindMatrixInverse");const Dt=Q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ct.setValue(V,"boneTexture",Dt.boneTexture,Le))}Q.isBatchedMesh&&(ct.setOptional(V,Q,"batchingTexture"),ct.setValue(V,"batchingTexture",Q._matricesTexture,Le),ct.setOptional(V,Q,"batchingIdTexture"),ct.setValue(V,"batchingIdTexture",Q._indirectTexture,Le),ct.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ct.setValue(V,"batchingColorTexture",Q._colorsTexture,Le));const vi=ee.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&oe.update(Q,ee,dn),(xr||Be.receiveShadow!==Q.receiveShadow)&&(Be.receiveShadow=Q.receiveShadow,ct.setValue(V,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=rb()),xr){if(ct.setValue(V,"toneMappingExposure",b.toneMappingExposure),Be.needsLights&&eM(on,ns),Te&&K.fog===!0&&me.refreshFogUniforms(on,Te),me.refreshMaterialUniforms(on,K,ue,te,E.state.transmissionRenderTarget[T.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Dt=y;let jt=0;for(const $i of E.state.lightProbeGridArray)$i.texture!==null&&(Dt.textures[jt]=$i.texture,Dt.min[jt]=$i.boundingBox.min,Dt.max[jt]=$i.boundingBox.max,Dt.resolution[jt]=$i.resolution,jt++);for(const $i in Dt)Dt[$i].length=jt;on.probesSH.value=Dt.textures,on.probesMin.value=Dt.min,on.probesMax.value=Dt.max,on.probesResolution.value=Dt.resolution}Tu.upload(V,em(Be),on,Le)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Tu.upload(V,em(Be),on,Le),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ct.setValue(V,"center",Q.center),ct.setValue(V,"modelViewMatrix",Q.modelViewMatrix),ct.setValue(V,"normalMatrix",Q.normalMatrix),ct.setValue(V,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Dt=K.uniformsGroups;for(let jt=0,$i=Dt.length;jt<$i;jt++){const im=Dt[jt];J.update(im,dn),J.bind(im,dn)}}return dn}function eM(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function tM(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,H,ee){const K=ge.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ge.get(T.texture).__webglTexture=H,ge.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){const ee=ge.get(T);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,ee=0){F=T,k=H,C=ee;let K=null,Q=!1,Te=!1;if(T){const Ee=ge.get(T);if(Ee.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(V.FRAMEBUFFER,Ee.__webglFramebuffer),D.copy(T.viewport),W.copy(T.scissor),pe=T.scissorTest,ie.viewport(D),ie.scissor(W),ie.setScissorTest(pe),L=-1;return}else if(Ee.__webglFramebuffer===void 0)Le.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Le.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Qe=T.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&ge.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(T)}}const Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const ze=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?K=ze[H][ee]:K=ze[H],Q=!0):T.samples>0&&Le.useMultisampledRTT(T)===!1?K=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?K=ze[ee]:K=ze,D.copy(T.viewport),W.copy(T.scissor),pe=T.scissorTest}else D.copy(Oe).multiplyScalar(ue).floor(),W.copy(Ze).multiplyScalar(ue).floor(),pe=Ge;if(ee!==0&&(K=Y),ie.bindFramebuffer(V.FRAMEBUFFER,K)&&ie.drawBuffers(T,K),ie.viewport(D),ie.scissor(W),ie.setScissorTest(pe),Q){const Ee=ge.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ee)}else if(Te){const Ee=H;for(let Ce=0;Ce<T.textures.length;Ce++){const ze=ge.get(T.textures[Ce]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ce,ze.__webglTexture,ee,Ee)}}else if(T!==null&&ee!==0){const Ee=ge.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,ee)}L=-1};function nm(T){const H=ge.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Ve.textureFormatReadable(T.format),H.__typeReadable=Ve.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,ee,K,Q,Te,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ie.bindFramebuffer(V.FRAMEBUFFER,Ce);try{const ze=T.textures[Ee],Qe=ze.format,it=ze.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);const ke=nm(ze);if(ke.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-K&&ee>=0&&ee<=T.height-Q&&V.readPixels(H,ee,K,Q,Me.convert(Qe),Me.convert(it),Te)}finally{const ze=F!==null?ge.get(F).__webglFramebuffer:null;ie.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,H,ee,K,Q,Te,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(H>=0&&H<=T.width-K&&ee>=0&&ee<=T.height-Q){ie.bindFramebuffer(V.FRAMEBUFFER,Ce);const ze=T.textures[Ee],Qe=ze.format,it=ze.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);const ke=nm(ze);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.bufferData(V.PIXEL_PACK_BUFFER,Te.byteLength,V.STREAM_READ),V.readPixels(H,ee,K,Q,Me.convert(Qe),Me.convert(it),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Vt=F!==null?ge.get(F).__webglFramebuffer:null;ie.bindFramebuffer(V.FRAMEBUFFER,Vt);const Tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await f1(V,Tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Te),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(rt),V.deleteSync(Tt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,ee=0){const K=Math.pow(2,-ee),Q=Math.floor(T.image.width*K),Te=Math.floor(T.image.height*K),Fe=H!==null?H.x:0,Ee=H!==null?H.y:0;Le.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Fe,Ee,Q,Te),ie.unbindTexture()},this.copyTextureToTexture=function(T,H,ee=null,K=null,Q=0,Te=0){let Fe,Ee,Ce,ze,Qe,it,ke,rt,Vt;const Tt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(ee!==null)Fe=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,Qe=ee.min.y,it=ee.isBox3?ee.min.z:0;else{const ct=Math.pow(2,-Q);Fe=Math.floor(Tt.width*ct),Ee=Math.floor(Tt.height*ct),T.isDataArrayTexture?Ce=Tt.depth:T.isData3DTexture?Ce=Math.floor(Tt.depth*ct):Ce=1,ze=0,Qe=0,it=0}K!==null?(ke=K.x,rt=K.y,Vt=K.z):(ke=0,rt=0,Vt=0);const yt=Me.convert(H.format),hn=Me.convert(H.type);let Be;H.isData3DTexture?(Le.setTexture3D(H,0),Be=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Le.setTexture2DArray(H,0),Be=V.TEXTURE_2D_ARRAY):(Le.setTexture2D(H,0),Be=V.TEXTURE_2D),ie.activeTexture(V.TEXTURE0),ie.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),ie.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ie.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);const Tn=ie.getParameter(V.UNPACK_ROW_LENGTH),dt=ie.getParameter(V.UNPACK_IMAGE_HEIGHT),ts=ie.getParameter(V.UNPACK_SKIP_PIXELS),dn=ie.getParameter(V.UNPACK_SKIP_ROWS),ul=ie.getParameter(V.UNPACK_SKIP_IMAGES);ie.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),ie.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),ie.pixelStorei(V.UNPACK_SKIP_ROWS,Qe),ie.pixelStorei(V.UNPACK_SKIP_IMAGES,it);const xr=T.isDataArrayTexture||T.isData3DTexture,ns=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){const ct=ge.get(T),on=ge.get(H),vi=ge.get(ct.__renderTarget),Dt=ge.get(on.__renderTarget);ie.bindFramebuffer(V.READ_FRAMEBUFFER,vi.__webglFramebuffer),ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let jt=0;jt<Ce;jt++)xr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.get(T).__webglTexture,Q,it+jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.get(H).__webglTexture,Te,Vt+jt)),V.blitFramebuffer(ze,Qe,ze+Fe,Qe+Ee,ke,rt,ke+Fe,rt+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||ge.has(T)){const ct=ge.get(T),on=ge.get(H);ie.bindFramebuffer(V.READ_FRAMEBUFFER,N),ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let vi=0;vi<Ce;vi++)xr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.__webglTexture,Q,it+vi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ct.__webglTexture,Q),ns?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,Te,Vt+vi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,Te),Q!==0?V.blitFramebuffer(ze,Qe,ze+Fe,Qe+Ee,ke,rt,ke+Fe,rt+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):ns?V.copyTexSubImage3D(Be,Te,ke,rt,Vt+vi,ze,Qe,Fe,Ee):V.copyTexSubImage2D(Be,Te,ke,rt,ze,Qe,Fe,Ee);ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ns?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Be,Te,ke,rt,Vt,Fe,Ee,Ce,yt,hn,Tt.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,Te,ke,rt,Vt,Fe,Ee,Ce,yt,Tt.data):V.texSubImage3D(Be,Te,ke,rt,Vt,Fe,Ee,Ce,yt,hn,Tt):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Te,ke,rt,Fe,Ee,yt,hn,Tt.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Te,ke,rt,Tt.width,Tt.height,yt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,Te,ke,rt,Fe,Ee,yt,hn,Tt);ie.pixelStorei(V.UNPACK_ROW_LENGTH,Tn),ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dt),ie.pixelStorei(V.UNPACK_SKIP_PIXELS,ts),ie.pixelStorei(V.UNPACK_SKIP_ROWS,dn),ie.pixelStorei(V.UNPACK_SKIP_IMAGES,ul),Te===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),ie.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&Le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Le.setTextureCube(T,0):T.isData3DTexture?Le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Le.setTexture2DArray(T,0):Le.setTexture2D(T,0),ie.unbindTexture()},this.resetState=function(){k=0,C=0,F=null,ie.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const ab=130.81,tt=n=>ab*Math.pow(2,n/12),We=-99,gg=[12,14,16,19,21,24],Tf=[0,-3,5,7],ob=[[12,16,19,23],[9,12,16,19],[5,9,12,16],[7,11,14,17]],lb=[0,We,0,12,We,0,We,12,0,We,0,We,12,We,7,12],ub=[We,We,1,We,We,1,We,We,We,We,1,We,We,1,We,1],cb=[[28,We,31,We,28,We,26,24,We,24,26,We,28,We,We,We],[28,We,33,We,31,We,28,26,We,24,26,We,24,We,We,We],[29,We,33,We,36,We,33,31,We,29,31,We,33,We,31,We],[31,We,35,We,38,We,35,33,31,We,35,We,31,We,26,We]];function fb(n){const{ctx:e,out:t}=n.audio,i=(C,F)=>{const L=e.createGain();return L.gain.value=C,L.connect(F),L},r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,r.attack.value=.004,r.release.value=.16,r.connect(i(1.55,t));const s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=s.getChannelData(0);for(let C=0;C<a.length;C+=1)a[C]=Math.random()*2-1;const o=Math.floor(e.sampleRate*1.7),l=e.createBuffer(2,o,e.sampleRate);for(let C=0;C<2;C+=1){const F=l.getChannelData(C);let L=0;for(let P=0;P<o;P+=1){const D=P/o;L+=(Math.random()*2-1-L)*(.7-D*.6),F[P]=L*Math.pow(1-D,2.6)*(P<e.sampleRate*.012?.2:1)}}const u=e.createConvolver();u.buffer=l,u.connect(i(.5,r));const f=i(.9,r),d=i(.95,r);d.connect(i(.22,u));const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=9e3,c.Q.value=.4;const p=i(.6,c);c.connect(r),c.connect(i(.12,u));const v=(C,F,L)=>{const P=e.createBufferSource();P.buffer=s,P.loop=!0;const D=e.createBiquadFilter();D.type=C,D.frequency.value=F,D.Q.value=L;const W=i(0,f);return P.connect(D).connect(W),P.start(0,Math.random()),{filter:D,level:W}},x=(C,F,L)=>{const P=e.createOscillator();P.type=C,P.frequency.value=F;const D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=L;const W=i(0,f);return P.connect(D).connect(W),P.start(),{osc:P,filter:D,level:W}},_=v("lowpass",240,.3);_.level.gain.value=.11;const h=x("triangle",100,400);h.level.gain.value=.014;const m=x("sawtooth",40,220),M=x("triangle",180,900),y=v("bandpass",500,.6),A=v("lowpass",130,1.2),E=x("sawtooth",52,170),g=(C,F,L,P,D,W,pe,j=.005)=>{const fe=e.createOscillator(),Z=e.createGain();fe.type=F,fe.frequency.setValueAtTime(L,D),P!==L&&fe.frequency.exponentialRampToValueAtTime(Math.max(20,P),D+W),Z.gain.setValueAtTime(1e-4,D),Z.gain.exponentialRampToValueAtTime(pe,D+j),Z.gain.exponentialRampToValueAtTime(1e-4,D+W),fe.connect(Z).connect(C),fe.start(D),fe.stop(D+W+.03)},S=(C,F,L,P,D,W,pe,j=1)=>{const fe=e.createBufferSource();fe.buffer=s;const Z=e.createBiquadFilter();Z.type=F,Z.Q.value=j,Z.frequency.setValueAtTime(L,D),Z.frequency.exponentialRampToValueAtTime(Math.max(30,P),D+W);const te=e.createGain();te.gain.setValueAtTime(pe,D),te.gain.exponentialRampToValueAtTime(1e-4,D+W),fe.connect(Z).connect(te).connect(C),fe.start(D,Math.random()),fe.stop(D+W+.03)},I=(C,F=1)=>{const L=e.createStereoPanner();return L.pan.value=Math.max(-.8,Math.min(.8,C)),L.connect(i(F,d)),L},b=(C,F,L,P)=>{S(C,"bandpass",L*5,L*3,F,.05,.5*P,1.4),g(C,"sine",L*1.5,L,F,.11,.4*P,.002),g(C,"triangle",L*2.76,L*2.6,F,.05,.16*P,.002)};let U=0,z=0,Y=0;const N=(C,F,L)=>{const P=U%16,D=Math.floor(U/16)%4,W=ob[D];if(L.scene!=="run"){if(P===0)for(const te of W)g(p,"triangle",tt(te),tt(te),C,F*15,.055,.5);if(P%4===2){const te=W[(P>>2)%4]+12;g(p,"sine",tt(te),tt(te),C,F*5,.05,.01)}P===8&&g(p,"triangle",tt(Tf[D]-12),tt(Tf[D]-12),C,F*7,.1,.05);return}const pe=L.progress,j=U%64>=60,fe=lb[P];if(fe!==We){const te=Tf[D]+fe-24;g(p,"triangle",tt(te),tt(te),C,F*1.6,.34),g(p,"sawtooth",tt(te+12),tt(te+12),C,F*.9,.035)}if((P%4===0||pe>.35&&P===14)&&(g(p,"sine",150,42,C,.16,.6,.002),S(p,"lowpass",900,200,C,.02,.18)),(P%8===4||j&&P%2===1)&&(S(p,"bandpass",2100,1500,C,.12,.26,.8),g(p,"triangle",230,170,C,.07,.12,.002)),(P%2===0||pe>.3)&&S(p,"highpass",8e3,7e3,C,P%4===2?.07:.025,P%4===2?.1:.05),ub[P]!==We&&(pe>.05||U>=32))for(const te of W)g(p,"square",tt(te+12),tt(te+12),C,F*.8,.018);const Z=cb[D][P];if(Z!==We&&U>=64&&(g(p,"square",tt(Z),tt(Z),C,F*1.7,.034,.008),pe>.45&&g(p,"triangle",tt(Z+12),tt(Z+12),C,F*1.4,.045,.008)),L.heat>.15&&P%(L.heat>.6?1:2)===0){const te=W[U%4]+24;g(p,"triangle",tt(te),tt(te),C,F*.75,.03+L.heat*.04)}};let $=6;const k=(C,F)=>{$=C+7+Math.random()*9;const L=I(Math.random()*1.6-.8,F?.12:.2),P=Math.random();if(P<.4)b(L,C,95,1),b(L,C+.13,80,.7);else if(P<.7)[19,16,12].forEach((D,W)=>g(L,"sine",tt(D+12),tt(D+12),C+W*.32,1.1,.3,.01));else for(let D=0;D<4;D+=1)g(L,"square",1050,1050,C+D*.42,.2,.05,.01)};return{update(C){const F=e.currentTime,L=Math.min(4,C.belt),P=L>.02?1:0,D=C.scene==="run"?1:.55;if(m.level.gain.setTargetAtTime(P*(.07+L*.02)*D,F,.06),m.osc.frequency.setTargetAtTime(28+L*15,F,.09),m.filter.frequency.setTargetAtTime(170+L*70,F,.1),M.level.gain.setTargetAtTime(P*Math.min(.022,L*.006)*D,F,.08),M.osc.frequency.setTargetAtTime(120+L*130,F,.12),y.level.gain.setTargetAtTime(Math.min(.11,L*.036)*D,F,.06),y.filter.frequency.setTargetAtTime(350+L*420,F,.1),A.level.gain.setTargetAtTime(C.rolling*C.rolling*.7*P,F,.08),E.level.gain.setTargetAtTime(C.truck*.075*D,F,.2),E.osc.frequency.setTargetAtTime(48+C.truck*12,F,.3),F>$&&k(F+.05,C.scene==="run"),c.frequency.setTargetAtTime(C.stopped&&C.scene!=="title"?260:C.scene==="run"?9500:2600,F,C.stopped?.05:.35),C.scene==="after"&&z>0&&Y<F&&(z=0,Y=F+2.2),F<Y&&C.scene==="after")return;z<F&&(z=F+.03,U-=U%16);const W=60/(C.scene==="run"?112+C.progress*72:84)/4;for(;z<F+.12;)N(z,W,C),U+=1,z+=W},placed(C,F,L){const P=e.currentTime+.004,D=I(L);if(C<2)b(D,P,150,1);else if(C<5)b(D,P,235,.9);else for(let pe=0;pe<3;pe+=1)b(D,P+pe*.032,185-pe*14,.75-pe*.2);const W=tt(gg[Math.min(gg.length-1,C)]+12);g(D,"triangle",W,W,P+.03,.3,.2),g(D,"sine",W*2,W*2,P+.03,.18,.06),F&&(g(D,"square",W*2,W*2,P+.05,.16,.055),g(D,"sine",W*1.5,W*3,P+.02,.22,.12),S(D,"highpass",5e3,9e3,P+.02,.14,.1))},play(C,F,L=1){const P=e.currentTime+.004,D=I(F,L);if(C==="step")S(D,"bandpass",700,1700,P,.07,.2),g(D,"sine",170,120,P+.03,.05,.1);else if(C==="whiff")S(D,"bandpass",1600,500,P,.12,.22),g(D,"sine",130,100,P,.07,.14);else if(C==="edge")g(D,"sine",95,60,P,.09,.3),S(D,"lowpass",600,200,P,.05,.2);else if(C==="raised")[24,31,36,40].forEach((W,pe)=>{g(D,"square",tt(W),tt(W),P+.06+pe*.045,.16,.055),g(D,"sine",tt(W+12),tt(W+12),P+.06+pe*.045,.3,.05)}),S(D,"highpass",3e3,9e3,P,.3,.1);else if(C==="passed")S(D,"bandpass",700,260,P,.26,.24);else if(C==="close")S(D,"bandpass",2400,400,P,.28,.5),g(D,"sine",520,260,P,.2,.14);else if(C==="warn")for(const W of[0,.13])g(D,"square",784,784,P+W,.075,.06);else if(C==="best")[31,36,40,43,48].forEach((W,pe)=>{g(D,"triangle",tt(W),tt(W),P+.2+pe*.07,.5,.12),g(D,"sine",tt(W+12),tt(W+12),P+.2+pe*.07,.4,.05)});else if(C==="jam"){g(D,"sine",110,32,P,.5,.7,.003),g(D,"sawtooth",150,70,P,.5,.2);for(const W of[1,1.47,2.09,2.56])g(D,"square",211*W,205*W,P,.4,.045,.002);S(D,"lowpass",3200,140,P,.55,.7);for(let W=0;W<5;W+=1)b(D,P+.12+W*.09+Math.random()*.05,110+Math.random()*130,.6-W*.09);for(const W of[.42,.72])g(D,"square",392,392,P+W,.18,.06),g(D,"square",311,311,P+W,.18,.05)}else if(C==="restart")g(D,"sine",90,240,P,.4,.2,.1),g(D,"sawtooth",45,120,P,.5,.06,.15),S(D,"bandpass",300,1200,P,.4,.12);else if(C==="meatball")g(D,"sine",300,900,P,.16,.3),S(D,"lowpass",900,200,P,.08,.5),[19,24,28,31].forEach((W,pe)=>g(D,"triangle",tt(W+12),tt(W+12),P+.08+pe*.05,.24,.13));else if(C==="built")[24,28,31,36].forEach((W,pe)=>{g(D,"triangle",tt(W),tt(W),P+.1+pe*.055,.6,.15),g(D,"square",tt(W),tt(W),P+.1+pe*.055,.2,.025)}),g(D,"sine",75,55,P+.08,.4,.4),S(D,"highpass",4e3,9e3,P+.1,.35,.09),g(D,"sawtooth",70,190,P+.1,.5,.06,.12);else if(C==="landed"){g(D,"sine",100,48,P,.16,.4,.002),b(D,P,120,.5);for(let W=0;W<9;W+=1)S(D,"bandpass",900+Math.random()*700,600,P+.12+W*.05,.035,.13,2)}else C==="fail"&&([19,15,12,7].forEach((W,pe)=>{g(D,"triangle",tt(W),tt(W-.6),P+pe*.2,.8,.22,.02),g(D,"sawtooth",tt(W-12),tt(W-12.6),P+pe*.2,.5,.05,.02)}),g(D,"sawtooth",70,24,P,1.3,.16,.05),S(D,"highpass",2600,500,P+.75,1.1,.12))}}}const Kn=["side","side","shelf","shelf","shelf","back"],qs={side:"side panel",shelf:"shelf",back:"back panel",box:"flat box",door:"glass door"},wo=3,hb=2.05,Fi=3.25,Qo=-38,Bi=0,Jo=1.75,Eo=3.5,Ca=3,vg=1.35,db=1.1,_d=.3,pb=.12,Wp=5.6,mb={start:Wp,rise:.58,reach:1,signsFrom:2,doorsFrom:3,crowd:.35,worth:1,mostWorth:5},gb={start:8.4,rise:.7,reach:.95,signsFrom:1,doorsFrom:1,crowd:.6,worth:2,mostWorth:6},vb={start:4.6,rise:.5,reach:1.25,signsFrom:3,doorsFrom:5,crowd:.1,worth:1,mostWorth:3},_b={id:"shift",label:"Difficulty",choices:[{id:"day",label:"Normal"},{id:"rush",label:"Rush"},{id:"trainee",label:"Easy"}]},_g=n=>n==="rush"?gb:n==="trainee"?vb:mb,Jl=3,xd=.3,Br=n=>(n-(wo-1)/2)*hb,xg=(n,e)=>n.start+n.rise*Math.pow(e,.85),Af=n=>7+n*.09,xb=(n,e)=>Math.min(1.72,(.84+e*.045)*n.reach),ps=.25,Mb=n=>1-Math.exp(-n/9),bf=(n,e,t)=>n+(e-n)*t;class Sb{constructor(){this.camera=new Fn(42,16/9,.1,160),this.rest=new G,this.ahead=new G(0,0,-1),this.across=new G(1,0,0),this.shake=0,this.push=0,this.aside=0,this.room=0}jolt(e){this.shake=Math.max(this.shake,e)}kick(e){this.push=Math.max(this.push,e)}fit(e){const{width:t,height:i,free:r}=e,s=t/Math.max(1,i),a=Math.max(0,Math.min(1,(s-.5)/1.1)),o=S0.degToRad(bf(45,29,a)),l=bf(62,44,a),u=Math.tan(S0.degToRad(l/2)),f=bf(3.95,7.2,a)*Math.max(1,s/1.8),d=f/(u*s),c=new G(0,-Math.sin(o),-Math.cos(o)),p=new G(0,Math.cos(o),-Math.sin(o)),v=1-2*Math.min(i,r.bottom-6)/Math.max(1,i);this.rest.set(0,0,Eo+1.35).addScaledVector(c,-d).addScaledVector(p,-v*d*u),this.ahead.copy(c),this.camera.fov=l,this.camera.aspect=s,this.camera.updateProjectionMatrix(),this.camera.rotation.set(-o,0,0),this.room=s>1?f*.42:0}update(e,t,i=!1){const r=t?-this.room:0;this.aside=i?r:this.aside+(r-this.aside)*(1-Math.exp(-e*6)),this.camera.position.copy(this.rest).addScaledVector(this.across,this.aside),this.push>.002&&(this.camera.position.addScaledVector(this.ahead,this.push),this.push*=Math.max(0,1-e*8)),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake,this.shake*=Math.max(0,1-e*7))}}const yb=`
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
}`;class Mg{constructor(e,t,i,r){this.kit=e,this.most=r,this.puffs=[],this.uniforms={uPixels:{value:400}},this.tint=new Ue,this.pixels=new He,this.next=0,this.live=0,this.place=new Ln(new Float32Array(r*3),3),this.sizes=new Ln(new Float32Array(r),1),this.looks=new Ln(new Float32Array(r*4),4);for(let a=0;a<r;a+=1)this.puffs.push({x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:1,span:0,size:0,grow:0,alpha:0,drag:1,fall:0});const s=new an;s.setAttribute("position",this.place),s.setAttribute("aSize",this.sizes),s.setAttribute("aLook",this.looks),this.points=new Ix(s,new rn({uniforms:this.uniforms,vertexShader:yb,fragmentShader:wb,transparent:!0,depthWrite:!1,blending:i?pr:pa})),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points)}puff(e,t,i){const r=this.kit.quality==="low"?.4:this.kit.quality==="medium"?.7:1,s=Math.max(1,Math.round(t*r*(this.kit.reducedMotion?.5:1))),a=i.spread??.4;this.tint.setHex(i.colour).multiplyScalar(i.bright??1);for(let o=0;o<s;o+=1){const l=this.next;this.next=(this.next+1)%this.most;const u=this.puffs[l],f=Math.random()*Math.PI*2,d=i.force*(.35+Math.random()*.65);u.x=e.x+(Math.random()-.5)*a,u.y=e.y+(Math.random()-.5)*a*.5,u.z=e.z+(Math.random()-.5)*a,u.vx=Math.cos(f)*d,u.vz=Math.sin(f)*d,u.vy=i.rise*(.6+Math.random()*.8),u.age=0,u.span=i.span*(.7+Math.random()*.6),u.size=i.size*(.7+Math.random()*.6),u.grow=i.grow,u.alpha=i.alpha,u.drag=1.8,u.fall=i.fall??0,this.looks.setXYZW(l,this.tint.r,this.tint.g,this.tint.b,0)}this.live=1}clear(){for(const e of this.puffs)e.age=e.span}update(e){if(this.live!==0){this.kit.renderer.getDrawingBufferSize(this.pixels),this.uniforms.uPixels.value=this.pixels.y/2,this.live=0;for(let t=0;t<this.most;t+=1){const i=this.puffs[t];if(i.age>=i.span){this.looks.setW(t,0),this.sizes.setX(t,0);continue}this.live+=1,i.age+=e;const r=Math.max(0,1-e*i.drag);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.fall*e,i.x+=i.vx*e,i.y=Math.max(-.85,i.y+i.vy*e),i.z+=i.vz*e;const s=Math.min(1,i.age/i.span);this.place.setXYZ(t,i.x,i.y,i.z),this.sizes.setX(t,i.size*(1+i.grow*s)),this.looks.setW(t,i.alpha*Math.min(1,s*9)*(1-s))}this.points.visible=this.live>0,this.place.needsUpdate=!0,this.sizes.needsUpdate=!0,this.looks.needsUpdate=!0}}}const Eb=`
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
}`;class Ab{constructor(e,t){this.kit=e,this.uniforms={uPixels:{value:400},uTime:{value:0},uCarried:{value:0}},this.pixels=new He,this.geometry=new an;const i=520,r=new Float32Array(i*3),s=new Float32Array(i*4);for(let o=0;o<i;o+=1){r[o*3]=(Math.random()-.5)*17,r[o*3+1]=-.4+Math.random()*5,r[o*3+2]=Math.random()*44;for(let l=0;l<4;l+=1)s[o*4+l]=Math.random()}this.geometry.setAttribute("position",new Ln(r,3)),this.geometry.setAttribute("aSeed",new Ln(s,4));const a=new Ix(this.geometry,new rn({uniforms:this.uniforms,vertexShader:Eb,fragmentShader:Tb,transparent:!0,depthWrite:!1,blending:pr}));a.frustumCulled=!1,t.add(a)}update(e,t){const{quality:i,reducedMotion:r}=this.kit;this.geometry.setDrawRange(0,i==="low"?110:i==="medium"?300:520),this.kit.renderer.getDrawingBufferSize(this.pixels),this.uniforms.uPixels.value=this.pixels.y/2,this.uniforms.uTime.value+=e*(r?.3:1),this.uniforms.uCarried.value=(this.uniforms.uCarried.value+t*(r?.2:.8))%88}}const bb=`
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
}`;function Cb(){const n={uStrength:{value:.2}};return{material:new rn({uniforms:n,vertexShader:bb,fragmentShader:Rb,transparent:!0,depthWrite:!1,blending:pr,side:Gi}),strength:n.uStrength}}class Pb{constructor(e,t){this.kit=e,this.lamp=new zx(16777215,0,13,1.5),this.rings=[],this.next=0,this.power=0,this.fade=6,t.add(this.lamp);const i=new zp(.82,1,40).rotateX(-Math.PI/2);for(let r=0;r<5;r+=1){const s=new mr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:pr,fog:!1}),a=new qe(i,s);a.visible=!1,t.add(a),this.rings.push({mesh:a,look:s,age:1,span:1,size:1})}}at(e,t,i){this.kit.reducedMotion||(this.lamp.color.setHex(t),this.lamp.position.set(e.x,Math.max(1.3,e.y+.9),e.z),this.power=9+9*i,this.fade=9-i*1.6);const r=this.rings[this.next];this.next=(this.next+1)%this.rings.length,r.age=0,r.span=.24+i*.09,r.size=1.3+i*.5,r.look.color.setHex(t),r.mesh.position.set(e.x,.05,e.z),r.mesh.visible=!0}clear(){this.power=0;for(const e of this.rings)e.mesh.visible=!1}update(e){this.power*=Math.max(0,1-e*this.fade),this.lamp.intensity=this.power<.2?0:this.power;for(const t of this.rings){if(!t.mesh.visible)continue;t.age+=e;const i=Math.min(1,t.age/t.span),r=t.size*(.35+.65*(1-(1-i)*(1-i)));t.mesh.scale.set(r,1,r),t.look.opacity=(1-i)*(this.kit.reducedMotion?.25:.5),i>=1&&(t.mesh.visible=!1)}}}class Lb{constructor(e,t,i){this.kit=e,this.chips=[],this.at=new lt,this.place=new G,this.turn=new di,this.euler=new hi,this.size=new G,this.tint=new Ue,this.next=0,this.most=e.quality==="low"?90:220,this.mesh=new Cn(new Ft(1,.35,.7),new ot({roughness:.55,bumpMap:i.grain,bumpScale:.5}),this.most),this.mesh.frustumCulled=!1,this.at.makeScale(0,0,0);for(let r=0;r<this.most;r+=1)this.chips.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,span:1,size:0,turn:0}),this.mesh.setMatrixAt(r,this.at),this.mesh.setColorAt(r,this.tint.setHex(16777215));this.mesh.castShadow=!0,t.add(this.mesh)}burst(e,t,i,r){const s=this.kit.reducedMotion?Math.ceil(t/4):t;for(let a=0;a<s;a+=1){const o=this.chips[this.next],l=Math.random()*Math.PI*2,u=i*(.3+Math.random()*.7);o.x=e.x+(Math.random()-.5)*.7,o.y=e.y+.1,o.z=e.z+(Math.random()-.5)*.7,o.vx=Math.cos(l)*u*.7,o.vy=u*(.6+Math.random()*.8),o.vz=Math.sin(l)*u*.7,o.span=.45+Math.random()*.5,o.life=o.span,o.size=.06+Math.random()*.1,o.turn=Math.random()*6,this.mesh.setColorAt(this.next,this.tint.setHex(r[Math.floor(Math.random()*r.length)])),this.next=(this.next+1)%this.most}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){for(let t=0;t<this.most;t+=1){const i=this.chips[t];if(i.life<=0&&i.size===0)continue;i.life-=e,i.vy-=15*e,i.x+=i.vx*e,i.y=Math.max(.05,i.y+i.vy*e),i.z+=i.vz*e,i.turn+=e*11,i.life<=0&&(i.size=0);const r=i.size*Math.max(0,Math.min(1,i.life/i.span*2));this.turn.setFromEuler(this.euler.set(i.turn,i.turn*.7,0)),this.mesh.setMatrixAt(t,this.at.compose(this.place.set(i.x,i.y,i.z),this.turn,this.size.set(r,r,r)))}this.mesh.instanceMatrix.needsUpdate=!0}}const Ib=[14923884,16053230,12159573],Sg=[22691,16767744,16777215],Db=[16742938,16757504,16773312],Nb=[8208672,11035183,16767744],Ub=[12855323,16757504,12159573,2764081],os={grab:16769162,late:16742938,built:16767744,meatball:16756832,jam:16722458,sign:12572927};class Fb{constructor(e,t,i){this.spot=new G,this.smoulder=0,this.trail=0,this.wreck=new G,this.chips=new Lb(e,t,i),this.flash=new Pb(e,t),this.smoke=new Mg(e,t,!1,110),this.glow=new Mg(e,t,!0,150),this.dust=new Ab(e,t)}grab(e,t){this.chips.burst(e,t?26:12,t?6:3.4,t?Db:Ib),this.flash.at(e,t?os.late:os.grab,t?1.7:1),this.smoke.puff(e,5,{colour:14206112,alpha:.2,size:.5,grow:1.4,span:.55,force:1.8,rise:.8}),t&&this.glow.puff(e,18,{colour:16742938,bright:3,alpha:.9,size:.13,grow:-.4,span:.6,force:5,rise:5,fall:9})}raised(e){this.flash.at(e,os.late,2),this.glow.puff(e,26,{colour:16752688,bright:2.6,alpha:.85,size:.16,grow:-.3,span:.9,force:2.4,rise:6,spread:2})}built(e,t){this.chips.burst(e,40+t*8,7+t*.4,Sg),this.flash.at(e,os.built,2.2),this.glow.puff(e,22,{colour:16765498,bright:2.2,alpha:.8,size:.16,grow:-.2,span:.8,force:6,rise:5,fall:6,spread:1.6})}landed(e){this.spot.set(e.x,-.7,e.z+.2),this.smoke.puff(this.spot,10,{colour:12169892,alpha:.3,size:.8,grow:1.6,span:.8,force:3.2,rise:.5,spread:1.4})}meatball(e){this.chips.burst(e,26,5.5,Nb),this.flash.at(e,os.meatball,1.8),this.smoke.puff(e,8,{colour:15787738,alpha:.32,size:.6,grow:1.8,span:.8,force:1.4,rise:2.4}),this.glow.puff(e,16,{colour:16760928,bright:2.4,alpha:.9,size:.15,grow:-.3,span:.7,force:4,rise:5,fall:7})}steam(e,t){this.trail+=t,!(this.trail<.07)&&(this.trail=0,this.spot.copy(e).setY(e.y+.4),this.smoke.puff(this.spot,1,{colour:16777215,alpha:.2,size:.45,grow:1.6,span:.8,force:.2,rise:1.3}))}close(e){this.flash.at(e,os.sign,1.2),this.chips.burst(e,8,4,Sg)}jam(e){this.chips.burst(e,44,7.5,Ub),this.flash.at(e,os.jam,3),this.glow.puff(e,30,{colour:16734746,bright:4,alpha:1,size:.12,grow:-.5,span:.7,force:8,rise:6,fall:14}),this.smoke.puff(e,12,{colour:3816512,alpha:.42,size:1,grow:1.6,span:1.3,force:2.4,rise:1.8,spread:1}),this.wreck.copy(e),this.smoulder=1.3}clear(){this.flash.clear(),this.smoke.clear(),this.glow.clear(),this.smoulder=0}update(e,t){this.smoulder>0&&(this.smoulder-=e,Math.random()<e*18&&this.smoke.puff(this.wreck,1,{colour:5593182,alpha:.32,size:.9,grow:1.8,span:1.4,force:.6,rise:2.2,spread:1.4})),this.chips.update(e),this.flash.update(e),this.smoke.update(e),this.glow.update(e),this.dust.update(e,t)}}const Ob={touch:"Drag on the left to change lane. Tap Grab as the part crosses the yellow line.",gamepad:"Left stick changes lane. Press A as the part crosses the yellow line.",keyboard:"A and D change lane. Press Space or click as the part crosses the yellow line."},kb=5,Bb=4,zb=5.5,Hb=2.6,Gb=3.2,Vb=3,Wb=3;class Xb{constructor(e){this.kit=e,this.topic=null,this.left=0,this.up=0,this.controlsDue=!1,this.controlsFor="keyboard",this.worthDue=!1,this.sign=0,this.toldSign=!1,this.toldWorth=!1}reset(e){this.topic=null,this.left=0,this.worthDue=!1,this.controlsDue=e}explainWorth(){this.toldWorth||(this.worthDue=!0)}jam(e,t){this.topic==="sign"&&t==="sign"&&(this.toldSign=!0),this.say("jam",e,Hb)}update(e,t,i){if(this.up+=e,this.left-=e,this.topic==="sign"){const r=i.riders.find(s=>s.id===this.sign);if(r&&r.z<Bi+ps)return;this.toldSign=!0,this.topic=null}else this.left<=0&&(this.topic==="worth"&&(this.toldWorth=!0),this.topic=null);if(this.controlsDue||this.topic==="controls"&&t!==this.controlsFor){this.controlsDue=!1,this.controlsFor=t,this.say("controls",Ob[t],kb);return}if(i.phase==="running"){if(!this.toldSign){const r=i.riders.find(s=>s.kind==="sign"&&s.z>-i.speed*Gb&&s.z<Bi);if(r){this.sign=r.id,this.say("sign","Low sign ahead. Be out of its lane when it reaches the line.",Bb);return}}if(!(!this.worthDue||this.topic!==null)){if(this.worthDue=!1,i.lateGrabs>=Wb){this.toldWorth=!0;return}this.say("worth","Grab in the orange to build Worth, which pays Bonus. Earlier grabs chip away at it. Jams reset it.",zb)}}}say(e,t,i){this.topic==="worth"&&(this.up<Vb?this.worthDue=!0:this.toldWorth=!0),this.topic=e,this.left=i,this.up=0,this.kit.hud.say(t,i)}}const yg="#232220",Yb="rgba(248, 247, 244, 0.95)",wg="#0058a3",qb="#ffdb00",$b="#c4281b",Eg="#8b877f",Tg="system-ui, -apple-system, Segoe UI, sans-serif",Kb={good:"#ffdb00",late:"#ffa04d",bad:"#ff9d90"},Ag=31;class Zb{constructor(e){this.kit=e,this.rising=[],this.spot=new G,this.stepAge=9,this.jamAge=9,this.lastStep=0,this.lastJams=0}rise(e,t,i="good",r=1.1){this.rising.push({text:e,at:t.clone(),age:0,mood:i,life:r,pushed:0})}clear(e){var t;this.rising=[],(t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)}draw(e,t,i,r,s,a){const o=e.getContext("2d");if(!o)return;o.clearRect(0,0,e.width,e.height);const l=this.place(t);this.stepAge=r===this.lastStep?this.stepAge+a:0,this.jamAge=s>this.lastJams?0:this.jamAge+a,this.lastStep=r,this.lastJams=s,this.card(o,l,r,s),this.words(o,t,i,l,a)}place(e){const{free:t,width:i,height:r,inset:s}=e,a=e.shape==="short"?44:52,o=372,l=Math.max(s.left,e.objective?e.objective.right:0)+16;let u=i-s.right-16;for(const c of[e.pause,e.counters])c&&c.top+c.bottom<r&&(u=Math.min(u,c.left-16));const f=i/2;if(e.shape!=="upright"&&u-l>=288){const c=Math.min(o,u-l);return{x:Math.max(l,Math.min(u-c,f-c/2)),y:s.top+(e.shape==="short"?8:14),w:c,h:a,stacked:!1}}if(e.shape==="short")return{x:t.left+14,y:t.top+8,w:172,h:68,stacked:!0};const d=Math.min(o,t.right-t.left-24);return{x:(t.left+t.right-d)/2,y:t.top+10,w:d,h:a,stacked:!1}}card(e,t,i,r){e.fillStyle=Yb,e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,14),e.fill();const s=t.stacked?118:Math.min(118,t.w*.34),a=(t.w-(t.stacked?0:s)-14)/Kn.length,o=t.stacked?42:t.h,l=t.y+o/2,u=this.kit.reducedMotion,f=u?1:Math.min(1,.45+this.stepAge*4.5),d=u?0:Math.max(0,1-this.stepAge*5)*.22,c=(i+Kn.length-1)%Kn.length;Kn.forEach((h,m)=>{const M=t.x+8+a*(m+.5);if(m===i){const y=(a-2)*f,A=(o-10)*f;e.fillStyle=qb,e.beginPath(),e.roundRect(M-y/2,t.y+o/2-A/2,y,A,9*f),e.fill()}this.icon(e,h,M,l,o*.6*Math.min(1,a/34)*(m===c?1+d:1),m<i?"done":m===i?"next":"later")});const p=t.stacked?t.x+4:t.x+t.w-s,v=t.stacked?t.y+o+11:l;e.fillStyle=yg,e.font=`600 13px ${Tg}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Jams",p+8,v+.5);const x=(s-52)/Ca,_=Math.min(8.5,x*.42);for(let h=0;h<Ca;h+=1){const m=p+46+x*(h+.5),M=h===r-1&&!u?_*(1+Math.max(0,1-this.jamAge*3)*.18):_;e.beginPath(),e.arc(m,v,M,0,Math.PI*2),e.lineWidth=2,h<r?(e.fillStyle=$b,e.fill(),e.strokeStyle="#ffffff",e.beginPath(),e.moveTo(m-_*.42,v-_*.42),e.lineTo(m+_*.42,v+_*.42),e.moveTo(m+_*.42,v-_*.42),e.lineTo(m-_*.42,v+_*.42),e.stroke()):(e.strokeStyle=Eg,e.stroke())}}icon(e,t,i,r,s,a){const o=t==="side"?s*.3:t==="shelf"?s*.82:s*.74,l=t==="shelf"?s*.28:s;if(e.lineWidth=a==="next"?2.4:1.8,e.strokeStyle=a==="later"?Eg:a==="done"?wg:yg,e.fillStyle=a==="done"?wg:"#ffffff",e.beginPath(),e.rect(i-o/2,r-l/2,o,l),e.fill(),e.stroke(),a==="done"){e.strokeStyle="#ffffff",e.lineWidth=2.2,e.beginPath(),e.moveTo(i-4,r),e.lineTo(i-1,r+3.4),e.lineTo(i+4.4,r-3.4),e.stroke();return}if(e.lineWidth=1.4,t==="side"){e.fillStyle=e.strokeStyle;for(let u=-2;u<=2;u+=1)e.beginPath(),e.arc(i,r+u*s*.17,1.3,0,Math.PI*2),e.fill()}else if(t==="back"){e.beginPath();for(const u of[-1,1])e.moveTo(i+u*o/6,r-l/2),e.lineTo(i+u*o/6,r+l/2);e.stroke()}}words(e,t,i,r,s){const{free:a,width:o,height:l}=t;this.rising=this.rising.filter(f=>f.age<f.life),e.font=`800 26px ${Tg}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";const u=[];for(let f=this.rising.length-1;f>=0;f-=1){const d=this.rising[f];d.age+=s,this.spot.copy(d.at).project(i);const c=e.measureText(d.text).width/2+10,p=Math.max(a.left+c,Math.min(a.right-c,(this.spot.x*.5+.5)*o)),x=(p-c>r.x+r.w||p+c<r.x?a.top:Math.max(a.top,r.y+r.h))+22,_=this.kit.reducedMotion?0:d.age*46,h=Math.max(x,Math.min(a.bottom-20,(.5-this.spot.y*.5)*l-_)-d.pushed);let m=h;for(const M of u)p-c<M.right&&p+c>M.left&&Math.abs(m-M.y)<Ag&&(m=M.y-Ag);d.pushed+=h-m,!(m<x-.5)&&(u.push({left:p-c,right:p+c,y:m}),e.globalAlpha=Math.max(0,Math.min(1,(d.life-d.age)*3)),e.lineWidth=6,e.strokeStyle="rgba(12, 24, 38, 0.85)",e.strokeText(d.text,p,m),e.fillStyle=Kb[d.mood],e.fillText(d.text,p,m))}e.globalAlpha=1}}const ja=new G;function ri(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ja.copy(e),ja[i]=0,ja.normalize();const u=.5*a/(a+o),f=1-ja.angleTo(n)/l;return Math.sign(ja[t])===1?f*u:o/(a+o)+u+u*(1-f)}class Nr extends Ft{constructor(e=1,t=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new G,u=new G,f=new G(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,c=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,x=new G,_=.5/a;for(let h=0,m=0;h<d.length;h+=3,m+=2)switch(l.fromArray(d,h),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),d[h+0]=f.x*Math.sign(l.x)+u.x*s,d[h+1]=f.y*Math.sign(l.y)+u.y*s,d[h+2]=f.z*Math.sign(l.z)+u.z*s,c[h+0]=u.x,c[h+1]=u.y,c[h+2]=u.z,Math.floor(h/v)){case 0:x.set(1,0,0),p[m+0]=ri(x,u,"z","y",s,i),p[m+1]=1-ri(x,u,"y","z",s,t);break;case 1:x.set(-1,0,0),p[m+0]=1-ri(x,u,"z","y",s,i),p[m+1]=1-ri(x,u,"y","z",s,t);break;case 2:x.set(0,1,0),p[m+0]=1-ri(x,u,"x","z",s,e),p[m+1]=ri(x,u,"z","x",s,i);break;case 3:x.set(0,-1,0),p[m+0]=1-ri(x,u,"x","z",s,e),p[m+1]=1-ri(x,u,"z","x",s,i);break;case 4:x.set(0,0,1),p[m+0]=1-ri(x,u,"x","y",s,e),p[m+1]=1-ri(x,u,"y","x",s,t);break;case 5:x.set(0,0,-1),p[m+0]=ri(x,u,"x","y",s,e),p[m+1]=1-ri(x,u,"y","x",s,t);break}}static fromJSON(e){return new Nr(e.width,e.height,e.depth,e.segments,e.radius)}}function Qb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let u=0;for(let f=0;f<n.length;++f){const d=n[f];let c=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==n[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(d.morphAttributes[v]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,f),u+=v}}if(t){let f=0;const d=[];for(let c=0;c<n.length;++c){const p=n[c].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+f);f+=n[c].attributes.position.count}l.setIndex(d)}for(const f in s){const d=bg(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in a){const d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let c=0;c<d;++c){const p=[];for(let x=0;x<a[f].length;++x)p.push(a[f][x][c]);const v=bg(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function bg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const f=n[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const a=new e(s),o=new Ln(a,t,i);let l=0;for(let u=0;u<n.length;++u){const f=n[u];if(f.isInterleavedBufferAttribute){const d=l/t;for(let c=0,p=f.count;c<p;c++)for(let v=0;v<t;v++){const x=f.getComponent(c,v);o.setComponent(c+d,v,x)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}function Ae(n,e,t,i=0,r=0,s=0){return new Ft(n,e,t).translate(i,r,s)}function Ar(n,e=0,t=0,i=0,r=16){return new gr(n,r,Math.ceil(r*.7)).translate(e,t,i)}function Oi(n,e,t=0,i=0,r=0){return new kp(n,e,5,12).translate(t,i,r)}function mt(n){const e=n.map(t=>t.index?t.toNonIndexed():t);return Qb(e)??n[0]}function ds(n){const e=new Ue;return mt(n.map(([t,i])=>{const r=t.index?t.toNonIndexed():t;e.setHex(i);const s=r.getAttribute("position").count,a=new Float32Array(s*3);for(let o=0;o<s;o+=1)a[o*3]=e.r,a[o*3+1]=e.g,a[o*3+2]=e.b;return r.setAttribute("color",new Ln(a,3)),r}))}const Au="#0058a3",jo="#ffdb00";function Nn(n,e,t,i,r=!0){const s=n.canvas2d(e,t),a=s.getContext("2d");a&&i(a,e,t);const o=new Q1(s);return o.wrapS=Xo,o.wrapT=Xo,o.anisotropy=4,r&&(o.colorSpace=$n),o}function pi(n,e,t,i,r,s){for(let a=0;a<i;a+=1){const o=Math.random()<.5?0:255;n.fillStyle=`rgba(${o}, ${o}, ${o}, ${(Math.random()*r).toFixed(3)})`;const l=1+Math.random()*s;n.fillRect(Math.random()*e,Math.random()*t,l,l)}}function Rg(n,e,t,i=!0){return Nn(n,256,256,(r,s,a)=>{r.fillStyle=e,r.fillRect(0,0,s,a),r.strokeStyle=t;for(let o=0;o<46;o+=1){const l=Math.random()*s,u=(Math.random()-.5)*14;r.globalAlpha=.08+Math.random()*.22,r.lineWidth=.6+Math.random()*1.8,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+u,a*.33,l-u,a*.66,l,a),r.stroke()}for(let o=0;o<2;o+=1){const l=30+Math.random()*(s-60),u=Math.random()*a;for(let f=9;f>1;f-=2)r.globalAlpha=.22,r.lineWidth=1.2,r.beginPath(),r.ellipse(l,u,f*.6,f*1.5,0,0,Math.PI*2),r.stroke()}r.globalAlpha=1,pi(r,s,a,700,.05,1)},i)}function Jb(n){return Nn(n,256,256,(e,t,i)=>{e.fillStyle="#b98a55",e.fillRect(0,0,t,i),pi(e,t,i,2600,.09,2),e.fillStyle="rgba(232, 205, 160, 0.75)",e.fillRect(t*.44,0,t*.12,i),e.fillStyle="#4a3018",e.font="800 44px system-ui, sans-serif",e.textAlign="left",e.fillText("FLAT",12,52),e.fillText("BOX",12,94),e.lineWidth=9,e.strokeStyle="#4a3018";for(const r of[178,220])e.beginPath(),e.moveTo(r,236),e.lineTo(r,180),e.moveTo(r-14,198),e.lineTo(r,180),e.lineTo(r+14,198),e.stroke()})}function jb(n){return Nn(n,512,256,(e,t,i)=>{e.fillStyle="#2b3036",e.fillRect(0,0,t,i),pi(e,t,i,5e3,.08,2),e.fillStyle="rgba(0, 0, 0, 0.35)";for(let r=0;r<i;r+=32)e.fillRect(0,r,t,4);e.strokeStyle="rgba(205, 220, 235, 0.32)",e.lineWidth=9;for(let r=0;r<3;r+=1){const s=t*(r+.5)/3;e.beginPath(),e.moveTo(s-26,108),e.lineTo(s,142),e.lineTo(s+26,108),e.stroke()}e.fillStyle="rgba(205, 220, 235, 0.16)";for(const r of[t/3,t*2/3])for(let s=0;s<i;s+=64)e.fillRect(r-2,s,4,34)})}function eR(n){return Nn(n,512,512,(e,t,i)=>{e.fillStyle="#8d949b",e.fillRect(0,0,t,i);for(let r=0;r<60;r+=1){const s=Math.random()*t,a=Math.random()*i,o=20+Math.random()*90,l=e.createRadialGradient(s,a,0,s,a,o),u=Math.random()<.5?"40, 48, 56":"190, 198, 206";l.addColorStop(0,`rgba(${u}, 0.12)`),l.addColorStop(1,`rgba(${u}, 0)`),e.fillStyle=l,e.fillRect(s-o,a-o,o*2,o*2)}pi(e,t,i,5e3,.1,1.5),e.fillStyle="rgba(30, 36, 42, 0.45)",e.fillRect(0,0,t,3),e.fillRect(0,0,3,i)})}function tR(n){return Nn(n,256,256,(e,t,i)=>{e.fillStyle="#808080",e.fillRect(0,0,t,i),pi(e,t,i,9e3,.22,2)},!1)}function Md(n,e){return Nn(n,512,320,(t,i,r)=>{t.fillStyle=e.ground==="blue"?Au:jo,t.fillRect(0,0,i,r),t.fillStyle=e.ground==="blue"?jo:Au,e.oval?(t.beginPath(),t.ellipse(i/2,r/2,i*.47,r*.43,0,0,Math.PI*2),t.fill(),t.fillStyle=Au):t.fillRect(0,r-22,i,22),t.textAlign="center",t.textBaseline="middle";const s=e.lines.length>1?112:170;t.font=`800 ${s}px system-ui, sans-serif`,e.lines.forEach((a,o)=>{const l=(e.oval?r:r-22)/2+(o-(e.lines.length-1)/2)*s*1.02;t.fillText(a,i/2,l+(e.oval?8:0),e.oval?i*.76:i-40)})})}function nR(n){return Nn(n,512,290,(e,t,i)=>{e.fillStyle="#c4281b",e.fillRect(0,0,t,i),e.fillStyle=jo,e.fillRect(26,26,t-52,i-52),e.fillStyle="#1b1d20",e.font="800 128px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("LOW",t/2,i/2+6,250);for(const r of[-1,1]){const s=t/2+r*206;e.beginPath(),e.moveTo(s,i/2),e.lineTo(s-r*54,i/2-58),e.lineTo(s-r*54,i/2+58),e.closePath(),e.fill()}})}function iR(n){return Xp(n,jo,"#1b1d20")}function Xp(n,e,t){return Nn(n,128,128,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),i.fillStyle=t;for(const a of[-128,0,128])i.beginPath(),i.moveTo(a,s),i.lineTo(a+64,s),i.lineTo(a+192,0),i.lineTo(a+128,0),i.closePath(),i.fill();pi(i,r,s,500,.08,2)})}function Ls(n,e,t,i){return Nn(n,e,t,i,!1)}function rR(n){return Ls(n,256,256,(e,t,i)=>{e.fillStyle="#7c7c7c",e.fillRect(0,0,t,i),e.fillStyle="rgba(0, 0, 0, 0.12)";for(let r=0;r<t;r+=8)e.fillRect(r,0,3,i);pi(e,t,i,1800,.14,2),e.fillStyle="#a8a8a8",e.fillRect(t*.44,0,t*.12,i),e.fillStyle="#1c1c1c",e.fillRect(t*.495,0,3,i),e.fillRect(0,0,t,4),e.fillRect(0,0,4,i)})}function sR(n){return Ls(n,128,128,(e,t,i)=>{e.fillStyle="#808080",e.fillRect(0,0,t,i);for(let r=0;r<420;r+=1){const s=Math.floor(70+Math.random()*120);e.fillStyle=`rgba(${s}, ${s}, ${s}, 0.5)`,e.fillRect(Math.random()*t-30,Math.random()*i,30+Math.random()*90,1)}})}function aR(n){return Ls(n,128,128,(e,t,i)=>{e.fillStyle="#5a5a5a",e.fillRect(0,0,t,i);for(let r=0;r<i;r+=8)for(let s=0;s<t;s+=8){const a=(s+r)%16===0;e.fillStyle=a?"#b4b4b4":"#8c8c8c",a?e.fillRect(s+1,r+2,7,4):e.fillRect(s+2,r+1,4,7)}})}function oR(n){return Ls(n,128,128,(e,t,i)=>{e.fillStyle="#606060",e.fillRect(0,0,t,i),pi(e,t,i,700,.16,1.5),e.strokeStyle="#d0d0d0",e.lineWidth=6,e.lineCap="round";for(let r=0;r<4;r+=1)for(let s=0;s<4;s+=1){const a=(s+r)%2===0?1:-1,o=s*32+16,l=r*32+16;e.beginPath(),e.moveTo(o-7,l-7*a),e.lineTo(o+7,l+7*a),e.stroke()}})}function lR(n){return Ls(n,512,256,(e,t,i)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,t,i),pi(e,t,i,2600,.2,2),e.fillStyle="#2a2a2a";for(let r=0;r<i;r+=32)e.fillRect(0,r,t,5);e.fillStyle="rgba(0, 0, 0, 0.25)";for(let r=0;r<t;r+=12)e.fillRect(r,0,2,i);e.strokeStyle="#e8e8e8",e.lineWidth=9;for(let r=0;r<3;r+=1){const s=t*(r+.5)/3;e.beginPath(),e.moveTo(s-26,108),e.lineTo(s,142),e.lineTo(s+26,108),e.stroke()}})}function uR(n){return Ls(n,512,512,(e,t,i)=>{e.fillStyle="#8c8c8c",e.fillRect(0,0,t,i),pi(e,t,i,5e3,.22,2),e.strokeStyle="rgba(20, 20, 20, 0.6)",e.lineWidth=1.2;for(let r=0;r<5;r+=1){let s=Math.random()*t,a=Math.random()*i;e.beginPath(),e.moveTo(s,a);for(let o=0;o<9;o+=1)s+=(Math.random()-.5)*60,a+=Math.random()*34,e.lineTo(s,a);e.stroke()}e.fillStyle="#101010",e.fillRect(0,0,t,4),e.fillRect(0,0,4,i)})}function cR(n){return Ls(n,256,256,(e,t,i)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,t,i);for(let r=0;r<26;r+=1){const s=Math.random()*t,a=Math.random()*i,o=18+Math.random()*60,l=e.createRadialGradient(s,a,0,s,a,o);l.addColorStop(0,"rgba(60, 60, 60, 0.32)"),l.addColorStop(1,"rgba(40, 40, 40, 0)"),e.fillStyle=l,e.fillRect(s-o,a-o,o*2,o*2)}e.strokeStyle="rgba(235, 235, 235, 0.35)",e.lineWidth=7;for(const r of[70,96])e.beginPath(),e.moveTo(r,0),e.quadraticCurveTo(r+26,i/2,r,i),e.stroke()})}function fR(n){return Nn(n,32,64,(e,t,i)=>{e.fillStyle=Au,e.fillRect(0,0,t,i),pi(e,t,i,140,.14,2),e.fillStyle="#04233f",e.fillRect(11,14,10,24)})}function hR(n){return Nn(n,16,64,(e,t,i)=>{e.fillStyle="#10151b",e.fillRect(0,0,t,i);const r=e.createLinearGradient(0,0,0,34);r.addColorStop(0,"rgba(255, 255, 255, 0)"),r.addColorStop(1,"rgba(255, 255, 255, 1)"),e.fillStyle=r,e.fillRect(3,6,10,28)})}function dR(n){return Nn(n,64,128,(e,t,i)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,t,i),pi(e,t,i,500,.1,1.5),e.fillStyle="rgba(255, 244, 200, 0.95)",e.fillRect(0,18,t,6),e.fillRect(0,i-26,t,6),e.fillStyle="rgba(40, 32, 24, 0.55)",e.fillRect(14,38,t-28,26)})}function pR(n){return Nn(n,64,256,(e,t,i)=>{e.fillStyle=jo,e.fillRect(0,0,t,i);for(let r=0;r<120;r+=1)e.fillStyle=`rgba(70, 82, 94, ${(.15+Math.random()*.5).toFixed(2)})`,e.fillRect(Math.random()*t,Math.random()*i,2+Math.random()*12,1+Math.random()*3)})}function mR(n){return Nn(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);for(let s=0;s<=8;s+=1)r.addColorStop(s/8,`rgba(255, 255, 255, ${Math.pow(1-s/8,1.9).toFixed(3)})`);e.fillStyle=r,e.fillRect(0,0,t,i)})}function gR(n){return Nn(n,128,128,(e,t,i)=>{const r=e.createImageData(t,i);for(let s=0;s<i;s+=1)for(let a=0;a<t;a+=1){const o=Math.abs((a+.5)/t-.5)*2,l=Math.abs((s+.5)/i-.5)*2,u=d=>{const c=Math.max(0,Math.min(1,(1-d)/.42));return c*c*(3-2*c)},f=(s*t+a)*4;r.data[f]=255,r.data[f+1]=255,r.data[f+2]=255,r.data[f+3]=Math.round(255*u(o)*u(l))}e.putImageData(r,0,0)})}const oi={w:.5,t:.1,l:2.3},ar={w:1.5,t:.1,l:.46},yi={w:1.66,t:.07,l:2.3};function vR(n){const e=new gr(n,40,28),t=e.getAttribute("position"),i=new G;for(let r=0;r<t.count;r+=1){i.set(t.getX(r),t.getY(r),t.getZ(r));const s=Math.sin(i.x*11+1)*Math.sin(i.y*13+2)*Math.sin(i.z*12+3)*.05+Math.sin(i.x*23)*Math.sin(i.y*27+1)*Math.sin(i.z*25)*.028;i.multiplyScalar(1+s),t.setXYZ(r,i.x,i.y,i.z)}return e.computeVertexNormals(),e}function _R(n,e){const{grain:t,birch:i,white:r,walnut:s,kraft:a,steel:o}=e,l=e.paint(3108784,.32,0),u=e.paint(2764081,.6,.2),f=e.paint(9051928,.38,.1),d=e.paint(6262581,.75,0),c=new ot({color:10476784,roughness:.05,metalness:.35,transparent:!0,opacity:.58,bumpMap:t,bumpScale:.05,envMapIntensity:2.4}),p=new ot({color:8208672,roughness:.6,bumpMap:t,bumpScale:4}),v=new ot({color:4858384,roughness:.12,bumpMap:t,bumpScale:.6,envMapIntensity:2}),x=new ot({map:nR(n),roughness:.4,bumpMap:t,bumpScale:.2,emissive:16730650,emissiveIntensity:.14}),_=new ot({color:16726560,emissive:16722448,emissiveIntensity:2.6,roughness:.3,bumpMap:t,bumpScale:.1}),h=new ot({map:Xp(n,"#ff3b1f","#5c0d05"),color:16777215,emissive:16722448,emissiveIntensity:.45,roughness:.8,transparent:!0,opacity:.74,depthWrite:!1,bumpMap:t,bumpScale:.3}),m=()=>{const E=[];for(let g=0;g<9;g+=1)for(const S of[-.16,.16])E.push(new At(.024,.024,.012,8).translate(S,oi.t/2+.002,-.92+g*.23));return E},M=()=>{const E=[];for(let g=0;g<16;g+=1){const S=g*2.4,I=1-(g+.5)/8,b=Math.sqrt(1-I*I)*.515;E.push(Ae(.07,.018,.035).rotateY(S).translate(Math.cos(S)*b,I*.515,Math.sin(S)*b))}return E},y={side:[[new Nr(oi.w,oi.t,oi.l,2,.02),i],[mt([...m(),Ae(oi.w+.01,.012,.05,0,oi.t/2+.004)]),u]],shelf:[[new Nr(ar.w,ar.t,ar.l,2,.02),r],[mt([-.12,.12].flatMap(E=>[-1,1].map(g=>new At(.022,.022,.1,10).rotateZ(Math.PI/2).translate(g*ar.w/2,0,E)))),o]],back:[[new Nr(yi.w,yi.t,yi.l,1,.012),s],[mt([Ae(.03,.01,yi.l,-1.66/6,yi.t/2+.004),Ae(.03,.01,yi.l,yi.w/6,yi.t/2+.004),Ae(yi.w,.012,.05,0,yi.t/2+.004)]),r]],box:[[new Nr(1.5,.42,1.9,2,.03),a],[mt([Ae(1.52,.43,.1,0,.002,.72),Ae(1.52,.43,.1,0,.002,-.72)]),l]],door:[[mt([Ae(.12,.12,2.3,-.3),Ae(.12,.12,2.3,.3),Ae(.72,.12,.14,0,0,-1.08),Ae(.72,.12,.14,0,0,1.08),Ae(.6,.12,.08)]),f],[Ae(.5,.05,2.1),c],[new gr(.075,12,8).translate(.3,.11,.35),o]],meatball:[[vR(.5),p],[new gr(.525,28,12,0,Math.PI*2,0,.95),v],[mt(M()),d]],sign:[[new Nr(1.62,.92,.1,2,.04).translate(0,.78,0),x],[mt([Ae(.05,7,.05,-.6,4.7),Ae(.05,7,.05,.6,4.7),Ae(1.7,.08,.16,0,1.27),Ae(1.7,.08,.16,0,.29)]),f],[mt([new At(.075,.09,.13,14).translate(-.74,1.37,0),new At(.075,.09,.13,14).translate(.74,1.37,0)]),_],[new nn(1.9,1.5).rotateX(-Math.PI/2).translate(0,.02,0),h]]},A=new ot({color:16767744,emissive:16761856,emissiveIntensity:.8,roughness:.5,transparent:!0,opacity:.5,depthWrite:!1,bumpMap:t,bumpScale:.1});return{ghostMaterial:A,make(E){const g=new $t;for(const[S,I]of y[E]){const b=new qe(S,I);b.castShadow=I!==c&&I!==h&&I!==d&&I!==u,b.receiveShadow=!0,g.add(b)}return g},pieces(E){return y[E]},ghost(E){return new qe(y[E][0][0],A)}}}const Rf={side:.06,shelf:.06,back:.045,box:.22,door:.07,meatball:.5,sign:0},xR={side:[.8,2.7],shelf:[1.85,.8],back:[2,2.7],box:[1.95,2.4],door:[1.05,2.7],meatball:[1.15,1.15],sign:[0,0]};function MR(n){if(n.phase!=="running")return;const e=n.target(),t=-n.speed*.9;let i=e&&e.z>t?e.lane:n.lane;const r=n.signIn(i);r&&r.z>t&&(!e||r.z>e.z)&&(i=Math.abs(n.lane-r.lane)===1?n.lane:r.lane>0?r.lane-1:Math.min(wo-1,r.lane+1)),i!==n.lane&&n.shift(Math.sign(i-n.lane)),e&&e.lane===n.lane&&Math.abs(e.z)<Math.max(.25,n.speed*.012)&&n.grab()}const bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ll{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SR=new Gp(-1,1,1,-1,0,1);class yR extends an{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const wR=new yR;class Yp{constructor(e){this._mesh=new qe(wR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sd extends ll{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ko.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yp(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cg extends ll{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class ER extends ll{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class TR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new He);this._width=i.width,this._height=i.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sd(bu),this.copyPass.material.blending=Ms,this.timer=new cw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cg!==void 0&&(a instanceof Cg?i=!0:a instanceof ER&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class AR extends ll{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ko.clone(jl.uniforms),this.material=new Ox({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new Yp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ep?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const bR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pa extends ll{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(s,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new yn(s,a,{type:Mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const c=new yn(s,a,{type:Mn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),a=Math.round(a/2)}const o=bR;this.highPassUniforms=Ko.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new He(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ko.clone(bu.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader,premultipliedAlpha:!0,blending:pr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new mr,this._fsQuad=new Yp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new He(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new rn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,RR=`
uniform sampler2D tScene;
varying vec2 vUv;
void main() { gl_FragColor = vec4(clamp(texture2D(tScene, vUv).rgb, vec3(0.0), vec3(24.0)), 1.0); }`,CR=`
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
}`;class PR{constructor(e,t,i){this.kit=e,this.scene=t,this.camera=i,this.target=null,this.composer=null,this.bloom=null,this.samples=-1,this.size=new He,this.drawn=new He,this.uniforms={tDiffuse:{value:null},uAlarm:{value:0},uWarm:{value:0},uTime:{value:0}},this.taken={tScene:{value:null}}}update(e,t,i){this.uniforms.uAlarm.value=t,this.uniforms.uWarm.value+=(i-this.uniforms.uWarm.value)*Math.min(1,e*3),this.kit.reducedMotion||(this.uniforms.uTime.value=(this.uniforms.uTime.value+e*7)%10)}render(e){if(this.kit.quality==="low"){this.release(),e.render(this.scene,this.camera);return}e.getDrawingBufferSize(this.size);const t=this.kit.quality==="high"?4:2;t!==this.samples&&this.release(),(!this.composer||!this.target)&&this.build(e,t),!(!this.composer||!this.target||!this.bloom)&&(this.size.equals(this.drawn)||(this.drawn.copy(this.size),this.target.setSize(this.size.x,this.size.y),this.composer.renderTarget1.setSize(this.size.x,this.size.y),this.composer.renderTarget2.setSize(this.size.x,this.size.y),this.bloom.setSize(Math.ceil(this.size.x/2),Math.ceil(this.size.y/2))),e.setRenderTarget(this.target),e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(null),this.composer.render())}build(e,t){const{x:i,y:r}=this.size;this.samples=t,this.drawn.set(0,0),this.target=new yn(i,r,{type:Mn,samples:t}),this.taken.tScene.value=this.target.texture,this.composer=new TR(e,new yn(i,r,{type:Mn,depthBuffer:!1})),this.bloom=new Pa(new He(i/2,r/2),.3,.5,1),this.composer.addPass(new Sd(new rn({uniforms:this.taken,vertexShader:Pg,fragmentShader:RR,depthTest:!1,depthWrite:!1}))),this.composer.addPass(this.bloom),this.composer.addPass(new AR),this.composer.addPass(new Sd(new rn({uniforms:this.uniforms,vertexShader:Pg,fragmentShader:CR,depthTest:!1,depthWrite:!1})))}release(){var e;if(this.composer){for(const t of this.composer.passes)t.dispose();this.composer.dispose(),(e=this.target)==null||e.dispose(),this.composer=null,this.target=null,this.bloom=null,this.samples=-1}}}const Cf=1.05,Lg=48,LR=["side","shelf","back","box","door","meatball","sign"];class IR{constructor(e,t,i,r){this.kit=e,this.scene=t,this.parts=i,this.spare=new Map,this.live=new Map,this.loose=[],this.rolled=0,this.warming=4,this.unseen=[],this.spot=new lt,this.flat=new di,this.place=new G,this.size=new G;const{geometry:s,material:a}=r.patch(1,1,.62);this.patches=new Cn(s,a,Lg),this.patches.frustumCulled=!1,this.patches.renderOrder=-1,this.patches.count=0,t.add(this.patches)}warm(){if(this.warming!==0){if(this.warming-=1,this.unseen.length===0)for(const e of LR){const t=this.borrow(e);t.position.set(0,-4,-6),this.unseen.push({kind:e,group:t})}if(!(this.warming>0)){for(const e of this.unseen)this.giveBack(e.kind,e.group);this.unseen.length=0}}}sync(e,t){this.rolled+=t;const i=new Set;let r=0;for(const s of e){i.add(s.id);let a=this.live.get(s.id);a||(a={kind:s.kind,group:this.borrow(s.kind)},this.live.set(s.id,a));const{group:o}=a,l=s.z>Qo+6&&s.age<.3?Math.pow(1-s.age/.3,2)*2.6:0,u=Math.sin(s.id*12.9898)*.07,f=Math.max(0,s.z-Jo-.1),d=f*f*.7;if(s.kind==="meatball"){const c=Math.abs(Math.sin(this.rolled*.9))*.45;o.position.set(Br(s.lane)+Math.sin(this.rolled*.5)*.14,Rf.meatball+c+l-d,s.z),o.rotation.set(this.rolled*1.6,0,0)}else if(s.kind==="sign"){const c=Math.max(0,Math.min(1,(Qo+11-s.z)/8)),p=Math.max(0,s.z-ps),v=c*c*4+p*p*1.5+p*.9,x=this.kit.reducedMotion?0:Math.sin(this.rolled*.45+s.id)*.06;o.position.set(Br(s.lane),0,s.z),o.rotation.set(0,0,0),o.children.forEach((_,h)=>{h<3?(_.position.y=v,_.rotation.x=x):_.visible=p===0&&c<1})}else{const c=this.kit.reducedMotion||t===0?0:Math.abs(Math.sin(this.rolled*2.6+s.id*1.7))*Math.min(.022,t*.09);o.position.set(Br(s.lane),Rf[s.kind]+l-d+c,s.z),o.rotation.set(Math.min(1.3,f*.75),u,0)}if(o.scale.setScalar(Math.max(.01,Math.min(1,(2.3-f)*1.4))),s.kind!=="sign"&&f===0&&r<Lg){const[c,p]=xR[s.kind],x=1/(1+(o.position.y-Rf[s.kind])*1.6);this.patches.setMatrixAt(r,this.spot.compose(this.place.set(o.position.x,.013,s.z),this.flat,this.size.set(c*x,1,p*x))),r+=1}}this.patches.count=r,this.patches.instanceMatrix.needsUpdate=!0;for(const[s,a]of this.live)i.has(s)||(this.live.delete(s),this.giveBack(a.kind,a.group))}at(e){const t=this.live.get(e.id);return t?t.group.position.clone():new G(Br(e.lane),.1,e.z)}scatter(e){const t=this.kit.reducedMotion;for(const[i,{kind:r,group:s}]of this.live){const a=Math.max(.35,1-Math.abs(s.position.z-e.z)/22),o=i===e.id?1.5:a;this.loose.push({kind:r,group:s,age:0,speed:new G((s.position.x*.9+(Math.random()-.5)*3)*o,(t?2:5+Math.random()*4)*o,(Math.random()-.7)*4*o),spin:new G(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(t?1:12*o)})}this.live.clear()}update(e){for(const t of this.loose)t.age+=e,t.speed.y-=21*e,t.group.position.addScaledVector(t.speed,e),t.group.rotation.x+=t.spin.x*e,t.group.rotation.y+=t.spin.y*e,t.group.rotation.z+=t.spin.z*e,t.group.position.y<.15&&t.speed.y<0&&(t.group.position.y=.15,t.speed.y*=-.35,t.spin.multiplyScalar(.5)),t.group.scale.setScalar(Math.max(.01,Math.min(1,(Cf-t.age)*4)));for(const t of this.loose)t.age>=Cf&&this.giveBack(t.kind,t.group);this.loose=this.loose.filter(t=>t.age<Cf)}clear(){for(const[,e]of this.live)this.giveBack(e.kind,e.group);this.live.clear();for(const e of this.loose)this.giveBack(e.kind,e.group);this.loose=[]}borrow(e){var i;const t=((i=this.spare.get(e))==null?void 0:i.pop())??this.parts.make(e);return t.visible=!0,t.scale.setScalar(1),t.parent||this.scene.add(t),t}giveBack(e,t){t.visible=!1;const i=this.spare.get(e);i?i.push(t):this.spare.set(e,[t])}}const ls=n=>Math.floor(Math.random()*n);class DR{constructor(e){this.events=e,this.phase="running",this.riders=[],this.lane=1,this.built=0,this.meatballs=0,this.bonus=0,this.jams=0,this.parts=0,this.lateGrabs=0,this.topWorth=1,this.heat=0,this.step=0,this.moved=0,this.flow=0,this.time=0,this.lastJam={kind:"box",cause:"wrong",need:"side"},this.shiftRules=_g(void 0),this.nextId=1,this.timer=0,this.busy=0,this.tailZ=0,this.planStep=0,this.planBuilt=0,this.restedLast=!0,this.lastLane=1,this.untilMeatball=9,this.untilSign=3,this.between=!1,this.stepped=9,this.leftLane=1}get score(){return this.built}get need(){return Kn[this.step]}get speed(){return xg(this.shiftRules,this.built)}get reach(){return xb(this.shiftRules,this.speed)}get mostHeat(){return(this.shiftRules.mostWorth-this.shiftRules.worth)*Jl}get worth(){return this.shiftRules.worth+Math.floor(this.heat/Jl)}get streak(){return this.atMost?1:this.heat%Jl/Jl}get health(){return Math.max(0,1-this.jams/Ca)}get progress(){return Mb(this.built)}get atMost(){return this.heat>=this.mostHeat}get warmth(){return this.heat/this.mostHeat}get jamLeft(){return this.phase==="jammed"?this.timer/vg:0}start(e,t=3.1){this.shiftRules=_g(e),this.phase="running",this.lane=1,this.built=0,this.meatballs=0,this.bonus=0,this.jams=0,this.parts=0,this.lateGrabs=0,this.heat=0,this.topWorth=this.worth,this.step=0,this.time=0,this.busy=0,this.timer=0,this.untilMeatball=8+ls(4),this.untilSign=2+ls(2),this.stepped=9,this.leftLane=1,this.lastLane=1,this.flow=this.speed,this.fill(t)}shift(e){const t=Math.max(0,Math.min(wo-1,this.lane+e));return t===this.lane?!1:(this.leftLane=this.lane,this.stepped=0,this.lane=t,!0)}under(){let e=null,t=this.reach;for(const i of this.riders){if(i.kind==="sign")continue;const r=Math.abs(i.z-Bi);i.lane===this.lane&&r<=t&&(e=i,t=r)}return e}isLate(e){return e.z-Bi>=this.reach*xd}grab(){if(this.phase!=="running"||this.busy>0)return;const e=this.under();if(!e){this.busy=_d,this.events.whiff();return}if(this.busy=pb,e.kind==="meatball")this.remove(e),this.meatballs+=1,this.bonus+=this.worth,this.events.meatball(e,this.worth);else if(e.kind===this.need){this.remove(e),this.parts+=1;const t=this.isLate(e),i=this.worth;t&&(this.lateGrabs+=1),this.heat=Math.max(0,Math.min(this.mostHeat,this.heat+(t?1:-.25))),this.topWorth=Math.max(this.topWorth,this.worth),this.events.grabbed(e,this.step,t?"late":"safe"),this.worth>i&&this.events.raised(this.worth),this.step+=1,this.step>=Kn.length&&(this.step=0,this.built+=1,this.bonus+=this.worth,this.events.built(this.built,this.worth))}else e.kind!=="sign"&&this.jam(e,e.kind,"wrong")}update(e){if(this.time+=e,this.busy=Math.max(0,this.busy-e),this.stepped+=e,this.phase==="jammed"||this.phase==="failing"){if(this.flow=Math.max(0,this.flow-e*60),this.moved=0,this.timer-=e,this.timer>0)return;if(this.phase==="failing"){this.phase="over",this.events.failed();return}this.phase="running",this.fill(1.9),this.events.restarted();return}if(this.phase==="over"){this.moved=0,this.flow=0;return}this.flow+=(this.speed-this.flow)*Math.min(1,e*7),this.moved=this.flow*e,this.tailZ+=this.moved;for(const i of this.riders)i.z+=this.moved,i.age+=e;this.extend();const t=this.reach;for(const i of this.riders)if(i.kind==="sign"){const r=i.z-this.moved;if(i.lane===this.lane&&i.z>Bi-ps&&r<Bi+ps){this.jam(i,"box","sign");return}r<Bi+ps&&i.z>=Bi+ps&&this.events.dodged(i,this.leftLane===i.lane&&this.stepped<.3)}else if(i.wanted&&i.kind!=="meatball"&&i.z>Bi+t){this.jam(i,i.kind,"missed");return}this.riders=this.riders.filter(i=>i.z<Jo+2.3)}signIn(e){let t=null;for(const i of this.riders)i.kind==="sign"&&i.lane===e&&i.z<Bi+ps&&(!t||i.z>t.z)&&(t=i);return t}target(){let e=null;for(const t of this.riders)(t.wanted||t.kind==="meatball")&&t.z<1&&(!e||t.z>e.z)&&(e=t);return e}remove(e){this.riders=this.riders.filter(t=>t!==e)}jam(e,t,i){this.jams+=1,this.heat=0,this.lastJam={kind:t,cause:i,need:this.need};const r=this.jams>=Ca;this.phase=r?"failing":"jammed",this.timer=r?db:vg,this.moved=0,this.events.jammed(e,i,this.need),this.riders=[]}fill(e){this.riders=[],this.planStep=this.step,this.planBuilt=this.built,this.restedLast=!0,this.between=!0,this.flow=this.speed,this.tailZ=Math.max(Qo,-this.speed*e),this.row(this.tailZ),this.extend()}extend(){for(;;){const e=this.tailZ-Af(this.planBuilt);if(e<Qo)return;this.tailZ=e,this.row(e)}}add(e,t,i,r){this.riders.push({id:this.nextId,kind:e,lane:t,z:i,age:0,wanted:r}),this.nextId+=1}row(e){const t=this.planBuilt,i=Kn[this.planStep],r=["box","side","shelf","back"],s=t>=this.shiftRules.doorsFrom;s&&r.push("door"),s&&i==="side"&&r.push("door","door");const a=Kn[(this.planStep+1)%Kn.length],o=r.filter(v=>v!==i&&v!==a),l=()=>o[ls(o.length)],u=t>0&&!this.restedLast&&Math.random()<Math.min(.24,.08+t*.02);this.restedLast=u;const f=[0,1,2].sort(()=>Math.random()-.5);!u&&f[0]===this.lastLane&&Math.random()<.7&&f.reverse();const d=t===0?this.planStep<2?0:1:Math.random()<this.shiftRules.crowd+t*.07?2:1;let c=0;u||(t>=this.shiftRules.signsFrom&&!this.between&&this.hang(this.lastLane,f[0],e),this.add(i,f[0],e,!0),this.lastLane=f[0],c=1);const p=Math.min(wo,u?1+ls(2):c+d);for(let v=c;v<p;v+=1)this.add(l(),f[v],e,!1);u||(this.planStep+=1,this.planStep>=Kn.length&&(this.planStep=0,this.planBuilt+=1)),this.between=!1,this.untilMeatball-=1,this.untilMeatball<=0&&(this.untilMeatball=13+ls(9),this.add("meatball",ls(wo),e-Af(this.planBuilt)/2,!1),this.between=!0)}hang(e,t,i){if(this.untilSign-=1,this.untilSign>0)return;const r=Af(this.planBuilt),s=r/xg(this.shiftRules,this.planBuilt)>.8,a=Math.abs(e-t);a===0&&!s||(this.untilSign=3+ls(Math.max(2,6-Math.floor(this.planBuilt/5))),this.add("sign",a===1||a===2&&s?Math.random()<.5?e:t:e,i+r/2,!1))}}const Ig=.5,NR=.28,UR=.24,FR=.15,OR=.2,kR=.15,Pf=.45,BR=250;class zR{constructor(){this.pushed=0,this.repeat=0,this.flick=0,this.rest=0,this.settle=Pf,this.seen=0}reset(){this.pushed=0,this.repeat=0,this.flick=0,this.rest=0,this.settle=Pf}step(e,t){const i=performance.now();this.seen>0&&i-this.seen>BR&&(this.settle=Pf),this.seen=i,this.settle=Math.max(0,this.settle-e);const r=t.move.x,s=r>Ig?1:r<-Ig?-1:0;if(s!==0&&s!==this.pushed)return this.pushed=s,this.repeat=UR,s;if(s===0&&Math.abs(r)<NR&&(this.pushed=0),s!==0&&(this.repeat-=e,this.repeat<=0))return this.repeat=FR,s;if(this.flick=this.flick*Math.max(0,1-e*5)+(this.settle>0?0:t.look.x),this.rest=Math.max(0,this.rest-e),this.rest>0)return this.flick=0,0;if(Math.abs(this.flick)>=OR){this.rest=kR;const a=Math.sign(this.flick);return this.flick=0,a}return 0}grab(e){return e.pressed("primary")||e.pressed("jump")||e.pressed("use")}}function HR(n){const e=tR(n),t=Rg(n,"#8a8a8a","#2c2c2c",!1),i=sR(n),r=aR(n);r.repeat.set(5,5);const s=oR(n);s.repeat.set(3,4);const a=rR(n),o=(d,c,p,v)=>new ot({map:Rg(n,d,c),roughness:p,bumpMap:t,bumpScale:v}),l=new Map,u=new Map,f=gR(n);return{grain:e,birch:o("#e3b86c","#8a5a1f",.52,1.2),white:o("#f1efe8","#cbc8bd",.36,.5),walnut:o("#6d4630","#2c170d",.7,1.8),kraft:new ot({map:Jb(n),roughness:.88,bumpMap:a,bumpScale:1.6}),steel:new ot({color:10924476,roughness:.3,metalness:.85,bumpMap:i,bumpScale:.35}),rubber:new ot({color:2040616,roughness:.92,bumpMap:r,bumpScale:1.2}),plate:new ot({color:5990517,roughness:.46,metalness:.55,bumpMap:s,bumpScale:2.2}),cloth:new ot({color:16777215,vertexColors:!0,roughness:.82,bumpMap:r,bumpScale:.9}),enamel:new ot({color:16777215,vertexColors:!0,roughness:.4,metalness:.12,bumpMap:e,bumpScale:.25}),paint:(d,c=.45,p=.1)=>new ot({color:d,roughness:c,metalness:p,bumpMap:e,bumpScale:.3}),many(d){const c=l.get(d)??d.clone();return l.set(d,c),c},patch(d,c,p=.6){let v=u.get(p);v||(v=new mr({map:f,color:264205,transparent:!0,opacity:p,depthWrite:!1}),u.set(p,v));const x=new qe(new nn(d,c).rotateX(-Math.PI/2),v);return x.renderOrder=-1,x}}}const GR=2827811,Dg=14212578;function yd(n,e,t=!0){const i=new $t,r=(c,p)=>{const v=new qe(c,n.cloth);v.castShadow=t,v.receiveShadow=t,p.add(v)},s=(c,p,v,x)=>{const _=new $t;return _.position.set(c,p,v),x.add(_),_},a=[],o=[];for(const c of[-1,1]){const p=s(c*.15,.88,0,i);r(ds([[Oi(.145,.26,0,-.2,0),e.trousers]]),p);const v=s(0,-.42,0,p);r(ds([[Oi(.12,.24,0,-.16,0),e.trousers],[Ae(.2,.13,.36,0,-.38,-.06),GR],[Ae(.22,.05,.38,0,-.44,-.06),15262420]]),v),a.push(p),o.push(v)}const l=s(0,.88,0,i);r(ds([[Oi(.28,.42,0,.44,0),e.shirt],[Oi(.295,.06,0,.12,0),e.trousers],[Ae(.44,.4,.08,0,.36,-.25),e.trousers],[Ae(.24,.16,.03,0,.42,-.3),e.shirt],[Ae(.07,.62,.03).rotateZ(.42).translate(0,.52,.285),e.trousers],[Ae(.07,.62,.03).rotateZ(-.42).translate(0,.52,.283),e.trousers],[Ae(.16,.14,.04,.13,.13,.285),16248],[Ae(.07,.1,.05,.13,.19,.3),14826282],[Ae(.5,.05,.5,0,0,0),3811868]]),l);const u=s(0,.92,0,l);r(ds([[Oi(.09,.08,0,0,0),e.skin],[Ar(.225,0,.24,0,20),e.skin],[Ar(.05,0,.22,-.225,10),e.skin],[Ar(.05,-.22,.23,0,8),e.skin],[Ar(.05,.22,.23,0,8),e.skin],[Ar(.03,-.085,.28,-.2,8),1841688],[Ar(.03,.085,.28,-.2,8),1841688],[new sl(.07,.014,6,12,Math.PI).rotateZ(Math.PI).translate(0,.17,-.205),8006688],[new gr(.24,18,12,0,Math.PI*2,0,Math.PI*.62).rotateX(.55).translate(0,.235,.012),e.hair],[Oi(.06,.16,0,.12,.27),e.hair],[new gr(.255,20,10,0,Math.PI*2,0,Math.PI*.46).translate(0,.27,0),e.cap],[new At(.2,.22,.035,18,1,!1,Math.PI*.5,Math.PI).translate(0,.3,-.16),e.cap],[Ar(.03,0,.525,0,8),16767744],[Ae(.18,.09,.02,0,.36,-.245),16767744]]),u);const f=[],d=[];for(const c of[-1,1]){const p=s(c*.345,.72,0,l);r(ds([[Oi(.1,.22,0,-.14,0),e.shirt],[Oi(.105,.02,0,-.27,0),e.trousers]]),p);const v=s(0,-.32,0,p);r(ds([[Oi(.072,.2,0,-.13,0),e.skin],[Ar(.1,0,-.32,0,10),Dg],[Oi(.03,.05,c*-.08,-.32,-.02),Dg]]),v),f.push(p),d.push(v)}return{root:i,pose(c){const p=Math.sin(c.stride)*c.going;for(let x=0;x<2;x+=1){const _=x===0?-1:1,h=p*_,m=Math.max(0,Math.cos(c.stride)*_)*c.going;a[x].rotation.set(c.side?m*.55:h*.65+m*.2,0,c.side?h*.38+_*.04:_*.03),o[x].rotation.x=-m*(c.side?1.1:.8)-c.cheer*.3;const M=c.hold*.95+c.reach*.75+(1-c.hold)*-h*.55,y=c.cheer*1.75+c.dismay*1.45;f[x].rotation.set(M+y,0,_*(.1+c.cheer*.35+c.dismay*.45)),d[x].rotation.x=Math.max(.05,.45*c.hold-c.reach*.35-c.cheer*.35)+c.dismay*1.35,d[x].rotation.z=-_*c.dismay*.5}const v=Math.abs(Math.sin(c.cheer*Math.PI*1.5))*.24*c.cheer;i.position.y=v,l.position.y=.88+c.breath*.022-Math.abs(p)*.02-c.dismay*.05,l.rotation.x=-.12*c.hold-c.reach*.26-c.dismay*.1+c.cheer*.12,u.rotation.set(-c.reach*.12-c.dismay*.35+c.cheer*.25,c.look,c.breath*.02)}}}const Ng=-.9,Ug=9,Fg=-46,Og=()=>({stride:0,going:0,side:!1,hold:0,reach:0,cheer:0,dismay:0,look:0,breath:0});function VR(n,e,t){const i=new $t;e.add(i);const r=(C,F,L=i)=>{const P=new qe(C,F);return P.castShadow=!0,P.receiveShadow=!0,L.add(P),P},s=15769616,a=2304046;r(ds([[Ae(1.05,.42,1.5,0,.5,.1),s],[Ae(1,.5,.55,0,.92,.72),s],[Ae(.9,.1,.4,0,1.2,.72),a],[Ae(.62,.12,.5,0,.78,.2),a],[Ae(.62,.46,.1,0,1.05,.46),a],[Ae(.9,.5,.12,0,.9,-.6),s],[Ae(1.08,.08,.3,0,.42,.7),22691],[Ae(.07,1.25,.07,-.46,1.6,.6),a],[Ae(.07,1.25,.07,.46,1.6,.6),a],[Ae(.07,1.4,.07,-.46,1.5,-.56),a],[Ae(.07,1.4,.07,.46,1.5,-.56),a],[Ae(1,.06,1.3,0,2.22,.02),a]]),t.enamel),r(mt([Ae(.1,2.3,.12,-.34,1.3,-.78),Ae(.1,2.3,.12,.34,1.3,-.78),Ae(.78,.1,.12,0,2.4,-.78),new sl(.17,.025,8,18).rotateX(-.7).translate(0,1.2,-.36)]),t.steel);const o=[-.45,.62].map(C=>{const F=r(mt([-.5,.5].flatMap(L=>[new At(.27,.27,.2,18).rotateZ(Math.PI/2).translate(L,0,0),Ae(.22,.3,.05,L,0,0)])),t.rubber);return F.position.set(0,.27,C),F}),l=new $t;i.add(l),r(mt([Ae(.12,.05,1.1,-.26,.05,-1.4),Ae(.12,.05,1.1,.26,.05,-1.4),Ae(.8,.5,.06,0,.3,-.88)]),t.steel,l),r(mt([Ae(1.2,.05,1.1,0,.12,-1.5),Ae(1.2,.05,1.1,0,.24,-1.5),Ae(.12,.1,1.1,-.5,.18,-1.5),Ae(.12,.1,1.1,.5,.18,-1.5)]),t.birch,l),r(mt([Ae(1.1,.32,1,0,.43,-1.5),Ae(1.02,.32,.96,.03,.75,-1.5),Ae(1.08,.32,.98,-.02,1.07,-1.5)]),t.kraft,l);const u=new ot({color:16751130,emissive:16747024,emissiveIntensity:1,roughness:.3,bumpMap:t.grain,bumpScale:.1}),f=new qe(new At(.09,.1,.16,14).translate(0,2.33,.4),u),d=new ot({color:16777215,emissive:16773324,emissiveIntensity:3,roughness:.2,bumpMap:t.grain,bumpScale:.1}),c=new qe(mt([Ae(.16,.12,.06,-.38,2.12,-.64),Ae(.16,.12,.06,.38,2.12,-.64)]),d);i.add(f,c);const p=t.patch(2.2,3.6,.7);p.position.set(0,.012,-.2),i.add(p);const v=yd(t,{shirt:16767744,trousers:22691,cap:22691,skin:9067068,hair:1774866},!1);v.root.scale.setScalar(.72);const x=new $t;x.position.set(0,.32,.22),x.add(v.root),i.add(x);const _=Og();_.hold=.75;const h=yd(t,{shirt:16767744,trousers:22691,cap:16767744,skin:14723973,hair:10111516});e.add(h.root);const m=new $t;m.position.set(-6.55,Ng,-9),e.add(m),m.add(h.root);const M=t.patch(1.1,1,.55);M.position.y=.012,m.add(M);const y=new qe(Ae(.34,.03,.44),t.white);y.position.set(-.05,1.32,-.62),y.rotation.x=.7,h.root.add(y);const A=Og();let E=0,g=-1,S=-14,I=0,b=0,U=0,z=0,Y=-9,N=-1,$=0,k=1.5;return{get nearness(){return z},update(C){E+=C;const F=n.reducedMotion;b>0?(b-=C,I=0,b<=0&&(g=-g)):(I+=(4.2-I)*Math.min(1,C*1.2),S+=g*I*C,(S>Ug||S<Fg)&&(b=2.5+Math.random()*4,S=Math.max(Fg,Math.min(Ug,S)))),U=g<0?0:Math.PI,i.position.set(-4.85,Ng+(F?0:Math.sin(E*21)*.008*Math.min(1,I)),S),i.rotation.y=U;for(const D of o)D.rotation.x-=I*C/.27;l.position.y=.16+Math.sin(E*.35)*.1,u.emissiveIntensity=F?1.4:.5+3.6*Math.pow(Math.max(0,Math.sin(E*6)),3),z=b>0?0:Math.max(0,1-Math.abs(S-2)/24)*Math.min(1,I/3),_.look=Math.sin(E*.9)*.45,_.breath=Math.sin(E*3),v.pose(_),k-=C;const L=k>0?0:1;k<-3.2&&(k=1.8+Math.random()*2,Y<-22?N=1:Y>-3?N=-1:Math.random()<.3&&(N=-N)),A.going+=(L-A.going)*Math.min(1,C*6),Y+=N*1.35*A.going*C;const P=L===0?Math.PI/2:N<0?0:Math.PI;$+=(P-$)*Math.min(1,C*5),m.position.z=Y,m.rotation.y=$,A.stride+=C*6.4*A.going,A.hold=.85,A.look=L===0?Math.sin(E*1.4)*.5:0,A.breath=Math.sin(E*2.2),h.pose(A)}}}const Pr=(n,e,t)=>new di().setFromEuler(new hi(n,e,t)),To=[{at:new G(-.8,oi.w/2+.03,0),turn:Pr(0,0,Math.PI/2)},{at:new G(ar.w/2+oi.t/2,oi.w/2+.03,0),turn:Pr(0,0,Math.PI/2)},{at:new G(0,ar.l/2+.04,-2.3/2+.08),turn:Pr(Math.PI/2,0,0)},{at:new G(0,ar.l/2+.04,0),turn:Pr(Math.PI/2,0,0)},{at:new G(0,ar.l/2+.04,oi.l/2-.08),turn:Pr(Math.PI/2,0,0)},{at:new G(0,oi.w+.03+yi.t/2,0),turn:Pr(0,0,0)}],$s=8,us=18,eu=[12861743,2912174,15250467,4160086,15525590,8011619,14254138,2376284];class WR{constructor(e,t,i,r){this.frames=[],this.stands=[],this.gone=new lt().makeScale(0,0,0),this.scratch=new lt,this.size=new G,this.tint=new Ue;for(const a of["side","shelf","back"]){const o=Kn.flatMap((l,u)=>l===a?[u]:[]);for(const[l,u]of r.pieces(a)){const f=new Cn(l,i.many(u),$s*o.length);f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,t.add(f),this.frames.push({mesh:f,steps:o})}}const s=new ot({map:dR(e),roughness:.62,bumpMap:i.grain,bumpScale:.4});this.books=new Cn(new Ft(1,1,1),s,$s*us),this.books.receiveShadow=!0,this.books.frustumCulled=!1;for(let a=0;a<$s*us;a+=1)this.books.setColorAt(a,this.tint.setHex(eu[a%eu.length]));t.add(this.books);for(let a=0;a<$s;a+=1)this.stands.push({age:0,root:new lt,books:[],busy:!1});this.clear()}clear(){for(let e=0;e<$s;e+=1)this.vacate(e)}vacate(e){this.stands[e].busy=!1;for(const{mesh:t,steps:i}of this.frames){for(let r=0;r<i.length;r+=1)t.setMatrixAt(e*i.length+r,this.gone);t.instanceMatrix.needsUpdate=!0}for(let t=0;t<us;t+=1)this.books.setMatrixAt(e*us+t,this.gone);this.books.instanceMatrix.needsUpdate=!0}land(e,t){const i=this.stands[e];i.root.copy(t),i.age=0,i.busy=!0,i.books=this.fill(),this.size.set(1,1,1);for(const{mesh:r,steps:s}of this.frames)s.forEach((a,o)=>{this.scratch.compose(To[a].at,To[a].turn,this.size).premultiply(t),r.setMatrixAt(e*s.length+o,this.scratch)}),r.instanceMatrix.needsUpdate=!0;for(let r=0;r<us;r+=1)this.books.setColorAt(e*us+r,this.tint.setHex(eu[Math.floor(Math.random()*eu.length)]));this.books.instanceColor&&(this.books.instanceColor.needsUpdate=!0)}update(e){let t=!1;this.stands.forEach((i,r)=>{!i.busy||i.age>1.6||(i.age+=e,t=!0,i.books.forEach((s,a)=>{const o=Math.max(0,Math.min(1,(i.age-.1-s.delay)/.2)),l=o<=0?0:o>=1?1:1+Math.sin(o*Math.PI)*.35-(1-o)*(1-o);this.size.copy(s.size).multiplyScalar(Math.max(0,l)),this.scratch.compose(s.at,s.turn,this.size).premultiply(i.root),this.books.setMatrixAt(r*us+a,this.scratch)}))}),t&&(this.books.instanceMatrix.needsUpdate=!0)}fill(){const e=[];for(const t of[-2.3/2+.14,.05]){let i=-.7;const r=6+Math.floor(Math.random()*4);for(let s=0;s<r;s+=1){const a=.09+Math.random()*.08,o=.52+Math.random()*.34,l=s===r-1;if(i+a>ar.w/2-.12)break;e.push({at:new G(i+a/2+(l?.09:0),.25,t+o/2),turn:Pr(Math.PI/2,0,0).premultiply(Pr(0,l?.2:0,0)),size:new G(a,o,.36),delay:e.length*.045}),i+=a+.008}}return e}}const tu=.66,kg=.2,XR=4;function YR(n,e,t,i,r){const{steel:s,rubber:a}=t,o=t.paint(22691,.38,.15),l=t.grain,u=new ot({color:16767744,emissive:16762880,emissiveIntensity:.35,roughness:.35,bumpMap:l,bumpScale:.2}),f=new WR(n,e,t,i),d=new $t;d.position.set(Br(1),0,Eo),e.add(d);const c=(he,we,Ve,ie,Pe,ge=d)=>{const Le=new qe(he,we);return Le.position.set(Ve,ie,Pe),Le.castShadow=!0,Le.receiveShadow=!0,ge.add(Le),Le},p=c(new Ft(1.98,.1,2.7),t.plate,0,-.07,0);p.castShadow=!0,c(mt([Ae(2.08,.14,.1,0,-.07,1.36),Ae(2.08,.14,.1,0,-.07,-1.36),Ae(.06,.12,2.7,-1.01,-.07),Ae(.06,.12,2.7,1.01,-.07)]),o,0,0,0),c(mt([new At(.035,.035,.9,10).translate(-1.09,.32,.62),new At(.035,.035,.9,10).translate(-1.09,.32,-.1),new At(.04,.04,.86,10).rotateX(Math.PI/2).translate(-1.09,.76,.26),...[-.85,.85].flatMap(he=>[-1.1,1.1].map(we=>Ae(.1,.5,.1,he,-.36,we)))]),s,0,0,0);const v=mt([new At(.2,.2,.12,20).rotateZ(Math.PI/2),Ae(.14,.22,.05),Ae(.14,.05,.22)]),x=[];for(const he of[-.85,.85])for(const we of[-1.1,1.1])x.push(c(v,a,he,-.7,we));const _=t.patch(3,3.8,.75);_.position.y=-.888,d.add(_);const h=new $t;d.add(h);const m=Eo-1.2;for(const he of[-.98,.98])c(new Ft(.07,.07,m-1.2),s,he,tu,-3.5/2,h);for(const he of[-.98,.98])c(new Ft(.07,.74,.07),s,he,tu-.34,-1.25,h);const M=new $t;M.position.set(0,tu,-Eo),h.add(M);for(const he of[-1.2,1.2])c(new Ft(2.04,.1,.1),u,0,0,he,M);for(const he of[-.98,.98])c(new Ft(.1,.1,2.5),u,he,0,0,M);const y=[-.8,.8].flatMap(he=>[-1,1].map(we=>[he,we]));c(mt(y.flatMap(([he,we])=>[new At(.03,.03,.26,10).translate(he,-.08,we),Ae(.24,.05,.06,he+Math.sign(he)*.1,.02,we)])),s,0,0,0,M),c(mt(y.map(([he,we])=>new At(.05,.12,.09,14).translate(he,-.24,we))),a,0,0,0,M);const A=new ot({color:16767744,emissive:16767744,emissiveIntensity:.25,transparent:!0,opacity:.2,depthWrite:!1,roughness:.9,bumpMap:l,bumpScale:.4}),E=new qe(new nn(6.4,2).rotateX(-Math.PI/2),A);E.position.y=.012,e.add(E);const g=Xp(n,"#ff7a1a","#7a2a00");g.repeat.set(9,1);const S=new ot({map:g,emissive:16734720,emissiveIntensity:.35,transparent:!0,opacity:.6,depthWrite:!1,roughness:.7,bumpMap:l,bumpScale:.4}),I=new qe(new nn(6.4,1).rotateX(-Math.PI/2),S);I.position.y=.014,e.add(I);const b=new nn(1.94,13).rotateX(-Math.PI/2).translate(0,0,-6.5),U=[],z=b.getAttribute("position");for(let he=0;he<z.count;he+=1){const we=1+z.getZ(he)/13;U.push(we,we,we)}b.setAttribute("color",new _t(U,3));const Y=new mr({color:4161472,vertexColors:!0,transparent:!0,opacity:.3,blending:pr,depthWrite:!1}),N=new qe(b,Y);N.position.y=.01,e.add(N);const $=new qe(new nn(6.4,.1).rotateX(-Math.PI/2),new ot({color:16767744,emissive:16764928,emissiveIntensity:1.7,roughness:.6,bumpMap:l,bumpScale:.2}));$.position.y=.016,e.add($);const k=yd(t,{shirt:16767744,trousers:22691,cap:22691,skin:13208162,hair:5911064}),C=new $t;C.position.set(-1.5,-.9,.35),C.add(k.root),d.add(C);const F=t.patch(1.2,1.1,.6);F.position.set(-1.5,-.886,.35),d.add(F);const L={stride:0,going:0,side:!0,hold:1,reach:0,cheer:0,dismay:0,look:0,breath:0},P=()=>{const he=new $t;he.rotation.order="YXZ",he.visible=!1;const we=Kn.map(Ve=>{const ie=i.make(Ve);return ie.visible=!1,he.add(ie),{group:ie,from:new G,fromTurn:new di,t:1}});return{root:he,pieces:we}},D=[];for(let he=0;he<XR;he+=1)D.push(P());let W=0,pe=0,j=[];const fe=()=>{const he=D[W];d.add(he.root),he.root.visible=!0,he.root.position.set(0,0,0),he.root.rotation.set(0,0,0),he.root.scale.setScalar(1);for(const we of he.pieces)we.group.visible=!1,we.t=1},Z=Kn.map((he,we)=>{const Ve=i.ghost(he);return Ve.position.copy(To[we].at),Ve.quaternion.copy(To[we].turn),Ve.visible=!1,d.add(Ve),Ve});let te=0,ue=0,Ie=0,Ke=0,Oe=0,Ze=0,Ge=1;const Xe=new Ue(16762880),wt=new Ue(16730624),ut=new Ue(16767744),Je=new Ue(16734728),ht=new Ue(9422079),Jt=new Ue(14674674);let gt=0,St=0,xt=0;const It=new G,V=he=>{he.made.root.position.copy(he.to),he.made.root.rotation.set(-Math.PI/2,-.75,0),he.made.root.updateMatrixWorld(!0),f.land(he.place,he.made.root.matrixWorld),he.made.root.visible=!1,r(he.to)};return fe(),{position:d.position,reset(){j=[],pe=0,W=0,ue=0,Ie=0,Ke=0,Oe=0,Ge=1,St=0,xt=0,f.clear();for(const he of D)he.root.visible=!1;d.position.x=Br(1),fe()},take(he,we){const Ve=D[W].pieces[he];Ve.group.visible=!0,Ve.from.copy(we).sub(d.position),Ve.fromTurn.identity(),Ve.t=0,Ve.group.position.copy(Ve.from),ue=1},finish(){const he=D[W],we=d.position.clone();e.add(he.root),he.root.position.copy(we);const Ve=pe%$s;f.vacate(Ve),j.push({made:he,place:Ve,t:-kg*1.1,from:we,to:new G(5.35,-.9+oi.l/2+.02,-1.2-Ve*2.4)}),pe+=1,W=(W+1)%D.length;for(const ie of j)ie.made===D[W]&&(V(ie),ie.t=1);j=j.filter(ie=>ie.t<1),St=1,fe()},snatch(){ue=1},miss(){ue=1,Ie=_d},jolt(){Ke=1,St=0},bump(he){Oe=he},update(he,we){te+=he,Oe*=Math.max(0,1-he*12);const Ve=Br(we.lane)+Oe*.3;we.lane!==Ge&&(Ge=we.lane,Ze=1),Ze=Math.max(0,Ze-he*4);const ie=d.position.x;d.position.x+=(Ve-ie)*(1-Math.exp(-he*22));const Pe=(d.position.x-ie)/Math.max(he,.001);gt+=(Math.max(-.16,Math.min(.16,-Pe*.012))-gt)*Math.min(1,he*14),C.rotation.z=gt;for(const se of x)se.rotation.x-=Pe*he*.6;ue=Math.max(0,ue-he*6.5),Ke=Math.max(0,Ke-he*1.6);const ge=ue>.75?(1-ue)*4:ue/.75;M.position.y=tu-ge*.5,M.rotation.z=Ke*Math.sin(te*50)*(n.reducedMotion?0:.06);const Le=we.aim!=="nothing"&&!we.stopped,R=we.aim==="late"&&!we.stopped;if(u.emissive.copy(R?wt:Xe),u.color.copy(R?Je:ut),u.emissiveIntensity=R?2.6:Le?1.1:.3+we.heat*.35,Ie>0){const se=n.reducedMotion?.6:Ie/_d;u.emissive.copy(Xe).lerp(ht,Math.min(1,se*1.6)),u.color.copy(ut).lerp(Jt,se),u.emissiveIntensity=.3+.6*se,Ie=Math.max(0,Ie-he)}M.scale.setScalar(R?1.06:1),A.opacity=Le?.26:.14,E.scale.z=we.reach,S.opacity=R?1:.78,S.emissiveIntensity=R?1.6:.3+we.heat*.4,I.scale.z=we.reach*(1-xd),I.position.z=we.reach*(1+xd)/2,N.position.x=d.position.x,Y.opacity=we.stopped?.08:.3+Ze*.5,St=Math.max(0,St-he*1.7),xt+=((we.stopped?1:0)-xt)*Math.min(1,he*9),L.stride+=Math.min(Math.abs(Pe),14)*he*2.4,L.going+=((Math.abs(Pe)>.6?1:0)-L.going)*Math.min(1,he*18),L.reach=ge,L.cheer=Math.sin(Math.min(1,St*1.6)*Math.PI*.5)*(St>0?1:0)*(1-xt),L.hold=1-Math.max(L.cheer,xt),L.dismay=xt,L.look=xt>.3&&!n.reducedMotion?Math.sin(te*11)*.35*xt:Math.sin(te*.8)*.15-gt*1.5,L.breath=Math.sin(te*7),k.pose(L),f.update(he);const w=n.reducedMotion?.5:.42+.16*Math.sin(te*9);i.ghostMaterial.opacity=w,Z.forEach((se,ne)=>{se.visible=ne===we.step&&!we.stopped});const X=se=>se.pieces.forEach((ne,me)=>{if(ne.t>=1)return;ne.t=Math.min(1,ne.t+he/kg);const Se=ne.t*ne.t*(3-2*ne.t),ae=To[me];ne.group.position.lerpVectors(ne.from,ae.at,Se),ne.group.position.y+=Math.sin(ne.t*Math.PI)*.9,ne.group.quaternion.slerpQuaternions(ne.fromTurn,ae.turn,Se)});X(D[W]);for(const se of j){if(X(se.made),se.t+=he/.75,se.t<=0)continue;const ne=Math.min(1,se.t),me=ne*ne*(3-2*ne);It.lerpVectors(se.from,se.to,me),se.made.root.position.set(It.x,It.y+Math.sin(ne*Math.PI)*2.4,It.z),se.made.root.rotation.x=-Math.PI/2*me,se.made.root.rotation.y=-.75*me,ne>=1&&V(se)}j=j.filter(se=>se.t<1)}}}function qR(n,e,t){const i=n.quality==="low"?9:13,r=3,s=4,a=fR(n);a.repeat.set(1,26);const o=new ot({map:a,bumpMap:a,bumpScale:1.4,roughness:.42,metalness:.25}),l=t.paint(16095760,.42,.15),u=new Cn(new Ft(.2,9,.2),o,(i+1)*4),f=new Cn(mt([Ae(.42,.05,.42,0,.025,0),Ae(.28,.34,.28,0,.2,0)]),t.paint(16761856,.5),(i+1)*2),d=new Cn(new Ft(.14,.26,s),l,i*r*4),c=mt([Ae(2.3,.05,1.18,0,.13),Ae(2.3,.05,1.18,0,0),...[-.5,0,.5].map(z=>Ae(2.3,.1,.12,0,.065,z))]),p=new Cn(c,t.many(t.birch),i*r*2*3),v=new Cn(new Ft(1,1,1),t.many(t.kraft),i*r*2*6),x=new ot({map:Md(n,{ground:"yellow",lines:["24"]}),roughness:.4,bumpMap:t.grain,bumpScale:.2}),_=new Cn(new Ft(.04,.5,.8),x,i*2),h=[16777215,15785152,14205861,9420004,16179338,13217164],m=new Ue,M=new lt,y=new G,A=new di,E=new G(0,1,0),g=new G;let S=0,I=0,b=0,U=0;for(const z of[-1,1]){for(let N=0;N<=i;N+=1){for(const $ of[7.4,9.8])u.setMatrixAt(S,M.makeTranslation(z*$,3.6,7-N*s)),S+=1;f.setMatrixAt((z+1)/2*(i+1)+N,M.makeTranslation(z*7.4,-.9,7-N*s))}for(let N=0;N<i;N+=1){const $=7-(N+.5)*s;_.setMatrixAt((z+1)/2*i+N,M.makeTranslation(z*7.28,.5+2.6,$));for(let k=0;k<r;k+=1){const C=.5+k*2.6;for(const F of[7.4,9.8])d.setMatrixAt(I,M.makeTranslation(z*F,C,$)),I+=1;for(let F=0;F<3;F+=1){const L=$+(F-1)*1.26;p.setMatrixAt(U,M.makeTranslation(z*8.6,C+.13,L)),U+=1;const P=Math.random()<.55;let D=C+.29;for(let W=0;W<2;W+=1){if(W===1&&!P){v.setMatrixAt(b,M.makeScale(0,0,0)),b+=1;continue}const pe=P?.5+Math.random()*.45:.9+Math.random()*.8;g.set(W===0?2.1:1.5+Math.random()*.4,pe,W===0?1.02+Math.random()*.1:.8+Math.random()*.2),y.set(z*8.6,D+pe/2,L),A.setFromAxisAngle(E,W===0?0:(Math.random()-.5)*.3),v.setMatrixAt(b,M.compose(y,A,g)),v.setColorAt(b,m.setHex(h[Math.floor(Math.random()*h.length)])),b+=1,D+=pe}}}}const Y=t.patch(4.4,i*s+3,.72);Y.position.set(z*8.6,-.884,7-i*s/2),e.add(Y)}for(const z of[u,d,v,p,f])z.castShadow=!0;for(const z of[u,d,v,p,f,_])z.receiveShadow=!0;e.add(u,f,d,p,v,_)}const Ks=Qo-1.5,er=Jo-Ks,Bg=3.2,zg=1.5,eo=-.9,Lf=[{ground:"blue",lines:["IKEA"],oval:!0},{ground:"yellow",lines:["RETURNS"]},{ground:"blue",lines:["BILLY"]},{ground:"yellow",lines:["HEJ!"]},{ground:"blue",lines:["AISLE","24"]},{ground:"yellow",lines:["KEEP","LEFT"]},{ground:"blue",lines:["SELF","SERVE"]},{ground:"yellow",lines:["TACK!"]}];function $R(n){const e=new Fp;e.background=new Ue(1780282);const t=(s,a,o,l,u,f,d,c,p)=>{const v=new qe(new Ft(s,a,o),new mr({color:new Ue(d,c,p)}));v.position.set(l,u,f),e.add(v)};for(const s of[-5,5])for(const a of[-9,-3,3,9])t(1.1,.1,3.4,s,6,a,9,7.6,5.4);t(1.4,.1,18,0,7,0,3.6,4.2,5.2),t(40,.1,40,0,-5,0,.09,.11,.13);for(const s of[-9,9])t(.4,1.2,30,s,1.5,0,.75,.36,.05),t(.4,1,30,s,-1.5,0,.02,.12,.34);const i=new Zo(n.renderer),r=i.fromScene(e,.03).texture;return i.dispose(),r}function KR(n,e,t){const{grain:i,steel:r}=t,s=new Ue(2242638);e.background=s,e.fog=new Up(s,22,60),e.environment=$R(n),e.environmentIntensity=.5,e.add(new kx(12901631,4866616,.62));const a=new ic(16771528,2.35);a.position.set(-6,15,5),a.target.position.set(0,0,-8);const o=a.shadow.camera;o.left=-12,o.right=12,o.top=18,o.bottom=-20,o.near=1,o.far=45,a.shadow.bias=-6e-4,a.shadow.normalBias=.03;const l=new aw(16769716,26,22,.62,.95,1.6);l.position.set(0,9,4.5),l.target.position.set(0,0,.6);const u=new ic(8369407,.32);u.position.set(4,7,-20),e.add(a,a.target,l,l.target,u);let f="",d=null;const c=()=>{var Pe;f=n.quality;const ie=f==="high"?2048:1024;a.castShadow=f!=="low",u.visible=f!=="low",d&&(d.visible=f!=="low"),a.shadow.mapSize.x!==ie&&(a.shadow.mapSize.set(ie,ie),(Pe=a.shadow.map)==null||Pe.dispose(),a.shadow.map=null)},p=t.paint(22691,.36,.2),v=t.paint(16757504,.42,.1),x=ie=>(ie.repeat.set(9,12),ie),_=new qe(new nn(72,96).rotateX(-Math.PI/2),new ot({map:x(eR(n)),color:7635343,roughness:.78,roughnessMap:x(cR(n)),bumpMap:x(uR(n)),bumpScale:1.4}));_.position.set(0,eo,-24),_.receiveShadow=!0,e.add(_);const h=pR(n);h.repeat.set(1,14);const m=new ot({map:h,roughness:.6,bumpMap:i,bumpScale:.6,transparent:!0,opacity:.82,depthWrite:!1});for(const ie of[-6.95,-4.05,4.05,6.95]){const Pe=new qe(new nn(.13,56).rotateX(-Math.PI/2),m);Pe.position.set(ie,eo+.008,-18),Pe.receiveShadow=!0,e.add(Pe)}const M=jb(n),y=lR(n);for(const ie of[M,y])ie.repeat.set(1,er/Bg);const A=new ot({map:M,roughness:.68,bumpMap:y,bumpScale:2.2,emissive:16761856,emissiveMap:M,emissiveIntensity:0}),E=(Jo+Ks)/2,g=new qe(new nn(Fi*2,er).rotateX(-Math.PI/2),A);g.position.set(0,0,E),g.receiveShadow=!0,e.add(g);const S=iR(n);S.repeat.set(1,er/1.4);const I=new ot({map:S,roughness:.5,bumpMap:i,bumpScale:.3}),b=hR(n);b.repeat.set(1,er/zg);const U=new ot({map:b,emissive:16763194,emissiveMap:b,emissiveIntensity:2.4,roughness:.3,bumpMap:i,bumpScale:.1});for(const ie of[-1,1]){const Pe=new qe(new Ft(.26,.5,er),p);Pe.position.set(ie*(Fi+.13),-.08,E),Pe.castShadow=!0,Pe.receiveShadow=!0;const ge=new qe(new nn(.2,er).rotateX(-Math.PI/2),I);ge.position.set(ie*(Fi+.13),.176,E),ge.receiveShadow=!0;const Le=new qe(new nn(.09,er).rotateX(-Math.PI/2),U);Le.position.set(ie*(Fi-.055),.03,E),e.add(Pe,ge,Le)}const z=new qe(new Ft(Fi*2-.1,.3,er-.6),t.plate);z.position.set(0,-.2,E-.3),z.castShadow=!0,e.add(z);const Y=new lt,N=new Cn(mt([Ae(.14,.7,.14,0,.35,0),Ae(.34,.05,.34,0,.025,0)]),t.many(r),22);for(let ie=0;ie<22;ie+=1)N.setMatrixAt(ie,Y.makeTranslation(ie%2===0?-3.3:3.3,eo,.6-Math.floor(ie/2)*3.8));N.castShadow=!0,e.add(N);const $=t.patch(8.6,er+2,.8);$.position.set(0,eo+.016,E),e.add($);const k=new qe(mt([new At(.3,.3,Fi*2,28).rotateZ(Math.PI/2),...[-2.6,-.9,.9,2.6].map(ie=>new sl(.3,.018,8,26).rotateY(Math.PI/2).translate(ie,0,0)),Ae(.1,.62,.05,3.2),Ae(.1,.62,.05,-3.2)]),r);k.position.set(0,-.3,Jo),k.castShadow=!0,e.add(k);const C=new qe(mt([Ae(.5,.42,.7,3.72,-.25,1.1),new At(.19,.19,.62,18).rotateX(Math.PI/2).translate(3.78,.06,1.1),...[0,1,2,3].map(ie=>new At(.225,.225,.04,18).rotateX(Math.PI/2).translate(3.78,.06,.9+ie*.13))]),v);C.castShadow=!0,C.receiveShadow=!0,e.add(C);const F=new qe(new Ft(72,9,.6),t.paint(2573151,.8,0));F.position.set(0,7.1,Ks-.2);const L=new qe(mt([Ae(Fi*2+1.4,.6,1,0,2.5),Ae(.6,3.4,1,-Fi-.4,.8),Ae(.6,3.4,1,Fi+.4,.8)]),v);L.position.z=Ks+.4;const P=new qe(new nn(6.4,2.6),new ot({map:Md(n,{ground:"yellow",lines:["RETURNS"]}),roughness:.4,bumpMap:i,bumpScale:.2}));P.position.set(0,4.5,Ks+.3),e.add(F,L,P);const D=new Cn(new Ft(.5,2.3,.04).translate(0,-1.15,0),new ot({color:11125976,roughness:.2,bumpMap:i,bumpScale:.3}),13);e.add(D),qR(n,e,t);const W=[-1,1].flatMap(ie=>[4,-4,-12,-20,-28].map(Pe=>[ie*5.3,Pe])),pe=new Cn(mt([new At(.16,.66,.42,24,1,!0),new At(.17,.17,.3,16).translate(0,.34,0),Ae(.04,3,.04,0,1.9)]),t.paint(2379887,.35,.3),W.length),j=new Cn(new At(.56,.56,.05,24),new mr({color:new Ue(4,3.4,2.4),fog:!1}),W.length);W.forEach(([ie,Pe],ge)=>{pe.setMatrixAt(ge,Y.makeTranslation(ie,8.6,Pe)),j.setMatrixAt(ge,Y.makeTranslation(ie,8.42,Pe))});const{material:fe,strength:Z}=Cb();d=new qe(mt(W.map(([ie,Pe])=>new At(.6,2.3,9.2,28,1,!0).translate(ie,3.75,Pe))),fe),d.frustumCulled=!1;const te=new mr({map:mR(n),color:16764822,transparent:!0,opacity:.16,blending:pr,depthWrite:!1}),ue=new Cn(new nn(6.6,7.6).rotateX(-Math.PI/2),te,W.length);W.forEach(([ie,Pe],ge)=>ue.setMatrixAt(ge,Y.makeTranslation(ie,eo+.02,Pe))),e.add(pe,j,d,ue),c();const Ie=Lf.map(ie=>{const Pe=Md(n,ie);return new ot({map:Pe,roughness:.32,bumpMap:i,bumpScale:.15,emissive:16777215,emissiveMap:Pe,emissiveIntensity:.1})}),Ke=new Nr(2.5,1.56,.12,2,.05),Oe=new nn(2.38,1.44).translate(0,0,.065),Ze=mt([Ae(.05,6,.05,-.7,3.7),Ae(.05,6,.05,.7,3.7),Ae(1.7,.07,.1,0,.82)]),Ge=[],Xe=6.5;Lf.forEach((ie,Pe)=>{const ge=new $t,Le=new qe(Ke,Pe%2===0?v:p);Le.castShadow=!0,ge.add(Le,new qe(Oe,Ie[Pe]),new qe(Ze,r)),ge.position.set(Pe%2===0?-5.1:5.1,2.9,6-Pe*Xe),Ge.push(ge),e.add(ge)});const wt=new ot({color:6952722,emissive:16722458,emissiveIntensity:0,roughness:.18,bumpMap:i,bumpScale:.1}),ut=new zx(16726564,0,16,1.6);e.add(ut);for(const ie of[-1,1]){const Pe=ie*(Fi+.5),ge=new qe(mt([new At(.07,.07,1.9,12).translate(0,.05,0),new At(.24,.26,.08,18).translate(0,1,0),new At(.2,.22,.06,18).translate(0,-.87,0)]),r);ge.position.set(Pe,0,-1.6),ge.castShadow=!0;const Le=new qe(mt([new At(.19,.21,.26,20),new gr(.19,20,8,0,Math.PI*2,0,Math.PI/2).translate(0,.13,0)]),wt);Le.position.set(Pe,1.17,-1.6),Le.castShadow=!0,e.add(ge,Le)}const Je=new Ue(16763194),ht=new Ue(16734736),Jt=new Ue(16718352),gt=new di,St=new G(1,0,0),xt=new G(1,1,1),It=new G;let V=0,he=1,we=0,Ve=0;return{surge(ie){V=1,he=ie},update(ie,{moved:Pe,alarm:ge,heat:Le}){f!==n.quality&&c();const R=n.reducedMotion;Ve+=ie,V=Math.max(0,V-ie*1.5),A.emissiveIntensity=V*he*(R?.5:1.7),M.offset.y=(M.offset.y+Pe/Bg)%1,y.offset.y=M.offset.y,b.offset.y=(b.offset.y+Pe*1.5/zg)%1,U.emissive.copy(Je).lerp(ht,Le).lerp(Jt,ge),U.emissiveIntensity=1.5+Le*1.6+V*(R?.5:3)+ge,k.rotation.x+=Pe/.3,Ge.forEach((X,se)=>{X.position.z+=Pe*1.5,X.rotation.x=R?0:Math.sin(X.position.z*.7)*.05-Math.min(.16,Pe*.35),X.position.z>9&&(X.position.z-=Lf.length*Xe);const ne=Math.max(0,1-Math.abs(X.position.z-1)/5);Ie[se].emissiveIntensity=.1+(R?0:ne*.28+V*.5)});for(let X=0;X<13;X+=1)gt.setFromAxisAngle(St,R?.1:.16+Math.sin(Ve*5+X*1.7)*.14),D.setMatrixAt(X,Y.compose(It.set((X-6)*.54,2.4,Ks+.2+X%2*.06),gt,xt));D.instanceMatrix.needsUpdate=!0,Z.value=.12+(R?0:Math.sin(Ve*.7)*.02),we+=ie*(R?0:13);const w=ge>0?ge*(R?.8:.55+.45*Math.sin(we)):0;wt.emissiveIntensity=w*7,w>0||V===0?(ut.color.setHex(16726564),ut.position.set(0,3.2,.5),ut.intensity=w*34):(ut.color.setHex(16765498),ut.position.set(0,1.6,-30*V),ut.intensity=R?0:Math.sin(V*Math.PI)*40*he)}}}const ZR=5,QR=3.1,JR=1.8,jR=new G(0,1,-16),Hg=n=>`${(n/Wp).toFixed(2)}x`,e3=n=>n.kind==="meatball"||n.kind==="sign"?"low sign":qs[n.kind];function t3(n){const e=new Fp;n.renderer.toneMappingExposure=1;const t=HR(n),i=KR(n,e,t),r=VR(n,e,t),s=_R(n,t),a=new IR(n,e,s,t),o=new Fb(n,e,t),l=fb(n),u=YR(n,e,t,s,Z=>{o.landed(Z),l.play("landed",.6,x==="run"?1:.4)}),f=new Sb,d=new PR(n,e,f.camera),c=new Zb(n),p=new Xb(n),v=new zR;let x="title",_=0,h=0,m=0,M=0,y=!1,A=0,E=0;const g=new Set;let S={score:0,progress:0,health:1,stats:{}};const I=new G,b=()=>I.set(u.position.x,.4,Eo+1),U=(Z,te=k.lane-1)=>{x==="run"&&l.play(Z,te*.55)},z=Z=>{n.reducedMotion||f.kick(Z)},Y=Z=>{n.reducedMotion||f.jolt(Z)},N=(Z,te,ue)=>te==="wrong"?`that was a ${Z}`:te==="sign"?"a low sign hit the trolley":`you let the ${qs[ue]} go by`,$=Z=>{k.bonus>m&&(m=k.bonus,n.store.set("bestBonus",m)),!(k.score<=h)&&(!y&&h>0&&(c.rise("New best",Z),U("best")),y=!0,h=k.score,n.store.set("best",h))},k=new DR({grabbed(Z,te,ue){const Ie=a.at(Z),Ke=ue==="late";u.take(te,Ie),o.grab(Ie,Ke),Ke&&z(.12),x==="run"&&(l.placed(te,Ke,(Z.lane-1)*.55),Ke&&k.worth===A&&c.rise("Late grab",b(),"late",.7))},raised(Z){o.raised(b()),U("raised"),x==="run"&&c.rise(`Worth x${Z}`,I,"late")},built(Z,te){u.finish(),b(),o.built(I,te),i.surge(1),U("built"),Y(.12),z(.3),x==="run"&&(c.rise("Bookcase +1",I),c.rise(`Bonus +${te}`,I,"late"),c.rise(`Belt level ${Z+1}`,jR),$(I),p.explainWorth())},meatball(Z,te){const ue=a.at(Z);u.snatch(),o.meatball(ue),U("meatball"),x==="run"&&(c.rise(`Meatball, bonus +${te}`,b(),"late"),$(I))},dodged(Z,te){U(te?"close":"passed",Z.lane-1),te&&(I.set(Br(Z.lane),.5,.3),o.close(I))},whiff(){u.miss(),U("whiff")},jammed(Z,te,ue){const Ie=a.at(Z);if(a.scatter(Z),te==="wrong"&&u.snatch(),u.jolt(),te==="sign"&&(Ie.y=.8),o.jam(Ie),Y(.5),U("jam",Z.lane-1),x!=="run")return;A>k.worth&&c.rise(`Worth back to x${k.worth}`,b(),"bad");const Ke=Ca-k.jams;Ke>0&&p.jam(`Jammed: ${N(e3(Z),te,ue)}. ${Ke===1?"One more jam ends the run.":"Two more jams end the run."}`,te)},restarted(){U("restart")},failed(){if(x!=="run"){k.start();return}F()}}),C=()=>{S={score:k.score,progress:Math.max(S.progress,k.progress),health:k.health,stats:{speed:Math.round(k.speed*100)/100,lives:Ca-k.jams,jams:k.jams,bookcases:k.built,bonus:k.bonus,meatballs:k.meatballs,partsPlaced:k.parts,step:k.step,lane:k.lane,reach:Math.round(k.reach*100)/100,worth:k.worth,topWorth:k.topWorth,lateGrabs:k.lateGrabs,best:h,bestBonus:m}}},F=()=>{x="after",_=0,l.play("fail",0),C();const{kind:Z,cause:te,need:ue}=k.lastJam;n.end({won:!1,title:"The belt is jammed",reason:te==="sign"?"A low sign hit the trolley.":te==="wrong"?`You grabbed a ${qs[Z]}, not a ${qs[ue]}.`:`You let a ${qs[ue]} go by.`,results:[{label:"Bonus",value:String(k.bonus)},{label:"Best bonus",value:String(m)},{label:"Late grabs",value:String(k.lateGrabs)},{label:"Meatballs",value:String(k.meatballs)},{label:"Belt speed",value:Hg(k.speed)},{label:"Time",value:`${Math.floor(k.time/60)}:${String(Math.floor(k.time%60)).padStart(2,"0")}`}]})},L=Z=>{const te=k.phase!=="running";E+=((te?1:0)-E)*Math.min(1,Z*12),a.sync(k.riders,k.moved),a.update(Z),a.warm();const ue=k.under(),Ie=ue?ue.kind===k.need&&k.isLate(ue)?"late":"part":"nothing";u.update(Z,{lane:k.lane,step:k.step,reach:k.reach,aim:Ie,heat:k.warmth,stopped:te});const Ke=E>.02?E:0;i.update(Z,{moved:k.moved,alarm:Ke,heat:k.warmth}),r.update(Z),o.update(Z,k.moved),d.update(Z,Ke,k.warmth);let Oe=0,Ze=null;for(const Ge of k.riders)Ge.kind==="meatball"?(Oe=Math.max(Oe,1-Math.min(1,Math.abs(Ge.z)/26)),Ge.z>-26&&o.steam(a.at(Ge),Z)):Ge.kind==="sign"&&Ge.z<0&&Ge.z>-k.speed*1.5&&!g.has(Ge.id)&&(Ze=Ge);Ze&&(g.add(Ze.id),U("warn",Ze.lane-1)),l.update({belt:k.flow/Wp,progress:k.progress,heat:k.warmth,scene:x,rolling:Oe,truck:r.nearness,stopped:te})},P=()=>f.fit(n.hud.layout());let D=n.hud.layout();const W=()=>{const Z=n.hud.layout();Z!==D&&((Z.width!==D.width||Z.height!==D.height||Math.abs(Z.free.bottom-D.free.bottom)>2)&&f.fit(Z),D=Z)},pe=()=>{n.hud.objective(k.phase==="running"?`Grab a ${qs[k.need]}`:"Belt jammed"),A!==k.worth?(A=k.worth,n.hud.meter("late","",null),n.hud.meter("late",k.atMost?`Top worth x${k.worth}`:`Worth x${k.worth}`,k.streak)):n.hud.meter("late","",k.streak),n.hud.counter("speed","Belt",Hg(k.speed)),n.hud.counter("bonus","Bonus",String(k.bonus)),n.hud.counter("best","Best",String(h)),n.hud.counter("score","Score",String(k.score))},j=(Z,te,ue)=>{x=Z,_=0,a.clear(),o.clear(),g.clear(),u.reset(),v.reset(),c.clear(n.hud.canvas),k.start(te,ue)},fe={scene:e,camera:f.camera,start(Z){j("run",Z.shift,M===0?QR:JR),M+=1,h=Math.max(h,Math.floor(Number(n.store.get("best"))||0)),m=Math.max(m,Math.floor(Number(n.store.get("bestBonus"))||0)),p.reset(M<=2),y=!1,A=0,S={score:0,progress:0,health:1,stats:{}},C(),pe(),f.update(0,!1)},update(Z,te){const ue=v.step(Z,te);ue!==0&&(k.shift(ue)?U("step"):(u.bump(ue),U("edge"))),v.grab(te)&&k.grab(),k.update(Z),x==="run"&&(C(),L(Z),pe(),p.update(Z,te.device,k),W(),f.update(Z,!1),f.camera.updateMatrixWorld(),c.draw(n.hud.canvas,n.hud.layout(),f.camera,k.step,k.jams,Z))},idle(Z){_+=Z,(x==="run"||x==="after"&&_>ZR)&&j("title"),x==="after"&&c.clear(n.hud.canvas),x==="title"&&MR(k),k.update(Z),L(Z),f.update(Z,!0)},snapshot(){return S},render(Z){d.render(Z)},resize(){P(),D=n.hud.layout()}};return P(),k.start(),f.update(0,!0,!0),fe}const n3={title:"Flatpack Frenzy",tagline:"Build BILLY before the belt beats you.",briefing:"You work the returns belt at IKEA, and it never ends. Grab the sides, then the shelves, then the back panel as each one crosses the line. Every bookcase speeds the belt up. A wrong or missed part jams it, and three jams end the run.",theme:{accent:"#ffdb00",ink:"#ffffff",surface:"#0b2a47"},actions:{primary:"Grab"},options:[_b],setup:t3},i3=["primary","secondary","jump","dash","use"],Gg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Vg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},nu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},r3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},If=56,s3=.16;class a3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,If);this.stickVector={x:s/o*(l/If),y:-a/o*(l/If)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const v of t)nu[v]&&o.add(nu[v]);for(const v of this.tapped)nu[v]&&o.add(nu[v]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const x=A=>Math.abs(v.axes[A]??0)>s3?v.axes[A]:0,_=x(0),h=x(1),m=x(2),M=x(3);let y=_!==0||h!==0||m!==0||M!==0;i+=_,r-=h,s+=m*2.6*e,a-=M*1.8*e;for(const[A,E]of Object.entries(r3))(c=v.buttons[Number(A)])!=null&&c.pressed&&(o.add(E),y=!0);(p=v.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:a*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const o3=[],Df={items:o3},Wg=Df==null?void 0:Df.items,qp=(Array.isArray(Wg)?Wg:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),l3=new Set(qp.map(n=>n.id)),Xg=qp.some(n=>n.kind==="coin"),iu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},u3={low:1,medium:1.5,high:2},c3={low:1e6,medium:16e5,high:16e5},wd=new Set,An=n=>(n&&wd.size<4e3&&wd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...wd],writable:!1,configurable:!1});function be(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function f3(n,e){var Me;await TM();let t={...iu},i={},r=0;try{const B=JSON.parse(pn.loadSaved()||"{}");if(B&&typeof B=="object"){const J=B.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):iu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):iu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:iu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),f=be("canvas",{id:"toki-hud-canvas"}),d=be("div",{class:"toki-objective"}),c=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),v=be("div",{class:"toki-say",role:"status"}),x=be("div",{class:"toki-crosshair",hidden:!0}),_=be("div",{class:"toki-say-room"},[v]),h=be("div",{id:"toki-hud"},[d,c,p,_,x]),m=be("div",{class:"toki-safe"}),M=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),y=be("div",{class:"toki-touch-buttons",hidden:!0}),A=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>xt()}),E=be("div",{id:"toki-screen",hidden:!0}),g=be("div",{id:"toki-shell"},[u,f,h,M,y,A,E,m]);g.style.setProperty("--accent",n.theme.accent),g.style.setProperty("--ink",n.theme.ink),g.style.setProperty("--surface",n.theme.surface),e.replaceChildren(g),document.title=n.title;const S=new sb({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=lx,S.toneMapping=yc,S.info.autoReset=!1;let I=1,b=0,U=!1;const z=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(c3[t.quality]/B),ce=Math.min(window.devicePixelRatio||1,u3[t.quality],J)*I;Math.abs(ce-S.getPixelRatio())>.01&&S.setPixelRatio(ce)};z();const Y=new AudioContext,N=Y.createGain(),$=Y.createAnalyser();$.fftSize=512,N.gain.value=t.volume,N.connect($),$.connect(Y.destination);const k=new Float32Array($.fftSize);let C=0;const F=new Map,L=new Map;let P=0,D=null,W=!1;const pe=[],j=()=>{const B=g.getBoundingClientRect(),J=e.clientWidth||1,ce=e.clientHeight||1,q=ni=>{const gi=ni.getBoundingClientRect();return gi.width<1||gi.height<1?null:Object.freeze({left:Math.floor(gi.left-B.left),top:Math.floor(gi.top-B.top),right:Math.ceil(gi.right-B.left),bottom:Math.ceil(gi.bottom-B.top)})},de=window.getComputedStyle(m),Ne=ni=>Math.max(0,Math.round(parseFloat(ni)||0)),xe=Object.freeze({top:Ne(de.paddingTop),right:Ne(de.paddingRight),bottom:Ne(de.paddingBottom),left:Ne(de.paddingLeft)}),je=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Et=q(d),Pt=q(c),Ht=q(p),En=q(_),Vn=q(y),qi=q(A);let Ii=xe.left,Gt=xe.top,Wn=J-xe.right,mi=ce-xe.bottom;for(const ni of[Et,qi,Ht,Pt,En])ni&&(ni.top+ni.bottom<ce?Gt=Math.max(Gt,ni.bottom):mi=Math.min(mi,ni.top));return Vn&&Vn.top<mi&&Vn.bottom>Gt&&((Vn.left-Ii)*(mi-Gt)>=(Wn-Ii)*(Vn.top-Gt)?Wn=Math.min(Wn,Vn.left):mi=Vn.top),Wn=Math.max(Ii,Wn),mi=Math.max(Gt,mi),Object.freeze({width:J,height:ce,shape:je==="upright"||je==="short"?je:"wide",touch:!A.hidden,inset:xe,objective:Et,meters:Pt,counters:Ht,say:En,actions:Vn,pause:qi,free:Object.freeze({left:Ii,top:Gt,right:Wn,bottom:mi})})},fe={layout(){return D??(D=j())},onLayout(B){typeof B=="function"&&pe.length<8&&pe.push(B)},objective(B){d.textContent!==B&&(D=null),d.textContent=An(B),d.hidden=!B},meter(B,J,ce){let q=F.get(B);if(ce===null){q==null||q.row.remove(),F.delete(B),D=null;return}if(!q){D=null;const de=be("div",{class:"toki-meter-fill"}),Ne=be("div",{class:"toki-meter"},[be("span",{text:An(J)}),be("div",{class:"toki-meter-track"},[de])]);c.append(Ne),q={row:Ne,fill:de},F.set(B,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(B,J,ce){let q=L.get(B);if(ce===null){q==null||q.row.remove(),L.delete(B),D=null;return}if(!q){D=null;const de=be("strong"),Ne=be("div",{class:"toki-counter"},[be("span",{text:An(J)}),de]);p.append(Ne),q={row:Ne,value:de},L.set(B,q)}q.value.textContent!==ce&&((q.value.textContent||"").length!==ce.length&&(D=null),q.value.textContent=An(ce))},say(B,J=4){v.textContent=An(B),v.hidden=!B,D=null,window.clearTimeout(P),B&&(P=window.setTimeout(()=>{v.hidden=!0,D=null},J*1e3))},crosshair(B){x.hidden=!B},canvas:f},Z=()=>{var B;fe.objective("");for(const J of[...F.keys()])fe.meter(J,"",null);for(const J of[...L.keys()])fe.counter(J,"",null);fe.say(""),fe.crosshair(!1),(B=f.getContext("2d"))==null||B.clearRect(0,0,f.width,f.height)};let te=o?"preview":"title",ue=!1,Ie={title:"",reason:"",results:[],newBest:!1};const Ke=(B,J)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,J):"",Oe={renderer:S,audio:{ctx:Y,out:N},hud:fe,owns:B=>l3.has(B)&&pn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,J){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(B))),ce.height=Math.max(1,Math.min(4096,Math.floor(J))),ce},end(B){if(te!=="playing")return;te="ended",ue=!!(B!=null&&B.won),Ge.releaseAll(),ut();const J=Math.max(0,Math.floor(Je.snapshot().score||0)),ce=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(de=>({label:Ke(de==null?void 0:de.label,24),value:Ke(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),q=J>r;q&&(r=J,s()),Ie={title:Ke(B==null?void 0:B.title,40),reason:Ke(B==null?void 0:B.reason,160),results:ce,newBest:q},pn.gameOver(J,ue),se("ended")},store:{get:B=>i[B],set(B,J){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof J=="string"?J.slice(0,120):J,s())}}};if(o){const B=(a.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(B),h.hidden=!0;const J=new Fp;J.background=new Ue(1645345),J.add(new kx(14673663,2105898,1.1));const ce=new ic(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,J.add(ce);const q=new ic(10467327,1.2);q.position.set(-4,2,-3),J.add(q);const de=new qe(new Bp(1.6,48),new ot({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,J.add(de);const Ne=n.preview?n.preview(Oe,B):new $t,xe=new es().setFromObject(Ne),je=xe.getSize(new G),Et=xe.getCenter(new G),Pt=1.5/Math.max(je.x,je.y,je.z,.001),Ht=new $t;Ne.position.sub(Et),Ht.add(Ne),Ht.scale.setScalar(Pt),Ht.position.y=je.y*Pt/2+.02,J.add(Ht);const En=new Fn(38,1,.1,50);En.position.set(2.1,1.5,2.6),En.lookAt(0,.7,0);const Vn=()=>{const Gt=e.clientWidth||1,Wn=e.clientHeight||1;S.setSize(Gt,Wn,!1),En.aspect=Gt/Wn,En.updateProjectionMatrix()};new ResizeObserver(Vn).observe(e),Vn();let qi=0;const Ii=Gt=>{l||(Ht.rotation.y=Gt*6e-4),S.info.reset(),S.render(J,En),qi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:qi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:au,audioPeak:0,camera:[En.position.x,En.position.y,En.position.z],yaw:0,pitch:0,device:"keyboard"}),qi===3&&pn.ready(),window.requestAnimationFrame(Ii)};window.requestAnimationFrame(Ii);return}const Ze=i3.filter(B=>typeof n.actions[B]=="string"),Ge=new a3({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{te==="playing"?xt():te==="paused"&&we==="pause"&&It()},onTouch:()=>{Ve=!0,ie()},onStick:B=>{M.hidden=!B,B&&(M.style.left=`${B.x}px`,M.style.top=`${B.y}px`,M.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of Ze){const J=be("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:An(n.actions[B])}),ce=q=>de=>{de.preventDefault(),Ge.setTouchAction(B,q)};J.addEventListener("pointerdown",ce(!0));for(const q of["pointerup","pointercancel","pointerleave"])J.addEventListener(q,ce(!1));y.append(J)}let Xe=!1;const wt=()=>{var B;if(Ge.device==="keyboard")try{const J=u.requestPointerLock();(B=J==null?void 0:J.catch)==null||B.call(J,()=>{})}catch{}},ut=()=>{document.pointerLockElement&&document.exitPointerLock(),Xe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Xe=!0:Xe&&te==="playing"&&(Xe=!1,xt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&te==="playing"&&xt()}),u.addEventListener("pointerdown",B=>{window.focus(),te==="playing"&&B.pointerType==="mouse"&&wt()});const Je=n.setup(Oe),ht={};for(const B of n.options||[])ht[B.id]=((Me=B.choices[0])==null?void 0:Me.id)??"";let Jt=0,gt=0;const St=()=>{Z(),Ge.releaseAll(),Je.start({...ht}),Jt=0,gt=0,C=0,te="playing",se(null),Y.resume(),pn.gameplayStart(),wt(),U=!1,b=0},xt=()=>{te==="playing"&&(te="paused",Ge.releaseAll(),ut(),Y.suspend(),se("pause"))},It=()=>{te==="paused"&&(te="playing",se(null),Y.resume(),wt())},V=()=>{Z(),te="title",Y.resume(),se("title")};pn.onPause(()=>xt()),pn.onContinue(()=>{te!=="ended"||ue||!Xg||!Je.resume||(Ge.releaseAll(),Je.resume(),te="playing",se(null),Y.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||we!=="title"&&we!=="ended"&&we!=="pause"||(B.preventDefault(),we==="pause"?It():St())});const he=B=>{var J;B&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&B.focus({preventScroll:!0})};let we=null,Ve=!1;function ie(){const B=Ve&&we===null;y.hidden===B&&(D=null,W=!0),y.hidden=!B,A.hidden=!B}let Pe="title";const ge=(B,J,ce,q=!1)=>be("button",{id:B,type:"button",class:q?"toki-button toki-primary":"toki-button",text:J,onclick:ce}),Le=(B,J,ce,q)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:B}),be("div",{class:"toki-segmented",role:"group","aria-label":B},J.map(de=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===de.id),text:de.label,onclick:()=>{q(de.id),se(we)}})))]),R=(B,J,ce,q,de,Ne)=>{const xe=be("input",{type:"range",min:J,max:ce,step:q,value:de,"aria-label":B,oninput:()=>{Ne(Number(xe.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:B}),xe])},w=(B,J,ce)=>{const q=be("input",{type:"checkbox","aria-label":B,oninput:()=>{ce(q.checked),s()}});return q.checked=J,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:B}),q])},X=()=>qp.length>0&&pn.hasStore()?ge("toki-store","Store",()=>pn.openStore()):null;function se(B){if(we=B,ie(),E.hidden=B===null,E.dataset.screen=B??"",h.hidden=te!=="playing"&&te!=="paused",D=null,B===null){E.replaceChildren(),he(u);return}let J;if(B==="title")J=be("div",{class:"toki-panel toki-title"},[be("h1",{text:An(n.title)}),be("p",{class:"toki-tagline",text:An(n.tagline)}),be("p",{class:"toki-briefing",text:An(n.briefing)}),...(n.options||[]).map(ce=>Le(An(ce.label),ce.choices.map(q=>({id:q.id,label:An(q.label)})),()=>ht[ce.id],q=>{ht[ce.id]=q})),be("div",{class:"toki-row"},[ge("toki-play","Play",St,!0),X(),ge("toki-settings","Settings",()=>{Pe="title",se("settings")}),ge("toki-controls","Controls",()=>{Pe="title",se("controls")})])]);else if(B==="pause")J=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[ge("toki-resume","Resume",It,!0),X(),ge("toki-settings","Settings",()=>{Pe="pause",se("settings")}),ge("toki-controls","Controls",()=>{Pe="pause",se("controls")}),ge("toki-restart","Restart",St),ge("toki-title","Quit to title",V)])]);else if(B==="ended"){const ce=Math.max(0,Math.floor(Je.snapshot().score||0)),q=de=>de.toLocaleString("en-US");J=be("div",{class:`toki-panel toki-ended ${ue?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:ue?"Run complete":"Run over"}),be("h2",{text:An(Ie.title)||(ue?"You made it":"Not this time")}),Ie.reason?be("p",{class:"toki-briefing",text:An(Ie.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:q(ce)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Ie.newBest?"New best":"Best"}),be("strong",{text:q(Math.max(r,ce))})])]),Ie.results.length?be("dl",{class:"toki-results"},Ie.results.flatMap(de=>[be("dt",{text:An(de.label)}),be("dd",{text:An(de.value)})])):null,be("div",{class:"toki-row"},[ge("toki-again","Play again",St,!0),!ue&&Xg&&Je.resume&&pn.hasContinue()?ge("toki-continue","Continue",()=>pn.offerContinue()):null,X(),ge("toki-title","Title",V)])])}else if(B==="settings")J=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,ce=>{t.volume=ce,N.gain.value=ce}),R("Look sensitivity",.2,3,.1,t.sensitivity,ce=>{t.sensitivity=ce}),w("Invert look up and down",t.invertY,ce=>{t.invertY=ce}),Le("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ce=>{t.quality=ce,S.shadowMap.enabled=ce!=="low",I=1,U=!1,b=0,z(),s()}),w("Reduce motion",t.reducedMotion,ce=>{t.reducedMotion=ce}),be("div",{class:"toki-row"},[ge("toki-back","Back",()=>se(Pe),!0)])]);else{const ce=[["Move",Gg[0][1],"Left stick"],["Look",Gg[1][1],"Right stick"],...Ze.map(q=>[n.actions[q],Vg[q].keyboard,Vg[q].controller]),["Pause","Esc or P","Start"]];J=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},ce.map(([q,de,Ne])=>be("tr",{},[be("th",{text:q}),be("td",{text:de}),be("td",{text:Ne})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[ge("toki-back","Back",()=>se(Pe),!0)])])}E.replaceChildren(J),E.scrollTop=0,he(J.querySelector(".toki-primary"))}const ne=()=>{var ce;const B=e.clientWidth||1,J=e.clientHeight||1;z(),S.setSize(B,J,!1),Je.camera.aspect=B/J,Je.camera.updateProjectionMatrix(),f.width=B,f.height=J,D=null,W=!0,(ce=Je.resize)==null||ce.call(Je,B,J)};new ResizeObserver(ne).observe(e),ne();const me=new G,Se=new G;let ae=au;const le=()=>{const B=Je.scene,J={...au,environment:B.environment!==null,fog:B.fog!==null,post:typeof Je.render=="function"};return B.traverseVisible(ce=>{if(ce instanceof al){J.lights+=1,ce.castShadow&&(J.shadowLights+=1);return}if(!(ce instanceof qe))return;J.meshes+=1,ce.castShadow&&(J.casters+=1);const q=Array.isArray(ce.material)?ce.material[0]:ce.material;q&&(q instanceof ot?(J.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),(J.environment||q.envMap)&&(J.reflecting+=1)):q instanceof nw||q instanceof tw||q instanceof V0?(J.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),!(q instanceof V0)&&q.envMap&&(J.reflecting+=1)):q instanceof mr?J.unlit+=1:J.custom+=1)}),J},_e=[];let O=performance.now(),oe=0,re=0;const ye=B=>{var Et;const J=(B-O)/1e3;O=B;const ce=Math.min(Math.max(J,0),1/20);if(re+=1,W){W=!1;const Pt=fe.layout();for(const Ht of pe)Ht(Pt)}te==="playing"?(Ge.beginFrame(ce),Je.update(ce,Ge),Jt+=1,gt+=ce):(te==="title"||te==="ended")&&((Et=Je.idle)==null||Et.call(Je,ce)),S.info.reset(),Je.render?Je.render(S):S.render(Je.scene,Je.camera);const q=J>.25;te!=="paused"&&!q&&(_e.push(J),_e.length>90&&_e.shift());const de=_e.reduce((Pt,Ht)=>Pt+Ht,0)/Math.max(1,_e.length),Ne=de>0?1/de:0;if(re%6===0&&Y.state==="running"){$.getFloatTimeDomainData(k);let Pt=0;for(let Ht=0;Ht<k.length;Ht+=1)Pt+=k[Ht]*k[Ht];C=Math.max(C,Math.sqrt(Pt/k.length))}if(q)oe=0;else if(te!=="paused"&&_e.length>=45&&!U){if(b>0)Ne<b*1.1&&(U=!0,I=1,z(),_e.length=0),b=0,oe=0;else if(oe=Ne<50?oe+J:0,oe>1.5&&I>.5){const Pt=I===1;Pt&&(b=Ne),I=Math.max(.5,I*(Pt?.7:.85)),z(),oe=0,_e.length=0}}(re===2||re%60===0)&&(ae=le());const xe=Je.snapshot();Je.camera.getWorldPosition(Se),Je.camera.getWorldDirection(me);const je={phase:te,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:Jt,runSeconds:gt,fps:Ne,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ae,audioPeak:C,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(me.x,me.z),pitch:Math.asin(Math.max(-1,Math.min(1,me.y))),device:Ge.device};pn.report(je),re===2&&pn.ready(),window.requestAnimationFrame(ye)};se("title"),window.requestAnimationFrame(ye)}function h3(){const n=uo.useRef(null),e=uo.useRef(!1);return uo.useEffect(()=>{e.current||!n.current||(e.current=!0,f3(n3,n.current))},[]),iv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ox(document.getElementById("root")).render(iv.jsx(h3,{}));
