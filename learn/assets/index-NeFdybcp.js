function Fp(s,i){for(var l=0;l<i.length;l++){const d=i[l];if(typeof d!="string"&&!Array.isArray(d)){for(const h in d)if(h!=="default"&&!(h in s)){const f=Object.getOwnPropertyDescriptor(d,h);f&&Object.defineProperty(s,h,f.get?f:{enumerable:!0,get:()=>d[h]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))d(h);new MutationObserver(h=>{for(const f of h)if(f.type==="childList")for(const v of f.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&d(v)}).observe(document,{childList:!0,subtree:!0});function l(h){const f={};return h.integrity&&(f.integrity=h.integrity),h.referrerPolicy&&(f.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?f.credentials="include":h.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function d(h){if(h.ep)return;h.ep=!0;const f=l(h);fetch(h.href,f)}})();function Hp(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var xi={exports:{}},Yr={},Si={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uc;function Up(){if(Uc)return J;Uc=1;var s=Symbol.for("react.element"),i=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),v=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),_=Symbol.iterator;function I(y){return y===null||typeof y!="object"?null:(y=_&&y[_]||y["@@iterator"],typeof y=="function"?y:null)}var H={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B=Object.assign,$={};function M(y,E,Z){this.props=y,this.context=E,this.refs=$,this.updater=Z||H}M.prototype.isReactComponent={},M.prototype.setState=function(y,E){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,E,"setState")},M.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function te(){}te.prototype=M.prototype;function se(y,E,Z){this.props=y,this.context=E,this.refs=$,this.updater=Z||H}var X=se.prototype=new te;X.constructor=se,B(X,M.prototype),X.isPureReactComponent=!0;var ue=Array.isArray,Ae=Object.prototype.hasOwnProperty,He={current:null},Be={key:!0,ref:!0,__self:!0,__source:!0};function st(y,E,Z){var ee,re={},oe=null,ce=null;if(E!=null)for(ee in E.ref!==void 0&&(ce=E.ref),E.key!==void 0&&(oe=""+E.key),E)Ae.call(E,ee)&&!Be.hasOwnProperty(ee)&&(re[ee]=E[ee]);var ie=arguments.length-2;if(ie===1)re.children=Z;else if(1<ie){for(var me=Array(ie),tt=0;tt<ie;tt++)me[tt]=arguments[tt+2];re.children=me}if(y&&y.defaultProps)for(ee in ie=y.defaultProps,ie)re[ee]===void 0&&(re[ee]=ie[ee]);return{$$typeof:s,type:y,key:oe,ref:ce,props:re,_owner:He.current}}function Ft(y,E){return{$$typeof:s,type:y.type,key:E,ref:y.ref,props:y.props,_owner:y._owner}}function Pt(y){return typeof y=="object"&&y!==null&&y.$$typeof===s}function fn(y){var E={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(Z){return E[Z]})}var jt=/\/+/g;function et(y,E){return typeof y=="object"&&y!==null&&y.key!=null?fn(""+y.key):E.toString(36)}function pt(y,E,Z,ee,re){var oe=typeof y;(oe==="undefined"||oe==="boolean")&&(y=null);var ce=!1;if(y===null)ce=!0;else switch(oe){case"string":case"number":ce=!0;break;case"object":switch(y.$$typeof){case s:case i:ce=!0}}if(ce)return ce=y,re=re(ce),y=ee===""?"."+et(ce,0):ee,ue(re)?(Z="",y!=null&&(Z=y.replace(jt,"$&/")+"/"),pt(re,E,Z,"",function(tt){return tt})):re!=null&&(Pt(re)&&(re=Ft(re,Z+(!re.key||ce&&ce.key===re.key?"":(""+re.key).replace(jt,"$&/")+"/")+y)),E.push(re)),1;if(ce=0,ee=ee===""?".":ee+":",ue(y))for(var ie=0;ie<y.length;ie++){oe=y[ie];var me=ee+et(oe,ie);ce+=pt(oe,E,Z,me,re)}else if(me=I(y),typeof me=="function")for(y=me.call(y),ie=0;!(oe=y.next()).done;)oe=oe.value,me=ee+et(oe,ie++),ce+=pt(oe,E,Z,me,re);else if(oe==="object")throw E=String(y),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.");return ce}function bt(y,E,Z){if(y==null)return y;var ee=[],re=0;return pt(y,ee,"","",function(oe){return E.call(Z,oe,re++)}),ee}function Ye(y){if(y._status===-1){var E=y._result;E=E(),E.then(function(Z){(y._status===0||y._status===-1)&&(y._status=1,y._result=Z)},function(Z){(y._status===0||y._status===-1)&&(y._status=2,y._result=Z)}),y._status===-1&&(y._status=0,y._result=E)}if(y._status===1)return y._result.default;throw y._result}var we={current:null},R={transition:null},Q={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:R,ReactCurrentOwner:He};function W(){throw Error("act(...) is not supported in production builds of React.")}return J.Children={map:bt,forEach:function(y,E,Z){bt(y,function(){E.apply(this,arguments)},Z)},count:function(y){var E=0;return bt(y,function(){E++}),E},toArray:function(y){return bt(y,function(E){return E})||[]},only:function(y){if(!Pt(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},J.Component=M,J.Fragment=l,J.Profiler=h,J.PureComponent=se,J.StrictMode=d,J.Suspense=S,J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,J.act=W,J.cloneElement=function(y,E,Z){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var ee=B({},y.props),re=y.key,oe=y.ref,ce=y._owner;if(E!=null){if(E.ref!==void 0&&(oe=E.ref,ce=He.current),E.key!==void 0&&(re=""+E.key),y.type&&y.type.defaultProps)var ie=y.type.defaultProps;for(me in E)Ae.call(E,me)&&!Be.hasOwnProperty(me)&&(ee[me]=E[me]===void 0&&ie!==void 0?ie[me]:E[me])}var me=arguments.length-2;if(me===1)ee.children=Z;else if(1<me){ie=Array(me);for(var tt=0;tt<me;tt++)ie[tt]=arguments[tt+2];ee.children=ie}return{$$typeof:s,type:y.type,key:re,ref:oe,props:ee,_owner:ce}},J.createContext=function(y){return y={$$typeof:v,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:f,_context:y},y.Consumer=y},J.createElement=st,J.createFactory=function(y){var E=st.bind(null,y);return E.type=y,E},J.createRef=function(){return{current:null}},J.forwardRef=function(y){return{$$typeof:j,render:y}},J.isValidElement=Pt,J.lazy=function(y){return{$$typeof:A,_payload:{_status:-1,_result:y},_init:Ye}},J.memo=function(y,E){return{$$typeof:b,type:y,compare:E===void 0?null:E}},J.startTransition=function(y){var E=R.transition;R.transition={};try{y()}finally{R.transition=E}},J.unstable_act=W,J.useCallback=function(y,E){return we.current.useCallback(y,E)},J.useContext=function(y){return we.current.useContext(y)},J.useDebugValue=function(){},J.useDeferredValue=function(y){return we.current.useDeferredValue(y)},J.useEffect=function(y,E){return we.current.useEffect(y,E)},J.useId=function(){return we.current.useId()},J.useImperativeHandle=function(y,E,Z){return we.current.useImperativeHandle(y,E,Z)},J.useInsertionEffect=function(y,E){return we.current.useInsertionEffect(y,E)},J.useLayoutEffect=function(y,E){return we.current.useLayoutEffect(y,E)},J.useMemo=function(y,E){return we.current.useMemo(y,E)},J.useReducer=function(y,E,Z){return we.current.useReducer(y,E,Z)},J.useRef=function(y){return we.current.useRef(y)},J.useState=function(y){return we.current.useState(y)},J.useSyncExternalStore=function(y,E,Z){return we.current.useSyncExternalStore(y,E,Z)},J.useTransition=function(){return we.current.useTransition()},J.version="18.3.1",J}var $c;function Ii(){return $c||($c=1,Si.exports=Up()),Si.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bc;function $p(){if(Bc)return Yr;Bc=1;var s=Ii(),i=Symbol.for("react.element"),l=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,h=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function v(j,S,b){var A,_={},I=null,H=null;b!==void 0&&(I=""+b),S.key!==void 0&&(I=""+S.key),S.ref!==void 0&&(H=S.ref);for(A in S)d.call(S,A)&&!f.hasOwnProperty(A)&&(_[A]=S[A]);if(j&&j.defaultProps)for(A in S=j.defaultProps,S)_[A]===void 0&&(_[A]=S[A]);return{$$typeof:i,type:j,key:I,ref:H,props:_,_owner:h.current}}return Yr.Fragment=l,Yr.jsx=v,Yr.jsxs=v,Yr}var Yc;function Bp(){return Yc||(Yc=1,xi.exports=$p()),xi.exports}var u=Bp(),P=Ii();const Yp=Hp(P),Vp=Fp({__proto__:null,default:Yp},[P]);var da={},ji={exports:{}},Xe={},bi={exports:{}},_i={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc;function qp(){return Vc||(Vc=1,function(s){function i(R,Q){var W=R.length;R.push(Q);e:for(;0<W;){var y=W-1>>>1,E=R[y];if(0<h(E,Q))R[y]=Q,R[W]=E,W=y;else break e}}function l(R){return R.length===0?null:R[0]}function d(R){if(R.length===0)return null;var Q=R[0],W=R.pop();if(W!==Q){R[0]=W;e:for(var y=0,E=R.length,Z=E>>>1;y<Z;){var ee=2*(y+1)-1,re=R[ee],oe=ee+1,ce=R[oe];if(0>h(re,W))oe<E&&0>h(ce,re)?(R[y]=ce,R[oe]=W,y=oe):(R[y]=re,R[ee]=W,y=ee);else if(oe<E&&0>h(ce,W))R[y]=ce,R[oe]=W,y=oe;else break e}}return Q}function h(R,Q){var W=R.sortIndex-Q.sortIndex;return W!==0?W:R.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;s.unstable_now=function(){return f.now()}}else{var v=Date,j=v.now();s.unstable_now=function(){return v.now()-j}}var S=[],b=[],A=1,_=null,I=3,H=!1,B=!1,$=!1,M=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,se=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function X(R){for(var Q=l(b);Q!==null;){if(Q.callback===null)d(b);else if(Q.startTime<=R)d(b),Q.sortIndex=Q.expirationTime,i(S,Q);else break;Q=l(b)}}function ue(R){if($=!1,X(R),!B)if(l(S)!==null)B=!0,Ye(Ae);else{var Q=l(b);Q!==null&&we(ue,Q.startTime-R)}}function Ae(R,Q){B=!1,$&&($=!1,te(st),st=-1),H=!0;var W=I;try{for(X(Q),_=l(S);_!==null&&(!(_.expirationTime>Q)||R&&!fn());){var y=_.callback;if(typeof y=="function"){_.callback=null,I=_.priorityLevel;var E=y(_.expirationTime<=Q);Q=s.unstable_now(),typeof E=="function"?_.callback=E:_===l(S)&&d(S),X(Q)}else d(S);_=l(S)}if(_!==null)var Z=!0;else{var ee=l(b);ee!==null&&we(ue,ee.startTime-Q),Z=!1}return Z}finally{_=null,I=W,H=!1}}var He=!1,Be=null,st=-1,Ft=5,Pt=-1;function fn(){return!(s.unstable_now()-Pt<Ft)}function jt(){if(Be!==null){var R=s.unstable_now();Pt=R;var Q=!0;try{Q=Be(!0,R)}finally{Q?et():(He=!1,Be=null)}}else He=!1}var et;if(typeof se=="function")et=function(){se(jt)};else if(typeof MessageChannel<"u"){var pt=new MessageChannel,bt=pt.port2;pt.port1.onmessage=jt,et=function(){bt.postMessage(null)}}else et=function(){M(jt,0)};function Ye(R){Be=R,He||(He=!0,et())}function we(R,Q){st=M(function(){R(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(R){R.callback=null},s.unstable_continueExecution=function(){B||H||(B=!0,Ye(Ae))},s.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ft=0<R?Math.floor(1e3/R):5},s.unstable_getCurrentPriorityLevel=function(){return I},s.unstable_getFirstCallbackNode=function(){return l(S)},s.unstable_next=function(R){switch(I){case 1:case 2:case 3:var Q=3;break;default:Q=I}var W=I;I=Q;try{return R()}finally{I=W}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(R,Q){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var W=I;I=R;try{return Q()}finally{I=W}},s.unstable_scheduleCallback=function(R,Q,W){var y=s.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?y+W:y):W=y,R){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=W+E,R={id:A++,callback:Q,priorityLevel:R,startTime:W,expirationTime:E,sortIndex:-1},W>y?(R.sortIndex=W,i(b,R),l(S)===null&&R===l(b)&&($?(te(st),st=-1):$=!0,we(ue,W-y))):(R.sortIndex=E,i(S,R),B||H||(B=!0,Ye(Ae))),R},s.unstable_shouldYield=fn,s.unstable_wrapCallback=function(R){var Q=I;return function(){var W=I;I=Q;try{return R.apply(this,arguments)}finally{I=W}}}}(_i)),_i}var qc;function Kp(){return qc||(qc=1,bi.exports=qp()),bi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kc;function Qp(){if(Kc)return Xe;Kc=1;var s=Ii(),i=Kp();function l(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,h={};function f(e,t){v(e,t),v(e+"Capture",t)}function v(e,t){for(h[e]=t,e=0;e<t.length;e++)d.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S=Object.prototype.hasOwnProperty,b=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},_={};function I(e){return S.call(_,e)?!0:S.call(A,e)?!1:b.test(e)?_[e]=!0:(A[e]=!0,!1)}function H(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function B(e,t,n,r){if(t===null||typeof t>"u"||H(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function $(e,t,n,r,o,a,c){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=c}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){M[e]=new $(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];M[t]=new $(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){M[e]=new $(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){M[e]=new $(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){M[e]=new $(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){M[e]=new $(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){M[e]=new $(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){M[e]=new $(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){M[e]=new $(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function se(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,se);M[t]=new $(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,se);M[t]=new $(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,se);M[t]=new $(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){M[e]=new $(e,1,!1,e.toLowerCase(),null,!1,!1)}),M.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){M[e]=new $(e,1,!1,e.toLowerCase(),null,!0,!0)});function X(e,t,n,r){var o=M.hasOwnProperty(t)?M[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(B(t,n,o,r)&&(n=null),r||o===null?I(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ue=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ae=Symbol.for("react.element"),He=Symbol.for("react.portal"),Be=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),Ft=Symbol.for("react.profiler"),Pt=Symbol.for("react.provider"),fn=Symbol.for("react.context"),jt=Symbol.for("react.forward_ref"),et=Symbol.for("react.suspense"),pt=Symbol.for("react.suspense_list"),bt=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),R=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=R&&e[R]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,y;function E(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var Z=!1;function ee(e,t){if(!e||Z)return"";Z=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(x){var r=x}Reflect.construct(e,[],t)}else{try{t.call()}catch(x){r=x}e.call(t.prototype)}else{try{throw Error()}catch(x){r=x}e()}}catch(x){if(x&&r&&typeof x.stack=="string"){for(var o=x.stack.split(`
`),a=r.stack.split(`
`),c=o.length-1,p=a.length-1;1<=c&&0<=p&&o[c]!==a[p];)p--;for(;1<=c&&0<=p;c--,p--)if(o[c]!==a[p]){if(c!==1||p!==1)do if(c--,p--,0>p||o[c]!==a[p]){var m=`
`+o[c].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=c&&0<=p);break}}}finally{Z=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?E(e):""}function re(e){switch(e.tag){case 5:return E(e.type);case 16:return E("Lazy");case 13:return E("Suspense");case 19:return E("SuspenseList");case 0:case 2:case 15:return e=ee(e.type,!1),e;case 11:return e=ee(e.type.render,!1),e;case 1:return e=ee(e.type,!0),e;default:return""}}function oe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Be:return"Fragment";case He:return"Portal";case Ft:return"Profiler";case st:return"StrictMode";case et:return"Suspense";case pt:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case fn:return(e.displayName||"Context")+".Consumer";case Pt:return(e._context.displayName||"Context")+".Provider";case jt:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case bt:return t=e.displayName||null,t!==null?t:oe(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return oe(e(t))}catch{}}return null}function ce(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oe(t);case 8:return t===st?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ie(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function me(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function tt(e){var t=me(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(c){r=""+c,a.call(this,c)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(c){r=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function eo(e){e._valueTracker||(e._valueTracker=tt(e))}function Ki(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=me(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function to(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ta(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Qi(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ie(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Gi(e,t){t=t.checked,t!=null&&X(e,"checked",t,!1)}function Aa(e,t){Gi(e,t);var n=ie(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Na(e,t.type,n):t.hasOwnProperty("defaultValue")&&Na(e,t.type,ie(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Xi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Na(e,t,n){(t!=="number"||to(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var sr=Array.isArray;function Pn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ie(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Pa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(l(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(l(92));if(sr(n)){if(1<n.length)throw Error(l(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ie(n)}}function Ji(e,t){var n=ie(t.value),r=ie(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function el(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function tl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oa(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?tl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var no,nl=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(no=no||document.createElement("div"),no.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=no.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var lr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Bd=["Webkit","ms","Moz","O"];Object.keys(lr).forEach(function(e){Bd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),lr[t]=lr[e]})});function rl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||lr.hasOwnProperty(e)&&lr[e]?(""+t).trim():t+"px"}function ol(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=rl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Yd=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ia(e,t){if(t){if(Yd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(l(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(l(61))}if(t.style!=null&&typeof t.style!="object")throw Error(l(62))}}function Ma(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ra=null;function La(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var za=null,On=null,In=null;function al(e){if(e=Nr(e)){if(typeof za!="function")throw Error(l(280));var t=e.stateNode;t&&(t=Co(t),za(e.stateNode,e.type,t))}}function sl(e){On?In?In.push(e):In=[e]:On=e}function il(){if(On){var e=On,t=In;if(In=On=null,al(e),t)for(e=0;e<t.length;e++)al(t[e])}}function ll(e,t){return e(t)}function ul(){}var Wa=!1;function cl(e,t,n){if(Wa)return e(t,n);Wa=!0;try{return ll(e,t,n)}finally{Wa=!1,(On!==null||In!==null)&&(ul(),il())}}function ur(e,t){var n=e.stateNode;if(n===null)return null;var r=Co(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var Da=!1;if(j)try{var cr={};Object.defineProperty(cr,"passive",{get:function(){Da=!0}}),window.addEventListener("test",cr,cr),window.removeEventListener("test",cr,cr)}catch{Da=!1}function Vd(e,t,n,r,o,a,c,p,m){var x=Array.prototype.slice.call(arguments,3);try{t.apply(n,x)}catch(T){this.onError(T)}}var dr=!1,ro=null,oo=!1,Fa=null,qd={onError:function(e){dr=!0,ro=e}};function Kd(e,t,n,r,o,a,c,p,m){dr=!1,ro=null,Vd.apply(qd,arguments)}function Qd(e,t,n,r,o,a,c,p,m){if(Kd.apply(this,arguments),dr){if(dr){var x=ro;dr=!1,ro=null}else throw Error(l(198));oo||(oo=!0,Fa=x)}}function mn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function dl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hl(e){if(mn(e)!==e)throw Error(l(188))}function Gd(e){var t=e.alternate;if(!t){if(t=mn(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return hl(o),e;if(a===r)return hl(o),t;a=a.sibling}throw Error(l(188))}if(n.return!==r.return)n=o,r=a;else{for(var c=!1,p=o.child;p;){if(p===n){c=!0,n=o,r=a;break}if(p===r){c=!0,r=o,n=a;break}p=p.sibling}if(!c){for(p=a.child;p;){if(p===n){c=!0,n=a,r=o;break}if(p===r){c=!0,r=a,n=o;break}p=p.sibling}if(!c)throw Error(l(189))}}if(n.alternate!==r)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function pl(e){return e=Gd(e),e!==null?fl(e):null}function fl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=fl(e);if(t!==null)return t;e=e.sibling}return null}var ml=i.unstable_scheduleCallback,gl=i.unstable_cancelCallback,Xd=i.unstable_shouldYield,Zd=i.unstable_requestPaint,xe=i.unstable_now,Jd=i.unstable_getCurrentPriorityLevel,Ha=i.unstable_ImmediatePriority,yl=i.unstable_UserBlockingPriority,ao=i.unstable_NormalPriority,eh=i.unstable_LowPriority,vl=i.unstable_IdlePriority,so=null,_t=null;function th(e){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(so,e,void 0,(e.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:oh,nh=Math.log,rh=Math.LN2;function oh(e){return e>>>=0,e===0?32:31-(nh(e)/rh|0)|0}var io=64,lo=4194304;function hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function uo(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,c=n&268435455;if(c!==0){var p=c&~o;p!==0?r=hr(p):(a&=c,a!==0&&(r=hr(a)))}else c=n&~o,c!==0?r=hr(c):a!==0&&(r=hr(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ft(t),o=1<<n,r|=e[n],t&=~o;return r}function ah(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sh(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var c=31-ft(a),p=1<<c,m=o[c];m===-1?((p&n)===0||(p&r)!==0)&&(o[c]=ah(p,t)):m<=t&&(e.expiredLanes|=p),a&=~p}}function Ua(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function wl(){var e=io;return io<<=1,(io&4194240)===0&&(io=64),e}function $a(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ft(t),e[t]=n}function ih(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-ft(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function Ba(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ft(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var le=0;function kl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var xl,Ya,Sl,jl,bl,Va=!1,co=[],Ht=null,Ut=null,$t=null,fr=new Map,mr=new Map,Bt=[],lh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _l(e,t){switch(e){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":Ut=null;break;case"mouseover":case"mouseout":$t=null;break;case"pointerover":case"pointerout":fr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mr.delete(t.pointerId)}}function gr(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=Nr(t),t!==null&&Ya(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function uh(e,t,n,r,o){switch(t){case"focusin":return Ht=gr(Ht,e,t,n,r,o),!0;case"dragenter":return Ut=gr(Ut,e,t,n,r,o),!0;case"mouseover":return $t=gr($t,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return fr.set(a,gr(fr.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,mr.set(a,gr(mr.get(a)||null,e,t,n,r,o)),!0}return!1}function Cl(e){var t=gn(e.target);if(t!==null){var n=mn(t);if(n!==null){if(t=n.tag,t===13){if(t=dl(n),t!==null){e.blockedOn=t,bl(e.priority,function(){Sl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ho(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ka(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ra=r,n.target.dispatchEvent(r),Ra=null}else return t=Nr(n),t!==null&&Ya(t),e.blockedOn=n,!1;t.shift()}return!0}function El(e,t,n){ho(e)&&n.delete(t)}function ch(){Va=!1,Ht!==null&&ho(Ht)&&(Ht=null),Ut!==null&&ho(Ut)&&(Ut=null),$t!==null&&ho($t)&&($t=null),fr.forEach(El),mr.forEach(El)}function yr(e,t){e.blockedOn===t&&(e.blockedOn=null,Va||(Va=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,ch)))}function vr(e){function t(o){return yr(o,e)}if(0<co.length){yr(co[0],e);for(var n=1;n<co.length;n++){var r=co[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ht!==null&&yr(Ht,e),Ut!==null&&yr(Ut,e),$t!==null&&yr($t,e),fr.forEach(t),mr.forEach(t),n=0;n<Bt.length;n++)r=Bt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Bt.length&&(n=Bt[0],n.blockedOn===null);)Cl(n),n.blockedOn===null&&Bt.shift()}var Mn=ue.ReactCurrentBatchConfig,po=!0;function dh(e,t,n,r){var o=le,a=Mn.transition;Mn.transition=null;try{le=1,qa(e,t,n,r)}finally{le=o,Mn.transition=a}}function hh(e,t,n,r){var o=le,a=Mn.transition;Mn.transition=null;try{le=4,qa(e,t,n,r)}finally{le=o,Mn.transition=a}}function qa(e,t,n,r){if(po){var o=Ka(e,t,n,r);if(o===null)ds(e,t,r,fo,n),_l(e,r);else if(uh(o,e,t,n,r))r.stopPropagation();else if(_l(e,r),t&4&&-1<lh.indexOf(e)){for(;o!==null;){var a=Nr(o);if(a!==null&&xl(a),a=Ka(e,t,n,r),a===null&&ds(e,t,r,fo,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else ds(e,t,r,null,n)}}var fo=null;function Ka(e,t,n,r){if(fo=null,e=La(r),e=gn(e),e!==null)if(t=mn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=dl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fo=e,null}function Tl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Jd()){case Ha:return 1;case yl:return 4;case ao:case eh:return 16;case vl:return 536870912;default:return 16}default:return 16}}var Yt=null,Qa=null,mo=null;function Al(){if(mo)return mo;var e,t=Qa,n=t.length,r,o="value"in Yt?Yt.value:Yt.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var c=n-e;for(r=1;r<=c&&t[n-r]===o[a-r];r++);return mo=o.slice(e,1<r?1-r:void 0)}function go(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function yo(){return!0}function Nl(){return!1}function nt(e){function t(n,r,o,a,c){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=c,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(a):a[p]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?yo:Nl,this.isPropagationStopped=Nl,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yo)},persist:function(){},isPersistent:yo}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ga=nt(Rn),wr=W({},Rn,{view:0,detail:0}),ph=nt(wr),Xa,Za,kr,vo=W({},wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:es,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(Xa=e.screenX-kr.screenX,Za=e.screenY-kr.screenY):Za=Xa=0,kr=e),Xa)},movementY:function(e){return"movementY"in e?e.movementY:Za}}),Pl=nt(vo),fh=W({},vo,{dataTransfer:0}),mh=nt(fh),gh=W({},wr,{relatedTarget:0}),Ja=nt(gh),yh=W({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0}),vh=nt(yh),wh=W({},Rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),kh=nt(wh),xh=W({},Rn,{data:0}),Ol=nt(xh),Sh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _h(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bh[e])?!!t[e]:!1}function es(){return _h}var Ch=W({},wr,{key:function(e){if(e.key){var t=Sh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=go(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:es,charCode:function(e){return e.type==="keypress"?go(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?go(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Eh=nt(Ch),Th=W({},vo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Il=nt(Th),Ah=W({},wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:es}),Nh=nt(Ah),Ph=W({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Oh=nt(Ph),Ih=W({},vo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mh=nt(Ih),Rh=[9,13,27,32],ts=j&&"CompositionEvent"in window,xr=null;j&&"documentMode"in document&&(xr=document.documentMode);var Lh=j&&"TextEvent"in window&&!xr,Ml=j&&(!ts||xr&&8<xr&&11>=xr),Rl=" ",Ll=!1;function zl(e,t){switch(e){case"keyup":return Rh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ln=!1;function zh(e,t){switch(e){case"compositionend":return Wl(t);case"keypress":return t.which!==32?null:(Ll=!0,Rl);case"textInput":return e=t.data,e===Rl&&Ll?null:e;default:return null}}function Wh(e,t){if(Ln)return e==="compositionend"||!ts&&zl(e,t)?(e=Al(),mo=Qa=Yt=null,Ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ml&&t.locale!=="ko"?null:t.data;default:return null}}var Dh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Dh[e.type]:t==="textarea"}function Fl(e,t,n,r){sl(r),t=jo(t,"onChange"),0<t.length&&(n=new Ga("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Sr=null,jr=null;function Fh(e){ou(e,0)}function wo(e){var t=Hn(e);if(Ki(t))return e}function Hh(e,t){if(e==="change")return t}var Hl=!1;if(j){var ns;if(j){var rs="oninput"in document;if(!rs){var Ul=document.createElement("div");Ul.setAttribute("oninput","return;"),rs=typeof Ul.oninput=="function"}ns=rs}else ns=!1;Hl=ns&&(!document.documentMode||9<document.documentMode)}function $l(){Sr&&(Sr.detachEvent("onpropertychange",Bl),jr=Sr=null)}function Bl(e){if(e.propertyName==="value"&&wo(jr)){var t=[];Fl(t,jr,e,La(e)),cl(Fh,t)}}function Uh(e,t,n){e==="focusin"?($l(),Sr=t,jr=n,Sr.attachEvent("onpropertychange",Bl)):e==="focusout"&&$l()}function $h(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wo(jr)}function Bh(e,t){if(e==="click")return wo(t)}function Yh(e,t){if(e==="input"||e==="change")return wo(t)}function Vh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mt=typeof Object.is=="function"?Object.is:Vh;function br(e,t){if(mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!S.call(t,o)||!mt(e[o],t[o]))return!1}return!0}function Yl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vl(e,t){var n=Yl(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Yl(n)}}function ql(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ql(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Kl(){for(var e=window,t=to();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=to(e.document)}return t}function os(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function qh(e){var t=Kl(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ql(n.ownerDocument.documentElement,n)){if(r!==null&&os(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=Vl(n,a);var c=Vl(n,r);o&&c&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(c.node,c.offset)):(t.setEnd(c.node,c.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Kh=j&&"documentMode"in document&&11>=document.documentMode,zn=null,as=null,_r=null,ss=!1;function Ql(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ss||zn==null||zn!==to(r)||(r=zn,"selectionStart"in r&&os(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_r&&br(_r,r)||(_r=r,r=jo(as,"onSelect"),0<r.length&&(t=new Ga("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=zn)))}function ko(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wn={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},is={},Gl={};j&&(Gl=document.createElement("div").style,"AnimationEvent"in window||(delete Wn.animationend.animation,delete Wn.animationiteration.animation,delete Wn.animationstart.animation),"TransitionEvent"in window||delete Wn.transitionend.transition);function xo(e){if(is[e])return is[e];if(!Wn[e])return e;var t=Wn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gl)return is[e]=t[n];return e}var Xl=xo("animationend"),Zl=xo("animationiteration"),Jl=xo("animationstart"),eu=xo("transitionend"),tu=new Map,nu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){tu.set(e,t),f(t,[e])}for(var ls=0;ls<nu.length;ls++){var us=nu[ls],Qh=us.toLowerCase(),Gh=us[0].toUpperCase()+us.slice(1);Vt(Qh,"on"+Gh)}Vt(Xl,"onAnimationEnd"),Vt(Zl,"onAnimationIteration"),Vt(Jl,"onAnimationStart"),Vt("dblclick","onDoubleClick"),Vt("focusin","onFocus"),Vt("focusout","onBlur"),Vt(eu,"onTransitionEnd"),v("onMouseEnter",["mouseout","mouseover"]),v("onMouseLeave",["mouseout","mouseover"]),v("onPointerEnter",["pointerout","pointerover"]),v("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Cr));function ru(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Qd(r,t,void 0,e),e.currentTarget=null}function ou(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var c=r.length-1;0<=c;c--){var p=r[c],m=p.instance,x=p.currentTarget;if(p=p.listener,m!==a&&o.isPropagationStopped())break e;ru(o,p,x),a=m}else for(c=0;c<r.length;c++){if(p=r[c],m=p.instance,x=p.currentTarget,p=p.listener,m!==a&&o.isPropagationStopped())break e;ru(o,p,x),a=m}}}if(oo)throw e=Fa,oo=!1,Fa=null,e}function he(e,t){var n=t[ys];n===void 0&&(n=t[ys]=new Set);var r=e+"__bubble";n.has(r)||(au(t,e,2,!1),n.add(r))}function cs(e,t,n){var r=0;t&&(r|=4),au(n,e,r,t)}var So="_reactListening"+Math.random().toString(36).slice(2);function Er(e){if(!e[So]){e[So]=!0,d.forEach(function(n){n!=="selectionchange"&&(Xh.has(n)||cs(n,!1,e),cs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[So]||(t[So]=!0,cs("selectionchange",!1,t))}}function au(e,t,n,r){switch(Tl(t)){case 1:var o=dh;break;case 4:o=hh;break;default:o=qa}n=o.bind(null,t,n,e),o=void 0,!Da||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function ds(e,t,n,r,o){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var c=r.tag;if(c===3||c===4){var p=r.stateNode.containerInfo;if(p===o||p.nodeType===8&&p.parentNode===o)break;if(c===4)for(c=r.return;c!==null;){var m=c.tag;if((m===3||m===4)&&(m=c.stateNode.containerInfo,m===o||m.nodeType===8&&m.parentNode===o))return;c=c.return}for(;p!==null;){if(c=gn(p),c===null)return;if(m=c.tag,m===5||m===6){r=a=c;continue e}p=p.parentNode}}r=r.return}cl(function(){var x=a,T=La(n),N=[];e:{var C=tu.get(e);if(C!==void 0){var L=Ga,D=e;switch(e){case"keypress":if(go(n)===0)break e;case"keydown":case"keyup":L=Eh;break;case"focusin":D="focus",L=Ja;break;case"focusout":D="blur",L=Ja;break;case"beforeblur":case"afterblur":L=Ja;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=Pl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=mh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=Nh;break;case Xl:case Zl:case Jl:L=vh;break;case eu:L=Oh;break;case"scroll":L=ph;break;case"wheel":L=Mh;break;case"copy":case"cut":case"paste":L=kh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=Il}var F=(t&4)!==0,Se=!F&&e==="scroll",w=F?C!==null?C+"Capture":null:C;F=[];for(var g=x,k;g!==null;){k=g;var O=k.stateNode;if(k.tag===5&&O!==null&&(k=O,w!==null&&(O=ur(g,w),O!=null&&F.push(Tr(g,O,k)))),Se)break;g=g.return}0<F.length&&(C=new L(C,D,null,n,T),N.push({event:C,listeners:F}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",L=e==="mouseout"||e==="pointerout",C&&n!==Ra&&(D=n.relatedTarget||n.fromElement)&&(gn(D)||D[Ot]))break e;if((L||C)&&(C=T.window===T?T:(C=T.ownerDocument)?C.defaultView||C.parentWindow:window,L?(D=n.relatedTarget||n.toElement,L=x,D=D?gn(D):null,D!==null&&(Se=mn(D),D!==Se||D.tag!==5&&D.tag!==6)&&(D=null)):(L=null,D=x),L!==D)){if(F=Pl,O="onMouseLeave",w="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(F=Il,O="onPointerLeave",w="onPointerEnter",g="pointer"),Se=L==null?C:Hn(L),k=D==null?C:Hn(D),C=new F(O,g+"leave",L,n,T),C.target=Se,C.relatedTarget=k,O=null,gn(T)===x&&(F=new F(w,g+"enter",D,n,T),F.target=k,F.relatedTarget=Se,O=F),Se=O,L&&D)t:{for(F=L,w=D,g=0,k=F;k;k=Dn(k))g++;for(k=0,O=w;O;O=Dn(O))k++;for(;0<g-k;)F=Dn(F),g--;for(;0<k-g;)w=Dn(w),k--;for(;g--;){if(F===w||w!==null&&F===w.alternate)break t;F=Dn(F),w=Dn(w)}F=null}else F=null;L!==null&&su(N,C,L,F,!1),D!==null&&Se!==null&&su(N,Se,D,F,!0)}}e:{if(C=x?Hn(x):window,L=C.nodeName&&C.nodeName.toLowerCase(),L==="select"||L==="input"&&C.type==="file")var U=Hh;else if(Dl(C))if(Hl)U=Yh;else{U=$h;var V=Uh}else(L=C.nodeName)&&L.toLowerCase()==="input"&&(C.type==="checkbox"||C.type==="radio")&&(U=Bh);if(U&&(U=U(e,x))){Fl(N,U,n,T);break e}V&&V(e,C,x),e==="focusout"&&(V=C._wrapperState)&&V.controlled&&C.type==="number"&&Na(C,"number",C.value)}switch(V=x?Hn(x):window,e){case"focusin":(Dl(V)||V.contentEditable==="true")&&(zn=V,as=x,_r=null);break;case"focusout":_r=as=zn=null;break;case"mousedown":ss=!0;break;case"contextmenu":case"mouseup":case"dragend":ss=!1,Ql(N,n,T);break;case"selectionchange":if(Kh)break;case"keydown":case"keyup":Ql(N,n,T)}var q;if(ts)e:{switch(e){case"compositionstart":var G="onCompositionStart";break e;case"compositionend":G="onCompositionEnd";break e;case"compositionupdate":G="onCompositionUpdate";break e}G=void 0}else Ln?zl(e,n)&&(G="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(G="onCompositionStart");G&&(Ml&&n.locale!=="ko"&&(Ln||G!=="onCompositionStart"?G==="onCompositionEnd"&&Ln&&(q=Al()):(Yt=T,Qa="value"in Yt?Yt.value:Yt.textContent,Ln=!0)),V=jo(x,G),0<V.length&&(G=new Ol(G,e,null,n,T),N.push({event:G,listeners:V}),q?G.data=q:(q=Wl(n),q!==null&&(G.data=q)))),(q=Lh?zh(e,n):Wh(e,n))&&(x=jo(x,"onBeforeInput"),0<x.length&&(T=new Ol("onBeforeInput","beforeinput",null,n,T),N.push({event:T,listeners:x}),T.data=q))}ou(N,t)})}function Tr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function jo(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=ur(e,n),a!=null&&r.unshift(Tr(e,a,o)),a=ur(e,t),a!=null&&r.push(Tr(e,a,o))),e=e.return}return r}function Dn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function su(e,t,n,r,o){for(var a=t._reactName,c=[];n!==null&&n!==r;){var p=n,m=p.alternate,x=p.stateNode;if(m!==null&&m===r)break;p.tag===5&&x!==null&&(p=x,o?(m=ur(n,a),m!=null&&c.unshift(Tr(n,m,p))):o||(m=ur(n,a),m!=null&&c.push(Tr(n,m,p)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var Zh=/\r\n?/g,Jh=/\u0000|\uFFFD/g;function iu(e){return(typeof e=="string"?e:""+e).replace(Zh,`
`).replace(Jh,"")}function bo(e,t,n){if(t=iu(t),iu(e)!==t&&n)throw Error(l(425))}function _o(){}var hs=null,ps=null;function fs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ms=typeof setTimeout=="function"?setTimeout:void 0,ep=typeof clearTimeout=="function"?clearTimeout:void 0,lu=typeof Promise=="function"?Promise:void 0,tp=typeof queueMicrotask=="function"?queueMicrotask:typeof lu<"u"?function(e){return lu.resolve(null).then(e).catch(np)}:ms;function np(e){setTimeout(function(){throw e})}function gs(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),vr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);vr(t)}function qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function uu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fn=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Fn,Ar="__reactProps$"+Fn,Ot="__reactContainer$"+Fn,ys="__reactEvents$"+Fn,rp="__reactListeners$"+Fn,op="__reactHandles$"+Fn;function gn(e){var t=e[Ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[Ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=uu(e);e!==null;){if(n=e[Ct])return n;e=uu(e)}return t}e=n,n=e.parentNode}return null}function Nr(e){return e=e[Ct]||e[Ot],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Hn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function Co(e){return e[Ar]||null}var vs=[],Un=-1;function Kt(e){return{current:e}}function pe(e){0>Un||(e.current=vs[Un],vs[Un]=null,Un--)}function de(e,t){Un++,vs[Un]=e.current,e.current=t}var Qt={},ze=Kt(Qt),Ve=Kt(!1),yn=Qt;function $n(e,t){var n=e.type.contextTypes;if(!n)return Qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function qe(e){return e=e.childContextTypes,e!=null}function Eo(){pe(Ve),pe(ze)}function cu(e,t,n){if(ze.current!==Qt)throw Error(l(168));de(ze,t),de(Ve,n)}function du(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(l(108,ce(e)||"Unknown",o));return W({},n,r)}function To(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qt,yn=ze.current,de(ze,e),de(Ve,Ve.current),!0}function hu(e,t,n){var r=e.stateNode;if(!r)throw Error(l(169));n?(e=du(e,t,yn),r.__reactInternalMemoizedMergedChildContext=e,pe(Ve),pe(ze),de(ze,e)):pe(Ve),de(Ve,n)}var It=null,Ao=!1,ws=!1;function pu(e){It===null?It=[e]:It.push(e)}function ap(e){Ao=!0,pu(e)}function Gt(){if(!ws&&It!==null){ws=!0;var e=0,t=le;try{var n=It;for(le=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}It=null,Ao=!1}catch(o){throw It!==null&&(It=It.slice(e+1)),ml(Ha,Gt),o}finally{le=t,ws=!1}}return null}var Bn=[],Yn=0,No=null,Po=0,it=[],lt=0,vn=null,Mt=1,Rt="";function wn(e,t){Bn[Yn++]=Po,Bn[Yn++]=No,No=e,Po=t}function fu(e,t,n){it[lt++]=Mt,it[lt++]=Rt,it[lt++]=vn,vn=e;var r=Mt;e=Rt;var o=32-ft(r)-1;r&=~(1<<o),n+=1;var a=32-ft(t)+o;if(30<a){var c=o-o%5;a=(r&(1<<c)-1).toString(32),r>>=c,o-=c,Mt=1<<32-ft(t)+o|n<<o|r,Rt=a+e}else Mt=1<<a|n<<o|r,Rt=e}function ks(e){e.return!==null&&(wn(e,1),fu(e,1,0))}function xs(e){for(;e===No;)No=Bn[--Yn],Bn[Yn]=null,Po=Bn[--Yn],Bn[Yn]=null;for(;e===vn;)vn=it[--lt],it[lt]=null,Rt=it[--lt],it[lt]=null,Mt=it[--lt],it[lt]=null}var rt=null,ot=null,ge=!1,gt=null;function mu(e,t){var n=ht(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function gu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,ot=qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,ot=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=vn!==null?{id:Mt,overflow:Rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ht(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rt=e,ot=null,!0):!1;default:return!1}}function Ss(e){return(e.mode&1)!==0&&(e.flags&128)===0}function js(e){if(ge){var t=ot;if(t){var n=t;if(!gu(e,t)){if(Ss(e))throw Error(l(418));t=qt(n.nextSibling);var r=rt;t&&gu(e,t)?mu(r,n):(e.flags=e.flags&-4097|2,ge=!1,rt=e)}}else{if(Ss(e))throw Error(l(418));e.flags=e.flags&-4097|2,ge=!1,rt=e}}}function yu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function Oo(e){if(e!==rt)return!1;if(!ge)return yu(e),ge=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!fs(e.type,e.memoizedProps)),t&&(t=ot)){if(Ss(e))throw vu(),Error(l(418));for(;t;)mu(e,t),t=qt(t.nextSibling)}if(yu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ot=qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ot=null}}else ot=rt?qt(e.stateNode.nextSibling):null;return!0}function vu(){for(var e=ot;e;)e=qt(e.nextSibling)}function Vn(){ot=rt=null,ge=!1}function bs(e){gt===null?gt=[e]:gt.push(e)}var sp=ue.ReactCurrentBatchConfig;function Pr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(l(309));var r=n.stateNode}if(!r)throw Error(l(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(c){var p=o.refs;c===null?delete p[a]:p[a]=c},t._stringRef=a,t)}if(typeof e!="string")throw Error(l(284));if(!n._owner)throw Error(l(290,e))}return e}function Io(e,t){throw e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function wu(e){var t=e._init;return t(e._payload)}function ku(e){function t(w,g){if(e){var k=w.deletions;k===null?(w.deletions=[g],w.flags|=16):k.push(g)}}function n(w,g){if(!e)return null;for(;g!==null;)t(w,g),g=g.sibling;return null}function r(w,g){for(w=new Map;g!==null;)g.key!==null?w.set(g.key,g):w.set(g.index,g),g=g.sibling;return w}function o(w,g){return w=on(w,g),w.index=0,w.sibling=null,w}function a(w,g,k){return w.index=k,e?(k=w.alternate,k!==null?(k=k.index,k<g?(w.flags|=2,g):k):(w.flags|=2,g)):(w.flags|=1048576,g)}function c(w){return e&&w.alternate===null&&(w.flags|=2),w}function p(w,g,k,O){return g===null||g.tag!==6?(g=mi(k,w.mode,O),g.return=w,g):(g=o(g,k),g.return=w,g)}function m(w,g,k,O){var U=k.type;return U===Be?T(w,g,k.props.children,O,k.key):g!==null&&(g.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&wu(U)===g.type)?(O=o(g,k.props),O.ref=Pr(w,g,k),O.return=w,O):(O=ra(k.type,k.key,k.props,null,w.mode,O),O.ref=Pr(w,g,k),O.return=w,O)}function x(w,g,k,O){return g===null||g.tag!==4||g.stateNode.containerInfo!==k.containerInfo||g.stateNode.implementation!==k.implementation?(g=gi(k,w.mode,O),g.return=w,g):(g=o(g,k.children||[]),g.return=w,g)}function T(w,g,k,O,U){return g===null||g.tag!==7?(g=En(k,w.mode,O,U),g.return=w,g):(g=o(g,k),g.return=w,g)}function N(w,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return g=mi(""+g,w.mode,k),g.return=w,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ae:return k=ra(g.type,g.key,g.props,null,w.mode,k),k.ref=Pr(w,null,g),k.return=w,k;case He:return g=gi(g,w.mode,k),g.return=w,g;case Ye:var O=g._init;return N(w,O(g._payload),k)}if(sr(g)||Q(g))return g=En(g,w.mode,k,null),g.return=w,g;Io(w,g)}return null}function C(w,g,k,O){var U=g!==null?g.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return U!==null?null:p(w,g,""+k,O);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ae:return k.key===U?m(w,g,k,O):null;case He:return k.key===U?x(w,g,k,O):null;case Ye:return U=k._init,C(w,g,U(k._payload),O)}if(sr(k)||Q(k))return U!==null?null:T(w,g,k,O,null);Io(w,k)}return null}function L(w,g,k,O,U){if(typeof O=="string"&&O!==""||typeof O=="number")return w=w.get(k)||null,p(g,w,""+O,U);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Ae:return w=w.get(O.key===null?k:O.key)||null,m(g,w,O,U);case He:return w=w.get(O.key===null?k:O.key)||null,x(g,w,O,U);case Ye:var V=O._init;return L(w,g,k,V(O._payload),U)}if(sr(O)||Q(O))return w=w.get(k)||null,T(g,w,O,U,null);Io(g,O)}return null}function D(w,g,k,O){for(var U=null,V=null,q=g,G=g=0,Oe=null;q!==null&&G<k.length;G++){q.index>G?(Oe=q,q=null):Oe=q.sibling;var ae=C(w,q,k[G],O);if(ae===null){q===null&&(q=Oe);break}e&&q&&ae.alternate===null&&t(w,q),g=a(ae,g,G),V===null?U=ae:V.sibling=ae,V=ae,q=Oe}if(G===k.length)return n(w,q),ge&&wn(w,G),U;if(q===null){for(;G<k.length;G++)q=N(w,k[G],O),q!==null&&(g=a(q,g,G),V===null?U=q:V.sibling=q,V=q);return ge&&wn(w,G),U}for(q=r(w,q);G<k.length;G++)Oe=L(q,w,G,k[G],O),Oe!==null&&(e&&Oe.alternate!==null&&q.delete(Oe.key===null?G:Oe.key),g=a(Oe,g,G),V===null?U=Oe:V.sibling=Oe,V=Oe);return e&&q.forEach(function(an){return t(w,an)}),ge&&wn(w,G),U}function F(w,g,k,O){var U=Q(k);if(typeof U!="function")throw Error(l(150));if(k=U.call(k),k==null)throw Error(l(151));for(var V=U=null,q=g,G=g=0,Oe=null,ae=k.next();q!==null&&!ae.done;G++,ae=k.next()){q.index>G?(Oe=q,q=null):Oe=q.sibling;var an=C(w,q,ae.value,O);if(an===null){q===null&&(q=Oe);break}e&&q&&an.alternate===null&&t(w,q),g=a(an,g,G),V===null?U=an:V.sibling=an,V=an,q=Oe}if(ae.done)return n(w,q),ge&&wn(w,G),U;if(q===null){for(;!ae.done;G++,ae=k.next())ae=N(w,ae.value,O),ae!==null&&(g=a(ae,g,G),V===null?U=ae:V.sibling=ae,V=ae);return ge&&wn(w,G),U}for(q=r(w,q);!ae.done;G++,ae=k.next())ae=L(q,w,G,ae.value,O),ae!==null&&(e&&ae.alternate!==null&&q.delete(ae.key===null?G:ae.key),g=a(ae,g,G),V===null?U=ae:V.sibling=ae,V=ae);return e&&q.forEach(function(Dp){return t(w,Dp)}),ge&&wn(w,G),U}function Se(w,g,k,O){if(typeof k=="object"&&k!==null&&k.type===Be&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case Ae:e:{for(var U=k.key,V=g;V!==null;){if(V.key===U){if(U=k.type,U===Be){if(V.tag===7){n(w,V.sibling),g=o(V,k.props.children),g.return=w,w=g;break e}}else if(V.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&wu(U)===V.type){n(w,V.sibling),g=o(V,k.props),g.ref=Pr(w,V,k),g.return=w,w=g;break e}n(w,V);break}else t(w,V);V=V.sibling}k.type===Be?(g=En(k.props.children,w.mode,O,k.key),g.return=w,w=g):(O=ra(k.type,k.key,k.props,null,w.mode,O),O.ref=Pr(w,g,k),O.return=w,w=O)}return c(w);case He:e:{for(V=k.key;g!==null;){if(g.key===V)if(g.tag===4&&g.stateNode.containerInfo===k.containerInfo&&g.stateNode.implementation===k.implementation){n(w,g.sibling),g=o(g,k.children||[]),g.return=w,w=g;break e}else{n(w,g);break}else t(w,g);g=g.sibling}g=gi(k,w.mode,O),g.return=w,w=g}return c(w);case Ye:return V=k._init,Se(w,g,V(k._payload),O)}if(sr(k))return D(w,g,k,O);if(Q(k))return F(w,g,k,O);Io(w,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,g!==null&&g.tag===6?(n(w,g.sibling),g=o(g,k),g.return=w,w=g):(n(w,g),g=mi(k,w.mode,O),g.return=w,w=g),c(w)):n(w,g)}return Se}var qn=ku(!0),xu=ku(!1),Mo=Kt(null),Ro=null,Kn=null,_s=null;function Cs(){_s=Kn=Ro=null}function Es(e){var t=Mo.current;pe(Mo),e._currentValue=t}function Ts(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Qn(e,t){Ro=e,_s=Kn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ke=!0),e.firstContext=null)}function ut(e){var t=e._currentValue;if(_s!==e)if(e={context:e,memoizedValue:t,next:null},Kn===null){if(Ro===null)throw Error(l(308));Kn=e,Ro.dependencies={lanes:0,firstContext:e}}else Kn=Kn.next=e;return t}var kn=null;function As(e){kn===null?kn=[e]:kn.push(e)}function Su(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,As(t)):(n.next=o.next,o.next=n),t.interleaved=n,Lt(e,r)}function Lt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xt=!1;function Ns(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ju(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function zt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Zt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ne&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Lt(e,n)}return o=r.interleaved,o===null?(t.next=t,As(r)):(t.next=o.next,o.next=t),r.interleaved=t,Lt(e,n)}function Lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ba(e,n)}}function bu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var c={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=c:a=a.next=c,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function zo(e,t,n,r){var o=e.updateQueue;Xt=!1;var a=o.firstBaseUpdate,c=o.lastBaseUpdate,p=o.shared.pending;if(p!==null){o.shared.pending=null;var m=p,x=m.next;m.next=null,c===null?a=x:c.next=x,c=m;var T=e.alternate;T!==null&&(T=T.updateQueue,p=T.lastBaseUpdate,p!==c&&(p===null?T.firstBaseUpdate=x:p.next=x,T.lastBaseUpdate=m))}if(a!==null){var N=o.baseState;c=0,T=x=m=null,p=a;do{var C=p.lane,L=p.eventTime;if((r&C)===C){T!==null&&(T=T.next={eventTime:L,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var D=e,F=p;switch(C=t,L=n,F.tag){case 1:if(D=F.payload,typeof D=="function"){N=D.call(L,N,C);break e}N=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=F.payload,C=typeof D=="function"?D.call(L,N,C):D,C==null)break e;N=W({},N,C);break e;case 2:Xt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,C=o.effects,C===null?o.effects=[p]:C.push(p))}else L={eventTime:L,lane:C,tag:p.tag,payload:p.payload,callback:p.callback,next:null},T===null?(x=T=L,m=N):T=T.next=L,c|=C;if(p=p.next,p===null){if(p=o.shared.pending,p===null)break;C=p,p=C.next,C.next=null,o.lastBaseUpdate=C,o.shared.pending=null}}while(!0);if(T===null&&(m=N),o.baseState=m,o.firstBaseUpdate=x,o.lastBaseUpdate=T,t=o.shared.interleaved,t!==null){o=t;do c|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);jn|=c,e.lanes=c,e.memoizedState=N}}function _u(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(l(191,o));o.call(r)}}}var Or={},Et=Kt(Or),Ir=Kt(Or),Mr=Kt(Or);function xn(e){if(e===Or)throw Error(l(174));return e}function Ps(e,t){switch(de(Mr,t),de(Ir,e),de(Et,Or),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Oa(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Oa(t,e)}pe(Et),de(Et,t)}function Gn(){pe(Et),pe(Ir),pe(Mr)}function Cu(e){xn(Mr.current);var t=xn(Et.current),n=Oa(t,e.type);t!==n&&(de(Ir,e),de(Et,n))}function Os(e){Ir.current===e&&(pe(Et),pe(Ir))}var ye=Kt(0);function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Is=[];function Ms(){for(var e=0;e<Is.length;e++)Is[e]._workInProgressVersionPrimary=null;Is.length=0}var Do=ue.ReactCurrentDispatcher,Rs=ue.ReactCurrentBatchConfig,Sn=0,ve=null,Ee=null,Ne=null,Fo=!1,Rr=!1,Lr=0,ip=0;function We(){throw Error(l(321))}function Ls(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!mt(e[n],t[n]))return!1;return!0}function zs(e,t,n,r,o,a){if(Sn=a,ve=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Do.current=e===null||e.memoizedState===null?dp:hp,e=n(r,o),Rr){a=0;do{if(Rr=!1,Lr=0,25<=a)throw Error(l(301));a+=1,Ne=Ee=null,t.updateQueue=null,Do.current=pp,e=n(r,o)}while(Rr)}if(Do.current=$o,t=Ee!==null&&Ee.next!==null,Sn=0,Ne=Ee=ve=null,Fo=!1,t)throw Error(l(300));return e}function Ws(){var e=Lr!==0;return Lr=0,e}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?ve.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function ct(){if(Ee===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Ne===null?ve.memoizedState:Ne.next;if(t!==null)Ne=t,Ee=e;else{if(e===null)throw Error(l(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Ne===null?ve.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function zr(e,t){return typeof t=="function"?t(e):t}function Ds(e){var t=ct(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=Ee,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var c=o.next;o.next=a.next,a.next=c}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var p=c=null,m=null,x=a;do{var T=x.lane;if((Sn&T)===T)m!==null&&(m=m.next={lane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),r=x.hasEagerState?x.eagerState:e(r,x.action);else{var N={lane:T,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null};m===null?(p=m=N,c=r):m=m.next=N,ve.lanes|=T,jn|=T}x=x.next}while(x!==null&&x!==a);m===null?c=r:m.next=p,mt(r,t.memoizedState)||(Ke=!0),t.memoizedState=r,t.baseState=c,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,ve.lanes|=a,jn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Fs(e){var t=ct(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var c=o=o.next;do a=e(a,c.action),c=c.next;while(c!==o);mt(a,t.memoizedState)||(Ke=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Eu(){}function Tu(e,t){var n=ve,r=ct(),o=t(),a=!mt(r.memoizedState,o);if(a&&(r.memoizedState=o,Ke=!0),r=r.queue,Hs(Pu.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||Ne!==null&&Ne.memoizedState.tag&1){if(n.flags|=2048,Wr(9,Nu.bind(null,n,r,o,t),void 0,null),Pe===null)throw Error(l(349));(Sn&30)!==0||Au(n,t,o)}return o}function Au(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ve.updateQueue,t===null?(t={lastEffect:null,stores:null},ve.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nu(e,t,n,r){t.value=n,t.getSnapshot=r,Ou(t)&&Iu(e)}function Pu(e,t,n){return n(function(){Ou(t)&&Iu(e)})}function Ou(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mt(e,n)}catch{return!0}}function Iu(e){var t=Lt(e,1);t!==null&&kt(t,e,1,-1)}function Mu(e){var t=Tt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zr,lastRenderedState:e},t.queue=e,e=e.dispatch=cp.bind(null,ve,e),[t.memoizedState,e]}function Wr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ve.updateQueue,t===null?(t={lastEffect:null,stores:null},ve.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ru(){return ct().memoizedState}function Ho(e,t,n,r){var o=Tt();ve.flags|=e,o.memoizedState=Wr(1|t,n,void 0,r===void 0?null:r)}function Uo(e,t,n,r){var o=ct();r=r===void 0?null:r;var a=void 0;if(Ee!==null){var c=Ee.memoizedState;if(a=c.destroy,r!==null&&Ls(r,c.deps)){o.memoizedState=Wr(t,n,a,r);return}}ve.flags|=e,o.memoizedState=Wr(1|t,n,a,r)}function Lu(e,t){return Ho(8390656,8,e,t)}function Hs(e,t){return Uo(2048,8,e,t)}function zu(e,t){return Uo(4,2,e,t)}function Wu(e,t){return Uo(4,4,e,t)}function Du(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fu(e,t,n){return n=n!=null?n.concat([e]):null,Uo(4,4,Du.bind(null,t,e),n)}function Us(){}function Hu(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Uu(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function $u(e,t,n){return(Sn&21)===0?(e.baseState&&(e.baseState=!1,Ke=!0),e.memoizedState=n):(mt(n,t)||(n=wl(),ve.lanes|=n,jn|=n,e.baseState=!0),t)}function lp(e,t){var n=le;le=n!==0&&4>n?n:4,e(!0);var r=Rs.transition;Rs.transition={};try{e(!1),t()}finally{le=n,Rs.transition=r}}function Bu(){return ct().memoizedState}function up(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Yu(e))Vu(t,n);else if(n=Su(e,t,n,r),n!==null){var o=$e();kt(n,e,r,o),qu(n,t,r)}}function cp(e,t,n){var r=nn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yu(e))Vu(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var c=t.lastRenderedState,p=a(c,n);if(o.hasEagerState=!0,o.eagerState=p,mt(p,c)){var m=t.interleaved;m===null?(o.next=o,As(t)):(o.next=m.next,m.next=o),t.interleaved=o;return}}catch{}finally{}n=Su(e,t,o,r),n!==null&&(o=$e(),kt(n,e,r,o),qu(n,t,r))}}function Yu(e){var t=e.alternate;return e===ve||t!==null&&t===ve}function Vu(e,t){Rr=Fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function qu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ba(e,n)}}var $o={readContext:ut,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useInsertionEffect:We,useLayoutEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useMutableSource:We,useSyncExternalStore:We,useId:We,unstable_isNewReconciler:!1},dp={readContext:ut,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:ut,useEffect:Lu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ho(4194308,4,Du.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ho(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ho(4,2,e,t)},useMemo:function(e,t){var n=Tt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Tt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=up.bind(null,ve,e),[r.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:Mu,useDebugValue:Us,useDeferredValue:function(e){return Tt().memoizedState=e},useTransition:function(){var e=Mu(!1),t=e[0];return e=lp.bind(null,e[1]),Tt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ve,o=Tt();if(ge){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),Pe===null)throw Error(l(349));(Sn&30)!==0||Au(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Lu(Pu.bind(null,r,a,e),[e]),r.flags|=2048,Wr(9,Nu.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Tt(),t=Pe.identifierPrefix;if(ge){var n=Rt,r=Mt;n=(r&~(1<<32-ft(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Lr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ip++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},hp={readContext:ut,useCallback:Hu,useContext:ut,useEffect:Hs,useImperativeHandle:Fu,useInsertionEffect:zu,useLayoutEffect:Wu,useMemo:Uu,useReducer:Ds,useRef:Ru,useState:function(){return Ds(zr)},useDebugValue:Us,useDeferredValue:function(e){var t=ct();return $u(t,Ee.memoizedState,e)},useTransition:function(){var e=Ds(zr)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Eu,useSyncExternalStore:Tu,useId:Bu,unstable_isNewReconciler:!1},pp={readContext:ut,useCallback:Hu,useContext:ut,useEffect:Hs,useImperativeHandle:Fu,useInsertionEffect:zu,useLayoutEffect:Wu,useMemo:Uu,useReducer:Fs,useRef:Ru,useState:function(){return Fs(zr)},useDebugValue:Us,useDeferredValue:function(e){var t=ct();return Ee===null?t.memoizedState=e:$u(t,Ee.memoizedState,e)},useTransition:function(){var e=Fs(zr)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Eu,useSyncExternalStore:Tu,useId:Bu,unstable_isNewReconciler:!1};function yt(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function $s(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Bo={isMounted:function(e){return(e=e._reactInternals)?mn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=$e(),o=nn(e),a=zt(r,o);a.payload=t,n!=null&&(a.callback=n),t=Zt(e,a,o),t!==null&&(kt(t,e,o,r),Lo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=$e(),o=nn(e),a=zt(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Zt(e,a,o),t!==null&&(kt(t,e,o,r),Lo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=$e(),r=nn(e),o=zt(n,r);o.tag=2,t!=null&&(o.callback=t),t=Zt(e,o,r),t!==null&&(kt(t,e,r,n),Lo(t,e,r))}};function Ku(e,t,n,r,o,a,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,c):t.prototype&&t.prototype.isPureReactComponent?!br(n,r)||!br(o,a):!0}function Qu(e,t,n){var r=!1,o=Qt,a=t.contextType;return typeof a=="object"&&a!==null?a=ut(a):(o=qe(t)?yn:ze.current,r=t.contextTypes,a=(r=r!=null)?$n(e,o):Qt),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Bo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Gu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Bo.enqueueReplaceState(t,t.state,null)}function Bs(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ns(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=ut(a):(a=qe(t)?yn:ze.current,o.context=$n(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&($s(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Bo.enqueueReplaceState(o,o.state,null),zo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Xn(e,t){try{var n="",r=t;do n+=re(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function Ys(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Vs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var fp=typeof WeakMap=="function"?WeakMap:Map;function Xu(e,t,n){n=zt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Xo||(Xo=!0,ii=r),Vs(e,t)},n}function Zu(e,t,n){n=zt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Vs(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Vs(e,t),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var c=t.stack;this.componentDidCatch(t.value,{componentStack:c!==null?c:""})}),n}function Ju(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new fp;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Tp.bind(null,e,t,n),t.then(e,e))}function ec(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function tc(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=zt(-1,1),t.tag=2,Zt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var mp=ue.ReactCurrentOwner,Ke=!1;function Ue(e,t,n,r){t.child=e===null?xu(t,null,n,r):qn(t,e.child,n,r)}function nc(e,t,n,r,o){n=n.render;var a=t.ref;return Qn(t,o),r=zs(e,t,n,r,a,o),n=Ws(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Wt(e,t,o)):(ge&&n&&ks(t),t.flags|=1,Ue(e,t,r,o),t.child)}function rc(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!fi(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,oc(e,t,a,r,o)):(e=ra(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var c=a.memoizedProps;if(n=n.compare,n=n!==null?n:br,n(c,r)&&e.ref===t.ref)return Wt(e,t,o)}return t.flags|=1,e=on(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(br(a,r)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,Wt(e,t,o)}return qs(e,t,n,r,o)}function ac(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(Jn,at),at|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(Jn,at),at|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,de(Jn,at),at|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,de(Jn,at),at|=r;return Ue(e,t,o,n),t.child}function sc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function qs(e,t,n,r,o){var a=qe(n)?yn:ze.current;return a=$n(t,a),Qn(t,o),n=zs(e,t,n,r,a,o),r=Ws(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Wt(e,t,o)):(ge&&r&&ks(t),t.flags|=1,Ue(e,t,n,o),t.child)}function ic(e,t,n,r,o){if(qe(n)){var a=!0;To(t)}else a=!1;if(Qn(t,o),t.stateNode===null)Vo(e,t),Qu(t,n,r),Bs(t,n,r,o),r=!0;else if(e===null){var c=t.stateNode,p=t.memoizedProps;c.props=p;var m=c.context,x=n.contextType;typeof x=="object"&&x!==null?x=ut(x):(x=qe(n)?yn:ze.current,x=$n(t,x));var T=n.getDerivedStateFromProps,N=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function";N||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==r||m!==x)&&Gu(t,c,r,x),Xt=!1;var C=t.memoizedState;c.state=C,zo(t,r,c,o),m=t.memoizedState,p!==r||C!==m||Ve.current||Xt?(typeof T=="function"&&($s(t,n,T,r),m=t.memoizedState),(p=Xt||Ku(t,n,p,r,C,m,x))?(N||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),c.props=r,c.state=m,c.context=x,r=p):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{c=t.stateNode,ju(e,t),p=t.memoizedProps,x=t.type===t.elementType?p:yt(t.type,p),c.props=x,N=t.pendingProps,C=c.context,m=n.contextType,typeof m=="object"&&m!==null?m=ut(m):(m=qe(n)?yn:ze.current,m=$n(t,m));var L=n.getDerivedStateFromProps;(T=typeof L=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==N||C!==m)&&Gu(t,c,r,m),Xt=!1,C=t.memoizedState,c.state=C,zo(t,r,c,o);var D=t.memoizedState;p!==N||C!==D||Ve.current||Xt?(typeof L=="function"&&($s(t,n,L,r),D=t.memoizedState),(x=Xt||Ku(t,n,x,r,C,D,m)||!1)?(T||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,D,m),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,D,m)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=D),c.props=r,c.state=D,c.context=m,r=x):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),r=!1)}return Ks(e,t,n,r,a,o)}function Ks(e,t,n,r,o,a){sc(e,t);var c=(t.flags&128)!==0;if(!r&&!c)return o&&hu(t,n,!1),Wt(e,t,a);r=t.stateNode,mp.current=t;var p=c&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&c?(t.child=qn(t,e.child,null,a),t.child=qn(t,null,p,a)):Ue(e,t,p,a),t.memoizedState=r.state,o&&hu(t,n,!0),t.child}function lc(e){var t=e.stateNode;t.pendingContext?cu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&cu(e,t.context,!1),Ps(e,t.containerInfo)}function uc(e,t,n,r,o){return Vn(),bs(o),t.flags|=256,Ue(e,t,n,r),t.child}var Qs={dehydrated:null,treeContext:null,retryLane:0};function Gs(e){return{baseLanes:e,cachePool:null,transitions:null}}function cc(e,t,n){var r=t.pendingProps,o=ye.current,a=!1,c=(t.flags&128)!==0,p;if((p=c)||(p=e!==null&&e.memoizedState===null?!1:(o&2)!==0),p?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),de(ye,o&1),e===null)return js(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(c=r.children,e=r.fallback,a?(r=t.mode,a=t.child,c={mode:"hidden",children:c},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=c):a=oa(c,r,0,null),e=En(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Gs(n),t.memoizedState=Qs,e):Xs(t,c));if(o=e.memoizedState,o!==null&&(p=o.dehydrated,p!==null))return gp(e,t,c,r,p,o,n);if(a){a=r.fallback,c=t.mode,o=e.child,p=o.sibling;var m={mode:"hidden",children:r.children};return(c&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=on(o,m),r.subtreeFlags=o.subtreeFlags&14680064),p!==null?a=on(p,a):(a=En(a,c,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,c=e.child.memoizedState,c=c===null?Gs(n):{baseLanes:c.baseLanes|n,cachePool:null,transitions:c.transitions},a.memoizedState=c,a.childLanes=e.childLanes&~n,t.memoizedState=Qs,r}return a=e.child,e=a.sibling,r=on(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Xs(e,t){return t=oa({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Yo(e,t,n,r){return r!==null&&bs(r),qn(t,e.child,null,n),e=Xs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gp(e,t,n,r,o,a,c){if(n)return t.flags&256?(t.flags&=-257,r=Ys(Error(l(422))),Yo(e,t,c,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=oa({mode:"visible",children:r.children},o,0,null),a=En(a,o,c,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&qn(t,e.child,null,c),t.child.memoizedState=Gs(c),t.memoizedState=Qs,a);if((t.mode&1)===0)return Yo(e,t,c,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var p=r.dgst;return r=p,a=Error(l(419)),r=Ys(a,r,void 0),Yo(e,t,c,r)}if(p=(c&e.childLanes)!==0,Ke||p){if(r=Pe,r!==null){switch(c&-c){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|c))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Lt(e,o),kt(r,e,o,-1))}return pi(),r=Ys(Error(l(421))),Yo(e,t,c,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Ap.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,ot=qt(o.nextSibling),rt=t,ge=!0,gt=null,e!==null&&(it[lt++]=Mt,it[lt++]=Rt,it[lt++]=vn,Mt=e.id,Rt=e.overflow,vn=t),t=Xs(t,r.children),t.flags|=4096,t)}function dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ts(e.return,t,n)}function Zs(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function hc(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(Ue(e,t,r.children,n),r=ye.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dc(e,n,t);else if(e.tag===19)dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ye,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Wo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Zs(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Wo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Zs(t,!0,n,null,a);break;case"together":Zs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Vo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Wt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=on(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=on(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function yp(e,t,n){switch(t.tag){case 3:lc(t),Vn();break;case 5:Cu(t);break;case 1:qe(t.type)&&To(t);break;case 4:Ps(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;de(Mo,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ye,ye.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?cc(e,t,n):(de(ye,ye.current&1),e=Wt(e,t,n),e!==null?e.sibling:null);de(ye,ye.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return hc(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),de(ye,ye.current),r)break;return null;case 22:case 23:return t.lanes=0,ac(e,t,n)}return Wt(e,t,n)}var pc,Js,fc,mc;pc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Js=function(){},fc=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,xn(Et.current);var a=null;switch(n){case"input":o=Ta(e,o),r=Ta(e,r),a=[];break;case"select":o=W({},o,{value:void 0}),r=W({},r,{value:void 0}),a=[];break;case"textarea":o=Pa(e,o),r=Pa(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=_o)}Ia(n,r);var c;n=null;for(x in o)if(!r.hasOwnProperty(x)&&o.hasOwnProperty(x)&&o[x]!=null)if(x==="style"){var p=o[x];for(c in p)p.hasOwnProperty(c)&&(n||(n={}),n[c]="")}else x!=="dangerouslySetInnerHTML"&&x!=="children"&&x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(h.hasOwnProperty(x)?a||(a=[]):(a=a||[]).push(x,null));for(x in r){var m=r[x];if(p=o!=null?o[x]:void 0,r.hasOwnProperty(x)&&m!==p&&(m!=null||p!=null))if(x==="style")if(p){for(c in p)!p.hasOwnProperty(c)||m&&m.hasOwnProperty(c)||(n||(n={}),n[c]="");for(c in m)m.hasOwnProperty(c)&&p[c]!==m[c]&&(n||(n={}),n[c]=m[c])}else n||(a||(a=[]),a.push(x,n)),n=m;else x==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,p=p?p.__html:void 0,m!=null&&p!==m&&(a=a||[]).push(x,m)):x==="children"?typeof m!="string"&&typeof m!="number"||(a=a||[]).push(x,""+m):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&(h.hasOwnProperty(x)?(m!=null&&x==="onScroll"&&he("scroll",e),a||p===m||(a=[])):(a=a||[]).push(x,m))}n&&(a=a||[]).push("style",n);var x=a;(t.updateQueue=x)&&(t.flags|=4)}},mc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Dr(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vp(e,t,n){var r=t.pendingProps;switch(xs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return qe(t.type)&&Eo(),De(t),null;case 3:return r=t.stateNode,Gn(),pe(Ve),pe(ze),Ms(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Oo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,gt!==null&&(ci(gt),gt=null))),Js(e,t),De(t),null;case 5:Os(t);var o=xn(Mr.current);if(n=t.type,e!==null&&t.stateNode!=null)fc(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(l(166));return De(t),null}if(e=xn(Et.current),Oo(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Ct]=t,r[Ar]=a,e=(t.mode&1)!==0,n){case"dialog":he("cancel",r),he("close",r);break;case"iframe":case"object":case"embed":he("load",r);break;case"video":case"audio":for(o=0;o<Cr.length;o++)he(Cr[o],r);break;case"source":he("error",r);break;case"img":case"image":case"link":he("error",r),he("load",r);break;case"details":he("toggle",r);break;case"input":Qi(r,a),he("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},he("invalid",r);break;case"textarea":Zi(r,a),he("invalid",r)}Ia(n,a),o=null;for(var c in a)if(a.hasOwnProperty(c)){var p=a[c];c==="children"?typeof p=="string"?r.textContent!==p&&(a.suppressHydrationWarning!==!0&&bo(r.textContent,p,e),o=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(a.suppressHydrationWarning!==!0&&bo(r.textContent,p,e),o=["children",""+p]):h.hasOwnProperty(c)&&p!=null&&c==="onScroll"&&he("scroll",r)}switch(n){case"input":eo(r),Xi(r,a,!0);break;case"textarea":eo(r),el(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=_o)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{c=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=tl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=c.createElement(n,{is:r.is}):(e=c.createElement(n),n==="select"&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,n),e[Ct]=t,e[Ar]=r,pc(e,t,!1,!1),t.stateNode=e;e:{switch(c=Ma(n,r),n){case"dialog":he("cancel",e),he("close",e),o=r;break;case"iframe":case"object":case"embed":he("load",e),o=r;break;case"video":case"audio":for(o=0;o<Cr.length;o++)he(Cr[o],e);o=r;break;case"source":he("error",e),o=r;break;case"img":case"image":case"link":he("error",e),he("load",e),o=r;break;case"details":he("toggle",e),o=r;break;case"input":Qi(e,r),o=Ta(e,r),he("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=W({},r,{value:void 0}),he("invalid",e);break;case"textarea":Zi(e,r),o=Pa(e,r),he("invalid",e);break;default:o=r}Ia(n,o),p=o;for(a in p)if(p.hasOwnProperty(a)){var m=p[a];a==="style"?ol(e,m):a==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&nl(e,m)):a==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&ir(e,m):typeof m=="number"&&ir(e,""+m):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(h.hasOwnProperty(a)?m!=null&&a==="onScroll"&&he("scroll",e):m!=null&&X(e,a,m,c))}switch(n){case"input":eo(e),Xi(e,r,!1);break;case"textarea":eo(e),el(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ie(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Pn(e,!!r.multiple,a,!1):r.defaultValue!=null&&Pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=_o)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)mc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(l(166));if(n=xn(Mr.current),xn(Et.current),Oo(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ct]=t,(a=r.nodeValue!==n)&&(e=rt,e!==null))switch(e.tag){case 3:bo(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&bo(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ct]=t,t.stateNode=r}return De(t),null;case 13:if(pe(ye),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ge&&ot!==null&&(t.mode&1)!==0&&(t.flags&128)===0)vu(),Vn(),t.flags|=98560,a=!1;else if(a=Oo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(l(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(l(317));a[Ct]=t}else Vn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),a=!1}else gt!==null&&(ci(gt),gt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ye.current&1)!==0?Te===0&&(Te=3):pi())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return Gn(),Js(e,t),e===null&&Er(t.stateNode.containerInfo),De(t),null;case 10:return Es(t.type._context),De(t),null;case 17:return qe(t.type)&&Eo(),De(t),null;case 19:if(pe(ye),a=t.memoizedState,a===null)return De(t),null;if(r=(t.flags&128)!==0,c=a.rendering,c===null)if(r)Dr(a,!1);else{if(Te!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=Wo(e),c!==null){for(t.flags|=128,Dr(a,!1),r=c.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,c=a.alternate,c===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=c.childLanes,a.lanes=c.lanes,a.child=c.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=c.memoizedProps,a.memoizedState=c.memoizedState,a.updateQueue=c.updateQueue,a.type=c.type,e=c.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ye,ye.current&1|2),t.child}e=e.sibling}a.tail!==null&&xe()>er&&(t.flags|=128,r=!0,Dr(a,!1),t.lanes=4194304)}else{if(!r)if(e=Wo(c),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Dr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!c.alternate&&!ge)return De(t),null}else 2*xe()-a.renderingStartTime>er&&n!==1073741824&&(t.flags|=128,r=!0,Dr(a,!1),t.lanes=4194304);a.isBackwards?(c.sibling=t.child,t.child=c):(n=a.last,n!==null?n.sibling=c:t.child=c,a.last=c)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xe(),t.sibling=null,n=ye.current,de(ye,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return hi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(at&1073741824)!==0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(l(156,t.tag))}function wp(e,t){switch(xs(t),t.tag){case 1:return qe(t.type)&&Eo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gn(),pe(Ve),pe(ze),Ms(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Os(t),null;case 13:if(pe(ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));Vn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(ye),null;case 4:return Gn(),null;case 10:return Es(t.type._context),null;case 22:case 23:return hi(),null;case 24:return null;default:return null}}var qo=!1,Fe=!1,kp=typeof WeakSet=="function"?WeakSet:Set,z=null;function Zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ke(e,t,r)}else n.current=null}function ei(e,t,n){try{n()}catch(r){ke(e,t,r)}}var gc=!1;function xp(e,t){if(hs=po,e=Kl(),os(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var c=0,p=-1,m=-1,x=0,T=0,N=e,C=null;t:for(;;){for(var L;N!==n||o!==0&&N.nodeType!==3||(p=c+o),N!==a||r!==0&&N.nodeType!==3||(m=c+r),N.nodeType===3&&(c+=N.nodeValue.length),(L=N.firstChild)!==null;)C=N,N=L;for(;;){if(N===e)break t;if(C===n&&++x===o&&(p=c),C===a&&++T===r&&(m=c),(L=N.nextSibling)!==null)break;N=C,C=N.parentNode}N=L}n=p===-1||m===-1?null:{start:p,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(ps={focusedElem:e,selectionRange:n},po=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var D=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(D!==null){var F=D.memoizedProps,Se=D.memoizedState,w=t.stateNode,g=w.getSnapshotBeforeUpdate(t.elementType===t.type?F:yt(t.type,F),Se);w.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var k=t.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(O){ke(t,t.return,O)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return D=gc,gc=!1,D}function Fr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&ei(t,n,a)}o=o.next}while(o!==r)}}function Ko(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ti(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function yc(e){var t=e.alternate;t!==null&&(e.alternate=null,yc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[Ar],delete t[ys],delete t[rp],delete t[op])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function vc(e){return e.tag===5||e.tag===3||e.tag===4}function wc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ni(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=_o));else if(r!==4&&(e=e.child,e!==null))for(ni(e,t,n),e=e.sibling;e!==null;)ni(e,t,n),e=e.sibling}function ri(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ri(e,t,n),e=e.sibling;e!==null;)ri(e,t,n),e=e.sibling}var Ie=null,vt=!1;function Jt(e,t,n){for(n=n.child;n!==null;)kc(e,t,n),n=n.sibling}function kc(e,t,n){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(so,n)}catch{}switch(n.tag){case 5:Fe||Zn(n,t);case 6:var r=Ie,o=vt;Ie=null,Jt(e,t,n),Ie=r,vt=o,Ie!==null&&(vt?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(vt?(e=Ie,n=n.stateNode,e.nodeType===8?gs(e.parentNode,n):e.nodeType===1&&gs(e,n),vr(e)):gs(Ie,n.stateNode));break;case 4:r=Ie,o=vt,Ie=n.stateNode.containerInfo,vt=!0,Jt(e,t,n),Ie=r,vt=o;break;case 0:case 11:case 14:case 15:if(!Fe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,c=a.destroy;a=a.tag,c!==void 0&&((a&2)!==0||(a&4)!==0)&&ei(n,t,c),o=o.next}while(o!==r)}Jt(e,t,n);break;case 1:if(!Fe&&(Zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){ke(n,t,p)}Jt(e,t,n);break;case 21:Jt(e,t,n);break;case 22:n.mode&1?(Fe=(r=Fe)||n.memoizedState!==null,Jt(e,t,n),Fe=r):Jt(e,t,n);break;default:Jt(e,t,n)}}function xc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new kp),t.forEach(function(r){var o=Np.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,c=t,p=c;e:for(;p!==null;){switch(p.tag){case 5:Ie=p.stateNode,vt=!1;break e;case 3:Ie=p.stateNode.containerInfo,vt=!0;break e;case 4:Ie=p.stateNode.containerInfo,vt=!0;break e}p=p.return}if(Ie===null)throw Error(l(160));kc(a,c,o),Ie=null,vt=!1;var m=o.alternate;m!==null&&(m.return=null),o.return=null}catch(x){ke(o,t,x)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Sc(t,e),t=t.sibling}function Sc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),At(e),r&4){try{Fr(3,e,e.return),Ko(3,e)}catch(F){ke(e,e.return,F)}try{Fr(5,e,e.return)}catch(F){ke(e,e.return,F)}}break;case 1:wt(t,e),At(e),r&512&&n!==null&&Zn(n,n.return);break;case 5:if(wt(t,e),At(e),r&512&&n!==null&&Zn(n,n.return),e.flags&32){var o=e.stateNode;try{ir(o,"")}catch(F){ke(e,e.return,F)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,c=n!==null?n.memoizedProps:a,p=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{p==="input"&&a.type==="radio"&&a.name!=null&&Gi(o,a),Ma(p,c);var x=Ma(p,a);for(c=0;c<m.length;c+=2){var T=m[c],N=m[c+1];T==="style"?ol(o,N):T==="dangerouslySetInnerHTML"?nl(o,N):T==="children"?ir(o,N):X(o,T,N,x)}switch(p){case"input":Aa(o,a);break;case"textarea":Ji(o,a);break;case"select":var C=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var L=a.value;L!=null?Pn(o,!!a.multiple,L,!1):C!==!!a.multiple&&(a.defaultValue!=null?Pn(o,!!a.multiple,a.defaultValue,!0):Pn(o,!!a.multiple,a.multiple?[]:"",!1))}o[Ar]=a}catch(F){ke(e,e.return,F)}}break;case 6:if(wt(t,e),At(e),r&4){if(e.stateNode===null)throw Error(l(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(F){ke(e,e.return,F)}}break;case 3:if(wt(t,e),At(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{vr(t.containerInfo)}catch(F){ke(e,e.return,F)}break;case 4:wt(t,e),At(e);break;case 13:wt(t,e),At(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(si=xe())),r&4&&xc(e);break;case 22:if(T=n!==null&&n.memoizedState!==null,e.mode&1?(Fe=(x=Fe)||T,wt(t,e),Fe=x):wt(t,e),At(e),r&8192){if(x=e.memoizedState!==null,(e.stateNode.isHidden=x)&&!T&&(e.mode&1)!==0)for(z=e,T=e.child;T!==null;){for(N=z=T;z!==null;){switch(C=z,L=C.child,C.tag){case 0:case 11:case 14:case 15:Fr(4,C,C.return);break;case 1:Zn(C,C.return);var D=C.stateNode;if(typeof D.componentWillUnmount=="function"){r=C,n=C.return;try{t=r,D.props=t.memoizedProps,D.state=t.memoizedState,D.componentWillUnmount()}catch(F){ke(r,n,F)}}break;case 5:Zn(C,C.return);break;case 22:if(C.memoizedState!==null){_c(N);continue}}L!==null?(L.return=C,z=L):_c(N)}T=T.sibling}e:for(T=null,N=e;;){if(N.tag===5){if(T===null){T=N;try{o=N.stateNode,x?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(p=N.stateNode,m=N.memoizedProps.style,c=m!=null&&m.hasOwnProperty("display")?m.display:null,p.style.display=rl("display",c))}catch(F){ke(e,e.return,F)}}}else if(N.tag===6){if(T===null)try{N.stateNode.nodeValue=x?"":N.memoizedProps}catch(F){ke(e,e.return,F)}}else if((N.tag!==22&&N.tag!==23||N.memoizedState===null||N===e)&&N.child!==null){N.child.return=N,N=N.child;continue}if(N===e)break e;for(;N.sibling===null;){if(N.return===null||N.return===e)break e;T===N&&(T=null),N=N.return}T===N&&(T=null),N.sibling.return=N.return,N=N.sibling}}break;case 19:wt(t,e),At(e),r&4&&xc(e);break;case 21:break;default:wt(t,e),At(e)}}function At(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(vc(n)){var r=n;break e}n=n.return}throw Error(l(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(ir(o,""),r.flags&=-33);var a=wc(e);ri(e,a,o);break;case 3:case 4:var c=r.stateNode.containerInfo,p=wc(e);ni(e,p,c);break;default:throw Error(l(161))}}catch(m){ke(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sp(e,t,n){z=e,jc(e)}function jc(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var o=z,a=o.child;if(o.tag===22&&r){var c=o.memoizedState!==null||qo;if(!c){var p=o.alternate,m=p!==null&&p.memoizedState!==null||Fe;p=qo;var x=Fe;if(qo=c,(Fe=m)&&!x)for(z=o;z!==null;)c=z,m=c.child,c.tag===22&&c.memoizedState!==null?Cc(o):m!==null?(m.return=c,z=m):Cc(o);for(;a!==null;)z=a,jc(a),a=a.sibling;z=o,qo=p,Fe=x}bc(e)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,z=a):bc(e)}}function bc(e){for(;z!==null;){var t=z;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Fe||Ko(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Fe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:yt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&_u(t,a,r);break;case 3:var c=t.updateQueue;if(c!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}_u(t,c,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var x=t.alternate;if(x!==null){var T=x.memoizedState;if(T!==null){var N=T.dehydrated;N!==null&&vr(N)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}Fe||t.flags&512&&ti(t)}catch(C){ke(t,t.return,C)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function _c(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function Cc(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ko(4,t)}catch(m){ke(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(m){ke(t,o,m)}}var a=t.return;try{ti(t)}catch(m){ke(t,a,m)}break;case 5:var c=t.return;try{ti(t)}catch(m){ke(t,c,m)}}}catch(m){ke(t,t.return,m)}if(t===e){z=null;break}var p=t.sibling;if(p!==null){p.return=t.return,z=p;break}z=t.return}}var jp=Math.ceil,Qo=ue.ReactCurrentDispatcher,oi=ue.ReactCurrentOwner,dt=ue.ReactCurrentBatchConfig,ne=0,Pe=null,be=null,Me=0,at=0,Jn=Kt(0),Te=0,Hr=null,jn=0,Go=0,ai=0,Ur=null,Qe=null,si=0,er=1/0,Dt=null,Xo=!1,ii=null,en=null,Zo=!1,tn=null,Jo=0,$r=0,li=null,ea=-1,ta=0;function $e(){return(ne&6)!==0?xe():ea!==-1?ea:ea=xe()}function nn(e){return(e.mode&1)===0?1:(ne&2)!==0&&Me!==0?Me&-Me:sp.transition!==null?(ta===0&&(ta=wl()),ta):(e=le,e!==0||(e=window.event,e=e===void 0?16:Tl(e.type)),e)}function kt(e,t,n,r){if(50<$r)throw $r=0,li=null,Error(l(185));pr(e,n,r),((ne&2)===0||e!==Pe)&&(e===Pe&&((ne&2)===0&&(Go|=n),Te===4&&rn(e,Me)),Ge(e,r),n===1&&ne===0&&(t.mode&1)===0&&(er=xe()+500,Ao&&Gt()))}function Ge(e,t){var n=e.callbackNode;sh(e,t);var r=uo(e,e===Pe?Me:0);if(r===0)n!==null&&gl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&gl(n),t===1)e.tag===0?ap(Tc.bind(null,e)):pu(Tc.bind(null,e)),tp(function(){(ne&6)===0&&Gt()}),n=null;else{switch(kl(r)){case 1:n=Ha;break;case 4:n=yl;break;case 16:n=ao;break;case 536870912:n=vl;break;default:n=ao}n=Lc(n,Ec.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ec(e,t){if(ea=-1,ta=0,(ne&6)!==0)throw Error(l(327));var n=e.callbackNode;if(tr()&&e.callbackNode!==n)return null;var r=uo(e,e===Pe?Me:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=na(e,r);else{t=r;var o=ne;ne|=2;var a=Nc();(Pe!==e||Me!==t)&&(Dt=null,er=xe()+500,_n(e,t));do try{Cp();break}catch(p){Ac(e,p)}while(!0);Cs(),Qo.current=a,ne=o,be!==null?t=0:(Pe=null,Me=0,t=Te)}if(t!==0){if(t===2&&(o=Ua(e),o!==0&&(r=o,t=ui(e,o))),t===1)throw n=Hr,_n(e,0),rn(e,r),Ge(e,xe()),n;if(t===6)rn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!bp(o)&&(t=na(e,r),t===2&&(a=Ua(e),a!==0&&(r=a,t=ui(e,a))),t===1))throw n=Hr,_n(e,0),rn(e,r),Ge(e,xe()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(l(345));case 2:Cn(e,Qe,Dt);break;case 3:if(rn(e,r),(r&130023424)===r&&(t=si+500-xe(),10<t)){if(uo(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){$e(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=ms(Cn.bind(null,e,Qe,Dt),t);break}Cn(e,Qe,Dt);break;case 4:if(rn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var c=31-ft(r);a=1<<c,c=t[c],c>o&&(o=c),r&=~a}if(r=o,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*jp(r/1960))-r,10<r){e.timeoutHandle=ms(Cn.bind(null,e,Qe,Dt),r);break}Cn(e,Qe,Dt);break;case 5:Cn(e,Qe,Dt);break;default:throw Error(l(329))}}}return Ge(e,xe()),e.callbackNode===n?Ec.bind(null,e):null}function ui(e,t){var n=Ur;return e.current.memoizedState.isDehydrated&&(_n(e,t).flags|=256),e=na(e,t),e!==2&&(t=Qe,Qe=n,t!==null&&ci(t)),e}function ci(e){Qe===null?Qe=e:Qe.push.apply(Qe,e)}function bp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!mt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~ai,t&=~Go,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ft(t),r=1<<n;e[n]=-1,t&=~r}}function Tc(e){if((ne&6)!==0)throw Error(l(327));tr();var t=uo(e,0);if((t&1)===0)return Ge(e,xe()),null;var n=na(e,t);if(e.tag!==0&&n===2){var r=Ua(e);r!==0&&(t=r,n=ui(e,r))}if(n===1)throw n=Hr,_n(e,0),rn(e,t),Ge(e,xe()),n;if(n===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Cn(e,Qe,Dt),Ge(e,xe()),null}function di(e,t){var n=ne;ne|=1;try{return e(t)}finally{ne=n,ne===0&&(er=xe()+500,Ao&&Gt())}}function bn(e){tn!==null&&tn.tag===0&&(ne&6)===0&&tr();var t=ne;ne|=1;var n=dt.transition,r=le;try{if(dt.transition=null,le=1,e)return e()}finally{le=r,dt.transition=n,ne=t,(ne&6)===0&&Gt()}}function hi(){at=Jn.current,pe(Jn)}function _n(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,ep(n)),be!==null)for(n=be.return;n!==null;){var r=n;switch(xs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Eo();break;case 3:Gn(),pe(Ve),pe(ze),Ms();break;case 5:Os(r);break;case 4:Gn();break;case 13:pe(ye);break;case 19:pe(ye);break;case 10:Es(r.type._context);break;case 22:case 23:hi()}n=n.return}if(Pe=e,be=e=on(e.current,null),Me=at=t,Te=0,Hr=null,ai=Go=jn=0,Qe=Ur=null,kn!==null){for(t=0;t<kn.length;t++)if(n=kn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var c=a.next;a.next=o,r.next=c}n.pending=r}kn=null}return e}function Ac(e,t){do{var n=be;try{if(Cs(),Do.current=$o,Fo){for(var r=ve.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Fo=!1}if(Sn=0,Ne=Ee=ve=null,Rr=!1,Lr=0,oi.current=null,n===null||n.return===null){Te=1,Hr=t,be=null;break}e:{var a=e,c=n.return,p=n,m=t;if(t=Me,p.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var x=m,T=p,N=T.tag;if((T.mode&1)===0&&(N===0||N===11||N===15)){var C=T.alternate;C?(T.updateQueue=C.updateQueue,T.memoizedState=C.memoizedState,T.lanes=C.lanes):(T.updateQueue=null,T.memoizedState=null)}var L=ec(c);if(L!==null){L.flags&=-257,tc(L,c,p,a,t),L.mode&1&&Ju(a,x,t),t=L,m=x;var D=t.updateQueue;if(D===null){var F=new Set;F.add(m),t.updateQueue=F}else D.add(m);break e}else{if((t&1)===0){Ju(a,x,t),pi();break e}m=Error(l(426))}}else if(ge&&p.mode&1){var Se=ec(c);if(Se!==null){(Se.flags&65536)===0&&(Se.flags|=256),tc(Se,c,p,a,t),bs(Xn(m,p));break e}}a=m=Xn(m,p),Te!==4&&(Te=2),Ur===null?Ur=[a]:Ur.push(a),a=c;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var w=Xu(a,m,t);bu(a,w);break e;case 1:p=m;var g=a.type,k=a.stateNode;if((a.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(en===null||!en.has(k)))){a.flags|=65536,t&=-t,a.lanes|=t;var O=Zu(a,p,t);bu(a,O);break e}}a=a.return}while(a!==null)}Oc(n)}catch(U){t=U,be===n&&n!==null&&(be=n=n.return);continue}break}while(!0)}function Nc(){var e=Qo.current;return Qo.current=$o,e===null?$o:e}function pi(){(Te===0||Te===3||Te===2)&&(Te=4),Pe===null||(jn&268435455)===0&&(Go&268435455)===0||rn(Pe,Me)}function na(e,t){var n=ne;ne|=2;var r=Nc();(Pe!==e||Me!==t)&&(Dt=null,_n(e,t));do try{_p();break}catch(o){Ac(e,o)}while(!0);if(Cs(),ne=n,Qo.current=r,be!==null)throw Error(l(261));return Pe=null,Me=0,Te}function _p(){for(;be!==null;)Pc(be)}function Cp(){for(;be!==null&&!Xd();)Pc(be)}function Pc(e){var t=Rc(e.alternate,e,at);e.memoizedProps=e.pendingProps,t===null?Oc(e):be=t,oi.current=null}function Oc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=vp(n,t,at),n!==null){be=n;return}}else{if(n=wp(n,t),n!==null){n.flags&=32767,be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,be=null;return}}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Te===0&&(Te=5)}function Cn(e,t,n){var r=le,o=dt.transition;try{dt.transition=null,le=1,Ep(e,t,n,r)}finally{dt.transition=o,le=r}return null}function Ep(e,t,n,r){do tr();while(tn!==null);if((ne&6)!==0)throw Error(l(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(ih(e,a),e===Pe&&(be=Pe=null,Me=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Zo||(Zo=!0,Lc(ao,function(){return tr(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=dt.transition,dt.transition=null;var c=le;le=1;var p=ne;ne|=4,oi.current=null,xp(e,n),Sc(n,e),qh(ps),po=!!hs,ps=hs=null,e.current=n,Sp(n),Zd(),ne=p,le=c,dt.transition=a}else e.current=n;if(Zo&&(Zo=!1,tn=e,Jo=o),a=e.pendingLanes,a===0&&(en=null),th(n.stateNode),Ge(e,xe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Xo)throw Xo=!1,e=ii,ii=null,e;return(Jo&1)!==0&&e.tag!==0&&tr(),a=e.pendingLanes,(a&1)!==0?e===li?$r++:($r=0,li=e):$r=0,Gt(),null}function tr(){if(tn!==null){var e=kl(Jo),t=dt.transition,n=le;try{if(dt.transition=null,le=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Jo=0,(ne&6)!==0)throw Error(l(331));var o=ne;for(ne|=4,z=e.current;z!==null;){var a=z,c=a.child;if((z.flags&16)!==0){var p=a.deletions;if(p!==null){for(var m=0;m<p.length;m++){var x=p[m];for(z=x;z!==null;){var T=z;switch(T.tag){case 0:case 11:case 15:Fr(8,T,a)}var N=T.child;if(N!==null)N.return=T,z=N;else for(;z!==null;){T=z;var C=T.sibling,L=T.return;if(yc(T),T===x){z=null;break}if(C!==null){C.return=L,z=C;break}z=L}}}var D=a.alternate;if(D!==null){var F=D.child;if(F!==null){D.child=null;do{var Se=F.sibling;F.sibling=null,F=Se}while(F!==null)}}z=a}}if((a.subtreeFlags&2064)!==0&&c!==null)c.return=a,z=c;else e:for(;z!==null;){if(a=z,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Fr(9,a,a.return)}var w=a.sibling;if(w!==null){w.return=a.return,z=w;break e}z=a.return}}var g=e.current;for(z=g;z!==null;){c=z;var k=c.child;if((c.subtreeFlags&2064)!==0&&k!==null)k.return=c,z=k;else e:for(c=g;z!==null;){if(p=z,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Ko(9,p)}}catch(U){ke(p,p.return,U)}if(p===c){z=null;break e}var O=p.sibling;if(O!==null){O.return=p.return,z=O;break e}z=p.return}}if(ne=o,Gt(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(so,e)}catch{}r=!0}return r}finally{le=n,dt.transition=t}}return!1}function Ic(e,t,n){t=Xn(n,t),t=Xu(e,t,1),e=Zt(e,t,1),t=$e(),e!==null&&(pr(e,1,t),Ge(e,t))}function ke(e,t,n){if(e.tag===3)Ic(e,e,n);else for(;t!==null;){if(t.tag===3){Ic(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(en===null||!en.has(r))){e=Xn(n,e),e=Zu(t,e,1),t=Zt(t,e,1),e=$e(),t!==null&&(pr(t,1,e),Ge(t,e));break}}t=t.return}}function Tp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=$e(),e.pingedLanes|=e.suspendedLanes&n,Pe===e&&(Me&n)===n&&(Te===4||Te===3&&(Me&130023424)===Me&&500>xe()-si?_n(e,0):ai|=n),Ge(e,t)}function Mc(e,t){t===0&&((e.mode&1)===0?t=1:(t=lo,lo<<=1,(lo&130023424)===0&&(lo=4194304)));var n=$e();e=Lt(e,t),e!==null&&(pr(e,t,n),Ge(e,n))}function Ap(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Mc(e,n)}function Np(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(l(314))}r!==null&&r.delete(t),Mc(e,n)}var Rc;Rc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ve.current)Ke=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ke=!1,yp(e,t,n);Ke=(e.flags&131072)!==0}else Ke=!1,ge&&(t.flags&1048576)!==0&&fu(t,Po,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Vo(e,t),e=t.pendingProps;var o=$n(t,ze.current);Qn(t,n),o=zs(null,t,r,e,o,n);var a=Ws();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,qe(r)?(a=!0,To(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ns(t),o.updater=Bo,t.stateNode=o,o._reactInternals=t,Bs(t,r,e,n),t=Ks(null,t,r,!0,a,n)):(t.tag=0,ge&&a&&ks(t),Ue(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Vo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Op(r),e=yt(r,e),o){case 0:t=qs(null,t,r,e,n);break e;case 1:t=ic(null,t,r,e,n);break e;case 11:t=nc(null,t,r,e,n);break e;case 14:t=rc(null,t,r,yt(r.type,e),n);break e}throw Error(l(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:yt(r,o),qs(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:yt(r,o),ic(e,t,r,o,n);case 3:e:{if(lc(t),e===null)throw Error(l(387));r=t.pendingProps,a=t.memoizedState,o=a.element,ju(e,t),zo(t,r,null,n);var c=t.memoizedState;if(r=c.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Xn(Error(l(423)),t),t=uc(e,t,r,n,o);break e}else if(r!==o){o=Xn(Error(l(424)),t),t=uc(e,t,r,n,o);break e}else for(ot=qt(t.stateNode.containerInfo.firstChild),rt=t,ge=!0,gt=null,n=xu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vn(),r===o){t=Wt(e,t,n);break e}Ue(e,t,r,n)}t=t.child}return t;case 5:return Cu(t),e===null&&js(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,c=o.children,fs(r,o)?c=null:a!==null&&fs(r,a)&&(t.flags|=32),sc(e,t),Ue(e,t,c,n),t.child;case 6:return e===null&&js(t),null;case 13:return cc(e,t,n);case 4:return Ps(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=qn(t,null,r,n):Ue(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:yt(r,o),nc(e,t,r,o,n);case 7:return Ue(e,t,t.pendingProps,n),t.child;case 8:return Ue(e,t,t.pendingProps.children,n),t.child;case 12:return Ue(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,c=o.value,de(Mo,r._currentValue),r._currentValue=c,a!==null)if(mt(a.value,c)){if(a.children===o.children&&!Ve.current){t=Wt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var p=a.dependencies;if(p!==null){c=a.child;for(var m=p.firstContext;m!==null;){if(m.context===r){if(a.tag===1){m=zt(-1,n&-n),m.tag=2;var x=a.updateQueue;if(x!==null){x=x.shared;var T=x.pending;T===null?m.next=m:(m.next=T.next,T.next=m),x.pending=m}}a.lanes|=n,m=a.alternate,m!==null&&(m.lanes|=n),Ts(a.return,n,t),p.lanes|=n;break}m=m.next}}else if(a.tag===10)c=a.type===t.type?null:a.child;else if(a.tag===18){if(c=a.return,c===null)throw Error(l(341));c.lanes|=n,p=c.alternate,p!==null&&(p.lanes|=n),Ts(c,n,t),c=a.sibling}else c=a.child;if(c!==null)c.return=a;else for(c=a;c!==null;){if(c===t){c=null;break}if(a=c.sibling,a!==null){a.return=c.return,c=a;break}c=c.return}a=c}Ue(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Qn(t,n),o=ut(o),r=r(o),t.flags|=1,Ue(e,t,r,n),t.child;case 14:return r=t.type,o=yt(r,t.pendingProps),o=yt(r.type,o),rc(e,t,r,o,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:yt(r,o),Vo(e,t),t.tag=1,qe(r)?(e=!0,To(t)):e=!1,Qn(t,n),Qu(t,r,o),Bs(t,r,o,n),Ks(null,t,r,!0,e,n);case 19:return hc(e,t,n);case 22:return ac(e,t,n)}throw Error(l(156,t.tag))};function Lc(e,t){return ml(e,t)}function Pp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,t,n,r){return new Pp(e,t,n,r)}function fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Op(e){if(typeof e=="function")return fi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===jt)return 11;if(e===bt)return 14}return 2}function on(e,t){var n=e.alternate;return n===null?(n=ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ra(e,t,n,r,o,a){var c=2;if(r=e,typeof e=="function")fi(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case Be:return En(n.children,o,a,t);case st:c=8,o|=8;break;case Ft:return e=ht(12,n,t,o|2),e.elementType=Ft,e.lanes=a,e;case et:return e=ht(13,n,t,o),e.elementType=et,e.lanes=a,e;case pt:return e=ht(19,n,t,o),e.elementType=pt,e.lanes=a,e;case we:return oa(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Pt:c=10;break e;case fn:c=9;break e;case jt:c=11;break e;case bt:c=14;break e;case Ye:c=16,r=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return t=ht(c,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function En(e,t,n,r){return e=ht(7,e,r,t),e.lanes=n,e}function oa(e,t,n,r){return e=ht(22,e,r,t),e.elementType=we,e.lanes=n,e.stateNode={isHidden:!1},e}function mi(e,t,n){return e=ht(6,e,null,t),e.lanes=n,e}function gi(e,t,n){return t=ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Ip(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$a(0),this.expirationTimes=$a(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$a(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function yi(e,t,n,r,o,a,c,p,m){return e=new Ip(e,t,n,p,m),t===1?(t=1,a===!0&&(t|=8)):t=0,a=ht(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ns(a),e}function Mp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:He,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function zc(e){if(!e)return Qt;e=e._reactInternals;e:{if(mn(e)!==e||e.tag!==1)throw Error(l(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(qe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(l(171))}if(e.tag===1){var n=e.type;if(qe(n))return du(e,n,t)}return t}function Wc(e,t,n,r,o,a,c,p,m){return e=yi(n,r,!0,e,o,a,c,p,m),e.context=zc(null),n=e.current,r=$e(),o=nn(n),a=zt(r,o),a.callback=t??null,Zt(n,a,o),e.current.lanes=o,pr(e,o,r),Ge(e,r),e}function aa(e,t,n,r){var o=t.current,a=$e(),c=nn(o);return n=zc(n),t.context===null?t.context=n:t.pendingContext=n,t=zt(a,c),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Zt(o,t,c),e!==null&&(kt(e,o,c,a),Lo(e,o,c)),c}function sa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Dc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function vi(e,t){Dc(e,t),(e=e.alternate)&&Dc(e,t)}function Rp(){return null}var Fc=typeof reportError=="function"?reportError:function(e){console.error(e)};function wi(e){this._internalRoot=e}ia.prototype.render=wi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));aa(e,t,null,null)},ia.prototype.unmount=wi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bn(function(){aa(null,e,null,null)}),t[Ot]=null}};function ia(e){this._internalRoot=e}ia.prototype.unstable_scheduleHydration=function(e){if(e){var t=jl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Bt.length&&t!==0&&t<Bt[n].priority;n++);Bt.splice(n,0,e),n===0&&Cl(e)}};function ki(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function la(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hc(){}function Lp(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var x=sa(c);a.call(x)}}var c=Wc(t,r,e,0,null,!1,!1,"",Hc);return e._reactRootContainer=c,e[Ot]=c.current,Er(e.nodeType===8?e.parentNode:e),bn(),c}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var p=r;r=function(){var x=sa(m);p.call(x)}}var m=yi(e,0,!1,null,null,!1,!1,"",Hc);return e._reactRootContainer=m,e[Ot]=m.current,Er(e.nodeType===8?e.parentNode:e),bn(function(){aa(t,m,n,r)}),m}function ua(e,t,n,r,o){var a=n._reactRootContainer;if(a){var c=a;if(typeof o=="function"){var p=o;o=function(){var m=sa(c);p.call(m)}}aa(t,c,e,o)}else c=Lp(n,t,e,o,r);return sa(c)}xl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=hr(t.pendingLanes);n!==0&&(Ba(t,n|1),Ge(t,xe()),(ne&6)===0&&(er=xe()+500,Gt()))}break;case 13:bn(function(){var r=Lt(e,1);if(r!==null){var o=$e();kt(r,e,1,o)}}),vi(e,1)}},Ya=function(e){if(e.tag===13){var t=Lt(e,134217728);if(t!==null){var n=$e();kt(t,e,134217728,n)}vi(e,134217728)}},Sl=function(e){if(e.tag===13){var t=nn(e),n=Lt(e,t);if(n!==null){var r=$e();kt(n,e,t,r)}vi(e,t)}},jl=function(){return le},bl=function(e,t){var n=le;try{return le=e,t()}finally{le=n}},za=function(e,t,n){switch(t){case"input":if(Aa(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Co(r);if(!o)throw Error(l(90));Ki(r),Aa(r,o)}}}break;case"textarea":Ji(e,n);break;case"select":t=n.value,t!=null&&Pn(e,!!n.multiple,t,!1)}},ll=di,ul=bn;var zp={usingClientEntryPoint:!1,Events:[Nr,Hn,Co,sl,il,di]},Br={findFiberByHostInstance:gn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wp={bundleType:Br.bundleType,version:Br.version,rendererPackageName:Br.rendererPackageName,rendererConfig:Br.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=pl(e),e===null?null:e.stateNode},findFiberByHostInstance:Br.findFiberByHostInstance||Rp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ca=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ca.isDisabled&&ca.supportsFiber)try{so=ca.inject(Wp),_t=ca}catch{}}return Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zp,Xe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ki(t))throw Error(l(200));return Mp(e,t,null,n)},Xe.createRoot=function(e,t){if(!ki(e))throw Error(l(299));var n=!1,r="",o=Fc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=yi(e,1,!1,null,null,n,!1,r,o),e[Ot]=t.current,Er(e.nodeType===8?e.parentNode:e),new wi(t)},Xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=pl(t),e=e===null?null:e.stateNode,e},Xe.flushSync=function(e){return bn(e)},Xe.hydrate=function(e,t,n){if(!la(t))throw Error(l(200));return ua(null,e,t,!0,n)},Xe.hydrateRoot=function(e,t,n){if(!ki(e))throw Error(l(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",c=Fc;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),t=Wc(t,null,e,1,n??null,o,!1,a,c),e[Ot]=t.current,Er(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new ia(t)},Xe.render=function(e,t,n){if(!la(t))throw Error(l(200));return ua(null,e,t,!1,n)},Xe.unmountComponentAtNode=function(e){if(!la(e))throw Error(l(40));return e._reactRootContainer?(bn(function(){ua(null,null,e,!1,function(){e._reactRootContainer=null,e[Ot]=null})}),!0):!1},Xe.unstable_batchedUpdates=di,Xe.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!la(n))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return ua(e,t,n,!1,r)},Xe.version="18.3.1-next-f1338f8080-20240426",Xe}var Qc;function dd(){if(Qc)return ji.exports;Qc=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(i){console.error(i)}}return s(),ji.exports=Qp(),ji.exports}var Gc;function Gp(){if(Gc)return da;Gc=1;var s=dd();return da.createRoot=s.createRoot,da.hydrateRoot=s.hydrateRoot,da}var Xp=Gp();dd();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Kr(){return Kr=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Kr.apply(this,arguments)}var un;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(un||(un={}));const Xc="popstate";function Zp(s){s===void 0&&(s={});function i(d,h){let{pathname:f,search:v,hash:j}=d.location;return Ai("",{pathname:f,search:v,hash:j},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function l(d,h){return typeof h=="string"?h:va(h)}return ef(i,l,null,s)}function _e(s,i){if(s===!1||s===null||typeof s>"u")throw new Error(i)}function Mi(s,i){if(!s){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function Jp(){return Math.random().toString(36).substr(2,8)}function Zc(s,i){return{usr:s.state,key:s.key,idx:i}}function Ai(s,i,l,d){return l===void 0&&(l=null),Kr({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof i=="string"?ar(i):i,{state:l,key:i&&i.key||d||Jp()})}function va(s){let{pathname:i="/",search:l="",hash:d=""}=s;return l&&l!=="?"&&(i+=l.charAt(0)==="?"?l:"?"+l),d&&d!=="#"&&(i+=d.charAt(0)==="#"?d:"#"+d),i}function ar(s){let i={};if(s){let l=s.indexOf("#");l>=0&&(i.hash=s.substr(l),s=s.substr(0,l));let d=s.indexOf("?");d>=0&&(i.search=s.substr(d),s=s.substr(0,d)),s&&(i.pathname=s)}return i}function ef(s,i,l,d){d===void 0&&(d={});let{window:h=document.defaultView,v5Compat:f=!1}=d,v=h.history,j=un.Pop,S=null,b=A();b==null&&(b=0,v.replaceState(Kr({},v.state,{idx:b}),""));function A(){return(v.state||{idx:null}).idx}function _(){j=un.Pop;let M=A(),te=M==null?null:M-b;b=M,S&&S({action:j,location:$.location,delta:te})}function I(M,te){j=un.Push;let se=Ai($.location,M,te);b=A()+1;let X=Zc(se,b),ue=$.createHref(se);try{v.pushState(X,"",ue)}catch(Ae){if(Ae instanceof DOMException&&Ae.name==="DataCloneError")throw Ae;h.location.assign(ue)}f&&S&&S({action:j,location:$.location,delta:1})}function H(M,te){j=un.Replace;let se=Ai($.location,M,te);b=A();let X=Zc(se,b),ue=$.createHref(se);v.replaceState(X,"",ue),f&&S&&S({action:j,location:$.location,delta:0})}function B(M){let te=h.location.origin!=="null"?h.location.origin:h.location.href,se=typeof M=="string"?M:va(M);return se=se.replace(/ $/,"%20"),_e(te,"No window.location.(origin|href) available to create URL for href: "+se),new URL(se,te)}let $={get action(){return j},get location(){return s(h,v)},listen(M){if(S)throw new Error("A history only accepts one active listener");return h.addEventListener(Xc,_),S=M,()=>{h.removeEventListener(Xc,_),S=null}},createHref(M){return i(h,M)},createURL:B,encodeLocation(M){let te=B(M);return{pathname:te.pathname,search:te.search,hash:te.hash}},push:I,replace:H,go(M){return v.go(M)}};return $}var Jc;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(Jc||(Jc={}));function tf(s,i,l){return l===void 0&&(l="/"),nf(s,i,l)}function nf(s,i,l,d){let h=typeof i=="string"?ar(i):i,f=Ri(h.pathname||"/",l);if(f==null)return null;let v=hd(s);rf(v);let j=null;for(let S=0;j==null&&S<v.length;++S){let b=gf(f);j=pf(v[S],b)}return j}function hd(s,i,l,d){i===void 0&&(i=[]),l===void 0&&(l=[]),d===void 0&&(d="");let h=(f,v,j)=>{let S={relativePath:j===void 0?f.path||"":j,caseSensitive:f.caseSensitive===!0,childrenIndex:v,route:f};S.relativePath.startsWith("/")&&(_e(S.relativePath.startsWith(d),'Absolute route path "'+S.relativePath+'" nested under path '+('"'+d+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),S.relativePath=S.relativePath.slice(d.length));let b=cn([d,S.relativePath]),A=l.concat(S);f.children&&f.children.length>0&&(_e(f.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+b+'".')),hd(f.children,i,A,b)),!(f.path==null&&!f.index)&&i.push({path:b,score:df(b,f.index),routesMeta:A})};return s.forEach((f,v)=>{var j;if(f.path===""||!((j=f.path)!=null&&j.includes("?")))h(f,v);else for(let S of pd(f.path))h(f,v,S)}),i}function pd(s){let i=s.split("/");if(i.length===0)return[];let[l,...d]=i,h=l.endsWith("?"),f=l.replace(/\?$/,"");if(d.length===0)return h?[f,""]:[f];let v=pd(d.join("/")),j=[];return j.push(...v.map(S=>S===""?f:[f,S].join("/"))),h&&j.push(...v),j.map(S=>s.startsWith("/")&&S===""?"/":S)}function rf(s){s.sort((i,l)=>i.score!==l.score?l.score-i.score:hf(i.routesMeta.map(d=>d.childrenIndex),l.routesMeta.map(d=>d.childrenIndex)))}const of=/^:[\w-]+$/,af=3,sf=2,lf=1,uf=10,cf=-2,ed=s=>s==="*";function df(s,i){let l=s.split("/"),d=l.length;return l.some(ed)&&(d+=cf),i&&(d+=sf),l.filter(h=>!ed(h)).reduce((h,f)=>h+(of.test(f)?af:f===""?lf:uf),d)}function hf(s,i){return s.length===i.length&&s.slice(0,-1).every((d,h)=>d===i[h])?s[s.length-1]-i[i.length-1]:0}function pf(s,i,l){let{routesMeta:d}=s,h={},f="/",v=[];for(let j=0;j<d.length;++j){let S=d[j],b=j===d.length-1,A=f==="/"?i:i.slice(f.length)||"/",_=ff({path:S.relativePath,caseSensitive:S.caseSensitive,end:b},A),I=S.route;if(!_)return null;Object.assign(h,_.params),v.push({params:h,pathname:cn([f,_.pathname]),pathnameBase:xf(cn([f,_.pathnameBase])),route:I}),_.pathnameBase!=="/"&&(f=cn([f,_.pathnameBase]))}return v}function ff(s,i){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[l,d]=mf(s.path,s.caseSensitive,s.end),h=i.match(l);if(!h)return null;let f=h[0],v=f.replace(/(.)\/+$/,"$1"),j=h.slice(1);return{params:d.reduce((b,A,_)=>{let{paramName:I,isOptional:H}=A;if(I==="*"){let $=j[_]||"";v=f.slice(0,f.length-$.length).replace(/(.)\/+$/,"$1")}const B=j[_];return H&&!B?b[I]=void 0:b[I]=(B||"").replace(/%2F/g,"/"),b},{}),pathname:f,pathnameBase:v,pattern:s}}function mf(s,i,l){i===void 0&&(i=!1),l===void 0&&(l=!0),Mi(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let d=[],h="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(v,j,S)=>(d.push({paramName:j,isOptional:S!=null}),S?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(d.push({paramName:"*"}),h+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):l?h+="\\/*$":s!==""&&s!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,i?void 0:"i"),d]}function gf(s){try{return s.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return Mi(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+i+").")),s}}function Ri(s,i){if(i==="/")return s;if(!s.toLowerCase().startsWith(i.toLowerCase()))return null;let l=i.endsWith("/")?i.length-1:i.length,d=s.charAt(l);return d&&d!=="/"?null:s.slice(l)||"/"}const yf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,vf=s=>yf.test(s);function wf(s,i){i===void 0&&(i="/");let{pathname:l,search:d="",hash:h=""}=typeof s=="string"?ar(s):s,f;if(l)if(vf(l))f=l;else{if(l.includes("//")){let v=l;l=l.replace(/\/\/+/g,"/"),Mi(!1,"Pathnames cannot have embedded double slashes - normalizing "+(v+" -> "+l))}l.startsWith("/")?f=td(l.substring(1),"/"):f=td(l,i)}else f=i;return{pathname:f,search:Sf(d),hash:jf(h)}}function td(s,i){let l=i.replace(/\/+$/,"").split("/");return s.split("/").forEach(h=>{h===".."?l.length>1&&l.pop():h!=="."&&l.push(h)}),l.length>1?l.join("/"):"/"}function Ci(s,i,l,d){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+i+"` field ["+JSON.stringify(d)+"].  Please separate it out to the ")+("`to."+l+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function kf(s){return s.filter((i,l)=>l===0||i.route.path&&i.route.path.length>0)}function fd(s,i){let l=kf(s);return i?l.map((d,h)=>h===l.length-1?d.pathname:d.pathnameBase):l.map(d=>d.pathnameBase)}function md(s,i,l,d){d===void 0&&(d=!1);let h;typeof s=="string"?h=ar(s):(h=Kr({},s),_e(!h.pathname||!h.pathname.includes("?"),Ci("?","pathname","search",h)),_e(!h.pathname||!h.pathname.includes("#"),Ci("#","pathname","hash",h)),_e(!h.search||!h.search.includes("#"),Ci("#","search","hash",h)));let f=s===""||h.pathname==="",v=f?"/":h.pathname,j;if(v==null)j=l;else{let _=i.length-1;if(!d&&v.startsWith("..")){let I=v.split("/");for(;I[0]==="..";)I.shift(),_-=1;h.pathname=I.join("/")}j=_>=0?i[_]:"/"}let S=wf(h,j),b=v&&v!=="/"&&v.endsWith("/"),A=(f||v===".")&&l.endsWith("/");return!S.pathname.endsWith("/")&&(b||A)&&(S.pathname+="/"),S}const cn=s=>s.join("/").replace(/\/\/+/g,"/"),xf=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),Sf=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,jf=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function bf(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const gd=["post","put","patch","delete"];new Set(gd);const _f=["get",...gd];new Set(_f);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qr(){return Qr=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Qr.apply(this,arguments)}const Li=P.createContext(null),Cf=P.createContext(null),An=P.createContext(null),ka=P.createContext(null),pn=P.createContext({outlet:null,matches:[],isDataRoute:!1}),yd=P.createContext(null);function Ef(s,i){let{relative:l}=i===void 0?{}:i;Gr()||_e(!1);let{basename:d,navigator:h}=P.useContext(An),{hash:f,pathname:v,search:j}=wd(s,{relative:l}),S=v;return d!=="/"&&(S=v==="/"?d:cn([d,v])),h.createHref({pathname:S,search:j,hash:f})}function Gr(){return P.useContext(ka)!=null}function Xr(){return Gr()||_e(!1),P.useContext(ka).location}function vd(s){P.useContext(An).static||P.useLayoutEffect(s)}function Tf(){let{isDataRoute:s}=P.useContext(pn);return s?Uf():Af()}function Af(){Gr()||_e(!1);let s=P.useContext(Li),{basename:i,future:l,navigator:d}=P.useContext(An),{matches:h}=P.useContext(pn),{pathname:f}=Xr(),v=JSON.stringify(fd(h,l.v7_relativeSplatPath)),j=P.useRef(!1);return vd(()=>{j.current=!0}),P.useCallback(function(b,A){if(A===void 0&&(A={}),!j.current)return;if(typeof b=="number"){d.go(b);return}let _=md(b,JSON.parse(v),f,A.relative==="path");s==null&&i!=="/"&&(_.pathname=_.pathname==="/"?i:cn([i,_.pathname])),(A.replace?d.replace:d.push)(_,A.state,A)},[i,d,v,f,s])}function Nf(){let{matches:s}=P.useContext(pn),i=s[s.length-1];return i?i.params:{}}function wd(s,i){let{relative:l}=i===void 0?{}:i,{future:d}=P.useContext(An),{matches:h}=P.useContext(pn),{pathname:f}=Xr(),v=JSON.stringify(fd(h,d.v7_relativeSplatPath));return P.useMemo(()=>md(s,JSON.parse(v),f,l==="path"),[s,v,f,l])}function Pf(s,i){return Of(s,i)}function Of(s,i,l,d){Gr()||_e(!1);let{navigator:h}=P.useContext(An),{matches:f}=P.useContext(pn),v=f[f.length-1],j=v?v.params:{};v&&v.pathname;let S=v?v.pathnameBase:"/";v&&v.route;let b=Xr(),A;if(i){var _;let M=typeof i=="string"?ar(i):i;S==="/"||(_=M.pathname)!=null&&_.startsWith(S)||_e(!1),A=M}else A=b;let I=A.pathname||"/",H=I;if(S!=="/"){let M=S.replace(/^\//,"").split("/");H="/"+I.replace(/^\//,"").split("/").slice(M.length).join("/")}let B=tf(s,{pathname:H}),$=zf(B&&B.map(M=>Object.assign({},M,{params:Object.assign({},j,M.params),pathname:cn([S,h.encodeLocation?h.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?S:cn([S,h.encodeLocation?h.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),f,l,d);return i&&$?P.createElement(ka.Provider,{value:{location:Qr({pathname:"/",search:"",hash:"",state:null,key:"default"},A),navigationType:un.Pop}},$):$}function If(){let s=Hf(),i=bf(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),l=s instanceof Error?s.stack:null,h={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return P.createElement(P.Fragment,null,P.createElement("h2",null,"Unexpected Application Error!"),P.createElement("h3",{style:{fontStyle:"italic"}},i),l?P.createElement("pre",{style:h},l):null,null)}const Mf=P.createElement(If,null);class Rf extends P.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,l){return l.location!==i.location||l.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:l.error,location:l.location,revalidation:i.revalidation||l.revalidation}}componentDidCatch(i,l){console.error("React Router caught the following error during render",i,l)}render(){return this.state.error!==void 0?P.createElement(pn.Provider,{value:this.props.routeContext},P.createElement(yd.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Lf(s){let{routeContext:i,match:l,children:d}=s,h=P.useContext(Li);return h&&h.static&&h.staticContext&&(l.route.errorElement||l.route.ErrorBoundary)&&(h.staticContext._deepestRenderedBoundaryId=l.route.id),P.createElement(pn.Provider,{value:i},d)}function zf(s,i,l,d){var h;if(i===void 0&&(i=[]),l===void 0&&(l=null),d===void 0&&(d=null),s==null){var f;if(!l)return null;if(l.errors)s=l.matches;else if((f=d)!=null&&f.v7_partialHydration&&i.length===0&&!l.initialized&&l.matches.length>0)s=l.matches;else return null}let v=s,j=(h=l)==null?void 0:h.errors;if(j!=null){let A=v.findIndex(_=>_.route.id&&(j==null?void 0:j[_.route.id])!==void 0);A>=0||_e(!1),v=v.slice(0,Math.min(v.length,A+1))}let S=!1,b=-1;if(l&&d&&d.v7_partialHydration)for(let A=0;A<v.length;A++){let _=v[A];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(b=A),_.route.id){let{loaderData:I,errors:H}=l,B=_.route.loader&&I[_.route.id]===void 0&&(!H||H[_.route.id]===void 0);if(_.route.lazy||B){S=!0,b>=0?v=v.slice(0,b+1):v=[v[0]];break}}}return v.reduceRight((A,_,I)=>{let H,B=!1,$=null,M=null;l&&(H=j&&_.route.id?j[_.route.id]:void 0,$=_.route.errorElement||Mf,S&&(b<0&&I===0?($f("route-fallback"),B=!0,M=null):b===I&&(B=!0,M=_.route.hydrateFallbackElement||null)));let te=i.concat(v.slice(0,I+1)),se=()=>{let X;return H?X=$:B?X=M:_.route.Component?X=P.createElement(_.route.Component,null):_.route.element?X=_.route.element:X=A,P.createElement(Lf,{match:_,routeContext:{outlet:A,matches:te,isDataRoute:l!=null},children:X})};return l&&(_.route.ErrorBoundary||_.route.errorElement||I===0)?P.createElement(Rf,{location:l.location,revalidation:l.revalidation,component:$,error:H,children:se(),routeContext:{outlet:null,matches:te,isDataRoute:!0}}):se()},null)}var kd=function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s}(kd||{}),xd=function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s}(xd||{});function Wf(s){let i=P.useContext(Li);return i||_e(!1),i}function Df(s){let i=P.useContext(Cf);return i||_e(!1),i}function Ff(s){let i=P.useContext(pn);return i||_e(!1),i}function Sd(s){let i=Ff(),l=i.matches[i.matches.length-1];return l.route.id||_e(!1),l.route.id}function Hf(){var s;let i=P.useContext(yd),l=Df(),d=Sd();return i!==void 0?i:(s=l.errors)==null?void 0:s[d]}function Uf(){let{router:s}=Wf(kd.UseNavigateStable),i=Sd(xd.UseNavigateStable),l=P.useRef(!1);return vd(()=>{l.current=!0}),P.useCallback(function(h,f){f===void 0&&(f={}),l.current&&(typeof h=="number"?s.navigate(h):s.navigate(h,Qr({fromRouteId:i},f)))},[s,i])}const nd={};function $f(s,i,l){nd[s]||(nd[s]=!0)}function Bf(s,i){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function fa(s){_e(!1)}function Yf(s){let{basename:i="/",children:l=null,location:d,navigationType:h=un.Pop,navigator:f,static:v=!1,future:j}=s;Gr()&&_e(!1);let S=i.replace(/^\/*/,"/"),b=P.useMemo(()=>({basename:S,navigator:f,static:v,future:Qr({v7_relativeSplatPath:!1},j)}),[S,j,f,v]);typeof d=="string"&&(d=ar(d));let{pathname:A="/",search:_="",hash:I="",state:H=null,key:B="default"}=d,$=P.useMemo(()=>{let M=Ri(A,S);return M==null?null:{location:{pathname:M,search:_,hash:I,state:H,key:B},navigationType:h}},[S,A,_,I,H,B,h]);return $==null?null:P.createElement(An.Provider,{value:b},P.createElement(ka.Provider,{children:l,value:$}))}function Vf(s){let{children:i,location:l}=s;return Pf(Ni(i),l)}new Promise(()=>{});function Ni(s,i){i===void 0&&(i=[]);let l=[];return P.Children.forEach(s,(d,h)=>{if(!P.isValidElement(d))return;let f=[...i,h];if(d.type===P.Fragment){l.push.apply(l,Ni(d.props.children,f));return}d.type!==fa&&_e(!1),!d.props.index||!d.props.children||_e(!1);let v={id:d.props.id||f.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,loader:d.props.loader,action:d.props.action,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(v.children=Ni(d.props.children,f)),l.push(v)}),l}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pi(){return Pi=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Pi.apply(this,arguments)}function qf(s,i){if(s==null)return{};var l={},d=Object.keys(s),h,f;for(f=0;f<d.length;f++)h=d[f],!(i.indexOf(h)>=0)&&(l[h]=s[h]);return l}function Kf(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function Qf(s,i){return s.button===0&&(!i||i==="_self")&&!Kf(s)}const Gf=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Xf="6";try{window.__reactRouterVersion=Xf}catch{}const Zf="startTransition",rd=Vp[Zf];function Jf(s){let{basename:i,children:l,future:d,window:h}=s,f=P.useRef();f.current==null&&(f.current=Zp({window:h,v5Compat:!0}));let v=f.current,[j,S]=P.useState({action:v.action,location:v.location}),{v7_startTransition:b}=d||{},A=P.useCallback(_=>{b&&rd?rd(()=>S(_)):S(_)},[S,b]);return P.useLayoutEffect(()=>v.listen(A),[v,A]),P.useEffect(()=>Bf(d),[d]),P.createElement(Yf,{basename:i,children:l,location:j.location,navigationType:j.action,navigator:v,future:d})}const em=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",tm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Le=P.forwardRef(function(i,l){let{onClick:d,relative:h,reloadDocument:f,replace:v,state:j,target:S,to:b,preventScrollReset:A,viewTransition:_}=i,I=qf(i,Gf),{basename:H}=P.useContext(An),B,$=!1;if(typeof b=="string"&&tm.test(b)&&(B=b,em))try{let X=new URL(window.location.href),ue=b.startsWith("//")?new URL(X.protocol+b):new URL(b),Ae=Ri(ue.pathname,H);ue.origin===X.origin&&Ae!=null?b=Ae+ue.search+ue.hash:$=!0}catch{}let M=Ef(b,{relative:h}),te=nm(b,{replace:v,state:j,target:S,preventScrollReset:A,relative:h,viewTransition:_});function se(X){d&&d(X),X.defaultPrevented||te(X)}return P.createElement("a",Pi({},I,{href:B||M,onClick:$||f?d:se,ref:l,target:S}))});var od;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(od||(od={}));var ad;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(ad||(ad={}));function nm(s,i){let{target:l,replace:d,state:h,preventScrollReset:f,relative:v,viewTransition:j}=i===void 0?{}:i,S=Tf(),b=Xr(),A=wd(s,{relative:v});return P.useCallback(_=>{if(Qf(_,l)){_.preventDefault();let I=d!==void 0?d:va(b)===va(A);S(s,{replace:I,state:h,preventScrollReset:f,relative:v,viewTransition:j})}},[b,S,A,d,h,l,s,f,v,j])}/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),jd=(...s)=>s.filter((i,l,d)=>!!i&&d.indexOf(i)===l).join(" ");/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var om={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=P.forwardRef(({color:s="currentColor",size:i=24,strokeWidth:l=2,absoluteStrokeWidth:d,className:h="",children:f,iconNode:v,...j},S)=>P.createElement("svg",{ref:S,...om,width:i,height:i,stroke:s,strokeWidth:d?Number(l)*24/Number(i):l,className:jd("lucide",h),...j},[...v.map(([b,A])=>P.createElement(b,A)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=(s,i)=>{const l=P.forwardRef(({className:d,...h},f)=>P.createElement(am,{ref:f,iconNode:i,className:jd(`lucide-${rm(s)}`,d),...h}));return l.displayName=`${s}`,l};/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=K("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=K("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=K("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _d=K("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zi=K("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=K("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=K("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=K("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=K("CalendarClock",[["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",key:"1osxxc"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M3 10h5",key:"r794hk"}],["path",{d:"M17.5 17.5 16 16.3V14",key:"akvzfd"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=K("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=K("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xa=K("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=K("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=K("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=K("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=K("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=K("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=K("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=K("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=K("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cd=K("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=K("Headset",[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",key:"12oyoe"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5",key:"1x7m43"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=K("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=K("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=K("KeyRound",[["path",{d:"M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z",key:"167ctg"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sa=K("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=K("LifeBuoy",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.93 4.93 4.24 4.24",key:"1ymg45"}],["path",{d:"m14.83 9.17 4.24-4.24",key:"1cb5xl"}],["path",{d:"m14.83 14.83 4.24 4.24",key:"q42g0n"}],["path",{d:"m9.17 14.83-4.24 4.24",key:"bqpfvv"}],["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=K("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wi=K("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=K("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=K("MessagesSquare",[["path",{d:"M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z",key:"jj09z8"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1",key:"1cx29u"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=K("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=K("MousePointer2",[["path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z",key:"1vqm48"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Td=K("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=K("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=K("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zr=K("Plug",[["path",{d:"M12 22v-5",key:"1ega77"}],["path",{d:"M9 8V2",key:"14iosj"}],["path",{d:"M15 8V2",key:"18g5xt"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",key:"osxo6l"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=K("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ad=K("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=K("ScrollText",[["path",{d:"M15 12h-5",key:"r7krc0"}],["path",{d:"M15 8h-5",key:"1khuty"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4",key:"zz82l3"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",key:"1ph1d7"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=K("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const or=K("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nd=K("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=K("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=K("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=K("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=K("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Di=K("UsersRound",[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fi=K("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Od=K("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Nt=(...s)=>s.filter(Boolean).join(" "),Hi=[{id:"agent",term:"Agent",short:"An AI teammate with one job: its own name, instructions, skills, apps and memory.",more:"An agent does work in your tools and reports back. A company usually has several, one per job.",page:"key-ideas"},{id:"ai-model",term:"AI model",short:'The software that reads text and writes a reply. It is the "brain" an agent borrows for each step.',more:"Also called a large language model (LLM). The model does not remember you or keep your files: the agent sends it what it needs each time.",page:"how-ai-models-work"},{id:"api",term:"API",short:"A door one piece of software opens so another can ask it for data or to do something.",more:"When an agent reads your calendar, it calls the calendar app’s API with the permission you gave it.",page:"how-connections-work"},{id:"app",term:"App (connection)",short:"An outside tool, such as Gmail or HubSpot, that you let an agent use.",more:"A connected account belongs to the agent, not to one person: anyone who can use that agent can ask it to act with that account.",page:"how-connections-work"},{id:"approval",term:"Approval",short:"A pause where your agent waits for a person’s OK before work goes out or a command runs.",page:"approvals"},{id:"backup-model",term:"Backup model",short:"The second model that answers when an agent’s usual model cannot.",page:"openrouter-and-models"},{id:"box",term:"Box",short:"Your company’s own private server, where your agents live and work.",more:'The dashboard calls it "your team’s computer". One box belongs to one company and is not shared with any other customer.',page:"your-own-box"},{id:"bucket",term:"Bucket",short:"A folder in cloud storage where files are kept.",more:"Each box has two: a private one for files, and a public one that holds profile pictures only.",page:"storage"},{id:"context",term:"Context",short:"Everything the agent hands the model for one step: your message, recent chat, instructions and what its tools found.",page:"how-ai-models-work"},{id:"dashboard",term:"Dashboard",short:"The website where you chat with your agents and manage them: agenthatchers.ai.",page:"dashboard-tour"},{id:"encryption",term:"Encryption",short:"Scrambling data so only someone with the right key can read it.",more:'"In transit" means while it travels between computers. "At rest" means while it is stored on a disk.',page:"security-overview"},{id:"engine",term:"Engine",short:"The software that runs an agent: it keeps the conversation, calls the model and uses the tools.",more:"Ours is Hermes Agent, an open-source engine by Nous Research, with our additions on top.",page:"what-is-hermes"},{id:"firewall",term:"Firewall",short:"A filter in front of a server that decides which connections may come in.",more:"The firewall of every box lets nothing in from the public internet.",page:"private-network"},{id:"gateway",term:"Gateway",short:"The part of the engine that receives messages for an agent and passes back its replies.",page:"inside-a-box"},{id:"hatch",term:"Hatch",short:"To create a new box, or a new agent. A newly hatched box is set up from nothing in one go.",page:"hosting-and-updates"},{id:"hatchy",term:"Hatchy",short:'Agent Hatchers’ help agent. It is on every box and answers "how do I…?" questions.',more:"Hatchy explains and points the way. It does not do your work: your own agents do.",page:"key-ideas"},{id:"hermes",term:"Hermes",short:"Hermes Agent, the open-source agent engine by Nous Research that every box runs.",page:"what-is-hermes"},{id:"knowledge",term:"Knowledge",short:"Files and notes an agent can look things up in, shared by the whole team.",more:"The agent reads them only when a question needs them, so they do not use up AI on every message.",page:"knowledge-and-memory"},{id:"marketplace",term:"Marketplace",short:"A shelf of ready-made agents you can add in a click.",page:"create-an-agent"},{id:"mcp",term:"MCP",short:"Model Context Protocol: an open standard for plugging tools and apps into AI agents.",more:'Think of it as a universal socket. An app that "speaks MCP" can be offered to an agent as a set of tools.',page:"how-connections-work"},{id:"memory",term:"Memory",short:"Short notes an agent keeps about you and your work, so you do not have to repeat yourself.",more:"What an agent remembers from your dashboard chats is yours: the dashboard does not show it to teammates, the account owner included. In Slack or Teams, everyone who talks to the agent shares one memory.",page:"knowledge-and-memory"},{id:"open-source",term:"Open source",short:"Software whose code is published for anyone to read, check and build on.",page:"open-source"},{id:"openrouter",term:"OpenRouter",short:"A service that passes an agent’s request to the chosen AI model, whichever company makes it.",more:"One connection reaches many models, so a model can be swapped or backed up without rebuilding anything.",page:"openrouter-and-models"},{id:"owner-side",term:"Owner side",short:"The account owner plus Engineers and Managers: the people who can change agents, apps and the team.",page:"team-and-roles"},{id:"personality",term:"Personality and rules",short:"The written instructions that say who an agent is, how it speaks and what it must never do.",page:"key-ideas"},{id:"private-network",term:"Private network",short:"A closed, encrypted network that only approved devices can join. Ours is built with Tailscale.",page:"private-network"},{id:"prompt-injection",term:"Prompt injection",short:"A trick where text an agent reads (an email, a web page) pretends to be an instruction.",page:"safeguards"},{id:"recurring-job",term:"Recurring job",short:"Work an agent does on a timer, such as a morning briefing. Also called a schedule.",page:"recurring-jobs"},{id:"restricted-agent",term:"Restricted agent",short:"An agent that never hands work to other agents or takes work from them. Use it for sensitive jobs.",page:"access-and-roles"},{id:"role",term:"Role",short:"What a person on your team is allowed to do: Owner, Engineer, Manager or a teammate role.",page:"team-and-roles"},{id:"server",term:"Server",short:"A computer in a data centre that is always on and runs software for you.",page:"your-own-box"},{id:"skill",term:"Skill",short:"A written how-to that teaches an agent to do one kind of task your way.",more:"A skill is plain text, like a checklist for a new starter. The agent opens it when a task calls for it.",page:"teach-a-skill"},{id:"tailscale",term:"Tailscale",short:"The product we use to build the private, encrypted network between our servers.",page:"private-network"},{id:"token",term:"Token",short:"A small piece of text, about three-quarters of a word. AI use is counted in tokens.",page:"how-ai-models-work"},{id:"tool",term:"Tool",short:'One action an agent can take, such as "search the web", "read a file" or "create a calendar event".',page:"how-ai-models-work"},{id:"two-factor",term:"Two-factor authentication (2FA)",short:"A second step at sign-in, usually a 6-digit code from an app on your phone.",page:"access-and-roles"},{id:"virtual-machine",term:"Virtual machine",short:"A full computer that exists as software inside a bigger machine in a data centre.",more:"Each box is its own virtual machine, with its own disk and operating system.",page:"your-own-box"},{id:"workboard",term:"Workboard",short:"A board that shows every task your agents are working on, from to-do to done.",more:'For the Owner side. Open it from a review page with "Open in Workboard", or from search.',page:"approvals"}],zm="/learn/assets/logo-DN-YJLP0.svg",ja="public",ba="",_a="/",Wm="How Agent Hatchers works, from the first idea to the wiring. Start anywhere: every page explains its own words.",Dm={},Ui="https://agenthatchers.ai",nr="https://agenthatchers.com",Id=`${Ui}/learn`,Fm="For customers: opens in the dashboard, after sign-in",Hm=[],Um="learn-theme";function $m(){const[s,i]=P.useState(()=>document.documentElement.classList.contains("dark"));return P.useEffect(()=>{document.documentElement.classList.toggle("dark",s)},[s]),[s,()=>{i(d=>{try{localStorage.setItem(Um,d?"light":"dark")}catch{}return!d})}]}function Bm({children:s}){const[i,l]=$m();return u.jsxs("div",{className:"site",children:[u.jsx("a",{href:"#learn-main",className:"site-skip",children:"Skip to the page"}),u.jsx("header",{className:"site-bar",children:u.jsxs("div",{className:"site-bar-in",children:[u.jsxs("a",{href:nr,className:"site-brand",children:[u.jsx("img",{src:zm,alt:"",width:28,height:28}),u.jsx("span",{children:"Agent Hatchers"})]}),u.jsxs("nav",{className:"site-links","aria-label":"Agent Hatchers",children:[u.jsx("a",{href:nr,className:"site-link site-wide",children:"Website"}),u.jsx("a",{href:`${nr}/pricing.html`,className:"site-link site-wide",children:"Pricing"}),u.jsx("button",{type:"button",className:"site-icon",onClick:l,"aria-label":i?"Use the light theme":"Use the dark theme",children:i?u.jsx(Mm,{"aria-hidden":"true"}):u.jsx(Em,{"aria-hidden":"true"})}),u.jsx("a",{href:Ui,className:"site-cta",children:"Sign in"})]})]})}),u.jsx("main",{id:"learn-main",className:"site-main",children:s}),u.jsxs("footer",{className:"site-foot",children:[u.jsx("span",{children:"© Agent Hatchers Pty Ltd"}),u.jsx("a",{href:`${nr}/privacy-policy.html`,children:"Privacy"}),u.jsx("a",{href:`${nr}/terms-of-service.html`,children:"Terms"}),u.jsx("a",{href:`${nr}/providers.html`,children:"Providers"}),u.jsx("a",{href:"mailto:support@agenthatchers.com",children:"support@agenthatchers.com"})]})]})}function Ym({to:s,children:i}){return u.jsx("a",{href:`${Ui}${s}`,target:"_blank",rel:"noreferrer",title:"Opens in the dashboard, after sign-in",className:"learn-link",children:i})}const Vm=`---
title: Roles and access
summary: Who can do what on your team, and how private chats stay private.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

## Who can change things

There are two levels, **use** and **manage**.

| | Use | Manage |
| --- | --- | --- |
| Means | Ask an agent for work and read the result | Change the agent itself |
| Covers | Chat | Personality, skills, Knowledge, schedules, apps, model, who may use it |
| Who | Every teammate who may use that agent | The [[owner-side\\|Owner side]]: Owner, Engineers, Managers |

The screen dims controls a person may not use and says why. The dashboard's server refuses the same requests.

:::key Commands in a teammate's chat
A command that needs an OK is never run from a teammate's chat. Only the Owner side sees the approval card; for anyone else the agent refuses the command at once and says so.
:::

## Who can see what

| Thing | Who sees it |
| --- | --- |
| Your chats in the dashboard | Only you, in the dashboard |
| What an agent remembers from your dashboard chats | Only you, in the dashboard |
| What an agent remembers from Slack, Teams or another chat app | Everyone who talks to it there shares one memory; the account owner sees it too |
| An agent's skills and Knowledge | Everyone on the team can read them. Their settings tabs are the Owner side's |
| An agent's personality and rules, and the list of who may use it | The Owner side |
| Runs of a recurring job | The person who set it up. Runs of jobs set up in a Slack or Teams channel show to the account owner |
| Chats that start in a Slack or Teams channel | The account owner |
| Usage for the month | The Owner side |

The dashboard gives the Owner, an Engineer or a Manager no way to open a teammate's dashboard chats. Named support staff can see them when supporting your box: see [Support access](learn:support-access).

## Splitting access: use more agents

Everyone who may use an agent gets the same agent: the same Knowledge, the same connected apps. There are no "levels" inside one agent, because an AI asked to hide things from some people is easy to trick. So the unit of access is the agent:

:::steps
1. Make an agent for the sensitive work, for example "Payroll".
2. Connect the sensitive app to that agent only.
3. Under **Permissions**, switch off everyone who should not use it. If a teammate is not listed, ask us to add them. The limit covers chats with that agent, not work it leaves under **Needs you**.
4. On its **Teammates** tab, switch on **Restricted agent**, so it never hands work to, or takes work from, other agents.
:::

:::walkthrough choose-who-uses-agent
:::

## Signing in

Sign in with email and password, or with Google or Microsoft. **Two-Factor Authentication (2FA)** adds a code from an authenticator app: with a password sign-in, turn it on under **Settings** → **Account**. If you sign in with Google or Microsoft, turn on two-step sign-in in that account instead. We recommend it for everyone on the Owner side.

`,qm=`---
title: AI and your data
summary: What is sent to an AI model, where it goes, and what it is not used for.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

## What is sent

To answer, a model has to read the request, which can contain:

- your message and the recent conversation;
- the agent's instructions and the skill it is following;
- parts of documents or Knowledge that the question needs;
- results from tools, such as an email the agent has read.

## What is not sent

- Files the agent did not open for this task.
- Other people's dashboard chats, or what the agent remembers from them.
- Anything from another company's box.

## The path

:::diagram request-flow
Tools run on your box or in the app you connected.
:::

1. Your box builds the request, **in Sydney, Australia**.
2. OpenRouter routes it, **outside Australia**.
3. The model provider (Google or OpenAI by default) reads and answers, **outside Australia**.
4. The answer comes back and is saved **on your box**.

:::key Hosting in Australia is not processing in Australia
Your box and storage are in Sydney. AI model processing happens outside Australia. If your company has rules on where data may be processed, talk to us before sending that data to an agent.
:::

## Training

**Agent Hatchers does not use your data to train AI models.** We set up OpenRouter so that model providers that train on customer data are not used. This covers the main model, the backup model, and side work such as summaries and chat titles: all of it goes through OpenRouter on your box's own key. One exception: an agent's profile picture is drawn on your box when it can be; otherwise our dashboard draws it through our own OpenRouter account, from the picture's description and any reference pictures you add.

What your agents learn, in skills, Knowledge and memory, stays on your box, for your company only. That is not retraining: the model itself does not change.

## Retention

Retention is separate from training. OpenRouter and the model providers handle requests under their own published policies, which can include short-term logging and legally required retention. We do not promise that providers keep nothing. Their policies are in [References](learn:references).

:::tip A simple rule
Use an agent for business work, not for secrets only a few people should ever see. Passwords and keys never belong in a chat.
:::
`,Km="",Qm=`---
title: The app catalog
summary: The kinds of apps you can connect today, and what to do when one is missing.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

The catalog is on the **Apps** page: click **Connect apps** at the foot of the sidebar (it reads **Apps** when the sidebar is collapsed). That page is the live list. This one shows its shape.

## Comes with your box

| App | What an agent can do |
| --- | --- |
| Google Workspace | Read and search Gmail, Calendar, Drive, Sheets, Docs and Contacts. Read-only for now: no sending, no drafts. |
| Microsoft Teams | Coming soon. See [Slack and Teams](learn:slack-and-teams). |

## By category

Examples from the catalog when this page was checked. Apps we cannot connect yet are grouped under **Not available yet**: you can still press **Request this**.

- **Communication:** Outlook (Microsoft 365), SendGrid
- **CRM & Sales:** HubSpot, Klaviyo
- **Project Management:** Linear, Jira, Asana, Monday.com
- **Productivity:** Notion, Calendly, Airtable, Confluence
- **Support:** Intercom
- **E-Commerce:** Shopify, Xero, Stripe
- **Data & Analytics:** Google Analytics, Mixpanel, Amplitude
- **Development:** GitHub, GitLab, Sentry, Cloudflare, Neon (hosted Postgres)
- **Website & Design:** Webflow
- **Automation:** Zapier, Make.com

Zapier and Make.com each connect to thousands of apps. If yours is in their catalog but not ours, an agent can often reach it that way.

For Outlook's **Can send** and **Drafts only** modes, see [Connect an app](learn:connect-an-app).

## When your app is not there

:::steps
1. Click **Request an app** at the top of the Apps page, or **Request this** on its card.
2. We check how it can be connected and whether that is safe.
3. We tell you the result. If it can be added, we add it to your box.
:::

We do not promise an app before checking it. If it matters for your decision to buy, ask us first.
`,Gm=`---
title: Approvals
summary: How your agent asks before it acts, and how you answer.
level: Everyday
updated: 2026-12-18
editions: public customer staff
---

An [[approval]] is a stop: the agent prepares the work, then waits for a person. There are two kinds: work the agent made and wants to send or finish, which anyone on the team can answer, and a command it wants to run, which only the [[owner-side|Owner side]] can approve.

:::walkthrough approve-work
:::

Work that waits for you is on **Home**, under **Needs you**: **Approve**, or **Ask for changes**. Step by step: [Approving your agent's work](learn:guides/approvals).

On the review page, **Approve all** accepts everything listed.

## Command approvals in a chat

An agent sometimes runs a command on its own computer, for example to install a tool. If the command needs an OK, a card appears above the message box: "Your agent wants to run a command on its computer". Choose **Approve** (this one command) or **Deny**.

In the chat of anyone outside the Owner side, the agent refuses the command at once and says so.

Some actions are refused, or always stop for a person, whatever a skill says. See [Built-in safeguards](learn:safeguards).

## Decide what should need approval

You set this in plain words, in a skill or in the agent's personality: "Never send an email to a customer without my approval."

- **Usually fine without asking**: reading, searching, summarising, drafting, internal reports.
- **Ask first**: sending anything outside the company, changing or deleting records, anything involving money.
`,Xm=`---
title: Architecture
summary: Every part of the service on one map, and what each part does.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

:::diagram big-picture
People at the top, our systems in the middle, outside services at the bottom.
:::

## The parts

| Part | What it is | What it does |
| --- | --- | --- |
| Dashboard server | Run by us | The only part that accepts connections from the internet. Serves the screens, checks sign-in, passes chat and settings to the right box. |
| Your box | One virtual machine per company | Runs the engine and every agent. Holds agents' files, memory, schedules and chat history. |
| Private network | Tailscale | Carries traffic between the dashboard server and boxes. |
| File storage | Two Google Cloud Storage buckets per box | Private files, and public profile pictures. |
| AI router | OpenRouter | Passes a model request from the box to the chosen model. |
| AI models | Google and OpenAI by default | Read the request and write the answer. |
| Your apps | Mail, calendar, CRM and others | Where agents do the work, with the accounts you connected. |
| Set-up system | Automated, run by us | Builds a box after sign-up and keeps it up to date. |

## Who opens each connection

The side that *opens* a connection must be allowed out; the other side must accept it.

| From | To | Why |
| --- | --- | --- |
| Your browser | Dashboard server | Everything you do. HTTPS. |
| Dashboard server | Your box | Chat and settings, over the private network |
| Named support staff | Your box | Support and maintenance, over the private network |
| Set-up system | Your box | Building and updating it, over the private network |
| Your box | AI router | Model requests |
| Your box | File storage | Saving and reading files |
| Your box | Your apps | Tool calls, with the sign-in you connected. Outlook calls pass through a helper on our dashboard server |
| Your box | The web | Searches and pages an agent opens |
| Your box | Our update source | Nightly updates. The box fetches them itself. |

Nothing in that list is "internet → your box".

## Design choices, and why

:::steps
1. **One box per company.** Each company's agents and data are on a separate machine; the shared dashboard decides which box a signed-in person reaches. See [Your own box](learn:your-own-box).
2. **One way in.** Only the dashboard accepts connections from the internet; boxes accept none. Two things are served from storage instead: profile pictures, from a public bucket, and a file an agent shares by [signed link](learn:storage).
3. **Nothing on the internet connects in to a box.** A box opens its own connections out. See [The private network](learn:private-network).
4. **A router between agents and models.** The model can change without changing the agents. See [OpenRouter and model choice](learn:openrouter-and-models).
5. **An open-source engine, changed as little as possible.** Our features live in the dashboard, in skills and in plugins, so the engine can keep taking new versions.
6. **Everything an agent is, is a file.** Personality, skills, Knowledge and schedules are plain files on the box: easy to back up, inspect and hand over.
:::
`,Zm=`---
title: Backups and deletion
summary: How your box is backed up, and exactly what happens to your data when you leave.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

## Backups

| | |
| --- | --- |
| What is backed up | The whole box: agents, settings, memory, chat history, working files |
| What is not in it | Files in your storage buckets: your library, files agents made, chat attachments, profile pictures. They live in cloud storage, not on the box's disk |
| How often | Daily, automatically |
| How long they are kept | Up to 14 days, on the hosting provider's rotation |
| Restore | On request, from an available backup, on a best-effort basis |

"Best effort" means we will try, from the most suitable backup, without a promised time. A stricter backup or recovery arrangement is quoted separately.

:::tip A backup is for disasters
A backup restores the whole box to a past day. It is not an undo button for one file. To get one thing back, ask the agent or support first.
:::

## When your plan ends

:::steps
1. **The paid period ends.** Your agents stop running.
2. **For 14 days** you can ask for a handover: email [support@agenthatchers.com](mailto:support@agenthatchers.com). We agree with you what is handed over and in what form.
3. **After the 14 days** the box and both storage buckets are deleted, unless we have agreed with you to hold deletion while a handover is finished.
4. **Provider copies fade out.** Recovery images of a deleted box may remain with the hosting provider for up to 21 days. Deleted storage may stay recoverable for the provider's short soft-delete period.
:::

## What a handover includes

| Included | Not included |
| --- | --- |
| Your files that can be exported | Our own service code |
| Conversation records | Service passwords, keys and secrets |
| Your agents' settings, skills and Knowledge | |

Support arranges a handover. It is not a download button.

## What deletion does not reach

- **Copies already sent elsewhere.** An email an agent sent, or a file it posted in another app, stays there under that app's rules.
- **AI providers.** What they keep follows their own policies. See [AI and your data](learn:ai-and-your-data).
- **Billing records.** Invoices and account records may be kept where the law requires.
- **Your sign-in.** It stays until you delete it under **Settings** → **Account**. Deleting a sign-in removes the person, not the company's box.
`,Jm=`---
title: Connect an app
summary: Give an agent access to the software you already use.
level: Everyday
updated: 2026-12-18
editions: public customer staff
---

Out of the box, an agent can read, write, search the web and work with files. To work in *your* software, such as your mailbox, calendar or CRM, you connect an [[app]].

:::walkthrough connect-app
:::

Step by step: [Connecting other apps](learn:guides/connecting-other-apps).

On the Apps page, only the [[owner-side|Owner side]] can connect or disconnect an app.

A connected app moves to **Connected**. To remove it later, click **Manage**, then **Disconnect**.

## Three things to understand first

:::key An app is connected to an agent, not to a person
Anyone who may use that agent can ask it to act with that account, including reading a connected mailbox. To keep a personal account private, connect it to an agent only you can use, or connect a shared team account instead.
:::

- **You stay in control of the sign-in.** You sign in on the app's own page, or paste a key you made in that app. Disconnecting in the dashboard, or removing access inside the app itself, cuts the agent off.
- **The app decides what is allowed.** An agent can do only what the account you connected can do. Connect an account with the access the job needs, not more.

## Email: drafts first

A new Outlook connection starts on **Drafts only**: the agent writes the email and leaves it in Drafts for you to send. Once you trust it, the Owner side switches it to **Can send** on the agent's **Integrations** tab, under Outlook's name. A connection you already had keeps its mode. Gmail is read-only for now, so there is nothing to switch.

## The app I need is not listed

Click **Request an app** at the top of the Apps page, or **Request this** on a card under **Not available yet**. We check whether it can be connected safely and tell you. For databases and your own systems, see [Databases and custom systems](learn:databases-and-custom-systems).

Next: [How connections work](learn:how-connections-work).
`,eg=`---
title: Create an agent
summary: Add a new AI teammate in two minutes.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

Every team starts with its own agent and Hatchy, the help agent. Your plan sets how many more you can add.

:::walkthrough create-agent
:::

Step by step: [Your agents and how many you can have](learn:guides/agents-and-limits).

Only the [[owner-side|Owner side]] can add agents.

Then [teach it a skill](learn:teach-a-skill), [give it knowledge](learn:knowledge-and-memory), [connect its apps](learn:connect-an-app) and [choose who can use it](learn:team-and-roles).

## Write a good job line

The line under **What will it do?** becomes the start of the agent's [[personality]]. Say *who it helps*, *with what*, and *where the work lands*. Instead of "Helps with sales", write "Finds new leads in our CRM each morning and drafts a first email for me to approve."

## Or start from a ready-made agent

The **Marketplace** (account menu) has ready-made agents for common jobs and particular industries. Click one, then **Install**. Each install uses one of your agent places.

## How many agents can I have?

With the sidebar expanded, its **Agents** heading shows a count against your limit. At the limit, **New agent** lets you ask for more.
`,tg=`---
title: A tour of the dashboard
summary: What is on each screen, and where to find things.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

## The sidebar

The narrow bar on the left is on every page.

| From the top | What it does |
| --- | --- |
| **Search** | Find a chat, a message or a page. Shortcut: ⌘K (Ctrl K on Windows). |
| **Home** | Ask, approve, see what is going on. |
| **New chat** | A new chat with the agent you last used. |
| Agent faces | One per agent: click to chat. Hatchy is the help agent. |
| **New agent** | [Create an agent](learn:create-an-agent). |
| **Connect apps** (**Apps** when collapsed) | [Connect an app](learn:connect-an-app). |
| Your name | The account menu: your team, Settings and Help. The Owner side also sees **Marketplace**. |

## Home

:::steps
1. **The ask box.** What you type goes to your agent as a new chat.
2. **Needs you.** Only when an agent is waiting for your OK. See [Approvals](learn:approvals).
3. **Getting started.** A checklist for a new team.
4. **Recent chats** and **Recurring jobs.** Pick up where you left off, or switch a scheduled job on.
5. **This week.** A short briefing on what your agents did, and a count of conversations.
:::

## A chat

Open an agent and type in the message box. Under it you choose the model strength: **Everyday tasks** or **Complex tasks** (see [How AI models work](learn:how-ai-models-work)). You can attach files, stop a reply, and queue another message while the agent works.

The dashboard shows each person only their own dashboard chats. See [Roles and access](learn:access-and-roles).

## Agent settings

The gear in a chat's top bar opens the agent's settings. Only the [[owner-side|Owner side]] sees it. Its tabs include **Skills** ([Teach a skill](learn:teach-a-skill)), **Knowledge** ([Knowledge and memory](learn:knowledge-and-memory)), **Schedules** ([Recurring jobs](learn:recurring-jobs)), **Integrations** (its apps) and **Tools** (built-in abilities, such as searching the web, that you can turn off for that agent).

## Settings

Open **Settings** from the account menu: **Account** (profile; password and two-factor authentication if you sign in with a password; for the payer, the plan), **Apps**, **Notifications** and, for the Owner side only, **Usage**, **Permissions** (who may use each agent) and **Branding** (the agent's name and look).

:::tip Lost? Ask Hatchy
Click **Hatchy** in the sidebar (labelled **Help** when the sidebar is narrow) and ask "where do I change my agent's picture?". Hatchy answers from the [How-to guides](learn:guides).
:::
`,ng="",rg=`---
title: Databases and custom systems
summary: How agents reach your own data, your own APIs and anything not in the catalog.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

## Four ways in, simplest first

- **Files.** Export a spreadsheet, a CSV or a PDF and upload it to Knowledge. Minutes.
- **An app in the catalog.** For data in a product we already connect: switch it on. Minutes.
- **An automation tool.** If Zapier or Make.com reaches your system, build one small flow there. Hours.
- **A custom connection.** For your own database or private API: we set it up with you. Days.

## Databases

- **In the catalog today:** Neon (hosted Postgres) and Airtable.
- **Any other database** (Postgres hosted elsewhere, MySQL, SQL Server, a data warehouse): ask us. Connectors exist for many, but we check each one before adding it to a box.

:::key Connect with a read-only account
For reporting and look-ups, give the agent a database user that can only read, and only the tables it needs. Then no instruction, mistaken or malicious, can change your data.
:::

## Your own API or internal system

If your system has an [[api|API]], it can be turned into tools for an agent: we describe each action, connect it to one agent, and test it with you. Your engineers can also build an [[mcp|MCP]] connector and hand it to us. Custom connectors are installed by our team, not from the customer screens: start with **Request an app**.

## A database inside your network

Your box accepts no connections from the internet; it reaches your systems by calling out. A database inside your office network is not reachable from it by default. Do not open it to the internet for this: there are safe patterns, such as a small relay that you run and control. Talk to us before changing any firewall.

## Limits

- If a system has no API and no export, an agent cannot reach it reliably.
- A custom connection is real work. We scope it with you before promising a date.
- Every connection is something to keep secure.
`,og=`---
title: Common questions
summary: Short answers to what people ask most, with a link to the full page.
level: Basics
updated: 2026-12-18
editions: public customer staff
---

## The basics

**Q:** Is an agent the same as a chatbot?
**A:** No. An agent also acts: it uses your apps, follows your skills, remembers, and can work on a schedule. See [Key ideas](learn:key-ideas).

## AI

**Q:** Which AI model do our agents use?
**A:** By default a Google Gemini model (**Complex tasks**) and a smaller OpenAI model (**Everyday tasks**, also the backup), through OpenRouter. See [OpenRouter and model choice](learn:openrouter-and-models).

**Q:** Is our data used to train AI?
**A:** No. We do not train on it, and we set up OpenRouter so that providers that train on customer data are not used. See [AI and your data](learn:ai-and-your-data).


**Q:** Can an agent be wrong?
**A:** Yes. Models write what is likely, which is not always what is true. Use skills for consistency and approvals for anything that matters.

## Security

**Q:** Where is our data?
**A:** Your agents' work is on your box and its storage buckets, in Sydney, Australia. Sign-in accounts are on our dashboard server. See [Data map](learn:data-map).

**Q:** Does anything leave Australia?
**A:** Yes. AI requests are processed outside Australia, and web searches, pages an agent opens and apps you connect receive what is sent to them. More: [Security at a glance](learn:security-overview).

**Q:** Can other customers see our data?
**A:** No. Each company has its own server, storage and AI key. See [Your own box](learn:your-own-box).

**Q:** Can the Owner read my chats?
**A:** The dashboard gives the Owner no way to open them. Each person's dashboard chats, and what the agent remembers from them, are theirs. Chats that start in a Slack or Teams channel belong to the account owner. See [Roles and access](learn:access-and-roles).

**Q:** Can Agent Hatchers staff see our data?
**A:** A short list of named support staff can, to support your box, and each connection is logged. See [Support access](learn:support-access).

**Q:** Is this certified (for example ISO 27001 or SOC 2)?
**A:** These pages describe how the service is built; they are not a certification. If you need specific assurances, ask us.

## Connections

**Q:** Can an agent query our database?
**A:** Yes, through a connection, ideally with a read-only account. See [Databases and custom systems](learn:databases-and-custom-systems).

**Q:** Can we use it in Slack or Microsoft Teams?
**A:** Coming soon for customers. See [Slack and Teams](learn:slack-and-teams).

**Q:** Can an agent send email by itself?
**A:** With Gmail, no: it is read-only for now. With Outlook, only once the Owner side switches it to **Can send**: a new connection starts on **Drafts only**, and one you already had keeps its mode. See [Connect an app](learn:connect-an-app).

## Plan and practical

**Q:** Can we run this on our own hardware?
**A:** A self-hosted plan is offered on request. Ask us.

**Q:** What happens to our data if we cancel?
**A:** Agents stop, you have 14 days to ask for a handover, then the box and storage are deleted. See [Backups and deletion](learn:backups-and-deletion).

**Q:** How do I get help?
**A:** Ask Hatchy, the help agent in the sidebar under your own agents: it explains, it does not do your work. Or email us: account menu → **Help** → **Email support**.
`,ag=`---
title: Glossary
summary: Every term used in these pages, in plain words.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

Words that are underlined anywhere in Learn link here. Each entry ends with the page that explains it properly.
`,sg="",ig="",lg=`---
title: How AI models work
summary: What the "brain" of an agent is, in plain words, and what it is not.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

An [[ai-model|AI model]] is a program trained on a very large amount of text. Given some text, it predicts what comes next. Done very well, that is enough to answer questions, write, summarise, plan and choose a tool.

## Five ideas that explain most of what you see

:::steps
1. **A model reads and writes text. That is all.** It cannot open your inbox or click a button: the engine does that. See [What is Hermes?](learn:what-is-hermes)
2. **It only knows what is in front of it.** Each request carries your message, the agent's instructions, the relevant skill and recent conversation: the [[context]].
3. **It has no memory of its own.** The engine saves notes and puts them back into the next request.
4. **It works in tokens.** A [[token]] is a piece of a word. Usage counts tokens read and written, so long documents and long chats cost more.
5. **It can be wrong.** It writes what is likely, which is usually, not always, what is true. Important work gets checked: by a tool, a skill's rules, or you.
:::

Inside an agent, the engine adds what a model alone lacks: your skills and Knowledge, memory, tools that act in your apps, and recurring jobs.

:::diagram model-routing
One request: agent, router, model, and back.
:::

## Choosing a strength

In a chat you pick one of two strengths under the message box.

- **Everyday tasks:** routine questions, short drafts, look-ups. Faster, and uses less AI.
- **Complex tasks:** long documents, analysis, multi-step work. Slower, and uses more AI.

For the model behind each, see [OpenRouter and model choice](learn:openrouter-and-models).

## Why answers differ from one day to the next

A model writes a new answer each time, so wording varies. For the same shape every time, such as a weekly report with fixed headings, say so in a [skill](learn:teach-a-skill).
`,ug=`---
title: How connections work
summary: What happens underneath when an agent uses one of your apps.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

An agent reaches other systems through [[tool|tools]]: single actions such as "search mail" or "run this query". The model chooses a tool; the [[engine]] runs it.

:::diagram connections
An agent reaches a cloud app, a database or your own system through a connector.
:::

## Three kinds of connection

- **Built-in tools** come with every agent: web search, files, running code, browsing a page.
- **[Apps from the catalog](learn:app-catalog)** are ready-made connections you switch on: email, calendar, CRM, project boards, accounting.
- **[Custom connections](learn:databases-and-custom-systems)** are made for a system of your own: an internal database, a private API.

Most apps connect through [[mcp|MCP]]: an app that publishes an MCP server can be connected without special code.

## What happens when an agent uses an app

:::steps
1. You ask: "What did Dana say about the invoice?"
2. The model asks for a mail search.
3. The engine runs the tool: your box calls the app with the sign-in you connected.
4. The app returns only what that account may see.
5. The model reads the result and writes your answer.
:::

## Where the sign-in is kept

When you sign in, the app gives back a token, a limited pass for that account, kept for that agent only. An app you connect with an API key is different: the key is saved once for your box, then copied to each agent you connect it to. Neither is shown on screen.

## Who controls what

Your Owner side chooses which apps connect to which agent. **Disconnect** in the dashboard, or revoking access in the app, cuts it off. See [Connect an app](learn:connect-an-app) for the steps and mail modes, and [Approvals](learn:approvals) for an OK before a risky action.

:::warning An agent acts with the account's full reach
If the connected account can delete records, so can the agent. Connect an account with the access the job needs and no more. Many apps let you create a limited account for this.
:::
`,cg="",dg=`---
title: Key ideas
summary: The words used everywhere in these pages, each in one line.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

You need about ten words, and no technical background.

:::diagram layers
From what you see (the dashboard) down to what runs underneath (the model).
:::

## The words

| Word | In one line |
| --- | --- |
| [[dashboard\\|Dashboard]] | The website you sign in to. |
| [[agent\\|Agent]] | An AI teammate with a name, a job, skills and apps. |
| [[box\\|Box]] | Your company's own server, where your agents live. |
| [[ai-model\\|AI model]] | The part that reads and writes language. |
| [[skill\\|Skill]] | A written "how we do this" that an agent follows. |
| [[knowledge\\|Knowledge]] | Files and notes about your company. |
| [[memory\\|Memory]] | What an agent has learned about one person. |
| [[app\\|App]] | A connection to software you already use. |
| [[recurring-job\\|Recurring job]] | Work that runs on a schedule. |
| [[approval\\|Approval]] | A stop where the agent waits for a person to say yes. |
| [[owner-side\\|Owner side]] | The Owner, Engineers and Managers. Only they get an agent's settings. |
| [[hatchy\\|Hatchy]] | The help agent on every box. |

Every underlined word opens its line in the [glossary](learn:glossary).

## How they fit together

:::diagram agent-anatomy
One agent and its parts.
:::

You control five things about an agent:

:::steps
1. **Who it is.** Name, picture and [[personality]].
2. **What it knows.** Its skills and its Knowledge.
3. **What it may use.** Its built-in tools, and the apps you connected.
4. **When it runs.** In a chat, or by itself as a recurring job.
5. **Who may use it.** Everyone on your team, or only the people you choose.
:::

Give each agent one clear job: it is easier to trust, and to check, than one agent with access to everything.
`,hg=`---
title: Knowledge and memory
summary: What your agent knows about your company, and what it remembers about you.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

An AI model knows nothing about your company. Two things close that gap. *How* to do a task is a third: a [skill](learn:teach-a-skill).

| | Knowledge | Memory |
| --- | --- | --- |
| What it holds | Files and notes about your company, such as a price list | What the agent learned about one person |
| Who adds it | The Owner side | The agent, as you work together |
| Who it is for | Everyone who uses that agent | Only that person, in dashboard chats |

## Add Knowledge

:::walkthrough add-knowledge
:::

In a chat: the gear → **Skills and settings** → **Knowledge** → **Add Context** (it reads **Add** once the agent has files). Step by step: [Agent settings: skills, Knowledge and schedules](learn:guides/agent-settings).

Files can be text, Markdown, CSV, JSON or PDF. The agent looks things up when a question needs them, not on every message. Remove what is no longer true.

:::warning Keep secrets out of Knowledge
Do not upload passwords, API keys or card numbers. [Connect the app](learn:connect-an-app) instead: the sign-in is then stored as a connection, not as text the agent reads.
:::

## What an agent remembers

On a computer, open the account menu at the bottom left, point at your agent and choose **What [agent] remembers**. On a phone it is under **⋯** beside your agent on Home. It shows two read-only lists, **About you** and **Notes**. To correct or remove something, tell your agent in a chat.

What an agent learned about you in dashboard chats is not shown to your teammates, or to the Owner. See [Roles and access](learn:access-and-roles).

Both are stored on [your box](learn:your-own-box). Training and retention: [AI and your data](learn:ai-and-your-data).
`,pg="",fg=`---
title: What open source means
summary: Software whose code anyone can read. Why that matters for trust.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

**Open source** software has its source code published. Anyone may read it, run it and, depending on the licence, change it.

## Why it matters for AI agents

- **Inspectable.** The engine we build on is public: how it runs tools, what it stores and when it asks for approval can be read by anyone. We run our own copy with some changes for our setup.
- **Widely reviewed.** Many people use and test the same engine, so problems are found and fixed openly.
- **Yours to keep going.** If a supplier disappears, open-source software does not disappear with it.

## What is open here, and what is not

| Part | Open source? |
| --- | --- |
| The agent engine ([Hermes Agent](learn:what-is-hermes)) | Yes, MIT licence |
| The private network's core (WireGuard, used by Tailscale) | Yes |
| Your box's operating system (Linux) | Yes |
| Our dashboard, box set-up and ready-made agents | Not published. Our own work, built on open-source parts |
| The AI models | No, services we call |

Open source does not mean public data: your box, files and chats are private to your company. See [Security at a glance](learn:security-overview).

## What "MIT licence" means

Anyone may use, copy and change the software, including in a paid product, as long as the copyright notice stays with it. So we can build a service on the engine, and you could run the same engine yourself.
`,mg=`---
title: OpenRouter and model choice
summary: How your agents reach AI models, and why the model can change without changing your agents.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

Your agents do not talk to one AI company directly: requests go through **[[openrouter|OpenRouter]]**.

:::diagram model-routing
One request: your box, OpenRouter, the model, and back.
:::

## What OpenRouter is

- **One connection, many models.** Google, OpenAI and others are reached the same way, so we can move when a better model appears.
- **A backup route.** If the main model is unavailable, a [[backup-model|backup model]] answers.
- **Its own key and monthly limit for each box.** See [AI usage and limits](learn:ai-usage-and-limits).

## Which models your agents use

New boxes use a **Google Gemini model** as the main model and a smaller **OpenAI model** as the backup. In a chat you pick between them by strength:

- **Complex tasks** is the main model.
- **Everyday tasks** is the smaller one. It also answers when the main model is unavailable, and it is the model a box moves to near its monthly limit.

Your pick applies to that chat, and your next new chat starts on it. Recurring jobs use the agent's own model. Exact versions are not printed here: they change as providers release new ones.

:::walkthrough switch-model
:::

## How a model gets onto the list

:::steps
1. **It must handle tools.** A model that does not reliably ask for the right tool is not offered.
2. **It must have acceptable data terms.** We check where a provider processes data and whether it trains on it. See [AI and your data](learn:ai-and-your-data).
3. **It must fit the limit.** A model that would use a month's limit in a few days is not a default.
:::

## Can we use our own AI key, or a different model?

Yes, by arrangement. Our team connects model accounts, so a mistyped or over-used key cannot stop your agents. Ask through the account menu: **Help** → **Email support**.

`,gg=`---
title: The private network (Tailscale)
summary: Why your box has no door on the internet, and how it is reached instead.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

Most servers on the internet have a door that anyone can knock on, and attackers knock on every such door, all day. Your box keeps every such door shut.

:::diagram private-network
The only way in is the private network. The internet side is closed.
:::

## Two layers

:::steps
1. **A firewall that refuses everything from the internet.** A [[firewall]] decides which connections a server accepts. Your box's accepts none from the internet. The box may connect *out* (to the AI router, to your apps); nothing on the internet may connect *in*.
2. **A private network for the few things that must reach it.** The dashboard server, our set-up system and named support staff reach the box over a private, encrypted network.
:::

## What Tailscale is

**[[tailscale|Tailscale]]** builds a private network between chosen devices, wherever they are.

| Idea | Plain meaning |
| --- | --- |
| Device identity | A device joins only with a pass we issue or a sign-in we allow. Each has its own identity. |
| Encrypted tunnels | Traffic between two devices is encrypted end to end, using WireGuard, an open-source protocol. |
| Access rules | Being on the network is not enough. Written rules say which device may reach which. |

## Who can reach your box

| Who | How |
| --- | --- |
| Your team | Through the dashboard, after signing in. Your browser never connects to the box directly. |
| The dashboard server | Over the private network, to pass chat and settings |
| Named support staff | Over the private network. See [Support access](learn:support-access). |
| Our set-up system | Over the private network, to build and update a box |
| Anyone else on the internet | Nobody. There is no public door. |

## Microsoft Teams, when it opens

Teams delivers messages by calling a public web address. They will arrive at our dashboard server, which passes them to your box over the private network. The box is still not exposed, and it checks that each message really comes from Microsoft.

## What this does and does not protect

:::note Be precise about it
The private network protects the *way in* to your box. It does not encrypt files stored on the box, and it does not cover connections your box makes *out* to AI providers or your apps. Nor does it cover our own accounts with the hosting and storage providers, which manage the server and the buckets themselves, as with any cloud service. For those, see [Storage](learn:storage) and [AI and your data](learn:ai-and-your-data).
:::
`,yg=`---
title: Recurring jobs
summary: Work your agent does on a schedule, without being asked.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

A [[recurring-job|recurring job]] is a task with a timer: "every weekday at 7:30, send me a briefing".

:::walkthrough recurring-job
:::

Ready-made jobs are on **Home**, under **Recurring jobs**: **Turn on**, then **Change** the time. Step by step: [Recurring jobs](learn:guides/recurring-jobs).

## Make your own

In the agent's settings, open **Schedules** and click **Add schedule**. Or ask in a chat: "Every Friday at 4pm, list the invoices still unpaid and send me the total."

## Good first jobs

- **Morning briefing**: today's meetings, mail that needs a reply, anything overdue.
- **Weekly review**: what was done, is stuck and is next.
- **Bills & renewals reminder**: what is due soon.

## Things to know

- **Jobs use AI.** Each run counts toward the month's [AI limit](learn:ai-usage-and-limits).
- **Jobs can wait for you.** If a job would send something outside the company, have it prepare a draft and ask for [approval](learn:approvals).
- **The schedule controls are the Owner side's.** You see and change only the jobs you set up.
`,vg=`---
title: References
summary: Official documentation for the technologies underneath.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

These public sources explain the technologies this service is built on. They describe those products in general; they are not a statement about, or a certification of, our own setup.

## The agent engine

- [Hermes Agent documentation](https://hermes-agent.nousresearch.com/docs/)
- [Hermes Agent: security model and approvals](https://hermes-agent.nousresearch.com/docs/user-guide/security)

## Hosting

- [Akamai: security](https://www.akamai.com/legal/security)
- [Akamai Cloud: the backup service](https://techdocs.akamai.com/cloud-computing/docs/backup-service)
- [Akamai Cloud: images and recovery images](https://techdocs.akamai.com/cloud-computing/docs/images)

## Private network

- [Tailscale: security](https://tailscale.com/security)
- [WireGuard: the protocol](https://www.wireguard.com/)

## Storage

- [Google Cloud Storage: default encryption](https://cloud.google.com/storage/docs/encryption/default-keys)
- [Google Cloud Storage: public access prevention](https://cloud.google.com/storage/docs/public-access-prevention)
- [Google Cloud Storage: soft delete](https://cloud.google.com/storage/docs/soft-delete)

## AI

- [OpenRouter: data collection](https://openrouter.ai/docs/guides/privacy/data-collection)
- [OpenRouter: provider logging](https://openrouter.ai/docs/guides/privacy/provider-logging)

## Connections

- [Model Context Protocol](https://modelcontextprotocol.io/)

## Our own pages

- [Security at a glance](learn:security-overview)
- [Data map](learn:data-map)
- [Glossary](learn:glossary)
`,wg="",kg=`---
title: Security at a glance
summary: Where your data is, who can reach it, and what protects it. One page.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

**Your company has its own server, it accepts nothing from the internet, and on the private network only our dashboard, our set-up system and a small named support group can reach it.**

:::diagram data-map
Where your data is kept, and where some of it is sent.
:::

## The seven protections

:::cards
- [Your own box](learn:your-own-box) One server per company. No other customer's data or agents are on it.
- [A private network](learn:private-network) No door open to the internet.
- [Separate storage](learn:storage) Buckets made for your box, in Sydney.
- [Roles and private chats](learn:access-and-roles) Agent settings are the Owner side's. The dashboard shows each person only their own dashboard chats, the Owner included.
- [Built-in safeguards](learn:safeguards) Approvals, blocked actions, secret masking, restricted agents.
- [Named support access](learn:support-access) A short list of named people. Connections are logged.
- [Backups and deletion](learn:backups-and-deletion) Daily backups, and a timetable for deletion when you leave.
:::

## Straight answers

| Question | Answer |
| --- | --- |
| Where is our data stored? | Your agents' work (chats, files, memory, skills) is on your box and its two storage buckets, in Sydney, Australia. Sign-in accounts, teams and roles are on our dashboard server. Payment details are with the payment provider. |
| Is it mixed with other customers' data? | No. Each company has its own server, storage, AI key and limit. What sits together is on our dashboard server: sign-in accounts, team settings, notifications and billing records. |
| Is our box reachable from the internet? | No. Its firewall refuses every connection from the internet. |
| Is our data used to train AI? | No. See [AI and your data](learn:ai-and-your-data). |
| Does data leave Australia? | Yes. AI requests are processed outside Australia. Web searches, pages an agent opens and apps you connect receive what is sent to them. Dictation uses your browser's speech service. A short note of a help question Hatchy could not answer, or of feedback you give it, goes to our team's support channel. Our payment and network providers, partly overseas, handle billing and connection details only, not your agents' work. |
| Can your staff see our data? | A small named support group can, when supporting your box. See [Support access](learn:support-access). |
| Is data encrypted? | In transit: between your browser, the dashboard and your box, yes. What your box sends to AI providers and your apps is protected by those services' own security, such as HTTPS. At rest, yes: the box's disk and the storage buckets are encrypted by their providers, with keys the providers manage. |
| What happens when we leave? | Agents stop, and you have 14 days to ask for a handover. Then the box and storage are deleted, unless we agreed to hold deletion for a handover. |

## What you are responsible for

We look after the box, the network and the software. Three things are yours:

:::steps
1. **Who is on your team.** Invite the right people, give the right [roles](learn:team-and-roles), remove people who leave.
2. **What you connect.** An agent acts with the reach of the account you connect. Give it only the access the job needs.
3. **How you sign in.** Use a strong password and turn on two-factor sign-in: under **Settings** → **Account** for a password sign-in, or in your Google or Microsoft account if you sign in with that.
:::

## What this is not

:::note Plain statement
These pages describe how the service is built and run. They are not a security certificate or the result of an independent penetration test. For specific assurances in a contract, ask us.
:::
`,xg=`---
title: Slack and Microsoft Teams
summary: Reaching your agent from the chat tools your team already uses.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

:::note Coming soon for customers
Today the dashboard is where your team reaches its agents. You cannot connect Slack or Microsoft Teams yet; when they open, our team sets them up with you. A box we have already connected keeps working.
:::

## How it will work

- An agent will be connected to a channel, where people can ask it for work.
- Managing the agent stays in the dashboard, with the Owner side.
- A [[restricted-agent|restricted agent]] belongs in a private channel only.
- **Microsoft Teams:** each company will get its own bot, installed by our team during set-up.
- **Slack:** our team will connect your whole workspace to your box, one agent per channel.

## One thing to know now

Chats that start in a Slack or Teams channel belong to the account owner, not to the person who typed. Do not use a shared channel for anything one person should keep private.

## Until then

Have recurring jobs deliver to **Here (Home)**, so results wait in the dashboard. Tell us if Slack or Teams matters to you.
`,Sg=`---
title: Storage (Google Cloud buckets)
summary: Where files are kept, how they are protected, and what "bucket" means.
level: Technical
updated: 2026-12-16
editions: public customer staff
---

Your agents make and receive files: reports, images, uploads. These live in **cloud storage**, separate from the box's own disk.

A [[bucket]] is a named container for files in a cloud storage service, like a locked storage unit with a list of who holds a key. Ours are in Google Cloud Storage, in the Sydney region.

:::diagram storage
Each box has two buckets with different jobs.
:::

## Your two buckets

| | Private bucket | Avatar bucket |
| --- | --- | --- |
| Holds | Files in your library, images and videos agents made, a copy of each chat attachment | Profile pictures only |
| Who can read | Your box's own storage account, and our Google Cloud account, which owns the bucket | Anyone, so pictures show before sign-in |
| Public access | Blocked at the bucket level | Allowed, on purpose |

The public bucket is never used for conversations, documents or logs.

## How the private bucket is protected

- **Its own account.** Your box's storage account reaches only your two buckets.
- **Public access prevention.** The bucket cannot be made public by mistake.
- **Encryption.** Google encrypts stored data by default, and files move over HTTPS.

## How a file reaches you

In the dashboard, a file is fetched through the dashboard and your box after you sign in. When an agent hands a file to a chat tool or an AI model, it uses a **signed link**: a web address that works for a limited time and for that one file.

:::warning Treat a file link like the file
Anyone who has a signed link can open the file until the link expires. Do not paste file links into public places.
:::

## Attachments in a chat

A file you attach to a chat is saved twice: a working copy on your box, cleared after about a day, and a copy in your private bucket. To have an agent work on it again after a day, attach it again, or add it to [Knowledge](learn:knowledge-and-memory).

## What is on the box's disk instead

Each agent's folder (skills, Knowledge, memory, schedules, chat history), working files and logs. That disk is encrypted by the hosting provider and backed up daily: see [Backups and deletion](learn:backups-and-deletion).

## Copies that leave storage

Once an agent sends a file elsewhere, such as an email attachment, that copy lives in the other system under its rules. Deleting the original here does not delete it there.
`,jg="",bg=`---
title: Teach a skill
summary: Write down how a task is done, once, and your agent follows it every time.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

A [[skill]] is a written "how we do this here". When a request matches, the agent opens the skill and follows it.

:::walkthrough teach-skill
:::

Step by step: [Agent settings: skills, Knowledge and schedules](learn:guides/agent-settings). The **Description** matters most: the agent decides from it *when* to use the skill.

On the Skills tab, only the [[owner-side|Owner side]] can add or change skills. Built-in skills are read-only.

## What makes a good skill

| Part | Example |
| --- | --- |
| When to use it | "When someone asks for a quote follow-up." |
| The steps | "Find quotes with no reply after 7 days. Draft a short, friendly nudge." |
| The rules | "Never offer a discount. Never send without approval." |
| An example | A real follow-up you were happy with. |

:::tip Let the agent write it
Do the task once in a chat, correcting as you go, then say: "Save what we did as a skill." **Edit with AI**, on the Skills tab, does the same.
:::

Facts about your company or about one person belong in [Knowledge and memory](learn:knowledge-and-memory), not in a skill.
`,_g=`---
title: Your team and roles
summary: Invite people, and choose who can change things.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

Your whole team signs in to the same dashboard and shares the same agents. A [[role]] decides what each person can do.

:::walkthrough invite-teammate
:::

To invite someone: account menu → **Invite your team**. An invite link works for 7 days. Step by step: [Team](learn:guides/team).

## The roles

Everyone can chat with agents and answer work that waits under **Needs you**. The dashboard keeps these controls for the Owner, Engineers and Managers (the [[owner-side|Owner side]]):

- add, change or delete agents;
- change skills, Knowledge, schedules and apps;
- invite and remove people;
- approve a command an agent wants to run.

Make someone an Engineer if they will set up agents with you; a Manager if your company has no engineer.

The other roles are **Team member**, **Marketing**, **Accountant** and **Customer support**. Controls they cannot use are shown dimmed, with the reason.

## Choose who can use an agent

By default every teammate can use every agent. To limit one, such as an agent connected to payroll, open **Settings** → **Permissions**, pick the agent and switch people off. If a teammate is not listed there, ask us to add them. The limit covers chats with that agent: work it leaves for approval still shows under **Needs you** for the whole team.

For an agent that must stay apart, open its settings, go to the **Teammates** tab and switch on **Restricted agent**. A [[restricted-agent|restricted agent]] never hands work to other agents and never takes work from them.

## What stays private

Each person's dashboard chats, and what the agent remembers from them, are theirs: the dashboard does not show them to the Owner, Engineers or Managers. Chats that start in a Slack or Teams channel belong to the account owner. See [Roles and access](learn:access-and-roles).
`,Cg="",Eg=`---
title: What is Agent Hatchers?
summary: AI agents that work for your company, on a server that is only yours.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

Agent Hatchers gives your company its own **AI agents**: software teammates you talk to in plain language, which then do real work with your apps.

:::diagram big-picture
You use the dashboard; your agents run on your company's own box.
:::

## The four parts

:::cards
- [Your agents](learn:key-ideas) Each has a name, a job, skills and the apps it may use.
- [Your box](learn:your-own-box) A private server for your company only.
- [The dashboard](learn:dashboard-tour) The website where you chat with agents and approve their work.
- [AI models](learn:how-ai-models-work) The "brain" an agent thinks with. We connect the models; you pick a strength.
:::

## What an agent can do

- **Use your apps**: read email, check a calendar, update a board. See [Connecting an app](learn:connect-an-app).
- **Follow your way of working**: teach it a [[skill]] once.
- **Remember**: [[knowledge]] about your company, [[memory]] about each person.
- **Work on a schedule**: a [[recurring-job|recurring job]] runs without anyone asking.
- **Ask before it acts**: tell it which work should wait for your [[approval]].

:::example A day with an agent
At 7:30 your agent sends a briefing. You say "draft follow-ups for the quote". It drafts them and waits until you press **Approve**.
:::

## What makes it different

Most AI tools are one shared service that every customer logs in to. Here, each company gets its own [[box]]. Nothing on your box is shared with another customer.

See [security](learn:security-overview) and [why we built it this way](learn:why-agent-hatchers).
`,Tg=`---
title: What is Hermes?
summary: The open-source agent engine underneath, and what we add on top.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

Your agents run on an **engine**: the software that takes a message, calls the AI model, uses tools and keeps memory. Ours is **Hermes Agent**, an [[open-source]] project by Nous Research. Licence: [What open source means](learn:open-source).

The engine is not the [[ai-model|AI model]]: see [How AI models work](learn:how-ai-models-work).

## What the engine does

:::steps
1. **Receives a message** from the dashboard, a schedule or a connected chat channel.
2. **Builds the request**: your message, the agent's personality, skills, memory and recent conversation.
3. **Asks the model** what to do next.
4. **Runs the tools** the model asks for.
5. **Repeats** until the work is done, then answers and saves what it should remember.
:::

With a picture: [Life of a request](learn:life-of-a-request).

## What comes from Hermes, and what we add

| From the Hermes engine | Added by Agent Hatchers |
| --- | --- |
| The agent loop: think, use a tool, check, repeat | The dashboard: chat, settings, approvals, team and roles |
| Skills, memory and scheduled jobs | A private box for each company |
| Tools: files, web, code, browser | The app catalog and each app's sign-in flow |
| Connections to chat platforms | AI models connected, with its own key and monthly limit per box |
| An approval check before risky commands | Ready-made agents (the Marketplace) and Hatchy |
| | Support, backups and nightly updates |

We run our own copy with a small number of changes our setup needs. We keep that list short so we can keep taking in new versions.

The engine's documentation is linked from [References](learn:references).
`,Ag=`---
title: What's new
summary: Changes to the product that you can see, newest first.
level: Everyday
updated: 2026-12-16
editions: public customer staff
---

## December 2026

- **Learn.** Ideas, walkthroughs, security and the technical setup in one place.
- **Tools tab.** In an agent's settings, **Tools** turns a built-in ability, such as searching the web, off for that agent.
- **Usage page.** **Settings** → **Usage** shows the Owner side who used this month's AI, by agent, day and model. See [Usage and your plan](learn:usage-and-plan).
- **Approve from Home.** **Approve** or **Ask for changes** directly on **Needs you**. See [Approvals](learn:approvals).
- **One Apps page.** Connected apps and the catalog share one page and one search, and **Connect** picks your own agent. See [Connect an app](learn:connect-an-app).
- **Recurring jobs in one click.** **Turn on** a ready-made job from Home, then change its time. See [Recurring jobs](learn:recurring-jobs).
- **Command approvals in chat.** The Owner side gets a card above the message box when an agent asks to run a command that needs an OK.
- **Restricted agents.** An agent can be cut off from handing work to, or taking work from, other agents. See [Roles and access](learn:access-and-roles).
- **More ready-made agents.** The Marketplace has new sets for whole companies and for particular industries.
- **Message times.** Each chat message shows when it was sent.
- **Archived chats.** **Show archived** in the chat list's view menu.
- **Managers.** The Manager role can run the Owner side for a company with no engineer.
`,Ng=`---
title: Why Agent Hatchers
summary: How this compares with a chat assistant, an automation tool, or building it yourself.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

## The options side by side

| | A chat assistant | An automation builder | Build it yourself | Agent Hatchers |
| --- | --- | --- | --- | --- |
| What it is | Each person chats with an AI | Flowcharts that link apps with fixed steps | Your engineers assemble an agent stack | Agents on your own box, set up and run for you |
| Does work in your apps | Limited | Yes, the steps you drew | Yes, what you build | Yes, the apps you connect |
| Handles the unexpected | Only inside the chat | No: a new case needs a new flow | Depends on your build | Yes: the agent reasons about each case |
| Runs without being asked | Rarely | Yes | If you build it | Yes: recurring jobs |
| Where your data sits | The provider's shared service | The provider's shared service | Where you put it | A server and storage only your company uses. AI requests are processed by outside model providers |
| Who keeps it running | The provider | You maintain every flow | Your engineers, for good | We do: updates, backups, model changes |
| Time to first result | Minutes | Days | Months | Days, with us beside you |

More: [your own box](learn:your-own-box), [models](learn:openrouter-and-models), [the open engine](learn:what-is-hermes), [approvals](learn:approvals), [connections](learn:how-connections-work).

## When something else is the better choice

- **You only want answers and drafts, not work done in your apps.** A chat assistant is simpler and cheaper.
- **The task is the same every time, with no judgement.** A fixed automation is more predictable.
- **Your engineers want full control of every part.** Building on the open-source engine yourself is a real option.

## What we do not claim

- An agent does not replace a person's judgement. It drafts, prepares and chases; a person decides.
- One agent does not do everything well. Several agents with clear jobs work better. See [Key ideas](learn:key-ideas).
- AI makes mistakes. That is why [approvals](learn:approvals) and [safeguards](learn:safeguards) exist.
`,Pg=`---
title: Your own box
summary: One server per company, and why that matters.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

A [[box]] is a [[virtual-machine|virtual machine]]: a complete computer, with its own operating system, disk and memory, running in a data centre. Every customer company gets one, and nobody else is on it.

## Shared service or own box

| | A shared AI service | Your own box |
| --- | --- | --- |
| Who is on the server | Every customer | Only your company |
| What separates customers | Software rules in one system | Separate machines |
| AI key and limit | Usually shared | Your own |
| File storage | A shared store with access rules | Buckets made for your box |

Your agents' data is on your machine and on no other customer's, so a mistake inside another company's box cannot expose it. The shared part is the dashboard, which checks who you are and which box is yours.

## What is made for each box

When a box is created ("[[hatch|hatched]]"), these are made new for it and used by no other customer:

| Made for your box | Why |
| --- | --- |
| A server in Sydney | Your agents and their data run here |
| A firewall | Refuses every connection from the internet |
| A place on our private network | The dashboard and support reach it without a public door |
| Two storage buckets | One private for your files, one for profile pictures only |
| A storage account that reaches only those buckets | The box cannot touch anyone else's storage |
| An AI key with a monthly limit | Your usage is yours alone |

## What is on it

:::diagram inside-box
One box, several agents. Each agent keeps its own folder: personality, skills, Knowledge, memory, schedules and chat history.
:::

## Where it is

Boxes are hosted in a Sydney data centre run by Akamai (Linode), on Linux. The provider looks after the building, the hardware and the layer that separates virtual machines. We look after the operating system and everything above it. Security updates to the operating system install automatically.

Your whole team shares the box. For privacy between teammates, see [Roles and access](learn:access-and-roles).
`,Og="/learn/assets/add-knowledge-CQaExlHs.jpg",Ig="/learn/assets/add-knowledge-21V0zT5e.mp4",Mg="/learn/assets/approve-work-YaWmSeSV.jpg",Rg="/learn/assets/approve-work-CS3459lh.mp4",Lg="/learn/assets/create-agent-BKag9cR3.jpg",zg="/learn/assets/create-agent-BLab2NjJ.mp4",Wg="/learn/assets/recurring-job-DsAPhr6r.jpg",Dg="/learn/assets/recurring-job-zeKfovcH.mp4",Fg="/learn/assets/switch-model-DDQHZB9z.jpg",Hg="/learn/assets/switch-model-1QOwCt45.mp4",Ug="/learn/assets/teach-skill-o-K2vnrJ.jpg",$g="/learn/assets/teach-skill-CgSvtkQX.mp4",Bg=18.9,Yg=[[.9,0],[2.74,1],[6.68,2],[9.39,3],[11.62,4],[14.54,5]],Vg={seconds:Bg,cues:Yg},qg=20.9,Kg=[[.9,0],[4.31,1],[6.41,2],[13.52,3],[14.47,4]],Qg={seconds:qg,cues:Kg},Gg=22.5,Xg=[[.9,0],[3.14,1],[5.8,2],[10.18,3],[17.99,4]],Zg={seconds:Gg,cues:Xg},Jg=25.2,ey=[[.9,0],[3.89,1],[7.21,2],[9.35,3],[12.17,4],[15.36,5],[18.68,6]],ty={seconds:Jg,cues:ey},ny=17,ry=[[.8,0],[3.8,1],[6.91,2],[10.3,3],[12.81,4]],oy={seconds:ny,cues:ry},ay=36.2,sy=[[.9,0],[2.75,1],[6.68,2],[9.41,3],[11.31,4],[15.15,5],[21.77,6],[27.58,7],[32.68,8]],iy={seconds:ay,cues:sy},ly=Object.assign({"./content/access-and-roles.md":Vm,"./content/ai-and-your-data.md":qm,"./content/ai-usage-and-limits.md":Km,"./content/app-catalog.md":Qm,"./content/approvals.md":Gm,"./content/architecture.md":Xm,"./content/backups-and-deletion.md":Zm,"./content/connect-an-app.md":Jm,"./content/create-an-agent.md":eg,"./content/dashboard-tour.md":tg,"./content/data-map.md":ng,"./content/databases-and-custom-systems.md":rg,"./content/faq.md":og,"./content/glossary.md":ag,"./content/guides.md":sg,"./content/hosting-and-updates.md":ig,"./content/how-ai-models-work.md":lg,"./content/how-connections-work.md":ug,"./content/inside-a-box.md":cg,"./content/key-ideas.md":dg,"./content/knowledge-and-memory.md":hg,"./content/life-of-a-request.md":pg,"./content/open-source.md":fg,"./content/openrouter-and-models.md":mg,"./content/private-network.md":gg,"./content/recurring-jobs.md":yg,"./content/references.md":vg,"./content/safeguards.md":wg,"./content/security-overview.md":kg,"./content/slack-and-teams.md":xg,"./content/storage.md":Sg,"./content/support-access.md":jg,"./content/teach-a-skill.md":bg,"./content/team-and-roles.md":_g,"./content/usage-and-plan.md":Cg,"./content/what-is-agent-hatchers.md":Eg,"./content/what-is-hermes.md":Tg,"./content/whats-new.md":Ag,"./content/why-agent-hatchers.md":Ng,"./content/your-own-box.md":Pg}),sd=Object.assign({"./videos/add-knowledge.jpg":Og,"./videos/add-knowledge.mp4":Ig,"./videos/approve-work.jpg":Mg,"./videos/approve-work.mp4":Rg,"./videos/create-agent.jpg":Lg,"./videos/create-agent.mp4":zg,"./videos/recurring-job.jpg":Wg,"./videos/recurring-job.mp4":Dg,"./videos/switch-model.jpg":Fg,"./videos/switch-model.mp4":Hg,"./videos/teach-skill.jpg":Ug,"./videos/teach-skill.mp4":$g}),uy=Object.assign({"./videos/add-knowledge.json":Vg,"./videos/approve-work.json":Qg,"./videos/create-agent.json":Zg,"./videos/recurring-job.json":ty,"./videos/switch-model.json":oy,"./videos/teach-skill.json":iy}),cy=["public","customer","staff"],dy=s=>cy.includes(s),Md=s=>s.split(/[\s,]+/).filter(dy);function hy(s){const i=/^---\n([\s\S]*?)\n---/.exec(s.replace(/\r\n/g,`
`)),l=i&&/^editions:(.*)$/m.exec(i[1]);return l?Md(l[1]):["staff"]}function py(s,i){if(!hy(s).includes(i))return;const l=[];let d=!0;for(const h of s.replace(/\r\n/g,`
`).split(`
`)){const f=/^::::only\s+(.+)$/.exec(h);f?d=Md(f[1]).includes(i):/^::::\s*$/.test(h)?d=!0:d&&l.push(h)}return l.join(`
`)}const fy=["note","tip","warning","key","example","staff"],my=/(`[^`\n]+`)|(\*\*[^\n]+?\*\*)|(\[\[[^\]\n]+\]\])|(\[[^\]\n]+\]\([^)\s]+\))|(\*[^*\s][^*\n]*?\*)/;function xt(s){const i=[];let l=s;for(;l;){const d=my.exec(l);if(!d){i.push({t:"text",v:l});break}d.index>0&&i.push({t:"text",v:l.slice(0,d.index)});const h=d[0];if(d[1])i.push({t:"code",v:h.slice(1,-1)});else if(d[2])i.push({t:"strong",c:xt(h.slice(2,-2))});else if(d[3]){const[f,v]=h.slice(2,-2).split("|");i.push({t:"term",id:gy(f),label:(v??f).trim()})}else if(d[4]){const f=h.lastIndexOf("](");i.push({t:"link",href:h.slice(f+2,-1),c:xt(h.slice(1,f))})}else i.push({t:"em",c:xt(h.slice(1,-1))});l=l.slice(d.index+h.length)}return i}function ln(s){return s.map(i=>i.t==="text"||i.t==="code"?i.v:i.t==="term"?i.label:ln(i.c)).join("")}const gy=s=>s.trim().toLowerCase().replace(/\s+/g,"-");function yy(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"section"}const Rd=/^```(\S*)\s*$/,id=/^:::([a-z-]+)(?:[ \t]+(.*))?$/,Ld=/^(#{1,4})\s+(.+?)\s*#*\s*$/,ma=/^(\s*)([-*]|\d+[.)])\s+(.*)$/,zd=/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/,ha=s=>s.length-s.trimStart().length,sn=s=>s.trim()==="";function vy(s,i){return Rd.test(s)||s.startsWith(":::")||Ld.test(s)||ma.test(s)||s.startsWith(">")||/^-{3,}\s*$/.test(s)||s.trimStart().startsWith("|")&&i!==void 0&&zd.test(i)}const ld=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("\\|").join("").split("|").map(i=>xt(i.trim().split("").join("|")));function ga(s,i){const l=[];let d=0;for(;d<s.length;){const h=s[d];if(sn(h)){d+=1;continue}const f=Rd.exec(h);if(f){const _=[];for(d+=1;d<s.length&&!/^```\s*$/.test(s[d]);)_.push(s[d]),d+=1;d+=1,l.push({t:"code",lang:f[1],v:_.join(`
`)});continue}const v=id.exec(h);if(v){const _=[];let I=1;for(d+=1;d<s.length;){if(id.test(s[d]))I+=1;else if(/^:::\s*$/.test(s[d])&&(I-=1,I===0))break;_.push(s[d]),d+=1}d+=1;const H=v[1],B=(v[2]??"").trim();fy.includes(H)?l.push({t:"callout",kind:H,title:B,c:ga(_,i)}):l.push({t:"component",name:H,arg:B,body:_.join(`
`)});continue}const j=Ld.exec(h);if(j){const _=xt(j[2]),I=ln(_),H=yy(I),B=i.get(H)??0;i.set(H,B+1),l.push({t:"heading",level:Math.max(2,j[1].length),id:B?`${H}-${B+1}`:H,text:I,c:_}),d+=1;continue}if(/^-{3,}\s*$/.test(h)){l.push({t:"hr"}),d+=1;continue}if(h.trimStart().startsWith("|")&&d+1<s.length&&zd.test(s[d+1])){const _=ld(h),I=[];for(d+=2;d<s.length&&s[d].trimStart().startsWith("|");)I.push(ld(s[d])),d+=1;l.push({t:"table",head:_,rows:I});continue}if(h.startsWith(">")){const _=[];for(;d<s.length&&s[d].startsWith(">");)_.push(s[d].replace(/^>\s?/,"")),d+=1;l.push({t:"quote",c:ga(_,i)});continue}const S=ma.exec(h);if(S){const _=S[1].length,I=/\d/.test(S[2]),H=[];for(;d<s.length;){const B=ma.exec(s[d]);if(!B||B[1].length!==_||/\d/.test(B[2])!==I)break;const $=[B[3]];for(d+=1;d<s.length;){if(sn(s[d])){let X=d;for(;X<s.length&&sn(s[X]);)X+=1;if(X<s.length&&ha(s[X])>_){$.push(""),d+=1;continue}break}if(ha(s[d])<=_)break;$.push(s[d]),d+=1}const M=Math.min(...$.slice(1).filter(X=>!sn(X)).map(ha),99);H.push(ga($.map((X,ue)=>ue===0?X:X.slice(Math.min(M,ha(X)))),i));let te=d;for(;te<s.length&&sn(s[te]);)te+=1;const se=te<s.length?ma.exec(s[te]):null;se&&se[1].length===_&&/\d/.test(se[2])===I&&(d=te)}l.push({t:"list",ordered:I,items:H});continue}const b=[h.trim()];for(d+=1;d<s.length&&!sn(s[d])&&!vy(s[d],s[d+1]);)b.push(s[d].trim()),d+=1;const A=b.findIndex(_=>_.startsWith("**A:**"));b[0].startsWith("**Q:**")&&A>0?l.push({t:"qa",q:xt(b.slice(0,A).join(" ").replace(/^\*\*Q:\*\*\s*/,"")),a:xt(b.slice(A).join(" ").replace(/^\*\*A:\*\*\s*/,""))}):l.push({t:"p",c:xt(b.join(" "))})}return l}function Ca(s){let i=s.replace(/\r\n?/g,`
`);const l={},d=/^---\n([\s\S]*?)\n---\n/.exec(i);if(d){for(const b of d[1].split(`
`)){const A=b.indexOf(":");A>0&&(l[b.slice(0,A).trim()]=b.slice(A+1).trim())}i=i.slice(d[0].length)}const h=i.split(`
`);let f="";const v=h.findIndex(b=>!sn(b));v>=0&&/^#\s+/.test(h[v])&&(f=ln(xt(h[v].replace(/^#\s+/,"").trim())),h.splice(0,v+1));const j=h.findIndex(b=>!sn(b)),S=j>=0?/^Last checked:\s*(\d{4}-\d{2}-\d{2})\s*$/.exec(h[j]):null;return S&&(l.checked=l.checked??S[1],h.splice(j,1)),{meta:l,title:f,blocks:ga(h,new Map)}}function wy(s){const i=[];for(const l of s)l.t==="heading"&&l.level<=3&&i.push({id:l.id,text:l.text,level:l.level});return i}function ud(s){const i=[],l=d=>{for(const h of d)switch(h.t){case"heading":i.push(h.text);break;case"p":i.push(ln(h.c));break;case"qa":i.push(ln(h.q),ln(h.a));break;case"list":h.items.forEach(l);break;case"table":i.push(...h.head.map(ln),...h.rows.flat().map(ln));break;case"quote":case"callout":l(h.c);break;case"code":i.push(h.v);break;case"component":(h.name==="cards"||h.name==="steps")&&l(Ca(h.body).blocks);break}};return l(s),i.join(" ").replace(/\s+/g," ")}const Vr=s=>s.replace(/^.*\//,"").replace(/\.md$/,"");function Wd(s,i,l=!1){const d=Ca(i),h=d.blocks.find(v=>v.t==="p"),f=ud(d.blocks);return{slug:s,title:d.meta.title||d.title||s,summary:d.meta.summary||(h&&h.t==="p"?ud([h]):""),level:d.meta.level||(l?"Everyday":""),time:d.meta.time||`${Math.max(1,Math.round(f.split(" ").length/200))} min`,updated:d.meta.updated||d.meta.checked||"",doc:d,toc:wy(d.blocks),text:f,guide:l||void 0}}const Dd=s=>Object.assign(Object.create(null),Object.fromEntries(s)),Je=Dd(Object.entries(ly).flatMap(([s,i])=>{const l=py(i,ja);return l?[[Vr(s),Wd(Vr(s),l)]]:[]}));Je.glossary&&(Je.glossary.text+=` ${Hi.map(s=>`${s.term} ${s.short} ${s.more??""}`).join(" ")}`);const ky=s=>s.startsWith("guides/")?!!$i[s.slice(7)]:!!Je[s],$i=Dd(Object.entries(Dm).filter(([s])=>Vr(s).toLowerCase()!=="readme").map(([s,i])=>[Vr(s),Wd(`guides/${Vr(s)}`,i,!0)])),Oi=Object.values($i).sort((s,i)=>s.title.localeCompare(i.title));function xy(s,i){const l=s.toLowerCase().split(/\s+/).filter(Boolean);if(!l.length)return[];const d=[];for(const h of i){const f=h.title.toLowerCase(),v=`${h.summary} ${h.text}`.toLowerCase();if(!l.every(A=>f.includes(A)||v.includes(A)))continue;const j=v.indexOf(l[0]),S=Math.max(0,j-40),b=`${h.summary} ${h.text}`;d.push({doc:h,rank:l.every(A=>f.includes(A))?0:1,snippet:j<0?h.summary:`${S>0?"…":""}${b.slice(S,S+120).trim()}…`})}return d.sort((h,f)=>h.rank-f.rank).slice(0,12)}function Sy(){const s=[...Hi].sort((i,l)=>i.term.localeCompare(l.term));return u.jsx("dl",{className:"learn-glossary",children:s.map(i=>u.jsxs("div",{id:i.id,children:[u.jsx("dt",{children:i.term}),u.jsxs("dd",{children:[i.short," ",i.more,i.page&&Je[i.page]&&u.jsxs(u.Fragment,{children:[" ",u.jsx(Le,{to:`${ba}/${i.page}`,className:"learn-link",children:Je[i.page].title})]})]})]},i.id))})}function Y({icon:s,title:i,sub:l,tone:d="plain",n:h}){return u.jsxs("div",{className:Nt("learn-node",`learn-tone-${d}`),children:[h!==void 0&&u.jsx("span",{className:"learn-node-n","aria-hidden":"true",children:h}),s&&u.jsx(s,{"aria-hidden":"true",className:"learn-node-icon"}),u.jsxs("div",{children:[u.jsx("p",{className:"learn-node-title",children:i}),l&&u.jsx("p",{className:"learn-node-sub",children:l})]})]})}function St({title:s,note:i,tone:l="plain",children:d,row:h}){return u.jsxs("section",{className:Nt("learn-zone",`learn-tone-${l}`),children:[u.jsxs("p",{className:"learn-zone-title",children:[s,i&&u.jsx("span",{className:"learn-zone-note",children:i})]}),u.jsx("div",{className:h?"learn-zone-row":"learn-zone-col",children:d})]})}function Re({label:s,blocked:i,both:l,dashed:d}){return u.jsxs("div",{className:Nt("learn-arrow",i&&"learn-arrow-blocked",d&&"learn-arrow-dashed"),children:[s&&u.jsx("span",{className:"learn-arrow-label",children:s}),u.jsxs("span",{className:"learn-arrow-line","aria-hidden":"true",children:[l&&u.jsx("span",{className:"learn-arrow-tail"}),i&&u.jsx("span",{className:"learn-arrow-x",children:"✕"}),u.jsx("span",{className:"learn-arrow-head"})]}),u.jsx("span",{className:"learn-sr",children:i?"blocked from":l?"talks both ways with":"goes to"})]})}const dn=({children:s,wrap:i})=>u.jsx("div",{className:Nt("learn-flow",i&&"learn-flow-wrap"),children:s}),Bi=({children:s})=>u.jsx("div",{className:"learn-stack",children:s}),jy={};function by(){return u.jsx("div",{className:"learn-tall",children:u.jsxs(dn,{children:[u.jsxs(St,{title:"People",row:!0,children:[u.jsx(Y,{icon:Di,title:"Your team",sub:"Ask for work in the dashboard"}),u.jsx(Y,{icon:Lm,title:"Owner side",sub:"Sets agents up and manages them",tone:"muted"})]}),u.jsx(Re,{label:"sign in"}),u.jsx(Y,{icon:Sa,title:"The dashboard",sub:"Checks who you are and what you may do",tone:"accent"}),u.jsx(Re,{label:"private network",both:!0}),u.jsxs(St,{title:"Your box",note:"one company, one private server",tone:"accent",row:!0,children:[u.jsx(Y,{icon:bm,title:"Hatchy",sub:"Help agent",tone:"muted"}),u.jsx(Y,{icon:Nn,title:"Your agents",sub:"One per job"})]}),u.jsx(Re,{label:"only what the task needs",both:!0}),u.jsxs(St,{title:"Outside services",row:!0,children:[u.jsx(Y,{icon:Tn,title:"AI models",sub:"Think and write"}),u.jsx(Y,{icon:Zr,title:"Your apps",sub:"Email, calendar, CRM…"}),u.jsx(Y,{icon:Cd,title:"File storage",sub:"Private files, and public profile pictures"})]})]})})}function _y(){return u.jsxs("div",{className:"learn-anatomy",children:[u.jsxs("div",{className:"learn-anatomy-core",children:[u.jsx(Nn,{"aria-hidden":"true"}),u.jsx("p",{children:"One agent"}),u.jsx("span",{children:"one job"})]}),u.jsxs("div",{className:"learn-anatomy-grid",children:[u.jsx(Y,{icon:Om,title:"Personality and rules",sub:"Who it is and what it must never do"}),u.jsx(Y,{icon:Fi,title:"Skills",sub:"How-tos for the tasks you teach it"}),u.jsx(Y,{icon:zi,title:"Knowledge",sub:"Files it can look things up in"}),u.jsx(Y,{icon:lm,title:"Memory",sub:"Notes it keeps about each person"}),u.jsx(Y,{icon:Zr,title:"Apps",sub:"The tools you let it use"}),u.jsx(Y,{icon:cm,title:"Recurring jobs",sub:"Work it does on a timer"})]})]})}function Cy(){return u.jsxs(dn,{wrap:!0,children:[u.jsx(Y,{n:1,icon:Ed,title:"You ask",sub:"A message in a chat"}),u.jsx(Re,{}),u.jsx(Y,{n:2,icon:Nd,title:"The dashboard checks",sub:"Signed in? Allowed to use this agent?"}),u.jsx(Re,{}),u.jsx(Y,{n:3,icon:Nn,title:"Your agent gathers context",sub:"Instructions, recent chat, memory, skills",tone:"accent"}),u.jsx(Re,{}),u.jsx(Y,{n:4,icon:Tn,title:"The model decides",sub:"Write a reply, or use a tool first"}),u.jsx(Re,{label:"repeats until done",both:!0}),u.jsx(Y,{n:5,icon:Fi,title:"Tools do the work",sub:"Read a file, search, call an app",tone:"accent"}),u.jsx(Re,{}),u.jsx(Y,{n:6,icon:Pd,title:"You get the result",sub:"A reply, a file, or something to approve",tone:"ok"})]})}function Ey(){const s=(i,l,d="plain")=>u.jsxs("div",{className:Nt("learn-agent",`learn-tone-${d}`),children:[u.jsxs("p",{className:"learn-agent-name",children:[u.jsx(Nn,{"aria-hidden":"true"})," ",i]}),u.jsx("p",{className:"learn-node-sub",children:l}),u.jsxs("ul",{children:[u.jsx("li",{children:"Personality and rules"}),u.jsx("li",{children:"Skills and Knowledge"}),u.jsx("li",{children:"Memory and chats"}),u.jsx("li",{children:"Recurring jobs"})]})]});return u.jsxs(St,{title:"Your box",note:"a private server for your company only",tone:"accent",children:[u.jsxs("div",{className:"learn-agents",children:[s("Hatchy","Help agent, managed by us","muted"),s("Your agent","Does your everyday work"),s("Another agent","One more job, kept apart")]}),u.jsxs("div",{className:"learn-zone-row",children:[u.jsx(Y,{icon:Ad,title:"Gateway",sub:"One per agent: takes chats in, runs its timers"}),u.jsx(Y,{icon:Fi,title:"Settings",sub:"Skills, schedules and files"}),u.jsx(Y,{icon:Wi,title:"Tools",sub:"Files, web, code and a browser"})]}),u.jsx(Y,{icon:or,title:"The engine (Hermes) and the operating system",sub:"Kept up to date for you every night",tone:"muted"})]})}function Ty(){return u.jsxs("div",{className:"learn-net",children:[u.jsxs(dn,{children:[u.jsx(Y,{icon:wm,title:"The public internet",sub:"Anyone, anywhere",tone:"bad"}),u.jsx(Re,{blocked:!0,label:"nothing gets in"}),u.jsx(St,{title:"Private network",note:"encrypted, approved devices only",tone:"accent",children:u.jsx(Y,{icon:or,title:"Your box",sub:"No door open to the internet"})})]}),u.jsxs(dn,{children:[u.jsx(Y,{icon:Di,title:"You and your team",sub:"In a browser"}),u.jsx(Re,{label:"HTTPS"}),u.jsx(Y,{icon:Sa,title:"The dashboard",sub:"The one public door. Sign-in required",tone:"accent"}),u.jsx(Re,{label:"private network",both:!0}),u.jsx(Y,{icon:or,title:"Your box",sub:"Answers only inside the network",tone:"accent"})]}),u.jsxs(dn,{children:[u.jsx(Y,{icon:km,title:"Our support staff",sub:"A short, named list of people",tone:"muted"}),u.jsx(Re,{label:"private network, logged",dashed:!0}),u.jsx(Y,{icon:or,title:"Your box",sub:"For support and maintenance",tone:"accent"})]})]})}function Ay(){return u.jsxs("div",{className:"learn-datamap",children:[u.jsxs(St,{title:"In Australia",note:"Sydney",tone:"ok",children:[u.jsx(Y,{icon:or,title:"Your box",sub:"Chats, agent memory, schedules, working files, app connections, logs"}),u.jsx(Y,{icon:Cd,title:"File storage",sub:"Private: uploads and files agents made. Public: profile pictures only"}),u.jsx(Y,{icon:sm,title:"Backups",sub:"A daily backup of your box"})]}),u.jsxs("div",{className:"learn-datamap-out",children:[u.jsx(St,{title:"Our dashboard server",tone:"plain",children:u.jsx(Y,{icon:Sa,title:"The dashboard",sub:"Accounts, teams, notifications, billing records"})}),u.jsx(St,{title:"Outside Australia",tone:"warn",children:u.jsx(Y,{icon:Tn,title:"AI model providers",sub:"Your message and the context for that step. Not used for training"})}),u.jsxs(St,{title:"Your own services",tone:"plain",children:[u.jsx(Y,{icon:Zr,title:"Connected apps",sub:"Gmail, Drive, Outlook and others: the agent reads and acts with the account you connected"}),u.jsx(Y,{icon:Ed,title:"Message channels",sub:"Replies and files sent there are kept by that service"})]})]})]})}function Ny(){return u.jsxs("div",{className:"learn-models",children:[u.jsxs(dn,{children:[u.jsx(Y,{icon:Nn,title:"Your agent",sub:"Sends the context for one step"}),u.jsx(Re,{}),u.jsx(Y,{icon:Ad,title:"OpenRouter",sub:"One key per box, with a monthly limit",tone:"accent"}),u.jsx(Re,{}),u.jsxs(Bi,{children:[u.jsx(Y,{icon:Tn,title:"The agent’s model",sub:"Everyday tasks or Complex tasks"}),u.jsx(Y,{icon:Tn,title:"Backup model",sub:"Answers if the first cannot",tone:"muted"})]})]}),u.jsxs("div",{className:"learn-meter",role:"img","aria-label":"AI this month: normal, then a smaller model near the limit, paused when used up",children:[u.jsxs("div",{className:"learn-meter-bar",children:[u.jsx("span",{className:"learn-meter-ok",children:"Normal"}),u.jsx("span",{className:"learn-meter-warn",children:"Smaller model"})]}),u.jsxs("div",{className:"learn-meter-scale",children:[u.jsx("span",{children:"0%"}),u.jsx("span",{children:"100%: paused until the 1st"})]})]})]})}function Py(){return u.jsxs(dn,{children:[u.jsx(Y,{icon:or,title:"Your box",sub:"Stores files in its own storage account",tone:"accent"}),u.jsx(Re,{}),u.jsxs(Bi,{children:[u.jsx(St,{title:"Private storage",note:"for your company only",tone:"ok",children:u.jsx(Y,{icon:vm,title:"Uploads and files your agents made",sub:"Never public. You open them through the dashboard after signing in"})}),u.jsx(St,{title:"Public storage",note:"pictures only",tone:"plain",children:u.jsx(Y,{icon:xm,title:"Agent profile pictures",sub:"So the sign-in page can show them. Nothing else goes here"})})]})]})}function Oy(){return u.jsxs(dn,{children:[u.jsx(Y,{icon:Nn,title:"An agent",sub:"Decides it needs the app"}),u.jsx(Re,{label:"asks for a tool"}),u.jsx(Y,{icon:Zr,title:"The connector",sub:"Offers the app’s actions as tools (MCP)",tone:"accent"}),u.jsx(Re,{label:"with the permission you gave",both:!0}),u.jsxs(Bi,{children:[u.jsx(Y,{icon:fm,title:"A cloud app",sub:"Email, calendar, CRM, accounting"}),u.jsx(Y,{icon:gm,title:"A database",sub:"Read rows, run a query"}),u.jsx(Y,{icon:um,title:"Your own system",sub:"Anything with an API"})]})]})}function Iy(){return u.jsxs("div",{className:"learn-layers",children:[u.jsx(Y,{icon:Di,title:"You",sub:"Ask in plain words"}),u.jsx(Y,{icon:Sa,title:"Agent Hatchers",sub:"The dashboard, set-up, support, safety rails",tone:"accent"}),u.jsx(Y,{icon:Nn,title:"Hermes, the engine",sub:"Runs each agent: conversation, tools, memory, timers"}),u.jsx(Y,{icon:Tn,title:"AI models",sub:"Read and write text, one step at a time",tone:"muted"}),u.jsx(Y,{icon:Td,title:"Your apps and data",sub:"Where the work actually happens",tone:"muted"})]})}const My={"big-picture":by,"agent-anatomy":_y,"request-flow":Cy,"inside-box":Ey,"private-network":Ty,"data-map":Ay,"model-routing":Ny,storage:Py,connections:Oy,layers:Iy,...jy},pa={heading:"Watch it on the real screen",note:"A recording of the real screens, with sample data.",label:s=>`Recording: ${s}`};function Ei(s,i){var d;let l=((d=s[0])==null?void 0:d[1])??0;for(const[h,f]of s)h<=i&&(l=f);return l}function Ry({script:s,video:i}){const l=P.useRef(null),[d,h]=P.useState(!1),[f,v]=P.useState(()=>Ei(i.cues,0));P.useEffect(()=>{const S=l.current;if(!S||typeof IntersectionObserver>"u"){h(!0);return}const b=new IntersectionObserver(A=>{A.some(_=>_.isIntersecting)&&(h(!0),b.disconnect())},{rootMargin:"400px 0px"});return b.observe(S),()=>b.disconnect()},[]);const j=s.steps[f]??s.steps[0];return u.jsxs("figure",{className:"learn-video","aria-label":pa.label(s.title),children:[u.jsx("p",{className:"learn-video-head",children:pa.heading}),u.jsx("div",{className:"learn-video-frame",children:u.jsx("video",{ref:l,src:i.src,poster:d?i.poster:void 0,controls:!0,preload:"none",playsInline:!0,"aria-label":pa.label(s.title),onTimeUpdate:S=>v(Ei(i.cues,S.currentTarget.currentTime)),onSeeked:S=>v(Ei(i.cues,S.currentTarget.currentTime))})}),u.jsxs("figcaption",{className:"wt-caption",children:[u.jsxs("p",{"aria-live":"polite",children:[u.jsx("span",{className:"wt-step-n",children:f+1}),u.jsx("span",{children:u.jsx(Ze,{nodes:xt(j.caption)})})]}),u.jsx("p",{className:"wt-note",children:pa.note})]})]})}const Ly=Object.fromEntries(Object.entries(uy).flatMap(([s,i])=>{const l=s.replace(/^\.\/videos\//,"").replace(/\.json$/,""),d=sd[`./videos/${l}.mp4`],h=sd[`./videos/${l}.jpg`];return d&&h?[[l,{src:d,poster:h,...i}]]:[]})),zy=3400,rr={play:"Play",pause:"Pause",replay:"Play again",back:"Previous step",next:"Next step",note:"Simplified picture of the screen, not a recording."};function Wy({el:s,label:i,active:l,typing:d}){return u.jsxs("div",{className:Nt("wt-el",`wt-${s.kind}`,l&&"wt-active"),style:{left:`${s.x}%`,top:`${s.y}%`,width:`${s.w}%`,height:`${s.h}%`},children:[i!==void 0&&i!==""&&u.jsx("span",{className:d?"wt-typing":void 0,children:i}),l&&u.jsx("span",{className:"wt-ring","aria-hidden":"true"})]})}function Dy({script:s}){const[i,l]=P.useState(0),[d,h]=P.useState(!1),f=P.useRef(),v=s.steps.length-1,j=s.steps[i];P.useEffect(()=>{if(d)return f.current=setTimeout(()=>{i>=v?h(!1):l(i+1)},zy),()=>clearTimeout(f.current)},[d,i,v]);const S=P.useMemo(()=>{const H={};return s.steps.slice(0,i+1).forEach(B=>{Object.entries(B.set??{}).forEach(([$,M])=>{H[`${B.screen}/${$}`]=M})}),H},[s,i]),b=s.screens[j.screen]??[],A=b.find(H=>H.id===j.target),_={"--wt-x":A?A.x+A.w/2:50,"--wt-y":A?A.y+A.h/2:50},I=H=>{h(!1),l(Math.min(v,Math.max(0,H)))};return u.jsxs("figure",{className:"learn-walkthrough","aria-label":`Walkthrough: ${s.title}`,children:[u.jsxs("div",{className:"wt-bar",children:[u.jsxs("span",{className:"wt-dots","aria-hidden":"true",children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]}),u.jsx("span",{className:"wt-title",children:s.title}),u.jsxs("span",{className:"wt-count",children:[i+1," / ",s.steps.length]})]}),u.jsx("div",{className:"wt-stage","aria-hidden":"true",children:u.jsxs("div",{className:"wt-canvas",style:_,children:[b.map(H=>{var $;const B=S[`${j.screen}/${H.id}`];return B==="hide"||H.appears&&B===void 0?null:u.jsx(Wy,{el:H,label:B??H.label,active:H.id===j.target,typing:H.id===j.target&&(($=j.set)==null?void 0:$[H.id])!==void 0&&H.kind==="field"},`${j.screen}/${H.id}`)}),A&&u.jsx(Tm,{className:"wt-pointer",style:{left:`${A.x+A.w*.6}%`,top:`${A.y+A.h*.55}%`}})]})}),u.jsxs("figcaption",{className:"wt-caption",children:[u.jsxs("p",{role:"status",children:[u.jsx("span",{className:"wt-step-n",children:i+1}),u.jsx("span",{children:u.jsx(Ze,{nodes:xt(j.caption)})})]}),u.jsxs("div",{className:"wt-controls",children:[u.jsx("button",{type:"button",onClick:()=>I(i-1),disabled:i===0,"aria-label":rr.back,children:u.jsx(hm,{"aria-hidden":"true"})}),i>=v&&!d?u.jsxs("button",{type:"button",className:"wt-play",onClick:()=>{l(0),h(!0)},children:[u.jsx(Pm,{"aria-hidden":"true"})," ",rr.replay]}):u.jsxs("button",{type:"button",className:"wt-play",onClick:()=>h(!d),children:[d?u.jsx(Am,{"aria-hidden":"true"}):u.jsx(Nm,{"aria-hidden":"true"}),d?rr.pause:rr.play]}),u.jsx("button",{type:"button",onClick:()=>I(i+1),disabled:i===v,"aria-label":rr.next,children:u.jsx(xa,{"aria-hidden":"true"})}),u.jsx("span",{className:"wt-progress","aria-hidden":"true",children:s.steps.map((H,B)=>u.jsx("i",{className:B<=i?"wt-on":void 0},B))})]}),u.jsx("p",{className:"wt-note",children:rr.note})]})]})}const je=(s=[])=>[{id:"rail",kind:"rail",x:0,y:0,w:20,h:100},{id:"search",kind:"row",x:1.5,y:4,w:17,h:6,label:"Search"},{id:"home",kind:"row",x:1.5,y:11,w:17,h:6,label:"Home"},{id:"new-chat",kind:"row",x:1.5,y:18,w:17,h:6,label:"New chat"},{id:"agents",kind:"text",x:2,y:27,w:16,h:5,label:"Agents"},{id:"your-agent",kind:"face",x:1.5,y:33,w:17,h:7,label:"Your agent"},{id:"hatchy",kind:"face",x:1.5,y:41,w:17,h:7,label:"Hatchy"},{id:"new-agent",kind:"row",x:1.5,y:57,w:17,h:6,label:"+ New agent"},{id:"apps",kind:"row",x:1.5,y:78,w:17,h:6,label:"Connect apps"},{id:"account",kind:"face",x:1.5,y:89,w:17,h:7,label:"Your name"},...s],Ce=s=>[{id:"page",kind:"panel",x:20,y:0,w:80,h:100},{id:"page-title",kind:"heading",x:25,y:7,w:50,h:8,label:s}],Jr=(s,i=70)=>[{id:"shade",kind:"shade",x:0,y:0,w:100,h:100},{id:"dialog",kind:"dialog",x:28,y:(100-i)/2,w:44,h:i},{id:"dialog-title",kind:"heading",x:31,y:(100-i)/2+4,w:38,h:8,label:s}],Fy={id:"create-agent",title:"Create a new agent",screens:{home:[...je(),...Ce("Good morning")],form:[...je(),...Ce("Good morning"),...Jr("New agent",66),{id:"name-label",kind:"text",x:31,y:30,w:38,h:5,label:"Name"},{id:"name",kind:"field",x:31,y:35,w:38,h:8,label:""},{id:"what-label",kind:"text",x:31,y:46,w:38,h:5,label:"What will it do?"},{id:"what",kind:"field",x:31,y:51,w:38,h:14,label:""},{id:"create",kind:"primary",x:51,y:70,w:18,h:8,label:"Create agent"}],done:[...je([{id:"new-face",kind:"face",x:1.5,y:49,w:17,h:7,label:"Invoice Chaser"}]),...Ce("Good morning")]},steps:[{screen:"home",target:"new-agent",caption:"In the sidebar, under your agents, click **New agent**."},{screen:"form",target:"name",caption:"Type a **Name**, up to 40 letters. This is what your team will call it.",set:{name:"Invoice Chaser"}},{screen:"form",target:"what",caption:"Under **What will it do?**, describe its one job in a sentence.",set:{what:"Chases unpaid invoices and tells me who replied."}},{screen:"form",target:"create",caption:"Click **Create agent**. A progress panel shows while it is built."},{screen:"done",target:"new-face",caption:"Your new agent appears in the sidebar. Click it to start a chat."}]},wa=s=>["Basics","Skills","Knowledge","Schedules","Integrations"].map((i,l)=>({id:`tab-${i.toLowerCase()}`,kind:i===s?"pill":"tab",x:25+l*13,y:18,w:12,h:6,label:i})),Fd=()=>[...je(),...Ce("Your agent"),{id:"gear",kind:"button",x:88,y:7,w:7,h:8,label:"⚙"},{id:"menu-skills",kind:"row",x:70,y:17,w:25,h:7,appears:!0},{id:"composer",kind:"field",x:25,y:82,w:70,h:9,label:"Message your agent"}],Hy={id:"teach-skill",title:"Teach your agent a skill",screens:{chat:Fd(),settings:[...je(),...Ce("Agent settings"),...wa("Skills"),{id:"skill-1",kind:"card",x:25,y:40,w:22,h:18,label:"Weekly report"},{id:"skill-2",kind:"card",x:49,y:40,w:22,h:18,label:"Quote follow-up"},{id:"skill-3",kind:"card",x:73,y:40,w:22,h:18,appears:!0},{id:"add-skill",kind:"primary",x:80,y:28,w:15,h:7,label:"Add Skill"}],form:[...je(),...Ce("Agent settings"),...wa("Skills"),...Jr("Create a Skill",78),{id:"name-label",kind:"text",x:31,y:24,w:38,h:5,label:"Name"},{id:"name",kind:"field",x:31,y:29,w:38,h:8,label:""},{id:"desc-label",kind:"text",x:31,y:39,w:38,h:5,label:"Description"},{id:"desc",kind:"field",x:31,y:44,w:38,h:16,label:""},{id:"avail",kind:"pill",x:31,y:63,w:14,h:6,label:"Global"},{id:"avail-2",kind:"tab",x:46,y:63,w:20,h:6,label:"Specific Agents"},{id:"create",kind:"primary",x:51,y:75,w:18,h:8,label:"Create Skill"}]},steps:[{screen:"chat",target:"gear",caption:"Open a chat with the agent and click the gear, **Agent settings**, in the top bar."},{screen:"chat",target:"menu-skills",caption:"Choose **Skills and settings**.",set:{"menu-skills":"Skills and settings"}},{screen:"settings",target:"tab-skills",caption:"Open the **Skills** tab. It lists what this agent already knows how to do."},{screen:"settings",target:"add-skill",caption:"Click **Add Skill**."},{screen:"form",target:"name",caption:"Give the skill a short **Name**.",set:{name:"supplier-price-check"}},{screen:"form",target:"desc",caption:"In **Description**, say what it should do, the way you would brief a new starter.",set:{desc:"Compare a supplier quote with our price list and flag anything over 5% higher."}},{screen:"form",target:"avail",caption:"Pick who gets it: **Global** for every agent, or **Specific Agents**."},{screen:"form",target:"create",caption:"Click **Create Skill**. Your agent writes the full skill in the background."},{screen:"settings",target:"skill-3",caption:"The new skill joins the list. Your agent uses it whenever a task calls for it.",set:{"skill-3":"Supplier price check"}}]},Uy={id:"connect-app",title:"Connect an app",screens:{home:[...je(),...Ce("Good morning")],apps:[...je(),...Ce("Apps"),{id:"search-apps",kind:"field",x:25,y:18,w:40,h:7,label:"Search apps…"},{id:"connected",kind:"text",x:25,y:29,w:30,h:5,label:"Connected"},{id:"c1",kind:"card",x:25,y:35,w:22,h:14,label:"Google Workspace"},{id:"c2",kind:"card",x:49,y:35,w:22,h:14,appears:!0},{id:"add",kind:"text",x:25,y:54,w:30,h:5,label:"Add an app"},{id:"a1",kind:"card",x:25,y:60,w:22,h:22,label:"HubSpot"},{id:"a1-connect",kind:"primary",x:27,y:72,w:12,h:6,label:"Connect"},{id:"a2",kind:"card",x:49,y:60,w:22,h:22,label:"Xero"},{id:"a3",kind:"card",x:73,y:60,w:22,h:22,label:"Notion"}],signin:[...je(),...Ce("Apps"),...Jr("Connect HubSpot",60),{id:"agent-label",kind:"text",x:31,y:34,w:38,h:5,label:"Connect for agent"},{id:"agent",kind:"field",x:31,y:39,w:38,h:8,label:"Your agent"},{id:"allow-text",kind:"text",x:31,y:50,w:38,h:6,label:"Sign in to HubSpot and allow access"},{id:"allow",kind:"primary",x:51,y:63,w:18,h:8,label:"Connect"}]},steps:[{screen:"home",target:"apps",caption:"Click **Connect apps** in the sidebar (or open **Settings** → **Apps**)."},{screen:"apps",target:"a1",caption:"Under **Add an app**, find the app. **Search apps…** filters the list."},{screen:"apps",target:"a1-connect",caption:"Click **Connect** on its card. If it says **Add**, add it first."},{screen:"signin",target:"agent",caption:"Choose the agent that should use it. Your own agent is selected first."},{screen:"signin",target:"allow",caption:"Sign in to the app, or enter the details it asks for, and approve."},{screen:"apps",target:"c2",caption:"The app now shows under **Connected**. **Manage** is where you disconnect it later.",set:{c2:"HubSpot · Connected",a1:"hide","a1-connect":"hide"}}]},$y={id:"recurring-job",title:"Turn on a recurring job",screens:{home:[...je(),...Ce("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"jobs",kind:"text",x:25,y:33,w:30,h:5,label:"Recurring jobs"},{id:"job-1",kind:"card",x:25,y:39,w:70,h:12,label:"Morning briefing"},{id:"turn-on",kind:"primary",x:81,y:42,w:12,h:6,label:"Turn on"},{id:"job-2",kind:"card",x:25,y:53,w:70,h:12,label:"Weekly review"}],on:[...je(),...Ce("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"jobs",kind:"text",x:25,y:33,w:30,h:5,label:"Recurring jobs"},{id:"job-1",kind:"card",x:25,y:39,w:70,h:12,label:"Morning briefing · Next: Tomorrow at 7:30 AM"},{id:"change",kind:"button",x:72,y:42,w:10,h:6,label:"Change"},{id:"pause",kind:"button",x:83,y:42,w:10,h:6,label:"Pause"},{id:"add-job",kind:"button",x:83,y:32,w:12,h:6,label:"Add job"}],change:[...je(),...Ce("Good morning"),...Jr("Morning briefing",60),{id:"time-label",kind:"text",x:31,y:34,w:38,h:5,label:"Time"},{id:"time",kind:"field",x:31,y:39,w:38,h:8,label:"07:30"},{id:"where-label",kind:"text",x:31,y:49,w:38,h:5,label:"Where"},{id:"where",kind:"field",x:31,y:54,w:38,h:8,label:"Here (Home)"},{id:"save",kind:"primary",x:55,y:67,w:14,h:8,label:"Save"}]},steps:[{screen:"home",target:"job-1",caption:"On **Home**, find **Recurring jobs**. Each ready-made job says what it does."},{screen:"home",target:"turn-on",caption:"Click **Turn on**. It starts right away at 07:30, with the result on Home."},{screen:"on",target:"change",caption:"To move it, click **Change** on the job."},{screen:"change",target:"time",caption:"Pick a **Time**.",set:{time:"08:15"}},{screen:"change",target:"where",caption:"Pick **Where** the result should arrive. **Here (Home)** keeps it with your agent."},{screen:"change",target:"save",caption:"Click **Save**. The days it runs stay the same."},{screen:"on",target:"pause",caption:"**Pause** stops a job until you **Resume** it. Nothing is lost.",set:{"job-1":"Morning briefing · Next: Tomorrow at 8:15 AM"}}]},By={id:"invite-teammate",title:"Invite a teammate",screens:{home:[...je(),...Ce("Good morning"),{id:"menu",kind:"dialog",x:2,y:52,w:24,h:34,appears:!0},{id:"menu-team",kind:"row",x:3,y:56,w:22,h:7,appears:!0},{id:"menu-settings",kind:"row",x:3,y:64,w:22,h:7,appears:!0},{id:"menu-help",kind:"row",x:3,y:72,w:22,h:7,appears:!0}],team:[...je(),...Ce("Team"),{id:"count",kind:"text",x:25,y:17,w:30,h:5,label:"3 people"},{id:"invite",kind:"primary",x:83,y:8,w:12,h:7,label:"Invite"},{id:"p1",kind:"card",x:25,y:26,w:70,h:10,label:"You · Owner"},{id:"p2",kind:"card",x:25,y:38,w:70,h:10,label:"Sam · Engineer · Joined"},{id:"p3",kind:"card",x:25,y:50,w:70,h:10,appears:!0}],form:[...je(),...Ce("Team"),...Jr("Invite a teammate",72),{id:"email",kind:"field",x:31,y:28,w:38,h:8,label:"name@company.com"},{id:"role-label",kind:"text",x:31,y:39,w:38,h:5,label:"Role"},{id:"role",kind:"field",x:31,y:44,w:38,h:8,label:"Team member"},{id:"pages-label",kind:"text",x:31,y:55,w:38,h:5,label:"Pages they see"},{id:"pages",kind:"pill",x:31,y:60,w:9,h:6,label:"Home"},{id:"pages-2",kind:"pill",x:41,y:60,w:9,h:6,label:"Team"},{id:"send",kind:"primary",x:53,y:72,w:16,h:8,label:"Send invite"}]},steps:[{screen:"home",target:"account",caption:"Click your name at the bottom left to open the account menu."},{screen:"home",target:"menu-team",caption:"Choose **Invite your team**.",set:{menu:"","menu-team":"Invite your team","menu-settings":"Settings","menu-help":"Help"}},{screen:"team",target:"invite",caption:"On the Team page, click **Invite**."},{screen:"form",target:"email",caption:"Type their work email.",set:{email:"alex@yourcompany.com"}},{screen:"form",target:"role",caption:"Pick a **Role**. **Engineer** or **Manager** can change agents; other roles chat and read."},{screen:"form",target:"pages",caption:"Under **Pages they see**, turn **Home** or **Team** on or off."},{screen:"form",target:"send",caption:"Click **Send invite**. Their link works for 7 days."},{screen:"team",target:"p3",caption:"They show as **Invited** until they join.",set:{p3:"alex@yourcompany.com · Team member · Invited"}}]},Yy={id:"approve-work",title:"Approve your agent’s work",screens:{home:[...je(),...Ce("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"needs",kind:"text",x:25,y:31,w:30,h:5,label:"Needs you"},{id:"item",kind:"card",x:25,y:37,w:70,h:20,label:"Reply to Dana about the quote"},{id:"approve",kind:"primary",x:27,y:48,w:12,h:6,label:"Approve"},{id:"changes",kind:"button",x:40,y:48,w:18,h:6,label:"Ask for changes"},{id:"note",kind:"field",x:27,y:59,w:50,h:8,appears:!0},{id:"send",kind:"primary",x:79,y:59,w:10,h:8,appears:!0},{id:"state",kind:"pill",x:80,y:40,w:12,h:6,appears:!0}]},steps:[{screen:"home",target:"item",caption:"When something waits for you, **Needs you** appears on **Home** with a preview."},{screen:"home",target:"changes",caption:"Not right yet? Click **Ask for changes**."},{screen:"home",target:"note",caption:"Write what to change, then click **Send**. The item says **Sent back** and goes back to your agent.",set:{note:"Shorter, and use our price list.",send:"Send"}},{screen:"home",target:"approve",caption:"Already right? Click **Approve** instead.",set:{note:"hide",send:"hide"}},{screen:"home",target:"state",caption:"The item says **Approved** and your agent carries on.",set:{state:"Approved",approve:"hide",changes:"hide"}}]},Vy={id:"add-knowledge",title:"Give your agent a document",screens:{chat:Fd(),knowledge:[...je(),...Ce("Agent settings"),...wa("Knowledge"),{id:"add-context",kind:"primary",x:25,y:30,w:70,h:8,label:"Add Context"},{id:"menu",kind:"dialog",x:25,y:40,w:24,h:29,appears:!0},{id:"upload-file",kind:"row",x:26,y:42,w:22,h:7,appears:!0},{id:"upload-folder",kind:"row",x:26,y:50,w:22,h:7,appears:!0},{id:"create-md",kind:"row",x:26,y:58,w:22,h:7,appears:!0}],listed:[...je(),...Ce("Agent settings"),...wa("Knowledge"),{id:"file",kind:"card",x:25,y:30,w:40,h:10,label:"price-list.csv"},{id:"add",kind:"primary",x:55,y:43,w:10,h:7,label:"Add"}]},steps:[{screen:"chat",target:"gear",caption:"Open a chat with the agent and click the gear, **Agent settings**, in the top bar."},{screen:"chat",target:"menu-skills",caption:"Choose **Skills and settings**.",set:{"menu-skills":"Skills and settings"}},{screen:"knowledge",target:"tab-knowledge",caption:"Open the **Knowledge** tab. Everyone who uses this agent can draw on it."},{screen:"knowledge",target:"add-context",caption:"Click **Add Context**. Once the agent has files it reads **Add**."},{screen:"knowledge",target:"upload-file",caption:"Choose **Upload file** or **Upload folder**, or **Create markdown** to type a note.",set:{menu:"","upload-file":"Upload file","upload-folder":"Upload folder","create-md":"Create markdown"}},{screen:"listed",target:"file",caption:"The file joins the list. Your agent looks in it when a question needs it."}]},qy=()=>[{id:"menu",kind:"dialog",x:2,y:38,w:24,h:48,appears:!0},{id:"menu-agent",kind:"face",x:3,y:41,w:22,h:7,appears:!0},{id:"menu-status",kind:"text",x:9.5,y:48,w:15,h:4,appears:!0},{id:"menu-team",kind:"row",x:3,y:57,w:22,h:7,appears:!0},{id:"menu-settings",kind:"row",x:3,y:65,w:22,h:7,appears:!0},{id:"menu-help",kind:"row",x:3,y:73,w:22,h:7,appears:!0}],Ky={menu:"","menu-agent":"Your agent","menu-status":"Running","menu-team":"Invite your team","menu-settings":"Settings","menu-help":"Help"},cd=s=>[...je(),{id:"page",kind:"panel",x:20,y:0,w:80,h:100},{id:"nav-title",kind:"text",x:22.5,y:5,w:14,h:5,label:"Settings"},...[["Account",12],["Notifications",19],["Apps",35],["Usage",42],["Permissions",49],["Branding",56]].map(([i,l])=>({id:`nav-${i.toLowerCase()}`,kind:i===s?"pill":"row",x:21.5,y:l,w:16,h:6,label:i})),{id:"nav-workspace",kind:"text",x:22.5,y:29,w:14,h:5,label:"Workspace"},{id:"page-title",kind:"heading",x:41,y:6,w:40,h:8,label:s}],Qy={id:"choose-who-uses-agent",title:"Choose who can use an agent",screens:{home:[...je(),...Ce("Good morning"),...qy()],settings:cd("Account"),permissions:[...cd("Permissions"),{id:"search",kind:"field",x:41,y:18,w:22,h:7,label:"Search agents…"},{id:"agent-1",kind:"row",x:41,y:28,w:22,h:7,label:"Your agent · everyone"},{id:"agent-2",kind:"row",x:41,y:36,w:22,h:7,label:"Payroll · everyone"},{id:"allow-all",kind:"button",x:66,y:18,w:13,h:7,label:"Allow All"},{id:"restrict-all",kind:"button",x:80,y:18,w:15,h:7,label:"Restrict All"},{id:"p1",kind:"card",x:66,y:28,w:29,h:9,label:"Sam"},{id:"p1-on",kind:"pill",x:87,y:29.5,w:6,h:6,label:"On"},{id:"p2",kind:"card",x:66,y:39,w:29,h:9,label:"Alex"},{id:"p2-on",kind:"pill",x:87,y:40.5,w:6,h:6,label:"On"},{id:"p2-off",kind:"tab",x:87,y:40.5,w:6,h:6,appears:!0},{id:"p3",kind:"card",x:66,y:50,w:29,h:9,label:"Jordan"},{id:"p3-on",kind:"pill",x:87,y:51.5,w:6,h:6,label:"On"}]},steps:[{screen:"home",target:"menu-settings",caption:"Click your name at the bottom left, then **Settings**.",set:Ky},{screen:"settings",target:"nav-permissions",caption:"Click **Permissions**. Only the Owner side sees it."},{screen:"permissions",target:"agent-2",caption:"Pick the agent on the left. **Search agents…** narrows the list."},{screen:"permissions",target:"p2-off",caption:"On the right, switch off each person who should not use it.",set:{"p2-on":"hide","p2-off":"Off"}},{screen:"permissions",target:"allow-all",caption:"**Allow All** and **Restrict All** change everyone at once."},{screen:"permissions",target:"agent-2",caption:"The agent shows how many may use it. A change takes up to a minute.",set:{"agent-2":"Payroll · 2/3"}}]},Gy={id:"switch-model",title:"Pick the model for a chat",screens:{chat:[...je(),...Ce("Your agent"),{id:"composer",kind:"field",x:25,y:76,w:70,h:9,label:"Message your agent"},{id:"model",kind:"button",x:26,y:87,w:17,h:6,label:"Everyday tasks"},{id:"menu",kind:"dialog",x:25,y:44,w:34,h:30,appears:!0},{id:"menu-label",kind:"text",x:27,y:47,w:28,h:5,appears:!0},{id:"fast",kind:"row",x:26,y:53,w:32,h:8,appears:!0},{id:"deep",kind:"row",x:26,y:62,w:32,h:8,appears:!0}]},steps:[{screen:"chat",target:"model",caption:"Under the message box, the chat’s model shows, for example **Everyday tasks**."},{screen:"chat",target:"model",caption:"Click it to see the choices **For this chat**.",set:{menu:"","menu-label":"For this chat",fast:"Everyday tasks",deep:"Complex tasks"}},{screen:"chat",target:"fast",caption:"**Everyday tasks** is quick and light: sorting email, short replies, lookups."},{screen:"chat",target:"deep",caption:"**Complex tasks** thinks deeper: planning, analysis, long writing. Pick it."},{screen:"chat",target:"model",caption:"Your pick is for this chat, from your next message. Your next new chat starts on it.",set:{model:"Complex tasks",menu:"hide","menu-label":"hide",fast:"hide",deep:"hide"}}]},Xy=Object.fromEntries([Fy,Hy,Uy,$y,By,Yy,Vy,Qy,Gy].map(s=>[s.id,s]));function Hd({to:s,className:i="learn-link",children:l}){const[d,h]=s.split("#"),f=`${d}${h?`#${h}`:""}`;return ky(d)?u.jsx(Le,{to:`${ba}/${f}`,className:i,children:l}):u.jsxs("a",{href:`${Id}/${f}`,target:"_blank",rel:"noreferrer",title:Fm,className:Nt(i,"learn-link-out"),children:[l,u.jsx(_d,{"aria-hidden":"true",className:"learn-link-icon"})]})}function Zy({href:s,children:i}){if(s.startsWith("learn:"))return u.jsx(Hd,{to:s.slice(6),children:i});if(s.startsWith("app:")){const l=s.slice(4);return/^\/(?![/\\])/.test(l)?u.jsx(Ym,{to:l,children:i}):u.jsx(u.Fragment,{children:i})}return s.startsWith("#")?u.jsx(Le,{to:s,className:"learn-link",children:i}):/^(https:\/\/|mailto:)/.test(s)?u.jsxs("a",{href:s,target:"_blank",rel:"noreferrer",className:"learn-link learn-link-out",children:[i,s.startsWith("https://")&&u.jsx(_d,{"aria-hidden":"true",className:"learn-link-icon"})]}):u.jsx(u.Fragment,{children:i})}function Jy({id:s,label:i}){const l=Hi.find(d=>d.id===s);return l?u.jsx(Le,{to:`${ba}/glossary#${s}`,className:"learn-term",title:l.short,children:i}):u.jsx(u.Fragment,{children:i})}function Ze({nodes:s}){return u.jsx(u.Fragment,{children:s.map((i,l)=>{switch(i.t){case"text":return u.jsx(P.Fragment,{children:i.v},l);case"strong":return u.jsx("strong",{children:u.jsx(Ze,{nodes:i.c})},l);case"em":return u.jsx("em",{children:u.jsx(Ze,{nodes:i.c})},l);case"code":return u.jsx("code",{children:i.v},l);case"link":return u.jsx(Zy,{href:i.href,children:u.jsx(Ze,{nodes:i.c})},l);case"term":return u.jsx(Jy,{id:i.id,label:i.label},l);default:return null}})})}const ev={note:{label:"Note",icon:Sm},tip:{label:"Tip",icon:_m},warning:{label:"Good to know",icon:Rm},key:{label:"In one line",icon:jm},example:{label:"Example",icon:zi},staff:{label:"Staff only",icon:Wi}};function tv({body:s}){const i=Ca(s).blocks.find(l=>l.t==="list");return!i||i.t!=="list"?null:u.jsx("div",{className:"learn-cards",children:i.items.map((l,d)=>{const h=l[0],f=h&&h.t==="p"?h.c:[],v=f.find(b=>b.t==="link"),j=f.filter(b=>b!==v),S=u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"learn-card-title",children:v&&v.t==="link"?u.jsx(Ze,{nodes:v.c}):null}),u.jsx("span",{className:"learn-card-text",children:u.jsx(Ze,{nodes:j})})]});return v&&v.t==="link"&&v.href.startsWith("learn:")?u.jsx(Hd,{to:v.href.slice(6),className:"learn-card",children:S},d):u.jsx("div",{className:"learn-card",children:S},d)})})}function nv({body:s}){const i=Ca(s).blocks.find(l=>l.t==="list");return!i||i.t!=="list"?null:u.jsx("ol",{className:"learn-steps",children:i.items.map((l,d)=>u.jsxs("li",{children:[u.jsx("span",{className:"learn-step-n","aria-hidden":"true",children:d+1}),u.jsx("div",{className:"learn-step-body",children:u.jsx(qr,{blocks:l})})]},d))})}function rv({name:s,arg:i,body:l}){if(s==="cards")return u.jsx(tv,{body:l});if(s==="steps")return u.jsx(nv,{body:l});if(s==="diagram"){const d=My[i];return d?u.jsxs("figure",{className:"learn-figure",children:[u.jsx(d,{}),l.trim()&&u.jsx("figcaption",{children:l.trim()})]}):null}if(s==="walkthrough"){const d=Xy[i];if(!d)return null;const h=Ly[i];return u.jsxs(u.Fragment,{children:[u.jsx(Dy,{script:d}),h&&u.jsx(Ry,{script:d,video:h})]})}return null}function qr({blocks:s}){return u.jsx(u.Fragment,{children:s.map((i,l)=>{switch(i.t){case"heading":{const d=`h${i.level}`;return u.jsx(d,{id:i.id,"data-learn-heading":i.level<=3?"":void 0,children:u.jsx(Ze,{nodes:i.c})},l)}case"p":return u.jsx("p",{children:u.jsx(Ze,{nodes:i.c})},l);case"list":{const d=i.ordered?"ol":"ul";return u.jsx(d,{children:i.items.map((h,f)=>u.jsx("li",{children:h.length===1&&h[0].t==="p"?u.jsx(Ze,{nodes:h[0].c}):u.jsx(qr,{blocks:h})},f))},l)}case"table":return u.jsx("div",{className:"learn-table-wrap",children:u.jsxs("table",{children:[u.jsx("thead",{children:u.jsx("tr",{children:i.head.map((d,h)=>u.jsx("th",{scope:"col",children:u.jsx(Ze,{nodes:d})},h))})}),u.jsx("tbody",{children:i.rows.map((d,h)=>u.jsx("tr",{children:d.map((f,v)=>u.jsx("td",{children:u.jsx(Ze,{nodes:f})},v))},h))})]})},l);case"code":return u.jsx("pre",{children:u.jsx("code",{children:i.v})},l);case"quote":return u.jsx("blockquote",{children:u.jsx(qr,{blocks:i.c})},l);case"qa":return u.jsxs("div",{className:"learn-qa",children:[u.jsx("p",{className:"learn-qa-q",children:u.jsx(Ze,{nodes:i.q})}),u.jsx("p",{className:"learn-qa-a",children:u.jsx(Ze,{nodes:i.a})})]},l);case"hr":return u.jsx("hr",{},l);case"callout":{if(i.kind==="staff"&&ja!=="staff")return null;const{label:d,icon:h}=ev[i.kind];return u.jsxs("aside",{className:Nt("learn-callout",`learn-callout-${i.kind}`),children:[u.jsx(h,{"aria-hidden":"true",className:"learn-callout-icon"}),u.jsxs("div",{children:[u.jsx("p",{className:"learn-callout-title",children:i.title||d}),u.jsx(qr,{blocks:i.c})]})]},l)}case"component":return u.jsx(rv,{name:i.name,arg:i.arg,body:i.body},l);default:return null}})})}const ov=[{id:"start",label:"Start here",icon:mm,blurb:"What this is, in plain words.",pages:["what-is-agent-hatchers","key-ideas","what-is-hermes","open-source","why-agent-hatchers"]},{id:"use",label:"Using the dashboard",icon:Pd,blurb:"Step by step, with walkthroughs.",pages:["dashboard-tour","create-an-agent","teach-a-skill","knowledge-and-memory","recurring-jobs","connect-an-app","approvals","team-and-roles","usage-and-plan","guides"]},{id:"ai",label:"AI models",icon:Tn,blurb:"How the AI works and what it costs.",pages:["how-ai-models-work","openrouter-and-models","ai-usage-and-limits","ai-and-your-data"]},{id:"connect",label:"Connections",icon:Zr,blurb:"Apps, databases and your own systems.",pages:["how-connections-work","app-catalog","databases-and-custom-systems","slack-and-teams"]},{id:"security",label:"Security",icon:Nd,blurb:"Where your data is and who can reach it.",pages:["security-overview","your-own-box","private-network","storage","access-and-roles","safeguards","support-access","backups-and-deletion"]},{id:"technical",label:"Technical",icon:Td,blurb:"For the engineer: how it is built.",pages:["architecture","life-of-a-request","inside-a-box","hosting-and-updates","data-map"]},...Hm,{id:"reference",label:"Reference",icon:zi,blurb:"Words, questions and sources.",pages:["glossary","faq","whats-new","references"]}],Ea=ov.map(s=>({...s,pages:s.pages.filter(i=>Je[i])})).filter(s=>s.pages.length>0),ya=Ea.flatMap(s=>s.pages),av=s=>Ea.find(i=>i.pages.includes(s));function sv(s){const i=ya.indexOf(s);return i<0?{}:{prev:ya[i-1],next:ya[i+1]}}const fe={title:"Learn",tagline:Wm,search:"Search Learn",noResults:"Nothing matches. Try another word, or ask Hatchy.",onThisPage:"On this page",updated:"Last checked",missingTitle:"Page not found",missing:"That page is not here. It may have moved.",backHome:"Back to Learn",guides:"How-to guides",guidesStaff:"Open the customer how-to guides",staffTag:"Staff",menu:"Menu",closeMenu:"Close the menu",clear:"Clear search",results:"Search results",previous:"Previous",next:"Next"},iv={Basics:"ok",Everyday:"accent",Technical:"warn",Staff:"muted"},hn=s=>`${ba}/${s}`;function lv(s){const i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!i)return s;const l=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(i[2])-1];return`${Number(i[3])} ${l} ${i[1]}`}function uv({level:s}){return s?u.jsx("span",{className:Nt("learn-level",`learn-tone-${iv[s]??"plain"}`),children:s}):null}function Yi(){const[s,i]=P.useState(""),l=P.useMemo(()=>[...ya.map(h=>Je[h]).filter(Boolean),...Oi],[]),d=P.useMemo(()=>xy(s,l),[s,l]);return{query:s,setQuery:i,hits:d}}function Vi({query:s,setQuery:i,inputRef:l,hint:d}){return u.jsxs("label",{className:"learn-search",children:[u.jsx(Im,{"aria-hidden":"true"}),u.jsx("input",{ref:l,type:"search",value:s,onChange:h=>i(h.target.value),onKeyDown:h=>{h.key==="Escape"&&s&&(h.stopPropagation(),i(""))},placeholder:fe.search,"aria-label":fe.search}),s?u.jsx("button",{type:"button",onClick:h=>{var f,v;(v=(f=h.currentTarget.closest("label"))==null?void 0:f.querySelector("input"))==null||v.focus(),i("")},"aria-label":fe.clear,children:u.jsx(Od,{"aria-hidden":"true"})}):d&&u.jsx("kbd",{"aria-hidden":"true",title:"Press / to search",children:"/"})]})}function qi({hits:s,onPick:i}){return u.jsxs("ul",{className:"learn-hits","aria-label":fe.results,children:[s.length===0&&u.jsx("li",{className:"learn-hits-none",children:fe.noResults}),s.map(l=>u.jsx("li",{children:u.jsxs(Le,{to:hn(l.doc.slug),onClick:i,children:[u.jsx("span",{className:"learn-hit-title",children:l.doc.title}),u.jsx("span",{className:"learn-hit-text",children:l.snippet})]})},l.doc.slug))]})}function Ud({current:s,onPick:i}){const l=s.startsWith("guides/");return u.jsx("nav",{"aria-label":"Learn sections",children:Ea.map(d=>u.jsxs("div",{className:"learn-nav-group",children:[u.jsxs("p",{className:"learn-nav-head",children:[u.jsx(d.icon,{"aria-hidden":"true"}),d.label,d.staff&&u.jsx(Wi,{"aria-label":"Staff only",className:"learn-nav-lock"})]}),u.jsx("ul",{children:d.pages.map(h=>{const f=h===s||h==="guides"&&l;return u.jsx("li",{children:u.jsx(Le,{to:hn(h),"aria-current":f?"page":void 0,onClick:i,children:Je[h].title})},h)})})]},d.id))})}function cv({current:s}){const{query:i,setQuery:l,hits:d}=Yi(),h=P.useRef(null);return P.useEffect(()=>{const f=v=>{const j=v.target,S=j&&(/^(INPUT|TEXTAREA|SELECT)$/.test(j.tagName)||j.isContentEditable);v.key!=="/"||S||v.metaKey||v.ctrlKey||v.altKey||h.current&&h.current.offsetParent!==null&&(v.preventDefault(),h.current.focus())};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[]),u.jsxs("aside",{className:"learn-side-wrap","aria-label":fe.title,children:[u.jsxs(Le,{to:_a,className:"learn-side-title",children:[fe.title,ja==="staff"]}),u.jsx(Vi,{query:i,setQuery:l,inputRef:h,hint:!0}),i?u.jsx(qi,{hits:d,onPick:()=>{var f;l(""),(f=h.current)==null||f.focus()}}):u.jsx(Ud,{current:s})]})}function dv({current:s,label:i}){const[l,d]=P.useState(!1),{query:h,setQuery:f,hits:v}=Yi(),j=P.useRef(null),S=()=>{var b;d(!1),(b=j.current)==null||b.focus()};return P.useEffect(()=>{var b,A;(b=document.activeElement)!=null&&b.closest("#learn-menu-panel")&&((A=j.current)==null||A.focus()),d(!1),f("")},[s,f]),u.jsxs("div",{className:"learn-menu","data-open":l||void 0,onKeyDown:b=>b.key==="Escape"&&l&&S(),children:[u.jsxs("div",{className:"learn-menu-bar",children:[u.jsxs("button",{ref:j,type:"button",className:"learn-menu-button","aria-expanded":l,"aria-controls":"learn-menu-panel",onClick:()=>d(!l),children:[l?u.jsx(Od,{"aria-hidden":"true"}):u.jsx(Cm,{"aria-hidden":"true"}),u.jsx("span",{children:l?fe.closeMenu:fe.menu})]}),u.jsxs(Le,{to:_a,className:"learn-menu-here",children:[u.jsx("strong",{children:fe.title}),i&&u.jsxs(u.Fragment,{children:[u.jsx(xa,{"aria-hidden":"true"}),u.jsx("span",{children:i})]})]})]}),l&&u.jsxs("div",{id:"learn-menu-panel",className:"learn-menu-panel",children:[u.jsx(Vi,{query:h,setQuery:f}),h?u.jsx(qi,{hits:v,onPick:S}):u.jsx(Ud,{current:s,onPick:S})]})]})}function hv(s){const[i,l]=P.useState("");return P.useEffect(()=>{if(l(""),typeof IntersectionObserver>"u")return;const d=new IntersectionObserver(h=>{const f=h.filter(v=>v.isIntersecting).sort((v,j)=>v.boundingClientRect.top-j.boundingClientRect.top)[0];f&&l(f.target.id)},{rootMargin:"-10% 0px -70% 0px"});return document.querySelectorAll("[data-learn-heading]").forEach(h=>d.observe(h)),()=>d.disconnect()},[s]),i}function $d({doc:s,active:i}){return u.jsx("ul",{children:s.toc.map(l=>u.jsx("li",{className:l.level===3?"learn-toc-sub":void 0,children:u.jsx(Le,{to:`#${l.id}`,"aria-current":i===l.id?"location":void 0,children:l.text})},l.id))})}function pv({doc:s}){const i=hv(s.slug);return u.jsxs("nav",{className:"learn-toc","aria-label":fe.onThisPage,children:[u.jsx("p",{children:fe.onThisPage}),u.jsx($d,{doc:s,active:i})]})}function fv({doc:s}){return u.jsxs("details",{className:"learn-toc-inline",children:[u.jsxs("summary",{children:[fe.onThisPage,u.jsx(dm,{"aria-hidden":"true"})]}),u.jsx($d,{doc:s})]})}function mv(){return Oi.length===0?u.jsxs("a",{className:"learn-card learn-card-wide",href:Id+"/guides",target:"_blank",rel:"noreferrer",children:[u.jsxs("span",{className:"learn-card-title",children:[fe.guidesStaff," ",u.jsx(ym,{"aria-hidden":"true"})]}),u.jsx("span",{className:"learn-card-text",children:"The step-by-step guides are the Dashboard’s help files. They open in the dashboard, exactly as customers see them, so there is one copy to keep right."})]}):u.jsx("div",{className:"learn-cards",children:Oi.map(s=>u.jsxs(Le,{to:hn(s.slug),className:"learn-card",children:[u.jsx("span",{className:"learn-card-title",children:s.title}),u.jsx("span",{className:"learn-card-text",children:s.summary})]},s.slug))})}function gv(){const{query:s,setQuery:i,hits:l}=Yi(),d=[{slug:"what-is-agent-hatchers",label:"New here",text:"What it is, in plain words. No background needed."},{slug:"dashboard-tour",label:"Using it",text:"Create an agent, teach it a skill, connect your apps."},{slug:"security-overview",label:"Checking it",text:"Where your data lives and who can reach it."},{slug:"architecture",label:"Building on it",text:"For engineers: servers, networks, models, updates."}].filter(h=>Je[h.slug]);return u.jsxs("article",{className:"learn-article learn-landing",children:[u.jsxs("header",{className:"learn-hero",children:[u.jsx("p",{className:"learn-eyebrow",children:"Agent Hatchers"}),u.jsx("h1",{children:fe.title}),u.jsx("p",{className:"learn-lede",children:fe.tagline}),u.jsxs("div",{className:"learn-hero-search",children:[u.jsx(Vi,{query:s,setQuery:i}),s&&u.jsx(qi,{hits:l,onPick:()=>i("")})]})]}),u.jsx("div",{className:"learn-paths",children:d.map((h,f)=>u.jsxs(Le,{to:hn(h.slug),className:"learn-path",children:[u.jsx("span",{className:"learn-path-n",children:f+1}),u.jsx("span",{className:"learn-card-title",children:h.label}),u.jsx("span",{className:"learn-card-text",children:h.text}),u.jsxs("span",{className:"learn-path-go",children:[Je[h.slug].title," ",u.jsx(bd,{"aria-hidden":"true"})]})]},h.slug))}),u.jsx("div",{className:"learn-tiles",children:Ea.map(h=>u.jsxs("section",{className:"learn-tile",children:[u.jsxs("h2",{children:[u.jsx("span",{className:"learn-tile-icon",children:u.jsx(h.icon,{"aria-hidden":"true"})}),h.label,h.staff&&u.jsx("span",{className:"learn-team-tag",children:fe.staffTag})]}),u.jsx("p",{className:"learn-tile-blurb",children:h.blurb}),u.jsx("ul",{children:h.pages.map(f=>u.jsx("li",{children:u.jsxs(Le,{to:hn(f),children:[Je[f].title,u.jsx(xa,{"aria-hidden":"true"})]})},f))})]},h.id))})]})}function yv(){return u.jsxs("article",{className:"learn-article",children:[u.jsx("h1",{children:fe.missingTitle}),u.jsx("p",{className:"learn-lede",children:fe.missing}),u.jsx("p",{children:u.jsx(Le,{to:_a,className:"learn-link",children:fe.backHome})})]})}function vv({doc:s,hasToc:i}){const l=s.guide?void 0:av(s.slug),d=s.guide?{}:sv(s.slug),{prev:h,next:f}=d;return u.jsxs("article",{className:"learn-article",children:[u.jsxs("p",{className:"learn-crumbs",children:[u.jsx(Le,{to:_a,children:fe.title}),u.jsx(xa,{"aria-hidden":"true"}),s.guide?u.jsx(Le,{to:hn("guides"),children:fe.guides}):u.jsx("span",{children:l==null?void 0:l.label})]}),u.jsx("h1",{children:s.title}),!s.guide&&s.summary&&u.jsx("p",{className:"learn-lede",children:s.summary}),u.jsxs("p",{className:"learn-meta",children:[u.jsx(uv,{level:l!=null&&l.staff?"Staff":s.level}),u.jsxs("span",{children:[u.jsx(pm,{"aria-hidden":"true"})," ",s.time]}),s.updated&&u.jsxs("span",{children:[fe.updated," ",lv(s.updated)]})]}),i&&u.jsx(fv,{doc:s}),u.jsxs("div",{className:"learn-prose",children:[u.jsx(qr,{blocks:s.doc.blocks}),s.slug==="glossary"&&u.jsx(Sy,{}),s.slug==="guides"&&u.jsx(mv,{})]}),(h||f)&&u.jsxs("nav",{className:"learn-pager","aria-label":"More pages",children:[h?u.jsxs(Le,{to:hn(h),children:[u.jsxs("span",{children:[u.jsx(im,{"aria-hidden":"true"})," ",fe.previous]}),Je[h].title]}):u.jsx("span",{}),f?u.jsxs(Le,{to:hn(f),className:"learn-pager-next",children:[u.jsxs("span",{children:[fe.next," ",u.jsx(bd,{"aria-hidden":"true"})]}),Je[f].title]}):u.jsx("span",{})]})]})}function Ti(){const{slug:s="",topic:i}=Nf(),{hash:l,key:d}=Xr(),h=i?`guides/${i}`:s,f=i?$i[i]:Je[s],v=P.useRef(null),j=h!==""&&!!f&&f.toc.length>1;return P.useEffect(()=>{document.title=`${f?`${f.title} · `:""}Learn · Agent Hatchers`},[f]),P.useEffect(()=>{var b,A,_;if(l){let I=l.slice(1);try{I=decodeURIComponent(I)}catch{}(A=(b=document.getElementById(I))==null?void 0:b.scrollIntoView)==null||A.call(b,{block:"start"});return}let S=v.current;for(;S&&!(S.scrollHeight>S.clientHeight&&/auto|scroll/.test(getComputedStyle(S).overflowY));)S=S.parentElement;S?S.scrollTop=0:(_=window.scrollTo)==null||_.call(window,0,0)},[h,l,d]),u.jsx(Bm,{children:u.jsxs("div",{className:"learn-box",ref:v,children:[u.jsx(dv,{current:h,label:(f==null?void 0:f.title)??""}),u.jsxs("div",{className:Nt("learn",!j&&"learn-wide"),"data-edition":ja,children:[u.jsx(cv,{current:h}),u.jsx("div",{className:"learn-main",children:h===""?u.jsx(gv,{}):f?u.jsx(vv,{doc:f,hasToc:j}):u.jsx(yv,{})}),j&&f?u.jsx(pv,{doc:f}):null]})]})})}const wv="/learn/".replace(/\/$/,"");Xp.createRoot(document.getElementById("root")).render(u.jsx(P.StrictMode,{children:u.jsx(Jf,{basename:wv,children:u.jsxs(Vf,{children:[u.jsx(fa,{path:"/",element:u.jsx(Ti,{})}),u.jsx(fa,{path:"/:slug",element:u.jsx(Ti,{})}),u.jsx(fa,{path:"*",element:u.jsx(Ti,{})})]})})}));
